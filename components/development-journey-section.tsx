"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Server,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface JourneyStage {
  number: string;
  label: string;
  title: string;
  takeaway: string;
  paragraphs: string[];
  visual: "beginning" | "foundation" | "experience" | "next";
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    number: "01",
    label: "The Beginning",
    title: "Curiosity before code",
    takeaway: "From asking how software works to building my first interfaces",
    paragraphs: [
      "My journey into software engineering did not start with a formal roadmap—it started with curiosity. I wanted to understand what actually happens behind the interfaces we interact with every day, and how lines of logic turn into something responsive and useful.",
      "Experimenting with small layouts, breaking things apart, and debugging late into the night taught me patience and independent problem-solving. Seeing an idea come alive on screen for the first time turned casual interest into a lasting commitment to build.",
    ],
    visual: "beginning",
  },
  {
    number: "02",
    label: "Building the Foundation",
    title: "Thinking in complete systems",
    takeaway: "Seven Advanced Academy · Fullstack mindset",
    paragraphs: [
      "Training at Seven Advanced Academy gave my curiosity real engineering structure. Stepping into fullstack development meant learning how every layer of an application relies on the next—from crafting intuitive React and Next.js interfaces to designing APIs and data models with Python and Django.",
      "More than any single framework, that chapter shaped how I think: I stopped viewing frontend and backend as separate worlds and started designing end-to-end systems where user experience and architecture work together.",
    ],
    visual: "foundation",
  },
  {
    number: "03",
    label: "Real-World Experience",
    title: "Where discipline meets shipping",
    takeaway: "Che Logistics & Common Factor · Accountability in practice",
    paragraphs: [
      "Working at Che Logistics Maritime Services taught me lessons no tutorial can replicate. Managing time-sensitive correspondence, quotations, and vessel logistics sharpened my communication, organization, and ability to stay composed when real operations depend on accuracy.",
      "When I moved into software engineering at Common Factor—building NestJS services, APIs, and cross-platform experiences—that operational discipline clicked immediately. Collaborating with other developers taught me how to write cleaner code for a team, reason about real users, and take ownership from concept to delivery.",
    ],
    visual: "experience",
  },
  {
    number: "04",
    label: "What's Next",
    title: "Intelligent systems & practical impact",
    takeaway: "AI workflows · Automation · Resilient web products",
    paragraphs: [
      "Today, I am most drawn to the intersection of fullstack engineering, AI, and automation. I am fascinated by software that does more than store or display data—systems that actively simplify workflows, connect tools, and eliminate repetitive manual effort.",
      "Moving forward, I want to keep exploring emerging AI capabilities and modern system architecture while staying grounded in what matters most: building reliable, thoughtfully designed technology that solves practical problems for real people.",
    ],
    visual: "next",
  },
];

