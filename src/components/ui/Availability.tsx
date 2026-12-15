import { clsx } from "clsx";
import { profile } from "@/config/profile";
import type { CommonContent } from "@/content/common";

/** Availability for new projects, driven by profile.availability. A plain sentence with a status dot. */
export function Availability({ t, services = false, className }: { t: CommonContent; services?: boolean; className?: string; dark?: boolean }) {
  const state = profile.availability;
  return (
    <p className={clsx("flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
      <span className="inline-flex items-baseline gap-2 font-display font-semibold">
        <span aria-hidden className={clsx("size-2 shrink-0 translate-y-[-0.05em] rounded-full", state === "open" ? "bg-signal" : state === "limited" ? "bg-accent" : "bg-ink-3")} />
        {t.availability[state]}
      </span>
      {services && <span className="text-ink-3">{t.availability.services}</span>}
    </p>
  );
}
