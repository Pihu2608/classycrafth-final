const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: "classycrafth"
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log("🗄️ Database in use: classycrafth");

  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
