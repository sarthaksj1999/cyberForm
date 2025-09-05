// import React, { useState } from "react";
// import { AiOutlineClose } from "react-icons/ai";

// const ContactForm = ({ onClose, onSubmit }) => {
//   const [contact, setContact] = useState({
//     fullName: "",
//     companyName: "",
//     email: "",
//     phone:"",
//     softwareUrl: "",
//     apkOrIpa: "",
//   });

//   const isFormValid =
//     contact.fullName.trim() &&
//     contact.companyName.trim() &&
//     contact.email.trim() &&
//     contact.softwareUrl.trim() &&
//     contact.apkOrIpa.trim();

//   const handleSubmit = () => {
//     if (!isFormValid) return;
//     console.log(contact);
    
//     onSubmit(contact);
//   };

//   return (
//     <div className="absolute w-full h-full top-0 left-0 flex  pt-10 justify-center bg-[#000000e0] bg-opacity-50">
//       <div className="bg-black relative border flex flex-col gap-2 border-[#00d2d4] p-6 rounded-lg shadow-lg w-[100%] md:w-96">
//         <h3 className="text-xl font-bold ">Enter Your Details</h3>

//         <input
//           type="text"
//           placeholder="Full Name"
//           className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
//           value={contact.fullName}
//           onChange={(e) => setContact({ ...contact, fullName: e.target.value })}
//           required
//         />

//         <input
//           type="text"
//           placeholder="Company Name"
//           className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
//           value={contact.companyName}
//           onChange={(e) => setContact({ ...contact, companyName: e.target.value })}
//           required
//         />

//         <input
//           type="email"
//           placeholder="Email ID"
//           className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
//           value={contact.email}
//           onChange={(e) => setContact({ ...contact, email: e.target.value })}
//           required
//         />

//         <input
//           type="number"
//           placeholder="contactNumber"
//           className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
//           value={contact.phone}
//           onChange={(e) => setContact({ ...contact, phone: e.target.value })}
//           required
//         />

//         <input
//           type="text"
//           placeholder="URL of Software"
//           className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
//           value={contact.softwareUrl}
//           onChange={(e) => setContact({ ...contact, softwareUrl: e.target.value })}
//           required
//         />

//         <div className="mb-3">
//           <label className="text-white font-semibold">Do you have APK or IPA available?</label>
//           <div className="flex gap-4 mt-2">
//             <label className="flex items-center">
//               <input
//                 type="radio"
//                 name="apkOrIpa"
//                 value="Yes"
//                 checked={contact.apkOrIpa === "Yes"}
//                 onChange={() => setContact({ ...contact, apkOrIpa: "Yes" })}
//               />
//               <span className="ml-2">Yes</span>
//             </label>
//             <label className="flex items-center">
//               <input
//                 type="radio"
//                 name="apkOrIpa"
//                 value="No"
//                 checked={contact.apkOrIpa === "No"}
//                 onChange={() => setContact({ ...contact, apkOrIpa: "No" })}
//               />
//               <span className="ml-2">No</span>
//             </label>
//           </div>
//         </div>

//         <button
//           className={`w-full border py-2 rounded-full font-semibold ${
//             isFormValid ? "bg-black border-[#00d2d4] hover:text-white hover:bg-[#00d2d4]" : "bg-gray-500 cursor-not-allowed"
//           }`}
//           onClick={handleSubmit}
//           disabled={!isFormValid}
//         >
//           Submit
//         </button>

//         <button className="mt-3 absolute right-5 top-0 text-white hover:text-[#00d2d4]" onClick={onClose}>
//          <AiOutlineClose className="text-2xl"/>
//         </button>

        
//       </div>
//     </div>
//   );
// };

// export default ContactForm;







import React, { useState } from "react";
import { AiOutlineClose } from "react-icons/ai";

const ContactForm = ({ onClose, onSubmit, nextStep }) => {
  const [contact, setContact] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    softwareUrl: "",
    apkOrIpa: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const isFormValid =
    contact.fullName.trim() &&
    contact.companyName.trim() &&
    contact.email.trim() &&
    contact.softwareUrl.trim() &&
    contact.apkOrIpa.trim();

  const handleSubmit = () => {
    if (!isFormValid) return;

    console.log(contact);
    onSubmit(contact);

    // Form submit hone ke baad "Thank You" message dikhana
    setSubmitted(true);
  };

  return (
    <div className="absolute w-full  h-full top-0 left-0 flex  justify-center bg-[#000000e0] bg-opacity-50">
      <div className="bg-black relative  mt-10 h-fit items-center flex flex-col gap-2   rounded-lg shadow-lg w-[100%] ">
        {submitted ? (
          // Thank You message after submission
          <div className="text-center flex flex-col rounded-xl border-[#00d2d4] p-6 border items-center md:w-96  h-fit">
            <h3 className="text-3xl font-bold text-white">Thank You!</h3>
            <p className="text-gray-300 text-xl">Your contact details have been shared with penetration testing experts, and they will reach out to you within the next 24 hours.</p>

            <button
              className="w-full border mt-4 py-2 rounded-full font-semibold bg-black border-[#00d2d4] hover:text-white hover:bg-[#00d2d4]"
              onClick={nextStep} // ✅ Next Step trigger hoga
            >
              Next
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center ">
            <h3 className="text-xl  font-bold">Would you like us to connect you with a preferred penetration test provider?</h3>
          <div className="md:w-96 mt-5 p-6 rounded-xl border-[#00d2d4] border">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              value={contact.fullName}
              onChange={(e) => setContact({ ...contact, fullName: e.target.value })}
              required
            />

            <input
              type="text"
              placeholder="Company Name"
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              value={contact.companyName}
              onChange={(e) => setContact({ ...contact, companyName: e.target.value })}
              required
            />

            <input
              type="email"
              placeholder="Email ID"
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              value={contact.email}
              onChange={(e) => setContact({ ...contact, email: e.target.value })}
              required
            />

            <input
              type="number"
              placeholder="Contact Number"
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              value={contact.phone}
              onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              required
            />

            <input
              type="text"
              placeholder="URL of Software"
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[48px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              value={contact.softwareUrl}
              onChange={(e) => setContact({ ...contact, softwareUrl: e.target.value })}
              required
            />

            <div className="mb-3">
              <label className="text-white font-semibold">Do you have APK or IPA available?</label>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="apkOrIpa"
                    value="Yes"
                    checked={contact.apkOrIpa === "Yes"}
                    onChange={() => setContact({ ...contact, apkOrIpa: "Yes" })}
                  />
                  <span className="ml-2">Yes</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="apkOrIpa"
                    value="No"
                    checked={contact.apkOrIpa === "No"}
                    onChange={() => setContact({ ...contact, apkOrIpa: "No" })}
                  />
                  <span className="ml-2">No</span>
                </label>
              </div>
            </div>

            <button
              className={`w-full border py-2 rounded-full font-semibold ${
                isFormValid ? "bg-black border-[#00d2d4] hover:text-white hover:bg-[#00d2d4]" : "bg-gray-500 cursor-not-allowed"
              }`}
              onClick={handleSubmit}
              disabled={!isFormValid}
            >
              Submit
            </button>
          </div>
          </div>
        )}

        <button className="mt-3 absolute right-5 top-0 text-white hover:text-[#00d2d4]" onClick={onClose}>
          <AiOutlineClose className="text-2xl" />
        </button>
      </div>
    </div>
  );
};

export default ContactForm;
