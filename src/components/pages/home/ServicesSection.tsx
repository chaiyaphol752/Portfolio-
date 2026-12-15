import Link from "next/link";
import { Check } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { homeContent } from "@/content/home";
import { sheetTypes } from "./sheet-types";
import { isPlatform, type HomeMode } from "./mode";

/** What can be hired, in the client's words: the outcome, what arrives, who it suits. */
export function ServicesSection({ locale, mode = "site" }: { locale: Locale; mode?: HomeMode }) {
  const c = homeContent[locale].services;
  const contact = localizedPath(locale, "contact");

  return (
    <section id="services" className="container-page section" aria-labelledby="services-title">
      <div className="max-w-[44rem]">
        <h2 id="services-title" className="h1">
          {c.title}
        </h2>
        <p className="lede mt-4">{c.lede}</p>
      </div>

      <ul className="mt-10 border-t border-ink">
        {sheetTypes.map((id) => {
          const s = c.items[id];
          return (
            <li key={id} id={`service-${id}`} className="grid gap-x-10 gap-y-5 border-b border-ink py-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="font-display text-[1.32rem] font-semibold leading-[1.2] tracking-[-0.01em]">{s.title}</h3>
                <p className="mt-3 max-w-[44ch] text-ink-2">{s.outcome}</p>
                {!isPlatform(mode) && (
                  <Link href={`${contact}?type=${id}`} className="link-cta mt-2">
                    {s.cta}
                  </Link>
                )}
              </div>
              <div className="lg:col-span-4">
                <p className="label mb-2">{c.youGet}</p>
                <ul className="space-y-1.5 text-[0.96rem]">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <Check className="mt-[0.28em] size-4 shrink-0 text-accent" strokeWidth={2.75} aria-hidden />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <dl className="text-[0.96rem] lg:col-span-3">
                <dt className="label mb-1">{c.fit}</dt>
                <dd className="text-ink-2">{s.fit}</dd>
                {s.example && (
                  <>
                    <dt className="label mb-1 mt-4">{c.example}</dt>
                    <dd className="text-ink-2">{s.example}</dd>
                  </>
                )}
              </dl>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 grid gap-x-10 gap-y-3 lg:grid-cols-12">
        <h3 className="h3 lg:col-span-3">{c.limits.title}</h3>
        <ul className="grid gap-x-8 gap-y-3 text-[0.96rem] text-ink-2 sm:grid-cols-3 lg:col-span-9">
          {c.limits.items.map((item) => (
            <li key={item} className="border-l-2 border-line pl-3">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
