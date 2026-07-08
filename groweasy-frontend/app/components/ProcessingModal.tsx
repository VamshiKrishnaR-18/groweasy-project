"use client";

import React, { useEffect, useState } from "react";
import {
  BrainCircuit,
  CheckCircle2,
  Loader2,
  Sparkles,
} from "lucide-react";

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
  const [progress, setProgress] = useState(8);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!visible) return;

    setProgress(8);
    setCurrentStep(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return prev;

        const next = prev + 3;

        const index = Math.min(
          Math.floor(next / 16),
          steps.length - 1
        );

        setCurrentStep(index);

        return next;
      });
    }, 180);

    return () => clearInterval(interval);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

      <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">

        {/* Icon */}

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-100">

          <BrainCircuit className="h-10 w-10 animate-pulse text-blue-600" />

        </div>

        {/* Title */}

        <h2 className="mt-6 text-center text-3xl font-bold text-slate-900">
          AI Processing
        </h2>

        <p className="mt-2 text-center text-slate-500">
          Please wait while AI analyzes your CSV and maps
          the data into GrowEasy CRM fields.
        </p>

        {/* Progress */}

        <div className="mt-8">

          <div className="mb-2 flex items-center justify-between">

            <span className="text-sm font-medium text-slate-500">
              Progress
            </span>

            <span className="text-sm font-semibold text-blue-600">
              {progress}%
            </span>

          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-200">

            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-300"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

        </div>

        {/* Steps */}

        <div className="mt-8 space-y-3">

          {steps.map((step, index) => (
            <div
              key={step}
              className="flex items-center gap-3"
            >
              {index < currentStep ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              ) : index === currentStep ? (
                <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
              ) : (
                <Sparkles className="h-5 w-5 text-slate-300" />
              )}

              <span
                className={`text-sm ${
                  index <= currentStep
                    ? "font-medium text-slate-800"
                    : "text-slate-400"
                }`}
              >
                {step}
              </span>
            </div>
          ))}

        </div>

        {/* Footer */}

        <div className="mt-8 rounded-2xl bg-blue-50 p-4">

          <p className="text-center text-sm text-blue-700">
            AI is intelligently identifying names, emails,
            phone numbers, company details, CRM status,
            notes and other lead information.
          </p>

        </div>

      </div>

    </div>
  );
}