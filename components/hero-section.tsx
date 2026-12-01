"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Layers, Play, X } from "lucide-react";

export interface HeroSectionProps {
  stage?: "greetings" | "tree" | "ready";
}

export function HeroSection({ stage = "ready" }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const isReady = stage === "ready";

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector("#contact");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  };

  return (
    <>
      <main
        id="about"
        className="relative overflow-hidden bg-white pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28"
      >
        {/* Subtle animated background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : {
                    x: [0, 30, -16, 0],
                    y: [0, -20, 14, 0],
                    scale: [1, 1.08, 0.96, 1],
                  }
            }
            transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
            className="absolute -top-24 right-[8%] h-96 w-96 rounded-full bg-[#f1204a]/[0.07] blur-[110px]"
          />
          <motion.div
            animate={
              prefersReduced
                ? undefined
                : {
                    x: [0, -24, 18, 0],
                    y: [0, 22, -14, 0],
                  }
            }
            transition={{ repeat: Infinity, duration: 22, ease: "easeInOut" }}
            className="absolute bottom-0 left-[12%] h-80 w-80 rounded-full bg-indigo-500/[0.05] blur-[110px]"
          />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgb(228 228 231) 1px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left column: About Me copy & CTA (matches screenshot left block) */}
            <motion.div
              initial={prefersReduced ? false : "hidden"}
              animate={isReady ? "visible" : "hidden"}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.1, delayChildren: 0.05 },
                },
              }}
              className="lg:col-span-6 text-left"
            >
              <motion.p
                variants={
                  prefersReduced
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 12 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.5, ease: "easeOut" },
                        },
                      }
                }
                className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500 mb-5"
              >
                ABOUT ME
              </motion.p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-[4rem] font-extrabold tracking-[-0.03em] text-zinc-950 leading-[1.06]">
                <span className="block overflow-hidden">
                  <motion.span
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { y: "105%", opacity: 0 },
                            visible: {
                              y: "0%",
                              opacity: 1,
                              transition: {
                                duration: 0.72,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            },
                          }
                    }
                    className="block"
                  >
                    Beyond the code.
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    variants={
                      prefersReduced
                        ? undefined
                        : {
                            hidden: { y: "105%", opacity: 0 },
                            visible: {
                              y: "0%",
                              opacity: 1,
                              transition: {
                                duration: 0.72,
                                delay: 0.08,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            },
                          }
                    }
                    className="block text-[#f1204a]"
                  >
                    Behind the ideas.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                variants={
                  prefersReduced
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 16 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.6, ease: "easeOut" },
                        },
                      }
                }
                className="mt-6 max-w-xl text-base sm:text-lg text-zinc-600 leading-relaxed"
              >
                I&apos;m Che Foress, a fullstack developer passionate about
                building digital experiences, intelligent systems and
                technology-driven solutions. I enjoy exploring how software can
                simplify processes, solve real-world problems and turn ambitious
                ideas into functional products.
              </motion.p>

              <motion.div
                variants={
                  prefersReduced
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: 14 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.5, ease: "easeOut" },
                        },
                      }
                }
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <motion.div
                  whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  className="inline-flex"
                >
                  <Link
                    href="/#contact"
                    onClick={scrollToContact}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#f1204a] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(241,32,74,0.28)] transition-colors duration-200 hover:bg-[#e30076]"
                  >
                    <span>Let&apos;s work together</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </motion.div>

                <button
                  type="button"
                  onClick={() => setIsIntroOpen(true)}
                  className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-3.5 text-sm font-semibold text-zinc-800 transition-colors duration-200 hover:border-[#f1204a]/50 hover:text-[#f1204a] cursor-pointer"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f1204a]/10 text-[#f1204a]">
                    <Play className="h-3 w-3 fill-current ml-0.5" />
                  </span>
                  <span>Quick Intro</span>
                </button>
              </motion.div>
            </motion.div>

            {/* Right column: Dual editorial visual showcase + floating cards (matches screenshot right block) */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{
                duration: 0.75,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-6 relative"
            >
              <div className="relative mx-auto flex items-center justify-center lg:justify-end gap-4 sm:gap-5 max-w-xl lg:max-w-none">
                {/* Main portrait visual card — image mask reveal + subtle scale */}
                <div className="relative w-[62%] sm:w-[56%] max-w-[320px] aspect-[3/4] shrink-0">
                  <motion.div
                    initial={
                      prefersReduced
                        ? false
                        : {
                            clipPath: "inset(100% 0% 0% 0% round 16px)",
                            opacity: 0.4,
                          }
                    }
                    animate={
                      isReady
                        ? {
                            clipPath: "inset(0% 0% 0% 0% round 16px)",
                            opacity: 1,
                          }
                        : undefined
                    }
                    transition={{
                      duration: 0.85,
                      delay: 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative h-full w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
                  >
                    <motion.div
                      initial={prefersReduced ? false : { scale: 1.09 }}
                      animate={isReady ? { scale: 1 } : undefined}
                      transition={{
                        duration: 1.05,
                        delay: 0.18,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src="/hero-portrait.jpg"
                        alt="Che Foress — Fullstack Developer portrait"
                        fill
                        priority
                        sizes="(max-width: 768px) 60vw, 320px"
                        className="object-cover"
                      />
                    </motion.div>
                  </motion.div>

                  {/* Small floating card overlapping bottom-left edge (matches screenshot dark card) */}
                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 4.5,
                      ease: "easeInOut",
                    }}
                    className="absolute -left-4 sm:-left-8 bottom-6 sm:bottom-8 z-20 rounded-xl border border-zinc-800 bg-zinc-950/95 px-4 py-3 text-white shadow-[0_14px_34px_rgba(0,0,0,0.22)] backdrop-blur-md"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f1204a]" />
                      </span>
                      <p className="text-xs sm:text-sm font-semibold tracking-tight whitespace-nowrap">
                        Fullstack Developer | AI &amp; Automation
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Secondary taller visual / intro showcase card (matches screenshot right-edge card) */}
                <div className="relative w-[42%] sm:w-[44%] max-w-[260px] aspect-[3/4.3] -mt-6 sm:-mt-10 shrink-0">
                  <div className="relative h-full w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                    <Image
                      src="/hero-workspace.jpg"
                      alt="Che Foress creative engineering workspace"
                      fill
                      priority
                      sizes="(max-width: 768px) 42vw, 260px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/35 via-transparent to-transparent" />

                    {/* Play intro button inside secondary visual */}
                    <button
                      type="button"
                      onClick={() => setIsIntroOpen(true)}
                      aria-label="Open short intro preview"
                      className="group absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-md backdrop-blur-sm transition-transform duration-200 hover:scale-105 hover:text-[#f1204a] cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                    </button>
                  </div>

                  {/* Floating light highlight card in bottom-right (echoes screenshot white badge) */}
                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 5.2,
                      ease: "easeInOut",
                    }}
                    className="absolute -right-2 sm:-right-4 -bottom-4 z-20 rounded-xl border border-zinc-200/90 bg-white px-4 py-3 shadow-[0_14px_34px_rgba(0,0,0,0.1)]"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-500">
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#f1204a]/10 text-[#f1204a]">
                        <Layers className="h-3 w-3" />
                      </span>
                      <span>Building Systems</span>
                    </div>
                    <p className="mt-0.5 text-lg sm:text-xl font-extrabold tracking-tight text-[#f1204a]">
                      End-to-End
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Optional Quick Intro Modal (ready for an introductory video or bio overview) */}
      <AnimatePresence>
        {isIntroOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setIsIntroOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 px-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hero-intro-title"
          >
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 20, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.97 }
              }
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsIntroOpen(false)}
                aria-label="Close intro preview"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold uppercase tracking-widest text-[#f1204a]">
                Introduction
              </p>
              <h2
                id="hero-intro-title"
                className="mt-2 text-2xl font-bold text-zinc-950"
              >
                Hi, I&apos;m Che Foress
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Fullstack Developer focused on Next.js, TypeScript, Python/Django,
                NestJS, and AI-powered workflow automation. Replace{" "}
                <code className="font-mono text-xs text-zinc-800">
                  /hero-portrait.jpg
                </code>{" "}
                and{" "}
                <code className="font-mono text-xs text-zinc-800">
                  /hero-workspace.jpg
                </code>{" "}
                with your photo or embed an introductory video right here.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
