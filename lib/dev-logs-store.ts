import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import type { DevLogsData } from "@/lib/dev-logs-types";
import { DEFAULT_DEV_LOGS_DATA } from "@/lib/dev-logs-seed";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "dev-logs.json");

async function readOrInitDevLogsFile(): Promise<DevLogsData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<DevLogsData>;
    return {
      updatedAt: parsed.updatedAt ?? DEFAULT_DEV_LOGS_DATA.updatedAt,
      headline: parsed.headline ?? DEFAULT_DEV_LOGS_DATA.headline,
      subheadline: parsed.subheadline ?? DEFAULT_DEV_LOGS_DATA.subheadline,
      entries: Array.isArray(parsed.entries)
        ? parsed.entries
        : DEFAULT_DEV_LOGS_DATA.entries,
    };
  } catch (error) {
    const nodeErr = error as NodeJS.ErrnoException;
    if (nodeErr.code === "ENOENT") {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(
        DATA_FILE,
        JSON.stringify(DEFAULT_DEV_LOGS_DATA, null, 2),
        "utf8"
      );
      return DEFAULT_DEV_LOGS_DATA;
    }
    throw error;
  }
}

export async function getDevLogsData(): Promise<DevLogsData> {
  "use cache";
  cacheTag("dev-logs");
  cacheLife("max");
  return readOrInitDevLogsFile();
}

export async function getPublishedDevLogsData(): Promise<DevLogsData> {
  const data = await getDevLogsData();
  return {
    ...data,
    entries: [...data.entries]
      .filter((entry) => entry.published)
      .sort((a, b) => a.order - b.order),
  };
}

export async function saveDevLogsData(nextData: DevLogsData): Promise<DevLogsData> {
  const payload: DevLogsData = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = `${DATA_FILE}.${Date.now()}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(payload, null, 2), "utf8");
  await fs.rename(tempFile, DATA_FILE);
  return payload;
}
