"use client";
import { useEffect, useRef, useState } from "react";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step21 from "./steps/Step21";
import Step22 from "./steps/Step22";
import Step3 from "./steps/Step3";
import Step31 from "./steps/Step31";
import Step33 from "./steps/Step33";
import Step4 from "./steps/Step4";
import Step5 from "./steps/Step5";
import Step7 from "./steps/Step7";
import Step8 from "./steps/Step8";
import Step9 from "./steps/Step9";
import api from "@/app/utils/config/axiosInstance";
import Report from "@/app/_comonents/ui/Report";
import { RiLoader4Line } from "react-icons/ri";
import LoginWithOTP from "@/app/_comonents/ui/SimpleLoginComponent";
import LoginPage from "../login/LogInPagecompo";
import StepX from "./steps/Stepx";
import Report2 from "@/app/_comonents/ui/Report2";
import { useRouter, useSearchParams } from "next/navigation";
import { Briefcase, ClipboardCheck, ShieldCheck, FileText } from "lucide-react";
import Step41 from "./steps/Step41";
import Step42 from "./steps/Step42";
import Step61 from "./steps/Step61";
import Step62 from "./steps/Step62";
import Step63 from "./steps/Step63";
import Step64 from "./steps/Step64";
import Step71 from "./steps/Step71";
import Step72 from "./steps/Step72";
import Step81 from "./steps/Step81";
import Step91 from "./steps/Step91";
import Step92 from "./steps/Step92";
import Step93 from "./steps/Step93";
import Step94 from "./steps/Step94";
// import Step3 from "./Step3"; // Create Step3 separately

function Stepper({ currentStep, totalSteps }) {
  // Calculate progress percentage
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full my-4">
      <div className="relative h-2 bg-gray-200 rounded-full">
        <div
          className="absolute h-full bg-[#272727] rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
      <div className="flex justify-between mt-2 text-sm text-gray-600">
        <span>{`Step ${currentStep} of ${totalSteps}`}</span>
        <span>{`${Math.round(progressPercentage)}%`}</span>
      </div>
    </div>
  );
}

