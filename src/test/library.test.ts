import { describe, expect, it } from "vitest";

import type { Battle } from "@/lib/battles";
import { filterBattles, parseLibrarySearch, withLibraryValue } from "@/lib/library";

function battle(over: Partial<Battle>): Battle {
  return {
    id: "x",
    name: "X",
    year: "1",
    location: "Somewhere",
    era: "ancient",
    viewpoint: "v",
    outcome: "victory",
    terrain: "open_plains",
    terrain_alt: [],
    force_ratio: "roughly_equal",
    composition: ["infantry"],
    supply: "foraging",
    supply_alt: [],
    summary: "s",
    decided_by: "d",
    lessons: [],
    ...over,
  };
}

const list = [
  battle({ id: "a", name: "Battle of Hastings", location: "Sussex, England", era: "medieval" }),
  battle({ id: "b", name: "Siege of Alesia", location: "Gaul", terrain: "walled_city", outcome: "defeat" }),
  battle({
    id: "c",
    name: "Thermopylae",
    location: "Greece",
    terrain: "mountain_pass",
    terrain_alt: ["coast_sea"],
    force_ratio: "heavily_outnumbered",
  }),
];
const ids = (filters: Parameters<typeof filterBattles>[1]) =>
  filterBattles(list, filters).map((b) => b.id);

describe("library filters", () => {
  it("shows every battle with no filters", () => {
    expect(ids({})).toEqual(["a", "b", "c"]);
  });

  it("searches name and location, ignoring case", () => {
    expect(ids({ q: "hastings" })).toEqual(["a"]);
    expect(ids({ q: " GAUL " })).toEqual(["b"]);
    expect(ids({ q: "nowhere" })).toEqual([]);
  });

  it("filters by terrain (alternates included), force ratio, outcome and era", () => {
    expect(ids({ terrain: "walled_city" })).toEqual(["b"]);
    expect(ids({ terrain: "coast_sea" })).toEqual(["c"]);
    expect(ids({ ratio: "heavily_outnumbered" })).toEqual(["c"]);
    expect(ids({ outcome: "defeat" })).toEqual(["b"]);
    expect(ids({ era: "medieval" })).toEqual(["a"]);
  });

  it("combines filters: a battle must pass all of them", () => {
    expect(ids({ era: "ancient", outcome: "victory" })).toEqual(["c"]);
    expect(ids({ era: "medieval", outcome: "defeat" })).toEqual([]);
  });

  it("reads filters from the URL and drops empty ones", () => {
    expect(parseLibrarySearch({ q: 1066, era: "medieval", terrain: "", other: "x" })).toEqual({
      q: "1066",
      era: "medieval",
    });
    expect(withLibraryValue({ era: "medieval", q: "a" }, "era", "")).toEqual({ q: "a" });
    expect(withLibraryValue({}, "outcome", "defeat")).toEqual({ outcome: "defeat" });
  });
});
