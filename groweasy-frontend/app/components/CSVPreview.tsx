"use client";

import React from "react";
import { Loader2, ArrowRight } from "lucide-react";
import { Virtuoso } from "react-virtuoso";
import FileCard from "./FileCard";

interface CSVPreviewProps {
  file: File;
  csvData: {
    headers: string[];
    rows: any[];
  };

  isProcessing: boolean;

  onCancel: () => void;
  onImport: () => void;
}

export default function CSVPreview({
  file,
  csvData,
  isProcessing,
  onCancel,
  onImport,
}: CSVPreviewProps) {
  return (
    <div className="space-y-6">
      {/* File Summary */}

      <FileCard
        file={file}
        totalRows={csvData.rows.length}
        totalColumns={csvData.headers.length}
        onRemove={onCancel}
        disabled={isProcessing}
      />

      {/* Preview */}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Header */}

        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">

          <div className="flex items-center justify-between">

            <div>

              <h2 className="text-xl font-semibold text-slate-900">
                CSV Preview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Review the uploaded data before sending it to AI.
              </p>

            </div>

            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
              {csvData.rows.length} Rows
            </span>

          </div>

        </div>

        {/* Table */}

        <div className="overflow-x-auto">

          <div
            style={{
              width: `${csvData.headers.length * 190}px`,
              minWidth: "100%",
            }}
          >
            {/* Sticky Header */}

            <div className="sticky top-0 z-20 flex border-b border-slate-200 bg-slate-100">

              {csvData.headers.map((header, index) => (
                <div
                  key={index}
                  className="w-48 flex-shrink-0 border-r border-slate-200 px-4 py-3 text-sm font-semibold uppercase tracking-wide text-slate-700"
                >
                  {header}
                </div>
              ))}

            </div>

            {/* Virtualized Rows */}

            <Virtuoso
              style={{
                height: 450,
              }}
              totalCount={csvData.rows.length}
              itemContent={(index) => {
                const row = csvData.rows[index];

                return (
                  <div className="flex border-b border-slate-100 hover:bg-slate-50">

                    {csvData.headers.map((header, colIndex) => (

                      <div
                        key={colIndex}
                        className="w-48 flex-shrink-0 border-r border-slate-100 px-4 py-3 text-sm text-slate-600"
                      >
                        {row[header] ? (
                          row[header]
                        ) : (
                          <span className="italic text-slate-300">
                            —
                          </span>
                        )}
                      </div>

                    ))}

                  </div>
                );
              }}
            />

          </div>

        </div>

        {/* Footer */}

        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-6 py-4">

          <div className="text-sm text-slate-500">
            Please verify the uploaded records before AI extraction.
          </div>

          <div className="flex gap-3">

            <button
              onClick={onCancel}
              disabled={isProcessing}
              className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 font-medium text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              onClick={onImport}
              disabled={isProcessing}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 font-semibold text-white shadow transition hover:bg-blue-700 disabled:opacity-60"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processing AI...
                </>
              ) : (
                <>
                  Import with AI
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}