const VIDEO_RE = /\.(mp4|webm)$/i;

/** Diz se a mídia de um projeto é vídeo (mp4/webm) ou imagem, pela extensão. */
export function mediaKind(src: string): "video" | "image" {
  const path = src.split(/[?#]/)[0]!;
  return VIDEO_RE.test(path) ? "video" : "image";
}
