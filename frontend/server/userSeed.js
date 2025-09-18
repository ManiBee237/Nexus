import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import connectToDatabase from "./db/db.js"; // corrected spelling

const userRegister = async () => {
  try {
    // connect to MongoDB
    await connectToDatabase();

    // check if user already exists
    const existingUser = await User.findOne({ email: "jpmanibharathi@gmail.com" });
    if (existingUser) {
      console.log("User already exists!");
      return;
    }

    // hash password
    const hashPassword = await bcrypt.hash("admin@123", 10);

    // create user
    const newUser = new User({
      name: "Mani Bharathi",
      email: "jpmanibharathi@gmail.com",
      password: hashPassword,
      role: "Super Admin",
      profileImage: "https://randomuser.me/api/portraits/men/1.jpg"
    });

    await newUser.save();
    console.log("✅ User created successfully");
  } catch (error) {
    console.error("❌ Error creating user:", error);
  } finally {
    mongoose.connection.close(); // close DB connection when done
  }
};

userRegister();
