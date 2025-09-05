"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import { Pie, Line, Bar } from "react-chartjs-2";
import {
  Chart,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler,
} from "chart.js";
import {
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  ChartColumnDecreasing,
  Download,
  FileText,
  BarChart2,
  ShieldCheck,
  AlertTriangle,
  DollarSign,
  IndianRupee,
  Users,
  Globe,
  MapPin,
  Building,
  TrendingUp,
  Factory,
  Calendar,
  Clock,
  MoveDown,
  MoveRight,
  Clock1,
  Percent,
  Handshake,
  Check,
  Info,
  Loader2,
  MoveUp,
  ArrowDown,
} from "lucide-react";

import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";
import Progress from "./Progress";
import Review from "@/app/(front_end)/submit-form/Review";
import ReviewPrint from "@/app/(front_end)/submit-form/ReviewPrint";
import CircularStatus from "./CircularStatus";
Chart.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler
);

const industries = {
  52: "Finance and insurance",
  62: "Health care and social assistance",
  11: "Agriculture, forestry, fishing and hunting",
  21: "Mining, quarrying, and oil and gas extraction",
  22: "Utilities",
  23: "Construction",
  "31-33": "Manufacturing",
  42: "Wholesale trade",
  "44-45": "Retail trade",
  "48-49": "Transportation and warehousing",
  51: "Information",
  53: "Real estate and rental and leasing",
  54: "Professional, scientific, and technical services",
  55: "Management of companies and enterprises",
  56: "Administrative and support and waste management and remediation services",
  61: "Educational services",
  71: "Arts, entertainment, and recreation",
  72: "Accommodation and food services",
  81: "Other services (except public administration)",
  92: "Public administration",
};

const tooltipforprivacy = {
  FTC: "Federal Trade Commission",
  SEC: "Securities and Exchange Commission",
  HIPAA: "Health Insurance Portability And Accountability Act",
  OCC: "Office of the Comptroller of the Currency",
  CCPA: "California Consumer Privacy Act",
  BIPA: "Biometric Information Privacy Act",
  GDPR: "General Data Protection Regulation",
  "UK ICO": "United Kingdom Information Commissioner's Office",
  "OPC CA": "Office of the Privacy Commissioner of canada",
  "NYDFS Part 500": "New York Department of Financial Services",
  None: "Select this only if none of the above regulations apply to your company.",
};

const Report2 = ({
  reportData = { sampleReport },
  reviewData = {},
  archive = false,
}) => {
  const [showBusinessDetails, setShowBusinessDetails] = useState(false);
  const [showIncidentDetails, setShowIncidentDetails] = useState(false);
  const [showRegulatoryDetails, setShowRegulatoryDetails] = useState(false);
  const [grade, setGrade] = useState("");
  const [currentPage, setCurrentPage] = useState(0);
  const vulnerabilitiesPerPage = 10;
  const currencySymbol =
    reviewData?.businessQuestions?.country == "India" ? "₹" : "$";
  const [domainReports, setDomainReports] = useState([]);
  const [domainReportsLoading, setDomainReportsLoading] = useState(false);

  // Tooltip state management
  const [openTooltip, setOpenTooltip] = useState(null);
  const tooltipRefs = useRef({});

  // PDF generation loading state
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  console.log("reportData for circular", reportData);
  console.log("reviewdata", reviewData);

  const ratingCategories = [
    "U",
    "C-",
    "C",
    "C+",
    "B-",
    "B",
    "B+",
    "A-",
    "A",
    "A+",
  ];

  // Derived chart data from domainReports
  const { chartLabels, ratingSeries, likelihoodSeries, coverageSeries } =
    useMemo(() => {
      if (!Array.isArray(domainReports) || domainReports.length === 0) {
        return {
          chartLabels: [],
          ratingSeries: [],
          likelihoodSeries: [],
          coverageSeries: [],
        };
      }
      // Normalize and sort by date asc
      const parsed = domainReports
        .map((r) => {
          const dt = r.date ? new Date(r.date) : null;
          return dt ? { ...r, _date: dt } : null;
        })
        .filter(Boolean)
        .sort((a, b) => a._date - b._date);

      // Reduce to one record per month (latest within that month)
      const monthMap = new Map(); // key: YYYY-MM, value: record
      for (const rec of parsed) {
        const key = `${rec._date.getFullYear()}-${String(
          rec._date.getMonth() + 1
        ).padStart(2, "0")}`;
        const existing = monthMap.get(key);
        if (!existing || existing._date < rec._date) {
          monthMap.set(key, rec);
        }
      }

      const uniqueMonths = Array.from(monthMap.keys()).sort();
      if (uniqueMonths.length === 0) {
        return {
          chartLabels: [],
          ratingSeries: [],
          likelihoodSeries: [],
          coverageSeries: [],
        };
      }

      // Pick up to 5 representative months: first, middle three, last (spread evenly)
      const n = uniqueMonths.length;
      let pickedIdxs = [];
      if (n <= 5) {
        pickedIdxs = Array.from({ length: n }, (_, i) => i);
      } else {
        const last = n - 1;
        const mid1 = Math.round((last * 1) / 4);
        const mid2 = Math.round((last * 2) / 4);
        const mid3 = Math.round((last * 3) / 4);
        pickedIdxs = [0, mid1, mid2, mid3, last];
        // Ensure uniqueness and sort
        pickedIdxs = Array.from(new Set(pickedIdxs)).sort((a, b) => a - b);
        // If due to rounding we got < 5 and n is large, fill in around midpoints
        while (
          pickedIdxs.length < 5 &&
          pickedIdxs[pickedIdxs.length - 1] < last
        ) {
          const candidate = pickedIdxs[pickedIdxs.length - 1] + 1;
          if (!pickedIdxs.includes(candidate)) pickedIdxs.push(candidate);
        }
        pickedIdxs = pickedIdxs.slice(0, 5);
      }

      const pickedMonths = pickedIdxs.map((i) => uniqueMonths[i]);
      const pickedRecords = pickedMonths.map((m) => monthMap.get(m));

      const labels = pickedRecords.map((r) =>
        r._date.toLocaleString("en-US", { month: "short", year: "numeric" })
      );
      const ratings = pickedRecords.map((r) =>
        ratingCategories.indexOf(r.rating)
      );
      const likelihoods = pickedRecords.map((r) => {
        const raw = r.new_estimated_total_loss ?? null;
        if (raw == null) return null;
        const num =
          typeof raw === "string"
            ? Number(String(raw).replace(/[$,₹]/g, ""))
            : Number(raw);
        return Number.isFinite(num) ? num : null;
      });
      const coverages = pickedRecords.map((r) => {
        const val = r.total_loss_with_coverage ?? null;
        if (val == null) return null;
        const num =
          typeof val === "string"
            ? Number(String(val).replace(/[$,₹]/g, ""))
            : Number(val);
        return Number.isFinite(num) ? num : null;
      });

      return {
        chartLabels: labels,
        ratingSeries: ratings,
        likelihoodSeries: likelihoods,
        coverageSeries: coverages,
      };
    }, [domainReports]);

  // Chart options
  const ratingChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          suggestedMin: 0,
          suggestedMax: ratingCategories.length - 1,
          ticks: {
            stepSize: 1,
            callback: (value) => ratingCategories[value] ?? value,
          },
        },
      },
    }),
    []
  );

  const moneyFormatter = useMemo(
    () =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: currencySymbol === "₹" ? "INR" : "USD",
        maximumFractionDigits: 0,
      }),
    [currencySymbol]
  );

  const likelihoodChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          ticks: {
            callback: (value) => moneyFormatter.format(value),
          },
        },
      },
    }),
    [moneyFormatter]
  );

  const coverageChartOptions = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          ticks: {
            callback: (value) => moneyFormatter.format(value),
          },
        },
      },
    }),
    [moneyFormatter]
  );

  const ratingChartData = useMemo(
    () => ({
      labels: chartLabels,
      datasets: [
        {
          label: "",
          data: ratingSeries,
          borderColor: "#3B82F6",
          backgroundColor: "#3B82F6",
          tension: 0.3,
          pointRadius: 4,
        },
      ],
    }),
    [chartLabels, ratingSeries]
  );

  const likelihoodChartData = useMemo(
    () => ({
      labels: chartLabels,
      datasets: [
        {
          label: "",
          data: likelihoodSeries,
          borderColor: "#3B82F6",
          backgroundColor: "#3B82F61C",
          fill: true,
          tension: 0.35,
          pointRadius: 3,
        },
      ],
    }),
    [chartLabels, likelihoodSeries]
  );

  const coverageChartData = useMemo(
    () => ({
      labels: chartLabels,
      datasets: [
        {
          label: "",
          data: coverageSeries,
          backgroundColor: "#3B82F6",
          borderColor: "#3B82F6",
        },
      ],
    }),
    [chartLabels, coverageSeries]
  );

  const ispci =
    reviewData?.businessQuestions?.["Payment Card Information (PCI)"]?.records >
    0;
  const isphi =
    reviewData?.businessQuestions?.["Protected Health Information (PHI)"]
      ?.records > 0;
  const ispii =
    reviewData?.businessQuestions?.["Personally Identifiable Information (PII)"]
      ?.records > 0;

  const pciRecord = Number(
    reviewData?.businessQuestions?.["Payment Card Information (PCI)"]
      ?.records || 0
  );
  const piiRecord = Number(
    reviewData?.businessQuestions?.["Personally Identifiable Information (PII)"]
      ?.records || 0
  );
  const phiRecord = Number(
    reviewData?.businessQuestions?.["Protected Health Information (PHI)"]
      ?.records || 0
  );
  const pciRecordExposed = Number(
    reviewData?.businessQuestions?.["Payment Card Information (PCI)"]
      ?.recordsExposed || 0
  );
  const piiRecordExposed = Number(
    reviewData?.businessQuestions?.["Personally Identifiable Information (PII)"]
      ?.recordsExposed || 0
  );
  const phiRecordExposed = Number(
    reviewData?.businessQuestions?.["Protected Health Information (PHI)"]
      ?.recordsExposed || 0
  );

  const businessInterruption = reportData["Business Interruption Loss"] || {};
  const businessSubcat = reportData["Business Interruption Loss SubCats"] || {};
  const incidentResponse = reportData["Incident Response Costs"] || {};
  const incidentSubcat = reportData["Incident Response Costs Subcat"] || {};
  const regulatoryFines = reportData["Privacy Liability Coverage"] || {};
  const regulatorySubcat =
    reportData["Privacy Liability Coverage Subcat"] || {};
  const totalLoss = reportData["Total"]?.total_loss || 0;

  // Check if pen test data exists
  const hasPenTest =
    reviewData?.assessmentData?.assessmentType === "PenTest" &&
    reviewData?.assessmentData?.vulnerabilityData &&
    reviewData?.assessmentData?.vulnerabilityData.length > 0;

  const penTestData = reviewData?.assessmentData?.vulnerabilityData || [];
  const penTestScore = reviewData?.assessmentData?.assessmentScore || 0;

  // Pagination calculations
  const totalPages = Math.ceil(penTestData.length / vulnerabilitiesPerPage);
  const startIndex = currentPage * vulnerabilitiesPerPage;
  const endIndex = startIndex + vulnerabilitiesPerPage;
  const currentVulnerabilities = penTestData.slice(startIndex, endIndex);

  const goToNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };



