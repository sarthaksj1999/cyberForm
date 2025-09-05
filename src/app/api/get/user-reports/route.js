import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
import Report from "@/app/utils/models/report.js";
import { NextResponse } from "next/server";

// GET  /api/get/user-reports  -> returns list of reports for logged-in user
export const GET = authMiddleware(async (req) => {
  try {
    const { id: userId } = req.user; // Changed from _id to id for Sequelize

    // Fetch reports using Sequelize syntax
    const reports = await Report.findAll({
      where: { user_id: userId },
      order: [["created_at", "DESC"]],
      attributes: [
        "unique_id",
        "company_name",
        "created_at",
        "p_value",
        "rating",
      ],
    });

    return NextResponse.json({ success: true, data: reports });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
});
