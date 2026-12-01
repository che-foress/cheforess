import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

const UPLOAD_DIR = path.join(
  process.cwd(),
  "public",
  "uploads",
  "journal-thumbnails"
);
const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/svg+xml": ".svg",
};

function sanitizeBaseName(name: string): string {
  const withoutExt = name.replace(/\.[^.]+$/, "");
  const cleaned = withoutExt
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return cleaned || "episode-thumb";
}

function stripDangerousSvgMarkup(svgText: string): string {
  return svgText
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Expected multipart form data." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "No thumbnail file was uploaded." },
      { status: 400 }
    );
  }

  const ext = ALLOWED_MIME_TO_EXT[file.type];
  if (!ext) {
    return NextResponse.json(
      {
        ok: false,
        error: "Unsupported image format. Upload PNG, JPG, WebP, or SVG.",
      },
      { status: 400 }
    );
  }

  if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Thumbnail must be between 1 byte and 4 MB." },
      { status: 400 }
    );
  }

  const safeName = `${sanitizeBaseName(file.name)}-${Date.now()}${ext}`;
  const targetPath = path.join(UPLOAD_DIR, safeName);

  try {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
    if (ext === ".svg") {
      const rawSvg = await file.text();
      await fs.writeFile(targetPath, stripDangerousSvgMarkup(rawSvg), "utf8");
    } else {
      const buffer = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(targetPath, buffer);
    }

    return NextResponse.json(
      {
        ok: true,
        url: `/uploads/journal-thumbnails/${safeName}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/journal/upload-thumbnail] Failed:", error);
    return NextResponse.json(
      { ok: false, error: "Failed to save uploaded thumbnail." },
      { status: 500 }
    );
  }
}
