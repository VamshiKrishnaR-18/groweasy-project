"use client";

import React from "react";
import { Brain, ArrowDown } from "lucide-react";

export default function AIMappingSummary() {
  const mappings = [
    { source: "Full Name", target: "Name", color: "text-blue-600" },
    { source: "Contact Info", target: "Email", color: "text-emerald-600" },
    { source: "Phone Digits", target: "Phone Number", color: "text-purple-600" },
    { source: "Company Details", target: "Company", color: "text-orange-600" },
    { source: "Status Note", target: "Lead Status", color: "text-pink-600" },
    { source: "Property", target: "Property", color: "text-indigo-600" },
    { source: "Date Added", target: "Created Date", color: "text-cyan-600" },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-2 text-blue-700">
            <Brain className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              AI Mapping Summary
            </h3>
            <p className="text-sm text-slate-500">
              How AI mapped your CSV columns to CRM fields
            </p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {mappings.map((mapping, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 rounded-xl bg-slate-50 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-700">
                  {mapping.source}
                </span>
                <ArrowDown className={`h-4 w-4 ${mapping.color}`} />
              </div>
              <span className={`text-sm font-bold ${mapping.color}`}>
                {mapping.target}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
