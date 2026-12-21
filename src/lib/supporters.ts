// The "Thank you" wall: read from src/data/supporters.json, a list that may be empty.

import raw from "@/data/supporters.json";

export type Supporter = { name: string; note: string };

/** Keeps only well-formed entries, so a bad line never breaks the page. */
export function readSupporters(data: unknown): Supporter[] {
  if (!Array.isArray(data)) return [];
  const list: Supporter[] = [];
  for (const entry of data as unknown[]) {
    if (typeof entry !== "object" || entry === null) continue;
    const record = entry as Record<string, unknown>;
    const name = record["name"];
    const note = record["note"];
    if (typeof name !== "string" || name.trim() === "") continue;
    list.push({ name: name.trim(), note: typeof note === "string" ? note.trim() : "" });
  }
  return list;
}

export const supporters: Supporter[] = readSupporters(raw);
