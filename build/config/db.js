"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getClient = void 0;
const mongodb_1 = require("mongodb");
const dns_1 = __importDefault(require("dns"));
// ======================================================
// FORCE DNS
// ======================================================
dns_1.default.setServers(["8.8.8.8", "1.1.1.1"]);
// ======================================================
// MONGODB CLIENT
// ======================================================
let client;
// ======================================================
// CONNECT DATABASE
// ======================================================
const connectDB = async () => {
    try {
        console.log("DNS:", dns_1.default.getServers());
        console.log("Connecting to MongoDB...");
        client = new mongodb_1.MongoClient(process.env.MONGO_URI);
        await client.connect();
        console.log("MongoDB Connected");
        console.log("Database : master");
    }
    catch (error) {
        console.error("MongoDB Connection Failed");
        console.error(error);
        process.exit(1);
    }
};
// ======================================================
// GET CLIENT
// ======================================================
const getClient = async () => {
    if (!client) {
        throw new Error("MongoDB is not connected.");
    }
    return client;
};
exports.getClient = getClient;
exports.default = connectDB;
