"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { Sparkles, Terminal, Cpu, Network, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

// Code Snippets for the floating background cards
const CODE_SNIPPETS = [
  {
    id: "workflow",
    title: "intelligent-workflow.ts",
    icon: Cpu,
    position: "top-4 sm:top-8 left-2 sm:left-6 lg:left-10",
    driftDuration: 7,
    driftDelay: 0,
    lines: [
      { text: "const workflow = new IntelligentSystem({", type: "plain" },
      { text: "  orchestration: 'autonomous',", type: "property" },
      { text: "  telemetry: 'realtime',", type: "property" },
      { text: "});", type: "plain" },
      { text: "await workflow.synthesize(data);", type: "accent" },
    ],
  },
  {
    id: "architecture",
    title: "system-architecture.ts",
    icon: Network,
    position: "top-6 sm:top-12 right-2 sm:right-6 lg:right-12",
    driftDuration: 8.5,
    driftDelay: 1.2,
    lines: [
      { text: "interface Architecture {", type: "keyword" },
      { text: "  frontend: 'Intuitive UX';", type: "property" },
      { text: "  backend: 'Scalable Services';", type: "property" },
      { text: "  status: 'optimal' | 'evolving';", type: "string" },
      { text: "}", type: "keyword" },
    ],
  },
  {
    id: "automation",
    title: "pipeline-automation.ts",
    icon: Terminal,
    position: "bottom-8 sm:bottom-12 left-4 sm:left-12 lg:left-20",
    driftDuration: 8,
    driftDelay: 2.5,
    lines: [
      { text: "export async function optimizeFlow(task) {", type: "keyword" },
      { text: "  const automated = await pipeline.run(task);", type: "accent" },
      { text: "  return automated.dispatch({ live: true });", type: "property" },
      { text: "}", type: "keyword" },
    ],
  },
  {
    id: "integration",
    title: "service-bus.ts",
    icon: Sparkles,
    position: "bottom-4 sm:bottom-10 right-4 sm:right-10 lg:right-24",
    driftDuration: 7.5,
    driftDelay: 1.8,
    lines: [
      { text: "// Connecting platforms & APIs", type: "comment" },
      { text: "hub.bridge(services).on('sync', (data) => {", type: "property" },
      { text: "  return broadcast.seamless(data);", type: "accent" },
      { text: "});", type: "plain" },
    ],
  },
];

// Connected node coordinates for the subtle background network
const NETWORK_NODES = [
  { id: "n1", x: 120, y: 140 },
  { id: "n2", x: 340, y: 80 },
  { id: "n3", x: 580, y: 160 },
  { id: "n4", x: 860, y: 90 },
  { id: "n5", x: 1120, y: 150 },
  { id: "n6", x: 1340, y: 100 },
  { id: "n7", x: 220, y: 380 },
  { id: "n8", x: 480, y: 320 },
  { id: "n9", x: 740, y: 410 },
  { id: "n10", x: 1020, y: 350 },
  { id: "n11", x: 1260, y: 390 },
  { id: "n12", x: 160, y: 580 },
  { id: "n13", x: 420, y: 520 },
  { id: "n14", x: 700, y: 620 },
  { id: "n15", x: 960, y: 560 },
  { id: "n16", x: 1220, y: 610 },
];

// Edge links between nodes
const NETWORK_EDGES = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
  { from: 4, to: 5 },
  { from: 0, to: 6 },
  { from: 1, to: 7 },
  { from: 2, to: 8 },
  { from: 3, to: 9 },
  { from: 4, to: 10 },
  { from: 6, to: 7 },
  { from: 7, to: 8 },
  { from: 8, to: 9 },
  { from: 9, to: 10 },
  { from: 6, to: 11 },
  { from: 7, to: 12 },
  { from: 8, to: 13 },
  { from: 9, to: 14 },
  { from: 10, to: 15 },
  { from: 11, to: 12 },
  { from: 12, to: 13 },
  { from: 13, to: 14 },
  { from: 14, to: 15 },
];

// Continuous data stream paths (Curved paths for data packets)
const STREAM_PATHS = [
  "M 1340 100 C 1220 80, 1020 90, 860 90 C 700 90, 480 180, 340 80 C 220 30, 160 120, 120 140",
  "M 1260 390 C 1140 370, 960 340, 740 410 C 600 450, 380 300, 220 380",
  "M 1220 610 C 1100 580, 880 640, 700 620 C 560 600, 300 500, 160 580",
  "M 1120 150 C 980 240, 860 320, 740 410 C 620 500, 500 540, 420 520",
];

