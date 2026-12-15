/**
 * Single source of truth for personal and contact information.
 * Components read from here; never repeat these literals elsewhere.
 */
export const profile = {
  name: "Chaiyaphol",
  /** Short name clients can use. Shown next to the full name where there is room. */
  nickname: "Chap",
  shortName: "Chaiyaphol",
  monogram: "C",
  /** Positioning line used in metadata and structured data. */
  headline: "Freelance web developer",
  /** Drives the availability indicator in the header, home page and contact page. */
  availability: "open" as "open" | "limited" | "closed",
  location: { en: "Germany", de: "Deutschland", th: "เยอรมนี" },
  contact: {
    email: "chaiyaphol.752@gmail.com",
    phone: { display: "+49 151 54914268", href: "tel:+4915154914268" },
  },
  links: {
    github: "https://github.com/chaiyaphol752",
    /** Add a LinkedIn URL to show it in the footer and contact page. */
    linkedin: undefined as string | undefined,
    /** Any other public profiles, e.g. { label: "Malt", url: "..." }. */
    freelance: [] as { label: string; url: string }[],
  },
  /**
   * Marketplace profiles. Paste the public profile URL and the "Hire me on …" buttons
   * appear on the home page, the contact page and the platform editions (/via/upwork,
   * /via/fastwork). Left undefined, the pages still explain how platform contracts work
   * but show no profile button.
   */
  platforms: {
    upwork: undefined as string | undefined,
    fastwork: undefined as string | undefined,
  },
  githubUsername: "chaiyaphol752",
  sourceRepo: "https://github.com/chaiyaphol752/Portfolio-",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const mailtoHref = `mailto:${profile.contact.email}`;

export const platformIds = ["upwork", "fastwork"] as const;
export type PlatformId = (typeof platformIds)[number];

/** Proper names of the marketplaces; never translated. */
export const platformName: Record<PlatformId, string> = { upwork: "Upwork", fastwork: "Fastwork" };

export type Profile = typeof profile;
