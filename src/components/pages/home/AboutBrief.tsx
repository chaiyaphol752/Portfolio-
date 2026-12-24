import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { common } from "@/content/common";
import { homeContent } from "@/content/home";
import { profile } from "@/config/profile";
import { isPlatform, type HomeMode } from "./mode";

/** Who the client would be dealing with, stated without inflation. */
export function AboutBrief({ locale, mode = "site" }: { locale: Locale; mode?: HomeMode }) {
  const c = homeContent[locale].about;
  const t = common[locale];

  return (
    <section className="later container-page section" aria-labelledby="about-brief-title">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="about-brief-title" className="h1">
            {c.title}
          </h2>
          <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed text-ink-2">
            {c.body.map((p) => (
              <p key={p} className="max-w-[62ch]">
                {p}
              </p>
            ))}
          </div>
          {!isPlatform(mode) && (
            <Link href={localizedPath(locale, "about")} className="link-cta mt-4">
              {c.more}
            </Link>
          )}
        </div>
        <dl className="self-start border-t border-ink text-[0.98rem] lg:col-span-5 lg:mt-2">
          {c.facts.map((f) => (
            <div key={f.label} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-3">
              <dt className="label pt-[0.2em]">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
          <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-3">
            <dt className="label pt-[0.2em]">{c.code}</dt>
            <dd>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className="check-link">
                github.com/{profile.githubUsername}
                <ArrowUpRight className="ml-1 inline size-4 align-[-0.15em]" aria-hidden />
                <span className="sr-only"> ({t.externalLink})</span>
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
