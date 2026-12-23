"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, Bookmark } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CATEGORIES } from "@/data/careersData";
import Eyebrow from "@/components/Eyebrow";

export default function CareersLibraryPage() {
  const { careers, savedCareers, toggleSaveCareer } = useApp();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    return careers.filter((c) => {
      const matchesCat = category === "All" || c.category === category;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.tagline.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [careers, query, category]);

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="space-y-3">
        <Eyebrow label="CAREER LIBRARY" />
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
          Explore modern{" "}
          <span className="italic text-[#C96F4F]">pathways.</span>
        </h1>
        <p className="text-[#2E3A2F]/75 max-w-2xl">
          Browse curated roles across technology, design, healthcare, robotics,
          and finance. Click any career to inspect daily tasks and your skills gap.
        </p>
      </div>

      {/* Search & Category Pills */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#2E3A2F]/50 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search careers, skills, or domains..."
            className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#FFFFFF] text-sm text-[#2E3A2F] placeholder:text-[#2E3A2F]/45 tile-shadow focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#2E3A2F] text-[#F8F6EE]"
                    : "bg-[#D9C9B2]/65 text-[#2E3A2F] hover:bg-[#D9C9B2]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Catalog Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#FFFFFF] rounded-3xl p-12 text-center tile-shadow space-y-2">
          <h2 className="font-serif text-2xl text-[#2E3A2F]">
            No matching careers found
          </h2>
          <p className="text-sm text-[#2E3A2F]/70">
            Try clearing your search query or selecting &ldquo;All&rdquo; categories.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((career) => {
            const isSaved = savedCareers.includes(career.id);
            return (
              <div
                key={career.id}
                className="bg-[#FFFFFF] rounded-3xl p-7 tile-shadow tile-shadow-hover flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#D9C9B2] font-mono text-xs text-[#2E3A2F]">
                      {career.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSaveCareer(career.id)}
                      aria-label={isSaved ? "Unsave career" : "Save career"}
                      className={`p-2 rounded-full transition-colors ${
                        isSaved
                          ? "bg-[#C96F4F] text-[#F8F6EE]"
                          : "bg-[#F8F6EE] text-[#2E3A2F]/70 hover:bg-[#D9C9B2]"
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h2 className="font-serif text-2xl text-[#2E3A2F]">
                      {career.title}
                    </h2>
                    <p className="text-sm text-[#2E3A2F]/75 leading-relaxed">
                      {career.tagline}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(career.requiredSkills || []).slice(0, 3).map((sk) => (
                      <span
                        key={sk.name}
                        className="px-2.5 py-1 rounded-full bg-[#F8F6EE] font-mono text-[11px] text-[#2E3A2F]/80"
                      >
                        {sk.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="font-mono text-xs text-[#6B7F66]">
                    {career.salaryRange}
                  </span>
                  <Link
                    href={`/careers/${career.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-xs font-medium hover:bg-[#2E3A2F]/90 transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
