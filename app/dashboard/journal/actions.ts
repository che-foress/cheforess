"use server";

import { revalidatePath, updateTag } from "next/cache";
import { DEFAULT_JOURNAL_DATA } from "@/lib/journal-seed";
import { saveJournalData } from "@/lib/journal-store";
import type { JournalData } from "@/lib/journal-types";

function isValidJournalPayload(data: unknown): data is JournalData {
  if (!data || typeof data !== "object") return false;
  const candidate = data as Record<string, unknown>;
  return Array.isArray(candidate.episodes);
}

export async function updateJournalAction(
  nextData: JournalData
): Promise<{ ok: boolean; data?: JournalData; error?: string }> {
  if (!isValidJournalPayload(nextData)) {
    return { ok: false, error: "Invalid journal payload structure." };
  }

  try {
    const saved = await saveJournalData(nextData);
    updateTag("journal-episodes");
    revalidatePath("/");
    revalidatePath("/journal");
    revalidatePath("/dashboard/journal");
    return { ok: true, data: saved };
  } catch (err) {
    console.error("[updateJournalAction] Failed:", err);
    return { ok: false, error: "Unable to save episode changes." };
  }
}

export async function resetJournalAction(): Promise<{
  ok: boolean;
  data?: JournalData;
  error?: string;
}> {
  try {
    const saved = await saveJournalData(DEFAULT_JOURNAL_DATA);
    updateTag("journal-episodes");
    revalidatePath("/");
    revalidatePath("/journal");
    revalidatePath("/dashboard/journal");
    return { ok: true, data: saved };
  } catch (err) {
    console.error("[resetJournalAction] Failed:", err);
    return { ok: false, error: "Unable to reset journal episodes." };
  }
}
