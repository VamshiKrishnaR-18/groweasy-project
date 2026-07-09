"use client";

import React from "react";
import {
  CheckCircle2,
  PhoneOff,
  XCircle,
  BadgeCheck,
  Clock,
} from "lucide-react";

interface StatusBadgeProps {
  status?: string;
}

const statusConfig: Record<
  string,
  {
    label: string;
    className: string;
    icon: React.ReactNode;
  }
> = {
  GOOD_LEAD_FOLLOW_UP: {
    label: "Good Lead",
    className:
      "bg-emerald-50 text-emerald-700 border border-emerald-200",
    icon: <CheckCircle2 className="h-3.5 w-3.5" />,
  },
  DID_NOT_CONNECT: {
    label: "Qualified",
    className:
      "bg-blue-50 text-blue-700 border border-blue-200",
    icon: <PhoneOff className="h-3.5 w-3.5" />,
  },
  BAD_LEAD: {
    label: "Invalid",
    className:
      "bg-red-50 text-red-700 border border-red-200",
    icon: <XCircle className="h-3.5 w-3.5" />,
  },
  SALE_DONE: {
    label: "Converted",
    className:
      "bg-purple-50 text-purple-700 border border-purple-200",
    icon: <BadgeCheck className="h-3.5 w-3.5" />,
  },
};

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  const current =
    statusConfig[status || ""] || {
      label: status || "Unknown",
      className:
        "bg-slate-100 text-slate-600 border border-slate-200",
      icon: <Clock className="h-3.5 w-3.5" />,
    };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold ${current.className}`}
    >
      {current.icon}
      {current.label}
    </span>
  );
}
