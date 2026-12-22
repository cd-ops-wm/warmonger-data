import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

import { pageTitle } from "@/config";
import { BrandLabel } from "@/components/brand-label";
import { OutcomeBadge } from "@/components/outcome-badge";
import { PrintButton, PrintFooter, PrintHeader } from "@/components/print-brief";
import { battles } from "@/lib/battles";
import { PART_MAX, findMatches, type Match, type Scenario, type ScoreParts } from "@/lib/matching";
import {
  SECTIONS,
  fromSearch,
  labelsFor,
  parseScenarioSearch,
  toSearch,
  type Selection,
} from "@/lib/scenario";

const TITLE = pageTitle("Your matching battles");
const DESCRIPTION =
  "The three real historical battles that most resemble your fictional scenario, with what decided them and lessons for your story.";

export const Route = createFileRoute("/results")({
  validateSearch: parseScenarioSearch,
  // A missing or invalid choice sends the visitor back to the form.
  beforeLoad: ({ search }) => {
    if (!fromSearch(search)) throw redirect({ to: "/" });
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/results" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/results" }],
  }),
  component: Results,
});

const buttonBase =
  "inline-flex min-h-14 w-full items-center justify-center rounded-lg border border-primary px-6 text-center text-base font-semibold transition-colors duration-150 min-[400px]:text-lg";
const outlineButton = `${buttonBase} text-primary hover:bg-primary hover:text-primary-foreground`;
const solidButton = `${buttonBase} bg-primary text-primary-foreground hover:bg-primary/90`;

const PARTS: ReadonlyArray<{ key: keyof ScoreParts; label: string }> = [
  { key: "terrain", label: "Terrain" },
  { key: "ratio", label: "Force ratio" },
  { key: "composition", label: "Composition" },
  { key: "supply", label: "Supply" },
];

function toScenario(selection: Selection): Scenario {
  return {
    terrain: selection.terrain[0] ?? "",
    ratio: selection.ratio[0] ?? "",
    comp: selection.comp,
    supply: selection.supply[0] ?? "",
  };
}

function Results() {
  const selection = fromSearch(Route.useSearch());
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  if (!selection) return null;

  const { matches, isLooseMatch } = findMatches(toScenario(selection), battles);
  const recap = SECTIONS.map((section) => labelsFor(selection, section).join(", ")).join(" · ");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return (
    <main id="main-content" className="mx-auto w-full max-w-2xl flex-1 px-4 pb-16 pt-10 sm:px-5 sm:pt-16">
      {/* On paper each battle carries its own header instead. */}
      <div className="print-hide">
        <BrandLabel />
        <h1 className="font-display text-[2rem] leading-[1.1] text-foreground min-[400px]:text-4xl sm:text-5xl">
          Your matching battles
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">Your scenario:</span> {recap}
        </p>
      </div>

      {isLooseMatch && (
        <p
          role="status"
          className="reveal mt-8 rounded-lg border border-primary bg-accent px-4 py-3 text-base font-medium text-accent-foreground"
        >
          No close match, here are the nearest.
        </p>
      )}

      <ol className="mt-8 space-y-6">
        {matches.map((match, index) => (
          <li key={match.battle.id} className="print-brief">
            <PrintHeader recap={recap} />
            <BattleCard match={match} rank={index + 1} defaultOpen={index === 0} />
            <PrintFooter />
          </li>
        ))}
      </ol>

      <div className="print-hide mt-10 grid gap-3 sm:grid-cols-2">
        <Link to="/" search={toSearch(selection)} className={outlineButton}>
          Change my scenario
        </Link>
        <button type="button" onClick={() => void copyLink()} className={solidButton}>
          Copy link to this scenario
        </button>
        <PrintButton className={`${outlineButton} sm:col-span-2`} />
      </div>
      <p
        role="status"
        className="print-hide mt-3 min-h-5 text-center text-sm text-muted-foreground"
      >
        {copyState === "copied" && "Link copied."}
        {copyState === "failed" &&
          "Could not copy. Copy the address from your browser's address bar instead."}
      </p>

      <p className="mt-10 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
        Troop numbers are scholarly estimates, and tags reflect curator judgment.
      </p>

      <p className="print-hide mt-2 text-sm text-muted-foreground">
        <Link
          to="/support"
          className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors duration-150 hover:text-foreground"
        >
          Support this project
        </Link>
      </p>
    </main>
  );
}

function BattleCard({
  match,
  rank,
  defaultOpen,
}: {
  match: Match;
  rank: number;
  defaultOpen: boolean;
}) {
  const { battle, score } = match;

  return (
    <article className="rounded-lg border border-border bg-card p-4 text-card-foreground min-[400px]:p-5 sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Match {rank}
          </p>
          <h2 className="mt-1 font-display text-2xl leading-tight text-foreground sm:text-3xl">
            {battle.name}
          </h2>
        </div>
        <p className="shrink-0 text-right">
          <span className="block font-display text-3xl leading-none text-primary">
            {Math.round(score.total)}%
          </span>
          <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground">match</span>
        </p>
      </div>

      <p className="mt-2 text-base text-muted-foreground">
        {battle.year} · {battle.location}
      </p>

      <p className="mt-4">
        <OutcomeBadge outcome={battle.outcome} />
      </p>

      <p className="mt-4 text-base leading-relaxed text-foreground">
        <span className="text-muted-foreground">You are playing:</span> {battle.viewpoint}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Score breakdown">
        {PARTS.map((part) => (
          <li
            key={part.key}
            className="rounded-md border border-border bg-secondary px-2.5 py-1 text-sm text-secondary-foreground"
          >
            {part.label} {score.parts[part.key]}/{PART_MAX[part.key]}
          </li>
        ))}
      </ul>

      <div className="mt-5 divide-y divide-border border-t border-border">
        <Disclosure title="What happened" defaultOpen={defaultOpen}>
          <p>{battle.summary}</p>
        </Disclosure>
        <Disclosure title="How terrain, numbers and supply decided it" defaultOpen={defaultOpen}>
          <p>{battle.decided_by}</p>
        </Disclosure>
        <Disclosure title="Lessons for Your Story" defaultOpen={defaultOpen}>
          <ul className="list-disc space-y-2 pl-5">
            {battle.lessons.map((lesson, index) => (
              <li key={index}>{lesson}</li>
            ))}
          </ul>
        </Disclosure>
      </div>

      <Link
        to="/battles/$id"
        params={{ id: battle.id }}
        className="print-hide mt-2 inline-flex min-h-11 items-center text-base font-semibold text-primary underline underline-offset-4 transition-colors duration-150 hover:text-foreground"
      >
        Read full record
      </Link>
    </article>
  );
}

function Disclosure({
  title,
  defaultOpen,
  children,
}: {
  title: string;
  defaultOpen: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <section>
      <h3>
        {/* The toggle button is hidden on paper; this plain title replaces it. */}
        <span className="print-only font-display text-lg">{title}</span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((prev) => !prev)}
          className="grid min-h-12 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 text-left font-display text-lg text-foreground transition-colors duration-150 hover:text-primary"
        >
          <span className="min-w-0">{title}</span>
          <ChevronDown
            aria-hidden="true"
            className={`size-5 shrink-0 text-primary transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          />
        </button>
      </h3>
      <div
        id={panelId}
        className={`disclosure-panel reveal pb-4 text-base leading-relaxed text-muted-foreground ${open ? "" : "hidden"}`}
      >
        {children}
      </div>
    </section>
  );
}
