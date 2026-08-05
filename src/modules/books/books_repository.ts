import { MongoClient } from "mongodb";
import BookEntity from "./books_model";
import { getClient } from "../../config/db";

export default class BooksRepository {

    // create book
  static async createBookrepository(book: BookEntity) {
    const client: MongoClient = await getClient();

    return await client
      .db("master")
      .collection("books")
      .insertOne(book);
  }

//   get all book
  static async getAllBooks(user_generated_id: string) {
    const client: MongoClient = await getClient();

    return await client
      .db("master")
      .collection("books")
      .find({ user_generated_id })
      .toArray();
  }

//   get book by book
  static async getBookById(
    user_generated_id: string,
    book_generated_id: string,
  ) {
    const client: MongoClient = await getClient();

    return await client
      .db("master")
      .collection("books")
      .findOne({
        user_generated_id,
        book_generated_id,
      });
  }


//   update book
  static async updateBook(
    user_generated_id: string,
    book_generated_id: string,
    payload: any,
  ) {
    const client: MongoClient = await getClient();

    const result = await client
      .db("master")
      .collection("books")
      .updateOne(
        {
          user_generated_id,
          book_generated_id,
        },
        {
          $set: payload,
        },
      );

    return result.modifiedCount > 0;
  }


//   delete book
  static async deleteBook(
    user_generated_id: string,
    book_generated_id: string,
  ) {
    const client: MongoClient = await getClient();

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