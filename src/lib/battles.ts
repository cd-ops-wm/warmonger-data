// The battle database: every .json file in src/data/battles/ is loaded at build time.
// A file may hold one battle object or a list of battles.

import { SECTIONS, type Option, type SectionKey } from "@/lib/scenario";

export type Battle = {
  id: string;
  name: string;
  year: string;
  location: string;
  era: "ancient" | "medieval" | "early_modern" | "modern";
  viewpoint: string;
  outcome: "victory" | "defeat" | "pyrrhic" | "narrow_escape";
  terrain: string;
  terrain_alt: string[];
  force_ratio: string;
  composition: string[];
  supply: string;
  supply_alt: string[];
  summary: string;
  decided_by: string;
  lessons: string[];
};

// Readable labels for the two battle-only fields, in display order.
export const ERAS: readonly Option[] = [
  { id: "ancient", label: "Ancient" },
  { id: "medieval", label: "Medieval" },
  { id: "early_modern", label: "Early modern" },
  { id: "modern", label: "Modern" },
];

export const OUTCOMES: readonly Option[] = [
  { id: "victory", label: "Victory" },
  { id: "defeat", label: "Defeat" },
  { id: "pyrrhic", label: "Pyrrhic" },
  { id: "narrow_escape", label: "Narrow escape" },
];

export function eraLabel(id: string): string {
  return ERAS.find((o) => o.id === id)?.label ?? id;
}

export function outcomeLabel(id: string): string {
  return OUTCOMES.find((o) => o.id === id)?.label ?? id;
}

// Allowed tags come from the scenario form, so the two can never drift apart.
function tagsFor(key: SectionKey): readonly string[] {
  return SECTIONS.find((section) => section.key === key)?.options.map((o) => o.id) ?? [];
}

export const ALLOWED_TAGS = {
  terrain: tagsFor("terrain"),
  force_ratio: tagsFor("ratio"),
  composition: tagsFor("comp"),
  supply: tagsFor("supply"),
} as const;

const STRING_FIELDS = [
  "id",
  "name",
  "year",
  "location",
  "era",
  "viewpoint",
  "outcome",
  "terrain",
  "force_ratio",
  "supply",
  "summary",
  "decided_by",
] as const;

const LIST_FIELDS = ["terrain_alt", "composition", "supply_alt", "lessons"] as const;

// Which allowed list each tagged field is checked against.
const TAGGED_FIELDS: ReadonlyArray<readonly [string, readonly string[]]> = [
  ["terrain", ALLOWED_TAGS.terrain],
  ["terrain_alt", ALLOWED_TAGS.terrain],
  ["force_ratio", ALLOWED_TAGS.force_ratio],
  ["composition", ALLOWED_TAGS.composition],
  ["supply", ALLOWED_TAGS.supply],
  ["supply_alt", ALLOWED_TAGS.supply],
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Checks a list of loaded entries and returns one message per problem:
 * a missing field, a duplicate id, or a tag outside the allowed lists. Never throws.
 */
export function findBattleProblems(entries: readonly unknown[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();

  entries.forEach((entry, index) => {
    if (!isRecord(entry)) {
      problems.push(`Battle #${index + 1} is not an object.`);
      return;
    }
    const id = entry["id"];
    const label = typeof id === "string" && id ? `Battle "${id}"` : `Battle #${index + 1}`;

    for (const field of STRING_FIELDS) {
      const value = entry[field];
      if (typeof value !== "string" || value.trim() === "") {
        problems.push(`${label} is missing the field "${field}".`);
      }
    }
    for (const field of LIST_FIELDS) {
      const value = entry[field];
      if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
        problems.push(`${label} is missing the field "${field}" (expected a list of text).`);
      }
    }

    if (typeof id === "string" && id) {
      if (seen.has(id)) problems.push(`Duplicate battle id "${id}".`);
      seen.add(id);
    }

    for (const [field, allowed] of TAGGED_FIELDS) {
      const value = entry[field];
      const tags = Array.isArray(value) ? value : [value];
      for (const tag of tags) {
        if (typeof tag === "string" && tag !== "" && !allowed.includes(tag)) {
          problems.push(
            `${label} uses the tag "${tag}" in "${field}", which is not one of: ${allowed.join(", ")}.`,
          );
        }
      }
    }
  });

  return problems;
}

/** Prints one console warning per problem and returns the problems. Never throws. */
export function validateBattles(entries: readonly unknown[]): string[] {
  let problems: string[];
  try {
    problems = findBattleProblems(entries);
  } catch (error) {
    problems = [`Battle validation could not finish: ${String(error)}`];
  }
  for (const problem of problems) console.warn(`[battles] ${problem}`);
  return problems;
}

/** Merges the contents of the loaded files: each is one battle or a list of battles. */
export function mergeBattleFiles(files: Record<string, unknown>): unknown[] {
  return Object.keys(files)
    .sort()
    .flatMap((path) => {
      const content = files[path];
      return Array.isArray(content) ? (content as unknown[]) : [content];
    });
}

const files = import.meta.glob<unknown>("../data/battles/*.json", {
  eager: true,
  import: "default",
});

const loaded = mergeBattleFiles(files);

validateBattles(loaded);

// Entries that are not objects at all are left out; everything else is kept and only warned about.
export const battles: Battle[] = loaded.filter(isRecord) as Battle[];

export function findBattle(id: string): Battle | undefined {
  return battles.find((battle) => battle.id === id);
}
