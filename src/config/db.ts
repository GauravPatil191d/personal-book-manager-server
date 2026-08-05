import { MongoClient } from "mongodb";
import dns from "dns";

// ======================================================
// FORCE DNS
// ======================================================

dns.setServers(["8.8.8.8", "1.1.1.1"]);

// ======================================================
// MONGODB CLIENT
// ======================================================

let client: MongoClient;

// ======================================================
// CONNECT DATABASE
// ======================================================

const connectDB = async (): Promise<void> => {
  try {
    console.log("DNS:", dns.getServers());
    console.log("Connecting to MongoDB...");

    client = new MongoClient(process.env.MONGO_URI as string);

    await client.connect();

    console.log("MongoDB Connected");
    console.log("Database : master");
  } catch (error) {
    console.error("MongoDB Connection Failed");
    console.error(error);
    process.exit(1);
  }
};

// ======================================================
// GET CLIENT
// ======================================================

export const getClient = async (): Promise<MongoClient> => {
  if (!client) {
    throw new Error("MongoDB is not connected.");
  }

  return client;
};

export default connectDB;