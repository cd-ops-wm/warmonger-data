// Site-wide settings: the site name and the external links. Pages read them from here.
// A link left empty ("") is simply not shown.
export const SITE_NAME: string = "Warmonger";
export const SITE_TAGLINE: string = "Battle & Siege Finder for Creatives";
/** The full title used in browser tabs and share previews. */
export const SITE_TITLE: string = `${SITE_NAME} | ${SITE_TAGLINE}`;

/** Title for one page: the page's own name first, then the full site title. */
export function pageTitle(page?: string): string {
  return page ? `${page} | ${SITE_TITLE}` : SITE_TITLE;
}
export const REPO_URL: string = "";
export const ISSUE_FORM_URL: string = "";
export const SUPPORT_URL: string = "";
