"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  FileText,
  ListChecks,
  Play,
  Tag,
} from "lucide-react";
import type { Episode } from "@/lib/journal-types";
import { JournalVideoPlayer } from "@/components/journal/journal-video-player";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function EpisodeDetailView({
  episode,
  prevEpisode,
  nextEpisode,
  relatedEpisodes,
}: {
  episode: Episode;
  prevEpisode: Episode | null;
  nextEpisode: Episode | null;
  relatedEpisodes: Episode[];
}) {
  const prefersReduced = useReducedMotion();

  const hasDiscussionPoints =
    Array.isArray(episode.discussionPoints) &&
    episode.discussionPoints.length > 0;
  const hasTechnologies =
    Array.isArray(episode.technologies) && episode.technologies.length > 0;
  const hasTranscript = Boolean(episode.transcript && episode.transcript.trim());

  return (
    <main className="relative bg-white pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Return Navigation */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mb-8"
        >
          <Link
            href="/#beyond-the-code"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 hover:border-[#f1204a]/50 hover:text-[#f1204a] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Video Journal</span>
          </Link>
        </motion.div>

        {/* A. Episode Header */}
        <motion.header
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
          className="max-w-4xl"
        >
          <div className="flex flex-wrap items-center gap-2.5 text-xs mb-4">
            <span className="rounded-full bg-[#f1204a] px-3 py-1 font-mono text-[11px] font-semibold text-white">
              Episode {String(episode.episodeNumber).padStart(2, "0")}
            </span>
            <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-[11px] font-semibold text-zinc-800">
              {episode.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
              <Calendar className="w-3.5 h-3.5 text-zinc-400" />
              <span>{episode.publishedAt}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
              <Clock className="w-3.5 h-3.5 text-zinc-400" />
              <span>{episode.duration}</span>
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-[-0.03em] text-zinc-950 leading-[1.12]">
            {episode.title}
          </h1>

          {episode.subtitle && (
            <p className="mt-2.5 text-sm sm:text-base font-medium text-zinc-800">
              {episode.subtitle}
            </p>
          )}

          <p className="mt-4 text-sm sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
            {episode.description}
          </p>
        </motion.header>

        {/* B. Main Video Player */}
        <motion.section
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14, ease: EASE_OUT_EXPO }}
          aria-label="Episode video player"
          className="mt-8 sm:mt-10"
        >
          <JournalVideoPlayer episode={episode} active />
        </motion.section>

        {/* C. Optional Episode Content (Hidden when unavailable) */}
        {(hasDiscussionPoints || hasTechnologies || hasTranscript) && (
          <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-8">
              {hasDiscussionPoints && (
                <div className="rounded-2xl border border-zinc-200/80 bg-zinc-50/60 p-6">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-zinc-700 mb-4">
                    <ListChecks className="w-4 h-4 text-[#f1204a]" />
                    <span>Key Discussion Points</span>
                  </div>
                  <ul className="space-y-3">
                    {episode.discussionPoints!.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm text-zinc-700 leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f1204a]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {hasTranscript && (
                <div className="rounded-2xl border border-zinc-200/80 bg-white p-6">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-zinc-700 mb-4">
                    <FileText className="w-4 h-4 text-[#f1204a]" />
                    <span>Transcript</span>
                  </div>
                  <div className="text-sm text-zinc-600 leading-relaxed whitespace-pre-line">
                    {episode.transcript}
                  </div>
                </div>
              )}
            </div>

            {hasTechnologies && (
              <aside className="lg:col-span-4 rounded-2xl border border-zinc-200/80 bg-white p-6">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-zinc-700 mb-4">
                  <Tag className="w-4 h-4 text-[#f1204a]" />
                  <span>Topics &amp; Technologies</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {episode.technologies!.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </aside>
            )}
          </section>
        )}

        {/* D. Previous / Next Episode Navigation */}
        {(prevEpisode || nextEpisode) && (
          <nav
            aria-label="Episode navigation"
            className="mt-14 pt-8 border-t border-zinc-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {prevEpisode ? (
              <Link
                href={`/journal/${prevEpisode.slug}`}
                className="group flex items-center gap-3 rounded-2xl border border-zinc-200/90 bg-white hover:border-[#f1204a]/45 p-4 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0 text-zinc-400 group-hover:text-[#f1204a] group-hover:-translate-x-0.5 transition-all" />
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Previous · Ep {String(prevEpisode.episodeNumber).padStart(2, "0")}
                  </span>
                  <span className="block text-sm font-bold text-zinc-950 truncate group-hover:text-[#f1204a] transition-colors">
                    {prevEpisode.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextEpisode ? (
              <Link
                href={`/journal/${nextEpisode.slug}`}
                className="group flex items-center justify-end gap-3 rounded-2xl border border-zinc-200/90 bg-white hover:border-[#f1204a]/45 p-4 text-right transition-colors"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Next · Ep {String(nextEpisode.episodeNumber).padStart(2, "0")}
                  </span>
                  <span className="block text-sm font-bold text-zinc-950 truncate group-hover:text-[#f1204a] transition-colors">
                    {nextEpisode.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 text-zinc-400 group-hover:text-[#f1204a] group-hover:translate-x-0.5 transition-all" />
              </Link>
            ) : (
              <div />
            )}
          </nav>
        )}

        {/* Related Episodes */}
        {relatedEpisodes.length > 0 && (
          <section className="mt-14 pt-10 border-t border-zinc-100">
            <h2 className="font-display text-lg sm:text-xl font-bold text-zinc-950 mb-6">
              Related Episodes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedEpisodes.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/journal/${rel.slug}`}
                  className="group flex flex-col"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-100">
                    <Image
                      src={rel.thumbnail || "/case-studies/virgin-voyages.png"}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-zinc-900 group-hover:bg-[#f1204a] group-hover:text-white transition-colors">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                    </div>
                    <span className="absolute bottom-2.5 right-2.5 rounded bg-black/75 px-2 py-0.5 font-mono text-[10px] text-white">
                      {rel.duration}
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className="font-mono text-[10px] text-zinc-500">
                      Episode {String(rel.episodeNumber).padStart(2, "0")} ·{" "}
                      {rel.category}
                    </span>
                    <h3 className="mt-1 font-display text-sm font-bold text-zinc-950 group-hover:text-[#f1204a] transition-colors line-clamp-2">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
