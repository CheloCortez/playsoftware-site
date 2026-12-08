import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

export function HowItWorks() {
  const { howItWorks } = site;

  return (
    <Section id="como-funciona" labelledBy="como-funciona-title">
      <div className="max-w-3xl">
        <Eyebrow>{howItWorks.eyebrow}</Eyebrow>
        <Heading
          id="como-funciona-title"
          text={howItWorks.title}
          emphasis={howItWorks.titleEmphasis}
          className="mt-4"
        />
      </div>

      <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
        <span
          aria-hidden="true"
          className="absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-accent via-border to-border md:left-0 md:top-[1.15rem] md:h-px md:w-full md:bg-gradient-to-r"
        />
        {howItWorks.steps.map((step) => (
          <li key={step.number} className="relative pl-14 md:pl-0 md:pt-14">
            <span className="absolute left-0 top-0 grid size-[2.3rem] place-items-center rounded-full border border-accent/40 bg-bg font-mono text-sm text-accent">
              {step.number}
            </span>
            <h3 className="text-2xl font-extrabold tracking-[-0.03em]">{step.title}</h3>
            <p className="mt-2 max-w-xs text-[16px] leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
