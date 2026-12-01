import type { VideoProvider } from "@/lib/journal-types";

export interface ResolvedVideoSource {
  provider: VideoProvider;
  embedUrl?: string;
  directUrl?: string;
}

export function detectVideoProvider(
  url: string,
  explicit?: VideoProvider
): VideoProvider {
  if (explicit) return explicit;
  const trimmed = url.trim().toLowerCase();
  if (trimmed.includes("youtube.com") || trimmed.includes("youtu.be")) {
    return "youtube";
  }
  if (trimmed.includes("vimeo.com")) {
    return "vimeo";
  }
  return "html5";
}

function extractYouTubeId(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace(/^\//, "").split("/")[0] || null;
    }
    if (url.pathname.startsWith("/embed/")) {
      return url.pathname.replace("/embed/", "").split("/")[0] || null;
    }
    if (url.pathname.startsWith("/shorts/")) {
      return url.pathname.replace("/shorts/", "").split("/")[0] || null;
    }
    return url.searchParams.get("v");
  } catch {
    return null;
  }
}

function extractVimeoId(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl);
    const segments = url.pathname.split("/").filter(Boolean);
    const numeric = [...segments].reverse().find((seg) => /^\d+$/.test(seg));
    return numeric ?? null;
  } catch {
    return null;
  }
}

export function resolveVideoSource(
  videoUrl?: string,
  explicitProvider?: VideoProvider
): ResolvedVideoSource | null {
  const trimmed = videoUrl?.trim();
  if (!trimmed) return null;

  const provider = detectVideoProvider(trimmed, explicitProvider);

  if (provider === "youtube") {
    const id = extractYouTubeId(trimmed);
    if (!id) return null;
    return {
      provider: "youtube",
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`,
    };
  }

  if (provider === "vimeo") {
    const id = extractVimeoId(trimmed);
    if (!id) return null;
    return {
      provider: "vimeo",
      embedUrl: `https://player.vimeo.com/video/${id}?dnt=1`,
    };
  }

  return {
    provider: "html5",
    directUrl: trimmed,
  };
}
