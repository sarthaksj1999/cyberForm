import connectDB from "@/app/utils/config/db";
import { authMiddleware } from "@/app/utils/middlewares/authMiddleware";
import { del_step_, saveOrUpdateAssessment, saveOrUpdateBusinessQuestion, saveOrUpdateSecurityQuestion, temp_save_Assessment, temp_save_BusinessQuestion, temp_save_SecurityQuestion } from "@/app/utils/services/formservices";
import { getReport, saveReportService } from "@/app/utils/services/reportService";




export const POST = authMiddleware(async (req) => {
    try {
      await connectDB();
      const { user } = req;

      const body = await req.json();

     const email =user.email;
     const userId = user._id;
      let uniqueId = "";
          const generateUniqueString = () => {
            const randomNum = Math.floor(100000 + Math.random() * 900000); // 6-digit random number
            const timestamp = Date.now(); // Current timestamp in milliseconds
            return `${randomNum}${timestamp}`;
          };
          uniqueId =  body?.uniqueId || generateUniqueString();
      
      // console.log(body);
      const {  businessQuestions,assessmentData,securityQuestions } = body
  
      if (!assessmentData || !businessQuestions|| !securityQuestions) {
        return Response.json({ success: false, error: "Missing required fields" }, { status: 400 });
      }

      // console.log(businessQuestions);
      // console.log(assessmentData);
      // console.log(securityQuestions);
      
      // console.log("ffffffrrr -----");

      // console.log(securityQuestions);

      const removeEmptyValues = (obj) => {
        // console.log(5);
        
        Object.keys(obj).forEach(key => {
          const value = obj[key];
      
          // Agar value empty string, null, undefined ya empty array hai toh delete kar do
          if (value === "" || value === null || value === undefined || 
              (Array.isArray(value) && value.length === 0)) {
            delete obj[key];  // ✅ `delete` keyword se key remove ho jayegi
          }
        });
      };
      

        removeEmptyValues(securityQuestions);  
  
  
    

   
     

      ["employeeCount", "annualRevenue", "revenue2023", "revenue2022"].forEach(
        (key) =>{ console.log(businessQuestions[key]);
        
           businessQuestions[key] = businessQuestions[key].replace(/,/g, "")
          //  console.log(businessQuestions[key]);
          }
      );

       assessmentData.assessmentScore= +assessmentData.assessmentScore;
      
      assessmentData.assessmentScore = assessmentData.assessmentScore 
      ? +assessmentData.assessmentScore 
      : 0;
     
      // Extract incident file (base64 string) if present
      const incidentFile = securityQuestions?.incidentFile || "";
      if (incidentFile) {
        delete securityQuestions.incidentFile;
      }
      const reportData = await getReport({businessQuestions,assessmentData,securityQuestions,incidentFile});


      const otherData= {
        company_region:businessQuestions.region,
        company_country:businessQuestions.country,
        company_empCount:businessQuestions.employeeCount,
        company_annualRevenue:businessQuestions.annualRevenue,
        company_primaryIndustry:businessQuestions.primaryIndustry,
      }

  
        const savedBusiness = await temp_save_BusinessQuestion(userId, uniqueId, businessQuestions);
        const savedAssessment = await temp_save_Assessment(userId, uniqueId, assessmentData);
        const savedSecurity = await temp_save_SecurityQuestion(userId, uniqueId, {...securityQuestions,incidentFileUrl:reportData.file_url || ""});
        const deleteoldSteps = await del_step_(userId, uniqueId);


        console.log("reportData dfefefgef is -------");
        console.log(reportData);

        const savedReport = await saveReportService(userId, uniqueId, reportData.model_result,reportData.file_url);
        // const savedReport = await 
      
      return Response.json({ success: true, reportData:{...reportData.model_result,...otherData,file_url:reportData.file_url} });
    } catch (error) {
      console.log("--------"+ typeof error);
      
      console.log("++++"+ error.message);
      
      return Response.json({ success: false, error:error.message ||error }, { status: 500 });
    }
  });