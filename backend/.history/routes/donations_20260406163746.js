const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all donations
router.get("/", (req, res) => {
    npm const sql = "SELECT * FROM hopebridge.donations";

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error fetching donations");
        }

        res.json(results);
    });
});

// POST new donation
router.post("/", (req, res) => {
    const { donorName, amount, donationDate, purpose, notes } = req.body;

    const sql = `
    INSERT INTO hopebridge.donations
    (donorName, amount, donationDate, purpose, notes)
    VALUES (?, ?, ?, ?, ?)
  `;

    db.query(
        sql,
        [donorName, amount, donationDate, purpose, notes],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send("Error saving donation");
            }

            res.json({ message: "Donation saved to database" });
        }
    );
});

// PUT update donation
router.put("/:id", (req, res) => {
    const { id } = req.params;
    const { donorName, amount, donationDate, purpose, notes } = req.body;

    const sql = `
    UPDATE hopebridge.donations
    SET donorName = ?, amount = ?, donationDate = ?, purpose = ?, notes = ?
    WHERE id = ?
  `;

    db.query(
        sql,
        [donorName, amount, donationDate, purpose, notes, id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send("Error updating donation");
            }

            if (result.affectedRows === 0) {
                return res.status(404).send("Donation not found");
            }

            res.json({ message: "Donation updated successfully" });
        }
    );
});

// DELETE donation
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM hopebridge.donations WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send("Error deleting donation");
        }

        if (result.affectedRows === 0) {
            return res.status(404).send("Donation not found");
        }

        res.json({ message: "Donation deleted successfully" });
    });
});

module.exports = router;