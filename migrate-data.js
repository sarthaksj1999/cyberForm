import mongoose from "mongoose";
import dotenv from "dotenv";
import { initializeDatabase } from "./src/app/utils/config/init.js";
import User from "./src/app/utils/models/usermodel.js";
import BusinessQuestionModel from "./src/app/utils/models/businessQuestionsModel.js";
import Assessment from "./src/app/utils/models/assessment.js";
import SecurityQuestions from "./src/app/utils/models/securityquestions.js";
import Report from "./src/app/utils/models/report.js";
import ResumeSteps from "./src/app/utils/models/resumeSteps.js";
import ContactPenTest from "./src/app/utils/models/contactPenTest.js";

// Load environment variables
dotenv.config();

// MongoDB Schemas (recreate the old schemas for migration)
const userSchema = new mongoose.Schema(
  {
    email: String,
    otp: String,
    otpExpires: Date,
  },
  { timestamps: true }
);

const businessQuestionSchema = new mongoose.Schema(
  {
    userId: String,
    uniqueId: String,
    stepCompleted: String,
    businessQuestions: Object,
  },
  { timestamps: true }
);

const assessmentSchema = new mongoose.Schema(
  {
    userId: String,
    uniqueId: String,
    assessmentData: Object,
  },
  { timestamps: true }
);

const securityQuestionSchema = new mongoose.Schema(
  {
    userId: String,
    uniqueId: String,
    securityQuestions: Object,
  },
  { timestamps: true }
);

const reportSchema = new mongoose.Schema(
  {
    userId: String,
    uniqueId: String,
    // Add other report fields as needed
  },
  { timestamps: true }
);

const resumeStepsSchema = new mongoose.Schema(
  {
    userId: String,
    uniqueId: String,
    businessQuestionId: String,
    assessmentId: String,
    securityId: String,
    stepCompleted: Number,
  },
  { timestamps: true }
);

const contactPenTestSchema = new mongoose.Schema(
  {
    userId: String,
    uniqueId: String,
    apkOrIpa: String,
    companyName: String,
    email: String,
    fullName: String,
    phone: String,
    softwareUrl: String,
  },
  { timestamps: true }
);

// MongoDB Models
const MongoUser = mongoose.model("User", userSchema);
const MongoBusinessQuestion = mongoose.model(
  "BusinessQuestion",
  businessQuestionSchema
);
const MongoAssessment = mongoose.model("Assessment", assessmentSchema);
const MongoSecurityQuestion = mongoose.model(
  "SecurityQuestion",
  securityQuestionSchema
);
const MongoReport = mongoose.model("Report", reportSchema);
const MongoResumeSteps = mongoose.model("ResumeSteps", resumeStepsSchema);
const MongoContactPenTest = mongoose.model(
  "ContactPenTest",
  contactPenTestSchema
);

async function connectMongoDB() {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/cyber";
    await mongoose.connect(mongoUri);
    console.log("✅ Connected to MongoDB");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    throw error;
  }
}

async function migrateUsers() {
  console.log("🔄 Migrating Users...");
  try {
    const mongoUsers = await MongoUser.find({});
    console.log(`Found ${mongoUsers.length} users in MongoDB`);

    for (const mongoUser of mongoUsers) {
      const userData = {
        email: mongoUser.email,
        otp: mongoUser.otp,
        otpExpires: mongoUser.otpExpires,
        created_at: mongoUser.createdAt,
        updated_at: mongoUser.updatedAt,
      };

      // Check if user already exists
      const existingUser = await User.findOne({
        where: { email: userData.email },
      });
      if (existingUser) {
        console.log(`User ${userData.email} already exists, skipping...`);
        continue;
      }

      await User.create(userData);
      console.log(`✅ Migrated user: ${userData.email}`);
    }
  } catch (error) {
    console.error("❌ Error migrating users:", error);
  }
}

