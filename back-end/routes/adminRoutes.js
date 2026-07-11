const express = require("express");
const router = express.Router();
const pool = require("../db");

// ADD machine part
const { auth } = require("../middleware/authMiddleware");

router.post("/machine-part-materials", auth, async (req, res) => {
  const { machine_part_id, processed_material_id, quantity_required } =
    req.body;

  try {
    const result = await pool.query(
      `
            INSERT INTO machine_part_materials
            (
                machine_part_id,
                processed_material_id,
                quantity_required
            )
            VALUES ($1,$2,$3)
            RETURNING *;
            `,
      [machine_part_id, processed_material_id, quantity_required],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Unable to add material.",
    });
  }
});

router.get("/machine-parts/:machineId", auth, async (req, res) => {
  const { machineId } = req.params;

  try {
    const result = await pool.query(
      `
      SELECT *
      FROM machine_parts
      WHERE machine_id = $1
      ORDER BY id;
      `,
      [machineId],
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Unable to fetch machine parts.",
    });
  }
});
router.get("/machine-part-materials/:partId", auth, async (req, res) => {
  const { partId } = req.params;

  try {
    const result = await pool.query(
      `
      SELECT
          mpm.id,
          mpm.machine_part_id,
          mpm.quantity_required,
          pm.id AS processed_material_id,
          pm.name,
          pm.unit
      FROM machine_part_materials mpm
      JOIN processed_materials pm
          ON pm.id = mpm.processed_material_id
      WHERE mpm.machine_part_id = $1
      ORDER BY pm.name;
      `,
      [partId],
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Unable to fetch part materials.",
    });
  }
});
router.get("/machines", auth, async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM machines ORDER BY id DESC");

    res.json(result.rows);
  } catch (err) {
    console.error(err);

    res.status(500).send("Error fetching machines");
  }
});
router.post("/machine-parts/:machineId", auth, async (req, res) => {
  const { machineId } = req.params;
  const { part_name } = req.body;

  try {
    const result = await pool.query(
      `
      INSERT INTO machine_parts (machine_id, part_name)
      VALUES ($1, $2)
      RETURNING *
      `,
      [machineId, part_name],
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating part");
  }
});
router.post("/machines", auth, async (req, res) => {
  const { name, image_url } = req.body;

  try {
    const result = await pool.query(
      `
      INSERT INTO machines
      (
        name,
        image_url
      )
      VALUES ($1, $2)
      RETURNING *;
      `,
      [name, image_url],
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Unable to create machine.",
    });
  }
});
module.exports = router;