function StageVisual({ type }: { type: JourneyStage["visual"] }) {
  if (type === "beginning") {
    return (
      <div
        aria-hidden="true"
        className="rounded-2xl border border-zinc-200 bg-white p-5 sm:p-7 shadow-[0_18px_45px_rgba(0,0,0,0.06)]"
      >
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f1204a]" />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
            <Terminal className="h-3 w-3 text-[#f1204a]" />
            first-build.ts
          </span>
        </div>

        <div className="mt-4 space-y-2 font-mono text-xs sm:text-[13px] leading-relaxed">
          <p className="text-zinc-400">
            <span className="text-zinc-300 select-none mr-3">01</span>
            {"// Curiosity -> experimentation"}
          </p>
          <p className="text-zinc-800">
            <span className="text-zinc-300 select-none mr-3">02</span>
            <span className="text-[#f1204a] font-medium">const</span> idea ={" "}
            <span className="text-zinc-600">&quot;What if I built this?&quot;</span>;
          </p>
          <p className="text-zinc-800">
            <span className="text-zinc-300 select-none mr-3">03</span>
            <span className="text-[#f1204a] font-medium">return</span>{" "}
            explore(idea).iterate();
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-lg bg-zinc-950 px-4 py-3 text-white">
          <span className="text-xs font-medium text-zinc-300">
            First interactive build
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f1204a] px-2.5 py-0.5 text-[11px] font-semibold text-white">
            Running
          </span>
        </div>
      </div>
    );
  }

  if (type === "foundation") {
    const layers = [
      {
        title: "Frontend Experience",
        detail: "Next.js · React · Responsive UI",
        icon: Layers,
        accent: "bg-[#f1204a]/10 text-[#f1204a]",
      },
      {
        title: "Backend & API Logic",
        detail: "Python · Django · Structured Services",
        icon: Server,
        accent: "bg-zinc-900 text-white",
      },
      {
        title: "Data & Persistence",
        detail: "Relational Schemas · End-to-End Flow",
        icon: Database,
        accent: "bg-zinc-100 text-zinc-700",
      },
    ];

    return (
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-6 sm:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.05)]"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Fullstack Architecture
          </span>
          <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-semibold text-zinc-800">
            Seven Advanced Academy
          </span>
        </div>

        <div className="space-y-3">
          {layers.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.title}
                className="flex items-center gap-3.5 rounded-xl border border-zinc-200/80 bg-white p-3.5 sm:p-4 shadow-2xs"
              >
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                    layer.accent
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-zinc-950">
                    {layer.title}
                  </p>
                  <p className="text-xs text-zinc-500">{layer.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === "experience") {
    return (
      <div
        aria-hidden="true"
        className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/80 p-6 sm:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.05)]"
      >
        <div className="space-y-3.5">
          <div className="rounded-xl border border-zinc-200/80 bg-white p-4 sm:p-5 shadow-2xs">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-100 text-zinc-800">
                  <Compass className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-950">
                    Che Logistics Maritime Services
                  </p>
                  <p className="text-xs text-zinc-500">
                    Operations · Precision · Clear Communication
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600">
              Built accountability under real deadlines—translating complex
              coordination into reliable execution.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-500">
              <ArrowRight className="h-3 w-3 text-[#f1204a] rotate-90" />
              Applied to software teams
            </span>
          </div>

          <div className="rounded-xl border border-[#f1204a]/25 bg-white p-4 sm:p-5 shadow-2xs">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#f1204a]/10 text-[#f1204a]">
                  <GitBranch className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-950">
                    Common Factor
                  </p>
                  <p className="text-xs text-zinc-500">
                    Collaborative Engineering · NestJS &amp; Product Delivery
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-zinc-600">
              Turned foundational knowledge into production-ready APIs, shared
              workflows, and team-oriented engineering.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-6 sm:p-8 text-white shadow-[0_22px_55px_rgba(0,0,0,0.16)]"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
          Next Horizon
        </span>
        <span className="inline-flex items-center gap-2 text-[11px] font-medium text-zinc-300">
         
          Exploring &amp; Building
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { label: "Context", title: "Real Problem", icon: Zap },
          { label: "Intelligence", title: "AI Reasoning", icon: Cpu },
          { label: "Execution", title: "Auto Workflow", icon: Workflow },
        ].map((node) => {
          const Icon = node.icon;
          return (
            <div
              key={node.title}
              className="rounded-xl border border-zinc-800 bg-zinc-900/90 p-3.5"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg  text-[#f1204a]">
                <Icon className="h-4 w-4" />
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-wider text-zinc-400">
                {node.label}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-white">
                {node.title}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl border border-zinc-800/90 bg-zinc-900/60 px-4 py-3 text-xs text-zinc-300">
        <span>Focus: Smarter, practical systems</span>
        <span className="font-mono text-[#f1204a]">vNext</span>
      </div>
    </div>
  );
}

export function DevelopmentJourneySection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="development-journey"
      aria-labelledby="development-journey-heading"
      className="relative bg-white py-20 sm:py-28 border-t border-zinc-100 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500 mb-4">
            MY DEVELOPMENT JOURNEY
          </p>
          <h2
            id="development-journey-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-extrabold tracking-[-0.03em] text-zinc-950 leading-[1.12]"
          >
            How I grew into{" "}
            <span className="text-[#f1204a]">building systems.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            Every role and chapter shaped how I think—not just what tools I
            know, but why I build and how I approach problems.
          </p>
        </motion.div>

        {/* Numbered Alternating Stages */}
        <ol className="mt-16 sm:mt-20 space-y-20 sm:space-y-28">
          {JOURNEY_STAGES.map((stage, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <li
                key={stage.number}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Numbered staggered story block */}
                <motion.div
                  initial={prefersReduced ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.22 }}
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.09,
                      },
                    },
                  }}
                  className={cn(
                    "lg:col-span-6",
                    isReversed ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <motion.div
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 20 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.55, ease: EASE_OUT_EXPO },
                            },
                          }
                    }
                    className="flex items-baseline gap-4 mb-4"
                  >
                    <span className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.04em] leading-none text-[#f1204a] select-none">
                      {stage.number}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
                      — {stage.label}
                    </span>
                  </motion.div>

                  <motion.h3
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 18 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.55, ease: EASE_OUT_EXPO },
                            },
                          }
                    }
                    className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 leading-snug"
                  >
                    {stage.title}
                  </motion.h3>

                  <motion.div
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 16 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.55, ease: EASE_OUT_EXPO },
                            },
                          }
                    }
                    className="mt-4 space-y-3.5 text-base text-zinc-600 leading-relaxed max-w-xl"
                  >
                    {stage.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </motion.div>

                  <motion.div
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 12 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: { duration: 0.45, ease: EASE_OUT_EXPO },
                            },
                          }
                    }
                    className="mt-6 inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5 text-xs font-medium text-zinc-700"
                  >
                    {stage.takeaway}
                  </motion.div>
                </motion.div>

                {/* Alternating scroll-triggered visual transition */}
                <motion.div
                  initial={
                    prefersReduced
                      ? false
                      : {
                          opacity: 0,
                          x: isReversed ? -28 : 28,
                          scale: 0.97,
                        }
                  }
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.14,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={cn(
                    "lg:col-span-6",
                    isReversed ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <StageVisual type={stage.visual} />
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
