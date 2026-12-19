import { createFileRoute } from "@tanstack/react-router";

import { TextPage, textLink, textPageHead } from "@/components/text-page";
import { ISSUE_FORM_URL, REPO_URL } from "@/config";

const HEADING = "Add a battle";
const DESCRIPTION =
  "Anyone can suggest a historical battle for the library through a short GitHub form.";

export const Route = createFileRoute("/contribute")({
  head: () => textPageHead("/contribute", HEADING, DESCRIPTION),
  component: Contribute,
});

function Contribute() {
  return (
    <TextPage heading={HEADING}>
      <p>
        The battle library grows through suggestions. Anyone can propose a battle by filling in a
        short form on GitHub: its name, year and place, the side the story is told from, and how
        terrain, numbers, troops and supply shaped the outcome.
      </p>
      <p>
        A curator reviews each suggestion, checks it against the sources and adds it to the
        library. You need a free GitHub account to send the form.
      </p>
      {ISSUE_FORM_URL !== "" && (
        <p>
          <a
            href={ISSUE_FORM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
          >
            Suggest a battle
          </a>
        </p>
      )}
      {REPO_URL !== "" && (
        <p>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className={`inline-flex min-h-11 items-center ${textLink}`}
          >
            View the project on GitHub
          </a>
        </p>
      )}
    </TextPage>
  );
}
