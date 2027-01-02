import { createFileRoute, Link } from "@tanstack/react-router";

import { TextPage, textLink, textPageHead } from "@/components/text-page";
import { SITE_NAME } from "@/config";
import { LOOSE_MATCH_BELOW, MAX_MATCHES, PART_MAX } from "@/lib/matching";

const HEADING = "What this is and how matching works";
const DESCRIPTION =
  "How the tool turns four choices about your fictional battle into a 100-point match against real historical battles.";

export const Route = createFileRoute("/about")({
  head: () => textPageHead("/about", HEADING, DESCRIPTION),
  component: About,
});

function About() {
  return (
    <TextPage heading={HEADING}>
      <p>
        {SITE_NAME} is a free tool for writers, worldbuilders, game masters and screenwriters. You
        describe the battle in your story, and it shows you the real historical battles that
        resemble it most, so you can borrow what actually happened.
      </p>

      <h2>The four inputs</h2>
      <ul>
        <li>
          <strong>Terrain:</strong> where the fight happens, such as a mountain pass, open plains
          or a walled city. You pick one.
        </li>
        <li>
          <strong>Force ratio:</strong> how your side compares in numbers: heavily outnumbered,
          roughly equal, or overwhelming force. You pick one.
        </li>
        <li>
          <strong>Army composition:</strong> what your side is made of, such as heavy cavalry,
          infantry or archers. You pick one to three.
        </li>
        <li>
          <strong>Supply and logistics:</strong> how well your side is fed and equipped, from
          well-supplied to cut off and starving. You pick one.
        </li>
      </ul>

      <h2>The 100-point score</h2>
      <p>
        Every battle in the library is compared with your scenario and given a score out of 100.
        Each of the four inputs contributes its own share:
      </p>
      <ul>
        <li>
          <strong>Terrain, up to {PART_MAX.terrain} points:</strong> full points when the
          battle's main terrain is the one you chose, half when your terrain was a secondary
          feature of the battlefield, otherwise none.
        </li>
        <li>
          <strong>Force ratio, up to {PART_MAX.ratio} points:</strong> full points for the same
          ratio, 10 points when it is one step away (for example "roughly equal" when you chose
          "heavily outnumbered"), and none when it is the opposite extreme.
        </li>
        <li>
          <strong>Army composition, up to {PART_MAX.composition} points:</strong> the more troop
          types your side shares with the battle, and the fewer that appear on only one side, the
          higher the score. An identical mix earns full points.
        </li>
        <li>
          <strong>Supply, up to {PART_MAX.supply} points:</strong> full points when the supply
          situation is the same, half when yours was a secondary factor in the battle, otherwise
          none.
        </li>
      </ul>
      <p>
        The {MAX_MATCHES} highest-scoring battles are shown, best first, with the points for each
        part so you can see why a battle matched. If all {MAX_MATCHES} come from the same era and
        a battle from another era scores almost as well, it takes third place to give you some
        variety. When even the best score is below {LOOSE_MATCH_BELOW}, the results are marked as
        the nearest available rather than a close match.
      </p>
      <h2>Privacy</h2>
      <p>
        This app has no accounts and does not ask for personal information. If you buy the optional
        Battle Brief Workbook, the payment is handled by Polar, which collects your email and payment
        details under its own privacy policy.
      </p>
      <p>
        <Link to="/" className={textLink}>
          Describe your scenario
        </Link>
      </p>
    </TextPage>
  );
}
