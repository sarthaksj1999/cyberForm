import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { conf } from "@/app/utils/config/conf";
import connectDB from "@/app/utils/config/db";


export const GET = async (req) => {
  try {
    connectDB()
    const token = req.headers.get("authorization")?.split(" ")[1];
    if (!token) {
      return NextResponse.json({ success: false, error: "Unauthorized: No token provided" }, { status: 401 });
    }

    // Verify token
    try {
      const decoded = jwt.verify(token, conf.jwtSecret);
      return NextResponse.json({ success: true, user: decoded }, { status: 200 });
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return NextResponse.json({ success: false, error: "Token expired" }, { status: 401 });
      }
      return NextResponse.json({ success: false, error: "Invalid token" }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
};
