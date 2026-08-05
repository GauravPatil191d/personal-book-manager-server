import BookEntity from "./books_model";
import BooksRepository from "./books_repository";
import crypto from "crypto";

     export default class BooksService{
    // create book
    static async createBookService(
    user_generated_id: string,
    title: string,
    author: string,
    description: string,
    cover_image: string,
    notes: string,
    tags: string[],
    status: string,
        ){
        let result = new BookEntity({
            book_generated_id : crypto.randomUUID(),
            user_generated_id,
            title,
            author,
            description,
            status,
            cover_image,
            notes,
            tags,
            created_at: new Date(),
            updated_at : new Date()
        })
        return await BooksRepository.createBookrepository(result)
    }

    // get all books
    static async getAllBooksService(user_generated_id : string){
        return await BooksRepository.getAllBooks(user_generated_id )
    }

    // get books by id
    static async getBooksByIdService(user_generated_id : string,books_generated_id : string){
        let result = await BooksRepository.getBookById(user_generated_id,books_generated_id)
        if(!result){
            throw new Error("No books found")
        }

        return result
    }

    // Update book 
    static async updateBookByIdService(
        user_generated_id: string,
        book_generated_id : string,
        title : string,
        description : string,
        author : string,
        status : string,
        cover_image : string,
        notes : string,
        tags : string[],
    ){
        const updatePayload: Record<string, any> = {
            updated_at: new Date(),
        };
        if (title !== undefined) updatePayload.title = title;
        if (author !== undefined) updatePayload.author = author;
        if (description !== undefined) updatePayload.description = description;
        if (status !== undefined) updatePayload.status = status;
        if (notes !== undefined) updatePayload.notes = notes;
        if (tags !== undefined) updatePayload.tags = tags;
        if (cover_image) {
            updatePayload.cover_image = cover_image;
        }

        let updated = await BooksRepository.updateBook(
            user_generated_id,
            book_generated_id,
            updatePayload
        )
          if (!updated) {
      throw new Error("Book not found");
    }

        return updated
    }

    // delete book
    static async deleteBookService(user_generated_id : string , book_generated_id : string){
        let result = await BooksRepository.deleteBook(user_generated_id,book_generated_id)

        if(!result){
            throw new Error("Book not found")
        }

        return result
    }
}