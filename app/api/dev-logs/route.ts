import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getDevLogsData, saveDevLogsData } from "@/lib/dev-logs-store";
import type { DevLogsData } from "@/lib/dev-logs-types";

export async function GET() {
  try {
    const data = await getDevLogsData();
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("[GET /api/dev-logs] Failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load dev logs." },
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
      { ok: false, error: "Invalid dev logs payload." },
      { status: 400 }
    );
  }

  const candidate = body as Partial<DevLogsData>;
  if (
    typeof candidate.headline !== "string" ||
    typeof candidate.subheadline !== "string" ||
    !Array.isArray(candidate.entries)
  ) {
    return NextResponse.json(
      { ok: false, error: "Missing required dev logs fields." },
      { status: 400 }
    );
  }

  try {
    const saved = await saveDevLogsData(candidate as DevLogsData);
    revalidateTag("dev-logs", "max");
    revalidatePath("/dev-logs");
    revalidatePath("/dashboard/dev-logs");
    return NextResponse.json({ ok: true, data: saved });
  } catch (error) {
    console.error("[PUT /api/dev-logs] Failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save dev logs." },
      { status: 500 }
    );
  }
}
