import { createFileRoute, Link } from "@tanstack/react-router";

import { SECTIONS, fromSearch, labelsFor, type ScenarioSearch } from "@/lib/scenario";

const TITLE = "Your scenario — Warmonger";
const DESCRIPTION =
  "The terrain, force ratio, army composition and supply situation you chose for your fictional battle.";

function readString(value: unknown): string | undefined {
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

export const Route = createFileRoute("/results")({
  validateSearch: (search: Record<string, unknown>): ScenarioSearch => {
    const out: ScenarioSearch = {};
    const terrain = readString(search["terrain"]);
    const ratio = readString(search["ratio"]);
    const comp = readString(search["comp"]);
    const supply = readString(search["supply"]);
    if (terrain) out.terrain = terrain;
    if (ratio) out.ratio = ratio;
    if (comp) out.comp = comp;
    if (supply) out.supply = supply;
    return out;
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Results,
});

const changeButton =
  "inline-flex min-h-14 w-full items-center justify-center rounded-lg border border-primary px-6 text-lg font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Results() {
  const selection = fromSearch(Route.useSearch());

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 pb-16 pt-10 sm:pt-16">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
        Warmonger
      </p>
      <h1 className="font-display text-4xl leading-[1.1] text-foreground sm:text-5xl">
        Your scenario
      </h1>

      {selection ? (
        <dl className="mt-10 divide-y divide-border border-y border-border">
          {SECTIONS.map((section) => (
            <div key={section.key} className="py-5">
              <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {section.title}
              </dt>
              <dd className="mt-2 font-display text-xl leading-snug text-foreground">
                {labelsFor(selection, section).join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          This scenario is incomplete. Go back and answer all four sections.
        </p>
      )}

      <div className="mt-10">
        <Link to="/" className={changeButton}>
          Change my scenario
        </Link>
      </div>
    </main>
  );
}
