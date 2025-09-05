/*
This file implements /admin route with a simple login and reports table view.
*/
"use client";

import { useEffect, useState, useMemo } from "react";
import * as XLSX from "xlsx";

function flattenObject(obj, prefix = "") {
  const result = {};
  Object.entries(obj || {}).forEach(([key, value]) => {
    const prefKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(result, flattenObject(value, prefKey));
    } else if (
      prefKey === "recommendations.recommendations" &&
      Array.isArray(value)
    ) {
      result[prefKey] = value
        .map(
          (rec) =>
            `Recommendation: ${rec.recommendation}\nFindings: ${rec.findings}\nExample: ${rec.example}\nLikelihood Reduction: ${rec.likelihood_reduction_in_percentage}\nReduction in Total Loss: ${rec.reduction_in_total_loss}`
        )
        .join("\n\n");
    } else if (
      prefKey === "vulnerabilityData" &&
      Array.isArray(value)
    ) {
      result[prefKey] = value
        .map(
          (vuln) =>
            `Vulnerability: ${vuln["Vulnerability name"] || "N/A"}\nCVSS Score: ${vuln["CVSS Score"] || "N/A"}\nRisk Level: ${vuln["Risk Score/Level"] || "N/A"}`
        )
        .join("\n\n");
    } else {
      result[prefKey] = Array.isArray(value) ? value.join(", ") : value;
    }
  });
  return result;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [rows, setRows] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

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

  useEffect(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem("isAdmin") === "true";
    if (stored) {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetch("/api/admin/all-reports")
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            const flattened = data.data.reverse().map((item) => flattenObject(item));
            setRows(flattened);
          }
        });
    }
  }, [isAuthenticated]);

  const filteredRows = useMemo(() => {
    if (!searchQuery) {
      return rows;
    }
    return rows.filter((row) => {
      const name = row["name"] || "";
      const email = row["email"] || "";
      const company = row["company_name"] || "";
      const searchTerm = searchQuery.toLowerCase();

      return (
        name.toLowerCase().includes(searchTerm) ||
        email.toLowerCase().includes(searchTerm) ||
        company.toLowerCase().includes(searchTerm)
      );
    });
  }, [rows, searchQuery]);

  const { columns, inputColumnCount, outputColumnCount } = useMemo(() => {
    const colSet = new Set();
    const orderedKeys = [];
    rows.forEach((row) => {
      Object.keys(row).forEach((key) => {
        if (!colSet.has(key)) {
          colSet.add(key);
          orderedKeys.push(key);
        }
      });
    });

    const allCols = orderedKeys.filter(key => 
        !key.includes('buffer') && 
        !key.includes('_id') && 
        !key.toLowerCase().includes('stepcompleted') &&
        !key.toLowerCase().includes('company_name') &&
        !key.toLowerCase().includes('__v') &&
        !key.toLowerCase().includes('userid') &&
        !key.toLowerCase().includes('uniqueid') 
    );

    const separatorIndex = allCols.findIndex(col => col.toLowerCase().includes('incidentfileurl'));
    
    const displayCols = allCols.filter(col => !col.toLowerCase().includes('incidentfileurl'));

    const createdAtCol = displayCols.find(col => col.toLowerCase() === 'createdat');
    let finalCols;
    if (createdAtCol) {
      finalCols = [
        'Sr. No.',
        createdAtCol,
        ...displayCols.filter(col => col.toLowerCase() !== 'createdat')
      ];
    } else {
      finalCols = ['Sr. No.', ...displayCols];
    }
    
    const finalSeparatorIndex = separatorIndex + 1;

    const inputCount = separatorIndex !== -1 ? finalSeparatorIndex : finalCols.length;
    const outputCount = separatorIndex !== -1 ? finalCols.length - inputCount : 0;

    return { columns: finalCols, inputColumnCount: inputCount, outputColumnCount: outputCount };
  }, [rows]);


  const formatCellValue = (value) => {
    if (value === undefined || value === null) return '';
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (Array.isArray(value)) {
      return value.join(', ');
    }
    return value.toString();
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    if (isNaN(date)) {
      return "Invalid Date";
    }
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}-${month}-${year} ${hours}:${minutes}`;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === "admin" && password === "ekarigar123") {
      setIsAuthenticated(true);
      localStorage.setItem("isAdmin", "true");
      setError("");
    } else {
      setError("Invalid credentials");
    }
  };

  const handleExport = () => {
    const rowsToExport = filteredRows.map((row, idx) => {
      const newRow = {};
      columns.forEach(col => {
        const header = col;
        if (col === 'Sr. No.') {
          newRow[header] = filteredRows.length - idx;
        } else if (col === 'createdAt') {
          newRow[header] = formatDateTime(row[col]);
        } else if (col === 'primaryIndustry') {
          newRow[header] = industries[row[col]] || row[col];
        } else {
          newRow[header] = formatCellValue(row[col]);
        }
      });
      return newRow;
    });

    const worksheet = XLSX.utils.json_to_sheet(rowsToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Reports");
    XLSX.writeFile(workbook, "UserReports.xlsx");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("isAdmin");
    setUsername("");
    setPassword("");
    setError("");
    setRows([]);
    setSearchQuery("");
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
        <div className="bg-white p-6 rounded shadow-lg w-full max-w-sm">
          <h2 className="text-xl font-bold mb-4 text-center">Admin Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              className="w-full mb-3 border p-2 rounded"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full mb-3 border p-2 rounded"
              required
            />
            {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  

  return (
    <div className="p-4 text-sm">
      <style>
        {`
          td {
            white-space: pre-line !important;
            vertical-align: top;
            max-width: 400px;
            padding: 12px !important;
          }
        `}
      </style>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold cambon text-black">All User Reports</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 cursor-pointer hover:bg-red-700 text-white py-2 px-4 rounded font-medium"
        >
          Logout
        </button>
      </div>
      <div className="flex justify-between sm:flex-row flex-col-reverse items-center">
      <input
        type="text"
        placeholder="Search by name, email, or company name..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full max-w-md mb-4 p-2 border rounded text-black bg-white"
      />
      <button
        onClick={handleExport}
        className="mb-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded w-full sm:w-auto"
      >
        Export to Excel
      </button>
      </div>
      <div className="border rounded bg-white text-black h-[75vh]">
        <div className="overflow-auto h-full">
          <table className="table-auto text-xs whitespace-nowrap min-w-max relative">
            <thead className="bg-gray-200 sticky top-0 z-10">
              <tr>
                {inputColumnCount > 0 && (
                  <th colSpan={inputColumnCount} className="px-3 py-2 border border-black cambon text-black bg-gray-200 text-left">
                    <span className="sticky left-[50%]">Input</span>
                  </th>
                )}
                {outputColumnCount > 0 && (
                  <th colSpan={outputColumnCount} className="px-3 py-2 border border-black cambon text-black bg-gray-200 text-right">
                    <span className="sticky right-[50%]">Output</span>
                  </th>
                )}
              </tr>
              <tr>
                {columns.map((col) => (
                  <th key={col} className="px-3 py-2 border cambon text-black bg-gray-200">
                    {(col)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, idx) => (
                <tr key={idx} className="even:bg-gray-100">
                  {columns.map((col) => (
                    <td key={col} className="px-3 py-2 border">
                      {col === 'Sr. No.' ? (
                        filteredRows.length - idx
                      ) : col === 'recommendations.recommendations' ? (
                        <textarea 
                          readOnly 
                          style={{ width: '20rem', height: '100%', overflowY: 'auto' }}
                          value={formatCellValue(row[col])}
                        />
                      ) : col === 'vulnerabilityData' ? (
                        <textarea 
                          readOnly 
                          style={{ width: '20rem', height: '100%', overflowY: 'auto' }}
                          value={formatCellValue(row[col])}
                        />
                      ) : col === 'createdAt' ? (
                        formatDateTime(row[col])
                      ) : col === 'primaryIndustry' ? (
                        industries[row[col]] || row[col]
                      ) : (
                        formatCellValue(row[col])
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 