"use client";

import Image from "next/image";
import { site, type Project } from "@/content/site";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { mediaKind } from "@/lib/media";
import { MiniSite } from "@/components/sections/hero/MiniSite";
import { cn } from "@/lib/cn";

const altFor = (p: Project) => site.work.mediaAlt.replace("{title}", p.title);

/** Brilho que segue o mouse dentro do card (mesma técnica de "O que fazemos"). */
function trackSpotlight(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/**
 * A captura é mais larga que a janela. `.work-pan` a desliza até o fim no hover (desktop) ou
 * conforme a rolagem (celular), como se o visitante navegasse pelo site. Só `transform`.
 */
function ProjectMedia({ project, wide }: { project: Project; wide: boolean }) {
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
    <div className="work-pan absolute inset-y-0 left-0 h-full will-change-transform">
      <Image
        src={project.media}
        alt={altFor(project)}
        width={1600}
        height={600}
        sizes={wide ? "(min-width: 1024px) 1100px, 200vw" : "(min-width: 1024px) 800px, 200vw"}
        className="h-full w-auto max-w-none"
      />
    </div>
  );
}

function CardBody({ project, index }: { project: Project; index: number }) {
  const external = project.url !== "#";
  return (
    <div className="flex flex-1 flex-col px-2 pb-2 pt-5 md:px-3">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-sm text-accent">{project.tag}</p>
          <h3 className="mt-1 text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em] md:text-[1.75rem]">
            {project.title}
          </h3>
        </div>
        <span
          aria-hidden="true"
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-full border border-border-soft text-muted transition-[transform,background-color,color,border-color] duration-300",
            external &&
              "group-hover:-rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-bg group-focus-visible:-rotate-45 group-focus-visible:bg-accent group-focus-visible:text-bg",
          )}
        >
          {external ? (
            <Icon name="arrowRight" className="size-5" />
          ) : (
            <Icon name="lock" className="size-4" />
          )}
        </span>
      </div>
      <p className="mt-2 text-[16px] leading-relaxed text-muted">{project.description}</p>
      <p className="mt-auto flex items-center justify-between pt-4 font-mono text-xs text-muted/70">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <span className={cn(external && "transition-colors group-hover:text-accent")}>
          {external ? site.work.linkLabel : site.work.confidentialLabel}
        </span>
      </p>
    </div>
  );
}

/** Os dois primeiros ocupam meia linha cada; os três seguintes, um terço. */
const SPAN = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "md:col-span-2 lg:col-span-2"];

export function Work() {
  const { projects, work } = site;
  return (
    <section id="trabalhos" aria-labelledby="trabalhos-title" className="bg-bg py-16 md:py-20 lg:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <Eyebrow>{work.eyebrow}</Eyebrow>
            <Heading id="trabalhos-title" text={work.title} emphasis={work.titleEmphasis} className="mt-3" />
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-muted lg:pb-2 lg:text-right">{work.subtitle}</p>
        </div>

        <ul className="work-grid mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-6">
          {projects.map((p, i) => {
            const wide = i < 2;
            const cardClass = cn(
              "work-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-2 transition-[border-color,transform,opacity] duration-300 ease-out md:p-3",
              "hover:-translate-y-1 hover:border-accent/50 focus-visible:border-accent focus-visible:outline-none",
            );
            const inner = (
              <>
                <BrowserWindow address={p.address} bodyClassName={wide ? "aspect-[16/9]" : "aspect-[16/10]"}>
                  <ProjectMedia project={p} wide={wide} />
                </BrowserWindow>
                <CardBody project={p} index={i} />
              </>
            );
            return (
              <li key={p.title} className={cn("work-item transition-opacity duration-300", SPAN[i])}>
                {p.url === "#" ? (
                  <div onPointerMove={trackSpotlight} className={cardClass}>
                    {inner}
                  </div>
                ) : (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onPointerMove={trackSpotlight}
                    className={cardClass}
                  >
                    {inner}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