async function migrateBusinessQuestions() {
  console.log("🔄 Migrating Business Questions...");
  try {
    const mongoBusinessQuestions = await MongoBusinessQuestion.find({});
    console.log(
      `Found ${mongoBusinessQuestions.length} business questions in MongoDB`
    );

    for (const mongoBQ of mongoBusinessQuestions) {
      // Extract individual fields from the businessQuestions object
      const bq = mongoBQ.businessQuestions || {};

      const businessData = {
        user_id: mongoBQ.userId,
        unique_id: mongoBQ.uniqueId,
        step_completed: mongoBQ.stepCompleted,
        name: bq.name,
        phone: bq.phone,
        email: bq.email,
        company_name: bq.companyName,
        country: bq.country,
        region: bq.region,
        primary_industry: bq.primaryIndustry,
        employee_count: bq.employeeCount,
        annual_revenue: bq.annualRevenue,
        revenue_2023: bq.revenue2023,
        revenue_2022: bq.revenue2022,
        cyber_security_budget: bq.cyberSecurityBudget,
        regulations: Array.isArray(bq.regulations)
          ? JSON.stringify(bq.regulations)
          : null,
        personal_records: Array.isArray(bq.personalRecords)
          ? JSON.stringify(bq.personalRecords)
          : null,
        recent_breach: bq.recentBreach,
        incident_count: bq.incidentCount,
        data_exposed: Array.isArray(bq.dataExposed)
          ? JSON.stringify(bq.dataExposed)
          : null,
        records_exposed: bq.recordsExposed,
        incident_fixed: bq.incidentFixed,
        has_insurance: bq.hasInsurance,
        insurance_carrier: bq.insuranceCarrier,
        // Add more fields as needed based on your schema
        created_at: mongoBQ.createdAt,
        updated_at: mongoBQ.updatedAt,
      };

      // Check if record already exists
      const existing = await BusinessQuestionModel.findOne({
        where: {
          user_id: businessData.user_id,
          unique_id: businessData.unique_id,
        },
      });
      if (existing) {
        console.log(
          `Business question ${businessData.unique_id} already exists, skipping...`
        );
        continue;
      }

      await BusinessQuestionModel.create(businessData);
      console.log(`✅ Migrated business question: ${businessData.unique_id}`);
    }
  } catch (error) {
    console.error("❌ Error migrating business questions:", error);
  }
}

async function migrateAssessments() {
  console.log("🔄 Migrating Assessments...");
  try {
    const mongoAssessments = await MongoAssessment.find({});
    console.log(`Found ${mongoAssessments.length} assessments in MongoDB`);

    for (const mongoAssessment of mongoAssessments) {
      const ad = mongoAssessment.assessmentData || {};

      const assessmentData = {
        user_id: mongoAssessment.userId,
        unique_id: mongoAssessment.uniqueId,
        assessment_type: ad.assessmentType,
        score: ad.score,
        file_url: ad.fileUrl,
        vulnerability_data: ad.vulnerabilityData
          ? JSON.stringify(ad.vulnerabilityData)
          : null,
        created_at: mongoAssessment.createdAt,
        updated_at: mongoAssessment.updatedAt,
      };

      // Check if record already exists
      const existing = await Assessment.findOne({
        where: {
          user_id: assessmentData.user_id,
          unique_id: assessmentData.unique_id,
        },
      });
      if (existing) {
        console.log(
          `Assessment ${assessmentData.unique_id} already exists, skipping...`
        );
        continue;
      }

      await Assessment.create(assessmentData);
      console.log(`✅ Migrated assessment: ${assessmentData.unique_id}`);
    }
  } catch (error) {
    console.error("❌ Error migrating assessments:", error);
  }
}

async function migrateSecurityQuestions() {
  console.log("🔄 Migrating Security Questions...");
  try {
    const mongoSecurityQuestions = await MongoSecurityQuestion.find({});
    console.log(
      `Found ${mongoSecurityQuestions.length} security questions in MongoDB`
    );

    for (const mongoSQ of mongoSecurityQuestions) {
      const sq = mongoSQ.securityQuestions || {};

      const securityData = {
        user_id: mongoSQ.userId,
        unique_id: mongoSQ.uniqueId,
        rating: sq.rating,
        formal_training: sq.formalTraining,
        multi_factor_authentication: sq.multiFactorAuthentication,
        patching_policy: sq.patchingPolicy,
        email_encryption: sq.emailEncryption,
        backup_strategy: sq.backupStrategy,
        remote_work_policy: sq.remoteWorkPolicy,
        // Add more fields as needed based on your schema
        created_at: mongoSQ.createdAt,
        updated_at: mongoSQ.updatedAt,
      };

      // Check if record already exists
      const existing = await SecurityQuestions.findOne({
        where: {
          user_id: securityData.user_id,
          unique_id: securityData.unique_id,
        },
      });
      if (existing) {
        console.log(
          `Security question ${securityData.unique_id} already exists, skipping...`
        );
        continue;
      }

      await SecurityQuestions.create(securityData);
      console.log(`✅ Migrated security question: ${securityData.unique_id}`);
    }
  } catch (error) {
    console.error("❌ Error migrating security questions:", error);
  }
}

