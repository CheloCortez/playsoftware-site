"use client";

import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { MiniSite } from "@/components/sections/hero/MiniSite";
import { QUOTE_PRESELECT_EVENT, type QuotePreselectDetail } from "@/lib/quote";
import { cn } from "@/lib/cn";

/** Degraus do desktop: cada nível sobe um pouco mais que o anterior (simples → completo). */
const STEP_OFFSET = ["lg:mt-20", "lg:mt-10", "lg:mt-0"];

/**
 * Luz que segue o mouse dentro do card. Escreve as coordenadas em variáveis CSS direto no
 * elemento (sem estado React); o gradiente em `.level-card::before` lê essas variáveis.
 */
function trackSpotlight(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Levels() {
  const { levels } = site;

  return (
    <Section id="servicos" labelledBy="servicos-title" alt>
      <div className="max-w-3xl">
        <Eyebrow>{levels.eyebrow}</Eyebrow>
        <Heading id="servicos-title" text={levels.title} emphasis={levels.titleEmphasis} className="mt-3" />
      </div>

      {/* No desktop, passar o mouse num card apaga um pouco os outros. */}
      <ol className="levels-list mt-10 grid gap-4 md:grid-cols-3 lg:mt-6 lg:items-start">
        {levels.items.map((level, i) => {
          const preview = site.hero.miniSites.find((m) => m.kind === level.preview)!;
          return (
            <li
              key={level.need}
              onPointerMove={trackSpotlight}
              className={cn(
                "level-card group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-[border-color,transform,opacity] duration-300 ease-out lg:p-7",
                "hover:-translate-y-1.5 hover:border-accent/50 focus-within:border-accent/50",
                STEP_OFFSET[i],
              )}
            >
              {/* Prévia do tipo de site: apagada em repouso, acende e sobe no hover. */}
              <div className="relative -mx-2 -mt-2 mb-5 md:-mx-3 md:-mt-3" aria-hidden="true">
                <BrowserWindow
                  address={preview.address}
                  className="transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02] group-focus-within:scale-[1.02]"
                  bodyClassName="aspect-[16/9]"
                >
                  <MiniSite data={preview} />
                  <div className="absolute inset-0 hidden bg-surface/55 transition-opacity [@media(hover:hover)]:block duration-500 group-hover:opacity-0 group-focus-within:opacity-0" />
                </BrowserWindow>
              </div>

              <div className="relative flex items-center gap-3" aria-hidden="true">
                {levels.items.map((_, bar) => (
                  <span key={bar} className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                    {bar <= i ? (
                      <span
                        className="absolute inset-0 origin-left scale-x-100 bg-accent transition-transform duration-500 ease-out group-hover:animate-[level-fill_0.6s_ease-out_both]"
                        style={{ animationDelay: `${bar * 90}ms` }}
                      />
                    ) : null}
                  </span>
                ))}
              </div>
              <span className="relative mt-5 font-mono text-sm text-muted transition-colors group-hover:text-accent">
                {level.number}
              </span>
              <h3 className="relative mt-1 text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em]">
                {level.title}
              </h3>
              <p className="relative mt-3 text-[16px] leading-relaxed text-text/80">{level.description}</p>
              <p className="relative mt-3 text-sm leading-relaxed text-muted">{level.examples}</p>
              <a
                href="#orcamento"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent<QuotePreselectDetail>(QUOTE_PRESELECT_EVENT, {
                      detail: { need: level.need },
                    }),
                  )
                }
                className="relative mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-full text-[15px] font-semibold text-accent transition-[background-color,color,padding] duration-300 group-hover:bg-accent group-hover:px-5 group-hover:text-bg"
              >
                {level.cta}
                <Icon name="arrowRight" className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
