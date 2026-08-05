import { NextFunction, Request, Response } from "express";

import JWT from "../utility/jwt";

export default class AuthMiddleware {
  static async authenticate(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const authorization = req.headers.authorization;

      if (!authorization) {
        return res.status(401).json({
          message: "Authorization token is required",
        });
      }
      // Remove "Bearer "
      const token = authorization.split(" ")[1];

      if (!token) {
        return res.status(401).json({
          message: "Invalid token",
        });
      }
      // vERIFY Token

      const decoded: any = JWT.verifyToken(token);
      // Attach user
      (req as any).user = decoded;

      next();
    } catch (error) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }
  }
}