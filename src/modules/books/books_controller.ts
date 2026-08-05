import { Request, Response } from "express";

import BooksService from "./books_service";

export default class BooksController {
   // Create book
 
  static async createBookController(
    req: Request,
    res: Response,
  ) {
    try {
      const user_generated_id = (req as any).user.user_generated_id;
      const cover_image = req.file
  ? `/uploads/books/${req.file.filename}`
  : "";
      const {
        title,
        author,
        description,
        notes,
         status,
      } = req.body;

      const tags = req.body.tags
  ? req.body.tags.split(",").map((tag: string) => tag.trim())
  : [];

      if (!title || !author || !status) {
        return res.status(400).json({
          message: "Title, Author and Status are required",
        });
      }

      await BooksService.createBookService(
        user_generated_id,
        title,
        author,
        description,
        cover_image,
        notes,
        tags,
        status,
      );

      return res.status(201).json({
        message: "Book created successfully",
      });
    } catch (error: any) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

   // Get all books
 
  static async getAllBooksController(
    req: Request,
    res: Response,
  ) {
    try {
      const user_generated_id = (req as any).user.user_generated_id;

      const books = await BooksService.getAllBooksService(
        user_generated_id,
      );

      return res.status(200).json(books);
    } catch (error: any) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

   // Get book by id
 
  static async getBookByIdController(
    req: Request,
    res: Response,
  ) {
    try {
      const user_generated_id = (req as any).user.user_generated_id;

      const { book_generated_id } = req.body;

      if (!book_generated_id) {
        return res.status(400).json({
          message: "book_generated_id is required",
        });
      }

      const book = await BooksService.getBooksByIdService(
        user_generated_id,
        book_generated_id,
      );

      return res.status(200).json(book);
    } catch (error: any) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

   // Update Book
 
  static async updateBookController(
    req: Request,
    res: Response,
  ) {
    try {
      const cover_image = req.file
        ? `/uploads/books/${req.file.filename}`
        : req.body.cover_image || "";
      const user_generated_id = (req as any).user.user_generated_id;

      const {
        book_generated_id,
        title,
        author,
        description,
         notes, 
        status,
      } = req.body;

      const tags = req.body.tags
  ? req.body.tags.split(",").map((tag: string) => tag.trim())
  : [];

      if (!book_generated_id) {
        return res.status(400).json({
          message: "book_generated_id is required",
        });
      }

      await BooksService.updateBookByIdService(
    user_generated_id,
    book_generated_id,
    title,
    description,
    author,
    status,
    cover_image,
    notes,
    tags,
);

      return res.status(200).json({
        message: "Book updated successfully",
      });
    } catch (error: any) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

   // Delete Book
 
  static async deleteBookController(
    req: Request,
    res: Response,
  ) {
    try {
      const user_generated_id = (req as any).user.user_generated_id;

      const { book_generated_id } = req.body;

      if (!book_generated_id) {
        return res.status(400).json({
          message: "book_generated_id is required",
        });
      }

      await BooksService.deleteBookService(
        user_generated_id,
        book_generated_id,
      );

      return res.status(200).json({
        message: "Book deleted successfully",
      });
    } catch (error: any) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }
}