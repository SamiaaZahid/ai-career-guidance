# Wayfinder — AI Career Guidance Platform

An editorial, data-grounded AI Career Guidance web application built with Next.js (App Router), Tailwind CSS, Framer Motion, Recharts, and Google Gemini (`@google/genai`).

---

## Overview

Wayfinder helps students and early-career builders discover career paths aligned with their interests, skills, academic subjects, work style, and long-term goals. Every recommendation is backed by a transparent weighted hybrid scoring formula, visual skills-gap analysis, staged learning roadmaps, and a grounded AI Career Advisor—with full rule-based fallbacks so every feature works seamlessly even without an API key.

---

## Features (8 Screens)

1. **Standalone Editorial Landing Page (`/`)**: Minimalist showcase with Assess → Match → Grow workflow and feature highlights.
2. **Profile & CV Upload (`/profile`)**: Student profile persisted in `localStorage`, PDF/TXT resume upload, and **Analyze Resume with AI** (`/api/analyze-resume`) returning strengths, missing keywords, and improvement tips.
3. **Career Assessment (`/assessment`)**: Multi-step interactive questionnaire evaluating 5 weighted factors with a Muted Sage progress bar and smooth slide transitions.
4. **Recommendations Dashboard (`/recommendations`)**: Ranked career matches using the weighted hybrid formula, Recharts factor breakdown, plain-language explanations (*"Why this fits you"*), and matched **Internships & Scholarships**.
5. **Career Library & Details (`/careers` & `/careers/[id]`)**: Searchable/filterable catalog across AI & Data, Software, Robotics, Design, Healthcare, Business, and Finance, with a **Skills Gap Analysis** bar chart.
6. **Learning Roadmap & AI Career Chat (`/roadmap`)**: Staged checklist (**Foundations → Practice → Projects → Certifications & Internships**) with live progress tracking and an integrated **AI Career Advisor** (`/api/chat`).
7. **Saved Careers & Feedback (`/saved`)**: Bookmarked careers, retake assessment action, and validated 1–5 rating feedback form.
8. **Admin Panel (`/admin`)**: Non-technical CRUD dashboard to Add, Edit, or Delete careers, internships, scholarships, and roadmap milestones in `localStorage`.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, JavaScript)
- **Styling**: Tailwind CSS v4
- **Typography**: `Instrument Serif`, `Plus Jakarta Sans`, `JetBrains Mono` (`next/font/google`)
- **Animations**: `framer-motion`
- **Charts**: `recharts`
- **Icons**: `lucide-react`
- **AI**: `@google/genai` (`gemini-2.5-flash`) with deterministic rule-based fallbacks

---

## Earthy Minimal Design System

- **Solid Colors Only** (no gradients, glassmorphism, neon glows, or tile border lines):
  - **Deep Forest Slate** `#2E3A2F` — Primary headings, buttons, active navigation
  - **Muted Sage** `#6B7F66` — Progress bars, badges, secondary buttons, chart fills
  - **Warm Sand** `#D9C9B2` — Soft card surfaces and unselected pills
  - **Terracotta** `#C96F4F` — Italic headline accents, eyebrow lines, match percentages
  - **Warm Off-White** `#F8F6EE` — Main page canvas
- **Surfaces**: Generously rounded (`rounded-2xl` / `rounded-3xl`) borderless cards separated by solid color contrast and soft elevation shadows.
- **Navigation**: Explicit click-only navigation; hover states apply only a gentle visual lift.

---

## Environment Variables

Copy `.env.example` to `.env.local` and add your Google Gemini API key (optional—rule-based fallbacks activate automatically if omitted):

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

---

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional)
cp .env.example .env.local

# 3. Run development server
npm run dev

# 4. Build for production
npm run build
npm start
```

---

## Workflow

1. **Profile (`/profile`)**: Enter your education level, favorite subjects, skills, and upload/paste your CV for AI feedback.
2. **Assessment (`/assessment`)**: Complete the 5-factor questionnaire (Interests 35%, Skills 25%, Subjects 20%, Work Preferences 10%, Goals 10%).
3. **Match (`/recommendations`)**: Review ranked career matches, factor breakdowns, and aligned internships/scholarships.
4. **Explore (`/careers/[id]`)**: Inspect daily tasks, education pathways, and your personal Skills Gap chart.
5. **Grow (`/roadmap`)**: Check off staged learning milestones and chat with the AI Career Advisor.
