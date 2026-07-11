const express = require("express");

const router = express.Router();

const pool = require("../db");
const { auth } = require("../middleware/authMiddleware");
router.get("/machine-status/:machineId", auth, async (req, res) => {
  const { machineId } = req.params;

  try {
    const result = await pool.query(
      `
      SELECT
        mp.id,
        mp.part_name,
        mp.quantity_required,

        pm.quantity AS available_quantity,

        pm.name AS processed_material_name,

        m.name AS machine_name,
        m.image_url

      FROM machine_parts mp

      LEFT JOIN processed_materials pm
      ON mp.processed_material_id = pm.id

      LEFT JOIN machines m
      ON mp.machine_id = m.id

      WHERE mp.machine_id = $1
      `,
      [machineId],
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).send("Error loading machine status");
  }
});

module.exports = router;
