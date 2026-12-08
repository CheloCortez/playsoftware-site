"use client";

import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='button'], textarea, input, select, label";
/** Quanto o anel anda em direção ao mouse a cada quadro de 60fps (0–1). */
const FOLLOW = 0.35;

/**
 * Círculo verde que segue o mouse e inverte as cores do que passa por baixo
 * (`mix-blend-mode: difference`), crescendo sobre links/botões. Roda fora do React: a posição
 * é escrita direto no `transform` num loop de requestAnimationFrame que para quando o círculo
 * alcança o mouse; hover/clique só trocam `data-*` e o CSS faz a transição de escala.
 * Só em mouse/trackpad (`pointer: fine`) e sem `prefers-reduced-motion`. O cursor nativo
 * continua visível.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mql = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    if (!ring) return;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let frame = 0;
    let last = 0;
    let shown = false;

    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const loop = (now: number) => {
      const dt = last ? Math.min(now - last, 64) : 16.67;
      last = now;
      // Fator independente da taxa de quadros (60/120/144 Hz andam igual).
      const k = 1 - Math.pow(1 - FOLLOW, dt / 16.67);
      pos.x += (target.x - pos.x) * k;
      pos.y += (target.y - pos.y) * k;
      place(ring, pos.x, pos.y);
      if (Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.1) {
        frame = requestAnimationFrame(loop);
      } else {
        frame = 0;
        last = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!shown) {
        shown = true;
        pos.x = target.x;
        pos.y = target.y;
        place(ring, pos.x, pos.y);
        ring.dataset.visible = "true";
      }
      if (!frame) frame = requestAnimationFrame(loop);
    };

    const onOver = (e: PointerEvent) => {
      const hit = (e.target as Element | null)?.closest(INTERACTIVE);
      ring.dataset.hover = hit ? "true" : "false";
    };
    const onDown = () => (ring.dataset.press = "true");
    const onUp = () => (ring.dataset.press = "false");
    const onLeave = () => {
      shown = false;
      ring.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      data-visible="false"
      className="cursor-ring pointer-events-none fixed left-0 top-0 z-[70] will-change-transform"
    >
      <span />
    </div>
  );
}
