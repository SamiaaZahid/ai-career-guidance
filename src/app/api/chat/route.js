import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

function ruleBasedCareerChat(message = "", profile = {}, career = null, completedCount = 0, totalCount = 0) {
  const q = message.toLowerCase();
  const name = profile.name ? `${profile.name}, ` : "";
  const roleTitle = career?.title || "your target career";
  const topSkills = (career?.requiredSkills || []).slice(0, 3).map((s) => s.name);

  if (q.includes("project") || q.includes("portfolio")) {
    const projectItem = career?.roadmap?.projects?.[0];
    return {
      reply: `${name}for ${roleTitle}, focus on shipping one well-documented flagship project rather than five small tutorials. ${
        projectItem
          ? `A great next build is "${projectItem.title}" — ${projectItem.description}`
          : "Pick a real-world dataset or workflow problem, write a clean README with architecture notes, and measure one clear outcome."
      }`,
      source: "fallback",
    };
  }

  if (q.includes("internship") || q.includes("job") || q.includes("apply")) {
    return {
      reply: `${name}to stand out for ${roleTitle} internships, make sure your resume highlights ${
        topSkills.length ? topSkills.join(", ") : "your core technical skills"
      } with measurable results. You have completed ${completedCount} of ${totalCount} roadmap milestones—aim to finish your Practice and Project stages before peak application deadlines.`,
      source: "fallback",
    };
  }

  if (q.includes("skill") || q.includes("learn") || q.includes("start")) {
    return {
      reply: `${name}for ${roleTitle}, prioritize building depth in ${
        topSkills.length ? topSkills.join(", ") : "foundational problem solving"
      }. Based on your ${profile.educationLevel || "current"} stage and ${
        profile.workStyle || "preferred"
      } work style, dedicate 4–6 focused hours per week to your next unchecked roadmap milestone.`,
      source: "fallback",
    };
  }

  return {
    reply: `${name}here is a grounded next step for ${roleTitle}: you are currently ${completedCount}/${totalCount} steps through your roadmap. Focus next on ${
      topSkills[0] || "your core fundamentals"
    }, pair it with a small weekly deliverable, and use your Matches & Skills Gap chart to track readiness.`,
    source: "fallback",
  };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      message = "",
      history = [],
      profile = {},
      career = null,
      completedCount = 0,
      totalCount = 0,
    } = body || {};

    if (!message.trim()) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      return NextResponse.json(
        ruleBasedCareerChat(message, profile, career, completedCount, totalCount)
      );
    }

    try {
      const ai = new GoogleGenAI({ apiKey });
      const contextBlock = `
Student Name: ${profile.name || "Student"}
Education Level: ${profile.educationLevel || "Not specified"}
Favorite Subjects: ${(profile.favoriteSubjects || []).join(", ") || "Not specified"}
Work Style: ${profile.workStyle || "Not specified"}
Career Goals: ${profile.careerGoals || "Not specified"}
Selected Career: ${career ? `${career.title} (${career.category})` : "General Exploration"}
Required Skills: ${
        career?.requiredSkills?.map((s) => `${s.name} (${s.level}%)`).join(", ") || "N/A"
      }
Roadmap Progress: ${completedCount} of ${totalCount} milestones completed.
`;

      const recentHistory = history
        .slice(-6)
        .map((m) => `${m.role === "user" ? "Student" : "Advisor"}: ${m.content}`)
        .join("\n");

      const prompt = `You are Wayfinder, a warm, practical, and concise AI Career Advisor. Ground your advice in the student's profile and selected career below. Keep answers clear, structured, and under 140 words.

${contextBlock}
${recentHistory ? `Recent Conversation:\n${recentHistory}\n` : ""}
Student: ${message}
Advisor:`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      return NextResponse.json({
        reply: response.text?.trim() || "I'm here to help you plan your next step.",
        source: "gemini",
      });
    } catch {
      return NextResponse.json(
        ruleBasedCareerChat(message, profile, career, completedCount, totalCount)
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Failed to process chat request." },
      { status: 500 }
    );
  }
}
