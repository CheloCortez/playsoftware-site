import { delivery as data } from "@/content/minisites/delivery";
import { useSvgId } from "./svgId";

/*
 * Cardápio online de uma hamburgueria smash (marca fictícia "Brasa Burger"). Tudo em `em` sobre
 * a fonte de 1.6cqw do MiniSite, então escala como uma captura. Paleta própria de "brasa":
 * carvão, laranja de fogo, mostarda e creme. As ilustrações são SVG inline; os ids de gradiente
 * levam um prefixo por desenho para não colidirem entre si.
 */

const C = {
  char: "#140a06",
  mustard: "#ffc23a",
  cream: "#fff1e0",
};

/** Gerador pseudoaleatório só com inteiros: mesmo resultado no servidor e no navegador. */
function seq(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/* ---------- Ícones ---------- */

function Flame({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.6 1.5c.5 3.6 4.9 5.8 4.9 11.3a5.5 5.5 0 0 1-11 0c0-3 1.6-4.6 2.6-6.6.4 1.6 1.3 2.6 2.3 3.1-.6-2.7.2-5.6 1.2-7.8Z"
      />
      <path fill="#fff1e0" opacity="0.9" d="M12.2 11.2c1.6 1.6 2.8 2.8 2.8 4.6a3 3 0 0 1-6 0c0-1.4.8-2.2 1.6-3 .2.8.6 1.3 1.1 1.5-.2-1.2 0-2.2.5-3.1Z" />
    </svg>
  );
}

function Spark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z" />
    </svg>
  );
}

function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="currentColor" d="m12 1.8 3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.8l-6.3 3.4L7 14.1 1.8 9.2l7.1-.9Z" />
    </svg>
  );
}

