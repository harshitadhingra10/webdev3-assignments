const { getDB } = require("../secureconnect.mongodb");

async function createNote(note) {
    const db = getDB();
    return await db.collection("notes").insertOne(note);
}

module.exports = { createNote };