import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { clsx } from "clsx";

interface Props {
  href: string;
  variant?: "primary" | "ghost";
  children: React.ReactNode;
  className?: string;
  /** Off by default: the label says what happens, an arrow adds nothing. */
  arrow?: boolean;
  onNight?: boolean;
}

/** Button rendered as a Next.js <Link>. */
export function ButtonLink({ href, variant = "primary", children, className, arrow = false, onNight }: Props) {
  return (
    <Link href={href} className={clsx("btn", variant === "primary" ? "btn-primary" : "btn-ghost", onNight && "btn-on-night", className)}>
      {children}
      {arrow && <ArrowRight className="arrow size-4" aria-hidden />}
    </Link>
  );
}
