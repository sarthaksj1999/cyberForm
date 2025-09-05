"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useState, useEffect } from "react";
import { ShieldAlert, ArrowLeft, ArrowRight, Save, AlertTriangle } from "lucide-react";

function Step71({ formData, setFormData, nextStep, prevStep, saveandexit }) {
  const [submitType, setSubmitType] = useState("");

  // Auto-skip if specialAccess = None
  useEffect(() => {
    if (formData.specialAccess?.includes("None")) {
      nextStep();
    }
  }, []);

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
          noReceiveAlertApp: formData.noReceiveAlertApp || false,
          receiveAlert: formData.receiveAlert || "",
        }}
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
                Provide the name of any application you use to receive alerts on unusual activity on administrator accounts:
              </p>
              <div className="space-y-3">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <img src={`/icons/Unusual_activity_yes.png`} className="w-8 h-8" />
                  </div>
                  <Field
                    name="receiveAlert"
                    placeholder="Enter application name"
                    className={`w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9] ${values.noReceiveAlertApp ? "cursor-not-allowed" : ""}`}
                    disabled={values.noReceiveAlertApp}
                  />
                </div>
                <label className="flex items-center space-x-3 cursor-pointer text-base py-3 rounded-md hover:bg-gray-50">
                  <input
                    type="checkbox"
                    name="noReceiveAlertApp"
                    checked={values.noReceiveAlertApp}
                    onChange={(e) => {
                      const isChecked = e.target.checked;
                      setFieldValue("noReceiveAlertApp", isChecked);
                      if (isChecked) {
                        setFieldValue("receiveAlert", "");
                      }
                    }}
                    className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252]  rounded"
                  />
                  <img src={`/icons/Unusual_activity_no.png`} className="w-8 h-8" />
                  <span>We do not use any application</span>
                </label>
              </div>
              <ErrorMessage name="receiveAlert">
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

export default Step71; 