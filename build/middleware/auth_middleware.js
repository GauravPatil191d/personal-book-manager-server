"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const jwt_1 = __importDefault(require("../utility/jwt"));
class AuthMiddleware {
    static async authenticate(req, res, next) {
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
            const decoded = jwt_1.default.verifyToken(token);
            // Attach user
            req.user = decoded;
            next();
        }
        catch (error) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }
    }
}
exports.default = AuthMiddleware;
