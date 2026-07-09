"use client";

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Clock,
  Sparkles,
} from "lucide-react";

interface StatsCardsProps {
  totalImported: number;
  totalSkipped: number;
  processingTime?: number;
  confidence?: number;
}

export default function StatsCards({
  totalImported,
  totalSkipped,
  processingTime = 5,
  confidence = 95,
}: StatsCardsProps) {
  const cards = [
    {
      title: "Imported",
      value: totalImported,
      subtitle: "CRM Records",
      icon: <CheckCircle2 className="h-6 w-6" />,
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-100",
      text: "text-emerald-700",
      trend: "+12%",
    },
    {
      title: "Skipped",
      value: totalSkipped,
      subtitle: "Invalid Records",
      icon: <AlertTriangle className="h-6 w-6" />,
      bg: "bg-orange-50",
      iconBg: "bg-orange-100",
      text: "text-orange-700",
      trend: "-3%",
    },
    {
      title: "Processing Time",
      value: `${processingTime}s`,
      subtitle: "Total Duration",
      icon: <Clock className="h-6 w-6" />,
      bg: "bg-blue-50",
      iconBg: "bg-blue-100",
      text: "text-blue-700",
      trend: "Fast",
    },
    {
      title: "Confidence",
      value: `${confidence}%`,
      subtitle: "AI Confidence",
      icon: <Sparkles className="h-6 w-6" />,
      bg: "bg-purple-50",
      iconBg: "bg-purple-100",
      text: "text-purple-700",
      trend: "Excellent",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${card.bg} rounded-2xl border border-slate-200 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
        >
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-500">
                {card.title}
              </p>
              <h2 className={`text-4xl font-bold ${card.text}`}>
                {card.value}
              </h2>
              <p className="text-sm text-slate-500">
                {card.subtitle}
              </p>
            </div>
            <div className={`${card.iconBg} ${card.text} rounded-xl p-3`}>
              {card.icon}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-xs font-medium text-slate-400">
            <span className="text-emerald-600">{card.trend}</span>
            <span>vs last import</span>
          </div>
        </div>
      ))}
    </div>
  );
}
