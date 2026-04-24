const express = require("express");
const cors = require("cors");
require("dotenv").config();

const studentRoutes = require("./routes/students");
const marksRoutes = require("./routes/marks");
const errorHandler = require("./middleware/errorHandler");
const pool = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/students", studentRoutes);
app.use("/api/marks", marksRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

// Function to test database connection
async function testDatabaseConnection() {
  try {
    const client = await pool.connect();
    console.log('✅ Database connected successfully!');
    client.release();
    return true;
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
    return false;
  }
}

// Start server with database check
async function startServer() {
  const dbConnected = await testDatabaseConnection();

  if (dbConnected) {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } else {
    console.error('Server not started due to database connection failure');
    process.exit(1);
  }
}

startServer();
