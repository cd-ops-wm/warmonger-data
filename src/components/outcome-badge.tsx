import { outcomeLabel } from "@/lib/battles";

const OUTCOME_CLASSES: Record<string, string> = {
  victory: "border-outcome-victory/60 bg-outcome-victory/15 text-outcome-victory",
  defeat: "border-outcome-defeat/60 bg-outcome-defeat/15 text-outcome-defeat",
  pyrrhic: "border-outcome-pyrrhic/60 bg-outcome-pyrrhic/15 text-outcome-pyrrhic",
  narrow_escape: "border-outcome-escape/60 bg-outcome-escape/15 text-outcome-escape",
};

export function OutcomeBadge({ outcome }: { outcome: string }) {
  const className = OUTCOME_CLASSES[outcome] ?? "border-border bg-muted text-foreground";
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full border px-3 py-1 text-sm font-semibold ${className}`}
    >
      {outcomeLabel(outcome)}
    </span>
  );
}
