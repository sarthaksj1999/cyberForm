import createSequelize, {
  getSequelize,
  createSequelize as _createSequelize,
  getSequelize as _getSequelize,
} from "./sequelize.js";
import initUserModel from "../models/usermodel.js";
import initResumeSteps from "../models/resumeSteps.js";
import initReport from "../models/report.js";
import initBusinessQuestionModel from "../models/businessQuestionsModel.js";
import initAssessment from "../models/assessment.js";
import initSecurityQuestions from "../models/securityquestions.js";
import initContactPenTest from "../models/contactPenTest.js";

export const initializeDatabase = async () => {
  try {
    // Create or get cached Sequelize instance
    const sequelize = createSequelize();

    // Test the connection
    await sequelize.authenticate();
    console.log("Database connection established successfully.");

    // Initialize models (call initializer functions)
    const User = initUserModel(sequelize);
    const ResumeSteps = initResumeSteps(sequelize);
    const Report = initReport(sequelize);
    const BusinessQuestionModel = initBusinessQuestionModel(sequelize);
    const Assessment = initAssessment(sequelize);
    const SecurityQuestions = initSecurityQuestions(sequelize);
    const ContactPenTest = initContactPenTest(sequelize);

    // Setup associations that require model references
    try {
      ResumeSteps.belongsTo(User, { foreignKey: "user_id" });
      User.hasMany(ResumeSteps, { foreignKey: "user_id" });
    } catch (e) {
      // ignore if association already exists
    }

    // Sync is intentionally conservative: do not alter production schema here
    await sequelize.sync({ force: false, alter: false });
    console.log("Database models synchronized successfully.");

    // Cache models for later runtime access without importing them at module top-level
    globalThis.__models__ = globalThis.__models__ || {};
    globalThis.__models__.User = User;
    globalThis.__models__.ResumeSteps = ResumeSteps;
    globalThis.__models__.Report = Report;
    globalThis.__models__.BusinessQuestionModel = BusinessQuestionModel;
    globalThis.__models__.Assessment = Assessment;
    globalThis.__models__.SecurityQuestions = SecurityQuestions;
    globalThis.__models__.ContactPenTest = ContactPenTest;

    return sequelize;
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    throw error;
  }
};

export function getModels() {
  return globalThis.__models__ || {};
}

export { createSequelize as sequelize };
export default createSequelize;
