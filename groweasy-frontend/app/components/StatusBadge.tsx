"use client";

import React from "react";
import { CheckCircle2, PhoneOff, XCircle, BadgeCheck } from "lucide-react";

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
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
  },

  DID_NOT_CONNECT: {
    label: "Did Not Connect",
    className:
      "bg-blue-50 text-blue-700 border border-blue-200",
    icon: <PhoneOff className="w-3.5 h-3.5" />,
  },

  BAD_LEAD: {
    label: "Bad Lead",
    className:
      "bg-red-50 text-red-700 border border-red-200",
    icon: <XCircle className="w-3.5 h-3.5" />,
  },

  SALE_DONE: {
    label: "Sale Done",
    className:
      "bg-purple-50 text-purple-700 border border-purple-200",
    icon: <BadgeCheck className="w-3.5 h-3.5" />,
  },
};

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  const current =
    statusConfig[status || ""] || {
      label: status || "Unknown",
      className:
        "bg-gray-100 text-gray-600 border border-gray-200",
      icon: null,
    };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${current.className}`}
    >
      {current.icon}
      {current.label}
    </span>
  );
}