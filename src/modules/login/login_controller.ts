import { Request, Response } from "express";

import LoginService from "./login_service";

export default class LoginController {

  // Login User
  static async loginController(
    req: Request,
    res: Response,
  ) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({
          message: "Email and Password are required",
        });
      }
      const response = await LoginService.loginService(
        email,
        password,
      );
      return res.status(200).json({
        message: "Login Successful",
        data: response,
      });
    } catch (error: any) {
      return res.status(500).json({
        message: error.message,
      });
    }
  }

 // logourt 

static async logoutController(
  req: Request,
  res: Response,
) {
  try {
    const authorization = req.headers.authorization;
    if (!authorization) {
      return res.status(401).json({
        message: "Authorization token is required",
      });
    }
    const token = authorization.split(" ")[1];
    await LoginService.logoutService(token);
    return res.status(200).json({
      message: "Logout Successful",
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
}
}