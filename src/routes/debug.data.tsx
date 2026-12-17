import { createFileRoute } from "@tanstack/react-router";

import { battles } from "@/lib/battles";

// Developer page: not linked from anywhere and hidden from search engines.
export const Route = createFileRoute("/debug/data")({
  head: () => ({
    meta: [
      { title: "Battle data — Warmonger" },
      { name: "description", content: "Developer view of the loaded battle data." },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DebugData,
});

function DebugData() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 pb-16 pt-10 sm:pt-16">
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
    </main>
  );
}
