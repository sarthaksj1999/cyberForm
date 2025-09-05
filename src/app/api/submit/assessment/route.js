import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
import { saveOrUpdateAssessment } from "@/app/utils/services/formservices";

export const POST = authMiddleware(async (req) => {
  try {
    const { user } = req;
    const { uniqueId,step, assessmentData } = await req.json();

    if (!uniqueId || !assessmentData) {
      return Response.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    const data = await saveOrUpdateAssessment(user.email,step, uniqueId, assessmentData);
    return Response.json({ success: true, data });
  } catch (error) {
    return Response.json({ success: false, error: error.message }, { status: 500 });
  }
});
