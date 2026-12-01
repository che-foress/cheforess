"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Video,
} from "lucide-react";
import {
  resetDevLogsAction,
  updateDevLogsAction,
} from "@/app/dashboard/dev-logs/actions";
import { DEV_LOG_CATEGORIES } from "@/lib/dev-logs-seed";
import type {
  DevLogCategory,
  DevLogEntry,
  DevLogFormat,
  DevLogsData,
} from "@/lib/dev-logs-types";
import { cn } from "@/lib/utils";

const JOURNAL_CATEGORIES = DEV_LOG_CATEGORIES.filter(
  (c): c is DevLogCategory => c !== "All"
);

function createId() {
  return `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 64) || `entry-${Date.now()}`
  );
}

export function DevLogsAdminClient({
  initialData,
}: {
  initialData: DevLogsData;
}) {
  const [data, setData] = useState<DevLogsData>(initialData);
  const [isPending, startTransition] = useTransition();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Entry editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [format, setFormat] = useState<DevLogFormat>("article");
  const [category, setCategory] =
    useState<DevLogCategory>("Problem → Solution");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [date, setDate] = useState("Dec 2026");
  const [durationOrReadTime, setDurationOrReadTime] = useState("4 min read");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [lesson, setLesson] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [snippetFilename, setSnippetFilename] = useState("");
  const [snippetCode, setSnippetCode] = useState("");
  const [tagsText, setTagsText] = useState("");

  const updateDraft = (updater: (prev: DevLogsData) => DevLogsData) => {
    setData((prev) => updater(prev));
    setHasUnsavedChanges(true);
    setStatusMessage(null);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormat("article");
    setCategory("Problem → Solution");
    setTitle("");
    setSummary("");
    setDate("Dec 2026");
    setDurationOrReadTime("4 min read");
    setProblem("");
    setSolution("");
    setLesson("");
    setVideoUrl("");
    setSnippetFilename("");
    setSnippetCode("");
    setTagsText("");
  };

  const startEdit = (entry: DevLogEntry) => {
    setEditingId(entry.id);
    setFormat(entry.format);
    setCategory(entry.category);
    setTitle(entry.title);
    setSummary(entry.summary);
    setDate(entry.date);
    setDurationOrReadTime(entry.durationOrReadTime);
    setProblem(entry.problem);
    setSolution(entry.solution);
    setLesson(entry.lesson);
    setVideoUrl(entry.videoUrl ?? "");
    setSnippetFilename(entry.snippet?.filename ?? "");
    setSnippetCode(entry.snippet?.code ?? "");
    setTagsText(entry.tags.join(", "));
  };

  const handleSubmitEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const snippet =
      snippetCode.trim().length > 0
        ? {
            filename: snippetFilename.trim() || "snippet.ts",
            code: snippetCode,
          }
        : undefined;

    if (editingId) {
      updateDraft((prev) => ({
        ...prev,
        entries: prev.entries.map((item) =>
          item.id === editingId
            ? {
                ...item,
                slug: slugify(title),
                format,
                category,
                title: title.trim(),
                summary: summary.trim(),
                date: date.trim() || "Dec 2026",
                durationOrReadTime:
                  durationOrReadTime.trim() ||
                  (format === "video" ? "05:00 video" : "3 min read"),
                problem: problem.trim(),
                solution: solution.trim(),
                lesson: lesson.trim(),
                videoUrl: format === "video" ? videoUrl.trim() : undefined,
                snippet,
                tags,
              }
            : item
        ),
      }));
      resetForm();
      return;
    }

    const sorted = [...data.entries].sort((a, b) => a.order - b.order);
    const nextOrder =
      sorted.length > 0 ? Math.max(...sorted.map((i) => i.order)) + 1 : 1;
    const nextNum = `LOG ${String(nextOrder).padStart(2, "0")}`;

    const created: DevLogEntry = {
      id: createId(),
      slug: slugify(title),
      number: nextNum,
      format,
      category,
      title: title.trim(),
      summary: summary.trim(),
      date: date.trim() || "Dec 2026",
      durationOrReadTime:
        durationOrReadTime.trim() ||
        (format === "video" ? "05:00 video" : "3 min read"),
      problem: problem.trim(),
      solution: solution.trim(),
      lesson: lesson.trim(),
      videoUrl: format === "video" ? videoUrl.trim() : undefined,
      snippet,
      tags,
      featured: false,
      published: true,
      order: nextOrder,
    };

    updateDraft((prev) => ({
      ...prev,
      entries: [...prev.entries, created],
    }));
    resetForm();
  };

  const sortedEntries = [...data.entries].sort((a, b) => a.order - b.order);

  const moveEntry = (id: string, dir: -1 | 1) => {
    const idx = sortedEntries.findIndex((e) => e.id === id);
    const swapIdx = idx + dir;
    if (idx < 0 || swapIdx < 0 || swapIdx >= sortedEntries.length) return;
    const next = [...sortedEntries];
    const [moved] = next.splice(idx, 1);
    next.splice(swapIdx, 0, moved);
    updateDraft((prev) => ({
      ...prev,
      entries: next.map((item, i) => ({
        ...item,
        order: i + 1,
        number: `LOG ${String(i + 1).padStart(2, "0")}`,
      })),
    }));
  };

  const togglePublish = (id: string) => {
    updateDraft((prev) => ({
      ...prev,
      entries: prev.entries.map((item) =>
        item.id === id ? { ...item, published: !item.published } : item
      ),
    }));
  };

  const deleteEntry = (id: string) => {
    updateDraft((prev) => ({
      ...prev,
      entries: prev.entries.filter((item) => item.id !== id),
    }));
    if (editingId === id) resetForm();
  };

  const handleSaveAll = () => {
    startTransition(async () => {
      const res = await updateDevLogsAction(data);
      if (res.ok && res.data) {
        setData(res.data);
        setHasUnsavedChanges(false);
        setStatusMessage({
          type: "success",
          text: "Saved and published to /dev-logs.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text: res.error ?? "Failed to save dev logs.",
        });
      }
    });
  };

  const handleReset = () => {
    startTransition(async () => {
      const res = await resetDevLogsAction();
      if (res.ok && res.data) {
        setData(res.data);
        setHasUnsavedChanges(false);
        setStatusMessage({
          type: "success",
          text: "Restored default dev logs.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text: res.error ?? "Failed to reset dev logs.",
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/dev-logs"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </Link>
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <span>Dashboard →</span>
                <Link
                  href="/dashboard/expertise"
                  className="hover:text-[#f1204a] transition-colors"
                >
                  Expertise
                </Link>
                <span className="text-zinc-300">|</span>
                <span className="font-bold text-zinc-950">Dev Logs</span>
                <span className="text-zinc-300">|</span>
                <Link
                  href="/dashboard/journal"
                  className="hover:text-[#f1204a] transition-colors"
                >
                  Video Journal
                </Link>
              </div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-zinc-950">
                Developer Journal Manager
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
              href="/dev-logs"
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
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Journal Intro Settings */}
        <section className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6">
          <h2 className="font-display text-base font-bold text-zinc-950 mb-3">
            Journal Header Copy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={data.headline}
              onChange={(e) =>
                updateDraft((prev) => ({ ...prev, headline: e.target.value }))
              }
              placeholder="Headline"
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm font-semibold"
            />
            <input
              type="text"
              value={data.subheadline}
              onChange={(e) =>
                updateDraft((prev) => ({
                  ...prev,
                  subheadline: e.target.value,
                }))
              }
              placeholder="Subheadline"
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
          </div>
        </section>

        {/* Create / Edit Article or Video Explanation */}
        <form
          onSubmit={handleSubmitEntry}
          className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-zinc-950">
              {editingId
                ? "Edit Journal Entry"
                : "Create New Article or Video Explanation"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-medium text-zinc-500 hover:text-zinc-900 cursor-pointer"
              >
                Cancel edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value as DevLogFormat)}
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm bg-white"
            >
              <option value="article">Article / Written Log</option>
              <option value="video">Video Explanation</option>
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as DevLogCategory)}
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm bg-white"
            >
              {JOURNAL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Date (e.g. Dec 2026)"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Read time or video duration"
              value={durationOrReadTime}
              onChange={(e) => setDurationOrReadTime(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Entry title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Tags (comma-separated, e.g. NestJS, PostgreSQL)"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
          </div>

          <textarea
            rows={2}
            placeholder="Short summary..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
          />

          {format === "video" && (
            <input
              type="url"
              placeholder="Video embed or MP4 URL (e.g. https://www.youtube.com/embed/...)"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <textarea
              rows={3}
              placeholder="01 · Problem / Context..."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <textarea
              rows={3}
              placeholder="02 · Solution / Walkthrough..."
              value={solution}
              onChange={(e) => setSolution(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <textarea
              rows={3}
              placeholder="03 · Lesson & Reflection..."
              value={lesson}
              onChange={(e) => setLesson(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              placeholder="Optional code filename (e.g. api.ts)"
              value={snippetFilename}
              onChange={(e) => setSnippetFilename(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm font-mono"
            />
            <textarea
              rows={2}
              placeholder="Optional code snippet..."
              value={snippetCode}
              onChange={(e) => setSnippetCode(e.target.value)}
              className="md:col-span-2 rounded-xl border border-zinc-200 px-3.5 py-2 text-sm font-mono"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#f1204a] transition-colors cursor-pointer"
            >
              {editingId ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Update Entry</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Add Entry</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Entries List */}
        <section className="space-y-3">
          <h2 className="font-display text-base font-bold text-zinc-950">
            All Journal Entries ({sortedEntries.length})
          </h2>

          {sortedEntries.map((entry, idx) => (
            <div
              key={entry.id}
              className={cn(
                "rounded-2xl border bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
                entry.published
                  ? "border-zinc-200"
                  : "border-dashed border-zinc-300 opacity-70"
              )}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-500">
                  <span className="font-bold text-[#f1204a]">
                    {entry.number}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-700">
                    {entry.format === "video" ? (
                      <Video className="w-3 h-3 text-[#f1204a]" />
                    ) : (
                      <FileText className="w-3 h-3" />
                    )}
                    <span>{entry.format}</span>
                  </span>
                  <span>{entry.category}</span>
                  <span>·</span>
                  <span>{entry.date}</span>
                  {!entry.published && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                      Draft
                    </span>
                  )}
                </div>
                <h3 className="font-display text-base font-bold text-zinc-950 mt-1">
                  {entry.title}
                </h3>
                <p className="text-xs text-zinc-600 mt-1 line-clamp-2">
                  {entry.summary}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => moveEntry(entry.id, -1)}
                  disabled={idx === 0}
                  className="p-2 rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-50 disabled:opacity-35 cursor-pointer"
                  title="Move up"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveEntry(entry.id, 1)}
                  disabled={idx === sortedEntries.length - 1}
                  className="p-2 rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-50 disabled:opacity-35 cursor-pointer"
                  title="Move down"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => togglePublish(entry.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer",
                    entry.published
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-zinc-200 bg-zinc-50 text-zinc-600"
                  )}
                >
                  {entry.published ? (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>Published</span>
                    </>
                  ) : (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>Draft</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(entry)}
                  className="p-2 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                  title="Edit entry"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteEntry(entry.id)}
                  className="p-2 rounded-lg border border-zinc-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  title="Delete entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
