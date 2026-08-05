"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const crypto_1 = __importDefault(require("crypto"));
const bcrypt_1 = __importDefault(require("bcrypt"));
const login_repository_1 = __importDefault(require("./login_repository"));
const jwt_1 = __importDefault(require("../../utility/jwt"));
const login_model_1 = __importDefault(require("./login_model"));
class LoginService {
    // login user
    static async loginService(email, password) {
        const user = await login_repository_1.default.getUserByEmail(email);
        if (!user) {
            throw new Error("User not found :/");
        }
        const isPasswordCorrect = await bcrypt_1.default.compare(password, user.password);
        if (!isPasswordCorrect) {
            throw new Error("Password is Invalid !!!");
        }
        // generate the jwt token
        const token = jwt_1.default.generateToken(user.user_generated_id);
        const login = new login_model_1.default({
            session_generated_id: crypto_1.default.randomUUID(),
            user_generated_id: user.user_generated_id,
            jwt_token: token,
            login_time: new Date(),
            logout_time: undefined,
            is_active: true
        });
        await login_repository_1.default.createLoginSession(login);
        return {
            token,
            user
        };
    }
    // logout user
    static async logoutService(jwt_token) {
        const result = await login_repository_1.default.logoutSession(jwt_token);
        if (result.modifiedCount === 0) {
            throw new Error("Session not found");
        }
        return result;
    }
}
exports.default = LoginService;
