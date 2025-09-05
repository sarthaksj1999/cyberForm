"use client";
import { createContext, useState, useEffect } from "react";
import api from "../utils/config/axiosInstance";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // ✅ Check user token on first load
  useEffect(() => {
    const checkUserToken = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return setUser(null);

        const response = await api.get("/get/get-user", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (response.status === 200) {
            // console.log(response.data.user);
            
          setUser(response.data.user); // Assuming API returns user data
        } else {
          throw new Error("Invalid Token");
        }
      } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        setUser(null);
      }
    };

    checkUserToken();
  }, []);

  // ✅ Function to log in user
  const login = (email, token) => {
    // console.log({email,token});
    
    localStorage.setItem("token", token);
    localStorage.setItem("email", email);
    setUser({email});
  };

  // ✅ Function to log out user
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
