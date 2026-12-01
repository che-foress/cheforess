export type DevLogCategory =
  | "Problem → Solution"
  | "Technical Discoveries"
  | "Build in Public"
  | "Video Explanations"
  | "Lessons & Reflections";

export type DevLogFormat = "article" | "video";

export interface DevLogEntry {
  id: string;
  slug: string;
  number: string;
  format: DevLogFormat;
  category: DevLogCategory;
  title: string;
  summary: string;
  date: string;
  durationOrReadTime: string;
  problem: string;
  solution: string;
  lesson: string;
  videoUrl?: string;
  snippet?: {
    filename: string;
    code: string;
  };
  tags: string[];
  featured: boolean;
  published: boolean;
  order: number;
}

export interface DevLogsData {
  updatedAt: string;
  headline: string;
  subheadline: string;
  entries: DevLogEntry[];
}
