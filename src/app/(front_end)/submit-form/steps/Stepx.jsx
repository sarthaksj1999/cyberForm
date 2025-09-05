"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useEffect, useState } from "react";
import * as yup from "yup";
import { ArrowLeft, ArrowRight, Save, ShieldAlert, AlertTriangle } from "lucide-react";

// ✅ **Yup Validation Schema**
const validationSchema = yup.object().shape({
  pentestCriticalResolved: yup.string().oneOf(["Yes", "No"], "Required").required("Required"),
  pentestCritical30Days: yup.string().when("pentestCriticalResolved", {
    is: "No",
    then: (schema) => schema.oneOf(["Yes", "No"], "Required").required("Required"),
    otherwise: (schema) => schema.notRequired(),
  }),
});

function StepX({ formData, setFormData, nextStep, prevStep, saveandexit }) {
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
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
          pentestCriticalResolved: formData.pentestCriticalResolved || "",
          pentestCritical30Days: formData.pentestCritical30Days || "",
        }}
        validationSchema={validationSchema}
        validateOnBlur={false}
        validateOnChange={true}
        onSubmit={(values, { setSubmitting }) => {
          setFormData({ ...formData, ...values });
          setSubmitting(false);
          if (submitType === "next") {
            nextStep();
          }
          if (submitType === "save") {
            saveandexit();
          }
        }}
      >
        {({ values, isValid, touched, errors }) => (
          <Form className="py-5 text-[#000000D9] space-y-6 fade-in-section is-visible">
            <h3 className="text-4xl cambon mb-6 flex items-center gap-2">
               Security Questions
            </h3>

            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <p className="text-xl cambon mb-3">
                For all the vulnerabilities marked as critical or high, have you already resolved those?
              </p>
              <div className="flex flex-col space-y-2 mb-2">
                {["Yes", "No"].map((option) => (
                  <label key={option} className="flex items-center gap-3 text-lg cursor-pointer">
                    <Field
                      type="radio"
                      name="pentestCriticalResolved"
                      value={option}
                      className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage name="pentestCriticalResolved">
                {(msg) => (
                  <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1">
                    <AlertTriangle size={16} /> {msg}
                  </div>
                )}
              </ErrorMessage>
            </div>

            {values.pentestCriticalResolved === "No" && (
              <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
                <p className="text-xl cambon mb-3">
                  Will you resolve these in the next 60 days and provide evidence?
                </p>
                <div className="flex flex-col space-y-2 mb-2">
                  {["Yes", "No"].map((option) => (
                    <label key={option} className="flex items-center gap-3 text-lg cursor-pointer">
                      <Field
                        type="radio"
                        name="pentestCritical30Days"
                        value={option}
                        className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
                <ErrorMessage name="pentestCritical30Days">
                  {(msg) => (
                    <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1">
                      <AlertTriangle size={16} /> {msg}
                    </div>
                  )}
                </ErrorMessage>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
              <button
                type="submit"
                onClick={() => setSubmitType("save")}
                disabled={!isValid && Object.keys(touched).length > 0 && Object.keys(errors).length > 0}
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
                disabled={!isValid && Object.keys(touched).length > 0 && Object.keys(errors).length > 0}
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

export default StepX;
