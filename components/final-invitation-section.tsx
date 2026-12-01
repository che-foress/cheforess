"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const STATEMENT_LINES = [
  { text: "Whether it's an interesting idea,", highlight: false },
  { text: "a challenging problem or an opportunity", highlight: false },
  { text: "to collaborate, I'm always open to", highlight: false },
  { text: "meaningful conversations.", highlight: true },
];

export function FinalInvitationSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const handleConnectClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector("#contact");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  };

  return (
    <section
      id="final-invitation"
      aria-labelledby="final-invitation-heading"
      className="relative bg-white py-24 sm:py-32 lg:py-36 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        <div ref={sectionRef} className="max-w-5xl">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500 mb-6">
            LET&apos;S TALK
          </p>

          {/* Large typography masked line-by-line reveal driven by outer non-transformed container */}
          <h2
            id="final-invitation-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] font-extrabold tracking-[-0.03em] leading-[1.15] text-zinc-950"
          >
            {STATEMENT_LINES.map((line, idx) => (
              <span key={line.text} className="block overflow-hidden pb-1">
                <motion.span
                  initial={
                    prefersReduced
                      ? false
                      : { y: "100%", opacity: 0 }
                  }
                  animate={
                    prefersReduced || isInView
                      ? { y: "0%", opacity: 1 }
                      : { y: "100%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.72,
                    delay: idx * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={
                    line.highlight
                      ? "block text-[#f1204a]"
                      : "block text-zinc-950"
                  }
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={
              prefersReduced || isInView
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18 }
            }
            transition={{
              duration: 0.6,
              delay: 0.34,
              ease: EASE_OUT_EXPO,
            }}
            className="mt-10 sm:mt-12"
          >
            <motion.div
              whileHover={prefersReduced ? undefined : { scale: 1.03 }}
              whileTap={prefersReduced ? undefined : { scale: 0.97 }}
              className="inline-flex"
            >
              <Link
                href="/#contact"
                onClick={handleConnectClick}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#f1204a] px-8 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_12px_30px_rgba(241,32,74,0.26)] transition-colors duration-200 hover:bg-[#e30076] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f1204a]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
