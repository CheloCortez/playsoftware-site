import { ecommerce as data } from "@/content/minisites/ecommerce";
import { Foto } from "./Foto";

/*
 * "Passo Livre": página de produto de uma loja de tênis de corrida. Fundo cinza-frio, tinta
 * quase preta, cobalto elétrico no palco do produto e volt (verde-limão) só como faísca. À
 * esquerda, a foto do tênis no palco, com o nome em contorno enorme por cima, ficha técnica,
 * galeria de ângulos e marcações de tecnologia. À direita, a coluna de compra: nota, preço,
 * cores, numeração e o botão.
 * Tudo em `em` para escalar como uma captura de tela.
 */

const d = data.details;

const INK = "#0b0d12";
const COBALT = "#2340ff";
const VOLT = "#d4ff3a";

// As quatro cores à venda (cabedal / detalhe). A primeira é a da foto.
const TONES = [
  { id: "branco", a: "#f4f5f2", b: "#9fc7b6" },
  { id: "grafite", a: "#3a3d44", b: "#f4f5f2" },
  { id: "areia", a: "#ddd0bb", b: "#8b6f4e" },
  { id: "cobalto", a: COBALT, b: VOLT },
] as const;

/** Ângulos da galeria: a mesma foto enquadrada em pontos diferentes, como um zoom. */
const VISTAS = [
  { pos: "50% 50%", zoom: 1 },
  { pos: "40% 30%", zoom: 2.2 },
  { pos: "62% 62%", zoom: 2.4 },
  { pos: "45% 80%", zoom: 2.6 },
] as const;

/** Marcações sobre a foto (em % do palco): ponto no tênis e altura da etiqueta. */
const CALLOUTS = [
  { x: 50, y: 76.5, labelY: 85 },
  { x: 29, y: 54, labelY: 24 },
] as const;

function Star() {
  return (
    <svg viewBox="0 0 20 20" className="size-[0.9em]">
      <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" fill="currentColor" />
    </svg>
  );
}

/** Ícones de traço da navegação e das vantagens. */
function Icon({ name, className }: { name: "search" | "user" | "bag" | "heart" | "truck" | "swap" | "bolt" | "arrow"; className?: string }) {
  const paths: Record<typeof name, string> = {
    search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM20 20l-4.6-4.6",
    user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5c1.4-3.6 4.2-5.3 7.5-5.3s6.1 1.7 7.5 5.3",
    bag: "M5 8h14l-1.2 12.2H6.2zM9 8V6.5a3 3 0 0 1 6 0V8",
    heart: "M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z",
    truck: "M3 6.5h11v10H3zM14 10h4l3 3.2v3.3h-7M7 19a1.8 1.8 0 1 0 0-3.6A1.8 1.8 0 0 0 7 19zM17.5 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z",
    swap: "M4 9h14l-3.5-3.5M20 15H6l3.5 3.5",
    bolt: "M13 3L5 13.5h6L10 21l8-10.5h-6z",
    arrow: "M5 12h14M13 6l6 6-6 6",
  };
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

/** Marca da Passo Livre: duas passadas inclinadas. */
function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={className}>
      <path d="M8 1h7L8 19H1z" fill={INK} />
      <path d="M19 1h8l-7 18h-8z" fill={COBALT} />
    </svg>
  );
}

const PERK_ICONS = ["truck", "swap", "bolt"] as const;

