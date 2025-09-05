import { DataTypes } from "sequelize";

export default function initResumeSteps(sequelize) {
  const ResumeSteps = sequelize.define(
    "ResumeSteps",
    {
      id: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
      },
      user_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        field: "user_id",
      },
      unique_id: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
        field: "unique_id",
      },
      business_question_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        field: "business_question_id",
      },
      assessment_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        field: "assessment_id",
      },
      security_id: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        field: "security_id",
      },
      step_completed: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: "step_completed",
      },
    },
    {
      tableName: "resume_steps",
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

  return ResumeSteps;
}
