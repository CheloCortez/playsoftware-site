import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";

export function About() {
  const { about, founders } = site;

  return (
    <Section id="sobre" labelledBy="sobre-title" alt>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <div className="flex" aria-hidden="true">
            {founders.map((f, i) => (
              <div
                key={f.name}
                className={`relative size-24 overflow-hidden rounded-full border-4 border-bg-alt bg-surface-2 md:size-28 ${i > 0 ? "-ml-6" : ""}`}
              >
                <Image src={f.photo} alt="" fill sizes="112px" className="object-cover" />
              </div>
            ))}
          </div>
          <Eyebrow className="mt-6">{about.eyebrow}</Eyebrow>
          <Heading id="sobre-title" text={about.title} emphasis={about.titleEmphasis} className="mt-3" />
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-muted">{about.subtitle}</p>
        </div>

        <ul className="flex flex-col gap-4 lg:pt-20">
          {founders.map((f) => (
            <li key={f.name} className="rounded-2xl border border-border bg-surface p-6 md:p-7">
              <blockquote className="text-xl font-medium leading-snug tracking-[-0.01em] text-text md:text-[1.375rem]">
                “{f.quote}”
              </blockquote>
              <div className="mt-5 flex items-center gap-3">
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-surface-2">
                  <Image src={f.photo} alt={f.name} fill sizes="48px" className="object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-bold">{f.name}</p>
                  <p className="font-mono text-sm text-accent">{f.role}</p>
                </div>
                {f.linkedin !== "#" ? (
                  <a
                    href={f.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={about.linkedinLabel.replace("{name}", f.name)}
                    className="inline-flex size-11 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-soft hover:text-accent"
                  >
                    <Icon name="linkedin" className="size-4" />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
