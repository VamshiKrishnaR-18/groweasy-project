"use client";

import React from "react";
import { CheckCircle2, RotateCcw } from "lucide-react";
import StatsCards from "./StatsCards";
import StatusBadge from "./StatusBadge";

interface ImportStats {
  totalImported: number;
  totalSkipped: number;
}

interface FinalRecord {
  name?: string;
  email?: string;
  country_code?: string;
  mobile_without_country_code?: string;
  company?: string;
  crm_status?: string;
  crm_note?: string;
}

interface ImportResultProps {
  finalRecords: FinalRecord[];
  importStats: ImportStats;
  onReset: () => void;
}

export default function ImportResult({
  finalRecords,
  importStats,
  onReset,
}: ImportResultProps) {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-emerald-100 p-3">
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Import Complete
            </h2>

            <p className="text-slate-500">
              AI successfully processed your CSV file.
            </p>
          </div>
        </div>

        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" />
          Import Another File
        </button>
      </div>

      {/* Statistics */}
      <StatsCards
        totalImported={importStats.totalImported}
        totalSkipped={importStats.totalSkipped}
      />

      {/* Result Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4">
          <h3 className="text-lg font-semibold text-slate-900">
            Extracted CRM Records
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            AI mapped the uploaded CSV into GrowEasy CRM format.
          </p>
        </div>

        <div className="max-h-[600px] overflow-auto">

          <table className="min-w-full text-left">

            <thead className="sticky top-0 bg-slate-100">

              <tr className="text-sm text-slate-700">

                <th className="px-6 py-4 font-semibold">
                  Name
                </th>

                <th className="px-6 py-4 font-semibold">
                  Email
                </th>

                <th className="px-6 py-4 font-semibold">
                  Mobile
                </th>

                <th className="px-6 py-4 font-semibold">
                  Company
                </th>

                <th className="px-6 py-4 font-semibold">
                  Status
                </th>

                <th className="px-6 py-4 font-semibold">
                  Notes
                </th>

              </tr>

            </thead>

            <tbody>

              {finalRecords.length > 0 ? (

                finalRecords.map((record, index) => (

                  <tr
                    key={index}
                    className="border-b border-slate-100 transition hover:bg-slate-50"
                  >

                    <td className="px-6 py-4 font-medium text-slate-900">
                      {record.name || "-"}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {record.email || "-"}
                    </td>

                    <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                      {record.country_code || ""}
                      {" "}
                      {record.mobile_without_country_code || "-"}
                    </td>

                    <td className="px-6 py-4 text-slate-600">
                      {record.company || "-"}
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={record.crm_status} />
                    </td>

                    <td
                      className="max-w-sm truncate px-6 py-4 text-slate-500"
                      title={record.crm_note}
                    >
                      {record.crm_note || "-"}
                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan={6}
                    className="py-20 text-center text-slate-500"
                  >

                    <div className="flex flex-col items-center">

                      <CheckCircle2 className="mb-3 h-10 w-10 text-slate-300" />

                      <p className="font-medium">
                        No valid records found
                      </p>

                      <p className="text-sm">
                        AI could not extract any CRM records.
                      </p>

                    </div>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}