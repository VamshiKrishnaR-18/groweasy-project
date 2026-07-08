"use client";

import React from "react";
import { useDropzone, DropzoneRootProps, DropzoneInputProps } from "react-dropzone";
import {
  UploadCloud,
  FileSpreadsheet,
  AlertCircle,
  Download,
  Sparkles,
} from "lucide-react";

interface UploadModalProps {
  error?: string | null;
  getRootProps: <T extends DropzoneRootProps>(props?: T) => T;
  getInputProps: <T extends DropzoneInputProps>(props?: T) => T;
  isDragActive: boolean;
}

export default function UploadModal({
  error,
  getRootProps,
  getInputProps,
  isDragActive,
}: UploadModalProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white shadow-xl">

      {/* Header */}

      <div className="border-b border-slate-200 p-8">

        <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1 text-sm font-semibold text-blue-700">
          <Sparkles className="h-4 w-4" />
          AI Powered Import
        </div>

        <h1 className="mt-5 text-4xl font-bold text-slate-900">
          Import Leads via CSV
        </h1>

        <p className="mt-3 max-w-2xl text-slate-500">
          Upload any CSV format and let AI automatically detect columns,
          validate records, and convert them into GrowEasy CRM fields.
        </p>

      </div>

      {/* Upload */}

      <div className="p-8">

        <div
          {...getRootProps()}
          className={`group cursor-pointer rounded-3xl border-2 border-dashed transition-all duration-300

          ${
            isDragActive
              ? "border-blue-500 bg-blue-50 scale-[1.01] shadow-lg"
              : "border-slate-300 hover:border-blue-400 hover:bg-slate-50"
          }`}
        >
          <input {...getInputProps()} />

          <div className="flex min-h-[380px] flex-col items-center justify-center px-8 text-center">

            <div
              className={`rounded-full p-6 transition-all duration-300

              ${
                isDragActive
                  ? "bg-blue-100"
                  : "bg-slate-100 group-hover:bg-blue-100"
              }`}
            >
              <UploadCloud
                className={`h-14 w-14

                ${
                  isDragActive
                    ? "text-blue-600"
                    : "text-slate-500 group-hover:text-blue-600"
                }`}
              />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-slate-900">
              {isDragActive
                ? "Drop your CSV here"
                : "Drag & Drop your CSV"}
            </h2>

            <p className="mt-3 max-w-lg text-slate-500">
              Upload any CRM export, Facebook Leads, Google Ads export,
              Excel sheet, or any CSV. AI will intelligently map the fields.
            </p>

            <button
              type="button"
              className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow transition hover:bg-blue-700"
            >
              Browse Files
            </button>

            <div className="mt-8 flex flex-wrap justify-center gap-3">

              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                CSV
              </span>

              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                UTF-8
              </span>

              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                Max 5 MB
              </span>

            </div>

            <button
              type="button"
              className="mt-8 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
            >
              <Download className="h-4 w-4" />
              Download Sample CSV
            </button>

          </div>

        </div>

        {error && (

          <div className="mt-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4">

            <AlertCircle className="h-5 w-5 text-red-600" />

            <p className="text-sm font-medium text-red-700">
              {error}
            </p>

          </div>

        )}

      </div>

      {/* Footer */}

      <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-8 py-5">

        <div className="flex items-center gap-2 text-sm text-slate-500">

          <FileSpreadsheet className="h-4 w-4" />

          Supports Facebook Leads, Google Ads, Excel &
          custom CSV exports.

        </div>

        <div className="text-sm text-slate-400">
          AI Mapping Enabled
        </div>

      </div>

    </div>
  );
}