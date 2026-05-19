import type { components } from "@/lib/api/types.generated";
import { apiFetch } from "@/lib/api/client";

export type DocumentSummary = components["schemas"]["DocumentSummary"];
export type DocumentDetail = components["schemas"]["DocumentDetail"];
export type DocumentList = components["schemas"]["DocumentList"];

const API_BASE = process.env.NEXT_PUBLIC_API_BASE ?? "http://localhost:8000";

export async function listDocuments(): Promise<DocumentSummary[]> {
  const data = await apiFetch<DocumentList>("/documents");
  return data.items;
}

export async function getDocument(id: number): Promise<DocumentDetail> {
  const res = await fetch(`${API_BASE}/documents/${id}`, { cache: "no-store" });
  if (res.status === 404) throw new Error("not-found");
  if (!res.ok) throw new Error(`getDocument: ${res.status}`);
  return (await res.json()) as DocumentDetail;
}

export async function uploadDocument(file: File): Promise<DocumentDetail> {
  // Browser sets multipart Content-Type with boundary; don't go through apiFetch
  // (which forces application/json).
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch(`${API_BASE}/documents`, { method: "POST", body: fd });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`upload failed: ${res.status} ${detail}`);
  }
  return (await res.json()) as DocumentDetail;
}

export function docxUrl(id: number): string {
  return `${API_BASE}/documents/${id}/docx`;
}
