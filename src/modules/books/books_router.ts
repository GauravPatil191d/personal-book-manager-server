import { Router } from "express";

import BooksController from "./books_controller";
import AuthMiddleware from "../../middleware/auth_middleware";
import upload from "../../config/multer";
const booksRouter = Router();

booksRouter.post(
  "/create-book",
  AuthMiddleware.authenticate,
  upload.single("cover_image"),
  BooksController.createBookController,
);

booksRouter.get(
  "/get-all-books",
  AuthMiddleware.authenticate,
  BooksController.getAllBooksController,
);

booksRouter.post(
  "/get-book-by-id",
  AuthMiddleware.authenticate,
  BooksController.getBookByIdController,
);

booksRouter.post(
  "/update-book",
  AuthMiddleware.authenticate,
  upload.single("cover_image"),
  BooksController.updateBookController,
);

booksRouter.post(
  "/delete-book",
  AuthMiddleware.authenticate,
  BooksController.deleteBookController,
);

export default booksRouter;