function Form2() {
  // const [businessData, setBusinessData] = useState({
  //   name: "",
  //   phone: "",
  //   email: "",
  //   companyName: "",
  //   country: "",
  //   region: "",
  //   primaryIndustry: "",
  //   employeeCount: "",
  //   annualRevenue: "",
  //   revenue2023: "",
  //   revenue2022: "",
  //   cybersecurityBudget: "",
  //   regulations: [],
  //   personalRecords: [],
  //   recentBreach: "",
  //   incidentCount: "",
  //   dataExposed: [],
  //   recordsExposed: "",
  //   incidentFixed: "",
  //   hasInsurance: "",
  //   insuranceCarrier: "",
  //   insuranceCoverage: [],
  //   requestedCoverage: [],
  //   existingDeductibles: "",
  //   "Payment Card Information (PCI)": {
  //     records: "",
  //     recordsExposed: "",
  //   },
  //   "Protected Health Information (PHI)": {
  //     records: "",
  //     recordsExposed: "",
  //   },
  //   "Personally Identifiable Information (PII)": {
  //     records: "",
  //     recordsExposed: "",
  //   },
  //   "Business Interruption Loss": {
  //     coverageAmount: "",
  //     deductibleAmount: "",
  //   },
  //   "Privacy Liability Coverage": {
  //     coverageAmount: "",
  //     deductibleAmount: "",
  //   },
  //   "Incident Response Costs": {
  //     coverageAmount: "",
  //     deductibleAmount: "",
  //   },
  // });

  // const [AssessmentData, SetAssessmentData] = useState({
  //   assessmentType: "",
  //   assessmentScore: "",
  // });

  // const [securityData, setSecurityData] = useState({
  //   pentestCriticalResolved: "",
  //   pentestCritical30Days: "",
  //   useMFA: "",
  //   remoteAccess: "",
  //   remoteAccessTypes: [],
  //   securityTraining: "", // optional
  //   alternativeTraining: "",
  //   incidentResponseTraining: "",
  //   computerSafety: "",
  //   documentProcedure: "",
  //   fixProblems: "",
  //   updatesIn30Days: "",
  //   dataEncryption: "",
  //   dataBacking: "",
  //   thirdPartyControls: "",
  //   edrTools: "",
  //   edrToolsUsed: "",
  //   handlingAlerts: "",
  // });

  const businessData = useRef({
    name: "",
    phone: "",
    email: "",
    companyName: "",
    country: "",
    region: "",
    primaryIndustry: "",
    employeeCount: "",
    annualRevenue: "",
    revenue2023: "0",
    revenue2022: "0",
    cybersecurityBudget: "",
    regulations: [],
    personalRecords: [],
    recentBreach: "",
    incidentCount: "",
    primaryCause: "",
    dataExposed: [],
    recordsExposed: "",
    incidentFixed: "",
    hasInsurance: "",
    insuranceCarrier: "",
    insuranceCoverage: [],
    requestedCoverage: [],
    existingDeductibles: "",
    "Payment Card Information (PCI)": {
      records: "",
      recordsExposed: "",
    },
    "Protected Health Information (PHI)": {
      records: "",
      recordsExposed: "",
    },
    "Personally Identifiable Information (PII)": {
      records: "",
      recordsExposed: "",
    },
    "Business Interruption Loss": {
      coverageAmount: "",
      deductibleAmount: "",
    },
    "Privacy Liability Coverage": {
      coverageAmount: "",
      deductibleAmount: "",
    },
    "Incident Response Costs": {
      coverageAmount: "",
      deductibleAmount: "",
    },
  });

  const AssessmentData = useRef({
    assessmentType: "",
    assessmentScore: "",
  });

  const securityData = useRef({
    pentestCriticalResolved: "",
    pentestCritical30Days: "",
    useMFA: "",
    remoteAccess: "",
    remoteAccessTypes: [],
    securityTraining: "", // optional
    alternativeTraining: "",
    incidentResponseTraining: "",
    computerSafety: "",
    documentProcedure: "",
    fixProblems: "",
    updatesIn30Days: "",
    dataEncryption: "",
    dataBacking: "",
    thirdPartyControls: "",
    edrTools: "",
    edrToolsUsed: [],
    handlingAlerts: "",
  });

  const [assessmetActive, setAssessmetActive] = useState(false);
  const [securityActive, setSecurityActive] = useState(false);
  const [reportData, setreportData] = useState({});

  // const [reportData, setreportData] = useState({
  //   "Incident Response Costs": {
  //     loss: 22135.54,
  //     coverage: 744,
  //     deductible: 0,
  //     existing_coverage: 744,
  //     coverage_gap: 21391.54,
  //   },
  //   "Business Interruption Loss": {
  //     loss: 35056.78,
  //     coverage: 78132,
  //     deductible: 0,
  //     existing_coverage: 78132,
  //     coverage_gap: -43075.22,
  //   },
  //   "Privacy Liability Coverage": {
  //     loss: 0,
  //     coverage: 874,
  //     deductible: 0,
  //     existing_coverage: 874,
  //     coverage_gap: -874,
  //   },
  //   Total: {
  //     total_loss: 57192.32,
  //     total_loss_with_coverage: -22557.68,
  //   },
  //   P_value: 87.57,
  //   Rating: "Uninsurable",
  //   "Incident Response Costs Subcat": {
  //     Legal: 15586.31,
  //     "Technical Response": 5239.38,
  //     "Crisis Management": 1309.85,
  //     Notification: 409.13,
  //   },
  //   "Business Interruption Loss SubCats": {
  //     "Loss Net Income": 21034.068,
  //     "Continuing Expenses": 10517.034,
  //     "Contingent Business Interruption": 3505.678,
  //   },
  //   company_name: "EKARIGAR",
  //   sensitive_data: {
  //     region: "Alabama",
  //     country: "US",
  //     annual_revenue: 120000,
  //     total_employees: 55,
  //     industry: "62",
  //     personal_records: [
  //       "Payment Card Information (PCI)",
  //       "Protected Health Information (PHI)",
  //     ],
  //     "Protected Health Information (PHI)": {
  //       records: "300",
  //       recordsExposed: "0",
  //     },
  //     "Payment Card Information (PCI)": {
  //       records: "20",
  //       recordsExposed: "0",
  //     },
  //   },
  //   "Privacy Liability Coverage Subcat": {
  //     CCPA: 0,
  //   },
  //   recommendations: {
  //     recommendations: [
  //       {
  //         findings:
  //           "Key employees and root users do not use multi-factor authentication (MFA) to access company systems.",
  //         recommendation:
  //           "Implement multi-factor authentication (MFA) for all key employees and root users accessing company systems.",
  //         example:
  //           "Require all key employees and root users to use MFA with a combination of password and biometric verification to access company systems.",
  //         reduction_in_total_loss: "$12975.12",
  //         likelihood_reduction_in_percentage: "22.67%",
  //       },
  //       {
  //         findings:
  //           "Key employees work from home without accessing company systems outside the office.",
  //         recommendation:
  //           "Enable secure remote access solutions for key employees to access company systems from home.",
  //         example:
  //           "Implement a virtual private network (VPN) for key employees to securely connect to company systems from their home offices.",
  //         reduction_in_total_loss: "$15002.97",
  //         likelihood_reduction_in_percentage: "26.23%",
  //       },
  //       {
  //         findings: "Employees are provided cyber training every 3 months.",
  //         recommendation:
  //           "Increase the frequency of cyber training for employees to every month.",
  //         example:
  //           "Conduct cyber training sessions for employees on a monthly basis to ensure continuous awareness and education on cybersecurity best practices.",
  //         reduction_in_total_loss: "$20961.61",
  //         likelihood_reduction_in_percentage: "36.76%",
  //       },
  //       {
  //         findings: "",
  //         recommendation: "",
  //         example: "",
  //         reduction_in_total_loss: "$0",
  //         likelihood_reduction_in_percentage: "0%",
  //       },
  //       {
  //         findings: "",
  //         recommendation: "",
  //         example: "",
  //         reduction_in_total_loss: "$0",
  //         likelihood_reduction_in_percentage: "0%",
  //       },
  //     ],
  //     new_overall_likelihood_of_breach: "54.34%",
  //     new_estimated_total_loss: "$45260.30",
  //   },
  //   company_region: "Alabama",
  //   company_country: "US",
  //   company_empCount: "55",
  //   company_annualRevenue: "120000",
  //   company_primaryIndustry: "62",
  // });

  const [ShowReport, setShowReport] = useState(false);

  const [loading, setLoading] = useState(false);
  const [showlogin, setshowLogin] = useState(false);
  const [currentTab, setcurrentTab] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [stepPen, setStepPen] = useState(false);
  const [getReport, setGetReport] = useState(false);
  const [isoldform, setisoldform] = useState("");

  const getReportRef = useRef(false);

  const setBusinessData = (data) =>
    (businessData.current = { ...businessData.current, ...data });
  const SetAssessmentData = (data) => {
    AssessmentData.current = { ...AssessmentData.current, ...data };
  };

  const setSecurityData = (data) => {
    securityData.current = { ...securityData.current, ...data };
  };

  const steps = [
    <Step1
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
    />,
    <Step2
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        // stepSubmit();
        submitandExit();
      }}
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step21
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step22
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step3
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        // stepSubmit();
        submitandExit();
      }}
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step31
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step33
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        // stepSubmit();
        submitandExit();
      }}
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step4
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
      nextStep={() => {
        // Skip Step41 if hasInsurance is "No"
        if (businessData.current.hasInsurance === "No") {
          setCurrentStep(currentStep + 2); // Skip to Step42
        } else {
          setCurrentStep(currentStep + 1); // Go to Step41
        }
      }}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step41
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step42
      formData={businessData.current}
      setFormData={(data) =>
        (businessData.current = { ...businessData.current, ...data })
      }
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => {
        // Go back to Step4 if hasInsurance is "No", otherwise go back to Step41
        if (businessData.current.hasInsurance === "No") {
          setCurrentStep(currentStep - 2);
        } else {
          setCurrentStep(currentStep - 1);
        }
      }}
    />,
    <Step5
      formData={AssessmentData.current}
      setFormData={(data) => SetAssessmentData(data)}
      nextStep={(type = "None") => {
        setSecurityActive(true);
        if (type == "PenTest" || AssessmentData.assessmentScore == "PenTest") {
          setStepPen(true);
          setTimeout(() => {
            setCurrentStep(currentStep + 1);
          }, 200);
        } else if (type == "None") {
          setStepPen(false);
          setTimeout(() => {
            setCurrentStep(currentStep + 2);
          }, 200);
        }
      }}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <StepX
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        // stepSubmit();
        submitandExit();
      }}
    />,
    <Step61
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      ispenTest={stepPen}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        // stepSubmit();
        submitandExit();
      }}
      prevStep={() => {
        if (AssessmentData.assessmentType == "PenTest") {
          // console.log("x");

          setCurrentStep(currentStep - 1);
        } else {
          // console.log("0");

          setCurrentStep(currentStep - 2);
        }
      }}
    />,
    <Step62
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => {
        // Skip Step63 if remoteAccess is "No"
        if (securityData.current.remoteAccess === "Yes") {
          setCurrentStep(currentStep + 1);
        } else {
          setCurrentStep(currentStep + 2); // skip Step63
        }
      }}
      ispenTest={stepPen}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        // stepSubmit();
        submitandExit();
      }}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step63
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      ispenTest={stepPen}
      employeeCount={businessData.current.employeeCount}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        // stepSubmit();
        submitandExit();
      }}
      prevStep={() => setCurrentStep(currentStep - 1)}
    />,
    <Step64
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => {
        // If user selected 'None' for special access, skip Step7 & Step71
        if (securityData.current.specialAccess?.includes("None")) {
          setCurrentStep(currentStep + 3); // jump to Step72
        } else {
          setCurrentStep(currentStep + 1);
        }
      }}
      ispenTest={stepPen}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        // stepSubmit();
        submitandExit();
      }}
      prevStep={() => {
        if (securityData.current.remoteAccess == "No") {
          setCurrentStep(currentStep - 2);
        } else {
          setCurrentStep(currentStep - 1); // skip Step63
        }
      }}
    />,
    <Step7
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
      ispenTest={stepPen}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        // stepSubmit();
        submitandExit();
      }}
    />,
    <Step71
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
    />,
    <Step72
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => {
        if (securityData.current.specialAccess?.includes("None")) {
          setCurrentStep(currentStep - 3); // back to Step64 skipping 7 & 71
        } else {
          setCurrentStep(currentStep - 1);
        }
      }}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
    />,
    <Step8
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => {
        if (securityData.current.fixProblems === "Yes") {
          // skip Step81
          setCurrentStep(currentStep + 2);
        } else {
          setCurrentStep(currentStep + 1);
        }
      }}
      prevStep={() => setCurrentStep(currentStep - 1)}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
      ispenTest={stepPen}
    />,
    <Step81
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
    />,
    <Step9
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => {
        if (securityData.current.fixProblems === "No") {
          // skip Step81
          setCurrentStep(currentStep - 1);
        } else {
          setCurrentStep(currentStep - 2);
        }
      }}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
    />,
    <Step91
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
    />,
    <Step92
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
    />,
    <Step93
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => setCurrentStep(currentStep + 1)}
      prevStep={() => setCurrentStep(currentStep - 1)}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
    />,
    <Step94
      formData={securityData.current}
      setFormData={(data) =>
        (securityData.current = { ...securityData.current, ...data })
      }
      nextStep={() => {
        setGetReport(true);
        getReportRef.current = true;
        stepSubmit();
      }}
      prevStep={() => setCurrentStep(currentStep - 1)}
      saveandexit={() => {
        setGetReport(false);
        getReportRef.current = false;
        submitandExit();
      }}
    />,
  ];

  const searchParams = useSearchParams();
  const router = useRouter();
  const getPastData = searchParams.get("get_past_data");

  useEffect(() => {
    if (getPastData === "true") {
      console.log(getPastData);
      setisoldform(true);

      const token = localStorage.getItem("token");
      if (!token) {
        setshowLogin(true);
        return;
      }

      (async () => {
        try {
          const isUser = await fetchUser();
          console.log("isUser:", isUser);

          if (isUser) {
            await getOldData(); // run only once
          }
        } catch (error) {
          console.error("Error in async effect:", error);
        }
      })();
    }
  }, [getPastData]); // 👈 Add dependency here

  const getOldData = async () => {
    try {
      if (showlogin) {
        setshowLogin(false);
      }
      setLoading(true);
      const response = await api.get("/get/get_old_data");

      const updateParams = () => {
        const params = new URLSearchParams(searchParams.toString());
        // Remove the specific param
        params.delete("get_past_data");

        // Push updated URL without the param
        router.push(`?${params.toString()}`);
      };
      updateParams();

      if (response.data.success) {
        setBusinessData(response?.data?.data?.businessQuestions);
        SetAssessmentData(response?.data?.data?.assessmentData);
        console.log(response?.data?.data.securityQuestions);

        const securityres = response?.data?.data?.securityQuestions;
        securityres["Executive Leadership (CEO, CFO, etc)"] =
          securityres["Executive Leadership (CEO, CFO, etc"]?.[")"];
        delete securityres?.["Executive Leadership (CEO, CFO, etc"];

        // if (
        //   securityres?.remoteAccessTypes?.length &&
        //   securityres.remoteAccessTypes.includes(
        //     "Executive Leadership (CEO, CFO, etc.)"
        //   )
        // ) {
        //   securityres.remoteAccessTypes = securityres.remoteAccessTypes.map(
        //     (item) =>
        //       item === "Executive Leadership (CEO, CFO, etc.)"
        //         ? "Executive Leadership (CEO, CFO, etc)"
        //         : item
        //   );
        // }

        setSecurityData(securityres);
        console.log(response?.data);
        if (
          response?.data?.data?.assessmentData?.assessmentType === "PenTest"
        ) {
          setStepPen(true);
        } else {
          setStepPen(false);
        }
        const stepCompleted = response?.data?.data?.stepCompleted;
        if (stepCompleted == 13) {
          setCurrentStep(13 || 1);
        } else {
          setCurrentStep(stepCompleted + 1 || 1);
        }
        // setCurrentStep(stepCompleted+1 || 1);

        console.log("555555555-------777");

        console.log(response.data.success);

        localStorage.setItem("uniqueId", response?.data?.data?.uniqueId);
      } else {
        localStorage.removeItem("uniqueId");
      }
      setLoading(false);

      return;
    } catch (error) {
      console.error("Error fetching old data:", error);
      if (setLoading) {
        setLoading(false);
      }
      throw error;
    }
  };

  useEffect(() => {
    // console.log(securityData);
    console.log(businessData);

    if (currentStep >= 1 && currentStep <= 10) {
      setcurrentTab("business");
      // } else if (currentStep == 11) {
      //   setcurrentTab("assessment");
    } else if (currentStep >= 11) {
      setcurrentTab("security");
    }

    //  console.log(AssessmentData);
    window.scrollTo({ top: 100 });
  }, [currentStep]);

  const fetchUser = async () => {
    try {
      const response = await api.get("/get/get-user");
      // console.log(response.data);
      return true;
      // submitForm()
    } catch (error) {
      localStorage.removeItem("token");
      setshowLogin(true);

      return error.response
        ? console.log(error.response.data)
        : { success: false, error: "Network error" };
    }
  };
  const stepSubmit = () => {
    let token = localStorage.getItem("token");

    if (!token) {
      setshowLogin(true);
    }

    // const fetchUser = async () => {
    //   try {
    //     const response = await api.get("/get/get-user");
    //     // console.log(response.data);

    //     submitForm()

    //   } catch (error) {

    //     localStorage.removeItem("token")
    //     setshowLogin(true)

    //     return error.response ? console.log(error.response.data) : { success: false, error: "Network error" };
    //   }
    // };
    (async () => {
      try {
        const isUser = await fetchUser();
        console.log("isUser:", isUser);

        if (isUser) {
          submitForm(); // agar yeh bhi async hai to await karo
        }
      } catch (error) {
        console.error("Error in async effect:", error);
      }
    })();
  };

  const submitForm = () => {
    if (getReportRef.current) {
      submitFormandGetReport();
    } else {
      submitandExit();
    }
  };

  const submitFormandGetReport = () => {
    if (showlogin) {
      setshowLogin(false);
    }
    setLoading(true);
    const postData = async () => {
      try {
        const uniqueId = localStorage.getItem("uniqueId") || "";

        const response = await api.post("/submit", {
          businessQuestions: businessData.current,
          assessmentData: AssessmentData.current,
          securityQuestions: securityData.current,
          uniqueId: uniqueId || "",
        });

        setreportData(response.data.reportData);
        setLoading(false);
        setShowReport(true);
        localStorage.removeItem("uniqueId");

        console.log("Response:", response.data);
      } catch (error) {
        setLoading(false);
        setShowReport(true); // comment krna hai
        console.error(
          "Error:",
          error.response ? error.response.data : error.message
        );
      }
    };

    postData();
    // console.log("🚀 Security Data Submitted:", finalData.securityQuestions);
  };

  const submitandExit = () => {
    if (showlogin) {
      setshowLogin(false);
    }
    setLoading(true);
    const postData = async () => {
      const uniqueId = localStorage.getItem("uniqueId") || "";

      try {
        const response = await api.post("/submit/save_exit", {
          businessQuestions: businessData.current,
          assessmentData: AssessmentData.current,
          securityQuestions: securityData.current,
          step: currentStep,
          uniqueId: uniqueId || "",
        });

        // setreportData(response.data.reportData);
        setLoading(false);
        // setShowReport(true);
        router.push("/");

        console.log("Response:", response.data);
      } catch (error) {
        setLoading(false);
        console.error(
          "Error:",
          error.response ? error.response.data : error.message
        );
      }
    };

    postData();
    // console.log("🚀 Security Data Submitted:", finalData.securityQuestions);
  };

  if (showlogin) {
    return (
      <>
        {isoldform ? (
          <LoginWithOTP
            loginRoute={"/auth/user-login"}
            askForRating={false}
            submitForm={() => getOldData()}
          />
        ) : (
          <LoginWithOTP
            existingEmail={businessData.current.email}
            askForRating={true}
            submitForm={() => submitForm()}
          />
        )}
      </>
    );
  }

  if (ShowReport) {
    return (
      <div className="w-full h-full min-h-screen">
        <Report2
          reportData={reportData}
          reviewData={{
            businessQuestions: businessData.current,
            assessmentData: AssessmentData.current,
            securityQuestions: securityData.current,
          }}
        />
      </div>
    );
  }

  return (
    <div className="flex w-full h-full bg-white">
      <div>
        {loading && (
          <div className="  w-full fixed z-9 h-full flex justify-center flex-col items-center top-0 left-0 bg-[#1a1a1aed] text-[#fff]">
            <RiLoader4Line className="animate-spin text-9xl" />
          </div>
        )}
      </div>

      <div className="w-full  min-h-[85vh] flex flex-col flex-wrap justify-center md:px-45 max-w-[1200] mx-auto p-5  pb-6 ">
        <div className="tabcontainer flex flex-wrap gap-2 sm:gap-5 text-[#00D2D4] border-b border-white">
          <button
            onClick={() => setCurrentStep(1)}
            className={`flex items-center text-xl gap-2 px-3 sm:px-6 py-2 ${
              currentTab == "business"
                ? "bg-[#f3f7f7] border-[#04463e] text-[#000000D9] cursor-pointer"
                : "bg-white text-[#00000042] border-[#04463e4f] cursor-not-allowed"
            } rounded-lg font-medium disabled:cursor-not-allowed border-2`}
          >
            <Briefcase size={24} />
            <span className="mb-[-6px]">Business Questions</span>
          </button>
          {/* <button
            onClick={() => setCurrentStep(11)}
            disabled={!assessmetActive}
            className={`flex items-center text-xl gap-2 px-3 sm:px-6 py-2 ${
              currentTab == "assessment" ? "bg-[#f3f7f7] text-[#000000D9] border-[#04463e4f] cursor-pointer" : "bg-white text-[#00000042] border-[#04463e4f] cursor-not-allowed"
            } hover:bg-white rounded-lg font-medium disabled:cursor-not-allowed border-2`}
          >
            <ClipboardCheck size={24} />
            <span className="mb-[-6px]">Assessment</span>
          </button> */}
          <button
            onClick={() => (stepPen ? setCurrentStep(12) : setCurrentStep(13))}
            disabled={!securityActive}
            className={`flex items-center text-xl gap-2 px-3 sm:px-6 py-2 ${
              currentTab == "security"
                ? "bg-[#f3f7f7] text-[#000000D9] border-[#04463e4f] cursor-pointer"
                : "bg-white text-[#00000042] border-[#04463e4f] cursor-not-allowed"
            } hover:bg-white rounded-lg font-medium disabled:cursor-not-allowed border-2`}
          >
            <ShieldCheck size={24} />
            <span className="mb-[-6px]">Security Questions</span>
          </button>
          <button
            onClick={() => console.log("clicked")}
            disabled={!assessmetActive}
            className={`flex items-center text-xl gap-2 px-3 sm:px-6 py-2 ${
              currentTab == "freeReport"
                ? "bg-[#f3f7f7] text-[#000000D9] border-[#04463e4f] cursor-pointer"
                : "bg-white text-[#00000042] border-[#04463e4f] cursor-not-allowed"
            } hover:bg-white rounded-lg font-medium disabled:cursor-not-allowed border-2`}
          >
            <FileText size={24} />
            <span className="mb-[-6px]">Free Report</span>
          </button>
        </div>
        <div className="stteper">
          {/* {ste} */}
          {currentTab === "business" && (
            <Stepper currentStep={currentStep} totalSteps={10} />
          )}
          {currentTab === "security" && (
            <Stepper currentStep={currentStep - 10} totalSteps={16} />
          )}
        </div>

        {steps[currentStep - 1]}
      </div>
    </div>
  );
}

export default Form2;
