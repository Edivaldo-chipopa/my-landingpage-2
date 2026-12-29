import { useRef, useState, type ComponentType, type KeyboardEvent, type TouchEvent } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { BrowserFrame, ScaledPage } from "@/components/BrowserFrame";
import { Highlight, Reveal } from "@/components/ui";
import { PROJECTS, PROJECT_FILTERS, type Project, type ProjectId } from "@/content";
import { CrownMock } from "@/mocks/CrownMock";
import { FornoMock } from "@/mocks/FornoMock";
import { VitaliaMock } from "@/mocks/VitaliaMock";
import { cn } from "@/utils/cn";

type MockComponent = ComponentType<{ slide?: number }>;
type Filter = (typeof PROJECT_FILTERS)[number];

/** Each portfolio card renders its own mock site, section by section. */
const MOCKS: Record<ProjectId, MockComponent> = {
  vitalia: VitaliaMock,
  crown: CrownMock,
  forno: FornoMock,
};

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  const Mock = MOCKS[project.id];
  const slides = project.slides;
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);

  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 44) go(dx < 0 ? 1 : -1);
  };

  const current = slides[index];

  return (
    <article className="overflow-hidden rounded-[26px] border border-line bg-white shadow-lift transition-shadow duration-500 hover:shadow-float">
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        {/* ------------------------------ stage ------------------------------ */}
        <div
          className={cn(
            "relative min-w-0 overflow-hidden bg-[#efeae2] p-3.5 pb-5 sm:p-6 sm:pb-6",
            flip ? "lg:order-2" : "lg:order-1",
          )}
        >
          <div className="bg-dots pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -left-16 -top-20 size-[300px] rounded-full bg-white/70 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative">
            <BrowserFrame url={project.domain}>
              <div
                className="relative"
                role="group"
                aria-roledescription="carousel"
                aria-label={`${project.title} — site walkthrough`}
                tabIndex={0}
                onKeyDown={onKeyDown}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
              >
                <div className="overflow-hidden">
                  <div
                    className="flex transition-transform duration-700 ease-soft"
                    style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
                  >
                    {slides.map((s, i) => (
                      <div key={s.label} className="w-full shrink-0" aria-hidden={index !== i}>
                        <ScaledPage label={`${project.title} website — ${s.label} section`}>
                          <Mock slide={i} />
                        </ScaledPage>
                      </div>
                    ))}
                  </div>
                </div>

                <span className="sr-only" aria-live="polite">
                  Section {index + 1} of {count}: {current.label}
                </span>
              </div>
            </BrowserFrame>

            {/* controls */}
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2.5 sm:mt-5">
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={`Previous section — ${project.title}`}
                  className="grid size-9 place-items-center rounded-full border border-ink/12 bg-white text-ink shadow-[0_10px_24px_-14px_rgba(15,23,42,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-paper active:translate-y-0 sm:size-10"
                >
                  <ArrowLeft size={16} strokeWidth={2.2} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={`Next section — ${project.title}`}
                  className="grid size-9 place-items-center rounded-full border border-ink/12 bg-white text-ink shadow-[0_10px_24px_-14px_rgba(15,23,42,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-paper active:translate-y-0 sm:size-10"
                >
                  <ArrowRight size={16} strokeWidth={2.2} />
                </button>
              </div>

              <div className="flex min-w-0 flex-1 items-center gap-3 max-sm:order-3 max-sm:basis-full">
                <span className="shrink-0 text-[11px] font-semibold tabular-nums tracking-[0.08em] text-ink-mute">
                  {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
                <span className="h-4 w-px shrink-0 bg-ink/15" aria-hidden="true" />
                <span key={index} className="fade-in min-w-0 text-[13px] leading-[1.45] text-ink-soft sm:truncate">
                  <span className="font-semibold text-ink">{current.label}</span> — {current.note}
                </span>
              </div>

              <div
                className="ml-auto flex shrink-0 items-center gap-1.5 sm:ml-0"
                role="tablist"
                aria-label={`${project.title} sections`}
              >
                {slides.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    role="tab"
                    aria-selected={index === i}
                    aria-label={`Show ${s.label} section`}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "h-2.5 rounded-full transition-all duration-500",
                      index === i ? "w-7 bg-ink" : "w-2.5 bg-ink/20 hover:bg-ink/45",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------------ info ------------------------------- */}
        <div
          className={cn(
            "flex min-w-0 flex-col p-6 sm:p-8 lg:p-9 xl:p-11",
            flip ? "lg:order-1" : "lg:order-2",
          )}
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-soft">
              <span className="size-1.5 rounded-full bg-hi" aria-hidden="true" />
              {project.categoryLabel}
            </span>
          </div>

          <h3 className="mt-5 text-[28px] font-bold leading-[1.08] tracking-[-0.032em] text-ink sm:text-[32px] xl:text-[35px]">
            {project.title}
          </h3>

          <p className="mt-3.5 text-[14.5px] leading-[1.72] text-ink-soft sm:text-[15px]">{project.summary}</p>

          <ul className="mt-6 space-y-3">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[14px] leading-[1.55] text-ink sm:text-[14.5px]">
                <span className="mt-[1px] grid size-[19px] shrink-0 place-items-center rounded-full bg-hi text-ink">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-8">
            <dl className="flex flex-wrap gap-x-7 gap-y-2.5 border-t border-line pt-5 text-[12.5px]">
              <div className="flex items-baseline gap-1.5">
                <dt className="font-semibold text-ink-soft">Package</dt>
                <dd className="text-ink-mute">{project.packageName}</dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="font-semibold text-ink-soft">Timeline</dt>
                <dd className="text-ink-mute">{project.timeline}</dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="font-semibold text-ink-soft">Walkthrough</dt>
                <dd className="text-ink-mute">{count} sections</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Showcase() {
  const [filter, setFilter] = useState<Filter>("All Work");
  const shown = PROJECTS.filter((p) => filter === "All Work" || p.category === filter);

  return (
    <section id="work" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="max-w-[760px]">
              <span className="eyebrow">Recent Work</span>
              <h2 className="mt-5 text-[clamp(2.15rem,4.6vw,3.7rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-ink">
                Built for Main Street.
                <br className="hidden sm:block" /> Designed to <Highlight>convert</Highlight>.
              </h2>
            </div>
            <p className="max-w-[400px] text-[15px] leading-[1.75] text-ink-soft lg:pb-2">
              Every project below is a hand-built site, shown section by section. Use the arrows or the dots
              to walk through it the way a customer would.
            </p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter recent work by industry"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_FILTERS.map((f) => {
                const n = f === "All Work" ? PROJECTS.length : PROJECTS.filter((p) => p.category === f).length;
                const selected = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(f)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-medium tracking-[-0.01em] transition-all duration-300 sm:px-5 sm:text-[13.5px]",
                      selected
                        ? "border-ink bg-ink text-paper shadow-[0_12px_26px_-16px_rgba(15,23,42,0.9)]"
                        : "border-line bg-white text-ink-soft hover:-translate-y-0.5 hover:border-ink/30 hover:text-ink",
                    )}
                  >
                    {f}
                    <span
                      className={cn(
                        "text-[10.5px] font-semibold tabular-nums",
                        selected ? "text-paper/50" : "text-ink-mute",
                      )}
                    >
                      {String(n).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[12.5px] text-ink-mute">
              Showing <span className="font-semibold text-ink-soft">{shown.length}</span> of {PROJECTS.length}{" "}
              projects
            </p>
          </div>
        </Reveal>

        <div key={filter} className="mt-8 flex flex-col gap-7 lg:mt-10 lg:gap-9">
          {shown.map((p, i) => (
            <Reveal key={p.id} delay={i * 80}>
              <ProjectCard project={p} flip={PROJECTS.findIndex((x) => x.id === p.id) % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
