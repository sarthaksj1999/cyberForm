"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useEffect, useState, useRef } from "react";
import { Users, Info, ArrowLeft, ArrowRight, Save } from "lucide-react";
import * as yup from "yup";

// Industry options duplicated from Step2
const industries = [
  { value: "52", label: "Finance and insurance (52)", disabled: false },
  { value: "62", label: "Health care and social assistance (62)", disabled: false },
  {
    value: "11",
    label: "Agriculture, forestry, fishing and hunting (11)",
    disabled: false,
  },
  {
    value: "21",
    label: "Mining, quarrying, and oil and gas extraction (21)",
    disabled: false,
  },
  { value: "22", label: "Utilities (22)", disabled: false },
  { value: "23", label: "Construction (23)", disabled: false },
  { value: "31-33", label: "Manufacturing (31-33)", disabled: false },
  { value: "42", label: "Wholesale trade (42)", disabled: false },
  { value: "44-45", label: "Retail trade (44-45)", disabled: false },
  {
    value: "48-49",
    label: "Transportation and warehousing (48-49)",
    disabled: false,
  },
  { value: "51", label: "Information (51)", disabled: false },
  {
    value: "53",
    label: "Real estate and rental and leasing (53)",
    disabled: false,
  },
  {
    value: "54",
    label: "Professional, scientific, and technical services (54)",
    disabled: false,
  },
  {
    value: "55",
    label: "Management of companies and enterprises (55)",
    disabled: false,
  },
  {
    value: "56",
    label:
      "Administrative and support and waste management and remediation services (56)",
    disabled: false,
  },
  { value: "61", label: "Educational services (61)", disabled: false },
  {
    value: "71",
    label: "Arts, entertainment, and recreation (71)",
    disabled: false,
  },
  { value: "72", label: "Accommodation and food services (72)", disabled: false },
  { value: "81", label: "Other services (except public administration) (81)", disabled: false },
  { value: "92", label: "Public administration (92)", disabled: false },
];

const validationSchema = yup.object({
  primaryIndustry: yup.string().required("Primary industry is required"),
  employeeCount: yup.string().required("Select employee count"),
});

function Step21({ formData, setFormData, nextStep, prevStep, saveandexit }) {
  const [isFormValid, setIsFormValid] = useState(false);
  const [submitType, setSubmitType] = useState("");
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipRef = useRef(null);

  useEffect(() => {
    validationSchema
      .validate(formData, { abortEarly: false })
      .then(() => setIsFormValid(true))
      .catch(() => setIsFormValid(false));
  }, [formData]);

  // Handle click outside to close tooltip
  useEffect(() => {
    function handleClickOutside(event) {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
        setShowTooltip(false);
      }
    }

    if (showTooltip) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [showTooltip]);

  return (
    <Formik
      initialValues={formData}
      validationSchema={validationSchema}
      validateOnBlur={false}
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
      {({ isValid }) => (
        <>
          <button
            type="button"
            onClick={prevStep}
            className="cursor-pointer w-fit flex items-center gap-2 text-lg font-medium text-[#272727]"
          >
            <ArrowLeft size={20} /> Back
          </button>

          <Form className="flex relative step flex-col gap-6 py-6 text-[#000000D9] fade-in-section is-visible">
            <div className="flex justify-between">
              <h3 className="text-4xl cambon flex items-center gap-2">
                 Additional Company Details
              </h3>
            </div>

            {/* Primary Industry (Select) */}
            <div className="flex flex-col">
              <label className="text-2xl cambon flex justify-between items-center gap-2">
                <div>Primary Industry (<a href="https://www.naics.com/search/" target="_blank" rel="noopener noreferrer" className="underline">NAICS Code</a>)</div>
                <div className="relative" ref={tooltipRef}>
                  <Info 
                    size={20} 
                    className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                    onClick={() => setShowTooltip(!showTooltip)}
                  />
                  {showTooltip && (
                    <div className="absolute right-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                      NAICS (North American Industry Classification System) Code will identify your primary business activity. Not sure? <a href="https://www.naics.com/search/" target="_blank" rel="noopener noreferrer" className="text-blue-300 underline hover:text-blue-100">Find your NAICS code here</a>
                      <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                    </div>
                  )}
                </div>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <img src="/icons/primary_industry.png" className="w-8 h-8" />
                </div>
                <Field
                  as="select"
                  name="primaryIndustry"
                  className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
                >
                  <option value="">Select Industry</option>
                  {industries.map((industry) => (
                    <option
                      key={industry.value}
                      disabled={industry.disabled}
                      value={industry.value}
                    >
                      {industry.label}
                    </option>
                  ))}
                </Field>
              </div>
              <div className="error-con h-5  ">
                <ErrorMessage
                  name="primaryIndustry"
                  component="div"
                  className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1"
                />
              </div>
            </div>

            {/* Employee Count */}
            <div className="flex flex-col">
              <label className="block text-2xl cambon">
                Number of Total Employees (including full-time, part-time, and
                contract employees)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Users className="w-8 h-8" strokeWidth={1} />
                </div>
                <Field
                  type="text"
                  name="employeeCount"
                  placeholder="Total Employees"
                  className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
                  onInput={(e) => {
                    const rawValue = e.target.value.replace(/\D/g, "").slice(0, 18);
                    const formatted = Number(rawValue) ? Number(rawValue).toLocaleString("en-US") : "";
                    e.target.value = formatted;
                  }}
                />
              </div>
              <div className="error-con h-5  ">
                <ErrorMessage
                  name="employeeCount"
                  component="div"
                  className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1"
                />
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
              <button
                type="submit"
                onClick={() => setSubmitType("save")}
                disabled={!(isValid || isFormValid)}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid || isFormValid ? "border-[#000000D9] text-[#272727] bg-[#f3f7f7] hover:bg-[#e0e0e0] cursor-pointer" : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                }`}
              >
                <Save size={20} /> Save & Finish Later
              </button>
              <button
                type="submit"
                onClick={() => setSubmitType("next")}
                disabled={!(isValid || isFormValid)}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid || isFormValid ? "border-[#000000D9] text-[#f3f7f7] bg-[#272727] hover:bg-[#525252] cursor-pointer" : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                }`}
              >
                Next <ArrowRight size={20} />
              </button>
            </div>
          </Form>
        </>
      )}
    </Formik>
  );
}

export default Step21; 