"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "motion/react";
import { Terminal } from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function WhoIAmSection() {
  const prefersReduced = useReducedMotion();
  const portraitRef = useRef<HTMLDivElement>(null);
  const isPortraitInView = useInView(portraitRef, { once: true, amount: 0.1 });

  return (
    <section
      id="who-i-am"
      aria-labelledby="who-i-am-heading"
      className="relative bg-white py-20 sm:py-28 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left column: Introduction beyond technical skills */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 text-left"
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500 mb-5">
              WHO I AM
            </p>

            <h2
              id="who-i-am-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[3rem] xl:text-[3.35rem] font-extrabold tracking-[-0.03em] text-zinc-950 leading-[1.1]"
            >
              I build. I explore.{" "}
              <span className="text-[#f1204a] block sm:inline lg:block">
                I evolve.
              </span>
            </h2>

            <div className="mt-6 max-w-xl space-y-4 text-base sm:text-[17px] text-zinc-600 leading-relaxed">
              <p>
                My interest in technology started with curiosity about how
                digital products work beneath the surface—and grew into a love
                for turning ideas into systems people actually enjoy using. I
                approach software development with intention, caring equally
                about clean architecture, thoughtful interfaces, and long-term
                reliability.
              </p>
              <p>
                What excites me most today is AI and automation—discovering how
                intelligent workflows can remove repetitive friction and connect
                tools seamlessly. At the core of everything I create is a simple
                goal: building practical solutions that solve real-world
                problems and keep evolving as needs grow.
              </p>
            </div>

            <div className="mt-8">
              <Link
                href="/#beyond-the-code"
                className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 transition-colors duration-200 hover:border-[#f1204a] hover:text-[#f1204a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1204a]"
              >
                Explore My Work
              </Link>
            </div>
          </motion.div>

          {/* Right column: Portrait photograph with floating TikTok-inspired card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6"
          >
            <div
              ref={portraitRef}
              className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px] lg:ml-auto lg:mr-0"
            >
              <motion.div
                initial={
                  prefersReduced
                    ? false
                    : {
                        clipPath: "inset(100% 0% 0% 0% round 12px)",
                        opacity: 0.4,
                      }
                }
                animate={
                  prefersReduced || isPortraitInView
                    ? {
                        clipPath: "inset(0% 0% 0% 0% round 12px)",
                        opacity: 1,
                      }
                    : {
                        clipPath: "inset(100% 0% 0% 0% round 12px)",
                        opacity: 0.4,
                      }
                }
                transition={{
                  duration: 0.85,
                  delay: 0.1,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative aspect-[3/4.1] w-full overflow-hidden rounded-xl bg-zinc-100 shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
              >
                <motion.div
                  initial={prefersReduced ? false : { scale: 1.09 }}
                  animate={
                    prefersReduced || isPortraitInView
                      ? { scale: 1 }
                      : { scale: 1.09 }
                  }
                  transition={{
                    duration: 1.05,
                    delay: 0.1,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/hero-portrait.jpg"
                    alt="Portrait of Che Foress"
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-cover object-top"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-zinc-950/20 via-transparent to-transparent"
                />
              </motion.div>

              {/* Floating UI-inspired identity card overlapping lower portion of photo */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                }}
                className="absolute inset-x-5 sm:inset-x-7 bottom-5 sm:bottom-7 z-10 rounded-2xl border border-zinc-100 bg-white p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.16)]"
              >
                <div className="rounded-lg bg-zinc-100 px-3.5 py-2.5 text-xs font-medium text-zinc-700">
                  Technology · Software · AI
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-3 rounded-lg border border-amber-200/90 bg-amber-50/40 px-3.5 py-2">
                  <span className="text-xs font-medium text-zinc-800">
                    Automation &amp; practical craft
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-amber-100 text-amber-800"
                  >
                    <Terminal className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="mt-3.5 rounded-full bg-[#f1204a] px-4 py-2.5 text-center text-xs font-semibold text-white shadow-[0_6px_18px_rgba(241,32,74,0.28)]">
                  Building Solutions That Matter
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
