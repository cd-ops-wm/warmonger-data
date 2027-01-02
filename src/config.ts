// Site-wide settings: the site name and the external links. Pages read them from here.
// A link left empty ("") is simply not shown.
export const SITE_NAME: string = "Warmonger";
export const SITE_TAGLINE: string = "Battle & Siege Finder for Creatives";
/** The full title used in browser tabs and share previews. */
export const SITE_TITLE: string = `${SITE_NAME} | ${SITE_TAGLINE}`;

/** The short description used in search results and share previews. */
export const SITE_DESCRIPTION: string =
  "Find real historical battles that resemble your fictional scenario.";

/** Title for one page: the page's own name first, then the full site title. */
export function pageTitle(page?: string): string {
  return page ? `${page} | ${SITE_TITLE}` : SITE_TITLE;
}
export const REPO_URL: string = "https://github.com/cd-ops-wm/warmonger-data";
export const ISSUE_FORM_URL: string = "https://github.com/cd-ops-wm/warmonger-data/issues/new?template=new-battle.yml";
export const SUPPORT_URL: string = "https://sandbox-api.polar.sh/v1/checkout-links/polar_cl_mI6eZIdeky2iHw37qoKQkzOkpPY808XGGsrD50KVP69/redirect";
