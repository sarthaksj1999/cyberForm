'use client'
import React, { useState } from 'react'

export default function Docs() {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === "2346") {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect password. Try again.");
    }
  };

  if (isAuthenticated) {
    return (
      <div className="container mx-auto p-6 max-w-[1000px] bg-gray-900 text-gray-200 min-h-screen">
        <h1 className="text-3xl font-bold text-white">Cybersecurity Risk API Documentation</h1>
        <hr className="my-4 border-gray-700" />

        <section>
          <h2 className="text-2xl font-semibold text-gray-300">Introduction</h2>
          <p className="text-gray-400 mt-2">
            This document provides the details for integrating with the Cybersecurity Risk API. The API allows
            businesses to assess cybersecurity risks and identify financial coverage gaps. This API is token-less and can
            be accessed only from a white-labeled server.
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-2xl font-semibold text-gray-300">API Details</h2>
          <ul className="list-disc list-inside text-gray-400 mt-2">
            <li><strong>Method:</strong> POST</li>
            <li><strong>Endpoint:</strong> <code className="bg-gray-800 p-1 rounded text-gray-300">https://cyber-risk-insurability.onrender.com/submit</code></li>
            <li><strong>Content-Type:</strong> <code className="bg-gray-800 p-1 rounded text-gray-300">application/json</code></li>
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="text-2xl font-semibold text-gray-300">Request Format</h2>
          <p className="text-gray-400 mt-2">The request should be sent in JSON format with the following structure:</p>
          <pre className="bg-gray-800 p-4 rounded mt-2 overflow-auto text-sm text-gray-300">
{`{
  "businessQuestions": {
              "name": "String (Full Name)",
              "phone": "String (Phone Number)",
              "email": "xxxxxxx",
              "companyName": "String (Company Name)",
              "country": "String (Country Code)",
              "region": "String (Region Name)",
              "primaryIndustry": "String (Industry Code)",
              "employeeCount": "String (Employee Range)",
              "annualRevenue": "Number (Annual Revenue in USD)",
              "revenue2023": "Number (Revenue for 2023 in USD)",
              "revenue2022": "Number (Revenue for 2022 in USD)",
              "cybersecurityBudget": "Number (Budget in USD)",
              "regulations": ["String (Regulatory Compliance)"] ,
              "personalRecords": ["String (Personal Records Handled)"] ,
              "recentBreach": "String (Yes/No)",
              "incidentCount": "Number (Total Incidents)",
              "dataExposed": ["String (Type of Data Exposed)"] ,
              "recordsExposed": "Number (Total Records Exposed)",
              "incidentFixed": "String (Yes/No)",
              "hasInsurance": "String (Yes/No)",
              "insuranceCarrier": "String (Carrier Name)",
              "insuranceCoverage": ["String (Types of Coverage)"] ,
              "existingDeductibles": "Number (Deductible Amount in USD)",
              "PCI (Payment Card Information)": {
                "records": "Number (Total PCI Records)"
              },
              "PII (Personally Identifiable Information)": {
                "recordsExposed": "Number (Total PII Records Exposed)"
              },
              "Business Interruption Loss": {
                "coverageAmount": "Number (Coverage Amount in USD)",
                "deductibleAmount": "Number (Deductible Amount in USD)"
              },
              "Incident Response Costs": {
                "coverageAmount": "Number (Coverage Amount in USD)",
                "deductibleAmount": "Number (Deductible Amount in USD)"
              }
            },
            "assessmentData": {
              "assessmentType": "String (Assessment Type)",
              "assessmentScore": "Number (Score)"
            },
            "securityQuestions": {
              "useMFA": "String (Yes/No)",
              "remoteAccess": "String (Yes/No)",
              "remoteAccessTypes": ["String (Access Type)"] ,
              "securityTraining": "String (Training Frequency)",
              "incidentResponseTraining": "String (Training Frequency)",
              "computerSafety": "String (Frequency)",
              "fixProblems": "String (Yes/No)",
              "updatesIn30Days": "String (Yes/No)",
              "dataEncryption": "String (Yes/No)",
              "dataBacking": "String (Backup Frequency)",
              "thirdPartyControls": "String (Yes/No)",
              "edrTools": "String (Yes/No)",
              "handlingAlerts": "String (Response Time)"
            }
}`}
          </pre>
        </section>

        <section className="mt-6">
          <h2 className="text-2xl font-semibold text-gray-300">Response Format</h2>
          <p className="text-gray-400 mt-2">The API will return the risk assessment results in JSON format:</p>
          <pre className="bg-gray-800 p-4 rounded mt-2 overflow-auto text-sm text-gray-300">
{` "Business Interruption": {
              "coverage": "Number (Coverage Amount in USD)",
              "coverage_gap": "Number (Coverage Gap in USD)",
              "deductible": "Number (Deductible Amount in USD)",
              "effective_coverage": "Number (Effective Coverage in USD)",
              "loss": "Number (Estimated Loss in USD)"
            },
            "Incident Response": {
              "coverage": "Number (Coverage Amount in USD)",
              "coverage_gap": "Number (Coverage Gap in USD)",
              "deductible": "Number (Deductible Amount in USD)",
              "effective_coverage": "Number (Effective Coverage in USD)",
              "loss": "Number (Estimated Loss in USD)"
            },
            "Incident Response Subcat": {
              "Crisis Management": "Number (Cost in USD)",
              "Forensics": "Number (Cost in USD)",
              "Legal": "Number (Cost in USD)",
              "Notification": "Number (Cost in USD)"
            },
            "P_value": "Number (Risk Probability Score)",
            "Regulatory Fines and Penalties": {
              "coverage": "Number (Coverage Amount in USD)",
              "coverage_gap": "Number (Coverage Gap in USD)",
              "deductible": "Number (Deductible Amount in USD)",
              "effective_coverage": "Number (Effective Coverage in USD)",
              "loss": "Number (Estimated Loss in USD)"
            },
            "Total": {
              "total_loss": "Number (Total Estimated Loss in USD)",
              "total_loss_with_coverage": "Number (Total Estimated Loss with Coverage in USD)"
            },
            "company_name": "String (Company Name)"
          }`}
          </pre>
        </section>

        <section className="mt-6">
          <h2 className="text-2xl font-semibold text-gray-300">Error Responses</h2>
          <table className="w-full border border-gray-700 mt-4">
            <thead>
              <tr className="bg-gray-800">
                <th className="border border-gray-700 p-2">HTTP Status Code</th>
                <th className="border border-gray-700 p-2">Error Message</th>
                <th className="border border-gray-700 p-2">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-700 p-2">400 Bad Request</td>
                <td className="border border-gray-700 p-2">Invalid input data</td>
                <td className="border border-gray-700 p-2">The request contains incorrect or missing data.</td>
              </tr>
              <tr>
                <td className="border border-gray-700 p-2">401 Unauthorized</td>
                <td className="border border-gray-700 p-2">Missing or incorrect authentication</td>
                <td className="border border-gray-700 p-2">Access is not permitted. (Future implementation)</td>
              </tr>
              <tr>
                <td className="border border-gray-700 p-2">500 Internal Server Error</td>
                <td className="border border-gray-700 p-2">API is temporarily unavailable</td>
                <td className="border border-gray-700 p-2">The API encountered an internal issue.</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-900 text-gray-200 flex flex-col items-center min-h-[100vh] justify-center">
      <h2 className="text-lg font-semibold mb-2">Enter Password</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 border border-gray-600 bg-gray-800 text-gray-200 rounded"
        />
        <button type="submit" className="p-2 bg-blue-600 text-white rounded">Submit</button>
      </form>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}
