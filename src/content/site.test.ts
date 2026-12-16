import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { site, type Project } from "@/content/site";
import { minisitePhotos } from "@/lib/minisites";

/** Junta todas as strings de um valor (objeto/array aninhado). */
function allStrings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(allStrings);
  if (value && typeof value === "object") return Object.values(value).flatMap(allStrings);
  return [];
}

describe("conteúdo do site", () => {
  it("tem as quantidades esperadas de itens em cada seção", () => {
    expect(site.hero.miniSites.map((m) => m.kind)).toEqual([
      "institucional",
      "delivery",
      "loja",
      "ecommerce",
      "plataforma",
      "sistema",
    ]);
    expect(site.projects).toHaveLength(5);
    expect(site.levels.items.map((l) => l.need)).toEqual(["site", "loja", "sistema"]);
    expect(site.howItWorks.steps.map((s) => s.number)).toEqual(["01", "02", "03"]);
    expect(site.founders).toHaveLength(2);
    expect(site.quote.steps.map((s) => s.id)).toEqual(["business", "need", "when"]);
  });

  it("dá pelo menos duas opções, com ids únicos, a cada etapa do orçamento", () => {
    for (const step of site.quote.steps) {
      expect(step.options.length).toBeGreaterThanOrEqual(2);
      const ids = step.options.map((o) => o.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("cada nível de 'o que fazemos' existe como opção da etapa need", () => {
    const need = site.quote.steps.find((s) => s.id === "need")!;
    const ids = need.options.map((o) => o.id);
    for (const level of site.levels.items) {
      expect(ids).toContain(level.need);
    }
  });

  it("não deixa nenhum texto vazio", () => {
    const textos = allStrings(site);
    expect(textos.length).toBeGreaterThan(50);
    for (const texto of textos) {
      expect(texto.trim().length, JSON.stringify(texto)).toBeGreaterThan(0);
    }
  });

  it("não fala em preço nem usa jargão de big tech", () => {
    const tudo = JSON.stringify(site);
    expect(tudo).not.toMatch(/R\$|\bMVP\b|workflow|sprint/i);
  });

  it("só usa \"SaaS\" no rótulo da AulaMarcada (pedido dos fundadores)", () => {
    const semRotulo = {
      ...site,
      projects: site.projects.map((p) => (p.title === "AulaMarcada" ? { ...p, tag: "" } : p)),
    };
    expect(site.projects.find((p) => p.title === "AulaMarcada")?.tag).toBe("SaaS");
    expect(JSON.stringify(semRotulo)).not.toMatch(/\bSaaS\b/i);
  });

  it("usa acentuação em português (nenhum texto é ASCII puro por engano)", () => {
    const comAcento = [site.hero.subtitle, site.levels.items[0]!.description, site.quote.subtitle];
    expect(comAcento.some((t) => /[áàâãéêíóôõúç]/i.test(t))).toBe(true);
  });

  it("expõe o telefone do WhatsApp só com dígitos", () => {
    expect(site.contact.whatsapp).toMatch(/^\d{12,13}$/);
  });

  it("mostra os projetos na ordem combinada (TSTECK e AulaMarcada lado a lado no topo)", () => {
    expect(site.projects.map((p) => p.title)).toEqual([
      "TSTECK Equipamentos",
      "AulaMarcada",
      "Lemontech",
      "13 a 0",
      "Meli Warehouse",
    ]);
  });

  it("aponta cada mídia de projeto e foto de fundador para um arquivo que existe em public/", () => {
    const arquivos = [
      ...(site.projects as readonly Project[]).flatMap((p) => (p.confidential ? [] : [p.media])),
      ...site.founders.map((f) => f.photo),
    ];
    for (const arquivo of arquivos) {
      expect(existsSync(path.join(process.cwd(), "public", arquivo)), arquivo).toBe(true);
    }
  });

  it("aponta cada foto dos mini-sites da vitrine para um arquivo que existe em public/", () => {
    const fotos = minisitePhotos(site.hero.miniSites);
    expect(fotos.length).toBeGreaterThanOrEqual(15);
    for (const foto of fotos) {
      expect(existsSync(path.join(process.cwd(), "public", foto)), foto).toBe(true);
    }
  });

  it("não tem link público em projeto confidencial", () => {
    for (const p of site.projects.filter((p) => p.confidential)) {
      expect(p.url).toBe("#");
    }
  });

  it("não repete palavra, endereço nem aba entre os exemplos da vitrine", () => {
    for (const campo of ["word", "address", "tab"] as const) {
      const valores = site.hero.miniSites.map((m) => m[campo]);
      expect(new Set(valores).size, campo).toBe(valores.length);
    }
  });

  it("mostra em cada nível a prévia de um exemplo que existe na vitrine", () => {
    const kinds = site.hero.miniSites.map((m) => m.kind);
    expect(site.levels.items.map((l) => l.preview)).toEqual(["institucional", "ecommerce", "sistema"]);
    for (const l of site.levels.items) expect(kinds).toContain(l.preview);
  });

  it("aponta o CTA principal e o flutuante para o orçamento", () => {
    expect(site.navCta.href).toBe("#orcamento");
    expect(site.floatingCta.href).toBe("#orcamento");
  });

  it("digita na abertura um endereço curto, sem protocolo, que cabe na barra no celular", () => {
    expect(site.intro.address).toMatch(/^[a-z0-9-]+(\.[a-z]{2,})+$/);
    expect(site.intro.address.length).toBeLessThanOrEqual(24);
  });

  it("faz a primeira troca da vitrine 25% mais rápida que as demais", () => {
    expect(site.hero.firstCycleMs).toBe(site.hero.cycleMs * 0.75);
  });
});
