"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useState, useRef, useEffect } from "react";
import * as yup from "yup";
import { ShieldAlert, ArrowLeft, ArrowRight, Save, AlertTriangle, Info } from "lucide-react";

const useMFAOptions = [
  "Critical Users (e.g., Executive Leadership, Cybersecurity Teams, Recovery Teams)",
  "Special [Privileged] Users (e.g., IT Admins, Security Team, Software Developers, Cloud Managers, Finance & HR Team, Outside Vendors)",
  "All Employees",
  "None",
];
const useMFAIcons = [
  "/icons/MFA_Critical_Users.png",
  "/icons/MFA_SpecialPriv_Users.png",
  "/icons/MFA_all_employees.png",
  "/icons/MFA_None.png",
];

// Validation schema for MFA step
const validationSchema = yup.object().shape({
  useMFA: yup
    .array()
    .min(1, "At least one option must be selected")
    .of(yup.string().oneOf(useMFAOptions))
    .required("Required"),
});

function Step61({ formData, setFormData, nextStep, prevStep, saveandexit }) {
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
    <>
      <button
        type="button"
        onClick={prevStep}
        className="cursor-pointer w-fit flex items-center gap-2 text-lg font-medium text-[#272727]"
      >
        <ArrowLeft size={20} /> Back
      </button>
      <Formik
        initialValues={{
          useMFA: formData.useMFA || [],
        }}
        validationSchema={validationSchema}
        validateOnBlur={false}
        validateOnChange={true}
        onSubmit={(values) => {
          setFormData({ ...formData, ...values });
          if (submitType === "next") {
            nextStep();
          }
          if (submitType === "save") {
            saveandexit();
          }
        }}
      >
        {({ values, setFieldValue, isValid, touched, errors }) => (
          <Form className="py-5 text-[#000000D9] space-y-6 fade-in-section is-visible">
            <h3 className="text-4xl cambon mb-6 flex items-center gap-2">
               Security Questions
            </h3>

            {/* Multi-Factor Authentication (MFA) */}
            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <div className="text-xl cambon mb-3 flex items-center gap-2">
                Which of the following groups use MFA to access your company's systems? (Select all that apply)
                <div className="relative" ref={el => tooltipRefs.current['mfa-main'] = el}>
                  <Info 
                    size={20} 
                    className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpenTooltip(openTooltip === 'mfa-main' ? null : 'mfa-main');
                    }}
                  />
                  {openTooltip === 'mfa-main' && (
                    <div className="absolute left-[-250px] sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                      MFA Definition: Using two or more steps to login<br/><br />Ex: password + code sent by text,<br/> password + fingerprint<br/> <br />Apps like DUO, Okta Verify, etc.
                      <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                    </div>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                {useMFAOptions.map((option) => (
                  <label
                    key={option}
                    className="flex items-center space-x-3 cursor-pointer text-lg p-2 border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <Field
                      type="checkbox"
                      name="useMFA"
                      value={option}
                      checked={values.useMFA.includes(option)}
                      onChange={(e) => {
                        const isChecked = e.target.checked;
                        let newValues = [...values.useMFA];
                        if (isChecked) {
                          if (option === "None") {
                            newValues = ["None"]; 
                          } else if (option === "All Employees") {
                            newValues = ["All Employees"];
                          } else {
                            // When selecting other options, remove "None" and "All Employees"
                            newValues = newValues.filter(
                              (val) => val !== "None" && val !== "All Employees"
                            );
                            newValues.push(option);
                          }
                        } else {
                          newValues = newValues.filter((val) => val !== option);
                        }
                        setFieldValue("useMFA", [...new Set(newValues)]);
                      }}
                      className="form-checkbox h-5 w-5 min-w-[5%] text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
                    />
                    <img
                      src={useMFAIcons[useMFAOptions.indexOf(option)]}
                      className="w-8 h-8"
                    />
                    <span className="flex items-center gap-2 justify-between w-full">
                      {option.trim()}
                      {(option.includes("Critical Users") || option.includes("Special [Privileged] Users")) && (
                        <div 
                          className="relative" 
                          ref={el => tooltipRefs.current[option.includes("Critical Users") ? 'critical-users' : 'special-users'] = el}
                        >
                          <Info 
                            size={16} 
                            className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              const tooltipId = option.includes("Critical Users") ? 'critical-users' : 'special-users';
                              setOpenTooltip(openTooltip === tooltipId ? null : tooltipId);
                            }}
                          />
                          {openTooltip === (option.includes("Critical Users") ? 'critical-users' : 'special-users') && (
                            <div className="absolute left-[-250px] sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                              {option.includes("Critical Users") ? (
                                <>Critical Users Definition: Users whose absence or compromise would disrupt business<br/><br />Risk Focus: High operational risk - their role is essential for business continuity<br/><br />Ex: CEO, CFO, Legal head of sales or customer support</>
                              ) : (
                                <>Special [Privileged] Users Definition: Users with elevated system or network access<br/><br />Risk Focus: High technical risk - their access can change or control core system<br/><br />Ex: System admins, Cloud admins, IT staff, Database Admistrators</>
                              )}
                              <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                            </div>
                          )}
                        </div>
                      )}
                    </span>
                  </label>
                ))}
              </div>
              <ErrorMessage name="useMFA">
                {(msg) => (
                  <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1">
                    <AlertTriangle size={16} /> {msg}
                  </div>
                )}
              </ErrorMessage>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
              <button
                type="submit"
                onClick={() => setSubmitType("save")}
                disabled={
                  !isValid &&
                  Object.keys(touched).length > 0 &&
                  Object.keys(errors).length > 0
                }
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid || Object.keys(errors).length === 0
                    ? "border-[#000000D9] text-[#272727] bg-[#f3f7f7] hover:bg-[#e0e0e0] cursor-pointer"
                    : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                }`}
              >
                <Save size={20} /> Save & Finish Later
              </button>
              <button
                type="submit"
                onClick={() => setSubmitType("next")}
                disabled={
                  !isValid &&
                  Object.keys(touched).length > 0 &&
                  Object.keys(errors).length > 0
                }
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid || Object.keys(errors).length === 0
                    ? "border-[#000000D9] text-[#f3f7f7] bg-[#272727] hover:bg-[#525252] cursor-pointer"
                    : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                }`}
              >
                Next <ArrowRight size={20} />
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}

export default Step61; 