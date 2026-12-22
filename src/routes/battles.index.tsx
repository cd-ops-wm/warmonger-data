import { BrandLabel } from "@/components/brand-label";
import { SITE_NAME, pageTitle } from "@/config";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { OutcomeBadge } from "@/components/outcome-badge";
import { ERAS, OUTCOMES, battles } from "@/lib/battles";
import {
  filterBattles,
  parseLibrarySearch,
  withLibraryValue,
  type LibraryFilterKey,
} from "@/lib/library";
import { SECTIONS, type Option } from "@/lib/scenario";

const TITLE = pageTitle("Battle Library");
const DESCRIPTION =
  `Browse every historical battle in ${SITE_NAME} and filter by terrain, force ratio, outcome and era.`;

export const Route = createFileRoute("/battles/")({
  validateSearch: parseLibrarySearch,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/battles" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/battles" }],
  }),
  component: Library,
});

function sectionOptions(key: "terrain" | "ratio"): readonly Option[] {
  return SECTIONS.find((section) => section.key === key)?.options ?? [];
}

const FILTER_GROUPS: ReadonlyArray<{
  key: LibraryFilterKey;
  title: string;
  options: readonly Option[];
}> = [
  { key: "terrain", title: "Terrain", options: sectionOptions("terrain") },
  { key: "ratio", title: "Force ratio", options: sectionOptions("ratio") },
  { key: "outcome", title: "Outcome", options: OUTCOMES },
  { key: "era", title: "Era", options: ERAS },
];

function Library() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  // The box keeps its own text so typing stays smooth while the address updates.
  const [query, setQuery] = useState(search.q ?? "");

  const shown = filterBattles(battles, { ...search, q: query });
  const hasFilters = query !== "" || FILTER_GROUPS.some((group) => search[group.key]);

  function setValue(key: "q" | LibraryFilterKey, value: string) {
    void navigate({
      to: ".",
      search: (prev) => withLibraryValue(prev, key, value),
      replace: true,
      resetScroll: false,
    });
  }

  function clearAll() {
    setQuery("");
    void navigate({ to: ".", search: {}, replace: true, resetScroll: false });
  }

  return (
    <main id="main-content" className="mx-auto w-full max-w-2xl flex-1 px-4 pb-16 pt-10 sm:px-5 sm:pt-16">
      <BrandLabel />
      <h1 className="font-display text-[2rem] leading-[1.1] text-foreground min-[400px]:text-4xl sm:text-5xl">
        Battle Library
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
        Every battle in the collection. Filter the list or search by name and location.
      </p>

      <div className="print-hide mt-8">
        <label htmlFor="library-search" className="text-sm font-semibold text-foreground">
          Search name or location
        </label>
        <input
          id="library-search"
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setValue("q", event.target.value);
          }}
          autoComplete="off"
          className="mt-2 block min-h-12 w-full rounded-lg border border-input bg-card px-4 text-base text-foreground transition-colors duration-150 placeholder:text-muted-foreground hover:border-primary"
        />
      </div>

      <div className="print-hide mt-6 space-y-5">
        {FILTER_GROUPS.map((group) => (
          <div key={group.key} role="group" aria-label={group.title}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {group.title}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {group.options.map((option) => {
                const active = search[group.key] === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setValue(group.key, active ? "" : option.id)}
                    className={`inline-flex min-h-11 items-center rounded-full border px-4 text-left text-sm font-medium transition-colors duration-150 ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-card-foreground hover:border-primary"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border pt-4">
        <p role="status" className="min-w-0 text-sm font-medium text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{shown.length}</span> of{" "}
          {battles.length} battles
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex min-h-11 shrink-0 items-center px-1 text-sm font-semibold text-primary underline underline-offset-4 transition-colors duration-150 hover:text-foreground"
          >
            Clear filters
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          No battles match these filters.
        </p>
      ) : (
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {shown.map((battle) => (
            <li key={battle.id} className="min-w-0">
              <Link
                to="/battles/$id"
                params={{ id: battle.id }}
                className="flex h-full flex-col rounded-lg border border-border bg-card p-4 text-card-foreground transition-colors duration-150 hover:border-primary"
              >
                <span className="font-display text-xl leading-tight text-foreground">
                  {battle.name}
                </span>
                <span className="mt-1 text-sm text-muted-foreground">{battle.year}</span>
                <span className="mt-3">
                  <OutcomeBadge outcome={battle.outcome} />
                </span>
                <span className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {battle.viewpoint}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
