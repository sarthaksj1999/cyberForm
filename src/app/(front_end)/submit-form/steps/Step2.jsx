"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useEffect, useState } from "react";
import { Globe, Info, ArrowLeft, ArrowRight, Save } from "lucide-react";
import * as yup from "yup";

const counties = [
  { value: "US", label: "United States Of America", icon: "/icons/country_USA.png" },
  { value: "Canada", label: "Canada", icon: "/icons/country_canada.png" },
  { value: "India", label: "India", icon: "/icons/country_india.png" },
];

const industries = [
  { value: "52", label: "Finance and insurance (52)", disabled: false },
  {
    value: "62",
    label: "Health care and social assistance (62)",
    disabled: false,
  },
  {
    value: "11",
    label: "Agriculture, forestry, fishing and hunting (11)",
    disabled: true,
  },
  {
    value: "21",
    label: "Mining, quarrying, and oil and gas extraction (21)",
    disabled: true,
  },
  { value: "22", label: "Utilities (22)", disabled: true },
  { value: "23", label: "Construction (23)", disabled: true },
  { value: "31-33", label: "Manufacturing (31-33)", disabled: true },
  { value: "42", label: "Wholesale trade (42)", disabled: true },
  { value: "44-45", label: "Retail trade (44-45)", disabled: true },
  {
    value: "48-49",
    label: "Transportation and warehousing (48-49)",
    disabled: true,
  },
  { value: "51", label: "Information (51)", disabled: true },
  {
    value: "53",
    label: "Real estate and rental and leasing (53)",
    disabled: true,
  },
  {
    value: "54",
    label: "Professional, scientific, and technical services (54)",
    disabled: true,
  },
  {
    value: "55",
    label: "Management of companies and enterprises (55)",
    disabled: true,
  },
  {
    value: "56",
    label:
      "Administrative and support and waste management and remediation services (56)",
    disabled: true,
  },
  { value: "61", label: "Educational services (61)", disabled: true },
  {
    value: "71",
    label: "Arts, entertainment, and recreation (71)",
    disabled: true,
  },
  {
    value: "72",
    label: "Accommodation and food services (72)",
    disabled: true,
  },
  {
    value: "81",
    label: "Other services (except public administration) (81)",
    disabled: true,
  },
  { value: "92", label: "Public administration (92)", disabled: true },
];

const employeeOptions = [
  "1 - 10",
  "11 - 50",
  "51 - 250",
  "251 - 1000",
  "1001 - 5000",
  "5001+",
];

// const regulationsOptions = [
//   "FTC",
//   "SEC",
//   "HIPAA",
//   "OCC",
//   "CCPA",
//   "BIPA",
//   "GDPR",
//   "UK ICO",
//   "OPC CA",
//   "NYDFS Part 500",
//   "None",
// ];

// const regulationTooltips = {
//   FTC: "Applies if your company collects personal data from US residents. Example: Customer contact details, email addresses.",
//   SEC: "Applies if your company is publicly traded or has 2,000+ shareholders and over $10M in assets.  Requires cybersecurity disclosures and incident reporting. Example: Financial reports, investor data, company earnings. ",
//   HIPAA:
//     "Applies if your company collects or processes health records in the US. . Protects patient privacy and requires security measures. Example: Medical history, patient diagnoses, health insurance details.",
//   OCC: "Applies if your company is a national bank, federal savings association, or supervised financial institution. Requires cybersecurity risk management policies. Example: Customer bank accounts, credit card transactions, loan details.",
//   CCPA: "Applies if your company has $25 million+ in annual revenue (globally, not just California), collects personal data of 100,000+ California residents per year OR makes more than 50% of its revenue from selling or sharing personal data. Example: Names, addresses, contact info, online tracking data ",
//   BIPA: "Applies if your company collects biometric data from Illinois residents.  Requires informed consent and limits data retention. Example: Fingerprints, facial recognition scans, retina scans.",
//   GDPR: "Applies if your company collects or processes personal data from EU residents. Requires strict data protection measures and user consent for data collection. Example: Names, emails, addresses, IP addresses.",
//   "UK ICO":
//     "Applies if your company collects personal data from UK residents. Requires compliance with UK data protection laws. Example: Customer or employee names, emails, phone numbers.",
//   "OPC CA":
//     "Applies if your company collects data from Canadian residents.  Requires privacy policies, data protection measures, and user consent. Example: Customer or employee records, business contact details.",
//   "NYDFS Part 500":
//     "Applies if your company is a financial institution operating in New York and meets certain criteria. Requires cybersecurity programs and incident reporting. Example: Bank accounts, credit history, insurance policy details.",
//   None: "Select this only if none of the above regulations apply to your company.",
// };

