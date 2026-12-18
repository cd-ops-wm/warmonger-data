// The scenario a writer describes: option IDs are the stored values and appear in the URL.

export type Option = { id: string; label: string };

export type SectionKey = "terrain" | "ratio" | "comp" | "supply";

export type Section = {
  key: SectionKey;
  title: string;
  helper: string;
  min: number;
  max: number;
  options: readonly Option[];
};

export const SECTIONS: readonly Section[] = [
  {
    key: "terrain",
    title: "Terrain",
    helper: "Where does the fighting happen? Choose one.",
    min: 1,
    max: 1,
    options: [
      { id: "mountain_pass", label: "Mountain pass / narrow defile" },
      { id: "open_plains", label: "Open plains" },
      { id: "river_crossing", label: "River crossing" },
      { id: "walled_city", label: "Walled city / fortress / siege" },
      { id: "forest", label: "Forest / woodland" },
      { id: "desert", label: "Desert / arid land" },
      { id: "coast_sea", label: "Coast / open water" },
    ],
  },
  {
    key: "ratio",
    title: "Force ratio",
    helper: "From your side's view. Choose one.",
    min: 1,
    max: 1,
    options: [
      { id: "heavily_outnumbered", label: "Heavily outnumbered" },
      { id: "roughly_equal", label: "Roughly equal" },
      { id: "overwhelming_force", label: "Overwhelming force" },
    ],
  },
  {
    key: "comp",
    title: "Army composition",
    helper: "What your side mostly fights with. Choose one to three.",
    min: 1,
    max: 3,
    options: [
      { id: "heavy_cavalry", label: "Heavy cavalry" },
      { id: "infantry", label: "Infantry / shield-wall" },
      { id: "archers_skirmishers", label: "Archers / skirmishers" },
      { id: "artillery_siege_engines", label: "Artillery / siege engines" },
      { id: "naval", label: "Naval" },
    ],
  },
  {
    key: "supply",
    title: "Supply and logistics",
    helper: "How your side is fed and equipped. Choose one.",
    min: 1,
    max: 1,
    options: [
      { id: "well_supplied", label: "Well-supplied" },
      { id: "cut_off_starving", label: "Cut off / starving" },
      { id: "weather_crisis", label: "Winter / weather crisis" },
      { id: "foraging", label: "Foraging / living off the land" },
    ],
  },
];

export type Selection = Record<SectionKey, string[]>;

export const EMPTY_SELECTION: Selection = { terrain: [], ratio: [], comp: [], supply: [] };

/** Tapping an option: single-choice sections swap, multi-choice sections toggle up to their max. */
export function toggleOption(selection: Selection, section: Section, id: string): Selection {
  const current = selection[section.key];
  let next: string[];
  if (section.max === 1) {
    next = [id];
  } else if (current.includes(id)) {
    next = current.filter((x) => x !== id);
  } else if (current.length >= section.max) {
    next = current;
  } else {
    next = [...current, id];
  }
  return { ...selection, [section.key]: next };
}

export function isSectionAnswered(selection: Selection, section: Section): boolean {
  const chosen = selection[section.key];
  const valid = chosen.filter((id) => section.options.some((o) => o.id === id));
  return (
    valid.length === chosen.length &&
    new Set(chosen).size === chosen.length &&
    chosen.length >= section.min &&
    chosen.length <= section.max
  );
}

export function isScenarioComplete(selection: Selection): boolean {
  return SECTIONS.every((section) => isSectionAnswered(selection, section));
}

export type ScenarioSearch = { terrain?: string; ratio?: string; comp?: string; supply?: string };

/** Keeps only the non-empty text values of the four scenario fields from a raw URL search. */
export function parseScenarioSearch(search: Record<string, unknown>): ScenarioSearch {
  const out: ScenarioSearch = {};
  for (const section of SECTIONS) {
    const value = search[section.key];
    if (typeof value === "string" && value.length > 0) out[section.key] = value;
  }
  return out;
}

/** URL form: one ID per section, composition as a comma-separated list in display order. */
export function toSearch(selection: Selection): Required<ScenarioSearch> {
  const join = (section: Section) =>
    section.options
      .map((o) => o.id)
      .filter((id) => selection[section.key].includes(id))
      .join(",");
  const out = { terrain: "", ratio: "", comp: "", supply: "" };
  for (const section of SECTIONS) out[section.key] = join(section);
  return out;
}

/** Reads a scenario back from the URL; null when any section is missing or invalid. */
export function fromSearch(search: ScenarioSearch): Selection | null {
  const selection: Selection = { terrain: [], ratio: [], comp: [], supply: [] };
  for (const section of SECTIONS) {
    const raw = search[section.key];
    selection[section.key] = raw ? raw.split(",") : [];
  }
  return isScenarioComplete(selection) ? selection : null;
}

/** The readable label for one stored tag, or the tag itself when it is unknown. */
export function labelForTag(key: SectionKey, id: string): string {
  const section = SECTIONS.find((s) => s.key === key);
  return section?.options.find((o) => o.id === id)?.label ?? id;
}

export function labelsFor(selection: Selection, section: Section): string[] {
  return section.options.filter((o) => selection[section.key].includes(o.id)).map((o) => o.label);
}
