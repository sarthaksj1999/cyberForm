import { DataTypes } from "sequelize";

export default function initSecurityQuestion(sequelize) {
  const SecurityQuestion = sequelize.define(
    "SecurityQuestion",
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
      rating: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
          min: 1,
          max: 5,
        },
      },
      pentest_critical_resolved: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "pentest_critical_resolved",
      },
      pentest_critical_30_days: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "pentest_critical_30_days",
      },
      use_mfa: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "use_mfa",
      },
      remote_access: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "remote_access",
      },
      remote_access_types: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "remote_access_types",
      },
      security_training: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "security_training",
      },
      incident_response_training: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "incident_response_training",
      },
      computer_safety: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "computer_safety",
      },
      document_procedure: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "document_procedure",
      },
      fix_problems: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "fix_problems",
      },
      updates_in_30_days: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "updates_in_30_days",
      },
      data_encryption: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "data_encryption",
      },
      data_backing: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "data_backing",
      },
      third_party_controls: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "third_party_controls",
      },
      edr_tools_used: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "edr_tools_used",
      },
      handling_alerts: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "handling_alerts",
      },
      cybersecurity_professionals: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "cybersecurity_professionals",
      },
      it_support_staff: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "it_support_staff",
      },
      business_continuity_disaster_recovery_teams: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "business_continuity_disaster_recovery_teams",
      },
      executive_leadership: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "executive_leadership",
      },
      special_access: {
        type: DataTypes.JSON,
        allowNull: true,
        field: "special_access",
      },
      special_training: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "special_training",
      },
      extra_security: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "extra_security",
      },
      separate_login: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "separate_login",
      },
      lock_account: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "lock_account",
      },
      receive_alert: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "receive_alert",
      },
      external_vendor: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "external_vendor",
      },
      vendor_agreement: {
        type: DataTypes.STRING(100),
        allowNull: true,
        field: "vendor_agreement",
      },
    },
    {
      tableName: "security_questions",
      timestamps: false, // The table only has updated_at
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

  return SecurityQuestion;
}
