const express = require("express");
const router = express.Router();
const db = require("../db");

// POST new contact message
router.post("/", (req, res) => {
    const { name, email, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !subject || !message) {
        return res.status(400).send("All fields are required");
    }

    const sql = `
    INSERT INTO hopebridge.contact
    (name, email, subject, message)
    VALUES (?, ?, ?, ?)
  `;

    db.query(
        sql,
        [name, email, subject, message],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send("Error saving contact message");
            }

            res.json({ message: "Contact message saved successfully" });
        }
    );
});

// GET all contact messages (for admin purposes)
router.get("/", (req, res) => {
    const sql = "SELECT * FROM hopebridge.contact ORDER BY submittedAt DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error fetching contact messages");
        }

        res.json(results);
    });
});

module.exports = router;