import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
import assessment from "@/app/utils/models/assessment";
import businessQuestionsModel from "@/app/utils/models/businessQuestionsModel";
import Report from "@/app/utils/models/report";
import securityquestions from "@/app/utils/models/securityquestions";
import { NextResponse } from "next/server";

// GET /api/get/single-report?id=<uniqueId>
export const GET = authMiddleware(async (req) => {
  try {
    const uniqueId = req.nextUrl.searchParams.get("id");
    if (!uniqueId) {
      return NextResponse.json(
        { success: false, error: "Missing id parameter" },
        { status: 400 }
      );
    }

    const { _id: userId } = req.user;

    const report = await Report.findOne({ userId, uniqueId }).lean();
    const businessQuestions = await businessQuestionsModel.findOne({ userId, uniqueId }).lean();
    const assessmentt = await assessment.findOne({ userId, uniqueId }).lean();
    const securityQuestions = await securityquestions.findOne({ userId, uniqueId }).lean();

    if (!report) {
      return NextResponse.json(
        { success: false, error: "Report not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: { report, businessQuestions, assessmentt, securityQuestions } });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}); 