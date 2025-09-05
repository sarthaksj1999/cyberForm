import { DataTypes } from "sequelize";

export default function initReport(sequelize) {
  const Report = sequelize.define(
    "Report",
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
      },
      unique_id: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        field: "unique_id",
      },
      user_id: {
        type: DataTypes.STRING(255),
        allowNull: false,
        field: "user_id",
      },
      company_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        field: "company_name",
      },
      file_url: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: "file_url",
      },
      irc_loss: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_loss",
      },
      irc_coverage: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_coverage",
      },
      irc_deductible: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_deductible",
      },
      irc_existing_coverage: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_existing_coverage",
      },
      irc_coverage_gap: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_coverage_gap",
      },
      bil_loss: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "bil_loss",
      },
      bil_coverage: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "bil_coverage",
      },
      bil_deductible: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "bil_deductible",
      },
      bil_existing_coverage: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "bil_existing_coverage",
      },
      bil_coverage_gap: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "bil_coverage_gap",
      },
      plc_loss: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "plc_loss",
      },
      plc_coverage: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "plc_coverage",
      },
      plc_deductible: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "plc_deductible",
      },
      plc_existing_coverage: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "plc_existing_coverage",
      },
      plc_coverage_gap: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "plc_coverage_gap",
      },
      irc_legal: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_legal",
      },
      irc_forensics: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_forensics",
      },
      irc_crisis_management: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_crisis_management",
      },
      irc_technical_response: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_technical_response",
      },
      irc_notification: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "irc_notification",
      },
      plc_subcat: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "plc_subcat",
      },
      rating: {
        type: DataTypes.STRING(50),
        allowNull: true,
        defaultValue: "",
      },
      industry_rating: {
        type: DataTypes.STRING(50),
        allowNull: true,
        defaultValue: "",
        field: "industry_rating",
      },
      confidence_level_rating: {
        type: DataTypes.STRING(50),
        allowNull: true,
        defaultValue: "",
        field: "confidence_level_rating",
      },
      total_loss: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "total_loss",
      },
      total_loss_with_coverage: {
        type: DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.0,
        field: "total_loss_with_coverage",
      },
      p_value: {
        type: DataTypes.DECIMAL(10, 4),
        allowNull: true,
        defaultValue: 0.0,
        field: "p_value",
      },
      new_estimated_total_loss: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "new_estimated_total_loss",
      },
      new_overall_likelihood_of_breach: {
        type: DataTypes.STRING(255),
        allowNull: true,
        field: "new_overall_likelihood_of_breach",
      },
      recommendations: {
        type: DataTypes.JSON,
        allowNull: true,
      },
    },
    {
      tableName: "reports",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
      indexes: [
        {
          unique: true,
          fields: ["unique_id"],
        },
        {
          fields: ["user_id"],
        },
      ],
    }
  );

  return Report;
}
