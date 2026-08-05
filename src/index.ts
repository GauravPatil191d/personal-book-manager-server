import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

import connectDB from "./config/db";

import userRouter from "./modules/users/user_router";
import loginRouter from "./modules/login/login_router";
import booksRouter from "./modules/books/books_router";

dotenv.config();

const app = express();
 

app.use(
  cors({
    origin: [
      "https://personal-book-manager-admin.vercel.app",
      "http://localhost:3000",
      "http://127.0.0.1:3000",
    ],
    credentials: true,
  })
);
 

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);
 

app.use("/user", userRouter);
app.use("/auth", loginRouter);
app.use("/books", booksRouter);
 

app.get("/", (_, res) => {
  res.send("Personal Book Manager API Running");
});
 
const PORT = process.env.PORT || 8000;

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server");
    console.error(error);
    process.exit(1);
  }
};

startServer();