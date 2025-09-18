// db.js
import mongoose from "mongoose";
import 'dotenv/config';

export default async function connectToDatabase() {
  const uri = process.env.MONGO_URI; // ✅ match your .env

  if (!uri) {
    throw new Error("MONGO_URI is missing. Check your .env file.");
  }

  try {
    mongoose.set("strictQuery", true); // optional
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected:", uri);
  } catch (err) {
    console.error("❌ Database connection failed:", err);
    throw err;
  }
}
