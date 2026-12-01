"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  FlaskConical,
  Play,
  Target,
  Video,
  X,
} from "lucide-react";

const GALLERY_FRAMES = [
  {
    id: "workspace-wide",
    src: "/hero-workspace.jpg",
    alt: "Minimalist desk workspace with laptop and sunlit windows",
    label: "Workspace",
    caption: "Where ideas take shape before code",
    imgClassName: "object-cover object-center",
  },
  {
    id: "builder-portrait",
    src: "/hero-portrait.jpg",
    alt: "Portrait of Che Foress",
    label: "The Builder",
    caption: "Focused on practical, human-centered systems",
    imgClassName: "object-cover object-top",
  },
  {
    id: "code-detail",
    src: "/hero-workspace.jpg",
    alt: "Close framing of laptop editor and design setup on desk",
    label: "Craft & Code",
    caption: "Iterating between interface and architecture",
    imgClassName: "object-cover object-[72%_62%] scale-125",
  },
  {
    id: "studio-light",
    src: "/hero-workspace.jpg",
    alt: "Sunlit studio window and clean desk corner",
    label: "Clarity",
    caption: "Calm spaces for deep engineering work",
    imgClassName: "object-cover object-[18%_35%] scale-110",
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const PILLARS = [
  {
    title: "Creative Thinking",
    subtitle: "Systems before syntax",
    description:
      "I like stepping back from code to ask why a workflow feels complicated in the first place. Some of my favorite ideas start by sketching simpler paths around everyday friction.",
    icon: Compass,
  },
  {
    title: "Experiments & Ideas",
    subtitle: "Learning through prototypes",
    description:
      "I learn best by testing ideas in the open—building small prototypes with web frameworks, AI tools, and automation pipelines to see what genuinely works in practice.",
    icon: FlaskConical,
  },
  {
    title: "Personal Ambitions",
    subtitle: "Practical, lasting impact",
    description:
      "My goal is to keep growing as a fullstack builder who turns thoughtful ideas into reliable, intelligent products—technology that quietly makes work and life smoother.",
    icon: Target,
  },
];

export function BeyondDevelopmentSection() {
  const prefersReduced = useReducedMotion();
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  const scrollGallery = (direction: "prev" | "next") => {
    const container = galleryRef.current;
    if (!container) return;
    const distance = Math.max(container.clientWidth * 0.72, 300);
    container.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    if (!isVideoOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsVideoOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isVideoOpen]);

  return (
    <>
      <section
        id="beyond-development"
        aria-labelledby="beyond-development-heading"
        className="relative bg-white py-20 sm:py-28   scroll-mt-24"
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
              BEYOND THE CODE
            </p>
            <h2
              id="beyond-development-heading"
              className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-[-0.03em] text-zinc-950 leading-[1.15]"
            >
              There&apos;s more to building{" "}
              <span className="text-[#f1204a]">than writing code.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
              The way I build software is shaped by my environment, the
              questions I stay curious about, and the conversations I share
              around technology.
            </p>
          </motion.div>

          {/* Top Feature Row: Workspace Photograph + Technology Discussions */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Workspace Photograph Card */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 flex flex-col overflow-hidden rounded-2xl  bg-white "
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                <Image
                  src="/hero-workspace.jpg"
                  alt="Che Foress minimalist desk workspace with laptop and natural light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#f1204a]">
                    The Workspace
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-zinc-950">
                    A quiet space to think and build
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 leading-relaxed max-w-xl">
                    Good software starts with clarity. A calm desk, natural
                    light, and room to sketch ideas before jumping into code
                    help me focus on solving the right problem first.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Discussing Technology & Sharing Ideas Card */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5 flex flex-col justify-between rounded-2xl   p-6 sm:p-8"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full  px-3.5 py-1.5 text-xs font-semibold text-zinc-800">
                  <Video className="h-3.5 w-3.5 text-[#f1204a]" />
                  <span>Discussing Technology</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-zinc-950 leading-snug">
                  Exploring ideas and sharing what I learn
                </h3>

                <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
                  I enjoy breaking down software concepts, experimenting with AI
                  and automation workflows, and talking through how technology
                  can solve everyday problems in clear, practical ways.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(true)}
                  className="group inline-flex w-full items-center justify-between rounded-xl  bg-white px-4 py-3.5 text-left transition-colors duration-200 hover:border-[#f1204a]/50 cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f1204a]/10 text-[#f1204a] transition-colors group-hover:bg-[#f1204a] group-hover:text-white">
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-zinc-950">
                        Technology &amp; Builder Notes
                      </span>
                      <span className="block text-xs text-zinc-500">
                        Preview space for tech talks &amp; demos
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f1204a]" />
                </button>

                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-medium text-zinc-600">
                  <span>Find me discussing tech on:</span>
                  <a
                    href="https://youtube.com/@cheforess"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1 text-zinc-900 transition-colors hover:border-[#f1204a] hover:text-[#f1204a]"
                  >
                    YouTube
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href="https://tiktok.com/@cheforess"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1 text-zinc-900 transition-colors hover:border-[#f1204a] hover:text-[#f1204a]"
                  >
                    TikTok
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Pillars: Sequential card reveal */}
          <motion.div
            initial={prefersReduced ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.14 },
              },
            }}
            className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          >
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  variants={
                    prefersReduced
                      ? undefined
                      : {
                          hidden: { opacity: 0, y: 24, scale: 0.97 },
                          visible: {
                            opacity: 1,
                            y: 0,
                            scale: 1,
                            transition: {
                              duration: 0.55,
                              ease: EASE_OUT_EXPO,
                            },
                          },
                        }
                  }
                  className="rounded-2xl p-6 sm:p-7"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1204a]/10 text-[#f1204a]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-zinc-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Horizontal Image Gallery */}
          <div className="mt-12 sm:mt-16">
            <div className="flex items-center justify-between gap-4 mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Snapshots &amp; Environment
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollGallery("prev")}
                  aria-label="Scroll gallery left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#f1204a] hover:text-[#f1204a] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollGallery("next")}
                  aria-label="Scroll gallery right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-[#f1204a] hover:text-[#f1204a] cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <motion.div
              ref={galleryRef}
              initial={prefersReduced ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.08 },
                },
              }}
              className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {GALLERY_FRAMES.map((frame) => (
                <motion.figure
                  key={frame.id}
                  variants={
                    prefersReduced
                      ? undefined
                      : {
                          hidden: { opacity: 0, x: 24 },
                          visible: {
                            opacity: 1,
                            x: 0,
                            transition: {
                              duration: 0.6,
                              ease: EASE_OUT_EXPO,
                            },
                          },
                        }
                  }
                  className="w-[78vw] sm:w-[340px] lg:w-[370px] shrink-0 snap-start"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-zinc-100">
                    <Image
                      src={frame.src}
                      alt={frame.alt}
                      fill
                      sizes="(max-width: 640px) 78vw, 370px"
                      className={frame.imgClassName}
                    />
                  </div>
                  <figcaption className="mt-3 px-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f1204a]">
                      {frame.label}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-zinc-700">
                      {frame.caption}
                    </span>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modal ready for a technology discussion video embed */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsVideoOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center  px-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="beyond-video-title"
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 18, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.98 }
              }
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsVideoOpen(false)}
                aria-label="Close technology discussion preview"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold uppercase tracking-widest text-[#f1204a]">
                Beyond the Code
              </p>
              <h3
                id="beyond-video-title"
                className="mt-2 font-display text-2xl font-bold text-zinc-950"
              >
                Discussing Technology &amp; Ideas
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                You can embed a recorded tech talk or short walkthrough video
                directly here, or watch clips where I share thoughts on
                software, AI, and building systems on YouTube and TikTok.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://youtube.com/@cheforess"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f1204a] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#e30076]"
                >
                  <span>Visit YouTube</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://tiktok.com/@cheforess"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-900 transition-colors hover:border-[#f1204a] hover:text-[#f1204a]"
                >
                  <span>Visit TikTok</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
