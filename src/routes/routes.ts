import express from "express";
import userRouter from "./userRoutor";
import authRoutor from "./authRoutor";
import bookRouter from "./bookRoutor";

const router = express.Router();

router.use("/auth", authRoutor);
router.use("/users", userRouter);
router.use("/books", bookRouter);

export default router;
