import { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import userModel from "../Models/userModel";
import bcrypt from "bcryptjs";

const createUser = async (req: Request, res: Response, next: NextFunction) => {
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
    avtar,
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
      avtar: avtar,
    });

    res.status(201).json({
      id: newUser._id,
      status: "Success",
      message: "User created successfully",
    });
  } catch (err) {
    console.error(err);
    return next(createHttpError(500, "Internal server error"));
  }
};

const editUser = async (req: Request, res: Response, next: NextFunction) => {};

const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {};

const listUser = async (req: Request, res: Response, next: NextFunction) => {};

export { createUser, editUser, deleteUser, listUser };
