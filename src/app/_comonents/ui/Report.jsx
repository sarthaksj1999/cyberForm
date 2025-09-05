

"use client";

import React, { useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import { FaChevronRight, FaChevronDown } from "react-icons/fa";

Chart.register(ArcElement, Tooltip, Legend);

const Report = ({ reportData = {sampleReport} }) => {
  const [showIncidentDetails, setShowIncidentDetails] = useState(false);
  const [showRegulatoryDetails, setShowRegulatoryDetails] = useState(false);

  const businessInterruption = reportData["Business Interruption Loss"] || {};
  const incidentResponse = reportData["Incident Response Costs"] || {};
  const incidentSubcat = reportData["Incident Response Costs Subcat"] || {};
  const regulatoryFines = reportData["Privacy Liability Coverage"] || {};
  const regulatorySubcat =
    reportData["Privacy Liability Coverage Subcat"] || {};
  const totalLoss = reportData["Total"]?.total_loss || 0;
  // console.log(regulatoryFines.loss);

  const data = {
    labels: [
      "Business Interruption",
      "Incident Response",
      "Privacy Liability Coverage",
    ],
    datasets: [
      {
        data: [
          businessInterruption.loss || 0,
          incidentResponse.loss || 0,
          regulatoryFines.loss || 0,
        ],
        backgroundColor: ["#007bff", "#17a2b8", "#f4a742"],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        // fontColor: "white",
        position: "bottom",
        labels: {
          boxWidth: 7,
          boxHeight: 7,

          font: {
            color: "#36A2EB", // Correct way to set the label color
            fontColor: "white",

            size: 14,
          },
          generateLabels: (chart) => {
            const dataset = chart.data.datasets[0];
            const total = dataset.data.reduce((acc, val) => acc + val, 0); // Total sum

            return chart.data.labels.map((label, i) => {
              const percentage = ((dataset.data[i] / total) * 100).toFixed(2); // Calculate percentage
              return {
                text: `${label} (${percentage}%)`, // Legend mein name ke sath % bhi show hoga
                fillStyle: dataset.backgroundColor[i],
                hidden: false,
                fontColor: "#ffffff", //added this line.
              };
            });
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (tooltipItem) => {
            const dataset = tooltipItem.dataset.data;
            const total = dataset.reduce((acc, val) => acc + val, 0);
            const value = dataset[tooltipItem.dataIndex];
            const percentage = ((value / total) * 100).toFixed(2);
            return ` $${value.toFixed(2)} (${percentage}%)`; // Tooltip mein $ value aur % dono dikhenge
          },
        },
        backgroundColor: "rgba(0,0,0,0.8)",
        bodyColor: "#fff",
        titleColor: "white",
        displayColors: false,
      },
    },
  };

  return (
    <div className="container  pb-20 mx-auto xl:px-25 text-white">
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-[#111827] flex flex-col p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl text-center font-bold">
            {reportData.company_name || "Company"}
          </h2>
          <div className="text-lg text-center text-red-500 font-semibold">
            Probability of a Successful Breach : {reportData.P_value}%
          </div>
          <div className="text-lg text-red-500 text-center font-semibold">
            Estimated Total Loss: ${totalLoss.toFixed(2)}
          </div>
          <h3 className="mt-4 text-lg font-semibold">Losses by Category:</h3>
          <div className="mt-2 flex flex-col gap-2">
            <div className="flex bg-[#1F2937] justify-between rounded-md p-2">
              <span>Business Interruption</span>
              <span className="font-semibold text-green-500">
                ${businessInterruption.loss?.toFixed(2) || "0.00"}
              </span>
            </div>
            <div className="flex flex-col bg-[#1F2937] rounded-md p-2 cursor-pointer">
              <div
                className="flex "
                onClick={() => setShowIncidentDetails(!showIncidentDetails)}
              >
                <div className="flex justify-center  pr-2 items-center">
                  {showIncidentDetails ? <FaChevronDown /> : <FaChevronRight />}
                </div>

                <div className="flex  w-full justify-between">
                  <span>Incident Response</span>
                  <span className="font-semibold text-green-500">
                    ${incidentResponse.loss?.toFixed(2) || "0.00"}
                  </span>
                </div>
              </div>
              {/* {showIncidentDetails && (
                <div className="mx-2 my-2 text-sm">
                  <div className="list-disc pt-2 flex flex-col gap-2 list-inside">
                    {Object.entries(incidentSubcat).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex px-3 py-2 bg-[#374151] justify-between"
                      >
                        <span>{key}:</span>
                        <span>${value.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )} */}

              {showIncidentDetails && (
                <div className="mx-2 my-2 text-sm">
                  <div className="list-disc pt-2 flex flex-col gap-2 list-inside">
                    {[
                      "Crisis Management",
                      "Forensics",
                      "Legal",
                      "Notification",
                    ].map((subcat) => (
                      <div
                        key={subcat}
                        className="flex px-3 py-2 bg-[#374151] justify-between"
                      >
                        <span>{subcat}:</span>
                        <span className="text-green-500">
                          ${(incidentSubcat[subcat] || 0).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="flex flex-col bg-[#1F2937] rounded-md p-2 cursor-pointer">
              <div
                className="flex justify-between"
                onClick={() => setShowRegulatoryDetails(!showRegulatoryDetails)}
              >
                <div className="flex justify-center  pr-2 items-center">
                  {showRegulatoryDetails ? (
                    <FaChevronDown />
                  ) : (
                    <FaChevronRight />
                  )}
                </div>

                <div className="flex w-full justify-between">
                  <span>Privacy Liability</span>
                  <span className="font-semibold text-green-400">
                    ${regulatoryFines.loss?.toFixed(2) || "0.00"}
                  </span>
                </div>
              </div>
              {showRegulatoryDetails && (
                <div className="mx-2 my-2 text-sm">
                  <div className="list-disc pt-2 flex flex-col gap-2 list-inside">
                    {Object.entries(regulatorySubcat).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex px-3 py-2 bg-[#374151] justify-between"
                      >
                        <span>{key}:</span>
                        <span className="text-green-500">
                          ${value.toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="bg-[#111827] p-2 md:p-6 rounded-lg shadow-lg">
          <h3 className="text-xl text-center font-semibold">
            Loss Distribution
          </h3>
          <div className="w-full  h-64 flex justify-center items-center">
            <Pie
              data={data}
              // options={{ responsive: true, maintainAspectRatio: false }}
              options={options}
            />
          </div>
          <h3 className="text-xl text-center font-semibold mt-4">
            Coverage Analysis
          </h3>

          <div className="flex justify-center items-center">
            <div className="   max-w-[90vw] md:max-w-full  overflow-x-auto">
              <tabel className=" mt-2   border-gray-700    ">
                <thead>
                  <tr className="bg-[#36415378] border border-gray-900">
                    <th className="py-2 px-4 border border-gray-700 text-center">
                      Category
                    </th>
                    <th className="py-2 px-4 border border-gray-700 text-center">
                    {(reportData["Business Interruption Loss"]?.deductible==0 && reportData["Incident Response Costs"]?.deductible==0 && reportData["Privacy Liability Coverage"]?.deductible==0)?"Requested":"Existing"}   Coverage
                    </th>
                    <th className="py-2 px-4 border border-gray-700 text-center">
                      Coverage Gap
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border border-gray-900">
                    <td className="py-2 px-4 border border-gray-700 text-center">
                      Business Interruption
                    </td>
                    <td className="py-2 px-4 border border-gray-700 text-center">
                      $
                      {reportData[
                        "Business Interruption Loss"
                      ]?.existing_coverage?.toFixed(2) || "0.00"}
                    </td>
                    <td className="py-2 px-4 border border-gray-700 text-center">
                      $
                      {reportData[
                        "Business Interruption Loss"
                      ]?.coverage_gap?.toFixed(2) || "0.00"}
                    </td>
                  </tr>

                  <tr className="border border-gray-900"> 
                    <td className="py-2 px-4 border border-gray-700 text-center">
                      Incident Response
                    </td>
                    <td className="py-2 px-4 border border-gray-700 text-center">
                      $
                      {reportData[
                        "Incident Response Costs"
                      ]?.existing_coverage?.toFixed(2) + "" || "0.00"}
                    </td>
                    <td className="py-2 px-4 border border-gray-700 text-center">
                      $
                      {reportData[
                        "Incident Response Costs"
                      ]?.coverage_gap?.toFixed(2) || "0.00"}
                    </td>
                  </tr>

                  <tr className="border border-gray-900">
                    <td className="py-2 px-4 border border-gray-700 text-center">
                      Privacy Liability
                    </td>
                    <td className="py-2 px-4 border border-gray-700 text-center">
                      $
                      {reportData[
                        "Privacy Liability Coverage"
                      ]?.existing_coverage?.toFixed(2) || "0.00"}
                    </td>
                    <td className="py-2 px-4 border border-gray-700 text-center">
                      $
                      {reportData[
                        "Privacy Liability Coverage"
                      ]?.coverage_gap?.toFixed(2) || "0.00"}
                    </td>
                  </tr>
                </tbody>
              </tabel>
            </div>
          </div>
        </div>
      </div>

      {/* recomndations */}

      <div className="bg-black text-white p-3 rounded-lg">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Recommendations
        </h2>

        <div className="overflow-x-auto">
          {/* <table className="w-full border-collapse border border-gray-700">
      <thead>
        <tr className="bg-gray-800 text-left">
          <th className="p-3 border border-gray-700">Vulnerability</th>
          <th className="p-3 border border-gray-700">Recommendation</th>
          <th className="p-3 border border-gray-700">Probability Reduction</th>
          <th className="p-3 border border-gray-700">Loss Reduction</th>
        </tr>
      </thead>
      <tbody>
        {reportData.recommendations.recommendations.map((item, index) => (
          <tr key={index} className="border border-gray-700">
            <td className="p-3 border border-gray-700">{item.vulnerability}</td>
            <td className="p-3 border border-gray-700">{item.recommendation}</td>
            <td className="p-3 border border-gray-700">{item.likelihood_reduction_in_percentage}</td>
            <td className="p-3 border border-gray-700">{item.reduction_in_total_loss}</td>
          </tr>
        ))}
      </tbody>
    </table> */}
          <table className="w-full border-collapse border border-gray-700">
            <thead>
              <tr className="bg-gray-800 text-left">
                {Object.keys(reportData.recommendations.recommendations[0]).map(
                  (col, index) => (
                    <th
                      key={index}
                      className="p-3 border border-gray-700 capitalize"
                    >
                       {col=="vulnerability"?"Findings": col.replace(/_/g, " ")}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {reportData.recommendations.recommendations.map(
                (item, rowIndex) => (
                  <tr key={rowIndex} className="border border-gray-700">
                    {Object.values(item).map((value, colIndex) => (
                      <td key={colIndex} className="p-3 border border-gray-700">
                        {value}
                      </td>
                    ))}
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>

        <div className="bg-[#1a1e29] mt-10 p-4 rounded-lg flex justify-between text-gray-300">
          <div>
            <p className="text-sm text-gray-400">Existing Probability of Breach:</p>
            <p className="text-xl font-bold text-white">
              {" "}
              {reportData.P_value}%{" "}
            </p>

            <p className="text-sm text-gray-400 mt-4">Existing Estimated Loss:</p>
            <p className="text-xl font-bold text-white">
              $ {reportData.Total.total_loss}
            </p>
          </div>

          <div className="text-right">
            <p className="text-sm text-gray-400">New Probability of Breach:</p>
            <p className="text-xl font-bold text-green-400">
              {reportData.recommendations.new_overall_likelihood_of_breach}
            </p>

            <p className="text-sm text-gray-400 mt-4">New Estimated Loss:</p>
            <p className="text-xl font-bold text-green-400">
              {reportData.recommendations.new_estimated_total_loss}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;




// const sampleReport ={
//     "Incident Response Costs": {
//         "loss": 216345.07,
//         "coverage": 0,
//         "deductible": 0,
//         "existing_coverage": 0,
//         "coverage_gap": 216345.07
//     },
//     "Business Interruption Loss": {
//         "loss": 342632.79,
//         "coverage": 0,
//         "deductible": 0,
//         "existing_coverage": 0,
//         "coverage_gap": 342632.79
//     },
//     "Privacy Liability Coverage": {
//         "loss": 20666.67,
//         "coverage": 0,
//         "deductible": 0,
//         "existing_coverage": 0,
//         "coverage_gap": 20666.67
//     },
//     "Total": {
//         "total_loss": 599644.53,
//         "total_loss_with_coverage": 579644.53
//     },
//     "P_value": 72.63,
//     "Incident Response Costs Subcat": {
//         "Legal": 152335.17,
//         "Forensics": 59970.74,
//         "Crisis Management": 3156.35,
//         "Notification": 882.8
//     },
//     "company_name": "Test",
//     "Privacy Liability Coverage Subcat": {
//         "HIPAA": 20000.0,
//         "OCC": 0,
//         "SEC": 42000.0
//     },
//     "recommendations": {
//         "recommendations": [
//             {
//                 "vulnerability": "Multi-factor Authentication (MFA)",
//                 "recommendation": "Implement MFA for all key employees and root users accessing company systems",
//                 "reduction_in_total_loss": "$33,781.83",
//                 "likelihood_reduction_in_percentage": "10%"
//             },
//             {
//                 "vulnerability": "Remote Access",
//                 "recommendation": "Enable key employees to work from home and access systems securely",
//                 "reduction_in_total_loss": "$50,672.75",
//                 "likelihood_reduction_in_percentage": "15%"
//             },
//             {
//                 "vulnerability": "Employee Training",
//                 "recommendation": "Increase cyber training frequency to quarterly",
//                 "reduction_in_total_loss": "$23,521.22",
//                 "likelihood_reduction_in_percentage": "7%"
//             },
//             {
//                 "vulnerability": "Security Patch Management",
//                 "recommendation": "Implement a process to apply patches within 7 days",
//                 "reduction_in_total_loss": "$47,042.44",
//                 "likelihood_reduction_in_percentage": "14%"
//             },
//             {
//                 "vulnerability": "Threat Detection Tools",
//                 "recommendation": "Integrate multiple threat detection tools for enhanced security",
//                 "reduction_in_total_loss": "$45,070.24",
//                 "likelihood_reduction_in_percentage": "13%"
//             }
//         ],
//         "new_overall_likelihood_of_breach": "50.21%",
//         "new_estimated_total_loss": "$374,912.52"
//     }
// }