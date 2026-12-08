import type { MiniSite as MiniSiteData } from "@/content/site";

/**
 * Os "sites de cliente" ilustrados dentro da janela do hero. São desenhos em HTML/CSS (marcas
 * fictícias), não capturas. Tudo é medido em `em` sobre uma fonte de 1.6cqw, então o desenho
 * inteiro escala com a largura da janela, como uma captura de tela, do celular ao desktop.
 * Cada um tem a própria paleta, de propósito: são sites de clientes, não da Play Software.
 */
export function MiniSite({ data }: { data: MiniSiteData }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ fontSize: "1.6cqw" }} aria-hidden="true">
      {data.kind === "institucional" ? <Padaria data={data} /> : null}
      {data.kind === "delivery" ? <Delivery data={data} /> : null}
      {data.kind === "loja" ? <Loja data={data} /> : null}
      {data.kind === "ecommerce" ? <Ecommerce data={data} /> : null}
      {data.kind === "plataforma" ? <Plataforma data={data} /> : null}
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

/** Hamburgueria com cardápio e pedido online: fundo escuro quente, cards de lanche, sacola. */
function Delivery({ data }: { data: MiniSiteData }) {
  const fotos = [
    "radial-gradient(circle at 50% 38%,#f6c453 0 14%,transparent 15%),radial-gradient(ellipse 46% 16% at 50% 30%,#c8742c 99%,transparent),radial-gradient(ellipse 44% 9% at 50% 48%,#5b2a12 99%,transparent),radial-gradient(ellipse 46% 14% at 50% 62%,#d08a3c 99%,transparent)",
    "radial-gradient(ellipse 46% 16% at 50% 30%,#c8742c 99%,transparent),radial-gradient(ellipse 45% 7% at 50% 44%,#e0533a 99%,transparent),radial-gradient(ellipse 44% 9% at 50% 52%,#4a2210 99%,transparent),radial-gradient(ellipse 46% 14% at 50% 64%,#d08a3c 99%,transparent)",
    "radial-gradient(ellipse 46% 16% at 50% 30%,#c8742c 99%,transparent),radial-gradient(ellipse 45% 8% at 50% 46%,#6fae4f 99%,transparent),radial-gradient(ellipse 44% 9% at 50% 54%,#8a5a2b 99%,transparent),radial-gradient(ellipse 46% 14% at 50% 66%,#d08a3c 99%,transparent)",
    "repeating-linear-gradient(100deg,#f0b54a 0 7%,#d98f2b 7% 9%,transparent 9% 12%)",
  ];
  return (
    <div className="flex h-full flex-col bg-[#1a0f0a] text-[#fbeee0]">
      <div className="flex items-center justify-between px-[2.2em] py-[1em]">
        <span className="text-[1.3em] font-black uppercase tracking-tight text-[#ff7a2f]">{data.brandName}</span>
        <span className="flex items-center gap-[0.6em] rounded-full bg-[#ff7a2f] px-[1em] py-[0.45em] text-[0.85em] font-bold text-[#1a0f0a]">
          <span className="size-[0.9em] rounded-[0.2em] border-[0.15em] border-[#1a0f0a]" />
          {data.action}
        </span>
      </div>
      <div className="px-[2.2em] pt-[0.6em]">
        <p className="max-w-[60%] text-[2.7em] font-black leading-[0.95] tracking-[-0.04em]">{data.headline}</p>
      </div>
      <div className="mt-auto grid grid-cols-4 gap-[1em] px-[2.2em] pb-[1.6em] pt-[1.4em]">
        {data.items.map((item, i) => (
          <div key={item} className="rounded-[0.9em] bg-[#2a1810] p-[0.8em]">
            <div className="aspect-[4/3] rounded-[0.6em] bg-[#3a2216]" style={{ backgroundImage: fotos[i % fotos.length] }} />
            <p className="mt-[0.6em] text-[0.85em] font-bold">{item}</p>
            <div className="mt-[0.5em] flex items-center justify-between">
              <span className="h-[0.45em] w-[40%] rounded-full bg-[#fbeee0]/25" />
              <span className="grid size-[1.6em] place-items-center rounded-full bg-[#ff7a2f] text-[0.9em] font-black leading-none text-[#1a0f0a]">
                +
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Página de produto de e-commerce: foto grande, tamanhos, botão de carrinho, frete. */
function Ecommerce({ data }: { data: MiniSiteData }) {
  return (
    <div className="flex h-full flex-col bg-white text-[#111]">
      <div className="flex items-center justify-between border-b border-black/10 px-[2.2em] py-[0.9em]">
        <span className="text-[1.25em] font-black tracking-[-0.03em]">{data.brandName}</span>
        <span className="h-[1.7em] w-[30%] rounded-full bg-black/5" />
        <span className="relative size-[1.6em] rounded-[0.4em] border-[0.15em] border-[#111]">
          <span className="absolute -right-[0.5em] -top-[0.5em] size-[0.8em] rounded-full bg-[#2563eb]" />
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.15fr_1fr] gap-[2em] p-[2em]">
        <div className="relative overflow-hidden rounded-[1em] bg-[#eef2f7]">
          {/* Tênis: solado, cabedal e detalhe azul. */}
          <div className="absolute left-[10%] top-[52%] h-[11%] w-[80%] -rotate-6 rounded-full bg-[#f8fafc] shadow-[0_0.6em_1.2em_-0.4em_rgb(0_0_0/0.35)]" />
          <div className="absolute left-[14%] top-[26%] h-[32%] w-[72%] -rotate-6 rounded-[45%_55%_20%_30%/60%_70%_30%_40%] bg-[linear-gradient(120deg,#1e293b,#334155)]" />
          <div className="absolute left-[40%] top-[34%] h-[9%] w-[34%] -rotate-[18deg] rounded-full bg-[#2563eb]" />
          <div className="absolute bottom-[8%] left-1/2 flex -translate-x-1/2 gap-[0.5em]">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`size-[0.6em] rounded-full ${i === 0 ? "bg-[#111]" : "bg-black/20"}`} />
            ))}
          </div>
        </div>
        <div className="flex flex-col">
          <p className="text-[2.4em] font-black leading-none tracking-[-0.04em]">{data.headline}</p>
          <div className="mt-[0.7em] flex gap-[0.3em]">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="size-[0.8em] rotate-45 rounded-[0.15em] bg-[#f59e0b]" />
            ))}
          </div>
          <div className="mt-[1em] h-[1.3em] w-[38%] rounded-[0.3em] bg-[#111]" />
          <div className="mt-[1.2em] grid grid-cols-3 gap-[0.5em]">
            {data.items.map((size, i) => (
              <span
                key={size}
                className={`rounded-[0.5em] border py-[0.45em] text-center text-[0.85em] font-semibold ${i === 2 ? "border-[#111] bg-[#111] text-white" : "border-black/15"}`}
              >
                {size}
              </span>
            ))}
          </div>
          <span className="mt-auto rounded-[0.6em] bg-[#2563eb] py-[0.8em] text-center text-[0.95em] font-bold text-white">
            {data.action}
          </span>
          <div className="mt-[0.7em] h-[0.45em] w-[60%] self-center rounded-full bg-black/15" />
        </div>
      </div>
    </div>
  );
}

