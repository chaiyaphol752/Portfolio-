import { Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { common } from "@/content/common";
import { homeContent } from "@/content/home";
import { interpolate } from "@/lib/interpolate";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { StageCanvas } from "@/components/stage/StageCanvas";
import { sheetTypes } from "./sheet-types";
import { isPlatform, platformLabel, platformProfile, type HomeMode } from "./mode";

/**
 * The opening and the offer in one: a building site that stays in view while the four
 * kinds of project scroll past, each with its own building. All text is ordinary HTML in
 * reading order; the model behind it is an illustration and loads afterwards.
 */
export function HomeHero({ locale, mode = "site" }: { locale: Locale; mode?: HomeMode }) {
  const c = homeContent[locale];
  const s = c.services;
  const t = common[locale];
  const platform = isPlatform(mode) ? platformLabel(mode) : null;
  const profileUrl = isPlatform(mode) ? platformProfile(mode) : undefined;
  const contact = localizedPath(locale, "contact");

  return (
    <section className={platform ? "stage stage-plain" : "stage"} aria-labelledby="home-title">
      <div className="stage-open" data-stop>
        <h1 id="home-title" className="stage-title">
          {c.hero.title}
        </h1>
        <div className="stage-intro">
          <p>{platform ? c.via.lede : c.hero.lede}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {platform ? (
              <a href={profileUrl ?? "#continue"} className="btn btn-primary" rel="noopener noreferrer">
                {interpolate(c.via.continue, { platform })}
              </a>
            ) : (
              <ButtonLink href={contact}>{t.cta.startProject}</ButtonLink>
            )}
            <a href="#work" className="btn btn-ghost">
              {c.hero.viewWork}
            </a>
          </div>
        </div>
      </div>

      <div id="services" className="stage-stop" data-stop>
        <div className="stage-panel">
          <h2 className="stage-heading">{s.title}</h2>
          <p className="mt-4 text-[1.1rem]">{s.lede}</p>
          <dl className="mt-7 border-t-2 border-ink">
            {c.hero.promises.map((p) => (
              <div key={p.when} className="border-b border-line py-3">
                <dt className="label">{p.when}</dt>
                <dd className="mt-0.5">{p.what}</dd>
              </div>
            ))}
          </dl>
          {!platform && (
            <a href="#platforms" className="link-cta mt-3">
              {c.hero.hire}
            </a>
          )}
        </div>
      </div>

      {sheetTypes.map((id) => {
        const item = s.items[id];
        return (
          <article key={id} id={`service-${id}`} className="stage-stop" data-stop aria-labelledby={`service-${id}-title`}>
            <div className="stage-panel">
              <h3 id={`service-${id}-title`} className="stage-heading">
                {item.title}
              </h3>
              <p className="mt-3 lg:mt-4 lg:text-[1.1rem]">{item.outcome}</p>
              <ul className="mt-4 space-y-1.5 lg:mt-6 lg:space-y-2.5">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-[0.2em] size-5 shrink-0" strokeWidth={3} aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 hidden space-y-2 text-[0.95rem] lg:block">
                <div>
                  <dt className="label">{s.fit}</dt>
                  <dd>{item.fit}</dd>
                </div>
                {item.example && (
                  <div>
                    <dt className="label">{s.example}</dt>
                    <dd>{item.example}</dd>
                  </div>
                )}
              </dl>
              {!platform && (
                <ButtonLink href={`${contact}?type=${id}`} className="mt-5 lg:mt-7">
                  {item.cta}
                </ButtonLink>
              )}
            </div>
          </article>
        );
      })}

      <StageCanvas t={c.stage} tags={sheetTypes.map((id) => ({ id, label: c.sheet.types[id].label, href: `#service-${id}` }))} />
    </section>
  );
}
