"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Play, ChevronDown } from "lucide-react";
import { DEFAULT_EPISODES } from "@/lib/journal-seed";
import { JOURNAL_CATEGORIES, type Episode } from "@/lib/journal-types";
import { CinematicEpisodeModal } from "@/components/journal/cinematic-episode-modal";
import { cn } from "@/lib/utils";

export { JOURNAL_CATEGORIES };

export function CaseStudiesSection() {
  const [episodes, setEpisodes] = useState<Episode[]>(DEFAULT_EPISODES);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAllBottom, setShowAllBottom] = useState(false);
  const [activeEpisode, setActiveEpisode] = useState<Episode | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/journal?published=true")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { ok?: boolean; episodes?: Episode[] } | null) => {
        if (!cancelled && json?.ok && Array.isArray(json.episodes)) {
          setEpisodes(json.episodes);
        }
      })
      .catch(() => {
        // Keep seeded episodes if fetch is unavailable
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const { featured, secondary, featuredBottom } = useMemo(() => {
    const feat =
      episodes.find((ep) => ep.placement === "featured") ?? episodes[0] ?? null;
    const sec = episodes.filter(
      (ep) => ep.id !== feat?.id && ep.placement === "secondary"
    );
    const bot = episodes.filter(
      (ep) => ep.id !== feat?.id && ep.placement === "reflection"
    );
    return { featured: feat, secondary: sec, featuredBottom: bot };
  }, [episodes]);

  const visibleBottom = showAllBottom
    ? featuredBottom
    : featuredBottom.slice(0, 5);

  const toggleCategory = (cat: string) => {
    setSelectedCategory((prev) => (prev === cat ? null : cat));
  };

  const openEpisode = (
    ep: Episode,
    triggerEl: HTMLElement | null
  ) => {
    triggerRef.current = triggerEl;
    setActiveEpisode(ep);
  };

  const handleCardKeyDown = (
    e: React.KeyboardEvent<HTMLElement>,
    ep: Episode
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEpisode(ep, e.currentTarget);
    }
  };

  if (!featured) return null;

  return (
    <>
      <section
        id="beyond-the-code"
        className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 mt-20 sm:mt-28 md:mt-32 lg:mt-36 pb-24 sm:pb-36 scroll-mt-24"
      >
        {/* =========================================================================
            SECTION HEADER: BEYOND THE CODE
            ========================================================================= */}
        <div className="flex flex-col items-start max-w-3xl mb-12 sm:mb-16 lg:mb-20">
          {/* Identity Badge */}
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-zinc-100/90 border border-zinc-200/80 text-zinc-900 text-xs font-semibold tracking-wider uppercase mb-5 shadow-2xs">
            Beyond the Code
          </div>

          {/* Main Heading */}
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-extrabold tracking-tight text-zinc-950 leading-[1.15]">
            More than code.
            <br />
            <span className="text-[#f1204a]">A mind in motion.</span>
          </h2>

          {/* Description */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
            &ldquo;Technology, experiences, ideas and everything in between. A
            collection of conversations, personal reflections and lessons from my
            journey through software development and beyond.&rdquo;
          </p>

          {/* Six Category Pills */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-2">
            {JOURNAL_CATEGORIES.map((cat, idx) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer",
                    isSelected
                      ? "bg-zinc-950 text-white shadow-xs"
                      : "bg-zinc-100/90 hover:bg-zinc-200/90 text-zinc-700"
                  )}
                >
                  <span className="text-[10px] font-mono text-zinc-400">
                    0{idx + 1}.
                  </span>
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            2-COLUMN SHOWCASE: Left Featured Sticky Video + Right Scrolling Episodes
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 w-full items-start">
          {/* LEFT COLUMN: Sticky Flagship Video */}
          <div className="lg:col-span-7 lg:sticky lg:top-24 xl:top-28 lg:self-start">
            <article
              role="button"
              tabIndex={0}
              aria-label={`Watch Episode ${String(featured.episodeNumber).padStart(2, "0")}: ${featured.title}`}
              onClick={(e) => openEpisode(featured, e.currentTarget)}
              onKeyDown={(e) => handleCardKeyDown(e, featured)}
              className={cn(
                "flex flex-col group cursor-pointer transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a] rounded-3xl",
                selectedCategory && selectedCategory !== featured.category
                  ? "opacity-40 hover:opacity-90"
                  : "opacity-100"
              )}
            >
              {/* Thumbnail Box with Play Icon Overlay */}
              <div className="relative w-full aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden bg-zinc-100 shadow-xs group-hover:shadow-lg transition-all duration-300">
                <Image
                  src={featured.thumbnail}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
                  priority
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/90 group-hover:bg-[#f1204a] text-zinc-900 group-hover:text-white backdrop-blur-md flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-3.5 right-3.5 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-xs text-white text-xs font-mono font-medium">
                  {featured.duration}
                </div>
              </div>

              {/* Content Details */}
              <div className="mt-4 sm:mt-5 flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-[13px] font-medium text-zinc-500">
                    {featured.publishedAt}
                  </span>
                  <span className="text-zinc-300">•</span>
                  <span className="text-xs font-semibold text-zinc-600">
                    Episode {String(featured.episodeNumber).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-1.5 text-base sm:text-lg lg:text-[18px] font-bold font-display tracking-tight text-zinc-950 group-hover:text-[#f1204a] transition-colors duration-300">
                  {featured.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-2xl">
                  {featured.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold bg-[#f1204a] text-white shadow-2xs">
                    {featured.category}
                  </span>
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-medium bg-zinc-100 group-hover:bg-zinc-200 text-zinc-700 transition-colors">
                    Watch Episode
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* RIGHT COLUMN: Scrolling Secondary Episodes */}
          <div className="lg:col-span-5 flex flex-col gap-12 sm:gap-14 lg:gap-16 pb-4">
            {secondary.map((item) => (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`Watch Episode ${String(item.episodeNumber).padStart(2, "0")}: ${item.title}`}
                onClick={(e) => openEpisode(item, e.currentTarget)}
                onKeyDown={(e) => handleCardKeyDown(e, item)}
                className={cn(
                  "flex flex-col group cursor-pointer transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a] rounded-3xl",
                  selectedCategory && selectedCategory !== item.category
                    ? "opacity-40 hover:opacity-90"
                    : "opacity-100"
                )}
              >
                <div className="relative w-full aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden bg-zinc-100 shadow-xs group-hover:shadow-lg transition-all duration-300">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 group-hover:bg-[#f1204a] text-zinc-900 group-hover:text-white backdrop-blur-md flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-xs text-white text-[11px] font-mono font-medium">
                    {item.duration}
                  </div>
                </div>

                <div className="mt-3.5 sm:mt-4 flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-[13px] font-medium text-zinc-500">
                      {item.publishedAt}
                    </span>
                    <span className="text-zinc-300">•</span>
                    <span className="text-xs font-semibold text-zinc-600">
                      Episode {String(item.episodeNumber).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-1 text-sm sm:text-[15px] lg:text-base font-bold font-display tracking-tight text-zinc-950 group-hover:text-[#f1204a] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold bg-[#f1204a] text-white shadow-2xs">
                      {item.category}
                    </span>
                    <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium bg-zinc-100 group-hover:bg-zinc-200 text-zinc-700 transition-colors">
                      Watch Episode
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* =========================================================================
            COMPLEMENTARY VIDEO REFLECTIONS
            ========================================================================= */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 md:gap-5 lg:gap-5 xl:gap-6 mt-6 sm:mt-8 lg:mt-10">
          {visibleBottom.map((item) => (
            <article
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={`Watch Episode ${String(item.episodeNumber).padStart(2, "0")}: ${item.title}`}
              onClick={(e) => openEpisode(item, e.currentTarget)}
              onKeyDown={(e) => handleCardKeyDown(e, item)}
              className={cn(
                "flex flex-col group cursor-pointer transition-opacity duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a] rounded-2xl",
                selectedCategory && selectedCategory !== item.category
                  ? "opacity-40 hover:opacity-90"
                  : "opacity-100"
              )}
            >
              <div className="relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-zinc-100 shadow-xs group-hover:shadow-lg transition-all duration-300">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 group-hover:bg-[#f1204a] text-zinc-900 group-hover:text-white backdrop-blur-md flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-110">
                    <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 backdrop-blur-xs text-white text-[10px] font-mono font-medium">
                  {item.duration}
                </div>
              </div>

              <div className="mt-3 sm:mt-3.5 flex flex-col">
                <span className="text-[11px] sm:text-xs font-medium text-zinc-500">
                  {item.publishedAt}
                </span>

                <h3 className="mt-1 text-xs sm:text-[13px] font-bold font-display tracking-tight text-zinc-950 group-hover:text-[#f1204a] transition-colors duration-200 line-clamp-1">
                  {item.title}
                </h3>

                <p className="mt-1 text-[11px] sm:text-xs text-zinc-600 leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-semibold bg-[#f1204a] text-white shadow-2xs">
                    {item.category}
                  </span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-medium bg-zinc-100 group-hover:bg-zinc-200 text-zinc-700 transition-colors">
                    Watch Episode
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Show More / Show Less Button */}
        <div className="mt-6 sm:mt-8 flex justify-end w-full">
          <button
            type="button"
            onClick={() => setShowAllBottom((prev) => !prev)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-100 hover:bg-zinc-200/90 text-zinc-900 text-xs sm:text-sm font-semibold transition-all duration-200 shadow-2xs hover:shadow-xs group cursor-pointer"
          >
            <span>{showAllBottom ? "Show less" : "Show more"}</span>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-zinc-500 group-hover:text-zinc-900 transition-transform duration-300",
                showAllBottom && "rotate-180"
              )}
            />
          </button>
        </div>
      </section>

      {/* Cinematic Video Modal */}
      <CinematicEpisodeModal
        episode={activeEpisode}
        episodes={episodes}
        isOpen={Boolean(activeEpisode)}
        onClose={() => setActiveEpisode(null)}
        onSelectEpisode={(ep) => setActiveEpisode(ep)}
        triggerRef={triggerRef}
      />
    </>
  );
}
