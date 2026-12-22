import type { ReactNode } from "react";

import { BrandLabel } from "@/components/brand-label";
import { pageTitle } from "@/config";

export const textLink =
  "font-semibold text-primary underline underline-offset-4 transition-colors duration-150 hover:text-foreground";

/** Head tags shared by the plain text pages. */
export function textPageHead(path: string, heading: string, description: string) {
  const title = pageTitle(heading);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}

export function TextPage({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <main id="main-content" className="mx-auto w-full max-w-2xl flex-1 px-4 pb-16 pt-10 sm:px-5 sm:pt-16">
      <BrandLabel />
      <h1 className="font-display text-[2rem] leading-[1.1] text-foreground min-[400px]:text-4xl">
        {heading}
      </h1>
      <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </main>
  );
}
