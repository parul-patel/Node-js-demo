import { NextFunction, Request, Response } from "express";
import createHttpError from "http-errors";
import bookModel from "../Models/bookModel";
import cloudinary from "../config/cloudinary";
import path from "node:path";
import fs from "node:fs";

const createBook = async (req: Request, res: Response, next: NextFunction) => {
  const { title, author, genre, description, publicationDate } = req.body;

  const files = req.files as { [fieldname: string]: Express.Multer.File[] };

  const coverImageFileFormat = files.coverImage[0].mimetype.split("/").at(-1);
  const coverImageFilename = files.coverImage[0].filename;
  const coverImageFilePath = path.resolve(
    __dirname,
    "../../public/uploads",
    coverImageFilename
  );

  const coverImageUpload = await cloudinary.uploader.upload(
    coverImageFilePath,
    {
      filename_override: coverImageFilename,
      folder: "books/cover-images",
      format: coverImageFileFormat,
    }
  );

  const fileFormat = files.file[0].mimetype.split("/").at(-1);
  const filename = files.file[0].filename;
  const filePath = path.resolve(__dirname, "../../public/uploads", filename);

  const fileUpload = await cloudinary.uploader.upload(filePath, {
    filename_override: filename,
    folder: "books",
    format: fileFormat,
  });

  fs.promises.unlink(coverImageFilePath);
  fs.promises.unlink(filePath);

  const newBook = await bookModel.create({
    title,
    author: "67e4f3be0a06667ae52da8f7",
    description,
    genre,
    publicationDate,
    coverImage: coverImageUpload.secure_url,
    file: fileUpload.secure_url,
  });

  res
    .status(201)
    .json({
      status: "Success",
      message: "Book created successfully",
      book: newBook,
    });
  return;
};

const editBook = async (req: Request, res: Response, next: NextFunction) => {
  const { title, description, genre } = req.body;
  const bookId = req.params.bookId;

  const book = await bookModel.findOne({ _id: bookId });

  if (!book) {
    return next(createHttpError(404, "Book not found"));
  }

  const updatedBook = await bookModel.findOneAndUpdate(
    {
      _id: bookId,
    },
    {
      title: title,
      description: description,
      genre: genre,
    },
    { new: true }
  );

  res.json(updatedBook);
  return;
};

const listBooks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // todo: add pagination.
    const book = await bookModel.find().populate("author", "name");
    res.json(book);
  } catch (err) {
    return next(createHttpError(500, "Error while getting a book"));
  }
};

const deleteBook = async (req: Request, res: Response, next: NextFunction) => {
  const bookId = req.params.bookId;

  const book = await bookModel.findOne({ _id: bookId });
  if (!book) {
    return next(createHttpError(404, "Book not found"));
  }

  await bookModel.deleteOne({ _id: bookId });

  res.sendStatus(204);
  return;
};

export { createBook, editBook, deleteBook, listBooks };