function formatRating(rating) {
  if (!rating) return "";

  if (rating.length === 2) {
    return rating; // keep full if length = 2
  } else if (rating.length > 2) {
    return rating.charAt(0); // take only first letter
  } else {
    return rating; // single letter
  }
}

  // Handle click outside to close tooltips
  useEffect(() => {
    function handleClickOutside(event) {
      // Check if click is outside all tooltip containers
      const clickedOutside = Object.values(tooltipRefs.current).every(
        (ref) => !ref || !ref.contains(event.target)
      );

      if (clickedOutside) {
        setOpenTooltip(null);
      }
    }

    if (openTooltip) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [openTooltip]);

  // Fetch previous reports by email domain
  useEffect(() => {
    const email = reviewData?.businessQuestions?.email;
    if (!email) return;
    let ignore = false;
    const fetchReports = async () => {
      try {
        setDomainReportsLoading(true);
        const res = await fetch(
          `/api/get/reports-by-domain?email=${encodeURIComponent(email)}`
        );
        const json = await res.json();
        if (!ignore && json?.success) {
          setDomainReports(Array.isArray(json.data) ? json.data : []);
        }
      } catch (e) {
        if (!ignore) setDomainReports([]);
      } finally {
        if (!ignore) setDomainReportsLoading(false);
      }
    };
    fetchReports();
    return () => {
      ignore = true;
    };
  }, [reviewData?.businessQuestions?.email]);

  const data = {
    labels: [
      "Business Interruption",
      "Incident Response",
      "Privacy Liability Coverage",
    ],
    datasets: [
      {
        data: [
          businessInterruption.loss || 0,
          incidentResponse.loss || 0,
          regulatoryFines.loss || 0,
        ],
        backgroundColor: ["#3B82F6", "#10B981", "#F59E0B"], // Blue, Green, Amber - theme friendly
      },
    ],
  };

  const commonChartOptions = (isPdf) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: !isPdf, // Only display legend for on-screen, not for PDF to save space
        position: "bottom",
        labels: {
          boxWidth: 10,
          boxHeight: 10,
          padding: 15,
          font: {
            size: isPdf ? 8 : 12, // smaller font for PDF
            family: "'Inter', sans-serif",
          },
          color: "#374151", // Dark gray for legend text
          generateLabels: (chart) => {
            const dataset = chart.data.datasets[0];
            const total = dataset.data.reduce((acc, val) => acc + val, 0);
            return chart.data.labels.map((label, i) => {
              const percentage =
                total > 0 ? ((dataset.data[i] / total) * 100).toFixed(1) : 0;
              return {
                text: `${label} (${percentage}%)`,
                fillStyle: dataset.backgroundColor[i],
                hidden: false,
                fontColor: "#374151",
              };
            });
          },
        },
      },
      tooltip: {
        enabled: !isPdf, // Disable tooltips for PDF
        backgroundColor: "#1F2937", // Dark background for tooltip
        bodyColor: "#F9FAFB", // Light text for tooltip body
        titleColor: "#F9FAFB", // Light text for tooltip title
        borderColor: "#374151",
        borderWidth: 1,
        padding: 10,
        displayColors: false,
        callbacks: {
          label: (tooltipItem) => {
            const datasetData = tooltipItem.dataset.data;
            const currentVal = datasetData[tooltipItem.dataIndex];
            const total = datasetData.reduce((acc, val) => acc + val, 0);
            const percentage =
              total > 0 ? ((currentVal / total) * 100).toFixed(1) : 0;
            return ` $${Number(currentVal).toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })} (${percentage}%)`;
          },
        },
      },
    },
  });

  const options = commonChartOptions(false);
  const optionsinpdf = commonChartOptions(true);

  const transformedRecommendations =
    reportData.recommendations?.recommendations?.map((item) => ({
      findings: item.findings,
      "Recommended Action": {
        Recommendation: item.recommendation || "",
        Example: item.example || "",
      },
      "If implemented, reduction of total loss": (() => {
        const loss = Math.ceil(
          Number(item.reduction_in_total_loss.replace(/[$,₹]/g, "")) || 0
        );
        const currencySymbol =
          reviewData?.businessQuestions?.country == "India" ? "₹" : "$";
        if (loss >= 1000000) {
          return `${currencySymbol}${(loss / 1000000).toFixed(
            loss % 1000000 === 0 ? 0 : 1
          )}M`;
        } else if (loss >= 1000) {
          return `${currencySymbol}${(loss / 1000).toFixed(
            loss % 1000 === 0 ? 0 : 1
          )}k`;
        } else {
          return `${currencySymbol}${loss.toLocaleString("en-US")}`;
        }
      })(),
      "If implemented, reduction in breach likelihood": `${parseFloat(
        item.likelihood_reduction_in_percentage.replace(/%/g, "")
      ).toFixed(1)}%`,
    })) || [];

  const reportRef = useRef();

  const generatePDF = () => {
    setIsGeneratingPDF(true); // Start loading
    setShowBusinessDetails(true);
    setShowIncidentDetails(true);
    setShowRegulatoryDetails(true);

    setTimeout(() => {
      if (reportRef.current) {
        // Force desktop layout for PDF generation
        const originalStyle = reportRef.current.style.cssText;
        reportRef.current.style.width = "1200px"; // Force desktop width
        reportRef.current.style.minWidth = "1200px";

        // Determine where to force page breaks (CyberSecurityInsights and review-display)
        const scale = 2; // Keep in sync with html2canvas scale
        const containerRect = reportRef.current.getBoundingClientRect();
        const forcedSelectors = ["#CyberSecurityInsights", "#review-display"];
        const forcedBreaksCss = forcedSelectors
          .map((selector) => {
            const el = reportRef.current.querySelector(selector);
            if (!el) return null;
            const rect = el.getBoundingClientRect();
            // Y offset within the container in CSS pixels
            return Math.max(0, rect.top - containerRect.top);
          })
          .filter((y) => y !== null)
          .sort((a, b) => a - b);

        html2canvas(reportRef.current, {
          scale, // Increase scale for better resolution
          useCORS: true, // If you have external images/fonts
        })
          .then((canvas) => {
            const imgData = canvas.toDataURL("image/png");
            const pdf = new jsPDF("p", "pt", "a4");
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const width = pdfWidth - 40; // 20pt margin on each side
            const pagePixelHeight = Math.floor(
              canvasWidth / (pdfWidth / pdfHeight)
            ); // Canvas pixels per PDF page

            // Convert forced breaks from CSS px to canvas px
            const forcedBreaks = forcedBreaksCss
              .map((yCss) => Math.round(yCss * scale))
              .filter((y) => y > 0 && y < canvasHeight);

            // Build breakpoints list: start, forced breaks, end
            const breakpoints = [0, ...forcedBreaks, canvasHeight];

            let isFirstPage = true;
            for (let i = 0; i < breakpoints.length - 1; i += 1) {
              let segmentStart = breakpoints[i];
              const segmentEnd = breakpoints[i + 1];

              while (segmentStart < segmentEnd) {
                const sliceHeight = Math.min(
                  pagePixelHeight,
                  segmentEnd - segmentStart
                );
                const pageCanvas = document.createElement("canvas");
                pageCanvas.width = canvasWidth;
                pageCanvas.height = sliceHeight;
                const ctx = pageCanvas.getContext("2d");
                ctx.drawImage(
                  canvas,
                  0,
                  segmentStart,
                  canvasWidth,
                  sliceHeight,
                  0,
                  0,
                  canvasWidth,
                  sliceHeight
                );
                const pageImgData = pageCanvas.toDataURL("image/png");

                const displayHeight = sliceHeight * (width / canvasWidth);
                if (!isFirstPage) {
                  pdf.addPage();
                }
                pdf.addImage(pageImgData, "PNG", 20, 20, width, displayHeight);
                isFirstPage = false;

                segmentStart += sliceHeight;
              }
            }

            pdf.save(`${reportData.company_name || "Company"}_CyberReport.pdf`);

            // Restore original styles
            reportRef.current.style.cssText = originalStyle;
            setIsGeneratingPDF(false); // End loading
          })
          .catch((error) => {
            console.error("Error generating PDF:", error);
            setIsGeneratingPDF(false); // End loading on error
          });
      } else {
        console.error("Report reference is missing!");
        setIsGeneratingPDF(false); // End loading
      }
    }, 100); // Ensure UI updates are rendered
  };
  console.log(reviewData);

  return (
    <div className="max-w-7xl p-5 mx-auto">
      <div className="relative overflow-hidden">
        <div
          ref={reportRef}
          id="report-pdf-content"
          className=" top-[999999px] left-[999999px] absolute"
        >
          {/* PDF content */}
          <div className="bg-white p-4 md:p-8 rounded-lg shadow-xl border border-gray-200 text-[#374151]">
            {/* Header Section */}
            <div className="mb-8 flex flex-row justify-between items-center">
              <div>
                <h1
                  className="text-4xl font-bold text-[#111827]"
                  style={{ fontSize: "2.25rem" }}
                >
                  Cyber Insurability Report
                </h1>
                <p className="text-lg text-gray-500">
                  Comprehesive cyber insurability assesment for{" "}
                  {reportData.company_name || "Company Name"}
                </p>
                <div className="flex gap-5 flex-row mb-2">
                  <div className="text-lg text-gray-500 font-medium flex items-center line-clamp-1">
                    <Calendar size={18} className="mr-1" />
                    <p className="mt-2">
                      Generated on{" "}
                      {reportData.createdAt
                        ? new Date(reportData.createdAt).toLocaleDateString(
                            "en-US",
                            { year: "numeric", month: "long", day: "numeric" }
                          )
                        : new Date().toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                    </p>
                  </div>
                  <div className="text-lg text-gray-500 font-medium flex items-center line-clamp-1">
                    <Clock size={18} className="mr-1" />
                    <p className="mt-2">
                      Valid Until:{" "}
                      {reportData.createdAt
                        ? new Date(
                            new Date(reportData.createdAt).setMonth(
                              new Date(reportData.createdAt).getMonth() + 6
                            )
                          ).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : new Date(
                            new Date().setMonth(new Date().getMonth() + 6)
                          ).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex justify-end mb-6 px-4 md:px-0">
                <button
                  onClick={generatePDF}
                  disabled={isGeneratingPDF}
                  className={`hidden cursor-pointer items-center gap-2 px-6 py-3 text-white text-lg font-medium rounded-lg transition-colors duration-300 shadow-md ${
                    isGeneratingPDF
                      ? "bg-blue-400 cursor-not-allowed"
                      : "bg-blue-500 hover:bg-blue-600"
                  }`}
                >
                  {isGeneratingPDF ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <Download size={20} />
                      Download PDF
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Main Info Card */}
            <div className="bg-[#f9fafb] p-6 rounded-lg shadow-md border border-gray-200 mb-8">
              <div className="flex flex-row justify-between items-start gap-6">
                {/* Left Column: Company Details & Key Metrics */}
                <div className="w-1/2">
                  <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                    {reportData.company_name || "Company Name"}
                  </h2>
                  <div className="flex flex-row gap-0 md:gap-10">
                    <div className="w-1/2">
                      <div className="mt-5">
                        <p className="text-gray-500 mb-1 text-lg font-medium">
                          Location
                        </p>
                        <p className="font-medium text-lg  text-[#111827]">
                          {reviewData?.businessQuestions?.region || "Region"},{" "}
                          {reviewData?.businessQuestions?.country || "Country"}
                        </p>
                      </div>
                      <div className="mt-5">
                        <p className="text-gray-500 mb-1 text-lg font-medium">
                          Employee Count
                        </p>
                        <p className="font-medium text-[#111827] text-lg">
                          {reviewData?.businessQuestions?.employeeCount ||
                            "N/A"}{" "}
                          Employees
                        </p>
                      </div>
                      <div className="mt-5">
                        <p className="text-gray-500 mb-1 text-lg font-medium">
                          Industry [ NAICS Code ]
                        </p>
                        <p className="font-medium text-[#111827] text-lg">
                          {industries[
                            reviewData?.businessQuestions?.primaryIndustry
                          ] || "N/A"}{" "}
                          (
                          {reviewData?.businessQuestions?.primaryIndustry ||
                            "N/A"}
                          )
                        </p>
                      </div>
                    </div>
                    <div className="w-1/2">
                      <div className="mt-5">
                        <p className="text-gray-500 mb-1 text-lg font-medium">
                          Annual Revenue
                        </p>
                        <p className="font-medium text-lg  text-[#111827]">
                          {reviewData?.businessQuestions?.annualRevenue
                            ? (() => {
                                const cleanRevenue =
                                  reviewData.businessQuestions.annualRevenue.replace(
                                    /,/g,
                                    ""
                                  );
                                return `${currencySymbol}${
                                  Number(cleanRevenue) >= 1000000
                                    ? (Number(cleanRevenue) / 1000000).toFixed(
                                        Number(cleanRevenue) % 1000000 === 0
                                          ? 0
                                          : 1
                                      ) + "M"
                                    : Number(cleanRevenue) >= 1000
                                    ? (Number(cleanRevenue) / 1000).toFixed(
                                        Number(cleanRevenue) % 1000 === 0
                                          ? 0
                                          : 1
                                      ) + "k"
                                    : Number(cleanRevenue).toLocaleString(
                                        "en-US"
                                      )
                                }`;
                              })()
                            : "N/A"}
                        </p>
                      </div>
                      <div className="mt-5">
                        <p className="text-gray-500 mb-1 text-lg font-medium">
                          Applicable Regulations
                        </p>
                        <p className="font-medium text-[#111827] text-lg">
                          {Array.isArray(
                            reviewData?.businessQuestions?.regulations
                          ) &&
                          reviewData.businessQuestions.regulations.length > 0
                            ? reviewData.businessQuestions.regulations.map(
                                (reg, idx) => (
                                  <span key={idx}>
                                    {reg}
                                    {idx <
                                    reviewData.businessQuestions.regulations
                                      .length -
                                      1
                                      ? ", "
                                      : ""}
                                  </span>
                                )
                              )
                            : "N/A"}
                        </p>
                      </div>
                      {reviewData?.businessQuestions.hasInsurance != "No" && (
                        <div className="mt-5">
                          <p className="text-gray-500 mb-1 text-lg font-medium">
                            Insurance Provider
                          </p>
                          <p className="font-medium text-[#111827] text-lg">
                            {reviewData?.businessQuestions?.insuranceCarrier ||
                              "N/A"}
                          </p>
                        </div>
                      )}
                      <div className="mt-5">
                        <p className="text-gray-500 mb-1 text-lg font-medium">
                          Business Email
                        </p>
                        <p className="font-medium text-[#111827] text-lg">
                          {reviewData?.businessQuestions.email || "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-1/2 ">
                  <div className="flex flex-row gap-10">
                    <div className="w-1/2">
                      <h2 className="text-2xl text-center font-semibold text-[#111827] mb-1">
                        LEXI Rating
                      </h2>
                      <p className="text-center">with confidence</p>
                      <div className="mt-10 relative flex justify-center">
                        {/* <div className="relative">
                      <svg width="200" height="100" viewBox="0 0 200 120" className="absolute top-[5%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <path
                          d="M 20 100 A 80 80 0 0 1 180 100"
                          stroke="#111827"
                          strokeWidth="3"
                          fill="none"
                        />
                      </svg> */}
                        <CircularStatus
                        status={reportData.confidence_rating}
                        data={formatRating(reportData.Rating)|| ""}
                      />
                        {/* <p className="text-8xl text-center font-semibold text-[#111827] relative z-10">
                          {reportData.Rating}
                        </p> */}
                        {/* </div> */}
                      </div>
                    </div>
                    <div className="w-1/2">
                      <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                        Industry Benchmark
                      </h2>
                      
                    <div className="mt-16.5 flex justify-center">
                      <CircularStatus
                        status={reportData.confidence_rating}
                        data={
                          reportData.industry_benchmark ||
                          formatRating(reportData.Rating)
                          
                        }
                      />
                    </div>
                    </div>
                  </div>
                  <p className="text-center mt-10 text-lg text-gray-500">
                    {(() => {
                      const ratings = ["U", "B-", "B", "B+", "A-", "A", "A+"];
                      const currentRatingIndex = ratings.indexOf(
                        reportData.Rating
                      );
                      const benchmarkRatingIndex = ratings.indexOf(
                        reportData.industry_benchmark
                      );

                      if (
                        currentRatingIndex === -1 ||
                        benchmarkRatingIndex === -1
                      ) {
                        return "Rating comparison unavailable";
                      }

                      if (currentRatingIndex > benchmarkRatingIndex) {
                        return "You are Performing above industry average";
                      } else if (currentRatingIndex < benchmarkRatingIndex) {
                        return "You are Performing below industry average";
                      } else {
                        return "You are Performing at industry average";
                      }
                    })()}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#f9fafb] p-6 rounded-lg shadow-md border border-gray-200 mb-8">
              <div className="flex flex-row justify-between items-start gap-6">
                <div className="w-1/2">
                  <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                    Cyber Insurability Details
                  </h2>
                  <div className="flex flex-row gap-10 mt-5">
                    <div className="flex flex-row gap-2">
                      <div className="flex gap-2">
                        <AlertTriangle size={20} className="text-red-600" />
                      </div>
                      <div>
                        <p className="text-lg font-medium text-[#111827]">
                          Current Breach Likelihood
                        </p>
                        <p className="text-2xl font-semibold text-red-600">
                          {reportData.P_value?.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-row gap-2">
                      <div className="flex  gap-2">
                        {reviewData?.businessQuestions?.country == "India" ? (
                          <IndianRupee size={20} className="text-red-600" />
                        ) : (
                          <DollarSign size={20} className="text-red-600" />
                        )}
                      </div>
                      <div>
                        <p className="text-lg font-medium text-[#111827]">
                          Corresponding Financial Loss Estimate
                        </p>
                        <p className="text-2xl font-semibold text-red-600">
                          {(() => {
                            const loss = Math.ceil(
                              reportData.Total?.total_loss || 0
                            );
                            if (loss >= 1000000) {
                              return `${currencySymbol}${(
                                loss / 1000000
                              ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                            } else if (loss >= 1000) {
                              return `${currencySymbol}${(loss / 1000).toFixed(
                                loss % 1000 === 0 ? 0 : 1
                              )}k`;
                            } else {
                              return `${currencySymbol}${loss.toLocaleString(
                                "en-US"
                              )}`;
                            }
                          })()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-2/3 ">
                  {chartLabels.length > 0 && (
                    <div className="mt-6 space-y-6 flex flex-row gap-4">
                      <div className="h-[100%] w-7/22 bg-white rounded-lg border border-gray-200 p-3">
                        <p className="text-sm font-medium text-gray-700 mb-2">
                          LEXI Rating Changes over [ period of time ]
                        </p>
                        <div className="h-[180px]">
                          <Line
                            data={ratingChartData}
                            options={ratingChartOptions}
                          />
                        </div>
                      </div>
                      <div className="h-[100%] w-7/22 bg-white rounded-lg border border-gray-200 p-3">
                        <p className="text-sm font-medium text-gray-700 mb-2">
                          Breach Likelihood Estimate over [ period of time ]
                        </p>
                        <div className="h-[180px]">
                          <Line
                            data={likelihoodChartData}
                            options={likelihoodChartOptions}
                          />
                        </div>
                      </div>
                      <div className="h-[100%] w-7/22 bg-white rounded-lg border border-gray-200 p-3">
                        <p className="text-sm font-medium text-gray-700 mb-2">
                          Corresponding Financial Loss Estimate over [ period of
                          time ]
                        </p>
                        <div className="h-[180px]">
                          <Bar
                            data={coverageChartData}
                            options={coverageChartOptions}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-[#f9fafb] p-6 rounded-lg shadow-md border border-gray-200 mb-8">
              <div className="">
                <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                  Financial Loss Estimate Breakdown
                </h2>
                <div className="flex flex-row gap-5 mt-5">
                  <div className="w-1/4 flex flex-col justify-between gap-15 border border-gray-200 rounded-lg p-2">
                    <div>
                      <p className="text-lg flex font-medium text-[#111827]">
                        <Building size={20} className="mr-1 text-[#3582f0]" />
                        Business Interruption
                      </p>
                      <div className="mt-5  border-l-4 pl-2 border-[#3582f0] text-2xl font-semibold text-[#3582f0]">
                        <p>
                          {reportData["Business Interruption Loss"]?.loss
                            ? `${currencySymbol}${
                                Number(
                                  reportData["Business Interruption Loss"].loss
                                ) >= 1000000
                                  ? (
                                      Number(
                                        reportData["Business Interruption Loss"]
                                          .loss
                                      ) / 1000000
                                    ).toFixed(
                                      Number(
                                        reportData["Business Interruption Loss"]
                                          .loss
                                      ) %
                                        1000000 ===
                                        0
                                        ? 0
                                        : 1
                                    ) + "M"
                                  : Number(
                                      reportData["Business Interruption Loss"]
                                        .loss
                                    ) >= 1000
                                  ? (
                                      Number(
                                        reportData["Business Interruption Loss"]
                                          .loss
                                      ) / 1000
                                    ).toFixed(
                                      Number(
                                        reportData["Business Interruption Loss"]
                                          .loss
                                      ) %
                                        1000 ===
                                        0
                                        ? 0
                                        : 1
                                    ) + "k"
                                  : Number(
                                      reportData["Business Interruption Loss"]
                                        .loss
                                    ).toLocaleString("en-US")
                              }`
                            : "0"}
                        </p>
                        <p className="text-gray-500 text-lg font-medium">
                          Estimated Loss{" "}
                        </p>
                      </div>
                      <div className="mt-5">
                        {reportData["Business Interruption Loss Subcat"] && (
                          <div className="mt-2">
                            {Object.entries(
                              reportData["Business Interruption Loss Subcat"]
                            ).map(([key, value]) => (
                              <div
                                key={key}
                                className="flex justify-between text-base text-gray-700 mb-1"
                              >
                                <span className="font-medium">{key}:</span>
                                <span className="ml-2">
                                  {value
                                    ? `${currencySymbol}${
                                        Number(value) >= 1000000
                                          ? (Number(value) / 1000000).toFixed(
                                              Number(value) % 1000000 === 0
                                                ? 0
                                                : 1
                                            ) + "M"
                                          : Number(value) >= 1000
                                          ? (Number(value) / 1000).toFixed(
                                              Number(value) % 1000 === 0 ? 0 : 1
                                            ) + "k"
                                          : Number(value).toLocaleString(
                                              "en-US"
                                            )
                                      }`
                                    : "0"}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-[#c13b0714] rounded-lg p-4">
                      <div className="flex flex-row justify-between gap-2">
                        <p>
                          {reportData["Business Interruption Loss"]
                            ?.deductible === 0
                            ? "Requested"
                            : "Current"}{" "}
                          Coverage:{" "}
                        </p>
                        <p>
                          {" "}
                          {(() => {
                            const cov = Math.ceil(
                              Number(
                                reportData["Business Interruption Loss"]
                                  ?.existing_coverage ||
                                  reportData["Business Interruption Loss"]
                                    ?.coverage
                              ) || 0
                            );
                            if (cov >= 1000000) {
                              return `${currencySymbol}${(
                                cov / 1000000
                              ).toFixed(cov % 1000000 === 0 ? 0 : 1)}M`;
                            } else if (cov >= 1000) {
                              return `${currencySymbol}${(cov / 1000).toFixed(
                                cov % 1000 === 0 ? 0 : 1
                              )}k`;
                            } else {
                              return `${currencySymbol}${cov.toLocaleString(
                                "en-US"
                              )}`;
                            }
                          })()}
                        </p>
                      </div>
                      <div className="font-semibold flex flex-row justify-between gap-2">
                        <p>Insurance Coverage Gap: </p>
                        <p className="flex flex-col justify-end">
                          {" "}
                          {(() => {
                            const cov = Math.ceil(
                              Number(
                                reportData["Business Interruption Loss"]
                                  ?.coverage_gap ||
                                  reportData["Business Interruption Loss"]
                                    ?.coverage_gap
                              ) || 0
                            );
                            if (cov >= 1000000) {
                              return `${currencySymbol}${(
                                cov / 1000000
                              ).toFixed(cov % 1000000 === 0 ? 0 : 1)}M`;
                            } else if (cov >= 1000) {
                              return `${currencySymbol}${(cov / 1000).toFixed(
                                cov % 1000 === 0 ? 0 : 1
                              )}k`;
                            } else {
                              return `${currencySymbol}${cov.toLocaleString(
                                "en-US"
                              )}`;
                            }
                          })()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-1/4 flex flex-col justify-between gap-15 border border-gray-200 rounded-lg p-2">
                    <div>
                      <p className="text-lg flex font-medium text-[#111827]">
                        <ShieldCheck
                          size={20}
                          className="mr-1 text-[#9231e4]"
                        />
                        Incident Response
                      </p>
                      <div className="mt-5  border-l-4 pl-2 border-[#9231e4] text-2xl font-semibold text-[#9231e4]">
                        <p>
                          {reportData["Incident Response Costs"]?.loss
                            ? `${currencySymbol}${
                                Number(
                                  reportData["Incident Response Costs"].loss
                                ) >= 1000000
                                  ? (
                                      Number(
                                        reportData["Incident Response Costs"]
                                          .loss
                                      ) / 1000000
                                    ).toFixed(
                                      Number(
                                        reportData["Incident Response Costs"]
                                          .loss
                                      ) %
                                        1000000 ===
                                        0
                                        ? 0
                                        : 1
                                    ) + "M"
                                  : Number(
                                      reportData["Incident Response Costs"].loss
                                    ) >= 1000
                                  ? (
                                      Number(
                                        reportData["Incident Response Costs"]
                                          .loss
                                      ) / 1000
                                    ).toFixed(
                                      Number(
                                        reportData["Incident Response Costs"]
                                          .loss
                                      ) %
                                        1000 ===
                                        0
                                        ? 0
                                        : 1
                                    ) + "k"
                                  : Number(
                                      reportData["Incident Response Costs"].loss
                                    ).toLocaleString("en-US")
                              }`
                            : "0"}
                        </p>
                        <p className="text-gray-500 text-lg font-medium">
                          Estimated Loss{" "}
                        </p>
                      </div>
                      <div className="mt-5">
                        {reportData["Incident Response Costs Subcat"] && (
                          <div className="mt-2">
                            {Object.entries(
                              reportData["Incident Response Costs Subcat"]
                            ).map(([key, value]) => (
                              <div
                                key={key}
                                className="flex justify-between text-base text-gray-700 mb-1"
                              >
                                <span className="font-medium">{key}:</span>
                                <span className="ml-2">
                                  {value
                                    ? `${currencySymbol}${
                                        Number(value) >= 1000000
                                          ? (Number(value) / 1000000).toFixed(
                                              Number(value) % 1000000 === 0
                                                ? 0
                                                : 1
                                            ) + "M"
                                          : Number(value) >= 1000
                                          ? (Number(value) / 1000).toFixed(
                                              Number(value) % 1000 === 0 ? 0 : 1
                                            ) + "k"
                                          : Number(value).toLocaleString(
                                              "en-US"
                                            )
                                      }`
                                    : "0"}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-[#c13b0714] rounded-lg p-4">
                      <div className="flex flex-row justify-between gap-2">
                        <p>
                          {reportData["Incident Response Costs"]?.deductible ===
                          0
                            ? "Requested"
                            : "Current"}{" "}
                          Coverage:{" "}
                        </p>
                        <p>
                          {" "}
                          {(() => {
                            const cov = Math.ceil(
                              Number(
                                reportData["Incident Response Costs"]
                                  ?.existing_coverage ||
                                  reportData["Incident Response Costs"]
                                    ?.coverage
                              ) || 0
                            );
                            if (cov >= 1000000) {
                              return `${currencySymbol}${(
                                cov / 1000000
                              ).toFixed(cov % 1000000 === 0 ? 0 : 1)}M`;
                            } else if (cov >= 1000) {
                              return `${currencySymbol}${(cov / 1000).toFixed(
                                cov % 1000 === 0 ? 0 : 1
                              )}k`;
                            } else {
                              return `${currencySymbol}${cov.toLocaleString(
                                "en-US"
                              )}`;
                            }
                          })()}
                        </p>
                      </div>
                      <div className="font-semibold flex flex-row justify-between gap-2">
                        <p>Insurance Coverage Gap: </p>
                        <p className="flex flex-col justify-end">
                          {" "}
                          {(() => {
                            const cov = Math.ceil(
                              Number(
                                reportData["Incident Response Costs"]
                                  ?.coverage_gap ||
                                  reportData["Incident Response Costs"]
                                    ?.coverage_gap
                              ) || 0
                            );
                            if (cov >= 1000000) {
                              return `${currencySymbol}${(
                                cov / 1000000
                              ).toFixed(cov % 1000000 === 0 ? 0 : 1)}M`;
                            } else if (cov >= 1000) {
                              return `${currencySymbol}${(cov / 1000).toFixed(
                                cov % 1000 === 0 ? 0 : 1
                              )}k`;
                            } else {
                              return `${currencySymbol}${cov.toLocaleString(
                                "en-US"
                              )}`;
                            }
                          })()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-1/4 flex flex-col justify-between gap-15 border border-gray-200 rounded-lg p-2">
                    <div>
                      <p className="text-lg flex font-medium text-[#111827]">
                        <ShieldCheck
                          size={20}
                          className="mr-1 text-[#06b2d1]"
                        />
                        Privacy Liability
                      </p>
                      <div className="mt-5  border-l-4 pl-2 border-[#9231e4] text-2xl font-semibold text-[#9231e4]">
                        <p>
                          {reportData["Privacy Liability Coverage"]?.loss
                            ? `${currencySymbol}${
                                Number(
                                  reportData["Privacy Liability Coverage"].loss
                                ) >= 1000000
                                  ? (
                                      Number(
                                        reportData["Privacy Liability Coverage"]
                                          .loss
                                      ) / 1000000
                                    ).toFixed(
                                      Number(
                                        reportData["Privacy Liability Coverage"]
                                          .loss
                                      ) %
                                        1000000 ===
                                        0
                                        ? 0
                                        : 1
                                    ) + "M"
                                  : Number(
                                      reportData["Privacy Liability Coverage"]
                                        .loss
                                    ) >= 1000
                                  ? (
                                      Number(
                                        reportData["Privacy Liability Coverage"]
                                          .loss
                                      ) / 1000
                                    ).toFixed(
                                      Number(
                                        reportData["Privacy Liability Coverage"]
                                          .loss
                                      ) %
                                        1000 ===
                                        0
                                        ? 0
                                        : 1
                                    ) + "k"
                                  : Number(
                                      reportData["Privacy Liability Coverage"]
                                        .loss
                                    ).toLocaleString("en-US")
                              }`
                            : "0"}
                        </p>
                        <p className="text-gray-500 text-lg font-medium">
                          Estimated Loss{" "}
                        </p>
                      </div>
                      <div className="mt-5">
                        {reportData["Privacy Liability Coverage Subcat"] && (
                          <div className="mt-2">
                            {Object.entries(
                              reportData["Privacy Liability Coverage Subcat"]
                            ).map(([key, value]) => (
                              <div
                                key={key}
                                className="flex justify-between text-base text-gray-700 mb-1"
                              >
                                <span className="font-medium">{key}:</span>
                                <span className="ml-2">
                                  {value
                                    ? `${currencySymbol}${
                                        Number(value) >= 1000000
                                          ? (Number(value) / 1000000).toFixed(
                                              Number(value) % 1000000 === 0
                                                ? 0
                                                : 1
                                            ) + "M"
                                          : Number(value) >= 1000
                                          ? (Number(value) / 1000).toFixed(
                                              Number(value) % 1000 === 0 ? 0 : 1
                                            ) + "k"
                                          : Number(value).toLocaleString(
                                              "en-US"
                                            )
                                      }`
                                    : "0"}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="w-full bg-[#c13b0714] rounded-lg p-4">
                      <div className="flex flex-row gap-2 justify-between">
                        <p>
                          {reportData["Privacy Liability Coverage"]
                            ?.deductible === 0
                            ? "Requested"
                            : "Current"}{" "}
                          Coverage:{" "}
                        </p>{" "}
                        <p>
                          {" "}
                          {(() => {
                            const cov = Math.ceil(
                              Number(
                                reportData["Privacy Liability Coverage"]
                                  ?.existing_coverage ||
                                  reportData["Privacy Liability Coverage"]
                                    ?.coverage
                              ) || 0
                            );
                            if (cov >= 1000000) {
                              return `${currencySymbol}${(
                                cov / 1000000
                              ).toFixed(cov % 1000000 === 0 ? 0 : 1)}M`;
                            } else if (cov >= 1000) {
                              return `${currencySymbol}${(cov / 1000).toFixed(
                                cov % 1000 === 0 ? 0 : 1
                              )}k`;
                            } else {
                              return `${currencySymbol}${cov.toLocaleString(
                                "en-US"
                              )}`;
                            }
                          })()}
                        </p>
                      </div>
                      <div className="font-semibold flex flex-row justify-between gap-2">
                        <p>Insurance Coverage Gap:</p>{" "}
                        <p className="flex flex-col justify-end">
                          {" "}
                          {(() => {
                            const cov = Math.ceil(
                              Number(
                                reportData["Privacy Liability Coverage"]
                                  ?.coverage_gap ||
                                  reportData["Privacy Liability Coverage"]
                                    ?.coverage_gap
                              ) || 0
                            );
                            if (cov >= 1000000) {
                              return `${currencySymbol}${(
                                cov / 1000000
                              ).toFixed(cov % 1000000 === 0 ? 0 : 1)}M`;
                            } else if (cov >= 1000) {
                              return `${currencySymbol}${(cov / 1000).toFixed(
                                cov % 1000 === 0 ? 0 : 1
                              )}k`;
                            } else {
                              return `${currencySymbol}${cov.toLocaleString(
                                "en-US"
                              )}`;
                            }
                          })()}{" "}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="w-1/4 flex flex-col justify-between gap-15 border border-gray-200 rounded-lg p-2">
                    <div>
                      {Object.entries(
                        reportData["Privacy Liability Coverage Subcat"]
                      ).map(([key, value]) => {
                        return (
                          <div key={key} className="grid grid-cols-2 mt-1">
                            <p className="text-[10px] font-medium">{key}</p>
                            <p className="text-[10px]">
                              {tooltipforprivacy[key]}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                    <div className="w-full bg-[#c13b0714] rounded-lg p-4 flex flex-col gap-1">
                      <div className="flex flex-row justify-between gap-2">
                        <p>Total Estimated Financial Loss: </p>
                        <p>
                          {" "}
                          {(() => {
                            const loss = Math.ceil(
                              reportData.Total?.total_loss || 0
                            );
                            if (loss >= 1000000) {
                              return `${currencySymbol}${(
                                loss / 1000000
                              ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                            } else if (loss >= 1000) {
                              return `${currencySymbol}${(loss / 1000).toFixed(
                                loss % 1000 === 0 ? 0 : 1
                              )}k`;
                            } else {
                              return `${currencySymbol}${loss.toLocaleString(
                                "en-US"
                              )}`;
                            }
                          })()}
                        </p>
                      </div>
                      <div className="flex flex-row gap-2 justify-between font-semibold">
                        <p className="">
                          Total Coverage Gap across the 3 categories:{" "}
                        </p>
                        <p className="flex flex-col justify-end">
                          {" "}
                          {(() => {
                            const loss = Math.ceil(
                              reportData.Total?.total_loss_with_coverage || 0
                            );
                            if (loss >= 1000000) {
                              return `${currencySymbol}${(
                                loss / 1000000
                              ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                            } else if (loss >= 1000) {
                              return `${currencySymbol}${(loss / 1000).toFixed(
                                loss % 1000 === 0 ? 0 : 1
                              )}k`;
                            } else {
                              return `${currencySymbol}${loss.toLocaleString(
                                "en-US"
                              )}`;
                            }
                          })()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-500 pt-4">
                  The Insurance Coverage Gap is the amount of additional
                  insurance needed to adequately protect yourself at your
                  currently estimated risk of getting breached materially.
                </p>
              </div>
            </div>

            <div
              className="bg-[#f9fafb] p-6 rounded-lg shadow-md border border-gray-200 mb-8"
              id="CyberSecurityInsights"
            >
              <div className="">
                <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                  Cybersecurity Guidance
                </h2>
                <div className="overflow-x-auto mt-5">
                  <table className="min-w-full divide-y divide-gray-200 border border-gray-200 text-sm">
                    <thead className="bg-gray-100">
                      <tr>
                        <th
                          scope="col"
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Vulnerability
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Recommendation
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          Estimated Breach Reduction
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-[10%]"
                        >
                          Savings
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {transformedRecommendations.map((item, rowIndex) => (
                        <tr
                          key={rowIndex}
                          className={rowIndex % 2 === 0 ? "" : "bg-gray-50"}
                        >
                          <td
                            style={{
                              border: "1px solid #d1d5db",
                              color: "#1f2937",
                              verticalAlign: "top",
                            }}
                            className="px-4 py-3"
                          >
                            {item.findings}
                          </td>
                          <td
                            style={{
                              border: "1px solid #d1d5db",
                              color: "#1f2937",
                              verticalAlign: "top",
                            }}
                            className="px-4 py-3"
                          >
                            <p className="font-semibold text-gray-800 mb-1">
                              {item["Recommended Action"].Recommendation}
                            </p>
                            {item["Recommended Action"].Example && (
                              <p className="text-xs text-gray-500">
                                E.g.: {item["Recommended Action"].Example}
                              </p>
                            )}
                          </td>
                          <td
                            style={{
                              border: "1px solid #d1d5db",
                              color: "#1f2937",
                              verticalAlign: "top",
                              textAlign: "right",
                            }}
                            className="px-4 py-3"
                          >
                            <MoveDown size={16} className="text-green-600" />
                            {
                              item[
                                "If implemented, reduction in breach likelihood"
                              ]
                            }
                          </td>
                          <td
                            style={{
                              border: "1px solid #d1d5db",
                              color: "#1f2937",
                              verticalAlign: "top",
                              textAlign: "right",
                            }}
                            className="px-4 py-3"
                          >
                            <MoveDown size={16} className="text-green-600" />
                            {item["If implemented, reduction of total loss"]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Prior Reports by Company Domain - PDF
        <div className="bg-[#f9fafb] p-6 rounded-lg shadow-md border border-gray-200 mb-8">
          <h2 className="text-2xl font-semibold text-[#111827] mb-1">Previous Reports for Your Company Domain</h2>
          {domainReportsLoading ? (
            <p className="text-gray-500 mt-4">Loading...</p>
          ) : domainReports && domainReports.length > 0 ? (
            <div className="overflow-x-auto mt-5">
              <table className="min-w-full divide-y divide-gray-200 border border-gray-200 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">New Est. Total Loss</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">New Breach Likelihood</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {domainReports.map((r, idx) => (
                    <tr key={`${r.uniqueId}-${idx}`} className={idx % 2 === 0 ? '' : 'bg-gray-50'}>
                      <td className="px-4 py-3" style={{ border: "1px solid #d1d5db" }}>{r.date ? new Date(r.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}</td>
                      <td className="px-4 py-3" style={{ border: "1px solid #d1d5db" }}>{r.company_name || '—'}</td>
                      <td className="px-4 py-3" style={{ border: "1px solid #d1d5db" }}>{r.email || '—'}</td>
                      <td className="px-4 py-3" style={{ border: "1px solid #d1d5db" }}>{r.rating || '—'}</td>
                      <td className="px-4 py-3 text-right" style={{ border: "1px solid #d1d5db" }}>{r.new_estimated_total_loss ?? '—'}</td>
                      <td className="px-4 py-3 text-right" style={{ border: "1px solid #d1d5db" }}>{r.total_loss_with_coverage ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>              
            </div>
          ) : (
            <p className="text-gray-500 mt-4">No previous reports found for this domain.</p>
          )}
        </div> */}

            <div className="bg-[#f9fafb] p-6 rounded-lg shadow-md border border-gray-200 mb-8">
              <div className="">
                <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                  Want Lower Cyber Insurance Premiums? Here's What Happens When
                  You Take Action
                </h2>
                <div className="mt-5 flex flex-row gap-4">
                  <div className="w-2/3 border border-gray-200 rounded-lg p-6">
                    {/* Headers */}
                    <div className="flex justify-between mb-6">
                      <p className="text-lg font-medium text-start flex-1">
                        Current State
                      </p>
                      <p className="text-lg font-medium text-center flex-1">
                        After Improvements
                      </p>
                    </div>

                    {/* LEXI Rating Row */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-sm font-medium text-gray-600">
                            LEXI Rating
                          </p>
                          <p className="text-2xl font-bold text-orange-500">
                            {reportData.Rating}
                          </p>
                        </div>
                        <div className="flex items-center justify-center px-10">
                          <MoveRight size={24} className="text-red-500" />
                        </div>
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-2xl font-bold text-green-500">
                            {(() => {
                              const ratings = [
                                "U",
                                "C-",
                                "C",
                                "C+",
                                "B-",
                                "B",
                                "B+",
                                "A-",
                                "A",
                                "A+",
                              ];
                              const current = reportData.Rating;
                              const idx = ratings.indexOf(current);
                              if (idx === -1) return current || "N/A";
                              if (idx < ratings.length - 1) {
                                return ratings[idx + 1];
                              }
                              return ratings[ratings.length - 1];
                            })()}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-green-600">
                            <MoveUp size={14} />
                            <span>
                              Improved half
                              <br /> a Letter Grade
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Breach Likelihood Row */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-sm font-medium text-gray-600">
                            Estimated Breach Likelihood
                          </p>
                          <p className="text-2xl font-bold text-red-500">
                            {reportData.P_value?.toFixed(1)}%
                          </p>
                        </div>
                        <div className="flex items-center justify-center px-10">
                          <MoveRight size={24} className="text-red-500" />
                        </div>
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-2xl font-bold text-green-500">
                            {reportData.recommendations
                              .new_overall_likelihood_of_breach !== undefined &&
                            reportData.recommendations
                              .new_overall_likelihood_of_breach !== null
                              ? reportData.recommendations
                                  .new_overall_likelihood_of_breach
                              : ""}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-red-500">
                            <ArrowDown size={14} />
                            <span>
                              24% in Estimated
                              <br /> Breach Likelihood
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Financial Loss Row */}
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-sm font-medium text-gray-600">
                            Estimated Financial Loss
                          </p>
                          <p className="text-2xl font-bold text-red-500">
                            {(() => {
                              const loss = Math.ceil(
                                reportData.Total?.total_loss || 0
                              );
                              if (loss >= 1000000) {
                                return `${currencySymbol}${(
                                  loss / 1000000
                                ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                              } else if (loss >= 1000) {
                                return `${currencySymbol}${(
                                  loss / 1000
                                ).toFixed(loss % 1000 === 0 ? 0 : 1)}k`;
                              } else {
                                return `${currencySymbol}${loss.toLocaleString(
                                  "en-US"
                                )}`;
                              }
                            })()}
                          </p>
                        </div>
                        <div className="flex items-center justify-center px-10">
                          <MoveRight size={24} className="text-red-500" />
                        </div>
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-2xl font-bold text-green-500">
                            {(() => {
                              const loss = parseFloat(
                                reportData.recommendations.new_estimated_total_loss.replace(
                                  /[$,]/g,
                                  ""
                                ) || 0
                              );
                              if (loss >= 1000000) {
                                return `${currencySymbol}${(
                                  loss / 1000000
                                ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                              } else if (loss >= 1000) {
                                return `${currencySymbol}${(
                                  loss / 1000
                                ).toFixed(loss % 1000 === 0 ? 0 : 1)}k`;
                              } else {
                                return `${currencySymbol}${loss.toLocaleString(
                                  "en-US"
                                )}`;
                              }
                            })()}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-green-600">
                            <span>Save up to </span>
                            <span className="font-semibold">
                              {(() => {
                                const loss =
                                  Math.ceil(reportData.Total?.total_loss || 0) -
                                  Math.ceil(
                                    reportData.Total?.total_loss * 0.76 || 0
                                  );
                                if (loss >= 1000000) {
                                  return `${currencySymbol}${(
                                    loss / 1000000
                                  ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                                } else if (loss >= 1000) {
                                  return `${currencySymbol}${(
                                    loss / 1000
                                  ).toFixed(loss % 1000 === 0 ? 0 : 1)}k`;
                                } else {
                                  return `${currencySymbol}${loss.toLocaleString(
                                    "en-US"
                                  )}`;
                                }
                              })()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-1/3 border border-gray-200 rounded-lg p-4">
                    <p className="text-lg font-medium">Expected Benefits</p>
                    <div className="mt-5">
                      <div className="font-medium space-y-5">
                        <p className="flex flex-row gap-2">
                          <ShieldCheck size={16} className="text-green-600" />
                          Enhanced threat detection and response
                        </p>
                        <p className="flex flex-row gap-2">
                          <Clock size={16} className="text-green-600" />
                          Faster incident recovery times
                        </p>
                        <p className="flex flex-row gap-2">
                          <Percent size={16} className="text-green-600" />
                          15-25% reduction in insurance premiums
                        </p>
                        <p className="flex flex-row gap-2">
                          <Handshake size={16} className="text-green-600" />
                          improved insurer relationships
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#5e64ee] p-6 rounded-lg shadow-md border border-gray-200 mb-8">
              <div className="">
                <h2 className="text-2xl font-medium text-white mb-1">
                  Next Steps
                </h2>
                <div className="mt-5 text-white">
                  <p className="text-lg font-medium">Immediate Actions</p>
                  <div className="flex flex-row gap-2 mt-2">
                    <Check className="rounded-full w-10 " />
                    <p className="text-lg font-medium">
                      Share this report with your IT team and have them review
                      our recommendations
                    </p>
                  </div>
                  <div className="flex flex-row gap-2 ">
                    <Check className="rounded-full  w-10 " />
                    <p className="text-lg font-medium ">
                      Once they implement some or all of our recommendations,
                      you can regenerate your report for a revised LEXI Rating
                      and coverage gap analysis.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Review Section - On Screen */}
          {Object.keys(reviewData).length > 0 && (
            <div
              id="review-display"
              className="mt-10 bg-white p-4 md:p-8 rounded-lg shadow-xl text-[#374151]"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-6 text-center cambon">
                Assessment Review
              </h2>
              <Review reviewData={reviewData} fileUrl={reportData.file_url} />
            </div>
          )}
        </div>
      </div>

      {/* on screen real div */}
      <div>
        {/* On-screen Report Display */}
        <div className="bg-white p-4 md:p-8 rounded-lg shadow-xl border border-gray-200 text-[#374151]">
          {/* Header Section */}
          <div className="mb-8 flex flex-col md:flex-row justify-between items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Cyber Insurability Report
              </h1>
              <p className="text-lg text-gray-500">
                Comprehesive cyber insurability assesment for{" "}
                {reportData.company_name || "Company Name"}
              </p>
              <div className="flex sm:gap-5 flex-col sm:flex-row mb-2">
                <div className="text-lg text-gray-500 font-medium flex items-center line-clamp-1">
                  <Calendar size={18} className="mr-1" />
                  <p className="mt-1">
                    Generated on{" "}
                    {reportData.createdAt
                      ? new Date(reportData.createdAt).toLocaleDateString(
                          "en-US",
                          { year: "numeric", month: "long", day: "numeric" }
                        )
                      : new Date().toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                  </p>
                </div>
                <div className="text-lg text-gray-500 font-medium flex items-center line-clamp-1">
                  <Clock size={18} className="mr-1" />
                  <p className="mt-1">
                    Valid Until:{" "}
                    {reportData.createdAt
                      ? new Date(
                          new Date(reportData.createdAt).setMonth(
                            new Date(reportData.createdAt).getMonth() + 6
                          )
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })
                      : new Date(
                          new Date().setMonth(new Date().getMonth() + 6)
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-end mb-6 px-4 md:px-0">
              <button
                onClick={generatePDF}
                disabled={isGeneratingPDF}
                className={`flex cursor-pointer items-center gap-2 px-6 py-3 text-white text-lg font-medium rounded-lg transition-colors duration-300 shadow-md ${
                  isGeneratingPDF
                    ? "bg-blue-400 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                {isGeneratingPDF ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download size={20} />
                    Download PDF
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Main Info Card */}
          <div className="bg-[#f9fafb] p-4 md:p-6 rounded-lg shadow-md border border-gray-200 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start gap-6">
              {/* Left Column: Company Details & Key Metrics */}
              <div className="w-full md:w-1/2">
                <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                  {reportData.company_name || "Company Name"}
                </h2>
                <div className="flex flex-col md:flex-row gap-0 md:gap-10">
                  <div className="w-full md:w-1/2">
                    <div className="mt-5">
                      <p className="text-gray-500 mb-1 text-lg font-medium">
                        Location
                      </p>
                      <p className="font-medium text-lg  text-[#111827]">
                        {reviewData?.businessQuestions?.region || "Region"},{" "}
                        {reviewData?.businessQuestions?.country || "Country"}
                      </p>
                    </div>
                    <div className="mt-5">
                      <p className="text-gray-500 mb-1 text-lg font-medium">
                        Employee Count
                      </p>
                      <p className="font-medium text-[#111827] text-lg">
                        {reviewData?.businessQuestions?.employeeCount || "N/A"}{" "}
                        Employees
                      </p>
                    </div>
                    <div className="mt-5">
                      <p className="text-gray-500 mb-1 text-lg font-medium">
                        Industry [ NAICS Code ]
                      </p>
                      <p className="font-medium text-[#111827] text-lg">
                        {industries[
                          reviewData?.businessQuestions?.primaryIndustry
                        ] || "N/A"}{" "}
                        (
                        {reviewData?.businessQuestions?.primaryIndustry ||
                          "N/A"}
                        )
                      </p>
                    </div>
                  </div>
                  <div className="w-full md:w-1/2">
                    <div className="mt-5">
                      <p className="text-gray-500 mb-1 text-lg font-medium">
                        Annual Revenue
                      </p>
                      <p className="font-medium text-lg  text-[#111827]">
                        {reviewData?.businessQuestions?.annualRevenue
                          ? (() => {
                              const cleanRevenue =
                                reviewData.businessQuestions.annualRevenue.replace(
                                  /,/g,
                                  ""
                                );
                              return `${currencySymbol}${
                                Number(cleanRevenue) >= 1000000
                                  ? (Number(cleanRevenue) / 1000000).toFixed(
                                      Number(cleanRevenue) % 1000000 === 0
                                        ? 0
                                        : 1
                                    ) + "M"
                                  : Number(cleanRevenue) >= 1000
                                  ? (Number(cleanRevenue) / 1000).toFixed(
                                      Number(cleanRevenue) % 1000 === 0 ? 0 : 1
                                    ) + "k"
                                  : Number(cleanRevenue).toLocaleString("en-US")
                              }`;
                            })()
                          : "N/A"}
                      </p>
                    </div>
                    <div className="mt-5">
                      <p className="text-gray-500 mb-1 text-lg font-medium">
                        Applicable Regulations
                      </p>
                      <p className="font-medium text-[#111827] text-lg">
                        {Array.isArray(
                          reviewData?.businessQuestions?.regulations
                        ) && reviewData.businessQuestions.regulations.length > 0
                          ? reviewData.businessQuestions.regulations.map(
                              (reg, idx) => (
                                <span key={idx}>
                                  {reg}
                                  {idx <
                                  reviewData.businessQuestions.regulations
                                    .length -
                                    1
                                    ? ", "
                                    : ""}
                                </span>
                              )
                            )
                          : "N/A"}
                      </p>
                    </div>
                    {reviewData?.businessQuestions.hasInsurance != "No" && (
                      <div className="mt-5">
                        <p className="text-gray-500 mb-1 text-lg font-medium">
                          Insurance Provider
                        </p>
                        <p className="font-medium text-[#111827] text-lg">
                          {reviewData?.businessQuestions?.insuranceCarrier ||
                            "N/A"}
                        </p>
                      </div>
                    )}
                    <div className="mt-5">
                      <p className="text-gray-500 mb-1 text-lg font-medium">
                        Business Email
                      </p>
                      <p className="font-medium text-[#111827] text-lg">
                        {reviewData?.businessQuestions.email || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 ">
                <div className="flex flex-col md:flex-row gap-10">
                  <div className="w-full md:w-1/2">
                    <h2 className="text-2xl text-center font-semibold text-[#111827] mb-1">
                      LEXI Rating
                    </h2>
                    <p className="text-center">with confidence</p>
                    <div className="mt-10 relative flex justify-center">
                      {/* <div className="relative">
                      <svg width="200" height="100" viewBox="0 0 200 120" className="absolute top-[5%] left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <path
                          d="M 20 100 A 80 80 0 0 1 180 100"
                          stroke="#111827"
                          strokeWidth="3"
                          fill="none"
                        />
                      </svg> */}

                      <CircularStatus
                        status={reportData.confidence_rating}
                        data={formatRating(reportData.Rating)}
                      />
                      {/* <p className="text-8xl text-center font-semibold text-[#111827] relative z-10">{reportData.Rating}</p> */}
                      {/* </div> */}
                    </div>
                  </div>
                  <div className="w-full md:w-1/2">
                    <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                      Industry Benchmark
                    </h2>

                    <div className="mt-16.5 flex justify-center">
                      <CircularStatus
                        status={reportData.confidence_rating}
                        data={
                          reportData.industry_benchmark ||
                          formatRating(reportData.Rating)
                        
                        }
                      />
                    </div>
                  </div>
                </div>
                <p className="text-center mt-10 text-lg text-gray-500">
                  {(() => {
                    const ratings = ["U", "B-", "B", "B+", "A-", "A", "A+"];
                    const currentRatingIndex = ratings.indexOf(
                      reportData.Rating
                    );
                    const benchmarkRatingIndex = ratings.indexOf(
                      reportData.industry_benchmark
                    );

                    if (
                      currentRatingIndex === -1 ||
                      benchmarkRatingIndex === -1
                    ) {
                      return "You are Performing at industry average";
                    }

                    if (currentRatingIndex > benchmarkRatingIndex) {
                      return "You are Performing above industry average";
                    } else if (currentRatingIndex < benchmarkRatingIndex) {
                      return "You are Performing below industry average";
                    } else {
                      return "You are Performing at industry average";
                    }
                  })()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#f9fafb] p-4 md:p-6 rounded-lg shadow-md border border-gray-200 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start gap-6">
              <div className="w-full md:w-1/3">
                <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                  Cyber Insurability Details
                </h2>
                <div className="flex flex-col md:flex-row gap-10 mt-5">
                  <div className="flex flex-row gap-2">
                    <div className="flex  gap-2">
                      <AlertTriangle size={20} className="text-red-600 mt-1" />
                    </div>
                    <div>
                      <p className="text-lg font-medium text-[#111827]">
                        Current Breach Likelihood
                      </p>
                      <p className="text-2xl font-semibold text-red-600">
                        {reportData.P_value?.toFixed(1)}%
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-row gap-2">
                    <div className="flex  gap-2">
                      {reviewData?.businessQuestions?.country == "India" ? (
                        <IndianRupee size={20} className="text-red-600" />
                      ) : (
                        <DollarSign size={20} className="text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-lg font-medium text-[#111827]">
                        Corresponding Financial Loss Estimate
                      </p>
                      <p className="text-2xl font-semibold text-red-600">
                        {(() => {
                          const loss = Math.ceil(
                            reportData.Total?.total_loss || 0
                          );
                          if (loss >= 1000000) {
                            return `${currencySymbol}${(loss / 1000000).toFixed(
                              loss % 1000000 === 0 ? 0 : 1
                            )}M`;
                          } else if (loss >= 1000) {
                            return `${currencySymbol}${(loss / 1000).toFixed(
                              loss % 1000 === 0 ? 0 : 1
                            )}k`;
                          } else {
                            return `${currencySymbol}${loss.toLocaleString(
                              "en-US"
                            )}`;
                          }
                        })()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-2/3 ">
                {chartLabels.length > 0 ? (
                  <div className="mt-6 space-y-6 flex flex-col md:flex-row gap-4">
                    <div className="h-[100%] md:w-7/22 overflow- bg-white rounded-lg border border-gray-200 p-3">
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        LEXI Rating Changes over [ period of time ]
                      </p>
                      <div className="h-[180px]">
                        <Line
                          data={ratingChartData}
                          options={ratingChartOptions}
                        />
                      </div>
                    </div>
                    <div className="h-[100%] md:w-7/22 bg-white rounded-lg border border-gray-200 p-3">
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Breach Likelihood Estimate over [ period of time ]
                      </p>
                      <div className="h-[180px]">
                        <Line
                          data={likelihoodChartData}
                          options={likelihoodChartOptions}
                        />
                      </div>
                    </div>
                    <div className="h-[100%] md:w-7/22 bg-white rounded-lg border border-gray-200 p-3">
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Corresponding Financial Loss Estimate over [ period of
                        time ]
                      </p>
                      <div className="h-[180px]">
                        <Bar
                          data={coverageChartData}
                          options={coverageChartOptions}
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="h-[100%] md:w-full rounded-lg border border-gray-200 p-3">
                    <p className="text-sm font-medium text-center text-gray-700 mb-2">
                      Loading...
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-[#f9fafb] p-4 md:p-6 rounded-lg shadow-md border border-gray-200 mb-8">
            <div className="">
              <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                Financial Loss Estimate Breakdown
              </h2>
              <div className="flex flex-col md:flex-row gap-5 mt-5">
                <div className="w-full md:w-1/4 flex flex-col justify-between gap-15 border border-gray-200 rounded-lg p-2">
                  <div>
                    <p className="text-lg flex font-medium text-[#111827]">
                      <Building size={20} className="mr-1 text-[#3582f0]" />
                      Business Interruption
                    </p>
                    <div className="mt-5  border-l-4 pl-2 border-[#3582f0] text-2xl font-semibold text-[#3582f0]">
                      <p>
                        {reportData["Business Interruption Loss"]?.loss
                          ? `${currencySymbol}${
                              Number(
                                reportData["Business Interruption Loss"].loss
                              ) >= 1000000
                                ? (
                                    Number(
                                      reportData["Business Interruption Loss"]
                                        .loss
                                    ) / 1000000
                                  ).toFixed(
                                    Number(
                                      reportData["Business Interruption Loss"]
                                        .loss
                                    ) %
                                      1000000 ===
                                      0
                                      ? 0
                                      : 1
                                  ) + "M"
                                : Number(
                                    reportData["Business Interruption Loss"]
                                      .loss
                                  ) >= 1000
                                ? (
                                    Number(
                                      reportData["Business Interruption Loss"]
                                        .loss
                                    ) / 1000
                                  ).toFixed(
                                    Number(
                                      reportData["Business Interruption Loss"]
                                        .loss
                                    ) %
                                      1000 ===
                                      0
                                      ? 0
                                      : 1
                                  ) + "k"
                                : Number(
                                    reportData["Business Interruption Loss"]
                                      .loss
                                  ).toLocaleString("en-US")
                            }`
                          : "0"}
                      </p>
                      <p className="text-gray-500 text-lg font-medium">
                        Estimated Loss{" "}
                      </p>
                    </div>
                    <div className="mt-5">
                      {reportData["Business Interruption Loss Subcat"] && (
                        <div className="mt-2">
                          {Object.entries(
                            reportData["Business Interruption Loss Subcat"]
                          ).map(([key, value]) => (
                            <div
                              key={key}
                              className="flex justify-between text-base text-gray-700 mb-1"
                            >
                              <span className="font-medium">{key}:</span>
                              <span className="ml-2">
                                {value
                                  ? `${currencySymbol}${
                                      Number(value) >= 1000000
                                        ? (Number(value) / 1000000).toFixed(
                                            Number(value) % 1000000 === 0
                                              ? 0
                                              : 1
                                          ) + "M"
                                        : Number(value) >= 1000
                                        ? (Number(value) / 1000).toFixed(
                                            Number(value) % 1000 === 0 ? 0 : 1
                                          ) + "k"
                                        : Number(value).toLocaleString("en-US")
                                    }`
                                  : "0"}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="w-full bg-[#c13b0714] rounded-lg p-4">
                    <div className="flex flex-row justify-between gap-2">
                      <p>
                        {reportData["Business Interruption Loss"]
                          ?.deductible === 0
                          ? "Requested"
                          : "Current"}{" "}
                        Coverage:{" "}
                      </p>
                      <p>
                        {" "}
                        {(() => {
                          const cov = Math.ceil(
                            Number(
                              reportData["Business Interruption Loss"]
                                ?.existing_coverage ||
                                reportData["Business Interruption Loss"]
                                  ?.coverage
                            ) || 0
                          );
                          if (cov >= 1000000) {
                            return `${currencySymbol}${(cov / 1000000).toFixed(
                              cov % 1000000 === 0 ? 0 : 1
                            )}M`;
                          } else if (cov >= 1000) {
                            return `${currencySymbol}${(cov / 1000).toFixed(
                              cov % 1000 === 0 ? 0 : 1
                            )}k`;
                          } else {
                            return `${currencySymbol}${cov.toLocaleString(
                              "en-US"
                            )}`;
                          }
                        })()}
                      </p>
                    </div>
                    <div className="font-semibold flex flex-row justify-between gap-2">
                      <p>Insurance Coverage Gap: </p>
                      <p className="flex flex-col justify-end">
                        {" "}
                        {(() => {
                          const cov = Math.ceil(
                            Number(
                              reportData["Business Interruption Loss"]
                                ?.coverage_gap ||
                                reportData["Business Interruption Loss"]
                                  ?.coverage_gap
                            ) || 0
                          );
                          if (cov >= 1000000) {
                            return `${currencySymbol}${(cov / 1000000).toFixed(
                              cov % 1000000 === 0 ? 0 : 1
                            )}M`;
                          } else if (cov >= 1000) {
                            return `${currencySymbol}${(cov / 1000).toFixed(
                              cov % 1000 === 0 ? 0 : 1
                            )}k`;
                          } else {
                            return `${currencySymbol}${cov.toLocaleString(
                              "en-US"
                            )}`;
                          }
                        })()}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/4 flex flex-col justify-between gap-15 border border-gray-200 rounded-lg p-2">
                  <div>
                    <p className="text-lg flex font-medium text-[#111827]">
                      <ShieldCheck size={20} className="mr-1 text-[#9231e4]" />
                      Incident Response
                    </p>
                    <div className="mt-5  border-l-4 pl-2 border-[#9231e4] text-2xl font-semibold text-[#9231e4]">
                      <p>
                        {reportData["Incident Response Costs"]?.loss
                          ? `${currencySymbol}${
                              Number(
                                reportData["Incident Response Costs"].loss
                              ) >= 1000000
                                ? (
                                    Number(
                                      reportData["Incident Response Costs"].loss
                                    ) / 1000000
                                  ).toFixed(
                                    Number(
                                      reportData["Incident Response Costs"].loss
                                    ) %
                                      1000000 ===
                                      0
                                      ? 0
                                      : 1
                                  ) + "M"
                                : Number(
                                    reportData["Incident Response Costs"].loss
                                  ) >= 1000
                                ? (
                                    Number(
                                      reportData["Incident Response Costs"].loss
                                    ) / 1000
                                  ).toFixed(
                                    Number(
                                      reportData["Incident Response Costs"].loss
                                    ) %
                                      1000 ===
                                      0
                                      ? 0
                                      : 1
                                  ) + "k"
                                : Number(
                                    reportData["Incident Response Costs"].loss
                                  ).toLocaleString("en-US")
                            }`
                          : "0"}
                      </p>
                      <p className="text-gray-500 text-lg font-medium">
                        Estimated Loss{" "}
                      </p>
                    </div>
                    <div className="mt-5">
                      {reportData["Incident Response Costs Subcat"] && (
                        <div className="mt-2">
                          {Object.entries(
                            reportData["Incident Response Costs Subcat"]
                          ).map(([key, value]) => (
                            <div
                              key={key}
                              className="flex justify-between text-base text-gray-700 mb-1"
                            >
                              <span className="font-medium">{key}:</span>
                              <span className="ml-2">
                                {value
                                  ? `${currencySymbol}${
                                      Number(value) >= 1000000
                                        ? (Number(value) / 1000000).toFixed(
                                            Number(value) % 1000000 === 0
                                              ? 0
                                              : 1
                                          ) + "M"
                                        : Number(value) >= 1000
                                        ? (Number(value) / 1000).toFixed(
                                            Number(value) % 1000 === 0 ? 0 : 1
                                          ) + "k"
                                        : Number(value).toLocaleString("en-US")
                                    }`
                                  : "0"}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="w-full bg-[#c13b0714] rounded-lg p-4">
                    <div className="flex flex-row justify-between gap-2">
                      <p>
                        {reportData["Incident Response Costs"]?.deductible === 0
                          ? "Requested"
                          : "Current"}{" "}
                        Coverage:{" "}
                      </p>
                      <p>
                        {" "}
                        {(() => {
                          const cov = Math.ceil(
                            Number(
                              reportData["Incident Response Costs"]
                                ?.existing_coverage ||
                                reportData["Incident Response Costs"]?.coverage
                            ) || 0
                          );
                          if (cov >= 1000000) {
                            return `${currencySymbol}${(cov / 1000000).toFixed(
                              cov % 1000000 === 0 ? 0 : 1
                            )}M`;
                          } else if (cov >= 1000) {
                            return `${currencySymbol}${(cov / 1000).toFixed(
                              cov % 1000 === 0 ? 0 : 1
                            )}k`;
                          } else {
                            return `${currencySymbol}${cov.toLocaleString(
                              "en-US"
                            )}`;
                          }
                        })()}
                      </p>
                    </div>
                    <div className="font-semibold flex flex-row justify-between gap-2">
                      <p>Insurance Coverage Gap: </p>
                      <p className="flex flex-col justify-end">
                        {" "}
                        {(() => {
                          const cov = Math.ceil(
                            Number(
                              reportData["Incident Response Costs"]
                                ?.coverage_gap ||
                                reportData["Incident Response Costs"]
                                  ?.coverage_gap
                            ) || 0
                          );
                          if (cov >= 1000000) {
                            return `${currencySymbol}${(cov / 1000000).toFixed(
                              cov % 1000000 === 0 ? 0 : 1
                            )}M`;
                          } else if (cov >= 1000) {
                            return `${currencySymbol}${(cov / 1000).toFixed(
                              cov % 1000 === 0 ? 0 : 1
                            )}k`;
                          } else {
                            return `${currencySymbol}${cov.toLocaleString(
                              "en-US"
                            )}`;
                          }
                        })()}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/4 flex flex-col justify-between gap-15 border border-gray-200 rounded-lg p-2">
                  <div>
                    <p className="text-lg flex font-medium text-[#111827]">
                      <ShieldCheck size={20} className="mr-1 text-[#06b2d1]" />
                      Privacy Liability
                    </p>
                    <div className="mt-5  border-l-4 pl-2 border-[#9231e4] text-2xl font-semibold text-[#9231e4]">
                      <p>
                        {reportData["Privacy Liability Coverage"]?.loss
                          ? `${currencySymbol}${
                              Number(
                                reportData["Privacy Liability Coverage"].loss
                              ) >= 1000000
                                ? (
                                    Number(
                                      reportData["Privacy Liability Coverage"]
                                        .loss
                                    ) / 1000000
                                  ).toFixed(
                                    Number(
                                      reportData["Privacy Liability Coverage"]
                                        .loss
                                    ) %
                                      1000000 ===
                                      0
                                      ? 0
                                      : 1
                                  ) + "M"
                                : Number(
                                    reportData["Privacy Liability Coverage"]
                                      .loss
                                  ) >= 1000
                                ? (
                                    Number(
                                      reportData["Privacy Liability Coverage"]
                                        .loss
                                    ) / 1000
                                  ).toFixed(
                                    Number(
                                      reportData["Privacy Liability Coverage"]
                                        .loss
                                    ) %
                                      1000 ===
                                      0
                                      ? 0
                                      : 1
                                  ) + "k"
                                : Number(
                                    reportData["Privacy Liability Coverage"]
                                      .loss
                                  ).toLocaleString("en-US")
                            }`
                          : "0"}
                      </p>
                      <p className="text-gray-500 text-lg font-medium">
                        Estimated Loss{" "}
                      </p>
                    </div>
                    <div className="mt-5">
                      {reportData["Privacy Liability Coverage Subcat"] && (
                        <div className="mt-2">
                          {Object.entries(
                            reportData["Privacy Liability Coverage Subcat"]
                          ).map(([key, value]) => (
                            <div
                              key={key}
                              className="flex justify-between items-center text-base text-gray-700 mb-1"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-medium">{key}:</span>
                                {tooltipforprivacy[key] && (
                                  <div
                                    className="relative"
                                    ref={(el) =>
                                      (tooltipRefs.current[key] = el)
                                    }
                                  >
                                    <Info
                                      size={16}
                                      className="text-gray-500 cursor-pointer hover:text-[#000000D9]"
                                      onClick={() =>
                                        setOpenTooltip(
                                          openTooltip === key ? null : key
                                        )
                                      }
                                    />
                                    {openTooltip === key && (
                                      <div className="absolute right-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-72 md:w-80 p-3 bg-[#272727] text-white text-sm rounded-md shadow-lg z-10">
                                        {tooltipforprivacy[key]}
                                        <svg
                                          className="absolute text-[#272727] h-2 w-full left-0 top-full"
                                          x="0px"
                                          y="0px"
                                          viewBox="0 0 255 255"
                                          xmlSpace="preserve"
                                        >
                                          <polygon
                                            className="fill-current"
                                            points="0,0 127.5,127.5 255,0"
                                          />
                                        </svg>
                                      </div>
                                    )}
                                  </div>
                                )}
                              </div>
                              <span className="ml-2">
                                {value
                                  ? `${currencySymbol}${
                                      Number(value) >= 1000000
                                        ? (Number(value) / 1000000).toFixed(
                                            Number(value) % 1000000 === 0
                                              ? 0
                                              : 1
                                          ) + "M"
                                        : Number(value) >= 1000
                                        ? (Number(value) / 1000).toFixed(
                                            Number(value) % 1000 === 0 ? 0 : 1
                                          ) + "k"
                                        : Number(value).toLocaleString("en-US")
                                    }`
                                  : "0"}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="w-full bg-[#c13b0714] rounded-lg p-4">
                    <div className="flex flex-row gap-2 justify-between">
                      <p>
                        {reportData["Privacy Liability Coverage"]
                          ?.deductible === 0
                          ? "Requested"
                          : "Current"}{" "}
                        Coverage:{" "}
                      </p>{" "}
                      <p>
                        {" "}
                        {(() => {
                          const cov = Math.ceil(
                            Number(
                              reportData["Privacy Liability Coverage"]
                                ?.existing_coverage ||
                                reportData["Privacy Liability Coverage"]
                                  ?.coverage
                            ) || 0
                          );
                          if (cov >= 1000000) {
                            return `${currencySymbol}${(cov / 1000000).toFixed(
                              cov % 1000000 === 0 ? 0 : 1
                            )}M`;
                          } else if (cov >= 1000) {
                            return `${currencySymbol}${(cov / 1000).toFixed(
                              cov % 1000 === 0 ? 0 : 1
                            )}k`;
                          } else {
                            return `${currencySymbol}${cov.toLocaleString(
                              "en-US"
                            )}`;
                          }
                        })()}
                      </p>
                    </div>
                    <div className="font-semibold flex flex-row justify-between gap-2">
                      <p>Insurance Coverage Gap:</p>{" "}
                      <p className="flex flex-col justify-end">
                        {" "}
                        {(() => {
                          const cov = Math.ceil(
                            Number(
                              reportData["Privacy Liability Coverage"]
                                ?.coverage_gap ||
                                reportData["Privacy Liability Coverage"]
                                  ?.coverage_gap
                            ) || 0
                          );
                          if (cov >= 1000000) {
                            return `${currencySymbol}${(cov / 1000000).toFixed(
                              cov % 1000000 === 0 ? 0 : 1
                            )}M`;
                          } else if (cov >= 1000) {
                            return `${currencySymbol}${(cov / 1000).toFixed(
                              cov % 1000 === 0 ? 0 : 1
                            )}k`;
                          } else {
                            return `${currencySymbol}${cov.toLocaleString(
                              "en-US"
                            )}`;
                          }
                        })()}{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-1/4 flex flex-col justify-between gap-15 border border-gray-200 rounded-lg p-2">
                  <div></div>
                  <div className="w-full bg-[#c13b0714] rounded-lg p-4 flex flex-col gap-1">
                    <div className="flex flex-row justify-between gap-2">
                      <p>Total Estimated Financial Loss: </p>
                      <p>
                        {" "}
                        {(() => {
                          const loss = Math.ceil(
                            reportData.Total?.total_loss || 0
                          );
                          if (loss >= 1000000) {
                            return `${currencySymbol}${(loss / 1000000).toFixed(
                              loss % 1000000 === 0 ? 0 : 1
                            )}M`;
                          } else if (loss >= 1000) {
                            return `${currencySymbol}${(loss / 1000).toFixed(
                              loss % 1000 === 0 ? 0 : 1
                            )}k`;
                          } else {
                            return `${currencySymbol}${loss.toLocaleString(
                              "en-US"
                            )}`;
                          }
                        })()}
                      </p>
                    </div>
                    <div className="flex flex-row gap-2 justify-between font-semibold">
                      <p className="">
                        Total Coverage Gap across the 3 categories:{" "}
                      </p>
                      <p className="flex flex-col justify-end">
                        {" "}
                        {(() => {
                          const loss = Math.ceil(
                            reportData.Total?.total_loss_with_coverage || 0
                          );
                          if (loss >= 1000000) {
                            return `${currencySymbol}${(loss / 1000000).toFixed(
                              loss % 1000000 === 0 ? 0 : 1
                            )}M`;
                          } else if (loss >= 1000) {
                            return `${currencySymbol}${(loss / 1000).toFixed(
                              loss % 1000 === 0 ? 0 : 1
                            )}k`;
                          } else {
                            return `${currencySymbol}${loss.toLocaleString(
                              "en-US"
                            )}`;
                          }
                        })()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 pt-4">
                The Insurance Coverage Gap is the amount of additional insurance
                needed to adequately protect yourself at your currently
                estimated risk of getting breached materially.
              </p>
            </div>
          </div>

          <div className="bg-[#f9fafb] p-4 md:p-6 rounded-lg shadow-md border border-gray-200 mb-8">
            <div className="">
              <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                Cybersecurity Guidance
              </h2>
              <div className="overflow-x-auto mt-5">
                <table className="min-w-full divide-y divide-gray-200 border border-gray-200 text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th
                        scope="col"
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Vulnerability
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Recommendation
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        Estimated Breach Reduction
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-[10%]"
                      >
                        Savings
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {transformedRecommendations.map((item, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className={rowIndex % 2 === 0 ? "" : "bg-gray-50"}
                      >
                        <td
                          style={{
                            border: "1px solid #d1d5db",
                            color: "#1f2937",
                            verticalAlign: "top",
                          }}
                          className="px-4 py-3"
                        >
                          {item.findings}
                        </td>
                        <td
                          style={{
                            border: "1px solid #d1d5db",
                            color: "#1f2937",
                            verticalAlign: "top",
                          }}
                          className="px-4 py-3"
                        >
                          <p className="font-semibold text-gray-800 mb-1">
                            {item["Recommended Action"].Recommendation}
                          </p>
                          {item["Recommended Action"].Example && (
                            <p className="text-xs text-gray-500">
                              E.g.: {item["Recommended Action"].Example}
                            </p>
                          )}
                        </td>
                        <td
                          style={{
                            border: "1px solid #d1d5db",
                            color: "#1f2937",
                            verticalAlign: "top",
                            textAlign: "right",
                          }}
                          className="px-4 py-3"
                        >
                          <MoveDown size={16} className="text-green-600" />
                          {
                            item[
                              "If implemented, reduction in breach likelihood"
                            ]
                          }
                        </td>
                        <td
                          style={{
                            border: "1px solid #d1d5db",
                            color: "#1f2937",
                            verticalAlign: "top",
                            textAlign: "right",
                          }}
                          className="px-4 py-3"
                        >
                          <MoveDown size={16} className="text-green-600" />
                          {item["If implemented, reduction of total loss"]}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Prior Reports by Company Domain - PDF
        <div className="bg-[#f9fafb] p-6 rounded-lg shadow-md border border-gray-200 mb-8">
          <h2 className="text-2xl font-semibold text-[#111827] mb-1">Previous Reports for Your Company Domain</h2>
          {domainReportsLoading ? (
            <p className="text-gray-500 mt-4">Loading...</p>
          ) : domainReports && domainReports.length > 0 ? (
            <div className="overflow-x-auto mt-5">
              <table className="min-w-full divide-y divide-gray-200 border border-gray-200 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">New Est. Total Loss</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">New Breach Likelihood</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {domainReports.map((r, idx) => (
                    <tr key={`${r.uniqueId}-${idx}`} className={idx % 2 === 0 ? '' : 'bg-gray-50'}>
                      <td className="px-4 py-3" style={{ border: "1px solid #d1d5db" }}>{r.date ? new Date(r.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '—'}</td>
                      <td className="px-4 py-3" style={{ border: "1px solid #d1d5db" }}>{r.company_name || '—'}</td>
                      <td className="px-4 py-3" style={{ border: "1px solid #d1d5db" }}>{r.email || '—'}</td>
                      <td className="px-4 py-3" style={{ border: "1px solid #d1d5db" }}>{r.rating || 'U'}</td>
                      <td className="px-4 py-3 text-right" style={{ border: "1px solid #d1d5db" }}>{r.new_estimated_total_loss ?? '—'}</td>
                      <td className="px-4 py-3 text-right" style={{ border: "1px solid #d1d5db" }}>{r.total_loss_with_coverage ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-500 mt-4">No previous reports found for this domain.</p>
          )}
        </div> */}

          <div className="bg-[#f9fafb] p-4 md:p-6 rounded-lg shadow-md border border-gray-200 mb-8">
            <div className="">
              <h2 className="text-2xl font-semibold text-[#111827] mb-1">
                Want Lower Cyber Insurance Premiums? Here's What Happens When
                You Take Action
              </h2>
              <div className="mt-5 flex flex-col md:flex-row gap-4">
                <div className="w-full md:w-2/3 border border-gray-200 rounded-lg p-4 md:p-6">
                  {/* Headers */}
                  <div className="hidden md:flex justify-between mb-6">
                    <p className="text-lg font-medium text-start flex-1">
                      Current State
                    </p>
                    <p className="text-lg font-medium text-center flex-1">
                      After Improvements
                    </p>
                  </div>

                  {/* LEXI Rating Row */}
                  <div className="mb-6">
                    {/* Mobile Layout */}
                    <div className="md:hidden">
                      <p className="text-lg font-semibold mb-4">LEXI Rating</p>
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-1">
                            Current State
                          </p>
                          <p className="text-2xl font-bold text-orange-500">
                            {reportData.Rating}
                          </p>
                        </div>
                        <MoveRight size={20} className="text-red-500" />
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-1">
                            After Improvements
                          </p>
                          <p className="text-2xl font-bold text-green-500">
                            {(() => {
                              const ratings = [
                                "U",
                                "C-",
                                "C",
                                "C+",
                                "B-",
                                "B",
                                "B+",
                                "A-",
                                "A",
                                "A+",
                              ];
                              const current = reportData.Rating;
                              const idx = ratings.indexOf(current);
                              if (idx === -1) return current || "N/A";
                              if (idx < ratings.length - 1) {
                                return ratings[idx + 1];
                              }
                              return ratings[ratings.length - 1];
                            })()}
                          </p>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="inline-flex items-center gap-1 text-xs text-green-600">
                          <MoveUp size={12} />
                          <span>Improved half a Letter Grade</span>
                        </div>
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden md:block">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-sm font-medium text-gray-600">
                            LEXI Rating
                          </p>
                          <p className="text-2xl font-bold text-orange-500">
                            {reportData.Rating}
                          </p>
                        </div>
                        <div className="flex items-center justify-center px-10">
                          <MoveRight size={24} className="text-red-500" />
                        </div>
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-2xl font-bold text-green-500">
                            {(() => {
                              const ratings = [
                                "U",
                                "C-",
                                "C",
                                "C+",
                                "B-",
                                "B",
                                "B+",
                                "A-",
                                "A",
                                "A+",
                              ];
                              const current = reportData.Rating;
                              const idx = ratings.indexOf(current);
                              if (idx === -1) return current || "N/A";
                              if (idx < ratings.length - 1) {
                                return ratings[idx + 1];
                              }
                              return ratings[ratings.length - 1];
                            })()}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-green-600">
                            <MoveUp size={14} />
                            <span>
                              Improved half
                              <br /> a Letter Grade
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Breach Likelihood Row */}
                  <div className="mb-6">
                    {/* Mobile Layout */}
                    <div className="md:hidden">
                      <p className="text-lg font-semibold mb-4">
                        Estimated Breach Likelihood
                      </p>
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-1">
                            Current State
                          </p>
                          <p className="text-2xl font-bold text-red-500">
                            {reportData.P_value?.toFixed(1)}%
                          </p>
                        </div>
                        <MoveRight size={20} className="text-red-500" />
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-1">
                            After Improvements
                          </p>
                          <p className="text-2xl font-bold text-green-500">
                            {reportData.recommendations
                              .new_overall_likelihood_of_breach !== undefined &&
                            reportData.recommendations
                              .new_overall_likelihood_of_breach !== null
                              ? reportData.recommendations
                                  .new_overall_likelihood_of_breach
                              : ""}
                          </p>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="inline-flex items-center gap-1 text-xs text-red-500">
                          <ArrowDown size={12} />
                          <span>
                            {(
                              Number(reportData.P_value) -
                              parseFloat(
                                reportData.recommendations
                                  .new_overall_likelihood_of_breach
                              )
                            ).toFixed(1)}
                            % in Estimated Breach Likelihood
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden md:block">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-sm font-medium text-gray-600">
                            Estimated Breach Likelihood
                          </p>
                          <p className="text-2xl font-bold text-red-500">
                            {reportData.P_value?.toFixed(1)}%
                          </p>
                        </div>
                        <div className="flex items-center justify-center px-10">
                          <MoveRight size={24} className="text-red-500" />
                        </div>
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-2xl font-bold text-green-500">
                            {reportData.recommendations
                              .new_overall_likelihood_of_breach !== undefined &&
                            reportData.recommendations
                              .new_overall_likelihood_of_breach !== null
                              ? reportData.recommendations
                                  .new_overall_likelihood_of_breach
                              : ""}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-red-500">
                            <ArrowDown size={14} />
                            <span>
                              {(
                                Number(reportData.P_value) -
                                parseFloat(
                                  reportData.recommendations
                                    .new_overall_likelihood_of_breach
                                )
                              ).toFixed(1)}
                              % in Estimated
                              <br /> Breach Likelihood
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Financial Loss Row */}
                  <div>
                    {/* Mobile Layout */}
                    <div className="md:hidden">
                      <p className="text-lg font-semibold mb-4">
                        Estimated Financial Loss
                      </p>
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-1">
                            Current State
                          </p>
                          <p className="text-xl md:text-2xl font-bold text-red-500">
                            {(() => {
                              const loss = Math.ceil(
                                reportData.Total?.total_loss || 0
                              );
                              if (loss >= 1000000) {
                                return `${currencySymbol}${(
                                  loss / 1000000
                                ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                              } else if (loss >= 1000) {
                                return `${currencySymbol}${(
                                  loss / 1000
                                ).toFixed(loss % 1000 === 0 ? 0 : 1)}k`;
                              } else {
                                return `${currencySymbol}${loss.toLocaleString(
                                  "en-US"
                                )}`;
                              }
                            })()}
                          </p>
                        </div>
                        <MoveRight size={20} className="text-red-500" />
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-1">
                            After Improvements
                          </p>
                          <p className="text-xl md:text-2xl font-bold text-green-500">
                            {(() => {
                              const loss = parseFloat(
                                reportData.recommendations.new_estimated_total_loss.replace(
                                  /[$,]/g,
                                  ""
                                ) || 0
                              );
                              if (loss >= 1000000) {
                                return `${currencySymbol}${(
                                  loss / 1000000
                                ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                              } else if (loss >= 1000) {
                                return `${currencySymbol}${(
                                  loss / 1000
                                ).toFixed(loss % 1000 === 0 ? 0 : 1)}k`;
                              } else {
                                return `${currencySymbol}${loss.toLocaleString(
                                  "en-US"
                                )}`;
                              }
                            })()}
                          </p>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className="inline-flex items-center gap-1 text-xs text-green-600">
                          <span>Save up to </span>
                          <span className="font-semibold">
                            {(() => {
                              const loss =
                                Math.ceil(reportData.Total?.total_loss || 0) -
                                parseFloat(
                                  reportData.recommendations.new_estimated_total_loss.replace(
                                    /[$,]/g,
                                    ""
                                  ) || 0
                                );
                              if (loss >= 1000000) {
                                return `${currencySymbol}${(
                                  loss / 1000000
                                ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                              } else if (loss >= 1000) {
                                return `${currencySymbol}${(
                                  loss / 1000
                                ).toFixed(loss % 1000 === 0 ? 0 : 1)}k`;
                              } else {
                                return `${currencySymbol}${loss.toLocaleString(
                                  "en-US"
                                )}`;
                              }
                            })()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden md:block">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-sm font-medium text-gray-600">
                            Estimated Financial Loss
                          </p>
                          <p className="text-2xl font-bold text-red-500">
                            {(() => {
                              const loss = Math.ceil(
                                reportData.Total?.total_loss || 0
                              );
                              if (loss >= 1000000) {
                                return `${currencySymbol}${(
                                  loss / 1000000
                                ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                              } else if (loss >= 1000) {
                                return `${currencySymbol}${(
                                  loss / 1000
                                ).toFixed(loss % 1000 === 0 ? 0 : 1)}k`;
                              } else {
                                return `${currencySymbol}${loss.toLocaleString(
                                  "en-US"
                                )}`;
                              }
                            })()}
                          </p>
                        </div>
                        <div className="flex items-center justify-center px-10">
                          <MoveRight size={24} className="text-red-500" />
                        </div>
                        <div className="flex flex-row justify-between w-[40%]">
                          <p className="text-2xl font-bold text-green-500">
                            {(() => {
                              const loss = parseFloat(
                                reportData.recommendations.new_estimated_total_loss.replace(
                                  /[$,]/g,
                                  ""
                                ) || 0
                              );
                              if (loss >= 1000000) {
                                return `${currencySymbol}${(
                                  loss / 1000000
                                ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                              } else if (loss >= 1000) {
                                return `${currencySymbol}${(
                                  loss / 1000
                                ).toFixed(loss % 1000 === 0 ? 0 : 1)}k`;
                              } else {
                                return `${currencySymbol}${loss.toLocaleString(
                                  "en-US"
                                )}`;
                              }
                            })()}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-green-600">
                            <span>Save up to </span>
                            <span className="font-semibold">
                              {(() => {
                                const loss =
                                  Math.ceil(reportData.Total?.total_loss || 0) -
                                  parseFloat(
                                    reportData.recommendations.new_estimated_total_loss.replace(
                                      /[$,]/g,
                                      ""
                                    ) || 0
                                  );
                                if (loss >= 1000000) {
                                  return `${currencySymbol}${(
                                    loss / 1000000
                                  ).toFixed(loss % 1000000 === 0 ? 0 : 1)}M`;
                                } else if (loss >= 1000) {
                                  return `${currencySymbol}${(
                                    loss / 1000
                                  ).toFixed(loss % 1000 === 0 ? 0 : 1)}k`;
                                } else {
                                  return `${currencySymbol}${loss.toLocaleString(
                                    "en-US"
                                  )}`;
                                }
                              })()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-1/3 border border-gray-200 rounded-lg p-4">
                  <p className="text-lg mt-1 font-medium">Expected Benefits</p>
                  <div className="mt-5">
                    <div className="font-medium space-y-5">
                      <p className="flex flex-row gap-2">
                        <ShieldCheck size={16} className="text-green-600" />
                        Enhanced threat detection and response
                      </p>
                      <p className="flex flex-row gap-2">
                        <Clock size={16} className="text-green-600" />
                        Faster incident recovery times
                      </p>
                      <p className="flex flex-row gap-2">
                        <Percent size={16} className="text-green-600" />
                        15-25% reduction in insurance premiums
                      </p>
                      <p className="flex flex-row gap-2">
                        <Handshake size={16} className="text-green-600" />
                        improved insurer relationships
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#5e64ee] p-4 md:p-6 rounded-lg shadow-md border border-gray-200 mb-8">
            <div className="">
              <h2 className="text-2xl font-medium text-white mb-1">
                Next Steps
              </h2>
              <div className="mt-5 text-white">
                <p className="text-lg font-medium">Immediate Actions</p>
                <div className="flex flex-row gap-2 ">
                  <Check className="rounded-full mt-2 w-10 sm:w-auto" />
                  <p className="text-lg font-medium mt-2">
                    Share this report with your IT team and have them review our
                    recommendations
                  </p>
                </div>
                <div className="flex flex-row gap-2 ">
                  <Check className="rounded-full mt-2 w-10 sm:w-auto" />
                  <p className="text-lg font-medium mt-2">
                    Once they implement some or all of our recommendations, you
                    can regenerate your report for a revised LEXI Rating and
                    coverage gap analysis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Review Section - On Screen */}
        {Object.keys(reviewData).length > 0 && (
          <div
            id="review-display"
            className="mt-10 bg-white p-4 md:p-8 rounded-lg shadow-xl text-[#374151]"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-[#111827] mb-6 text-center cambon">
              Assessment Review
            </h2>
            <Review reviewData={reviewData} fileUrl={reportData.file_url} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Report2;

const sampleReport = {};
