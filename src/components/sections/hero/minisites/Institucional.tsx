import { Foto } from "./Foto";
import { useSvgId } from "./svgId";
import { institucional as data } from "@/content/minisites/institucional";

/*
 * Site institucional de uma padaria de bairro (marca fictícia "Dona Rosa").
 * Direção: editorial e artesanal — serifa grande com itálico em destaque, arco cor-de-rosa
 * (a "Rosa" da marca) emoldurando a foto do pão, selo redondo girando, faixa corrida com o
 * cardápio e cartões de produto com foto e preço. Tudo em `em` para escalar como uma captura.
 */

const SERIF = "font-[ui-serif,Georgia,'Times_New_Roman',serif]";

const C = {
  creme: "#f6eddd",
  cacau: "#2b1a12",
  rosa: "#e7ad9c",
  telha: "#b5452a",
};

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
            <Foto src={d.foto} position="50% 62%" eager />
            {/* Sombra suave no pé do arco, para a etiqueta e o selo destacarem da foto. */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgb(43_26_18/0.35))]" />
            <div className="absolute inset-x-[0.8em] bottom-[-1em] top-[0.8em] rounded-t-[999em] border-[0.1em] border-white/45" />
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
          return (
            <div key={p.name} className="flex items-center gap-[0.7em] rounded-[1em] border border-[#2b1a12]/8 bg-white/60 p-[0.45em] pr-[0.7em]">
              <span className="relative size-[4.2em] shrink-0 overflow-hidden rounded-[0.7em] bg-[#ecd9c4]">
                <Foto src={p.foto} />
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
