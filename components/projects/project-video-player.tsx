"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  FileText,
  Film,
  ListVideo,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { ProjectCaseStudy, ProjectChapter } from "@/lib/projects-types";
import { resolveVideoSource } from "@/lib/journal-video";
import { cn } from "@/lib/utils";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function ProjectVideoSection({ project }: { project: ProjectCaseStudy }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [durationSec, setDurationSec] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeChapterSeconds, setActiveChapterSeconds] = useState<number | null>(
    null
  );
  const [pendingStartSeconds, setPendingStartSeconds] = useState<number | null>(
    null
  );

  const resolved = useMemo(
    () => resolveVideoSource(project.videoUrl, project.videoProvider),
    [project.videoUrl, project.videoProvider]
  );

  useEffect(() => {
    const vid = videoRef.current;
    return () => {
      if (vid) {
        vid.pause();
        vid.currentTime = 0;
      }
    };
  }, [project.slug]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const seekEmbedPlayer = useCallback(
    (seconds: number) => {
      const iframe = iframeRef.current;
      if (!iframe?.contentWindow || !resolved) return;

      if (resolved.provider === "youtube") {
        iframe.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: "seekTo",
            args: [seconds, true],
          }),
          "*"
        );
        iframe.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: "playVideo",
            args: [],
          }),
          "*"
        );
      } else if (resolved.provider === "vimeo") {
        iframe.contentWindow.postMessage(
          JSON.stringify({
            method: "setCurrentTime",
            value: seconds,
          }),
          "*"
        );
        iframe.contentWindow.postMessage(
          JSON.stringify({
            method: "play",
          }),
          "*"
        );
      }
    },
    [resolved]
  );

  const seekToSeconds = useCallback(
    (seconds: number) => {
      if (!resolved) return;
      setActiveChapterSeconds(seconds);

      if (!hasStarted) {
        setPendingStartSeconds(seconds);
        setHasStarted(true);
        setCurrentTime(seconds);
        if (resolved.provider === "html5") {
          requestAnimationFrame(() => {
            const vid = videoRef.current;
            if (vid) {
              vid.volume = isMuted ? 0 : volume;
              vid.currentTime = seconds;
              void vid.play();
            }
          });
        }
        return;
      }

      if (resolved.provider === "html5" && videoRef.current) {
        videoRef.current.currentTime = seconds;
        setCurrentTime(seconds);
        if (videoRef.current.paused) {
          void videoRef.current.play();
        }
      } else {
        seekEmbedPlayer(seconds);
      }
    },
    [resolved, hasStarted, isMuted, volume, seekEmbedPlayer]
  );

  const togglePlay = useCallback(() => {
    if (!resolved) return;
    if (!hasStarted) {
      setHasStarted(true);
      setCurrentTime(0);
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
  }, [resolved, hasStarted, isMuted, volume]);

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

  const chapters: ProjectChapter[] = useMemo(
    () => project.chapters ?? [],
    [project.chapters]
  );
  const hasChapters = chapters.length > 0;
  const hasTranscript = Boolean(project.transcript?.trim());

  // Derive active chapter from HTML5 playback progress when available
  const derivedChapterSeconds = useMemo(() => {
    if (!hasChapters) return null;
    if (resolved?.provider === "html5" && hasStarted) {
      const passed = [...chapters]
        .reverse()
        .find((ch) => currentTime >= ch.seconds);
      return passed?.seconds ?? chapters[0].seconds;
    }
    return activeChapterSeconds;
  }, [hasChapters, chapters, resolved, hasStarted, currentTime, activeChapterSeconds]);

  const progressPercent =
    durationSec > 0 ? Math.min(100, (currentTime / durationSec) * 100) : 0;

  const embedSrcWithParams = useMemo(() => {
    if (!resolved?.embedUrl) return null;
    const sep = resolved.embedUrl.includes("?") ? "&" : "?";
    const startSuffix =
      pendingStartSeconds && resolved.provider === "youtube"
        ? `&start=${Math.floor(pendingStartSeconds)}`
        : "";
    if (resolved.provider === "youtube") {
      return `${resolved.embedUrl}${sep}autoplay=1&enablejsapi=1${startSuffix}`;
    }
    if (resolved.provider === "vimeo") {
      const hash =
        pendingStartSeconds && pendingStartSeconds > 0
          ? `#t=${Math.floor(pendingStartSeconds)}s`
          : "";
      return `${resolved.embedUrl}${sep}autoplay=1${hash}`;
    }
    return resolved.embedUrl;
  }, [resolved, pendingStartSeconds]);

  return (
    <div className="space-y-6">
      <div
        className={cn(
          "grid grid-cols-1 gap-6 items-start",
          hasChapters ? "lg:grid-cols-12" : ""
        )}
      >
        {/* Main Player / Coming Soon Placeholder */}
        <div className={hasChapters ? "lg:col-span-8" : "w-full"}>
          {!resolved ? (
            <div className="relative w-full aspect-video overflow-hidden rounded-2xl border border-zinc-200 bg-white">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover opacity-80 blur-md scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/75 via-white/40 to-white/25" />
              <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/90 bg-white/90 backdrop-blur-md px-5 py-2.5 shadow-xs">
                  <Film className="h-4 w-4 text-[#f1204a]" />
                  <span className="font-mono text-xs font-semibold text-zinc-900">
                    Walkthrough Video Coming Soon
                  </span>
                </div>
                <p className="mt-3 max-w-md text-xs text-zinc-700 leading-relaxed">
                  {project.videoIntro ||
                    "A recorded technical walkthrough for this project has not been published yet."}
                </p>
              </div>
            </div>
          ) : (
            <div
              ref={containerRef}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              aria-label={`Project walkthrough video player for ${project.title}`}
              className="group relative w-full aspect-video overflow-hidden rounded-2xl border border-zinc-200 bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1204a]"
            >
              {!hasStarted && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={`Play walkthrough for ${project.title}`}
                  className="relative flex h-full w-full items-center justify-center cursor-pointer"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/15" />
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#f1204a] text-white shadow-[0_12px_40px_rgba(241,32,74,0.45)] transition-transform duration-300 group-hover:scale-105">
                      <Play className="h-7 w-7 fill-current ml-1" />
                    </span>
                    <span className="rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-3.5 py-1 text-[11px] font-mono text-zinc-100">
                      Watch Walkthrough
                      {project.videoDuration ? ` · ${project.videoDuration}` : ""}
                    </span>
                  </div>
                </button>
              )}

              {hasStarted && resolved.provider !== "html5" && embedSrcWithParams && (
                <iframe
                  ref={iframeRef}
                  src={embedSrcWithParams}
                  title={`${project.title} Walkthrough`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}

              {hasStarted && resolved.provider === "html5" && resolved.directUrl && (
                <>
                  <video
                    ref={videoRef}
                    src={resolved.directUrl}
                    poster={project.image}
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
                        if (pendingStartSeconds !== null) {
                          videoRef.current.currentTime = pendingStartSeconds;
                          setPendingStartSeconds(null);
                        }
                      }
                    }}
                    className="h-full w-full object-contain bg-black cursor-pointer"
                  />

                  <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-4 pt-8 pb-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100 transition-opacity duration-300">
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
                        className="absolute inset-0 h-full w-full opacity-0 cursor-pointer"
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
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4 ml-0.5" />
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
                              <VolumeX className="h-4 w-4" />
                            ) : (
                              <Volume2 className="h-4 w-4" />
                            )}
                          </button>
                          <input
                            type="range"
                            aria-label="Volume"
                            min={0}
                            max={1}
                            step={0.05}
                            value={isMuted ? 0 : volume}
                            onChange={(e) =>
                              handleVolumeChange(Number(e.target.value))
                            }
                            className="w-16 sm:w-20 accent-[#f1204a] cursor-pointer"
                          />
                        </div>

                        <span className="font-mono text-[11px] text-zinc-300 tabular-nums">
                          {formatTime(currentTime)}
                          {durationSec > 0
                            ? ` / ${formatTime(durationSec)}`
                            : project.videoDuration
                              ? ` / ${project.videoDuration}`
                              : ""}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={toggleFullscreen}
                        aria-label={
                          isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                      >
                        {isFullscreen ? (
                          <Minimize2 className="h-4 w-4" />
                        ) : (
                          <Maximize2 className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Project Chapters List */}
        {hasChapters && (
          <div className="lg:col-span-4 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-5">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-zinc-800">
                <ListVideo className="h-4 w-4 text-[#f1204a]" />
                <span>Project Chapters</span>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">
                {chapters.length} topics
              </span>
            </div>

            <div className="space-y-1.5">
              {chapters.map((chapter) => {
                const isActive = derivedChapterSeconds === chapter.seconds;
                const isDisabled = !resolved;

                return (
                  <button
                    key={`${chapter.timestamp}-${chapter.title}`}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => seekToSeconds(chapter.seconds)}
                    className={cn(
                      "w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                      isDisabled
                        ? "opacity-70 cursor-default bg-white/60"
                        : "cursor-pointer",
                      !isDisabled && isActive
                        ? "bg-white border border-[#f1204a]/40 shadow-2xs"
                        : !isDisabled
                          ? "hover:bg-white border border-transparent"
                          : "border border-transparent"
                    )}
                  >
                    <span
                      className={cn(
                        "shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums",
                        isActive && !isDisabled
                          ? "bg-[#f1204a] text-white"
                          : "bg-zinc-200/80 text-zinc-700"
                      )}
                    >
                      {chapter.timestamp}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-medium leading-snug",
                        isActive && !isDisabled
                          ? "text-zinc-950 font-semibold"
                          : "text-zinc-700"
                      )}
                    >
                      {chapter.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {!resolved && (
              <p className="mt-4 text-[11px] leading-relaxed text-zinc-500">
                Interactive chapter seeking activates automatically once the
                walkthrough video URL is published.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Optional Transcript */}
      {hasTranscript && (
        <div className="rounded-2xl border border-zinc-200/80 bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-zinc-700 mb-3">
            <FileText className="h-4 w-4 text-[#f1204a]" />
            <span>Walkthrough Transcript</span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-600 whitespace-pre-line">
            {project.transcript}
          </p>
        </div>
      )}
    </div>
  );
}
