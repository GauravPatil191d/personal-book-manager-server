"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class UserEntity {
    user_generated_id;
    name;
    email;
    mobile;
    password;
    createdAt;
    updatedAt;
    constructor(data) {
        this.user_generated_id = data.user_generated_id;
        this.name = data.name;
        this.email = data.email;
        this.mobile = data.mobile;
        this.password = data.password;
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
    }
}
exports.default = UserEntity;
