"use client";

import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Sparkles,
} from "lucide-react";

interface StatsCardsProps {
  totalImported: number;
  totalSkipped: number;
}

export default function StatsCards({
  totalImported,
  totalSkipped,
}: StatsCardsProps) {
  const total = totalImported + totalSkipped;

  const successRate =
    total === 0
      ? 0
      : Math.round((totalImported / total) * 100);

  const cards = [
    {
      title: "Imported",
      value: totalImported,
      subtitle: "CRM Records",
      icon: <CheckCircle2 className="w-6 h-6" />,
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-100",
      text: "text-emerald-700",
    },
    {
      title: "Skipped",
      value: totalSkipped,
      subtitle: "Invalid Records",
      icon: <AlertTriangle className="w-6 h-6" />,
      bg: "bg-orange-50",
      iconBg: "bg-orange-100",
      text: "text-orange-700",
    },
    {
      title: "Success Rate",
      value: `${successRate}%`,
      subtitle: "AI Extraction",
      icon: <BarChart3 className="w-6 h-6" />,
      bg: "bg-blue-50",
      iconBg: "bg-blue-100",
      text: "text-blue-700",
    },
    {
      title: "Status",
      value: "Completed",
      subtitle: "Processing",
      icon: <Sparkles className="w-6 h-6" />,
      bg: "bg-purple-50",
      iconBg: "bg-purple-100",
      text: "text-purple-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${card.bg} rounded-2xl border border-slate-200 p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                {card.title}
              </p>

              <h2 className={`mt-2 text-4xl font-bold ${card.text}`}>
                {card.value}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {card.subtitle}
              </p>
            </div>

            <div
              className={`${card.iconBg} ${card.text} rounded-xl p-3`}
            >
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}