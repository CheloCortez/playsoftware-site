import { Foto } from "./Foto";
import { institucional as data } from "@/content/minisites/institucional";

/*
 * Site institucional de uma construtora (marca fictícia "Prumo"). Direção tirada dos sites de
 * construtoras e escritórios de arquitetura premiados: tipografia gigante em caixa alta, grade de
 * colunas aparente no fundo (como uma prancha técnica), foto de obra com cotas, coordenadas e o
 * andamento da obra por cima, faixa de números da empresa e um índice numerado de obras.
 * Paleta de canteiro: concreto, grafite e amarelo de sinalização. Cantos retos, nada de pílula.
 * Tudo em `em` para escalar como uma captura de tela.
 */

const C = {
  concreto: "#ecebe6",
  grafite: "#17191c",
  amarelo: "#f5b700",
};

/** Grade de 6 colunas aparente no fundo. */
const GRADE = {
  backgroundImage: "linear-gradient(to right, rgb(23 25 28 / 0.07) 1px, transparent 1px)",
  backgroundSize: "calc(100% / 6) 100%",
};

/** Marca: um prumo (o peso de pedreiro) pendurado num quadrado. */
function Marca({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" fill={C.amarelo} />
      <path d="M12 3v7" stroke={C.grafite} strokeWidth="1.6" />
      <path d="M8 10h8l-4 10Z" fill={C.grafite} />
    </svg>
  );
}

function Seta({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3 13 13 3M6 3h7v7" />
    </svg>
  );
}

/** Canto de enquadramento (marca de corte de prancha). */
function Canto({ className }: { className: string }) {
  return <span className={`absolute size-[1.1em] border-white/85 ${className}`} />;
}

