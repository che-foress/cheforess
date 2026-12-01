"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { Episode } from "@/lib/journal-types";
import { resolveVideoSource } from "@/lib/journal-video";
import { cn } from "@/lib/utils";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function JournalVideoPlayer({
  episode,
  active = true,
  className,
}: {
  episode: Episode;
  active?: boolean;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [startedEpisodeId, setStartedEpisodeId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const hasStarted = active && startedEpisodeId === episode.id;

  const resolved = useMemo(
    () => resolveVideoSource(episode.videoUrl, episode.videoProvider),
    [episode.videoUrl, episode.videoProvider]
  );

  // Pause and rewind native video element whenever episode changes or modal closes
  useEffect(() => {
    const vid = videoRef.current;
    return () => {
      if (vid) {
        vid.pause();
        vid.currentTime = 0;
      }
    };
  }, [episode.id, active]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const togglePlay = useCallback(() => {
    if (!resolved) return;
    if (!hasStarted) {
      setStartedEpisodeId(episode.id);
      setCurrentTime(0);
      setDurationSec(0);
      if (resolved.provider === "html5") {
        requestAnimationFrame(() => {
          const vid = videoRef.current;
          if (vid) {
            vid.volume = isMuted ? 0 : volume;
            void vid.play();
          }
        });
      }
      return;
    }

    const vid = videoRef.current;
    if (!vid || resolved.provider !== "html5") return;
    if (vid.paused) {
      void vid.play();
    } else {
      vid.pause();
    }
  }, [resolved, hasStarted, episode.id, isMuted, volume]);

  const toggleMute = useCallback(() => {
    const vid = videoRef.current;
    setIsMuted((prev) => {
      const next = !prev;
      if (vid) vid.muted = next;
      return next;
    });
  }, []);

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    setIsMuted(nextVol === 0);
    if (videoRef.current) {
      videoRef.current.volume = nextVol;
      videoRef.current.muted = nextVol === 0;
    }
  };

  const handleSeek = (nextTime: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const toggleFullscreen = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      void el.requestFullscreen?.();
    } else {
      void document.exitFullscreen?.();
    }
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!resolved || resolved.provider !== "html5") return;
    if (e.key === " " || e.key.toLowerCase() === "k") {
      e.preventDefault();
      togglePlay();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleSeek(Math.min(durationSec, currentTime + 5));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleSeek(Math.max(0, currentTime - 5));
    } else if (e.key.toLowerCase() === "m") {
      e.preventDefault();
      toggleMute();
    } else if (e.key.toLowerCase() === "f") {
      e.preventDefault();
      toggleFullscreen();
    }
  };

  // Missing video URL placeholder state
  if (!resolved) {
    return (
      <div
        className={cn(
          "relative w-full aspect-video overflow-hidden rounded-2xl border border-zinc-200 bg-white",
          className
        )}
      >
        <Image
          src={episode.thumbnail || "/case-studies/virgin-voyages.png"}
          alt={episode.title}
          fill
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover opacity-85 blur-md scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/65 via-white/30 to-white/20" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-white/85 backdrop-blur-md px-5 py-2.5 shadow-xs">
            <Film className="w-4 h-4 text-[#f1204a]" />
            <span className="font-mono text-xs font-semibold text-zinc-900">
              Video Coming Soon
            </span>
          </div>
        </div>
      </div>
    );
  }

  const progressPercent =
    durationSec > 0 ? Math.min(100, (currentTime / durationSec) * 100) : 0;

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`Video player for ${episode.title}`}
      className={cn(
        "group relative w-full aspect-video overflow-hidden rounded-2xl border border-zinc-800/90 bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a]",
        className
      )}
    >
      {/* Initial Poster State (prevents downloading video/iframe before explicit click) */}
      {!hasStarted && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={`Play ${episode.title}`}
          className="relative flex h-full w-full items-center justify-center cursor-pointer"
        >
          <Image
            src={episode.thumbnail || "/case-studies/virgin-voyages.png"}
            alt={episode.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1000px"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />
          <div className="relative z-10 flex flex-col items-center gap-3">
            <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#f1204a] text-white shadow-[0_12px_40px_rgba(241,32,74,0.45)] transition-transform duration-300 group-hover:scale-105">
              <Play className="w-7 h-7 fill-current ml-1" />
            </span>
            <span className="rounded-full bg-black/75 backdrop-blur-md border border-white/10 px-3.5 py-1 text-[11px] font-mono text-zinc-200">
              Watch Episode · {episode.duration}
            </span>
          </div>
        </button>
      )}

      {/* Embedded Player (YouTube / Vimeo) */}
      {hasStarted && resolved.provider !== "html5" && resolved.embedUrl && (
        <iframe
          src={`${resolved.embedUrl}&autoplay=1`}
          title={episode.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          className="h-full w-full border-0"
        />
      )}

      {/* Native HTML5 Video Player with Accessible Custom Controls */}
      {hasStarted && resolved.provider === "html5" && resolved.directUrl && (
        <>
          <video
            ref={videoRef}
            src={resolved.directUrl}
            poster={episode.thumbnail}
            preload="metadata"
            playsInline
            onClick={togglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onTimeUpdate={() => {
              if (videoRef.current) {
                setCurrentTime(videoRef.current.currentTime);
              }
            }}
            onLoadedMetadata={() => {
              if (videoRef.current) {
                setDurationSec(videoRef.current.duration);
              }
            }}
            className="h-full w-full object-contain bg-black cursor-pointer"
          />

          {/* Bottom Control Bar */}
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pt-8 pb-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 transition-opacity duration-300">
            {/* Seek Bar */}
            <div className="relative mb-2.5 flex items-center">
              <div className="relative h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="h-full bg-[#f1204a]"
                />
              </div>
              <input
                type="range"
                aria-label="Seek video progress"
                min={0}
                max={durationSec || 0}
                step={0.1}
                value={currentTime}
                onChange={(e) => handleSeek(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between gap-3 text-white">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#f1204a] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" />
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    className="text-zinc-300 hover:text-white cursor-pointer"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    aria-label="Volume"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => handleVolumeChange(Number(e.target.value))}
                    className="w-16 sm:w-20 accent-[#f1204a] cursor-pointer"
                  />
                </div>

                <span className="font-mono text-[11px] text-zinc-300 tabular-nums">
                  {formatTime(currentTime)} /{" "}
                  {durationSec > 0 ? formatTime(durationSec) : episode.duration}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
