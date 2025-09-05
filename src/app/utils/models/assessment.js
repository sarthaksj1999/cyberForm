import { DataTypes } from "sequelize";

export default function initAssessment(sequelize) {
  const Assessment = sequelize.define(
    "Assessment",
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
      assessment_type: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "assessment_type",
      },
      assessment_score: {
        type: DataTypes.INTEGER,
        allowNull: true,
        field: "assessment_score",
      },
      want_penetraster: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
        field: "want_penetraster",
      },
      assessment_file_url: {
        type: DataTypes.TEXT,
        allowNull: true,
        field: "assessment_file_url",
      },
      vulnerability_data: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "vulnerability_data",
      },
    },
    {
      tableName: "assessments",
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

  return Assessment;
}
