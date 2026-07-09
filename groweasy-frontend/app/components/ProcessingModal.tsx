"use client";

import React, { useEffect, useState } from "react";
import { BrainCircuit, CheckCircle2, Loader2 } from "lucide-react";

interface ProcessingModalProps {
  visible: boolean;
}

const steps = [
  "Uploading CSV...",
  "Parsing records...",
  "Detecting column mappings...",
  "Validating emails & phone numbers...",
  "AI extracting CRM fields...",
  "Generating CRM records...",
];

export default function ProcessingModal({
  visible,
}: ProcessingModalProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!visible) return;

    // Reset state when modal opens
    const timeoutId = setTimeout(() => {
      setProgress(0);
      setCurrentStep(0);
    }, 0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return prev;

        const next = prev + 2;
        const index = Math.min(
          Math.floor(next / (100 / steps.length)),
          steps.length - 1
        );

        setCurrentStep(index);

        return next;
      });
    }, 150);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(interval);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
          <BrainCircuit className="h-8 w-8 text-blue-600" />
        </div>

        <h2 className="mt-6 text-center text-2xl font-bold text-slate-900">
          AI Processing
        </h2>

        <p className="mt-2 text-center text-sm text-slate-500">
          Please wait while AI analyzes your CSV and maps the data into GrowEasy CRM fields.
        </p>

        <div className="mt-8">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Progress
            </span>
            <span className="text-xs font-semibold text-blue-600">
              {progress}%
            </span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-150 ease-linear"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          {steps.map((step, index) => (
            <div
              key={step}
              className="flex items-center gap-2.5"
            >
              {index < currentStep ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ) : index === currentStep ? (
                <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
              ) : (
                <div className="h-5 w-5 rounded-full border-2 border-slate-300" />
              )}

              <span
                className={`text-sm ${
                  index <= currentStep
                    ? "font-medium text-slate-700"
                    : "text-slate-400"
                }`}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-blue-50 p-3.5">
          <p className="text-center text-xs text-blue-700">
            AI is intelligently identifying names, emails, phone numbers,
            company details, CRM status, notes and other lead information
          </p>
        </div>
      </div>
    </div>
  );
}