async function migrateReports() {
  console.log("🔄 Migrating Reports...");
  try {
    const mongoReports = await MongoReport.find({});
    console.log(`Found ${mongoReports.length} reports in MongoDB`);

    for (const mongoReport of mongoReports) {
      const reportData = {
        user_id: mongoReport.userId,
        unique_id: mongoReport.uniqueId,
        // Add specific report fields based on your schema
        created_at: mongoReport.createdAt,
        updated_at: mongoReport.updatedAt,
      };

      // Check if record already exists
      const existing = await Report.findOne({
        where: { user_id: reportData.user_id, unique_id: reportData.unique_id },
      });
      if (existing) {
        console.log(
          `Report ${reportData.unique_id} already exists, skipping...`
        );
        continue;
      }

      await Report.create(reportData);
      console.log(`✅ Migrated report: ${reportData.unique_id}`);
    }
  } catch (error) {
    console.error("❌ Error migrating reports:", error);
  }
}

async function migrateResumeSteps() {
  console.log("🔄 Migrating Resume Steps...");
  try {
    const mongoResumeSteps = await MongoResumeSteps.find({});
    console.log(`Found ${mongoResumeSteps.length} resume steps in MongoDB`);

    for (const mongoRS of mongoResumeSteps) {
      const resumeData = {
        user_id: mongoRS.userId,
        unique_id: mongoRS.uniqueId,
        business_question_id: mongoRS.businessQuestionId,
        assessment_id: mongoRS.assessmentId,
        security_id: mongoRS.securityId,
        step_completed: mongoRS.stepCompleted,
        created_at: mongoRS.createdAt,
        updated_at: mongoRS.updatedAt,
      };

      // Check if record already exists
      const existing = await ResumeSteps.findOne({
        where: { user_id: resumeData.user_id, unique_id: resumeData.unique_id },
      });
      if (existing) {
        console.log(
          `Resume step ${resumeData.unique_id} already exists, skipping...`
        );
        continue;
      }

      await ResumeSteps.create(resumeData);
      console.log(`✅ Migrated resume step: ${resumeData.unique_id}`);
    }
  } catch (error) {
    console.error("❌ Error migrating resume steps:", error);
  }
}

async function migrateContactPenTest() {
  console.log("🔄 Migrating Contact Pen Test...");
  try {
    const mongoContactPenTests = await MongoContactPenTest.find({});
    console.log(
      `Found ${mongoContactPenTests.length} contact pen tests in MongoDB`
    );

    for (const mongoCPT of mongoContactPenTests) {
      const contactData = {
        user_id: mongoCPT.userId,
        unique_id: mongoCPT.uniqueId,
        apk_or_ipa: mongoCPT.apkOrIpa,
        company_name: mongoCPT.companyName,
        email: mongoCPT.email,
        full_name: mongoCPT.fullName,
        phone: mongoCPT.phone,
        software_url: mongoCPT.softwareUrl,
        created_at: mongoCPT.createdAt,
        updated_at: mongoCPT.updatedAt,
      };

      // Check if record already exists
      const existing = await ContactPenTest.findOne({
        where: {
          user_id: contactData.user_id,
          unique_id: contactData.unique_id,
        },
      });
      if (existing) {
        console.log(
          `Contact pen test ${contactData.unique_id} already exists, skipping...`
        );
        continue;
      }

      await ContactPenTest.create(contactData);
      console.log(`✅ Migrated contact pen test: ${contactData.unique_id}`);
    }
  } catch (error) {
    console.error("❌ Error migrating contact pen tests:", error);
  }
}

async function runMigration() {
  console.log("🚀 Starting MongoDB to MySQL Migration...");

  try {
    // Connect to both databases
    await connectMongoDB();
    await initializeDatabase();

    // Run migrations in order (due to potential foreign key dependencies)
    await migrateUsers();
    await migrateBusinessQuestions();
    await migrateAssessments();
    await migrateSecurityQuestions();
    await migrateReports();
    await migrateResumeSteps();
    await migrateContactPenTest();

    console.log("🎉 Migration completed successfully!");
  } catch (error) {
    console.error("❌ Migration failed:", error);
  } finally {
    // Close connections
    await mongoose.connection.close();
    console.log("🔌 Disconnected from MongoDB");
    process.exit(0);
  }
}

// Run the migration if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runMigration();
}

export default runMigration;
