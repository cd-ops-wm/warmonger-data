import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";

import { SITE_NAME, SITE_TAGLINE, SITE_TITLE } from "@/config";
import {
  EMPTY_SELECTION,
  SECTIONS,
  fromSearch,
  isScenarioComplete,
  isSectionAnswered,
  parseScenarioSearch,
  toSearch,
  toggleOption,
  type Section,
  type Selection,
} from "@/lib/scenario";

const TITLE = SITE_TITLE;
const DESCRIPTION =
  "A free tool for writers, worldbuilders, game masters and screenwriters: describe your fictional battle and find the real historical ones that resemble it.";

export const Route = createFileRoute("/")({
  // Choices carried back from the results page pre-fill the form.
  validateSearch: parseScenarioSearch,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [selection, setSelection] = useState<Selection>(() => fromSearch(search) ?? EMPTY_SELECTION);
  const complete = isScenarioComplete(selection);
  const answered = SECTIONS.filter((section) => isSectionAnswered(selection, section)).length;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!complete) return;
    void navigate({ to: "/results", search: toSearch(selection) });
  }

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-16 pt-10 sm:px-5 sm:pt-16">
      <header className="mb-8 sm:mb-12">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          {SITE_NAME}
        </p>
        <h1 className="font-display text-[2rem] leading-[1.1] text-foreground min-[400px]:text-4xl sm:text-5xl">
          Find the real battle behind your story
        </h1>
        <p className="mt-4 font-display text-xl leading-snug text-primary">{SITE_TAGLINE}</p>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Describe your fictional scenario and see which battles from history looked the same.
        </p>
      </header>

      <form onSubmit={onSubmit} className="space-y-10 sm:space-y-12">
        <div className="sticky top-0 z-10 -mx-4 border-b border-border bg-background/95 px-4 pb-3 pt-1 backdrop-blur-sm sm:-mx-5 sm:px-5">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <p className="min-w-0 text-sm font-medium text-muted-foreground">
              <span className="font-semibold text-foreground">{answered}</span> of {SECTIONS.length}{" "}
              answered
            </p>
            <Link
              to="/"
              onClick={() => setSelection(EMPTY_SELECTION)}
              className="inline-flex min-h-11 shrink-0 items-center px-1 text-sm font-semibold text-primary underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Start over
            </Link>
          </div>
          <div
            role="progressbar"
            aria-label="Sections answered"
            aria-valuemin={0}
            aria-valuemax={SECTIONS.length}
            aria-valuenow={answered}
            aria-valuetext={`${answered} of ${SECTIONS.length} answered`}
            className="flex gap-1.5"
          >
            {SECTIONS.map((section) => (
              <span
                key={section.key}
                className={`h-1 flex-1 rounded-full transition-colors duration-200 ${
                  isSectionAnswered(selection, section) ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        {SECTIONS.map((section, index) => (
          <SectionCards
            key={section.key}
            section={section}
            number={index + 1}
            selection={selection}
            onToggle={(id) => setSelection((prev) => toggleOption(prev, section, id))}
          />
        ))}

        <div className="pt-2">
          <button
            type="submit"
            disabled={!complete}
            className="min-h-14 w-full rounded-lg bg-primary px-6 text-lg font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
          >
            Find my battles
          </button>
          {!complete && (
            <p className="mt-3 text-center text-sm text-muted-foreground">
              Answer all four sections to continue.
            </p>
          )}
        </div>
      </form>
    </main>
  );
}

function SectionCards({
  section,
  number,
  selection,
  onToggle,
}: {
  section: Section;
  number: number;
  selection: Selection;
  onToggle: (id: string) => void;
}) {
  const chosen = selection[section.key];
  const multi = section.max > 1;
  const full = multi && chosen.length >= section.max;
  const answered = isSectionAnswered(selection, section);

  return (
    <fieldset className="min-w-0 scroll-mt-24">
      <legend className="flex w-full items-baseline gap-3">
        <span className="font-display text-lg text-primary">{number}.</span>
        <span className="min-w-0 font-display text-2xl text-foreground">{section.title}</span>
        {answered && (
          <Check
            aria-hidden="true"
            className="reveal ml-auto size-5 shrink-0 self-center text-primary"
          />
        )}
      </legend>
      <p className="mt-1 text-sm text-muted-foreground">{section.helper}</p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {section.options.map((option) => {
          const checked = chosen.includes(option.id);
          const disabled = full && !checked;
          return (
            <label
              key={option.id}
              className="option-card"
              data-checked={checked}
              data-disabled={disabled}
            >
              <input
                type={multi ? "checkbox" : "radio"}
                name={section.key}
                value={option.id}
                checked={checked}
                disabled={disabled}
                onChange={() => onToggle(option.id)}
                className="sr-only"
              />
              <span className="min-w-0 flex-1 text-base font-medium leading-snug">
                {option.label}
              </span>
              <span
                aria-hidden="true"
                className={`option-mark ${multi ? "rounded-sm" : "rounded-full"}`}
              >
                {checked && <Check className="size-3.5" strokeWidth={3} />}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
