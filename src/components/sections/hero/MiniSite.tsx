import type { MiniSite as MiniSiteData } from "@/content/site";

/**
 * Os três "sites de cliente" ilustrados dentro da janela do hero. São desenhos em HTML/CSS (marcas
 * fictícias), não capturas. Tudo é medido em `em` sobre uma fonte de 1.6cqw, então o desenho
 * inteiro escala com a largura da janela, como uma captura de tela, do celular ao desktop.
 * Cada um tem a própria paleta, de propósito: são sites de clientes, não da Play Software.
 */
export function MiniSite({ data }: { data: MiniSiteData }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ fontSize: "1.6cqw" }} aria-hidden="true">
      {data.kind === "institucional" ? <Padaria data={data} /> : null}
      {data.kind === "loja" ? <Loja data={data} /> : null}
      {data.kind === "sistema" ? <Sistema data={data} /> : null}
    </div>
  );
}

function Padaria({ data }: { data: MiniSiteData }) {
  return (
    <div className="flex h-full flex-col bg-[#f5ecdd] text-[#3a2212]">
      <div className="flex items-center justify-between px-[2.2em] py-[1.1em]">
        <span className="text-[1.25em] font-black tracking-tight">{data.brandName}</span>
        <span className="flex gap-[1.6em] text-[0.85em] font-semibold opacity-70">
          {data.items.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.1fr_1fr] items-center gap-[2em] px-[2.2em]">
        <div>
          <p className="text-[3.9em] font-black leading-[0.92] tracking-[-0.045em]">{data.headline}</p>
          <span className="mt-[1.1em] inline-flex rounded-full bg-[#b5542b] px-[1.3em] py-[0.6em] text-[0.9em] font-bold text-[#fff6ea]">
            {data.action}
          </span>
        </div>
        {/* Pães: um filão com cortes e dois pãezinhos. */}
        <div className="relative h-[19em]">
          <div className="absolute left-[8%] top-[18%] h-[9.5em] w-[84%] -rotate-12 rounded-[50%] bg-[linear-gradient(160deg,#e2a25c,#a85a22)] shadow-[0_1.2em_2em_-0.6em_rgb(90_40_10/0.5)]">
            <span className="absolute left-[22%] top-[30%] h-[0.5em] w-[18%] rotate-[25deg] rounded-full bg-[#f3d2a2]/70" />
            <span className="absolute left-[42%] top-[30%] h-[0.5em] w-[18%] rotate-[25deg] rounded-full bg-[#f3d2a2]/70" />
            <span className="absolute left-[62%] top-[30%] h-[0.5em] w-[18%] rotate-[25deg] rounded-full bg-[#f3d2a2]/70" />
          </div>
          <div className="absolute bottom-[4%] left-[2%] size-[6.4em] rounded-full bg-[radial-gradient(circle_at_35%_30%,#f0bd78,#b9692c)]" />
          <div className="absolute bottom-[0%] right-[8%] size-[5.2em] rounded-full bg-[radial-gradient(circle_at_35%_30%,#eab06a,#a65a24)]" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-[1em] px-[2.2em] pb-[1.6em]">
        {["#e8d6bb", "#ecdcc4", "#e4cfb0"].map((bg, i) => (
          <div key={bg} className="rounded-[0.8em] p-[0.8em]" style={{ backgroundColor: bg }}>
            <div className="h-[0.55em] w-[60%] rounded-full bg-[#3a2212]/60" />
            <div className="mt-[0.5em] h-[0.45em] w-[85%] rounded-full bg-[#3a2212]/20" />
            <div className="mt-[0.35em] h-[0.45em] rounded-full bg-[#3a2212]/20" style={{ width: `${70 - i * 10}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

const PRODUTOS = [
  "linear-gradient(160deg,#f6c9c4,#e49b93)",
  "linear-gradient(160deg,#cfd8c4,#93a582)",
  "linear-gradient(160deg,#f3e1b8,#d9b468)",
  "linear-gradient(160deg,#c9d3e6,#8c9cc0)",
];

function Loja({ data }: { data: MiniSiteData }) {
  return (
    <div className="flex h-full flex-col bg-[#faf7f4] text-[#1c1917]">
      <div className="flex items-center justify-between border-b border-[#1c1917]/10 px-[2.2em] py-[1em]">
        <span className="text-[1.25em] font-black italic tracking-tight">{data.brandName}</span>
        <span className="flex items-center gap-[1.4em] text-[0.85em] font-semibold opacity-70">
          {data.items.slice(0, 3).map((item) => (
            <span key={item}>{item}</span>
          ))}
          <span className="relative size-[1.6em] rounded-[0.4em] border-[0.15em] border-[#1c1917]">
            <span className="absolute -right-[0.5em] -top-[0.5em] size-[0.8em] rounded-full bg-[#e4574a]" />
          </span>
        </span>
      </div>
      <div className="flex items-end justify-between px-[2.2em] pb-[1em] pt-[1.4em]">
        <p className="text-[2.6em] font-black leading-none tracking-[-0.04em]">{data.headline}</p>
        <span className="rounded-full bg-[#1c1917] px-[1.3em] py-[0.6em] text-[0.9em] font-bold text-white">
          {data.action}
        </span>
      </div>
      <div className="grid flex-1 grid-cols-4 gap-[1em] px-[2.2em] pb-[1.6em]">
        {data.items.map((item, i) => (
          <div key={item} className="flex flex-col">
            <div className="relative flex-1 rounded-[0.8em]" style={{ backgroundImage: PRODUTOS[i % PRODUTOS.length] }}>
              <div className="absolute inset-x-[22%] bottom-0 top-[18%] rounded-t-[2.4em] bg-white/35" />
            </div>
            <p className="mt-[0.6em] text-[0.85em] font-bold">{item}</p>
            <div className="mt-[0.3em] h-[0.45em] w-[40%] rounded-full bg-[#1c1917]/25" />
          </div>
        ))}
      </div>
    </div>
  );
}

const BARRAS = [42, 64, 38, 80, 56, 92, 70];

function Sistema({ data }: { data: MiniSiteData }) {
  return (
    <div className="flex h-full bg-[#0e1726] text-[#dbe6f5]">
      <div className="flex w-[22%] flex-col gap-[0.5em] border-r border-white/10 bg-[#0b1220] p-[1.2em]">
        <span className="mb-[1em] text-[1.05em] font-black tracking-tight">{data.brandName}</span>
        {data.items.map((item, i) => (
          <span
            key={item}
            className={
              i === 0
                ? "rounded-[0.5em] bg-[#3b82f6]/20 px-[0.7em] py-[0.45em] text-[0.85em] font-semibold text-[#93c5fd]"
                : "px-[0.7em] py-[0.45em] text-[0.85em] opacity-60"
            }
          >
            {item}
          </span>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[1em] p-[1.6em]">
        <div className="flex items-center justify-between">
          <p className="text-[1.7em] font-black tracking-tight">{data.headline}</p>
          <span className="rounded-[0.5em] bg-[#3b82f6] px-[1em] py-[0.5em] text-[0.85em] font-bold text-white">
            {data.action}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-[1em]">
          {["#3b82f6", "#22c55e", "#f59e0b"].map((c) => (
            <div key={c} className="rounded-[0.7em] bg-white/5 p-[0.9em]">
              <div className="h-[0.45em] w-[50%] rounded-full bg-white/20" />
              <div className="mt-[0.7em] h-[1.1em] w-[40%] rounded-[0.3em]" style={{ backgroundColor: c }} />
            </div>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-[1.3fr_1fr] gap-[1em]">
          <div className="flex items-end gap-[0.6em] rounded-[0.7em] bg-white/5 p-[1em]">
            {BARRAS.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-[0.3em] bg-[linear-gradient(to_top,#1d4ed8,#60a5fa)]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex flex-col gap-[0.6em] rounded-[0.7em] bg-white/5 p-[1em]">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-[0.6em]">
                <span className="size-[1.4em] shrink-0 rounded-full bg-white/15" />
                <span className="h-[0.45em] flex-1 rounded-full bg-white/15" />
                <span className="h-[0.45em] w-[22%] rounded-full bg-[#22c55e]/60" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
