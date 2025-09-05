import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
import { saveOrUpdateSecurityQuestion } from "@/app/utils/services/formservices";


export const POST = authMiddleware(async (req) => {
    try {
      const { user } = req;
      const body= await req.json();
      // console.log(body);
      const { uniqueId, securityQuestions,step } = body
      
      if (!uniqueId || !securityQuestions) {
        return Response.json({ success: false, error: "Missing required fields" }, { status: 400 });
      }
  
      const data = await saveOrUpdateSecurityQuestion(user.email,step, uniqueId, securityQuestions);
      return Response.json({ success: true, data });
    } catch (error) {
      return Response.json({ success: false, error: error.message }, { status: 500 });
    }
  });