const { verifyToken, authorizeRole } = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { getDB } = require("../secureconnect.mongodb");
const { createUser } = require("../models/User");

// Signup
router.post("/signup", async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const db = getDB();

        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await db.collection("users").findOne({ email });

        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }

        const result = await createUser(username, email, password);

        res.status(201).json({
            message: "User registered successfully",
            id: result.insertedId
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        const db = getDB();

        const user = await db.collection("users").findOne({ email });

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            message: "Login successful",
            token: token
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// Protected Route
router.get("/profile", verifyToken, (req, res) => {
    res.json({
        message: "Welcome! You accessed a protected route.",
        user: req.user
    });
});

// Admin Route
router.get("/admin", verifyToken, authorizeRole("admin"), (req, res) => {
    res.json({
        message: "Welcome Admin!"
    });
});

module.exports = router;