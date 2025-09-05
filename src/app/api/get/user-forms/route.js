import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
import Assessment from "@/app/utils/models/assessment.js";
import BusinessQuestionsModel from "@/app/utils/models/businessQuestionsModel.js";
import SecurityQuestions from "@/app/utils/models/securityquestions.js";
import { NextResponse } from "next/server";

export const GET = authMiddleware(async (req) => {
  try {
    const { email } = req.user; // Authenticated user email

    // Find all records for the user using Sequelize syntax
    const businessRecords = await BusinessQuestionsModel.findAll({
      where: { user_id: email }, // Note: assuming user_id contains email, adjust if needed
    });
    const assessmentRecords = await Assessment.findAll({
      where: { user_id: email },
    });
    const securityRecords = await SecurityQuestions.findAll({
      where: { user_id: email },
    });

    if (!businessRecords.length) {
      return NextResponse.json(
        { success: false, message: "No data found" },
        { status: 404 }
      );
    }

    // Map businessQuestions unique_id to corresponding assessment & security data
    const combinedData = businessRecords.map((business) => {
      const relatedAssessment =
        assessmentRecords.find((a) => a.unique_id === business.unique_id) || {};
      const relatedSecurity =
        securityRecords.find((s) => s.unique_id === business.unique_id) || {};

      return {
        userEmail: business.user_id,
        uniqueId: business.unique_id,
        businessQuestions: business,
        assessmentData: relatedAssessment,
        securityQuestions: relatedSecurity,
      };
    });

    return NextResponse.json({ success: true, data: combinedData });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
});
