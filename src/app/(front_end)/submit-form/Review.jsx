import React from 'react';
import { Briefcase, User, Mail, Phone, MapPin, Globe, Users, TrendingUp, Shield, FileText, CheckSquare, AlertCircle, Building2 } from 'lucide-react';

const Review = ({ reviewData, isPdf = false, fileUrl }) => {
  const [data] = React.useState(reviewData);

  // Function to format numbers with US-style commas
  const formatNumberWithCommas = (str) => {
    if (!str || str === "" || str === null || str === undefined) return str;
    
    // Convert string to number and check if it's valid
    const num = parseFloat(str.toString().replace(/,/g, ''));
    if (isNaN(num)) return str; // Return original string if not a valid number
    
    // Format with US locale (adds commas as thousands separators)
    return num.toLocaleString('en-US');
  };

  const renderValue = (value, isTag = false) => {
    if (value === "" || value === null || value === undefined) {
      return isPdf ? "N/A" : <span className="text-gray-400 italic">Not Provided</span>;
    }
    if (React.isValidElement(value)) {
      return value;
    }
    if (Array.isArray(value)) {
      if (value.length === 0) return isPdf ? "N/A" : <span className="text-gray-400 italic">None</span>;
      if (isTag) {
        return value.map((item, index) => (
          <span key={index} className={`inline-block px-3 py-1 text-xs font-medium rounded-full mr-2 mb-2 ${isPdf ? 'border border-gray-300 text-gray-700 bg-gray-100' : 'bg-blue-100 text-blue-700'} break-words`}>
            {item}
          </span>
        ));
      }
      return value.join(", ");
    }
    return String(value);
  };

  const DetailItem = ({ label, value, Icon, fullWidth = false, isTag = false }) => {
    if (value === "" || value === null || value === undefined || (Array.isArray(value) && value.length === 0)) {
        if (isPdf) return null; // Don't render empty fields in PDF for brevity
        // return null; // Optionally, don't render empty fields on screen either
    }
    const renderedVal = renderValue(value, isTag);
    if (renderedVal === "N/A" && isPdf) return null; 

    return (
      <div className={`${fullWidth ? 'col-span-1 md:col-span-2 lg:col-span-3' : 'col-span-1'} mb-2 ${isPdf ? 'py-1' : 'py-2'}`}>
        <div className={`flex items-start ${isPdf ? 'text-xs' : 'text-sm'}`}>
          {Icon && !isPdf && <Icon className="w-4 h-4 mr-2 mt-0.5 text-gray-500" />}
          <span className={`${isPdf ? 'font-semibold text-gray-600' : 'text-gray-500'} mr-2`}>{label}:</span>
          <span className={`${isPdf ? 'text-gray-800' : 'text-gray-700 font-medium'} ${isTag && !isPdf ? '-ml-2' : ''} break-words`}>{renderedVal}</span>
        </div>
      </div>
    );
  };
  
  const Section = ({ title, children, Icon }) => (
    <div className={`${isPdf ? 'mb-4 border-t border-gray-300 pt-3' : 'bg-white rounded-lg shadow-lg p-6 mb-8 border border-gray-200'}`}>
      <div className={`flex items-center ${isPdf ? 'mb-2' : 'mb-4 pb-2 border-b border-gray-200'}`}>
        {Icon && !isPdf && <Icon className="w-6 h-6 mr-3 text-blue-600" />}
        <h2 className={`${isPdf ? 'text-base font-bold text-gray-800 cambon' : 'text-xl font-semibold text-[#272727] cambon '}`}>{title}</h2>
      </div>
      {children}
    </div>
  );

  const SubSection = ({ title, children, noBorder = false }) => (
    <div className={`${isPdf ? (noBorder ? 'mb-2' : 'mb-2 pt-1 border-t border-gray-200') : 'bg-gray-50 p-4 rounded-md mb-4 border border-gray-200'}`}>
      {title && <h3 className={`${isPdf ? 'text-xs font-semibold text-gray-700 mb-1 cambon' : 'text-md font-medium text-gray-800 mb-2 cambon'}`}>{title}</h3>}
      {children}
    </div>
  );

  if (!data) return <div className={`p-6 ${isPdf ? '' : 'text-center text-gray-500'}`}>No review data available.</div>;

  return (
    <div className={isPdf ? 'font-sans' : 'min-h-screen py-8'}>
      <div className={isPdf ? '' : 'max-w-6xl mx-auto'}>
        
        <Section title="Company Information" Icon={!isPdf ? Briefcase : null}>
          <div className={`grid grid-cols-1 ${isPdf ? 'gap-0' : 'gap-x-6 gap-y-0'} md:grid-cols-2 lg:grid-cols-3`}>
            <DetailItem label="Company Name" value={data.businessQuestions?.companyName} Icon={!isPdf ? Building2 : null} />
            <DetailItem label="Contact Name" value={data.businessQuestions?.name} Icon={!isPdf ? User : null} />
            <DetailItem label="Email" value={data.businessQuestions?.email} Icon={!isPdf ? Mail : null} />
            <DetailItem label="Phone" value={data.businessQuestions?.phone} Icon={!isPdf ? Phone : null} />
            <DetailItem label="Country" value={data.businessQuestions?.country} Icon={!isPdf ? Globe : null} />
            <DetailItem label="State/Region" value={data.businessQuestions?.region} Icon={!isPdf ? MapPin : null} />
            <DetailItem label="Employee Count" value={formatNumberWithCommas(data.businessQuestions?.employeeCount)} Icon={!isPdf ? Users : null} />
            <DetailItem label="Annual Revenue" value={formatNumberWithCommas(data.businessQuestions?.annualRevenue)} Icon={!isPdf ? TrendingUp : null} />
            <DetailItem label="Revenue FY23" value={formatNumberWithCommas(data.businessQuestions?.revenue2023)} Icon={!isPdf ? TrendingUp : null} />
            <DetailItem label="Revenue FY24" value={formatNumberWithCommas(data.businessQuestions?.revenue2022)} Icon={!isPdf ? TrendingUp : null} />
          </div>
        </Section>

        {data.businessQuestions?.insuranceCoverage?.length > 0 && (
          <Section title="Insurance Coverage & Deductibles" Icon={!isPdf ? Shield : null}>
            {data.businessQuestions.insuranceCoverage.map((coverageType, index) => {
              const coverageData = data.businessQuestions[coverageType];
              if (!coverageData || Object.values(coverageData).every(val => val === "" || val === null || val === undefined)) return null;
              
              return (
                <SubSection key={index} title={coverageType.replace(/([A-Z])/g, ' $1').trim()} noBorder={isPdf && index ===0}>
                  <div className={`grid grid-cols-1 ${isPdf ? 'gap-0' : 'gap-x-6 gap-y-0'} md:grid-cols-2`}>
                    {Object.entries(coverageData).map(([key, value]) => {
                      if (value === "" || value === null || value === undefined) return null;
                      return <DetailItem key={key} label={key.replace(/([A-Z])/g, ' $1').trim()} value={formatNumberWithCommas(value)} />;
                    })}
                  </div>
                </SubSection>
              );
            })}
          </Section>
        )}

        {(data.businessQuestions?.personalRecords?.length > 0 || data.businessQuestions?.regulations?.length > 0) && (
          <Section title="Sensitive Data & Regulations" Icon={!isPdf ? FileText : null}>
            <div className={`grid grid-cols-1 ${isPdf ? 'gap-x-3' : 'gap-6'} md:grid-cols-2`}>
              {data.businessQuestions?.personalRecords?.length > 0 && (
                <div>
                  <h3 className={`${isPdf ? 'text-sm font-semibold text-gray-700 mb-1 cambon' : 'text-lg font-medium text-gray-800 mb-3 cambon  '}`}>Personal Records Handled</h3>
                  {data.businessQuestions.personalRecords.map((recordType, index) => {
                    const recordData = data.businessQuestions[recordType];
                    if (!recordData || (recordData.records === "" && recordData.recordsExposed === "")) return null;
                    return (
                      <SubSection key={index} title={recordType} noBorder={isPdf && index === 0}>
                         <div className={`grid grid-cols-1 ${isPdf ? 'gap-0' : 'gap-x-6 gap-y-0'} sm:grid-cols-2`}>
                          <DetailItem label="Records Stored" value={formatNumberWithCommas(recordData.records)} />
                          <DetailItem label="Records Exposed" value={formatNumberWithCommas(recordData.recordsExposed)} />
                        </div>
                      </SubSection>
                    );
                  })}
                </div>
              )}
              {data.businessQuestions?.regulations?.length > 0 && (
                <div>
                  <h3 className={`${isPdf ? 'text-sm font-semibold text-gray-700 mb-1 cambon' : 'text-lg font-medium text-gray-800 mb-3 cambon'}`}>Regulatory Compliance</h3>
                   <SubSection noBorder={isPdf}>
                     <DetailItem label="Subject To" value={data.businessQuestions.regulations} isTag={true} fullWidth={true}/>
                     {data.businessQuestions.regulations.map((regulation) => {
                        const details = data.businessQuestions[regulation];
                        if (details === "" || details === null || details === undefined) return null;
                        return <DetailItem key={regulation} label={regulation} value={details} fullWidth={true}/>;
                     })}
                   </SubSection>
                </div>
              )}
            </div>
          </Section>
        )}

        {data.assessmentData?.assessmentType && data.assessmentData.assessmentType !== "None" && (
          <Section title="Cybersecurity Assessment" Icon={!isPdf ? CheckSquare : null}>
            <div className={`grid grid-cols-1 ${isPdf ? 'gap-0' : 'gap-x-6 gap-y-0'} md:grid-cols-2`}>
              <DetailItem label="Assessment Type" value={data.assessmentData.assessmentType} />
              {/* <DetailItem label="Assessment Score" value={Math.round(data.assessmentData.assessmentScore)} />
              <DetailItem label="Total Vulnerabilities Found" value={data.assessmentData.vulnerabilityData.length} /> */}
              <DetailItem 
                label="View PenTest Report" 
                value={data.assessmentData.assessmentfileUrl ? (
                  <a 
                    href={data.assessmentData.assessmentfileUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`text-blue-600 hover:text-blue-800 underline ${isPdf ? 'no-underline text-black' : ''}`}
                  >
                    View PenTest Report
                  </a>
                ) : null} 
              />
            </div>
          </Section>
        )}
        
        <Section title="Security Controls & Practices" Icon={!isPdf ? AlertCircle : null}>
            <div className={`grid grid-cols-1 ${isPdf ? 'gap-x-3' : 'gap-6'} md:grid-cols-2`}>
                <div>
                    <h3 className={`${isPdf ? 'text-sm font-semibold text-gray-700 mb-1 cambon' : 'text-lg font-medium text-gray-800 mb-3 cambon'}`}>Access Control</h3>
                    <SubSection noBorder={isPdf}>
                        <DetailItem label="MFA Usage" value={data.securityQuestions?.useMFA} isTag={true} fullWidth={true}/>
                        <DetailItem label="Remote Access for Key Employees" value={data.securityQuestions?.remoteAccess} />
                        {data.securityQuestions?.remoteAccess === 'Yes' && data.securityQuestions?.remoteAccessTypes?.length > 0 && (
                            <DetailItem label="Remotely Accessible by" value={data.securityQuestions.remoteAccessTypes} isTag={true} fullWidth={true}/>
                        )}
                        {data.securityQuestions?.remoteAccessTypes?.map(type => {
                            const count = data.securityQuestions[type];
                            if (count === "" || count === null || count === undefined) return null;
                            return <DetailItem key={type} label={`Number of ${type}`} value={count} />
                        })}
                        <DetailItem 
                          label="Special (Privileged) Access" 
                          value={
                            Array.isArray(data.securityQuestions?.specialAccess)
                              ? data.securityQuestions.specialAccess.filter(item => item !== "All of the above")
                              : data.securityQuestions?.specialAccess
                          } 
                          isTag={true} 
                          fullWidth={true}
                        />
                         <DetailItem label="Admin Accounts Locked on Failed Logins" value={data.securityQuestions?.lockAccount} />
                         <DetailItem label="Alerts for Admin Account Activity" value={data.securityQuestions?.receiveAlert || (data.securityQuestions?.noReceiveAlertApp ? "No application used" : null)} />
                    </SubSection>
                </div>

                <div>
                    <h3 className={`${isPdf ? 'text-sm font-semibold text-gray-700 mb-1 cambon' : 'text-lg font-medium text-gray-800 mb-3 cambon'}`}>Security Measures</h3>
                    <SubSection noBorder={isPdf}>
                        <DetailItem label="Cybersecurity Training Frequency" value={data.securityQuestions?.securityTraining} />
                        <DetailItem label="Security Patches Applied Within 60 Days" value={data.securityQuestions?.fixProblems} />
                        {data.securityQuestions?.fixProblems === 'No' && (
                            <DetailItem label="Will Apply Patches Within 60 Days Going Forward" value={data.securityQuestions?.updatesIn30Days} />
                        )}
                        <DetailItem label="Sensitive Data Encrypted (Rest & Transit)" value={data.securityQuestions?.dataEncryption} />
                        <DetailItem label="Data Backup Frequency" value={data.securityQuestions?.dataBacking} />
                    </SubSection>
                </div>

                <div>
                    <h3 className={`${isPdf ? 'text-sm font-semibold text-gray-700 mb-1 cambon' : 'text-lg font-medium text-gray-800 mb-3 cambon'}`}>Technical Controls</h3>
                     <SubSection noBorder={isPdf}>
                        <DetailItem label="Uses EDR/XDR/MDR Tools" value={data.securityQuestions?.edrToolsUsed} />
                        {data.securityQuestions?.edrXdrMdr === 'Yes' && (
                            <DetailItem label="EDR/XDR/MDR Tools Used" value={data.securityQuestions?.edrToolsUsed} fullWidth={true} isTag={true}/>
                        )}
                        <DetailItem label="Security Information and Event Management (SIEM)" value={data.securityQuestions?.siemSolution} />
                        {data.securityQuestions?.siemSolution === 'Yes' && (
                            <DetailItem label="SIEM Tools Used" value={data.securityQuestions?.siemToolsUsed} fullWidth={true} isTag={true}/>
                        )}
                        <DetailItem label="Uses Vulnerability Management Tools" value={data.securityQuestions?.vulnerabilityManagement} />
                        {data.securityQuestions?.vulnerabilityManagement === 'Yes' && (
                            <DetailItem label="Vulnerability Management Tools Used" value={data.technicalQuestions?.vulnerabilityToolsUsed} fullWidth={true} isTag={true}/>
                        )}
                        <DetailItem label="Performs Penetration Testing" value={data.technicalQuestions?.penTesting} />
                        {data.technicalQuestions?.penTesting === 'Yes' && (
                             <DetailItem label="Penetration Testing Frequency" value={data.technicalQuestions?.penTestingFrequency} />
                        )}
                    </SubSection>
                </div>
                 <div>
                    <h3 className={`${isPdf ? 'text-sm font-semibold text-gray-700 mb-1 cambon' : 'text-lg font-medium text-gray-800 mb-3 cambon'}`}>Supporting Documents</h3>
                     <SubSection noBorder={isPdf}>
                        <DetailItem 
                            label="Incident Report File" 
                            value={fileUrl ? (
                                <a 
                                    href={fileUrl} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className={`text-blue-600 hover:text-blue-800 underline ${isPdf ? 'no-underline text-black' : ''}`}
                                >
                                    View Report File
                                </a>
                            ) : null} 
                        />
                        {/* Debug output */}
                        {console.log("FileUrl in Review:", fileUrl)}
                    </SubSection>
                </div>
            </div>
        </Section>

      </div>
    </div>
  );
};

export default Review;