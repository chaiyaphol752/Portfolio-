import { common } from "@/content/common";
import { profile } from "@/config/profile";
import { resolveLocale } from "@/lib/locale";
import { Header } from "@/components/shell/Header";
import { Footer } from "@/components/shell/Footer";
import { CommandPalette } from "@/components/shell/CommandPalette";

/** Full site chrome: navigation, contact details, command palette and structured data. */
export default async function SiteLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = common[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.nickname,
    url: profile.siteUrl,
    jobTitle: profile.headline,
    email: `mailto:${profile.contact.email}`,
    telephone: profile.contact.phone.display,
    address: { "@type": "PostalAddress", addressCountry: "DE" },
    knowsLanguage: ["th", "en", "de"],
    knowsAbout: ["Web development", "Multilingual websites", "Platforms and web applications", "Factory and production systems", "University websites", "Next.js", "TypeScript", "Python", "Workflow automation"],
    sameAs: [profile.links.github, profile.links.linkedin, profile.platforms.upwork, profile.platforms.fastwork, ...profile.links.freelance.map((f) => f.url)].filter(Boolean),
  };

  return (
    <>
      <a href="#main" className="skip-link">
        {t.skipToContent}
      </a>
      <Header locale={locale} t={t} brandName={profile.shortName} available={profile.availability === "open"} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer locale={locale} />
      <CommandPalette locale={locale} t={t} githubUrl={profile.links.github} sourceUrl={profile.sourceRepo} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
