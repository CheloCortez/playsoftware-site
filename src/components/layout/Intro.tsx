"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import { site } from "@/content/site";
import { BrowserWindow } from "@/components/ui/BrowserWindow";
import { MiniSite } from "@/components/sections/hero/MiniSite";
import { INTRO_DONE_EVENT, INTRO_FAILSAFE_MS } from "@/lib/intro";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Ritmo da abertura: todos os tempos da sequência são multiplicados por este fator (1 = o
 * desenho original de ~1,5 s; 1,25 = 25% mais devagar, pedido dos fundadores). O "pular" não
 * entra: ele continua imediato.
 */
const RITMO = 1.25;
/** Segundos (Motion) no ritmo da abertura. */
const seg = (s: number) => s * RITMO;

type Fase = "vazia" | "planta" | "site";

/**
 * A "planta" do primeiro exemplo da vitrine (o institucional), em blocos. Medidas em `em` sobre a
 * fonte de 1.6cqw, como os mini-sites: a janela tem 62,5em de largura e ~39em de altura.
 * Não precisa bater pixel a pixel com o desenho, só lembrar o layout que vem logo depois.
 */
const PLANTA = [
  { t: 0, l: 0, w: 62.5, h: 1.1 }, // faixa do topo
  { t: 2.05, l: 2.4, w: 7, h: 1.7 }, // logo
  { t: 2.6, l: 25, w: 20, h: 0.6 }, // menu
  { t: 2.15, l: 51.6, w: 8.5, h: 1.5 }, // botão do topo
  { t: 6.4, l: 2.4, w: 9, h: 0.5 }, // eyebrow
  { t: 7.4, l: 2.4, w: 23, h: 3.1 }, // título, linha 1
  { t: 10.9, l: 2.4, w: 18, h: 3.1 }, // título, linha 2
  { t: 15.4, l: 2.4, w: 22, h: 0.6 }, // texto
  { t: 16.5, l: 2.4, w: 16, h: 0.6 },
  { t: 20.2, l: 2.4, w: 10, h: 2.1 }, // botão
  { t: 6.1, l: 31.1, w: 29, h: 17.2 }, // foto
  { t: 24.8, l: 2.4, w: 57.7, h: 3.2 }, // números
  { t: 30.4, l: 2.4, w: 13.7, h: 4.9 }, // obras
  { t: 30.4, l: 17.1, w: 13.7, h: 4.9 },
  { t: 30.4, l: 31.8, w: 13.7, h: 4.9 },
  { t: 30.4, l: 46.5, w: 13.6, h: 4.9 },
] as const;

/** Grade de prancha no fundo da planta. */
const GRADE = {
  backgroundImage:
    "linear-gradient(to right, rgb(0 227 155 / 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgb(0 227 155 / 0.07) 1px, transparent 1px)",
  backgroundSize: "2.5em 2.5em",
};

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms * RITMO));

/**
 * Curva do pouso. A janela parte do repouso (centralizada), então começa suave, ganha
 * velocidade e desacelera longamente até parar exatamente no alvo, num tempo definido; a troca
 * pela janela do hero no último quadro depende de chegar exato. (Uma mola sem quique foi testada:
 * a cauda dela deixava a janela rastejando os últimos pixels por quase 1 s.)
 */
const POUSO = { duration: seg(0.66), ease: [0.45, 0, 0.15, 1] } as const;

/** Quanto da tela a janela ocupa antes de pousar (o limite que bater primeiro). */
const INICIO = { largura: 0.94, altura: 0.9 } as const;

/** Caixa de um elemento na tela, sem as transformações dele. */
type Caixa = { left: number; top: number; width: number; height: number };

/**
 * Abertura do site (~1,9 s no `RITMO` atual, a cada carregamento da home): a janela vazia digita
 * `site.intro.address`, a planta do site aparece em contornos verdes, vira o primeiro exemplo da
 * vitrine e a janela pousa no lugar da janela do hero. Qualquer clique, toque, rolagem ou tecla
 * pula.
 *
 * Encaixe perfeito: a janela da abertura tem a mesma caixa da janela do hero, o mesmo
 * `transform-origin` e termina com o mesmo `scale()`/`rotateX()` que o Motion escreveu nela.
 * Sem perspectiva, de propósito: o `perspective` do palco do hero está no avô da janela, e
 * perspectiva só vale para filhos diretos, então a "inclinação" do hero é um achatamento
 * vertical; com perspectiva aqui a janela pousaria maior que a do hero. Enquanto isso a janela
 * do hero fica escondida (CSS, `globals.css`); no último quadro a camada some e a do hero
 * aparece no mesmo lugar, pixel por pixel, sem fade.
 *
 * Só roda se o script do `<head>` marcou `<html data-intro="1">` (ver `lib/intro.ts`); senão a
 * camada fica `display: none` e nada é montado. É decorativa (`aria-hidden`): o conteúdo de
 * verdade já está na página.
 */
