import { Mail, Phone } from "lucide-react";
import { clsx } from "clsx";
import { mailtoHref, profile } from "@/config/profile";
import type { CommonContent } from "@/content/common";

/** Email and phone as real mailto:/tel: links. `layout="stack"` for side columns. */
export function ContactActions({ t, layout = "inline", className }: { t: CommonContent; layout?: "inline" | "stack"; className?: string; dark?: boolean }) {
  const item = "group inline-flex min-h-11 items-center gap-2.5 rounded-md border border-line bg-sheet px-3.5 text-[0.92rem] transition-colors hover:border-ink";
  return (
    <ul className={clsx(layout === "stack" ? "flex flex-col items-start gap-2" : "flex flex-wrap gap-2", className)}>
      <li>
        <a href={mailtoHref} className={item}>
          <Mail className="size-4 shrink-0 text-ink-3" aria-hidden />
          <span className="sr-only">{t.contact.email}: </span>
          <span className="break-all">{profile.contact.email}</span>
        </a>
      </li>
      <li>
        <a href={profile.contact.phone.href} className={item}>
          <Phone className="size-4 shrink-0 text-ink-3" aria-hidden />
          <span className="sr-only">{t.contact.phone}: </span>
          <span className="tabular">{profile.contact.phone.display}</span>
        </a>
      </li>
    </ul>
  );
}
