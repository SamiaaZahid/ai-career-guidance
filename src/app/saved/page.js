"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bookmark,
  RefreshCw,
  Star,
  ArrowRight,
  Map,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import Eyebrow from "@/components/Eyebrow";

export default function SavedAndFeedbackPage() {
  const router = useRouter();
  const {
    careers,
    savedCareers,
    toggleSaveCareer,
    setSelectedCareerId,
    resetAssessment,
    feedbackList,
    addFeedback,
  } = useApp();

  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const bookmarkedList = useMemo(
    () => careers.filter((c) => savedCareers.includes(c.id)),
    [careers, savedCareers]
  );

  const handleRetake = () => {
    resetAssessment();
    router.push("/assessment");
  };

  const handleSubmitFeedback = (e) => {
    e.preventDefault();
    setError("");
    if (rating < 1 || rating > 5) {
      setError("Please select a rating between 1 and 5.");
      return;
    }
    if (comments.trim().length < 8) {
      setError("Please share at least a short sentence (8+ characters) in your feedback.");
      return;
    }
    addFeedback({ rating, comments: comments.trim() });
    setComments("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-3">
          <Eyebrow label="SAVED CAREERS & FEEDBACK" />
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
            Your shortlisted{" "}
            <span className="italic text-[#C96F4F]">directions.</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={handleRetake}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-sm font-medium hover:bg-[#D9C9B2]/80 transition-colors self-start sm:self-auto"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retake Assessment</span>
        </button>
      </div>

      {/* Bookmarked Careers */}
      {bookmarkedList.length === 0 ? (
        <div className="bg-[#FFFFFF] rounded-3xl p-10 text-center tile-shadow space-y-4">
          <Bookmark className="w-8 h-8 text-[#C96F4F] mx-auto" />
          <h2 className="font-serif text-3xl text-[#2E3A2F]">
            No careers bookmarked yet
          </h2>
          <p className="text-sm text-[#2E3A2F]/70 max-w-md mx-auto">
            Save careers from your Matches or the Career Library to compare
            them side by side here.
          </p>
          <Link
            href="/recommendations"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium"
          >
            <span>View Career Matches</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarkedList.map((career) => (
            <div
              key={career.id}
              className="bg-[#FFFFFF] rounded-3xl p-7 tile-shadow tile-shadow-hover flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#D9C9B2] font-mono text-xs text-[#2E3A2F]">
                    {career.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleSaveCareer(career.id)}
                    className="text-xs font-mono text-[#C96F4F] hover:underline"
                  >
                    Remove
                  </button>
                </div>
                <h3 className="font-serif text-2xl text-[#2E3A2F]">
                  {career.title}
                </h3>
                <p className="text-sm text-[#2E3A2F]/75">{career.tagline}</p>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href={`/careers/${career.id}`}
                  className="flex-1 text-center px-4 py-2.5 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-xs font-medium"
                >
                  Details
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCareerId(career.id);
                    router.push("/roadmap");
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#6B7F66] text-[#F8F6EE] text-xs font-medium"
                >
                  <Map className="w-3.5 h-3.5" />
                  <span>Roadmap</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Validated Feedback Form */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmitFeedback}
          className="lg:col-span-6 bg-[#FFFFFF] rounded-3xl p-7 sm:p-8 tile-shadow space-y-6"
        >
          <div className="space-y-2">
            <Eyebrow label="PLATFORM FEEDBACK" />
            <h2 className="font-serif text-3xl text-[#2E3A2F]">
              How accurate were your matches?
            </h2>
          </div>

          <div className="space-y-2">
            <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
              Rating (1 – 5)
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setRating(num)}
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center font-mono text-sm font-medium transition-colors ${
                    rating >= num
                      ? "bg-[#C96F4F] text-[#F8F6EE]"
                      : "bg-[#F8F6EE] text-[#2E3A2F]/60"
                  }`}
                >
                  <Star className="w-4 h-4 fill-current" />
                </button>
              ))}
              <span className="ml-2 font-mono text-sm text-[#2E3A2F]">
                {rating}/5
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block font-mono text-xs uppercase tracking-wider text-[#2E3A2F]/70">
              Comments
            </label>
            <textarea
              rows={4}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Share what felt spot-on or what we could improve..."
              className="w-full p-4 rounded-2xl bg-[#F8F6EE] text-sm text-[#2E3A2F] placeholder:text-[#2E3A2F]/45 focus:outline-none focus:ring-2 focus:ring-[#6B7F66]"
            />
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#F8F6EE] text-[#C96F4F] text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex items-center justify-between gap-4">
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium hover:bg-[#2E3A2F]/90 transition-colors"
            >
              Submit Feedback
            </button>

            {submitted && (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B7F66]">
                <CheckCircle2 className="w-4 h-4" />
                Thank you for your feedback!
              </span>
            )}
          </div>
        </form>

        {/* Recent Feedback */}
        <div className="lg:col-span-6 bg-[#D9C9B2] rounded-3xl p-7 sm:p-8 tile-shadow space-y-5">
          <h3 className="font-serif text-3xl text-[#2E3A2F]">
            Your Submitted Notes
          </h3>
          {feedbackList.length === 0 ? (
            <p className="text-sm text-[#2E3A2F]/75">
              Your submitted ratings and notes will appear here.
            </p>
          ) : (
            <div className="space-y-3">
              {feedbackList.map((fb) => (
                <div
                  key={fb.id}
                  className="bg-[#F8F6EE] rounded-2xl p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#C96F4F]">
                    <span>Rating: {fb.rating}/5</span>
                    <span className="text-[#2E3A2F]/55">
                      {new Date(fb.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-[#2E3A2F]">{fb.comments}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
