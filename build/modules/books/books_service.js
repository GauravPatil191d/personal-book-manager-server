"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const books_model_1 = __importDefault(require("./books_model"));
const books_repository_1 = __importDefault(require("./books_repository"));
const crypto_1 = __importDefault(require("crypto"));
class BooksService {
    // create book
    static async createBookService(user_generated_id, title, author, description, cover_image, notes, tags, status) {
        let result = new books_model_1.default({
            book_generated_id: crypto_1.default.randomUUID(),
            user_generated_id,
            title,
            author,
            description,
            status,
            cover_image,
            notes,
            tags,
            created_at: new Date(),
            updated_at: new Date()
        });
        return await books_repository_1.default.createBookrepository(result);
    }
    // get all books
    static async getAllBooksService(user_generated_id) {
        return await books_repository_1.default.getAllBooks(user_generated_id);
    }
    // get books by id
    static async getBooksByIdService(user_generated_id, books_generated_id) {
        let result = await books_repository_1.default.getBookById(user_generated_id, books_generated_id);
        if (!result) {
            throw new Error("No books found");
        }
        return result;
    }
    // Update book 
    static async updateBookByIdService(user_generated_id, book_generated_id, title, description, author, status, cover_image, notes, tags) {
        const updatePayload = {
            updated_at: new Date(),
        };
        if (title !== undefined)
            updatePayload.title = title;
        if (author !== undefined)
            updatePayload.author = author;
        if (description !== undefined)
            updatePayload.description = description;
        if (status !== undefined)
            updatePayload.status = status;
        if (notes !== undefined)
            updatePayload.notes = notes;
        if (tags !== undefined)
            updatePayload.tags = tags;
        if (cover_image) {
            updatePayload.cover_image = cover_image;
        }
        let updated = await books_repository_1.default.updateBook(user_generated_id, book_generated_id, updatePayload);
        if (!updated) {
            throw new Error("Book not found");
        }
        return updated;
    }
    // delete book
    static async deleteBookService(user_generated_id, book_generated_id) {
        let result = await books_repository_1.default.deleteBook(user_generated_id, book_generated_id);
        if (!result) {
            throw new Error("Book not found");
        }
        return result;
    }
}
exports.default = BooksService;
