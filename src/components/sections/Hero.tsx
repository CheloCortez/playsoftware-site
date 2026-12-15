"use client";

import { useEffect, useRef } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { Marquee } from "@/components/ui/Marquee";
import { MiniSite } from "@/components/sections/hero/MiniSite";
import { useAutoCycle } from "@/components/sections/hero/useAutoCycle";
import { cn } from "@/lib/cn";
import { minisitePhotos } from "@/lib/minisites";
import { INTRO_DONE_EVENT } from "@/lib/intro";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { miniSites, cycleMs, firstCycleMs } = site.hero;
  const { index, pause, resume, select } = useAutoCycle(miniSites.length, cycleMs, firstCycleMs);
  const current = miniSites[index]!;
  const reduce = useReducedMotion();

  // Durante a abertura a vitrine fica parada no primeiro exemplo, que é onde
  // a janela da abertura pousa; a troca começa a contar quando ela termina.
  useEffect(() => {
    if (!document.documentElement.dataset.intro) return;
    pause();
    window.addEventListener(INTRO_DONE_EVENT, resume, { once: true });
    return () => window.removeEventListener(INTRO_DONE_EVENT, resume);
  }, [pause, resume]);

  // Só o exemplo atual fica montado: pré-carrega as fotos dos outros depois que a página
  // assenta, para a troca nunca mostrar uma foto ainda em branco.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const src of minisitePhotos(miniSites)) new window.Image().src = src;
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [miniSites]);

  // A janela começa inclinada e se endireita enquanto o hero sai da tela.
  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "start 25%"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.92, 1]);

  const slide = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: "0.7em" },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: "-0.7em" },
      };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="bg-hero relative overflow-hidden pt-24 md:pt-28"
    >
      <div className="container-page text-center">
        <h1
          id="hero-title"
          className="mx-auto max-w-5xl text-[clamp(2.375rem,5.6vw,4.5rem)] font-black leading-[0.98] tracking-[-0.045em] text-balance"
        >
          {site.hero.titleLead}{" "}
          <span className="relative block h-[1.05em] overflow-hidden text-accent">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={current.word}
                className="block"
                transition={{ duration: 0.55, ease: EASE }}
                {...slide}
              >
                {current.word}
              </motion.span>
            </AnimatePresence>
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-muted">
          {site.hero.subtitle}
        </p>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={site.navCta.href}
            icon="arrowRight"
            className="w-full sm:w-auto"
          >
            {site.navCta.label}
          </Button>
          <Button
            href={site.hero.secondaryCta.href}
            variant="secondary"
            className="w-full sm:w-auto"
          >
            {site.hero.secondaryCta.label}
          </Button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="container-page mt-10 md:mt-12 [perspective:1400px]"
      >
        <div
          className="mx-auto max-w-5xl"
          onFocus={(e) => {
            // Só o foco de teclado pausa; o clique numa aba também foca o botão, e aí a
            // troca deve continuar a partir do site escolhido.
            if ((e.target as Element).matches(":focus-visible")) pause();
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null))
              resume();
          }}
        >
          <motion.div
            data-hero-window
            style={{ rotateX, scale, transformOrigin: "50% 0%" }}
            className="will-change-transform"
          >
            <BrowserWindow
              address={
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={current.address}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {current.address}
                  </motion.span>
                </AnimatePresence>
              }
              bodyClassName="aspect-[16/10]"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.kind}
                  className="absolute inset-0 will-change-[opacity,transform]"
                  initial={
                    reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <MiniSite data={current} />
                </motion.div>
              </AnimatePresence>
            </BrowserWindow>
          </motion.div>

          <div
            role="group"
            aria-label={site.hero.tabsLabel}
            className="mt-5 flex flex-wrap justify-center gap-1.5 sm:gap-2"
          >
            {miniSites.map((m, i) => (
              <button
                key={m.kind}
                type="button"
                aria-pressed={i === index}
                onClick={() => select(i)}
                className={cn(
                  "min-h-11 whitespace-nowrap rounded-full border px-3 text-[13px] font-medium transition-colors sm:px-4 sm:text-sm",
                  i === index
                    ? "border-accent/60 text-text"
                    : "border-border text-muted hover:border-border-soft hover:text-text",
                )}
              >
                {m.tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Marquee
        items={site.projects.map((p) => p.title)}
        label={site.hero.marqueeLabel}
        className="mt-12 border-y border-border py-5 md:mt-16 md:py-6"
      />
    </section>
  );
}
