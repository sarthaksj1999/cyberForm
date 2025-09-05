"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { FileText, History, AlertTriangle } from "lucide-react";

const Homepage = () => {
  const router = useRouter();
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("termsAccepted");
    const privacyAccepted = localStorage.getItem("privacyAccepted");
    if (accepted === "true" && privacyAccepted === "true") {
      setTermsAccepted(true);
      setPrivacyAccepted(true);
    }
  }, []);

  const handleAcceptTerms = () => {
    localStorage.setItem("termsAccepted", "true");
    setTermsAccepted(true);
    setShowTerms(false);
  };

  const handleAcceptPrivacy = () => {
    localStorage.setItem("privacyAccepted", "true");
    setPrivacyAccepted(true);
    setShowPrivacy(false);
  };

  const handleStartAssessment = (path) => {
    if (!termsAccepted || !privacyAccepted) {
      alert(
        "Please accept both Terms and Conditions and Privacy Policy to continue."
      );
      return;
    }
    router.push(path);
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 relative">
      <div className="max-w-2xl w-full bg-[#f3f7f7] rounded-lg shadow-lg p-8 space-y-8">
        <h1 className="text-3xl cambon text-center text-[#272727] mb-2">
          Cyber Security Assessment
        </h1>
        <p className="text-[#000000D9] text-center mb-8">
          Get a comprehensive report about your organization's cyber security
          status
        </p>

        <div className="space-y-4">
          <button
            className={`w-full flex items-center justify-center cursor-pointer gap-3 px-6 py-4 bg-[#272727] text-white rounded-lg transition-colors duration-300 ${
              !termsAccepted || !privacyAccepted
                ? "opacity-50"
                : "hover:bg-[#525252]"
            }`}
            onClick={() => handleStartAssessment("/submit-form")}
          >
            <FileText size={20} />
            Start New Assessment
          </button>

          <button
            className={`w-full flex items-center justify-center cursor-pointer gap-3 px-6 py-4 border-2 border-[#272727] text-[#272727] rounded-lg transition-colors duration-300 ${
              !termsAccepted || !privacyAccepted
                ? "opacity-50"
                : "hover:bg-[#f3f7f7]"
            }`}
            onClick={() =>
              handleStartAssessment("/submit-form?get_past_data=true")
            }
          >
            <History size={20} />
            Continue Existing Assessment
          </button>
        </div>
        <div className="space-y-4 mb-6 text-[#000]">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="terms"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="terms" className="text-sm">
              I accept the{" "}
              <button
                onClick={() => setShowTerms(true)}
                className="text-blue-600 hover:underline"
              >
                Terms and Conditions
              </button>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="privacy"
              checked={privacyAccepted}
              onChange={(e) => setPrivacyAccepted(e.target.checked)}
              className="h-4 w-4"
            />
            <label htmlFor="privacy" className="text-sm">
              I accept the{" "}
              <button
                onClick={() => setShowPrivacy(true)}
                className="text-blue-600 hover:underline"
              >
                Privacy Policy
              </button>
            </label>
          </div>
        </div>
      </div>

      {/* Terms and Conditions Modal */}
      {showTerms && (
        <div className="fixed inset-0 bg-[#00000042] bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-6 border-b border-gray-200 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <AlertTriangle size={24} className="text-[#272727]" />
                <h2 className="text-2xl font-semibold cambon text-[#272727]">
                  Terms and Conditions
                </h2>
              </div>
            </div>

            <div className="p-6 space-y-4 text-[#000000D9]">
              <div
                className="space-y-4 overflow-y-auto max-h-[50vh]"
                style={{ scrollbarWidth: "thin" }}
              >
                <div className="text-start mb-6">
                  <p className="text-sm text-gray-600">
                    Effective Date: 24 June, 2025
                  </p>
                  <p className="text-sm text-gray-600">
                    Last Updated: 24 June, 2025
                  </p>
                </div>

                <p className="text-sm text-gray-600 mb-4">
                  Welcome to CyberShield ("Company", "we", "our", or "us").
                  These Terms and Conditions ("Terms") govern your access to and
                  use of our cybersecurity assessment services, website, tools,
                  and related features (collectively, "Services").
                </p>

                <p className="text-sm text-gray-600 mb-4">
                  By using our Services, you confirm that you have read,
                  understood, and agreed to these Terms. If you do not agree,
                  you must not use our Services.
                </p>

                <h3 className="text-xl font-semibold">1. Who We Are</h3>
                <p className="mb-4">
                  We provide cybersecurity posture assessments and insurability
                  readiness analysis for small to medium-sized businesses
                  (SMEs). Our Services help organizations understand their cyber
                  risk exposure and preparedness from an insurance perspective.
                </p>
                <p className="mb-4">
                  We are not an insurance carrier, agent, or broker, and we do
                  not issue or underwrite insurance policies.
                </p>

                <h3 className="text-xl font-semibold">
                  2. Use of Our Services
                </h3>
                <p className="mb-2">To use our Services, you must be:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>
                    At least 18 years old and authorized to act on behalf of the
                    organization you represent;
                  </li>
                  <li>Providing accurate and complete information;</li>
                  <li>
                    Using our Services only for lawful and legitimate business
                    purposes.
                  </li>
                </ul>
                <p className="mb-4">
                  You agree not to misuse our Services or attempt to access them
                  in unauthorized ways.
                </p>

                <h3 className="text-xl font-semibold">
                  3. Data Collection and Use
                </h3>
                <p className="mb-2">
                  To assess your insurability, we collect data such as:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Responses to cybersecurity questionnaires</li>
                  <li>Network and policy information</li>
                  <li>Company identifiers and contact information</li>
                </ul>
                <p className="mb-2">
                  We collect, use, and store this data solely for:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>
                    Generating insurability assessments and recommendations
                  </li>
                  <li>Benchmarking against anonymized industry standards</li>
                  <li>Improving our Services</li>
                  <li>Complying with legal obligations</li>
                </ul>
                <p className="mb-4">
                  We will not sell your personal or business-identifying
                  information. Your data is never shared with third parties for
                  marketing purposes without your explicit consent.
                </p>

                <h3 className="text-xl font-semibold">
                  4. Your Privacy Rights
                </h3>
                <p className="mb-2">
                  Depending on your jurisdiction, you may have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>
                    Access the personal or business data we hold about you
                  </li>
                  <li>Correct inaccuracies in your data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to or restrict certain types of data use</li>
                  <li>
                    Withdraw your consent at any time (where consent is the
                    basis of processing)
                  </li>
                  <li>
                    Lodge a complaint with a supervisory authority (EU/UK) or
                    regulatory agency (e.g. CPPA in California)
                  </li>
                </ul>
                <p className="mb-4">
                  To exercise any of these rights, contact us at
                  privacy@cybershield.com. We honor these rights in compliance
                  with GDPR (EU), CCPA (California), and other applicable
                  privacy laws.
                </p>

                <h3 className="text-xl font-semibold">5. Data Security</h3>
                <p className="mb-4">
                  We implement technical, administrative, and physical
                  safeguards to protect your data, including encryption, access
                  control, and secure hosting. Despite these efforts, no system
                  is completely immune to risk, and we cannot guarantee absolute
                  security.
                </p>

                <h3 className="text-xl font-semibold">6. Confidentiality</h3>
                <p className="mb-4">
                  All information provided to us is treated as confidential and
                  used only as outlined in these Terms. Our team is bound by
                  strict confidentiality and access is limited to those who need
                  it to perform their duties.
                </p>

                <h3 className="text-xl font-semibold">
                  7. Limitations of Liability
                </h3>
                <p className="mb-2">
                  Our Services are informational tools meant to support
                  decision-making. While we use industry standards and best
                  practices, we do not guarantee:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Insurance approval or terms</li>
                  <li>Protection from cyberattacks</li>
                  <li>
                    That our recommendations are comprehensive or future-proof
                  </li>
                </ul>
                <p className="mb-2">
                  To the fullest extent permitted by law, we are not liable for:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Any loss, damage, or business interruption</li>
                  <li>Rejection or loss of insurance coverage</li>
                  <li>
                    Data breaches or security incidents at your organization
                  </li>
                </ul>
                <p className="mb-4">
                  Our total liability in any circumstance is limited to the
                  amount you paid for our Services (if any).
                </p>

                <h3 className="text-xl font-semibold">
                  8. Intellectual Property
                </h3>
                <p className="mb-4">
                  All materials, algorithms, tools, and designs used or provided
                  in our Services are owned by CyberShield and protected by
                  intellectual property laws. You may not copy, reproduce, or
                  distribute them without written permission.
                </p>

                <h3 className="text-xl font-semibold">9. Changes to Terms</h3>
                <p className="mb-4">
                  We reserve the right to modify these Terms at any time.
                  Updates will be posted on our website with the "Last Updated"
                  date. Continued use of the Services after changes means you
                  accept the revised Terms.
                </p>

                <h3 className="text-xl font-semibold">10. Termination</h3>
                <p className="mb-4">
                  We may suspend or terminate access to our Services if you
                  violate these Terms, submit false information, or act in a way
                  that harms our business, systems, or users.
                </p>

                <h3 className="text-xl font-semibold">11. Governing Law</h3>
                <p className="mb-4">
                  These Terms are governed by the laws of the United States,
                  without regard to conflict of law principles. If required by
                  your local law, additional consumer protections may apply.
                </p>

                <h3 className="text-xl font-semibold">
                  12. Contact Information
                </h3>
                <p className="mb-2">
                  If you have questions about these Terms, our Services, or your
                  data rights, contact us at:
                </p>
                <div className="pl-6 space-y-1 mb-4">
                  <p>CyberShield</p>
                  <p>123 Cybersecurity Street</p>
                  <p>San Francisco, CA 94105</p>
                  <p>Email: privacy@cybershield.com</p>
                  <p>Phone: (555) 123-4567</p>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white p-6 border-t border-gray-200 flex justify-end gap-4">
              <button
                onClick={() => setShowTerms(false)}
                className="px-6 py-2 border border-[#272727] text-[#272727] rounded-md hover:bg-[#f3f7f7] transition-colors duration-300"
              >
                Close
              </button>
              <button
                onClick={handleAcceptTerms}
                className="px-6 py-2 bg-[#272727] cursor-pointer text-white rounded-md hover:bg-[#525252] transition-colors duration-300"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 bg-[#00000042] bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white p-6 border-b border-gray-200 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <AlertTriangle size={24} className="text-[#272727]" />
                <h2 className="text-2xl font-semibold cambon text-[#272727]">
                  Privacy Policy
                </h2>
              </div>
            </div>

            <div className="p-6 space-y-4 text-[#000000D9]">
              <div
                className="space-y-4 overflow-y-auto max-h-[50vh]"
                style={{ scrollbarWidth: "thin" }}
              >
                <div className="text-start mb-6">
                  <p className="text-sm text-gray-600">
                    Effective Date: 24 June, 2025
                  </p>
                  <p className="text-sm text-gray-600">
                    Last Updated: 24 June, 2025
                  </p>
                </div>

                <h3 className="text-xl font-semibold">1. Introduction</h3>
                <p className="mb-4">
                  This Privacy Policy explains how CyberShield ("we", "our", or
                  "us") collects, uses, and protects your personal and business
                  information when you use our cybersecurity assessment
                  services.
                </p>

                <h3 className="text-xl font-semibold">
                  2. Information We Collect
                </h3>
                <p className="mb-2">
                  We collect the following types of information:
                </p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Business information (company name, industry, size)</li>
                  <li>Contact information (name, email, phone number)</li>
                  <li>
                    Technical information about your cybersecurity practices
                  </li>
                  <li>Assessment responses and results</li>
                </ul>

                <h3 className="text-xl font-semibold">
                  3. How We Use Your Information
                </h3>
                <p className="mb-2">We use your information to:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Provide cybersecurity assessments and recommendations</li>
                  <li>Improve our services and user experience</li>
                  <li>Communicate important updates and information</li>
                  <li>Comply with legal obligations</li>
                </ul>

                <h3 className="text-xl font-semibold">4. Data Security</h3>
                <p className="mb-4">
                  We implement industry-standard security measures to protect
                  your information from unauthorized access, disclosure, or
                  misuse. This includes encryption, access controls, and regular
                  security audits.
                </p>

                <h3 className="text-xl font-semibold">5. Data Sharing</h3>
                <p className="mb-4">
                  We do not sell your information to third parties. We may share
                  your information with trusted service providers who assist us
                  in operating our services, subject to strict confidentiality
                  agreements.
                </p>

                <h3 className="text-xl font-semibold">6. Your Rights</h3>
                <p className="mb-2">You have the right to:</p>
                <ul className="list-disc pl-6 space-y-2 mb-4">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Opt-out of certain data processing activities</li>
                </ul>

                <h3 className="text-xl font-semibold">7. Contact Us</h3>
                <p className="mb-4">
                  For privacy-related questions or concerns, contact us at:
                  <br />
                  Email: privacy@cybershield.com
                  <br />
                  Phone: (555) 123-4567
                </p>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white p-6 border-t border-gray-200 flex justify-end gap-4">
              <button
                onClick={() => setShowPrivacy(false)}
                className="px-6 py-2 border border-[#272727] text-[#272727] rounded-md hover:bg-[#f3f7f7] transition-colors duration-300"
              >
                Close
              </button>
              <button
                onClick={handleAcceptPrivacy}
                className="px-6 py-2 bg-[#272727] cursor-pointer text-white rounded-md hover:bg-[#525252] transition-colors duration-300"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Homepage;
