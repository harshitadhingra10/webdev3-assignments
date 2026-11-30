require("dotenv").config();

const MONGO_URI = process.env.MONGO_URI;
const DB_NAME = "secureconnect";

module.exports = { MONGO_URI, DB_NAME };