"use client";

import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileText, AlertCircle, CheckCircle, Loader2 } from "lucide-react";
import Papa from "papaparse";
import { Virtuoso } from "react-virtuoso";



export default function CSVImporter() {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [csvData, setCsvData] = useState<{ headers: string[]; rows: any[] } | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [importStats, setImportStats] = useState<{ totalImported: number; totalSkipped: number } | null>(null);
  const [finalRecords, setFinalRecords] = useState<any[] | null>(null);

  const onDrop = useCallback((acceptedFiles: File[], rejectedFiles: any[]) => {
    resetState();

    if (rejectedFiles.length > 0) {
      setError("Please upload a valid CSV file.");
      return;
    }

    if (acceptedFiles.length > 0) {
      const selectedFile = acceptedFiles[0];
      if (selectedFile.type === "text/csv" || selectedFile.name.endsWith(".csv")) {
        setFile(selectedFile);

        Papa.parse(selectedFile, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            if (results.data && results.data.length > 0) {
              const headers = Object.keys(results.data[0] as object);
              setCsvData({ headers, rows: results.data });
            } else {
              setError("The CSV file appears to be empty.");
            }
          },
          error: () => setError("Failed to parse the CSV file.")
        });
      } else {
        setError("Only .csv files are supported.");
      }
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "text/csv": [".csv"] },
    maxFiles: 1,
  });

  const resetState = () => {
    setFile(null);
    setError(null);
    setCsvData(null);
    setImportStats(null);
    setFinalRecords(null);
    setIsProcessing(false);
  };

  const handleConfirmImport = async () => {
    if (!file) return;

    setIsProcessing(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://localhost:3001/api/process-csv", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to process the CSV.");
      }

      if (result.success) {
        setFinalRecords(result.data);
        setImportStats(result.stats);
      }
    } catch (err: any) {
      setError(err.message || "Failed to connect to the server.");
    } finally {
      setIsProcessing(false);
    }
  };

  // NEW: Virtualized Row Component for the Preview Table
  const VirtualizedRow = ({ index, style, headers, rows }: {
    index: number; style: React.CSSProperties; headers: string[];
    rows: any[];
  }) => {
    if (!csvData) return null;
    const row = rows[index];

    return (
      <div style={style} className="flex border-b border-gray-100 hover:bg-gray-50 items-center">
        {headers.map((header, colIndex) => (
          <div key={colIndex} className="w-48 flex-shrink-0 px-4 text-sm text-gray-600 truncate">
            {row[header] || <span className="text-gray-300 italic">empty</span>}
          </div>
        ))}
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 py-10 px-4">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <div className="mx-auto max-w-5xl">

          <div className="mb-10 text-center">
            <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700">
              AI Powered CRM Importer
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Import Leads via CSV</h1>
            <p className="text-gray-500 mt-2">Upload a CSV file to bulk import leads into the CRM.</p>
          </div>

          {/* Step 1: Upload Area */}
          {!file && !finalRecords && (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl h-[320px] text-center cursor-pointer transition-colors
              ${isDragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400 bg-white"}`}
            >
              <input {...getInputProps()} />    
              <UploadCloud className="mx-auto h-16 w-16 text-blue-500 mb-4" />
              <p className="text-lg font-medium text-gray-900">
                {isDragActive ? "Drop the CSV here..." : "Drop your CSV file here"}
              </p>
              <p className="text-sm text-gray-500 mt-1">or click to browse files</p>

              {error && (
                <div className="flex items-center justify-center text-red-500 mt-4 space-x-2">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}
            </div>
          )}

          {/* Step 2 & 3: File Preview & Confirm */}
          {file && !finalRecords && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-sm text-gray-500">
                      {(file.size / 1024).toFixed(2)} KB • {csvData?.rows.length || 0} rows found
                    </p>
                  </div>
                </div>
                <button onClick={resetState} disabled={isProcessing} className="text-sm text-red-600 hover:text-red-700 font-medium disabled:opacity-50">
                  Remove File
                </button>
              </div>

              {error && (
                <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5" />
                  <span>{error}</span>
                </div>
              )}

              {/* NEW: Virtualized Table Implementation */}
              {csvData && (
                <div className="border border-gray-200 rounded-lg overflow-hidden flex-grow bg-white">
                  <div className="overflow-x-auto w-full">
                    {/* Dynamic width based on column count to allow horizontal scrolling */}
                    <div style={{ width: `${csvData.headers.length * 192}px`, minWidth: '100%' }}>

                      {/* Fixed Header */}
                      <div className="flex bg-gray-100 border-b border-gray-200">
                        {csvData.headers.map((header, index) => (
                          <div key={index} className="w-48 flex-shrink-0 px-4 py-3 font-semibold text-sm text-gray-700 truncate">
                            {header}
                          </div>
                        ))}
                      </div>

                      {/* Virtualized Body */}
                      <Virtuoso
                        style={{ height: 400 }}
                        totalCount={csvData.rows.length}
                        itemContent={(index) => {
                          const row = csvData.rows[index];

                          return (
                            <div className="flex border-b border-gray-100 hover:bg-gray-50 items-center">
                              {csvData.headers.map((header, colIndex) => (
                                <div
                                  key={colIndex}
                                  className="w-48 flex-shrink-0 px-4 py-3 text-sm text-gray-600 truncate"
                                >
                                  {row[header] || (
                                    <span className="text-gray-300 italic">empty</span>
                                  )}
                                </div>
                              ))}
                            </div>
                          );
                        }}
                      />

                    </div>
                  </div>
                  <div className="bg-gray-50 py-2 text-center text-xs text-blue-600 font-medium border-t border-gray-200">
                    ⚡ Virtualized rendering active: Scroll smoothly through all {csvData.rows.length} rows.
                  </div>
                </div>
              )}

              <div className="mt-6 flex justify-end space-x-4">
                <button onClick={resetState} disabled={isProcessing} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50">
                  Cancel
                </button>
                <button
                  onClick={handleConfirmImport}
                  disabled={isProcessing}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm font-medium flex items-center space-x-2 disabled:opacity-70 min-w-[160px] justify-center"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Processing AI...</span>
                    </>
                  ) : (
                    <span>Confirm Import</span>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Display Final AI Parsed Result */}
          {finalRecords && importStats && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 text-green-600">
                  <CheckCircle className="w-8 h-8" />
                  <h2 className="text-2xl font-bold text-gray-900">Import Complete</h2>
                </div>
                <button onClick={resetState} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                  Import Another File
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <p className="text-sm text-blue-600 font-medium mb-1">Successfully Parsed Records</p>
                  <p className="text-3xl font-bold text-blue-900">{importStats.totalImported}</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                  <p className="text-sm text-orange-600 font-medium mb-1">Skipped Records (Invalid/Missing Data)</p>
                  <p className="text-3xl font-bold text-orange-900">{importStats.totalSkipped}</p>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="max-h-[500px] overflow-y-auto overflow-x-auto relative">
                  <table className="w-full text-left border-collapse text-sm whitespace-nowrap">
                    <thead className="bg-gray-100 sticky top-0 z-10 shadow-sm">
                      <tr>
                        <th className="py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">Name</th>
                        <th className="py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">Email</th>
                        <th className="py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">Mobile</th>
                        <th className="py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">Status</th>
                        <th className="py-3 px-4 font-semibold text-gray-700 border-b border-gray-200">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {finalRecords.length > 0 ? (
                        finalRecords.map((record, idx) => (
                          <tr key={idx} className="hover:bg-gray-50">
                            <td className="py-3 px-4 text-gray-900 font-medium">{record.name || "-"}</td>
                            <td className="py-3 px-4 text-gray-600">{record.email || "-"}</td>
                            <td className="py-3 px-4 text-gray-600">{record.country_code} {record.mobile_without_country_code || "-"}</td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
                                {record.crm_status || "UNKNOWN"}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-gray-500 max-w-xs truncate" title={record.crm_note}>
                              {record.crm_note || "-"}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-gray-500">No valid records could be extracted.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}