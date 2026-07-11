require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./db");
const rawMaterialRoutes = require("./routes/rawMaterialRoutes");
const authRoutes = require("./routes/authRoutes");
const processingRoutes = require("./routes/processingRoutes");
const financeRoutes = require("./routes/financeRoutes");
const adminRoutes = require("./routes/adminRoutes");
const processedMaterialRoutes = require("./routes/processedMaterialRoutes");
const reportRoutes = require("./routes/reportRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database connection error");
  }
});

app.use("/api/raw-materials", rawMaterialRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/process", processingRoutes);
app.use("/api/finance", financeRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/processed-materials", processedMaterialRoutes);
app.use("/api/reports", reportRoutes);
