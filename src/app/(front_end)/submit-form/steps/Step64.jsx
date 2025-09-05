"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import { useState, useRef, useEffect } from "react";
import { ArrowLeft, ArrowRight, Save, ShieldAlert, AlertTriangle, Info } from "lucide-react";

const specialAccessOptions = [
  "IT Admins (manage computers and servers)",
  "Security Team (protects company systems)",
  "Software Developers (create company apps)",
  "Cloud Managers (handle online company systems)",
  "Finance & HR Team",
  "Outside Vendors (contractors, third-party companies)",
  "All of the above",
  "None",
];

const specialAccessIcons = [
  "/icons/Special_Privileged_IT_Admin.png",
  "/icons/Special_Privileged_Security.png",
  "/icons/Special_Privileged_Software.png",
  "/icons/Special_Privileged_CloudManager.png",
  "/icons/Special_Privileged_Finance.png",
  "/icons/Special_Privileged_OutsideVendor.png",
  "/icons/Special_Privileged_Other.png", // Using "Other" icon for "All of the above"
  "/icons/Special_Privileged_None.png",
];

const validationSchema = yup.object().shape({
  specialAccess: yup
    .array()
    .min(1, "At least one option must be selected")
    .of(yup.string().oneOf(specialAccessOptions))
    .required("Required"),
});

function Step64({ formData, setFormData, nextStep, prevStep, saveandexit }) {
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
          specialAccess: formData.specialAccess || [],
        }}
        validationSchema={validationSchema}
        validateOnBlur={false}
        validateOnChange={true}
        onSubmit={(values) => {
          setFormData({ ...formData, ...values });
          if (submitType === "next") nextStep();
          if (submitType === "save") saveandexit();
        }}
      >
        {({ values, setFieldValue, isValid, touched, errors }) => (
          <Form className="py-5 text-[#000000D9] space-y-6 fade-in-section is-visible">
            <h3 className="text-4xl cambon mb-6 flex items-center gap-2">
               Security Questions
            </h3>
            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <div className="text-xl cambon mb-3 flex items-center gap-2">
                Who has special [privileged] access to company systems and data? (Select all that apply)
                <div className="relative" ref={el => tooltipRefs.current['special-access'] = el}>
                  <Info 
                    size={20} 
                    className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpenTooltip(openTooltip === 'special-access' ? null : 'special-access');
                    }}
                  />
                  {openTooltip === 'special-access' && (
                    <div className="absolute left-[-250px] sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                      Special [privileged] Definition: Users with elevated system or network access<br/><br/>Risk Focus: High technical risk - their access can change or control core system<br/><br/>Ex: System admins, Cloud admins, IT staff, Database Admistrators
                      <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                    </div>
                  )}
                </div>
              </div>
              <div className="space-y-3">
                {specialAccessOptions.map((option) => (
                  <label
                    key={option}
                    className="flex items-center space-x-3 cursor-pointer text-lg p-2 border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <Field
                      type="checkbox"
                      name="specialAccess"
                      value={option}
                      checked={values.specialAccess.includes(option)}

                      onChange={(e) => {
                        let updatedSelection = [...values.specialAccess];
                        const individualOptions = specialAccessOptions.filter(opt => opt !== "All of the above" && opt !== "None");
                        
                        if (e.target.checked) {
                          if (option === "None") {
                            updatedSelection = ["None"];
                          } else if (option === "All of the above") {
                            updatedSelection = [...individualOptions, "All of the above"];
                          } else {
                            updatedSelection = updatedSelection.filter((v) => v !== "None");
                            updatedSelection.push(option);
                            
                            // Check if all individual options are now selected
                            const currentIndividualOptions = updatedSelection.filter(v => individualOptions.includes(v));
                            if (currentIndividualOptions.length === individualOptions.length) {
                              updatedSelection = updatedSelection.filter(v => v !== "All of the above");
                            }
                          }
                        } else {
                          updatedSelection = updatedSelection.filter((v) => v !== option);
                          
                          // If unchecking an individual option, also uncheck "All of the above"
                          if (option !== "All of the above" && option !== "None") {
                            updatedSelection = updatedSelection.filter((v) => v !== "All of the above");
                          }
                        }
                        setFieldValue("specialAccess", updatedSelection);
                      }}
                      className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
                    />
                    <img
                      src={specialAccessIcons[specialAccessOptions.indexOf(option)]}
                      className="w-8 h-8"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage name="specialAccess">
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

export default Step64; 