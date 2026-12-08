import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

export function About() {
  const { about, founders } = site;

  return (
    <Section id="sobre" labelledBy="sobre-title" alt>
      <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div>
          <div className="flex" aria-hidden="true">
            {founders.map((f, i) => (
              <div
                key={f.name}
                className={`relative size-20 overflow-hidden rounded-full border-4 border-bg-alt bg-surface-2 md:size-24 ${i > 0 ? "-ml-5" : ""}`}
              >
                <Image src={f.photo} alt="" fill sizes="96px" className="object-cover" />
              </div>
            ))}
          </div>
          <Eyebrow className="mt-8">{about.eyebrow}</Eyebrow>
          <Heading id="sobre-title" text={about.title} emphasis={about.titleEmphasis} className="mt-4" />
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted">{about.subtitle}</p>
        </div>

        <ul className="flex flex-col gap-5 lg:pt-28">
          {founders.map((f) => (
            <li key={f.name} className="rounded-2xl border border-border bg-surface p-7">
              <blockquote className="text-xl font-medium leading-snug tracking-[-0.01em] text-text md:text-[1.375rem]">
                “{f.quote}”
              </blockquote>
              <p className="mt-5 text-[15px] font-bold">{f.name}</p>
              <p className="font-mono text-sm text-accent">{f.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
