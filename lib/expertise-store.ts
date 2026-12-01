import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import type { ExpertiseData } from "@/lib/expertise-types";
import { DEFAULT_EXPERTISE_DATA } from "@/lib/expertise-seed";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "expertise.json");

async function readOrInitExpertiseFile(): Promise<ExpertiseData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<ExpertiseData>;
    return {
      updatedAt: parsed.updatedAt ?? DEFAULT_EXPERTISE_DATA.updatedAt,
      sections:
        Array.isArray(parsed.sections) && parsed.sections.length > 0
          ? parsed.sections
          : DEFAULT_EXPERTISE_DATA.sections,
      expertiseCategories: Array.isArray(parsed.expertiseCategories)
        ? parsed.expertiseCategories
        : DEFAULT_EXPERTISE_DATA.expertiseCategories,
      techCategories: Array.isArray(parsed.techCategories)
        ? parsed.techCategories
        : DEFAULT_EXPERTISE_DATA.techCategories,
      technologies: Array.isArray(parsed.technologies)
        ? parsed.technologies
        : DEFAULT_EXPERTISE_DATA.technologies,
      workflowsAndTools: Array.isArray(parsed.workflowsAndTools)
        ? parsed.workflowsAndTools
        : DEFAULT_EXPERTISE_DATA.workflowsAndTools,
      exploringTopics: Array.isArray(parsed.exploringTopics)
        ? parsed.exploringTopics
        : DEFAULT_EXPERTISE_DATA.exploringTopics,
    };
  } catch (error) {
    const nodeErr = error as NodeJS.ErrnoException;
    if (nodeErr.code === "ENOENT") {
      await fs.mkdir(DATA_DIR, { recursive: true });
      await fs.writeFile(
        DATA_FILE,
        JSON.stringify(DEFAULT_EXPERTISE_DATA, null, 2),
        "utf8"
      );
      return DEFAULT_EXPERTISE_DATA;
    }
    throw error;
  }
}

export async function getExpertiseData(): Promise<ExpertiseData> {
  "use cache";
  cacheTag("expertise");
  cacheLife("max");
  return readOrInitExpertiseFile();
}

export async function getPublishedExpertiseData(): Promise<ExpertiseData> {
  const data = await getExpertiseData();

  const publishedSections = [...data.sections]
    .filter((s) => s.published)
    .sort((a, b) => a.order - b.order);

  const publishedCategories = [...data.expertiseCategories]
    .filter((c) => c.published)
    .sort((a, b) => a.order - b.order)
    .map((c) => ({
      ...c,
      capabilities: c.capabilities.filter((cap) => cap.published),
    }));

  const publishedTechCategories = [...data.techCategories]
    .filter((tc) => tc.published)
    .sort((a, b) => a.order - b.order);

  const publishedTechCategoryIds = new Set(publishedTechCategories.map((c) => c.id));

  const publishedTechnologies = [...data.technologies]
    .filter((t) => t.published && publishedTechCategoryIds.has(t.categoryId))
    .sort((a, b) => a.order - b.order);

  const publishedWorkflows = [...data.workflowsAndTools]
    .filter((w) => w.published)
    .sort((a, b) => a.order - b.order);

  const publishedExploring = [...data.exploringTopics]
    .filter((e) => e.published)
    .sort((a, b) => a.order - b.order);

  return {
    updatedAt: data.updatedAt,
    sections: publishedSections,
    expertiseCategories: publishedCategories,
    techCategories: publishedTechCategories,
    technologies: publishedTechnologies,
    workflowsAndTools: publishedWorkflows,
    exploringTopics: publishedExploring,
  };
}

export async function saveExpertiseData(nextData: ExpertiseData): Promise<ExpertiseData> {
  const payload: ExpertiseData = {
    ...nextData,
    updatedAt: new Date().toISOString(),
  };
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = `${DATA_FILE}.${Date.now()}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(payload, null, 2), "utf8");
  await fs.rename(tempFile, DATA_FILE);
  return payload;
}
