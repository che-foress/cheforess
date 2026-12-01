"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Check, Download, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

const RESUME_PATH = "/resume.pdf";
const RESUME_FILENAME = "Che-Foress-Resume.pdf";

export interface ResumeDownloadWidgetProps {
  visible?: boolean;
}

export function ResumeDownloadWidget({
  visible = true,
}: ResumeDownloadWidgetProps) {
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isScrollHovered, setIsScrollHovered] = useState(false);
  const [downloadState, setDownloadState] = useState<
    "idle" | "checking" | "downloaded" | "missing"
  >("idle");

  // Close popup on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleOpen = () => {
    setDownloadState("idle");
    setIsOpen(true);
  };

  const handleDownload = async () => {
    if (downloadState === "checking") return;
    setDownloadState("checking");

    try {
      const response = await fetch(RESUME_PATH, { method: "HEAD" });
      if (!response.ok) {
        setDownloadState("missing");
        return;
      }

      const link = document.createElement("a");
      link.href = RESUME_PATH;
      link.download = RESUME_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setDownloadState("downloaded");
      window.setTimeout(() => setDownloadState("idle"), 3000);
    } catch {
      setDownloadState("missing");
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  if (!visible) return null;

  return (
    <>
      {/* Fixed Middle-Right Floating Action Icons (Resume Download + Scroll Up) */}
      <motion.div
        initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: prefersReduced ? 0 : 0.7,
          delay: prefersReduced ? 0 : 0.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-3"
      >
        {/* Pink-background Download Resume Icon */}
        <div className="relative flex items-center justify-center">
          {/* Subtle pulsing pink glow behind icon */}
          {!prefersReduced && (
            <motion.span
              aria-hidden="true"
              animate={{
                scale: isHovered ? 1.35 : [1, 1.22, 1],
                opacity: isHovered ? 0.5 : [0.35, 0.12, 0.35],
              }}
              transition={
                isHovered
                  ? { duration: 0.25 }
                  : { repeat: Infinity, duration: 3.2, ease: "easeInOut" }
              }
              className="pointer-events-none absolute -inset-1.5 rounded-full bg-[#f1204a]/40 blur-md"
            />
          )}

          <motion.button
            type="button"
            onClick={handleOpen}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
            whileHover={prefersReduced ? undefined : { scale: 1.1 }}
            whileTap={prefersReduced ? undefined : { scale: 0.94 }}
            transition={{ type: "spring", stiffness: 340, damping: 20 }}
            aria-label="Download my resume"
            title="Download my resume"
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#f1204a] text-white shadow-[0_8px_24px_rgba(241,32,74,0.35)] transition-colors duration-200 hover:bg-[#e30076] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a] focus-visible:ring-offset-2 cursor-pointer"
          >
            <motion.span
              animate={
                prefersReduced
                  ? undefined
                  : isHovered
                    ? { y: [0, 3, 0] }
                    : { y: [0, -1.5, 0] }
              }
              transition={{
                repeat: Infinity,
                duration: isHovered ? 1.0 : 2.6,
                ease: "easeInOut",
              }}
              className="flex items-center justify-center"
            >
              <Download className="h-5 w-5 stroke-[2.2]" />
            </motion.span>
          </motion.button>
        </div>

        {/* Scroll Back Up Icon */}
        <motion.button
          type="button"
          onClick={handleScrollToTop}
          onMouseEnter={() => setIsScrollHovered(true)}
          onMouseLeave={() => setIsScrollHovered(false)}
          onFocus={() => setIsScrollHovered(true)}
          onBlur={() => setIsScrollHovered(false)}
          whileHover={prefersReduced ? undefined : { scale: 1.1 }}
          whileTap={prefersReduced ? undefined : { scale: 0.94 }}
          transition={{ type: "spring", stiffness: 340, damping: 20 }}
          aria-label="Scroll back to top"
          title="Scroll back to top"
          className="relative flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200/90 bg-white/95 text-zinc-700 shadow-[0_6px_20px_rgba(0,0,0,0.08)] backdrop-blur-md transition-colors duration-200 hover:border-[#f1204a] hover:bg-[#f1204a] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a] focus-visible:ring-offset-2 cursor-pointer"
        >
          <motion.span
            animate={
              prefersReduced
                ? undefined
                : { y: isScrollHovered ? -2.5 : 0 }
            }
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
            className="flex items-center justify-center"
          >
            <ArrowUp className="h-4 w-4 stroke-[2.2]" />
          </motion.span>
        </motion.button>
      </motion.div>

      {/* Slow Animated Resume Prompt Pop-up */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="resume-popup-backdrop"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.45, ease: "easeOut" }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/35 px-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-popup-title"
          >
            <motion.div
              key="resume-popup-card"
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, y: 26, scale: 0.95, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.96, filter: "blur(4px)" }
              }
              transition={{
                duration: prefersReduced ? 0 : 0.62,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 sm:p-8 shadow-2xl"
            >
              {/* Soft ambient pink glow in card corner */}
              <div
                aria-hidden="true"
                className="pointer-events-none -top-20 -right-20 absolute h-48 w-48 rounded-full bg-[#f1204a]/10 blur-3xl"
              />

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close resume popup"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#f1204a]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f1204a]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Curriculum Vitae</span>
                </div>

                <h3
                  id="resume-popup-title"
                  className="text-2xl font-bold tracking-tight text-zinc-900"
                >
                  Download my resume
                </h3>

                <p className="text-sm leading-relaxed text-zinc-600">
                  Grab a copy of my resume for a complete summary of my
                  fullstack engineering experience, technical stack, and key
                  projects—ready to review or share with your team.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <motion.button
                    type="button"
                    onClick={handleDownload}
                    disabled={downloadState === "checking"}
                    whileHover={
                      prefersReduced || downloadState === "checking"
                        ? undefined
                        : { scale: 1.02 }
                    }
                    whileTap={
                      prefersReduced || downloadState === "checking"
                        ? undefined
                        : { scale: 0.98 }
                    }
                    className={cn(
                      "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 cursor-pointer disabled:opacity-70",
                      downloadState === "downloaded"
                        ? "bg-emerald-600 hover:bg-emerald-600"
                        : "bg-[#f1204a] hover:bg-[#e30076]"
                    )}
                  >
                    {downloadState === "downloaded" ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Resume Downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        <span>
                          {downloadState === "checking"
                            ? "Preparing PDF..."
                            : "Download Resume (PDF)"}
                        </span>
                      </>
                    )}
                  </motion.button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 cursor-pointer"
                  >
                    Maybe later
                  </button>
                </div>

                {downloadState === "missing" && (
                  <motion.p
                    initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-medium text-[#f1204a]"
                    role="status"
                  >
                    The resume PDF isn&apos;t uploaded at{" "}
                    <code className="font-mono">/resume.pdf</code> yet—place{" "}
                    <code className="font-mono">resume.pdf</code> inside{" "}
                    <code className="font-mono">public/</code> to enable instant
                    download.
                  </motion.p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
