import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark, InstagramIcon } from "@/components/ui";
import { LINKS, NAV_ITEMS } from "@/content";
import { cn } from "@/utils/cn";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const headerRef = useRef<HTMLElement>(null);

  /* scroll spy — highlights the section in the middle of the viewport */
  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter((el): el is HTMLElement =>
      Boolean(el),
    );
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        const current = NAV_ITEMS.find((n) => visible.has(n.id));
        setActive(current ? current.id : "");
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* reading progress line under the navbar */
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  /* close the mobile menu on Escape or outside click */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [open]);

  /* never leave the panel open when we cross into desktop */
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-line/80 bg-paper/85 backdrop-blur-xl supports-[backdrop-filter]:bg-paper/75"
    >
      <div className="container-x flex h-[68px] items-center justify-between gap-4 lg:h-[78px]">
        <a href="#top" className="group flex shrink-0 items-center gap-3" aria-label="Main Street Sites — back to top">
          <BrandMark className="transition-transform duration-500 group-hover:-rotate-3" />
          <span className="flex flex-col">
            <span className="text-[17px] font-extrabold leading-none tracking-[-0.035em] text-ink sm:text-[19px]">
              Main Street{" "}
              <span className="font-display text-[1.06em] font-semibold italic tracking-[-0.01em]">Sites</span>
            </span>
            <span className="mt-[5px] hidden text-[8.5px] font-semibold uppercase tracking-[0.24em] text-ink-mute sm:block">
              Web design studio
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex xl:gap-9">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="navlink text-[14.5px] font-medium"
              data-active={active === item.id}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={LINKS.instagramProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden h-11 px-5 text-[13.5px] sm:inline-flex"
          >
            <InstagramIcon className="size-[16px]" />
            DM Us on Instagram
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full border border-line bg-white text-ink transition-all duration-300 hover:border-ink/30 lg:hidden"
          >
            {open ? <X size={18} strokeWidth={2.2} /> : <Menu size={19} strokeWidth={2.2} />}
          </button>
        </div>
      </div>

      {/* reading progress */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-hi"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* scrim under the mobile panel */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "absolute inset-x-0 top-full h-[calc(100dvh-68px)] bg-ink/40 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      />

      {/* mobile panel */}
      <div
        id="mobile-menu"
        className={cn(
          "absolute inset-x-0 top-full max-h-[calc(100dvh-68px)] origin-top overflow-y-auto border-b border-line bg-paper shadow-float transition-all duration-300 ease-soft lg:hidden",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <div className="container-x flex flex-col py-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line/70 py-3.5 text-[16px] font-medium tracking-[-0.01em] text-ink transition-colors hover:text-ink-soft"
            >
              {item.label}
            </a>
          ))}
          <a
            href={LINKS.instagramProfile}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-5 h-12 w-full px-6 text-[14px]"
          >
            <InstagramIcon className="size-[17px]" />
            DM Us on Instagram
            <ArrowUpRight size={15} className="btn-ico" />
          </a>
          <p className="mt-4 text-center text-[12px] leading-relaxed text-ink-mute">
            One-time projects from $150 · {LINKS.handle}
          </p>
        </div>
      </div>
    </header>
  );
}
