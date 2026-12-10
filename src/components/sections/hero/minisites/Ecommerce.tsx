import { ecommerce as data } from "@/content/minisites/ecommerce";
import { useSvgId } from "./svgId";

/*
 * "Passo Livre": página de produto de uma loja de tênis de corrida. Fundo cinza-frio, tinta
 * quase preta, cobalto elétrico no palco do produto e volt (verde-limão) só como faísca. À
 * esquerda, o tênis gigante e inclinado sobre o palco, com o nome em contorno enorme atrás,
 * ficha técnica, miniaturas das cores e marcações de tecnologia. À direita, a coluna de compra:
 * nota, preço, cores, numeração e o botão. O tênis é um SVG desenhado à mão (perfil lateral).
 * Tudo em `em` para escalar como uma captura de tela.
 */

const d = data.details;

const INK = "#0b0d12";
const COBALT = "#2340ff";
const VOLT = "#d4ff3a";

/** Paleta de uma cor do tênis. */
type Tone = {
  upper: string;
  upperDark: string;
  heel: string;
  stripeA: string;
  stripeB: string;
  tongue: string;
  lace: string;
  mid: string;
  midShade: string;
  plate: string;
  sole: string;
  /** Pontinhos da malha (escuros no cabedal claro, claros no escuro). */
  mesh: string;
};

// As quatro cores à venda. A primeira é a que está no palco.
const TONES: readonly { id: string; swatch: string; tone: Tone }[] = [
  {
    id: "volt",
    swatch: COBALT,
    tone: {
      upper: VOLT,
      upperDark: "#9fc90c",
      heel: INK,
      stripeA: COBALT,
      stripeB: "#ffffff",
      tongue: "#161922",
      lace: "#ffffff",
      mid: "#ffffff",
      midShade: "#d9dee8",
      plate: COBALT,
      sole: INK,
      mesh: "#3d4a00",
    },
  },
  {
    id: "gelo",
    swatch: COBALT,
    tone: {
      upper: "#f3f4f7",
      upperDark: "#c6ccd6",
      heel: INK,
      stripeA: COBALT,
      stripeB: INK,
      tongue: "#1b1e26",
      lace: "#ffffff",
      mid: "#ffffff",
      midShade: "#dde1e8",
      plate: VOLT,
      sole: "#2a2e38",
      mesh: "#5b6372",
    },
  },
  {
    id: "coral",
    swatch: "#1b1e26",
    tone: {
      upper: "#ff6a48",
      upperDark: "#d4441f",
      heel: "#1b1e26",
      stripeA: "#ffffff",
      stripeB: "#1b1e26",
      tongue: "#1b1e26",
      lace: "#ffffff",
      mid: "#fff6ef",
      midShade: "#ecd9cc",
      plate: "#1b1e26",
      sole: "#1b1e26",
      mesh: "#6e1a05",
    },
  },
  {
    id: "noturno",
    swatch: VOLT,
    tone: {
      upper: "#222632",
      upperDark: "#0b0d12",
      heel: "#3a3f4c",
      stripeA: VOLT,
      stripeB: COBALT,
      tongue: "#3a3f4c",
      lace: VOLT,
      mid: "#2e323d",
      midShade: "#1c1f27",
      plate: VOLT,
      sole: INK,
      mesh: "#ffffff",
    },
  },
];

// Contornos do tênis, perfil lateral com a ponta para a direita (viewBox 400×190).
const UPPER =
  "M46 108 C38 88 40 62 58 50 C66 45 76 44 86 48 C100 54 112 60 124 58 C134 56 140 48 146 40 L166 42 C196 46 238 60 282 82 C316 96 350 103 372 112 C387 118 388 129 378 131 C330 137 250 138 200 134 C140 128 90 118 46 108 Z";
const TONGUE = "M132 58 C136 42 146 30 160 28 C168 27 172 32 169 38 C166 44 165 48 166 50 L146 56 Z";
const COLLAR =
  "M58 50 C66 45 76 44 86 48 C100 54 112 60 124 58 C134 56 140 48 146 40 L149 47 C141 59 133 65 122 67 C108 67 96 61 86 57 C76 53 67 55 61 59 Z";
const HEEL = "M46 108 C38 88 40 62 58 50 L64 52 C88 58 102 78 100 94 C99 103 106 109 120 114 C94 113 66 111 46 108 Z";
const TOE = "M330 100 C352 106 364 110 372 114 C386 120 388 129 378 131 C362 133 342 134 322 134 C318 122 322 110 330 100 Z";
const EYESTAY = "M146 40 L166 42 C196 46 238 60 282 82 C289 86 287 93 278 92 C236 74 198 60 160 57 L144 55 Z";
const STRIPE_A = "M60 97 C110 99 172 106 254 125 C172 114 112 110 58 107 Z";
const STRIPE_B = "M62 83 C110 85 162 90 226 105 C160 96 110 93 61 91 Z";
const MIDSOLE =
  "M44 104 C33 118 32 146 54 158 C120 166 250 168 318 164 C350 161 372 150 386 134 C390 128 386 124 378 126 C330 134 250 136 200 132 C140 126 90 116 44 104 Z";
