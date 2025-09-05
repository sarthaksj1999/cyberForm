"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Save, AlertTriangle } from "lucide-react";

const cyberInsuranceCompanies = {
  India: [
    "Onsurity",
    "ICICI Lombard General Insurance",
    "HDFC ERGO General Insurance",
    "Bajaj Allianz General Insurance",
    "Reliance General Insurance",
    "Tata AIG General Insurance",
    "SBI General Insurance",
    "Mitigata",
    "Future Generali India Insurance Company",
    "Bharti AXA General Insurance",
    "New India Assurance",
    "Digit Insurance",
    "Edelweiss General Insurance",
    "Liberty General Insurance",
    "Universal Sompo General Insurance",
  ],
  Canada: [
    "Fairfax Financial Group",
    "Intact US Insurance Group",
    "AXA",
    "Allianz",
    "Aviva",
    "CNA Canada",
    "QBE Canada",
    "Federated Insurance Company of Canada",
    "BOXX Insurance",
    "Cansure",
    "HSB Canada",
    "Mitchell Sandham",
    "Northbridge Insurance",
    "Ridge Canada Cyber Solutions",
    "The Sovereign General Insurance Company",
    "The Co-operators",
    "AIG Canada",
    "Chubb Canada",
    "Travelers Canada",
    "Zurich Canada",
    "Beazley Canada",
  ],
  US: [
    "Chubb INA Group",
    "XL Reinsurance America Group (AXA XL)",
    "Tokio Marine US PC Group",
    "American International Group (AIG)",
    "Travelers Group",
    "Beazley USA Insurance Group",
    "CNA Insurance Companies",
    "Arch Insurance Group",
    "AXIS US Operations",
    "Zurich Insurance US PC Group",
    "Liberty Mutual Insurance Companies",
    "Sompo Holdings US Group",
    "BCS Financial Group",
    "Hartford Insurance Group",
    "Berkshire Hathaway Insurance Group",
    "Starr International Group",
    "Nationwide Property & Casualty Group",
    "Ascot Insurance US Group",
    "AmTrust Group",
    "Coalition",
    "Corvus Insurance",
    "At-Bay",
    "Cowbell Cyber",
    "Resilience Insurance",
    "Trisura Specialty Insurance",
    "AXA",
    "Allianz",
    "Aviva",
    "Fairfax Financial Group",
    "Intact US Insurance Group",
  ],
};

const Step41 = ({ formData, setFormData, nextStep, prevStep, saveandexit }) => {
  const hasInsurance = formData.hasInsurance || ""; // read only
  const [insuranceCarrier, setInsuranceCarrier] = useState(formData.insuranceCarrier || "");
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [showError, setShowError] = useState(false);

  const insuranceOptions = cyberInsuranceCompanies[formData.country] || ["Other"];

  useEffect(() => {
    setIsValid(validateForm());
  }, [insuranceCarrier]);

  const validateForm = () => {
    const newErrors = {};
    if (hasInsurance === "Yes" && !insuranceCarrier) {
      newErrors.insuranceCarrier = "Insurance carrier is required.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const processSubmit = (isExit = false) => {
    const valid = validateForm();
    setShowError(!valid);
    if (!valid) return;

    const data = {
      insuranceCarrier: hasInsurance === "Yes" ? insuranceCarrier : "",
    };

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

      {/* If no insurance, show skip message */}
      {hasInsurance !== "Yes" ? (
        <div className="space-y-6">
          <p className="text-xl cambon">You indicated you do not have cyber insurance; no carrier selection is required.</p>
          <div className="flex flex-col md:flex-row gap-5 mt-8">
            <button
              type="button"
              onClick={() => processSubmit(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md border-[#000000D9] text-[#272727] bg-[#f3f7f7] hover:bg-[#e0e0e0]"
            >
              <Save size={20} /> Save & Exit
            </button>
            <button
              type="button"
              onClick={() => processSubmit(false)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md border-[#000000D9] text-[#f3f7f7] bg-[#272727] hover:bg-[#525252]"
            >
              Next <ArrowRight size={20} />
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={(e) => e.preventDefault()} className="fade-in-section is-visible">
          <h3 className="text-4xl mb-6 cambon">Insurance Carrier</h3>
          <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
            <label htmlFor="insuranceCarrierSelect" className="block text-2xl cambon mb-3">
              Your existing insurance company
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <img src="/icons/insurance_policy_followup.png" className="w-8 h-8" />
              </div>
              <select
                id="insuranceCarrierSelect"
                className="w-full m-0 pl-14 pr-3 bg-[#f3f7f7] text-xl text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
                value={insuranceCarrier}
                onChange={(e) => setInsuranceCarrier(e.target.value)}
              >
                <option value="">Select Insurance Carrier</option>
                {insuranceOptions.map((carrier, idx) => (
                  <option key={idx} value={carrier}>
                    {carrier}
                  </option>
                ))}
                <option value="Other">Other (Please specify if not listed)</option>
              </select>
            </div>
            {errors.insuranceCarrier && showError && (
              <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 flex items-center gap-1">
                <AlertTriangle size={16} /> {errors.insuranceCarrier}
              </span>
            )}
          </div>

          <div className="flex flex-col justify-between md:flex-row gap-5 mt-8">
            <button
              type="button"
              onClick={() => processSubmit(true)}
              disabled={!isValid && showError}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                isValid
                  ? "border-[#000000D9] text-[#272727] bg-[#f3f7f7] hover:bg-[#e0e0e0]"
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
                  ? "border-[#000000D9] text-[#f3f7f7] bg-[#272727] hover:bg-[#525252]"
                  : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
              }`}
            >
              Next <ArrowRight size={20} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Step41; 