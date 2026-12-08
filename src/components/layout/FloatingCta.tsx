"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/**
 * Botão fixo no rodapé da tela, só no celular/tablet. Aparece depois que o hero sai de vista e
 * some enquanto a seção de orçamento está visível (lá o próprio orçamento é o CTA).
 * IntersectionObserver aqui controla a visibilidade de um botão, não revela conteúdo.
 */
export function FloatingCta() {
  const [heroVisible, setHeroVisible] = useState(true);
  const [quoteVisible, setQuoteVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    const quote = document.getElementById("orcamento");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setHeroVisible(entry.isIntersecting);
        if (entry.target === quote) setQuoteVisible(entry.isIntersecting);
      }
    });
    if (hero) observer.observe(hero);
    if (quote) observer.observe(quote);
    return () => observer.disconnect();
  }, []);

  const visible = !heroVisible && !quoteVisible;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 transition-[opacity,transform] duration-300 md:hidden",
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <a
        href={site.floatingCta.href}
        tabIndex={visible ? 0 : -1}
        aria-hidden={!visible}
        className={cn(
          "inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-semibold text-bg shadow-[0_10px_30px_rgb(0_227_155/0.35)]",
          visible && "pointer-events-auto",
        )}
      >
        {site.floatingCta.label}
        <Icon name="arrowRight" className="size-4" />
      </a>
    </div>
  );
}
