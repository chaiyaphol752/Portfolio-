"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { getPageBySlug } from "@/config/pages";
import { localizedPath, parsePathname } from "@/i18n/routing";
import type { Locale } from "@/i18n/config";
import type { CommonContent } from "@/content/common";
import { BrandMark } from "@/components/brand/BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { IndexMenu } from "./IndexMenu";

interface Props {
  locale: Locale;
  t: CommonContent;
  brandName: string;
  available: boolean;
}

/**
 * Four destinations a client looks for (what, proof, how, who) and one action.
 * Everything else lives in the menu, the footer and the Ctrl+K palette.
 */
export function Header({ locale, t, brandName, available }: Props) {
  const pathname = usePathname();
  const slug = parsePathname(pathname).slug.split("/")[0] ?? "";
  const currentId = getPageBySlug(slug)?.id ?? "home";
  const home = localizedPath(locale);

  const links = [
    { key: "services", href: `${home}#services`, label: t.navExtra.services, active: false },
    { key: "projects", href: localizedPath(locale, "projects"), label: t.nav.projects, active: currentId === "projects" },
    { key: "process", href: `${home}#process`, label: t.navExtra.process, active: false },
    { key: "about", href: localizedPath(locale, "about"), label: t.nav.about, active: currentId === "about" },
  ];

  return (
    <header data-over-stage={slug === "" || undefined} className="site-header sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="container-page flex h-[var(--header-h)] items-center gap-3">
        <Link href={home} className="flex items-center gap-2.5" aria-label={`${brandName} — ${t.brandLabel}`}>
          <BrandMark className="size-7 shrink-0" />
          <span className="hidden leading-none xs:block">
            <span className="block font-display text-[1.02rem] font-semibold tracking-[-0.01em]">{brandName}</span>
            <span className="mt-1 hidden items-center gap-1.5 text-[0.74rem] text-ink-3 md:flex">
              {available && <span aria-hidden className="size-1.5 rounded-full bg-signal" />}
              {t.brandTag}
            </span>
          </span>
        </Link>

        <nav aria-label={t.primaryNav} className="ml-auto hidden lg:block">
          <ul className="flex items-center">
            {links.map((l) => (
              <li key={l.key}>
                <Link
                  href={l.href}
                  aria-current={l.active ? "page" : undefined}
                  className={clsx(
                    "inline-flex h-10 items-center whitespace-nowrap px-3 font-display text-[0.92rem] font-medium underline-offset-[0.4em] decoration-[1.5px] hover:underline",
                    l.active ? "text-ink underline" : "text-ink-2 hover:text-ink",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-3">
          <LanguageSwitcher locale={locale} label={t.language} className="hidden sm:block" />
          <IndexMenu locale={locale} t={t} />
          <Link
            href={localizedPath(locale, "contact")}
            aria-current={currentId === "contact" ? "page" : undefined}
            className="btn btn-primary !min-h-11 !px-3.5 !text-[0.86rem] sm:!px-4 sm:!text-[0.9rem]"
          >
            {t.startProject}
          </Link>
        </div>
      </div>
    </header>
  );
}
