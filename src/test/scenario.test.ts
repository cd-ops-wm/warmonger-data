import { describe, expect, it } from "vitest";

import {
  EMPTY_SELECTION,
  SECTIONS,
  fromSearch,
  isScenarioComplete,
  toSearch,
  toggleOption,
  type Section,
  type SectionKey,
  type Selection,
} from "@/lib/scenario";

function section(key: SectionKey): Section {
  const found = SECTIONS.find((s) => s.key === key);
  if (!found) throw new Error(`missing section ${key}`);
  return found;
}

const full: Selection = {
  terrain: ["mountain_pass"],
  ratio: ["heavily_outnumbered"],
  comp: ["infantry", "archers_skirmishers"],
  supply: ["foraging"],
};

describe("scenario rules", () => {
  it("is complete only when all four sections are answered", () => {
    expect(isScenarioComplete(EMPTY_SELECTION)).toBe(false);
    expect(isScenarioComplete({ ...full, supply: [] })).toBe(false);
    expect(isScenarioComplete({ ...full, comp: [] })).toBe(false);
    expect(isScenarioComplete(full)).toBe(true);
  });

  it("keeps exactly one choice in single-choice sections", () => {
    const terrain = section("terrain");
    let sel = toggleOption(EMPTY_SELECTION, terrain, "forest");
    sel = toggleOption(sel, terrain, "desert");
    expect(sel.terrain).toEqual(["desert"]);
  });

  it("allows one to three army composition choices, never a fourth", () => {
    const comp = section("comp");
    let sel = EMPTY_SELECTION;
    for (const id of ["heavy_cavalry", "infantry", "naval", "archers_skirmishers"]) {
      sel = toggleOption(sel, comp, id);
    }
    expect(sel.comp).toEqual(["heavy_cavalry", "infantry", "naval"]);
    expect(toggleOption(sel, comp, "naval").comp).toEqual(["heavy_cavalry", "infantry"]);
    expect(
      isScenarioComplete({ ...full, comp: ["heavy_cavalry", "infantry", "naval", "archers_skirmishers"] }),
    ).toBe(false);
  });

  it("writes the choices to the URL with the stored IDs and reads them back", () => {
    const search = toSearch(full);
    expect(search).toEqual({
      terrain: "mountain_pass",
      ratio: "heavily_outnumbered",
      comp: "infantry,archers_skirmishers",
      supply: "foraging",
    });
    expect(fromSearch(search)).toEqual(full);
  });

  it("rejects a URL with a missing or unknown value", () => {
    expect(fromSearch({ terrain: "mountain_pass" })).toBeNull();
    expect(fromSearch({ ...toSearch(full), terrain: "moon" })).toBeNull();
  });
});
