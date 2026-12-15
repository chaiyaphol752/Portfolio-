export const pageIds = [
  "home",
  "projects",
  "capabilities",
  "ai-native",
  "case-studies",
  "lab",
  "systems",
  "command-center",
  "operator",
  "about",
  "contact",
  "privacy",
] as const;

export type PageId = (typeof pageIds)[number];

/**
 * main    what a client needs: the offer, the work, the person, how to get in touch
 * behind  how the work is done: skills, AI use, case studies, live tools and system pages
 * legal   privacy notice
 */
export type PageGroup = "main" | "behind" | "legal";

export interface PageDef {
  id: PageId;
  /** URL segment after the locale; empty for the home page. */
  slug: string;
  group: PageGroup;
  /** Shown directly in the desktop header; the rest live in the menu, footer and palette. */
  primary: boolean;
  /** Hidden from navigation, menus, palette and sitemap (kept reachable by URL only). */
  listed: boolean;
}

const primaryIds: readonly PageId[] = ["projects", "about"];
const mainIds: readonly PageId[] = ["home", "projects", "about", "contact"];
const legalIds: readonly PageId[] = ["privacy"];
/** Easter-egg pages that stay reachable but are not part of the client-facing navigation. */
const unlistedIds: readonly PageId[] = ["operator"];

export const pages: readonly PageDef[] = pageIds.map((id) => ({
  id,
  slug: id === "home" ? "" : id,
  group: mainIds.includes(id) ? "main" : legalIds.includes(id) ? "legal" : "behind",
  primary: primaryIds.includes(id),
  listed: !unlistedIds.includes(id),
}));

export function getPageBySlug(slug: string): PageDef | undefined {
  return pages.find((p) => p.slug === slug);
}

/** Sections of the home page that the header links to directly. */
export const homeAnchors = ["services", "process"] as const;
export type HomeAnchor = (typeof homeAnchors)[number];
