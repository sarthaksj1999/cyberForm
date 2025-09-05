// import { verifyOTP } from "@/app/utils/services/authService";

export async function POST(req) {
  try {
    // OTP functionality commented out for integration with existing login system
    /*
    const { email, otp } = await req.json();
    const response = await verifyOTP(email, otp);

    if (response.error) {
      console.log(response.error);
      
      return Response.json(response, { status: 400 });
    }

    return Response.json(response, { status: 200 });
    */

    // Return success response without OTP verification
    const { email } = await req.json();
    return Response.json(
      {
        message: "OTP verification disabled",
        token: "dummy-token",
        email: email,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Verify OTP API Error:", error);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
