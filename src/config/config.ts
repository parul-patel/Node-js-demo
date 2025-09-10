import { config as conf } from "dotenv";
import cloudinary from "./cloudinary";
conf();

const _config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  databaseURL: process.env.MONGO_CONNECTION_STRING,
  jwtSecretKey: process.env.JWT_SECRET_KEY,

  cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME,
  cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET,
};

export const config = Object.freeze(_config);
