"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = require("../../config/db");
class LoginRepository {
    // get user by email
    static async getUserByEmail(email) {
        const client = await (0, db_1.getClient)();
        return await client.db("master").collection("users").findOne({ email });
    }
    //   create login session
    static async createLoginSession(login) {
        const client = await (0, db_1.getClient)();
        return await client.db("master").collection("session_logs").insertOne(login);
    }
    // get session by token
    static async getSessionByToken(jwt_token) {
        const client = await (0, db_1.getClient)();
        return await client.db("master").collection("session_logs").findOne({ jwt_token, is_active: true });
    }
    // logout session
    static async logoutSession(jwt_token) {
        const client = await (0, db_1.getClient)();
        return await client.db("master").collection("session_logs").updateOne({ jwt_token }, {
            $set: {
                is_active: false,
                logout_time: new Date()
            }
        });
    }
}
exports.default = LoginRepository;
