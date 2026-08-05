"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const login_service_1 = __importDefault(require("./login_service"));
class LoginController {
    // Login User
    static async loginController(req, res) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({
                    message: "Email and Password are required",
                });
            }
            const response = await login_service_1.default.loginService(email, password);
            return res.status(200).json({
                message: "Login Successful",
                data: response,
            });
        }
        catch (error) {
            return res.status(500).json({
                message: error.message,
            });
        }
    }
    // logourt 
    static async logoutController(req, res) {
        try {
            const authorization = req.headers.authorization;
            if (!authorization) {
                return res.status(401).json({
                    message: "Authorization token is required",
                });
            }
            const token = authorization.split(" ")[1];
            await login_service_1.default.logoutService(token);
            return res.status(200).json({
                message: "Logout Successful",
            });
        }
        catch (error) {
            return res.status(500).json({
                message: error.message,
            });
        }
    }
}
exports.default = LoginController;
