"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  Bookmark,
  ArrowRight,
  Map,
  Briefcase,
  GraduationCap,
  RefreshCw,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { rankCareers } from "@/lib/careerEngine";
import Eyebrow from "@/components/Eyebrow";

export default function RecommendationsPage() {
  const router = useRouter();
  const {
    careers,
    internships,
    scholarships,
    profile,
    assessment,
    savedCareers,
    toggleSaveCareer,
    setSelectedCareerId,
  } = useApp();

  const ranked = useMemo(
    () => rankCareers(careers, profile, assessment),
    [careers, profile, assessment]
  );

  const topMatches = ranked.slice(0, 6);
  const topCategories = useMemo(
    () => new Set(topMatches.slice(0, 3).map((m) => m.career.category)),
    [topMatches]
  );

  const matchedInternships = useMemo(
    () =>
      internships.filter((i) => topCategories.has(i.category)).slice(0, 4),
    [internships, topCategories]
  );

  const matchedScholarships = useMemo(
    () =>
      scholarships.filter((s) => topCategories.has(s.category)).slice(0, 4),
    [scholarships, topCategories]
  );

  const handleOpenRoadmap = (careerId) => {
    setSelectedCareerId(careerId);
    router.push("/roadmap");
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <Eyebrow label="STEP 03 — RANKED MATCHES" />
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
            Careers aligned with your{" "}
            <span className="italic text-[#C96F4F]">strengths.</span>
          </h1>
          <p className="text-[#2E3A2F]/75 max-w-2xl">
            Calculated via our weighted hybrid formula: Interests (35%), Skills
            (25%), Subjects (20%), Work Preferences (10%), and Goals (10%).
          </p>
        </div>

        <Link
          href="/assessment"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-sm font-medium hover:bg-[#D9C9B2]/80 transition-colors self-start md:self-auto"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retake Assessment</span>
        </Link>
      </div>

      {/* Career Matches Grid */}
      <div className="grid lg:grid-cols-2 gap-7">
        {topMatches.map(({ career, totalScore, breakdown, explanation }, idx) => {
          const isSaved = savedCareers.includes(career.id);
          const chartData = [
            { name: "Int", score: breakdown.interest },
            { name: "Skl", score: breakdown.skill },
            { name: "Sub", score: breakdown.subject },
            { name: "Prf", score: breakdown.preference },
            { name: "Gol", score: breakdown.goal },
          ];

          return (
            <div
              key={career.id}
              className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 tile-shadow tile-shadow-hover flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#D9C9B2] font-mono text-xs text-[#2E3A2F]">
                        #{idx + 1} • {career.category}
                      </span>
                      <span className="font-mono text-xs text-[#6B7F66]">
                        {career.salaryRange}
                      </span>
                    </div>
                    <h2 className="font-serif text-3xl text-[#2E3A2F]">
                      {career.title}
                    </h2>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="font-mono text-3xl font-semibold text-[#C96F4F]">
                      {totalScore}%
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#2E3A2F]/60">
                      Match
                    </div>
                  </div>
                </div>

                {/* Why this fits you */}
                <div className="p-4 rounded-2xl bg-[#F8F6EE] space-y-1">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#6B7F66]">
                    Why this fits you
                  </div>
                  <p className="text-sm text-[#2E3A2F]/85 leading-relaxed">
                    {explanation}
                  </p>
                </div>

                {/* Recharts Factor Breakdown */}
                <div className="h-36 w-full pt-1">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={chartData}
                      margin={{ top: 6, right: 8, left: -24, bottom: 0 }}
                    >
                      <XAxis
                        dataKey="name"
                        tick={{ fill: "#2E3A2F", fontSize: 11, fontFamily: "monospace" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={{ fill: "#6B7F66", fontSize: 10, fontFamily: "monospace" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: "#F8F6EE" }}
                        contentStyle={{
                          backgroundColor: "#2E3A2F",
                          color: "#F8F6EE",
                          borderRadius: "12px",
                          border: "none",
                          fontSize: "12px",
                        }}
                      />
                      <Bar dataKey="score" radius={[8, 8, 8, 8]}>
                        {chartData.map((entry, i) => (
                          <Cell
                            key={entry.name}
                            fill={i === 0 ? "#C96F4F" : "#6B7F66"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Explicit Click Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`/careers/${career.id}`}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium hover:bg-[#2E3A2F]/90 transition-colors"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => handleOpenRoadmap(career.id)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#6B7F66] text-[#F8F6EE] text-sm font-medium hover:bg-[#6B7F66]/90 transition-colors"
                >
                  <Map className="w-3.5 h-3.5" />
                  <span>Open Roadmap</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleSaveCareer(career.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-medium transition-colors ml-auto ${
                    isSaved
                      ? "bg-[#C96F4F] text-[#F8F6EE]"
                      : "bg-[#D9C9B2]/70 text-[#2E3A2F] hover:bg-[#D9C9B2]"
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{isSaved ? "Saved" : "Save"}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Matched Internships & Scholarships */}
      <section className="space-y-8">
        <div className="space-y-3">
          <Eyebrow label="OPPORTUNITIES" />
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2E3A2F]">
            Matched{" "}
            <span className="italic text-[#C96F4F]">Internships &amp; Scholarships</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Internships */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B7F66]">
              <Briefcase className="w-4 h-4" />
              <span>Recommended Internships</span>
            </div>
            {(matchedInternships.length ? matchedInternships : internships.slice(0, 3)).map(
              (item) => (
                <div
                  key={item.id}
                  className="bg-[#FFFFFF] rounded-3xl p-6 tile-shadow tile-shadow-hover space-y-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-2xl text-[#2E3A2F]">
                        {item.title}
                      </h3>
                      <p className="text-sm font-medium text-[#6B7F66]">
                        {item.company} • {item.location}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#D9C9B2] font-mono text-xs text-[#2E3A2F] shrink-0">
                      {item.stipend}
                    </span>
                  </div>
                  <p className="text-sm text-[#2E3A2F]/75">{item.description}</p>
                  <div className="pt-1 font-mono text-xs text-[#C96F4F]">
                    {item.category} • Deadline {item.deadline}
                  </div>
                </div>
              )
            )}
          </div>

          {/* Scholarships */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#6B7F66]">
              <GraduationCap className="w-4 h-4" />
              <span>Aligned Scholarships</span>
            </div>
            {(matchedScholarships.length ? matchedScholarships : scholarships.slice(0, 3)).map(
              (sch) => (
                <div
                  key={sch.id}
                  className="bg-[#D9C9B2] rounded-3xl p-6 tile-shadow tile-shadow-hover space-y-2"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-2xl text-[#2E3A2F]">
                        {sch.title}
                      </h3>
                      <p className="text-sm font-medium text-[#2E3A2F]/75">
                        {sch.provider}
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#2E3A2F] font-mono text-xs text-[#F8F6EE] shrink-0">
                      {sch.amount}
                    </span>
                  </div>
                  <p className="text-sm text-[#2E3A2F]/80">{sch.description}</p>
                  <div className="pt-1 font-mono text-xs text-[#2E3A2F]/75">
                    {sch.eligibility} • Due {sch.deadline}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
