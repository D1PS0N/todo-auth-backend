require("dotenv").config();

const cors = require("cors");
const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoute");
const taskRoutes = require("./routes/taskRoute");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware to read JSON request bodies
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173"
}));

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

// Start server after database connection
const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not set in .env");
    }

    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  }
};

startServer();
