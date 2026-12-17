import { afterEach, describe, expect, it, vi } from "vitest";

import { battles, findBattleProblems, mergeBattleFiles, validateBattles } from "@/lib/battles";

const good = {
  id: "example",
  name: "Example",
  year: "1000",
  location: "Somewhere",
  era: "medieval",
  viewpoint: "Defenders",
  outcome: "victory",
  terrain: "forest",
  terrain_alt: ["river_crossing"],
  force_ratio: "roughly_equal",
  composition: ["infantry", "naval"],
  supply: "foraging",
  supply_alt: [],
  summary: "s",
  decided_by: "d",
  lessons: ["l"],
};

afterEach(() => vi.restoreAllMocks());

describe("battle data", () => {
  it("loads the data files with no problems", () => {
    expect(battles.length).toBeGreaterThan(0);
    expect(findBattleProblems(battles)).toEqual([]);
  });

  it("merges files holding one battle or a list of battles", () => {
    const merged = mergeBattleFiles({ "b.json": [good, good], "a.json": { ...good, id: "single" } });
    expect(merged).toHaveLength(3);
  });

  it("accepts a complete battle", () => {
    expect(findBattleProblems([good])).toEqual([]);
  });

  it("reports a missing field", () => {
    const { summary: _summary, ...rest } = good;
    expect(findBattleProblems([rest])).toEqual(['Battle "example" is missing the field "summary".']);
  });

  it("reports a duplicate id", () => {
    expect(findBattleProblems([good, good])).toEqual(['Duplicate battle id "example".']);
  });

  it("reports a tag outside the allowed lists", () => {
    const problems = findBattleProblems([
      { ...good, terrain: "swamp", force_ratio: "tiny", composition: ["infantry", "dragons"], supply: "magic" },
    ]);
    expect(problems).toHaveLength(4);
    expect(problems.join(" ")).toContain('"swamp"');
    expect(problems.join(" ")).toContain('"dragons"');
  });

  it("warns in the console instead of crashing on bad data", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(() => validateBattles([null, 5, { id: 3 }, good, good])).not.toThrow();
    expect(warn).toHaveBeenCalled();
  });
});
