"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Índice que avança sozinho a cada `intervalMs`, em loop. Começa em 0 (o mesmo estado
 * renderizado no servidor) e não avança com a aba oculta. `select(i)` pula para o item `i` e
 * reinicia a contagem a partir dele (a troca continua). `pause`/`resume` existem para o foco
 * do teclado: quem navega por Tab precisa conseguir ler sem o conteúdo mudar.
 */
export function useAutoCycle(count: number, intervalMs: number) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || count < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, intervalMs);
    return () => clearInterval(id);
    // `index` reinicia a contagem quando o visitante escolhe um item.
  }, [paused, count, intervalMs, index]);

  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);
  const select = useCallback((i: number) => setIndex(i), []);

  return { index, paused, pause, resume, select };
}
