// import { generateOTP } from "@/app/utils/services/authService";

export async function POST(req) {
  try {
    // OTP functionality commented out for integration with existing login system
    /*
      const { email } = await req.json();
      const response = await generateOTP(email);
      
      // Agar error object aaya to response error dena chahiye
      if (response.error) {
        return Response.json(response, { status: 400 });
      }
      
      return Response.json(response, { status: 200 });
      */

    // Return success response without OTP generation
    return Response.json(
      { message: "OTP generation disabled" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Generate OTP API Error:", error);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
