import { ArrowUpRight, Check, Lock, Star } from "lucide-react";
import { Highlight, Reveal } from "@/components/ui";
import { LINKS, PACKAGES, PRICING_SUBTITLE, type Package } from "@/content";
import { cn } from "@/utils/cn";

function PackageCard({ pkg, index }: { pkg: Package; index: number }) {
  const featured = Boolean(pkg.featured);

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col overflow-hidden rounded-[24px] border p-6 transition-all duration-500 sm:p-7",
        featured
          ? "border-transparent bg-ink text-paper shadow-float hover:-translate-y-1.5"
          : "border-line bg-white text-ink shadow-lift hover:-translate-y-1.5 hover:border-ink/15 hover:shadow-float",
      )}
    >
      {featured && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 size-64 rounded-full bg-hi/25 blur-[70px]"
          />
          <span
            aria-hidden="true"
            className="grain-layer pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
          />
        </>
      )}

      <div className="relative flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <span
          className={cn(
            "text-[10.5px] font-semibold uppercase tracking-[0.2em]",
            featured ? "text-paper/45" : "text-ink-mute",
          )}
        >
          Package {String(index + 1).padStart(2, "0")}
        </span>
        {pkg.badge && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-hi px-3 py-1.5 text-[10px] font-bold uppercase leading-none tracking-[0.09em] text-ink shadow-[0_10px_20px_-12px_rgba(180,120,4,0.95)]">
            <Star size={11} fill="currentColor" strokeWidth={0} />
            {pkg.badge}
          </span>
        )}
      </div>

      <div className="relative mt-6 flex items-end gap-2.5">
        <span className="text-[44px] font-extrabold leading-[0.88] tracking-[-0.045em] sm:text-[48px]">
          {pkg.price}
        </span>
        <span className={cn("pb-[5px] text-[12.5px]", featured ? "text-paper/55" : "text-ink-mute")}>
          One-time
        </span>
      </div>

      <h3
        className={cn(
          "relative mt-4 text-[20px] font-semibold leading-[1.2] tracking-[-0.025em]",
          featured ? "text-paper" : "text-ink",
        )}
      >
        {pkg.name}
      </h3>
      <p
        className={cn(
          "relative mt-2.5 text-[14px] leading-[1.6]",
          featured ? "text-paper/70" : "text-ink-soft",
        )}
      >
        {pkg.description}
      </p>

      <ul
        className={cn(
          "relative mb-8 mt-6 space-y-3 border-t pt-6",
          featured ? "border-white/10" : "border-line",
        )}
      >
        {pkg.features.map((feature) => (
          <li key={feature} className="flex gap-2.5 text-[13.5px] leading-[1.5]">
            <span
              className={cn(
                "mt-[1px] grid size-[17px] shrink-0 place-items-center rounded-full text-ink",
                featured ? "bg-hi" : "bg-hi/80",
              )}
              aria-hidden="true"
            >
              <Check size={11} strokeWidth={3.2} />
            </span>
            <span className={featured ? "text-paper/85" : "text-ink-soft"}>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={pkg.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${pkg.cta} — opens secure Gumroad checkout in a new tab`}
        className={cn("btn relative mt-auto h-[52px] w-full text-[14.5px]", featured ? "btn-hi" : "btn-primary")}
      >
        {pkg.cta}
        <ArrowUpRight size={16} strokeWidth={2.2} className="btn-ico" />
      </a>
    </div>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-[860px] text-center">
            <span className="eyebrow">Pricing</span>
            <h2 className="mt-5 text-[clamp(2.1rem,4.6vw,3.7rem)] font-extrabold leading-[1.04] tracking-[-0.04em] text-ink">
              Flexible Packages for <Highlight>Every Stage</Highlight>
            </h2>
            <p className="mx-auto mt-5 max-w-[780px] text-[15px] leading-[1.78] text-ink-soft sm:text-[15.5px]">
              {PRICING_SUBTITLE}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-wrap justify-center gap-6 lg:mt-14">
          {PACKAGES.map((pkg, i) => (
            <div key={pkg.name} className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Reveal delay={(i % 3) * 90} className="h-full">
                <PackageCard pkg={pkg} index={i} />
              </Reveal>
            </div>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col items-center gap-4 text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-full border border-line bg-white px-5 py-2.5 text-[12.5px] text-ink-soft shadow-[0_12px_32px_-24px_rgba(15,23,42,0.6)]">
              <Lock size={13} strokeWidth={2.2} className="text-ink-mute" aria-hidden="true" />
              <span>Secure card checkout via Gumroad</span>
              <span className="text-ink/20" aria-hidden="true">
                •
              </span>
              <span>One-time payment</span>
              <span className="text-ink/20" aria-hidden="true">
                •
              </span>
              <span>You own everything</span>
            </div>
            <p className="max-w-[560px] text-[13.5px] leading-[1.7] text-ink-mute">
              Not sure which stage you're at?{" "}
              <a
                href={LINKS.instagramProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underline decoration-hi decoration-[3px] underline-offset-4 transition-colors hover:decoration-ink"
              >
                DM us on Instagram
              </a>{" "}
              and we'll point you to the right package — even if it's the $150 one.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
