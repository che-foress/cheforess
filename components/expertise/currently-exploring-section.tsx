"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Sprout } from "lucide-react";
import type {
  ExpertiseSectionMeta,
  ExploringTopic,
} from "@/lib/expertise-types";
import { getGsap, prefersReducedMotion } from "@/lib/gsap-client";
import { cn } from "@/lib/utils";

const STAGE_STYLES: Record<
  ExploringTopic["stage"],
  { label: string; className: string }
> = {
  exploring: {
    label: "Exploring",
    className: "bg-zinc-100 text-zinc-700 border-zinc-200",
  },
  prototyping: {
    label: "Prototyping",
    className: "bg-sky-50 text-sky-700 border-sky-200",
  },
  deepening: {
    label: "Deepening",
    className: "bg-[#f1204a]/10 text-[#f1204a] border-[#f1204a]/25",
  },
};

export function CurrentlyExploringSection({
  meta,
  topics,
}: {
  meta: ExpertiseSectionMeta;
  topics: ExploringTopic[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (topics.length === 0 || prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-exploring-header]",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        "[data-exploring-card]",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.18,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-exploring-grid]",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [topics.length]);

  if (topics.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id={meta.id}
      className="relative bg-white py-14 sm:py-16 scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Deliberately lighter, compact 4th-tier heading */}
        <div
          data-exploring-header
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-500 mb-1.5">
              <Sprout className="w-3 h-3 text-[#f1204a]" />
              <span>{meta.eyebrow}</span>
            </div>
            <h2 className="font-display text-base sm:text-xl font-bold tracking-tight text-zinc-900">
              {meta.title}
            </h2>
          </div>
          <p className="max-w-md text-xs text-zinc-600 leading-relaxed">
            {meta.description}
          </p>
        </div>

        <div
          data-exploring-grid
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {topics.map((topic) => {
            const stage = STAGE_STYLES[topic.stage];
            return (
              <div
                key={topic.id}
                data-exploring-card
                className="group relative overflow-hidden rounded-2xl border border-zinc-200/80 hover:border-[#f1204a]/35 bg-white p-4 sm:p-5 flex flex-col justify-between transition-colors duration-500"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#f1204a]/[0.03] via-transparent to-zinc-100/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-[10px] text-zinc-500">
                      {topic.focusArea}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2 py-0.5 text-[9px] font-semibold",
                          stage.className
                        )}
                      >
                        {stage.label}
                      </span>

                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-300 transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f1204a]" />
                    </div>
                  </div>

                  <h3 className="font-display text-xs sm:text-sm font-bold text-zinc-950">
                    {topic.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] text-zinc-600 leading-relaxed">
                    {topic.description}
                  </p>
                </div>

                {topic.whyItMatters && (
                  <p className="relative z-10 mt-3 pt-2.5 border-t border-zinc-100 text-[10px] text-zinc-600 md:text-zinc-500 md:opacity-75 md:group-hover:opacity-100 md:group-hover:text-zinc-700 leading-relaxed transition-all duration-500">
                    <span className="font-semibold text-zinc-800">Why: </span>
                    {topic.whyItMatters}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
