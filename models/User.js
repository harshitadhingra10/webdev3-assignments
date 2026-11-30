const { getDB } = require("../secureconnect.mongodb");
const bcrypt = require("bcrypt");

async function createUser(username, email, password) {
    const db = getDB();

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
        username,
        email,
        password: hashedPassword,
        role: "user"
    };

    const result = await db.collection("users").insertOne(user);

    return result;
}

module.exports = { createUser };