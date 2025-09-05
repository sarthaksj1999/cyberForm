"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { RiLoader4Line } from "react-icons/ri";

const AuthGuard = (WrappedComponent) => {
  return function ProtectedComponent(props) {
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const token = localStorage.getItem("token");

      if (!token) {
        router.push("/login");
      } else {
        setLoading(false);
      }
    }, []);

    if (loading) {
      return (
        <div className="flex items-center justify-center h-screen">
          <div className=" absolute w-full h-full flex justify-center flex-col items-center top-0 left-0 bg-[#1a1a1aed] text-[#00D2D4]">
            <RiLoader4Line className="animate-spin text-9xl" />
            <div>Loading...</div>
          </div>
        </div>
      );
    }

    return <WrappedComponent {...props} />;
  };
};

export default AuthGuard;
