import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ */
/*  Scroll reveal                                                      */
/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  className,
  id,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      className={cn("reveal", shown && "is-visible", className)}
      style={{ "--rd": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Global SVG defs used by the highlighter                            */
/* ------------------------------------------------------------------ */
export function MarkerDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hl-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbd93a" />
          <stop offset="46%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#efb90b" />
        </linearGradient>
        <filter id="hl-rough" x="-8%" y="-25%" width="116%" height="150%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.03 0.085" numOctaves="3" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Realistic highlighter marker stroke behind a word                  */
/* ------------------------------------------------------------------ */
export function Highlight({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("hl", className)}>
      <svg className="hl-stroke" viewBox="0 0 200 44" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path
          d="M7 14 C 38 7 96 6 140 8 C 168 9 188 8 194 12 C 198 16 198 22 195 27 C 191 33 176 35 150 35 C 112 36 74 37 40 35 C 24 34 10 32 7 26 C 4 21 4 17 7 14 Z"
          fill="url(#hl-grad)"
          filter="url(#hl-rough)"
        />
        <path
          d="M9 26 C 56 27.5 128 24.5 193 25.5"
          fill="none"
          stroke="#e6ae0a"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
        <path
          d="M15 11.5 C 60 7.5 130 8.5 185 10.5"
          fill="none"
          stroke="#fef9c3"
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
      </svg>
      <span className="hl-text">{children}</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Instagram glyph (lucide no longer ships brand icons)               */
/* ------------------------------------------------------------------ */
export function InstagramIcon({
  className,
  strokeWidth = 1.8,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Small brand mark                                                   */
/* ------------------------------------------------------------------ */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-[11px] bg-ink text-paper ring-1 ring-ink/10",
        className,
      )}
      aria-hidden="true"
    >
      <span className="absolute bottom-[7px] left-1/2 h-[7px] w-[26px] -translate-x-1/2 -rotate-[4deg] rounded-[3px] bg-hi" />
      <svg viewBox="0 0 24 24" className="relative h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 16V7l4 5 3-5 3 5 4-5v9" />
      </svg>
    </span>
  );
}
