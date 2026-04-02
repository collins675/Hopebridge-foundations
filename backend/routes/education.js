const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all education records
router.get("/", (req, res) => {
    db.query("SELECT * FROM education", (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to fetch data" });
        }
        res.json(results);
    });
});

// POST new education record
router.post("/", (req, res) => {
    const { childId, schoolName, enrollmentDate, grade, status, notes } = req.body;

    const sql = `
    INSERT INTO education (childId, schoolName, enrollmentDate, grade, status, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

    db.query(sql, [childId, schoolName, enrollmentDate, grade, status, notes], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Insert failed" });
        }
        res.json({ message: "Education enrollment added successfully" });
    });
});

// PUT update education record
router.put("/:id", (req, res) => {
    const { id } = req.params;
    const { childId, schoolName, enrollmentDate, grade, status, notes } = req.body;

    const sql = `
    UPDATE education
    SET childId = ?, schoolName = ?, enrollmentDate = ?, grade = ?, status = ?, notes = ?
    WHERE id = ?
  `;

    db.query(sql, [childId, schoolName, enrollmentDate, grade, status, notes, id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Update failed" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Education record not found" });
        }

        res.json({ message: "Education record updated successfully" });
    });
});

// DELETE education record
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM education WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Delete failed" });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Education record not found" });
        }

        res.json({ message: "Education record deleted successfully" });
    });
});

module.exports = router;