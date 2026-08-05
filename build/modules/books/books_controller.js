"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const books_service_1 = __importDefault(require("./books_service"));
class BooksController {
    // Create book
    static async createBookController(req, res) {
        try {
            const user_generated_id = req.user.user_generated_id;
            const cover_image = req.file
                ? `/uploads/books/${req.file.filename}`
                : "";
            const { title, author, description, notes, status, } = req.body;
            const tags = req.body.tags
                ? req.body.tags.split(",").map((tag) => tag.trim())
                : [];
            if (!title || !author || !status) {
                return res.status(400).json({
                    message: "Title, Author and Status are required",
                });
            }
            await books_service_1.default.createBookService(user_generated_id, title, author, description, cover_image, notes, tags, status);
            return res.status(201).json({
                message: "Book created successfully",
            });
        }
        catch (error) {
            return res.status(500).json({
                message: error.message,
            });
        }
    }
    // Get all books
    static async getAllBooksController(req, res) {
        try {
            const user_generated_id = req.user.user_generated_id;
            const books = await books_service_1.default.getAllBooksService(user_generated_id);
            return res.status(200).json(books);
        }
        catch (error) {
            return res.status(500).json({
                message: error.message,
            });
        }
    }
    // Get book by id
    static async getBookByIdController(req, res) {
        try {
            const user_generated_id = req.user.user_generated_id;
            const { book_generated_id } = req.body;
            if (!book_generated_id) {
                return res.status(400).json({
                    message: "book_generated_id is required",
                });
            }
            const book = await books_service_1.default.getBooksByIdService(user_generated_id, book_generated_id);
            return res.status(200).json(book);
        }
        catch (error) {
            return res.status(500).json({
                message: error.message,
            });
        }
    }
    // Update Book
    static async updateBookController(req, res) {
        try {
            const cover_image = req.file
                ? `/uploads/books/${req.file.filename}`
                : req.body.cover_image || "";
            const user_generated_id = req.user.user_generated_id;
            const { book_generated_id, title, author, description, notes, status, } = req.body;
            const tags = req.body.tags
                ? req.body.tags.split(",").map((tag) => tag.trim())
                : [];
            if (!book_generated_id) {
                return res.status(400).json({
                    message: "book_generated_id is required",
                });
            }
            await books_service_1.default.updateBookByIdService(user_generated_id, book_generated_id, title, description, author, status, cover_image, notes, tags);
            return res.status(200).json({
                message: "Book updated successfully",
            });
        }
        catch (error) {
            return res.status(500).json({
                message: error.message,
            });
        }
    }
    // Delete Book
    static async deleteBookController(req, res) {
        try {
            const user_generated_id = req.user.user_generated_id;
            const { book_generated_id } = req.body;
            if (!book_generated_id) {
                return res.status(400).json({
                    message: "book_generated_id is required",
                });
            }
            await books_service_1.default.deleteBookService(user_generated_id, book_generated_id);
            return res.status(200).json({
                message: "Book deleted successfully",
            });
        }
        catch (error) {
            return res.status(500).json({
                message: error.message,
            });
        }
    }
}
exports.default = BooksController;
