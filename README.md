# Wayfinder — AI Career Guidance

An intelligent career planning and recommendation platform that combines structured self-assessment, explainable matching, CV analysis, and staged learning roadmaps.

[![Wayfinder Live App](https://img.shields.io/badge/WAYFINDER-LIVE_APP-000000?style=for-the-badge&logo=vercel&logoColor=white&labelColor=555555)](https://ai-career-guidance-vert.vercel.app)

---

## Overview

Wayfinder helps students and early-career learners discover suitable career paths, identify skill gaps, analyze resumes, and follow actionable learning roadmaps — all in a calm, editorial **Earthy Minimal** interface powered by Google Gemini.

## Key Features

- **Editorial Landing Page (`/`)** — Clean overview introducing the 3-step workflow (`Assess → Match → Grow`) with quick shortcuts to start the assessment or sign in.
- **Auth & Profile (`/login`, `/profile`)** — Open exploration with a client-side Login/Sign Up flow (`localStorage` backed) that gates AI analysis actions. Includes profile setup and resume/CV upload.
- **AI Resume Analysis (`/api/analyze-resume`)** — Reviews uploaded or pasted CV text via Gemini AI (`@google/genai`) to return strengths, missing keywords, and improvement tips.
- **5-Factor Career Assessment (`/assessment`)** — Multi-step questionnaire evaluating Interests, Skills, Subjects, Work Preferences, and Goals.
- **Weighted Recommendation Engine (`/recommendations`)** — Ranks careers with explainable match breakdowns plus curated internships and scholarships:
  ```text
  Score = (Interest × 0.35) + (Skill × 0.25) + (Subject × 0.20) + (Preference × 0.10) + (Goal × 0.10)
  ```
- **Career Library & Skills Gap (`/careers`, `/careers/[id]`)** — Searchable catalog with role overviews, daily tasks, education pathways, and side-by-side Skills Gap charts.
- **Learning Roadmap & AI Chat (`/roadmap`)** — 4-stage interactive checklist (*Foundations → Practice → Projects → Certifications & Internships*) paired with a Gemini-powered career advisor chat (`/api/chat`).
- **Saved Paths & Admin Panel (`/saved`, `/admin`)** — Bookmark careers, submit feedback ratings, and add/edit/delete listings without touching code.

---

## Tech Stack

- **Framework:** Next.js (App Router, JavaScript)
- **Styling:** Tailwind CSS (Solid Earthy Minimal palette — `#2E3A2F`, `#6B7F66`, `#D9C9B2`, `#C96F4F`, `#F8F6EE`)
- **Typography:** `Instrument Serif` / `Fraunces` · `Plus Jakarta Sans` · `JetBrains Mono`
- **UI & Motion:** Framer Motion, Lucide React, Recharts
- **AI:** Google Gemini API (`@google/genai`) with rule-based fallback logic
- **Deployment:** Vercel

---

## Local Setup

```bash
git clone [https://github.com/SamiaaZahid/ai-career-guidance.git](https://github.com/SamiaaZahid/ai-career-guidance.git)
cd ai-career-guidance
npm install
```

Create a `.env.local` file from `.env.example` and add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## License

Licensed under the [MIT License](LICENSE).
