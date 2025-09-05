"use client";

import React, { useEffect, useState, useRef } from "react";
// import { ErrorMessage } from "formik"; // Removed unused import
// import { AiOutlineInfoCircle } from "react-icons/ai"; // Will be replaced
import { Gavel, Landmark, Users, FileDigit, Info, ArrowLeft, ArrowRight, Save, AlertTriangle, ListCheck } from "lucide-react"; // Added icons

const optiondesc = {
  FTC: "e.g., Names, Emails, Addresses, Purchase History, User Accounts",
  SEC: "e.g., Listed Companies, Investment Firms, Broker-Dealers, Asset Managers",
  HIPAA: "e.g., Hospitals, Clinics, Telemedicine Platforms, Medical Software",
  OCC: "e.g., Banks, Credit Unions, Online Lenders, Payment Processors, Fintech Apps",
  BIPA: "e.g., Fingerprint Scanners, Facial Recognition, Retina Scans, Voice ID",
  CCPA: "e.g., Have Customers, Employees, or Operations in California",
  GDPR: "e.g., Sell Online to European Union Residents, Store European Union User Data",
  "NYDFS Part 500": "e.g., Offer Financial Services or Serve Clients in New York",
  "UK ICO": "e.g., United Kingdom (England, Scotland, Northern Ireland) based Customers, Employees, or Branches",
  "OPC CA": "e.g., Canadian Users, Partners, or Local Operations",
}

const titleoption = {
  FTC: "We collect or process customer data",
  SEC: "We are a publicly traded company or financial advisor",
  HIPAA: "We operate in healthcare or handle patient health information",
  OCC: "We are a financial institution or handle financial transactions",
  CCPA: "We do business in California",
  BIPA: "We use biometric data",
  GDPR: "We do business in the European Union or serve European Union customers",
  "NYDFS Part 500": "We do business in New York",
  "UK ICO": "We do business in the United Kingdom (England, Scotland, Northern Ireland)",
  "OPC CA": "We do business in Canada",
  "All of the above": "All of the above",
  None: "None of the above",
}

const regulationsOptions = [
  "FTC",
  "SEC",
  "HIPAA",
  "OCC",
  "CCPA",
  "BIPA",
  "NYDFS Part 500",
  "GDPR",
  "UK ICO",
  "OPC CA",
  "All of the above",
  "None",
];

const regulationIcons = {
  FTC: <img src="/icons/FTC.png" className="w-8 h-8" />,
  SEC: <img src="/icons/SEC.png" className="w-8 h-8" />,
  HIPAA: <img src="/icons/HIPAA.png" className="w-8 h-8" />,
  OCC: <img src="/icons/OCC.png" className="w-8 h-8" />,
  CCPA: <img src="/icons/CCPA.png" className="w-8 h-8" />,
  BIPA: <img src="/icons/BIPA.png" className="w-8 h-8" />,
  GDPR: <img src="/icons/GDPR.png" className="w-8 h-8" />,
  "UK ICO": <img src="/icons/UK_ICO.png" className="w-8 h-8" />,
  "OPC CA": <img src="/icons/OPCCA.png" className="w-8 h-8" />,
  "NYDFS Part 500": <img src="/icons/NYDFS.png" className="w-8 h-8" />,
  "All of the above": <ListCheck className="w-8 h-8" />,
  None: <img src="/icons/None_Reg.png" className="w-8 h-8" />,
}

const regulationTooltips = {
  FTC: "May be subject to FTC - Federal Trade Commission",
  SEC: "May be subject to SEC - Securities and Exchange Commission",
  HIPAA:
    "May be subject to HIPAA - Health Insurance Portability And Accountability Act",
  OCC: "May be subject to OCC - Office of the Comptroller of the Currency",
  CCPA: "May be subject to CCPA - California Consumer Privacy Act",
  BIPA: "May be subject to BIPA - Biometric Information Privacy Act",
  GDPR: "May be subject to GDPR - General Data Protection Regulation",
  "UK ICO":
    "May be subject to UK ICO - United Kingdom Information Commissioner's Office",
  "OPC CA":
    "May be subject to OPC CA - Office of the Privacy Commissioner of canada",
  "NYDFS Part 500":
    "May be subject to NYDFS Part 500 - New York Department of Financial Services",
  None: "Select this only if none of the above regulations apply to your company.",
};

