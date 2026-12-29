import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Lock } from "lucide-react";
import { cn } from "@/utils/cn";

export const MOCK_W = 1280;
export const MOCK_H = 800;
/** Visible screenshot height inside a 16:10 frame that is `width` wide. */
export const frameHeight = (width: number) => (width * 10) / 16;
/** Scale factor that maps the 1280x800 mock canvas onto a 16:10 frame. */
export const frameScale = (width: number) => width / MOCK_W;

/**
 * Renders a 1280x800 desktop mock inside a fluid 16:10 viewport, scaled so it
 * always fills the frame edge to edge and stays pinned to the top — the same
 * result as `object-cover; object-position: top` on a screenshot, but rendered
 * as live DOM so it stays pixel-crisp at every breakpoint.
 */
export function ScaledPage({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setScale(el.clientWidth / MOCK_W);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("relative aspect-[16/10] w-full overflow-hidden bg-paper", className)}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      <div
        className="mock-root absolute left-0 top-0 origin-top-left"
        style={{
          width: MOCK_W,
          height: MOCK_H,
          transform: `scale(${scale})`,
          visibility: scale > 0 ? "visible" : "hidden",
        }}
        aria-hidden={label ? true : undefined}
      >
        {children}
      </div>
    </div>
  );
}

export function BrowserFrame({
  url,
  children,
  className,
  compact = false,
  tone = "light",
}: {
  url: string;
  children: ReactNode;
  className?: string;
  compact?: boolean;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[14px] bg-white ring-1 ring-ink/10 shadow-frame sm:rounded-[16px]",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2 border-b px-2.5 sm:px-3.5",
          compact ? "h-6 sm:h-7" : "h-8 sm:h-10",
          tone === "dark"
            ? "border-white/10 bg-[#1a2233]"
            : "border-ink/[0.07] bg-[linear-gradient(to_bottom,#f7f4ef,#efeae2)]",
        )}
      >
        <span className="flex shrink-0 items-center gap-[5px] sm:gap-[6px]">
          <span className="h-[7px] w-[7px] rounded-full bg-[#ff5f57] sm:h-[9px] sm:w-[9px]" />
          <span className="h-[7px] w-[7px] rounded-full bg-[#febc2e] sm:h-[9px] sm:w-[9px]" />
          <span className="h-[7px] w-[7px] rounded-full bg-[#28c840] sm:h-[9px] sm:w-[9px]" />
        </span>
        <span
          className={cn(
            "mx-auto flex min-w-0 items-center gap-1.5 rounded-md px-2.5 py-[3px] text-[9.5px] font-medium tracking-[0.01em] sm:py-[4px] sm:text-[11px]",
            tone === "dark"
              ? "bg-white/[0.07] text-white/60"
              : "bg-white text-ink-mute shadow-[0_1px_2px_rgba(15,23,42,0.06)]",
          )}
        >
          <Lock className="size-[9px] shrink-0 sm:size-[11px]" strokeWidth={2.2} />
          <span className="truncate">{url}</span>
        </span>
        <span className="hidden w-8 shrink-0 sm:block" aria-hidden="true" />
      </div>
      {children}
    </div>
  );
}
