"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
  Video,
} from "lucide-react";
import {
  resetJournalAction,
  updateJournalAction,
} from "@/app/dashboard/journal/actions";
import {
  JOURNAL_CATEGORIES,
  type Episode,
  type EpisodePlacement,
  type JournalData,
  type VideoProvider,
} from "@/lib/journal-types";
import { cn } from "@/lib/utils";

function createId() {
  return `ep-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 64) || `episode-${Date.now()}`
  );
}

export function JournalAdminClient({
  initialData,
}: {
  initialData: JournalData;
}) {
  const [data, setData] = useState<JournalData>(initialData);
  const [isPending, startTransition] = useTransition();
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Episode form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [episodeNumber, setEpisodeNumber] = useState<number>(
    (initialData.episodes.length || 0) + 1
  );
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>(JOURNAL_CATEGORIES[0]);
  const [placement, setPlacement] = useState<EpisodePlacement>("secondary");
  const [publishedAt, setPublishedAt] = useState("December 2026");
  const [duration, setDuration] = useState("10:00");
  const [thumbnail, setThumbnail] = useState("/case-studies/virgin-voyages.png");
  const [videoUrl, setVideoUrl] = useState("");
  const [videoProvider, setVideoProvider] = useState<"" | VideoProvider>("");
  const [transcript, setTranscript] = useState("");
  const [discussionPointsText, setDiscussionPointsText] = useState("");
  const [technologiesText, setTechnologiesText] = useState("");
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const updateDraft = (updater: (prev: JournalData) => JournalData) => {
    setData((prev) => updater(prev));
    setHasUnsavedChanges(true);
    setStatusMessage(null);
  };

  const resetForm = (nextCount = data.episodes.length + 1) => {
    setEditingId(null);
    setEpisodeNumber(nextCount);
    setTitle("");
    setSubtitle("");
    setDescription("");
    setCategory(JOURNAL_CATEGORIES[0]);
    setPlacement("secondary");
    setPublishedAt("December 2026");
    setDuration("10:00");
    setThumbnail("/case-studies/virgin-voyages.png");
    setVideoUrl("");
    setVideoProvider("");
    setTranscript("");
    setDiscussionPointsText("");
    setTechnologiesText("");
    setUploadError(null);
  };

  const startEdit = (ep: Episode) => {
    setEditingId(ep.id);
    setEpisodeNumber(ep.episodeNumber);
    setTitle(ep.title);
    setSubtitle(ep.subtitle ?? "");
    setDescription(ep.description);
    setCategory(ep.category);
    setPlacement(ep.placement);
    setPublishedAt(ep.publishedAt);
    setDuration(ep.duration);
    setThumbnail(ep.thumbnail);
    setVideoUrl(ep.videoUrl);
    setVideoProvider(ep.videoProvider ?? "");
    setTranscript(ep.transcript ?? "");
    setDiscussionPointsText((ep.discussionPoints ?? []).join("\n"));
    setTechnologiesText((ep.technologies ?? []).join(", "));
    setUploadError(null);
  };

  const handleThumbUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploadingThumb(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/journal/upload-thumbnail", {
        method: "POST",
        body: formData,
      });
      const json = (await res.json()) as {
        ok: boolean;
        url?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.url) {
        setUploadError(json.error ?? "Upload failed.");
      } else {
        setThumbnail(json.url);
      }
    } catch {
      setUploadError("Network error while uploading thumbnail.");
    } finally {
      setUploadingThumb(false);
    }
  };

  const handleSubmitEpisode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const discussionPoints = discussionPointsText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const technologies = technologiesText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const providerValue = videoProvider || undefined;

    if (editingId) {
      updateDraft((prev) => ({
        ...prev,
        episodes: prev.episodes.map((ep) =>
          ep.id === editingId
            ? {
                ...ep,
                title: title.trim(),
                subtitle: subtitle.trim() || undefined,
                description: description.trim(),
                thumbnail: thumbnail.trim() || "/case-studies/virgin-voyages.png",
                videoUrl: videoUrl.trim(),
                videoProvider: providerValue,
                duration: duration.trim() || "08:00",
                category,
                episodeNumber: Math.max(1, Number(episodeNumber) || 1),
                publishedAt: publishedAt.trim() || "December 2026",
                placement,
                transcript: transcript.trim() || undefined,
                discussionPoints:
                  discussionPoints.length > 0 ? discussionPoints : undefined,
                technologies: technologies.length > 0 ? technologies : undefined,
              }
            : ep
        ),
      }));
      resetForm(data.episodes.length + 1);
      return;
    }

    const created: Episode = {
      id: createId(),
      slug: slugify(title),
      title: title.trim(),
      subtitle: subtitle.trim() || undefined,
      description: description.trim(),
      thumbnail: thumbnail.trim() || "/case-studies/virgin-voyages.png",
      videoUrl: videoUrl.trim(),
      videoProvider: providerValue,
      duration: duration.trim() || "08:00",
      category,
      episodeNumber: Math.max(1, Number(episodeNumber) || data.episodes.length + 1),
      publishedAt: publishedAt.trim() || "December 2026",
      placement,
      transcript: transcript.trim() || undefined,
      discussionPoints:
        discussionPoints.length > 0 ? discussionPoints : undefined,
      technologies: technologies.length > 0 ? technologies : undefined,
      published: true,
    };

    updateDraft((prev) => ({
      ...prev,
      episodes: [...prev.episodes, created],
    }));
    resetForm(data.episodes.length + 2);
  };

  const togglePublish = (id: string) => {
    updateDraft((prev) => ({
      ...prev,
      episodes: prev.episodes.map((ep) =>
        ep.id === id ? { ...ep, published: !ep.published } : ep
      ),
    }));
  };

  const deleteEpisode = (id: string) => {
    updateDraft((prev) => ({
      ...prev,
      episodes: prev.episodes.filter((ep) => ep.id !== id),
    }));
    if (editingId === id) resetForm();
  };

  const handleSaveAll = () => {
    startTransition(async () => {
      const res = await updateJournalAction(data);
      if (res.ok && res.data) {
        setData(res.data);
        setHasUnsavedChanges(false);
        setStatusMessage({
          type: "success",
          text: "Saved & published episodes.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text: res.error ?? "Failed to save episodes.",
        });
      }
    });
  };

  const handleReset = () => {
    startTransition(async () => {
      const res = await resetJournalAction();
      if (res.ok && res.data) {
        setData(res.data);
        setHasUnsavedChanges(false);
        setStatusMessage({
          type: "success",
          text: "Restored default episodes.",
        });
      } else {
        setStatusMessage({
          type: "error",
          text: res.error ?? "Failed to reset episodes.",
        });
      }
    });
  };

  const sortedEpisodes = [...data.episodes].sort(
    (a, b) => a.episodeNumber - b.episodeNumber
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/#beyond-the-code"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Portfolio</span>
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <span>Dashboard →</span>
                <Link
                  href="/dashboard/expertise"
                  className="hover:text-[#f1204a] transition-colors"
                >
                  Expertise
                </Link>
                <span className="text-zinc-300">|</span>
                <Link
                  href="/dashboard/dev-logs"
                  className="hover:text-[#f1204a] transition-colors"
                >
                  Dev Logs
                </Link>
                <span className="text-zinc-300">|</span>
                <span className="font-bold text-zinc-950">Video Journal</span>
              </div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-zinc-950">
                Video Journal Episode Manager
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
              href="/#beyond-the-code"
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
        {/* Create / Edit Episode Form */}
        <form
          onSubmit={handleSubmitEpisode}
          className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-zinc-950">
              {editingId ? "Edit Episode" : "Create New Video Episode"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={() => resetForm()}
                className="text-xs font-medium text-zinc-500 hover:text-zinc-900 cursor-pointer"
              >
                Cancel edit
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <input
              type="number"
              min={1}
              value={episodeNumber}
              onChange={(e) => setEpisodeNumber(Number(e.target.value))}
              placeholder="Episode #"
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm bg-white"
            >
              {JOURNAL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <select
              value={placement}
              onChange={(e) => setPlacement(e.target.value as EpisodePlacement)}
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm bg-white"
            >
              <option value="featured">Flagship (Left Sticky)</option>
              <option value="secondary">Secondary Episode</option>
              <option value="reflection">Bottom Reflection Grid</option>
            </select>
            <input
              type="text"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              placeholder="Published date (e.g. November 2026)"
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="Duration (e.g. 14:20)"
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Episode title"
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Optional subtitle"
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
          </div>

          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Episode description..."
            className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
          />

          {/* Video Source & Thumbnail Upload */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-4">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800">
                Video URL &amp; Provider
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="YouTube, Vimeo, or direct MP4/WebM URL"
                  className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm"
                />
                <select
                  value={videoProvider}
                  onChange={(e) =>
                    setVideoProvider(e.target.value as "" | VideoProvider)
                  }
                  className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm"
                >
                  <option value="">Auto-detect</option>
                  <option value="youtube">YouTube</option>
                  <option value="vimeo">Vimeo</option>
                  <option value="html5">HTML5 (MP4/WebM)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-800">
                Thumbnail Image
              </label>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={thumbnail}
                  onChange={(e) => setThumbnail(e.target.value)}
                  placeholder="/case-studies/..."
                  className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-mono"
                />
                <label className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:border-zinc-900 cursor-pointer">
                  {uploadingThumb ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Upload className="w-3.5 h-3.5" />
                  )}
                  <span>{uploadingThumb ? "Uploading..." : "Upload"}</span>
                  <input
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp,.svg,image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={handleThumbUpload}
                    className="sr-only"
                  />
                </label>
              </div>
              {uploadError && (
                <p className="text-xs text-red-600">{uploadError}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <textarea
              rows={3}
              value={discussionPointsText}
              onChange={(e) => setDiscussionPointsText(e.target.value)}
              placeholder="Key discussion points (one per line)..."
              className="rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
            />
            <div className="space-y-3">
              <input
                type="text"
                value={technologiesText}
                onChange={(e) => setTechnologiesText(e.target.value)}
                placeholder="Technologies / topics (comma-separated)"
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Optional transcript..."
                className="w-full rounded-xl border border-zinc-200 px-3.5 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#f1204a] transition-colors cursor-pointer"
            >
              {editingId ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Update Episode</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Add Episode</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Episodes List */}
        <section className="space-y-3">
          <h2 className="font-display text-base font-bold text-zinc-950">
            All Episodes ({sortedEpisodes.length})
          </h2>

          {sortedEpisodes.map((ep) => (
            <div
              key={ep.id}
              className={cn(
                "rounded-2xl border bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4",
                ep.published
                  ? "border-zinc-200"
                  : "border-dashed border-zinc-300 opacity-70"
              )}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-500">
                  <span className="font-bold text-[#f1204a]">
                    EP {String(ep.episodeNumber).padStart(2, "0")}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-700">
                    {ep.category}
                  </span>
                  <span>·</span>
                  <span>{ep.placement}</span>
                  <span>·</span>
                  <span>{ep.duration}</span>
                  <span className="inline-flex items-center gap-1">
                    <Video className="w-3 h-3" />
                    <span>{ep.videoUrl ? "Video linked" : "Placeholder"}</span>
                  </span>
                  {!ep.published && (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                      Draft
                    </span>
                  )}
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-zinc-950 mt-1">
                  {ep.title}
                </h3>
                <p className="text-xs text-zinc-600 mt-0.5 line-clamp-1">
                  {ep.description}
                </p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <Link
                  href={`/journal/${ep.slug}`}
                  className="p-2 rounded-lg border border-zinc-200 text-zinc-600 hover:text-[#f1204a] hover:bg-zinc-50"
                  title="Open episode page"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => togglePublish(ep.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium cursor-pointer",
                    ep.published
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-zinc-200 bg-zinc-50 text-zinc-600"
                  )}
                >
                  {ep.published ? (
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
                  onClick={() => startEdit(ep)}
                  className="p-2 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-50 cursor-pointer"
                  title="Edit episode"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteEpisode(ep.id)}
                  className="p-2 rounded-lg border border-zinc-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  title="Delete episode"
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
