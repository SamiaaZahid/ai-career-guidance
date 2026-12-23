"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, RotateCcw, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CATEGORIES } from "@/data/careersData";
import Eyebrow from "@/components/Eyebrow";

const TABS = [
  { id: "careers", label: "Careers" },
  { id: "internships", label: "Internships" },
  { id: "scholarships", label: "Scholarships" },
  { id: "roadmaps", label: "Roadmap Items" },
];

export default function AdminPanelPage() {
  const {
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
  } = useApp();

  const [tab, setTab] = useState("careers");
  const [notice, setNotice] = useState("");

  // Career form state
  const [careerDraft, setCareerDraft] = useState({
    id: "",
    title: "",
    category: "AI & Data",
    tagline: "",
    salaryRange: "$100,000 – $160,000",
    growthOutlook: "+18% (2024–2034)",
    overview: "",
  });

  // Internship form state
  const [intDraft, setIntDraft] = useState({
    id: "",
    title: "",
    company: "",
    location: "Remote",
    category: "Software",
    stipend: "$40/hr",
    deadline: "2027-03-01",
    description: "",
  });

  // Scholarship form state
  const [schDraft, setSchDraft] = useState({
    id: "",
    title: "",
    provider: "",
    amount: "$5,000",
    eligibility: "Undergraduate & Graduate students",
    category: "AI & Data",
    deadline: "2027-04-01",
    description: "",
  });

  // Roadmap item form state
  const [rmCareerId, setRmCareerId] = useState(careers[0]?.id || "");
  const [rmStage, setRmStage] = useState("foundations");
  const [rmDraft, setRmDraft] = useState({
    id: "",
    title: "",
    description: "",
    duration: "2 weeks",
    resource: "",
  });

  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 2500);
  };

  const handleSaveCareer = (e) => {
    e.preventDefault();
    if (!careerDraft.title.trim()) return;
    const id =
      careerDraft.id ||
      careerDraft.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    const existing = careers.find((c) => c.id === id);

    upsertCareer({
      ...(existing || {}),
      id,
      title: careerDraft.title.trim(),
      category: careerDraft.category,
      tagline: careerDraft.tagline || "Custom career pathway.",
      salaryRange: careerDraft.salaryRange,
      growthOutlook: careerDraft.growthOutlook,
      overview:
        careerDraft.overview ||
        careerDraft.tagline ||
        "Added via Wayfinder Admin Panel.",
      dailyTasks: existing?.dailyTasks || [
        "Collaborate with cross-functional teams on core deliverables",
        "Apply domain tools and analytical problem solving",
      ],
      educationPathway: existing?.educationPathway || [
        "Relevant degree or structured portfolio",
      ],
      requiredSkills: existing?.requiredSkills || [
        { name: "Python", level: 75 },
        { name: "Communication & Strategy", level: 80 },
      ],
      profileVector: existing?.profileVector || {
        interests: ["AI & Machine Learning", "Software Systems"],
        skills: ["Python", "Communication & Strategy"],
        subjects: ["Computer Science"],
        workStyles: ["Collaborative Product Teams"],
        goals: ["Technical Mastery"],
      },
      roadmap: existing?.roadmap || {
        foundations: [],
        practice: [],
        projects: [],
        certifications: [],
      },
    });

    setCareerDraft({
      id: "",
      title: "",
      category: "AI & Data",
      tagline: "",
      salaryRange: "$100,000 – $160,000",
      growthOutlook: "+18% (2024–2034)",
      overview: "",
    });
    flash("Career saved.");
  };

  const handleSaveInternship = (e) => {
    e.preventDefault();
    if (!intDraft.title.trim()) return;
    const id = intDraft.id || `int-${Date.now()}`;
    upsertInternship({ ...intDraft, id, type: "Internship" });
    setIntDraft({
      id: "",
      title: "",
      company: "",
      location: "Remote",
      category: "Software",
      stipend: "$40/hr",
      deadline: "2027-03-01",
      description: "",
    });
    flash("Internship saved.");
  };

  const handleSaveScholarship = (e) => {
    e.preventDefault();
    if (!schDraft.title.trim()) return;
    const id = schDraft.id || `sch-${Date.now()}`;
    upsertScholarship({ ...schDraft, id });
    setSchDraft({
      id: "",
      title: "",
      provider: "",
      amount: "$5,000",
      eligibility: "Undergraduate & Graduate students",
      category: "AI & Data",
      deadline: "2027-04-01",
      description: "",
    });
    flash("Scholarship saved.");
  };

  const handleSaveRoadmapItem = (e) => {
    e.preventDefault();
    if (!rmDraft.title.trim() || !rmCareerId) return;
    const target = careers.find((c) => c.id === rmCareerId);
    if (!target) return;

    const stageList = target.roadmap?.[rmStage] || [];
    const id = rmDraft.id || `rm-${Date.now()}`;
    const updatedStage = rmDraft.id
      ? stageList.map((item) => (item.id === id ? { ...rmDraft, id } : item))
      : [...stageList, { ...rmDraft, id }];

    upsertCareer({
      ...target,
      roadmap: {
        ...target.roadmap,
        [rmStage]: updatedStage,
      },
    });
    setRmDraft({
      id: "",
      title: "",
      description: "",
      duration: "2 weeks",
      resource: "",
    });
    flash("Roadmap item saved.");
  };

  const handleDeleteRoadmapItem = (careerObj, stageKey, itemId) => {
    upsertCareer({
      ...careerObj,
      roadmap: {
        ...careerObj.roadmap,
        [stageKey]: (careerObj.roadmap?.[stageKey] || []).filter(
          (i) => i.id !== itemId
        ),
      },
    });
    flash("Roadmap item deleted.");
  };

  const selectedRmCareer = careers.find((c) => c.id === rmCareerId) || careers[0];

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-3">
          <Eyebrow label="ADMIN PANEL" />
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2E3A2F]">
            Manage careers &amp;{" "}
            <span className="italic text-[#C96F4F]">opportunities.</span>
          </h1>
          <p className="text-[#2E3A2F]/75 max-w-2xl">
            Add, edit, or remove careers, internships, scholarships, and roadmap
            milestones. Changes update the live catalog immediately.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            resetCatalogToDefaults();
            flash("Catalog reset to defaults.");
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-sm font-medium hover:bg-[#D9C9B2]/80 transition-colors self-start sm:self-auto"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Tabs + Notice */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 bg-[#FFFFFF] p-1.5 rounded-full tile-shadow">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                tab === t.id
                  ? "bg-[#2E3A2F] text-[#F8F6EE]"
                  : "text-[#2E3A2F]/75 hover:bg-[#F8F6EE]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {notice && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6B7F66]">
            <CheckCircle2 className="w-4 h-4" />
            {notice}
          </span>
        )}
      </div>

      {/* CAREERS TAB */}
      {tab === "careers" && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSaveCareer}
            className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 tile-shadow space-y-4"
          >
            <h2 className="font-serif text-2xl text-[#2E3A2F]">
              {careerDraft.id ? "Edit Career" : "Add New Career"}
            </h2>
            <input
              type="text"
              required
              placeholder="Career Title"
              value={careerDraft.title}
              onChange={(e) =>
                setCareerDraft({ ...careerDraft, title: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <select
              value={careerDraft.category}
              onChange={(e) =>
                setCareerDraft({ ...careerDraft, category: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            >
              {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Short Tagline"
              value={careerDraft.tagline}
              onChange={(e) =>
                setCareerDraft({ ...careerDraft, tagline: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <input
              type="text"
              placeholder="Salary Range (e.g. $95,000 – $150,000)"
              value={careerDraft.salaryRange}
              onChange={(e) =>
                setCareerDraft({ ...careerDraft, salaryRange: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <textarea
              rows={3}
              placeholder="Role Overview"
              value={careerDraft.overview}
              onChange={(e) =>
                setCareerDraft({ ...careerDraft, overview: e.target.value })
              }
              className="w-full p-4 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>{careerDraft.id ? "Update Career" : "Add Career"}</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {careers.map((c) => (
              <div
                key={c.id}
                className="bg-[#FFFFFF] rounded-2xl p-5 tile-shadow flex items-center justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#6B7F66]">
                    {c.category} • {c.salaryRange}
                  </span>
                  <h3 className="font-serif text-xl text-[#2E3A2F]">
                    {c.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCareerDraft({
                        id: c.id,
                        title: c.title,
                        category: c.category,
                        tagline: c.tagline,
                        salaryRange: c.salaryRange,
                        growthOutlook: c.growthOutlook,
                        overview: c.overview,
                      })
                    }
                    className="p-2.5 rounded-full bg-[#F8F6EE] text-[#2E3A2F] hover:bg-[#D9C9B2]"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteCareer(c.id);
                      flash("Career deleted.");
                    }}
                    className="p-2.5 rounded-full bg-[#F8F6EE] text-[#C96F4F] hover:bg-[#C96F4F] hover:text-[#F8F6EE]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* INTERNSHIPS TAB */}
      {tab === "internships" && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSaveInternship}
            className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 tile-shadow space-y-4"
          >
            <h2 className="font-serif text-2xl text-[#2E3A2F]">
              {intDraft.id ? "Edit Internship" : "Add Internship"}
            </h2>
            <input
              type="text"
              required
              placeholder="Role Title"
              value={intDraft.title}
              onChange={(e) =>
                setIntDraft({ ...intDraft, title: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <input
              type="text"
              required
              placeholder="Company"
              value={intDraft.company}
              onChange={(e) =>
                setIntDraft({ ...intDraft, company: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={intDraft.category}
                onChange={(e) =>
                  setIntDraft({ ...intDraft, category: e.target.value })
                }
                className="px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
              >
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Stipend ($40/hr)"
                value={intDraft.stipend}
                onChange={(e) =>
                  setIntDraft({ ...intDraft, stipend: e.target.value })
                }
                className="px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
              />
            </div>
            <input
              type="text"
              placeholder="Location & Deadline"
              value={intDraft.location}
              onChange={(e) =>
                setIntDraft({ ...intDraft, location: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <textarea
              rows={3}
              placeholder="Description"
              value={intDraft.description}
              onChange={(e) =>
                setIntDraft({ ...intDraft, description: e.target.value })
              }
              className="w-full p-4 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>{intDraft.id ? "Update Internship" : "Add Internship"}</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {internships.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFFFFF] rounded-2xl p-5 tile-shadow flex items-center justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#6B7F66]">
                    {item.category} • {item.company} • {item.stipend}
                  </span>
                  <h3 className="font-serif text-xl text-[#2E3A2F]">
                    {item.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIntDraft(item)}
                    className="p-2.5 rounded-full bg-[#F8F6EE] text-[#2E3A2F] hover:bg-[#D9C9B2]"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteInternship(item.id);
                      flash("Internship deleted.");
                    }}
                    className="p-2.5 rounded-full bg-[#F8F6EE] text-[#C96F4F] hover:bg-[#C96F4F] hover:text-[#F8F6EE]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SCHOLARSHIPS TAB */}
      {tab === "scholarships" && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSaveScholarship}
            className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 tile-shadow space-y-4"
          >
            <h2 className="font-serif text-2xl text-[#2E3A2F]">
              {schDraft.id ? "Edit Scholarship" : "Add Scholarship"}
            </h2>
            <input
              type="text"
              required
              placeholder="Scholarship Title"
              value={schDraft.title}
              onChange={(e) =>
                setSchDraft({ ...schDraft, title: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <input
              type="text"
              required
              placeholder="Provider Organization"
              value={schDraft.provider}
              onChange={(e) =>
                setSchDraft({ ...schDraft, provider: e.target.value })
              }
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={schDraft.category}
                onChange={(e) =>
                  setSchDraft({ ...schDraft, category: e.target.value })
                }
                className="px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
              >
                {CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                type="text"
                placeholder="Amount ($5,000)"
                value={schDraft.amount}
                onChange={(e) =>
                  setSchDraft({ ...schDraft, amount: e.target.value })
                }
                className="px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
              />
            </div>
            <textarea
              rows={3}
              placeholder="Description"
              value={schDraft.description}
              onChange={(e) =>
                setSchDraft({ ...schDraft, description: e.target.value })
              }
              className="w-full p-4 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>
                {schDraft.id ? "Update Scholarship" : "Add Scholarship"}
              </span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {scholarships.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFFFFF] rounded-2xl p-5 tile-shadow flex items-center justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-[11px] text-[#6B7F66]">
                    {item.category} • {item.provider} • {item.amount}
                  </span>
                  <h3 className="font-serif text-xl text-[#2E3A2F]">
                    {item.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSchDraft(item)}
                    className="p-2.5 rounded-full bg-[#F8F6EE] text-[#2E3A2F] hover:bg-[#D9C9B2]"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteScholarship(item.id);
                      flash("Scholarship deleted.");
                    }}
                    className="p-2.5 rounded-full bg-[#F8F6EE] text-[#C96F4F] hover:bg-[#C96F4F] hover:text-[#F8F6EE]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ROADMAP ITEMS TAB */}
      {tab === "roadmaps" && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSaveRoadmapItem}
            className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-6 sm:p-7 tile-shadow space-y-4"
          >
            <h2 className="font-serif text-2xl text-[#2E3A2F]">
              Add / Edit Roadmap Milestone
            </h2>
            <select
              value={rmCareerId}
              onChange={(e) => setRmCareerId(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            >
              {careers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
            <select
              value={rmStage}
              onChange={(e) => setRmStage(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            >
              <option value="foundations">01. Foundations</option>
              <option value="practice">02. Practice</option>
              <option value="projects">03. Projects</option>
              <option value="certifications">04. Certifications & Internships</option>
            </select>
            <input
              type="text"
              required
              placeholder="Milestone Title"
              value={rmDraft.title}
              onChange={(e) => setRmDraft({ ...rmDraft, title: e.target.value })}
              className="w-full px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Duration (e.g. 2 weeks)"
                value={rmDraft.duration}
                onChange={(e) =>
                  setRmDraft({ ...rmDraft, duration: e.target.value })
                }
                className="px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
              />
              <input
                type="text"
                placeholder="Resource name"
                value={rmDraft.resource}
                onChange={(e) =>
                  setRmDraft({ ...rmDraft, resource: e.target.value })
                }
                className="px-4 py-3 rounded-2xl bg-[#F8F6EE] text-sm"
              />
            </div>
            <textarea
              rows={2}
              placeholder="Short description"
              value={rmDraft.description}
              onChange={(e) =>
                setRmDraft({ ...rmDraft, description: e.target.value })
              }
              className="w-full p-4 rounded-2xl bg-[#F8F6EE] text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2E3A2F] text-[#F8F6EE] text-sm font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>Save Milestone</span>
            </button>
          </form>

          <div className="lg:col-span-7 space-y-4">
            {["foundations", "practice", "projects", "certifications"].map(
              (stageKey) => {
                const list = selectedRmCareer?.roadmap?.[stageKey] || [];
                return (
                  <div
                    key={stageKey}
                    className="bg-[#FFFFFF] rounded-2xl p-5 tile-shadow space-y-3"
                  >
                    <div className="font-mono text-xs uppercase tracking-wider text-[#6B7F66]">
                      {stageKey}
                    </div>
                    {list.length === 0 ? (
                      <p className="text-xs text-[#2E3A2F]/55">No items</p>
                    ) : (
                      list.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F8F6EE]"
                        >
                          <div>
                            <div className="text-sm font-medium text-[#2E3A2F]">
                              {item.title}
                            </div>
                            <div className="font-mono text-[11px] text-[#2E3A2F]/60">
                              {item.duration} • {item.resource}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteRoadmapItem(
                                selectedRmCareer,
                                stageKey,
                                item.id
                              )
                            }
                            className="p-2 rounded-full text-[#C96F4F] hover:bg-[#C96F4F] hover:text-[#F8F6EE]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                );
              }
            )}
          </div>
        </div>
      )}
    </div>
  );
}
