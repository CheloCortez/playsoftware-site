"use client";

import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { QUOTE_PRESELECT_EVENT, type QuotePreselectDetail } from "@/lib/quote";
import { cn } from "@/lib/cn";

/** Degraus do desktop: cada nível sobe um pouco mais que o anterior (simples → completo). */
const STEP_OFFSET = ["lg:mt-32", "lg:mt-16", "lg:mt-0"];

export function Levels() {
  const { levels } = site;

  return (
    <Section id="servicos" labelledBy="servicos-title" alt>
      <div className="max-w-3xl">
        <Eyebrow>{levels.eyebrow}</Eyebrow>
        <Heading id="servicos-title" text={levels.title} emphasis={levels.titleEmphasis} className="mt-4" />
      </div>

      <ol className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-10 lg:items-start">
        {levels.items.map((level, i) => (
          <li
            key={level.need}
            className={cn(
              "flex flex-col rounded-2xl border border-border bg-surface p-7 lg:p-8",
              STEP_OFFSET[i],
            )}
          >
            <div className="flex items-center gap-3" aria-hidden="true">
              {levels.items.map((_, bar) => (
                <span
                  key={bar}
                  className={cn("h-1.5 flex-1 rounded-full", bar <= i ? "bg-accent" : "bg-border")}
                />
              ))}
            </div>
            <span className="mt-6 font-mono text-sm text-accent-dim">{level.number}</span>
            <h3 className="mt-1 text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em]">
              {level.title}
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-text/80">{level.description}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{level.examples}</p>
            <a
              href="#orcamento"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent<QuotePreselectDetail>(QUOTE_PRESELECT_EVENT, {
                    detail: { need: level.need },
                  }),
                )
              }
              className="group mt-7 inline-flex min-h-11 items-center gap-2 self-start text-[15px] font-semibold text-accent"
            >
              {level.cta}
              <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </li>
        ))}
      </ol>
    </Section>
  );
}