// Renamed component from Step3 to Step33 to match filename
const Step33 = ({ formData, setFormData, nextStep, prevStep, saveandexit }) => {
  // Removed states like isPCI, isPII, isPHI, pciRecord etc. as they belong to Step3.jsx
  // Retained states relevant to Step33.jsx (regulations and their sub-questions)
  const [regulations, setRegulations] = useState(formData?.regulations || []);

  // California (CCPA)
  const [CCPA, setCCPA] = useState(formData?.CCPA || "");

  // Illinois (BIPA)
  const [BIPA, setBIPA] = useState(formData?.BIPA || "");

  // EU (GDPR)
  const [GDPR, setGDPR] = useState(formData?.GDPR || "");

  // UK (UK ICO)
  const [UK_ICO, setUK_ICO] = useState(formData?.UK_ICO || "");

  // Canada (OPC CA / PIPEDA)
  const [OPC_CA, setOPC_CA] = useState(formData?.OPC_CA || "");

  // NY (NYDFS Part 500)
  const [NYDFS_Part_500, setNYDFS_Part_500] = useState(
    formData?.NYDFS_Part_500 || ""
  );
  const [NYDFS_revenue, setNYDFS_revenue] = useState(
    formData?.NYDFS_revenue || ""
  ); 
  const [NYDFS_emp, setNYDFS_emp] = useState(formData?.NYDFS_emp || ""); 

  const [totalRecords, setTotalRecord] = useState(() => {
    const piiRecords = +(formData?.["Personally Identifiable Information (PII)"]?.records || 0);
    const phiRecords = +(formData?.["Protected Health Information (PHI)"]?.records || 0);
    const pciRecords = +(formData?.["Payment Card Information (PCI)"]?.records || 0);
    return piiRecords + phiRecords + pciRecords;
  });

  const [errors, setErrors] = useState({});
  const [isValid, setIsvalid] = useState(false);
  const [showError, SetShowError] = useState(false);
  const [openTooltip, setOpenTooltip] = useState(null); // Add state for tooltip management
  const tooltipRefs = useRef({}); // Refs for each tooltip

  useEffect(() => {
    SetShowError(false);
    // console.log(totalRecords); // Keep for debugging if needed

    if (regulations.includes("NYDFS Part 500")) {
      if (NYDFS_revenue === "Yes") {
        setNYDFS_emp(""); // Clear NYDFS_emp if NYDFS_revenue is Yes
      }
    } else {
      setNYDFS_Part_500("");
      setNYDFS_emp("");
      setNYDFS_revenue("");
    }
    // Clear specific regulation values if parent regulation is deselected
    if (!regulations.includes("CCPA")) setCCPA("");
    if (!regulations.includes("BIPA")) setBIPA("");
    if (!regulations.includes("GDPR")) setGDPR("");
    if (!regulations.includes("UK ICO")) setUK_ICO("");
    if (!regulations.includes("OPC CA")) setOPC_CA("");

    setIsvalid(validateForm());
  }, [
    regulations, // Keep this as the primary trigger
    CCPA, BIPA, GDPR, UK_ICO, OPC_CA, // Add specific regulation values
    NYDFS_Part_500, NYDFS_emp, NYDFS_revenue,
    // totalRecords // Not needed in dep array unless it can change and affect validation directly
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
    let newErrors = {};

    if (!regulations || regulations.length === 0) { // Check if regulations array is empty
      newErrors.regulations = "Please select at least one regulation, or 'None' if not applicable.";
    }

    if (regulations.includes("NYDFS Part 500")) {
      if (!NYDFS_Part_500) newErrors.NYDFS_Part_500 = "Number of NY records is required.";
      if (!NYDFS_revenue) newErrors.NYDFS_revenue = "Please answer the NYDFS revenue/assets question.";
      if (NYDFS_revenue === "No" && !NYDFS_emp) { // Only require NYDFS_emp if NYDFS_revenue is 'No'
        newErrors.NYDFS_emp = "Please answer the NYDFS employee/revenue question.";
      }
    }

    if (regulations.includes("CCPA") && !CCPA) newErrors.CCPA = "Number of California resident records is required.";
    if (regulations.includes("BIPA") && !BIPA) newErrors.BIPA = "Number of Illinois resident records is required.";
    if (regulations.includes("GDPR") && !GDPR) newErrors.GDPR = "Number of European Union resident records is required.";
    if (regulations.includes("UK ICO") && !UK_ICO) newErrors.UK_ICO = "Number of UK resident records is required.";
    if ((regulations.includes("OPC CA") || regulations.includes("PIPEDA")) && !OPC_CA) newErrors.OPC_CA = "Number of Canadian resident records is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const processSubmit = (isExit) => {
    const isValidForm = validateForm();
    SetShowError(!isValidForm);

    if (isValidForm) {
      const data = {
        regulations: Array.from(new Set(regulations)), // Ensure unique values and array format
        CCPA: regulations.includes("CCPA") ? CCPA : "",
        BIPA: regulations.includes("BIPA") ? BIPA : "",
        GDPR: regulations.includes("GDPR") ? GDPR : "",
        UK_ICO: regulations.includes("UK ICO") ? UK_ICO : "",
        OPC_CA: (regulations.includes("OPC CA") || regulations.includes("PIPEDA")) ? OPC_CA : "",
        NYDFS_Part_500: regulations.includes("NYDFS Part 500") ? NYDFS_Part_500 : "",
        NYDFS_revenue: regulations.includes("NYDFS Part 500") ? NYDFS_revenue : "",
        NYDFS_emp: regulations.includes("NYDFS Part 500") && NYDFS_revenue === "No" ? NYDFS_emp : "",
      };

      setFormData({ ...formData, ...data });
      if(isExit) {
        saveandexit();
      } else {
      nextStep();
      }
    } else {
      console.log("Validation Errors:", errors);
    }
  };

  const handleFocus = (e) => {
    e.target.select();
  };

  // Helper for conditional input fields (for resident counts)
  const renderRegulationInput = (label, value, setter, error, regulationKey, icon, placeholder = "0 Records") => {
    if (!regulations.includes(regulationKey) && !(regulationKey === "OPC CA" && regulations.includes("PIPEDA"))) return null;

  return (
      <div className="mt-4 mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
        <label className="block text-lg cambon mb-1">{label}</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
          <input
            type="text"
            value={value ? Number(value).toLocaleString("en-US") : ""}
            onChange={(e) => {
              const rawValue = e.target.value.replace(/[^\d]/g, "");
              if (totalRecords > 0 && parseInt(rawValue || 0) > totalRecords) {
                setter(totalRecords.toString()); // Cap at totalRecords if totalRecords is positive
              } else {
                setter(rawValue);
              }
            }}
            onFocus={handleFocus}
            className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
            placeholder={placeholder}
          />
        </div>
        {error && showError && (
          <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 flex items-center gap-1">
            <AlertTriangle size={16}/> {error}
                </span>
              )}
         {totalRecords > 0 && (
          <p className="text-xs text-gray-500 mt-1">Total sensitive records reported: {totalRecords.toLocaleString("en-US")}. Value cannot exceed this.</p>
              )}
            </div>
    );
  };

  return (
    <div className="text-[#000000D9] ">
      <button
              type="button"
              onClick={prevStep}
              className="cursor-pointer w-fit flex items-center pb-5 gap-2 text-lg font-medium text-[#272727]"
            >
              <ArrowLeft size={20} /> 
              Back
            </button>
      <form onSubmit={(e) => e.preventDefault()} className="fade-in-section is-visible">
        <h3 className="text-4xl mb-6 cambon flex items-center gap-2">
           Regulatory Compliance
        </h3>

        {/* Regulations Checkbox Section */}
        <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
          <label className="block text-2xl cambon mb-3">
          Does your company handle sensitive information or operate in a regulated industry?
          </label>
          <p className="text-sm cambon mb-3">(Select all that apply so we can identify relevant regulations.)</p>
          {errors.regulations && showError && (
            <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 mb-2 flex items-center gap-1">
              <AlertTriangle size={16}/> {errors.regulations}
            </span>
          )}
          <div className="space-y-3">
            {regulationsOptions.map((option) => (
              <div key={option} className="space-y-3">
                <div className="flex items-center justify-between p-2 border border-gray-200 rounded-md hover:bg-gray-50">
                  <label className="flex items-center space-x-3 cursor-pointer text-lg flex-grow">
                    <input
                      type="checkbox"
                      checked={regulations.includes(option)}
                      disabled={
                        (regulations.includes("None") && option !== "None") ||
                        (regulations.includes("All of the above") && option !== "All of the above" && option !== "None")
                      }
                      onChange={(e) => {
                        let updatedRegulations = [...regulations];
                        if (e.target.checked) {
                          if (option === "None") {
                            updatedRegulations = ["None"];
                          } else if (option === "All of the above") {
                            // Select all options except "None" and "All of the above"
                            updatedRegulations = regulationsOptions.filter(opt => opt !== "None" && opt !== "All of the above");
                          } else {
                            updatedRegulations = updatedRegulations.filter(
                              (v) => v !== "None" && v !== "All of the above"
                            );
                            updatedRegulations.push(option);
                          }
                        } else {
                          if (option === "All of the above") {
                            // If unchecking "All of the above", remove all options
                            updatedRegulations = [];
                          } else {
                            updatedRegulations = updatedRegulations.filter(
                              (v) => v !== option && v !== "All of the above"
                            );
                          }
                        }
                        setRegulations(updatedRegulations);
                      }}
                      className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
                    />
                    {regulationIcons[option]}
                    <div className="flex flex-col">
                    <span>{titleoption[option]}</span>
                    <span className="text-sm">{optiondesc[option]}</span>
                    </div>
                  </label>

                  {regulationTooltips[option] && (
                    <div 
                      className="relative ml-2" 
                      ref={el => tooltipRefs.current[option] = el}
                    >
                      <Info 
                        size={20} 
                        className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                        onClick={() => setOpenTooltip(openTooltip === option ? null : option)}
                      />
                      {openTooltip === option && (
                        <div className="absolute right-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                          {regulationTooltips[option]}
                          <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Follow-up questions directly below each regulation */}
                {option === "CCPA" && renderRegulationInput(
                  "Approximately how many of the stored data records are of California residents?",
                  CCPA,
                  setCCPA,
                  errors.CCPA,
                  "CCPA",
                  <img src="/icons/CCPA_followup.png" className="w-8 h-8" />,
                  "0 Records"
                )}
                
                {option === "BIPA" && renderRegulationInput(
                  "Approximately how many of the stored data records are of Illinois residents?",
                  BIPA,
                  setBIPA,
                  errors.BIPA,
                  "BIPA",
                  <img src="/icons/BIPA_followup.png" className="w-8 h-8" />,
                  "0 Records"
                )}
                
                {option === "GDPR" && renderRegulationInput(
                  "Approximately how many of the stored data records are of European Union residents?",
                  GDPR,
                  setGDPR,
                  errors.GDPR,
                  "GDPR",
                  <img src="/icons/GDPR_followup.png" className="w-8 h-8" />,
                  "0 Records"
                )}
                
                {option === "UK ICO" && renderRegulationInput(
                  "Approximately how many of the stored data records are of UK residents?",
                  UK_ICO,
                  setUK_ICO,
                  errors.UK_ICO,
                  "UK ICO",
                  <img src="/icons/UKICO_followup.png" className="w-8 h-8" />,
                  "0 Records"
                )}
                
                {option === "OPC CA" && renderRegulationInput(
                  "Approximately how many of the stored data records are of Canadian residents?",
                  OPC_CA,
                  setOPC_CA,
                  errors.OPC_CA,
                  "OPC CA",
                  <img src="/icons/OPCCA_followup.png" className="w-8 h-8" />,
                  "0 Records"
                )}

                {/* NYDFS Part 500 Special Section */}
                {option === "NYDFS Part 500" && (regulations.includes("NYDFS Part 500")) && (
                  <div className="ml-4 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
                    <h4 className="text-xl cambon font-semibold mb-3 flex items-center gap-2">
                        <Landmark size={32}/> NYDFS Part 500 Specifics
                    </h4>
                    {renderRegulationInput(
                      "Approximately how many of the stored records are of New York residents?",
                      NYDFS_Part_500,
                      setNYDFS_Part_500,
                      errors.NYDFS_Part_500,
                      "NYDFS Part 500",
                      <img src="/icons/NYDFS_followup1.png" className="w-8 h-8" />,
                      "0 Records"
                    )}

                    <div className="mt-4">
                      <label className="block text-xl cambon mb-2">  
                        Does your company meet any of these?
                      </label>
                      <div className=" cambon mb-3">
                        <div className="flex items-start gap-2 mb-2">
                          <span className="font-bold">•</span>
                          <span>Less than 10 employees</span>
                        </div>
                        <div className="flex items-start gap-2 mb-2">
                          <span className="font-bold">•</span>
                          <span>Made under $5 million/year from New York business</span>
                        </div>
                        <div className="flex items-start gap-2 mb-2">
                          <span className="font-bold">•</span>
                          <span>Have less than $10 million in total assets</span>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2 mb-2">
                        <label className="flex items-center gap-3 text-lg cursor-pointer">
                        <input
                          type="radio"
                            name="NYDFS_revenue"
                          value="Yes"
                          checked={NYDFS_revenue === "Yes"}
                          onChange={(e) => setNYDFS_revenue(e.target.value)}
                            className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                        />
                          Yes
                      </label>
                        <label className="flex items-center gap-3 text-lg cursor-pointer">
                        <input
                          type="radio"
                            name="NYDFS_revenue"
                          value="No"
                          checked={NYDFS_revenue === "No"}
                          onChange={(e) => setNYDFS_revenue(e.target.value)}
                            className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                        />
                          No 
                      </label>
                      </div>
                      {errors.NYDFS_revenue && showError && (
                        <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 flex items-center gap-1">
                          <AlertTriangle size={16}/> {errors.NYDFS_revenue}
                        </span>
                      )}
                    </div>

                    {NYDFS_revenue === "No" && (
                        <div className="mt-4">
                        <label className="block text-lg cambon mb-2">
                          Does your company have more than 2,000 employees <span className="font-bold">AND</span> over $20M per year (including affiliates) for past the 3 years?
                          </label>
                         <div className="flex flex-col space-y-2 mb-2">
                            <label className="flex items-center gap-3 text-lg cursor-pointer">
                            <input
                              type="radio"
                                name="NYDFS_emp"
                              value="Yes"
                              checked={NYDFS_emp === "Yes"}
                              onChange={(e) => setNYDFS_emp(e.target.value)}
                                className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                            />
                            Yes 
                          </label>
                            <label className="flex items-center gap-3 text-lg cursor-pointer">
                            <input
                              type="radio"
                                name="NYDFS_emp"
                              value="No"
                              checked={NYDFS_emp === "No"}
                              onChange={(e) => setNYDFS_emp(e.target.value)}
                                className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                            />
                            No
                          </label>
                        </div>
                          {errors.NYDFS_emp && showError && (
                          <span className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1 flex items-center gap-1">
                            <AlertTriangle size={16}/> {errors.NYDFS_emp}
                            </span>
                          )}
                        </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>



        {/* Navigation Buttons */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
            <button
                type="button"
                onClick={() => processSubmit(true)} // true for save and exit
                disabled={!isValid && showError} 
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid
                    ? "border-[#000000D9] text-[#272727] bg-[#f3f7f7] hover:bg-[#e0e0e0] cursor-pointer"
                    : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                }`}
              >
                <Save size={20} />
              Save & Finish Later
            </button>
              <button
                type="button"
                onClick={() => processSubmit(false)} // false for next step
                disabled={!isValid && showError}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid
                    ? "border-[#000000D9] text-[#f3f7f7] bg-[#272727] hover:bg-[#525252] cursor-pointer"
                    : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                }`}
              >
                Next
                <ArrowRight size={20} />
              </button>
          </div>
      </form>
    </div>
  );
};

export default Step33; // Ensure component name matches export
