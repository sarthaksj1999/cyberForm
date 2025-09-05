"use client";

import React, { useEffect, useState } from "react";

const Step4 = ({ formData, setFormData, nextStep, prevStep }) => {
  const [hasInsurance, setHasInsurance] = useState(
    formData?.hasInsurance || ""
  );
  const [insuranceCarrier, setInsuranceCarrier] = useState(
    formData?.insuranceCarrier || ""
  );
  const [existingDeductibles, setexistingDeductibles] = useState(
    formData?.existingDeductibles || ""
  );

  const [isBuusinessLoss, setIsBusinessLoss] = useState(
    formData?.insuranceCoverage.includes("Business Interruption Loss") || false
  );
  const [isIncidentLoss, setIsIncidentLoss] = useState(
    formData?.insuranceCoverage.includes("Incident Response Costs") || false
  );
  const [isRegulatoryLoss, setIsRegulatoryLoss] = useState(
    formData?.insuranceCoverage.includes("Regulatory Fines and Penalties") ||
      false
  );

  const [isrequstedBusinessLoss, setIsRequstedBusinessLoss] = useState(
    formData?.requestedCoverage.includes("Business Interruption Loss") || false
  );
  const [isrequstedIncidentLoss, setIsRequstedIncidentLoss] = useState(
    formData?.requestedCoverage.includes("Incident Response Costs") || false
  );
  const [isrequstedRegulatoryLoss, setIsRequstedRegulatoryLoss] = useState(
    formData?.requestedCoverage.includes("Regulatory Fines and Penalties") ||
      false
  );



  const [requstedBusinessLoss, setRequstedBusinessLoss] =
    useState(formData?.["Business Interruption Loss"]?.requestedCoverage) || "";
  const [requstedIncidentLoss, setRequstedIncidentLoss] =
    useState(formData?.["Incident Response Costs"]?.requestedCoverage) || "";
  const [requstedRegulatoryLoss, setRequstedRegulatoryLoss] = useState(
    formData?.["Regulatory Fines and Penalties"]?.requestedCoverage || ""
  );

  const [businessCovrageAMT, setBusinessCoverAMT] =
    useState(formData?.["Business Interruption Loss"]?.coverageAmount) || "";
  const [incidentCovrageAmt, setIncidentCoverAMT] =
    useState(formData?.["Incident Response Costs"]?.coverageAmount) || "";
  const [ragulatotyCovrageAmt, setRegularotyCoverAMT] = useState(
    formData?.["Regulatory Fines and Penalties"]?.coverageAmount || ""
  );

  const [businessCovrageDEDUCT, setBusinessCoverDUDUCT] = useState(
    formData?.["Business Interruption Loss"]?.deductibleAmount || ""
  );
  const [incidentCovrageDUDUCT, setIncidentCoverDUDUCT] = useState(
    formData?.["Incident Response Costs"]?.deductibleAmount || ""
  );
  const [ragulatotyCovrageDUDUCT, setRegularotyCoverDUDUCT] = useState(
    formData?.["Regulatory Fines and Penalties"]?.deductibleAmount || ""
  );

  const [errors, setErrors] = useState({});

  useEffect(() => {


   
    if (hasInsurance == "No") {
      setInsuranceCarrier("");
      setexistingDeductibles("");
      setIsBusinessLoss(false);
      setIsIncidentLoss(false);
      setIsRegulatoryLoss(false);
    }

   
    
    if (!isBuusinessLoss){

        setBusinessCoverAMT("");
        setBusinessCoverDUDUCT("")
    } 
    if (!isIncidentLoss){

        setIncidentCoverAMT("");
        setIncidentCoverDUDUCT("")
    } 
    if (!isRegulatoryLoss){

        setRegularotyCoverAMT("");
        setRegularotyCoverDUDUCT("")
    } 

    if (hasInsurance=="Yes" && existingDeductibles=="Yes") {

        setIsRequstedBusinessLoss(false)
        setIsRequstedIncidentLoss(false)
        setIsRequstedRegulatoryLoss(false)
        
    }

     if (existingDeductibles!=="Yes") {
        setIsBusinessLoss(false);
        setIsIncidentLoss(false);
        setIsRegulatoryLoss(false);
    }

    if (!isrequstedBusinessLoss)setRequstedBusinessLoss("")
    if (!isrequstedIncidentLoss)setRequstedIncidentLoss("")
    if (!isrequstedRegulatoryLoss)setRequstedRegulatoryLoss("")




    validateForm();
  }, [
    hasInsurance,
    insuranceCarrier,
    existingDeductibles,
    isrequstedBusinessLoss,
    isrequstedIncidentLoss,
    isrequstedRegulatoryLoss,
    isBuusinessLoss,
    isIncidentLoss,
    isRegulatoryLoss,
    requstedBusinessLoss,
    requstedIncidentLoss,
    requstedRegulatoryLoss,
    businessCovrageAMT,
    incidentCovrageAmt,
    ragulatotyCovrageAmt,
    businessCovrageDEDUCT,
    incidentCovrageDUDUCT,
    ragulatotyCovrageDUDUCT
  ]);

  const validateForm = () => {
    let newErrors = {};
    if (!hasInsurance)newErrors.hasInsurance="Required";

        if (hasInsurance=="Yes") {
              if(!insuranceCarrier)newErrors.insuranceCarrier="Required"
              if(!existingDeductibles)newErrors.existingDeductibles="Required"
        }

        if (existingDeductibles=="Yes") {
            if (!isBuusinessLoss && !isIncidentLoss && !isRegulatoryLoss) {
                newErrors.insuranceCoverage = "Select at least one record";
              }

              if(isBuusinessLoss && !businessCovrageAMT) newErrors.businessCovrageAMT = "Required";
              if(isIncidentLoss && !incidentCovrageAmt) newErrors.incidentCovrageAmt = "Required";
              if(isRegulatoryLoss && !ragulatotyCovrageAmt) newErrors.ragulatotyCovrageAmt = "Required";

              if(isBuusinessLoss && !businessCovrageDEDUCT) newErrors.businessCovrageDEDUCT = "Required";
              if(isIncidentLoss && !incidentCovrageDUDUCT) newErrors.incidentCovrageDUDUCT = "Required";
              if(isRegulatoryLoss && !ragulatotyCovrageDUDUCT) newErrors.ragulatotyCovrageDUDUCT = "Required";
            
        }


        if (hasInsurance=="No" || existingDeductibles=="No") {
             
            if (!isrequstedBusinessLoss && !isrequstedIncidentLoss && !isrequstedRegulatoryLoss) {
                newErrors.insuranceCoverage = "Select at least one record";
              }

              if(isrequstedBusinessLoss && !requstedBusinessLoss) newErrors.businessCovrageAMT = "Required";
              if(isrequstedIncidentLoss && !requstedIncidentLoss) newErrors.requstedIncidentLoss = "Required";
              if(isrequstedRegulatoryLoss && !requstedRegulatoryLoss) newErrors.requstedRegulatoryLoss = "Required";

            
        }

    

  

   
   
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitForm = () => {
    console.log("ddddd");

    if (validateForm()) {
        console.log("checked");
        

      const data = {
        insuranceCoverage: new Set(),
        requestedCoverage: new Set(),
        hasInsurance:hasInsurance,
        "Business Interruption Loss": {     
            coverageAmount: businessCovrageAMT, 
            deductibleAmount: businessCovrageDEDUCT,
            requestedCoverage:requstedBusinessLoss 
          },
          "Regulatory Fines and Penalties": {
            
            coverageAmount: ragulatotyCovrageAmt, 
            deductibleAmount: ragulatotyCovrageDUDUCT,
            requestedCoverage:requstedRegulatoryLoss 
 
          },
          "Incident Response Costs": {
            coverageAmount: incidentCovrageAmt, 
            deductibleAmount: incidentCovrageDUDUCT,
            requestedCoverage:requstedIncidentLoss 
 
          },
      };

      if (isBuusinessLoss)
        data.insuranceCoverage.add("Business Interruption Loss");
      if (isIncidentLoss)
        data.insuranceCoverage.add("Incident Response Costs");
      if (isRegulatoryLoss)
        data.insuranceCoverage.add("Regulatory Fines and Penalties");
     
      if (isrequstedBusinessLoss)
        data.requestedCoverage.add("Business Interruption Loss");
      if (isrequstedIncidentLoss)
        data.requestedCoverage.add("Incident Response Costs");
      if (isrequstedRegulatoryLoss)
        data.requestedCoverage.add("Regulatory Fines and Penalties");

     
      // Convert Set back to Array for JSON compatibility
      data.insuranceCoverage = Array.from(data.insuranceCoverage);
      data.requestedCoverage = Array.from(data.requestedCoverage);

      console.log(data);

      setFormData({ ...formData, ...data });
      nextStep();




    } else {
      console.log(errors);
    }
  };

  return (
    <>
      <div className="has insuarance flex flex-col">
        <label>Do you have an active cyber insurance policy or coverage?</label>
        <label>
          <input
            type="radio"
            value="Yes"
            checked={hasInsurance === "Yes"}
            onChange={(e) => setHasInsurance(e.target.value)}
          />
          Yes
        </label>
        <label>
          <input
            type="radio"
            value="No"
            checked={hasInsurance === "No"}
            onChange={(e) => setHasInsurance(e.target.value)}
          />
          No
        </label>
      </div>

      <>
        {hasInsurance == "Yes" && (
          <>
            <div className="carrer">
              <label htmlFor="">
                Company’s primary cyber insurance carrier{" "}
              </label>
              <input
                className=" border disabled:border-gray-400 border-white"
                type="text"
                value={insuranceCarrier}
                onChange={(e) => setInsuranceCarrier(e.target.value)}
                placeholder="Enter Number Of  Records"
              />
            </div>

            <div className="existingDeductibles flex flex-col">
              <label>
              Your company has deductibles on its insurance policy
              </label>
              <label>
                <input
                  type="radio"
                  value="Yes"
                  checked={existingDeductibles === "Yes"}
                  onChange={(e) => setexistingDeductibles(e.target.value)}
                />
                Yes
              </label>
              <label>
                <input
                  type="radio"
                  value="No"
                  checked={existingDeductibles === "No"}
                  onChange={(e) => setexistingDeductibles(e.target.value)}
                />
                No
              </label>
            </div>
          </>
        )}
      </>
      {existingDeductibles}

      <>{existingDeductibles == "Yes" && 
            <>
  <div className="existingDeductibles pt-5">

                <div className="business-deductables flex flex-col">
                  <label className="">
                    <input
                      type="checkbox"
                      checked={isBuusinessLoss}
                      onChange={(e) => setIsBusinessLoss(e.target.checked)}
                    />
                    PCI (Payment Card Information)
                  </label>
                  <label htmlFor="">
                    Entern PCI (Payment Card Information) Records Details
                  </label>
                  <div className="group flex flex-col md:flex-row">

                  <input
                    className=" border disabled:border-gray-400 border-white"
                    type="number"
                    min={1}
                    value={businessCovrageAMT}
                    onChange={(e) => setBusinessCoverAMT(e.target.value)}
                    placeholder="Enter Number Of  Records"
                    disabled={!isBuusinessLoss}
                  />

                  <input
                    className=" border disabled:border-gray-400 border-white"
                    type="number"
                    min={1}
                    value={businessCovrageDEDUCT}
                    onChange={(e) => setBusinessCoverDUDUCT(e.target.value)}
                    placeholder="Enter Number Of  Records"
                    disabled={!isBuusinessLoss}
                  />

                  </div>
               


                </div>

             
                <div className="incident-deductables flex flex-col">
                  <label className="">
                    <input
                      type="checkbox"
                      checked={isIncidentLoss}
                      onChange={(e) => setIsIncidentLoss(e.target.checked)}
                    />
                    PCI (Payment Card Information)
                  </label>
                  <label htmlFor="">
                    Entern PCI (Payment Card Information) Records Details
                  </label>
                  <div className="group flex flex-col md:flex-row">

                  <input
                    className=" border disabled:border-gray-400 border-white"
                    type="number"
                    min={1}
                    value={incidentCovrageAmt}
                    onChange={(e) => setIncidentCoverAMT(e.target.value)}
                    placeholder="Enter Number Of  Records"
                    disabled={!isIncidentLoss}
                  />

                  <input
                    className=" border disabled:border-gray-400 border-white"
                    type="number"
                    min={1}
                    value={incidentCovrageDUDUCT}
                    onChange={(e) => setIncidentCoverDUDUCT(e.target.value)}
                    placeholder="Enter Number Of  Records"
                    disabled={!isIncidentLoss}
                  />

                  </div>
               


                </div>

             
                <div className="regulatory-deductables flex flex-col">
                  <label className="">
                    <input
                      type="checkbox"
                      checked={isRegulatoryLoss}
                      onChange={(e) => setIsRegulatoryLoss(e.target.checked)}
                    />
                    PCI (Payment Card Information)
                  </label>
                  <label htmlFor="">
                    Entern PCI (Payment Card Information) Records Details
                  </label>
                  <div className="group flex flex-col md:flex-row">

                  <input
                    className=" border disabled:border-gray-400 border-white"
                    type="number"
                    min={1}
                    value={ragulatotyCovrageAmt}
                    onChange={(e) => setRegularotyCoverAMT(e.target.value)}
                    placeholder="Enter Number Of  Records"
                    disabled={!isRegulatoryLoss}
                  />

                  <input
                    className=" border disabled:border-gray-400 border-white"
                    type="number"
                    min={1}
                    value={ragulatotyCovrageDUDUCT}
                    onChange={(e) => setRegularotyCoverDUDUCT(e.target.value)}
                    placeholder="Enter Number Of  Records"
                    disabled={!isRegulatoryLoss}
                  />

                  </div>
               


                </div>

             
              </div>
                          </>
            
            }</>

      <>
        {(existingDeductibles == "No" || hasInsurance == "No") && (
            <>
              <div className="requested-coverage pt-5">
                <div className="requestedbusiness flex flex-col">
                  <label className="">
                    <input
                      type="checkbox"
                      checked={isrequstedBusinessLoss}
                      onChange={(e) => setIsRequstedBusinessLoss(e.target.checked)}
                    />
                    PCI (Payment Card Information)
                  </label>
                  <label htmlFor="">
                    Entern PCI (Payment Card Information) Records Details
                  </label>
                  <input
                    className=" border disabled:border-gray-400 border-white"
                    type="number"
                    min={1}
                    value={requstedBusinessLoss}
                    onChange={(e) => setRequstedBusinessLoss(e.target.value)}
                    placeholder="Enter Number Of  Records"
                    disabled={!isrequstedBusinessLoss}
                  />
                </div>

                <div className="requstedIncidentLoss flex flex-col">
                  <label>
                    <input
                      type="checkbox"
                      checked={isrequstedIncidentLoss}
                      onChange={(e) => setIsRequstedIncidentLoss(e.target.checked)}
                    />
                    PII (Personally Identifiable Information){" "}
                  </label>
                  <label htmlFor="">
                    Enter PII (Personally Identifiable Information) records
                    details
                  </label>
                  <input
                    className=" border disabled:border-gray-400 border-white"
                    type="number"
                    min={1}
                    value={requstedIncidentLoss}
                    onChange={(e) => setRequstedIncidentLoss(e.target.value)}
                    placeholder="Enter Number Of  Records"
                    disabled={!isrequstedIncidentLoss}
                  />
                </div>

                <div className="phirecordexposed flex flex-col">
                  <label>
                    <input
                      type="checkbox"
                      checked={isrequstedRegulatoryLoss}
                      onChange={(e) => setIsRequstedRegulatoryLoss(e.target.checked)}
                    />
                    PHI (Protected Health Information)
                  </label>
                  <label htmlFor="">
                    Enter PHI (Protected Health Information) records details
                  </label>

                  <input
                    className=" border disabled:border-gray-400 border-white"
                    type="number"
                    min={1}
                    value={requstedRegulatoryLoss}
                    onChange={(e) => setRequstedRegulatoryLoss(e.target.value)}
                    placeholder="Enter Number Of  Records"
                    disabled={!isrequstedRegulatoryLoss}
                  />
                </div>
              </div>
            </>
          )}
      </>


      <div className="flex gap-15">
       
       <button className= "bg-blue-500"  onClick={()=>prevStep()}>
         back
       </button> 


       <button className={Object.keys(errors).length === 0 ? "bg-blue-500" : "bg-gray-700"} onClick={()=>submitForm()}>
         Next
       </button>  
       
             </div>
    </>
  );
};

//   return (
//     <div>
//       <div className="form">
//         <div className="personal-records flex flex-col">
// <h3>Types of data records stored (Select all that apply)
// </h3>
//         {errors.personalRecords && <span className="text-red-500">{errors.personalRecords}</span>}
//         {/* {isPCI?<>true</>:<>false</> } {pciRecord}   {isPCIRecordExposed?<>true</>:<>false</>}    {isPHIRecordExposed?<>true</>:<>false</>} */}
//           <div className="pcirecords flex flex-col">
//             <label className="">
//               <input
//                 type="checkbox"
//                 checked={isPCI}
//                 onChange={(e) => setIsPCI(e.target.checked)}
//               />

// PCI (Payment Card Information)
//             </label>
//         <label htmlFor="">Enter PCI (Payment Card Information) records details</label>
//             <input
//               className=" border disabled:border-gray-400 border-white"
//               type="number"
//               min={1}
//               value={pciRecord}
//               onChange={(e) => setPciRecord(e.target.value)}
//               placeholder="Enter Number Of Record"
//               disabled={!isPCI}
//             />
//           </div>

//           <div className="piirecords flex flex-col">
//             <label>
//               <input
//                 type="checkbox"
//                 checked={isPII}
//                 onChange={(e) => setIsPII(e.target.checked)}
//               />
//               PII (Personally Identifiable Information)
//             </label>
//             <label htmlFor="">Enter PII (Personally Identifiable Information) records details</label>
//             <input
//               className=" border disabled:border-gray-400 border-white"
//               type="number"
//               min={1}
//               value={piiRecord}
//               onChange={(e) => setPiiRecord(e.target.value)}
//               placeholder="Enter Number Of Record"
//               disabled={!isPII}
//             />
//           </div>

//           <div className="phirecords flex flex-col">
//             <label>
//               <input
//                 type="checkbox"
//                 checked={isPHI}
//                 onChange={(e) => setIsPHI(e.target.checked)}
//               />
//               PHI (Protected Health Information)
//             </label>
//             <label htmlFor="">Enter PHI (Protected Health Information) Records Details</label>
//             <input
//               className=" border disabled:border-gray-400 border-white"
//               type="number"
//               min={1}
//               value={phiRecord}
//               onChange={(e) => setPhiRecord(e.target.value)}
//               placeholder="Enter Number Of Record"
//               disabled={!isPHI}
//             />
//           </div>
//         </div>

//         <div className="breaches pt-10 flex flex-col">
//           <div className="recent-breaches flex flex-col">
//             <label>Has your company has experienced a cyber incident in the past 6 months?</label>
//             <label>
//               <input
//                 type="radio"
//                 value="Yes"
//                 checked={recentBreach === "Yes"}
//                 onChange={(e) => setRecentBreach(e.target.value)}
//               />
//               Yes
//             </label>
//             <label>
//               <input
//                 type="radio"
//                 value="No"
//                 checked={recentBreach === "No"}
//                 onChange={(e) => setRecentBreach(e.target.value)}
//               />
//               No
//             </label>
//           </div>

//           {recentBreach == "Yes" ? (
//             <>
//               <label htmlFor="">
//                 {" "}
//                 Number of cyber incidents in the last 6 months: (Give an exact
//                 number){" "}
//               </label>
//               <input
//                 className=" border disabled:border-gray-400 border-white"
//                 type="number"
//                 min={0}
//                 max={99}
//                 maxLength={2}
//                 value={incidentCount}
//                 onChange={(e) => setIncidentCount(e.target.value)}
//                 placeholder="Enter PII Record"
//               />

//               <div className="exposedContainer pt-5">
//                 <div className="pcirecordsExposed flex flex-col">
//                   <label className="">
//                     <input
//                       type="checkbox"
//                       checked={isPCIRecordExposed}
//                       onChange={(e) => setIsPciRecordExposed(e.target.checked)}
//                     />
//                     PCI (Payment Card Information)
//                   </label>
//                    <label htmlFor="">Entern PCI (Payment Card Information) Records Details</label>
//                   <input
//                     className=" border disabled:border-gray-400 border-white"
//                     type="number"
//                     min={1}
//                     value={pciRecordExposed}
//                     onChange={(e) => setpciRecordExposed(e.target.value)}
//                     placeholder="Enter Number Of  Records"
//                     disabled={!isPCIRecordExposed}
//                   />
//                 </div>

//                 <div className="piirecordExposed flex flex-col">
//                   <label>
//                     <input
//                       type="checkbox"
//                       checked={isPIIRecordExposed}
//                       onChange={(e) => setIsPiiRecordExposed(e.target.checked)}
//                     />
// PII (Personally Identifiable Information)                  </label>
// <label htmlFor="">Enter PII (Personally Identifiable Information) records details</label>
//                   <input
//                     className=" border disabled:border-gray-400 border-white"
//                     type="number"
//                     min={1}
//                     value={piiRecordExposed}
//                     onChange={(e) => setpiiRecordExposed(e.target.value)}
//                     placeholder="Enter Number Of  Records"
//                     disabled={!isPIIRecordExposed}
//                   />
//                 </div>

//                 <div className="phirecordexposed flex flex-col">

//                   <label>
//                     <input
//                       type="checkbox"
//                       checked={isPHIRecordExposed}
//                       onChange={(e) => setIsPhiRecordExposed(e.target.checked)}
//                     />
// PHI (Protected Health Information)
//                  </label>
//                   <label htmlFor="">Enter PHI (Protected Health Information) records details</label>

//                   <input
//                     className=" border disabled:border-gray-400 border-white"
//                     type="number"
//                     min={1}
//                     value={phiRecordExposed}
//                     onChange={(e) => setphiRecordExposed(e.target.value)}
//                     placeholder="Enter Number Of  Records"
//                     disabled={!isPHIRecordExposed}
//                   />
//                 </div>
//               </div>

//               <div className="incidentFixed flex flex-col">
//                 <label>Incident fixed</label>
//                 <label>
//                   <input
//                     type="radio"
//                     value="Yes"
//                     checked={incidentFixed === "Yes"}
//                     onChange={(e) => setIncidentFixed(e.target.value)}
//                   />
//                   Yes
//                 </label>
//                 <label>
//                   <input
//                     type="radio"
//                     value="No"
//                     checked={incidentFixed === "No"}
//                     onChange={(e) => setIncidentFixed(e.target.value)}
//                   />
//                   No
//                 </label>
//                 <label>
//                   <input
//                     type="radio"
//                     value="In Progress"
//                     checked={incidentFixed === "In Progress"}
//                     onChange={(e) => setIncidentFixed(e.target.value)}
//                   />
//                   In Progress
//                 </label>

//                 {errors.incidentFixed && <span className="text-red-500">{errors.incidentFixed}</span>}

//               </div>
//             </>
//           ) : (
//             <></>
//           )}
//         </div>

//         <div className="flex gap-15">

//         <button className= "bg-blue-500"  onClick={()=>prevStep()}>
//           back
//         </button>

//         <button className={Object.keys(errors).length === 0 ? "bg-blue-500" : "bg-gray-700"} onClick={()=>submitForm()}>
//           Next
//         </button>

//               </div>
//       </div>
//     </div>
//   );
// };

export default Step4;
