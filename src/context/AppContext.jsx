"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  DEFAULT_CAREERS,
  DEFAULT_INTERNSHIPS,
  DEFAULT_SCHOLARSHIPS,
} from "@/data/careersData";

const AppContext = createContext(null);

const DEFAULT_PROFILE = {
  name: "",
  educationLevel: "Undergraduate Student",
  favoriteSubjects: ["Computer Science", "Mathematics"],
  workStyle: "Collaborative Product Teams",
  careerGoals: "Technical Mastery",
  interests: ["AI & Machine Learning", "Software Systems"],
  skills: ["Python", "JavaScript / TypeScript"],
  resumeText: "",
};

const DEFAULT_ASSESSMENT = {
  completed: false,
  interests: [],
  skills: [],
  subjects: [],
  workStyle: "",
  goals: [],
};

const STORAGE_KEYS = {
  profile: "wayfinder_profile_v1",
  assessment: "wayfinder_assessment_v1",
  saved: "wayfinder_saved_v1",
  roadmap: "wayfinder_roadmap_v1",
  selectedCareer: "wayfinder_selected_career_v1",
  careers: "wayfinder_careers_v1",
  internships: "wayfinder_internships_v1",
  scholarships: "wayfinder_scholarships_v1",
  feedback: "wayfinder_feedback_v1",
  resumeAnalysis: "wayfinder_resume_analysis_v1",
};

function readStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }) {
  const [hydrated, setHydrated] = useState(false);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [assessment, setAssessment] = useState(DEFAULT_ASSESSMENT);
  const [savedCareers, setSavedCareers] = useState([]);
  const [roadmapProgress, setRoadmapProgress] = useState({});
  const [selectedCareerId, setSelectedCareerId] = useState("ai-ml-engineer");
  const [careers, setCareers] = useState(DEFAULT_CAREERS);
  const [internships, setInternships] = useState(DEFAULT_INTERNSHIPS);
  const [scholarships, setScholarships] = useState(DEFAULT_SCHOLARSHIPS);
  const [feedbackList, setFeedbackList] = useState([]);
  const [resumeAnalysis, setResumeAnalysis] = useState(null);

  useEffect(() => {
    setProfile(readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE));
    setAssessment(readStorage(STORAGE_KEYS.assessment, DEFAULT_ASSESSMENT));
    setSavedCareers(readStorage(STORAGE_KEYS.saved, []));
    setRoadmapProgress(readStorage(STORAGE_KEYS.roadmap, {}));
    setSelectedCareerId(readStorage(STORAGE_KEYS.selectedCareer, "ai-ml-engineer"));
    setCareers(readStorage(STORAGE_KEYS.careers, DEFAULT_CAREERS));
    setInternships(readStorage(STORAGE_KEYS.internships, DEFAULT_INTERNSHIPS));
    setScholarships(readStorage(STORAGE_KEYS.scholarships, DEFAULT_SCHOLARSHIPS));
    setFeedbackList(readStorage(STORAGE_KEYS.feedback, []));
    setResumeAnalysis(readStorage(STORAGE_KEYS.resumeAnalysis, null));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.assessment, JSON.stringify(assessment));
  }, [assessment, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedCareers));
  }, [savedCareers, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.roadmap, JSON.stringify(roadmapProgress));
  }, [roadmapProgress, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.selectedCareer, JSON.stringify(selectedCareerId));
  }, [selectedCareerId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.careers, JSON.stringify(careers));
  }, [careers, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.internships, JSON.stringify(internships));
  }, [internships, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.scholarships, JSON.stringify(scholarships));
  }, [scholarships, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.feedback, JSON.stringify(feedbackList));
  }, [feedbackList, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.resumeAnalysis, JSON.stringify(resumeAnalysis));
  }, [resumeAnalysis, hydrated]);

  const toggleSaveCareer = (careerId) => {
    setSavedCareers((prev) =>
      prev.includes(careerId)
        ? prev.filter((id) => id !== careerId)
        : [...prev, careerId]
    );
  };

  const toggleRoadmapItem = (itemId) => {
    setRoadmapProgress((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const addFeedback = (entry) => {
    setFeedbackList((prev) => [
      { ...entry, id: `fb-${Date.now()}`, createdAt: new Date().toISOString() },
      ...prev,
    ]);
  };

  const resetAssessment = () => {
    setAssessment(DEFAULT_ASSESSMENT);
  };

  // Admin CRUD helpers
  const upsertCareer = (careerObj) => {
    setCareers((prev) => {
      const exists = prev.some((c) => c.id === careerObj.id);
      if (exists) {
        return prev.map((c) => (c.id === careerObj.id ? careerObj : c));
      }
      return [careerObj, ...prev];
    });
  };

  const deleteCareer = (id) => {
    setCareers((prev) => prev.filter((c) => c.id !== id));
  };

  const upsertInternship = (item) => {
    setInternships((prev) => {
      const exists = prev.some((i) => i.id === item.id);
      if (exists) return prev.map((i) => (i.id === item.id ? item : i));
      return [item, ...prev];
    });
  };

  const deleteInternship = (id) => {
    setInternships((prev) => prev.filter((i) => i.id !== id));
  };

  const upsertScholarship = (item) => {
    setScholarships((prev) => {
      const exists = prev.some((s) => s.id === item.id);
      if (exists) return prev.map((s) => (s.id === item.id ? item : s));
      return [item, ...prev];
    });
  };

  const deleteScholarship = (id) => {
    setScholarships((prev) => prev.filter((s) => s.id !== id));
  };

  const resetCatalogToDefaults = () => {
    setCareers(DEFAULT_CAREERS);
    setInternships(DEFAULT_INTERNSHIPS);
    setScholarships(DEFAULT_SCHOLARSHIPS);
  };

  return (
    <AppContext.Provider
      value={{
        hydrated,
        profile,
        setProfile,
        assessment,
        setAssessment,
        resetAssessment,
        savedCareers,
        toggleSaveCareer,
        roadmapProgress,
        toggleRoadmapItem,
        selectedCareerId,
        setSelectedCareerId,
        careers,
        internships,
        scholarships,
        upsertCareer,
        deleteCareer,
        upsertInternship,
        deleteInternship,
        upsertScholarship,
        deleteScholarship,
        resetCatalogToDefaults,
        feedbackList,
        addFeedback,
        resumeAnalysis,
        setResumeAnalysis,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return ctx;
}
