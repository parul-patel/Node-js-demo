import express from "express";
import {
  createBook,
  deleteBook,
  editBook,
  listBooks,
} from "../controllers/bookController";
import multer from "multer";
import path from "node:path";

const bookRouter = express.Router();

const upload = multer({
  dest: path.resolve(__dirname, "../../public/uploads"),
  limits: { fileSize: 1000000 }, // 1MB
});

bookRouter.get("/list", listBooks);
bookRouter.post(
  "/create",
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "file", maxCount: 1 },
  ]),
  createBook
);
bookRouter.put(
  "/edit/:id",
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "file", maxCount: 1 },
  ]),
  editBook
);
bookRouter.delete("/delete/:id", deleteBook);

export default bookRouter;
