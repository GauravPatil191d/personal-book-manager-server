"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const crypto_1 = __importDefault(require("crypto"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const user_repository_1 = __importDefault(require("./user_repository"));
const user_model_1 = __importDefault(require("./user_model"));
class UserService {
    static async createUserService(name, mobile, email, password) {
        // checl if email exists
        const emailExist = await user_repository_1.default.checkEmailExist(email);
        if (emailExist) {
            throw new Error("Email Already Exist");
        }
        // check if mobile number exist 
        const checkMobile = await user_repository_1.default.checkMobileNumberExist(mobile);
        if (checkMobile) {
            throw new Error("Mobile number already exist");
        }
        const hashedPass = await bcrypt_1.default.hash(password, 10);
        const user = new user_model_1.default({
            user_generated_id: crypto_1.default.randomUUID(),
            name,
            mobile,
            email,
            password: hashedPass,
            createdAt: new Date(),
            updatedAt: new Date()
        });
        return await user_repository_1.default.createUser(user);
    }
}
exports.default = UserService;
