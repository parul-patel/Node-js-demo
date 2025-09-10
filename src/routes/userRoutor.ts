import express from "express";
import {
  createUser,
  deleteUser,
  editUser,
  listUser,
} from "../controllers/userController";
import multer from "multer";
import path from "node:path";

const userRouter = express.Router();

const upload = multer({
  dest: path.resolve(__dirname, "../../public/uploads"),
  limits: { fileSize: 1000000 }, // 1MB
});

userRouter.get("/list", listUser);
userRouter.post("/create", upload.single("avatar"), createUser);
userRouter.put("/edit/:id", upload.single("avatar"), editUser);
userRouter.delete("/delete/:id", deleteUser);

export default userRouter;