export function Institucional() {
  const d = data.details;
  return (
    <div className="relative flex h-full flex-col overflow-hidden font-sans" style={{ backgroundColor: C.concreto, color: C.grafite }}>
      <div className="pointer-events-none absolute inset-0" style={GRADE} />

      {/* Faixa do topo. */}
      <div className="relative flex h-[1.9em] shrink-0 items-center justify-between px-[2.4em] font-mono text-[0.58em] uppercase tracking-[0.12em]" style={{ backgroundColor: C.grafite, color: C.concreto }}>
        {d.topbar.map((t, i) => (
          <span key={t} className="flex items-center gap-[0.8em]">
            <span className="size-[0.55em]" style={{ backgroundColor: i === 0 ? C.amarelo : "rgb(236 235 230 / 0.35)" }} />
            <span className="opacity-80">{t}</span>
          </span>
        ))}
      </div>

      {/* Navegação. */}
      <div className="relative flex h-[3.6em] shrink-0 items-center justify-between border-b border-[#17191c]/15 px-[2.4em]">
        <span className="flex items-center gap-[0.55em]">
          <Marca className="size-[1.7em]" />
          <span className="text-[1.45em] font-black uppercase leading-none tracking-[-0.05em]">{data.brandName}</span>
          <span className="mt-[0.15em] font-mono text-[0.5em] uppercase tracking-[0.2em] opacity-60">{d.kicker}</span>
        </span>
        <span className="flex items-center gap-[2em] text-[0.72em] font-semibold">
          {data.items.map((item, i) => (
            <span key={item} className="flex items-baseline gap-[0.35em]">
              <span className="font-mono text-[0.75em] opacity-45">0{i + 1}</span>
              <span className={i === 0 ? "" : "opacity-70"}>{item}</span>
            </span>
          ))}
        </span>
        <span className="flex items-center gap-[0.6em] px-[1.1em] py-[0.65em] text-[0.72em] font-bold uppercase tracking-[0.02em]" style={{ backgroundColor: C.amarelo }}>
          {data.action}
          <Seta className="size-[1em]" />
        </span>
      </div>

      {/* Hero: título à esquerda, foto da obra com anotações à direita. */}
      <div className="relative grid h-[18.6em] shrink-0 grid-cols-[1fr_1.08fr] gap-[1.8em] px-[2.4em] pt-[1.4em]">
        <div className="flex min-w-0 flex-col">
          <span className="flex items-center gap-[0.7em] font-mono text-[0.58em] uppercase tracking-[0.16em]">
            <span className="h-[0.12em] w-[2.4em]" style={{ backgroundColor: C.grafite }} />
            {d.eyebrow}
          </span>
          <h3 className="mt-[0.35em] text-[3.95em] font-black uppercase leading-[0.86] tracking-[-0.06em]">
            <span className="block">{d.title.lead}</span>
            <span className="relative inline-block">
              <span className="absolute inset-x-[-0.06em] bottom-[0.06em] top-[0.42em]" style={{ backgroundColor: C.amarelo }} />
              <span className="relative">{d.title.emphasis}</span>
            </span>
          </h3>
          <p className="mt-[1.1em] max-w-[26em] text-[0.8em] leading-[1.55] opacity-70">{d.intro}</p>
          <div className="mt-auto flex items-center gap-[1.4em] pb-[1.5em]">
            <span className="flex items-center gap-[0.8em] px-[1.3em] py-[0.85em] text-[0.74em] font-bold uppercase" style={{ backgroundColor: C.grafite, color: C.concreto }}>
              {data.action}
              <Seta className="size-[1em] text-[#f5b700]" />
            </span>
            <span className="border-b-[0.12em] border-[#17191c] pb-[0.2em] text-[0.74em] font-bold uppercase">{d.secondary}</span>
          </div>
        </div>

        <div className="relative min-w-0 overflow-hidden bg-[#2a3442]">
          <Foto src={d.foto} position="50% 45%" eager />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(23_25_28/0.35),transparent_30%,transparent_55%,rgb(23_25_28/0.75))]" />
          <Canto className="left-[0.8em] top-[0.8em] border-l-[0.12em] border-t-[0.12em]" />
          <Canto className="right-[0.8em] top-[0.8em] border-r-[0.12em] border-t-[0.12em]" />
          <Canto className="bottom-[0.8em] left-[0.8em] border-b-[0.12em] border-l-[0.12em]" />
          <Canto className="bottom-[0.8em] right-[0.8em] border-b-[0.12em] border-r-[0.12em]" />

          {/* Cota no topo, como numa planta. */}
          <div className="absolute inset-x-[2.4em] top-[1.25em] flex items-center gap-[0.6em] font-mono text-[0.52em] text-white/90">
            <span className="h-[0.9em] w-[0.12em] bg-white/80" />
            <span className="h-px flex-1 bg-white/70" />
            <span>{d.planta.medida}</span>
            <span className="h-px flex-1 bg-white/70" />
            <span className="h-[0.9em] w-[0.12em] bg-white/80" />
          </div>
          <span className="absolute right-[1.6em] top-[2.4em] font-mono text-[0.48em] tracking-[0.1em] text-white/80">{d.planta.coordenadas}</span>

          {/* Andamento da obra. */}
          <div className="absolute inset-x-[1.6em] bottom-[1.5em] text-white">
            <span className="flex items-center gap-[0.6em] font-mono text-[0.52em] uppercase tracking-[0.16em]">
              <span className="size-[0.7em] rounded-full motion-safe:animate-pulse" style={{ backgroundColor: C.amarelo }} />
              {d.planta.status}
            </span>
            <p className="mt-[0.3em] text-[1.15em] font-extrabold leading-tight tracking-[-0.03em]">{d.planta.obra}</p>
            <div className="mt-[0.6em] h-[0.3em] w-full bg-white/25">
              <div className="h-full" style={{ width: `${d.planta.progresso}%`, backgroundColor: C.amarelo }} />
            </div>
            <div className="mt-[0.45em] flex justify-between font-mono text-[0.5em] text-white/80">
              <span>{d.planta.concluida}</span>
              <span>{d.planta.entrega}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Números da empresa. */}
      <div className="relative mx-[2.4em] mt-[1em] grid shrink-0 grid-cols-4 border-y border-[#17191c]/20">
        {d.numeros.map((n, i) => (
          <div key={n.rotulo} className={`flex items-end gap-[0.5em] py-[0.7em] ${i > 0 ? "border-l border-[#17191c]/20 pl-[1em]" : ""}`}>
            <span className="text-[1.9em] font-black leading-none tracking-[-0.05em]">{n.valor}</span>
            <span className="flex flex-col pb-[0.15em] leading-[1.15]">
              <span className="text-[0.62em] font-bold uppercase">{n.unidade}</span>
              <span className="text-[0.52em] opacity-60">{n.rotulo}</span>
            </span>
          </div>
        ))}
      </div>

      {/* Índice de obras. */}
      <div className="relative shrink-0 px-[2.4em] pt-[1em]">
        <div className="flex items-baseline justify-between">
          <span className="text-[1.05em] font-black uppercase tracking-[-0.03em]">{d.obrasTitulo}</span>
          <span className="flex items-center gap-[0.4em] text-[0.62em] font-bold uppercase">
            {d.obrasLink}
            <Seta className="size-[0.95em]" />
          </span>
        </div>
        <div className="mt-[0.7em] grid grid-cols-4 gap-[1em]">
          {d.obras.map((o, i) => (
            <div key={o.nome} className="flex min-w-0 flex-col">
              <div className="relative h-[4.9em] overflow-hidden bg-[#c9c7bf]">
                <Foto src={o.foto} position={o.posicao} />
                <span className="absolute left-0 top-0 px-[0.55em] py-[0.25em] font-mono text-[0.5em] font-bold" style={{ backgroundColor: C.amarelo }}>
                  0{i + 1}
                </span>
              </div>
              <div className="mt-[0.5em] flex items-baseline justify-between gap-[0.4em]">
                <span className="truncate text-[0.72em] font-extrabold tracking-[-0.02em]">{o.nome}</span>
                <span className="font-mono text-[0.52em] opacity-55">{o.ano}</span>
              </div>
              <span className="mt-[0.2em] truncate text-[0.54em] opacity-60">
                {o.tipo} · {o.local}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