const HEADLINE_LINE_1 = ["Technology", "is", "my", "tool."];
const HEADLINE_LINE_2 = ["Innovation", "is", "my", "approach."];

const NARRATIVE_WORDS =
  "I'm fascinated by the possibilities of technology, from building applications and engineering intelligent systems to automating complex processes. I enjoy exploring how different technologies can work together to create something meaningful.".split(
    " "
  );

export function TechInnovationSection() {
  const uid = useId().replace(/:/g, "");

  return (
    <section className="relative w-full max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 mt-12 sm:mt-18 md:mt-22 lg:mt-24 pb-20 sm:pb-28 overflow-hidden">
      {/* =========================================================================
          BACKGROUND LAYER 1: Connected Nodes Network & Subtle Data Movement (White Canvas)
          ========================================================================= */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-65">
        <svg
          viewBox="0 0 1440 700"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Subtle glow for moving data packets */}
            <filter id={`packet-glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Connected Grid Lines */}
          <g className="network-lines">
            {NETWORK_EDGES.map((edge, idx) => {
              const p1 = NETWORK_NODES[edge.from];
              const p2 = NETWORK_NODES[edge.to];
              return (
                <line
                  key={`edge-${idx}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="rgba(24, 24, 27, 0.08)"
                  strokeWidth="0.8"
                  strokeDasharray="3 3"
                />
              );
            })}
          </g>

          {/* Continuous Data Movement Paths (Gliding Data Packets) */}
          {STREAM_PATHS.map((pathD, idx) => (
            <g key={`stream-${idx}`}>
              {/* Subtle flow path */}
              <path
                d={pathD}
                stroke="rgba(24, 24, 27, 0.06)"
                strokeWidth="0.75"
                fill="none"
              />
              {/* Animated packet 1 (Pink) */}
              <circle
                r="2.5"
                fill="#f1204a"
                filter={`url(#packet-glow-${uid})`}
              >
                <animateMotion
                  path={pathD}
                  dur={`${4 + idx * 0.8}s`}
                  repeatCount="indefinite"
                  begin={`${idx * 0.6}s`}
                />
              </circle>
              {/* Animated packet 2 (Cyan) */}
              <circle
                r="2.0"
                fill="#00c4cc"
                filter={`url(#packet-glow-${uid})`}
              >
                <animateMotion
                  path={pathD}
                  dur={`${5 + idx * 0.7}s`}
                  repeatCount="indefinite"
                  begin={`${1.5 + idx * 0.9}s`}
                />
              </circle>
            </g>
          ))}

          {/* Network Nodes (Dots) */}
          {NETWORK_NODES.map((node) => (
            <g key={node.id}>
              {/* Tiny white node with subtle ring */}
              <circle
                cx={node.x}
                cy={node.y}
                r="3.5"
                fill="#ffffff"
                stroke="#d4d4d8"
                strokeWidth="0.9"
              />
              {/* Inner accent dot */}
              <circle
                cx={node.x}
                cy={node.y}
                r="1.2"
                fill="rgba(24, 24, 27, 0.35)"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* =========================================================================
          BACKGROUND LAYER 2: Floating Code Snippets with Gentle Ambient Drift
          ========================================================================= */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {CODE_SNIPPETS.map((snippet) => {
          const Icon = snippet.icon;
          return (
            <motion.div
              key={snippet.id}
              initial={{ y: 0 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: snippet.driftDuration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: snippet.driftDelay,
              }}
              className={`absolute ${snippet.position} hidden md:block max-w-[270px] lg:max-w-[310px] rounded-2xl bg-white/85 backdrop-blur-md border border-zinc-200/80 p-3 sm:p-3.5 shadow-xs shadow-zinc-950/5 opacity-70 hover:opacity-100 transition-opacity duration-300 pointer-events-auto select-none`}
            >
              {/* Card Header with mini terminal dots and icon */}
              <div className="flex items-center justify-between border-b border-zinc-100 pb-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-zinc-300" />
                  <div className="w-2 h-2 rounded-full bg-zinc-200" />
                  <div className="w-2 h-2 rounded-full bg-zinc-200" />
                  <span className="ml-1 text-[10px] font-mono text-zinc-500 font-medium">
                    {snippet.title}
                  </span>
                </div>
                <Icon className="w-3.5 h-3.5 text-zinc-400" />
              </div>

              {/* Code lines */}
              <div className="space-y-0.5 font-mono text-[10px] sm:text-[11px] leading-relaxed">
                {snippet.lines.map((line, lIdx) => {
                  let colorClass = "text-zinc-700";
                  if (line.type === "keyword") colorClass = "text-purple-600 font-semibold";
                  if (line.type === "property") colorClass = "text-sky-600";
                  if (line.type === "accent") colorClass = "text-[#f1204a] font-semibold";
                  if (line.type === "string") colorClass = "text-emerald-600";
                  if (line.type === "comment") colorClass = "text-zinc-400 italic";

                  return (
                    <div key={lIdx} className={colorClass}>
                      {line.text}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* =========================================================================
          FOREGROUND CONTENT: Kinetic Text Animations (Revealing on Scroll)
          ========================================================================= */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl lg:max-w-5xl mx-auto pt-4 sm:pt-6 md:pt-8 pb-12 sm:pb-16 select-text">
        {/* Eyebrow Pill Badge with Spring Fade */}
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100/90 border border-zinc-200/80 text-zinc-700 text-xs font-semibold tracking-wide uppercase mb-6 sm:mb-8 shadow-2xs"
        >
          <motion.span
            animate={{ rotate: [0, 15, -10, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-flex items-center justify-center"
          >
            <Compass className="w-3.5 h-3.5 text-[#f1204a]" />
          </motion.span>
          <span>Philosophy &amp; Approach</span>
        </motion.div>

        {/* Masked Kinetic Headline Reveal */}
        <motion.h2
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.12,
              },
            },
          }}
          className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-extrabold tracking-[-0.035em] text-zinc-950 leading-[1.14] flex flex-col items-center"
        >
          {/* Line 1: Technology is my tool. */}
          <span className="flex flex-wrap justify-center gap-x-[0.28em] gap-y-1">
            {HEADLINE_LINE_1.map((word, i) => (
              <span key={`h1-${i}`} className="inline-block overflow-hidden py-0.5">
                <motion.span
                  variants={{
                    hidden: { y: "115%", opacity: 0, filter: "blur(6px)" },
                    visible: {
                      y: "0%",
                      opacity: 1,
                      filter: "blur(0px)",
                      transition: {
                        duration: 0.75,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                  className="inline-block hover:text-[#f1204a] transition-colors duration-300"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>

          {/* Line 2: Innovation is my approach. */}
          <span className="flex flex-wrap justify-center gap-x-[0.28em] gap-y-1 text-[#f1204a] mt-1 sm:mt-2">
            {HEADLINE_LINE_2.map((word, i) => (
              <span key={`h2-${i}`} className="inline-block overflow-hidden py-0.5">
                <motion.span
                  variants={{
                    hidden: { y: "115%", opacity: 0, filter: "blur(6px)", scale: 0.96 },
                    visible: {
                      y: "0%",
                      opacity: 1,
                      filter: "blur(0px)",
                      scale: 1,
                      transition: {
                        duration: 0.8,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                  className="inline-block relative transition-transform duration-300 hover:scale-105"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </motion.h2>

        {/* Narrative Statement with Kinetic Word-by-Word Reveal */}
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.016,
                delayChildren: 0.5,
              },
            },
          }}
          className="mt-6 sm:mt-8 md:mt-10 text-base sm:text-lg md:text-xl lg:text-[22px] text-zinc-600 leading-relaxed max-w-2xl sm:max-w-3xl font-normal text-center"
        >
          {NARRATIVE_WORDS.map((word, i) => {
            const cleanWord = word.replace(/[.,]/g, "").toLowerCase();
            const isHighlight = [
              "possibilities",
              "intelligent",
              "systems",
              "automating",
              "meaningful",
            ].includes(cleanWord);

            return (
              <motion.span
                key={`nw-${i}`}
                variants={{
                  hidden: { opacity: 0, y: 14, filter: "blur(5px)" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: 0.45,
                      ease: [0.21, 0.47, 0.32, 0.98],
                    },
                  },
                }}
                className={cn(
                  "inline-block mr-[0.28em] last:mr-0 transition-colors duration-200",
                  isHighlight ? "text-zinc-900 font-medium" : "text-zinc-600"
                )}
              >
                {word}
              </motion.span>
            );
          })}
        </motion.p>
      </div>
    </section>
  );
}
