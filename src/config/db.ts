import mongoose from "mongoose";
import { config } from "./config";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("Connected to database");
    });

    await mongoose.connect(config.databaseURL as string);

    mongoose.connection.on("error", (err) => {
      console.error("Failed to connect to database", err);
    });
  } catch (err) {
    console.error("Failed to connect to database", err);
    process.exit(1);
  }
};

export default connectDB;
