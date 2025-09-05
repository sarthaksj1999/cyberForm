// Step22.jsx - Revenue details step
"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useEffect, useState, useRef } from "react";
import { Info, ArrowLeft, ArrowRight, Save } from "lucide-react";
import * as yup from "yup";

const validationSchema = yup.object({
  annualRevenue: yup.string().required("Annual revenue is required"),
  revenue2023: yup.string().required("Revenue 2023 is required"),
  revenue2022: yup.string().required("Revenue 2022 is required"),
});

function Step22({ formData, setFormData, nextStep, prevStep, saveandexit }) {
  const [isFormValid, setIsFormValid] = useState(false);
  const [submitType, setSubmitType] = useState("");
  const [showTooltip, setShowTooltip] = useState(false);
  const tooltipRef = useRef(null);

  // Get currency based on country from formData
  const getCurrency = () => {
    switch (formData?.country) {
      case "US":
        return "USD";
      case "Canada":
        return "CAD";
      case "India":
        return "INR";
      default:
        return "USD";
    }
  };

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
        if (submitType === "next") nextStep();
        if (submitType === "save") saveandexit();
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
                 Revenue Details
              </h3>
            </div>

            {/* Annual Revenue */}
            <div className="flex flex-col">
              <label className="text-2xl cambon flex justify-between items-center gap-2">
              Total Gross Revenue for the last 12-month financial period ({getCurrency()})
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <img src="/icons/Revenue_Total.png" className="w-8 h-8" />
                </div>
                <Field
                  placeholder="Annual Revenue"
                  type="text"
                  name="annualRevenue"
                  onInput={(e) => {
                    const rawValue = e.target.value.replace(/\D/g, "").slice(0, 18);
                    const formatted = Number(rawValue) ? Number(rawValue).toLocaleString("en-US") : "";
                    e.target.value = formatted;
                  }}
                  className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
                />
              </div>
              <div className="error-con h-5  "><ErrorMessage name="annualRevenue" component="div" className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1" /></div>
            </div>

            {/* Revenue 2023 */}
            <div className="flex flex-col">
              <label className="text-2xl cambon flex justify-between items-center gap-2">
                FY 2024-23 Revenue
                <div className="relative" ref={tooltipRef}>
                  <Info 
                    size={20} 
                    className="text-gray-500 cursor-pointer hover:text-[#000000D9]" 
                    onClick={() => setShowTooltip(!showTooltip)}
                  />
                  {showTooltip && (
                    <div className="absolute right-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                      FY means fiscal year for the last 12-month financial period. <br/><br/> Example: I made $10 in 2023 and $90 in 2024. Thus, in the FY 2023 box, I'd enter $10 and then for 2024 since I made $90, I'd enter that value in FY 2024
                      <svg className="absolute text-[#272727] h-2 w-full left-0 top-full" x="0px" y="0px" viewBox="0 0 255 255" xmlSpace="preserve"><polygon className="fill-current" points="0,0 127.5,127.5 255,0"/></svg>
                    </div>
                  )}
                </div>
              </label>
              

            {/* Revenue 2024 */}
            <div className="flex flex-col">
              <label>FY 2024</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <img src="/icons/Revenue_year2.png" className="w-8 h-8" />
                </div>
                <Field
                  type="text"
                  name="revenue2022"
                  placeholder="FY 2022-23 Revenue"
                  onFocus={(e) => e.target.select()}
                  onInput={(e) => {
                    const rawValue = e.target.value.replace(/\D/g, "").slice(0, 18);
                    const formatted = rawValue ? Number(rawValue).toLocaleString("en-US") : "0";
                    e.target.value = formatted;
                  }}
                  className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
                />
              </div>
              <div className="error-con h-5  "><ErrorMessage name="revenue2022" component="div" className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1" /></div>
              <label>FY 2023</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <img src="/icons/Revenue_year1.png" className="w-8 h-8" />
                </div>
                <Field
                  type="text"
                  name="revenue2023"
                  placeholder="FY 2023-24 Revenue"
                  onFocus={(e) => e.target.select()}
                  onInput={(e) => {
                    const rawValue = e.target.value.replace(/\D/g, "").slice(0, 18);
                    const formatted = rawValue ? Number(rawValue).toLocaleString("en-US") : "0";
                    e.target.value = formatted;
                  }}
                  className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
                />
              </div>
              <div className="error-con h-5  "><ErrorMessage name="revenue2023" component="div" className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1" /></div>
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

export default Step22; 