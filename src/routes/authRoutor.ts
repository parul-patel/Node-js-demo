import express from "express";
import { login, Register } from "../controllers/authController";

const authRoutor = express.Router();

authRoutor.post("/login", login);
authRoutor.post("/register", Register);

export default authRoutor;
