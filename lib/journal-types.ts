export type VideoProvider = "html5" | "youtube" | "vimeo";

export type EpisodePlacement = "featured" | "secondary" | "reflection";

export const JOURNAL_CATEGORIES = [
  "My Journey",
  "Tech Conversations",
  "Automation & AI",
  "Developer Thoughts",
  "Learning & Experimenting",
  "Future Plans & Ambitions",
] as const;

export type JournalCategory = (typeof JOURNAL_CATEGORIES)[number];

export interface Episode {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  videoProvider?: VideoProvider;
  duration: string;
  category: string;
  episodeNumber: number;
  publishedAt: string;
  placement: EpisodePlacement;
  transcript?: string;
  discussionPoints?: string[];
  technologies?: string[];
  published: boolean;
}

export interface JournalData {
  updatedAt: string;
  episodes: Episode[];
}
