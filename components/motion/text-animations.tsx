"use client";

import { useState, useEffect, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface TypewriterLine {
  text: string;
  className?: string;
}

export interface SequentialTypewriterProps {
  lines: TypewriterLine[];
  active?: boolean;
  startDelay?: number;
  charSpeed?: number;
  pauseBetweenLines?: number;
  cursorColor?: string;
  className?: string;
  onComplete?: () => void;
}

/**
 * Sequential Typewriter Component:
 * Types out multiple lines one by one with a blinking cursor
 * and crisp, responsive typing cadence.
 */
export function SequentialTypewriter({
  lines,
  active = true,
  startDelay = 0,
  charSpeed = 20,
  pauseBetweenLines = 90,
  cursorColor = "#f1204a",
  className,
  onComplete,
}: SequentialTypewriterProps) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isStarted, setIsStarted] = useState(false);

  const isDone = lineIdx >= lines.length;

  // Initial delay before typing kicks off
  useEffect(() => {
    if (!active) return;
    const startTimer = setTimeout(() => {
      setIsStarted(true);
    }, startDelay);
    return () => clearTimeout(startTimer);
  }, [active, startDelay]);

  // Typing state machine
  useEffect(() => {
    if (!active || !isStarted || lineIdx >= lines.length) return;

    const currentLine = lines[lineIdx];
    if (!currentLine) return;

    if (charIdx < currentLine.text.length) {
      // Crisp, energetic typing variance
      const variance = (Math.random() - 0.5) * 8;
      const timeout = setTimeout(() => {
        setCharIdx((prev) => prev + 1);
      }, Math.max(12, charSpeed + variance));
      return () => clearTimeout(timeout);
    } else {
      // Current line completed
      const pauseTimeout = setTimeout(() => {
        const nextLine = lineIdx + 1;
        setLineIdx(nextLine);
        setCharIdx(0);
        if (nextLine >= lines.length) {
          onComplete?.();
        }
      }, pauseBetweenLines);
      return () => clearTimeout(pauseTimeout);
    }
  }, [active, isStarted, lineIdx, charIdx, lines, charSpeed, pauseBetweenLines, onComplete]);

  // Full accessible text for screen readers & SEO
  const fullText = lines.map((l) => l.text).join(" ");

  return (
    <div className={cn("relative inline-block w-full text-center", className)} aria-label={fullText}>
      {lines.map((line, idx) => {
        const isCurrentLine = lineIdx === idx;
        const isPastLine = idx < lineIdx;
        const isFutureLine = idx > lineIdx;

        // Content to display for this line
        let displayed = "";
        if (isPastLine) {
          displayed = line.text;
        } else if (isCurrentLine) {
          displayed = line.text.slice(0, charIdx);
        }

        return (
          <span
            key={`typewriter-line-${idx}`}
            className={cn(
              "block whitespace-normal sm:whitespace-nowrap min-h-[1.15em] transition-opacity duration-200",
              isFutureLine && !isStarted ? "opacity-0" : "opacity-100",
              line.className
            )}
          >
            {displayed}
            {/* Blinking cursor sits at active typing point */}
            {isCurrentLine && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 0.8,
                  ease: "easeInOut",
                }}
                className="inline-block w-[3px] ml-1 h-[0.9em] align-middle rounded-full"
                style={{ backgroundColor: cursorColor }}
              />
            )}
            {/* Soft lingering cursor after the whole sequence completes */}
            {isDone && idx === lines.length - 1 && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.0,
                  ease: "easeInOut",
                }}
                className="inline-block w-[3px] ml-1 h-[0.9em] align-middle rounded-full"
                style={{ backgroundColor: cursorColor }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}

/**
 * Word Stagger Component:
 * Reveals text word-by-word with a smooth upward slide and blur dissolve.
 */
export function WordStagger({
  text,
  delay = 0.2,
  staggerDelay = 0.02,
  className,
  active = true,
}: {
  text: string;
  delay?: number;
  staggerDelay?: number;
  className?: string;
  active?: boolean;
}) {
  const words = text.split(" ");

  return (
    <motion.span
      initial="hidden"
      animate={active ? "visible" : "hidden"}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay,
          },
        },
      }}
      className={cn("inline-block", className)}
    >
      {words.map((word, i) => (
        <motion.span
          key={`word-${word}-${i}`}
          variants={{
            hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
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
          className="inline-block mr-[0.28em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

/** Deterministic pseudo-random offset in [-1, 1] for SSR-safe particle scatter */
function seededOffset(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return (x - Math.floor(x)) * 2 - 1;
}

export interface ParticleSegment {
  text: string;
  className?: string;
}

/**
 * Particle Text Reveal (Character-level):
 * Dispersed characters + ambient glowing dust particles coalesce smoothly
 * into crisp typography on scroll into view.
 */
export function ParticleTextReveal({
  segments,
  delay = 0.05,
  charStagger = 0.022,
  particleCount = 22,
  className,
}: {
  segments: ParticleSegment[];
  delay?: number;
  charStagger?: number;
  particleCount?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const fullText = segments.map((s) => s.text).join("");
  let globalCharIndex = 0;

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      aria-label={fullText}
      className={cn("relative inline-block", className)}
    >
      {/* Floating Micro-Particles that shimmer and converge as text materializes */}
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-visible"
        >
          {Array.from({ length: particleCount }).map((_, idx) => {
            const leftPct = Math.round(((seededOffset(idx + 11) + 1) / 2) * 100);
            const topPct = Math.round(((seededOffset(idx + 37) + 1) / 2) * 100);
            const driftX = Math.round(seededOffset(idx + 53) * 24);
            const driftY = Math.round(seededOffset(idx + 71) * 18) - 10;
            const sizePx = idx % 3 === 0 ? 4 : idx % 2 === 0 ? 3 : 2;
            const isAccent = idx % 3 === 0;

            return (
              <motion.span
                key={`heading-particle-${idx}`}
                variants={{
                  hidden: {
                    opacity: 0,
                    x: driftX,
                    y: driftY,
                    scale: 0.2,
                  },
                  visible: {
                    opacity: [0, 0.9, 0.65, 0],
                    x: [driftX, driftX * 0.25, 0],
                    y: [driftY, driftY * 0.25, -6],
                    scale: [0.3, 1.2, 0],
                    transition: {
                      duration: 1.05,
                      delay: delay + (idx / particleCount) * 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: sizePx,
                  height: sizePx,
                }}
                className={cn(
                  "absolute rounded-full",
                  isAccent ? "bg-[#f1204a]" : "bg-zinc-400"
                )}
              />
            );
          })}
        </span>
      )}

      {/* Word-grouped character spans so line wrapping never splits a word */}
      {segments.map((segment, segIdx) => {
        const tokens = segment.text.split(/(\s+)/);
        return (
          <span key={`seg-${segIdx}`} className={segment.className}>
            {tokens.map((token, tokenIdx) => {
              if (/^\s+$/.test(token)) {
                return (
                  <span key={`space-${segIdx}-${tokenIdx}`} aria-hidden="true">
                    {token}
                  </span>
                );
              }

              return (
                <span
                  key={`word-${segIdx}-${tokenIdx}`}
                  aria-hidden="true"
                  className="inline-block whitespace-nowrap"
                >
                  {token.split("").map((char) => {
                    const idx = globalCharIndex++;
                    const scatterX = shouldReduceMotion
                      ? 0
                      : Math.round(seededOffset(idx * 3 + 7) * 10);
                    const scatterY = shouldReduceMotion
                      ? 0
                      : Math.round(seededOffset(idx * 5 + 19) * 14);

                    return (
                      <motion.span
                        key={`char-${idx}`}
                        variants={{
                          hidden: {
                            opacity: 0,
                            x: scatterX,
                            y: scatterY,
                            scale: shouldReduceMotion ? 1 : 0.45,
                            filter: shouldReduceMotion ? "none" : "blur(7px)",
                          },
                          visible: {
                            opacity: 1,
                            x: 0,
                            y: 0,
                            scale: 1,
                            filter: "blur(0px)",
                            transition: {
                              duration: 0.55,
                              delay: delay + idx * charStagger,
                              ease: [0.16, 1, 0.3, 1],
                            },
                          },
                        }}
                        className="inline-block"
                      >
                        {char}
                      </motion.span>
                    );
                  })}
                </span>
              );
            })}
          </span>
        );
      })}
    </motion.span>
  );
}

/**
 * Particle Word Reveal:
 * Words fade in and coalesce from soft dispersed offsets accompanied by
 * drifting micro-particles across the paragraph block.
 */
export function ParticleWordReveal({
  text,
  delay = 0.28,
  wordStagger = 0.022,
  particleCount = 26,
  highlightWords = [],
  className,
}: {
  text: string;
  delay?: number;
  wordStagger?: number;
  particleCount?: number;
  highlightWords?: string[];
  className?: string;
}): ReactNode {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <motion.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      aria-label={text}
      className={cn("relative inline-block", className)}
    >
      {/* Subtle Drifting Particles across the paragraph */}
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-visible"
        >
          {Array.from({ length: particleCount }).map((_, idx) => {
            const leftPct = Math.round(((seededOffset(idx + 101) + 1) / 2) * 100);
            const topPct = Math.round(((seededOffset(idx + 149) + 1) / 2) * 100);
            const driftX = Math.round(seededOffset(idx + 173) * 18);
            const driftY = Math.round(seededOffset(idx + 199) * 14) - 8;
            const sizePx = idx % 4 === 0 ? 3.5 : 2;
            const isAccent = idx % 4 === 0;

            return (
              <motion.span
                key={`body-particle-${idx}`}
                variants={{
                  hidden: {
                    opacity: 0,
                    x: driftX,
                    y: driftY,
                    scale: 0.2,
                  },
                  visible: {
                    opacity: [0, 0.75, 0.4, 0],
                    x: [driftX, driftX * 0.2, 0],
                    y: [driftY, 0, -5],
                    scale: [0.3, 1.1, 0],
                    transition: {
                      duration: 1.15,
                      delay: delay + (idx / particleCount) * 0.55,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                  width: sizePx,
                  height: sizePx,
                }}
                className={cn(
                  "absolute rounded-full",
                  isAccent ? "bg-[#f1204a]/80" : "bg-zinc-400/80"
                )}
              />
            );
          })}
        </span>
      )}

      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,“”"’']/g, "").toLowerCase();
        const isHighlighted = highlightSet.has(cleanWord);
        const scatterX = shouldReduceMotion
          ? 0
          : Math.round(seededOffset(idx * 7 + 31) * 10);
        const scatterY = shouldReduceMotion
          ? 0
          : Math.round(seededOffset(idx * 11 + 43) * 10) + 4;

        return (
          <motion.span
            key={`p-word-${idx}`}
            aria-hidden="true"
            variants={{
              hidden: {
                opacity: 0,
                x: scatterX,
                y: scatterY,
                scale: shouldReduceMotion ? 1 : 0.86,
                filter: shouldReduceMotion ? "none" : "blur(6px)",
              },
              visible: {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                filter: "blur(0px)",
                transition: {
                  duration: 0.5,
                  delay: delay + idx * wordStagger,
                  ease: [0.21, 0.47, 0.32, 0.98],
                },
              },
            }}
            className={cn(
              "inline-block mr-[0.28em] last:mr-0",
              isHighlighted ? "text-zinc-900 font-medium" : undefined
            )}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.span>
  );
}
