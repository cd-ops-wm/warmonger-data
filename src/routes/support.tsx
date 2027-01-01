import { createFileRoute } from "@tanstack/react-router";

import { TextPage, textLink, textPageHead } from "@/components/text-page";
import { SUPPORT_URL } from "@/config";

const HEADING = "Support This Project";
const DESCRIPTION =
  "Get the Warmonger Battle Brief Workbook, a printable set of worksheets and checklists for building scenes from real history. Pay what you like, starting at $5.";
const SUPPORT_EMAIL = "erhansaas@gmail.com";

export const Route = createFileRoute("/support")({
  head: () => textPageHead("/support", HEADING, DESCRIPTION),
  component: Support,
});

function Support() {
  return (
    <TextPage heading={HEADING}>
      <p>
        Warmonger is free and open source, and it will stay that way. Every feature works without
        paying anything.
      </p>
      <p>
        If it helped your story, you can get the Battle Brief Workbook, a printable set of
        worksheets and checklists for building scenes from real history. Pay what you like, starting
        at $5. Purchases also help cover the time it takes to check sources and add new battles. It
        is a digital product, not a charitable donation, and it is not tax-deductible.
      </p>
      <p>
        Payments are handled by Polar, which acts as merchant of
        record: Polar is the seller on your receipt and collects any sales tax or VAT that applies.
        Polar will ask for your email so it can send your receipt and download link.
      </p>
      <p>
        If something goes wrong, email{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`} className={textLink}>
          {SUPPORT_EMAIL}
        </a>{" "}
        within 14 days of purchase and I will sort it out. Supporter perks never lock any part of
        the app. Thank you for keeping history nerdy.
      </p>
      {SUPPORT_URL !== "" ? (
        <p>
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary/90"
          >
            Support This Project
          </a>
        </p>
      ) : (
        <p className="font-semibold text-muted-foreground">Coming soon</p>
      )}
    </TextPage>
  );
}
