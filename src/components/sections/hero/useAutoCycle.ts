"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Índice que avança sozinho a cada `intervalMs`, em loop. Começa em 0 (o mesmo estado
 * renderizado no servidor) e não avança com a aba oculta. `select(i)` pula para o item `i` e
 * reinicia a contagem a partir dele (a troca continua). `pause`/`resume` existem para o foco
 * do teclado: quem navega por Tab precisa conseguir ler sem o conteúdo mudar.
 *
 * `firstIntervalMs` (opcional) é a espera só da primeira troca automática, do item 0 para o 1;
 * depois dela, ou se o visitante escolher um item antes, vale `intervalMs`.
 */
export function useAutoCycle(count: number, intervalMs: number, firstIntervalMs = intervalMs) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  /** Já houve troca (automática ou escolhida)? A partir daí, só `intervalMs`. */
  const trocou = useRef(false);

  useEffect(() => {
    if (paused || count < 2) return;
    let id = 0;
    const agendar = (ms: number) => {
      id = window.setTimeout(() => {
        // Aba oculta: não troca escondido; tenta de novo no ritmo normal.
        if (document.hidden) return agendar(intervalMs);
        trocou.current = true;
        setIndex((i) => (i + 1) % count);
      }, ms);
    };
    agendar(trocou.current ? intervalMs : firstIntervalMs);
    return () => window.clearTimeout(id);
    // `index` reinicia a contagem quando o visitante escolhe um item.
  }, [paused, count, intervalMs, firstIntervalMs, index]);

  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);
  const select = useCallback((i: number) => {
    trocou.current = true;
    setIndex(i);
  }, []);

  return { index, paused, pause, resume, select };
}
