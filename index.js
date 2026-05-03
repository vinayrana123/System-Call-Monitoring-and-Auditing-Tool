require("dotenv").config();
const express = require("express");
const path = require("path");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use("/api/auth",       require("./routes/auth"));
app.use("/api/dashboard",  require("./routes/dashboard"));
app.use("/api/monitoring", require("./routes/monitoring"));
app.use("/api/logs",       require("./routes/logs"));
app.use("/api/reports",    require("./routes/reports"));
app.use("/api/settings",   require("./routes/settings"));
app.use("/api/alerts",     require("./routes/alerts"));
app.use("/api/syscalls",   require("./routes/syscalls"));
app.use("/api/processes",  require("./routes/processes"));
app.use("/api/simulation", require("./routes/simulation"));

// Serve static frontend
app.use(express.static(path.join(__dirname, "public")));

// Fallback: serve index.html for unknown routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
