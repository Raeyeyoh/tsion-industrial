const express = require("express");

const router = express.Router();

const pool = require("../db");

// GET all processed materials
const { auth } = require("../middleware/authMiddleware");
router.get("/", auth, async (req, res) => {
  try {
    const result = await pool.query(
      `
      SELECT *
      FROM processed_materials
      ORDER BY id DESC
      `,
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Unable to fetch processed inventory.",
    });
  }
});

module.exports = router;
