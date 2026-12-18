const mongoose = require('mongoose');

// When no MongoDB URI is configured, the API runs in DEMO mode:
// login works with built-in demo users and no database is required.
const DEMO_MODE = !process.env.MONGO_URI;

const connectDB = async () => {
  if (DEMO_MODE) {
    console.log('[HR Portal] MONGO_URI not set -> DEMO mode (in-memory users, no database)');
    return null;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
module.exports.DEMO_MODE = DEMO_MODE;
