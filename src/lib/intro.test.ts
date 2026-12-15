import { afterEach, describe, expect, it, vi } from "vitest";
import { introScript, shouldPlayIntro } from "@/lib/intro";

describe("shouldPlayIntro", () => {
  const base = { reducedMotion: false, path: "/", hash: "" };

  it("roda na home, sem âncora e com movimento liberado (inclusive no refresh)", () => {
    expect(shouldPlayIntro(base)).toBe(true);
    expect(shouldPlayIntro({ ...base, hash: "#" })).toBe(true);
  });

  it("respeita prefers-reduced-motion", () => {
    expect(shouldPlayIntro({ ...base, reducedMotion: true })).toBe(false);
  });

  it("não atrasa quem chega direto numa seção", () => {
    expect(shouldPlayIntro({ ...base, hash: "#orcamento" })).toBe(false);
  });

  it("só roda na home (a 404 não tem hero para a janela pousar)", () => {
    expect(shouldPlayIntro({ ...base, path: "/qualquer-coisa" })).toBe(false);
  });
});

describe("introScript", () => {
  afterEach(() => vi.unstubAllGlobals());

  function run(env: { reduced: boolean; path?: string; hash?: string }) {
    const dataset: Record<string, string> = {};
    const history = { scrollRestoration: "auto" };
    vi.stubGlobal("matchMedia", () => ({ matches: env.reduced }));
    vi.stubGlobal("location", { pathname: env.path ?? "/", hash: env.hash ?? "" });
    vi.stubGlobal("document", { documentElement: { dataset } });
    vi.stubGlobal("history", history);
    new Function(introScript)();
    return { intro: dataset.intro, scroll: history.scrollRestoration };
  }

  it("marca <html data-intro> e começa do topo quando a abertura roda", () => {
    expect(run({ reduced: false })).toEqual({ intro: "1", scroll: "manual" });
  });

  it("não marca nada (nem mexe na rolagem) quando a abertura não roda", () => {
    expect(run({ reduced: true })).toEqual({ intro: undefined, scroll: "auto" });
    expect(run({ reduced: false, hash: "#orcamento" })).toEqual({ intro: undefined, scroll: "auto" });
  });

  it("não quebra a página se matchMedia falhar", () => {
    vi.stubGlobal("matchMedia", () => {
      throw new Error("sem matchMedia");
    });
    expect(() => new Function(introScript)()).not.toThrow();
  });
});
