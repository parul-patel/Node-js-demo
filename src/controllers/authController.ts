import { Request, Response, NextFunction } from "express";
import userModel from "../Models/userModel";
import createHttpError from "http-errors";
import bcrypt from "bcryptjs";
import { config } from "../config/config";
import { sign } from "jsonwebtoken";

const login = async (req: Request, res: Response, next: NextFunction) => {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email: email });

  if (!user) {
    return next(createHttpError(400, "User not found"));
  }

  try {
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return next(createHttpError(400, "Invalid email or password"));
    }

    const token = sign(
      { sub: user._id.toString() },
      config.jwtSecretKey as string,
      {
        expiresIn: "1d",
      }
    );
    res.status(200).json({
      id: user._id,
      accessToken: token,
      status: "Success",
      message: "User logged in successfully",
    });
    return;
  } catch (err) {
    console.error(err);
    return next(createHttpError(500, "Internal server error"));
  }
  res.send("Login");
};

const Register = async (req: Request, res: Response, next: NextFunction) => {
  const {
    firstName,
    lastName,
    email,
    password,
    dateOfBirth,
    address,
    city,
    state,
    zipCode,
    country,
    phoneNumber,
  } = req.body;

  const user = await userModel.findOne({ email: email });

  if (user) {
    return next(createHttpError(400, "User already exists"));
  }

  try {
    const hasedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: hasedPassword,
      dateOfBirth: dateOfBirth,
      address: address,
      city: city,
      state: state,
      zipCode: zipCode,
      country: country,
      phoneNumber: phoneNumber,
    });

    const token = sign(
      { sub: newUser._id.toString() },
      config.jwtSecretKey as string,
      {
        expiresIn: "1d",
      }
    );

    res.status(201).json({
      id: newUser._id,
      accessToken: token,
      status: "Success",
      message: "User registered successfully",
    });
    return;
  } catch (err) {
    console.error(err);
    return next(createHttpError(500, "Internal server error"));
  }
};

export { login, Register };
