import { useSvgId } from "./svgId";
import { institucional as data } from "@/content/minisites/institucional";

/*
 * Site institucional de uma padaria de bairro (marca fictícia "Dona Rosa").
 * Direção: editorial e artesanal — serifa grande com itálico em destaque, arco cor-de-rosa
 * (a "Rosa" da marca) emoldurando uma cena de pães desenhada em SVG, selo redondo girando,
 * faixa corrida com o cardápio e cartões de produto com preço. Tudo em `em` para escalar
 * como uma captura de tela. Os gradientes ficam num único <defs> e são reaproveitados.
 */

const SERIF = "font-[ui-serif,Georgia,'Times_New_Roman',serif]";

const C = {
  creme: "#f6eddd",
  cacau: "#2b1a12",
  rosa: "#e7ad9c",
  telha: "#b5452a",
};

/** Gradientes compartilhados pelas ilustrações (prefixo "dr-" para não colidir com os outros mini-sites). */
function Defs() {
  const sid = useSvgId();
  return (
    <svg className="absolute size-0" aria-hidden="true">
      <defs>
        <radialGradient id={sid("dr-casca")} cx="0.42" cy="0.28" r="0.82">
          <stop offset="0" stopColor="#f6cd85" />
          <stop offset="0.32" stopColor="#e29a4f" />
          <stop offset="0.66" stopColor="#b5652a" />
          <stop offset="1" stopColor="#6c3214" />
        </radialGradient>
        <radialGradient id={sid("dr-farinha")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="0.85" />
          <stop offset="0.6" stopColor="#fffaf0" stopOpacity="0.35" />
          <stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={sid("dr-base")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#3a1608" stopOpacity="0" />
          <stop offset="1" stopColor="#3a1608" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={sid("dr-folhado")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7c573" />
          <stop offset="0.5" stopColor="#dc8a35" />
          <stop offset="1" stopColor="#97461a" />
        </linearGradient>
        <linearGradient id={sid("dr-baguete")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1bf72" />
          <stop offset="0.45" stopColor="#d3873e" />
          <stop offset="1" stopColor="#8b4519" />
        </linearGradient>
        <radialGradient id={sid("dr-queijo")} cx="0.4" cy="0.32" r="0.75">
          <stop offset="0" stopColor="#fbe3a2" />
          <stop offset="0.5" stopColor="#e7ac55" />
          <stop offset="1" stopColor="#a9611f" />
        </radialGradient>
        <linearGradient id={sid("dr-tabua")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a26a" />
          <stop offset="1" stopColor="#9a6236" />
        </linearGradient>
        <linearGradient id={sid("dr-fuba")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3c96b" />
          <stop offset="0.6" stopColor="#d99a3c" />
          <stop offset="1" stopColor="#9c5a1e" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ---------- Ilustrações (fragmentos <g>, cada uma posicionada pelo viewBox de quem usa) ---------- */

/** Pão de fermentação natural: casca dourada, orelha aberta, farinha e cortes em folha. */
function Boule() {
  const sid = useSvgId();
  const folhas = [
    [86, 152, -8],
    [108, 159, -2],
    [131, 159, 4],
    [153, 152, 10],
  ];
  const bolhas = [
    [70, 140],
    [178, 142],
    [160, 168],
    [92, 170],
    [126, 172],
    [186, 158],
  ];
  return (
    <g>
      <path
        d="M58 160 C 54 110, 88 78, 125 78 C 164 78, 196 110, 192 160 C 191 176, 168 184, 125 184 C 82 184, 59 176, 58 160 Z"
        fill={`url(#${sid("dr-casca")})`}
      />
      <ellipse cx="116" cy="100" rx="50" ry="17" fill={`url(#${sid("dr-farinha")})`} />
      {/* Orelha: o corte principal que abre no forno e mostra o miolo. */}
      <path d="M72 128 C 94 96, 152 92, 184 120 C 150 107, 104 110, 72 128 Z" fill="#f6dba3" />
      <path d="M76 126 C 100 108, 146 104, 178 117" stroke="#e7b874" strokeWidth="2" fill="none" />
      <path d="M72 128 C 94 96, 152 92, 184 120" stroke="#6e3313" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M84 117 C 104 101, 142 97, 168 107" stroke="#fff1d2" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.8" />
      {folhas.map(([x, y, r]) => (
        <path
          key={`${x}`}
          d="M0 0 q9 -6.5 19 -1 q-9 6.5 -19 1z"
          transform={`translate(${x} ${y}) rotate(${r})`}
          fill="#efc483"
          stroke="#7d3c16"
          strokeWidth="0.9"
        />
      ))}
      {bolhas.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" fill="#5a250c" opacity="0.4" />
      ))}
      <path
        d="M58 160 C 54 110, 88 78, 125 78 C 164 78, 196 110, 192 160 C 191 176, 168 184, 125 184 C 82 184, 59 176, 58 160 Z"
        fill={`url(#${sid("dr-base")})`}
      />
    </g>
  );
}

/** Croissant em cinco gomos, com linhas de massa folhada e brilho de manteiga. Caixa ~0..200 x 30..100. */
function Croissant() {
  const sid = useSvgId();
  const traco = { stroke: "#7d3a12", strokeWidth: 1.3, strokeOpacity: 0.55 };
  return (
    <g>
      <ellipse cx="30" cy="84" rx="25" ry="12" transform="rotate(-38 30 84)" fill={`url(#${sid("dr-folhado")})`} {...traco} />
      <ellipse cx="170" cy="84" rx="25" ry="12" transform="rotate(38 170 84)" fill={`url(#${sid("dr-folhado")})`} {...traco} />
      <ellipse cx="62" cy="66" rx="31" ry="23" transform="rotate(-24 62 66)" fill={`url(#${sid("dr-folhado")})`} {...traco} />
      <ellipse cx="138" cy="66" rx="31" ry="23" transform="rotate(24 138 66)" fill={`url(#${sid("dr-folhado")})`} {...traco} />
      <ellipse cx="100" cy="60" rx="36" ry="27" fill={`url(#${sid("dr-folhado")})`} {...traco} />
      <path d="M72 50 Q100 38 128 50" stroke="#8a4317" strokeWidth="1.6" fill="none" opacity="0.5" />
      <path d="M68 66 Q100 54 132 66" stroke="#8a4317" strokeWidth="1.6" fill="none" opacity="0.5" />
      <path d="M44 62 Q58 52 76 58" stroke="#8a4317" strokeWidth="1.3" fill="none" opacity="0.45" />
      <path d="M124 58 Q142 52 156 62" stroke="#8a4317" strokeWidth="1.3" fill="none" opacity="0.45" />
      <ellipse cx="90" cy="40" rx="13" ry="5" fill="#fff6dc" opacity="0.45" />
      <ellipse cx="54" cy="56" rx="7" ry="3" transform="rotate(-24 54 56)" fill="#fff6dc" opacity="0.35" />
    </g>
  );
}

/** Baguete inclinada com cortes diagonais. */
function Baguete() {
  const sid = useSvgId();
  const cortes = [70, 108, 146, 184, 222];
  return (
    <g transform="rotate(-24 140 110)">
      <rect x="34" y="92" width="226" height="38" rx="19" fill={`url(#${sid("dr-baguete")})`} />
      {cortes.map((x) => (
        <g key={x} transform={`translate(${x} 104) rotate(-18)`}>
          <ellipse cx="0" cy="0" rx="15" ry="4.2" fill="#f3d394" />
          <path d="M-15 0 Q0 -6 15 0" stroke="#7a3a15" strokeWidth="1.4" fill="none" />
        </g>
      ))}
      <rect x="40" y="94" width="214" height="7" rx="3.5" fill="#fff2d6" opacity="0.28" />
    </g>
  );
}

/** Pão de queijo: bolinha dourada com rachaduras. */
function PaoDeQueijo({ x, y, r }: { x: number; y: number; r: number }) {
  const sid = useSvgId();
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`url(#${sid("dr-queijo")})`} />
      <path
        d={`M${x - r * 0.45} ${y - r * 0.35} q${r * 0.3} ${r * 0.15} ${r * 0.55} -${r * 0.1}`}
        stroke="#fff3cf"
        strokeWidth="1.1"
        fill="none"
        opacity="0.8"
      />
      <path d={`M${x + r * 0.05} ${y - r * 0.55} l${r * 0.25} ${r * 0.22}`} stroke="#b06a28" strokeWidth="1" opacity="0.6" />
    </g>
  );
}

/** Ramo de trigo: haste e grãos alternados. */
function Trigo({ x, y, angulo, tamanho }: { x: number; y: number; angulo: number; tamanho: number }) {
  const graos = Array.from({ length: 7 }, (_, i) => i);
  return (
    <g transform={`translate(${x} ${y}) rotate(${angulo}) scale(${tamanho})`}>
      <path d="M0 0 L0 -96" stroke="#c99a52" strokeWidth="1.6" />
      {graos.map((i) => (
        <g key={i}>
          <ellipse cx="-4" cy={-60 - i * 6} rx="2.6" ry="6" transform={`rotate(-28 -4 ${-60 - i * 6})`} fill="#e9c27a" />
          <ellipse cx="4" cy={-63 - i * 6} rx="2.6" ry="6" transform={`rotate(28 4 ${-63 - i * 6})`} fill="#ddb064" />
        </g>
      ))}
      <ellipse cx="0" cy="-106" rx="2.4" ry="6" fill="#e9c27a" />
    </g>
  );
}

/** Sonho cortado ao meio, recheado de creme e polvilhado de açúcar. Caixa 0..100 x 0..80. */
function Sonho() {
  const sid = useSvgId();
  const acucar = [
    [30, 22], [42, 18], [55, 17], [66, 21], [76, 27], [24, 30], [36, 28], [50, 25], [62, 29], [72, 34],
    [46, 33], [58, 36], [30, 37], [20, 38], [80, 38], [40, 22], [68, 15],
  ];
  return (
    <g>
      <path d="M12 50 Q12 74 50 74 Q88 74 88 50 Z" fill={`url(#${sid("dr-casca")})`} />
      <path
        d="M9 48 Q18 40 27 47 Q36 38 46 46 Q55 37 64 46 Q73 38 82 46 Q88 42 91 48 Q91 55 50 55 Q9 55 9 48 Z"
        fill="#f9df86"
        stroke="#e3b44c"
        strokeWidth="1"
      />
      <path d="M14 44 Q15 13 50 11 Q85 13 86 44 Q70 40 50 42 Q30 40 14 44 Z" fill={`url(#${sid("dr-casca")})`} />
      {acucar.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="#fffaf0" opacity="0.92" />
      ))}
      <ellipse cx="38" cy="20" rx="12" ry="4" fill="#fffaf0" opacity="0.35" />
    </g>
  );
}

/** Bolo de fubá assado em forma com furo no meio, com ranhuras e açúcar de confeiteiro. Caixa 0..100 x 0..80. */
function Bolo() {
  const sid = useSvgId();
  const ranhuras = [24, 34, 44, 56, 66, 76];
  return (
    <g>
      <path d="M12 36 L16 62 Q50 76 84 62 L88 36 Z" fill={`url(#${sid("dr-fuba")})`} />
      {ranhuras.map((x) => (
        <path key={x} d={`M${x} 40 Q${x + (x - 50) * 0.08} 56 ${x + (x - 50) * 0.04} ${66 - Math.abs(x - 50) * 0.1}`} stroke="#9c5a1e" strokeWidth="1.2" fill="none" opacity="0.45" />
      ))}
      <ellipse cx="50" cy="36" rx="38" ry="12" fill="#f6d27c" />
      <ellipse cx="50" cy="36" rx="38" ry="12" fill={`url(#${sid("dr-farinha")})`} />
      <ellipse cx="50" cy="35" rx="9" ry="3.4" fill="#7a3f15" />
      <path d="M41 35 Q50 31 59 35" stroke="#f9e3a8" strokeWidth="1" fill="none" />
    </g>
  );
}

const ARTES = {
  boule: { view: "50 72 150 116", Arte: Boule, fundo: "#f0d2c4" },
  croissant: { view: "0 20 200 86", Arte: Croissant, fundo: "#f3dfb9" },
  sonho: { view: "0 4 100 76", Arte: Sonho, fundo: "#e9cdb8" },
  bolo: { view: "4 18 92 64", Arte: Bolo, fundo: "#efd9a6" },
} as const;

/** Estrela de seis pontas, usada como separador. */
function Estrela({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path
        d="M10 0 L12 7 L18.7 5 L13.5 10 L18.7 15 L12 13 L10 20 L8 13 L1.3 15 L6.5 10 L1.3 5 L8 7 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Institucional() {
  const sid = useSvgId();
  const d = data.details;
  return (
    <div className="relative flex h-full flex-col overflow-hidden" style={{ backgroundColor: C.creme, color: C.cacau }}>
      <Defs />

      {/* Faixa de recados no topo. */}
      <div className="flex h-[1.9em] shrink-0 items-center justify-center gap-[1.4em] font-mono" style={{ backgroundColor: C.cacau, color: C.creme }}>
        {d.topbar.map((recado, i) => (
          <span key={recado} className="flex items-center gap-[1.4em]">
            {i > 0 ? <Estrela className="size-[0.55em] text-[#e7ad9c]" /> : null}
            <span className="text-[0.58em] opacity-85">{recado}</span>
          </span>
        ))}
      </div>

      {/* Navegação: links à esquerda, logotipo no centro, sacola e encomenda à direita. */}
      <div className="grid shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-[#2b1a12]/10 px-[2.4em] py-[0.65em]">
        <nav className="flex gap-[1.5em]">
          {data.items.map((item, i) => (
            <span key={item} className={`text-[0.72em] font-medium ${i === 0 ? "underline decoration-[0.08em] underline-offset-[0.35em]" : "opacity-70"}`}>
              {item}
            </span>
          ))}
        </nav>
        <div className="flex flex-col items-center">
          <span className="flex items-center gap-[0.35em]">
            <span className="grid size-[1.9em] place-items-center rounded-full" style={{ backgroundColor: C.rosa }}>
              {/* Marca: um pão italiano com o corte, em silhueta. */}
              <svg viewBox="0 0 24 24" className="size-[1.25em]" aria-hidden="true">
                <path d="M3 16.5C3 11 7 7 12 7s9 4 9 9.5c0 1.2-.8 1.8-1.8 1.8H4.8C3.8 18.3 3 17.7 3 16.5Z" fill={C.cacau} />
                <path d="M7.5 12.6c2.6-2.2 6.4-2.2 9 0" stroke={C.rosa} strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
            </span>
            <span className={`${SERIF} text-[1.6em] font-semibold italic leading-none tracking-[-0.02em]`}>{data.brandName}</span>
          </span>
          <span className="mt-[0.4em] font-mono text-[0.46em] uppercase tracking-[0.28em] opacity-60">{d.kicker}</span>
        </div>
        <div className="flex items-center justify-end gap-[0.9em]">
          <span className="relative grid size-[2em] place-items-center rounded-full border border-[#2b1a12]/15">
            <svg viewBox="0 0 24 24" className="size-[1em]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
              <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
            </svg>
            <span className="absolute -right-[0.2em] -top-[0.2em] grid size-[1.1em] place-items-center rounded-full text-[0.6em] font-bold leading-none text-white" style={{ backgroundColor: C.telha }}>
              {d.cartCount}
            </span>
          </span>
          <span className="rounded-full px-[1.15em] py-[0.6em] text-[0.7em] font-semibold" style={{ backgroundColor: C.cacau, color: C.creme }}>
            {data.action}
          </span>
        </div>
      </div>

      {/* Hero: título editorial à esquerda, arco com a cena de pães à direita. */}
      <div className="grid h-[24em] shrink-0 grid-cols-[1.12fr_1fr] gap-[1.6em] px-[2.4em]">
        <div className="flex flex-col pt-[1.5em]">
          <span className="inline-flex items-center gap-[0.6em] self-start rounded-full border border-[#2b1a12]/12 bg-white/55 px-[0.9em] py-[0.45em]">
            <span className="relative flex size-[0.5em]">
              <span className="absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping" style={{ backgroundColor: C.telha }} />
              <span className="relative size-full rounded-full" style={{ backgroundColor: C.telha }} />
            </span>
            <span className="font-mono text-[0.58em]">{d.live}</span>
          </span>
          <h3 className={`${SERIF} mt-[0.4em] text-[4.5em] font-normal leading-[0.94] tracking-[-0.035em]`}>
            <span className="block">{d.title.lead}</span>
            <span className="block italic" style={{ color: C.telha }}>
              {d.title.emphasis}
            </span>
          </h3>
          <p className="mt-[1em] max-w-[25em] text-[0.86em] leading-[1.5] opacity-75">{d.intro}</p>
          <div className="mt-[1.2em] flex items-center gap-[1.3em]">
            <span className="flex items-center gap-[0.7em] rounded-full py-[0.35em] pl-[1.2em] pr-[0.35em] text-[0.78em] font-semibold text-white" style={{ backgroundColor: C.telha }}>
              {data.action}
              <span className="grid size-[1.9em] place-items-center rounded-full bg-white/20">
                <svg viewBox="0 0 16 16" className="size-[0.9em]" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </span>
            </span>
            <span className="text-[0.76em] font-semibold underline decoration-[#2b1a12]/30 decoration-[0.1em] underline-offset-[0.4em]">{d.secondary}</span>
          </div>
          <div className="mt-[1.4em] flex items-center gap-[0.8em]">
            <span className="flex">
              {d.rating.initials.map((ini, i) => (
                <span
                  key={ini}
                  className="-ml-[0.45em] grid size-[1.9em] place-items-center rounded-full border-[0.14em] first:ml-0"
                  style={{ borderColor: C.creme, backgroundColor: ["#e7ad9c", "#d9a35f", "#8e6b52"][i], color: i === 2 ? C.creme : C.cacau }}
                >
                  <span className="text-[0.5em] font-bold">{ini}</span>
                </span>
              ))}
            </span>
            <span className="flex flex-col gap-[0.25em]">
              <span className="flex items-center gap-[0.4em]">
                <span className="flex gap-[0.12em]" style={{ color: C.telha }}>
                  {[0, 1, 2, 3, 4].map((s) => (
                    <svg key={s} viewBox="0 0 20 20" className="size-[0.7em]" aria-hidden="true">
                      <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" fill="currentColor" />
                    </svg>
                  ))}
                </span>
                <span className="text-[0.7em] font-bold">{d.rating.score}</span>
              </span>
              <span className="text-[0.58em] opacity-60">{d.rating.label}</span>
            </span>
          </div>
        </div>

        <div className="relative">
          {/* Arco cor-de-rosa com filete interno, como uma vitrine de padaria antiga. */}
          <div
            className="absolute inset-x-[0.6em] bottom-0 top-[1.3em] overflow-hidden rounded-t-[999em]"
            style={{ background: "radial-gradient(90% 70% at 50% 18%, #f6cfc2 0%, #e7ad9c 45%, #d48b78 100%)" }}
          >
            {/* Raios de luz bem sutis saindo do pé do arco. */}
            <div
              className="absolute inset-0"
              style={{ background: "repeating-conic-gradient(from -90deg at 50% 100%, rgb(255 255 255 / 0.13) 0deg 4deg, transparent 4deg 12deg)" }}
            />
            <div className="absolute inset-x-[0.8em] bottom-[-1em] top-[0.8em] rounded-t-[999em] border-[0.1em] border-white/45" />
            <svg viewBox="0 0 280 220" className="absolute inset-x-0 bottom-0 w-full" aria-hidden="true">
              <Trigo x={60} y={196} angulo={-20} tamanho={1.15} />
              <Trigo x={78} y={196} angulo={-6} tamanho={1.25} />
              <Trigo x={226} y={196} angulo={16} tamanho={1.05} />
              {/* Tábua de madeira. */}
              <ellipse cx="140" cy="206" rx="132" ry="24" fill="#8a5631" />
              <ellipse cx="140" cy="201" rx="132" ry="22" fill={`url(#${sid("dr-tabua")})`} />
              <path d="M30 198 Q140 186 250 198" stroke="#c48a55" strokeWidth="1" fill="none" opacity="0.7" />
              <path d="M44 208 Q140 198 236 208" stroke="#b07745" strokeWidth="1" fill="none" opacity="0.6" />
              <Baguete />
              <ellipse cx="138" cy="190" rx="76" ry="7" fill="#3a1608" opacity="0.28" />
              <g transform="translate(14 8)">
                <Boule />
              </g>
              <ellipse cx="62" cy="208" rx="46" ry="5" fill="#3a1608" opacity="0.25" />
              <g transform="translate(6 152) rotate(-6) scale(0.58)">
                <Croissant />
              </g>
              <PaoDeQueijo x={150} y={204} r={12} />
              <PaoDeQueijo x={175} y={210} r={10} />
              <PaoDeQueijo x={128} y={212} r={9} />
              {/* Farinha espalhada pela tábua. */}
              {[
                [96, 204], [104, 208], [180, 198], [188, 203], [120, 212], [160, 210], [58, 186], [210, 190],
              ].map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="#fffaf0" opacity="0.8" />
              ))}
            </svg>
          </div>

          {/* Selo redondo com texto em volta. */}
          <div className="absolute left-[-0.8em] top-[3.2em] grid size-[6em] place-items-center rounded-full shadow-[0_0.6em_1.4em_-0.6em_rgb(43_26_18/0.6)]" style={{ backgroundColor: C.cacau, color: C.creme }}>
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full motion-safe:animate-[spin_28s_linear_infinite]" aria-hidden="true">
              <path id={sid("dr-selo")} d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" fill="none" />
              <text fill="currentColor" fontSize="8.4" fontFamily="ui-monospace, monospace" letterSpacing="0.5">
                <textPath href={`#${sid("dr-selo")}`} textLength="224" lengthAdjust="spacing">
                  {d.seal.toUpperCase()}
                </textPath>
              </text>
            </svg>
            <span className={`${SERIF} text-[1.7em] italic leading-none`} style={{ color: C.rosa }}>
              {d.sealCenter}
            </span>
          </div>

          {/* Etiqueta do pão do dia. */}
          <div className="absolute bottom-[1.6em] right-[-0.8em] w-[9.8em] rounded-[0.9em] bg-[#fffaf2] p-[0.8em] shadow-[0_1em_2em_-0.8em_rgb(43_26_18/0.55)]">
            <span className="font-mono text-[0.5em] uppercase tracking-[0.2em]" style={{ color: C.telha }}>
              {d.special.label}
            </span>
            <p className={`${SERIF} mt-[0.3em] text-[0.92em] leading-[1.15]`}>{d.special.name}</p>
            <div className="mt-[0.55em] flex items-end justify-between">
              <span className="flex items-baseline gap-[0.35em]">
                <span className={`${SERIF} text-[1.3em] font-semibold leading-none`}>{d.special.price}</span>
                <span className="text-[0.5em] opacity-55">{d.special.unit}</span>
              </span>
              <span className="grid size-[1.6em] place-items-center rounded-full text-[0.85em] leading-none" style={{ backgroundColor: C.cacau, color: C.creme }}>
                <svg viewBox="0 0 16 16" className="size-[0.75em]" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa corrida com o cardápio. */}
      <div className="shrink-0 overflow-hidden py-[0.6em]" style={{ backgroundColor: C.cacau, color: C.creme }}>
        <div className="flex w-max motion-safe:animate-[marquee_40s_linear_infinite]">
          {[0, 1].map((copia) => (
            <div key={copia} className="flex items-center">
              {d.marquee.map((item) => (
                <span key={item} className="flex items-center">
                  <span className={`${SERIF} px-[1em] text-[1.15em] italic leading-none`}>{item}</span>
                  <Estrela className="size-[0.7em] text-[#e7ad9c]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Produtos saindo do forno. */}
      <div className="grid shrink-0 grid-cols-4 gap-[0.9em] px-[2.4em] pt-[0.95em]">
        {d.products.map((p) => {
          const { view, Arte, fundo } = ARTES[p.art];
          return (
            <div key={p.name} className="flex items-center gap-[0.7em] rounded-[1em] border border-[#2b1a12]/8 bg-white/60 p-[0.45em] pr-[0.7em]">
              <span className="grid size-[4.2em] shrink-0 place-items-center rounded-[0.7em]" style={{ backgroundColor: fundo }}>
                <svg viewBox={view} className="w-[84%]" aria-hidden="true">
                  <Arte />
                </svg>
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-mono text-[0.48em] uppercase tracking-[0.14em]" style={{ color: C.telha }}>
                  {p.note}
                </span>
                <span className="mt-[0.3em] text-[0.68em] font-semibold leading-[1.15]">{p.name}</span>
                <span className="mt-[0.35em] flex items-center justify-between">
                  <span className={`${SERIF} text-[0.9em] font-semibold`}>{p.price}</span>
                  <span className="grid size-[1.3em] place-items-center rounded-full border border-[#2b1a12]/20">
                    <svg viewBox="0 0 16 16" className="size-[0.6em]" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                      <path d="M8 3v10M3 8h10" />
                    </svg>
                  </span>
                </span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
