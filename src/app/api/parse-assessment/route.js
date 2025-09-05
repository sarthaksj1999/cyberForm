import connectDB from "@/app/utils/config/db";
import { parseAssessment } from "@/app/utils/services/reportService";

export const POST = async (req) => {
  try {
    await connectDB();

    // Parse multipart/form-data
    const formData = await req.formData();
    const file = formData.get("file");
    const assessmentType = formData.get("assessmentType");

    if (!file) {
      return Response.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    if (!assessmentType) {
      return Response.json({ success: false, error: "Assessment type is required" }, { status: 400 });
    }

    // Validate file type
    if (file.type !== "application/pdf") {
      return Response.json({ success: false, error: "Only PDF files are allowed" }, { status: 400 });
    }

    // Validate file size (150MB limit)
    const maxSize = 150 * 1024 * 1024; // 150MB in bytes
    if (file.size > maxSize) {
      return Response.json({ success: false, error: "File size must be less than 150MB" }, { status: 400 });
    }

    // Call the parse assessment service
    const result = await parseAssessment(file, assessmentType);

    return Response.json(result);
  } catch (error) {
    console.error("Error in parse assessment API:", error);
    return Response.json({ 
      success: false, 
      error: error.message || "Internal server error" 
    }, { status: 500 });
  }
};