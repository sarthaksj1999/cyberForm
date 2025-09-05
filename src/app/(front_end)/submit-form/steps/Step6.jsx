"use client";

//shifted to step61 , step62 , step63 , step64 
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useEffect, useState } from "react";
import * as yup from "yup";
import { ShieldAlert, KeyRound, RouterIcon as Router, Users, UserCog, AlertTriangle, ArrowLeft, ArrowRight, Save } from "lucide-react";

const remoteAccessTypesList = [
  "Cybersecurity Professionals (Teams that protect computers and online information)",
  "IT Support Staff (Tech Support Team)",
  "Executive Leadership (CEO, CFO, etc)",
  "Business Continuity/ Disaster Recovery Teams (Teams that keep the business running and fix things if something goes wrong)",
];

const remoteAccessTypeIcons = [
  "/icons/Key_worker_followup_cyber_pro.png",
  "/icons/Key_worker_followup_IT.png",
  "/icons/Key_worker_followup_ExecutiveLeadership.png",
  "/icons/Key_worker_followup_Business_Disaster.png",
];

const remoteAccessTypePlaceHolder = [
  "Number of cybersecurity professionals with remote access",
  "Number of IT support staff members with remote access",
  "Number of executive leadership members with remote access",
  "Number of business continuity/disaster recovery team members with remote access",
];
const useMFAOptions = [
  " Critical Users (e.g., Executive Leadership, Cybersecurity Teams, Recovery Teams)",
  "Special [Privileged] Users (e.g., IT Admins, Security Team, Software Developers, Cloud Managers, Finance & HR Team, Outside Vendors)",
  "All Employees",
  "None",
];
const useMFAIcons = [
  "/icons/MFA_Critical_Users.png",
  "/icons/MFA_SpecialPriv_Users.png",
  "/icons/MFA_all_employees.png",
  "/icons/MFA_None.png",
];

const specialAccessOptions = [
  "IT Admins (manage computers and servers)",
  "Security Team (protects company systems)",
  "Software Developers (create company apps)",
  "Cloud Managers (handle online company systems)",
  "Finance & HR Team",
  "Outside Vendors (contractors, third-party companies)",
  "None",
];

const specialAccessIcons = [
  "/icons/Special_Privileged_IT_Admin.png",
  "/icons/Special_Privileged_Security.png",
  "/icons/Special_Privileged_Software.png",
  "/icons/Special_Privileged_CloudManager.png",
  "/icons/Special_Privileged_Finance.png",
  "/icons/Special_Privileged_OutsideVendor.png",
  "/icons/Special_Privileged_None.png",
];
const securityTrainingOptions = [
  "Employees regularly take cyber training to stay safe online.",
  "Once a year",
  "Twice a year",
  "Every 3 months",
  "We do not offer any training",
];

// ✅ **Yup Validation Schema**
const validationSchema = yup.object().shape({
  // useMFA: yup.string().oneOf(["Yes", "No"], "Required").required("Required"),
 useMFA: yup
    .array()
    .min(1, "At least one option must be selected")
    .of(yup.string().oneOf(useMFAOptions))
    .required("Required"),

  remoteAccess: yup
    .string()
    .oneOf(["Yes", "No"], "Required")
    .required("Required"),
  remoteAccessTypes: yup.array().when("remoteAccess", {
    is: "Yes",
    then: (schema) => schema.min(1, "Select at least one option"),
    otherwise: (schema) => schema.notRequired(),
  }),

  specialAccess: yup.array().min(1, "At least one option must be selected"),
  securityTraining: yup
    .string()
    .oneOf(securityTrainingOptions, "Invalid Option")
    .notRequired(),

  "IT Support Staff (Tech Support Team)": yup
    .string()
    .when("remoteAccessTypes", {
      is: (types) =>
        Array.isArray(types) &&
        types.includes("IT Support Staff (Tech Support Team)"),
      then: (schema) => schema.required("Count for IT Support Staff is required").matches(/^\d+$/, "Must be a number"),
      otherwise: (schema) => schema.notRequired(),
    }),

  "Cybersecurity Professionals (Teams that protect computers and online information)":
    yup.string().when("remoteAccessTypes", {
      is: (types) =>
        Array.isArray(types) &&
        types.includes(
          "Cybersecurity Professionals (Teams that protect computers and online information)"
        ),
      then: (schema) => schema.required("Count for Cybersecurity Professionals is required").matches(/^\d+$/, "Must be a number"),
      otherwise: (schema) => schema.notRequired(),
    }),

  "Business Continuity/ Disaster Recovery Teams (Teams that keep the business running and fix things if something goes wrong)":
    yup.string().when("remoteAccessTypes", {
      is: (types) =>
        Array.isArray(types) &&
        types.includes(
          "Business Continuity/ Disaster Recovery Teams (Teams that keep the business running and fix things if something goes wrong)"
        ),
      then: (schema) =>
        schema.required("Count for Business Continuity/DR Teams is required").matches(/^\d+$/, "Must be a number"),
      otherwise: (schema) => schema.notRequired(),
    }),

  "Executive Leadership (CEO, CFO, etc)": yup
    .string()
    .when("remoteAccessTypes", {
      is: (types) =>
        Array.isArray(types) &&
        types.includes("Executive Leadership (CEO, CFO, etc)"),
      then: (schema) => schema.required("Count for Executive Leadership is required").matches(/^\d+$/, "Must be a number"),
      otherwise: (schema) => schema.notRequired(),
    }),
});

