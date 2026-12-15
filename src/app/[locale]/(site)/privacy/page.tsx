import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { privacyContent } from "@/content/privacy";
import { buildMetadata } from "@/lib/seo";
import { resolveLocale } from "@/lib/locale";
import { localeMeta, LOCALE_COOKIE } from "@/i18n/config";
import { mailtoHref, profile } from "@/config/profile";
import { configuredChannels, type Channel } from "@/lib/contact/deliver";
import { acknowledgementEnabled, emailConfig } from "@/lib/contact/email";
import { interpolate } from "@/lib/interpolate";

type Props = { params: Promise<{ locale: string }> };

/** Change this date whenever the notice (or what the site does with data) changes. */
const UPDATED = new Date("2026-12-15T00:00:00Z");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { title, description } = privacyContent[locale].meta;
  return buildMetadata({ locale, slug: "privacy", title, description });
}

export default async function PrivacyPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const c = privacyContent[locale];
  // Read at build time, so the notice names exactly the channels this deployment delivers to.
  const channels: Channel[] = configuredChannels();
  const destinations = channels.flatMap((channel) =>
    channel === "email" && acknowledgementEnabled(emailConfig()) ? [c.form.channels.email, c.form.channels.confirmation] : [c.form.channels[channel]],
  );
  const date = new Intl.DateTimeFormat(localeMeta[locale].htmlLang, { dateStyle: "long", timeZone: "UTC" }).format(UPDATED);

  return (
    <article className="container-page pb-[clamp(4rem,7vw,6rem)] pt-[clamp(2rem,4vw,3.5rem)]" aria-labelledby="privacy-title">
      <header className="max-w-[44rem]">
        <h1 id="privacy-title" className="hero-title">
          {c.title}
        </h1>
        <p className="lede mt-5">{c.lede}</p>
        <p className="mt-4 text-[0.92rem] text-ink-3">{interpolate(c.updated, { date })}</p>
      </header>

      <div className="mt-12 max-w-[44rem] border-t border-ink">
        <Section title={c.controller.title}>
          <p>{interpolate(c.controller.body, { name: profile.name, location: profile.location[locale] })}</p>
          <p>
            <a href={mailtoHref} className="check-link">
              <Mail aria-hidden className="mr-1.5 inline size-4 align-[-0.15em]" />
              {profile.contact.email}
            </a>
          </p>
        </Section>

        <Section title={c.visiting.title}>
          <p>{c.visiting.intro}</p>
          <List items={c.visiting.items} />
          <p>{c.visiting.outro}</p>
          <h3 className="h3 pt-3">{c.visiting.none.title}</h3>
          <List items={c.visiting.none.items} />
        </Section>

        <Section title={c.cookie.title}>
          <p>{interpolate(c.cookie.body, { cookie: LOCALE_COOKIE })}</p>
        </Section>

        <Section title={c.form.title}>
          <p>{c.form.intro}</p>
          <List items={c.form.fields} />
          <p>{c.form.purpose}</p>
          <h3 className="h3 pt-3">{c.form.where}</h3>
          {destinations.length > 0 ? <List items={destinations} /> : <p>{c.form.channels.none}</p>}
          <p>{c.form.limit}</p>
          <p>{c.form.retention}</p>
          <p className="text-[0.95rem] text-ink-2">{c.form.basis}</p>
        </Section>

        <Section title={c.processors.title}>
          <p>{c.processors.body}</p>
        </Section>

        <Section title={c.external.title}>
          <p>{c.external.body}</p>
        </Section>

        <Section title={c.rights.title}>
          <p>{c.rights.intro}</p>
          <List items={c.rights.items} />
          <p>{c.rights.outro}</p>
        </Section>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-line py-8">
      <h2 className="h2">{title}</h2>
      <div className="body-copy mt-4 space-y-3">{children}</div>
    </section>
  );
}

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-ink-3">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
