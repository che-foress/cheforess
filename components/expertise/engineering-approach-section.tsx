"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Compass, Sparkles, Wrench } from "lucide-react";
import type {
  ExpertiseSectionMeta,
  WorkflowOrToolItem,
} from "@/lib/expertise-types";
import { getGsap, prefersReducedMotion } from "@/lib/gsap-client";
import { cn } from "@/lib/utils";

export function EngineeringApproachSection({
  meta,
  items,
}: {
  meta: ExpertiseSectionMeta;
  items: WorkflowOrToolItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [hoveredStageIdx, setHoveredStageIdx] = useState<number | null>(null);

  useEffect(() => {
    if (items.length === 0 || prefersReducedMotion() || !sectionRef.current) {
      return;
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-approach-header]",
        { opacity: 0, y: 18 },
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

      if (timelineRef.current) {
        gsap.fromTo(
          "[data-timeline-line-x]",
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 80%",
              end: "bottom 55%",
              scrub: 1.1,
            },
          }
        );

        gsap.fromTo(
          "[data-timeline-line-y]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 80%",
              end: "bottom 55%",
              scrub: 1.1,
            },
          }
        );

        gsap.fromTo(
          "[data-timeline-stage]",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          "[data-timeline-num]",
          { scale: 0.82, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          "[data-timeline-tags]",
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.2,
            delay: 0.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        "[data-approach-lower]",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-approach-lower-grid]",
            start: "top 84%",
            once: true,
          },
        }
      );

      gsap.to("[data-honest-check]", {
        scale: 1.14,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [items.length]);

  if (items.length === 0) return null;

  const workflows = items.filter((i) => i.kind === "workflow");
  const tools = items.filter((i) => i.kind === "tool");
  const aiImplemented = items.filter(
    (i) => i.kind === "ai_boundary" && i.status === "implemented"
  );
  const aiLearning = items.filter(
    (i) => i.kind === "ai_boundary" && i.status === "learning"
  );

  return (
    <section
      ref={sectionRef}
      id={meta.id}
      className="relative bg-white py-16 sm:py-20 scroll-mt-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Third-tier restrained header */}
        <div data-approach-header className="max-w-2xl mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-wider text-zinc-500 mb-2.5">
            <Compass className="w-3 h-3 text-[#f1204a]" />
            <span>{meta.eyebrow}</span>
          </div>
          <h2 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-zinc-950">
            {meta.title}
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
            {meta.description}
          </p>
        </div>

        {/* Animated Connected Process Timeline */}
        {workflows.length > 0 && (
          <div ref={timelineRef} className="relative">
            {/* Desktop Horizontal Connecting Line */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-[18px] left-[4%] right-[4%] h-[2px] bg-zinc-100"
            >
              <div
                data-timeline-line-x
                className="h-full w-full origin-left bg-gradient-to-r from-[#f1204a]/70 via-[#f1204a]/45 to-zinc-300"
              />
            </div>

            {/* Mobile Vertical Connecting Line */}
            <div
              aria-hidden="true"
              className="md:hidden absolute top-4 bottom-4 left-[17px] w-[2px] bg-zinc-100"
            >
              <div
                data-timeline-line-y
                className="w-full h-full origin-top bg-gradient-to-b from-[#f1204a]/70 via-[#f1204a]/45 to-zinc-300"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-5 relative z-10">
              {workflows.map((wf, idx) => {
                const isStageHovered = hoveredStageIdx === idx;
                const isBeforeOrHovered =
                  hoveredStageIdx !== null && idx <= hoveredStageIdx;

                return (
                  <div
                    key={wf.id}
                    data-timeline-stage
                    onMouseEnter={() => setHoveredStageIdx(idx)}
                    onMouseLeave={() => setHoveredStageIdx(null)}
                    className="relative pl-12 md:pl-0 flex flex-col"
                  >
                    <div className="absolute left-0 top-0 md:static md:mb-5 flex items-center gap-3">
                      <span
                        data-timeline-num
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-bold transition-all duration-400",
                          isStageHovered
                            ? "border-[#f1204a] bg-[#f1204a] text-white scale-105"
                            : isBeforeOrHovered
                              ? "border-[#f1204a]/60 bg-white text-[#f1204a]"
                              : "border-zinc-200 bg-white text-[#f1204a]"
                        )}
                      >
                        {wf.stepNumber}
                      </span>
                      <span
                        className={cn(
                          "hidden md:inline-block h-[1px] flex-1 transition-colors duration-400",
                          isStageHovered ? "bg-[#f1204a]/45" : "bg-transparent"
                        )}
                      />
                    </div>

                    <div
                      className={cn(
                        "rounded-2xl border p-5 flex-1 flex flex-col justify-between transition-all duration-400",
                        isStageHovered
                          ? "border-[#f1204a]/40 bg-white -translate-y-0.5"
                          : "border-zinc-200/80 bg-zinc-50/50"
                      )}
                    >
                      <div>
                        <span className="text-[10px] font-mono font-medium uppercase tracking-wider text-zinc-500">
                          {wf.category}
                        </span>
                        <h3 className="mt-1 font-display text-sm font-bold text-zinc-950">
                          {wf.title}
                        </h3>
                        <p className="mt-1.5 text-[11px] sm:text-xs text-zinc-600 leading-relaxed">
                          {wf.description}
                        </p>
                      </div>

                      {wf.tools.length > 0 && (
                        <div
                          data-timeline-tags
                          className="mt-4 pt-3 border-t border-zinc-200/60 flex flex-wrap gap-1.5"
                        >
                          {wf.tools.map((tool) => (
                            <span
                              key={tool}
                              className={cn(
                                "rounded-md bg-white border px-2 py-0.5 text-[10px] font-mono transition-colors duration-300",
                                isStageHovered
                                  ? "border-[#f1204a]/30 text-zinc-900"
                                  : "border-zinc-200 text-zinc-700"
                              )}
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Supporting Tools + Contrasting Light Honest Scope Panels */}
        {(tools.length > 0 || aiImplemented.length > 0 || aiLearning.length > 0) && (
          <div
            data-approach-lower-grid
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5"
          >
            {tools.length > 0 && (
              <div
                data-approach-lower
                className="lg:col-span-5 rounded-2xl border border-zinc-200/80 bg-white p-5"
              >
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-3.5">
                  <Wrench className="w-3 h-3 text-zinc-700" />
                  <span>Supporting Tools &amp; Habits</span>
                </div>
                <div className="space-y-3.5">
                  {tools.map((toolItem) => (
                    <div key={toolItem.id}>
                      <h4 className="font-display text-xs sm:text-[13px] font-bold text-zinc-950">
                        {toolItem.title}
                      </h4>
                      <p className="mt-1 text-[11px] text-zinc-600 leading-relaxed">
                        {toolItem.description}
                      </p>
                      {toolItem.tools.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {toolItem.tools.map((t) => (
                            <span
                              key={t}
                              className="rounded-md bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-700"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(aiImplemented.length > 0 || aiLearning.length > 0) && (
              <div
                data-approach-lower
                className={
                  tools.length > 0
                    ? "lg:col-span-7 rounded-2xl border border-zinc-200/80 bg-white text-zinc-950 p-5"
                    : "lg:col-span-12 rounded-2xl border border-zinc-200/80 bg-white text-zinc-950 p-5"
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#f1204a]">
                    Honest Scope · AI &amp; Automation
                  </p>
                  <span className="text-[10px] text-zinc-500">
                    Clear boundary between shipping &amp; studying
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* What I've Implemented (Subtle Pink Accent) */}
                  <div className="rounded-xl border border-[#f1204a]/25 bg-[#f1204a]/[0.025] p-3.5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-[#f1204a] mb-2">
                      <span
                        data-honest-check
                        className="inline-flex items-center justify-center"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </span>
                      <span>What I&apos;ve Implemented</span>
                    </div>
                    <div className="space-y-2.5">
                      {aiImplemented.map((entry) => (
                        <div key={entry.id}>
                          <p className="text-xs sm:text-[13px] font-semibold text-zinc-950">
                            {entry.title}
                          </p>
                          <p className="mt-1 text-[11px] text-zinc-600 leading-relaxed">
                            {entry.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* What I'm Currently Learning (Muted Accent) */}
                  <div className="rounded-xl border border-zinc-200/90 bg-zinc-50/75 p-3.5">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-zinc-700 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
                      <span>What I&apos;m Currently Learning</span>
                    </div>
                    <div className="space-y-2.5">
                      {aiLearning.map((entry) => (
                        <div key={entry.id}>
                          <p className="text-xs sm:text-[13px] font-semibold text-zinc-950">
                            {entry.title}
                          </p>
                          <p className="mt-1 text-[11px] text-zinc-600 leading-relaxed">
                            {entry.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
