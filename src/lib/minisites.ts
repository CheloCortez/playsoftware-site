/**
 * Fotos usadas pelos mini-sites da vitrine: toda string de conteúdo que aponta para
 * `public/minisites/`. Serve para pré-carregar as fotos no hero (só o exemplo atual é montado)
 * e para o teste conferir que cada arquivo existe.
 */
export function minisitePhotos(value: unknown): string[] {
  const fotos = new Set<string>();
  const visitar = (v: unknown) => {
    if (typeof v === "string") {
      if (v.startsWith("/minisites/")) fotos.add(v);
    } else if (Array.isArray(v)) {
      v.forEach(visitar);
    } else if (v && typeof v === "object") {
      Object.values(v).forEach(visitar);
    }
  };
  visitar(value);
  return [...fotos];
}
