"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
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
          <MiniSite data={site.hero.miniSites.find((m) => m.kind === "sistema")!} />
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

/** Barrinha de progresso de um projeto: enche enquanto a rolagem passa por ele. */
function ProgressTab({
  project,
  index,
  total,
  active,
  progress,
  onSelect,
}: {
  project: Project;
  index: number;
  total: number;
  active: boolean;
  progress: MotionValue<number>;
  onSelect: (i: number) => void;
}) {
  const fill = useTransform(progress, (v) => Math.min(Math.max(v * total - index, 0), 1));
  return (
    <li>
      <button
        type="button"
        aria-current={active ? "true" : undefined}
        onClick={() => onSelect(index)}
        className={cn(
          "group flex min-h-11 w-full flex-col items-start gap-2.5 pt-1 text-left text-sm font-semibold transition-colors",
          active ? "text-text" : "text-muted hover:text-text",
        )}
      >
        <span className="relative h-0.5 w-full overflow-hidden rounded-full bg-border">
          <motion.span
            className="absolute inset-0 origin-left bg-accent will-change-transform"
            style={{ scaleX: fill }}
          />
        </span>
        <span className="block w-full truncate">{project.title}</span>
      </button>
    </li>
  );
}

/**
 * Desktop: título + uma janela grande, presa na tela enquanto a rolagem passa de um projeto
 * para o outro. As abas embaixo mostram o progresso e levam direto a cada projeto.
 */
function PinnedShowcase() {
  const { projects } = site;
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(Math.floor(v * projects.length), projects.length - 1));
  });

  const goTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.5) / projects.length) * range, behavior: "smooth" });
  };

  const current = projects[active]!;

  return (
    <div ref={trackRef} className="relative hidden lg:block" style={{ height: `${projects.length * 70}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center pb-6 pt-20">
        <div className="container-page">
          <div aria-hidden="true">
            <WorkHeader />
          </div>
          {/* A largura acompanha a altura da tela, para a janela inteira caber em notebooks baixos. */}
          <div className="mx-auto mt-6" style={{ maxWidth: "max(640px, calc((100svh - 470px) * 2.4))" }}>
            <BrowserWindow address={<TypedAddress text={current.address} />} bodyClassName="aspect-[12/5]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={current.title}
                  className="absolute inset-0 will-change-[opacity,transform]"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProjectMedia project={current} priority={active === 0} />
                </motion.div>
              </AnimatePresence>
            </BrowserWindow>

            <div className="mt-5 grid grid-cols-[minmax(0,6fr)_minmax(0,5fr)] items-start gap-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <p className="font-mono text-sm text-accent">{current.tag}</p>
                  <h3 className="mt-1 text-2xl font-extrabold tracking-[-0.03em] xl:text-3xl">{current.title}</h3>
                  <p className="mt-2 max-w-xl text-[16px] leading-relaxed text-muted">{current.description}</p>
                  <ProjectLink project={current} />
                </motion.div>
              </AnimatePresence>
              <ol className="grid grid-cols-5 gap-3">
                {projects.map((p, i) => (
                  <ProgressTab
                    key={p.title}
                    project={p}
                    index={i}
                    total={projects.length}
                    active={i === active}
                    progress={scrollYProgress}
                    onSelect={goTo}
                  />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Celular e tablet: uma janela por projeto, em lista. */
function StackedList() {
  return (
    <ol className="container-page mt-10 flex flex-col gap-10 lg:hidden">
      {site.projects.map((p) => (
        <li key={p.title}>
          <BrowserWindow address={p.address} bodyClassName="aspect-[12/5]">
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

/** Título da seção. No desktop ele fica dentro do painel preso (sem vão vazio antes da janela). */
function WorkHeader({ id }: { id?: string }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div>
        <Eyebrow>{site.work.eyebrow}</Eyebrow>
        <Heading id={id} text={site.work.title} emphasis={site.work.titleEmphasis} className="mt-3" />
      </div>
      <p className="max-w-md text-[17px] leading-relaxed text-muted lg:pb-2 lg:text-right">{site.work.subtitle}</p>
    </div>
  );
}

export function Work() {
  return (
    <section id="trabalhos" aria-labelledby="trabalhos-title" className="bg-bg pb-16 pt-16 md:pb-20 md:pt-20 lg:py-0">
      {/* O título com id fica aqui (lido por leitores de tela em qualquer tela); no desktop ele
          é escondido visualmente e o painel preso mostra uma cópia decorativa. */}
      <div className="container-page lg:sr-only">
        <WorkHeader id="trabalhos-title" />
      </div>
      <PinnedShowcase />
      <StackedList />
    </section>
  );
}
