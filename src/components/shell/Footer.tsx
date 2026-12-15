import Link from "next/link";
import { pages } from "@/config/pages";
import { localizedPath } from "@/i18n/routing";
import type { Locale } from "@/i18n/config";
import { common } from "@/content/common";
import { platformIds, platformName, profile } from "@/config/profile";
import { BrandMark } from "@/components/brand/BrandMark";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Availability } from "@/components/ui/Availability";
import { ContactActions } from "@/components/ui/ContactActions";

export function Footer({ locale }: { locale: Locale }) {
  const t = common[locale];
  const year = new Date().getFullYear();
  const home = localizedPath(locale);
  const elsewhere = [
    ...platformIds.flatMap((id) => (profile.platforms[id] ? [{ label: platformName[id], url: profile.platforms[id] as string }] : [])),
    { label: "GitHub", url: profile.links.github },
    ...(profile.links.linkedin ? [{ label: "LinkedIn", url: profile.links.linkedin }] : []),
    ...profile.links.freelance,
    { label: t.footer.source, url: profile.sourceRepo },
  ];
  const main = [
    { key: "home", href: home, label: t.nav.home },
    { key: "services", href: `${home}#services`, label: t.navExtra.services },
    { key: "projects", href: localizedPath(locale, "projects"), label: t.nav.projects },
    { key: "process", href: `${home}#process`, label: t.navExtra.process },
    { key: "about", href: localizedPath(locale, "about"), label: t.nav.about },
    { key: "contact", href: localizedPath(locale, "contact"), label: t.nav.contact },
  ];
  const behind = pages.filter((p) => p.listed && p.group === "behind");
  const link = "inline-flex min-h-9 items-center underline decoration-line underline-offset-4 hover:decoration-ink";

  return (
    <footer className="border-t border-ink bg-paper">
      <div className="container-page grid gap-x-10 gap-y-12 py-14 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="flex items-center gap-2.5">
            <BrandMark className="size-7 shrink-0" />
            <span className="font-display text-[1.05rem] font-semibold">{profile.name}</span>
          </p>
          <p className="mt-5 max-w-[30ch] font-display text-[1.3rem] font-medium leading-snug tracking-[-0.01em]">{t.footer.tagline}</p>
          <Availability t={t} services className="mt-5 text-sm" />
          <ContactActions t={t} className="mt-6" />
        </div>

        <nav aria-label={t.footer.explore} className="lg:col-span-2">
          <p className="label mb-2">{t.footer.explore}</p>
          <ul className="text-[0.95rem]">
            {main.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className={link}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.behind} className="lg:col-span-2">
          <p className="label mb-2">{t.footer.behind}</p>
          <ul className="text-[0.95rem]">
            {behind.map((p) => (
              <li key={p.id}>
                <Link href={localizedPath(locale, p.slug)} className={link}>{t.nav[p.id]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="label mb-2">{t.footer.elsewhere}</p>
          <ul className="text-[0.95rem]">
            {elsewhere.map((s) => (
              <li key={s.url}>
                <ExternalLink href={s.url} hint={t.externalLink} className={link}>{s.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-5 text-[0.84rem] text-ink-3">
          <p>
            © {year} {profile.name}. {t.footer.rights}
          </p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link href={localizedPath(locale, "privacy")} className="inline-block py-1.5 underline decoration-ink-3 underline-offset-4 hover:text-ink hover:decoration-ink">{t.nav.privacy}</Link>
            <span>{t.footer.builtWith}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
