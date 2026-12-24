
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const reportRoutes = require("./routes/reportRoutes");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// CORS Configuration
app.use(cors({
    origin: [
        "https://smart-waste-managemant-1.onrender.com"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

app.use(express.json());

// Connect MongoDB
connectDB();

// Authentication API
app.use("/api/auth", authRoutes);

// Waste Report API
app.use("/api/reports", reportRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Smart Waste Management System Running");
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
