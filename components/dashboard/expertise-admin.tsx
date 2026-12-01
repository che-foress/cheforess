"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Loader2,
  RotateCcw,
  Save,
} from "lucide-react";
import type { ExpertiseData, ExpertiseSectionMeta } from "@/lib/expertise-types";
import {
  resetExpertiseAction,
  updateExpertiseAction,
} from "@/app/dashboard/expertise/actions";
import { CategoriesPanel } from "@/components/dashboard/categories-panel";
import { TechnologiesPanel } from "@/components/dashboard/technologies-panel";
import { WorkflowsAndExploringPanel } from "@/components/dashboard/workflows-exploring-panel";
import { cn } from "@/lib/utils";

type AdminTab =
  | "sections"
  | "categories"
  | "technologies"
  | "workflows";

export function ExpertiseAdminClient({
  initialData,
}: {
  initialData: ExpertiseData;
}) {
  const [data, setData] = useState<ExpertiseData>(initialData);
  const [activeTab, setActiveTab] = useState<AdminTab>("sections");
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isPending, startTransition] = useTransition();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const updateDraft = (updater: (prev: ExpertiseData) => ExpertiseData) => {
    setData((prev) => updater(prev));
    setHasUnsavedChanges(true);
    setStatusMessage(null);
  };

  const handleSaveAll = () => {
    startTransition(async () => {
      const res = await updateExpertiseAction(data);
      if (res.ok && res.data) {
        setData(res.data);
        setHasUnsavedChanges(false);
        setStatusMessage({
          type: "success",
          text: "Saved and published to /expertise.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text: res.error ?? "Could not save changes.",
        });
      }
    });
  };

  const handleReset = () => {
    startTransition(async () => {
      const res = await resetExpertiseAction();
      if (res.ok && res.data) {
        setData(res.data);
        setHasUnsavedChanges(false);
        setStatusMessage({
          type: "success",
          text: "Restored default expertise content.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text: res.error ?? "Failed to reset.",
        });
      }
    });
  };

  const sortedSections = [...data.sections].sort((a, b) => a.order - b.order);

  const moveSection = (id: ExpertiseSectionMeta["id"], dir: -1 | 1) => {
    const idx = sortedSections.findIndex((s) => s.id === id);
    const swapIdx = idx + dir;
    if (idx < 0 || swapIdx < 0 || swapIdx >= sortedSections.length) return;
    const next = [...sortedSections];
    const [moved] = next.splice(idx, 1);
    next.splice(swapIdx, 0, moved);
    updateDraft((prev) => ({
      ...prev,
      sections: next.map((sec, i) => ({ ...sec, order: i + 1 })),
    }));
  };

  const updateSectionMeta = (
    id: ExpertiseSectionMeta["id"],
    patch: Partial<ExpertiseSectionMeta>
  ) => {
    updateDraft((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const tabs: { id: AdminTab; label: string; count: string }[] = [
    {
      id: "sections",
      label: "Sections & Order",
      count: `${data.sections.filter((s) => s.published).length}/${data.sections.length}`,
    },
    {
      id: "categories",
      label: "Categories & Capabilities",
      count: String(data.expertiseCategories.length),
    },
    {
      id: "technologies",
      label: "Technologies & Logos",
      count: String(data.technologies.length),
    },
    {
      id: "workflows",
      label: "Workflows & Exploring",
      count: String(data.workflowsAndTools.length + data.exploringTopics.length),
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/expertise"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </Link>
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <span>Dashboard →</span>
                <span className="font-bold text-zinc-950">Expertise</span>
                <span className="text-zinc-300">|</span>
                <Link
                  href="/dashboard/dev-logs"
                  className="hover:text-[#f1204a] transition-colors"
                >
                  Dev Logs
                </Link>
                <span className="text-zinc-300">|</span>
                <Link
                  href="/dashboard/journal"
                  className="hover:text-[#f1204a] transition-colors"
                >
                  Video Journal
                </Link>
              </div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-zinc-950">
                Expertise Content Manager
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {statusMessage && (
              <span
                className={cn(
                  "text-xs font-medium px-3 py-1 rounded-full",
                  statusMessage.type === "success"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                )}
              >
                {statusMessage.text}
              </span>
            )}

            <button
              type="button"
              onClick={handleReset}
              disabled={isPending}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 disabled:opacity-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <Link
              href="/expertise"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 hover:border-[#f1204a] hover:text-[#f1204a]"
            >
              <span>View Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleSaveAll}
              disabled={isPending}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer shadow-xs",
                hasUnsavedChanges
                  ? "bg-[#f1204a] hover:bg-[#d8183f]"
                  : "bg-zinc-950 hover:bg-zinc-800"
              )}
            >
              {isPending ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>
                {isPending
                  ? "Saving..."
                  : hasUnsavedChanges
                    ? "Save & Publish Changes"
                    : "Save Changes"}
              </span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto pb-0">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 border-b-2 px-4 py-3 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer",
                  active
                    ? "border-[#f1204a] text-zinc-950"
                    : "border-transparent text-zinc-500 hover:text-zinc-800"
                )}
              >
                <span>{tab.label}</span>
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-mono text-zinc-600">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Tab Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "sections" && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5">
              <h2 className="font-display text-base font-bold text-zinc-950">
                Section Hierarchy, Order &amp; Visibility
              </h2>
              <p className="text-xs text-zinc-600 mt-1">
                Reorder how sections appear on <code className="font-mono">/expertise</code>, edit headings and descriptions, or unpublish any section.
              </p>
            </div>

            {sortedSections.map((sec, idx) => (
              <div
                key={sec.id}
                className={cn(
                  "rounded-2xl border bg-white p-5 sm:p-6 transition-opacity",
                  sec.published
                    ? "border-zinc-200"
                    : "border-dashed border-zinc-300 opacity-70"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950 font-mono text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="font-mono text-[11px] text-zinc-400">
                        {sec.id}
                      </span>
                      <h3 className="font-display text-base font-bold text-zinc-950">
                        {sec.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveSection(sec.id, -1)}
                      disabled={idx === 0}
                      className="p-2 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-50 disabled:opacity-35 cursor-pointer"
                      title="Move section up"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSection(sec.id, 1)}
                      disabled={idx === sortedSections.length - 1}
                      className="p-2 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-50 disabled:opacity-35 cursor-pointer"
                      title="Move section down"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateSectionMeta(sec.id, { published: !sec.published })
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer",
                        sec.published
                          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border-zinc-200 bg-zinc-100 text-zinc-600"
                      )}
                    >
                      {sec.published ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Published</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Unpublished</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={sec.eyebrow}
                    onChange={(e) =>
                      updateSectionMeta(sec.id, { eyebrow: e.target.value })
                    }
                    placeholder="Eyebrow"
                    className="rounded-xl border border-zinc-200 px-3 py-2 text-xs font-mono"
                  />
                  <input
                    type="text"
                    value={sec.title}
                    onChange={(e) =>
                      updateSectionMeta(sec.id, { title: e.target.value })
                    }
                    placeholder="Section Title"
                    className="rounded-xl border border-zinc-200 px-3 py-2 text-sm font-semibold"
                  />
                  <input
                    type="text"
                    value={sec.subtitle}
                    onChange={(e) =>
                      updateSectionMeta(sec.id, { subtitle: e.target.value })
                    }
                    placeholder="Subtitle"
                    className="rounded-xl border border-zinc-200 px-3 py-2 text-sm"
                  />
                </div>
                <textarea
                  rows={2}
                  value={sec.description}
                  onChange={(e) =>
                    updateSectionMeta(sec.id, { description: e.target.value })
                  }
                  placeholder="Section description"
                  className="mt-3 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm"
                />
              </div>
            ))}
          </div>
        )}

        {activeTab === "categories" && (
          <CategoriesPanel
            categories={data.expertiseCategories}
            onChange={(next) =>
              updateDraft((prev) => ({ ...prev, expertiseCategories: next }))
            }
          />
        )}

        {activeTab === "technologies" && (
          <TechnologiesPanel
            techCategories={data.techCategories}
            technologies={data.technologies}
            onChangeCategories={(next) =>
              updateDraft((prev) => ({ ...prev, techCategories: next }))
            }
            onChangeTechnologies={(next) =>
              updateDraft((prev) => ({ ...prev, technologies: next }))
            }
          />
        )}

        {activeTab === "workflows" && (
          <WorkflowsAndExploringPanel
            workflowsAndTools={data.workflowsAndTools}
            exploringTopics={data.exploringTopics}
            onChangeWorkflows={(next) =>
              updateDraft((prev) => ({ ...prev, workflowsAndTools: next }))
            }
            onChangeExploring={(next) =>
              updateDraft((prev) => ({ ...prev, exploringTopics: next }))
            }
          />
        )}
      </main>
    </div>
  );
}
