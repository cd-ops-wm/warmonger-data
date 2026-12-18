// Filtering the Battle Library. Filter values are stored tag IDs and live in the URL.

import type { Battle } from "@/lib/battles";

export type LibrarySearch = {
  q?: string;
  terrain?: string;
  ratio?: string;
  outcome?: string;
  era?: string;
};

export type LibraryFilterKey = Exclude<keyof LibrarySearch, "q">;

const KEYS = ["q", "terrain", "ratio", "outcome", "era"] as const;

/** Keeps only the non-empty library fields from a raw URL search. */
export function parseLibrarySearch(search: Record<string, unknown>): LibrarySearch {
  const out: LibrarySearch = {};
  for (const key of KEYS) {
    const value = search[key];
    // The router turns "1066" into a number, so numbers are read back as text.
    const text = typeof value === "number" ? String(value) : value;
    if (typeof text === "string" && text.length > 0) out[key] = text;
  }
  return out;
}

/** Returns the search with one field set, or removed when the value is empty. */
export function withLibraryValue(
  search: LibrarySearch,
  key: keyof LibrarySearch,
  value: string,
): LibrarySearch {
  const next: LibrarySearch = { ...search };
  if (value) next[key] = value;
  else delete next[key];
  return next;
}

/**
 * Battles that pass every active filter. Terrain also matches a battle's alternate
 * terrains; the text search looks in name and location, ignoring case.
 */
export function filterBattles(list: readonly Battle[], filters: LibrarySearch): Battle[] {
  const query = filters.q?.trim().toLowerCase() ?? "";
  return list.filter((battle) => {
    if (
      filters.terrain &&
      battle.terrain !== filters.terrain &&
      !battle.terrain_alt.includes(filters.terrain)
    ) {
      return false;
    }
    if (filters.ratio && battle.force_ratio !== filters.ratio) return false;
    if (filters.outcome && battle.outcome !== filters.outcome) return false;
    if (filters.era && battle.era !== filters.era) return false;
    if (
      query &&
      !battle.name.toLowerCase().includes(query) &&
      !battle.location.toLowerCase().includes(query)
    ) {
      return false;
    }
    return true;
  });
}
