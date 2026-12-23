"use client";

import React from "react";
import Link from "next/link";
import { Lock, ArrowRight, X } from "lucide-react";
import Eyebrow from "@/components/Eyebrow";

export default function AuthGateModal({
  open,
  onClose,
  title = "Sign in to run AI Analysis",
  description = "Create a free Wayfinder account or log in to unlock AI Resume Review and personalized AI Career Advisor chat.",
  redirectTo = "/profile",
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#2E3A2F]/45 flex items-center justify-center p-4">
      <div className="bg-[#FFFFFF] rounded-3xl p-7 sm:p-9 max-w-md w-full tile-shadow space-y-5 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close prompt"
          className="absolute top-5 right-5 p-2 rounded-full bg-[#F8F6EE] text-[#2E3A2F]/70 hover:bg-[#D9C9B2]"
        >
          <X className="w-4 h-4" />
        </button>

        <Eyebrow label="ACCOUNT REQUIRED" />

        <div className="space-y-2">
          <h2 className="font-serif text-3xl text-[#2E3A2F]">{title}</h2>
          <p className="text-sm text-[#2E3A2F]/75 leading-relaxed">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href={`/login?redirect=${encodeURIComponent(redirectTo)}`}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium tile-shadow hover:bg-[#2E3A2F]/90 transition-colors"
          >
            <Lock className="w-4 h-4 text-[#C96F4F]" />
            <span>Log In / Sign Up</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-3.5 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-sm font-medium hover:bg-[#D9C9B2]/80 transition-colors"
          >
            Keep Exploring
          </button>
        </div>
      </div>
    </div>
  );
}
