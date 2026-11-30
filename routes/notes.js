const express = require("express");
const router = express.Router();
const { ObjectId } = require("mongodb");
const { getDB } = require("../secureconnect.mongodb");
const { verifyToken } = require("../middleware/authMiddleware");

// Create Note
router.post("/", verifyToken, async (req, res) => {
    try {
        const db = getDB();

        const note = {
            title: req.body.title,
            content: req.body.content,
            owner: req.user.id,
            createdAt: new Date()
        };

        const result = await db.collection("notes").insertOne(note);

        res.status(201).json({
            message: "Note created successfully",
            id: result.insertedId
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Read Notes
router.get("/", verifyToken, async (req, res) => {
    const db = getDB();

    const notes = await db.collection("notes")
        .find({ owner: req.user.id })
        .toArray();

    res.json(notes);
});

// Update Note
router.put("/:id", verifyToken, async (req, res) => {
    try {
        const db = getDB();

        const result = await db.collection("notes").updateOne(
            {
                _id: new ObjectId(req.params.id),
                owner: req.user.id
            },
            {
                $set: {
                    title: req.body.title,
                    content: req.body.content
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.json({ message: "Note updated successfully" });
    } catch (error) {
        res.status(400).json({ message: "Invalid note ID" });
    }
});

// Delete Note
router.delete("/:id", verifyToken, async (req, res) => {
    try {
        const db = getDB();

        const result = await db.collection("notes").deleteOne({
            _id: new ObjectId(req.params.id),
            owner: req.user.id
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: "Note not found" });
        }

        res.json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: "Invalid note ID" });
    }
});

module.exports = router;