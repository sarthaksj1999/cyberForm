// import mongoose from "mongoose";

// const BusinessQuestionSchema = new mongoose.Schema(
//   {
//     userId: { type: String, required: true },
//     // steps:[Number],
//     uniqueId: { type: String, required: true },
//     stepCompleted:{type:String},
//     businessQuestions: {
//       name: String,
//       phone: String,
//       email: String,
//       companyName: String,
//       country: String,
//       region: String,
//       primaryIndustry: String,
//       employeeCount: String,
//       annualRevenue: String,
//       revenue2023: String,   //10
//       revenue2022: String,
//       cyberSecurityBudget: String,
//       regulations: [String],
//       personalRecords: [String],
//       recentBreach: String,
//       incidentCount: String,
//       dataExposed: [String],
//       recordsExposed: String,
//       incidentFixed: String,
//       hasInsurance: String,    //20
//       insuranceCarrier: String,
//       insuranceCoverage: [String],
//       existingDeductibles: String,  //23
//       "PII (Personally Identifiable Information)": {
//          records: String,
//          recordsExposed: String

//          },
//       "PCI (Payment Card Information)": { records: String,
//         recordsExposed: String

//        },
//      "PHI (Protected Health Information)": {
//           records: String,
//           recordsExposed: String
//          },
//       "Business Interruption Loss": { coverageAmount: String, deductibleAmount: String },
//       "Incident Response Costs": { coverageAmount: String, deductibleAmount: String },
//       "Regulatory Fines and Penalties": { coverageAmount: String, deductibleAmount: String },
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.models.BusinessQuestionModel ||mongoose.model("BusinessQuestionModel", BusinessQuestionSchema);

import { DataTypes } from "sequelize";

export default function initBusinessQuestionModel(sequelize) {
  const BusinessQuestionModel = sequelize.define(
    "BusinessQuestionModel",
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: DataTypes.STRING(255),
        allowNull: false,
        field: "user_id",
      },
      unique_id: {
        type: DataTypes.STRING(255),
        allowNull: false,
        field: "unique_id",
      },
      step_completed: {
        type: DataTypes.STRING(50),
        allowNull: true,
        field: "step_completed",
      },
      name: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      phone: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      company_name: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "company_name",
      },
      country: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      region: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      primary_industry: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "primary_industry",
      },
      employee_count: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "employee_count",
      },
      annual_revenue: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "annual_revenue",
      },
      revenue_2023: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "revenue_2023",
      },
      revenue_2022: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "revenue_2022",
      },
      cybersecurity_budget: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        field: "cybersecurity_budget",
      },
      regulations: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      ccpa: {
        type: DataTypes.STRING(30),
        allowNull: true,
      },
      bipa: {
        type: DataTypes.STRING(30),
        allowNull: true,
      },
      gdpr: {
        type: DataTypes.STRING(30),
        allowNull: true,
      },
      uk_ico: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "uk_ico",
      },
      opc_ca: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "opc_ca",
      },
      nydfs_part_500: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "nydfs_part_500",
      },
      nydfs_revenue: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "nydfs_revenue",
      },
      nydfs_emp: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "nydfs_emp",
      },
      personal_records: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "personal_records",
      },
      recent_breach: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "recent_breach",
      },
      incident_count: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "incident_count",
      },
      primary_cause: {
        type: DataTypes.STRING(50),
        allowNull: true,
        field: "primary_cause",
      },
      data_exposed: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "data_exposed",
      },
      records_exposed: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "records_exposed",
      },
      incident_fixed: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "incident_fixed",
      },
      has_insurance: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "has_insurance",
      },
      insurance_carrier: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "insurance_carrier",
      },
      insurance_coverage: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "insurance_coverage",
      },
      requested_coverage: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "requested_coverage",
      },
      existing_deductibles: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "existing_deductibles",
      },
      pii_records: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "pii_records",
      },
      pii_records_exposed: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "pii_records_exposed",
      },
      pci_records: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "pci_records",
      },
      pci_records_exposed: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "pci_records_exposed",
      },
      phi_records: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "phi_records",
      },
      phi_records_exposed: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "phi_records_exposed",
      },
      bil_coverage_amount: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "bil_coverage_amount",
      },
      bil_income_profit_cover: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "bil_income_profit_cover",
      },
      bil_income_profit_deductible: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "bil_income_profit_deductible",
      },
      bil_contingent_loss_cover: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "bil_contingent_loss_cover",
      },
      bil_contingent_loss_deductible: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "bil_contingent_loss_deductible",
      },
      bil_continuing_expense_cover: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "bil_continuing_expense_cover",
      },
      bil_continuing_expense_deductible: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "bil_continuing_expense_deductible",
      },
      irc_coverage_amount: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "irc_coverage_amount",
      },
      irc_deductible_amount: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "irc_deductible_amount",
      },
      plc_coverage_amount: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "plc_coverage_amount",
      },
      plc_deductible_amount: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "plc_deductible_amount",
      },
      plc_regulatory_fines_cover: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "plc_regulatory_fines_cover",
      },
      plc_regulatory_penalties_cover: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "plc_regulatory_penalties_cover",
      },
      plc_legal_expenses_cover: {
        type: DataTypes.STRING(30),
        allowNull: true,
        field: "plc_legal_expenses_cover",
      },
    },
    {
      tableName: "business_questions",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [
        {
          fields: ["unique_id"],
        },
        {
          fields: ["user_id"],
        },
      ],
    }
  );

  return BusinessQuestionModel;
}