function Line({ d, className }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const ICON = {
  bag: "M5 8h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Zm4 0V6.5a3 3 0 0 1 6 0V8",
  pin: "M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  moto: "M5.5 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Zm13 0a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM8 16h6l2.5-6H19M14 6h2l2.5 10M3 11h6l1.5 3",
  plus: "M12 5v14M5 12h14",
};

/* ---------- Ilustrações ---------- */

type BurgerProps = { id: string; className?: string; bacon?: boolean; veggie?: boolean; single?: boolean };

/** Hambúrguer smash brilhante: pão com gergelim, alface, cheddar escorrendo e carne crocante. */
function Burger({ id, className, bacon, veggie, single }: BurgerProps) {
  const g = (n: string) => `${id}-${n}`;
  const u = (n: string) => `url(#${id}-${n})`;
  const rnd = seq(id.length * 97 + 13);
  const meat = veggie
    ? { top: "#9a6a34", mid: "#6a4420", edge: "#3e2610", crisp: ["#7a5228", "#4e3216", "#a87a3e"] }
    : { top: "#874220", mid: "#4f1f0b", edge: "#2a0f06", crisp: ["#5e2810", "#3a1608", "#8a4420"] };

  /** Bordinha rendada da carne smash: bolinhas irregulares no contorno. */
  const crisp = (l: number, r: number, cy: number, h: number) => {
    const dots: { x: number; y: number; r: number; c: string }[] = [];
    const pick = () => meat.crisp[Math.floor(rnd() * 3)]!;
    for (let x = l + 16; x <= r - 16; x += 8 + rnd() * 6) {
      dots.push({ x, y: cy + h - 1.5 + rnd() * 2.5, r: 1.6 + rnd() * 2.6, c: pick() });
    }
    for (let i = 0; i < 5; i++) {
      const y = cy - h * 0.55 + i * ((h * 1.4) / 4);
      dots.push({ x: l + 1 - rnd() * 3.5, y, r: 2.2 + rnd() * 2.6, c: pick() });
      dots.push({ x: r - 1 + rnd() * 3.5, y, r: 2.2 + rnd() * 2.6, c: pick() });
    }
    return dots;
  };

  /** Marquinhas da chapa na lateral da carne. */
  const sear = (l: number, r: number, cy: number) =>
    Array.from({ length: 11 }, () => ({
      x: l + 24 + rnd() * (r - l - 48),
      y: cy - 4 + rnd() * 12,
      rx: 3 + rnd() * 6,
      ry: 1 + rnd() * 1.4,
    }));

  const patty = (l: number, r: number, cy: number, h: number) =>
    `M${l} ${cy - h * 0.35}Q${l} ${cy - h} ${l + 34} ${cy - h}H${r - 34}Q${r} ${cy - h} ${r} ${cy - h * 0.35}V${cy + h * 0.3}Q${r} ${cy + h} ${r - 34} ${cy + h}H${l + 34}Q${l} ${cy + h} ${l} ${cy + h * 0.3}Z`;

  /** Fatia de cheddar com as pontas caindo e pingos: [x, comprimento, meia largura]. */
  const cheese = (l: number, r: number, top: number, drips: [number, number, number][]) => {
    const b = top + 11;
    let d = `M${l + 6} ${top}H${r - 6}L${r + 14} ${top + 5}Q${r + 22} ${top + 24} ${r + 10} ${top + 27}Q${r + 2} ${b + 3} ${r - 10} ${b}`;
    for (const [x, len, w] of [...drips].sort((a, z) => z[0] - a[0])) {
      d += `L${x + w + 3} ${b}Q${x + w} ${b} ${x + w} ${b + 4}V${b + len - w}A${w} ${w} 0 0 1 ${x - w} ${b + len - w}V${b + 4}Q${x - w} ${b} ${x - w - 3} ${b}`;
    }
    d += `L${l + 10} ${b}Q${l - 2} ${b + 3} ${l - 10} ${top + 27}Q${l - 22} ${top + 24} ${l - 14} ${top + 5}Z`;
    return d;
  };

  const lettuce = (() => {
    let d = "M34 184H366";
    for (let x = 366, i = 0; x > 34; x -= 16, i++) {
      d += `Q${x - 8} ${i % 2 ? 200 : 214} ${x - 16} ${i % 3 === 0 ? 203 : 206}`;
    }
    return `${d}Z`;
  })();

  const seeds: [number, number, number][] = [
    [122, 96, -32], [152, 74, -16], [184, 62, -4], [216, 62, 10], [248, 70, 22], [278, 86, 34],
    [302, 108, 42], [106, 126, -40], [138, 110, -22], [170, 96, -8], [202, 90, 6], [234, 94, 16],
    [264, 108, 30], [292, 130, 38], [96, 152, -46], [128, 140, -26], [160, 128, -12], [194, 122, 2],
    [226, 126, 14], [256, 138, 26], [286, 156, 36], [312, 160, 44], [146, 160, -18], [212, 154, 8],
    [242, 164, 20], [178, 160, -4], [112, 172, -32], [302, 178, 40],
  ];

  const P1 = { l: 52, r: 348, cy: 264, h: 18 };
  const P2 = { l: 58, r: 342, cy: 222, h: 18 };
  const meatLayer = (p: typeof P1, k: string) => (
    <>
      <path d={patty(p.l, p.r, p.cy, p.h)} fill={u("meat")} />
      {sear(p.l, p.r, p.cy).map((s, i) => (
        <ellipse key={`${k}s${i}`} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} fill={meat.top} opacity="0.55" />
      ))}
      {crisp(p.l, p.r, p.cy, p.h).map((c, i) => (
        <circle key={`${k}c${i}`} cx={c.x} cy={c.y} r={c.r} fill={c.c} />
      ))}
      <path
        d={`M${p.l + 16} ${p.cy - p.h + 3}Q200 ${p.cy - p.h - 4} ${p.r - 16} ${p.cy - p.h + 3}`}
        stroke="#c0703a"
        strokeWidth="2.5"
        fill="none"
        opacity="0.5"
        strokeLinecap="round"
      />
    </>
  );

  return (
    <svg viewBox="0 0 400 352" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={g("bun")} cx="38%" cy="28%" r="78%">
          <stop offset="0" stopColor="#ffd590" />
          <stop offset="0.3" stopColor="#f59d40" />
          <stop offset="0.7" stopColor="#c85f1c" />
          <stop offset="1" stopColor="#7a3410" />
        </radialGradient>
        <linearGradient id={g("heel")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3a855" />
          <stop offset="1" stopColor="#a04a14" />
        </linearGradient>
        <linearGradient id={g("meat")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={meat.top} />
          <stop offset="0.4" stopColor={meat.mid} />
          <stop offset="1" stopColor={meat.edge} />
        </linearGradient>
        <linearGradient id={g("chz")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd84e" />
          <stop offset="0.5" stopColor="#ffb11f" />
          <stop offset="1" stopColor="#f2820c" />
        </linearGradient>
        <linearGradient id={g("leaf")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f7a1a" />
          <stop offset="1" stopColor="#b4e45c" />
        </linearGradient>
        <radialGradient id={g("shine")} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={g("shadow")} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#000" stopOpacity="0.6" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="200" cy="336" rx="196" ry="20" fill={u("shadow")} />

      {/* Pão de baixo, com o miolo tostado. */}
      <path d="M58 290H342Q348 326 300 336H100Q52 326 58 290Z" fill={u("heel")} />
      <path d="M52 284Q200 274 348 284Q350 298 338 298H62Q50 298 52 284Z" fill="#f2c27e" />
      <path d="M74 330Q200 340 326 330" stroke="#7a3410" strokeWidth="3" fill="none" opacity="0.35" />

      {/* Carnes e cheddar. */}
      {meatLayer(P1, "a")}
      {!single ? (
        <>
          <path d={cheese(62, 338, 238, [[104, 18, 6], [176, 26, 7], [258, 14, 5], [312, 22, 6]])} fill={u("chz")} />
          {meatLayer(P2, "b")}
        </>
      ) : null}

      <g transform={single ? "translate(0 42)" : undefined}>
        <path
          d={cheese(64, 336, 196, [[112, 30, 7], [158, 16, 5], [214, 36, 8], [282, 24, 7], [320, 14, 5]])}
          fill={u("chz")}
        />
        <path d="M80 198Q200 194 320 198" stroke="#fff4b8" strokeWidth="2.5" fill="none" opacity="0.8" strokeLinecap="round" />
        <ellipse cx="216" cy="238" rx="3" ry="5" fill="#fff4b8" opacity="0.7" />
        <ellipse cx="114" cy="232" rx="2.4" ry="4" fill="#fff4b8" opacity="0.7" />

        {/* Picles por baixo da alface. */}
        {!bacon && !veggie ? (
          <>
            <ellipse cx="120" cy="200" rx="22" ry="6" fill="#6f8f22" />
            <ellipse cx="280" cy="201" rx="22" ry="6" fill="#7da22a" />
          </>
        ) : null}

        <path d={lettuce} fill={u("leaf")} />

        {bacon ? (
          <>
            <path d="M30 196q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0l2 13q-20 12-42 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0Z" fill="#9a2c14" />
            <path d="M34 202q20-12 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#f6c19a" strokeWidth="3.5" fill="none" />
          </>
        ) : null}
        {veggie ? (
          <>
            <ellipse cx="130" cy="203" rx="70" ry="11" fill="#c9241a" />
            <ellipse cx="270" cy="203" rx="70" ry="11" fill="#b81f15" />
            <ellipse cx="130" cy="200" rx="56" ry="6" fill="#ff6a4a" />
            <ellipse cx="270" cy="200" rx="56" ry="6" fill="#ff6a4a" />
          </>
        ) : null}

        {/* Pão de cima com brilho e gergelim. */}
        <path d="M56 184C52 118 108 44 200 42C292 44 348 118 344 184Q344 194 332 194H68Q56 194 56 184Z" fill={u("bun")} />
        <path d="M58 176Q200 198 342 176Q344 194 332 194H68Q56 194 58 176Z" fill="#7a3410" opacity="0.5" />
        <ellipse cx="146" cy="92" rx="80" ry="30" transform="rotate(-22 146 92)" fill={u("shine")} opacity="0.8" />
        <path d="M316 116Q334 142 335 170" stroke="#ffdcaa" strokeWidth="4" fill="none" opacity="0.45" strokeLinecap="round" />
        {seeds.map(([x, y, r], i) => (
          <g key={i} transform={`rotate(${r} ${x} ${y})`}>
            <ellipse cx={x} cy={y + 1.5} rx="7" ry="3.1" fill="#8a3c12" opacity="0.45" />
            <ellipse cx={x} cy={y} rx="6.6" ry="2.9" fill="#fff6e2" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Batata rústica num copo de papel kraft com a chama da marca. */
function Fries({ id, className }: { id: string; className?: string }) {
  const g = (n: string) => `${id}-${n}`;
  const u = (n: string) => `url(#${id}-${n})`;
  const sticks: [number, number, number][] = [
    [44, 30, -14], [58, 14, -8], [72, 22, -3], [86, 6, 2], [100, 18, 6], [114, 10, 10], [128, 26, 15],
    [52, 44, -10], [80, 36, 0], [108, 40, 8], [122, 48, 12], [66, 50, -5], [94, 52, 3],
  ];
  return (
    <svg viewBox="0 0 170 220" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={g("fry")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe07a" />
          <stop offset="0.5" stopColor="#ffc23a" />
          <stop offset="1" stopColor="#e0901c" />
        </linearGradient>
        <linearGradient id={g("kraft")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b97f45" />
          <stop offset="0.35" stopColor="#dcae74" />
          <stop offset="1" stopColor="#9c6330" />
        </linearGradient>
      </defs>
      {sticks.map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x + 6} 140)`}>
          <rect x={x} y={y} width="13" height="130" rx="3" fill={u("fry")} stroke="#c97a18" strokeWidth="1.2" />
          <rect x={x} y={y} width="13" height="7" rx="3" fill="#b86a1c" opacity="0.7" />
        </g>
      ))}
      <path d="M22 84H148L134 214H36Z" fill={u("kraft")} />
      <path d="M22 84H148L146 104H24Z" fill="#140a06" />
      <path d="M36 214H134L136 196H34Z" fill="#000" opacity="0.15" />
      <g transform="translate(64 124) scale(1.75)" color="#e3261b">
        <path
          fill="currentColor"
          d="M12.6 1.5c.5 3.6 4.9 5.8 4.9 11.3a5.5 5.5 0 0 1-11 0c0-3 1.6-4.6 2.6-6.6.4 1.6 1.3 2.6 2.3 3.1-.6-2.7.2-5.6 1.2-7.8Z"
        />
      </g>
    </svg>
  );
}

/** Refrigerante no copo da marca, com gotinhas de condensação. */
function Drink({ id, className }: { id: string; className?: string }) {
  const g = (n: string) => `${id}-${n}`;
  const u = (n: string) => `url(#${id}-${n})`;
  const drops: [number, number, number][] = [[46, 120, 3], [58, 150, 2.4], [40, 176, 2.8], [52, 196, 2], [112, 132, 2.2], [104, 170, 2.6]];
  return (
    <svg viewBox="0 0 150 250" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={g("cup")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c81e14" />
          <stop offset="0.3" stopColor="#ff4a2a" />
          <stop offset="1" stopColor="#8e130b" />
        </linearGradient>
      </defs>
      <rect x="84" y="6" width="9" height="70" rx="3" transform="rotate(14 88 40)" fill="#ffc23a" />
      <rect x="84" y="20" width="9" height="10" transform="rotate(14 88 40)" fill="#140a06" opacity="0.8" />
      <rect x="84" y="44" width="9" height="10" transform="rotate(14 88 40)" fill="#140a06" opacity="0.8" />
      <path d="M22 70Q75 50 128 70V82H22Z" fill="#fff1e0" />
      <rect x="16" y="78" width="118" height="12" rx="5" fill="#f3dcc0" />
      <path d="M24 90H126L114 240H36Z" fill={u("cup")} />
      <path d="M28 128H122L119 168H31Z" fill="#140a06" />
      <g transform="translate(62 135) scale(1.1)" color="#ffc23a">
        <path
          fill="currentColor"
          d="M12.6 1.5c.5 3.6 4.9 5.8 4.9 11.3a5.5 5.5 0 0 1-11 0c0-3 1.6-4.6 2.6-6.6.4 1.6 1.3 2.6 2.3 3.1-.6-2.7.2-5.6 1.2-7.8Z"
        />
      </g>
      <path d="M44 96L52 232" stroke="#fff" strokeWidth="5" opacity="0.25" strokeLinecap="round" />
      {drops.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity="0.55" />
      ))}
    </svg>
  );
}

/** Selo redondo com texto em volta (gira devagar se o visitante aceitar movimento). */
function Sticker({ id, className }: { id: string; className?: string }) {
  return (
    <div className={className}>
      <svg viewBox="0 0 100 100" className="size-full motion-safe:animate-[spin_16s_linear_infinite]" aria-hidden="true">
        <defs>
          <path id={`${id}-ring`} d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0" />
        </defs>
        <circle cx="50" cy="50" r="49" fill={C.mustard} />
        <circle cx="50" cy="50" r="27" fill="none" stroke={C.char} strokeWidth="0.8" />
        <text fill={C.char} fontSize="8.6" fontWeight="800" style={{ textTransform: "uppercase" }}>
          <textPath href={`#${id}-ring`} textLength="230" lengthAdjust="spacing">{data.details.sticker}</textPath>
        </text>
      </svg>
      <Flame className="absolute left-1/2 top-1/2 size-[38%] -translate-x-1/2 -translate-y-1/2 text-[#e3261b]" />
    </div>
  );
}

/* ---------- Página ---------- */

const TINTS = ["#ffe0bd", "#ffd6cc", "#e5efcc", "#ffeab0"];

export function Delivery() {
  const sid = useSvgId();
  const d = data.details;
  return (
    <div className="relative flex h-full flex-col overflow-hidden font-sans" style={{ background: C.char, color: C.cream }}>
      {/* Brilho de brasa atrás de tudo. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 70% at 78% 42%, rgb(255 91 20 / 0.28), transparent 70%), radial-gradient(40% 50% at 10% 0%, rgb(255 194 58 / 0.08), transparent 70%)",
        }}
      />

      {/* Faixa de avisos. */}
      <div className="relative z-10 flex h-[1.9em] shrink-0 items-center justify-center gap-[1.6em] border-b border-white/10 font-mono text-[0.62em] font-medium uppercase tracking-[0.08em] text-[#fff1e0]/75">
        {d.promo.map((p, i) => (
          <span key={p} className="flex items-center gap-[1.6em]">
            {i > 0 ? <Spark className="size-[0.9em] text-[#ff5b14]" /> : null}
            {p}
          </span>
        ))}
      </div>

      {/* Navegação. */}
      <div className="relative z-20 flex shrink-0 items-center justify-between px-[2.4em] py-[0.85em]">
        <div className="flex items-center gap-[2.4em]">
          <span className="flex items-center gap-[0.35em]">
            <Flame className="size-[1.55em] text-[#ff5b14]" />
            <span className="text-[1.25em] font-black uppercase leading-none tracking-[-0.05em]">{data.brandName}</span>
          </span>
          <span className="flex items-center gap-[1.7em] text-[0.78em] font-semibold text-[#fff1e0]/70">
            {d.nav.map((n, i) => (
              <span key={n} className={i === 0 ? "text-[#fff1e0] underline decoration-[#ff5b14] decoration-[0.15em] underline-offset-[0.45em]" : ""}>
                {n}
              </span>
            ))}
          </span>
        </div>
        <div className="flex items-center gap-[0.6em]">
          <span className="flex items-center gap-[0.5em] rounded-full border border-white/15 px-[0.95em] py-[0.5em] text-[0.78em] font-semibold">
            <Line d={ICON.bag} className="size-[1.2em]" />
            {d.bag}
            <span className="grid size-[1.45em] place-items-center rounded-full bg-[#ffc23a] text-[0.85em] font-black leading-none text-[#140a06]">
              {d.bagCount}
            </span>
          </span>
          <span className="rounded-full bg-[#ff5b14] px-[1.15em] py-[0.62em] text-[0.78em] font-extrabold text-[#140a06]">{data.action}</span>
        </div>
      </div>

      {/* Hero. */}
      <div className="relative z-10 min-h-0 flex-1">
        {/* Disco de fogo com o hambúrguer. */}
        <div className="absolute right-[3.2em] top-[-2.4em] size-[23em] rounded-full" style={{ background: "radial-gradient(circle at 42% 38%, #ff8a2a 0%, #ff5b14 42%, #e3261b 78%, #a8160e 100%)" }}>
          <div className="absolute inset-[1.4em] rounded-full border border-dashed border-[#fff1e0]/25" />
        </div>
        <Fries id={sid("bb-fries")} className="absolute bottom-[0.8em] right-[23.4em] w-[7em] -rotate-[8deg]" />
        <Drink id={sid("bb-drink")} className="absolute bottom-[1.2em] right-[1.2em] w-[5.6em] rotate-[6deg]" />
        <Burger id={sid("bb-hero")} className="absolute bottom-[-1.1em] right-[5.2em] w-[21em]" />
        {/* Faíscas da brasa. */}
        <Spark className="absolute right-[27.6em] top-[1.2em] size-[1.1em] text-[#ffc23a] motion-safe:animate-pulse" />
        <Spark className="absolute right-[25.4em] top-[3.4em] size-[0.6em] text-[#ff5b14]" />
        <Spark className="absolute right-[8.6em] top-[1.4em] size-[0.7em] text-[#ffc23a]" />
        <Sticker id={sid("bb-st")} className="absolute right-[1.4em] top-[0.4em] size-[6em] rotate-[-8deg]" />

        {/* Etiqueta de preço. */}
        <div className="absolute bottom-[7.4em] right-[24.4em] rotate-[-6deg] rounded-[0.6em] bg-[#fff1e0] px-[0.8em] py-[0.5em] text-[#140a06] shadow-[0_0.6em_1.4em_rgb(0_0_0/0.35)]">
          <p className="font-mono text-[0.55em] font-bold uppercase tracking-[0.08em] text-[#e3261b]">{d.tag.label}</p>
          <p className="text-[0.82em] font-extrabold leading-tight">{data.items[0]}</p>
          <p className="text-[1.25em] font-black leading-none tracking-[-0.04em]">{d.tag.price}</p>
        </div>

        {/* Texto. */}
        <div className="relative flex h-full w-[54%] flex-col pl-[2.4em] pt-[0.3em]">
          <div className="flex items-center gap-[1em] text-[0.66em] font-semibold text-[#fff1e0]/80">
            <span className="flex items-center gap-[0.55em] rounded-full bg-white/[0.07] px-[0.85em] py-[0.42em] font-mono text-[0.94em] font-medium uppercase tracking-[0.06em] text-[#fff1e0]/85">
              <span className="size-[0.65em] rounded-full bg-[#4ade80] shadow-[0_0_0_0.3em_rgb(74_222_128/0.2)]" />
              {d.status}
            </span>
            <span className="flex items-center gap-[0.4em]">
              <span className="flex text-[#ffc23a]">
                {[0, 1, 2, 3, 4].map((s) => (
                  <Star key={s} className="size-[1.05em]" />
                ))}
              </span>
              <b className="font-black text-[#fff1e0]">{d.rating}</b>
              <span className="text-[#fff1e0]/55">{d.reviews}</span>
            </span>
            <span className="flex items-center gap-[0.4em]">
              <Line d={ICON.moto} className="size-[1.25em] text-[#ff5b14]" />
              {d.eta}
            </span>
          </div>
          <p className="mt-[0.55em] text-[4.75em] font-black uppercase leading-[0.84] tracking-[-0.065em]">
            <span className="block">{d.title[0]}</span>
            <span className="block text-[#ff5b14]">{d.title[1]}</span>
          </p>
          <p className="mt-[0.1em] font-[ui-serif,Georgia,serif] text-[2.1em] italic leading-[1.05] tracking-[-0.03em] text-[#ffc23a]">
            {d.titleEnd}
          </p>
          <p className="mt-[0.65em] whitespace-nowrap text-[0.8em] leading-[1.45] text-[#fff1e0]/65">{d.lead}</p>

          <div className="mt-[0.9em] flex w-[24em] items-center rounded-full bg-[#fff1e0] p-[0.3em] pl-[1em] text-[#140a06] shadow-[0_0.8em_2em_rgb(0_0_0/0.35)]">
            <Line d={ICON.pin} className="size-[1.1em] text-[#e3261b]" />
            <span className="ml-[0.5em] flex-1 text-[0.78em] font-medium text-[#140a06]/50">{d.cep}</span>
            <span className="flex items-center gap-[0.45em] rounded-full bg-[#140a06] px-[1.1em] py-[0.6em] text-[0.78em] font-bold text-[#fff1e0]">
              {data.action}
              <Line d={ICON.arrow} className="size-[1.15em] text-[#ff5b14]" />
            </span>
          </div>
        </div>
      </div>

      {/* Fita de destaque cruzando a página. */}
      <div className="relative z-20 h-[2.2em] shrink-0">
        <div className="absolute inset-x-[-2em] top-[0.1em] flex h-[2.1em] rotate-[1.6deg] items-center bg-[#e3261b]" />
        <div className="absolute inset-x-[-2em] top-[0.05em] flex h-[2.1em] -rotate-[1.2deg] items-center gap-[1.1em] overflow-hidden whitespace-nowrap bg-[#ffc23a] px-[1em] text-[#140a06]">
          {[...d.tape, ...d.tape].map((t, i) => (
            <span key={i} className="flex items-center gap-[1.1em] text-[0.95em] font-black uppercase tracking-[-0.03em]">
              {t}
              <Flame className="size-[1em] text-[#e3261b]" />
            </span>
          ))}
        </div>
      </div>

      {/* Cardápio. */}
      <div className="relative z-10 shrink-0 bg-[#fff8ee] px-[2.4em] pb-[1.2em] pt-[1.25em] text-[#140a06]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-[1.4em]">
            <span className="text-[1.45em] font-black tracking-[-0.05em]">{d.menuTitle}</span>
            <span className="flex gap-[0.4em]">
              {d.categories.map((c, i) => (
                <span
                  key={c}
                  className={`rounded-full px-[0.9em] py-[0.35em] text-[0.66em] font-bold ${
                    i === 0 ? "bg-[#140a06] text-[#fff1e0]" : "border border-[#140a06]/15 text-[#140a06]/70"
                  }`}
                >
                  {c}
                </span>
              ))}
            </span>
          </div>
          <span className="flex items-center gap-[0.35em] text-[0.7em] font-bold text-[#e3261b]">
            {d.seeAll}
            <Line d={ICON.arrow} className="size-[1.1em]" />
          </span>
        </div>

        <div className="mt-[0.8em] grid grid-cols-4 gap-[0.8em]">
          {data.items.map((item, i) => {
            const dish = d.dishes[i]!;
            return (
              <div key={item} className="relative flex gap-[0.6em] rounded-[1em] border border-[#140a06]/[0.08] bg-white p-[0.5em] shadow-[0_0.3em_0.9em_rgb(80_30_0/0.07)]">
                <div className="relative grid size-[4.6em] shrink-0 place-items-center overflow-hidden rounded-[0.7em]" style={{ background: TINTS[i] }}>
                  {i === 3 ? (
                    <Fries id={sid(`bb-f${i}`)} className="w-[3.3em] translate-y-[0.3em]" />
                  ) : (
                    <Burger id={sid(`bb-m${i}`)} className="w-[4.4em]" bacon={i === 1} veggie={i === 2} single={i === 2} />
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="truncate text-[0.78em] font-extrabold leading-tight tracking-[-0.02em]">{item}</p>
                  <p className="mt-[0.2em] line-clamp-2 text-[0.56em] leading-[1.35] text-[#140a06]/55">{dish.note}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-[0.9em] font-black tracking-[-0.03em]">{dish.price}</span>
                    <span className="grid size-[1.5em] place-items-center rounded-full bg-[#ff5b14] text-[#140a06]">
                      <Line d={ICON.plus} className="size-[0.95em]" />
                    </span>
                  </div>
                </div>
                {"badge" in dish ? (
                  <span className="absolute -top-[0.55em] left-[0.6em] rounded-full bg-[#e3261b] px-[0.6em] py-[0.15em] font-mono text-[0.48em] font-bold uppercase tracking-[0.06em] text-[#fff1e0]">
                    {dish.badge}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
