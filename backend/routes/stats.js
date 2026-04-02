const express = require("express");
const router = express.Router();
const db = require("../db");

// GET stats for dashboard
router.get("/", (req, res) => {
    // Query for total children
    const childrenQuery = "SELECT COUNT(*) as total FROM children";

    // Query for children in rehabilitation (count all records)
    const rehabQuery = "SELECT COUNT(*) as total FROM rehabilitation";

    // Query for children enrolled in education
    const enrolledQuery = "SELECT COUNT(*) as total FROM education";

    // Query for total donations
    const donationsQuery = "SELECT COALESCE(SUM(amount), 0) as total FROM donations";

    db.query(childrenQuery, (err, childrenResult) => {
        if (err) {
            console.error("Error fetching children count:", err);
            return res.status(500).json({ error: "Failed to fetch stats" });
        }

        db.query(rehabQuery, (err, rehabResult) => {
            if (err) {
                console.error("Error fetching rehab count:", err);
                return res.status(500).json({ error: "Failed to fetch stats" });
            }

            db.query(enrolledQuery, (err, enrolledResult) => {
                if (err) {
                    console.error("Error fetching enrolled count:", err);
                    return res.status(500).json({ error: "Failed to fetch stats" });
                }

                db.query(donationsQuery, (err, donationsResult) => {
                    if (err) {
                        console.error("Error fetching donations:", err);
                        return res.status(500).json({ error: "Failed to fetch stats" });
                    }

                    res.json({
                        childrenRescued: childrenResult[0].total,
                        inRehabilitation: rehabResult[0].total,
                        enrolledInSchool: enrolledResult[0].total,
                        totalDonations: donationsResult[0].total || 0
                    });
                });
            });
        });
    });
});

module.exports = router;