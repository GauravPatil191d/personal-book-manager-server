const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://gauravpatil191d_db_user:35Z0S8QrAkBTwC2W@personal-book-manager.pdfdo2u.mongodb.net/personal-book-manager?retryWrites=true&w=majority&appName=personal-book-manager";

async function run() {
  try {
    const client = new MongoClient(uri);

    console.log("Connecting...");

    await client.connect();

    console.log("✅ Connected Successfully");

    await client.close();
  } catch (err) {
    console.error(err);
  }
}

run();  