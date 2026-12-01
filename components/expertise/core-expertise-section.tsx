"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Code2,
  Compass,
  Cpu,
  Database,
  Layers,
  Server,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type {
  ExpertiseCategory,
  ExpertiseSectionMeta,
} from "@/lib/expertise-types";
import { getGsap, prefersReducedMotion } from "@/lib/gsap-client";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, LucideIcon> = {
  layers: Layers,
  server: Server,
  workflow: Workflow,
  sparkles: Sparkles,
  code: Code2,
  database: Database,
  cpu: Cpu,
  compass: Compass,
};

const MATURITY_LABELS: Record<
  ExpertiseCategory["maturity"],
  { label: string; className: string }
> = {
  production: {
    label: "Core Production Craft",
    className: "bg-zinc-950 text-white border-zinc-950",
  },
  applied: {
    label: "Applied in Projects",
    className: "bg-[#f1204a]/10 text-[#f1204a] border-[#f1204a]/25",
  },
  learning: {
    label: "Active Learning Track",
    className: "bg-amber-50 text-amber-800 border-amber-200",
  },
};

function ExpandableCapabilities({
  isExpanded,
  capabilities,
}: {
  isExpanded: boolean;
  capabilities: ExpertiseCategory["capabilities"];
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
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

      const items = el.querySelectorAll("[data-cap-item]");
      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.1,
            delay: 0.12,
            ease: "power3.out",
          }
        );
      }
    }, wrapperRef);

    return () => ctx.revert();
  }, [isExpanded]);

  if (!isExpanded || capabilities.length === 0) return null;

  return (
    <div ref={wrapperRef} className="overflow-hidden">
      <div className="mt-4 space-y-3">
        {capabilities.map((cap) => (
          <div
            key={cap.id}
            data-cap-item
            className="rounded-2xl bg-zinc-50/90 border border-zinc-200/60 p-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-xs font-bold text-zinc-950 flex items-center gap-2">
                <CheckCircle2
                  className={cn(
                    "w-3.5 h-3.5 shrink-0",
                    cap.status === "implemented"
                      ? "text-emerald-600"
                      : "text-amber-600"
                  )}
                />
                <span>{cap.title}</span>
              </h4>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[9px] font-mono font-semibold uppercase tracking-wider",
                  cap.status === "implemented"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-amber-50 text-amber-800 border border-amber-200"
                )}
              >
                {cap.status === "implemented"
                  ? "Implemented"
                  : "Currently Learning"}
              </span>
            </div>
            <p className="mt-1 text-[11px] sm:text-xs text-zinc-600 leading-relaxed">
              {cap.description}
            </p>
            {cap.deliverables.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {cap.deliverables.map((del) => (
                  <span
                    key={del}
                    className="rounded-md bg-white border border-zinc-200/80 px-2 py-0.5 text-[10px] font-medium text-zinc-700 transition-colors duration-500 group-hover:border-[#f1204a]/25 group-hover:text-zinc-900"
                  >
                    {del}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CoreExpertiseSection({
  meta,
  categories,
}: {
  meta: ExpertiseSectionMeta;
  categories: ExpertiseCategory[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [expandedIds, setExpandedIds] = useState<string[]>(() =>
    categories[0] ? [categories[0].id] : []
  );

  useEffect(() => {
    if (categories.length === 0 || prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-core-header]",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-core-card]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-core-grid]",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-core-border-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-core-grid]",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [categories.length]);

  if (categories.length === 0) return null;

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      ref={sectionRef}
      id={meta.id}
      className="relative bg-white py-16 sm:py-20 scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Primary Visual Weight Header */}
        <div
          data-core-header
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-white mb-3">
              {meta.eyebrow}
            </span>
            <h2 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold tracking-[-0.03em] text-zinc-950 leading-[1.14]">
              {meta.title}
            </h2>
            <p className="mt-2 text-xs sm:text-sm font-medium text-zinc-800">
              {meta.subtitle}
            </p>
          </div>
          <p className="max-w-md text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
            {meta.description}
          </p>
        </div>

        {/* Interactive Expandable Capability Cards (sharp parent borders) */}
        <div
          data-core-grid
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start"
        >
          {categories.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] ?? Layers;
            const maturity = MATURITY_LABELS[category.maturity];
            const isExpanded = expandedIds.includes(category.id);

            return (
              <article
                key={category.id}
                data-core-card
                className={cn(
                  "group relative flex flex-col justify-between border bg-white p-5 sm:p-6 transition-all duration-500 ease-out hover:-translate-y-1 overflow-hidden",
                  isExpanded
                    ? "border-zinc-300 hover:border-[#f1204a]/45"
                    : "border-zinc-200/90 hover:border-[#f1204a]/45"
                )}
              >
                {/* Subtle border reveal line */}
                <span
                  data-core-border-line
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#f1204a]/50 via-zinc-300 to-transparent"
                />

                {/* Subtle background gradient wash revealed on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#f1204a]/[0.035] via-transparent to-zinc-100/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative z-10">
                  <button
                    type="button"
                    onClick={() => toggleExpand(category.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left cursor-pointer focus-visible:outline-none"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-white group-hover:bg-[#f1204a] transition-colors duration-500">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="font-mono text-[10px] font-semibold text-zinc-400">
                            0{idx + 1}
                          </span>
                          <h3 className="font-display text-sm sm:text-base font-bold tracking-tight text-zinc-950 flex items-center gap-1.5">
                            <span>{category.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-zinc-400 transition-all duration-500 group-hover:translate-x-1 group-hover:text-[#f1204a]" />
                          </h3>
                        </div>
                      </div>

                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wide",
                          maturity.className
                        )}
                      >
                        {maturity.label}
                      </span>
                    </div>

                    <p className="text-xs sm:text-[13px] font-semibold text-zinc-800">
                      {category.tagline}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-[13px] text-zinc-600 leading-relaxed">
                      {category.description}
                    </p>

                    {category.capabilities.length > 0 && (
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-zinc-100">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {category.capabilities.map((cap) => (
                            <span
                              key={cap.id}
                              className="rounded-md bg-zinc-50 border border-zinc-200/80 px-2 py-0.5 text-[10px] font-medium text-zinc-700 transition-colors duration-500 group-hover:border-[#f1204a]/25 group-hover:bg-[#f1204a]/[0.04]"
                            >
                              {cap.title}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold text-zinc-500 group-hover:text-[#f1204a] transition-colors">
                          <span>{isExpanded ? "Hide details" : "Explore details"}</span>
                          <ChevronDown
                            className={cn(
                              "w-3.5 h-3.5 transition-transform duration-500",
                              isExpanded && "rotate-180"
                            )}
                          />
                        </span>
                      </div>
                    )}
                  </button>

                  <ExpandableCapabilities
                    isExpanded={isExpanded}
                    capabilities={category.capabilities}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
