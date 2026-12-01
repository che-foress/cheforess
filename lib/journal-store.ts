import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import type { Episode, JournalData } from "@/lib/journal-types";
import { DEFAULT_JOURNAL_DATA } from "@/lib/journal-seed";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "journal-episodes.json");

async function readOrInitJournalFile(): Promise<JournalData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<JournalData>;
    return {
      updatedAt: parsed.updatedAt ?? DEFAULT_JOURNAL_DATA.updatedAt,
      episodes: Array.isArray(parsed.episodes)
        ? parsed.episodes
        : DEFAULT_JOURNAL_DATA.episodes,
    };
  } catch (error) {
    const nodeErr = error as NodeJS.ErrnoException;
    if (nodeErr.code === "ENOENT") {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(
        DATA_FILE,
        JSON.stringify(DEFAULT_JOURNAL_DATA, null, 2),
        "utf8"
      );
      return DEFAULT_JOURNAL_DATA;
    }
    throw error;
  }
}

export async function getJournalData(): Promise<JournalData> {
  "use cache";
  cacheTag("journal-episodes");
  cacheLife("max");
  return readOrInitJournalFile();
}

export async function getPublishedEpisodes(): Promise<Episode[]> {
  const data = await getJournalData();
  return [...data.episodes]
    .filter((ep) => ep.published)
    .sort((a, b) => a.episodeNumber - b.episodeNumber);
}

export async function getEpisodeBySlug(slug: string): Promise<Episode | null> {
  const episodes = await getPublishedEpisodes();
  return episodes.find((ep) => ep.slug === slug) ?? null;
}

export async function saveJournalData(nextData: JournalData): Promise<JournalData> {
  const payload: JournalData = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = `${DATA_FILE}.${Date.now()}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(payload, null, 2), "utf8");
  await fs.rename(tempFile, DATA_FILE);
  return payload;
}
