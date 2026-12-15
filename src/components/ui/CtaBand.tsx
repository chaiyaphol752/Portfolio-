import { ButtonLink } from "./ButtonLink";
import { ContactActions } from "./ContactActions";
import { localizedPath } from "@/i18n/routing";
import type { Locale } from "@/i18n/config";
import { common } from "@/content/common";

/** Closing call to action. Pages pass their own contextual `label` and `title`. */
export function CtaBand({ locale, label, title, body }: { locale: Locale; label?: string; title?: string; body?: string }) {
  const t = common[locale];
  return (
    <section className="night" aria-labelledby="cta-title">
      <div className="container-page section grid gap-x-14 gap-y-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 id="cta-title" className="h1">
            {title ?? t.band.title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-[1.05rem] text-night-mute">{body ?? t.band.body}</p>
        </div>
        <div className="lg:col-span-5">
          <ButtonLink href={localizedPath(locale, "contact")}>{label ?? t.cta.startProject}</ButtonLink>
          <ContactActions t={t} className="mt-5" />
        </div>
      </div>
    </section>
  );
}