export function Ecommerce() {
  return (
    <div className="flex h-full flex-col bg-[#eceef2] font-sans text-[#0b0d12]">
      {/* Faixa de aviso. */}
      <div className="flex h-[1.9em] shrink-0 items-center justify-center gap-[1.4em] bg-[#0b0d12] font-mono text-[0.62em] text-white/80">
        <span className="flex items-center gap-[0.6em]">
          <span className="size-[0.55em] rounded-full bg-[#d4ff3a]" />
          {d.aviso}
        </span>
        <span className="size-[0.3em] rounded-full bg-white/30" />
        <span>{d.avisoExtra}</span>
      </div>

      {/* Navegação. */}
      <div className="flex h-[3.6em] shrink-0 items-center justify-between px-[2em]">
        <span className="flex items-center gap-[0.45em]">
          <Mark className="h-[1.05em] w-auto" />
          <span className="text-[1.08em] font-black italic uppercase tracking-[-0.04em]">{data.brandName}</span>
        </span>
        <span className="flex gap-[1.7em] text-[0.74em] font-semibold">
          {d.menu.map((item, i) => (
            <span key={item} className={i === 1 ? "relative" : "text-[#0b0d12]/55"}>
              {item}
              {i === 1 ? <span className="absolute -bottom-[0.5em] left-0 h-[0.16em] w-full rounded-full bg-[#2340ff]" /> : null}
            </span>
          ))}
        </span>
        <span className="flex items-center gap-[1em]">
          <Icon name="search" className="size-[1.15em]" />
          <Icon name="user" className="size-[1.15em]" />
          <span className="relative">
            <Icon name="bag" className="size-[1.15em]" />
            <span className="absolute -right-[0.55em] -top-[0.45em] flex size-[1.05em] items-center justify-center rounded-full bg-[#2340ff] text-[0.6em] font-bold text-white">
              {d.sacola}
            </span>
          </span>
        </span>
      </div>

      {/* Produto. */}
      <div className="grid min-h-0 flex-1 grid-cols-[1.32fr_1fr] gap-[1.8em] px-[2em] pb-[1.7em]">
        {/* Palco. */}
        <div className="relative overflow-hidden rounded-[1.3em] bg-[#2f3236] text-white">
          <Foto src={d.palco.foto} position="50% 55%" eager />
          {/* Escurece topo e base para a ficha e a galeria lerem bem sobre a foto. */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_13_18/0.55),transparent_24%,transparent_72%,rgb(11_13_18/0.6))]" />
          {/* Nome em contorno, gigante, sobre a foto. */}
          <span className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 select-none text-[11em] font-black italic leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:0.012em_rgb(255_255_255/0.28)]">
            {d.palco.fundo}
          </span>

          {/* Topo do palco: selo e ficha técnica. */}
          <div className="absolute left-[1.3em] top-[1.2em] flex items-center gap-[0.5em]">
            <span className="rounded-full bg-[#d4ff3a] px-[0.75em] py-[0.3em] text-[0.66em] font-extrabold uppercase tracking-[0.02em] text-[#0b0d12]">
              {d.palco.selo}
            </span>
            <span className="font-mono text-[0.62em] text-white/75">{d.palco.categoria}</span>
          </div>
          <div className="absolute right-[1.3em] top-[1.1em] flex gap-[1.1em] text-right">
            {d.palco.ficha.map((item) => (
              <span key={item.rotulo} className="flex flex-col">
                <span className="font-mono text-[0.52em] uppercase tracking-[0.08em] text-white/55">{item.rotulo}</span>
                <span className="text-[0.92em] font-extrabold tracking-[-0.02em]">{item.valor}</span>
              </span>
            ))}
          </div>

          {/* Marcações: malha (cabedal) e espuma (entressola). */}
          {CALLOUTS.map((c, i) => (
            <span key={c.x}>
              <span
                className="absolute w-[0.1em] -translate-x-1/2 bg-white/80"
                style={{ left: `${c.x}%`, top: `${Math.min(c.y, c.labelY)}%`, height: `${Math.abs(c.y - c.labelY)}%` }}
              />
              <span
                className="absolute size-[0.75em] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.18em] border-white bg-[#d4ff3a] shadow-[0_0_0_0.35em_rgb(255_255_255/0.18)]"
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
              />
              <span
                className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-[0.4em] whitespace-nowrap rounded-full bg-white px-[0.75em] py-[0.35em] text-[0.6em] font-bold text-[#0b0d12] shadow-[0_0.5em_1.2em_-0.4em_rgb(0_0_0/0.5)]"
                style={{ left: `${c.x}%`, top: `${c.labelY}%` }}
              >
                <span className="size-[0.55em] rounded-full bg-[#2340ff]" />
                {d.palco.destaques[i]}
              </span>
            </span>
          ))}

          {/* Rodapé do palco: miniaturas das cores e contador. */}
          <div className="absolute inset-x-[1.3em] bottom-[1.1em] flex items-end justify-between">
            <span className="flex gap-[0.45em]">
              {VISTAS.map((v, i) => (
                <span
                  key={v.pos}
                  className={`relative h-[2.4em] w-[3.1em] overflow-hidden rounded-[0.55em] bg-[#2f3236] ${i === 0 ? "ring-[0.14em] ring-[#d4ff3a]" : "opacity-75 ring-1 ring-white/25"}`}
                >
                  <span className="absolute inset-0" style={{ transform: `scale(${v.zoom})`, transformOrigin: v.pos }}>
                    <Foto src={d.palco.foto} position={v.pos} />
                  </span>
                </span>
              ))}
            </span>
            <span className="flex items-center gap-[0.7em]">
              <span className="font-mono text-[0.6em] text-white/70">{d.palco.contador}</span>
              <span className="flex size-[1.9em] items-center justify-center rounded-full bg-white text-[#0b0d12]">
                <Icon name="arrow" className="size-[0.95em]" />
              </span>
            </span>
          </div>
        </div>

        {/* Coluna de compra. */}
        <div className="flex min-h-0 flex-col justify-between pt-[0.2em]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.6em] text-[#0b0d12]/55">{d.caminho}</span>
            <span className="flex items-center gap-[0.35em] text-[0.7em]">
              <span className="flex gap-[0.08em] text-[#0b0d12]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} />
                ))}
              </span>
              <span className="font-bold">{d.nota}</span>
              <span className="text-[#0b0d12]/50">({d.avaliacoes})</span>
            </span>
          </div>

          <div>
            <p className="max-w-[4.4em] text-[3.05em] font-black leading-[0.88] tracking-[-0.05em]">{data.headline}</p>
            <p className="mt-[0.7em] text-[0.8em] text-[#0b0d12]/60">{d.chamada}</p>
          </div>

          <div>
            <div className="flex items-baseline gap-[0.6em]">
              <span className="text-[1.75em] font-extrabold tracking-[-0.035em] tabular-nums">{d.preco}</span>
              <span className="text-[0.78em] text-[#0b0d12]/40 line-through tabular-nums">{d.precoAntigo}</span>
              <span className="rounded-full bg-[#d4ff3a] px-[0.55em] py-[0.15em] text-[0.62em] font-extrabold">{d.desconto}</span>
            </div>
            <p className="mt-[0.2em] text-[0.68em] text-[#0b0d12]/55">{d.parcelas}</p>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[0.68em]">
              <span className="mr-[0.3em] text-[#0b0d12]/50">{d.cor.rotulo}</span>
              <span className="font-bold">{d.cor.nome}</span>
            </span>
            <span className="flex gap-[0.45em]">
              {TONES.map((t, i) => (
                <span
                  key={t.id}
                  className={`size-[1.45em] rounded-full p-[0.16em] ${i === 0 ? "ring-[0.12em] ring-[#0b0d12]" : ""}`}
                >
                  <span
                    className="block size-full rounded-full ring-1 ring-[#0b0d12]/12 ring-inset"
                    style={{ background: `linear-gradient(135deg, ${t.a} 50%, ${t.b} 50%)` }}
                  />
                </span>
              ))}
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between text-[0.68em]">
              <span className="font-bold">{d.tamanho.rotulo}</span>
              <span className="text-[#0b0d12]/55 underline decoration-[#0b0d12]/25 underline-offset-[0.25em]">{d.tamanho.guia}</span>
            </div>
            <div className="mt-[0.5em] grid grid-cols-6 gap-[0.35em]">
              {data.items.map((size) => {
                const chosen = size === d.tamanho.escolhido;
                const out = size === d.tamanho.esgotado;
                return (
                  <span
                    key={size}
                    className={`relative overflow-hidden rounded-[0.5em] py-[0.55em] text-center text-[0.78em] font-bold tabular-nums ${
                      chosen
                        ? "bg-[#0b0d12] text-white"
                        : out
                          ? "bg-transparent text-[#0b0d12]/30 ring-1 ring-[#0b0d12]/10 ring-inset"
                          : "bg-white text-[#0b0d12] ring-1 ring-[#0b0d12]/8 ring-inset"
                    }`}
                  >
                    {size}
                    {out ? <span className="absolute left-[-10%] top-1/2 h-px w-[120%] -rotate-[28deg] bg-[#0b0d12]/20" /> : null}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="flex gap-[0.5em]">
            <span className="flex flex-1 items-center justify-between rounded-full bg-[#2340ff] py-[0.85em] pl-[1.3em] pr-[0.45em] text-white shadow-[0_0.8em_1.6em_-0.8em_rgb(35_64_255/0.8)]">
              <span className="text-[0.82em] font-bold">{data.action}</span>
              <span className="-my-[0.5em] flex size-[2em] items-center justify-center rounded-full bg-[#d4ff3a] text-[#0b0d12]">
                <Icon name="bag" className="size-[1em]" />
              </span>
            </span>
            <span className="flex aspect-square items-center justify-center rounded-full bg-white px-[0.9em] ring-1 ring-[#0b0d12]/8 ring-inset">
              <Icon name="heart" className="size-[1.1em]" />
            </span>
          </div>

          <div className="flex justify-between border-t border-[#0b0d12]/10 pt-[0.7em]">
            {d.vantagens.map((perk, i) => (
              <span key={perk} className="flex items-center gap-[0.4em] text-[0.62em] font-semibold text-[#0b0d12]/70">
                <Icon name={PERK_ICONS[i] ?? "bolt"} className="size-[1.35em] text-[#2340ff]" />
                {perk}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
