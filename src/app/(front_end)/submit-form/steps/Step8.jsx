"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useState } from "react";
import { ShieldAlert, AlertTriangle, ArrowLeft, ArrowRight, Save } from "lucide-react";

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
const incidentResponseOptions = [
  "Once a year",
  "Twice a year",
  "Every 3 months",
  // "Every month",
  "We do not ",
];

function Step8({ formData,ispenTest, setFormData, nextStep, prevStep ,saveandexit}) {
  const [showDocumentProcedure , setShowDocumentProcedure] = useState(
    formData.incidentResponseTraining === "We do not practice this"
  );
  const[submitType,setSubmitType]=useState("")


  return (
    <Formik
      initialValues={{
        incidentResponseTraining: formData.incidentResponseTraining || "",
        documentProcedure: formData.documentProcedure || "",
        fixProblems: formData.fixProblems || "",
        // dataEncryption: formData.dataEncryption || "",
        // dataBacking: formData.dataBacking || "",
      }}
      onSubmit={(values) => {
        setFormData({ ...formData, ...values });
        if (submitType === "next") {
          nextStep();
        }
        if (submitType === "save") {
          console.log("save and exit logic here .....");
          saveandexit();
        }      }}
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

          {/* Conditional Document Procedure Question */}
          {(showDocumentProcedure || ispenTest) && (
            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <p className="text-xl cambon mb-3">
                Your company has an internal document that highlights who does
                what in case of a cyber breach.
              </p>
              <div className="space-y-3">
                {["Yes", "No"].map((option) => (
                  <label key={option} className="flex items-center space-x-3 cursor-pointer text-lg p-2 border border-gray-200 rounded-md hover:bg-gray-50">
                    <Field
                      type="radio"
                      name="documentProcedure"
                      value={option}
                      className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage name="documentProcedure">
                {msg => <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1"><AlertTriangle size={16}/> {msg}</div>}
              </ErrorMessage>
            </div>
          )}

          {/* Security Patches and Updates */}
          <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
            <p className="text-xl cambon mb-3">
            Your company installs security updates within 60 days for all employee-used systems, software, and devices (Windows, Apple, or Third-party)
            </p>
            <div className="space-y-3">
              {["Yes", "No"].map((option) => (
                <label key={option} className="flex items-center space-x-3 cursor-pointer text-lg p-2 border border-gray-200 rounded-md hover:bg-gray-50">
                  <Field
                    type="radio"
                    name="fixProblems"
                    value={option}
                    onChange={(e) => {
                      setFieldValue("fixProblems", e.target.value);
                    }}
                    className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                  />
                  <img src={`/icons/patches_${option}.png`} className="w-8 h-8" />
                  <span>{option}</span>
                </label>
              ))}
            </div>
            <ErrorMessage name="fixProblems">
              {msg => <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1"><AlertTriangle size={16}/> {msg}</div>}
            </ErrorMessage>
          </div>

          {/* Data Encryption */}
          {/* <div className="mt-5">
            <label className="block font-medium text-xl text-white">
              Sensitive information (customer or business data) is encrypted
              both at rest and in transit.
            </label>
            <div className="flex flex-col gap-2">
              {["Yes", "No"].map((option) => (
                <label key={option} className="flex items-center space-x-2">
                  <Field type="radio" name="dataEncryption" value={option} />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div> */}

          {/* Data Backup */}
          {/* <div className="mt-5">
            <label className="block font-medium text-xl text-white">
              All data is backed up.
            </label>
            <div className="flex flex-col gap-2">
              {dataBackingOptions.map((option) => (
                <label key={option} className="flex items-center space-x-2">
                  <Field type="radio" name="dataBacking" value={option} />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div> */}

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

export default Step8;