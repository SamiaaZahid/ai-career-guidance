import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

function ruleBasedResumeAnalysis(resumeText = "", targetRole = "", profile = {}) {
  const text = resumeText.toLowerCase();

  const keywordBank = [
    { label: "Python", match: ["python", "pandas", "numpy", "pytorch", "scikit"] },
    { label: "JavaScript / TypeScript", match: ["javascript", "typescript", "react", "next.js", "node"] },
    { label: "SQL & Data Modeling", match: ["sql", "postgres", "mysql", "database", "bigquery"] },
    { label: "UI/UX & Figma", match: ["figma", "wireframe", "prototype", "ux", "accessibility"] },
    { label: "Git & Version Control", match: ["git", "github", "pull request", "ci/cd"] },
    { label: "Quantitative & Metrics", match: ["%", "improved", "reduced", "increased", "accuracy", "latency"] },
    { label: "Cloud & Deployment", match: ["aws", "gcp", "docker", "vercel", "kubernetes", "terraform"] },
    { label: "Research & Writing", match: ["research", "published", "analysis", "report", "experiment"] },
  ];

  const found = [];
  const missing = [];

  for (const item of keywordBank) {
    if (item.match.some((kw) => text.includes(kw))) {
      found.push(item.label);
    } else {
      missing.push(item.label);
    }
  }

  const strengths = [];
  if (found.length > 0) {
    strengths.push(`Demonstrates practical exposure to ${found.slice(0, 3).join(", ")}.`);
  } else {
    strengths.push("Clear foundational structure ready to be enriched with technical keywords.");
  }

  if (text.includes("project") || text.includes("built") || text.includes("developed")) {
    strengths.push("Highlights hands-on project execution rather than passive coursework alone.");
  } else {
    strengths.push(
      `Aligns with ${profile.educationLevel || "student"} background and ${
        profile.workStyle || "collaborative"
      } work preferences.`
    );
  }

  if (/\d+%|\$\d+|\d+x/.test(text)) {
    strengths.push("Includes quantified outcomes, which recruiters prioritize during screening.");
  }

  const missingKeywords = missing.slice(0, 4);

  const improvementTips = [
    "Start each bullet point with a strong action verb (Built, Designed, Automated, Measured) followed by a concrete metric.",
    targetRole
      ? `Tailor your top 3 bullets specifically toward ${targetRole} responsibilities and tools.`
      : "Add a concise 2-line summary at the top linking your favorite subjects to your target career track.",
    "Include direct links to a GitHub repository, portfolio case study, or live demo for every major project.",
  ];

  return {
    summary:
      "Analyzed using our structured career-readiness rubric. Add measurable impact numbers and role-specific tools to strengthen recruiter match.",
    strengths,
    missingKeywords,
    improvementTips,
    source: "fallback",
  };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { resumeText = "", targetRole = "", profile = {} } = body || {};

    if (!resumeText || resumeText.trim().length < 20) {
      return NextResponse.json(
        { error: "Please provide at least a short resume or CV excerpt to analyze." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      return NextResponse.json(ruleBasedResumeAnalysis(resumeText, targetRole, profile));
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are an expert academic and early-career advisor. Analyze the following student resume/CV and return ONLY valid JSON with these exact keys:
- "summary": string (2 concise sentences)
- "strengths": array of 3 concise strings
- "missingKeywords": array of 3-5 specific missing skills or keywords for the target role
- "improvementTips": array of 3 actionable, concrete tips

Student Education: ${profile.educationLevel || "Student"}
Target Role: ${targetRole || profile.careerGoals || "Technology & Analytical Roles"}
Resume Content:
${resumeText.slice(0, 5000)}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const rawText = response.text || "";
      const parsed = JSON.parse(rawText);

      return NextResponse.json({
        summary: parsed.summary || "Resume analyzed with Gemini AI.",
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths : [],
        missingKeywords: Array.isArray(parsed.missingKeywords) ? parsed.missingKeywords : [],
        improvementTips: Array.isArray(parsed.improvementTips) ? parsed.improvementTips : [],
        source: "gemini",
      });
    } catch {
      return NextResponse.json(ruleBasedResumeAnalysis(resumeText, targetRole, profile));
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to process resume analysis request." },
      { status: 500 }
    );
  }
}
