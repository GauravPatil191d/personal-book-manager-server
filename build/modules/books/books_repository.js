"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = require("../../config/db");
class BooksRepository {
    // create book
    static async createBookrepository(book) {
        const client = await (0, db_1.getClient)();
        return await client
            .db("master")
            .collection("books")
            .insertOne(book);
    }
    //   get all book
    static async getAllBooks(user_generated_id) {
        const client = await (0, db_1.getClient)();
        return await client
            .db("master")
            .collection("books")
            .find({ user_generated_id })
            .toArray();
    }
    //   get book by book
    static async getBookById(user_generated_id, book_generated_id) {
        const client = await (0, db_1.getClient)();
        return await client
            .db("master")
            .collection("books")
            .findOne({
            user_generated_id,
            book_generated_id,
        });
    }
    //   update book
    static async updateBook(user_generated_id, book_generated_id, payload) {
        const client = await (0, db_1.getClient)();
        const result = await client
            .db("master")
            .collection("books")
            .updateOne({
            user_generated_id,
            book_generated_id,
        }, {
            $set: payload,
        });
        return result.modifiedCount > 0;
    }
    //   delete book
    static async deleteBook(user_generated_id, book_generated_id) {
        const client = await (0, db_1.getClient)();
        const result = await client
            .db("master")
            .collection("books")
            .deleteOne({
            user_generated_id,
            book_generated_id,
        });
        return result.deletedCount > 0;
    }
}
exports.default = BooksRepository;
