export interface Book{
    book_generated_id:string;
    user_generated_id :string;
    title:string;
    author:string;
    description:string;
    cover_image: string;
    notes: string;
    tags: string[];
    status:string;
    created_at:Date;
    updated_at:Date;
}

export default class BookEntity implements Book{
    book_generated_id:string;
    user_generated_id :string;
    title:string;
    author:string;
    description:string;
    cover_image: string;
    notes: string;
    tags: string[];
    status:string;
    created_at:Date;
    updated_at:Date;

    constructor(data:Book){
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
        this.updated_at = data.updated_at
    }
}