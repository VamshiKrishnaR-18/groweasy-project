"use client";

import React from "react";
import { TrendingUp, History, Settings, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              GrowEasy
            </span>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-1">
            <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-900 bg-slate-100">
              <TrendingUp className="h-4 w-4" />
              AI Import
            </button>
            <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors">
              <History className="h-4 w-4" />
              History
            </button>
            <button className="flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors">
              <Settings className="h-4 w-4" />
              Settings
            </button>
          </div>

          {/* User Avatar */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600">
              <User className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
