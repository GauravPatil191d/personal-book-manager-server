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

// MIDDLEWARE

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);

// Public router 
app.use("/user",userRouter)
app.use("/auth",loginRouter)
app.use("/books",booksRouter)
 

app.get("/", (_, res) => {
  res.send("Personal Book Manager API Running");
});


// Start server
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