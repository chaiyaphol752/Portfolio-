/**
 * The mark: a sheet of paper with its corner folded over (the client's copy showing
 * through in yellow) and a "C" written on it. Colours follow the current scope, so
 * it inverts by itself on dark panels.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path d="M0 10A10 10 0 0 1 10 0h34l20 20v34a10 10 0 0 1-10 10H10A10 10 0 0 1 0 54Z" fill="var(--color-ink)" />
      <path d="M44 0l20 20H50a6 6 0 0 1-6-6Z" fill="var(--color-marigold)" />
      <path d="M41.5 25a13.5 13.5 0 1 0 0 17" fill="none" stroke="var(--color-paper)" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
