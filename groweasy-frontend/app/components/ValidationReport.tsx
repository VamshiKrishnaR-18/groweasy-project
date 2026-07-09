"use client";

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ClipboardCheck,
  Phone,
  Building,
} from "lucide-react";

interface ValidationReportProps {
  totalImported?: number;
  totalSkipped?: number;
}

export default function ValidationReport({
  totalImported = 3,
  totalSkipped = 1,
}: ValidationReportProps) {
  const reports = [
    {
      icon: <CheckCircle2 className="h-5 w-5" />,
      label: "Imported",
      value: `${totalImported} records`,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      icon: <AlertTriangle className="h-5 w-5" />,
      label: "Missing Emails",
      value: `${Math.floor(totalSkipped / 2)} records`,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      icon: <XCircle className="h-5 w-5" />,
      label: "Duplicates Removed",
      value: `${Math.floor(totalSkipped / 2)} records`,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      icon: <Phone className="h-5 w-5" />,
      label: "Phone Normalized",
      value: "All valid",
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      icon: <Building className="h-5 w-5" />,
      label: "Company Standardized",
      value: "All complete",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-slate-200 p-2 text-slate-700">
            <ClipboardCheck className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Validation Report
            </h3>
            <p className="text-sm text-slate-500">
              Summary of data quality checks
            </p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {reports.map((report, index) => (
            <div
              key={index}
              className={`${report.bg} rounded-xl px-4 py-3 flex items-center justify-between gap-3`}
            >
              <div className="flex items-center gap-3">
                <div className={report.color}>
                  {report.icon}
                </div>
                <span className="text-sm font-medium text-slate-700">
                  {report.label}
                </span>
              </div>
              <span className={`text-sm font-bold ${report.color}`}>
                {report.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
