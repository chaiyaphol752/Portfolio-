import { Plus } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { homeContent } from "@/content/home";
import { isPlatform, type HomeMode } from "./mode";

/** First questions, answered in plain words. Native <details>, so it works without JavaScript. */
export function Faq({ locale, mode = "site" }: { locale: Locale; mode?: HomeMode }) {
  const c = homeContent[locale].faq;
  const items = isPlatform(mode) ? c.items.filter((item) => item.topic !== "platforms") : c.items;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };

  return (
    <section className="later border-t border-line" aria-labelledby="faq-title">
      <div className="container-page section grid gap-x-14 gap-y-8 lg:grid-cols-12">
        <h2 id="faq-title" className="h1 lg:col-span-4">
          {c.title}
        </h2>
        <div className="border-t border-ink lg:col-span-8">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-[1.06rem] font-semibold leading-snug [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus className="size-5 shrink-0 text-ink-3 transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-[64ch] pb-5 text-ink-2">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </section>
  );
}
