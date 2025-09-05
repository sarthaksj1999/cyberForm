import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
import { Op } from "sequelize";
import Assessment from "@/app/utils/models/assessment.js";
import BusinessQuestionsModel from "@/app/utils/models/businessQuestionsModel.js";
import ResumeSteps from "@/app/utils/models/resumeSteps.js";
import SecurityQuestions from "@/app/utils/models/securityquestions.js";
import { NextResponse } from "next/server";

export const GET = authMiddleware(async (req) => {
  try {
    const { user } = req;
    const userId = user.id; // Changed from _id to id for Sequelize

    const res = await ResumeSteps.findOne({
      where: { user_id: userId },
      order: [["updated_at", "DESC"]],
    });

    console.log(res);
    if (!res?.step_completed) {
      return NextResponse.json(
        { success: false, msg: "no data found . create new one" },
        { status: 200 }
      );
    }

    // Fetch related data separately
    let businessQuestions = {};
    let assessmentData = {};
    let securityQuestions = {};

    if (res.business_question_id) {
      const business = await BusinessQuestionsModel.findByPk(
        res.business_question_id
      );
      businessQuestions = business ? business.dataValues : {};
    }

    if (res.assessment_id) {
      const assessment = await Assessment.findByPk(res.assessment_id);
      assessmentData = assessment ? assessment.dataValues : {};
    }

    if (res.security_id) {
      const security = await SecurityQuestions.findByPk(res.security_id);
      securityQuestions = security ? security.dataValues : {};
    }

    const data = {
      id: res.id,
      uniqueId: res.unique_id,
      businessQuestions,
      securityQuestions,
      assessmentData,
      stepCompleted: res.step_completed,
    };

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
});
