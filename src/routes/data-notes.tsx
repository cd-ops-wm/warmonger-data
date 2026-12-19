import { createFileRoute } from "@tanstack/react-router";

import { TextPage, textLink, textPageHead } from "@/components/text-page";
import { REPO_URL } from "@/config";

const HEADING = "About the data";
const DESCRIPTION =
  "How the battle records are written: estimated troop numbers, curated tags, original summaries, one viewpoint per battle, and the licenses.";

export const Route = createFileRoute("/data-notes")({
  head: () => textPageHead("/data-notes", HEADING, DESCRIPTION),
  component: DataNotes,
});

function DataNotes() {
  return (
    <TextPage heading={HEADING}>
      <ul>
        <li>
          <strong>Troop numbers are estimates.</strong> They come from historians, who often
          disagree, so treat every figure as approximate.
        </li>
        <li>
          <strong>Tags are curator judgments.</strong> The terrain, force ratio, composition and
          supply tags on each battle are a curator's reading of the sources, not hard facts.
        </li>
        <li>
          <strong>Summaries are written in original words.</strong> They are not copied from
          books or other websites.
        </li>
        <li>
          <strong>Each battle is told from one viewpoint.</strong> The outcome, force ratio and
          supply describe that side only; the other side would read very differently.
        </li>
        <li>
          <strong>Corrections are welcome</strong> through{" "}
          {REPO_URL !== "" ? (
            <a href={REPO_URL} target="_blank" rel="noreferrer" className={textLink}>
              GitHub
            </a>
          ) : (
            "GitHub"
          )}
          .
        </li>
      </ul>

      <h2>Licenses</h2>
      <p>The battle data is licensed CC BY 4.0. The code is licensed MIT.</p>
    </TextPage>
  );
}