const OUTSOLE =
  "M54 158 C120 166 250 168 318 164 C350 161 372 150 386 134 L391 138 C378 156 354 170 320 173 C250 178 120 176 54 168 C46 166 46 160 54 158 Z";
// Pontos ao longo da garganta do cadarço.
const LACES: readonly [number, number, number][] = [
  [176, 44, 1],
  [196, 48, 2],
  [216, 54, 3],
  [236, 62, 4],
  [256, 71, 5],
];

/** O tênis "Corrida Leve 3" em SVG: cabedal em malha, entressola de espuma, placa e solado. */
function Sneaker({ uid, tone, className }: { uid: string; tone: Tone; className?: string }) {
  const id = (name: string) => `passo-${uid}-${name}`;
  return (
    <svg viewBox="0 0 400 190" className={className}>
      <defs>
        <linearGradient id={id("up")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tone.upper} />
          <stop offset="1" stopColor={tone.upperDark} />
        </linearGradient>
        <linearGradient id={id("mid")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={tone.mid} />
          <stop offset="1" stopColor={tone.midShade} />
        </linearGradient>
        <radialGradient id={id("shine")} cx="0.35" cy="0.15" r="0.6">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <pattern id={id("mesh")} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="0.85" fill={tone.mesh} fillOpacity="0.22" />
        </pattern>
        {/* Textura da espuma: bolhas irregulares. */}
        <pattern id={id("foam")} width="14" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.1" fill={tone.midShade} />
          <circle cx="10" cy="2" r="0.7" fill={tone.midShade} />
          <circle cx="7" cy="7" r="1.3" fill={tone.midShade} />
          <circle cx="12.5" cy="8" r="0.6" fill={tone.midShade} />
        </pattern>
      </defs>

      {/* Alça do calcanhar e língua, atrás do cabedal. */}
      <g transform="rotate(-14 54 44)">
        <rect x="47" y="32" width="12" height="24" rx="5" fill={tone.heel} />
        <rect x="50.5" y="36" width="5" height="8" rx="2.5" fill={tone.upper} />
      </g>
      <path d={TONGUE} fill={tone.tongue} />
      <path d="M152 35 C156 31 161 30 166 31" stroke={tone.upper} strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Cabedal: cor, malha e brilho. */}
      <path d={UPPER} fill={`url(#${id("up")})`} />
      <path d={UPPER} fill={`url(#${id("mesh")})`} />
      <path d={UPPER} fill={`url(#${id("shine")})`} />
      <path d={COLLAR} fill={tone.tongue} />
      <path d={TOE} fill={tone.upperDark} fillOpacity="0.45" />
      <path d={STRIPE_B} fill={tone.stripeB} />
      <path d={STRIPE_A} fill={tone.stripeA} />
      <path d={HEEL} fill={tone.heel} />
      {/* Marca no calcanhar: duas barras inclinadas. */}
      <path d="M52 78 L58 70 L62 70 L56 78 Z M60 78 L66 70 L70 70 L64 78 Z" fill={tone.upper} />
      <path d={EYESTAY} fill={tone.tongue} fillOpacity="0.9" />
      {/* Costura do cabedal. */}
      <path
        d="M112 112 C160 120 240 128 330 128"
        stroke={tone.upper === VOLT ? INK : "#ffffff"}
        strokeOpacity="0.18"
        strokeWidth="1"
        strokeDasharray="3 3"
        fill="none"
      />

      {/* Costura da gáspea e furinhos de ventilação no bico. */}
      <path d="M284 90 C292 104 297 118 302 133" stroke={tone.upperDark} strokeWidth="1.6" fill="none" />
      {[
        [318, 112],
        [330, 114],
        [342, 116],
        [324, 121],
        [336, 123],
        [348, 124],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill={tone.upperDark} />
      ))}

      {/* Cadarço: ilhoses, passadas e a laçada solta. */}
      {LACES.map(([x, y, k]) => (
        <g key={x}>
          <circle cx={x - k} cy={y + 11} r="1.7" fill="#ffffff" fillOpacity="0.5" />
          <line x1={x - k - 1} y1={y + 9} x2={x + 4} y2={y - 1} stroke={tone.lace} strokeWidth="4.2" strokeLinecap="round" />
        </g>
      ))}

      {/* Entressola de espuma, placa de propulsão e solado. */}
      <path d={MIDSOLE} fill={`url(#${id("mid")})`} />
      <path d="M44 104 C90 116 140 126 200 132 C250 136 330 134 378 126" stroke={INK} strokeOpacity="0.22" strokeWidth="1.4" fill="none" />
      <path d={MIDSOLE} fill={`url(#${id("foam")})`} opacity="0.55" />
      <path d="M68 132 C150 143 262 146 352 138" stroke={tone.plate} strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M58 146 C130 156 250 158 336 150" stroke={tone.midShade} strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d={OUTSOLE} fill={tone.sole} />
      {/* Cravos do solado. */}
      {[80, 110, 140, 170, 200, 230, 260, 290, 320].map((x) => (
        <rect key={x} x={x} y={x > 300 ? 167 : 170} width="12" height="2.4" rx="1.2" fill="#ffffff" fillOpacity="0.12" />
      ))}
      {/* Contorno do topo do colarinho, um fio de luz. */}
      <path d="M58 50 C66 45 76 44 86 48 C100 54 112 60 124 58" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

/** Estrela cheia da nota. */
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

/** Inclinação do tênis no palco, em graus (negativo = bico para cima). */
const ANGLE = -11;

/**
 * Marcações sobre o tênis: o ponto é dado em coordenadas do SVG (400×190) e convertido para % do
 * bloco já com a rotação aplicada, assim a etiqueta fica de pé enquanto o tênis está inclinado.
 * `labelY` é a altura da etiqueta, em % do bloco.
 */
const CALLOUTS = [
  { at: [86, 142], labelY: 104 },
  { at: [326, 112], labelY: 4 },
].map(({ at: [x, y], labelY }) => {
  const r = (ANGLE * Math.PI) / 180;
  const dx = x - 200;
  const dy = y - 95;
  const rx = 200 + dx * Math.cos(r) - dy * Math.sin(r);
  const ry = 95 + dx * Math.sin(r) + dy * Math.cos(r);
  return { x: (rx / 400) * 100, y: (ry / 190) * 100, labelY };
});

const PERK_ICONS = ["truck", "swap", "bolt"] as const;

export function Ecommerce() {
  const sid = useSvgId();
  const main = TONES[0];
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
        <div className="relative overflow-hidden rounded-[1.3em] bg-[radial-gradient(ellipse_at_58%_42%,#4a64ff_0%,#2340ff_45%,#1529c4_100%)] text-white">
          {/* Nome em contorno, gigante, atrás do tênis. */}
          <span className="absolute left-1/2 top-[37%] -translate-x-1/2 -translate-y-1/2 select-none text-[11em] font-black italic leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:0.012em_rgb(255_255_255/0.4)]">
            {d.palco.fundo}
          </span>
          {/* Faixas de velocidade. */}
          <span className="absolute -left-[10%] top-[70%] h-[0.18em] w-[60%] -rotate-[9deg] bg-white/15" />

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

          {/* Tênis + sombra + marcações, num bloco de proporção fixa (as marcações ficam presas a ele). */}
          <div className="absolute left-[49%] top-[52%] aspect-[400/190] w-[98%] -translate-x-1/2 -translate-y-1/2">
            <span className="absolute bottom-[-4%] left-[12%] h-[16%] w-[74%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(6_12_70/0.6),rgb(6_12_70/0)_100%)] motion-safe:animate-[passo-sombra_5s_ease-in-out_infinite]" />
            <div className="absolute inset-0 motion-safe:animate-[passo-flutua_5s_ease-in-out_infinite]">
              <div className="absolute inset-0" style={{ transform: `rotate(${ANGLE}deg)` }}>
                <Sneaker uid={sid(main.id)} tone={main.tone} className="absolute inset-0 size-full" />
              </div>
              {/* Marcações: espuma (calcanhar) e malha (bico). */}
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
            </div>
          </div>

          {/* Rodapé do palco: miniaturas das cores e contador. */}
          <div className="absolute inset-x-[1.3em] bottom-[1.1em] flex items-end justify-between">
            <span className="flex gap-[0.45em]">
              {TONES.map((t, i) => (
                <span
                  key={t.id}
                  className={`flex h-[2.4em] w-[3.1em] items-center justify-center rounded-[0.55em] ${i === 0 ? "bg-white ring-[0.14em] ring-[#d4ff3a]" : "bg-white/14"}`}
                >
                  <Sneaker uid={sid(`mini-${t.id}`)} tone={t.tone} className="w-[88%] -rotate-[8deg]" />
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
                    style={{ background: `linear-gradient(135deg, ${t.tone.upper} 50%, ${t.swatch} 50%)` }}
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
