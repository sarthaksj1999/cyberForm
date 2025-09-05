"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Save, AlertTriangle } from "lucide-react";

const Step31 = ({ formData, setFormData, nextStep, prevStep, saveandexit }) => {
  // Extract recent breach status from previously saved data
  const recentBreach = formData.recentBreach || "";
  
  // Data record type selections
  const [isPCI, setIsPCI] = useState(
    formData.personalRecords.includes("Payment Card Information (PCI)")
  );
  const [isPII, setIsPII] = useState(
    formData.personalRecords.includes(
      "Personally Identifiable Information (PII)"
    )
  );
  const [isPHI, setIsPHI] = useState(
    formData.personalRecords.includes("Protected Health Information (PHI)")
  );

  // Stored record counts
  const [pciRecord, setPciRecord] = useState(
    formData?.["Payment Card Information (PCI)"].records
  );
  const [piiRecord, setPiiRecord] = useState(
    formData?.["Personally Identifiable Information (PII)"].records
  );
  const [phiRecord, setPhiRecord] = useState(
    formData?.["Protected Health Information (PHI)"].records
  );

  // Was data exposed?
  const [isPCIRecordExposed, setIsPciRecordExposed] = useState(
    formData.dataExposed.includes("Payment Card Information (PCI)")
  );
  const [isPIIRecordExposed, setIsPiiRecordExposed] = useState(
    formData.dataExposed.includes("Personally Identifiable Information (PII)")
  );
  const [isPHIRecordExposed, setIsPhiRecordExposed] = useState(
    formData.dataExposed.includes("Protected Health Information (PHI)")
  );

  // Exposed record counts
  const [pciRecordExposed, setpciRecordExposed] = useState(
    formData?.["Payment Card Information (PCI)"].recordsExposed
  );
  const [piiRecordExposed, setpiiRecordExposed] = useState(
    formData?.["Personally Identifiable Information (PII)"].recordsExposed
  );
  const [phiRecordExposed, setphiRecordExposed] = useState(
    formData?.["Protected Health Information (PHI)"].recordsExposed
  );

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [showError, setShowError] = useState(false);

  // Validation trigger
  useEffect(() => {
    // Clear counts when checkboxes are unchecked or zero entered
    if (!isPCI) setPciRecord("");
    if (!isPII) setPiiRecord("");
    if (!isPHI) setPhiRecord("");

    if (pciRecord === "0") setPciRecord("");
    if (piiRecord === "0") setPiiRecord("");
    if (phiRecord === "0") setPhiRecord("");

    if (recentBreach !== "Yes") {
      setIsPciRecordExposed(false);
      setIsPiiRecordExposed(false);
      setIsPhiRecordExposed(false);
      setpciRecordExposed("");
      setpiiRecordExposed("");
      setphiRecordExposed("");
    }

    if (recentBreach !== "No") {
      setIsPciRecordExposed(true);
      setIsPiiRecordExposed(true);
      setIsPhiRecordExposed(true);

    }

    if (!isPCI) setpciRecordExposed("");
    if (!isPII) setpiiRecordExposed("");
    if (!isPHI) setphiRecordExposed("");


    setIsValid(validateForm());
  }, [
    isPCI,
    isPII,
    isPHI,
    recentBreach,
    pciRecord,
    piiRecord,
    phiRecord,
    isPCIRecordExposed,
    isPIIRecordExposed,
    isPHIRecordExposed,
    pciRecordExposed,
    piiRecordExposed,
    phiRecordExposed,
  ]);

  // ---------------------- VALIDATION ----------------------
  const validateForm = () => {
    const newErrors = {};

    if (!isPCI && !isPII && !isPHI) {
      newErrors.personalRecords =
        "Please select at least one type of data record your company stores.";
    }

    if (isPCI && !pciRecord)
      newErrors.pciRecord = "Number of PCI records stored is required.";
    if (isPII && !piiRecord)
      newErrors.piiRecord = "Number of PII records stored is required.";
    if (isPHI && !phiRecord)
      newErrors.phiRecord = "Number of PHI records stored is required.";

    if (recentBreach === "Yes") {
      if (
        !isPCIRecordExposed &&
        !isPIIRecordExposed &&
        !isPHIRecordExposed &&
        (isPCI || isPII || isPHI)
      ) {
        newErrors.dataExposed =
          "Please select at least one type of data record that was stolen/exposed, or indicate none by leaving counts at 0.";
      }

      if (isPCI && isPCIRecordExposed && !pciRecordExposed)
        newErrors.pciRecordExposed =
          "Number of PCI records stolen is required if selected.";
      if (isPII && isPIIRecordExposed && !piiRecordExposed)
        newErrors.piiRecordExposed =
          "Number of PII records stolen is required if selected.";
      if (isPHI && isPHIRecordExposed && !phiRecordExposed)
        newErrors.phiRecordExposed =
          "Number of PHI records stolen is required if selected.";

      if (Number(pciRecordExposed) > Number(pciRecord)) {
        newErrors.pciRecordExposed =
          "Stolen PCI records cannot exceed stored PCI records.";
      }
      if (Number(piiRecordExposed) > Number(piiRecord)) {
        newErrors.piiRecordExposed =
          "Stolen PII records cannot exceed stored PII records.";
      }
      if (Number(phiRecordExposed) > Number(phiRecord)) {
        newErrors.phiRecordExposed =
          "Stolen PHI records cannot exceed stored PHI records.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------------------- SUBMIT HANDLER ----------------------
  const processSubmit = (isExit = false) => {
    const valid = validateForm();
    setShowError(!valid);
    if (!valid) return;

    const data = {
      personalRecords: new Set(),
      dataExposed: new Set(),

      "Payment Card Information (PCI)": {
        records: pciRecord || "0",
        recordsExposed:
          recentBreach === "Yes" && isPCI && isPCIRecordExposed
            ? pciRecordExposed || "0"
            : "0",
      },
      "Protected Health Information (PHI)": {
        records: phiRecord || "0",
        recordsExposed:
          recentBreach === "Yes" && isPHI && isPHIRecordExposed
            ? phiRecordExposed || "0"
            : "0",
      },
      "Personally Identifiable Information (PII)": {
        records: piiRecord || "0",
        recordsExposed:
          recentBreach === "Yes" && isPII && isPIIRecordExposed
            ? piiRecordExposed || "0"
            : "0",
      },
    };

    // Populate selected record types
    if (isPCI) data.personalRecords.add("Payment Card Information (PCI)");
    if (isPII) data.personalRecords.add("Personally Identifiable Information (PII)");
    if (isPHI) data.personalRecords.add("Protected Health Information (PHI)");

    // Populate exposed record types
    if (recentBreach === "Yes") {
      if (isPCI && isPCIRecordExposed && Number(pciRecordExposed) > 0)
        data.dataExposed.add("Payment Card Information (PCI)");
      if (isPII && isPIIRecordExposed && Number(piiRecordExposed) > 0)
        data.dataExposed.add("Personally Identifiable Information (PII)");
      if (isPHI && isPHIRecordExposed && Number(phiRecordExposed) > 0)
        data.dataExposed.add("Protected Health Information (PHI)");
    }

    data.personalRecords = Array.from(data.personalRecords);
    data.dataExposed = Array.from(data.dataExposed);

    setFormData({ ...formData, ...data });

    if (isExit) {
      saveandexit();
    } else {
      nextStep();
    }
  };

  // ---------------------- HELPERS ----------------------
  const handleFocus = (e) => e.target.select();

  const renderRecordInput = (
    label,
    value,
    setter,
    error,
    disabled,
    icon
  ) => (
    <div className="w-full flex flex-col">
      <label className="block text-lg cambon mb-1">{label}</label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {icon}
        </div>
        <input
          className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9] disabled:bg-gray-200 disabled:text-gray-500"
          type="text"
          onFocus={handleFocus}
          value={value ? Number(value).toLocaleString("en-US") : ""}
          onChange={(e) => setter(e.target.value.replace(/[^\d]/g, ""))}
          placeholder="0"
          disabled={disabled}
        />
      </div>
      {error && showError && (
        <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1">
          {error}
        </span>
      )}
    </div>
  );

  // ---------------------- RENDER ----------------------
  return (
    <div className=" text-[#000000D9] ">
      <button
        type="button"
        onClick={prevStep}
        className="cursor-pointer w-fit flex pb-5 items-center gap-2 text-lg font-medium text-[#272727]"
      >
        <ArrowLeft size={20} /> Back
      </button>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="fade-in-section is-visible"
      >
        <h3 className="text-4xl mb-5 cambon flex items-center gap-2">
          {recentBreach === "Yes" ? "Data Records & Exposure Details" : "Data Record Details"}
        </h3>

        <div className="flex flex-col md:flex-row gap-4">

        {/* --------------------- DATA RECORDS SECTION -------------------- */}
        <div className="mb-6 p-4 border w-full border-gray-300 rounded-lg bg-white shadow-sm">
          <p className="text-base cambon mb-3">
            {recentBreach === "Yes"
              ? "Please select all types of sensitive data your company stores and enter the number of records that were stolen or exposed in the incident."
              : "Select all types of sensitive data your company currently stores and provide approximate counts. If a type of data is not stored, you may enter 0."}
          </p>

          {errors.personalRecords && showError && (
            <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 mb-2 flex items-center gap-1">
              <AlertTriangle size={16} /> {errors.personalRecords}
            </span>
          )}

          {/* PCI */}
          <div className="mb-4 p-3 border border-gray-200 rounded-md">
            <label className="flex items-center gap-3 text-lg cursor-pointer mb-2">
              <input
                type="checkbox"
                checked={isPCI}
                onChange={(e) => setIsPCI(e.target.checked)}
                className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
              />
              <img src="/icons/PCI.png" className="w-8 h-8" /> Payment Card
              Information (PCI)
            </label>
            <p className="text-sm text-gray-600 mb-2">
              E.g., Credit Card Numbers, Cardholder Names, Security Codes.
            </p>
            <div className="flex sm:flex-row flex-col gap-2">
            {renderRecordInput(
              "Approximate PCI Records Stored",
              pciRecord,
              setPciRecord,
              errors.pciRecord,
              !isPCI,
              <img src="/icons/PCI_stored.png" className="w-8 h-8" />
            )}
            {recentBreach === "Yes" && (
              <div className="w-full px-3bg-orange-50 rounded-md">
                {renderRecordInput(
                  "Approximate PCI Records Stolen or Exposed",
                  pciRecordExposed,
                  setpciRecordExposed,
                  errors.pciRecordExposed,
                  !isPCI,
                  <img src="/icons/PCI_stolen.png" className="w-8 h-8" />
                )}
              </div>
            )}
            </div>
          </div>

          {/* PII */}
          <div className="mb-4 p-3 border border-gray-200 rounded-md">
            <label className="flex items-center gap-3 text-lg cursor-pointer mb-2">
              <input
                type="checkbox"
                checked={isPII}
                onChange={(e) => setIsPII(e.target.checked)}
                className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
              />
              <img src="/icons/PII.png" className="w-8 h-8" /> Personally
              Identifiable Information (PII)
            </label>
            <p className="text-sm text-gray-600 mb-2">
              E.g., Names, Addresses, Social Security Numbers, Driver's License Numbers.
            </p>
            <div className="flex sm:flex-row flex-col gap-2">
            {renderRecordInput(
              "Approximate PII Records Stored",
              piiRecord,
              setPiiRecord,
              errors.piiRecord,
              !isPII,
              <img src="/icons/PII_stored.png" className="w-8 h-8" />
            )}
            {recentBreach === "Yes" && (
                <div className="w-full px-3bg-orange-50 rounded-md">
                  {renderRecordInput(
                    "Approximate PII Records Stolen or Exposed",
                    piiRecordExposed,
                    setpiiRecordExposed,
                    errors.piiRecordExposed,
                    !isPII,
                    <img src="/icons/PII_stolen.png" className="w-8 h-8" />
                  )}
                </div>
              )}
            </div>
          </div>

          {/* PHI */}
          <div className="mb-4 p-3 border border-gray-200 rounded-md">
            <label className="flex items-center gap-3 text-lg cursor-pointer mb-2">
              <input
                type="checkbox"
                checked={isPHI}
                onChange={(e) => setIsPHI(e.target.checked)}
                className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
              />
              <img src="/icons/PHI.png" className="w-8 h-8" /> Protected
              Health Information (PHI)
            </label>
            <p className="text-sm text-gray-600 mb-2">
              E.g., Medical Records, Health Insurance Information, Patient Diagnoses.
            </p>
            <div className="flex sm:flex-row flex-col gap-2">
            {renderRecordInput(
              "Approximate PHI Records Stored",
              phiRecord,
              setPhiRecord,
              errors.phiRecord,
              !isPHI,
              <img src="/icons/PHI_stored.png" className="w-8 h-8" />
            )}
            {recentBreach === "Yes" && (
              <div className="w-full px-3bg-orange-50 rounded-md">
              {renderRecordInput(
                "Approximate PHI Records Stolen or Exposed",
                phiRecordExposed,
                setphiRecordExposed,
                errors.phiRecordExposed,
                !isPHI,
                <img src="/icons/PHI_stolen.png" className="w-8 h-8" />
              )}
              </div>
            )}
            </div>
          </div>
        </div>

        {/* ------------------ DATA EXPOSED (conditional) ----------------- */}
        {/* {recentBreach === "Yes" && (
          <div className="mb-6 p-4 border w-full  border-orange-300 rounded-lg bg-orange-50 shadow-sm">
            {errors.dataExposed && showError && (
              <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 mb-2 flex items-center gap-1">
                <AlertTriangle size={16} /> {errors.dataExposed}
              </span>
            )}

            {isPCI && (
              <div className="mb-4 p-3 border border-orange-200 rounded-md">
                <label className="flex items-center gap-3 text-lg cursor-pointer mb-2 text-orange-700">
                  <input
                    type="checkbox"
                    checked={isPCIRecordExposed}
                    onChange={(e) => setIsPciRecordExposed(e.target.checked)}
                    disabled={!isPCI}
                    className="form-checkbox h-5 w-5 text-orange-600 focus:ring-orange-500 border-orange-400 rounded"
                  />
                  <img src="/icons/PCI.png" className="w-8 h-8" /> Payment Card
                  Information (PCI) Exposed
                </label>
                {renderRecordInput(
                  "Approx. PCI Records Stolen/Exposed",
                  pciRecordExposed,
                  setpciRecordExposed,
                  errors.pciRecordExposed,
                  !isPCI || !isPCIRecordExposed,
                  <img src="/icons/PCI_stolen.png" className="w-8 h-8" />
                )}
              </div>
            )}

            {isPII && (
              <div className="mb-4 p-3 border border-orange-200 rounded-md">
                <label className="flex items-center gap-3 text-lg cursor-pointer mb-2 text-orange-700">
                  <input
                    type="checkbox"
                    checked={isPIIRecordExposed}
                    onChange={(e) => setIsPiiRecordExposed(e.target.checked)}
                    disabled={!isPII}
                    className="form-checkbox h-5 w-5 text-orange-600 focus:ring-orange-500 border-orange-400 rounded"
                  />
                  <img src="/icons/PII.png" className="w-8 h-8" /> Personally
                  Identifiable Information (PII) Exposed
                </label>
                {renderRecordInput(
                  "Approx. PII Records Stolen/Exposed",
                  piiRecordExposed,
                  setpiiRecordExposed,
                  errors.piiRecordExposed,
                  !isPII || !isPIIRecordExposed,
                  <img src="/icons/PII_stolen.png" className="w-8 h-8" />
                )}
              </div>
            )}

            {isPHI && (
              <div className="mb-4 p-3 border border-orange-200 rounded-md">
                <label className="flex items-center gap-3 text-lg cursor-pointer mb-2 text-orange-700">
                  <input
                    type="checkbox"
                    checked={isPHIRecordExposed}
                    onChange={(e) => setIsPhiRecordExposed(e.target.checked)}
                    disabled={!isPHI}
                    className="form-checkbox h-5 w-5 text-orange-600 focus:ring-orange-500 border-orange-400 rounded"
                  />
                  <img src="/icons/PHI.png" className="w-8 h-8" /> Protected
                  Health Information (PHI) Exposed
                </label>
                {renderRecordInput(
                  "Approx. PHI Records Stolen/Exposed",
                  phiRecordExposed,
                  setphiRecordExposed,
                  errors.phiRecordExposed,
                  !isPHI || !isPHIRecordExposed,
                  <img src="/icons/PHI_stolen.png" className="w-8 h-8" />
                )}
              </div>
            )}
            {!isPCI && !isPII && !isPHI && (
                <p className="text-orange-700">Please select at least one type of data record your company exposed/stolen.</p>
            )
        }
          </div>
        )} */}
        </div>

        {/* ---------------------- NAV BUTTONS -------------------- */}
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

export default Step31; 