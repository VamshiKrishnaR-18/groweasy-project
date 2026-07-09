"use client";

import React from "react";
import {
  FileSpreadsheet,
  HardDrive,
  Rows3,
  CalendarClock,
  Trash2,
} from "lucide-react";

interface FileCardProps {
  file: File;
  totalRows: number;
  totalColumns: number;
  onRemove: () => void;
  disabled?: boolean;
}

export default function FileCard({
  file,
  totalRows,
  totalColumns,
  onRemove,
  disabled = false,
}: FileCardProps) {
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
      return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-emerald-100 p-4">
            <FileSpreadsheet className="h-8 w-8 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {file.name}
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              CSV uploaded successfully
            </p>
          </div>
        </div>
        <button
          disabled={disabled}
          onClick={onRemove}
          className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" />
          Remove
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t border-slate-200 bg-slate-50 p-6 md:grid-cols-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <HardDrive className="h-4 w-4" />
            <span className="text-xs uppercase tracking-wide font-semibold">
              Size
            </span>
          </div>
          <p className="font-semibold text-slate-800">
            {formatFileSize(file.size)}
          </p>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <Rows3 className="h-4 w-4" />
            <span className="text-xs uppercase tracking-wide font-semibold">
              Rows
            </span>
          </div>
          <p className="font-semibold text-slate-800">
            {totalRows}
          </p>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <FileSpreadsheet className="h-4 w-4" />
            <span className="text-xs uppercase tracking-wide font-semibold">
              Columns
            </span>
          </div>
          <p className="font-semibold text-slate-800">
            {totalColumns}
          </p>
        </div>
        <div>
          <div className="mb-2 flex items-center gap-2 text-slate-500">
            <CalendarClock className="h-4 w-4" />
            <span className="text-xs uppercase tracking-wide font-semibold">
              Uploaded
            </span>
          </div>
          <p className="font-semibold text-slate-800">
            Just now
          </p>
        </div>
      </div>
    </div>
  );
}
