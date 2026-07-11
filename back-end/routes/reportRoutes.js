const express = require("express");

const router = express.Router();

const pool = require("../db");

const { auth } = require("../middleware/authMiddleware");

// GET REPORTS
router.get("/", auth, async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM reports
      ORDER BY created_at DESC
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).send("Error loading reports");
  }
});

// CREATE REPORT
router.post("/", auth, async (req, res) => {
  const { body } = req.body;
  try {
    const result = await pool.query(
      `
      INSERT INTO reports
      (body, generated_by)
      VALUES ($1, $2)
      RETURNING *
      `,
      [body, req.user.id],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).send("Error saving report");
  }
});

module.exports = router;
