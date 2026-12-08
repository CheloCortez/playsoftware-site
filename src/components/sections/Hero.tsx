"use client";

import { useRef } from "react";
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

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { miniSites, cycleMs } = site.hero;
  const { index, pause, resume, pauseFor, select } = useAutoCycle(
    miniSites.length,
    cycleMs,
  );
  const current = miniSites[index]!;
  const reduce = useReducedMotion();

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
        initial: { opacity: 0, y: "0.6em", filter: "blur(6px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: "-0.6em", filter: "blur(6px)" },
      };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="bg-hero relative overflow-hidden pt-28 md:pt-36"
    >
      <div className="container-page text-center">
        <h1
          id="hero-title"
          className="mx-auto max-w-5xl text-[clamp(2.6rem,8.4vw,6.5rem)] font-black leading-[0.95] tracking-[-0.05em] text-balance"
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

        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-muted md:text-lg">
          {site.hero.subtitle}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
        className="container-page mt-14 md:mt-20 [perspective:1400px]"
      >
        <div
          className="mx-auto max-w-5xl"
          onFocus={pause}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null))
              resume();
          }}
        >
          <motion.div
            style={{ rotateX, scale, transformOrigin: "50% 0%" }}
            onPointerEnter={(e) => e.pointerType === "mouse" && pause()}
            onPointerLeave={(e) => e.pointerType === "mouse" && resume()}
            onPointerDown={(e) => e.pointerType !== "mouse" && pauseFor(6000)}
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
                  className="absolute inset-0"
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
            className="mt-5 flex justify-center gap-1.5 sm:gap-2"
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
        className="mt-16 border-y border-border py-6 md:mt-24 md:py-8"
      />
    </section>
  );
}
