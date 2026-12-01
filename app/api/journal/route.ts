import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import {
  getJournalData,
  getPublishedEpisodes,
  saveJournalData,
} from "@/lib/journal-store";
import type { JournalData } from "@/lib/journal-types";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const publishedOnly = searchParams.get("published") === "true";

    if (publishedOnly) {
      const episodes = await getPublishedEpisodes();
      return NextResponse.json({ ok: true, episodes });
    }

    const data = await getJournalData();
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("[GET /api/journal] Failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load journal episodes." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON body." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, error: "Invalid journal payload." },
      { status: 400 }
    );
  }

  const candidate = body as Partial<JournalData>;
  if (!Array.isArray(candidate.episodes)) {
    return NextResponse.json(
      { ok: false, error: "Missing episodes array." },
      { status: 400 }
    );
  }

  try {
    const saved = await saveJournalData(candidate as JournalData);
    revalidateTag("journal-episodes", "max");
    revalidatePath("/");
    revalidatePath("/journal");
    revalidatePath("/dashboard/journal");
    return NextResponse.json({ ok: true, data: saved });
  } catch (error) {
    console.error("[PUT /api/journal] Failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save journal episodes." },
      { status: 500 }
    );
  }
}
