import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clsx } from "clsx";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/routing";
import { common } from "@/content/common";
import { homeContent } from "@/content/home";
import { projectsContent } from "@/content/projects";
import { evidence } from "@/config/evidence";
import { projectsMeta, type ProjectId } from "@/components/pages/projects/data";
import { isPlatform, type HomeMode } from "./mode";

interface Row {
  key: string;
  name: string;
  tag: string;
  live: boolean;
  summary: string;
  links: { label: string; url: string }[];
  detailHref?: string;
}

const featured = ["wat-charoen-dham", "this-portfolio", "automation-prototype"] as const satisfies readonly ProjectId[];

/** A short ledger of real work. Each entry carries its honest status and only links that exist. */
export function SelectedWork({ locale, mode = "site" }: { locale: Locale; mode?: HomeMode }) {
  const c = homeContent[locale].work;
  const p = projectsContent[locale];
  const t = common[locale];
  const projects = localizedPath(locale, "projects");

  const fromMeta: Row[] = featured.map((id) => {
    const meta = projectsMeta.find((m) => m.id === id)!;
    return {
      key: id,
      name: meta.name,
      tag: p.kind[meta.kind],
      live: meta.kind === "live",
      summary: c.summaries[id],
      // "Visit live site" for this very site would only reload the page the visitor is on.
      links: meta.links.filter((l) => !(id === "this-portfolio" && l.kind === "live")).map((l) => ({ label: p.detail[l.kind], url: l.url })),
      detailHref: isPlatform(mode) ? undefined : `${projects}#project-${id}`,
    };
  });
  const python: Row = {
    key: "python",
    name: c.python.name,
    tag: c.openSource,
    live: false,
    summary: c.python.summary,
    links: [{ label: p.detail.source, url: evidence.pythonRepo }],
  };
  const rows = [fromMeta[0]!, fromMeta[1]!, python, fromMeta[2]!];

  return (
    <section id="work" className="border-y border-line bg-paper-2" aria-labelledby="work-title">
      <div className="container-page section">
        <div className="max-w-[44rem]">
          <h2 id="work-title" className="h1">
            {c.title}
          </h2>
          <p className="lede mt-4">{c.lede}</p>
        </div>

        <ul className="sheet mt-10 divide-y divide-line">
          {rows.map((row) => (
            <li key={row.key} className="grid gap-x-8 gap-y-2 px-5 py-5 sm:px-7 lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,3fr)] lg:items-start">
              <div>
                <span className={clsx("tag", row.live && "tag-live")}>{row.tag}</span>
                <h3 className="mt-2 font-display text-[1.12rem] font-semibold leading-snug">{row.name}</h3>
              </div>
              <p className="text-[0.96rem] text-ink-2">{row.summary}</p>
              <ul className="flex flex-col items-start gap-y-1.5">
                {row.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className="check-link">
                      {l.label}
                      <ArrowUpRight className="ml-1 inline size-4 align-[-0.15em]" aria-hidden />
                      <span className="sr-only"> ({t.externalLink})</span>
                    </a>
                  </li>
                ))}
                {row.detailHref && (
                  <li>
                    <Link href={row.detailHref} className="inline-block py-1.5 text-[0.94rem] text-ink-2 underline decoration-ink-3 underline-offset-4 hover:text-ink hover:decoration-ink">
                      {c.details}
                      <span className="sr-only">: {row.name}</span>
                    </Link>
                  </li>
                )}
              </ul>
            </li>
          ))}
        </ul>

        {!isPlatform(mode) && (
          <p className="mt-6">
            <Link href={projects} className="link-cta">
              {c.all}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
