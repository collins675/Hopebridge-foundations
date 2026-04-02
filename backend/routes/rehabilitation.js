const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all rehabilitation records
router.get("/", (req, res) => {
  db.query("SELECT * FROM rehabilitation", (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch data" });
    }
    res.json(results);
  });
});

// POST new rehabilitation record
router.post("/", (req, res) => {
  const { childId, status, startDate, notes } = req.body;

  const sql = `
    INSERT INTO rehabilitation (childId, status, startDate, notes)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [childId, status, startDate, notes], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Insert failed" });
    }
    res.json({ message: "Rehabilitation added successfully" });
  });
});

// PUT update rehabilitation record
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { childId, status, startDate, notes } = req.body;

  const sql = `
    UPDATE rehabilitation 
    SET childId = ?, status = ?, startDate = ?, notes = ?
    WHERE id = ?
  `;

  db.query(sql, [childId, status, startDate, notes, id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Update failed" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Rehabilitation record not found" });
    }

    res.json({ message: "Rehabilitation updated successfully" });
  });
});

// DELETE rehabilitation record
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM rehabilitation WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Delete failed" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Rehabilitation record not found" });
    }

    res.json({ message: "Rehabilitation deleted successfully" });
  });
});

module.exports = router;