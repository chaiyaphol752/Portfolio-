import type { Locale } from "@/i18n/config";
import { homeContent } from "@/content/home";
import { interpolate } from "@/lib/interpolate";
import { isPlatform, platformLabel, type HomeMode } from "./mode";

/** The order of a project. Numbered because it is a sequence the client moves through. */
export function ProcessSection({ locale, mode = "site" }: { locale: Locale; mode?: HomeMode }) {
  const c = homeContent[locale];
  const payment = isPlatform(mode) ? interpolate(c.via.payment, { platform: platformLabel(mode) }) : c.process.payment;

  return (
    <section id="process" className="container-page section" aria-labelledby="process-title">
      <div className="max-w-[44rem]">
        <h2 id="process-title" className="h1">
          {c.process.title}
        </h2>
        <p className="lede mt-4">{c.process.lede}</p>
      </div>

      <ol className="mt-10 grid gap-x-7 md:grid-cols-2 lg:grid-cols-5">
        {c.process.steps.map((step, i) => (
          <li key={step.title} className="border-t border-ink pb-7 pt-4">
            <p aria-hidden className="tabular font-display text-[1.9rem] font-semibold leading-none text-ink-3">
              {i + 1}
            </p>
            <h3 className="h3 mt-3">{step.title}</h3>
            <p className="mt-2 text-[0.96rem] text-ink-2">{step.body}</p>
          </li>
        ))}
      </ol>

      <p className="mt-2 max-w-[62ch] rounded-[4px] border border-copy-2 bg-copy px-4 py-3 text-[0.98rem]">{payment}</p>
    </section>
  );
}
