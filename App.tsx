import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Camera,
  Check,
  KeyRound,
  Mail,
  Search,
  Sparkles,
  Timer,
  Wallet,
} from "lucide-react";
import { BrowserFrame, ScaledPage } from "@/components/BrowserFrame";
import { Faq } from "@/components/Faq";
import { Navbar } from "@/components/Navbar";
import { Pricing } from "@/components/Pricing";
import { Showcase } from "@/components/Showcase";
import { BrandMark, Highlight, InstagramIcon, MarkerDefs, Reveal } from "@/components/ui";
import {
  DIFFERENTIATORS,
  FOOTER_CTA,
  HERO,
  LINKS,
  NAV_ITEMS,
  PROCESS_STEPS,
  TRUST_BAR,
} from "@/content";
import { CrownMock } from "@/mocks/CrownMock";
import { VitaliaMock } from "@/mocks/VitaliaMock";

const delay = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

const METRIC_ICONS = [Timer, KeyRound, Wallet];
const WHY_ICONS = [Camera, Search, KeyRound];

/* ------------------------------------------------------------------ */
/*  Top utility + trust bar                                           */
/* ------------------------------------------------------------------ */
function TrustBar() {
  return (
    <div className="relative z-40 bg-ink text-paper">
      <div className="container-x flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 py-2.5 text-center text-[10px] font-medium uppercase leading-[1.6] tracking-[0.15em] sm:text-[11px]">
        {TRUST_BAR.map((item, i) => (
          <span key={item} className="inline-flex items-center gap-x-2.5">
            {i > 0 && (
              <span aria-hidden="true" className="text-hi max-sm:hidden">
                •
              </span>
            )}
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                              */
/* ------------------------------------------------------------------ */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* quiet editorial decoration */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />
        <div className="absolute -right-40 -top-56 size-[640px] rounded-full bg-[radial-gradient(circle,rgba(250,204,21,0.22),transparent_65%)]" />
        <div className="absolute left-[-12%] top-[34%] h-[420px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(148,163,184,0.18),transparent_70%)]" />
      </div>

      <div className="container-x relative grid gap-14 pb-14 pt-12 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12 lg:pb-16 lg:pt-20 xl:gap-16">
        {/* copy */}
        <div className="relative z-10">
          <span
            className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-white/85 py-1.5 pl-2 pr-4 text-[11.5px] font-medium tracking-[-0.005em] text-ink-soft shadow-[0_10px_24px_-20px_rgba(15,23,42,0.7)] backdrop-blur sm:text-[12.5px]"
            style={delay(0)}
          >
            <span className="grid size-6 place-items-center rounded-full bg-hi text-ink">
              <Sparkles size={13} strokeWidth={2.2} />
            </span>
            Custom web design for local businesses
          </span>

          <h1
            className="rise mt-6 text-[clamp(2.6rem,6.85vw,5.55rem)] font-extrabold leading-[0.95] tracking-[-0.047em] text-ink"
            style={delay(80)}
          >
            Your Website{" "}
            <br />
            <Highlight>Never</Highlight> Closes.
          </h1>

          <p
            className="rise mt-6 max-w-[560px] text-[16.5px] leading-[1.72] text-ink-soft sm:text-[18px]"
            style={delay(160)}
          >
            {HERO.sub}
          </p>

          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(240)}>
            <a
              href={LINKS.instagramDm}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary h-[56px] w-full px-7 text-[15px] sm:w-auto"
            >
              <InstagramIcon className="size-[18px]" />
              DM Us on Instagram
              <ArrowUpRight size={16} strokeWidth={2.2} className="btn-ico" />
            </a>
            <a href={LINKS.email} className="btn btn-light h-[56px] w-full px-7 text-[15px] sm:w-auto">
              <Mail size={17} strokeWidth={2} />
              Send an Email
            </a>
          </div>

          <p
            className="rise mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-[12.5px] text-ink-mute"
            style={delay(300)}
          >
            <span className="inline-flex items-center gap-1.5">
              <Check size={13} strokeWidth={2.6} className="text-ink-soft" /> One-time pricing
            </span>
            <span className="text-ink/20" aria-hidden="true">
              •
            </span>
            <span>No retainers</span>
            <span className="text-ink/20" aria-hidden="true">
              •
            </span>
            <span>You own the site</span>
          </p>
        </div>

        {/* product visual: real mock sites in browser frames */}
        <div className="rise relative z-10 mx-auto w-full max-w-[620px] pb-12 sm:pb-14 lg:max-w-none lg:pb-16" style={delay(300)}>
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-[44px] bg-[radial-gradient(circle_at_58%_40%,rgba(250,204,21,0.24),transparent_62%)] blur-2xl"
          />

          <div className="floaty relative">
            <BrowserFrame
              url="vitalia.dental"
              className="rotate-[-1.4deg] transition-transform duration-700 ease-soft hover:rotate-0"
            >
              <ScaledPage label="Vitalia Modern Dental homepage preview">
                <VitaliaMock slide={0} />
              </ScaledPage>
            </BrowserFrame>

            {/* second live project peeking in */}
            <div className="absolute -bottom-9 -left-5 hidden w-[46%] rotate-[2.6deg] sm:block lg:-left-8 lg:w-[43%]">
              <BrowserFrame url="crownandblade.shop" compact tone="dark" className="shadow-float">
                <ScaledPage label="Crown & Blade Barbershop homepage preview">
                  <CrownMock slide={0} />
                </ScaledPage>
              </BrowserFrame>
            </div>

            {/* stickers */}
            <div className="absolute -right-2 -top-5 rotate-[5deg] rounded-full bg-hi px-4 py-2 text-[11px] font-bold uppercase leading-none tracking-[0.1em] text-ink shadow-[0_16px_32px_-16px_rgba(180,120,4,0.95)] sm:-right-4 sm:-top-6 sm:text-[12px]">
              Live in 48h
            </div>
            <div className="absolute -bottom-5 -right-3 hidden items-center gap-3 rounded-[18px] border border-line bg-white px-4 py-3 shadow-float sm:flex lg:-right-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-ink text-paper">
                <KeyRound size={18} strokeWidth={1.9} />
              </span>
              <span>
                <span className="block text-[13px] font-bold leading-tight tracking-[-0.01em] text-ink">
                  100% yours
                </span>
                <span className="mt-1 block text-[11.5px] leading-none text-ink-mute">
                  Code, domain &amp; content
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* trust metrics strip */}
      <div className="container-x relative pb-16 sm:pb-20">
        <div
          className="rise overflow-hidden rounded-[22px] border border-line bg-white shadow-lift"
          style={delay(560)}
        >
          <dl className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HERO.metrics.map((metric, i) => {
              const Icon = METRIC_ICONS[i];
              return (
                <div key={metric.value} className="flex items-start gap-4 p-6 sm:p-7">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[14px] border border-line bg-paper text-ink">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <div>
                    <dt className="text-[16.5px] font-bold leading-[1.2] tracking-[-0.025em] text-ink sm:text-[17.5px]">
                      {metric.value}
                    </dt>
                    <dd className="mt-1.5 text-[13px] leading-[1.55] text-ink-mute">{metric.label}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Why we're different                                               */
/* ------------------------------------------------------------------ */
function Why() {
  return (
    <section id="why" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-end lg:gap-16">
          <Reveal>
            <span className="eyebrow">Why We're Different</span>
            <h2 className="mt-5 max-w-[660px] text-[clamp(2.15rem,4.6vw,3.65rem)] font-extrabold leading-[1.04] tracking-[-0.042em] text-ink">
              A studio that builds like an owner —{" "}
              <span className="font-display font-normal italic tracking-[-0.02em] text-ink-soft">
                not an agency.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-[15px] leading-[1.78] text-ink-soft lg:pb-2">
              Main Street Sites is a small, direct studio. You talk to the person building your site, you
              see the design before it goes live, and you keep everything at the end. No account managers,
              no bloated timelines, no monthly invoice.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
          {DIFFERENTIATORS.map((item, i) => {
            const Icon = WHY_ICONS[i];
            return (
              <Reveal key={item.n} delay={i * 110} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-white p-7 shadow-lift transition-all duration-500 hover:-translate-y-1.5 hover:border-ink/15 hover:shadow-float sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-[16px] bg-hi/25 text-ink ring-1 ring-hi/50 transition-colors duration-500 group-hover:bg-hi">
                      <Icon size={21} strokeWidth={1.8} />
                    </span>
                    <span
                      className="font-display text-[34px] font-normal italic leading-none text-ink/15 transition-colors duration-500 group-hover:text-ink/30"
                      aria-hidden="true"
                    >
                      {item.n}
                    </span>
                  </div>

                  <h3 className="mt-7 text-[21px] font-semibold leading-[1.25] tracking-[-0.028em] text-ink sm:text-[22px]">
                    {item.title}
                  </h3>
                  <p className="mt-3.5 text-[14.5px] leading-[1.72] text-ink-soft">{item.text}</p>

                  <div className="mt-auto pt-7">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
                      <span className="size-1.5 rounded-full bg-hi" aria-hidden="true" />
                      {item.tag}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Process                                                           */
/* ------------------------------------------------------------------ */
function Process() {
  return (
    <section id="process" className="relative py-6 sm:py-10">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] bg-ink px-6 py-12 text-paper sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.14]"
              style={{
                backgroundImage: "radial-gradient(rgba(255,255,255,0.6) 1px, transparent 1.2px)",
                backgroundSize: "22px 22px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 size-[440px] rounded-full bg-hi/20 blur-[90px]"
            />
            <div
              aria-hidden="true"
              className="grain-layer pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay"
            />

            <div className="relative">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
                <div className="max-w-[580px]">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-hi">
                    How We Launch Your Site
                  </span>
                  <h2 className="mt-4 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.04] tracking-[-0.042em] text-paper">
                    From “I need a site” to{" "}
                    <span className="font-display font-normal italic text-hi">live</span> in three steps.
                  </h2>
                </div>
                <p className="max-w-[380px] text-[14.5px] leading-[1.75] text-paper/60 lg:pb-1.5">
                  No agency theatre, no discovery workshops that go nowhere. You send the real details, we
                  build, you review — and your site goes live in less time than it takes most agencies to
                  send a quote.
                </p>
              </div>

              <ol className="mt-12 grid gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-8">
                {PROCESS_STEPS.map((step, i) => (
                  <li key={step.n} className="relative">
                    <Reveal delay={i * 110} className="h-full">
                      <div className="relative flex h-full flex-col rounded-[22px] border border-white/10 bg-white/[0.04] p-7 transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.07]">
                        {i < PROCESS_STEPS.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="absolute left-full top-[58px] hidden h-px w-8 bg-[linear-gradient(to_right,rgba(250,204,21,0.65),rgba(250,204,21,0.05))] lg:block"
                          />
                        )}
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-display text-[48px] font-normal italic leading-none text-hi">
                            {step.n}
                          </span>
                          <span className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-paper/60">
                            {step.when}
                          </span>
                        </div>
                        <h3 className="mt-6 text-[21px] font-semibold leading-[1.25] tracking-[-0.025em] text-paper sm:text-[22px]">
                          {step.title}
                        </h3>
                        <p className="mt-3.5 text-[14.5px] leading-[1.72] text-paper/65">{step.text}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer CTA                                                        */
/* ------------------------------------------------------------------ */
function FooterCta() {
  return (
    <section className="relative overflow-hidden border-t border-line/70">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="bg-grid absolute inset-0 opacity-60"
          style={{
            maskImage: "radial-gradient(ellipse at 50% 45%, black, transparent 72%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 45%, black, transparent 72%)",
          }}
        />
        <div className="absolute left-1/2 top-[42%] h-[460px] w-[min(92vw,980px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(250,204,21,0.2),transparent_62%)] blur-2xl" />
      </div>

      <div className="container-x relative py-20 text-center sm:py-24 lg:py-32">
        <Reveal>
          <span className="eyebrow">{FOOTER_CTA.eyebrow}</span>
          <h2 className="mx-auto mt-6 text-[clamp(2.9rem,8.8vw,7rem)] font-extrabold leading-[0.96] tracking-[-0.05em] text-ink">
            Ready to <Highlight>launch yours</Highlight>?
          </h2>
          <p className="mx-auto mt-7 max-w-[560px] text-[15.5px] leading-[1.75] text-ink-soft sm:text-[17px]">
            One message is all it takes. Tell us what you do and where you're located — we'll tell you
            exactly which package fits, what it costs, and when we can start.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={LINKS.instagramDm}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary h-[56px] w-full px-8 text-[15px] sm:w-auto"
            >
              <InstagramIcon className="size-[18px]" />
              Message on Instagram DM
              <ArrowUpRight size={16} strokeWidth={2.2} className="btn-ico" />
            </a>
            <a href={LINKS.email} className="btn btn-light h-[56px] w-full px-8 text-[15px] sm:w-auto">
              <Mail size={17} strokeWidth={2} />
              Email Us Directly
            </a>
          </div>

          <p className="mt-6 text-[12.5px] text-ink-mute">
            {FOOTER_CTA.note}{" "}
            <span className="whitespace-nowrap">
              <span aria-hidden="true">·</span> {LINKS.handle}
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                            */
/* ------------------------------------------------------------------ */
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:py-9">
        <a href="#top" className="flex items-center gap-3" aria-label="Main Street Sites — back to top">
          <BrandMark className="size-8 rounded-[10px]" />
          <span className="text-[15px] font-extrabold leading-none tracking-[-0.03em] text-ink">
            Main Street{" "}
            <span className="font-display text-[1.06em] font-semibold italic tracking-[-0.01em]">Sites</span>
          </span>
        </a>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-soft">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={item.href} className="navlink">
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={LINKS.instagramProfile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-ink-soft transition-colors hover:text-ink"
        >
          <InstagramIcon className="size-4" />
          {LINKS.handle}
        </a>
      </div>

      <div className="border-t border-line/70">
        <div className="container-x flex flex-col gap-2 py-5 text-[12px] leading-relaxed text-ink-mute sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Main Street Sites. Custom websites for local businesses.</p>
          <p>Built with your photos, your prices and a plan — one-time pricing from $150.</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function App() {
  return (
    <>
      <MarkerDefs />

      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-[13px] focus:font-semibold focus:text-paper"
      >
        Skip to recent work
      </a>

      <TrustBar />
      <Navbar />

      <main id="main">
        <Hero />
        <Why />
        <Showcase />
        <Pricing />
        <Process />
        <Faq />
        <FooterCta />
      </main>

      <Footer />
    </>
  );
}
