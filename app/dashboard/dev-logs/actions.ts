"use server";

import { revalidatePath, updateTag } from "next/cache";
import { DEFAULT_DEV_LOGS_DATA } from "@/lib/dev-logs-seed";
import { saveDevLogsData } from "@/lib/dev-logs-store";
import type { DevLogsData } from "@/lib/dev-logs-types";

function isValidDevLogsPayload(data: unknown): data is DevLogsData {
  if (!data || typeof data !== "object") return false;
  const candidate = data as Record<string, unknown>;
  return (
    typeof candidate.headline === "string" &&
    typeof candidate.subheadline === "string" &&
    Array.isArray(candidate.entries)
  );
}

export async function updateDevLogsAction(
  nextData: DevLogsData
): Promise<{ ok: boolean; data?: DevLogsData; error?: string }> {
  if (!isValidDevLogsPayload(nextData)) {
    return { ok: false, error: "Invalid dev logs payload structure." };
  }

  try {
    const saved = await saveDevLogsData(nextData);
    updateTag("dev-logs");
    revalidatePath("/dev-logs");
    revalidatePath("/dashboard/dev-logs");
    return { ok: true, data: saved };
  } catch (err) {
    console.error("[updateDevLogsAction] Failed:", err);
    return { ok: false, error: "Unable to persist dev logs changes." };
  }
}

export async function resetDevLogsAction(): Promise<{
  ok: boolean;
  data?: DevLogsData;
  error?: string;
}> {
  try {
    const saved = await saveDevLogsData(DEFAULT_DEV_LOGS_DATA);
    updateTag("dev-logs");
    revalidatePath("/dev-logs");
    revalidatePath("/dashboard/dev-logs");
    return { ok: true, data: saved };
  } catch (err) {
    console.error("[resetDevLogsAction] Failed:", err);
    return { ok: false, error: "Unable to reset dev logs data." };
  }
}
