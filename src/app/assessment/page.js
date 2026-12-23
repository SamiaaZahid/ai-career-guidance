"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ASSESSMENT_QUESTIONS } from "@/data/careersData";
import Eyebrow from "@/components/Eyebrow";

export default function AssessmentPage() {
  const router = useRouter();
  const { profile, assessment, setAssessment } = useApp();
  const [step, setStep] = useState(0);

  // Initialize local draft from saved assessment or profile defaults
  const [answers, setAnswers] = useState(() => ({
    interests: assessment.interests?.length
      ? assessment.interests
      : profile.interests || [],
    skills: assessment.skills?.length ? assessment.skills : profile.skills || [],
    subjects: assessment.subjects?.length
      ? assessment.subjects
      : profile.favoriteSubjects || [],
    workStyle: assessment.workStyle || profile.workStyle || "",
    goals: assessment.goals?.length
      ? assessment.goals
      : profile.careerGoals
      ? [profile.careerGoals]
      : [],
  }));

  const currentQ = ASSESSMENT_QUESTIONS[step];
  const progressPct = Math.round(((step + 1) / ASSESSMENT_QUESTIONS.length) * 100);

  const handleToggleOption = (option) => {
    const field = currentQ.id;
    if (currentQ.type === "single") {
      setAnswers((prev) => ({ ...prev, [field]: option }));
      return;
    }

    const currentList = answers[field] || [];
    if (currentList.includes(option)) {
      setAnswers((prev) => ({
        ...prev,
        [field]: currentList.filter((item) => item !== option),
      }));
    } else {
      if (currentQ.maxSelect && currentList.length >= currentQ.maxSelect) {
        // Replace oldest selection so user stays within maxSelect smoothly
        setAnswers((prev) => ({
          ...prev,
          [field]: [...currentList.slice(1), option],
        }));
      } else {
        setAnswers((prev) => ({
          ...prev,
          [field]: [...currentList, option],
        }));
      }
    }
  };

  const isSelected = (option) => {
    const val = answers[currentQ.id];
    if (currentQ.type === "single") return val === option;
    return Array.isArray(val) && val.includes(option);
  };

  const handleNext = () => {
    if (step < ASSESSMENT_QUESTIONS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setAssessment({
        ...answers,
        completed: true,
      });
      router.push("/recommendations");
    }
  };

  const handleBack = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  return (
    <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-3">
        <Eyebrow label="STEP 02 — CAREER ASSESSMENT" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
            Discover what{" "}
            <span className="italic text-[#C96F4F]">energizes</span> you.
          </h1>
          <span className="font-mono text-sm text-[#6B7F66]">
            Question 0{step + 1} / 0{ASSESSMENT_QUESTIONS.length}
          </span>
        </div>
      </div>

      {/* Muted Sage Progress Bar */}
      <div className="space-y-2">
        <div className="h-2.5 w-full rounded-full bg-[#D9C9B2]/60 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-[#6B7F66]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </div>
        <div className="flex justify-between font-mono text-xs text-[#2E3A2F]/65">
          <span>
            Factor: {currentQ.factor} (Weight {currentQ.weight})
          </span>
          <span>{progressPct}% Complete</span>
        </div>
      </div>

      {/* Animated Question Card */}
      <div className="bg-[#FFFFFF] rounded-3xl p-6 sm:p-10 tile-shadow overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.22 }}
            className="space-y-7"
          >
            <div className="space-y-2">
              <span className="inline-block px-3 py-1 rounded-full bg-[#D9C9B2] font-mono text-xs text-[#2E3A2F]">
                {currentQ.factor} • {currentQ.weight}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#2E3A2F]">
                {currentQ.title}
              </h2>
              <p className="text-sm sm:text-base text-[#2E3A2F]/70">
                {currentQ.subtitle}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {currentQ.options.map((option) => {
                const active = isSelected(option);
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleToggleOption(option)}
                    className={`flex items-center justify-between gap-3 px-5 py-4 rounded-2xl text-left text-sm sm:text-base font-medium transition-all ${
                      active
                        ? "bg-[#2E3A2F] text-[#F8F6EE] tile-shadow"
                        : "bg-[#F8F6EE] text-[#2E3A2F] hover:bg-[#D9C9B2]/60"
                    }`}
                  >
                    <span>{option}</span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        active
                          ? "bg-[#C96F4F] text-[#F8F6EE]"
                          : "bg-[#D9C9B2]/70 text-transparent"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Explicit Click Navigation Controls */}
        <div className="mt-10 pt-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 0}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F8F6EE] text-[#2E3A2F] text-sm font-medium disabled:opacity-40 hover:bg-[#D9C9B2]/60 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium tile-shadow tile-shadow-hover"
          >
            {step === ASSESSMENT_QUESTIONS.length - 1 ? (
              <>
                <Sparkles className="w-4 h-4 text-[#C96F4F]" />
                <span>Calculate My Matches</span>
              </>
            ) : (
              <>
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
