import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState, type FormEvent } from "react";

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

const TITLE = "Warmonger — Find the real battle behind your story";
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
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const [selection, setSelection] = useState<Selection>(() => fromSearch(search) ?? EMPTY_SELECTION);
  const complete = isScenarioComplete(selection);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!complete) return;
    void navigate({ to: "/results", search: toSearch(selection) });
  }

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 pb-16 pt-10 sm:pt-16">
      <header className="mb-12 sm:mb-16">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
          Warmonger
        </p>
        <h1 className="font-display text-4xl leading-[1.1] text-foreground sm:text-5xl">
          Find the real battle behind your story
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Describe your fictional scenario and see which battles from history looked the same.
        </p>
      </header>

      <form onSubmit={onSubmit} className="space-y-12">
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
            className="min-h-14 w-full rounded-lg bg-primary px-6 text-lg font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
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
    <fieldset className="min-w-0">
      <legend className="flex w-full items-baseline gap-3">
        <span className="font-display text-lg text-primary">{number}.</span>
        <span className="font-display text-2xl text-foreground">{section.title}</span>
        {answered && (
          <Check aria-hidden="true" className="ml-auto size-5 shrink-0 self-center text-primary" />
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
