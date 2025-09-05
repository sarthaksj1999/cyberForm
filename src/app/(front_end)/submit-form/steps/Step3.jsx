"use client";

import React, { useEffect, useState } from "react";
// import { ErrorMessage } from "formik"; // Removed unused import
import { ShieldQuestion, ListChecks, CreditCard, FileText, FileHeart, ArrowLeft, ArrowRight, Save, AlertTriangle, History } from "lucide-react"; // Added icons

const Step3 = ({ formData, setFormData, nextStep, prevStep, saveandexit }) => {
  const [recentBreach, setRecentBreach] = useState(formData.recentBreach || "");
  const [incidentCount, setIncidentCount] = useState(formData.incidentCount || "");
  const [primaryCause, setPrimaryCause] = useState(formData.primaryCause || "");

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [showError, setShowError] = useState(false);

  const primaryCauseOptions = [
    "Human error",
    "Phishing attack", 
    "Weak passwords",
    "Lack of security training",
    "Credential theft and compromise",
    "Unpatched software vulnerabilities", 
    "Misconfigured systems or cloud services",
    "Malware infection",
    "Negligent insiders",
    "Third Party or vendor breaches",
    "Lost or stolen devices"
  ];

  useEffect(() => {
    setIsValid(validateForm());
  }, [recentBreach, incidentCount, primaryCause]);

  const validateForm = () => {
    const newErrors = {};

    if (!recentBreach) {
      newErrors.recentBreach = "Please select an option for recent cyber incidents.";
    }

    if (recentBreach === "Yes" && !incidentCount) {
      newErrors.incidentCount = "Number of incidents is required.";
    }

    if (recentBreach === "Yes" && !primaryCause) {
      newErrors.primaryCause = "Primary cause of the incident is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const processSubmit = (isExit = false) => {
    const valid = validateForm();
    setShowError(!valid);
    if (!valid) return;

      const data = {
      recentBreach,
        cyberIncident: recentBreach,
      incidentCount: incidentCount || "0",
        numIncident: incidentCount || "0",
      primaryCause: primaryCause || "",
    };

    if (recentBreach === "No") {
      data.incidentCount = "";
      data.numIncident = "";
      data.primaryCause = "";
    }

      setFormData({ ...formData, ...data });

    if (isExit) {
        saveandexit();
      } else {
        nextStep();
    }
  };

  const handleFocus = (e) => e.target.select();

  const renderIncidentInput = () => (
    <div className="w-full flex flex-col">
      <label className="block text-lg cambon mb-1">Number of Incidents in the last 6 months</label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <img src="/icons/number_incidents.png" className="w-8 h-8" />
        </div>
        <input
          className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
          type="text"
          onFocus={handleFocus}
          value={incidentCount ? Number(incidentCount).toLocaleString("en-US") : ""}
          onChange={(e) => setIncidentCount(e.target.value.replace(/[^\d]/g, ""))}
          placeholder="0"
        />
      </div>
      {errors.incidentCount && showError && (
        <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 flex items-center gap-1">
          <AlertTriangle size={16} /> {errors.incidentCount}
        </span>
      )}
    </div>
  );

  const renderPrimaryCauseDropdown = () => (
    <div className="w-full flex flex-col mt-4">
      <label className="block text-lg cambon mb-1">Primary cause of most recent incident</label>
      <div className="relative">
        <select
          className="w-full m-0 text-lg px-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9] appearance-none cursor-pointer"
          value={primaryCause}
          onChange={(e) => setPrimaryCause(e.target.value)}
        >
          <option value="">Select primary cause...</option>
          {primaryCauseOptions.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
      {errors.primaryCause && showError && (
        <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 flex items-center gap-1">
          <AlertTriangle size={16} /> {errors.primaryCause}
        </span>
      )}
    </div>
  );

  return (
    <div className=" text-[#000000D9] ">
                  <button
              type="button"
              onClick={prevStep}
                className="cursor-pointer w-fit flex pb-5 items-center gap-2 text-lg font-medium text-[#272727]"
              >
        <ArrowLeft size={20} /> Back
            </button>

      <form onSubmit={(e) => e.preventDefault()} className="fade-in-section is-visible">
        <h3 className="text-4xl mb-5 cambon flex items-center gap-2"> 
          Breach History
        </h3>

        {/* Recent Breaches Section */}
        <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
          <p className="text-xl cambon mb-3">
            Has your company experienced a cyber incident (e.g., data breach, ransomware attack, denial-of-service) in the past 6 months?
          </p>
          <div className="flex flex-col space-y-2 mb-3">
            <label className="flex items-center gap-3 text-lg cursor-pointer">
              <input
                type="radio"
                name="recentBreach"
                value="Yes"
                checked={recentBreach === "Yes"}
                onChange={(e) => setRecentBreach(e.target.value)}
                className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
              />
              <img src="/icons/yes_cyber_incident.png" className="w-6 h-6" /> Yes
            </label>
            <label className="flex items-center gap-3 text-lg cursor-pointer">
              <input
                type="radio"
                name="recentBreach"
                value="No"
                checked={recentBreach === "No"}
                onChange={(e) => setRecentBreach(e.target.value)}
                className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
              />
              <img src="/icons/no_cyber_incident.png" className="w-6 h-6" /> No
            </label>
          </div>
          {errors.recentBreach && showError && (
            <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 flex items-center gap-1">
              <AlertTriangle size={16} /> {errors.recentBreach}
            </span>
          )}

          {recentBreach === "Yes" && renderIncidentInput()}
          {recentBreach === "Yes" && renderPrimaryCauseDropdown()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
              <button
            type="button"
            onClick={() => processSubmit(true)}
            disabled={!isValid && showError}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid
                    ? "border-[#000000D9] text-[#272727] bg-[#f3f7f7] hover:bg-[#e0e0e0] cursor-pointer"
                    : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                }`}
              >
            <Save size={20} /> Save & Finish Later
              </button>
              <button
            type="button"
            onClick={() => processSubmit(false)}
                disabled={!isValid && showError}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid
                    ? "border-[#000000D9] text-[#f3f7f7] bg-[#272727] hover:bg-[#525252] cursor-pointer"
                    : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                }`}
              >
            Next <ArrowRight size={20} />
              </button>
          </div>
      </form>
    </div>
  );
};

export default Step3;
