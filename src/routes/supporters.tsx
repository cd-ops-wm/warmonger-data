import { createFileRoute } from "@tanstack/react-router";

import { TextPage, textPageHead } from "@/components/text-page";
import { supporters } from "@/lib/supporters";

const HEADING = "Thank you";
const DESCRIPTION = "The people who support Warmonger and help keep it free and open source.";

export const Route = createFileRoute("/supporters")({
  head: () => textPageHead("/supporters", HEADING, DESCRIPTION),
  component: Supporters,
});

function Supporters() {
  return (
    <TextPage heading={HEADING}>
      {supporters.length === 0 ? (
        <p>Be the first.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {supporters.map((supporter, index) => (
            <div
              key={`${supporter.name}-${index}`}
              className="min-w-0 rounded-lg border border-border bg-card p-4 text-card-foreground"
            >
              <p className="font-display text-lg leading-tight text-foreground">
                {supporter.name}
              </p>
              {supporter.note !== "" && (
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {supporter.note}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </TextPage>
  );
}