function Step6({ formData, ispenTest, setFormData, nextStep, prevStep,saveandexit }) {
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const [submitType, setSubmitType] = useState("");

  const handleFocus = (e) => {
    e.target.select();
  };

  return (
    <>
                    <button
                  type="button"
                  onClick={prevStep}
                  className="cursor-pointer w-fit flex items-center gap-2 text-lg font-medium text-[#272727]"
                >
                  <ArrowLeft size={20} /> 
                  Back
                </button>
    <Formik
      initialValues={{
        useMFA: formData.useMFA || [],
        remoteAccess: formData.remoteAccess || "",
        specialAccess: formData.specialAccess || [],

        remoteAccessTypes: formData.remoteAccessTypes || [],
        "Cybersecurity Professionals (Teams that protect computers and online information)":
          formData[
            "Cybersecurity Professionals (Teams that protect computers and online information)"
          ] || "",
        "IT Support Staff (Tech Support Team)":
          formData["IT Support Staff (Tech Support Team)"] || "",
        "Executive Leadership (CEO, CFO, etc)":
          formData["Executive Leadership (CEO, CFO, etc)"] ||
          "",
        "Business Continuity/ Disaster Recovery Teams (Teams that keep the business running and fix things if something goes wrong)":
          formData[
            "Business Continuity/ Disaster Recovery Teams (Teams that keep the business running and fix things if something goes wrong)"
          ] || "",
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
      {({ values, setFieldValue, isValid, touched, errors }) => {
        return (
          <Form className="py-5 text-[#000000D9] space-y-6 fade-in-section is-visible">
            <h3 className="text-4xl cambon mb-6 flex items-center gap-2">
               Security Questions
            </h3>

            {/* Multi-Factor Authentication (MFA) */}
            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <p className="text-xl cambon mb-3">
                Which of the following groups use MFA to access your company's systems? (Select all that apply)
              </p>
              <div className="space-y-3">
                {useMFAOptions.map((option) => (
                  <label key={option} className="flex items-center space-x-3 cursor-pointer text-lg p-2 border border-gray-200 rounded-md hover:bg-gray-50">
                    <Field
                      type="checkbox"
                      name="useMFA"
                      value={option}
                      checked={values.useMFA.includes(option)}
                      disabled={(values.useMFA.includes("None") && option !== "None") || (values.useMFA.includes("All Employees") && option !== "All Employees")}
                      onChange={(e) => {
                        const isChecked = e.target.checked;
                        let newValues = [...values.useMFA];

                        if (isChecked) {
                          if (option === "None") {
                            newValues = ["None"];
                          } else if (option === "All Employees") {
                            newValues = ["All Employees"];
                          } else {
                            newValues = newValues.filter(
                              (val) => val !== "None" && val !== "All Employees"
                            );
                            newValues.push(option);
                          }
                        } else {
                          newValues = newValues.filter((val) => val !== option);
                        }
                        setFieldValue("useMFA", [...new Set(newValues)]);
                      }}
                      className="form-checkbox h-5 w-5 min-w-[5%] text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
                    />
                    <img src={useMFAIcons[useMFAOptions.indexOf(option)]} className="w-8 h-8" />
                    <span>{option.trim()}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage name="useMFA">
                {msg => <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1"><AlertTriangle size={16}/> {msg}</div>}
              </ErrorMessage>
            </div>

            {/* Remote Access */}
            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <p className="text-xl cambon mb-3">
                Key employees (i.e. IT Staff, Cybersecurity professionals, Recovery Teams, Executive Leadership) work from home and access your company's systems outside the office.
              </p>
              <div className="flex flex-col space-y-2 mb-2">
                {["Yes", "No"].map((option) => (
                  <label key={option} className="flex items-center gap-3 text-lg cursor-pointer">
                    <Field
                        type="radio"
                        name="remoteAccess"
                        value={option}
                        className="form-radio h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400"
                    />
                    <img src={`/icons/Key_worker_remote_${option}.png`} className="w-8 h-8" />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage name="remoteAccess">
                {msg => <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1"><AlertTriangle size={16}/> {msg}</div>}
              </ErrorMessage>
            </div>

            {/* Remote Access Types (Only if Remote Access is "Yes") */}
            {values.remoteAccess === "Yes" && (
              <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
                <label className="block text-xl cambon mb-3">
                  Please mark which key workers have remote network access and specify the approximate number:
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
                            let updatedTypes = [...values.remoteAccessTypes];
                            if (isChecked) {
                              updatedTypes.push(type);
                            } else {
                              updatedTypes = updatedTypes.filter(
                                (item) => item !== type
                              );
                              setFieldValue(type, "");
                            }
                            setFieldValue("remoteAccessTypes", updatedTypes);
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
                            {msg => <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1"><AlertTriangle size={16}/> {msg}</div>}
                          </ErrorMessage>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <ErrorMessage name="remoteAccessTypes">
                 {msg => <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-2 flex items-center gap-1"><AlertTriangle size={16}/> {msg}</div>}
                </ErrorMessage>
              </div>
            )}

            {/* Security Training - Commented out but can be styled similarly if uncommented */}
            {/* ... existing commented out code ... */}

            {/* Who has special access? (Multi-select) */}
            <div className="mb-6 p-4 border border-gray-300 rounded-lg bg-white shadow-sm">
              <p className="text-xl cambon mb-3">
                Who has special [privileged] access to company systems and data? (Select all that apply)
              </p>
              <div className="space-y-3">
                {specialAccessOptions.map((option) => (
                  <label key={option} className="flex items-center space-x-3 cursor-pointer text-lg p-2 border border-gray-200 rounded-md hover:bg-gray-50">
                    <Field
                      type="checkbox"
                      name="specialAccess"
                      value={option}
                      checked={values.specialAccess.includes(option)}
                      disabled={
                        values.specialAccess.includes("None") &&
                        option !== "None"
                      }
                      onChange={(e) => {
                        let updatedSelection = [...values.specialAccess];
                        if (e.target.checked) {
                          if (option === "None") {
                            updatedSelection = ["None"];
                          } else {
                            updatedSelection = updatedSelection.filter(
                              (v) => v !== "None"
                            );
                            updatedSelection.push(option);
                          }
                        } else {
                          updatedSelection = updatedSelection.filter(
                            (v) => v !== option
                          );
                        }
                        setFieldValue("specialAccess", updatedSelection);
                      }}
                      className="form-checkbox h-5 w-5 text-[#272727] focus:ring-[#525252] border-gray-400 rounded"
                    />
                    <img src={specialAccessIcons[specialAccessOptions.indexOf(option)]} className="w-8 h-8" />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
              <ErrorMessage name="specialAccess">
                {msg => <div className="text-red-500 pt-1 pb-0 px-1 text-sm mt-1 flex items-center gap-1"><AlertTriangle size={16}/> {msg}</div>}
              </ErrorMessage>
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
                <button
                    type="submit"
                    onClick={() => setSubmitType("save")}
                    disabled={!isValid && Object.keys(touched).length > 0 && Object.keys(errors).length > 0 }
                    className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                      (isValid || Object.keys(errors).length === 0 )
                        ? "border-[#000000D9] text-[#272727] bg-[#f3f7f7] hover:bg-[#e0e0e0] cursor-pointer"
                        : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                    }`}
                  >
                    <Save size={20} />
                    Save & Finish Later
                </button>
                  <button
                    type="submit"
                    onClick={() => setSubmitType("next")}
                    disabled={!isValid && Object.keys(touched).length > 0 && Object.keys(errors).length > 0 }
                    className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                      (isValid || Object.keys(errors).length === 0 )
                        ? "border-[#000000D9] text-[#f3f7f7] bg-[#272727] hover:bg-[#525252] cursor-pointer"
                        : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                    }`}
                  >
                    Next
                    <ArrowRight size={20} />
                  </button>
                </div>
          </Form>
        );
      }}
    </Formik>
    </>
  );
}

export default Step6;
