"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  X,
} from "lucide-react";
import type { Episode } from "@/lib/journal-types";
import { JournalVideoPlayer } from "@/components/journal/journal-video-player";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CinematicEpisodeModal({
  episode,
  episodes,
  isOpen,
  onClose,
  onSelectEpisode,
  triggerRef,
}: {
  episode: Episode | null;
  episodes: Episode[];
  isOpen: boolean;
  onClose: () => void;
  onSelectEpisode: (ep: Episode) => void;
  triggerRef: React.RefObject<HTMLElement | null>;
}) {
  const prefersReduced = useReducedMotion();
  const lenis = useLenis();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Lock background scroll (including Lenis smooth scroll) and restore focus on close
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    lenis?.stop();

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const triggerEl = triggerRef.current;

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      lenis?.start();
      triggerEl?.focus?.();
    };
  }, [isOpen, lenis, triggerRef]);

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const currentIdx = episode
    ? episodes.findIndex((item) => item.id === episode.id)
    : -1;
  const prevEpisode = currentIdx > 0 ? episodes[currentIdx - 1] : null;
  const nextEpisode =
    currentIdx >= 0 && currentIdx < episodes.length - 1
      ? episodes[currentIdx + 1]
      : null;

  return (
    <AnimatePresence>
      {isOpen && episode && (
        <motion.div
          key="journal-modal-backdrop"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          onClick={onClose}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/45 backdrop-blur-sm p-3 sm:p-6 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cinematic-modal-title"
        >
          <motion.div
            key="journal-modal-dialog"
            data-lenis-prevent
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.95, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-2xl sm:rounded-3xl border border-zinc-200 bg-white text-zinc-950 shadow-[0_24px_70px_rgba(0,0,0,0.18)]"
          >
            {/* Top Bar: Episode Meta + Close Button */}
            <div className="flex items-start justify-between gap-4 border-b border-zinc-100 px-5 sm:px-8 pt-5 sm:pt-7 pb-4">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT_EXPO }}
                className="flex flex-wrap items-center gap-2.5 text-xs"
              >
                <span className="rounded-full bg-[#f1204a] px-3 py-0.5 font-mono text-[11px] font-semibold text-white">
                  Episode {String(episode.episodeNumber).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-0.5 text-[11px] font-medium text-zinc-800">
                  {episode.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{episode.publishedAt}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <span>{episode.duration}</span>
                </span>
              </motion.div>

              <motion.button
                ref={closeBtnRef}
                type="button"
                initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.15 }}
                onClick={onClose}
                aria-label="Close episode modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 hover:border-[#f1204a] hover:bg-[#f1204a] hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a]"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Body */}
            <div className="px-5 sm:px-8 py-5 sm:py-7 space-y-6">
              {/* Video Player Fade-in */}
              <motion.div
                key={`player-${episode.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
              >
                <JournalVideoPlayer episode={episode} active={isOpen} />
              </motion.div>

              {/* Title + Description + View Details CTA */}
              <motion.div
                key={`meta-${episode.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT_EXPO }}
                className="flex flex-col lg:flex-row lg:items-start justify-between gap-5"
              >
                <div className="max-w-3xl">
                  <h2
                    id="cinematic-modal-title"
                    className="font-display text-lg sm:text-2xl font-bold tracking-tight text-zinc-950 leading-snug"
                  >
                    {episode.title}
                  </h2>
                  <p className="mt-2.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {episode.description}
                  </p>
                </div>

                <Link
                  href={`/journal/${episode.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#f1204a] transition-colors shrink-0"
                >
                  <span>View Episode Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>

              {/* Previous / Next Episode Navigation */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-5 border-t border-zinc-100">
                {prevEpisode ? (
                  <button
                    type="button"
                    onClick={() => onSelectEpisode(prevEpisode)}
                    className="group flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 hover:border-[#f1204a]/45 hover:bg-white px-4 py-2.5 text-left transition-colors cursor-pointer sm:max-w-[48%]"
                  >
                    <ArrowLeft className="w-4 h-4 shrink-0 text-zinc-400 group-hover:text-[#f1204a] group-hover:-translate-x-0.5 transition-all" />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Previous · Ep {String(prevEpisode.episodeNumber).padStart(2, "0")}
                      </span>
                      <span className="block text-xs font-semibold text-zinc-900 truncate">
                        {prevEpisode.title}
                      </span>
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {nextEpisode ? (
                  <button
                    type="button"
                    onClick={() => onSelectEpisode(nextEpisode)}
                    className="group flex items-center justify-end gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 hover:border-[#f1204a]/45 hover:bg-white px-4 py-2.5 text-right transition-colors cursor-pointer sm:max-w-[48%] sm:ml-auto"
                  >
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Next · Ep {String(nextEpisode.episodeNumber).padStart(2, "0")}
                      </span>
                      <span className="block text-xs font-semibold text-zinc-900 truncate">
                        {nextEpisode.title}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0 text-zinc-400 group-hover:text-[#f1204a] group-hover:translate-x-0.5 transition-all" />
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
