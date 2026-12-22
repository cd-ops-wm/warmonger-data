import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { pageTitle } from "@/config";
import { OutcomeBadge } from "@/components/outcome-badge";
import { PrintButton, PrintFooter, PrintHeader } from "@/components/print-brief";
import { eraLabel, findBattle } from "@/lib/battles";
import { labelForTag, type SectionKey } from "@/lib/scenario";

export const Route = createFileRoute("/battles/$id")({
  loader: ({ params }) => {
    const battle = findBattle(params.id);
    if (!battle) throw notFound();
    return { battle };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [{ title: pageTitle("Battle not found") }, { name: "robots", content: "noindex" }],
      };
    }
    const { battle } = loaderData;
    const title = pageTitle(`${battle.name} (${battle.year})`);
    return {
      meta: [
        { title },
        { name: "description", content: battle.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: battle.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/battles/${params.id}` },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: battle.summary },
      ],
      links: [{ rel: "canonical", href: `/battles/${params.id}` }],
    };
  },
  component: BattleRecord,
  notFoundComponent: BattleNotFound,
  errorComponent: BattleError,
});

const backLink =
  "inline-flex min-h-11 items-center text-base font-semibold text-primary underline underline-offset-4 transition-colors duration-150 hover:text-foreground";
const mainClass = "mx-auto w-full max-w-2xl flex-1 px-4 pb-16 pt-8 sm:px-5 sm:pt-12";

function BackToLibrary() {
  return (
    <Link to="/battles" className={`print-hide ${backLink}`}>
      Back to library
    </Link>
  );
}

function tagLabels(key: SectionKey, ids: readonly string[]): string {
  return ids.length > 0 ? ids.map((id) => labelForTag(key, id)).join(", ") : "None";
}

function BattleRecord() {
  const { battle } = Route.useLoaderData();

  const facts: ReadonlyArray<{ label: string; value: ReactNode }> = [
    { label: "Year", value: battle.year },
    { label: "Location", value: battle.location },
    { label: "Era", value: eraLabel(battle.era) },
    { label: "Outcome", value: <OutcomeBadge outcome={battle.outcome} /> },
    { label: "Viewpoint", value: battle.viewpoint },
    { label: "Terrain", value: labelForTag("terrain", battle.terrain) },
    { label: "Other terrain", value: tagLabels("terrain", battle.terrain_alt) },
    { label: "Force ratio", value: labelForTag("ratio", battle.force_ratio) },
    { label: "Army composition", value: tagLabels("comp", battle.composition) },
    { label: "Supply and logistics", value: labelForTag("supply", battle.supply) },
    { label: "Other supply conditions", value: tagLabels("supply", battle.supply_alt) },
    { label: "Record ID", value: battle.id },
  ];

  return (
    <main id="main-content" className={mainClass}>
      <PrintHeader />
      <BackToLibrary />
      <h1 className="mt-4 font-display text-[2rem] leading-[1.1] text-foreground min-[400px]:text-4xl sm:text-5xl">
        {battle.name}
      </h1>
      <PrintButton className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-primary px-6 text-base font-semibold text-primary transition-colors duration-150 hover:bg-primary hover:text-primary-foreground sm:w-auto" />

      <dl className="mt-8 divide-y divide-border border-y border-border">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="grid gap-1 py-3 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4"
          >
            <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground sm:pt-1">
              {fact.label}
            </dt>
            <dd className="min-w-0 text-base leading-relaxed text-foreground">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-10">
        <h2 className="font-display text-2xl text-foreground">What happened</h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">{battle.summary}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl text-foreground">
          How terrain, numbers and supply decided it
        </h2>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">{battle.decided_by}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl text-foreground">Lessons for Your Story</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted-foreground">
          {battle.lessons.map((lesson, index) => (
            <li key={index}>{lesson}</li>
          ))}
        </ul>
      </section>

      <div className="print-hide mt-10 border-t border-border pt-4">
        <BackToLibrary />
      </div>
      <PrintFooter />
    </main>
  );
}

function BattleNotFound() {
  return (
    <main id="main-content" className={mainClass}>
      <h1 className="font-display text-3xl text-foreground">Battle not found</h1>
      <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
        There is no battle with this address in the library.
      </p>
      <div className="mt-4">
        <BackToLibrary />
      </div>
    </main>
  );
}

function BattleError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <main id="main-content" className={mainClass}>
      <h1 className="font-display text-3xl text-foreground">This battle didn't load</h1>
      <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
        Something went wrong. Go back to the library and try again.
      </p>
      <div className="mt-4">
        <BackToLibrary />
      </div>
    </main>
  );
}
