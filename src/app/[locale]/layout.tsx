import type { Metadata, Viewport } from "next";
import { Bai_Jamjuree, Geist_Mono, Sarabun } from "next/font/google";
import { locales, localeMeta } from "@/i18n/config";
import { profile } from "@/config/profile";
import { resolveLocale } from "@/lib/locale";
import "../globals.css";

/**
 * Two families, both drawn for Latin and Thai together, so English, German and Thai
 * pages speak with one voice: Bai Jamjuree for headings, labels and controls;
 * Sarabun (the typeface of Thai official documents) for running text.
 * Only the Latin files are preloaded; Thai glyphs load when a page uses them.
 */
const heading = Bai_Jamjuree({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-heading", display: "swap" });
const text = Sarabun({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-text", display: "swap" });
/** Code, terminal output and diagrams only, so it is never preloaded. */
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap", preload: false });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#f3f5ef", width: "device-width", initialScale: 1 };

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
    <html lang={localeMeta[locale].htmlLang} className={`${heading.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
