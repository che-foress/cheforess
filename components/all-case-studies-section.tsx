"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLenis } from "lenis/react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  GitBranch,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { FadeIn } from "@/components/motion/motion-elements";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PROJECT_CASE_STUDIES } from "@/lib/projects-data";
import type { ProjectCaseStudy, ProjectStatus } from "@/lib/projects-types";
import { cn } from "@/lib/utils";

export type CaseStudyItem = ProjectCaseStudy;

const INITIAL_VISIBLE_COUNT = 6;

const STATUS_STYLE: Record<ProjectStatus, string> = {
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "In Development": "bg-amber-50 text-amber-700 border-amber-200",
  Prototype: "bg-zinc-100 text-zinc-700 border-zinc-200",
};

const FILTER_CATEGORIES: {
  key: "category" | "tech" | "focus";
  label: string;
  options: string[];
}[] = [
  {
    key: "category",
    label: "Category",
    options: Array.from(new Set(PROJECT_CASE_STUDIES.map((p) => p.category))),
  },
  {
    key: "tech",
    label: "Technology",
    options: Array.from(new Set(PROJECT_CASE_STUDIES.flatMap((p) => p.techStack))),
  },
  {
    key: "focus",
    label: "Focus",
    options: Array.from(new Set(PROJECT_CASE_STUDIES.map((p) => p.focus))),
  },
];

