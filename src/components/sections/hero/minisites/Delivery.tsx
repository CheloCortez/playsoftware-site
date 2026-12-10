import { delivery as data } from "@/content/minisites/delivery";
import { Foto } from "./Foto";
import { useSvgId } from "./svgId";

/*
 * Cardápio online de uma hamburgueria smash (marca fictícia "Brasa Burger"). Tudo em `em` sobre
 * a fonte de 1.6cqw do MiniSite, então escala como uma captura. Paleta própria de "brasa":
 * carvão, laranja de fogo, mostarda e creme. Lanches em fotos reais; o selo é SVG com id
 * prefixado por cópia (`sid`).
 */

const C = {
  char: "#140a06",
  mustard: "#ffc23a",
  cream: "#fff1e0",
};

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

/* ---------- Selo ---------- */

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
        {/* Foto do smash: painel à direita que se funde ao fundo carvão pela esquerda. */}
        <div className="absolute bottom-[0.4em] right-[2.4em] top-[-0.2em] w-[45%] overflow-hidden rounded-[1.4em] bg-[#2a2522]">
          <Foto src={d.foto} position="50% 74%" eager />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#140a06_0%,rgb(20_10_6/0.35)_22%,transparent_45%),linear-gradient(0deg,rgb(20_10_6/0.55),transparent_35%)]" />
          <div className="absolute inset-0 rounded-[1.4em] ring-1 ring-inset ring-white/10" />
        </div>
        {/* Faíscas da brasa. */}
        <Spark className="absolute right-[29.6em] top-[1.6em] size-[1.1em] text-[#ffc23a] motion-safe:animate-pulse" />
        <Spark className="absolute right-[28.4em] top-[4em] size-[0.6em] text-[#ff5b14]" />
        <Sticker id={sid("bb-st")} className="absolute right-[0.9em] top-[-0.6em] size-[6em] rotate-[-8deg]" />

        {/* Etiqueta de preço. */}
        <div className="absolute bottom-[2.2em] right-[24.6em] rotate-[-6deg] rounded-[0.6em] bg-[#fff1e0] px-[0.8em] py-[0.5em] text-[#140a06] shadow-[0_0.6em_1.4em_rgb(0_0_0/0.35)]">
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
                <div className="relative size-[4.6em] shrink-0 overflow-hidden rounded-[0.7em] bg-[#2a2522]">
                  <Foto src={dish.foto} position={dish.posicao} />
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
