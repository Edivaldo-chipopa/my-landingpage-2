import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { InstagramIcon, Reveal } from "@/components/ui";
import { FAQS, LINKS } from "@/content";
import { cn } from "@/utils/cn";

function FaqItem({
  index,
  question,
  answer,
  open,
  onToggle,
}: {
  index: number;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const buttonId = `faq-question-${index}`;
  const panelId = `faq-answer-${index}`;

  return (
    <div
      className={cn(
        "rounded-[20px] border bg-white transition-all duration-500",
        open ? "border-ink/15 shadow-lift" : "border-line hover:border-ink/20",
      )}
    >
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="flex w-full items-start gap-3 px-5 py-5 text-left sm:gap-4 sm:px-6"
      >
        <span
          className="mt-[3px] hidden w-5 shrink-0 text-[11px] font-semibold tabular-nums tracking-[0.08em] text-ink-mute sm:block"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex-1 text-[15px] font-semibold leading-[1.45] tracking-[-0.015em] text-ink sm:text-[16.5px]">
          {question}
        </span>
        <span
          className={cn(
            "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-soft",
            open ? "rotate-45 border-ink bg-ink text-paper" : "border-line bg-white text-ink",
          )}
          aria-hidden="true"
        >
          <Plus size={15} strokeWidth={2.4} />
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={cn(
          "grid transition-all duration-500 ease-soft",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-6 text-[14.5px] leading-[1.78] text-ink-soft sm:px-6 sm:pr-12 sm:text-[15px]">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <div>
          <Reveal>
            <span className="eyebrow">FAQ</span>
            <h2 className="mt-5 text-[clamp(2rem,4.3vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink">
              Questions, answered{" "}
              <span className="font-display font-normal italic tracking-[-0.02em]">plainly.</span>
            </h2>
            <p className="mt-5 max-w-[380px] text-[15px] leading-[1.75] text-ink-soft">
              Everything about packages, timelines and what you actually own. Still unsure? A DM is faster
              than a form — and there's no sales script on the other end.
            </p>
            <a
              href={LINKS.instagramProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-7 h-12 px-[22px] text-[13.5px]"
            >
              <InstagramIcon className="size-[17px]" />
              Ask us on Instagram
              <ArrowUpRight size={15} strokeWidth={2.2} className="btn-ico" />
            </a>
          </Reveal>
        </div>

        <div className="flex flex-col gap-3">
          {FAQS.map((item, i) => (
            <Reveal key={item.q} delay={i * 60}>
              <FaqItem
                index={i}
                question={item.q}
                answer={item.a}
                open={open === i}
                onToggle={() => setOpen((current) => (current === i ? null : i))}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
