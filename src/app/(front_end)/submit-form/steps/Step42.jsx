"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  ListChecks,
  DollarSign,
  IndianRupee,
  ArrowLeft,
  ArrowRight,
  Save,
  AlertTriangle,
  Info,
} from "lucide-react";

const Step42 = ({ formData, setFormData, nextStep, prevStep, saveandexit }) => {
  // const hasInsurance = "Yes";
  const hasInsurance = formData.hasInsurance || "";

  // Booleans for selected coverage types
  const [isBusinessLoss, setIsBusinessLoss] = useState(
    formData?.insuranceCoverage?.includes("Business Interruption Loss") || false
  );
  const [isIncidentLoss, setIsIncidentLoss] = useState(
    formData?.insuranceCoverage?.includes("Incident Response Costs") || false
  );
  const [isRegulatoryLoss, setIsRegulatoryLoss] = useState(
    formData?.insuranceCoverage?.includes("Privacy Liability Coverage") || false
  );

  // Business Interruption amounts
  const [incomeProfitCover, setIncomeProfitCover] = useState(
    formData?.["Business Interruption Loss"]?.incomeProfitCover || ""
  );
  const [incomeProfitDeductible, setIncomeProfitDeductible] = useState(
    formData?.["Business Interruption Loss"]?.incomeProfitDeductible || ""
  );
  const [contingentLossCover, setContingentLossCover] = useState(
    formData?.["Business Interruption Loss"]?.contingentLossCover || ""
  );
  const [contingentLossDeductible, setContingentLossDeductible] = useState(
    formData?.["Business Interruption Loss"]?.contingentLossDeductible || ""
  );
  const [continuingExpenseCover, setContinuingExpenseCover] = useState(
    formData?.["Business Interruption Loss"]?.continuingExpenseCover || ""
  );
  const [continuingExpenseDeductible, setContinuingExpenseDeductible] = useState(
    formData?.["Business Interruption Loss"]?.continuingExpenseDeductible || ""
  );
  const [businessCoverageAMT, setBusinessCoverageAMT] = useState(
    formData?.["Business Interruption Loss"]?.coverageAmount || ""
  );

  // Incident Response amounts
  const [incidentCoverageAmt, setIncidentCoverageAmt] = useState(
    formData?.["Incident Response Costs"]?.coverageAmount || ""
  );
  const [incidentCoverageDeduct, setIncidentCoverageDeduct] = useState(
    formData?.["Incident Response Costs"]?.deductibleAmount || ""
  );

  // Regulatory amounts
  const [regulatoryFinesCover, setRegulatoryFinesCover] = useState(
    formData?.["Privacy Liability Coverage"]?.regulatoryFinesCover || ""
  );
  const [regulatoryFinesDeductible, setRegulatoryFinesDeductible] = useState(
    formData?.["Privacy Liability Coverage"]?.regulatoryFinesDeductible || ""
  );
  const [regulatoryPenaltiesCover, setRegulatoryPenaltiesCover] = useState(
    formData?.["Privacy Liability Coverage"]?.regulatoryPenaltiesCover || ""
  );
  const [regulatoryPenaltiesDeductible, setRegulatoryPenaltiesDeductible] = useState(
    formData?.["Privacy Liability Coverage"]?.regulatoryPenaltiesDeductible || ""
  );
  const [legalExpensesCover, setLegalExpensesCover] = useState(
    formData?.["Privacy Liability Coverage"]?.legalExpensesCover || ""
  );
  const [legalExpensesDeductible, setLegalExpensesDeductible] = useState(
    formData?.["Privacy Liability Coverage"]?.legalExpensesDeductible || ""
  );
  const [regulatoryCoverageAMT, setRegulatoryCoverageAMT] = useState(
    formData?.["Privacy Liability Coverage"]?.coverageAmount || ""
  );
  const [regulatoryCoverageDeduct, setRegulatoryCoverageDeduct] = useState(
    formData?.["Privacy Liability Coverage"]?.deductibleAmount || ""
  );

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [showError, setShowError] = useState(false);
  const [openTooltip, setOpenTooltip] = useState(null);
  const tooltipRefs = useRef({});

  useEffect(() => {
    // Auto-calculate totals when user lacks insurance
    if (hasInsurance === "No") {
      const businessTotal = (+incomeProfitCover || 0) + (+contingentLossCover || 0) + (+continuingExpenseCover || 0);
      const regTotal = (+regulatoryFinesCover || 0) + (+regulatoryPenaltiesCover || 0) + (+legalExpensesCover || 0);
      setBusinessCoverageAMT(businessTotal > 0 ? businessTotal.toString() : "");
      setRegulatoryCoverageAMT(regTotal > 0 ? regTotal.toString() : "");
    }
    setIsValid(validateForm());
  }, [
    hasInsurance,
    isBusinessLoss,
    isIncidentLoss,
    isRegulatoryLoss,
    incomeProfitCover,
    incomeProfitDeductible,
    contingentLossCover,
    contingentLossDeductible,
    continuingExpenseCover,
    continuingExpenseDeductible,
    incidentCoverageAmt,
    incidentCoverageDeduct,
    regulatoryFinesCover,
    regulatoryFinesDeductible,
    regulatoryPenaltiesCover,
    regulatoryPenaltiesDeductible,
    legalExpensesCover,
    legalExpensesDeductible,
    businessCoverageAMT,
    regulatoryCoverageAMT,
  ]);

  // Handle click outside to close tooltips
  useEffect(() => {
    function handleClickOutside(event) {
      // Check if click is outside all tooltip containers
      const clickedOutside = Object.values(tooltipRefs.current).every(ref => 
        !ref || !ref.contains(event.target)
      );
      
      if (clickedOutside) {
        setOpenTooltip(null);
      }
    }

    if (openTooltip) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [openTooltip]);

  const validateForm = () => {
    const newErrors = {};

    if (!isBusinessLoss && !isIncidentLoss && !isRegulatoryLoss) {
      newErrors.insuranceCoverage = hasInsurance === "Yes"
        ? "Please select at least one type of existing coverage."
        : "Please select at least one type of coverage to request.";
    }

    // Business Loss validations
    if (isBusinessLoss) {
      if (!incomeProfitCover) newErrors.incomeProfitCover = "Required.";
      if (hasInsurance === "Yes" && !incomeProfitDeductible) newErrors.incomeProfitDeductible = "Required.";
      if (!contingentLossCover) newErrors.contingentLossCover = "Required.";
      if (hasInsurance === "Yes" && !contingentLossDeductible) newErrors.contingentLossDeductible = "Required.";
      if (!continuingExpenseCover) newErrors.continuingExpenseCover = "Required.";
      if (hasInsurance === "Yes" && !continuingExpenseDeductible) newErrors.continuingExpenseDeductible = "Required.";
      if (hasInsurance === "No" && !businessCoverageAMT) newErrors.businessCoverageAMT = "Total coverage is required.";
      
      // Deductible vs Cover validation
      if (hasInsurance === "Yes" && incomeProfitCover && incomeProfitDeductible) {
        if (Number(incomeProfitDeductible) > Number(incomeProfitCover)) {
          newErrors.incomeProfitDeductible = "Deductible cannot be greater than cover amount.";
        }
      }
      if (hasInsurance === "Yes" && contingentLossCover && contingentLossDeductible) {
        if (Number(contingentLossDeductible) > Number(contingentLossCover)) {
          newErrors.contingentLossDeductible = "Deductible cannot be greater than cover amount.";
        }
      }
      if (hasInsurance === "Yes" && continuingExpenseCover && continuingExpenseDeductible) {
        if (Number(continuingExpenseDeductible) > Number(continuingExpenseCover)) {
          newErrors.continuingExpenseDeductible = "Deductible cannot be greater than cover amount.";
        }
      }
    }

    // Incident Response validations
    if (isIncidentLoss) {
      if (!incidentCoverageAmt) newErrors.incidentCoverageAmt = "Required.";
      if (hasInsurance === "Yes" && !incidentCoverageDeduct) newErrors.incidentCoverageDeduct = "Required.";
      
      // Deductible vs Cover validation
      if (hasInsurance === "Yes" && incidentCoverageAmt && incidentCoverageDeduct) {
        if (Number(incidentCoverageDeduct) > Number(incidentCoverageAmt)) {
          newErrors.incidentCoverageDeduct = "Deductible cannot be greater than cover amount.";
        }
      }
    }

    // Regulatory validations
    if (isRegulatoryLoss) {
      if (!regulatoryFinesCover) newErrors.regulatoryFinesCover = "Required.";
      if (hasInsurance === "Yes" && !regulatoryFinesDeductible) newErrors.regulatoryFinesDeductible = "Required.";
      if (!regulatoryPenaltiesCover) newErrors.regulatoryPenaltiesCover = "Required.";
      if (hasInsurance === "Yes" && !regulatoryPenaltiesDeductible) newErrors.regulatoryPenaltiesDeductible = "Required.";
      if (!legalExpensesCover) newErrors.legalExpensesCover = "Required.";
      if (hasInsurance === "Yes" && !legalExpensesDeductible) newErrors.legalExpensesDeductible = "Required.";
      if (hasInsurance === "No" && !regulatoryCoverageAMT) newErrors.regulatoryCoverageAMT = "Total coverage is required.";
      
      // Deductible vs Cover validation
      if (hasInsurance === "Yes" && regulatoryFinesCover && regulatoryFinesDeductible) {
        if (Number(regulatoryFinesDeductible) > Number(regulatoryFinesCover)) {
          newErrors.regulatoryFinesDeductible = "Deductible cannot be greater than cover amount.";
        }
      }
      if (hasInsurance === "Yes" && regulatoryPenaltiesCover && regulatoryPenaltiesDeductible) {
        if (Number(regulatoryPenaltiesDeductible) > Number(regulatoryPenaltiesCover)) {
          newErrors.regulatoryPenaltiesDeductible = "Deductible cannot be greater than cover amount.";
        }
      }
      if (hasInsurance === "Yes" && legalExpensesCover && legalExpensesDeductible) {
        if (Number(legalExpensesDeductible) > Number(legalExpensesCover)) {
          newErrors.legalExpensesDeductible = "Deductible cannot be greater than cover amount.";
        }
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const processSubmit = (isExit = false) => {
    const valid = validateForm();
    setShowError(!valid);
    if (!valid) return;

    const data = {
      insuranceCoverage: [],
      "Business Interruption Loss": {
        coverageAmount: hasInsurance === "No" ? businessCoverageAMT : "",
        incomeProfitCover: isBusinessLoss ? incomeProfitCover : "",
        incomeProfitDeductible: hasInsurance === "Yes" && isBusinessLoss ? incomeProfitDeductible : "",
        contingentLossCover: isBusinessLoss ? contingentLossCover : "",
        contingentLossDeductible: hasInsurance === "Yes" && isBusinessLoss ? contingentLossDeductible : "",
        continuingExpenseCover: isBusinessLoss ? continuingExpenseCover : "",
        continuingExpenseDeductible: hasInsurance === "Yes" && isBusinessLoss ? continuingExpenseDeductible : "",
      },
      "Incident Response Costs": {
        coverageAmount: isIncidentLoss ? incidentCoverageAmt : "",
        deductibleAmount: hasInsurance === "Yes" && isIncidentLoss ? incidentCoverageDeduct : "",
      },
      "Privacy Liability Coverage": {
        coverageAmount: hasInsurance === "No" ? regulatoryCoverageAMT : "",
        deductibleAmount: hasInsurance === "Yes" && isRegulatoryLoss ? regulatoryCoverageDeduct : "",
        regulatoryFinesCover: isRegulatoryLoss ? regulatoryFinesCover : "",
        regulatoryFinesDeductible: hasInsurance === "Yes" && isRegulatoryLoss ? regulatoryFinesDeductible : "",
        regulatoryPenaltiesCover: isRegulatoryLoss ? regulatoryPenaltiesCover : "",
        regulatoryPenaltiesDeductible: hasInsurance === "Yes" && isRegulatoryLoss ? regulatoryPenaltiesDeductible : "",
        legalExpensesCover: isRegulatoryLoss ? legalExpensesCover : "",
        legalExpensesDeductible: hasInsurance === "Yes" && isRegulatoryLoss ? legalExpensesDeductible : "",
      },
    };

    if (isBusinessLoss) data.insuranceCoverage.push("Business Interruption Loss");
    if (isIncidentLoss) data.insuranceCoverage.push("Incident Response Costs");
    if (isRegulatoryLoss) data.insuranceCoverage.push("Privacy Liability Coverage");

    setFormData({ ...formData, ...data });

    if (isExit) {
      saveandexit();
    } else {
      nextStep();
    }
  };

  const handleFocus = (e) => e.target.select();

  const renderAmountInput = (label, value, setter, error, disabled, placeholder = "Enter Amount", uniqueId = "") => (
    <div className="flex-1">
              <label className="text-lg mb-1 flex items-center gap-1">
                  {label.includes("Cover") ? (
          <>
            {label.replace("Coverage", "")}
            <span className="flex items-center gap-1">
              Coverage
                <div className="relative" ref={el => tooltipRefs.current[`cover-${uniqueId}`] = el}>
                  <Info 
                    size={16} 
                    className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpenTooltip(openTooltip === `cover-${uniqueId}` ? null : `cover-${uniqueId}`);
                    }}
                  />
                  {openTooltip === `cover-${uniqueId}` && (
                    <div className="absolute left-[-200px] sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                      The maximum amount your insurance will pay for a type of loss
                      <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                    </div>
                  )}
                </div>
              </span>
            </>
          ) : label.includes("Deductible") ? (
            <>
              {label.replace("Deductible", "")}
              <span className="flex items-center gap-1">
                Deductible
                <div className="relative" ref={el => tooltipRefs.current[`deductible-${uniqueId}`] = el}>
                  <Info 
                    size={16} 
                    className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpenTooltip(openTooltip === `deductible-${uniqueId}` ? null : `deductible-${uniqueId}`);
                    }}
                  />
                  {openTooltip === `deductible-${uniqueId}` && (
                    <div className="absolute left-[-200px] sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                      Fixed amount you pay before insurance starts covering
                      <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                    </div>
                  )}
                </div>
              </span>
            </>
          ) : (
            label 
          )}
        </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {formData.country == "India" ? <IndianRupee className="w-4 h-4 text-gray-700" /> : <DollarSign className="w-4 h-4 text-gray-700" />}
        </div>
        <input
          className="w-full m-0 pl-10 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9] disabled:bg-gray-200 disabled:text-gray-500"
          type="text"
          value={value ? Number(value).toLocaleString("en-US") : ""}
          onChange={(e) => setter(e.target.value.replace(/[^\d]/g, ""))}
          onFocus={handleFocus}
          placeholder={placeholder}
          disabled={disabled}
        />
      </div>
      {error && showError && (
        <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 flex items-center gap-1">
          <AlertTriangle size={16} /> {error}
        </span>
      )}
      <div className="h-5"></div>
    </div>
  );

  return (
    <div className="text-[#000000D9]">
      <button
        type="button"
        onClick={prevStep}
        className="cursor-pointer w-fit flex items-center pb-5 gap-2 text-lg font-medium text-[#272727]"
      >
        <ArrowLeft size={20} /> Back
      </button>
      <form onSubmit={(e) => e.preventDefault()} className="fade-in-section is-visible">
        <h3 className="text-3xl cambon mb-4 flex items-center gap-2">
           {hasInsurance === "Yes" ? "Details of Existing Cyber Insurance Coverage" : "Details of Requested Cyber Insurance Coverage"}
        </h3>
        {errors.insuranceCoverage && showError && (
          <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 mb-3 flex items-center gap-1">
            <AlertTriangle size={16} /> {errors.insuranceCoverage}
          </span>
        )}

        {/* Business Loss Section */}
        <div className="mb-4 p-3 border border-gray-200 rounded-md">
          <label className="flex items-center gap-3 text-lg cursor-pointer mb-3">
            <input
              type="checkbox"
              checked={isBusinessLoss}
              onChange={(e) => setIsBusinessLoss(e.target.checked)}
              className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
            />
            <img src="/icons/insurance_coverage_BusinessInterrupt.png" className="w-8 h-8" /> Business Interruption (BI)
            <div className="relative ml-2" ref={el => tooltipRefs.current['business-interruption'] = el}>
              <Info 
                size={20} 
                className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpenTooltip(openTooltip === 'business-interruption' ? null : 'business-interruption');
                }}
              />
              {openTooltip === 'business-interruption' && (
                <div className="absolute right-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                  Covers lost income if a cyber attack shuts down your business<br/>Ex: Ransomware stops your business for 5 days
                  <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                </div>
              )}
            </div>
          </label>
          {isBusinessLoss && (
            <div className="space-y-4 pl-8">
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                {renderAmountInput("Income / Profit Loss Coverage", incomeProfitCover, setIncomeProfitCover, errors.incomeProfitCover, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "income-profit")}
              {hasInsurance === "Yes" && renderAmountInput("Income / Profit Loss Deductible", incomeProfitDeductible, setIncomeProfitDeductible, errors.incomeProfitDeductible, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "income-profit")}
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
              {renderAmountInput("Contingent B.I. Coverage", contingentLossCover, setContingentLossCover, errors.contingentLossCover, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "contingent-bi")}
              {hasInsurance === "Yes" && renderAmountInput("Contingent B.I. Deductible", contingentLossDeductible, setContingentLossDeductible, errors.contingentLossDeductible, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "contingent-bi")}
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
              {renderAmountInput("Continuing Expense Coverage", continuingExpenseCover, setContinuingExpenseCover, errors.continuingExpenseCover, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "continuing-expense")}
              {hasInsurance === "Yes" && renderAmountInput("Continuing Expense Deductible", continuingExpenseDeductible, setContinuingExpenseDeductible, errors.continuingExpenseDeductible, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "continuing-expense")}
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
              {hasInsurance === "No" && renderAmountInput("Total Requested Business Interruption Coverage", businessCoverageAMT, setBusinessCoverageAMT, errors.businessCoverageAMT, true, "Calculated automatically", "business-total")}
              </div>
            </div>
          )}
        </div>

        {/* Incident Response Section */}
        <div className="mb-4 p-3 border border-gray-200 rounded-md">
          <label className="flex items-center gap-3 text-lg cursor-pointer mb-3">
            <input
              type="checkbox"
              checked={isIncidentLoss}
              onChange={(e) => setIsIncidentLoss(e.target.checked)}
              className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
            />
            <img src="/icons/insurance_coverage_IncidentResponse.png" className="w-8 h-8" /> Incident Response
            <div className="relative ml-2" ref={el => tooltipRefs.current['incident-response'] = el}>
              <Info 
                size={20} 
                className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpenTooltip(openTooltip === 'incident-response' ? null : 'incident-response');
                }}
              />
              {openTooltip === 'incident-response' && (
                <div className="absolute left-[-160px] sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                  Covers help to handle a cyber attack quickly.<br/>Ex: You hire experts to investigate and notify customers
                  <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                </div>
              )}
            </div>
          </label>
          {isIncidentLoss && (
            <div className="space-y-4 pl-8">
              <div className="flex flex-col md:flex-row md:items-center gap-2">
                {renderAmountInput(hasInsurance === "Yes" ? "Total Incident Response Coverage" : "Requested Incident Response Coverage", incidentCoverageAmt, setIncidentCoverageAmt, errors.incidentCoverageAmt, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "incident-response")}
                {hasInsurance === "Yes" && renderAmountInput("Incident Response Deductible", incidentCoverageDeduct, setIncidentCoverageDeduct, errors.incidentCoverageDeduct, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "incident-response")}
              </div>
            </div>
          )}
        </div>

        {/* Regulatory Section */}
        <div className="mb-4 p-3 border border-gray-200 rounded-md">
          <label className="flex items-center gap-3 text-lg cursor-pointer mb-3">
            <input
              type="checkbox"
              checked={isRegulatoryLoss}
              onChange={(e) => setIsRegulatoryLoss(e.target.checked)}
              className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
            />
            <img src="/icons/insurance_coverage_PrivacyLiability.png" className="w-8 h-8" /> Privacy Liability
            <div className="relative ml-2" ref={el => tooltipRefs.current['privacy-liability'] = el}>
              <Info 
                size={20} 
                className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setOpenTooltip(openTooltip === 'privacy-liability' ? null : 'privacy-liability');
                }}
              />
              {openTooltip === 'privacy-liability' && (
                <div className="absolute left-[-160px] sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                  Covers costs if personal data is leaked or stolen<br/>Ex: A hacker steals customer information and you are sued
                  <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                </div>
              )}
            </div> 
          </label>
          {isRegulatoryLoss && (
            <div className="space-y-4 pl-8">
              {/* {hasInsurance === "Yes" && renderAmountInput("Regulatory Deductible", regulatoryCoverageDeduct, setRegulatoryCoverageDeduct, errors.regulatoryCoverageDeduct, false)} */}
              <div className="flex flex-col md:flex-row md:items-center gap-2">
              {renderAmountInput("Regulatory Fines Coverage", regulatoryFinesCover, setRegulatoryFinesCover, errors.regulatoryFinesCover, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "regulatory-fines")}
              {hasInsurance === "Yes" && renderAmountInput("Regulatory Fines Deductible", regulatoryFinesDeductible, setRegulatoryFinesDeductible, errors.regulatoryFinesDeductible, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "regulatory-fines")}
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
              {renderAmountInput("Regulatory Penalties Coverage", regulatoryPenaltiesCover, setRegulatoryPenaltiesCover, errors.regulatoryPenaltiesCover, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "regulatory-penalties")}
              {hasInsurance === "Yes" && renderAmountInput("Regulatory Penalties Deductible", regulatoryPenaltiesDeductible, setRegulatoryPenaltiesDeductible, errors.regulatoryPenaltiesDeductible, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "regulatory-penalties")}
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
              {renderAmountInput("Legal Expenses Coverage", legalExpensesCover, setLegalExpensesCover, errors.legalExpensesCover, false, `Enter Amount in ${formData.country == "US" ? "USD" : formData.country == "Canada" ? "CAD" : "INR"}`, "legal-expenses")}
              {hasInsurance === "Yes" && renderAmountInput("Legal Expenses Deductible", legalExpensesDeductible, setLegalExpensesDeductible, errors.legalExpensesDeductible, false, "Enter Amount", "legal-expenses")}
              </div>
              <div className="flex flex-col md:flex-row md:items-center gap-2">
              {hasInsurance === "No" && renderAmountInput("Total Requested Privacy Liability Coverage", regulatoryCoverageAMT, setRegulatoryCoverageAMT, errors.regulatoryCoverageAMT, true, "Calculated automatically", "privacy-total")}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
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
    </div>
  );
};

export default Step42; 