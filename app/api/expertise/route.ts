import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getExpertiseData, saveExpertiseData } from "@/lib/expertise-store";
import type { ExpertiseData } from "@/lib/expertise-types";

export async function GET() {
  try {
    const data = await getExpertiseData();
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("[GET /api/expertise] Failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to load expertise data." },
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
      { ok: false, error: "Invalid expertise payload." },
      { status: 400 }
    );
  }

  const candidate = body as Partial<ExpertiseData>;
  if (
    !Array.isArray(candidate.sections) ||
    !Array.isArray(candidate.expertiseCategories) ||
    !Array.isArray(candidate.techCategories) ||
    !Array.isArray(candidate.technologies) ||
    !Array.isArray(candidate.workflowsAndTools) ||
    !Array.isArray(candidate.exploringTopics)
  ) {
    return NextResponse.json(
      { ok: false, error: "Missing required expertise collections." },
      { status: 400 }
    );
  }

  try {
    const saved = await saveExpertiseData(candidate as ExpertiseData);
    revalidateTag("expertise", "max");
    revalidatePath("/expertise");
    revalidatePath("/dashboard/expertise");
    return NextResponse.json({ ok: true, data: saved });
  } catch (error) {
    console.error("[PUT /api/expertise] Failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save expertise data." },
      { status: 500 }
    );
  }
}
