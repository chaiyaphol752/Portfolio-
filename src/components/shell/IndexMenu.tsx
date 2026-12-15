"use client";

import Link from "next/link";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { getPageBySlug, pages } from "@/config/pages";
import { localizedPath, parsePathname } from "@/i18n/routing";
import type { Locale } from "@/i18n/config";
import type { CommonContent } from "@/content/common";
import { mailtoHref, profile } from "@/config/profile";
import { LanguageSwitcher } from "./LanguageSwitcher";

/**
 * Full-screen menu for phones and tablets: client pages first, the "how it is built"
 * pages second, then language and direct contact. Native <dialog> handles focus
 * trapping and Esc.
 */
export function IndexMenu({ locale, t }: { locale: Locale; t: CommonContent }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const currentId = getPageBySlug(parsePathname(pathname).slug.split("/")[0] ?? "")?.id ?? "home";
  const close = () => ref.current?.close();
  const home = localizedPath(locale);

  const main = [
    { key: "home", href: home, label: t.nav.home, hint: t.navHint.home, current: currentId === "home" },
    { key: "services", href: `${home}#services`, label: t.navExtra.services, hint: t.navExtra.servicesHint, current: false },
    { key: "projects", href: localizedPath(locale, "projects"), label: t.nav.projects, hint: t.navHint.projects, current: currentId === "projects" },
    { key: "process", href: `${home}#process`, label: t.navExtra.process, hint: t.navExtra.processHint, current: false },
    { key: "about", href: localizedPath(locale, "about"), label: t.nav.about, hint: t.navHint.about, current: currentId === "about" },
    { key: "contact", href: localizedPath(locale, "contact"), label: t.nav.contact, hint: t.navHint.contact, current: currentId === "contact" },
  ];
  const behind = pages.filter((p) => p.listed && p.group === "behind");

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="inline-flex h-11 items-center gap-2 rounded-md border border-line px-3 font-display text-[0.86rem] font-semibold hover:bg-paper-2 lg:hidden"
        aria-haspopup="dialog"
      >
        <Menu className="size-4" aria-hidden />
        <span className="max-sm:sr-only">{t.menu.open}</span>
      </button>
      <dialog
        ref={ref}
        aria-label={t.menu.title}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-paper p-0 text-ink backdrop:bg-transparent"
        onClick={(e) => e.target === ref.current && close()}
      >
        <div className="container-page flex min-h-full flex-col pb-10">
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between">
            <p className="font-display text-[1.02rem] font-semibold">{t.menu.title}</p>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-11 items-center gap-2 rounded-md border border-ink px-3.5 font-display text-[0.86rem] font-semibold"
            >
              <X className="size-4" aria-hidden />
              {t.menu.close}
            </button>
          </div>

          <div className="grid flex-1 gap-10 border-t border-ink pt-4 md:grid-cols-12">
            <ul className="md:col-span-7">
              {main.map((item) => (
                <li key={item.key} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={item.current ? "page" : undefined}
                    className="group flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <span className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.01em] group-aria-[current=page]:underline group-aria-[current=page]:decoration-2 group-aria-[current=page]:underline-offset-[0.3em]">
                      {item.label}
                    </span>
                    <span className="hidden text-right text-sm text-ink-3 sm:block">{item.hint}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-8 md:col-span-5">
              <div>
                <p className="label mb-2">{t.menu.behind}</p>
                <ul className="grid grid-cols-2 gap-x-6">
                  {behind.map((p) => (
                    <li key={p.id}>
                      <Link
                        href={localizedPath(locale, p.slug)}
                        onClick={close}
                        aria-current={currentId === p.id ? "page" : undefined}
                        className="inline-flex min-h-11 items-center text-[0.98rem] underline decoration-line underline-offset-4 hover:decoration-ink aria-[current=page]:font-semibold"
                      >
                        {t.nav[p.id]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label mb-2">{t.language}</p>
                <LanguageSwitcher locale={locale} label={t.language} className="inline-block" />
              </div>
              <div>
                <p className="label mb-2">{t.menu.contact}</p>
                <ul className="space-y-1">
                  <li>
                    <a href={mailtoHref} className="inline-flex min-h-11 items-center break-all text-[1.02rem] underline decoration-line underline-offset-4 hover:decoration-ink">{profile.contact.email}</a>
                  </li>
                  <li>
                    <a href={profile.contact.phone.href} className="tabular inline-flex min-h-11 items-center text-[1.02rem] underline decoration-line underline-offset-4 hover:decoration-ink">{profile.contact.phone.display}</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
