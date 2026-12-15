import { useId } from "react";
import { clsx } from "clsx";

/**
 * A rubber stamp: tilted, slightly uneven ink. Used for "sample" on the scope sheet
 * and "received" after an enquiry is sent. Purely visual; callers add the same word
 * as screen-reader text where it carries meaning.
 */
export function Stamp({ children, className, press = true }: { children: React.ReactNode; className?: string; press?: boolean }) {
  const id = `stamp-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <>
      <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute">
        <filter id={id} x="-10%" y="-25%" width="120%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 1.95" result="gaps" />
          <feComposite in="rough" in2="gaps" operator="in" />
        </filter>
      </svg>
      <span aria-hidden className={clsx("stamp", press && "stamp-press", className)} style={{ filter: `url(#${id})` }}>
        {children}
      </span>
    </>
  );
}
