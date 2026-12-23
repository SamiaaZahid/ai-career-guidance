"use client";

import React from "react";

export default function Eyebrow({ label, className = "" }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span className="inline-block h-[2px] w-7 bg-[#C96F4F] rounded-full" />
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#2E3A2F]/80">
        {label}
      </span>
    </div>
  );
}
