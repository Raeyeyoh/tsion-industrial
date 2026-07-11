const express = require("express");
const router = express.Router();
const pool = require("../db");

// PROCESS RAW → SEMI
const { auth } = require("../middleware/authMiddleware");

router.post("/", auth, async (req, res) => {
  const {
    raw_material_id,
    processed_material_name,
    quantity_used,
    quantity_produced,
    unit,
  } = req.body;

  if (!raw_material_id || !processed_material_name || !unit) {
    return res.status(400).json({
      message: "All fields are required.",
    });
  }

  if (Number(quantity_used) <= 0) {
    return res.status(400).json({
      message: "Quantity used must be greater than zero.",
    });
  }

  if (Number(quantity_produced) <= 0) {
    return res.status(400).json({
      message: "Quantity produced must be greater than zero.",
    });
  }
  const cleanUnit = unit.trim().toLowerCase();
  const cleanName = processed_material_name.trim().toLowerCase();
  const processed_by = req.user.id;
  try {
    await pool.query("BEGIN");

    const raw = await pool.query(
      "SELECT * FROM raw_materials WHERE id = $1 FOR UPDATE;",
      [raw_material_id],
    );

    if (raw.rows.length === 0) {
      await pool.query("ROLLBACK");
      return res.status(404).json({
        message: "Raw material not found.",
      });
    }

    const material = raw.rows[0];
    const allowedUnits = ["kg", "pcs", "litre", "bag", "ton"];

    if (!allowedUnits.includes(cleanUnit)) {
      await pool.query("ROLLBACK");

      return res.status(400).json({
        message: "Invalid unit.",
      });
    }
    if (Number(quantity_used) > Number(material.quantity)) {
      await pool.query("ROLLBACK");
      return res.status(400).json({
        message: "Insufficient raw material stock.",
      });
    }
    if (!cleanName) {
      await pool.query("ROLLBACK");

      return res.status(400).json({
        message: "Material name cannot be empty.",
      });
    }
    // 1️⃣ Reduce RAW material
    await pool.query(
      "UPDATE raw_materials SET quantity = quantity - $1 WHERE id = $2",
      [quantity_used, raw_material_id],
    );

    // 2️⃣ Add or update PROCESSED material
    const existing = await pool.query(
      "SELECT * FROM processed_materials WHERE LOWER(name) = LOWER($1)",
      [cleanName],
    );

    let processed_id;

    if (existing.rows.length > 0) {
      const updated = await pool.query(
        "UPDATE processed_materials SET quantity = quantity + $1 WHERE id = $2 RETURNING *",
        [quantity_produced, existing.rows[0].id],
      );
      processed_id = updated.rows[0].id;
    } else {
      const inserted = await pool.query(
        "INSERT INTO processed_materials (name, unit, quantity) VALUES ($1, $2, $3) RETURNING *",
        [cleanName, cleanUnit, quantity_produced],
      );
      processed_id = inserted.rows[0].id;
    }

    // 3️⃣ Log processing
    await pool.query(
      `INSERT INTO processing_logs 
      (raw_material_id, processed_material_id, quantity_used, quantity_produced, processed_by)
      VALUES ($1, $2, $3, $4, $5)`,
      [
        raw_material_id,
        processed_id,
        quantity_used,
        quantity_produced,
        processed_by,
      ],
    );

    // 4️⃣ Record transactions

    // RAW OUT
    await pool.query(
      `INSERT INTO material_transactions (material_id, type, quantity, added_by)
       VALUES ($1, 'OUT', $2, $3)`,
      [raw_material_id, quantity_used, processed_by],
    );

    // SEMI IN
    await pool.query(
      `INSERT INTO material_transactions (material_id, type, quantity, added_by)
       VALUES ($1, 'IN', $2, $3)`,
      [processed_id, quantity_produced, processed_by],
    );

    await pool.query("COMMIT");

    res.status(201).json({
      message: "Processing completed.",
    });
  } catch (err) {
    await pool.query("ROLLBACK");

    console.error(err);

    res.status(500).json({
      message: "Processing failed.",
    });
  }
});

module.exports = router;
