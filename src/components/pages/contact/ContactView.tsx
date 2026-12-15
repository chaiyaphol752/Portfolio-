import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { contactContent } from "@/content/contact";
import { common } from "@/content/common";
import { mailtoHref, platformName, profile, type PlatformId } from "@/config/profile";
import { interpolate } from "@/lib/interpolate";
import { Availability } from "@/components/ui/Availability";
import { ContactActions } from "@/components/ui/ContactActions";
import { ContactForm } from "./ContactForm";

export function ContactView({ locale }: { locale: Locale }) {
  const t = contactContent[locale];
  const c = common[locale];
  const platforms: PlatformId[] = locale === "th" ? ["fastwork", "upwork"] : ["upwork", "fastwork"];
  const profiles = platforms.filter((id) => profile.platforms[id]);

  return (
    <div className="relative">
      <section aria-labelledby="contact-title" className="container-page pb-[clamp(4rem,7vw,6rem)] pt-[clamp(2rem,4vw,3.5rem)]">
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <h1 id="contact-title" className="hero-title max-w-[14ch]">
                {t.hero.title}
              </h1>
              <p className="lede mt-5">{t.hero.lede}</p>
              <Availability t={c} services className="mt-6 text-[0.92rem]" />

              <div className="mt-10">
                <h2 className="h3">{t.next.title}</h2>
                <ol className="mt-3 border-t border-ink">
                  {t.next.steps.map((step, i) => (
                    <li key={step.label} className="grid grid-cols-[1.6rem_minmax(0,1fr)] gap-x-2 border-b border-line py-3.5 text-[0.96rem]">
                      <span aria-hidden className="tabular font-display font-semibold text-ink-3">{i + 1}</span>
                      <span>
                        <span className="font-display font-semibold">{step.label}</span>
                        <span className="block text-ink-2">{step.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-10">
                <h2 className="h3">{t.direct.title}</h2>
                <p className="mt-1.5 text-[0.96rem] text-ink-2">{t.direct.body}</p>
                <ContactActions t={c} layout="stack" className="mt-4" />
              </div>

              <div className="mt-10 rounded-[4px] border border-copy-2 bg-copy px-4 py-4">
                <h2 className="h3">{t.platform.title}</h2>
                <p className="mt-1.5 text-[0.96rem]">{t.platform.body}</p>
                {profiles.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {profiles.map((id) => (
                      <li key={id}>
                        <a href={profile.platforms[id]} target="_blank" rel="noopener noreferrer" className="btn btn-ghost bg-sheet">
                          {interpolate(t.platform.profile, { platform: platformName[id] })}
                          <ArrowUpRight className="size-4" aria-hidden />
                          <span className="sr-only"> ({c.externalLink})</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="sheet">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink px-5 py-4 sm:px-8">
                <h2 className="font-display text-[1.2rem] font-semibold tracking-[-0.01em]">{t.form.title}</h2>
                <p className="break-all text-[0.86rem] text-ink-3">{profile.contact.email}</p>
              </div>
              <div className="px-5 pb-8 pt-6 sm:px-8 sm:pb-9">
                <ContactForm t={t.form} common={c} locale={locale} />
              </div>
            </div>
            <p className="mt-4 max-w-[62ch] text-[0.86rem] text-ink-3">
              {t.privacy}{" "}
              <Link href={localizedPath(locale, "privacy")} className="py-2 underline decoration-ink-3 underline-offset-4 hover:text-ink">
                {t.privacyLink}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Sticky on small screens only, inside the page so it never covers the footer.
          Hidden while a form field has focus so it can't sit over the field being typed in. */}
      <nav aria-label={t.mobileBar} className="sticky bottom-0 z-30 border-t border-ink bg-paper md:hidden [body:has(form_:focus)_&]:hidden">
        <div className="container-page grid grid-cols-2 gap-2 py-2.5">
          <a href={mailtoHref} className="btn btn-ghost !min-h-11 !px-3 text-sm">
            <Mail className="size-4" aria-hidden />
            {/* Short label: the long form ("E-Mail schreiben") does not fit half of a 320px screen. */}
            {c.contact.email}
          </a>
          <a href={profile.contact.phone.href} className="btn btn-primary !min-h-11 !px-3 text-sm">
            <Phone className="size-4" aria-hidden />
            {c.contact.call}
          </a>
        </div>
      </nav>
    </div>
  );
}
