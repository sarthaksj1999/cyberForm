import connectDB from "@/app/utils/config/db";
// import { generateOTP } from "@/app/utils/services/authService";

async function getUserModel() {
  const models = await connectDB();
  return models.User;
}

export async function POST(req) {
  try {
    const { email } = await req.json();

    // OTP functionality commented out for integration with existing login system
    /*
    // check user in not already exist
    // Ensure DB and models are initialized
    const User = await getUserModel();

    // **Check if user exists**
    const existingUser = await User.findOne({ where: { email } });
    if (!existingUser) {
      return Response.json(
        {
          error: "User with this email is not registered",
          status: "not-exist",
        },
        { status: 400 }
      );
    }

    const response = await generateOTP(email);

    // Agar error object aaya to response error dena chahiye
    if (response.error) {
      return Response.json(response, { status: 400 });
    }

    return Response.json(response, { status: 200 });
    */

    // Return success response without OTP generation
    return Response.json(
      { message: "User login OTP generation disabled" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Generate OTP API Error:", error);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
