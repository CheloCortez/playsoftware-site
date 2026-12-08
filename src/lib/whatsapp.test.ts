import { describe, expect, it } from "vitest";
import {
  buildWhatsappLink,
  buildWhatsappUrl,
  normalizeWhatsappPhone,
} from "@/lib/whatsapp";

describe("buildWhatsappUrl", () => {
  it("aponta para wa.me com o número informado", () => {
    const url = buildWhatsappUrl("5511988887777", "Oi");
    expect(url).toBe("https://wa.me/5511988887777?text=Oi");
  });

  it("remove qualquer caractere não numérico do telefone", () => {
    const url = buildWhatsappUrl("+55 (11) 98888-7777", "Oi");
    expect(url.startsWith("https://wa.me/5511988887777?text=")).toBe(true);
  });

  it("codifica acentos e quebras de linha na URL", () => {
    const query = buildWhatsappUrl("5511988887777", "Olá!\n\nTudo bem?").split("?text=")[1]!;
    expect(query).not.toContain(" ");
    expect(query).not.toContain("\n");
    expect(query).toContain("%0A");
  });

  it("preserva &, #, ?, emoji e quebras de linha", () => {
    const url = buildWhatsappUrl("5511988887777", "Oi & tal #1?\n😀");
    expect(url.split("?").length).toBe(2);
    expect(decodeURIComponent(url.split("?text=")[1]!)).toBe("Oi & tal #1?\n😀");
  });

  it("sem texto, cai no link direto", () => {
    expect(buildWhatsappUrl("5511988887777", "  ")).toBe("https://wa.me/5511988887777");
  });
});

describe("buildWhatsappLink", () => {
  it("aponta para wa.me com o número já só com dígitos", () => {
    expect(buildWhatsappLink("5511988887777")).toBe(
      "https://wa.me/5511988887777",
    );
  });

  it("normaliza qualquer formatação do telefone", () => {
    expect(buildWhatsappLink("+55 (11) 98888-7777")).toBe(
      "https://wa.me/5511988887777",
    );
  });
});

describe("normalizeWhatsappPhone", () => {
  it("mantém um número já só com dígitos", () => {
    expect(normalizeWhatsappPhone("5511988887777")).toBe("5511988887777");
  });

  it("remove formatação com DDI, parênteses, espaços e hífen", () => {
    expect(normalizeWhatsappPhone("+55 (11) 98888-7777")).toBe("5511988887777");
  });

  it("retorna string vazia quando não há dígitos", () => {
    expect(normalizeWhatsappPhone("abc")).toBe("");
  });
});
