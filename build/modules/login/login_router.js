"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const login_controller_1 = __importDefault(require("./login_controller"));
const auth_middleware_1 = __importDefault(require("../../middleware/auth_middleware"));
const loginRouter = (0, express_1.Router)();
loginRouter.post("/login", login_controller_1.default.loginController);
loginRouter.post("/logout", auth_middleware_1.default.authenticate, login_controller_1.default.logoutController);
exports.default = loginRouter;
