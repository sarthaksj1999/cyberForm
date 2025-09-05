"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import { User, Phone, Mail, Contact, ChevronDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

// const emailProviders = [
//   "@gmail.com",
//   "@yahoo.com",
//   "@outlook.com",
//   "@hotmail.com",
//   "@live.com",
//   "@icloud.com",
//   "@aol.com",
//   "@zoho.com",
//   "@protonmail.com",
//   "@gmx.com",
//   "@yandex.com",
//   "@mail.com",
//   "@fastmail.com",
//   "@tutanota.com",
//   "@rediffmail.com"
// ];

const emailProviders = [
  "@gmail",
  "@yahoo",
  "@outlook",
  "@hotmail",
  "@live",
  "@icloud",
  "@aol",
  "@zoho",
  "@protonmail",
  "@gmx",
  "@yandex",
  "@mail",
  "@fastmail",
  "@tutanota",
  "@rediffmail",
  "@beazely",
  "@chubb",
  "@aon",
  "@libertymutual",
  "kovrr",
  "cybercube",
  "cyberwrite",
];

const countryCodes = [
  { code: "+1", country: "US", flag: "/icons/usa.svg", id: "us" },
  { code: "+1", country: "Canada", flag: "/icons/canada.svg", id: "canada" },
  { code: "+91", country: "India", flag: "/icons/india.svg", id: "india" },
];

// Phone number formatting function
const formatPhoneNumber = (value, countryId) => {
  // Remove all non-digits
  const digits = value.replace(/\D/g, '');
  
  // For US and Canada, format as (XXX) XXX-XXXX
  if ((countryId === 'us' || countryId === 'canada')) {
    if (digits.length === 0) return '';
    if (digits.length <= 3) {
      return digits.length === 3 ? `(${digits})` : `(${digits}`;
    }
    if (digits.length <= 6) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    }
    if (digits.length <= 10) {
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }
    // Limit to 10 digits
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  }
  
  // For other countries, just return digits (up to 10)
  return digits.slice(0, 10);
};

// Custom Dropdown Component
const CountryCodeDropdown = ({ value, onChange, error }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0 });
  const [selectedCountryId, setSelectedCountryId] = useState("us");
  const buttonRef = useRef(null);
  const selectedCountry = countryCodes.find(country => country.id === selectedCountryId) || countryCodes[0];

  const handleSelect = (countryId) => {
    const country = countryCodes.find(c => c.id === countryId);
    setSelectedCountryId(countryId);
    onChange(country.code); // Send the actual country code (+1, +91)
    setIsOpen(false);
  };

  // Sync selectedCountryId when value prop changes
  useEffect(() => {
    if (value) {
      const country = countryCodes.find(c => c.code === value);
      if (country) {
        setSelectedCountryId(country.id);
      }
    } else {
      // Default to first country (US) when no value
      setSelectedCountryId("us");
    }
  }, [value]);

  const updateDropdownPosition = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width
      });
    }
  };

  const handleToggle = () => {
    if (!isOpen) {
      updateDropdownPosition();
    }
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (buttonRef.current && !buttonRef.current.contains(event.target)) {
        // Check if the click is on a dropdown option
        const dropdownElement = event.target.closest('[data-dropdown-option]');
        if (!dropdownElement) {
          setIsOpen(false);
        }
      }
    };

    const handleScroll = () => {
      if (isOpen) {
        updateDropdownPosition();
      }
    };

    const handleResize = () => {
      if (isOpen) {
        updateDropdownPosition();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', handleResize);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen]);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        className={`appearance-none bg-[#f3f7f7] border ${error ? 'border-red-500' : 'border-black'} border-r-0 rounded-l-lg pl-14 py-3 text-lg focus:outline-none focus:ring-none focus:border-[#000000D9] cursor-pointer min-w-[120px] flex items-center justify-between`}
      >
        <div className="flex items-center gap-2">
          <img src={selectedCountry.flag} className="w-4 h-4" alt={selectedCountry.country} />
          <span>{selectedCountry.code}</span>
        </div>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} strokeWidth={1} />
      </button>
      
      {isOpen && typeof document !== 'undefined' && createPortal(
        <div 
          className="fixed w-[180px] bg-white border border-gray-300 rounded-lg shadow-xl z-[9999] mt-1"
          data-dropdown-option
          style={{
            top: `${dropdownPosition.top}px`,
            left: `${dropdownPosition.left}px`,
          }}
        >
          {countryCodes.map((country) => (
            <button
              key={country.id}
              type="button"
              data-dropdown-option
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(country.id);
              }}
              className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-2 first:rounded-t-lg last:rounded-b-lg"
            >
              <img src={country.flag} className="w-4 h-4" alt={country.country} />
              <span>{country.code} ({country.country})</span>
            </button>
          ))}
        </div>,
        document.body
      )}
    </div>
  );
};

