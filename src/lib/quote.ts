export type QuoteStepId = "business" | "need" | "when";
export type NeedId = "site" | "loja" | "sistema" | "nao-sei";

export type QuoteOption = { id: string; label: string };

export type QuoteStep = {
  id: QuoteStepId;
  /** Pergunta mostrada no orçamento ("Que tipo de negócio?"). */
  question: string;
  /** Rótulo da resposta na mensagem do WhatsApp ("Tipo de negócio"). */
  summaryLabel: string;
  options: readonly QuoteOption[];
};

export type QuoteAnswers = Partial<Record<QuoteStepId, string>> & { details?: string };

/** Evento disparado no `window` para pré-selecionar o que o visitante precisa. */
export const QUOTE_PRESELECT_EVENT = "playsoftware:quote-preselect";
export type QuotePreselectDetail = { need: NeedId };

/**
 * Monta o texto do orçamento enviado pelo WhatsApp: a introdução, uma linha por etapa
 * respondida (na ordem de `steps`, com o rótulo da opção) e os detalhes, se houver.
 */
export function buildQuoteMessage(
  intro: string,
  steps: readonly QuoteStep[],
  answers: QuoteAnswers,
  detailsLabel: string,
): string {
  const lines = steps.flatMap((step) => {
    const option = step.options.find((o) => o.id === answers[step.id]);
    return option ? [`• ${step.summaryLabel}: ${option.label}`] : [];
  });

  const blocks = [intro];
  if (lines.length > 0) blocks.push(lines.join("\n"));
  const details = answers.details?.trim();
  if (details) blocks.push(`${detailsLabel}: ${details}`);

  return blocks.join("\n\n");
}
