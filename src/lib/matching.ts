// Scoring a writer's scenario against the battle database. Pure functions only.

import type { Battle } from "@/lib/battles";
import { SECTIONS } from "@/lib/scenario";

export type Scenario = { terrain: string; ratio: string; comp: string[]; supply: string };

export type ScoreParts = { terrain: number; ratio: number; composition: number; supply: number };

export type BattleScore = { total: number; parts: ScoreParts };

export type Match = { battle: Battle; score: BattleScore };

export type MatchResult = { matches: Match[]; isLooseMatch: boolean };

/** The most each part can score; together they add up to 100. */
export const PART_MAX: ScoreParts = { terrain: 30, ratio: 25, composition: 25, supply: 20 };

export const MAX_MATCHES = 3;
export const LOOSE_MATCH_BELOW = 35;
export const VARIETY_WINDOW = 10;

// The force ratio scale, in order: only adjacent entries are neighbors.
const RATIO_SCALE: readonly string[] =
  SECTIONS.find((section) => section.key === "ratio")?.options.map((o) => o.id) ?? [];

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function ratioScore(wanted: string, actual: string): number {
  if (wanted === actual) return 25;
  const a = RATIO_SCALE.indexOf(wanted);
  const b = RATIO_SCALE.indexOf(actual);
  return a !== -1 && b !== -1 && Math.abs(a - b) === 1 ? 10 : 0;
}

function compositionScore(wanted: readonly string[], actual: readonly string[]): number {
  const a = new Set(wanted);
  const b = new Set(actual);
  const all = new Set([...a, ...b]);
  if (all.size === 0) return 0;
  const shared = [...a].filter((tag) => b.has(tag)).length;
  return (shared / all.size) * 25;
}

/** Scores one battle against a scenario: total out of 100, each part rounded to one decimal. */
export function scoreBattle(scenario: Scenario, battle: Battle): BattleScore {
  const parts: ScoreParts = {
    terrain: round1(
      battle.terrain === scenario.terrain
        ? 30
        : battle.terrain_alt.includes(scenario.terrain)
          ? 15
          : 0,
    ),
    ratio: round1(ratioScore(scenario.ratio, battle.force_ratio)),
    composition: round1(compositionScore(scenario.comp, battle.composition)),
    supply: round1(
      battle.supply === scenario.supply ? 20 : battle.supply_alt.includes(scenario.supply) ? 10 : 0,
    ),
  };
  const total = round1(parts.terrain + parts.ratio + parts.composition + parts.supply);
  return { total, parts };
}

/**
 * The top three battles: highest total first, ties by name.
 * Variety rule: when all three share an era, the best-ranked battle from another era
 * that scores within 10 points of third place takes third place.
 */
export function findMatches(scenario: Scenario, battles: readonly Battle[]): MatchResult {
  const ranked: Match[] = battles
    .map((battle) => ({ battle, score: scoreBattle(scenario, battle) }))
    .sort(
      (a, b) => b.score.total - a.score.total || a.battle.name.localeCompare(b.battle.name, "en"),
    );

  const matches = ranked.slice(0, MAX_MATCHES);
  const first = matches[0];
  const third = matches[MAX_MATCHES - 1];

  if (first && third && matches.every((m) => m.battle.era === first.battle.era)) {
    const other = ranked
      .slice(MAX_MATCHES)
      .find(
        (m) =>
          m.battle.era !== first.battle.era &&
          third.score.total - m.score.total <= VARIETY_WINDOW,
      );
    if (other) matches[MAX_MATCHES - 1] = other;
  }

  return { matches, isLooseMatch: (first?.score.total ?? 0) < LOOSE_MATCH_BELOW };
}
