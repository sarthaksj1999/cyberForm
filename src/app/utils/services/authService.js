import jwt from "jsonwebtoken";
import { Op } from "sequelize";
import User from "../models/usermodel.js";
import { conf } from "../config/conf.js";
import { initializeDatabase } from "../config/init.js";
// import { sendOTP } from "./emailService.js";

// OTP functionality commented out for integration with existing login system
/*
export async function generateOTP(email) {
  try {
    await initializeDatabase();
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry

    const [user, created] = await User.upsert({
      email,
      otp,
      otpExpires,
    });

    const emailResponse = await sendOTP(email, otp);
    if (emailResponse.error) {
      return { error: emailResponse.error };
    }

    return { message: "Verification Code sent to email" };
  } catch (error) {
    console.error("Generate OTP Service Error:", error);
    return { error: "Failed to generate Code. Please try again." };
  }
}

export async function verifyOTP(email, otp) {
  try {
    await initializeDatabase();
    const user = await User.findOne({
      where: {
        email,
        otp,
        otpExpires: {
          [Op.gt]: new Date(),
        },
      },
    });

    if (!user) {
      return { error: "Invalid or expired Verification Code" };
    }

    const token = jwt.sign({ email: user.email, id: user.id }, conf.jwtSecret, {
      expiresIn: "1h",
    });

    // OTP verify hone ke baad remove kar dena
    await user.update({
      otp: null,
      otpExpires: null,
    });

    return { message: " Code verified", token, email };
  } catch (error) {
    console.error("Verify Code Service Error:", error);
    return { error: "Failed to verify  Code. Please try again." };
  }
}
*/

// Placeholder functions that return success without OTP logic
export async function generateOTP(email) {
  return { message: "OTP generation disabled - using existing login system" };
}

export async function verifyOTP(email, otp) {
  // For integration purposes, generate a token directly
  const token = jwt.sign({ email: email, id: 1 }, conf.jwtSecret, {
    expiresIn: "1h",
  });
  return {
    message: "OTP verification disabled - using existing login system",
    token,
    email,
  };
}
