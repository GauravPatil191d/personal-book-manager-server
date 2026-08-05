"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_service_1 = __importDefault(require("./user_service"));
class UserController {
    static async createUserController(req, res) {
        try {
            const { name, mobile, email, password } = req.body;
            if (!name ||
                !email ||
                !mobile ||
                !password) {
                return res.status(400).json({
                    message: "All fields are required"
                });
            }
            await user_service_1.default.createUserService(name, mobile, email, password);
            return res.status(201).json({
                message: "User created successfully.",
            });
        }
        catch (error) {
            return res.status(500).json({
                message: error.message,
            });
        }
    }
}
exports.default = UserController;
