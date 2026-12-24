"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import type { HomeContent } from "@/content/home";
import { Stamp } from "@/components/ui/Stamp";
import { sheetTypes, type SheetType } from "./sheet-types";


interface Props {
  t: HomeContent["sheet"];
  /** Name on the contractor's signature line. */
  signName: string;
  /** Payment line; platform editions name their platform here. */
  payment: string;
  /** Contact page path. Omitted on platform editions, which carry no contact route. */
  contactHref?: string;
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-x-5 gap-y-1 py-3 sm:grid-cols-[8.25rem_minmax(0,1fr)]">
      <dt className="label pt-[0.15em]">{label}</dt>
      <dd className="min-w-0">{children}</dd>
    </div>
  );
}

/**
 * The centrepiece of the home page: a sample of the written scope a client receives
 * before any work starts, with its carbon copy underneath and a "sample" stamp.
 * Choosing a project type rewrites the sheet. Rendered on the server with the first
 * type selected, so it reads the same without JavaScript.
 */
export function ScopeSheet({ t, signName, payment, contactHref }: Props) {
  const [selected, setSelected] = useState<SheetType>(sheetTypes[0]);
  const name = useId();
  const type = t.types[selected];

  return (
    <div className="sheet-stack">
      <article className="sheet px-5 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-6" aria-labelledby={`${name}-title`}>
        <header className="relative pr-[6.5rem] sm:pr-32">
          <h2 id={`${name}-title`} className="font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.01em]">
            {t.title}
            <span className="sr-only"> ({t.stamp})</span>
          </h2>
          <p className="mt-1.5 text-[0.9rem] leading-snug text-ink-2">{t.intro}</p>
          <Stamp className="absolute right-0 top-0.5">{t.stamp}</Stamp>
        </header>

        <fieldset className="mt-5">
          <legend className="label">{t.typeLegend}</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {sheetTypes.map((id) => (
              <label key={id} className="relative block">
                <input type="radio" name={name} value={id} checked={selected === id} onChange={() => setSelected(id)} className="peer sr-only" />
                <span className="flex min-h-11 cursor-pointer items-center justify-center rounded-md border border-line bg-paper px-2 py-1.5 hyphens-auto break-words text-center font-display text-[0.84rem] font-semibold leading-tight text-ink-2 transition-colors hover:border-ink-3 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                  {t.types[id].label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <dl className="mt-5 divide-y divide-line border-y border-ink text-[0.92rem] leading-snug">
          <Row label={t.labels.for}>
            <p>{type.for}</p>
          </Row>
          <Row label={t.labels.youGet}>
            <ul className="space-y-1.5">
              {type.youGet.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-[0.2em] size-4 shrink-0 text-accent" strokeWidth={2.75} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Row>
          <Row label={t.labels.milestones}>
            <ol className="space-y-1.5">
              {t.steps.map((step, i) => (
                <li key={i} className="grid grid-cols-[1.35rem_minmax(0,1fr)] gap-x-1">
                  <span aria-hidden className="tabular font-display font-semibold text-ink-3">{i + 1}</span>
                  <span>
                    {step.title || type.build}
                    <span className="block text-[0.86rem] text-ink-3">{step.you}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Row>
          <Row label={t.labels.check}>
            <ul className="space-y-1.5">
              {t.check.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-[0.2em] size-4 shrink-0 text-accent" strokeWidth={2.75} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Row>
          <Row label={t.labels.excluded}>
            <ul className="space-y-1.5 text-ink-2">
              {type.excluded.map((item) => (
                <li key={item} className="flex gap-2">
                  <Minus className="mt-[0.2em] size-4 shrink-0 text-ink-3" strokeWidth={2.5} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Row>
          <Row label={t.labels.payment}>
            <p>{payment}</p>
          </Row>
        </dl>

        {/* Signature lines: blank on purpose, this is the form before it is filled in. */}
        <div aria-hidden className="mt-9 grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_5.5rem] gap-x-5 text-[0.78rem] text-ink-3">
          <p className="border-t border-ink pt-1">{t.labels.client}</p>
          <p className="border-t border-ink pt-1">{signName}</p>
          <p className="border-t border-ink pt-1">{t.labels.date}</p>
        </div>

        <footer className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="max-w-[34ch] text-[0.84rem] leading-snug text-ink-3">{t.note}</p>
          {contactHref && (
            <Link href={`${contactHref}?type=${selected}`} className="btn btn-primary">
              {t.cta}
            </Link>
          )}
        </footer>
      </article>
    </div>
  );
}
