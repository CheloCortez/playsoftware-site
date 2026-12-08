import { describe, expect, it } from "vitest";
import { buildQuoteMessage, type QuoteStep } from "@/lib/quote";

const steps: QuoteStep[] = [
  {
    id: "business",
    question: "Que tipo de negócio?",
    summaryLabel: "Tipo de negócio",
    options: [
      { id: "loja", label: "Loja" },
      { id: "servico", label: "Serviço" },
    ],
  },
  {
    id: "need",
    question: "O que você precisa?",
    summaryLabel: "O que preciso",
    options: [
      { id: "site", label: "Site simples" },
      { id: "loja", label: "Loja virtual" },
      { id: "sistema", label: "Sistema" },
    ],
  },
  {
    id: "when",
    question: "Pra quando?",
    summaryLabel: "Pra quando",
    options: [
      { id: "logo", label: "O quanto antes" },
      { id: "sem-pressa", label: "Sem pressa" },
    ],
  },
];

const intro = "Olá! Vim pelo site e quero saber quanto custa.";
const detailsLabel = "Mais detalhes";

describe("buildQuoteMessage", () => {
  it("monta a mensagem com as três respostas na ordem das etapas", () => {
    const msg = buildQuoteMessage(
      intro,
      steps,
      { when: "logo", business: "servico", need: "site" },
      detailsLabel,
    );
    expect(msg).toBe(
      "Olá! Vim pelo site e quero saber quanto custa.\n\n" +
        "• Tipo de negócio: Serviço\n" +
        "• O que preciso: Site simples\n" +
        "• Pra quando: O quanto antes",
    );
  });

  it("omite etapas não respondidas", () => {
    const msg = buildQuoteMessage(intro, steps, { need: "loja" }, detailsLabel);
    expect(msg).toBe(`${intro}\n\n• O que preciso: Loja virtual`);
  });

  it("usa só a última escolha de cada etapa", () => {
    const primeira = { business: "loja", need: "loja" };
    const msg = buildQuoteMessage(intro, steps, { ...primeira, need: "sistema" }, detailsLabel);
    expect(msg).toContain("• O que preciso: Sistema");
    expect(msg).not.toContain("Loja virtual");
  });

  it("inclui detalhes só quando preenchidos", () => {
    const vazio = buildQuoteMessage(intro, steps, { need: "site", details: "   " }, detailsLabel);
    expect(vazio).not.toContain(detailsLabel);

    const cheio = buildQuoteMessage(
      intro,
      steps,
      { need: "site", details: "  Tenho logo & fotos  " },
      detailsLabel,
    );
    expect(cheio).toBe(`${intro}\n\n• O que preciso: Site simples\n\nMais detalhes: Tenho logo & fotos`);
  });

  it("ignora id de opção desconhecido", () => {
    const msg = buildQuoteMessage(intro, steps, { business: "xyz" }, detailsLabel);
    expect(msg).toBe(intro);
  });
});
