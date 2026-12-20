import { SITE_NAME, SITE_TAGLINE } from "@/config";

/** The small uppercase label above each page heading: brand, separator, tagline. */
export function BrandLabel() {
  return (
    <p className="mb-5 flex flex-col gap-y-1 text-xs uppercase tracking-[0.3em] sm:flex-row sm:items-center sm:gap-x-3">
      <span className="font-bold text-primary">{SITE_NAME}</span>
      <span aria-hidden="true" className="hidden h-3 w-px shrink-0 bg-primary/60 sm:block" />
      <span className="min-w-0 text-[0.6875rem] font-medium tracking-[0.14em] text-primary/80 sm:text-xs sm:tracking-[0.3em]">
        {SITE_TAGLINE}
      </span>
    </p>
  );
}
