import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/dbsql.js";
import userRoutes from "./routes/users.js";

dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Test DB connection & sync models
sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Database connected...");
    return sequelize.sync(); // create tables if not exist
  })
  .then(() => console.log("✅ Models synced"))
  .catch((err) => console.error("❌ DB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
