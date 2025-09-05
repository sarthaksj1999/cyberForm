import axios from "axios";
import FormData from "form-data";
import { initializeDatabase, getModels } from "../config/init.js";

async function models() {
  await initializeDatabase();
  return getModels();
}

export async function getReport(data) {
  // Separate optional incident file (base64 string) from the rest of the json data
  const { incidentFile = "", ...jsonPayload } = data;

  try {
    console.log("wait....");

    const insuranceCoverage =
      jsonPayload.businessQuestions.insuranceCoverage || [];

    if (!insuranceCoverage.includes("Business Interruption Loss")) {
      delete jsonPayload.businessQuestions["Business Interruption Loss"];
    }
    if (
      !insuranceCoverage.includes("Privacy Liability Coverage") &&
      jsonPayload.businessQuestions.hasInsurance == "No"
    ) {
      delete jsonPayload.businessQuestions["Privacy Liability Coverage"];
    }
    if (!insuranceCoverage.includes("Incident Response Costs")) {
      delete jsonPayload.businessQuestions["Incident Response Costs"];
    }

    console.log("data is -------");
    console.log(jsonPayload);

    // Build multipart form-data body
    const formData = new FormData();
    formData.append("json_data", JSON.stringify(jsonPayload));

    if (incidentFile) {
      // incidentFile is expected to be a base64 data URL or plain base64 string
      let base64Part = incidentFile;
      let mimeType = "application/pdf";
      if (incidentFile.startsWith("data:")) {
        const [meta, dataPart] = incidentFile.split(",");
        base64Part = dataPart;
        const match = meta.match(/data:(.*);base64/);
        if (match && match[1]) {
          mimeType = match[1];
        }
      }
      const buffer = Buffer.from(base64Part, "base64");
      formData.append("file", buffer, {
        filename: `incident_response${Math.floor(
          Math.random() * 10000000000
        )}.${mimeType.split("/").pop()}`,
        contentType: mimeType,
      });
    } else {
      // Append empty value if no file provided so the key exists
      formData.append("file", "");
    }

    console.log("formData 6969 is -------");
    console.log(formData);

    const response = await axios.post(
      "http://3.108.47.165/api/cyber-insurance",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
      }
    );

    console.log("response is -------");
    console.log(response.data);

    return response.data;
  } catch (error) {
    console.error("Error in getReport", error?.response?.data || error.message);
    throw new Error(error?.response?.data?.error || error.message);
  }
}

export const saveReportService = async (
  userId,
  uniqueId,
  reportData,
  file_url
) => {
  try {
    const { Report } = await models();

    // Check if a report with the given uniqueId already exists
    const existingReport = await Report.findOne({
      where: { unique_id: uniqueId, user_id: userId },
    });

    if (existingReport) {
      throw new Error("Report with this uniqueId already exists");

      // return { success: false, message: "Report with this uniqueId already exists" };
    }

    // Process recommendations to combine vulnerabilities and security_responses
    if (reportData.recommendations) {
      const recommendations = reportData.recommendations;

      // Combine security_responses and vulnerabilities into recommendations array
      const combinedRecommendations = [
        ...(recommendations.security_responses || []),
        ...(recommendations.vulnerabilities || []),
      ];

      // Update the recommendations object
      reportData.recommendations = {
        new_estimated_total_loss: recommendations.new_estimated_total_loss,
        new_overall_likelihood_of_breach:
          recommendations.new_overall_likelihood_of_breach,
        recommendations: combinedRecommendations,
      };
    }

    // Create a new report using Sequelize
    const newReport = await Report.create({
      unique_id: uniqueId,
      user_id: userId,
      file_url: file_url,
      ...reportData,
    });

    return { success: true, message: "Report saved successfully" };
  } catch (error) {
    console.error("Error saving report:", error);
    throw new Error({ msg: "some error in save report", error });
  }
};

export async function parseAssessment(file, assessmentType) {
  try {
    console.log("Parsing assessment...");

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Build multipart form-data body
    const formData = new FormData();
    formData.append("file", buffer, {
      filename: file.name,
      contentType: file.type,
    });
    formData.append("assessmentType", assessmentType);

    const response = await axios.post(
      "http://3.108.47.165/api/parse_assessment",
      formData,
      {
        headers: {
          ...formData.getHeaders(),
        },
        maxContentLength: Infinity,
        maxBodyLength: Infinity,
      }
    );

    console.log("Assessment parsing response:", response.data);

    return response.data;
  } catch (error) {
    console.error(
      "Error in parseAssessment",
      error?.response?.data || error.message
    );
    throw new Error(error?.response?.data?.error || error.message);
  }
}
