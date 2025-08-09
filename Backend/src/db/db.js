const mongoose = require("mongoose");

async function connectDb() {
    try {
        if (!process.env.MONGO_DB) {
            throw new Error("MONGO_DB connection string is missing in .env");
        }

        await mongoose.connect(process.env.MONGO_DB, {
            serverSelectionTimeoutMS: 5000 // Prevents long hangs
        });

        console.log("✅ Database Connected");
    } catch (err) {
        console.error("❌ Database connection error:", err.message);
        throw err; // Pass error to server.js
    }
}

module.exports = connectDb;
