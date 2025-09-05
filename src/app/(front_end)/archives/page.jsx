"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/app/utils/config/axiosInstance";
import { RiLoader4Line } from "react-icons/ri";

const ArchivesPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await api.get("/get/user-reports");
        if (res.data.success) {
          setReports(res.data.data);
        } else {
          setError(res.data.message || "Failed to fetch reports");
        }
      } catch (err) {
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString();

  if (loading) {
    return <div className="  w-full fixed z-9 h-full flex justify-center flex-col items-center top-0 left-0 bg-[#1a1a1aed] text-[#fff]">
    <RiLoader4Line className="animate-spin text-9xl" />
  </div>
  }

  if (error) {
    return (
      <div className="text-center mt-10 text-red-600 font-semibold">
        {error}
      </div>
    );
  }

  if (reports.length === 0) {
    return <div className="text-center mt-10">No reports found.</div>;
  }

  return (
    <div className="max-w-4xl min-h-[80vh] flex flex-col justify-center mx-auto p-6">
      <h1 className="text-3xl cambon mb-6 text-center text-[#111827]">
        Assessment Archive
      </h1>
      <ul className="space-y-4">
        {reports.map((rep, index) => (
          <li
            key={rep.uniqueId}
            className="p-4 bg-white rounded-md shadow flex flex-col sm:flex-row sm:items-center justify-between border border-gray-200"
          >
            <span className="text-lg font-medium text-[#272727] mb-2 sm:mb-0">
              Report {index + 1} — {formatDate(rep.createdAt)}
            </span>
            <Link
              href={`/archives/${rep.uniqueId}`}
              className="text-[#054742] underline hover:text-[#525252] transition-colors"
            >
              View Details
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ArchivesPage; 