import { initializeDatabase, getModels } from "../config/init.js";

async function models() {
  await initializeDatabase();
  return getModels();
}

export async function saveOrUpdateBusinessQuestion(
  userId,
  uniqueId,
  businessQuestions
) {
  try {
    const { BusinessQuestionModel } = await models();

    // Check if the document already exists
    const existingRecord = await BusinessQuestionModel.findOne({
      where: { user_id: userId, unique_id: uniqueId },
    });

    if (existingRecord) {
      throw new Error("Record already exists. Insert operation aborted.");
    }

    // console.log(businessQuestions);

    // Insert new record - spreading the businessQuestions object to match individual fields
    return await BusinessQuestionModel.create({
      user_id: userId,
      unique_id: uniqueId,
      ...businessQuestions,
    });
  } catch (error) {
    console.log(error);
    throw new Error("Database Error: Unable to insert Business Question data.");
  }
}

export async function saveOrUpdateAssessment(userId, uniqueId, assessmentData) {
  try {
    const { Assessment, ContactPenTest } = await models();

    // Check if the document already exists
    const existingRecord = await Assessment.findOne({
      where: { user_id: userId, unique_id: uniqueId },
    });

    if (existingRecord) {
      throw new Error("Record already exists. Insert operation aborted.");
    }

    if (assessmentData?.contactData) {
      const contact = assessmentData.contactData;

      // contact save in db
      const contactDataSave = await ContactPenTest.create({
        user_id: userId,
        unique_id: uniqueId,
        ...contact,
      });
    }
    // console.log("fffg----assessment");

    // console.log(assessmentData);

    // Insert new record - spreading the assessmentData to match individual fields
    return await Assessment.create({
      user_id: userId,
      unique_id: uniqueId,
      ...assessmentData,
    });
  } catch (error) {
    console.log(error);

    throw new Error("Database Error: Unable to insert Assessment data.");
  }
}

export async function saveOrUpdateSecurityQuestion(
  userId,
  uniqueId,
  securityQuestions
) {
  try {
    // Check if the document already exists
    const { SecurityQuestions } = await models();

    const existingRecord = await SecurityQuestions.findOne({
      where: { user_id: userId, unique_id: uniqueId },
    });

    if (existingRecord) {
      throw new Error("Record already exists. Insert operation aborted.");
    }

    // Insert new record - spreading the securityQuestions to match individual fields
    return await SecurityQuestions.create({
      user_id: userId,
      unique_id: uniqueId,
      ...securityQuestions,
    });
  } catch (error) {
    throw new Error("Database Error: Unable to insert Security Question data.");
  }
}

export async function temp_save_BusinessQuestion(
  userId,
  uniqueId,
  businessQuestions
) {
  try {
    // Find and update if exists, otherwise create new
    const { BusinessQuestionModel } = await models();

    // Use Sequelize upsert method
    const [record, created] = await BusinessQuestionModel.upsert({
      user_id: userId,
      unique_id: uniqueId,
      ...businessQuestions,
    });

    return record;
  } catch (error) {
    console.log(error);
    throw new Error(
      "Database Error: Unable to save or update Business Question data."
    );
  }
}

export async function temp_save_Assessment(userId, uniqueId, assessmentData) {
  try {
    // Handle contact data first if exists
    const { Assessment, ContactPenTest } = await models();

    if (assessmentData?.contactData) {
      const contact = assessmentData.contactData;

      // Save or update contact info using Sequelize upsert
      await ContactPenTest.upsert({
        user_id: userId,
        unique_id: uniqueId,
        ...contact,
      });
    }

    // Save or update assessment using Sequelize upsert
    const [record, created] = await Assessment.upsert({
      user_id: userId,
      unique_id: uniqueId,
      ...assessmentData,
    });

    return record;
  } catch (error) {
    console.log(error);
    throw new Error(
      "Database Error: Unable to save or update Assessment data."
    );
  }
}

export async function temp_save_SecurityQuestion(
  userId,
  uniqueId,
  securityQuestions
) {
  try {
    // First, get existing data to preserve rating if it exists
    const { SecurityQuestions } = await models();

    const existingData = await SecurityQuestions.findOne({
      where: { user_id: userId },
    });
    let mergedSecurityQuestions = securityQuestions;

    // If there's existing data with a rating, preserve it
    if (existingData && existingData.rating) {
      mergedSecurityQuestions = {
        rating: existingData.rating,
        ...securityQuestions,
      };
    }

    // Use Sequelize upsert
    const [record, created] = await SecurityQuestions.upsert({
      user_id: userId,
      unique_id: uniqueId,
      ...mergedSecurityQuestions,
    });

    return record;
  } catch (error) {
    console.log(error);

    throw new Error(
      "Database Error: Unable to save or update Security Question data."
    );
  }
}

export async function saveStepService(
  userId,
  uniqueId,
  businessQuestionId,
  assessmentId,
  securityId,
  stepCompleted
) {
  try {
    const { ResumeSteps } = await models();

    const [record, created] = await ResumeSteps.upsert({
      user_id: userId,
      unique_id: uniqueId,
      business_question_id: businessQuestionId,
      assessment_id: assessmentId,
      security_id: securityId,
      step_completed: stepCompleted,
    });

    return { status: "success", data: record };
  } catch (error) {
    console.error("Error saving/updating resume step:", error);
    throw new Error("Database Error: Unable to save or update resume step.");
  }
}

export async function del_step_(userId, uniqueId) {
  try {
    const { ResumeSteps } = await models();

    const [record, created] = await ResumeSteps.upsert({
      user_id: userId,
      unique_id: uniqueId,
      step_completed: 0,
    });

    return { status: "success", data: record };
  } catch (error) {
    console.error("Error deleting resume step:", error);
    throw new Error("Database Error: Unable to save or update resume step.");
  }
}

// export async function saveOrUpdateBusinessQuestion(userId, uniqueId,step, businessQuestions) {
//     try {

//       // await connectDB();
//       return await BusinessQuestionModel.findOneAndUpdate(
//         { userId, uniqueId },
//         {
//           // $addToSet: { steps: { $each: step } },  // Ensures unique values are added to steps
//           businessQuestions // Directly assigning the new value to businessQuestions field
//         },
//         { upsert: true, new: true }
//       );
//     } catch (error) {
//       console.log(error);

//       throw new Error("Database    Error: Unable to process Business Question data.");
//     }
//   }

// export async function saveOrUpdateAssessment(userId,step, uniqueId, assessmentData) {
//   try {
//     // await connectDB();
//     return await assessment.findOneAndUpdate(
//       { userId, uniqueId },
//       {
//         // $addToSet: { steps: { $each: step } },  // Ensures unique values are added to steps
//         assessmentData // Directly assigning the new value to businessQuestions field
//       },
//       { upsert: true, new: true }
//     );
//   } catch (error) {
//     throw new Error("Database Error: Unable to process Assessment data.");
//   }
// }

// export async function saveOrUpdateSecurityQuestion(userId,step, uniqueId, securityQuestions) {
//   try {
//     // await connectDB();
//     return await securityquestions.findOneAndUpdate(
//       { userId, uniqueId },
//       {
//         // $addToSet: { steps: { $each: step } },  // Ensures unique values are added to steps
//         securityQuestions // Directly assigning the new value to businessQuestions field
//       },
//             { upsert: true, new: true }
//     );
//   } catch (error) {
//     throw new Error("Database Error: Unable to process Security Question data.");
//   }
// }
