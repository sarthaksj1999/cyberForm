import axios from "axios";
// import { useNavigate } from "react-router-dom"; // React Router ke liye
import { useRouter } from "next/router"; // Next.js ke liye

const api = axios.create({
  baseURL: "/api", // Apne API ka base URL yahan dalen
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔹 Request Interceptor (Token Injection)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // Token ko localStorage se le raha hai
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 🔹 Response Interceptor (Error Handling)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "API Error:",
      error.response?.status, // HTTP Status Code
      error.response?.data?.message || error.message // Error Message
    );

    if (error.response?.data?.error === "Authentication failed") {
      localStorage.removeItem("token"); // Token remove
      window.location.href = "/login"; // Hard Redirect to Login Page
      // navigate("/login"); // Agar useNavigate use kar rahe hain
      // router.push("/login"); // Next.js ke liye
    }

    return Promise.reject(error);
  }
);

export default api;
