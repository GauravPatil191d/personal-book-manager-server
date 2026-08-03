require("dotenv").config();

const { MongoClient } = require("mongodb");

const uri = process.env.MONGO_URI;

(async () => {
  try {
    console.log("Connecting...");
    const client = new MongoClient(uri);

    await client.connect();

    console.log("✅ Connected");

    await client.close();
  } catch (err) {
    console.error(err);
  }
})();