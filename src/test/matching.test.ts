import { describe, expect, it } from "vitest";

import type { Battle } from "@/lib/battles";
import { findMatches, scoreBattle, type Scenario } from "@/lib/matching";

const scenario: Scenario = {
  terrain: "mountain_pass",
  ratio: "heavily_outnumbered",
  comp: ["infantry"],
  supply: "foraging",
};

function battle(over: Partial<Battle> = {}): Battle {
  return {
    id: "x",
    name: "X",
    year: "1",
    location: "l",
    era: "ancient",
    viewpoint: "v",
    outcome: "victory",
    terrain: "mountain_pass",
    terrain_alt: [],
    force_ratio: "heavily_outnumbered",
    composition: ["infantry"],
    supply: "foraging",
    supply_alt: [],
    summary: "s",
    decided_by: "d",
    lessons: [],
    ...over,
  };
}

describe("scoreBattle", () => {
  it("gives 100 for a perfect match", () => {
    expect(scoreBattle(scenario, battle())).toEqual({
      total: 100,
      parts: { terrain: 30, ratio: 25, composition: 25, supply: 20 },
    });
  });

  it("terrain: 30 exact, 15 for an alternate, 0 otherwise", () => {
    expect(scoreBattle(scenario, battle()).parts.terrain).toBe(30);
    expect(
      scoreBattle(scenario, battle({ terrain: "forest", terrain_alt: ["mountain_pass"] })).parts
        .terrain,
    ).toBe(15);
    expect(scoreBattle(scenario, battle({ terrain: "forest" })).parts.terrain).toBe(0);
  });

  it("force ratio: 25 exact, 10 for neighbors, 0 for the two ends", () => {
    expect(scoreBattle(scenario, battle()).parts.ratio).toBe(25);
    expect(scoreBattle(scenario, battle({ force_ratio: "roughly_equal" })).parts.ratio).toBe(10);
    expect(scoreBattle(scenario, battle({ force_ratio: "overwhelming_force" })).parts.ratio).toBe(0);
    expect(
      scoreBattle({ ...scenario, ratio: "overwhelming_force" }, battle()).parts.ratio,
    ).toBe(0);
    expect(
      scoreBattle(
        { ...scenario, ratio: "overwhelming_force" },
        battle({ force_ratio: "roughly_equal" }),
      ).parts.ratio,
    ).toBe(10);
  });

  it("composition: shared tags over all different tags, times 25, to one decimal", () => {
    // 1 shared of 3 different -> 8.333 -> 8.3
    expect(
      scoreBattle(scenario, battle({ composition: ["infantry", "naval", "heavy_cavalry"] })).parts
        .composition,
    ).toBe(8.3);
    // 2 shared of 3 different -> 16.666 -> 16.7
    expect(
      scoreBattle(
        { ...scenario, comp: ["infantry", "naval"] },
        battle({ composition: ["infantry", "naval", "heavy_cavalry"] }),
      ).parts.composition,
    ).toBe(16.7);
    expect(scoreBattle(scenario, battle({ composition: ["naval"] })).parts.composition).toBe(0);
  });

  it("supply: 20 exact, 10 for an alternate, 0 otherwise", () => {
    expect(scoreBattle(scenario, battle()).parts.supply).toBe(20);
    expect(
      scoreBattle(scenario, battle({ supply: "well_supplied", supply_alt: ["foraging"] })).parts
        .supply,
    ).toBe(10);
    expect(scoreBattle(scenario, battle({ supply: "well_supplied" })).parts.supply).toBe(0);
  });
});

describe("findMatches", () => {
  const names = (list: Battle[]) => findMatches(scenario, list).matches.map((m) => m.battle.name);

  it("returns the top 3 by total, ties alphabetically by name", () => {
    const list = [
      battle({ id: "c", name: "Charlie", era: "modern" }),
      battle({ id: "low", name: "Alpha", terrain: "forest" }),
      battle({ id: "b", name: "Bravo", era: "medieval" }),
      battle({ id: "d", name: "Delta" }),
    ];
    expect(names(list)).toEqual(["Bravo", "Charlie", "Delta"]);
  });

  it("swaps in a different era for third place when it is within 10 points", () => {
    const list = [
      battle({ id: "a", name: "A" }),
      battle({ id: "b", name: "B" }),
      battle({ id: "c", name: "C" }),
      // 90: exactly 10 below third place
      battle({ id: "m", name: "M", era: "medieval", supply: "well_supplied", supply_alt: ["foraging"] }),
    ];
    expect(names(list)).toEqual(["A", "B", "M"]);
  });

  it("keeps third place when the other era is more than 10 points behind", () => {
    const list = [
      battle({ id: "a", name: "A" }),
      battle({ id: "b", name: "B" }),
      battle({ id: "c", name: "C" }),
      battle({ id: "m", name: "M", era: "medieval", supply: "well_supplied" }), // 80
    ];
    expect(names(list)).toEqual(["A", "B", "C"]);
  });

  it("leaves the picks alone when they already span eras", () => {
    const list = [
      battle({ id: "a", name: "A" }),
      battle({ id: "b", name: "B", era: "modern" }),
      battle({ id: "c", name: "C" }),
      battle({ id: "m", name: "M", era: "medieval" }),
    ];
    expect(names(list)).toEqual(["A", "B", "C"]);
  });

  it("flags a loose match only when the best total is below 35", () => {
    const at35 = battle({ terrain: "forest", composition: ["naval"], supply: "well_supplied", supply_alt: ["foraging"] });
    expect(scoreBattle(scenario, at35).total).toBe(35);
    expect(findMatches(scenario, [at35]).isLooseMatch).toBe(false);
    const at30 = battle({ force_ratio: "overwhelming_force", composition: ["naval"], supply: "well_supplied" });
    expect(findMatches(scenario, [at30]).isLooseMatch).toBe(true);
    expect(findMatches(scenario, [battle()]).isLooseMatch).toBe(false);
  });
});
