import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { homeContent } from "@/content/home";
import { profile } from "@/config/profile";
import { interpolate } from "@/lib/interpolate";
import { ScopeSheet } from "./ScopeSheet";
import { isPlatform, platformLabel, type HomeMode } from "./mode";

/**
 * How a job runs, next to the paper that governs it: the five steps on the left (numbered
 * because the client moves through them in this order) and what is not promised, a sample of the
 * written scope on the right.
 */
export function ProcessSection({ locale, mode = "site" }: { locale: Locale; mode?: HomeMode }) {
  const c = homeContent[locale];
  const platform = isPlatform(mode) ? platformLabel(mode) : null;
  const payment = platform ? interpolate(c.via.payment, { platform }) : c.process.payment;

  return (
    <section id="process" className="border-t border-line bg-paper-2" aria-labelledby="process-title">
      <div className="container-page section">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="process-title" className="h1">
              {c.process.title}
            </h2>
            <p className="lede mt-5">{c.process.lede}</p>

            <ol className="mt-10">
              {c.process.steps.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[3.4rem_minmax(0,1fr)] border-t-2 border-ink py-5 sm:grid-cols-[4.5rem_minmax(0,1fr)]">
                  <p aria-hidden className="tabular text-[2.6rem] font-semibold leading-[0.95] [font-family:var(--font-poster)]">
                    {i + 1}
                  </p>
                  <div>
                    <h3 className="h3">{step.title}</h3>
                    <p className="mt-1.5 max-w-[52ch] text-ink-2">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="rounded-[10px] bg-marigold px-5 py-4 font-medium">{payment}</p>

            <h3 className="h2 mt-14">{c.services.limits.title}</h3>
            <ul className="mt-4 border-t border-line">
              {c.services.limits.items.map((item) => (
                <li key={item} className="border-b border-line py-3 text-ink-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:pl-4 lg:pt-3">
            <ScopeSheet
              t={c.sheet}
              signName={profile.name}
              payment={platform ? interpolate(c.via.sheetPayment, { platform }) : c.sheet.payment}
              contactHref={platform ? undefined : localizedPath(locale, "contact")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