export function AllCaseStudiesSection() {
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFilter, setExpandedFilter] = useState<string | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<{
    category?: string;
    tech?: string;
    focus?: string;
  }>({});
  const [activeStudy, setActiveStudy] = useState<ProjectCaseStudy | null>(null);
  const [showAllProjects, setShowAllProjects] = useState(false);

  useEffect(() => {
    if (!activeStudy) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    lenis?.stop();

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveStudy(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const triggerEl = triggerRef.current;

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      lenis?.start();
      triggerEl?.focus?.();
    };
  }, [activeStudy, lenis]);

  const toggleExpand = (key: string) => {
    setExpandedFilter((prev) => (prev === key ? null : key));
  };

  const handleSelectFilter = (
    categoryKey: keyof typeof selectedFilters,
    option: string
  ) => {
    setSelectedFilters((prev) => {
      if (prev[categoryKey] === option) {
        const next = { ...prev };
        delete next[categoryKey];
        return next;
      }
      return { ...prev, [categoryKey]: option };
    });
  };

  const resetAllFilters = () => {
    setSearchQuery("");
    setSelectedFilters({});
    setExpandedFilter(null);
  };

  const hasActiveFilters =
    searchQuery.trim().length > 0 || Object.keys(selectedFilters).length > 0;

  const filteredStudies = useMemo(() => {
    return PROJECT_CASE_STUDIES.filter((item) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesQuery =
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.techStack.some((t) => t.toLowerCase().includes(query));
        if (!matchesQuery) return false;
      }

      if (selectedFilters.category && item.category !== selectedFilters.category) {
        return false;
      }
      if (
        selectedFilters.tech &&
        !item.techStack.includes(selectedFilters.tech)
      ) {
        return false;
      }
      if (selectedFilters.focus && item.focus !== selectedFilters.focus) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedFilters]);

  const canToggleShowMore = filteredStudies.length > INITIAL_VISIBLE_COUNT;
  const visibleStudies =
    showAllProjects || !canToggleShowMore
      ? filteredStudies
      : filteredStudies.slice(0, INITIAL_VISIBLE_COUNT);

  const openCaseStudy = (item: ProjectCaseStudy, el: HTMLElement | null) => {
    triggerRef.current = el;
    setActiveStudy(item);
  };

  return (
    <>
      <section
        id="projects"
        className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 mt-10 sm:mt-16 md:mt-20 pb-28 sm:pb-36 scroll-mt-24"
      >
        <FadeIn delay={0.1}>
          {/* HEADER: All Case Studies */}
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold font-display tracking-tight text-zinc-950">
              All Case Studies
            </h2>
            <span className="text-sm sm:text-base font-semibold text-[#f1204a] relative -top-2 sm:-top-3">
              ({String(PROJECT_CASE_STUDIES.length).padStart(2, "0")})
            </span>
          </div>

          <div className="w-full border-b border-zinc-200/90 mt-5 sm:mt-6 mb-8 sm:mb-10" />

          {/* MAIN CONTENT: Sidebar Filters + 3-Column Card Grid */}
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 xl:gap-14 items-start w-full">
            {/* LEFT SIDEBAR: Search + Filter Accordions */}
            <aside className="w-full lg:w-72 xl:w-80 shrink-0 flex flex-col">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search projects or stack..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-11 sm:h-12 pl-5 pr-11 rounded-full bg-zinc-100 hover:bg-zinc-100/90 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-950/15 text-sm font-medium text-zinc-900 placeholder:text-zinc-400 transition-all duration-200 shadow-2xs"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 transition-colors p-0.5 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                ) : (
                  <Search className="w-4 h-4 text-zinc-500 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                )}
              </div>

              {hasActiveFilters && (
                <div className="mt-4 flex flex-wrap items-center gap-1.5 p-3 rounded-2xl bg-zinc-50 border border-zinc-200/70">
                  <span className="text-xs font-semibold text-zinc-500 mr-1">
                    Active:
                  </span>
                  {Object.entries(selectedFilters).map(([k, v]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() =>
                        handleSelectFilter(k as keyof typeof selectedFilters, v!)
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-900 text-white hover:bg-[#f1204a] transition-colors cursor-pointer"
                    >
                      <span>{v}</span>
                      <X className="w-3 h-3" />
                    </button>
                  ))}
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-900 text-white hover:bg-[#f1204a] transition-colors cursor-pointer"
                    >
                      <span>&quot;{searchQuery}&quot;</span>
                      <X className="w-3 h-3" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="ml-auto inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-[#f1204a] font-medium transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                </div>
              )}

              <div className="mt-6 flex flex-col divide-y divide-zinc-200/80 border-y border-zinc-200/80">
                {FILTER_CATEGORIES.map((cat) => {
                  const isExpanded = expandedFilter === cat.key;
                  const activeValue = selectedFilters[cat.key];

                  return (
                    <div key={cat.key} className="py-4 flex flex-col">
                      <button
                        type="button"
                        onClick={() => toggleExpand(cat.key)}
                        className="w-full flex items-center justify-between text-left group cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm lg:text-xs font-bold font-display text-zinc-900 group-hover:text-[#f1204a] transition-colors">
                            {cat.label}
                          </span>
                          {activeValue && (
                            <span className="w-2 h-2 rounded-full bg-[#f1204a]" />
                          )}
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-zinc-600 group-hover:text-zinc-950 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-3 pb-1 flex flex-col gap-1.5">
                              {cat.options.map((opt) => {
                                const isSelected = activeValue === opt;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() =>
                                      handleSelectFilter(cat.key, opt)
                                    }
                                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs sm:text-[13px] lg:text-xs font-medium transition-colors flex items-center justify-between cursor-pointer ${
                                      isSelected
                                        ? "bg-[#f1204a]/10 text-[#f1204a] font-semibold"
                                        : "text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100"
                                    }`}
                                  >
                                    <span>{opt}</span>
                                    {isSelected && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#f1204a]" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* RIGHT AREA: Level 1 Project Cards */}
            <div className="flex-1 w-full">
              {filteredStudies.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center bg-zinc-50/70 rounded-3xl border border-dashed border-zinc-200">
                  <Search className="w-10 h-10 text-zinc-400 mb-3" />
                  <h3 className="text-lg font-bold text-zinc-900">
                    No matching case studies
                  </h3>
                  <p className="text-sm text-zinc-500 mt-1 max-w-sm">
                    We couldn&apos;t find any case studies matching your
                    criteria. Try adjusting your filters or search terms.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-zinc-900 hover:bg-[#f1204a] text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset all filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 xl:gap-8 w-full">
                    {visibleStudies.map((item) => (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between group"
                      >
                        <div>
                          {/* Thumbnail Image Box */}
                          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-100 shadow-2xs group-hover:shadow-md transition-all duration-300">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                              className="object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                            />
                          </div>

                          {/* 1. Project category */}
                          <div className="mt-3.5">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#f1204a] text-white">
                              {item.category}
                            </span>
                          </div>

                          {/* 2. Project name */}
                          <h3 className="mt-2 text-base sm:text-[17px] font-bold font-display tracking-tight text-zinc-950 group-hover:text-[#f1204a] transition-colors duration-200">
                            {item.title}
                          </h3>

                          {/* 3. Short, compelling description */}
                          <p className="mt-1.5 text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* 4. Technology stack + View Case Study button */}
                        <div className="mt-3.5 flex flex-col gap-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {item.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-mono font-medium text-zinc-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <div>
                            <button
                              type="button"
                              onClick={(e) =>
                                openCaseStudy(item, e.currentTarget)
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 hover:text-[#f1204a] transition-colors cursor-pointer"
                            >
                              <span>View Case Study</span>
                              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>

                  {canToggleShowMore && (
                    <div className="mt-8 sm:mt-10 flex justify-end w-full">
                      <button
                        type="button"
                        onClick={() => setShowAllProjects((prev) => !prev)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200/90 text-zinc-900 text-xs sm:text-sm font-semibold transition-all duration-200 shadow-2xs hover:shadow-xs group cursor-pointer"
                      >
                        <span>{showAllProjects ? "Show less" : "Show more"}</span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 text-zinc-500 group-hover:text-zinc-900 transition-transform duration-300",
                            showAllProjects && "rotate-180"
                          )}
                        />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Level 2: Project Quick View Slide-Over Sidebar */}
      <AnimatePresence>
        {activeStudy && (
          <motion.div
            key="case-study-drawer-backdrop"
            data-lenis-prevent
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setActiveStudy(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-drawer-title"
            className="fixed inset-0 z-50 flex justify-end bg-zinc-950/40 backdrop-blur-[2px]"
          >
            <motion.aside
              key="case-study-drawer-panel"
              data-lenis-prevent
              initial={prefersReduced ? { opacity: 1 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-full w-full max-w-xl flex-col overflow-y-auto overscroll-contain border-l border-zinc-200 bg-white text-zinc-950 shadow-2xl"
            >
              {/* Sticky Drawer Header */}
              <div className="sticky top-0 z-10 flex items-center justify-between bg-white/95 px-6 pt-5 pb-3 backdrop-blur-md sm:px-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#f1204a] px-3 py-0.5 text-[11px] font-semibold text-white">
                    {activeStudy.category}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_STYLE[activeStudy.status]}`}
                  >
                    {activeStudy.status}
                  </span>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setActiveStudy(null)}
                  aria-label="Close case study sidebar"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-[#f1204a] hover:text-[#f1204a] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Drawer Scrollable Body */}
              <div className="flex flex-1 flex-col px-6 pt-2 pb-6 sm:px-8 sm:pb-8">
                <h3
                  id="case-study-drawer-title"
                  className="font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-[26px]"
                >
                  {activeStudy.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                  {activeStudy.description}
                </p>

                <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-100">
                  <Image
                    src={activeStudy.image}
                    alt={activeStudy.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 576px"
                    className="object-cover"
                  />
                </div>

                {/* My Role */}
                <div className="mt-6">
                  <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f1204a]">
                    My Role
                  </p>
                  <p className="text-xs leading-relaxed text-zinc-800 sm:text-[13px]">
                    {activeStudy.myRole}
                  </p>
                </div>

                {/* Key Features (3-4 core functionalities) */}
                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    Key Features
                  </p>
                  <ul className="space-y-2">
                    {activeStudy.keyFeatures.slice(0, 4).map((feat) => (
                      <li
                        key={feat.title}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700 sm:text-[13px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f1204a]" />
                        <span>
                          <strong className="font-semibold text-zinc-950">
                            {feat.title}:
                          </strong>{" "}
                          {feat.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture & Outcome (clean borderless typography) */}
                <div className="mt-6 flex flex-col gap-5">
                  <div>
                    <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      Architecture
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-700 sm:text-[13px]">
                      {activeStudy.architectureSummary}
                    </p>
                  </div>

                  <div>
                    <p className="mb-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f1204a]">
                      Outcome
                    </p>
                    <p className="text-xs leading-relaxed text-zinc-700 sm:text-[13px]">
                      {activeStudy.outcomeSummary}
                    </p>
                  </div>
                </div>

                {/* Technology Stack */}
                <div className="mt-6">
                  <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    Technology Stack · {activeStudy.focus}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {activeStudy.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Links (when available) */}
                {(activeStudy.liveDemoUrl || activeStudy.githubUrl) && (
                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    {activeStudy.liveDemoUrl && (
                      <Link
                        href={activeStudy.liveDemoUrl}
                        onClick={() => setActiveStudy(null)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-[#f1204a] hover:text-[#f1204a]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </Link>
                    )}
                    {activeStudy.githubUrl && (
                      <a
                        href={activeStudy.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-zinc-950"
                      >
                        <GitBranch className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Sticky Bottom CTA to Level 3 */}
              <div className="sticky bottom-0 z-10 border-t border-zinc-200/80 bg-white/95 px-6 py-4 backdrop-blur-md sm:px-8">
                <Link
                  href={`/projects/${activeStudy.slug}`}
                  onClick={() => setActiveStudy(null)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#f1204a]"
                >
                  <span>Explore Full Case Study</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
