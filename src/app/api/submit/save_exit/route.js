import { initializeDatabase } from "@/app/utils/config/init.js";
import connectDB from "@/app/utils/config/db.js";
import {
  saveOrUpdateAssessment,
  saveOrUpdateBusinessQuestion,
  saveOrUpdateSecurityQuestion,
  saveStepService,
  temp_save_Assessment,
  temp_save_BusinessQuestion,
  temp_save_SecurityQuestion,
} from "@/app/utils/services/formservices";
import {
  getReport,
  saveReportService,
} from "@/app/utils/services/reportService";
import { sendSaveExitEmail } from "@/app/utils/services/emailService";

export const POST = async (req) => {
  try {
    // Initialize DB and get models
    await initializeDatabase();
    const { User } = await connectDB();
    const body = await req.json();
    const { businessQuestions, assessmentData, securityQuestions, step } = body;

    const email = body?.businessQuestions?.email;
    const namee = body?.businessQuestions?.name;

    // Find or create user using Sequelize upsert
    const [user, created] = await User.upsert({ email });
    // upsert returns an instance (or [instance, created]). Normalize id access.
    const userId = user?.id ?? user?.dataValues?.id;
    let uniqueId = "";
    const generateUniqueString = () => {
      const randomNum = Math.floor(100000 + Math.random() * 900000); // 6-digit random number
      const timestamp = Date.now(); // Current timestamp in milliseconds
      return `${randomNum}${timestamp}`;
    };
    console.log(body?.uniqueId);

    uniqueId = body?.uniqueId || generateUniqueString();

    //   console.log(body);

    if (!assessmentData || !businessQuestions || !securityQuestions) {
      return Response.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const removeEmptyValues = (obj) => {
      // console.log(5);

      Object.keys(obj).forEach((key) => {
        const value = obj[key];

        // Agar value empty string, null, undefined ya empty array hai toh delete kar do
        if (
          value === "" ||
          value === null ||
          value === undefined ||
          (Array.isArray(value) && value.length === 0)
        ) {
          delete obj[key]; // ✅ `delete` keyword se key remove ho jayegi
        }
      });
    };

    removeEmptyValues(securityQuestions);

    console.log(5);

    const renameArrayItem = (array, oldValue, newValue) => {
      return array.map((item) => (item === oldValue ? newValue : item));
    };

    // Directly update `data.remoteAccessTypes`
    if (
      securityQuestions?.remoteAccessTypes?.includes(
        "Executive Leadership (CEO, CFO, etc)"
      )
    ) {
      securityQuestions.remoteAccessTypes = renameArrayItem(
        securityQuestions.remoteAccessTypes,
        "Executive Leadership (CEO, CFO, etc)",
        "Executive Leadership (CEO, CFO, etc.)"
      );
    }
    //   console.log(232323);

    // console.log(securityQuestions);

    // assessmentData.assessmentScore= +assessmentData.assessmentScore;

    assessmentData.assessmentScore = assessmentData.assessmentScore
      ? +assessmentData.assessmentScore
      : 0;

    //   const reportData = await getReport({businessQuestions,assessmentData,securityQuestions});

    // Remove base64 incident file if present
    if (securityQuestions?.incidentFile) {
      delete securityQuestions.incidentFile;
    }

    const savedBusiness = await temp_save_BusinessQuestion(
      userId,
      uniqueId,
      businessQuestions
    );
    console.log("secsave");

    const savedAssessment = await temp_save_Assessment(
      userId,
      uniqueId,
      assessmentData
    );
    console.log(555555);

    const savedSecurity = await temp_save_SecurityQuestion(
      userId,
      uniqueId,
      securityQuestions
    );
    console.log("secsave");

    const savedData = await saveStepService(
      userId,
      uniqueId,
      savedBusiness?.id ?? savedBusiness?.dataValues?.id,
      savedAssessment?.id ?? savedAssessment?.dataValues?.id,
      savedSecurity?.id ?? savedSecurity?.dataValues?.id,
      step
    );
    console.log(savedData);

    // Send save and exit email to user
    try {
      const emailResult = await sendSaveExitEmail(email, namee);
      console.log("Save and exit email sent:", emailResult.message);
    } catch (emailError) {
      console.error("Failed to send save and exit email:", emailError);
      // Don't fail the save operation if email fails
    }

    // const savedReport = await

    return Response.json({ success: true, savedData });
  } catch (error) {
    return Response.json({ success: false, error: error }, { status: 500 });
  }
};
