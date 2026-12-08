import { site } from "@/content/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Icon } from "@/components/ui/Icon";
import { QuoteWizard } from "@/components/sections/QuoteWizard";
import { buildWhatsappLink } from "@/lib/whatsapp";

export function QuoteSection() {
  const { quote } = site;

  return (
    <section id="orcamento" aria-labelledby="orcamento-title" className="bg-hero relative py-20 md:py-28 lg:py-36">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:pt-6">
          <Eyebrow>{quote.eyebrow}</Eyebrow>
          <Heading
            id="orcamento-title"
            text={quote.title}
            emphasis={quote.titleEmphasis}
            end={quote.titleEnd}
            className="mt-4"
          />
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted">{quote.subtitle}</p>
          <p className="mt-10 text-[15px] text-muted">
            {quote.directPrompt}{" "}
            <a
              href={buildWhatsappLink(site.contact.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent hover:underline"
            >
              <Icon name="message" className="size-4" />
              {quote.directLabel}
            </a>
          </p>
        </div>
        <QuoteWizard />
      </div>
    </section>
  );
}
