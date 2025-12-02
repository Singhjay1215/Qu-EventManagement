import mongoose from "mongoose";
import User from "./src/models/User.js"; // path adjusted because your code is inside src/

async function createAdmin() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/event_mgmt");

    const existing = await User.findOne({ email: "admin@example.com" });
    if (existing) {
      console.log("Admin already exists!");
      process.exit(0);
    }

    const admin = await User.create({
      name: "Super Admin",
      email: "admin@example.com",
      password: "Admin@123",
      role: "admin",
    });

    console.log("Admin created successfully:", admin);
    process.exit(0);
  } catch (err) {
    console.error("Error creating admin:", err);
    process.exit(1);
  }
}

createAdmin();
