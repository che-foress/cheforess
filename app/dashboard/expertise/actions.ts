"use server";

import { revalidatePath, updateTag } from "next/cache";
import { DEFAULT_EXPERTISE_DATA } from "@/lib/expertise-seed";
import { saveExpertiseData } from "@/lib/expertise-store";
import type { ExpertiseData } from "@/lib/expertise-types";

function isValidExpertisePayload(data: unknown): data is ExpertiseData {
  if (!data || typeof data !== "object") return false;
  const candidate = data as Record<string, unknown>;
  return (
    Array.isArray(candidate.sections) &&
    Array.isArray(candidate.expertiseCategories) &&
    Array.isArray(candidate.techCategories) &&
    Array.isArray(candidate.technologies) &&
    Array.isArray(candidate.workflowsAndTools) &&
    Array.isArray(candidate.exploringTopics)
  );
}

export async function updateExpertiseAction(
  nextData: ExpertiseData
): Promise<{ ok: boolean; data?: ExpertiseData; error?: string }> {
  if (!isValidExpertisePayload(nextData)) {
    return { ok: false, error: "Invalid expertise payload structure." };
  }

  try {
    const saved = await saveExpertiseData(nextData);
    updateTag("expertise");
    revalidatePath("/expertise");
    revalidatePath("/dashboard/expertise");
    return { ok: true, data: saved };
  } catch (err) {
    console.error("[updateExpertiseAction] Failed:", err);
    return { ok: false, error: "Unable to persist expertise changes." };
  }
}

export async function resetExpertiseAction(): Promise<{
  ok: boolean;
  data?: ExpertiseData;
  error?: string;
}> {
  try {
    const saved = await saveExpertiseData(DEFAULT_EXPERTISE_DATA);
    updateTag("expertise");
    revalidatePath("/expertise");
    revalidatePath("/dashboard/expertise");
    return { ok: true, data: saved };
  } catch (err) {
    console.error("[resetExpertiseAction] Failed:", err);
    return { ok: false, error: "Unable to reset expertise data." };
  }
}
