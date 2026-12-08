"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { site, type Project } from "@/content/site";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { mediaKind } from "@/lib/media";
import { MiniSite } from "@/components/sections/hero/MiniSite";
import { cn } from "@/lib/cn";

const altFor = (p: Project) => site.work.mediaAlt.replace("{title}", p.title);

function ProjectMedia({ project, priority }: { project: Project; priority: boolean }) {
  if (project.confidential) {
    // Sem tela real: o painel ilustrado do hero, borrado, com o selo de confidencial.
    return (
      <div className="absolute inset-0">
        <div className="absolute inset-0 scale-105 blur-[6px]">
          <MiniSite data={site.hero.miniSites[2]} />
        </div>
        <div className="absolute inset-0 grid place-items-center bg-bg/30">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-bg/85 px-4 py-2 font-mono text-sm text-text">
            <Icon name="lock" className="size-4 text-accent" />
            {site.work.confidentialLabel}
          </span>
        </div>
      </div>
    );
  }
  if (mediaKind(project.media) === "video") {
    return (
      <video
        src={project.media}
        muted
        autoPlay
        loop
        playsInline
        preload="metadata"
        aria-label={altFor(project)}
        className="absolute inset-0 size-full object-cover object-left-top"
      />
    );
  }
  return (
    <Image
      src={project.media}
      alt={altFor(project)}
      fill
      sizes="(min-width: 1024px) 60vw, 100vw"
      priority={priority}
      className="object-cover object-left-top"
    />
  );
}

/** Endereço "digitado" na barra quando o projeto muda. O SSR já mostra o texto inteiro. */
function TypedAddress({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(text);
  const first = useRef(true);

  useEffect(() => {
    if (first.current || reduce) {
      first.current = false;
      setShown(text);
      return;
    }
    let i = 0;
    setShown("");
    const id = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 28);
    return () => clearInterval(id);
  }, [text, reduce]);

  return (
    <span>
      {shown}
      <span className="logo-cursor ml-px inline-block h-3 w-1.5 translate-y-0.5 bg-accent/80" />
    </span>
  );
}

function ProjectLink({ project }: { project: Project }) {
  if (project.url === "#") return null;
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-accent hover:underline"
    >
      {site.work.linkLabel}
      <Icon name="externalLink" className="size-4" />
    </a>
  );
}

/** Desktop: a seção fica presa enquanto a rolagem passa de um projeto para o outro. */
function PinnedShowcase() {
  const { projects } = site;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(Math.floor(v * projects.length), projects.length - 1));
  });

  const current = projects[active]!;

  return (
    <div ref={trackRef} className="relative hidden lg:block" style={{ height: `${projects.length * 65}vh` }}>
      <div className="sticky top-0 flex h-screen items-center">
        <div className="container-page grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-16">
          <ol className="relative flex flex-col gap-2 border-l border-border pl-8">
            <motion.span
              aria-hidden="true"
              className="absolute -left-px top-0 w-px origin-top bg-accent"
              style={{ scaleY: scrollYProgress, height: "100%" }}
            />
            {projects.map((p, i) => (
              <li key={p.title} className={cn("transition-opacity duration-300", i === active ? "opacity-100" : "opacity-35")}>
                <p className="font-mono text-sm text-accent">{p.tag}</p>
                <h3 className="mt-1 text-3xl font-extrabold tracking-[-0.03em] xl:text-4xl">{p.title}</h3>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500",
                    i === active ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden" inert={i !== active}>
                    <p className="mt-3 max-w-md text-[17px] leading-relaxed text-muted">{p.description}</p>
                    <ProjectLink project={p} />
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <BrowserWindow address={<TypedAddress text={current.address} />} bodyClassName="aspect-[11/5]">
            <AnimatePresence initial={false}>
              <motion.div
                key={current.title}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectMedia project={current} priority={active === 0} />
              </motion.div>
            </AnimatePresence>
          </BrowserWindow>
        </div>
      </div>
    </div>
  );
}

/** Celular e tablet: uma janela por projeto, em lista. */
function StackedList() {
  return (
    <ol className="container-page flex flex-col gap-10 lg:hidden">
      {site.projects.map((p) => (
        <li key={p.title}>
          <BrowserWindow address={p.address} bodyClassName="aspect-[11/5]">
            <ProjectMedia project={p} priority={false} />
          </BrowserWindow>
          <p className="mt-5 font-mono text-sm text-accent">{p.tag}</p>
          <h3 className="mt-1 text-[1.75rem] font-extrabold leading-tight tracking-[-0.03em]">{p.title}</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-muted">{p.description}</p>
          <ProjectLink project={p} />
        </li>
      ))}
    </ol>
  );
}

export function Work() {
  return (
    <section id="trabalhos" aria-labelledby="trabalhos-title" className="bg-bg pb-16 pt-16 md:pb-20 md:pt-20 lg:pb-0 lg:pt-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <Eyebrow>{site.work.eyebrow}</Eyebrow>
          <Heading id="trabalhos-title" text={site.work.title} emphasis={site.work.titleEmphasis} className="mt-3" />
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-muted">{site.work.subtitle}</p>
        </div>
      </div>
      <div className="mt-10 lg:mt-0">
        <PinnedShowcase />
        <StackedList />
      </div>
    </section>
  );
}
