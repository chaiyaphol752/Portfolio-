import { ArrowUpRight, Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { common } from "@/content/common";
import { homeContent } from "@/content/home";
import { platformIds, platformName, profile, type PlatformId } from "@/config/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";

function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 space-y-1.5 text-[0.96rem]">
      {items.map((p) => (
        <li key={p} className="flex gap-2.5">
          <Check className="mt-[0.28em] size-4 shrink-0 text-accent" strokeWidth={2.75} aria-hidden />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Three ways to hire: directly, or with Upwork or Fastwork in between. Thai visitors
 * see Fastwork first. A profile button appears only when the profile URL is configured.
 */
export function PlatformsSection({ locale }: { locale: Locale }) {
  const c = homeContent[locale].platforms;
  const t = common[locale];
  const order: PlatformId[] = locale === "th" ? ["fastwork", "upwork"] : ["upwork", "fastwork"];
  const anyProfile = platformIds.some((id) => profile.platforms[id]);

  return (
    <section id="platforms" className="border-y border-line bg-paper-2" aria-labelledby="platforms-title">
      <div className="container-page section">
        <div className="max-w-[44rem]">
          <h2 id="platforms-title" className="h1">
            {c.title}
          </h2>
          <p className="lede mt-4">{c.body}</p>
        </div>

        <ul className="mt-10 grid gap-5 lg:grid-cols-3">
          <li className="sheet flex flex-col p-6">
            <h3 className="font-display text-[1.2rem] font-semibold">{c.items.direct.title}</h3>
            <p className="mt-1 text-[0.94rem] text-ink-3">{c.items.direct.audience}</p>
            <Points items={c.items.direct.points} />
            <div className="mt-auto pt-6">
              <ButtonLink href={localizedPath(locale, "contact")}>{c.items.direct.cta}</ButtonLink>
            </div>
          </li>
          {order.map((id) => {
            const item = c.items[id];
            const url = profile.platforms[id];
            return (
              <li key={id} className="sheet flex flex-col p-6">
                <h3 className="font-display text-[1.2rem] font-semibold">{platformName[id]}</h3>
                <p className="mt-1 text-[0.94rem] text-ink-3">{item.audience}</p>
                <Points items={item.points} />
                {url && (
                  <div className="mt-auto pt-6">
                    <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      {item.cta}
                      <ArrowUpRight className="size-4" aria-hidden />
                      <span className="sr-only"> ({t.externalLink})</span>
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {!anyProfile && <p className="mt-5 text-[0.96rem] text-ink-2">{c.noProfile}</p>}
      </div>
    </section>
  );
}
