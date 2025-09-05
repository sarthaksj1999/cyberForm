"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Save, ShieldAlert, AlertTriangle } from "lucide-react";

const dataBackingOptions = [
  "Daily",
  "Weekly",
  "Once a month",
  "Every 3 months",
  "Every 6 months",
  "Annually",
  "We do not backup our files",
];

const dataBackingIcons = [
  "/icons/Backup_daily.png",
  "/icons/Backup_weekly.png",
  "/icons/Backup_month.png",
  "/icons/Backup_3months.png",
  "/icons/calendar6month.png", // Using 3months icon for 6months
  "/icons/1yearcalender.png", 
  "/icons/Backup_no.png",
];

function Step91({ formData, setFormData, nextStep, prevStep, saveandexit }) {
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
        initialValues={{
          dataBacking: formData.dataBacking || "",
        }}
        onSubmit={(values) => {
          setFormData({ ...formData, ...values });
          if (submitType === "next") nextStep();
          if (submitType === "save") saveandexit();
        }}
      >
        {() => (
          <Form className="py-5 text-[#000000D9] space-y-6 fade-in-section is-visible">
            <h3 className="text-4xl cambon mb-6 flex items-center gap-2">
               Security Questions
            </h3>
            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <p className="text-xl cambon mb-3">All data is backed up.</p>
              <div className="space-y-3">
                {dataBackingOptions.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-3 text-lg cursor-pointer p-2 border border-gray-200 rounded-md hover:bg-gray-50"
                  >
                    <Field
                      type="radio"
                      name="dataBacking"
                      value={option}
                      className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                    />
                    <img
                      src={dataBackingIcons[dataBackingOptions.indexOf(option)]}
                      className="w-8 h-8"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage name="dataBacking">
                {(msg) => (
                  <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1">
                    <AlertTriangle size={16} /> {msg}
                  </div>
                )}
              </ErrorMessage>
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

export default Step91; 