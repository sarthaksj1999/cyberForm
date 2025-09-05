"use client";
import { AuthContext } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";
import React, { useState, useContext } from "react";
import { Mail, Loader2, Star } from "lucide-react";

const restrictedEmailDomains = [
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

const validateEmail = (email) => {
  if (!email) return "Please enter a valid email.";
  if (!email.includes("@")) return "Please enter a valid email address.";
  if (
    restrictedEmailDomains.some((domain) =>
      email.toLowerCase().includes(domain.toLowerCase())
    )
  ) {
    return "We're unable to process your login with this email address. Please use a different business email.";
  }
  return null;
};

// Simplified Login Component without OTP functionality
const SimpleLogin = ({
  existingEmail = "",
  submitForm,
  askForRating = true,
}) => {
  const [email, setEmail] = useState(existingEmail || "");
  const [showRating, setShowRating] = useState(askForRating);
  const [showEmail, setShowEmail] = useState(!askForRating);
  const [rating, setRating] = useState(0);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [msgColor, setMsgColor] = useState("green-500");

  const { login } = useContext(AuthContext);

  const handleEmailChange = (e) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    const error = validateEmail(newEmail);
    if (error) {
      setMessage(error);
      setMsgColor("red-500");
    } else {
      setMessage("");
    }
  };

  // Simplified login that bypasses OTP
  const handleDirectLogin = async () => {
    const emailError = validateEmail(email);
    if (emailError) {
      setMsgColor("red-500");
      setMessage(emailError);
      return;
    }

    setLoading(true);
    try {
      // Skip OTP and directly authenticate with a dummy token
      const dummyToken = "dummy-token-" + Date.now();

      // Store in localStorage and context
      localStorage.setItem("token", dummyToken);
      localStorage.setItem("email", email);
      login(email, dummyToken);

      setMsgColor("green-500");
      setMessage("Login successful!");

      // Call the submit form function
      setTimeout(() => {
        submitForm();
      }, 500);
    } catch (error) {
      setMsgColor("red-500");
      setMessage("Login failed. Please try again.");
    }
    setLoading(false);
  };

  const handleStarClick = (selectedRating) => {
    setRating(selectedRating);
    setMessage("");
  };

  const handleRatingSubmit = () => {
    if (rating === 0) {
      setMessage("Please provide a rating before proceeding.");
      setMsgColor("red-500");
      return;
    }
    setRatingSubmitted(true);
    setShowRating(false);
    setShowEmail(true);
    setMessage("");
  };

  const handleSkipRating = () => {
    setShowRating(false);
    setShowEmail(true);
    setMessage("");
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#f3f7f7] rounded-lg shadow-lg p-8">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-[#272727] rounded-full p-3">
            <Mail className="w-6 h-6 text-white" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center text-[#272727] mb-2">
          Welcome Back
        </h1>
        <p className="text-center text-gray-600 mb-6">
          Please enter your email to continue
        </p>

        {/* Rating Section */}
        {showRating && (
          <div className="transition-all duration-500 ease-in-out space-y-4">
            <label className="text-[#000000D9] text-lg mb-2 block text-center">
              How would you rate our service?
            </label>
            <div className="flex justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-8 h-8 cursor-pointer transition-colors ${
                    star <= rating
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-300"
                  }`}
                  onClick={() => handleStarClick(star)}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleRatingSubmit}
                disabled={rating === 0}
                className="flex-1 px-4 py-3 bg-[#272727] text-white rounded-lg hover:bg-[#525252] disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Submit Rating
              </button>
              <button
                onClick={handleSkipRating}
                className="flex-1 px-4 py-3 border border-[#272727] text-[#272727] rounded-lg hover:bg-gray-50"
              >
                Skip
              </button>
            </div>
          </div>
        )}

        {/* Email Section */}
        {showEmail && (
          <div className="transition-all duration-500 ease-in-out space-y-4">
            <label className="text-[#000000D9] text-lg mb-2 block">
              Business Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="email"
                value={email}
                onChange={handleEmailChange}
                className="w-full pl-10 pr-3 py-3 text-[#000000D9] bg-white border rounded-lg focus:outline-none focus:border-[#272727] placeholder:text-gray-700"
                placeholder="Enter your business email"
              />
            </div>

            <button
              onClick={handleDirectLogin}
              disabled={loading || message}
              className="w-full mt-4 flex items-center justify-center gap-2 px-8 py-3 border border-[#272727] text-lg font-medium text-white rounded-lg bg-[#272727] hover:bg-[#525252] disabled:bg-gray-300 disabled:border-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
            >
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              {loading ? "Processing..." : "Continue"}
            </button>
          </div>
        )}

        {/* Message Display */}
        {message && (
          <div
            className={`mt-4 p-3 text-center text-sm text-${msgColor} bg-${
              msgColor === "red-500" ? "red" : "green"
            }-50 border border-${
              msgColor === "red-500" ? "red" : "green"
            }-200 rounded-lg`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default SimpleLogin;
