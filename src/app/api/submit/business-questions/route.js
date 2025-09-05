import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
import { saveOrUpdateBusinessQuestion } from "@/app/utils/services/formservices";

export const POST = authMiddleware(async (req) => {
  try {
    const { user } = req;

    const body = await req.json();
    // console.log(body);
    const { uniqueId, businessQuestions } = body;

    if (!uniqueId || !businessQuestions) {
      return Response.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const data = await saveOrUpdateBusinessQuestion(
      user.email,
      uniqueId,
      businessQuestions
    );
    return Response.json({ success: true, data });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
});
