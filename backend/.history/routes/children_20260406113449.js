const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ GET all children from database
router.get("/", (req, res) => {
  const sql = "SELECT * FROM hopebridge.children";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error fetching children");
    }n

    res.json(results);
  });
});

// ✅ POST new child to database
router.post("/", (req, res) => {
  const { FirstName, LastName, DateOfBirth, Gender, DateRescued, Status } = req.body;

  const sql = `
    INSERT INTO hopebridge.children 
    (FirstName, LastName, DateOfBirth, Gender, DateRescued, Status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [FirstName, LastName, DateOfBirth, Gender, DateRescued, Status],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Error saving child");
      }

      res.json({ message: "Child saved to database" });
    }
  );
});

// ✅ PUT update child
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { FirstName, LastName, DateOfBirth, Gender, DateRescued, Status } = req.body;

  const sql = `
    UPDATE hopebridge.children 
    SET FirstName = ?, LastName = ?, DateOfBirth = ?, Gender = ?, DateRescued = ?, Status = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [FirstName, LastName, DateOfBirth, Gender, DateRescued, Status, id],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Error updating child");
      }

      if (result.affectedRows === 0) {
        return res.status(404).send("Child not found");
      }

      res.json({ message: "Child updated successfully" });
    }
  );
});

// ✅ DELETE child
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM hopebridge.children WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error deleting child");
    }

    if (result.affectedRows === 0) {
      return res.status(404).send("Child not found");
    }

    res.json({ message: "Child deleted successfully" });
  });
});

module.exports = router;