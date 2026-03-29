import { mkdir, writeFile } from "fs/promises";
import path from "path";

/**
 * Local filesystem storage. Swap implementation for Vercel Blob / S3 / UploadThing
 * without changing call sites.
 */
export interface StorageAdapter {
  saveOriginalImage(params: {
    caseId: string;
    filename: string;
    bytes: Uint8Array;
  }): Promise<{ publicUrl: string; storageKey: string }>;
}

export class LocalStorageAdapter implements StorageAdapter {
  private readonly uploadRoot: string;

  constructor(uploadRoot = path.join(process.cwd(), "public", "uploads")) {
    this.uploadRoot = uploadRoot;
  }

  async saveOriginalImage(params: {
    caseId: string;
    filename: string;
    bytes: Uint8Array;
  }): Promise<{ publicUrl: string; storageKey: string }> {
    const safeName = params.filename.replace(/[^a-zA-Z0-9._-]/g, "_") || "scan.bin";
    const dir = path.join(this.uploadRoot, params.caseId);
    await mkdir(dir, { recursive: true });
    const storageKey = path.join(params.caseId, safeName);
    const abs = path.join(this.uploadRoot, storageKey);
    await writeFile(abs, params.bytes);
    const publicUrl = `/uploads/${params.caseId}/${safeName}`;
    return { publicUrl, storageKey };
  }
}

let singleton: StorageAdapter | null = null;

export function getStorage(): StorageAdapter {
  if (!singleton) singleton = new LocalStorageAdapter();
  return singleton;
}

/**
 * Absolute URL for the AI worker to fetch metadata or for callbacks.
 */
export function absoluteUrl(relativePath: string): string {
  const base =
    process.env.NEXTAUTH_URL?.replace(/\/$/, "") ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  if (relativePath.startsWith("http")) return relativePath;
  return `${base}${relativePath.startsWith("/") ? "" : "/"}${relativePath}`;
}