const validationSchema = yup.object({
  name: yup.string().required("Name is required"),
  countryCode: yup.string().required("Country code is required"),
  phone: yup
    .string()
    .test(
      "phone-length",
      "Phone must be 7-10 digits",
      function (value) {
        if (!value) return false;
        const digits = value.replace(/\D/g, '');
        return digits.length >= 7 && digits.length <= 10;
      }
    )
    .required("Phone is required"),
  email: yup
  .string()
  .email("Invalid email")
  .required("Email is required")
  .test(
    "not-common-provider",
    "We're unable to process your submission with this email address. Please use a different business email.",
    function (value) {
      if (!value) return true;
      return !emailProviders.some((domain) => value.includes(domain));
    }
  )
});

function Step1({ formData, tabActive, setFormData, nextStep }) {
  // Initialize based on form data
  const getCountryIdFromCode = (code) => {
    const country = countryCodes.find(c => c.code === code);
    return country ? country.id : "us";
  };

  const [selectedCountryId, setSelectedCountryId] = useState(() => 
    getCountryIdFromCode(formData.countryCode || "+1")
  );

  return (
    <Formik
      initialValues={{
        name: formData.name || "",
        countryCode: formData.countryCode || "+1",
        phone: formData.phone || "",
        email: formData.email || "",
        ...formData
      }}
      validationSchema={validationSchema}
      validateOnBlur={false}
      onSubmit={(values) => {
        setFormData({ ...formData, ...values });
        nextStep();
      }}
    >
      {({values, errors, touched, setFieldValue }) => {
        // Format phone number when component mounts or country changes
        useEffect(() => {
          if (values.phone) {
            const formatted = formatPhoneNumber(values.phone, selectedCountryId);
            if (formatted !== values.phone) {
              setFieldValue('phone', formatted);
            }
          }
        }, [selectedCountryId]);

        return (
        <Form className="flex flex-col gap-6 py-6 text-[#000000D9] fade-in-section is-visible ">
          <h3 className="text-4xl cambon  flex items-center gap-2"> Contact Information</h3>
          <div className=" flex flex-col ">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="w-8 h-8" strokeWidth={1} />
              </div>
              <Field
                type="text"
                placeholder="Name"
                name="name"
                className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
              />
            </div>
            <div className="error-con h-5  ">
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1"
              />
            </div>
          </div>

          <div className=" flex flex-col">
            <div className="relative flex">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
                <Phone className="w-8 h-8" strokeWidth={1} />
              </div>
              
              {/* Country Code Dropdown */}
              <CountryCodeDropdown
                value={values.countryCode}
                onChange={(value) => {
                  setFieldValue('countryCode', value);
                  // Find the country ID for the selected country code
                  const country = countryCodes.find(c => c.code === value);
                  if (country) {
                    setSelectedCountryId(country.id);
                    // Reformat existing phone number for new country
                    const digits = values.phone.replace(/\D/g, '');
                    const formatted = formatPhoneNumber(digits, country.id);
                    setFieldValue('phone', formatted);
                  }
                }}
                error={errors.countryCode && touched.countryCode}
              />

              {/* Phone Number Input */}
              <Field
                type="text"
                name="phone"
                placeholder="Phone Number"
                onChange={(e) => {
                  const formattedValue = formatPhoneNumber(e.target.value, selectedCountryId);
                  setFieldValue('phone', formattedValue);
                }}
                className="flex-1 m-0 text-lg px-3 bg-[#f3f7f7] placeholder:text-gray-700 py-3 border border-l-0 rounded-r-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
              />
            </div>
            <div className="error-con h-5  ">
              <ErrorMessage
                name="countryCode"
                component="div"
                className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1"
              />
              <ErrorMessage
                name="phone"
                component="div"
                className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1"
              />
            </div>
          </div>

          <div>
            <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="w-8 h-8" strokeWidth={1} />
              </div>
            <Field
              type="email"
              placeholder="Business Email Address"
              name="email"
              className="w-full m-0 text-lg pl-14 pr-3 bg-[#f3f7f7] placeholder:text-gray-700 py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#000000D9]"
            />
            </div>
             <div className=" h-5  ">
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 pt-0 pb-2 px-2 text-sm mt-1"
              />
            </div>
          </div>
         
         <div className="flex justify-center">
          <button
            type="submit"
            className=" w-full  py-3 border cursor-pointer  border-[#000000D9] text-xl font-medium text-[#f3f7f7]  rounded-md bg-[#272727] hover:bg-[#525252]"
          >
            Next
          </button>
         </div>
        </Form>
        );
      }}
    </Formik>
  );
}

export default Step1;
