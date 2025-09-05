"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, HelpCircle, ArrowLeft, ArrowRight, Save, AlertTriangle } from "lucide-react";

const Step4 = ({ formData, setFormData, nextStep, prevStep, saveandexit }) => {
  const [hasInsurance, setHasInsurance] = useState(formData?.hasInsurance || "");
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    setIsValid(validateForm());
  }, [hasInsurance]);

  const validateForm = () => {
    const newErrors = {};
    if (!hasInsurance) newErrors.hasInsurance = "This field is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const processSubmit = (isExit = false) => {
    const valid = validateForm();
    setShowError(!valid);
    if (!valid) return;

    const data = {
      hasInsurance,
      // Reset dependent fields when response changes
      insuranceCarrier: hasInsurance === "Yes" ? formData.insuranceCarrier || "" : "",
    };
    if (hasInsurance === "No") {
      data.insuranceCoverage = [];
    }

    setFormData({ ...formData, ...data });

    if (isExit) {
      saveandexit();
    } else {
      nextStep();
    }
  };

  return (
    <div className="text-[#000000D9]">
      <button
        type="button"
        onClick={prevStep}
        className="cursor-pointer w-fit flex items-center pb-5 gap-2 text-lg font-medium text-[#272727]"
      >
        <ArrowLeft size={20} /> Back
      </button>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="fade-in-section is-visible"
      >
        <h3 className="text-4xl mb-6 cambon flex items-center gap-2">
         Cyber Insurance Details
        </h3>
        <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
          <label className="text-2xl cambon mb-3 flex items-center gap-2">
            <HelpCircle className="w-8 h-8" strokeWidth={1} /> Active Insurance
            Policy
          </label>
          <p className="text-xl cambon mb-3">
            Do you have active cyber insurance or coverage?
          </p>
          <div className="flex flex-col space-y-2 mb-3">
            <label className="flex items-center gap-3 text-lg cursor-pointer">
              <input
                type="radio"
                name="hasInsurance"
                value="Yes"
                checked={hasInsurance === "Yes"}
                onChange={(e) => setHasInsurance(e.target.value)}
                className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
              />
              <img src="/icons/yes_cyber_incident.png" className="w-6 h-6" />
              Yes
            </label>
            <label className="flex items-center gap-3 text-lg cursor-pointer">
              <input
                type="radio"
                name="hasInsurance"
                value="No"
                checked={hasInsurance === "No"}
                onChange={(e) => setHasInsurance(e.target.value)}
                className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
              />
              <img src="/icons/no_cyber_incident.png" className="w-6 h-6" />
              No
            </label>
          </div>
          {errors.hasInsurance && showError && (
            <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 flex items-center gap-1">
              <AlertTriangle size={16} /> {errors.hasInsurance}
            </span>
          )}
        </div>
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

export default Step4;
