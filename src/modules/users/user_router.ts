import { Router } from "express";

import UserController from "./user_controller";

const userRouter = Router();

userRouter.post(
  "/create-user",
  UserController.createUserController,
);

export default userRouter;