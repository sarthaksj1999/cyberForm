"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import { useState } from "react";
import { Users, ArrowLeft, ArrowRight, Save, ShieldAlert, AlertTriangle, ListCheck } from "lucide-react";

const remoteAccessTypesList = [
  "Cybersecurity Professionals (Teams that protect computers and online information)",
  "IT Support Staff (Tech Support Team)",
  "Executive Leadership (CEO, CFO, etc)",
  "Business Continuity/Disaster Recovery Teams (Teams that keep the business running and fix things if something goes wrong)",
];

const remoteAccessTypeIcons = [
  "/icons/Key_worker_followup_cyber_pro.png",
  "/icons/Key_worker_followup_IT.png",
  "/icons/Key_worker_followup_ExecutiveLeadership.png",
  "/icons/Key_worker_followup_Business_Disaster.png",
];

const remoteAccessTypePlaceHolder = [
  "Number of Cybersecurity Professionals with Remote Access",
  "Number of IT Support Staff members with Remote Access",
  "Number of Executive Leadership members with Remote Access",
  "Number of Business Continuity/Disaster Recovery Team members with Remote Access", 
];

function Step63({ formData, setFormData, nextStep, prevStep, saveandexit, employeeCount }) {
  const [submitType, setSubmitType] = useState("");
  const handleFocus = (e) => e.target.select();
  
  const handleAllOfTheAboveChange = (isChecked, setFieldValue, values) => {
    if (isChecked) {
      // Select all options when "All of the above" is checked
      setFieldValue("remoteAccessTypes", [...remoteAccessTypesList]);
    } else {
      // Uncheck all when "All of the above" is unchecked
      setFieldValue("remoteAccessTypes", []);
      // Clear all input values
      remoteAccessTypesList.forEach(type => {
        setFieldValue(type, "");
      });
    }
  };
  
  const isAllSelected = (values) => {
    return remoteAccessTypesList.every(type => values.remoteAccessTypes.includes(type));
  };
  

  // Dynamic validation based on selection and employeeCount
  const createValidationSchema = () => {
    // Remove commas from employeeCount and convert to number
    const cleanEmployeeCount = employeeCount ? parseInt(employeeCount.toString().replace(/,/g, '')) : 0;

    const baseSchema = {
      remoteAccessTypes: yup
        .array()
        .min(1, "Select at least one option")
        .required("Required"),
    };

    remoteAccessTypesList.forEach((type) => {
      baseSchema[type] = yup.string().when("remoteAccessTypes", {
        is: (types) => Array.isArray(types) && types.includes(type),
        then: (schema) =>
          schema
            .required(`Count for ${type} is required`)
            .matches(/^\d+$/, "Must be a number")
            .test(
              "max-employees",
              `Cannot exceed total employee count of ${employeeCount}`,
              (value) => {
                if (!value || !cleanEmployeeCount) return true;
                return parseInt(value) <= cleanEmployeeCount;
              }
            ),
        otherwise: (schema) => schema.notRequired(),
      });
    });

    return yup.object().shape(baseSchema);
  };

  const validationSchema = createValidationSchema();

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
          remoteAccessTypes: formData.remoteAccessTypes || [],
          ...remoteAccessTypesList.reduce((acc, curr) => {
            acc[curr] = formData[curr] || "";
            return acc;
          }, {}),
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
              <label className="block text-xl cambon mb-3">
                Please mark which key workers have remote network access
              </label>
              <div className="space-y-4">
                
                {remoteAccessTypesList.map((type, i) => (
                  <div key={type} className="p-3 border border-gray-200 rounded-md">
                    <label className="flex items-center space-x-3 cursor-pointer text-lg mb-2">
                      <input
                        type="checkbox"
                        checked={values.remoteAccessTypes.includes(type)}
                        onChange={(e) => {
                          const isChecked = e.target.checked;
                          let updated = [...values.remoteAccessTypes];
                          if (isChecked) {
                            updated.push(type);
                          } else {
                            updated = updated.filter((item) => item !== type);
                            setFieldValue(type, "");
                          }
                          setFieldValue("remoteAccessTypes", updated);
                        }}
                        className="form-checkbox h-5 w-5 min-w-[5%] text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
                      />
                      <img src={remoteAccessTypeIcons[i]} className="w-8 h-8" />
                      <span>{type}</span>
                    </label>
                    {values.remoteAccessTypes.includes(type) && (
                      <div className="mt-2 pl-8">
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Users className="w-4 h-4 text-gray-700" />
                          </div>
                          <Field
                            type="text"
                            name={type}
                            placeholder={remoteAccessTypePlaceHolder[i]}
                            onInput={(e) => {
                              e.target.value = e.target.value.replace(/[^\d]/g, "");
                            }}
                            onFocus={handleFocus}
                            className="w-full m-0 pl-10 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
                          />
                        </div>
                        <ErrorMessage name={type}>
                          {(msg) => (
                            <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1">
                              <AlertTriangle size={16} /> {msg}
                            </div>
                          )}
                        </ErrorMessage>
                      </div>
                    )}
                  </div>
                ))}
                {/* All of the above option */}
                <div className="p-3 border border-gray-200 rounded-md">
                  <label className="flex items-center space-x-3 cursor-pointer text-lg mb-2">
                    <input
                      type="checkbox"
                      checked={isAllSelected(values)}
                      onChange={(e) => {
                        handleAllOfTheAboveChange(e.target.checked, setFieldValue, values);
                      }}
                      className="form-checkbox h-5 w-5 min-w-[5%] text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
                    />

                    <ListCheck className="w-8 h-8" />
                    <span className="text-lg mb-2">All of the above</span>
                  </label>
                </div>
              </div>
              <ErrorMessage name="remoteAccessTypes">
                {(msg) => (
                  <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-2 flex items-center gap-1">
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

export default Step63; 