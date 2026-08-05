"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const db_1 = require("../../config/db");
class UserRepository {
    // create user
    static async createUser(user) {
        const client = await (0, db_1.getClient)();
        return await client.db("master").collection("users").insertOne(user);
    }
    //   chek email exist
    static async checkEmailExist(email) {
        const client = await (0, db_1.getClient)();
        return await client.db("master").collection("users").findOne({ email });
    }
    // check mobile number exist
    static async checkMobileNumberExist(mobile) {
        const client = await (0, db_1.getClient)();
        return await client.db("master").collection("users").findOne({ mobile });
    }
    // get user by email
    static async getUserByEmail(email) {
        const client = await (0, db_1.getClient)();
        return await client.db("master").collection("users").findOne({ email });
    }
    // get user by generated id
    static async getUserByIdRepository(user_generated_id) {
        const client = await (0, db_1.getClient)();
        return await client
            .db("master")
            .collection("users")
            .findOne({ user_generated_id });
    }
    // update user 
    static async updateUserRepository(user_generated_id, payload) {
        const client = await (0, db_1.getClient)();
        const result = await client
            .db("master")
            .collection("users")
            .updateOne({ user_generated_id }, { $set: payload });
        return result.matchedCount > 0;
    }
}
exports.default = UserRepository;
