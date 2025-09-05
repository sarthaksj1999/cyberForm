import connectDB from "@/app/utils/config/db";
import usermodel from "@/app/utils/models/usermodel";
import securityquestions from "@/app/utils/models/securityquestions";

export const POST = async (req) => {
  try {
    await connectDB();
    const body = await req.json();
    const { email, rating } = body;

    if (!email || !rating) {
      return Response.json({ success: false, error: "Email and rating are required" }, { status: 400 });
    }

    if (rating < 1 || rating > 5) {
      return Response.json({ success: false, error: "Rating must be between 1 and 5" }, { status: 400 });
    }

    // Find or create user
    const user = await usermodel.findOneAndUpdate(
      { email },
      { email },
      { upsert: true, new: true }
    );

    // Generate a unique ID for this session
    const generateUniqueString = () => {
      const randomNum = Math.floor(100000 + Math.random() * 900000); // 6-digit random number
      const timestamp = Date.now(); // Current timestamp in milliseconds
      return `${randomNum}${timestamp}`;
    };

    const uniqueId = generateUniqueString();

    // Save rating in security questions - this will be the initial rating entry
    // When user submits form later, this rating will be preserved and merged with other data
    await securityquestions.findOneAndUpdate(
      { userId: user._id },
      { 
        userId: user._id, 
        uniqueId,
        securityQuestions: { rating }
      },
      { upsert: true, new: true }
    );

    return Response.json({ 
      success: true, 
      message: "Rating saved successfully",
      uniqueId 
    });

  } catch (error) {
    console.error("Save rating error:", error);
    return Response.json({ success: false, error: "Failed to save rating" }, { status: 500 });
  }
};