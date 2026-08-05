"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const books_controller_1 = __importDefault(require("./books_controller"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth_middleware"));
const multer_1 = __importDefault(require("../../config/multer"));
const booksRouter = (0, express_1.Router)();
booksRouter.post("/create-book", auth_middleware_1.default.authenticate, multer_1.default.single("cover_image"), books_controller_1.default.createBookController);
booksRouter.get("/get-all-books", auth_middleware_1.default.authenticate, books_controller_1.default.getAllBooksController);
booksRouter.post("/get-book-by-id", auth_middleware_1.default.authenticate, books_controller_1.default.getBookByIdController);
booksRouter.post("/update-book", auth_middleware_1.default.authenticate, multer_1.default.single("cover_image"), books_controller_1.default.updateBookController);
booksRouter.post("/delete-book", auth_middleware_1.default.authenticate, books_controller_1.default.deleteBookController);
exports.default = booksRouter;
