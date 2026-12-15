import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { common } from "@/content/common";
import { homeContent } from "@/content/home";
import { profile } from "@/config/profile";
import { interpolate } from "@/lib/interpolate";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Availability } from "@/components/ui/Availability";
import { ScopeSheet } from "./ScopeSheet";
import { isPlatform, platformLabel, platformProfile, type HomeMode } from "./mode";

/**
 * The promise on the left, the paperwork that backs it on the right: a sample of the
 * written scope a client gets before any work starts.
 */
export function HomeHero({ locale, mode = "site" }: { locale: Locale; mode?: HomeMode }) {
  const c = homeContent[locale];
  const t = common[locale];
  const platform = isPlatform(mode) ? platformLabel(mode) : null;
  const profileUrl = isPlatform(mode) ? platformProfile(mode) : undefined;

  return (
    <section className="container-page pb-[clamp(3.5rem,6vw,5.5rem)] pt-[clamp(1.75rem,3.5vw,3.25rem)]" aria-labelledby="home-title">
      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-6 lg:pt-4">
          <Availability t={t} services className="text-[0.92rem]" />
          <h1 id="home-title" className="hero-title mt-5">
            {c.hero.title}
          </h1>
          <p className="lede mt-6">{platform ? c.via.lede : c.hero.lede}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            {platform ? (
              profileUrl ? (
                <a href={profileUrl} className="btn btn-primary" rel="noopener noreferrer">
                  {interpolate(c.via.continue, { platform })}
                </a>
              ) : (
                <a href="#continue" className="btn btn-primary">
                  {interpolate(c.via.continue, { platform })}
                </a>
              )
            ) : (
              <ButtonLink href={localizedPath(locale, "contact")}>{t.cta.startProject}</ButtonLink>
            )}
            <a href="#work" className="btn btn-ghost">
              {c.hero.viewWork}
            </a>
            <a href="#process" className="link-cta">
              {c.hero.process}
            </a>
          </div>

          <dl className="mt-10 max-w-[34rem] border-t border-ink text-[0.96rem]">
            {c.hero.promises.map((p) => (
              <div key={p.when} className="grid gap-x-4 border-b border-line py-2.5 xs:grid-cols-[9.5rem_minmax(0,1fr)]">
                <dt className="label pt-[0.2em]">{p.when}</dt>
                <dd>{p.what}</dd>
              </div>
            ))}
          </dl>
          {!platform && (
            <p className="mt-2 text-[0.92rem] text-ink-2">
              <a href="#platforms" className="inline-block py-2 underline decoration-ink-3 underline-offset-4 hover:text-ink hover:decoration-ink">
                {c.hero.hire}
              </a>
            </p>
          )}
        </div>

        <div className="lg:col-span-6">
          <ScopeSheet
            t={c.sheet}
            signName={profile.name}
            payment={platform ? interpolate(c.via.sheetPayment, { platform }) : c.sheet.payment}
            contactHref={platform ? undefined : localizedPath(locale, "contact")}
          />
        </div>
      </div>
    </section>
  );
}
