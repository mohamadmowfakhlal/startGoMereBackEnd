const express = require("express");
const cors = require("cors");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require("./routes/auth");
const rideRoutes = require("./routes/rides");

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/rides", rideRoutes);

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
