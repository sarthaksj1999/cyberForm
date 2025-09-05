import { NextResponse } from "next/server";
import connectDB from "@/app/utils/config/db";

function flattenObject(obj, prefix = "") {
  const result = {};
  Object.entries(obj || {}).forEach(([key, value]) => {
    const prefKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(result, flattenObject(value, prefKey));
    } else {
      result[prefKey] = value;
    }
  });
  return result;
}

export async function GET() {
  try {
    const models = await connectDB();
    const { BusinessQuestionModel, SecurityQuestions, Assessment, Report } =
      models;

    // Fetch all rows
    const businessDocs = await BusinessQuestionModel.findAll({ raw: true });
    const securityDocs = await SecurityQuestions.findAll({ raw: true });
    const assessmentDocs = await Assessment.findAll({ raw: true });
    const reportDocs = await Report.findAll({ raw: true });

    const securityMap = {};
    securityDocs.forEach((doc) => (securityMap[doc.unique_id] = doc));
    const assessmentMap = {};
    assessmentDocs.forEach((doc) => (assessmentMap[doc.unique_id] = doc));
    const reportMap = {};
    reportDocs.forEach((doc) => (reportMap[doc.unique_id] = doc));

    const aggregated = businessDocs.map((doc) => {
      const merged = {
        uniqueId: doc.unique_id,
        userId: doc.user_id,
        stepCompleted: doc.step_completed || "",
        ...doc,
        ...assessmentMap[doc.unique_id],
        ...securityMap[doc.unique_id],
        ...reportMap[doc.unique_id],
      };
      let flattened = flattenObject(merged);
      flattened.createdAt = doc.created_at;
      return flattened;
    });

    return NextResponse.json({ success: true, data: aggregated });
  } catch (error) {
    console.error("Admin all-reports error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Server Error" },
      { status: 500 }
    );
  }
}
