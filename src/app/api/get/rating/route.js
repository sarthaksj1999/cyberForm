import connectDB from "@/app/utils/config/db";
import usermodel from "@/app/utils/models/usermodel";
import securityquestions from "@/app/utils/models/securityquestions";

export const POST = async (req) => {
  try {
    await connectDB();
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return Response.json({ success: false, error: "Email is required" }, { status: 400 });
    }

    // Find user
    const user = await usermodel.findOne({ email });
    if (!user) {
      return Response.json({ success: false, error: "User not found" }, { status: 404 });
    }

    // Get rating from security questions
    const securityData = await securityquestions.findOne({ userId: user._id });
    const rating = securityData?.securityQuestions?.rating || null;

    return Response.json({ 
      success: true, 
      rating,
      email
    });

  } catch (error) {
    console.error("Get rating error:", error);
    return Response.json({ success: false, error: "Failed to retrieve rating" }, { status: 500 });
  }
};