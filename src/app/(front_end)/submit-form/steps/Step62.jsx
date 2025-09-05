"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useState, useRef, useEffect } from "react";
import * as yup from "yup";
import { ArrowLeft, ArrowRight, Save, ShieldAlert, AlertTriangle, Info } from "lucide-react";

const validationSchema = yup.object().shape({
  remoteAccess: yup
    .string()
    .oneOf(["Yes", "No"], "Required")
    .required("Required"),
});

function Step62({ formData, setFormData, nextStep, prevStep, saveandexit }) {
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
          remoteAccess: formData.remoteAccess || "",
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
        {({ isValid, touched, errors }) => (
          <Form className="py-5 text-[#000000D9] space-y-6 fade-in-section is-visible">
            <h3 className="text-4xl cambon mb-6 flex items-center gap-2">
               Security Questions
            </h3>

            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <div className="text-xl cambon mb-3 flex items-center gap-2">
                Key employees (i.e. IT Staff, Cybersecurity professionals, Recovery Teams, Executive Leadership) work from home and access your company's systems outside the office.
                <div className="relative" ref={el => tooltipRefs.current['key-employees'] = el}>
                  <Info 
                    size={20} 
                    className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setOpenTooltip(openTooltip === 'key-employees' ? null : 'key-employees');
                    }}
                  />
                  {openTooltip === 'key-employees' && (
                    <div className="absolute left-[-250px] sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                      Key Employees Definition: Employees essential to running the business, including both privileged and critical users<br/><br />Risk Focus: Overall business risk - combines technical and operational impact<br/><br/>Ex: System administrators, Executives, Top-performing managers
                      <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col space-y-2 mb-2">
                {["Yes", "No"].map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-3 text-lg cursor-pointer"
                  >
                    <Field
                      type="radio"
                      name="remoteAccess"
                      value={option}
                      className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                    />
                    <img
                      src={`/icons/Key_worker_remote_${option}.png`}
                      className="w-8 h-8"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage name="remoteAccess">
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

export default Step62; 