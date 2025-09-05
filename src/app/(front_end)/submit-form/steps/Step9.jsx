"use client";
import { Formik, Form, Field } from "formik";
import { useState, useRef, useEffect } from "react";
import { ShieldQuestion, ArrowLeft, ArrowRight, Save, Info } from "lucide-react";

const edrToolsOptions = [
  "CrowdStrike Falcon",
  "Microsoft Defender",
  "SentinelOne",
  "Other",
  "None",
];

const edrToolsIcons = [
  "/icons/Threat_detect_yes.png",
  "/icons/Threat_detect_yes.png",
  "/icons/Threat_detect_yes.png",
  "/icons/Threat_detect_yes.png",
  "/icons/Threat_detect_none.png",
];

const dataBackingOptions = [
  // "Every month",
  // "Every day/ Every week",
  // "Other",
  // "We do not backup our files",
  "Daily",
  "Weekly",
  "Once a month",
  "Every 3 months",
  "We do not backup our files",
];

const dataBackingIcons = [
  "/icons/Backup_daily.png",
  "/icons/Backup_weekly.png",
  "/icons/Backup_month.png",
  "/icons/Backup_3months.png",
  "/icons/Backup_no.png",
];

const handlingAlertsOptions = [
  "Right away",
  "Within an hour",
  "By the end of the day",
  "We do not check security alerts",
];

function Step9({ formData, setFormData, nextStep, prevStep, saveandexit }) {
  const [submitType, setSubmitType] = useState("");
  const [openTooltip, setOpenTooltip] = useState(null);
  const tooltipRefs = useRef({});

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

  return (
    <Formik
      initialValues={{
        dataEncryption: formData.dataEncryption || "",
      }}
      onSubmit={(values) => {
        setFormData({ ...formData, ...values });
        if (submitType === "next") {
          nextStep();
        }
        if (submitType === "save") {
          console.log("save and exit logic here .....");
          saveandexit();
        }
      }}
    >
      {({ values, setFieldValue }) => (
        <>
                    <button
              type="button"
              onClick={prevStep}
              className="cursor-pointer w-fit flex items-center gap-2 text-lg font-medium text-[#272727]"
            >
              <ArrowLeft size={20} /> 
              Back
            </button>
        <Form className="py-5 text-[#000000D9] space-y-6 fade-in-section is-visible">
          <h3 className="text-4xl cambon mb-6 flex items-center gap-2">
             Security Questions
          </h3>

          {/* Data Encryption */}
          <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
            <div className="text-xl cambon mb-3 flex items-center gap-2">
              Sensitive information (customer or business data) is encrypted
              both at rest and in transit.
              <div className="relative" ref={el => tooltipRefs.current['data-encryption'] = el}>
                <Info 
                  size={20} 
                  className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setOpenTooltip(openTooltip === 'data-encryption' ? null : 'data-encryption');
                  }}
                />
                {openTooltip === 'data-encryption' && (
                  <div className="absolute left-[-250px] sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                    Encryption protects data by turning it into unreadable code.<br/><br/>At rest means stored on a device or server.<br/><br/>In transit means moving across the internet or between systems
                    <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-3">
              {["Yes", "No"].map((option) => (
                <label key={option} className="flex items-center gap-3 text-lg cursor-pointer p-2 border border-gray-200 rounded-md hover:bg-gray-50">
                  <Field 
                    type="radio" 
                    name="dataEncryption" 
                    value={option} 
                    className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400" />
                  <img src={`/icons/encryption_${option}.png`} className="w-8 h-8" />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
              <button
                type="submit"
                onClick={() => setSubmitType("save")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border border-[#000000D9] text-lg font-medium text-[#272727] rounded-md bg-[#f3f7f7] hover:bg-[#e0e0e0] cursor-pointer"
              >
                <Save size={20} />
                Save & Finish Later
              </button>
              <button
                type="submit"
                onClick={() => setSubmitType("next")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border border-[#000000D9] text-lg font-medium text-[#f3f7f7] rounded-md bg-[#272727] hover:bg-[#525252] cursor-pointer"
              >
                Next
                <ArrowRight size={20} />
              </button>
          </div>
        </Form>
        </>
      )}
    </Formik>
  );
}

export default Step9;
