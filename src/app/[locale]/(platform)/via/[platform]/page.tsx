import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { locales, localeMeta } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { homeContent } from "@/content/home";
import { common } from "@/content/common";
import { platformIds, platformName, profile, type PlatformId } from "@/config/profile";
import { resolveLocale } from "@/lib/locale";
import { interpolate } from "@/lib/interpolate";
import { BrandMark } from "@/components/brand/BrandMark";
import { HomeHero } from "@/components/pages/home/HomeHero";
import { ProofLedger } from "@/components/pages/home/ProofLedger";
import { ServicesSection } from "@/components/pages/home/ServicesSection";
import { SelectedWork } from "@/components/pages/home/SelectedWork";
import { ProcessSection } from "@/components/pages/home/ProcessSection";
import { AboutBrief } from "@/components/pages/home/AboutBrief";
import { Faq } from "@/components/pages/home/Faq";

type Props = { params: Promise<{ locale: string; platform: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return platformIds.map((platform) => ({ platform }));
}

const isPlatformId = (value: string): value is PlatformId => (platformIds as readonly string[]).includes(value);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { platform } = await params;
  const locale = await resolveLocale(params);
  if (!isPlatformId(platform)) return {};
  const c = homeContent[locale].via;
  const name = platformName[platform];
  const path = localizedPath(locale, `via/${platform}`);
  return {
    title: interpolate(c.metaTitle, { platform: name }),
    description: interpolate(c.metaDescription, { platform: name }),
    alternates: {
      canonical: path,
      languages: Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, localizedPath(l, `via/${platform}`)])),
    },
    // A landing page for marketplace visitors, not a search result.
    robots: { index: false, follow: false },
  };
}

/**
 * Platform edition: the home page for visitors who arrive from Upwork or Fastwork.
 * Same work, services and process, with every contact detail and every link into the
 * contact-carrying pages removed, because before a contract those marketplaces require
 * the conversation to stay on the platform. The platform is the only way forward.
 */
export default async function PlatformEdition({ params }: Props) {
  const { platform } = await params;
  const locale = await resolveLocale(params);
  if (!isPlatformId(platform)) notFound();

  const c = homeContent[locale].via;
  const t = common[locale];
  const name = platformName[platform];
  const profileUrl = profile.platforms[platform];
  const here = `via/${platform}`;

  return (
    <>
      <a href="#main" className="skip-link">
        {t.skipToContent}
      </a>
      <header className="border-b border-line bg-paper">
        <div className="container-page flex min-h-[var(--header-h)] flex-wrap items-center gap-x-4 gap-y-2 py-2">
          <p className="flex items-center gap-2.5">
            <BrandMark className="size-7 shrink-0" />
            <span className="font-display text-[1.02rem] font-semibold tracking-[-0.01em]">{profile.name}</span>
          </p>
          <nav aria-label={t.language} className="ml-auto">
            <ul className="flex items-center rounded-md border border-line p-0.5">
              {locales.map((l) => (
                <li key={l}>
                  <Link
                    href={localizedPath(l, here)}
                    hrefLang={localeMeta[l].htmlLang}
                    lang={localeMeta[l].htmlLang}
                    aria-current={l === locale ? "true" : undefined}
                    aria-label={localeMeta[l].name}
                    className={
                      "flex h-9 min-w-10 items-center justify-center rounded-[4px] px-2 font-display text-[0.8rem] font-semibold " +
                      (l === locale ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink")
                    }
                  >
                    {localeMeta[l].label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="border-t border-copy-2 bg-copy">
          <span className="container-page block py-2 text-[0.92rem]">{interpolate(c.notice, { platform: name })}</span>
        </p>
      </header>

      <main id="main" tabIndex={-1} className="outline-none">
        <HomeHero locale={locale} mode={platform} />
        <ProofLedger locale={locale} mode={platform} />
        <ServicesSection locale={locale} mode={platform} />
        <SelectedWork locale={locale} mode={platform} />
        <ProcessSection locale={locale} mode={platform} />
        <AboutBrief locale={locale} mode={platform} />
        <Faq locale={locale} mode={platform} />

        <section id="continue" className="night" aria-labelledby="continue-title">
          <div className="container-page section grid gap-x-14 gap-y-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 id="continue-title" className="h1">
                {interpolate(c.closingTitle, { platform: name })}
              </h2>
              <p className="mt-4 max-w-[54ch] text-[1.05rem] text-night-mute">{interpolate(c.closingBody, { platform: name })}</p>
            </div>
            <div className="lg:col-span-5">
              {profileUrl ? (
                <a href={profileUrl} rel="noopener noreferrer" className="btn btn-primary">
                  {interpolate(c.profile, { platform: name })}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              ) : (
                <p className="max-w-[40ch] font-display text-[1.05rem] font-semibold">{interpolate(c.back, { platform: name })}</p>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink bg-paper">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-[0.88rem] text-ink-3">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="max-w-[60ch]">{interpolate(c.footer, { platform: name })}</p>
        </div>
      </footer>
    </>
  );
}
