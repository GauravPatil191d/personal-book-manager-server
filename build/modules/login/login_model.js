"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LoginEntity {
    session_generated_id;
    user_generated_id;
    jwt_token;
    login_time;
    logout_time;
    is_active;
    constructor(data) {
        this.session_generated_id = data.session_generated_id;
        this.user_generated_id = data.user_generated_id;
        this.jwt_token = data.jwt_token;
        this.login_time = data.login_time;
        this.logout_time = data.logout_time;
        this.is_active = data.is_active;
    }
}
exports.default = LoginEntity;
