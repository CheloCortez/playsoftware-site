import { describe, expect, it } from "vitest";
import { mediaKind } from "@/lib/media";

describe("mediaKind", () => {
  it("reconhece mp4 como vídeo", () => {
    expect(mediaKind("/portfolio/a.mp4")).toBe("video");
  });

  it("reconhece webm em maiúsculas e com query string como vídeo", () => {
    expect(mediaKind("/portfolio/a.WEBM?v=2")).toBe("video");
  });

  it("trata png e svg como imagem", () => {
    expect(mediaKind("/portfolio/a.png")).toBe("image");
    expect(mediaKind("/portfolio/a.svg")).toBe("image");
  });
});
