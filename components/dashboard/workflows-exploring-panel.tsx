"use client";

import { useState } from "react";
import { Check, Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import type {
  CapabilityStatus,
  ExploringStage,
  ExploringTopic,
  WorkflowKind,
  WorkflowOrToolItem,
} from "@/lib/expertise-types";
import { cn } from "@/lib/utils";

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

export function WorkflowsAndExploringPanel({
  workflowsAndTools,
  exploringTopics,
  onChangeWorkflows,
  onChangeExploring,
}: {
  workflowsAndTools: WorkflowOrToolItem[];
  exploringTopics: ExploringTopic[];
  onChangeWorkflows: (next: WorkflowOrToolItem[]) => void;
  onChangeExploring: (next: ExploringTopic[]) => void;
}) {
  // Workflow/Tool state
  const [editingWfId, setEditingWfId] = useState<string | null>(null);
  const [wfKind, setWfKind] = useState<WorkflowKind>("workflow");
  const [wfStep, setWfStep] = useState("04");
  const [wfTitle, setWfTitle] = useState("");
  const [wfCategory, setWfCategory] = useState("Engineering Workflow");
  const [wfDesc, setWfDesc] = useState("");
  const [wfTools, setWfTools] = useState("");
  const [wfStatus, setWfStatus] = useState<CapabilityStatus>("implemented");

  // Exploring state
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [expTitle, setExpTitle] = useState("");
  const [expFocus, setExpFocus] = useState("Applied AI");
  const [expStage, setExpStage] = useState<ExploringStage>("exploring");
  const [expDesc, setExpDesc] = useState("");
  const [expWhy, setExpWhy] = useState("");

  const resetWf = () => {
    setEditingWfId(null);
    setWfKind("workflow");
    setWfStep("04");
    setWfTitle("");
    setWfCategory("Engineering Workflow");
    setWfDesc("");
    setWfTools("");
    setWfStatus("implemented");
  };

  const handleSaveWf = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wfTitle.trim()) return;
    const tools = wfTools
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (editingWfId) {
      onChangeWorkflows(
        workflowsAndTools.map((item) =>
          item.id === editingWfId
            ? {
                ...item,
                kind: wfKind,
                stepNumber: wfStep.trim() || "01",
                title: wfTitle.trim(),
                category: wfCategory.trim(),
                description: wfDesc.trim(),
                tools,
                status: wfStatus,
              }
            : item
        )
      );
      resetWf();
      return;
    }

    const nextOrder =
      workflowsAndTools.length > 0
        ? Math.max(...workflowsAndTools.map((i) => i.order)) + 1
        : 1;

    onChangeWorkflows([
      ...workflowsAndTools,
      {
        id: createId("wf"),
        kind: wfKind,
        stepNumber: wfStep.trim() || String(nextOrder).padStart(2, "0"),
        title: wfTitle.trim(),
        category: wfCategory.trim(),
        description: wfDesc.trim(),
        tools,
        status: wfStatus,
        order: nextOrder,
        published: true,
      },
    ]);
    resetWf();
  };

  const startEditWf = (item: WorkflowOrToolItem) => {
    setEditingWfId(item.id);
    setWfKind(item.kind);
    setWfStep(item.stepNumber);
    setWfTitle(item.title);
    setWfCategory(item.category);
    setWfDesc(item.description);
    setWfTools(item.tools.join(", "));
    setWfStatus(item.status);
  };

  const resetExp = () => {
    setEditingExpId(null);
    setExpTitle("");
    setExpFocus("Applied AI");
    setExpStage("exploring");
    setExpDesc("");
    setExpWhy("");
  };

  const handleSaveExp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitle.trim()) return;

    if (editingExpId) {
      onChangeExploring(
        exploringTopics.map((t) =>
          t.id === editingExpId
            ? {
                ...t,
                title: expTitle.trim(),
                focusArea: expFocus.trim(),
                stage: expStage,
                description: expDesc.trim(),
                whyItMatters: expWhy.trim(),
              }
            : t
        )
      );
      resetExp();
      return;
    }

    const nextOrder =
      exploringTopics.length > 0
        ? Math.max(...exploringTopics.map((i) => i.order)) + 1
        : 1;

    onChangeExploring([
      ...exploringTopics,
      {
        id: createId("exp"),
        title: expTitle.trim(),
        focusArea: expFocus.trim(),
        stage: expStage,
        description: expDesc.trim(),
        whyItMatters: expWhy.trim(),
        order: nextOrder,
        published: true,
      },
    ]);
    resetExp();
  };

  const startEditExp = (topic: ExploringTopic) => {
    setEditingExpId(topic.id);
    setExpTitle(topic.title);
    setExpFocus(topic.focusArea);
    setExpStage(topic.stage);
    setExpDesc(topic.description);
    setExpWhy(topic.whyItMatters);
  };

  return (
    <div className="space-y-10">
      {/* Tools, Workflows & AI Boundary */}
      <div className="space-y-5">
        <form
          onSubmit={handleSaveWf}
          className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-bold text-zinc-950">
              {editingWfId
                ? "Edit Tool / Workflow"
                : "Manage Tools, Workflows & Honest AI Scope"}
            </h3>
            {editingWfId && (
              <button
                type="button"
                onClick={resetWf}
                className="text-xs text-zinc-500 hover:text-zinc-900 cursor-pointer"
              >
                Cancel edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <select
              value={wfKind}
              onChange={(e) => setWfKind(e.target.value as WorkflowKind)}
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm bg-white"
            >
              <option value="workflow">Workflow Step</option>
              <option value="tool">Supporting Tool</option>
              <option value="ai_boundary">AI Scope (Implemented vs Learning)</option>
            </select>
            <input
              type="text"
              placeholder="Step / Code (01, T1, A1)"
              value={wfStep}
              onChange={(e) => setWfStep(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Category"
              value={wfCategory}
              onChange={(e) => setWfCategory(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm"
            />
            <select
              value={wfStatus}
              onChange={(e) => setWfStatus(e.target.value as CapabilityStatus)}
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm bg-white"
            >
              <option value="implemented">Implemented</option>
              <option value="learning">Currently Learning</option>
            </select>
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Title"
              value={wfTitle}
              onChange={(e) => setWfTitle(e.target.value)}
              required
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Associated tools (comma-separated)"
              value={wfTools}
              onChange={(e) => setWfTools(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="mt-3 flex flex-col sm:flex-row gap-3">
            <textarea
              rows={2}
              placeholder="Description..."
              value={wfDesc}
              onChange={(e) => setWfDesc(e.target.value)}
              className="flex-1 rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#f1204a] cursor-pointer shrink-0"
            >
              {editingWfId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{editingWfId ? "Update Item" : "Add Item"}</span>
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {workflowsAndTools.map((item) => (
            <div
              key={item.id}
              className={cn(
                "rounded-xl border bg-white p-4 flex items-start justify-between gap-3",
                item.published
                  ? "border-zinc-200"
                  : "border-dashed border-zinc-300 opacity-65"
              )}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#f1204a]">
                    {item.stepNumber}
                  </span>
                  <span className="text-sm font-bold text-zinc-950">
                    {item.title}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-mono text-zinc-600">
                    {item.kind} · {item.status}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 mt-1">{item.description}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onChangeWorkflows(
                      workflowsAndTools.map((w) =>
                        w.id === item.id ? { ...w, published: !w.published } : w
                      )
                    )
                  }
                  className="p-1.5 rounded-lg border border-zinc-200 text-zinc-600 cursor-pointer"
                >
                  {item.published ? (
                    <Eye className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => startEditWf(item)}
                  className="p-1.5 rounded-lg border border-zinc-200 text-zinc-700 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeWorkflows(
                      workflowsAndTools.filter((w) => w.id !== item.id)
                    )
                  }
                  className="p-1.5 rounded-lg border border-zinc-200 text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Currently Exploring Topics */}
      <div className="space-y-5 pt-4 border-t border-zinc-200">
        <form
          onSubmit={handleSaveExp}
          className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-bold text-zinc-950">
              {editingExpId
                ? "Edit Exploring Topic"
                : "Add Currently Exploring Topic"}
            </h3>
            {editingExpId && (
              <button
                type="button"
                onClick={resetExp}
                className="text-xs text-zinc-500 hover:text-zinc-900 cursor-pointer"
              >
                Cancel edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Topic title"
              value={expTitle}
              onChange={(e) => setExpTitle(e.target.value)}
              required
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Focus area (e.g. Applied AI)"
              value={expFocus}
              onChange={(e) => setExpFocus(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <select
              value={expStage}
              onChange={(e) => setExpStage(e.target.value as ExploringStage)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm bg-white"
            >
              <option value="exploring">Exploring</option>
              <option value="prototyping">Prototyping</option>
              <option value="deepening">Deepening</option>
            </select>
          </div>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <textarea
              rows={2}
              placeholder="What are you studying or testing?"
              value={expDesc}
              onChange={(e) => setExpDesc(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <textarea
              rows={2}
              placeholder="Why does it matter for real products?"
              value={expWhy}
              onChange={(e) => setExpWhy(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#f1204a] cursor-pointer"
            >
              {editingExpId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{editingExpId ? "Update Topic" : "Add Topic"}</span>
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {exploringTopics.map((topic) => (
            <div
              key={topic.id}
              className={cn(
                "rounded-xl border bg-white p-4 flex flex-col justify-between gap-3",
                topic.published
                  ? "border-zinc-200"
                  : "border-dashed border-zinc-300 opacity-65"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-[11px] text-zinc-500">
                    {topic.focusArea}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-700">
                    {topic.stage}
                  </span>
                </div>
                <h4 className="font-display text-sm font-bold text-zinc-950">
                  {topic.title}
                </h4>
                <p className="text-xs text-zinc-600 mt-1">{topic.description}</p>
              </div>
              <div className="flex items-center justify-end gap-1 pt-2 border-t border-zinc-100">
                <button
                  type="button"
                  onClick={() =>
                    onChangeExploring(
                      exploringTopics.map((e) =>
                        e.id === topic.id
                          ? { ...e, published: !e.published }
                          : e
                      )
                    )
                  }
                  className="p-1.5 rounded-lg border border-zinc-200 text-zinc-600 cursor-pointer"
                >
                  {topic.published ? (
                    <Eye className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => startEditExp(topic)}
                  className="p-1.5 rounded-lg border border-zinc-200 text-zinc-700 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onChangeExploring(
                      exploringTopics.filter((e) => e.id !== topic.id)
                    )
                  }
                  className="p-1.5 rounded-lg border border-zinc-200 text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
