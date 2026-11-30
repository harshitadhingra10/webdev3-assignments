const { MongoClient } = require("mongodb");
const { MONGO_URI, DB_NAME } = require("./config/db");

let client;
let db;

async function connectDB() {
    try {
        client = new MongoClient(MONGO_URI);
        await client.connect();

        db = client.db(DB_NAME);

        console.log("MongoDB Connected Successfully");

        return db;
    } catch (error) {
        console.log("Database Connection Failed:", error);
        process.exit(1);
    }
}

function getDB() {
    return db;
}

module.exports = { connectDB, getDB };