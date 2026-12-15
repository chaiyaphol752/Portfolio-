import { profile } from "./profile";

/**
 * Things a visitor can open to check a claim. Only real, public destinations:
 * a live site, public repositories, and third-party tools that test this site live.
 */
export const evidence = {
  /** Live client site (also listed in the projects data). */
  liveSite: { url: "https://wat-charoen-dham.de", label: "wat-charoen-dham.de" },
  /** Source of this site. */
  siteRepo: profile.sourceRepo,
  /** Open-source Python project. */
  pythonRepo: "https://github.com/chaiyaphol752/python-vibe-learning",
  /** Google PageSpeed Insights, run by the visitor against the page they are on. */
  pageSpeed: (pageUrl: string) => `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(pageUrl)}`,
  /** Independent scan of the HTTP security headers this site sends. */
  securityHeaders: (siteUrl: string) => `https://securityheaders.com/?q=${encodeURIComponent(siteUrl)}&followRedirects=on`,
} as const;
