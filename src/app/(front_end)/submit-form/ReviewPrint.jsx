import React from 'react'

const ReviewPrint = ({reviewData, fileUrl}) => {
  const [data] = React.useState(reviewData)    

    // Function to format numbers with US-style commas
    const formatNumberWithCommas = (str) => {
      if (!str || str === "" || str === null || str === undefined) return str;
      
      // Convert string to number and check if it's valid
      const num = parseFloat(str.toString().replace(/,/g, ''));
      if (isNaN(num)) return str; // Return original string if not a valid number
      
      // Format with US locale (adds commas as thousands separators)
      return num.toLocaleString('en-US');
    };

  const styles = {
    container: {
      backgroundColor: '#ffffff',
      padding: '0',
      width: '100%',
    },
    innerContainer: {
      width: '100%',
      padding: '0'
    },
    section: {
      backgroundColor: '#f9fafb',
      borderRadius: '0.375rem',
      boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)',
      padding: '1rem',
      border: '1px solid #e5e7eb',
      marginBottom: '1rem'
    },
    heading: {
      fontSize: '1.125rem',
      fontWeight: 'bold',
      color: '#111827',
      borderBottom: '1px solid #e5e7eb',
      paddingBottom: '0.5rem',
      marginBottom: '1rem',
      fontFamily: 'Cambon'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(1, 1fr)',
      gap: '0.75rem'
    },
    gridItem: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    },
    label: {
      color: '#4b5563',
      marginRight: '0.375rem',
      fontSize: '0.75rem',
      fontWeight: '500'
    },
    value: {
      color: '#111827',
      fontSize: '0.75rem'
    },
    subSection: {
      backgroundColor: '#ffffff',
      padding: '0.75rem',
      borderRadius: '0.25rem',
      marginBottom: '0.75rem',
      border: '1px solid #e5e7eb',

    },
    subHeading: {
      fontSize: '0.875rem',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '0.5rem',
      fontFamily: 'Cambon'
    },
    tag: {
      backgroundColor: '#dbeafe',
      color: '#1e40af',
      padding: '0.125rem 0.5rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      display: 'inline-block',
      margin: '0.125rem',
      fontWeight: '500'
    }
  };

  const renderValue = (value) => {
    if (value === "" || value === null || value === undefined) {
      return null;
    }
    if (typeof value === 'string' && value.startsWith('http')) {
      return 'View Report File';
    }
    if (Array.isArray(value)) {
      return value.length > 0 ? value.join(", ") : null;
    }
    return value;
  };

  return (
    <div style={styles.container}>
      <div style={styles.innerContainer}>
        <div style={{ ...styles.section, marginBottom: '1rem' }}>
          <h2 style={styles.heading}>Company Information</h2>
          <div style={{ ...styles.grid, gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div style={styles.gridItem}>
              <div>
                <span style={styles.label}>Company Name:</span>
                <span style={styles.value}>{renderValue(data.businessQuestions.companyName)}</span>
              </div>
              <div>
                <span style={styles.label}>Contact Name:</span>
                <span style={styles.value}>{renderValue(data.businessQuestions.name)}</span>
              </div>
              <div>
                <span style={styles.label}>Email:</span>
                <span style={styles.value}>{renderValue(data.businessQuestions.email)}</span>
              </div>
              <div>
                <span style={styles.label}>Phone:</span>
                <span style={styles.value}>{renderValue(data.businessQuestions.phone)}</span>
              </div>
            </div>
            <div style={{ ...styles.gridItem, borderLeft: '1px solid #e5e7eb', borderRight: '1px solid #e5e7eb', padding: '0 0.75rem' }}>
              <div>
                <span style={styles.label}>Country:</span>
                <span style={styles.value}>{renderValue(data.businessQuestions.country)}</span>
              </div>
              <div>
                <span style={styles.label}>Region:</span>
                <span style={styles.value}>{renderValue(data.businessQuestions.region)}</span>
              </div>
              <div>
                <span style={styles.label}>Employee Count:</span>
                <span style={styles.value}>{renderValue(formatNumberWithCommas(data.businessQuestions.employeeCount))}</span>
              </div>
              <div>
                <span style={styles.label}>Annual Revenue:</span>
                <span style={styles.value}>{renderValue(formatNumberWithCommas(data.businessQuestions.annualRevenue))}</span>
              </div>
            </div>
            <div style={styles.gridItem}>
              <div>
                <span style={styles.label}>Revenue 2023:</span>
                <span style={styles.value}>{renderValue(formatNumberWithCommas(data.businessQuestions.revenue2023))}</span>
              </div>
              <div>
                <span style={styles.label}>Revenue 2022:</span>
                <span style={styles.value}>{renderValue(formatNumberWithCommas(data.businessQuestions.revenue2022))}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Loss & Deductible Section */}
        {(data.businessQuestions.insuranceCoverage?.length > 0) && (
          <div style={styles.section}>
            <h2 style={styles.heading}>Loss & Deductible</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {data.businessQuestions.insuranceCoverage.map((coverage, index) => {
                const coverageData = data.businessQuestions[coverage];
                if (!coverageData) return null;

                const hasValues = Object.values(coverageData).some(value => 
                  value !== "" && value !== null && value !== undefined
                );

                if (!hasValues) return null;

                return (
                  <div key={index}>
                    <div style={styles.subSection}>
                      <h3 style={styles.subHeading}>{coverage}</h3>
                      <div style={{ ...styles.grid, gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                        {Object.entries(coverageData).map(([key, value], idx) => {
                          if (!value || value === "") return null;
                          
                          return (
                            <div key={key} style={{ display: 'flex', alignItems: 'center' }}>
                              <div style={{ flex: 1 }}>
                                <span style={styles.label}>{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                                <span style={styles.value}>{formatNumberWithCommas(value)}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    {index < data.businessQuestions.insuranceCoverage.length - 1 && (
                      <div style={{ borderBottom: '1px solid #e5e7eb', margin: '0.75rem 0' }}></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Records & Regulations Section */}
        {(data.businessQuestions.personalRecords?.length > 0 || data.businessQuestions.regulations?.length > 0) && (
          <div style={styles.section}>
            <h2 style={styles.heading}>Records & Regulations</h2>
            <div style={{ ...styles.grid, gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
              {data.businessQuestions.personalRecords?.length > 0 && (
                <div style={{ borderRight: '1px solid #e5e7eb', paddingRight: '0.75rem' }}>
                  <h3 style={styles.subHeading}>Personal Records</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                    {data.businessQuestions.personalRecords.map((record, index) => {
                      const recordData = data.businessQuestions[record];
                      if (!recordData) return null;

                      const hasValues = Object.values(recordData).some(value => 
                        value !== "" && value !== null && value !== undefined
                      );

                      if (!hasValues) return null;

                      return (
                        <div key={index} style={styles.subSection}>
                          <span style={styles.value}>{record}</span>
                          <div style={{ marginTop: '0.375rem', fontSize: '0.75rem', color: '#4b5563' }}>
                            {recordData.records && (
                              <div>Records: <span style={{ fontWeight: '500' }}>{formatNumberWithCommas(recordData.records)}</span></div>
                            )}
                            {recordData.recordsExposed && (
                              <div>Exposed: <span style={{ fontWeight: '500' }}>{formatNumberWithCommas(recordData.recordsExposed)}</span></div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              {data.businessQuestions.regulations?.length > 0 && (
                <div style={{ paddingLeft: '0.75rem' }}>
                  <h3 style={styles.subHeading}>Regulations</h3>
                  <div style={{ marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                      {data.businessQuestions.regulations.map((regulation, index) => (
                        <span key={index} style={styles.tag}>
                          {regulation}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
                    {data.businessQuestions.regulations.map((regulation, index) => {
                      const regulationValue = data.businessQuestions[regulation];
                      if (!regulationValue || regulationValue === "") return null;

                      return (
                        <div key={index} style={styles.subSection}>
                          <span style={styles.value}>{regulation}</span>
                          <span style={{ marginLeft: '0.375rem', color: '#4b5563', fontSize: '0.75rem' }}>({regulationValue})</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Assessment Section */}
        {data.assessmentData.assessmentType !== "None" && (
          <div style={styles.section}>
            <h2 style={styles.heading}>Assessment</h2>
            <div style={{ ...styles.grid, gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
              <div>
                <span style={styles.label}>Assessment Type:</span>
                <span style={styles.value}>{data.assessmentData.assessmentType}</span>
              </div>
              <div>
                <span style={styles.label}>Assessment Score:</span>
                <span style={styles.value}>{data.assessmentData.assessmentScore}</span>
              </div>
            </div>
          </div>
        )}

        {/* Security Questions Section */}
        <div style={styles.section}>
          <h2 style={styles.heading}>Security Information</h2>
          <div style={{ ...styles.grid, gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
            {/* Access Control */}
            <div>
              <h3 style={styles.subHeading}>Access Control</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {data.securityQuestions.useMFA && (
                  <div>
                    <span style={styles.label}>MFA Usage:</span>
                    <div style={{ marginTop: '0.25rem' }}>
                      {data.securityQuestions.useMFA.map((item, index) => (
                        <div key={index} style={{ ...styles.value, ...styles.subSection, marginTop: '0.25rem' }}>{item}</div>
                      ))}
                    </div>
                  </div>
                )}
                {data.securityQuestions.remoteAccess && (
                  <div>
                    <span style={styles.label}>Remote Access:</span>
                    <span style={styles.value}>{data.securityQuestions.remoteAccess}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Training & Procedures */}
            <div>
              <h3 style={styles.subHeading}>Training & Procedures</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {data.securityQuestions.securityTraining && (
                  <div>
                    <span style={styles.label}>Security Training:</span>
                    <span style={styles.value}>{data.securityQuestions.securityTraining}</span>
                  </div>
                )}
                {data.securityQuestions.dataBacking && (
                  <div>
                    <span style={styles.label}>Data Backup Frequency:</span>
                    <span style={styles.value}>{data.securityQuestions.dataBacking}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Security Tools */}
            <div>
              <h3 style={styles.subHeading}>Security Tools</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {data.securityQuestions.edrToolsUsed && (
                  <div>
                    <span style={styles.label}>EDR Tools:</span>
                    <span style={styles.value}>{data.securityQuestions.edrToolsUsed}</span>
                  </div>
                )}
                {data.securityQuestions.dataEncryption && (
                  <div>
                    <span style={styles.label}>Data Encryption:</span>
                    <span style={styles.value}>{data.securityQuestions.dataEncryption}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Incident Response */}
            <div>
              <h3 style={styles.subHeading}>Incident Response</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {data.securityQuestions.receiveAlert && (
                  <div>
                    <span style={styles.label}>Alert Response Time:</span>
                    <span style={styles.value}>{data.securityQuestions.receiveAlert}</span>
                  </div>
                )}
                {data.securityQuestions.lockAccount && (
                  <div>
                    <span style={styles.label}>Account Locking:</span>
                    <span style={styles.value}>{data.securityQuestions.lockAccount}</span>
                  </div>
                )}
                {fileUrl && (
                  <div>
                    <span style={styles.label}>Incident Report File:</span>
                    <span style={styles.value}>{fileUrl}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewPrint;