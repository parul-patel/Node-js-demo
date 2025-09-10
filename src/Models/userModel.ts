import mongoose from "mongoose";
import { User } from "../types/userType";

const userSchema = new mongoose.Schema<User>(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: Number, required: true },
    country: { type: String, required: true },
    phoneNumber: { type: Number, required: true },
    avatar: { type: String, required: false },
  },
  { timestamps: true }
);

export default mongoose.model<User>("User", userSchema);
