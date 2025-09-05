"use client";

import React, { useEffect, useState } from "react";
import { ErrorMessage } from "formik";

const Step3 = ({ formData, setFormData, nextStep, prevStep, saveandexit }) => {
  const [isPCI, setIsPCI] = useState(
    formData.personalRecords.includes("Payment Card Information (PCI)")
  );
  const [isPII, setIsPII] = useState(
    formData.personalRecords.includes(
      "Personally Identifiable Information (PII)"
    )
  );
  const [isPHI, setIsPHI] = useState(
    formData.personalRecords.includes("Protected Health Information (PHI)")
  );

  const [pciRecord, setPciRecord] = useState(
    formData?.["Payment Card Information (PCI)"]?.records
  );
  const [piiRecord, setPiiRecord] = useState(
    formData?.["Personally Identifiable Information (PII)"]?.records
  );
  const [phiRecord, setPhiRecord] = useState(
    formData?.["Protected Health Information (PHI)"]?.records
  );

  const [recentBreach, setRecentBreach] = useState(formData.recentBreach);
  const [incidentCount, setIncidentCount] = useState(formData.incidentCount);
  // const [incidentFixed, setIncidentFixed] = useState(formData.incidentFixed);

  const [isPCIRecordExposed, setIsPciRecordExposed] = useState(
    formData.dataExposed.includes("Payment Card Information (PCI)")
  );
  const [isPIIRecordExposed, setIsPiiRecordExposed] = useState(
    formData.dataExposed.includes("Personally Identifiable Information (PII)")
  );
  const [isPHIRecordExposed, setIsPhiRecordExposed] = useState(
    formData.dataExposed.includes("Protected Health Information (PHI)")
  );

  const [pciRecordExposed, setpciRecordExposed] = useState(
    formData?.["Payment Card Information (PCI)"]?.recordsExposed
  );
  const [piiRecordExposed, setpiiRecordExposed] = useState(
    formData?.["Personally Identifiable Information (PII)"]?.recordsExposed
  );
  const [phiRecordExposed, setphiRecordExposed] = useState(
    formData?.["Protected Health Information (PHI)"]?.recordsExposed
  );

  // California (CCPA)
  const [CCPA, setCCPA] = useState(formData?.CCPA || "");

  // Illinois (BIPA)
  const [BIPA, setBIPA] = useState(formData?.BIPA || "");

  // EU (GDPR)
  const [GDPR, setGDPR] = useState(formData?.GDPR || "");

  // UK (UK ICO)
  const [UK_ICO, setUK_ICO] = useState(formData?.UK_ICO || "");

  // Canada (OPC CA / PIPEDA)
  const [OPC_CA, setOPC_CA] = useState(formData?.OPC_CA || "");

  // NY (NYDFS Part 500)
  const [NYDFS_Part_500, setNYDFS_Part_500] = useState(
    formData?.NYDFS_Part_500 || ""
  );
  const [NYDFS_revenue, setNYDFS_revenue] = useState(
    formData?.NYDFS_revenue || ""
  ); // Yes / No
  const [NYDFS_emp, setNYDFS_emp] = useState(formData?.NYDFS_emp || ""); // Yes / No

  const [errors, setErrors] = useState({});
  const [isValid, setIsvalid] = useState(false);
  const [showError, SetShowError] = useState(false);

  useEffect(() => {
    SetShowError(false);

    if (!isPCI) setPciRecord("");
    if (!isPII) setPiiRecord("");
    if (!isPHI) setPhiRecord("");
    if (pciRecord == "0") setPciRecord("");
    if (piiRecord == "0") setPiiRecord("");
    if (phiRecord == "0") setPhiRecord("");

    if (recentBreach == "No") {
      // setIncidentFixed("")
      setIncidentCount("");
      setIsPhiRecordExposed(false);
      setIsPiiRecordExposed(false);
      setIsPciRecordExposed(false);
    }
    if (!isPCIRecordExposed) setpciRecordExposed("");
    if (!isPIIRecordExposed) setpiiRecordExposed("");
    if (!isPHIRecordExposed) setphiRecordExposed("");
    if (pciRecordExposed == "0") setpciRecordExposed("");
    if (piiRecordExposed == "0") setpiiRecordExposed("");
    if (phiRecordExposed == "0") setphiRecordExposed("");

    if (formData.regulations.includes("NYDFS Part 500")) {
      if (NYDFS_revenue === "Yes") {
        setNYDFS_emp("");
      }
    } else {
      setNYDFS_Part_500("");
      setNYDFS_emp("");
      setNYDFS_revenue("");
    }

    // console.log(showError);

    // validateForm()
    setIsvalid(validateForm());
    // console.log(validateForm());
  }, [
    isPCI,
    isPII,
    isPHI,
    isPCIRecordExposed,
    isPIIRecordExposed,
    isPHIRecordExposed,
    recentBreach,
    pciRecord,
    phiRecord,
    piiRecord,
    pciRecordExposed,
    phiRecordExposed,
    piiRecordExposed,
    BIPA,
    CCPA,
    GDPR,
    UK_ICO,
    OPC_CA,
    NYDFS_Part_500,
    NYDFS_emp,
    NYDFS_revenue,
  ]);

  const validateForm = () => {
    let newErrors = {};

    if (!isPCI && !isPII && !isPHI) {
      newErrors.personalRecords = "Select at least one record";
    }

    if (isPCI && !pciRecord) newErrors.pciRecord = "Required";
    if (isPII && !piiRecord) newErrors.piiRecord = "Required";
    if (isPHI && !phiRecord) newErrors.phiRecord = "Required";

    if (!recentBreach) newErrors.recentBreach = "recent breach is Required";

    if (recentBreach === "Yes") {
      if (!incidentCount) newErrors.incidentCount = "Required";
      // if (!incidentFixed) newErrors.incidentFixed = "Required";

      if (!isPCIRecordExposed && !isPIIRecordExposed && !isPHIRecordExposed) {
        newErrors.dataExposed = "Select at least one Exposed record";
      }
    }

    if (Number(pciRecordExposed) > Number(pciRecord))
      newErrors.pciRecordExposed =
        "The number of stolen records cannot be greater than the number of records stored. Kindly review your entry";
    if (Number(piiRecordExposed) > Number(piiRecord))
      newErrors.piiRecordExposed =
        "The number of stolen records cannot be greater than the number of records stored. Kindly review your entry";
    if (Number(phiRecordExposed) > Number(phiRecord))
      newErrors.phiRecordExposed =
        "The number of stolen records cannot be greater than the number of records stored. Kindly review your entry";

    if (isPCIRecordExposed && !pciRecordExposed)
      newErrors.pciRecordExposed = "Required";
    if (isPIIRecordExposed && !piiRecordExposed)
      newErrors.piiRecordExposed = "Required";
    if (isPHIRecordExposed && !phiRecordExposed)
      newErrors.phiRecordExposed = "Required";

    if (formData.regulations.includes("NYDFS Part 500")) {
      if (NYDFS_revenue === "No" && !NYDFS_emp) {
        newErrors.NYDFS_emp = "Required";
      }
      if (!NYDFS_revenue) newErrors.NYDFS_revenue = "Required";
      if (!NYDFS_Part_500) newErrors.NYDFS_Part_500 = "Required";
    } else {
      setNYDFS_Part_500("");
      setNYDFS_emp("");
      setNYDFS_revenue("");
    }

    // if (formData.regulations.includes("CCPA")){
    //   if(!CCPA) newErrors.CCPA = "Required";

    // }
    if (formData.regulations.includes("CCPA") && !CCPA)
      newErrors.CCPA = "Required";
    if (formData.regulations.includes("BIPA") && !BIPA)
      newErrors.BIPA = "Required";
    if (formData.regulations.includes("GDPR") && !GDPR)
      newErrors.GDPR = "Required";
    if (formData.regulations.includes("UK ICO") && !UK_ICO)
      newErrors.UK_ICO = "Required";
    if (formData.regulations.includes("OPC CA") && !OPC_CA)
      newErrors.OPC_CA = "Required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitForm = () => {
    // console.log("ddddd");
    const isvalidfORM = validateForm();
    SetShowError(!isvalidfORM);

    if (isvalidfORM) {
      const data = {
        personalRecords: new Set(),
        recentBreach: recentBreach,
        incidentCount: incidentCount,
        dataExposed: new Set(),
        recordsExposed: "",
        // incidentFixed: incidentFixed,

        // Regulation-related fields
        CCPA: CCPA,
        BIPA: BIPA,
        GDPR: GDPR,
        UK_ICO: UK_ICO,
        OPC_CA: OPC_CA,
        NYDFS_Part_500: NYDFS_Part_500,
        NYDFS_revenue: NYDFS_revenue,
        NYDFS_emp: NYDFS_emp,

        "Payment Card Information (PCI)": {
          records: pciRecord || "0",
          recordsExposed: pciRecordExposed || "0",
        },
        "Protected Health Information (PHI)": {
          records: phiRecord || "0",
          recordsExposed: phiRecordExposed || "0",
        },
        "Personally Identifiable Information (PII)": {
          records: piiRecord || "0",
          recordsExposed: piiRecordExposed || "0",
        },
      };

      if (isPCIRecordExposed)
        data.dataExposed.add("Payment Card Information (PCI)");
      if (isPIIRecordExposed)
        data.dataExposed.add("Personally Identifiable Information (PII)");
      if (isPHIRecordExposed)
        data.dataExposed.add("Protected Health Information (PHI)");

      if (isPCI) data.personalRecords.add("Payment Card Information (PCI)");
      if (isPII)
        data.personalRecords.add("Personally Identifiable Information (PII)");
      if (isPHI) data.personalRecords.add("Protected Health Information (PHI)");

      // Convert Set back to Array for JSON compatibility
      data.personalRecords = Array.from(data.personalRecords);
      data.dataExposed = Array.from(data.dataExposed);

      // console.log(data);

      setFormData({ ...formData, ...data });
      nextStep();
    } else {
      console.log(errors);
    }
  };

  const saveform_exit = () => {
    // console.log("ddddd");
    const isvalidfORM = validateForm();
    SetShowError(!isvalidfORM);

    if (isvalidfORM) {
      const data = {
        personalRecords: new Set(),
        recentBreach: recentBreach,
        incidentCount: incidentCount,
        dataExposed: new Set(),
        recordsExposed: "",
        // incidentFixed: incidentFixed,

        // Regulation-related fields
        CCPA: CCPA,
        BIPA: BIPA,
        GDPR: GDPR,
        UK_ICO: UK_ICO,
        OPC_CA: OPC_CA,
        NYDFS_Part_500: NYDFS_Part_500,
        NYDFS_revenue: NYDFS_revenue,
        NYDFS_emp: NYDFS_emp,

        "Payment Card Information (PCI)": {
          records: pciRecord || "0",
          recordsExposed: pciRecordExposed || "0",
        },
        "Protected Health Information (PHI)": {
          records: phiRecord || "0",
          recordsExposed: phiRecordExposed || "0",
        },
        "Personally Identifiable Information (PII)": {
          records: piiRecord || "0",
          recordsExposed: piiRecordExposed || "0",
        },
      };

      if (isPCIRecordExposed)
        data.dataExposed.add("Payment Card Information (PCI)");
      if (isPIIRecordExposed)
        data.dataExposed.add("Personally Identifiable Information (PII)");
      if (isPHIRecordExposed)
        data.dataExposed.add("Protected Health Information (PHI)");

      if (isPCI) data.personalRecords.add("Payment Card Information (PCI)");
      if (isPII)
        data.personalRecords.add("Personally Identifiable Information (PII)");
      if (isPHI) data.personalRecords.add("Protected Health Information (PHI)");

      // Convert Set back to Array for JSON compatibility
      data.personalRecords = Array.from(data.personalRecords);
      data.dataExposed = Array.from(data.dataExposed);

      // console.log(data);

      setFormData({ ...formData, ...data });
      saveandexit();
    } else {
      console.log(errors);
    }
  };

  const handleFocus = (e) => {
    e.target.select();
  };

  return (
    <div>
      <div className="form">
        <div className="flex justify-end gap-15 mt-5">
        
        </div>
        <div className="personal-records flex flex-col mt-5">
          <h3 className="text-3xl mb-2 ">Data Handling</h3>

          <div>
                <div className="recent-breaches flex flex-col">
              <label className="text-xl">
                Has your company experienced a cyber incident in the past 6
                months?
              </label>
              <label className="text-xl flex gap-3">
                <input
                  type="radio"
                  value="Yes"
                  checked={recentBreach === "Yes"}
                  onChange={(e) => setRecentBreach(e.target.value)}
                />
                Yes
              </label>
              <label className="text-xl flex gap-3">
                <input
                  type="radio"
                  value="No"
                  checked={recentBreach === "No"}
                  onChange={(e) => setRecentBreach(e.target.value)}
                />
                No
              </label>
              {errors.recentBreach && showError && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.recentBreach}
                </span>
              )}
          </div>

            {recentBreach == "Yes" && (<>
             <label className="text-xl mt-5" htmlFor="">
                {" "}
                {/* Number of  Incidents in the last 6 months: (Give an exact
                number) */}
                Number of  Incidents
              </label>
              <input
                className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[55px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
                type="text"
                min={0}
                max={99}
                maxLength={2}
               
                value={incidentCount?Number(incidentCount).toLocaleString("en-US"):""}
                onChange={(e) => setIncidentCount(e.target.value.replace(/[^\d]/g, ""))}
                placeholder=" Number Of Incidents"
              />
              {errors.incidentCount && showError && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.incidentCount}
                </span>
              )}
            </>)}
          </div>

          <h3 className="block mt-5 text-2xl">
            Types of data records stored (Select all that apply)
          </h3>
          {errors.personalRecords && showError && (
            <span className="text-red-500">{errors.personalRecords}</span>
          )}
          {/* {isPCI?<>true</>:<>false</> } {pciRecord}   {isPCIRecordExposed?<>true</>:<>false</>}    {isPHIRecordExposed?<>true</>:<>false</>} */}
          <div className="pcirecords flex text-xl mt-5 flex-col">
            <label className="flex gap-3">
              <input
                type="checkbox"
                checked={isPCI}
                onChange={(e) => setIsPCI(e.target.checked)}
              />
              Payment Card Information (PCI)
            </label>
            <label className="mt-2" htmlFor="">
              Enter PCI Details (Example - Credit card numbers, Cardholder
              names, security codes, etc.){" "}
            </label>
            <input
              className="w-full mt-2 px-3 bg-[#1f2937]  placeholder:text-gray-300 h-[55px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              type="text"
              min={1}
              // value={pciRecord}
              // onFocus={(e) => {
              //   const len = e.target.value.length;
              //   e.target.setSelectionRange(len, len);
              // }}
              // onClick={(e) => {
              //   const len = e.target.value.length;
              //   e.target.setSelectionRange(len, len);
              // }}
              onFocus={(e) => {
                e.target.select();
              }}
              value={pciRecord ? Number(pciRecord).toLocaleString("en-US") : ""}
              onChange={(e) =>
                setPciRecord(e.target.value.replace(/[^\d]/g, ""))
              }
              placeholder="Enter Number of Records"
              disabled={!isPCI}
            />
            {errors.pciRecord && showError && (
              <span className="text-red-500 text-sm mt-1">
                {errors.pciRecord}
              </span>
            )}
          </div>

          <div className="piirecords flex text-xl mt-5 flex-col">
            <label className="flex gap-3">
              <input
                className=""
                type="checkbox"
                checked={isPII}
                onChange={(e) => setIsPII(e.target.checked)}
              />
              Personally Identifiable Information (PII)
            </label>
            <label className="mt-2" htmlFor="">
              Enter PII details (Example - Name, address, telephone number,
              etc.)
            </label>
            <input
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[55px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              type="text"
              min={1}
              value={
                Number(piiRecord)
                  ? Number(piiRecord).toLocaleString("en-US")
                  : ""
              }
              onChange={(e) =>
                setPiiRecord(e.target.value.replace(/[^\d]/g, ""))
              }
              placeholder="Enter Number of Records"
              disabled={!isPII}
            />
            {errors.piiRecord && showError && (
              <span className="text-red-500 text-sm mt-1">
                {errors.piiRecord}
              </span>
            )}
          </div>

          <div className="phirecords flex text-xl mt-5 flex-col">
            <label className="flex gap-3">
              <input
                type="checkbox"
                checked={isPHI}
                onChange={(e) => setIsPHI(e.target.checked)}
              />
              Protected Health Information (PHI)
            </label>
            <label className="mt-2" htmlFor="">
              Enter PHI Details (Example - Medical records, Health status, etc.){" "}
            </label>
            <input
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[55px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              type="text"
              min={1}
              value={
                Number(phiRecord)
                  ? Number(phiRecord).toLocaleString("en-US")
                  : ""
              }
              onChange={(e) =>
                setPhiRecord(e.target.value.replace(/[^\d]/g, ""))
              }
              placeholder="Enter Number of Records"
              disabled={!isPHI}
            />
            {errors.phiRecord && showError && (
              <span className="text-red-500 text-sm mt-1">
                {errors.phiRecord}
              </span>
            )}
          </div>
        </div>

        {/* raulations sub questions start  */}

        {formData.regulations.includes("CCPA") && (
          <div className="mt-5">
            <label className="text-xl">
              How many of these data records are of California residents?
            </label>
            <input
              type="text"
              value={CCPA ? Number(CCPA).toLocaleString("en-US") : ""}
              onChange={(e) => setCCPA(e.target.value.replace(/[^\d]/g, ""))}
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-xl placeholder:text-gray-300 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              placeholder="Enter Number of Records"
            />
          </div>
        )}
        {errors.CCPA && showError && (
          <span className="text-red-500 text-sm mt-1">{errors.CCPA}</span>
        )}

        {formData.regulations.includes("BIPA") && (
          <div className="mt-5">
            <label className="text-xl">
              How many of these data records are of Illinois residents?
            </label>
            <input
              type="text"
              value={BIPA ? Number(BIPA).toLocaleString("en-US") : ""}
              onChange={(e) => setBIPA(e.target.value.replace(/[^\d]/g, ""))}
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-xl placeholder:text-gray-300 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              placeholder="Enter Number of Records"
            />
            {errors.BIPA && showError && (
              <span className="text-red-500 text-sm mt-1">{errors.BIPA}</span>
            )}
          </div>
        )}

        {formData.regulations.includes("GDPR") && (
          <div className="mt-5">
            <label className="text-xl">
              How many of these data records are of EU residents?
            </label>
            <input
              type="text"
              value={GDPR ? Number(GDPR).toLocaleString("en-US") : ""}
              onChange={(e) => setGDPR(e.target.value.replace(/[^\d]/g, ""))}
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-xl placeholder:text-gray-300 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              placeholder="Enter Number of Records"
            />
            {errors.GDPR && showError && (
              <span className="text-red-500 text-sm mt-1">{errors.GDPR}</span>
            )}
          </div>
        )}

        {formData.regulations.includes("UK ICO") && (
          <div className="mt-5">
            <label className="text-xl">
              How many of these data records are of UK residents?
            </label>
            <input
              type="text"
              value={UK_ICO ? Number(UK_ICO).toLocaleString("en-US") : ""}
              onChange={(e) => setUK_ICO(e.target.value.replace(/[^\d]/g, ""))}
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-xl placeholder:text-gray-300 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              placeholder="Enter Number of Records"
            />
            {errors.UK_ICO && showError && (
              <span className="text-red-500 text-sm mt-1">{errors.UK_ICO}</span>
            )}
          </div>
        )}

        {(formData.regulations.includes("OPC CA") ||
          formData.regulations.includes("PIPEDA")) && (
          <div className="mt-5">
            <label className="text-xl">
              How many of these data records are of Canadian residents?
            </label>
            <input
              type="text"
              value={OPC_CA ? Number(OPC_CA).toLocaleString("en-US") : ""}
              onChange={(e) => setOPC_CA(e.target.value.replace(/[^\d]/g, ""))}
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-xl placeholder:text-gray-300 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              placeholder="Enter Number of Records"
            />
            {errors.OPC_CA && showError && (
              <span className="text-red-500 text-sm mt-1">{errors.OPC_CA}</span>
            )}
          </div>
        )}

        {formData.regulations.includes("NYDFS Part 500") && (
          <div className="mt-5">
            <label className="text-xl">
              How many of these records are of New York residents?
            </label>
            <input
              type="text"
              value={
                NYDFS_Part_500
                  ? Number(NYDFS_Part_500).toLocaleString("en-US")
                  : ""
              }
              onChange={(e) =>
                setNYDFS_Part_500(e.target.value.replace(/[^\d]/g, ""))
              }
              className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-xl placeholder:text-gray-300 h-[55px] py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
              placeholder="Enter Number of Records"
            />
            {errors.NYDFS_Part_500 && showError && (
              <span className="text-red-500 text-sm mt-1">
                {errors.NYDFS_Part_500}
              </span>
            )}

            <div className="mt-4">
              <label className="text-xl block mb-2">
                Does your company have fewer than 10 employees, OR make less
                than $5M in NY, OR have less than $10M in total assets?
              </label>
              <label className="text-xl flex gap-3">
                <input
                  type="radio"
                  value="Yes"
                  checked={NYDFS_revenue === "Yes"}
                  onChange={(e) => setNYDFS_revenue(e.target.value)}
                />
                Yes (Partial NYDFS rules apply)
              </label>
              <label className="text-xl flex gap-3">
                <input
                  type="radio"
                  value="No"
                  checked={NYDFS_revenue === "No"}
                  onChange={(e) => setNYDFS_revenue(e.target.value)}
                />
                No
              </label>
              {errors.NYDFS_revenue && showError && (
                <span className="text-red-500 text-sm mt-1">
                  {errors.NYDFS_revenue}
                </span>
              )}
            </div>

            {NYDFS_revenue === "No" && (
              <>
                <div className="mt-4">
                  <label className="text-xl block mb-2">
                    Does your company have more than 2,000 employees, AND over
                    $20M in NY?
                  </label>
                  <label className="text-xl flex gap-3">
                    <input
                      type="radio"
                      value="Yes"
                      checked={NYDFS_emp === "Yes"}
                      onChange={(e) => setNYDFS_emp(e.target.value)}
                    />
                    Yes (Stricter NYDFS rules apply)
                  </label>
                  <label className="text-xl flex gap-3">
                    <input
                      type="radio"
                      value="No"
                      checked={NYDFS_emp === "No"}
                      onChange={(e) => setNYDFS_emp(e.target.value)}
                    />
                    No
                  </label>
                  {errors.NYDFS_emp && showError && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.NYDFS_emp}
                    </span>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* raulations sub questions end here  */}

        <div className="breaches mt-5 flex flex-col">
          

          {recentBreach == "Yes" ? (
            <>
           

              <div className="exposedContainer mt-5">
                <h3 className="text-2xl mb-2 ">
                  Types of data records stolen/exposed (Enter the approximate
                  number of data records exposed/stolen):{" "}
                </h3>
                <div className="pcirecordsExposed flex text-xl flex-col">
                  {errors.dataExposed && showError && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.dataExposed}
                    </span>
                  )}

                  <label className="flex gap-3">
                    <input
                      type="checkbox"
                      checked={isPCIRecordExposed}
                      onChange={(e) => setIsPciRecordExposed(e.target.checked)}
                    />
                    Payment Card Information (PCI)
                  </label>
                  <label className="mt-2" htmlFor="">
                    Enter PCI Details (Example - Credit card numbers, Cardholder
                    names, security codes, etc.){" "}
                  </label>
                  <input
                    className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[55px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
                    type="text"
                    min={1}
                    value={
                      Number(pciRecordExposed)
                        ? Number(pciRecordExposed).toLocaleString("en-US")
                        : ""
                    }
                    onChange={(e) =>
                      setpciRecordExposed(e.target.value.replace(/[^\d]/g, ""))
                    }
                    placeholder="Enter Number of Records"
                    disabled={!isPCIRecordExposed}
                  />
                  {errors.pciRecordExposed && showError && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.pciRecordExposed}
                    </span>
                  )}
                </div>

                <div className="piirecordExposed mt-5 flex text-xl flex-col">
                  <label className="flex gap-3">
                    <input
                      type="checkbox"
                      checked={isPIIRecordExposed}
                      onChange={(e) => setIsPiiRecordExposed(e.target.checked)}
                    />
                    Personally Identifiable Information (PII){" "}
                  </label>
                  <label className="mt-2" htmlFor="">
                    Enter PII details (Example - Name, address, telephone
                    number, etc.)
                  </label>
                  <input
                    className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[55px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
                    type="text"
                    min={1}
                    value={
                      Number(piiRecordExposed)
                        ? Number(piiRecordExposed).toLocaleString("en-US")
                        : ""
                    }
                    onChange={(e) =>
                      setpiiRecordExposed(e.target.value.replace(/[^\d]/g, ""))
                    }
                    placeholder="Enter Number of Records"
                    disabled={!isPIIRecordExposed}
                  />
                  {errors.piiRecordExposed && showError && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.piiRecordExposed}
                    </span>
                  )}
                </div>

                <div className="phirecordExposed mt-5 flex text-xl flex-col">
                  <label className="flex gap-3">
                    <input
                      type="checkbox"
                      checked={isPHIRecordExposed}
                      onChange={(e) => setIsPhiRecordExposed(e.target.checked)}
                    />
                    Protected Health Information (PHI)
                  </label>
                  <label className="mt-2" htmlFor="">
                    Enter PHI Details (Example - Medical records, Health status,
                    etc.){" "}
                  </label>

                  <input
                    className="w-full mt-2 px-3 bg-[#1f2937] placeholder:text-gray-300 h-[55px]  py-3 border rounded-lg focus:outline-none focus:ring-none focus:border-[#00d2d4]"
                    type="text"
                    min={1}
                    value={
                      Number(phiRecordExposed)
                        ? Number(phiRecordExposed).toLocaleString("en-US")
                        : ""
                    }
                    onChange={(e) =>
                      setphiRecordExposed(e.target.value.replace(/[^\d]/g, ""))
                    }
                    placeholder="Enter Number of Records"
                    disabled={!isPHIRecordExposed}
                  />
                  {errors.phiRecordExposed && showError && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.phiRecordExposed}
                    </span>
                  )}
                </div>
              </div>
            </>
          ) : (
            <></>
          )}
        </div>

        <div className="flex justify-between md:justify-end  gap-15 mt-10">
          <button
            className="bg-gray-500 border h-fit text-white px-10 py-2 rounded-full hover:bg-gray-600"
            onClick={() => prevStep()}
          >
            Back
          </button>
          <div className="flex flex-col md:flex-row  gap-6">
            <button
              className={`px-10 border py-2 rounded-full hover:text-white transition-colors ${
                !isValid
                  ? "bg-gray-500 text-gray-100"
                  : "border-[#00d2d4] text-[#00d2d4]  hover:bg-[#00d2d4] "
              }`}
              onClick={() => submitForm()}
            >
              Next
            </button>

            <button
              className={`px-10 border py-2 rounded-full hover:text-white transition-colors ${
                !isValid
                  ? "bg-gray-500 text-gray-100"
                  : "border-[#00d2d4] text-[#00d2d4]  hover:bg-[#00d2d4] "
              }`}
              onClick={() => saveform_exit()}
            >
              Save & Exit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3;
