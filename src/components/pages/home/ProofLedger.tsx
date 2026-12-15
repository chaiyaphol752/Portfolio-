import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { common } from "@/content/common";
import { homeContent } from "@/content/home";
import { evidence } from "@/config/evidence";
import { profile } from "@/config/profile";
import { interpolate } from "@/lib/interpolate";
import { isPlatform, pagePath, type HomeMode } from "./mode";

type ProofId = keyof (typeof homeContent)["en"]["proof"]["items"];

/**
 * Claims with a way to check each one. Every row ends in a link to something the
 * visitor can open: a live site, a public repository, or a third-party test they
 * run themselves. Platform editions leave out the row that leads into the main site.
 */
export function ProofLedger({ locale, mode = "site" }: { locale: Locale; mode?: HomeMode }) {
  const c = homeContent[locale].proof;
  const t = common[locale];
  const pageUrl = `${profile.siteUrl}${pagePath(locale, mode)}`;

  const targets: Record<ProofId, { href: string; external: boolean }> = {
    live: { href: evidence.liveSite.url, external: true },
    site: { href: localizedPath(locale, "systems"), external: false },
    source: { href: evidence.siteRepo, external: true },
    python: { href: evidence.pythonRepo, external: true },
    speed: { href: evidence.pageSpeed(pageUrl), external: true },
    security: { href: evidence.securityHeaders(profile.siteUrl), external: true },
  };
  const order: ProofId[] = isPlatform(mode) ? ["live", "source", "python", "speed", "security"] : ["live", "site", "source", "python", "speed", "security"];

  return (
    <section className="border-y border-line bg-paper-2" aria-labelledby="proof-title">
      <div className="container-page section">
        <div className="max-w-[44rem]">
          <h2 id="proof-title" className="h1">
            {interpolate(c.title, { count: order.length })}
          </h2>
          <p className="lede mt-4">{c.lede}</p>
        </div>

        <div className="sheet mt-10">
          <div aria-hidden className="hidden grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-8 border-b border-ink px-7 py-3 lg:grid">
            <p className="label pl-8">{c.colClaim}</p>
            <p className="label">{c.colCheck}</p>
          </div>
          <ul className="divide-y divide-line">
            {order.map((id) => {
              const item = c.items[id];
              const target = targets[id];
              return (
                <li key={id} className="grid gap-x-8 gap-y-2 px-5 py-5 sm:px-7 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
                  <p className="flex gap-3 font-display text-[1.06rem] font-semibold leading-snug">
                    <span aria-hidden className="mt-[0.15em] grid size-5 shrink-0 place-items-center rounded-[3px] border-[1.5px] border-ink">
                      <Check className="size-3.5 text-accent" strokeWidth={3.25} />
                    </span>
                    {item.claim}
                  </p>
                  <div className="pl-8 lg:pl-0">
                    <p className="text-[0.96rem] text-ink-2">{item.detail}</p>
                    <p className="mt-2.5">
                      {target.external ? (
                        <a href={target.href} target="_blank" rel="noopener noreferrer" className="check-link">
                          {item.action}
                          <ArrowUpRight className="ml-1 inline size-4 align-[-0.15em]" aria-hidden />
                          <span className="sr-only"> ({t.externalLink})</span>
                        </a>
                      ) : (
                        <Link href={target.href} className="check-link">
                          {item.action}
                        </Link>
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
