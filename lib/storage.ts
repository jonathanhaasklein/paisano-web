import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
const MAX_BYTES = 8 * 1024 * 1024; // 8MB

export class UploadError extends Error {}

// Local filesystem in dev (no Vercel account needed yet), Vercel Blob in
// production once BLOB_READ_WRITE_TOKEN is set. Swap is automatic — no code
// change needed when deploying, just set the env var (see CLAUDE.md).
export async function uploadCoverImage(file: File): Promise<string> {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new UploadError(`Tipo de archivo no permitido: ${file.type}`);
  }
  if (file.size > MAX_BYTES) {
    throw new UploadError("La imagen supera el límite de 8MB.");
  }

  const ext = file.type.split("/")[1];
  const filename = `${randomUUID()}.${ext}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const blob = await put(filename, file, { access: "public" });
    return blob.url;
  }

  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(uploadsDir, filename), buffer);
  return `/uploads/${filename}`;
}
