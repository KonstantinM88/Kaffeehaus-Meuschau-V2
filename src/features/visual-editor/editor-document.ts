import type { Media } from "@/cms/payload-types";

export function relationID(relation: number | Media | null | undefined) {
  return typeof relation === "object" && relation ? relation.id : relation;
}

export async function payloadDocument<T>(response: Response, fallbackMessage: string): Promise<T> {
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.doc) {
    throw new Error(result?.errors?.[0]?.message ?? fallbackMessage);
  }
  return result.doc as T;
}

export async function uploadEditorImage(file: File, alt: string, failure: string) {
  const body = new FormData();
  body.set("file", file);
  body.set("_payload", JSON.stringify({ alt }));
  return payloadDocument<Media>(await fetch("/api/media", { method: "POST", body }), failure);
}
