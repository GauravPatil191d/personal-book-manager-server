import { Router } from "express";

import LoginController from "./login_controller";
import AuthMiddleware from "../../middleware/auth_middleware";

const loginRouter = Router();
loginRouter.post(
  "/login",
  LoginController.loginController,
);

loginRouter.post(
    "/logout",
    AuthMiddleware.authenticate,
    LoginController.logoutController,
);
export default loginRouter;