import dotenv from "dotenv";
dotenv.config();

import { initializeDatabase } from "./src/app/utils/config/init.js";
import User from "./src/app/utils/models/usermodel.js";

async function testSequelizeSetup() {
  try {
    console.log("🔄 Testing Sequelize MySQL setup...");

    // Initialize database
    await initializeDatabase();

    // Test creating a user
    const testUser = await User.create({
      email: "test@example.com",
      otp: "123456",
      otpExpires: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes from now
    });

    console.log("✅ User created successfully:", testUser.toJSON());

    // Test finding the user
    const foundUser = await User.findOne({
      where: { email: "test@example.com" },
    });
    console.log("✅ User found:", foundUser ? foundUser.email : "Not found");

    // Clean up test data
    await User.destroy({ where: { email: "test@example.com" } });
    console.log("✅ Test data cleaned up");

    console.log("🎉 Sequelize setup test completed successfully!");
  } catch (error) {
    console.error("❌ Test failed:", error);
  } finally {
    process.exit(0);
  }
}

testSequelizeSetup();
