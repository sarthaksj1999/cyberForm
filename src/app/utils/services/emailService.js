import nodemailer from "nodemailer";
import { conf } from "../config/conf";

// OTP email functionality commented out for integration with existing login system
/*
export async function sendOTP(email, otp) {
  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: conf.smtpUser,
        pass: conf.smtpPass,
      },
    });
await transporter.sendMail({
  from: `"Cyber Security" <${conf.smtpUser}>`,
  to: email,
  subject: "🔐 Your Verification Code",
  html: `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f9fafb; padding: 30px;">
      <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); overflow: hidden;">
        
        <!-- Header -->
        <div style="background: linear-gradient(90deg, #1e3a8a, #2563eb); padding: 20px; text-align: center;">
          <h1 style="color: #fff; margin: 0; font-size: 22px;">Cyber Security</h1>
        </div>
        
        <!-- Body -->
        <div style="padding: 30px; text-align: center;">
          <h2 style="color: #111827; margin-bottom: 10px;">Your Verification Code</h2>
          <p style="color: #6b7280; font-size: 15px; margin-bottom: 25px;">
            Use the code below to complete your verification.  
            This code is valid for <strong>10 minutes</strong>.
          </p>
          
          <div style="display: inline-block; padding: 15px 30px; background: #f3f4f6; border-radius: 8px; border: 1px solid #e5e7eb;">
            <span style="font-size: 28px; font-weight: bold; letter-spacing: 4px; color: #1e3a8a;">${otp}</span>
          </div>
          
          <p style="margin-top: 25px; color: #6b7280; font-size: 14px;">
            If you didn’t request this code, please ignore this email.
          </p>
        </div>
        
        <!-- Footer -->
        <div style="background: #f9fafb; padding: 15px; text-align: center; font-size: 12px; color: #9ca3af;">
          © ${new Date().getFullYear()} Cyber Security. All rights reserved.
        </div>
      </div>
    </div>
  `
});


    // console.log(`📩 OTP sent to ${email}`);
    return { message: "OTP email sent successfully" };
  } catch (error) {
    // console.error("Error sending OTP:", error);
    return { error: "Failed to send OTP email" };
  }
}
*/

// Placeholder function that returns success without sending OTP email
export async function sendOTP(email, otp) {
  // console.log(`📩 OTP sending disabled for ${email}`);
  return {
    message: "OTP email sending disabled - using existing login system",
  };
}

export async function sendSaveExitEmail(email, namee) {
  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: conf.smtpUser,
        pass: conf.smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Cyber Security" <${conf.smtpUser}>`,
      to: email,
      subject: "Continue Your Cyber Security Assessment",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <p style="color: #666; font-size: 16px;">Hi ${namee},</p>
          <p style="color: #666; font-size: 16px;">We know things get busy - no worries.</p>
          <p style="color: #666; font-size: 16px;">Your Cyber Insurability Assessment has been saved. Click the link below to jump back exactly where you left off:</p>
          <div style="background-color: #007bff; padding: 15px; text-align: center; margin: 20px 0; border-radius: 5px;">
            <a href="http://3.108.47.165:3000/submit-form?get_past_data=true" style="color: white; text-decoration: none; font-size: 16px; font-weight: bold;">Resume Assessment</a>
          </div>
          <p style="color: #666; font-size: 14px;">This secure link will stay active for 3 months from today. If you did not start this assessment, please ignore this email.</p>
          <p style="color: #666; font-size: 16px;">Need help? Contact us at support@lexirating.com.</p>
          <p style="color: #666; font-size: 16px; margin-top: 30px;">Best,<br>The Cyber Security Team</p>
        </div>
      `,
    });

    return { message: "Save and exit email sent successfully" };
  } catch (error) {
    console.error("Error sending save and exit email:", error);
    return { error: "Failed to send save and exit email" };
  }
}
