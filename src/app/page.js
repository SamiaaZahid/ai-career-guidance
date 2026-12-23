"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  FileText,
  BarChart3,
  Map,
  Sparkles,
  BookOpen,
  ShieldCheck,
  LogOut,
} from "lucide-react";
import Eyebrow from "@/components/Eyebrow";
import { useApp } from "@/context/AppContext";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Assess",
    description:
      "Share your education background, favorite subjects, work style, and complete our 5-factor weighted career assessment.",
    surface: "bg-[#FFFFFF]",
    badge: "bg-[#D9C9B2] text-[#2E3A2F]",
  },
  {
    step: "02",
    title: "Match",
    description:
      "See ranked career matches with transparent score breakdowns, plain-language explanations, and aligned internships.",
    surface: "bg-[#D9C9B2]",
    badge: "bg-[#2E3A2F] text-[#F8F6EE]",
  },
  {
    step: "03",
    title: "Grow",
    description:
      "Follow a staged learning roadmap—Foundations to Certifications—with an AI career advisor grounded in your profile.",
    surface: "bg-[#FFFFFF]",
    badge: "bg-[#6B7F66] text-[#F8F6EE]",
  },
];

const FEATURES = [
  {
    icon: FileText,
    title: "AI Resume & CV Review",
    description:
      "Upload your CV to surface core strengths, missing role keywords, and actionable bullet improvements.",
  },
  {
    icon: BarChart3,
    title: "Weighted Hybrid Matching",
    description:
      "Transparent scoring across Interests (35%), Skills (25%), Subjects (20%), Preferences (10%), and Goals (10%).",
  },
  {
    icon: BookOpen,
    title: "Skills Gap Visualization",
    description:
      "Compare your current capabilities against industry benchmarks for 12+ modern career tracks.",
  },
  {
    icon: Map,
    title: "Staged Learning Roadmaps",
    description:
      "Track milestones across Foundations, Practice, Projects, and Certifications with persistent progress.",
  },
  {
    icon: Sparkles,
    title: "Grounded AI Career Chat",
    description:
      "Ask targeted questions about projects, interviews, or next steps—always contextualized to your goals.",
  },
  {
    icon: ShieldCheck,
    title: "Scholarships & Internships",
    description:
      "Discover curated fellowships and early-career roles aligned directly with your top-matched domains.",
  },
];

