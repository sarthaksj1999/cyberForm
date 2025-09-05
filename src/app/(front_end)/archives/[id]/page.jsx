"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/app/utils/config/axiosInstance";
import Report2 from "@/app/_comonents/ui/Report2";
import { RiLoader4Line } from "react-icons/ri";

const ReportDetailPage = () => {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [reviewData, setReviewData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!id) return;

    const fetchReport = async () => {
      try {
        const res = await api.get("/get/single-report", {
          params: { id },
        });
        if (res.data.success) {
          setReport(res.data.data.report);
          const reviewData = {
            businessQuestions: res.data.data.businessQuestions.businessQuestions,
            assessmentData: res.data.data.assessmentt?.assessmentData || {assessmentType : "None"},
            securityQuestions: res.data.data.securityQuestions.securityQuestions
          };
          setReviewData(reviewData);
          console.log('data')
          console.log(reviewData);
          console.log(res.data.data);
        } else {
          setError(res.data.error || "Failed to fetch report");
        }
      } catch (err) {
        setError(err.response?.data?.error || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [id]);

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

  if (!report) {
    return <div className="text-center mt-10">Report not found.</div>;
  }

  return <Report2 reportData={report} reviewData={reviewData} archive={true}/>;
};

export default ReportDetailPage; 