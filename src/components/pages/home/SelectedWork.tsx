import Image, { type StaticImageData } from "next/image";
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
// Imported rather than linked, so a new screenshot gets a new address and no cache keeps the old one.
import watShot from "../../../../public/work/wat-charoen-dham.webp";
import portfolioShot from "../../../../public/work/this-portfolio.webp";
import pythonShot from "../../../../public/work/python-in-practice.webp";

interface Row {
  key: string;
  name: string;
  tag: string;
  live: boolean;
  summary: string;
  links: { label: string; url: string }[];
  detailHref?: string;
  /** Screenshot of the real thing. Left out where there is nothing public to show. */
  shot?: StaticImageData;
}

const shots: Record<string, Row["shot"]> = {
  "wat-charoen-dham": watShot,
  "this-portfolio": portfolioShot,
  python: pythonShot,
};

const featured = ["wat-charoen-dham", "this-portfolio", "automation-prototype"] as const satisfies readonly ProjectId[];

/** Real work, shown as it looks. Each entry carries its honest status and only links that exist. */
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
      shot: shots[id],
    };
  });
  const python: Row = {
    key: "python",
    name: c.python.name,
    tag: c.openSource,
    live: false,
    summary: c.python.summary,
    links: [{ label: p.detail.source, url: evidence.pythonRepo }],
    shot: shots.python,
  };
  const rows = [fromMeta[0]!, fromMeta[1]!, python, fromMeta[2]!];

  return (
    <section id="work" aria-labelledby="work-title">
      <div className="container-page section">
        <div className="grid gap-x-16 gap-y-4 lg:grid-cols-12 lg:items-end">
          <h2 id="work-title" className="h1 lg:col-span-7">
            {c.title}
          </h2>
          <p className="lede lg:col-span-5">{c.lede}</p>
        </div>

        <ul className="mt-12 grid gap-x-10 gap-y-16 lg:grid-cols-2">
          {rows.map((row, i) => {
            const lead = i === 0;
            const target = row.links[0]?.url;
            return (
              <li key={row.key} className={clsx("grid content-start gap-y-6", lead ? "lg:col-span-2 lg:grid-cols-12 lg:items-center lg:gap-x-12" : !row.shot && "border-t-2 border-ink pt-6 lg:col-span-2 lg:grid-cols-12 lg:gap-x-12")}>
                {row.shot && (
                  <a href={target} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className={clsx("block overflow-hidden rounded-[14px] border border-line", lead && "lg:col-span-8")}>
                    <Image src={row.shot} alt="" sizes={lead ? "(min-width: 64rem) 54rem, 100vw" : "(min-width: 64rem) 38rem, 100vw"} className="h-auto w-full" />
                  </a>
                )}
                <div className={clsx(lead && "lg:col-span-4", !row.shot && "lg:col-span-12 lg:grid lg:grid-cols-12 lg:gap-x-12")}>
                  <div className={clsx(!row.shot && "lg:col-span-5")}>
                    <span className={clsx("tag", row.live && "tag-live")}>{row.tag}</span>
                    <h3 className="h2 mt-3">{row.name}</h3>
                  </div>
                  <div className={clsx(!row.shot && "lg:col-span-7")}>
                    <p className="mt-3 max-w-[56ch] text-ink-2">{row.summary}</p>
                    <ul className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-1">
                      {row.links.map((l) => (
                        <li key={l.url}>
                          <a href={l.url} target="_blank" rel="noopener noreferrer" className="check-link">
                            {l.label}
                            <ArrowUpRight className="ml-1 inline size-4 align-[-0.15em]" aria-hidden />
                            <span className="sr-only">
                              {" "}
                              : {row.name} ({t.externalLink})
                            </span>
                          </a>
                        </li>
                      ))}
                      {row.detailHref && (
                        <li>
                          <Link href={row.detailHref} className="inline-block py-1.5 text-ink-2 underline decoration-ink-3 underline-offset-4 hover:text-ink hover:decoration-ink">
                            {c.details}
                            <span className="sr-only">: {row.name}</span>
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {!isPlatform(mode) && (
          <p className="mt-14">
            <Link href={projects} className="btn btn-ghost">
              {c.all}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
