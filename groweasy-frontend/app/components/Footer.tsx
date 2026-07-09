"use client";

import React from "react";
import { Upload, Brain, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";

export default function Footer() {
  const steps = [
    {
      icon: <Upload className="h-6 w-6 text-blue-600" />,
      title: "Upload CSV",
      description: "Drag and drop your CSV file or browse to upload.",
    },
    {
      icon: <Brain className="h-6 w-6 text-blue-600" />,
      title: "AI Detects Columns",
      description: "AI automatically identifies and maps CSV columns.",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-blue-600" />,
      title: "AI Cleans Data",
      description: "AI validates emails, phone numbers, and removes duplicates.",
    },
    {
      icon: <CheckCircle2 className="h-6 w-6 text-blue-600" />,
      title: "Import Complete",
      description: "Records are ready to import into GrowEasy CRM.",
    },
  ];

  return (
    <div className="bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">How AI Import Works</h2>
          <p className="mt-3 text-slate-500 max-w-2xl mx-auto">
            Upload your CSV, and AI will handle the rest - from mapping to cleaning to CRM-ready records.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-center h-14 w-14 rounded-2xl bg-blue-50 mb-4">
                  {step.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500">{step.description}</p>
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-slate-300">
                  <ArrowRight className="h-6 w-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
