import { createFileRoute } from "@tanstack/react-router";

import { pageTitle } from "@/config";
import { battles } from "@/lib/battles";
import { findMatches, type Scenario } from "@/lib/matching";

const SAMPLE_SCENARIO: Scenario = {
  terrain: "mountain_pass",
  ratio: "heavily_outnumbered",
  comp: ["infantry"],
  supply: "foraging",
};

// Developer page: not linked from anywhere and hidden from search engines.
export const Route = createFileRoute("/debug/data")({
  head: () => ({
    meta: [
      { title: pageTitle("Battle data") },
      { name: "description", content: "Developer view of the loaded battle data." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DebugData,
});

function DebugData() {
  const { matches, isLooseMatch } = findMatches(SAMPLE_SCENARIO, battles);
  return (
    <main id="main-content" className="mx-auto w-full max-w-2xl flex-1 px-5 pb-16 pt-10 sm:pt-16">
      <h1 className="font-display text-3xl text-foreground">Battle data</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Battles loaded: <span className="font-semibold text-foreground">{battles.length}</span>
      </p>
      <ul className="mt-8 divide-y divide-border border-y border-border">
        {battles.map((battle, index) => (
          <li key={`${battle.id}-${index}`} className="py-3">
            <span className="text-foreground">{battle.name}</span>{" "}
            <code className="text-sm text-muted-foreground">{battle.id}</code>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 font-display text-2xl text-foreground">Sample match</h2>
      <p className="mt-3 text-muted-foreground">
        Scenario: terrain {SAMPLE_SCENARIO.terrain}, ratio {SAMPLE_SCENARIO.ratio}, comp [
        {SAMPLE_SCENARIO.comp.join(", ")}], supply {SAMPLE_SCENARIO.supply}. Loose match:{" "}
        {isLooseMatch ? "yes" : "no"}.
      </p>
      <ol data-testid="sample-matches" className="mt-6 divide-y divide-border border-y border-border">
        {matches.map(({ battle, score }, index) => (
          <li key={`${battle.id}-${index}`} className="flex justify-between gap-4 py-3">
            <span className="text-foreground">
              {index + 1}. {battle.name}
            </span>
            <span className="font-semibold text-foreground">{score.total} / 100</span>
          </li>
        ))}
      </ol>
    </main>
  );
}
