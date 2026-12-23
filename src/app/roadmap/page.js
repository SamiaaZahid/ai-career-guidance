"use client";

import React, { useMemo, useState } from "react";
import { Check, Send, Sparkles, BookOpen } from "lucide-react";
import { useApp } from "@/context/AppContext";
import Eyebrow from "@/components/Eyebrow";
import AuthGateModal from "@/components/AuthGateModal";

const STAGES = [
  { key: "foundations", label: "01. Foundations", badge: "bg-[#D9C9B2] text-[#2E3A2F]" },
  { key: "practice", label: "02. Practice", badge: "bg-[#6B7F66] text-[#F8F6EE]" },
  { key: "projects", label: "03. Projects", badge: "bg-[#C96F4F] text-[#F8F6EE]" },
  {
    key: "certifications",
    label: "04. Certifications & Internships",
    badge: "bg-[#2E3A2F] text-[#F8F6EE]",
  },
];

export default function RoadmapPage() {
  const {
    careers,
    selectedCareerId,
    setSelectedCareerId,
    roadmapProgress,
    toggleRoadmapItem,
    profile,
    user,
  } = useApp();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const activeCareer = useMemo(
    () => careers.find((c) => c.id === selectedCareerId) || careers[0],
    [careers, selectedCareerId]
  );

  const allItems = useMemo(() => {
    if (!activeCareer?.roadmap) return [];
    return STAGES.flatMap((s) => activeCareer.roadmap[s.key] || []);
  }, [activeCareer]);

  const completedCount = allItems.filter((item) => roadmapProgress[item.id]).length;
  const totalCount = allItems.length;
  const progressPct = totalCount ? Math.round((completedCount / totalCount) * 100) : 0;

  // AI Career Chat state
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm your Wayfinder AI Career Advisor. Ask me about projects to build, skills to prioritize next, or how to prepare for internships in your chosen track.",
    },
  ]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || sending) return;

    if (!user) {
      setShowAuthModal(true);
      return;
    }

    const userMsg = { role: "user", content: trimmed };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory,
          profile,
          career: activeCareer,
          completedCount,
          totalCount,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "Let's focus on your next roadmap milestone.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I had trouble reaching the advisor service—try checking your next unchecked milestone on the left.",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3">
          <Eyebrow label="LEARNING ROADMAP & AI ADVISOR" />
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
            Your staged path to{" "}
            <span className="italic text-[#C96F4F]">readiness.</span>
          </h1>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <label className="font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/65">
            Active Track:
          </label>
          <select
            value={activeCareer?.id || ""}
            onChange={(e) => setSelectedCareerId(e.target.value)}
            className="px-4 py-3 rounded-2xl bg-[#FFFFFF] text-sm font-medium text-[#2E3A2F] tile-shadow focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
          >
            {careers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Live Progress Bar */}
      <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 tile-shadow space-y-3">
        <div className="flex items-center justify-between">
          <span className="font-serif text-2xl text-[#2E3A2F]">
            {activeCareer?.title} Progress
          </span>
          <span className="font-mono text-lg font-semibold text-[#C96F4F]">
            {completedCount}/{totalCount} ({progressPct}%)
          </span>
        </div>
        <div className="h-3 rounded-full bg-[#F8F6EE] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#6B7F66] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Staged Checklist */}
        <div className="lg:col-span-7 space-y-6">
          {STAGES.map((stage) => {
            const items = activeCareer?.roadmap?.[stage.key] || [];
            return (
              <div
                key={stage.key}
                className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 tile-shadow space-y-4"
              >
                <span
                  className={`inline-block px-3.5 py-1 rounded-full font-mono text-xs font-medium ${stage.badge}`}
                >
                  {stage.label}
                </span>

                {items.length === 0 ? (
                  <p className="text-sm text-[#2E3A2F]/60">
                    No milestones added for this stage yet. Add one in the Admin Panel.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {items.map((item) => {
                      const done = !!roadmapProgress[item.id];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleRoadmapItem(item.id)}
                          className={`w-full text-left p-4 rounded-2xl flex items-start gap-3.5 transition-colors ${
                            done
                              ? "bg-[#6B7F66]/15"
                              : "bg-[#F8F6EE] hover:bg-[#D9C9B2]/45"
                          }`}
                        >
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                              done
                                ? "bg-[#6B7F66] text-[#F8F6EE]"
                                : "bg-[#D9C9B2] text-transparent"
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <div className="space-y-1 flex-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className={`font-medium text-base ${
                                  done
                                    ? "line-through text-[#2E3A2F]/55"
                                    : "text-[#2E3A2F]"
                                }`}
                              >
                                {item.title}
                              </span>
                              <span className="font-mono text-[11px] text-[#6B7F66]">
                                {item.duration}
                              </span>
                            </div>
                            <p className="text-sm text-[#2E3A2F]/75">
                              {item.description}
                            </p>
                            {item.resource && (
                              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#C96F4F] pt-0.5">
                                <BookOpen className="w-3 h-3" />
                                <span>{item.resource}</span>
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Integrated AI Career Chat */}
        <div className="lg:col-span-5 bg-[#D9C9B2] rounded-3xl p-6 sm:p-7 tile-shadow flex flex-col h-[640px] sticky top-24">
          <div className="flex items-center justify-between pb-4">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C96F4F]" />
                <h2 className="font-serif text-2xl text-[#2E3A2F]">
                  AI Career Advisor
                </h2>
              </div>
              <p className="font-mono text-[11px] text-[#2E3A2F]/70">
                Grounded in {activeCareer?.title}
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-[#2E3A2F] text-[#F8F6EE] ml-8"
                    : "bg-[#FFFFFF] text-[#2E3A2F] mr-6"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {sending && (
              <div className="p-4 rounded-2xl bg-[#FFFFFF] text-[#2E3A2F]/60 text-sm mr-6 font-mono">
                Thinking...
              </div>
            )}
          </div>

          {/* Quick prompts */}
          <div className="flex flex-wrap gap-1.5 py-3">
            {[
              "What project should I build next?",
              "How do I prepare for internships?",
              "Which skill matters most first?",
            ].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setInput(q)}
                className="px-3 py-1 rounded-full bg-[#F8F6EE] text-[11px] font-medium text-[#2E3A2F] hover:bg-[#FFFFFF] transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects, or interviews..."
              className="flex-1 px-4 py-3 rounded-full bg-[#F8F6EE] text-sm text-[#2E3A2F] placeholder:text-[#2E3A2F]/45 focus:outline-none focus:ring-2 focus:ring-[#2E3A2F]"
            />
            <button
              type="submit"
              disabled={sending}
              aria-label="Send message"
              className="p-3.5 rounded-full bg-[#2E3A2F] text-[#F8F6EE] hover:bg-[#2E3A2F]/90 transition-colors disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <AuthGateModal
        open={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title="Sign in to chat with Wayfinder AI"
        description="Create a free account or log in to ask the AI Career Advisor about projects, skills, and internship prep."
        redirectTo="/roadmap"
      />
    </div>
  );
}
