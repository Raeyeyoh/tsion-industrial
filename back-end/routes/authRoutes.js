const express = require("express");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const router = express.Router();

const pool = require("../db");
const { auth, adminOnly } = require("../middleware/authMiddleware");

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({
      message: "Username and password are required.",
    });
  }
  try {
    const result = await pool.query("SELECT * FROM users WHERE username = $1", [
      username,
    ]);

    if (result.rows.length === 0) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    const user = result.rows[0];
    validPassword = password === user.password;

    //const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(401).json({
        message: "Invalid username or password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "1d",
      },
    );

    res.json({
      token,
      role: user.role,
      name: user.name,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "An unexpected error occurred.",
    });
  }
});
router.post("/register", auth, adminOnly, async (req, res) => {
  const { name, username, password, role } = req.body;
  if (!name || !username || !password || !role) {
    return res.status(400).json({
      message: "All fields are required.",
    });
  }
  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 characters long.",
    });
  }
  const existing = await pool.query("SELECT id FROM users WHERE username=$1", [
    username,
  ]);

  if (existing.rows.length > 0) {
    return res.status(401).json({
      message: "Invalid username or password.",
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `
      INSERT INTO users (name, username, password, role)
      VALUES ($1, $2, $3, $4)
      RETURNING id, name, username, role
      `,
      [name, username, hashedPassword, role],
    );

    res.status(201).json({
      message: "User created successfully.",
      user: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "An unexpected error occurred.",
    });
  }
});

module.exports = router;
