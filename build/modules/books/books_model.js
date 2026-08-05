"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class BookEntity {
    book_generated_id;
    user_generated_id;
    title;
    author;
    description;
    cover_image;
    notes;
    tags;
    status;
    created_at;
    updated_at;
    constructor(data) {
        this.book_generated_id = data.book_generated_id;
        this.user_generated_id = data.user_generated_id;
        this.title = data.title;
        this.author = data.author;
        this.description = data.description;
        this.cover_image = data.cover_image;
        this.notes = data.notes;
        this.tags = data.tags;
        this.status = data.status;
        this.created_at = data.created_at;
        this.updated_at = data.updated_at;
    }
}
exports.default = BookEntity;