export default function LandingPage() {
  const { user, logout } = useApp();
  const firstName = user?.name ? user.name.split(" ")[0] : "";

  return (
    <div className="min-h-screen bg-[#F8F6EE] text-[#2E3A2F] flex flex-col">
      {/* Minimalist Top Navbar */}
      <header className="max-w-7xl w-full mx-auto px-5 sm:px-8 h-24 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-2xl bg-[#2E3A2F] text-[#F8F6EE] flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </span>
          <span className="font-serif text-2xl tracking-tight text-[#2E3A2F]">
            Wayfinder
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#2E3A2F]/80">
          <a href="#how-it-works" className="hover:text-[#2E3A2F] transition-colors">
            How it works
          </a>
          <a href="#features" className="hover:text-[#2E3A2F] transition-colors">
            Features
          </a>
          <Link href="/careers" className="hover:text-[#2E3A2F] transition-colors">
            Careers
          </Link>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {user ? (
            <div className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-sm font-medium">
              <Link href="/profile" className="hover:underline">
                Hi, {firstName}
              </Link>
              <button
                type="button"
                onClick={logout}
                aria-label="Log out"
                title="Log out"
                className="p-1 rounded-full hover:bg-[#2E3A2F]/10 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center px-5 py-2.5 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-sm font-medium hover:bg-[#D9C9B2]/80 transition-colors"
            >
              Log In / Sign Up
            </Link>
          )}

          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium hover:bg-[#2E3A2F]/90 transition-colors"
          >
            <span>Start Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-10 pb-20 lg:pt-16 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <Eyebrow label="AI CAREER GUIDANCE PLATFORM" />

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] tracking-tight text-[#2E3A2F]">
              Build a future aligned with{" "}
              <span className="italic text-[#C96F4F]">who you are.</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#2E3A2F]/75 leading-relaxed max-w-2xl">
              An editorial, data-grounded workspace for students and early-career
              builders. Map your interests, analyze your CV, and follow a clear
              roadmap from classroom foundations to your first role.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                href="/profile"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-base font-medium tile-shadow tile-shadow-hover"
              >
                <span>Start Free Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/careers"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-base font-medium tile-shadow-hover"
              >
                <span>Explore Careers</span>
              </Link>
            </div>
          </div>

          {/* Right Editorial Summary Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#FFFFFF] rounded-3xl p-8 tile-shadow space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-[#6B7F66]">
                  Sample Match Report
                </span>
                <span className="font-mono text-2xl font-semibold text-[#C96F4F]">
                  94%
                </span>
              </div>

              <div>
                <h2 className="font-serif text-3xl text-[#2E3A2F]">
                  AI &amp; Machine Learning Engineer
                </h2>
                <p className="mt-2 text-sm text-[#2E3A2F]/70 leading-relaxed">
                  Strong alignment driven by your interest in AI &amp; Machine
                  Learning, background in Mathematics, and Python fluency.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {[
                  { label: "Interests (35%)", val: 95 },
                  { label: "Skills (25%)", val: 88 },
                  { label: "Subjects (20%)", val: 92 },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex justify-between font-mono text-xs text-[#2E3A2F]/75">
                      <span>{bar.label}</span>
                      <span>{bar.val}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F8F6EE] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#6B7F66]"
                        style={{ width: `${bar.val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#6B7F66]">
                <span>4-Stage Learning Roadmap</span>
                <span>12+ Curated Tracks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works: Assess -> Match -> Grow */}
      <section
        id="how-it-works"
        className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-16 lg:py-24"
      >
        <div className="max-w-2xl mb-12 space-y-4">
          <Eyebrow label="THE WORKFLOW" />
          <h2 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
            Three quiet steps from{" "}
            <span className="italic text-[#C96F4F]">curiosity</span> to clarity.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {HOW_IT_WORKS.map((item) => (
            <div
              key={item.step}
              className={`${item.surface} rounded-3xl p-8 tile-shadow tile-shadow-hover flex flex-col justify-between gap-8`}
            >
              <div className="space-y-5">
                <span
                  className={`inline-flex items-center px-3.5 py-1 rounded-full font-mono text-xs font-medium ${item.badge}`}
                >
                  STEP {item.step}
                </span>
                <h3 className="font-serif text-3xl text-[#2E3A2F]">
                  {item.title}
                </h3>
                <p className="text-[#2E3A2F]/75 leading-relaxed text-sm sm:text-base">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section
        id="features"
        className="max-w-7xl w-full mx-auto px-5 sm:px-8 py-16 lg:py-24"
      >
        <div className="max-w-2xl mb-12 space-y-4">
          <Eyebrow label="CAPABILITIES" />
          <h2 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
            Thoughtful tools,{" "}
            <span className="italic text-[#C96F4F]">zero noise.</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="bg-[#FFFFFF] rounded-3xl p-7 tile-shadow tile-shadow-hover space-y-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#F8F6EE] text-[#2E3A2F] flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#C96F4F]" />
                </div>
                <h3 className="font-serif text-2xl text-[#2E3A2F]">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#2E3A2F]/75 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="mt-auto bg-[#2E3A2F] text-[#F8F6EE] py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <Compass className="w-5 h-5 text-[#C96F4F]" />
              <span className="font-serif text-2xl">Wayfinder</span>
            </div>
            <p className="text-xs font-mono text-[#F8F6EE]/70">
              AI Career Guidance Platform — Built for clarity &amp; craft.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#F8F6EE]/80">
            <Link href="/profile" className="hover:text-[#F8F6EE]">
              Profile
            </Link>
            <Link href="/assessment" className="hover:text-[#F8F6EE]">
              Assessment
            </Link>
            <Link href="/careers" className="hover:text-[#F8F6EE]">
              Career Library
            </Link>
            <Link href="/admin" className="hover:text-[#F8F6EE]">
              Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
