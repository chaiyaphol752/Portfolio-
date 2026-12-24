import Image from "next/image";
import { ButtonLink } from "./ButtonLink";
import { ContactActions } from "./ContactActions";
import { localizedPath } from "@/i18n/routing";
import type { Locale } from "@/i18n/config";
import { common } from "@/content/common";

/**
 * Closing call to action: the building site after dark, lights on. Pages pass their own
 * contextual `label` and `title`.
 */
export function CtaBand({ locale, label, title, body }: { locale: Locale; label?: string; title?: string; body?: string }) {
  const t = common[locale];
  return (
    <section className="night overflow-hidden" aria-labelledby="cta-title">
      <div className="container-page grid gap-x-10 lg:grid-cols-12 lg:items-center">
        <div className="pt-[clamp(4rem,8vw,7rem)] lg:col-span-5 lg:pb-[clamp(4rem,8vw,7rem)]">
          <h2 id="cta-title" className="display">
            {title ?? t.band.title}
          </h2>
          <p className="mt-5 max-w-[44ch] text-[1.1rem] text-night-mute">{body ?? t.band.body}</p>
          <ButtonLink href={localizedPath(locale, "contact")} className="mt-8">
            {label ?? t.cta.startProject}
          </ButtonLink>
          <ContactActions t={t} className="mt-5" />
        </div>
        <div className="-mx-[calc(var(--gutter)*0.6)] self-end lg:col-span-7 lg:mx-0 lg:-mr-10 lg:mt-10">
          <Image src="/stage/night.webp" width={1600} height={1200} alt="" sizes="(min-width: 64rem) 56rem, 110vw" className="block h-auto w-full" />
        </div>
      </div>
    </section>
  );
}
