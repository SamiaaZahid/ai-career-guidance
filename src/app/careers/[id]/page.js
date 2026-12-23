"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowLeft,
  Bookmark,
  Map,
  CheckCircle2,
  GraduationCap,
  TrendingUp,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  calculateCareerMatch,
  computeUserSkillLevels,
} from "@/lib/careerEngine";
import Eyebrow from "@/components/Eyebrow";

export default function CareerDetailPage() {
  const params = useParams();
  const router = useRouter();
  const {
    careers,
    profile,
    assessment,
    savedCareers,
    toggleSaveCareer,
    setSelectedCareerId,
  } = useApp();

  const career = useMemo(
    () => careers.find((c) => c.id === params?.id),
    [careers, params?.id]
  );

  const matchInfo = useMemo(() => {
    if (!career) return null;
    return calculateCareerMatch(career, profile, assessment);
  }, [career, profile, assessment]);

  const skillGapData = useMemo(() => {
    if (!career) return [];
    return computeUserSkillLevels(career, profile, assessment);
  }, [career, profile, assessment]);

  if (!career) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-serif text-4xl text-[#2E3A2F]">Career not found</h1>
        <Link
          href="/careers"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Career Library</span>
        </Link>
      </div>
    );
  }

  const isSaved = savedCareers.includes(career.id);

  const handleOpenRoadmap = () => {
    setSelectedCareerId(career.id);
    router.push("/roadmap");
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/careers"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFFFFF] text-sm font-medium text-[#2E3A2F] tile-shadow hover:bg-[#D9C9B2]/50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Careers</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => toggleSaveCareer(career.id)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
              isSaved
                ? "bg-[#C96F4F] text-[#F8F6EE]"
                : "bg-[#D9C9B2] text-[#2E3A2F] hover:bg-[#D9C9B2]/80"
            }`}
          >
            <Bookmark className="w-4 h-4" />
            <span>{isSaved ? "Saved" : "Save Career"}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenRoadmap}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium tile-shadow hover:bg-[#2E3A2F]/90 transition-colors"
          >
            <Map className="w-4 h-4" />
            <span>Open Learning Roadmap</span>
          </button>
        </div>
      </div>

      {/* Hero Banner Card */}
      <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 tile-shadow grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <Eyebrow label={career.category} />
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
            {career.title}
          </h1>
          <p className="text-lg text-[#2E3A2F]/80 leading-relaxed">
            {career.overview}
          </p>
        </div>

        <div className="lg:col-span-4 bg-[#F8F6EE] rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-[#6B7F66]">
              Your Match Score
            </span>
            <span className="font-mono text-3xl font-semibold text-[#C96F4F]">
              {matchInfo?.totalScore}%
            </span>
          </div>
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#2E3A2F]/70">Compensation</span>
              <span className="font-mono font-medium text-[#2E3A2F]">
                {career.salaryRange}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#2E3A2F]/70 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#6B7F66]" />
                Outlook
              </span>
              <span className="font-mono font-medium text-[#6B7F66]">
                {career.growthOutlook}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Tasks & Education Pathway */}
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="bg-[#FFFFFF] rounded-3xl p-7 sm:p-8 tile-shadow space-y-5">
          <h2 className="font-serif text-3xl text-[#2E3A2F]">Daily Tasks</h2>
          <ul className="space-y-3.5">
            {(career.dailyTasks || []).map((task, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#2E3A2F]/80">
                <CheckCircle2 className="w-5 h-5 text-[#6B7F66] shrink-0 mt-0.5" />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#D9C9B2] rounded-3xl p-7 sm:p-8 tile-shadow space-y-5">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-6 h-6 text-[#2E3A2F]" />
            <h2 className="font-serif text-3xl text-[#2E3A2F]">
              Education Pathway
            </h2>
          </div>
          <ol className="space-y-3.5">
            {(career.educationPathway || []).map((step, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#2E3A2F]/85">
                <span className="w-6 h-6 rounded-full bg-[#2E3A2F] text-[#F8F6EE] font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Skills Gap Analysis Bar Chart */}
      <div className="bg-[#FFFFFF] rounded-3xl p-7 sm:p-9 tile-shadow space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <Eyebrow label="SKILLS GAP ANALYSIS" />
            <h2 className="font-serif text-3xl text-[#2E3A2F]">
              Your Skills vs.{" "}
              <span className="italic text-[#C96F4F]">Role Benchmark</span>
            </h2>
          </div>
          <Link
            href="/profile"
            className="text-sm font-medium text-[#C96F4F] hover:underline"
          >
            Update your skills in Profile →
          </Link>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={skillGapData}
              margin={{ top: 10, right: 20, left: -12, bottom: 20 }}
            >
              <XAxis
                dataKey="skill"
                tick={{ fill: "#2E3A2F", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                interval={0}
                angle={-10}
                textAnchor="end"
              />
              <YAxis
                domain={[0, 100]}
                tick={{ fill: "#6B7F66", fontSize: 11, fontFamily: "monospace" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "#F8F6EE" }}
                contentStyle={{
                  backgroundColor: "#2E3A2F",
                  color: "#F8F6EE",
                  borderRadius: "16px",
                  border: "none",
                }}
              />
              <Legend />
              <Bar
                dataKey="current"
                name="Your Estimated Level"
                fill="#6B7F66"
                radius={[8, 8, 8, 8]}
              />
              <Bar
                dataKey="required"
                name="Target Role Level"
                fill="#C96F4F"
                radius={[8, 8, 8, 8]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
