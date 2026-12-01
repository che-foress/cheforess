"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  FileText,
  Play,
  Search,
  Terminal,
  Video,
  X,
} from "lucide-react";
import { DEV_LOG_CATEGORIES } from "@/lib/dev-logs-seed";
import type { DevLogCategory, DevLogEntry } from "@/lib/dev-logs-types";
import { getGsap, prefersReducedMotion } from "@/lib/gsap-client";
import { cn } from "@/lib/utils";

const CATEGORY_BADGE_STYLES: Record<DevLogCategory, string> = {
  "Problem → Solution": "bg-zinc-950 text-white border-zinc-950",
  "Technical Discoveries": "bg-sky-50 text-sky-700 border-sky-200",
  "Build in Public": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Video Explanations":
    "bg-[#f1204a]/10 text-[#f1204a] border-[#f1204a]/25",
  "Lessons & Reflections": "bg-amber-50 text-amber-800 border-amber-200",
};

function isVideoFileUrl(url: string) {
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
}

function ExpandableLogBody({
  entry,
  isExpanded,
}: {
  entry: DevLogEntry;
  isExpanded: boolean;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || !isExpanded) return;

    if (prefersReducedMotion()) {
      el.style.height = "auto";
      el.style.opacity = "1";
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "height",
        }
      );

      const blocks = el.querySelectorAll("[data-log-detail]");
      if (blocks.length > 0) {
        gsap.fromTo(
          blocks,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            delay: 0.1,
            ease: "power3.out",
          }
        );
      }
    }, bodyRef);

    return () => ctx.revert();
  }, [isExpanded]);

  if (!isExpanded) return null;

  return (
    <div ref={bodyRef} className="overflow-hidden">
      <div className="mt-5 pt-5 border-t border-zinc-100 space-y-4">
        {entry.format === "video" && entry.videoUrl && (
          <div
            data-log-detail
            className="overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-50"
          >
            <div className="aspect-video w-full">
              {isVideoFileUrl(entry.videoUrl) ? (
                <video
                  src={entry.videoUrl}
                  controls
                  className="h-full w-full object-cover"
                />
              ) : (
                <iframe
                  src={entry.videoUrl}
                  title={entry.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            data-log-detail
            className="rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-4"
          >
            <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
              01 · Problem / Context
            </p>
            <p className="text-xs text-zinc-700 leading-relaxed">
              {entry.problem}
            </p>
          </div>

          <div
            data-log-detail
            className="rounded-xl border border-zinc-200/70 bg-white p-4"
          >
            <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
              02 · Solution / Walkthrough
            </p>
            <p className="text-xs text-zinc-700 leading-relaxed">
              {entry.solution}
            </p>
          </div>
        </div>

        {entry.snippet?.code && (
          <div
            data-log-detail
            className="rounded-xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 overflow-x-auto"
          >
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 mb-2">
              <Terminal className="w-3 h-3 text-[#f1204a]" />
              <span>{entry.snippet.filename || "snippet.ts"}</span>
            </div>
            <pre className="font-mono text-[11px] text-zinc-800 leading-relaxed whitespace-pre">
              <code>{entry.snippet.code}</code>
            </pre>
          </div>
        )}

        <div
          data-log-detail
          className="rounded-xl bg-[#f1204a]/[0.03] border border-[#f1204a]/20 p-3.5"
        >
          <p className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#f1204a] mb-1">
            03 · Lesson &amp; Reflection
          </p>
          <p className="text-xs text-zinc-800 leading-relaxed">
            {entry.lesson}
          </p>
        </div>
      </div>
    </div>
  );
}

export function DevLogsFeed({ logs }: { logs: DevLogEntry[] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const catBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [activeCategory, setActiveCategory] = useState<
    "All" | DevLogCategory
  >("All");
  const [formatFilter, setFormatFilter] = useState<"all" | "article" | "video">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    logs[0] ? [logs[0].id] : []
  );

  const filteredLogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return logs.filter((entry) => {
      const matchesCat =
        activeCategory === "All" || entry.category === activeCategory;
      const matchesFormat =
        formatFilter === "all" || entry.format === formatFilter;
      if (!matchesCat || !matchesFormat) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [logs, activeCategory, formatFilter, searchQuery]);

  const moveCategoryIndicator = useCallback(
    (cat: string, immediate = false) => {
      const btn = catBtnRefs.current[cat];
      const pill = indicatorRef.current;
      if (!btn || !pill) return;

      const { gsap } = getGsap();
      const props = {
        x: btn.offsetLeft,
        y: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
        opacity: 1,
      };

      if (immediate || prefersReducedMotion()) {
        gsap.set(pill, props);
      } else {
        gsap.to(pill, {
          ...props,
          duration: 0.55,
          ease: "power3.out",
        });
      }
    },
    []
  );

  useEffect(() => {
    moveCategoryIndicator(activeCategory, true);
    const onResize = () => moveCategoryIndicator(activeCategory, true);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    moveCategoryIndicator(activeCategory);
  }, [activeCategory, moveCategoryIndicator]);

  useEffect(() => {
    if (!listRef.current || prefersReducedMotion()) return;
    const { gsap } = getGsap();
    const cards = listRef.current.querySelectorAll("[data-log-card]");
    if (cards.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: "power3.out",
        }
      );
    }, listRef);

    return () => ctx.revert();
  }, [activeCategory, formatFilter, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="relative bg-white pb-20 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Category + Format Filter + Search Bar */}
        <div className="flex flex-col gap-4 pb-8 border-b border-zinc-100">
          <div className="relative flex flex-wrap items-center gap-1.5">
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 rounded-full bg-[#f1204a] opacity-0"
            />
            {DEV_LOG_CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  ref={(el) => {
                    catBtnRefs.current[cat] = el;
                  }}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "relative z-10 px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors duration-300 cursor-pointer",
                    isSelected
                      ? "text-white"
                      : "border border-zinc-200/80 hover:border-zinc-300 text-zinc-700"
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Format Switcher: All / Articles / Videos */}
            <div className="inline-flex items-center gap-1.5">
              {(
                [
                  { id: "all", label: "All Formats" },
                  { id: "article", label: "Articles" },
                  { id: "video", label: "Videos" },
                ] as const
              ).map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => setFormatFilter(fmt.id)}
                  className={cn(
                    "px-3 py-1 rounded-full text-[11px] font-mono font-medium transition-colors cursor-pointer",
                    formatFilter === fmt.id
                      ? "bg-zinc-950 text-white"
                      : "bg-zinc-100 text-zinc-600 hover:text-zinc-950"
                  )}
                >
                  {fmt.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search logs or tags..."
                className="w-full rounded-full border border-zinc-200 bg-white pl-9 pr-8 py-1.5 text-xs text-zinc-800 placeholder:text-zinc-400 focus:border-[#f1204a]/60 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Journal Entries */}
        {filteredLogs.length === 0 ? (
          <div className="py-16 text-center">
            <BookOpen className="w-6 h-6 text-zinc-300 mx-auto mb-3" />
            <p className="text-sm font-semibold text-zinc-800">
              No dev logs match your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setFormatFilter("all");
                setSearchQuery("");
              }}
              className="mt-3 text-xs font-semibold text-[#f1204a] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div ref={listRef} className="mt-8 space-y-5">
            {filteredLogs.map((entry) => {
              const isExpanded = expandedIds.includes(entry.id);

              return (
                <article
                  key={entry.id}
                  data-log-card
                  className={cn(
                    "group relative rounded-2xl border bg-white p-5 sm:p-6 transition-all duration-500 hover:-translate-y-0.5",
                    isExpanded
                      ? "border-zinc-300 hover:border-[#f1204a]/45"
                      : "border-zinc-200/80 hover:border-[#f1204a]/45"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(entry.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left cursor-pointer focus-visible:outline-none"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-mono text-zinc-500">
                        <span className="font-bold text-[#f1204a]">
                          {entry.number}
                        </span>
                        <span className="text-zinc-300">/</span>
                        <span>{entry.date}</span>
                        <span className="text-zinc-300">/</span>
                        <span className="inline-flex items-center gap-1">
                          {entry.format === "video" ? (
                            <Video className="w-3 h-3 text-[#f1204a]" />
                          ) : (
                            <FileText className="w-3 h-3 text-zinc-400" />
                          )}
                          <span>{entry.durationOrReadTime}</span>
                        </span>
                      </div>

                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[9px] font-mono font-semibold uppercase tracking-wider",
                          CATEGORY_BADGE_STYLES[entry.category]
                        )}
                      >
                        {entry.category}
                      </span>
                    </div>

                    <h2 className="font-display text-base sm:text-lg font-bold tracking-tight text-zinc-950 flex items-center gap-2">
                      <span>{entry.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400 transition-transform duration-500 group-hover:translate-x-1 group-hover:text-[#f1204a]" />
                    </h2>

                    <p className="mt-2 text-xs sm:text-[13px] text-zinc-600 leading-relaxed max-w-4xl">
                      {entry.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-zinc-100">
                      <div className="flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-zinc-50 border border-zinc-200/80 px-2 py-0.5 text-[10px] font-mono text-zinc-700 transition-colors duration-300 group-hover:border-[#f1204a]/25"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-zinc-500 group-hover:text-[#f1204a] transition-colors">
                        {entry.format === "video" && !isExpanded ? (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            <span>Watch &amp; read</span>
                          </>
                        ) : (
                          <span>
                            {isExpanded ? "Close entry" : "Read story & lesson"}
                          </span>
                        )}
                        <ChevronDown
                          className={cn(
                            "w-3.5 h-3.5 transition-transform duration-500",
                            isExpanded && "rotate-180"
                          )}
                        />
                      </span>
                    </div>
                  </button>

                  <ExpandableLogBody entry={entry} isExpanded={isExpanded} />
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
