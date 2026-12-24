import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { locales, localeMeta } from "@/i18n/config";
import { profile } from "@/config/profile";
import { resolveLocale } from "@/lib/locale";
import "../globals.css";

/**
 * Two families, both drawn for Latin and Thai together, so English, German and Thai
 * pages speak with one voice: Mitr, as heavy as a sign on a building site, for headings;
 * Anuphan for everything that is read or pressed. The files live in the repository, so a
 * build needs no font server. Thai glyphs load only when a page uses them.
 */
const heading = localFont({ src: "../../fonts/mitr-latin-600-normal.woff2", weight: "600", variable: "--font-mitr", display: "swap" });
const headingThai = localFont({ src: "../../fonts/mitr-thai-600-normal.woff2", weight: "600", variable: "--font-mitr-thai", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0E01-0E5B, U+200C-200D, U+25CC" }] });
const text = localFont({ src: "../../fonts/anuphan-latin-wght-normal.woff2", weight: "100 700", variable: "--font-anuphan", display: "swap" });
const textThai = localFont({ src: "../../fonts/anuphan-thai-wght-normal.woff2", weight: "100 700", variable: "--font-anuphan-thai", display: "swap", preload: false, adjustFontFallback: false, declarations: [{ prop: "unicode-range", value: "U+0E01-0E5B, U+200C-200D, U+25CC" }] });
/** Code, terminal output and diagrams only, so it is never preloaded. */
const mono = localFont({ src: "../../fonts/geist-mono-latin-wght-normal.woff2", weight: "100 900", variable: "--font-geist-mono", display: "swap", preload: false });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#ffb71b", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} — ${profile.headline}`, template: `%s — ${profile.name}` },
  applicationName: `${profile.name} — ${profile.headline}`,
  authors: [{ name: profile.name, url: profile.links.github }],
  robots: { index: true, follow: true },
};

/**
 * Document shell only. Site chrome (header, footer, contact details) lives in the
 * (site) group; the platform editions under (platform) deliberately leave it out.
 */
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  return (
    <html lang={localeMeta[locale].htmlLang} className={[heading, headingThai, text, textThai, mono].map((f) => f.variable).join(" ")}>
      <body>{children}</body>
    </html>
  );
}
