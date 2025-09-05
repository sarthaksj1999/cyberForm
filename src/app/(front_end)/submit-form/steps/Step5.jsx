import api from "@/app/utils/config/axiosInstance";
import React, { useEffect, useState } from "react";
import ContactForm from "./ContactForm";
import { useRouter } from "next/navigation";
import {
  ClipboardList,
  HelpCircle,
  ClipboardPenLine,
  ScrollText,
  ListChecks,
  FileText,
  XCircle,
  UploadCloud,
  FileUp,
  X,
  ArrowLeft,
  ArrowRight,
  ThumbsUp,
  ThumbsDown
} from "lucide-react";

const Step5 = ({ formData, setFormData, nextStep, prevStep }) => {
  const [selectedType, setSelectedType] = useState(
    formData.assessmentType || ""
  );
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(formData.assessmentScore);
  const [showModal, setShowModal] = useState(false);
  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [showContactModal, setShowContactModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [pdfUrl, setPdfURL] = useState(formData.assessmentfileUrl || "");
  const [vulnerabilityData, setvulnerabilityData] = useState(
    formData.vulnerabilityData || []
  );
  const [wantProvider, setWantProvider] = useState(false);

  const router = useRouter();
  useEffect(() => {
    if (selectedType == "None") {
      setScore(null);
    }
  }, [selectedType]);

  useEffect(() => {
    if (score === null || score === "") {
      setShowModal(false);
    }
  }, [score]);

  const [uploadTime, setUploadTime] = useState(null);
  const [progress, setProgress] = useState(0);
  
  const handleFileUpload = async () => {
    if (!file) return alert("Please select a PDF file.");
    if (file.size > 150 * 1024 * 1024)
      return alert("File must be less than 150MB.");
  
    setLoading(true);
    setProgress(1);
    setUploadTime(null);
    const startTime = performance.now();
  
    const simulateProgress = setInterval(() => {
      setProgress((prev) => {
        if (prev < 75) return prev + 1;
        clearInterval(simulateProgress);
        return prev;
      });
    }, 1000);
  
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("file", file);
      formDataToSend.append("assessmentType", "PenTest");
  
      const response = await api.post("/parse-assessment", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });
  
      const endTime = performance.now();
      const secondsTaken = ((endTime - startTime) / 1000).toFixed(2);
      setUploadTime(secondsTaken);
  
      setProgress(100);
  
      setTimeout(() => {
        setLoading(false);
  
        if (response.data.success) {
          setScore(response.data.score);
          setPdfURL(response.data?.s3_url);
          setvulnerabilityData(response.data?.pdf_data);
          setFormData({
            ...formData,
            assessmentType: "PenTest",
            assessmentScore: Math.round(response.data.score),
            assessmentfileUrl: response.data?.s3_url,
            vulnerabilityData: response.data?.pdf_data,
          });
          console.log(response.data);
          console.log(formData);
          nextStep("PenTest");
        } else {
          alert("Upload failed. Try again.");
        }
      }, 1500);
    } catch (error) {
      clearInterval(simulateProgress);
      setLoading(false);
      setProgress(0);
      console.error("Upload Error:", error);
      alert("Error uploading file. Please try again.");
    }
  };
  
  const handleSubmit = () => {
    if (!contact.email && !contact.phone)
      return alert("Email or Phone is required.");
    setSubmitted(true);
  };

  return (
    <>
    <button
          type="button"
          onClick={prevStep}
          className="cursor-pointer w-fit flex items-center pt-5 gap-2 text-lg font-medium text-[#272727]"
        >
          <ArrowLeft size={20} /> 
          Back
        </button>
    <div className="py-5 text-[#000000D9] relative flex flex-col fade-in-section is-visible">
      <h2 className="text-4xl mb-6 flex items-center gap-2 cambon">
        Security Questions
      </h2>
      <div className="text-2xl cambon mb-4 flex items-center gap-2">
        {/* <HelpCircle className="w-8 h-8 min-w-[10%] sm:min-w-auto" strokeWidth={1} /> */}
        Did you conduct any of these assessments in the last 3 months ?
      </div>
      <div className="flex flex-col gap-3 ">
        {[
          { type: "PenTest", label: "Penetration Test (PenTest)", icon: <ClipboardPenLine className="w-8 h-8" strokeWidth={1} /> },
          { type: "NIST", label: "NIST Framework Assessment", icon: <ScrollText className="w-8 h-8" strokeWidth={1} />, disabled: true },
          { type: "CIS", label: "CIS Controls Assessment", icon: <ListChecks className="w-8 h-8" strokeWidth={1} />, disabled: true },
          { type: "SIG Lite", label: "SIG Lite Questionnaire", icon: <FileText className="w-8 h-8" strokeWidth={1} />, disabled: true },
          { type: "None", label: "None of the above", icon: <XCircle className="w-8 h-8" strokeWidth={1} /> },
        ].map((item) => (
          <button
            key={item.type}
            disabled={item.disabled}
            className={`w-full py-3 border rounded-lg  focus:outline-none focus:ring-0 text-start mt-1 px-4 font-medium transition flex items-center gap-3 ${
              selectedType === item.type
                ? "bg-gray-300 text-black border-gray-500 cursor-pointer"
                : item.disabled
                ? "bg-gray-200 text-gray-500 border-gray-300 cursor-not-allowed"
                : "bg-[#f3f7f7] text-[#272727] cursor-pointer border-gray-300 hover:bg-[#e0e0e0] hover:border-gray-400"
            }`}
            onClick={() => {
              setSelectedType(item.type);
              if (item.type === "PenTest") setShowModal(true);

              if (item.type === "None") {
                setFormData({
                  ...formData,
                  assessmentType: "None",
                  assessmentScore: 0,
                });
                nextStep("None");
              }
            }}
          >
            {item.icon} {item.label}
          </button>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 w-full h-full flex items-center justify-center bg-black/50 z-50 p-4">
          <div className="bg-white relative border border-gray-300 h-fit flex flex-col gap-3 p-6 rounded-lg shadow-lg w-full max-w-md text-[#000000D9]">
            <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
              <UploadCloud size={22}/> Upload Your PenTest (Max 150MB)
            </h3>

            {loading && (
              <div className="w-full h-3 bg-gray-200 rounded-lg overflow-hidden mt-2">
                <div
                  className="h-full bg-[#272727] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            )}

            <div className="flex overflow-hidden rounded-lg border border-gray-300 items-center mt-2">
              <input
                disabled={loading}
                type="file"
                accept="application/pdf"
                className="w-full h-full disabled:bg-gray-100 disabled:text-gray-400 bg-[#f3f7f7] text-gray-700 p-3 focus:outline-none flex-grow"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <button
                className={`w-auto shrink-0 border-l border-gray-300 h-12 px-4 flex items-center justify-center gap-2 text-lg font-medium text-[#f3f7f7] bg-[#272727] hover:bg-[#525252]
                  ${(!file || loading) ? "opacity-50 cursor-not-allowed bg-gray-400 hover:bg-gray-400 text-gray-700" : ""}`}
                onClick={handleFileUpload}
                disabled={!file || loading}
              >
                <FileUp size={20} /> {loading ? "Uploading..." : "Upload"}
              </button>
            </div>
            <button
              className="mt-1 absolute right-4 top-3 text-gray-500 hover:text-black"
              onClick={() => setShowModal(false)}
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}

      {showContactModal && (
        <div className="fixed inset-0 w-full h-full flex flex-col items-center justify-center bg-black/50 z-40 p-4">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg text-[#000000D9]">

          {wantProvider ? (
            <>
              <div className="text-center flex flex-col items-center">
                <h3 className="text-2xl font-semibold text-[#272727] mb-3">Thank You!</h3>
                <p className="text-gray-700 text-lg mb-2">
                  Your contact details have been shared with penetration testing
                  experts.
                </p>
                <p className="text-gray-600 text-base mb-4">
                  Please expect an email/callback from them in the next 24
                  hours.
                </p>
                <div className="flex flex-col mt-3 text-start items-end w-full">
                  <p className="text-sm text-gray-500 mb-4">
                    Please note that the insurability results you might see
                    would be based on the information provided and without a
                    penetration test report, and therefore may have a lower
                    confidence value in their accuracy.
                  </p>
                  <div className="flex flex-row w-full justify-end gap-4">
                    <button
                      className="px-6 py-2 border border-gray-400 text-gray-700 rounded-md hover:bg-gray-100 font-medium flex items-center gap-2"
                      onClick={() => router.push("/")}
                    >
                      <ThumbsDown size={18}/> No
                    </button>

                    <button
                      className="px-6 py-2 border border-transparent text-white bg-[#272727] rounded-md hover:bg-[#525252] font-medium flex items-center gap-2"
                      onClick={() => nextStep("None")}
                    >
                      <ThumbsUp size={18}/> Yes
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-semibold text-[#272727] mb-2">
                  Connect with a Pen Test Provider?
                </h3>
                <p className="text-gray-600 mb-4">
                  The total cost for the penetration test would not exceed $399.
                  Are you interested?
                </p>
                <div className="flex justify-end w-full gap-4">
                  <button
                    onClick={() => {
                      setFormData({
                        ...formData,
                        assessmentType: "None",
                        wantPenetraster: false,
                      });
                      nextStep("None");
                      setWantProvider(false);
                      setShowContactModal(false);
                    }}
                    className="px-6 py-2 border border-gray-400 text-gray-700 rounded-md hover:bg-gray-100 font-medium flex items-center gap-2"
                  >
                    <ThumbsDown size={18}/> No
                  </button>
                  <button
                    onClick={() => {
                      setWantProvider(true);
                      setFormData({
                        ...formData,
                        assessmentType: "None",
                        wantPenetraster: true,
                      });
                    }}
                    className="px-6 py-2 border border-transparent text-white bg-[#272727] rounded-md hover:bg-[#525252] font-medium flex items-center gap-2"
                  >
                    <ThumbsUp size={18}/> Yes
                  </button>
                </div>
              </div>
            </>
          )}
           <button
              className="mt-4 absolute right-4 top-3 text-gray-500 hover:text-black"
              onClick={() => setShowContactModal(false)}
            >
              <X size={24} />
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-end items-center gap-5 mt-8">

        <button
          type="button"
          className={`w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 border text-lg font-medium rounded-md ${
            selectedType && selectedType !== "None"
              ? "border-[#000000D9] text-[#f3f7f7] bg-[#272727] hover:bg-[#525252] cursor-pointer"
              : "border-gray-400 text-gray-500 bg-gray-200 cursor-not-allowed"
          }`}
          onClick={() => {
            if (formData.assessmentType && formData.assessmentType !== "None") {
              nextStep(formData.assessmentType);
            } else if (selectedType && selectedType !== "None") {
                 console.warn("Next clicked with selectedType but formData.assessmentType not set or is None. Current selectedType:", selectedType);
            }
          }}
          disabled={!selectedType || selectedType === "None" || (selectedType === "PenTest" && !pdfUrl)}
        >
          Next
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
    </>
  );
};

export default Step5;
