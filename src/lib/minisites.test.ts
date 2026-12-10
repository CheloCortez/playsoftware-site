import { describe, expect, it } from "vitest";
import { minisitePhotos } from "./minisites";

describe("minisitePhotos", () => {
  it("acha as fotos em qualquer profundidade, sem repetir", () => {
    const conteudo = {
      foto: "/minisites/a.webp",
      lista: [{ foto: "/minisites/b.webp" }, { foto: "/minisites/a.webp" }],
      texto: "Pão quentinho",
      outra: "/portfolio/x.webp",
      numero: 3,
    };
    expect(minisitePhotos(conteudo)).toEqual(["/minisites/a.webp", "/minisites/b.webp"]);
  });
});
