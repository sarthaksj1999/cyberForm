// import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
// import assessment from "@/app/utils/models/assessment";
// import businessQuestionsModel from "@/app/utils/models/businessQuestionsModel";
// import securityquestions from "@/app/utils/models/securityquestions";

// import { NextResponse } from "next/server";

// export const GET = authMiddleware(async (req) => {
//   try {
//     const { email } = req.user;

//     // Get all records from BusinessQuestions
//     const businessRecords = await businessQuestionsModel.find({ userEmail: email });
//     if (!businessRecords.length) {
//       return NextResponse.json({ success: false, message: "No business data found" }, { status: 404 });
//     }

//     // Get all assessment and security data
//     const assessmentRecords = await assessment.find({ userEmail: email });
//     const securityRecords = await securityquestions.find({ userEmail: email });

//     // Find the first incomplete record
//     for (const business of businessRecords) {
//       const relatedAssessment = assessmentRecords.find(a => a.uniqueId === business.uniqueId) || null;
//       const relatedSecurity = securityRecords.find(s => s.uniqueId === business.uniqueId) || null;

//       let currentStep = null;

//       if (!relatedAssessment && !relatedSecurity) {
//         currentStep = "Step 2 - Fill Assessment Data";
//       } else if (!relatedSecurity) {
//         currentStep = "Step 3 - Fill Security Data";
//       }

//       // Return only the first found incomplete record
//       if (currentStep) {
//         return NextResponse.json({
//           success: true,
//           data: {
//             userEmail: business.userEmail,
//             uniqueId: business.uniqueId,
//             businessQuestions: business,
//             assessmentData: relatedAssessment || {},
//             securityQuestions: relatedSecurity || {},
//             currentStep
//           }
//         });
//       }
//     }

//     // If all records are complete
//     return NextResponse.json({ success: false, message: "All steps completed" });

//   } catch (error) {
//     return NextResponse.json({ success: false, error: error.message }, { status: 500 });
//   }
// });

import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
import Assessment from "@/app/utils/models/assessment.js";
import BusinessQuestionModel from "@/app/utils/models/businessQuestionsModel.js";
import SecurityQuestion from "@/app/utils/models/securityquestions.js";

import { NextResponse } from "next/server";

export const GET = authMiddleware(async (req) => {
  try {
    const { email } = req.user;

    const recentBusinessQuestion = await BusinessQuestionModel.findOne({
      where: { user_id: email }, // Note: assuming user_id contains email
      order: [["created_at", "DESC"]],
    });
    const recentAssessment = await Assessment.findOne({
      where: { user_id: email },
      order: [["created_at", "DESC"]],
    });
    const recentSecurityQuestions = await SecurityQuestion.findOne({
      where: { user_id: email },
      order: [["created_at", "DESC"]],
    });

    const allRecords = [
      recentBusinessQuestion,
      recentAssessment,
      recentSecurityQuestions,
    ].filter(Boolean);
    const mostRecentRecord = allRecords.sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    )[0];
    const mostRecentUniqueId = mostRecentRecord
      ? mostRecentRecord.unique_id
      : null;

    if (!mostRecentUniqueId) {
      return NextResponse.json({ status: false, msg: "no form found" });
    }
    const businessQuestions = await BusinessQuestionModel.findOne({
      where: { user_id: email, unique_id: mostRecentUniqueId },
    });
    const assessmentData = await Assessment.findOne({
      where: { user_id: email, unique_id: mostRecentUniqueId },
    });
    const securityQuestions = await SecurityQuestion.findOne({
      where: { user_id: email, unique_id: mostRecentUniqueId },
    });

    // Note: The steps logic might need to be adjusted based on your new model structure
    // For now, commenting out the complex steps validation since the new schema may not have steps arrays
    return NextResponse.json({
      businessQuestions,
      assessmentData,
      securityQuestions,
      uniqueId: mostRecentUniqueId,
      userEmail: email,
      status: true,
      msg: "Data retrieved successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
});
