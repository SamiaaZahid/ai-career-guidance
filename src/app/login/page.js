"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, AlertCircle, Lock, UserPlus } from "lucide-react";
import { useApp } from "@/context/AppContext";
import Eyebrow from "@/components/Eyebrow";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get("redirect") || "/profile";

  const { user, login, signup, logout } = useApp();
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (mode === "signup") {
      if (name.trim().length < 2) {
        setError("Please enter your full name.");
        return;
      }
      if (password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      const res = signup({ name, email, password });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push(redirectPath);
    } else {
      const res = login({ email, password });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      router.push(redirectPath);
    }
  };

  if (user) {
    return (
      <div className="max-w-lg w-full mx-auto px-4 py-14">
        <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 tile-shadow space-y-6 text-center">
          <Eyebrow label="ACTIVE SESSION" />
          <h1 className="font-serif text-4xl text-[#2E3A2F]">
            Welcome back, <span className="italic text-[#C96F4F]">{user.name}.</span>
          </h1>
          <p className="text-sm text-[#2E3A2F]/75">
            Signed in as <span className="font-mono">{user.email}</span>. You have
            full access to AI Resume Analysis and AI Career Chat.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href={redirectPath}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium"
            >
              <span>Continue to Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="px-6 py-3 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-sm font-medium hover:bg-[#D9C9B2]/80 transition-colors"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl w-full mx-auto px-4 py-12 space-y-8">
      <div className="space-y-3 text-center">
        <Eyebrow label="WAYFINDER ACCOUNT" />
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
          {mode === "login" ? "Welcome back to " : "Create your "}
          <span className="italic text-[#C96F4F]">
            {mode === "login" ? "clarity." : "account."}
          </span>
        </h1>
        <p className="text-sm sm:text-base text-[#2E3A2F]/75 max-w-md mx-auto">
          Sign in to unlock AI Resume Analysis and personalized AI Career Advisor
          conversations.
        </p>
      </div>

      <div className="bg-[#FFFFFF] rounded-3xl p-7 sm:p-9 tile-shadow space-y-6">
        {/* Mode Toggle */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-[#F8F6EE]">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`py-2.5 rounded-full text-sm font-medium transition-colors ${
              mode === "login"
                ? "bg-[#2E3A2F] text-[#F8F6EE]"
                : "text-[#2E3A2F]/75 hover:text-[#2E3A2F]"
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setError("");
            }}
            className={`py-2.5 rounded-full text-sm font-medium transition-colors ${
              mode === "signup"
                ? "bg-[#2E3A2F] text-[#F8F6EE]"
                : "text-[#2E3A2F]/75 hover:text-[#2E3A2F]"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div className="space-y-1.5">
              <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Morgan"
                className="w-full px-4 py-3.5 rounded-2xl bg-[#F8F6EE] text-sm text-[#2E3A2F] placeholder:text-[#2E3A2F]/40 focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@university.edu"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#F8F6EE] text-sm text-[#2E3A2F] placeholder:text-[#2E3A2F]/40 focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3.5 rounded-2xl bg-[#F8F6EE] text-sm text-[#2E3A2F] placeholder:text-[#2E3A2F]/40 focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
            />
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3.5 rounded-2xl bg-[#F8F6EE] text-[#C96F4F] text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium tile-shadow tile-shadow-hover"
          >
            {mode === "login" ? (
              <>
                <Lock className="w-4 h-4 text-[#C96F4F]" />
                <span>Log In</span>
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4 text-[#C96F4F]" />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>

        <div className="pt-2 text-center">
          <Link
            href="/careers"
            className="font-mono text-xs text-[#6B7F66] hover:text-[#2E3A2F] transition-colors"
          >
            Continue exploring Career Library without signing in →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginFormContent />
    </Suspense>
  );
}