export function Intro() {
  const [digitado, setDigitado] = useState(0);
  const [fase, setFase] = useState<Fase>("vazia");
  const [pousando, setPousando] = useState(false);
  const camadaRef = useRef<HTMLDivElement>(null);
  const fundoRef = useRef<HTMLDivElement>(null);
  const janelaRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const scale = useMotionValue(1);
  const rotateX = useMotionValue(0);
  const opacity = useMotionValue(0);
  const endereco = site.intro.address;
  const destino = site.hero.miniSites[0]!;

  useEffect(() => {
    const html = document.documentElement;
    if (html.dataset.intro !== "1") return;

    const camada = camadaRef.current!;
    const fundo = fundoRef.current!;
    const janela = janelaRef.current!;
    const controles: { stop: () => void }[] = [];
    let terminou = false;
    let vivo = true;

    const terminar = (limpar = true) => {
      if (terminou) return;
      terminou = true;
      vivo = false;
      sair();
      delete html.dataset.intro;
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
      // Desmonta o mini-site da camada (que já está escondida).
      if (limpar) setFase("vazia");
    };

    // O JS chegou tarde demais: o failsafe do CSS já escondeu (ou está para esconder) a camada.
    if (performance.now() > INTRO_FAILSAFE_MS) {
      terminar(false);
      return;
    }
    html.dataset.intro = "run";

    const pular = () => {
      if (terminou || !vivo) return;
      vivo = false;
      controles.forEach((c) => c.stop());
      // A janela do hero reaparece já, por baixo da camada que some.
      html.dataset.intro = "pulando";
      animate(camada, { opacity: 0 }, { duration: 0.2 }).then(() => terminar());
    };
    const eventos = ["pointerdown", "wheel", "touchstart", "keydown"] as const;
    function sair() {
      eventos.forEach((e) => window.removeEventListener(e, pular));
    }
    eventos.forEach((e) =>
      window.addEventListener(e, pular, { passive: true }),
    );

    const anim = <T,>(c: T & { stop: () => void }) => {
      controles.push(c);
      return c;
    };

    const caixa = (el: Element | null | undefined): Caixa | null => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return { left: b.left, top: b.top, width: b.width, height: b.height };
    };

    /**
     * A caixa da janela do hero antes da inclinação: ela é filha de um bloco sem transformação,
     * então a caixa desse pai é a dela. A camada é `fixed inset-0`, então são coordenadas da tela.
     */
    const alvo = document.querySelector<HTMLElement>("[data-hero-window]");
    const medir = () => caixa(alvo?.parentElement);
    const posicionar = (j: Caixa) => {
      Object.assign(janela.style, {
        left: `${j.left}px`,
        top: `${j.top}px`,
        width: `${j.width}px`,
      });
    };

    async function sequencia() {
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const largura = Math.min(1024, vw - 40);
      let m = medir() ?? {
        left: (vw - largura) / 2,
        top: 0,
        width: largura,
        height: 0,
      };
      posicionar(m);

      // Começa grande, centralizada, ocupando a tela (o que bater primeiro: 94% da largura ou
      // 90% da altura) e encolhe no pouso até o tamanho da janela do hero. Ela é montada no
      // tamanho do hero e só ampliada por `scale`: assim a barra (px fixos) e o desenho (cqw)
      // chegam no fim idênticos aos do hero.
      const altura = janela.offsetHeight;
      const s0 = Math.min((vw * INICIO.largura) / m.width, (vh * INICIO.altura) / altura);
      const y0 = (vh - altura * s0) / 2 - m.top;
      scale.set(s0 * 0.97);
      y.set(y0 + 14);

      animate(opacity, 1, { duration: seg(0.25), ease: EASE });
      animate(scale, s0, { duration: seg(0.25), ease: EASE });
      await anim(animate(y, y0, { duration: seg(0.25), ease: EASE }));
      for (let i = 1; i <= endereco.length && vivo; i++) {
        setDigitado(i);
        await espera(18);
      }
      if (!vivo) return;
      await espera(60);
      if (!vivo) return;
      setFase("planta");
      await espera(340);
      if (!vivo) return;
      setFase("site");
      await espera(300);
      if (!vivo) return;

      // O destino é medido de novo agora: a inclinação do hero depende da rolagem (o Motion só
      // a calcula depois de montar) e as fontes podem ter mudado a altura do título. Se a caixa
      // andou, a janela é reposicionada e o deslocamento compensado no mesmo quadro (invisível,
      // porque ainda não há inclinação).
      const novo = medir();
      if (!novo || novo.top > vh - 120) {
        await anim(animate(camada, { opacity: 0 }, { duration: seg(0.3) }));
        if (vivo) terminar();
        return;
      }
      x.set(x.get() + m.left - novo.left);
      y.set(y.get() + m.top - novo.top);
      m = novo;
      posicionar(m);

      const t = alvo!.style.transform;
      const rx = Number(/rotateX\((-?[\d.]+)deg\)/.exec(t)?.[1] ?? 0);
      const sc = Number(/scale\((-?[\d.]+)\)/.exec(t)?.[1] ?? 1);

      // Só agora a janela vira camada de composição: o navegador a rasteriza no tamanho grande
      // em que está, e o encolhimento sai nítido. Com `will-change` desde o início ela seria
      // rasterizada no tamanho do hero e ampliada (texto borrado na tela cheia).
      janela.style.willChange = "transform";
      setPousando(true);
      anim(
        animate(
          fundo,
          { opacity: 0 },
          { duration: seg(0.5), ease: "easeInOut" },
        ),
      );
      anim(animate(x, 0, POUSO));
      anim(animate(scale, sc, POUSO));
      anim(animate(rotateX, rx, POUSO));
      await anim(animate(y, 0, POUSO));
      if (vivo) terminar();
    }
    sequencia();

    return () => {
      vivo = false;
      controles.forEach((c) => c.stop());
      sair();
    };
  }, [endereco, x, y, scale, rotateX, opacity]);

  return (
    <div
      ref={camadaRef}
      className="intro fixed inset-0 z-[65]"
      aria-hidden="true"
    >
      <div ref={fundoRef} className="bg-hero absolute inset-0 bg-bg" />
      <motion.div
        ref={janelaRef}
        data-intro-window
        className="absolute"
        style={{ x, y, scale, rotateX, opacity, transformOrigin: "50% 0%" }}
      >
        <BrowserWindow
          address={
            <AnimatePresence mode="wait" initial={false}>
              {pousando ? (
                <motion.span
                  key="destino"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: seg(0.18) }}
                >
                  {destino.address}
                </motion.span>
              ) : (
                <motion.span
                  key="digitando"
                  className="flex items-center"
                  exit={{ opacity: 0 }}
                  transition={{ duration: seg(0.14) }}
                >
                  <span>{endereco.slice(0, digitado)}</span>
                  <span className="intro-caret ml-px inline-block h-[1.1em] w-px bg-accent" />
                </motion.span>
              )}
            </AnimatePresence>
          }
          bodyClassName="aspect-[16/10]"
        >
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ fontSize: "1.6cqw" }}
          >
            <motion.div
              className="absolute inset-0"
              style={GRADE}
              initial={false}
              animate={{ opacity: fase === "vazia" ? 0 : 1 }}
              transition={{ duration: seg(0.3) }}
            />
            {PLANTA.map((b, i) => (
              <motion.span
                key={i}
                className="absolute rounded-[0.2em] border border-accent/55 bg-accent/[0.06]"
                style={{
                  top: `${b.t}em`,
                  left: `${b.l}em`,
                  width: `${b.w}em`,
                  height: `${b.h}em`,
                }}
                initial={false}
                animate={
                  fase === "vazia"
                    ? { opacity: 0, scale: 0.92 }
                    : { opacity: 1, scale: 1 }
                }
                transition={{
                  duration: seg(0.22),
                  delay: fase === "planta" ? seg(i * 0.018) : 0,
                  ease: EASE,
                }}
              />
            ))}
          </div>
          {fase === "site" ? (
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: seg(0.28) }}
            >
              <MiniSite data={destino} />
            </motion.div>
          ) : null}
        </BrowserWindow>
      </motion.div>
    </div>
  );
}
