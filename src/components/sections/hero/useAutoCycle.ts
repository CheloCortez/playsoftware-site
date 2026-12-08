"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Índice que avança sozinho a cada `intervalMs`, em loop. Começa em 0 (o mesmo estado
 * renderizado no servidor), não avança com a aba oculta e pode ser pausado.
 * `pauseFor(ms)` pausa e retoma sozinho depois (toque no celular). `select(i)` é uma escolha
 * explícita do visitante: mostra o item `i` e para a troca automática de vez.
 */
export function useAutoCycle(count: number, intervalMs: number) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const locked = useRef(false);

  const clearResume = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = null;
  };

  useEffect(() => {
    if (paused || count < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, intervalMs);
    return () => clearInterval(id);
  }, [paused, count, intervalMs, index]);

  useEffect(() => clearResume, []);

  const pause = useCallback(() => {
    clearResume();
    setPaused(true);
  }, []);

  const resume = useCallback(() => {
    clearResume();
    if (!locked.current) setPaused(false);
  }, []);

  const pauseFor = useCallback((ms: number) => {
    clearResume();
    setPaused(true);
    resumeTimer.current = setTimeout(() => {
      if (!locked.current) setPaused(false);
    }, ms);
  }, []);

  const select = useCallback((i: number) => {
    clearResume();
    locked.current = true;
    setPaused(true);
    setIndex(i);
  }, []);

  return { index, paused, pause, resume, pauseFor, select };
}
