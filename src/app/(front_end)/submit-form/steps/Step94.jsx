"use client";
import { Formik, Form, Field } from "formik";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Save, ShieldAlert } from "lucide-react";

function Step94({ formData, setFormData, nextStep, prevStep, saveandexit }) {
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
          incidentFile: formData.incidentFile || "",
          noIncidentResponse: formData.noIncidentResponse || false
        }}
        onSubmit={(values) => {
          setFormData({ ...formData, ...values });
          if (submitType === "next") nextStep();
          if (submitType === "save") saveandexit();
        }}
      >
        {({ setFieldValue, values }) => (
          <Form className="py-5 text-[#000000D9] space-y-6 fade-in-section is-visible">
            <h3 className="text-4xl cambon mb-6 flex items-center gap-2">
               Security Questions
            </h3>
            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <p className="text-xl cambon mb-3">
                Upload your company's incident response plan, if you have one. Accepted formats: PDF / DOC / DOCX.
              </p>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.docm,.rtf"
                className="block w-full border border-gray-300 rounded-md bg-[#f3f7f7] p-3 cursor-pointer file:mr-4 file:px-4 file:py-2 file:border-0 file:bg-[#272727] file:text-white file:rounded-md"
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (!file) {
                    setFieldValue("incidentFile", "");
                    return;
                  }
                  const toBase64 = (file) =>
                    new Promise((resolve, reject) => {
                      const reader = new FileReader();
                      reader.readAsDataURL(file);
                      reader.onload = () => resolve(reader.result);
                      reader.onerror = (error) => reject(error);
                    });
                  try {
                    const base64 = await toBase64(file);
                    setFieldValue("incidentFile", base64);
                  } catch (err) {
                    console.error("Error converting file", err);
                  }
                }}
              />
              {values.incidentFile && (
                <p className="text-sm text-green-700 mt-2">File attached.</p>
              )}
              <label className="flex mt-4 items-center gap-3 cursor-pointer">
                <Field
                  type="checkbox"
                  name="noIncidentResponse"
                  className="w-5 h-5 text-[#272727] bg-gray-100 border-gray-300 rounded focus:ring-[#272727] focus:ring-2"
                />
                <span className="text-lg">We do not have a incident response</span>
              </label>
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
export default Step94; 