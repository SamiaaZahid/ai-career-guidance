"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Upload,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  SUBJECT_OPTIONS,
  WORK_STYLE_OPTIONS,
  GOAL_OPTIONS,
  SKILL_OPTIONS,
} from "@/data/careersData";
import Eyebrow from "@/components/Eyebrow";
import AuthGateModal from "@/components/AuthGateModal";

const EDUCATION_LEVELS = [
  "High School Student",
  "Undergraduate Student",
  "Graduate Student",
  "Recent Graduate",
  "Career Switcher",
];

export default function ProfilePage() {
  const { profile, setProfile, resumeAnalysis, setResumeAnalysis, user } = useApp();
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);
  const [fileName, setFileName] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);

  const toggleMulti = (field, value) => {
    const current = profile[field] || [];
    const updated = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    setProfile({ ...profile, [field]: updated });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setAnalysisError("");

    try {
      if (file.type === "text/plain" || file.name.endsWith(".txt") || file.name.endsWith(".md")) {
        const text = await file.text();
        setProfile({ ...profile, resumeText: text });
      } else if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
        // Lightweight client-side extraction for uncompressed PDF text operators only;
        // never dump raw PDF binary (%PDF-1.4, endobj, etc.) into the textarea.
        const buffer = await file.arrayBuffer();
        const raw = new TextDecoder("latin1").decode(buffer);
        const matches = [...raw.matchAll(/\(([A-Za-z0-9 ,.;:!?'"\/+\-@&#%()]{3,})\)\s*Tj/g)];
        const extracted = matches
          .map((m) => m[1])
          .join(" ")
          .replace(/\s{2,}/g, " ")
          .trim();

        const looksReadable =
          extracted.length >= 60 &&
          !/%PDF|endobj|xref|stream/i.test(extracted) &&
          (extracted.match(/[A-Za-z]/g) || []).length / extracted.length > 0.55;

        if (looksReadable) {
          setProfile({ ...profile, resumeText: extracted.slice(0, 5000) });
        } else {
          setAnalysisError(
            `Selected "${file.name}". Compressed or scanned PDFs cannot be parsed in-browser—please paste your resume text below or upload a .txt file.`
          );
        }
      } else {
        setAnalysisError("Unsupported file format. Please upload a .txt/.md file or paste your resume text below.");
      }
    } catch {
      setAnalysisError("Could not read file automatically. Please paste your CV text below.");
    }
  };

  const handleAnalyzeResume = async () => {
    setAnalysisError("");
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    if (!profile.resumeText || profile.resumeText.trim().length < 20) {
      setAnalysisError("Please upload a TXT resume or paste at least a short CV summary.");
      return;
    }

    setAnalyzing(true);
    try {
      const res = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: profile.resumeText,
          targetRole: profile.careerGoals,
          profile,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAnalysisError(data.error || "Resume analysis failed.");
      } else {
        setResumeAnalysis(data);
      }
    } catch {
      setAnalysisError("Network error while analyzing resume.");
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <Eyebrow label="STEP 01 — STUDENT PROFILE" />
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
            Tell us where you&apos;re{" "}
            <span className="italic text-[#C96F4F]">starting from.</span>
          </h1>
          <p className="text-[#2E3A2F]/75 max-w-2xl">
            Your profile is saved locally in your browser and grounds your career
            matches, skills gap chart, and AI advisor conversations.
          </p>
        </div>

        <Link
          href="/assessment"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium tile-shadow tile-shadow-hover self-start md:self-auto"
        >
          <span>Continue to Assessment</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 tile-shadow space-y-7"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
                Full Name
              </label>
              <input
                type="text"
                value={profile.name || ""}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                placeholder="e.g. Alex Morgan"
                className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-[#2E3A2F] placeholder:text-[#2E3A2F]/40 focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
              />
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
                Education Level
              </label>
              <select
                value={profile.educationLevel || "Undergraduate Student"}
                onChange={(e) =>
                  setProfile({ ...profile, educationLevel: e.target.value })
                }
                className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-[#2E3A2F] focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
              >
                {EDUCATION_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
              Favorite Subjects
            </label>
            <div className="flex flex-wrap gap-2">
              {SUBJECT_OPTIONS.map((sub) => {
                const active = (profile.favoriteSubjects || []).includes(sub);
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => toggleMulti("favoriteSubjects", sub)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#2E3A2F] text-[#F8F6EE]"
                        : "bg-[#D9C9B2]/60 text-[#2E3A2F] hover:bg-[#D9C9B2]"
                    }`}
                  >
                    {sub}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
              Current Skills
            </label>
            <div className="flex flex-wrap gap-2">
              {SKILL_OPTIONS.map((skill) => {
                const active = (profile.skills || []).includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleMulti("skills", skill)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#6B7F66] text-[#F8F6EE]"
                        : "bg-[#F8F6EE] text-[#2E3A2F] hover:bg-[#D9C9B2]/60"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
                Preferred Work Style
              </label>
              <select
                value={profile.workStyle || ""}
                onChange={(e) =>
                  setProfile({ ...profile, workStyle: e.target.value })
                }
                className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-[#2E3A2F] focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
              >
                {WORK_STYLE_OPTIONS.map((ws) => (
                  <option key={ws} value={ws}>
                    {ws}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
                Primary Career Goal
              </label>
              <select
                value={profile.careerGoals || ""}
                onChange={(e) =>
                  setProfile({ ...profile, careerGoals: e.target.value })
                }
                className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-[#2E3A2F] focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
              >
                {GOAL_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium hover:bg-[#2E3A2F]/90 transition-colors"
            >
              Save Profile
            </button>

            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B7F66]">
                <CheckCircle2 className="w-4 h-4" />
                Saved to workspace
              </span>
            )}
          </div>
        </form>

        {/* Right: CV Upload & AI Analysis */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#D9C9B2] rounded-3xl p-6 sm:p-8 tile-shadow space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-3xl text-[#2E3A2F]">
                Resume &amp; CV Upload
              </h2>
              <FileText className="w-5 h-5 text-[#2E3A2F]/70" />
            </div>
            <p className="text-sm text-[#2E3A2F]/80 leading-relaxed">
              Upload a `.txt` or `.pdf` resume, or paste your CV text below to
              receive instant strengths, missing keywords, and improvement tips.
            </p>

            <label className="flex items-center justify-center gap-2.5 w-full py-4 px-5 rounded-2xl bg-[#F8F6EE] text-[#2E3A2F] text-sm font-medium cursor-pointer hover:bg-[#FFFFFF] transition-colors">
              <Upload className="w-4 h-4 text-[#C96F4F]" />
              <span>{fileName ? `Loaded: ${fileName}` : "Choose PDF or TXT file"}</span>
              <input
                type="file"
                accept=".txt,.md,.pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <textarea
              rows={6}
              value={profile.resumeText || ""}
              onChange={(e) =>
                setProfile({ ...profile, resumeText: e.target.value })
              }
              placeholder="Paste your resume or CV summary here (projects, coursework, tools, internships)..."
              className="w-full p-4 rounded-2xl bg-[#F8F6EE] text-sm text-[#2E3A2F] placeholder:text-[#2E3A2F]/45 focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
            />

            {analysisError && (
              <div className="flex items-start gap-2 p-3.5 rounded-2xl bg-[#F8F6EE] text-[#C96F4F] text-sm">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{analysisError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleAnalyzeResume}
              disabled={analyzing}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#C96F4F] text-[#F8F6EE] text-sm font-medium hover:bg-[#C96F4F]/90 transition-colors disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4" />
              <span>{analyzing ? "Analyzing Resume..." : "Analyze Resume with AI"}</span>
            </button>
          </div>

          {resumeAnalysis && (
            <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 tile-shadow space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-[#6B7F66]">
                  AI CV Feedback
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F8F6EE] font-mono text-[11px] text-[#2E3A2F]/70">
                  {resumeAnalysis.source === "gemini" ? "Gemini AI" : "Smart Rubric"}
                </span>
              </div>

              <p className="text-sm text-[#2E3A2F]/80 leading-relaxed">
                {resumeAnalysis.summary}
              </p>

              <div className="space-y-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#2E3A2F]">
                  Strengths
                </h3>
                <ul className="space-y-1.5 text-sm text-[#2E3A2F]/80">
                  {(resumeAnalysis.strengths || []).map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#6B7F66] font-bold">•</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#C96F4F]">
                  Missing Keywords
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(resumeAnalysis.missingKeywords || []).map((kw, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-[#F8F6EE] font-mono text-xs text-[#2E3A2F]"
                    >
                      + {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#2E3A2F]">
                  Improvement Tips
                </h3>
                <ul className="space-y-1.5 text-sm text-[#2E3A2F]/80">
                  {(resumeAnalysis.improvementTips || []).map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#C96F4F] font-mono text-xs mt-1">
                        0{idx + 1}
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      <AuthGateModal
        open={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title="Sign in to analyze your CV"
        description="Create a free Wayfinder account or log in to run AI Resume Analysis and save your personalized feedback."
        redirectTo="/profile"
      />
    </div>
  );
}
