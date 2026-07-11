const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET all materials
const { auth } = require("../middleware/authMiddleware");
router.get("/", auth, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM raw_materials ORDER BY id DESC",
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Unable to fetch inventory.",
    });
  }
});

// POST (insert or update)
router.post("/", auth, async (req, res) => {
  const { name, unit } = req.body;
  const quantity = Number(req.body.quantity);
  const cleanName = name.trim().toLowerCase();
  if (!name || !unit) {
    return res.status(400).json({
      message: "Name and unit are required.",
    });
  }

  if (Number.isNaN(quantity) || quantity <= 0) {
    return res.status(400).json({
      message: "Quantity must be greater than zero.",
    });
  }
  name.trim().toLowerCase();
  const cleanUnit = unit.trim().toLowerCase();
  try {
    const existing = await pool.query(
      "SELECT * FROM raw_materials WHERE LOWER(name) = $1",
      [cleanName],
    );

    if (existing.rows.length > 0) {
      const updated = await pool.query(
        "UPDATE raw_materials SET quantity = quantity + $1 WHERE LOWER(name) = $2 RETURNING *",
        [quantity, cleanName],
      );
      return res.status(200).json({
        message: "Inventory updated.",
        material: updated.rows[0],
      });
    } else {
      const inserted = await pool.query(
        "INSERT INTO raw_materials (name, quantity, unit) VALUES ($1, $2, $3) RETURNING *",
        [cleanName, quantity, unit],
      );
      return res.status(201).json({
        message: "Material added successfully.",
        material: inserted.rows[0],
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Error processing material");
  }
});

module.exports = router;