const regions = {
  US: [
    "Alabama",
    "Alaska",
    "American Samoa",
    "Arizona",
    "Arkansas",
    "California",
    "Colorado",
    "Connecticut",
    "Delaware",
    "District of Columbia",
    "Florida",
    "Georgia",
    "Guam",
    "Hawaii",
    "Idaho",
    "Illinois",
    "Indiana",
    "Iowa",
    "Kansas",
    "Kentucky",
    "Louisiana",
    "Maine",
    "Marshall Islands",
    "Maryland",
    "Massachusetts",
    "Michigan",
    "Minnesota",
    "Mississippi",
    "Missouri",
    "Montana",
    "Nebraska",
    "Nevada",
    "New Hampshire",
    "New Jersey",
    "New Mexico",
    "New York",
    "North Carolina",
    "North Dakota",
    "Northern Mariana Islands",
    "Ohio",
    "Oklahoma",
    "Oregon",
    "Palau",
    "Pennsylvania",
    "Puerto Rico",
    "Rhode Island",
    "South Carolina",
    "South Dakota",
    "Tennessee",
    "Texas",
    "Utah",
    "Vermont",
    "Virgin Islands",
    "Virginia",
    "Washington",
    "West Virginia",
    "Wisconsin",
    "Wyoming",
    "Armed Forces Americas",
    "Armed Forces Europe, Canada, Africa and Middle East",
    "Armed Forces Pacific",
  ],

  Canada: [
    "Alberta",
    "British Columbia",
    "Manitoba",
    "New Brunswick",
    "Newfoundland and Labrador",
    "Northwest Territories",
    "Nova Scotia",
    "Nunavut",
    "Ontario",
    "Prince Edward Island",
    "Quebec",
    "Saskatchewan",
    "Yukon",
  ],

  India: [
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",

    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Lakshadweep",
    "Delhi",
    "Puducherry",
    "Ladakh",
    "Jammu and Kashmir",
  ],
};

const validationSchema = yup.object({
  companyName: yup
    .string()
    .min(2, "Minimum 2 characters")
    .required("Company name is required"),
  // country: yup.string().oneOf(["US"]),
  // region: yup.string().required("Region is required"),

  country: yup
    .string()
    .oneOf(
      counties.map((c) => c.value),
      "Invalid country selection"
    )
    .required("Country is required"),

  region: yup
    .string()
    .test("region-check", "Region is required", function (value) {
      const selectedCountry = this.parent.country;
      if (!selectedCountry) return false; // Ensure country is selected first
      return regions[selectedCountry]?.includes(value);
    })
    .required("Region is required"),

  // Validation for the moved questions has been removed. They now reside in Step21.
});

function Step2({ formData, setFormData, nextStep, prevStep, saveandexit }) {
  const [isFormValid, setIsFormValid] = useState(false);
  const [submitType, setSubmitType] = useState("");
  useEffect(() => {
    validationSchema
      .validate(formData, { abortEarly: false })
      .then(() => setIsFormValid(true))
      .catch(() => setIsFormValid(false));
  }, [formData]);
  return (
    <Formik
      initialValues={formData}
      validationSchema={validationSchema}
      validateOnBlur={false}
      onSubmit={(values) => {
        // values.country = "US"; // SET DEFAULT
        console.log("5555");
        setFormData({ ...formData, ...values });
        if (submitType === "next") {
          nextStep();
        }
        if (submitType === "save") {
          console.log("save and exit logic here .....");
          saveandexit();
        }
      }}
    >
      {({ values, setFieldValue, isValid }) => (
        <>
        <button
              type="button"
              onClick={prevStep}
              className="cursor-pointer w-fit flex items-center gap-2 text-lg font-medium text-[#272727]"
            >
              <ArrowLeft size={20} /> 
              Back
            </button>
        <Form className="flex relative step flex-col gap-6 py-6 text-[#000000D9] fade-in-section is-visible">
          <div className="flex justify-between">
            <h3 className="text-4xl cambon flex items-center gap-2"> General Information</h3>
          </div>

          {/* Company Name */}
          <div className="flex flex-col">
            <label className="block text-2xl cambon">Company Name</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <img src="/icons/Company_name.png" className="w-8 h-8 text-gray-700" />
              </div>
              <Field
                type="text"
                name="companyName"
                placeholder="Company Name"
                className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
              />
            </div>
            <div className="error-con h-5  ">
              {" "}
              <ErrorMessage
                name="companyName"
                component="div"
                className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1"
              />
            </div>
          </div>

          {/* Country */}
          <div className="flex flex-col">
            <label className="block text-2xl cambon">
              Country
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Globe className="w-8 h-8" strokeWidth={1} />
              </div>
              <Field
                as="select"
                name="country"
                className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
              >
                  <option value="">Select Country</option>
                  {counties.map((country) => (
                    <option key={country.value} value={country.value} className="flex items-center gap-2">
                      {country.label}
                    </option>
                ))}
              </Field>
            </div>
            <div className="error-con h-5  ">
              <ErrorMessage
                name="country"
                component="div"
                className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1"
              />
            </div>
          </div>

          {/* Region (Select) */}
          <div className="flex flex-col">
            <label className="block text-2xl cambon">
              State/Providence
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <img src="/icons/State-Territory-backup.png" className="w-8 h-8" />
              </div>
              <Field
                as="select"
                name="region"
                className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
              >
                <option value="">Select Region</option>
                {regions[values.country]?.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </Field>
            </div>
            <div className="error-con h-5  ">
              {" "}
              <ErrorMessage
                name="region"
                component="div"
                className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1"
              />
            </div>
          </div>

          {/* The questions following "Primary Industry (Select)" have been moved to the new Step21 component. */}

          {/* Navigation Buttons */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-5 mt-8">
              <button
                type="submit"
                onClick={() => setSubmitType("save")}
                disabled={!(isValid || isFormValid)}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid || isFormValid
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
                disabled={!(isValid || isFormValid)}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
                  isValid || isFormValid
                    ? "border-[#000000D9] text-[#f3f7f7] bg-[#272727] hover:bg-[#525252] cursor-pointer"
                    : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
                }`}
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

export default Step2;