/** Landing de plataforma por assinatura: título, print do app e planos. */
function Plataforma({ data }: { data: MiniSiteData }) {
  return (
    <div className="flex h-full flex-col bg-[#f5f3ff] text-[#1e1b4b]">
      <div className="flex items-center justify-between px-[2.2em] py-[1em]">
        <span className="flex items-center gap-[0.5em] text-[1.25em] font-black tracking-tight">
          <span className="size-[1em] rounded-[0.3em] bg-[linear-gradient(135deg,#7c3aed,#06b6d4)]" />
          {data.brandName}
        </span>
        <span className="rounded-full bg-[#1e1b4b] px-[1.1em] py-[0.5em] text-[0.85em] font-bold text-white">{data.action}</span>
      </div>
      <div className="grid flex-1 grid-cols-[1fr_1.1fr] items-center gap-[2em] px-[2.2em] pb-[1.6em]">
        <div>
          <p className="text-[2.5em] font-black leading-[0.98] tracking-[-0.04em]">{data.headline}</p>
          <div className="mt-[1.4em] grid grid-cols-3 gap-[0.6em]">
            {data.items.map((plan, i) => (
              <div
                key={plan}
                className={`rounded-[0.7em] p-[0.7em] ${i === 1 ? "bg-[#7c3aed] text-white" : "bg-white"}`}
              >
                <p className="text-[0.8em] font-bold">{plan}</p>
                <div className={`mt-[0.5em] h-[0.9em] w-[60%] rounded-[0.25em] ${i === 1 ? "bg-white/80" : "bg-[#1e1b4b]/80"}`} />
                <div className={`mt-[0.5em] h-[0.4em] rounded-full ${i === 1 ? "bg-white/40" : "bg-[#1e1b4b]/15"}`} />
                <div className={`mt-[0.3em] h-[0.4em] w-[70%] rounded-full ${i === 1 ? "bg-white/40" : "bg-[#1e1b4b]/15"}`} />
              </div>
            ))}
          </div>
        </div>
        {/* "Print" do app: cartão com gráfico de linha e indicadores. */}
        <div className="rotate-[-3deg] rounded-[1em] bg-white p-[1.2em] shadow-[0_1.5em_3em_-1em_rgb(76_29_149/0.35)]">
          <div className="flex gap-[0.6em]">
            {["#7c3aed", "#06b6d4", "#22c55e"].map((c) => (
              <div key={c} className="flex-1 rounded-[0.6em] bg-[#f5f3ff] p-[0.6em]">
                <div className="h-[0.4em] w-[60%] rounded-full bg-[#1e1b4b]/20" />
                <div className="mt-[0.5em] h-[0.9em] w-[45%] rounded-[0.25em]" style={{ backgroundColor: c }} />
              </div>
            ))}
          </div>
          <svg viewBox="0 0 100 40" className="mt-[1em] w-full" preserveAspectRatio="none">
            <path d="M0 34 L14 28 L28 30 L42 20 L56 22 L70 12 L84 14 L100 4 L100 40 L0 40 Z" fill="#7c3aed" fillOpacity="0.12" />
            <path d="M0 34 L14 28 L28 30 L42 20 L56 22 L70 12 L84 14 L100 4" fill="none" stroke="#7c3aed" strokeWidth="2" />
          </svg>
          <div className="mt-[0.8em] flex flex-col gap-[0.45em]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-[0.5em]">
                <span className="size-[1.1em] rounded-full bg-[#ede9fe]" />
                <span className="h-[0.4em] flex-1 rounded-full bg-[#1e1b4b]/12" />
                <span className="h-[0.4em] w-[18%] rounded-full bg-[#22c55e]/60" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
