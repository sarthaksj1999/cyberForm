"use client";
import { Formik, Form, Field } from "formik";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Save, ShieldAlert } from "lucide-react";

const edrToolsOptions = [
  "CrowdStrike Falcon",
  "Microsoft Defender",
  "SentinelOne",
  "Other",
  "None",
];

const edrToolsIcons = [
  "/icons/Black_Falcon_logo.png",
  "/icons/windows-defender.png",
  "/icons/sentinelOne-removebg-preview.png",
  "/icons/Threat_detect_yes.png",
  "/icons/Threat_detect_none.png",
];

function Step93({ formData, setFormData, nextStep, prevStep, saveandexit }) {
  const [submitType, setSubmitType] = useState("");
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
        initialValues={{ edrToolsUsed: formData.edrToolsUsed || [] }}
        onSubmit={(values) => {
          setFormData({ ...formData, ...values });
          if (submitType === "next") nextStep();
          if (submitType === "save") saveandexit();
        }}
      >
        {({ values, setFieldValue }) => (
          <Form className="py-5 text-[#000000D9] space-y-6 fade-in-section is-visible">
            <h3 className="text-4xl cambon mb-6 flex items-center gap-2">
               Security Questions
            </h3>
            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <p className="text-xl cambon mb-3">
                Your company uses one or more of the following tools to detect threats in your network.
              </p>
              <div className="space-y-3">
                {edrToolsOptions.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-3 text-lg cursor-pointer p-2 border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <Field
                      type="checkbox"
                      name="edrToolsUsed"
                      value={option}
                      checked={values.edrToolsUsed.includes(option)}
                      onChange={(e) => {
                        const { checked, value } = e.target;
                        let updatedArray = [...values.edrToolsUsed];
                        
                        if (checked) {
                          // If "None" is selected, clear all other selections
                          if (value === "None") {
                            updatedArray = ["None"];
                          } else {
                            // If any other option is selected, remove "None" if it exists
                            updatedArray = updatedArray.filter(item => item !== "None");
                            updatedArray.push(value);
                          }
                        } else {
                          updatedArray = updatedArray.filter(item => item !== value);
                        }
                        
                        setFieldValue("edrToolsUsed", updatedArray);
                      }}
                      className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
                    />
                    <img
                      src={edrToolsIcons[edrToolsOptions.indexOf(option)]}
                      className="w-8 h-8"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
              <button
                type="submit"
                onClick={() => setSubmitType("save")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border border-[#000000D9] text-lg font-medium text-[#272727] rounded-md bg-[#f3f7f7] hover:bg-[#e0e0e0] cursor-pointer"
              >
                <Save size={20} /> Save & Finish Later
              </button>
              <button
                type="submit"
                onClick={() => setSubmitType("next")}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border border-[#000000D9] text-lg font-medium text-[#f3f7f7] rounded-md bg-[#272727] hover:bg-[#525252] cursor-pointer"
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
export default Step93; 