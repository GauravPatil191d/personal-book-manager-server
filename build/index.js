"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const path_1 = __importDefault(require("path"));
const db_1 = __importDefault(require("./config/db"));
const user_router_1 = __importDefault(require("./modules/users/user_router"));
const login_router_1 = __importDefault(require("./modules/login/login_router"));
const books_router_1 = __importDefault(require("./modules/books/books_router"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: [
        "https://personal-book-manager-admin.vercel.app",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    credentials: true,
}));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use("/uploads", express_1.default.static(path_1.default.join(process.cwd(), "uploads")));
app.use("/user", user_router_1.default);
app.use("/auth", login_router_1.default);
app.use("/books", books_router_1.default);
app.get("/", (_, res) => {
    res.send("Personal Book Manager API Running");
});
const PORT = process.env.PORT || 8000;
const startServer = async () => {
    try {
        await (0, db_1.default)();
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    }
    catch (error) {
        console.error("Failed to start server");
        console.error(error);
        process.exit(1);
    }
};
startServer();
