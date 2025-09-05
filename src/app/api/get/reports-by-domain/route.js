import connectDB from "@/app/utils/config/db";
import BusinessQuestionModel from "@/app/utils/models/businessQuestionsModel";
import Report from "@/app/utils/models/report";
import { NextResponse } from "next/server";

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function GET(req) {
  try {
    await connectDB();

    const email = req.nextUrl.searchParams.get("email");
    if (!email) {
      return NextResponse.json(
        { success: false, error: "Missing email parameter" },
        { status: 400 }
      );
    }

    const parts = String(email).toLowerCase().split("@");
    if (parts.length < 2 || !parts[1]) {
      return NextResponse.json(
        { success: false, error: "Invalid email format" },
        { status: 400 }
      );
    }

    const domain = parts[1];
    const domainRegex = new RegExp(`@${escapeRegExp(domain)}$`, "i");

    const businessDocs = await BusinessQuestionModel.find({
      "businessQuestions.email": { $regex: domainRegex },
    })
      .select("uniqueId businessQuestions.email createdAt")
      .lean();

    if (!businessDocs.length) {
      return NextResponse.json({ success: true, data: [] });
    }

    const uniqueIds = businessDocs.map((doc) => doc.uniqueId);
    const emailByUniqueId = businessDocs.reduce((acc, doc) => {
      acc[doc.uniqueId] = doc.businessQuestions?.email || null;
      return acc;
    }, {});

    const reports = await Report.find({ uniqueId: { $in: uniqueIds } })
      .select("uniqueId company_name Rating recommendations createdAt Total")
      .sort({ createdAt: -1 })
      .lean();

    const data = reports.map((r) => ({
      uniqueId: r.uniqueId,
      company_name: r.company_name || "",
      email: emailByUniqueId[r.uniqueId] || null,
      rating: r.Rating || "U",
      new_estimated_total_loss: r?.recommendations?.new_estimated_total_loss ?? null,
      new_overall_likelihood_of_breach: r?.recommendations?.new_overall_likelihood_of_breach ?? null,
      total_loss_with_coverage: r?.Total?.total_loss_with_coverage ?? null,
      date: r.createdAt,
    }));

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || "Server error" },
      { status: 500 }
    );
  }
}


