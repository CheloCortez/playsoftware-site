import { loja as data } from "@/content/minisites/loja";
import { Foto } from "./Foto";

/*
 * "Ateliê Luma": loja de uma butique de moda autoral. Visual editorial de revista: fundo de linho,
 * serifa de alta-costura, foto de campanha (vestido de linho ao ar livre) e uma coluna curta de
 * "mais desejados" com foto e preço.
 * Tudo em `em` (o pai define font-size: 1.6cqw), para escalar como uma captura de tela.
 */

const SERIF = "font-[ui-serif,Georgia,'Times_New_Roman',serif]";

// Paleta: linho, tinta marrom, terracota e oliva.
const TINTA = "#2b211b";
const CORES = ["#d9c3a0", "#b5603f", "#6f7250", "#efe6d6"] as const;
const CORES_PRODUTO = [["#efe6d6", "#b5603f", "#6f7250"], ["#d2b077"]] as const;

const [MARCA_A, ...MARCA_B] = data.brandName.split(" ");
const [TITULO_A, ...TITULO_B] = data.headline.split(" ");

export function Loja() {
  const d = data.details;
  return (
    <div className="flex h-full flex-col bg-[#f3ede3] font-sans text-[#2b211b]">
      {/* Faixa de avisos */}
      <div className="flex h-[1.9em] shrink-0 items-center justify-between bg-[#2b211b] px-[2em] text-[#eadfcd]">
        {d.avisos.map((aviso) => (
          <span key={aviso} className="font-mono text-[0.52em] uppercase tracking-[0.18em]">
            {aviso}
          </span>
        ))}
      </div>

      {/* Navegação: categorias, logotipo centralizado e sacola */}
      <div className="grid h-[3.9em] shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-[#2b211b]/15 px-[2em]">
        <div className="flex items-center gap-[1.7em]">
          {data.items.map((item, i) => (
            <span
              key={item}
              className={`text-[0.68em] font-medium tracking-[0.01em] ${i === 0 ? "underline decoration-[#b5603f] decoration-[0.12em] underline-offset-[0.5em]" : "opacity-75"}`}
            >
              {item}
            </span>
          ))}
        </div>
        <span className={`${SERIF} text-[1.8em] leading-none tracking-[-0.02em]`}>
          {MARCA_A} <em className="text-[#b5603f]">{MARCA_B.join(" ")}</em>
        </span>
        <div className="flex items-center justify-end gap-[1.5em]">
          <span className="flex items-center gap-[0.4em]">
            <svg viewBox="0 0 16 16" className="size-[0.85em]" fill="none" stroke={TINTA} strokeWidth="1.6">
              <circle cx="7" cy="7" r="5" />
              <path d="M11 11l3.5 3.5" strokeLinecap="round" />
            </svg>
            <span className="text-[0.68em] opacity-75">{d.menu.buscar}</span>
          </span>
          <span className="text-[0.68em] opacity-75">{d.menu.conta}</span>
          <span className="flex items-center gap-[0.45em]">
            <span className="text-[0.68em] font-medium">{d.menu.sacola}</span>
            <span className="grid size-[1.25em] place-items-center rounded-full bg-[#b5603f] text-[#fbf6ee]">
              <span className="font-mono text-[0.55em] font-bold">{d.menu.qtd}</span>
            </span>
          </span>
        </div>
      </div>

      {/* Corpo: texto editorial, foto de campanha e mais desejados */}
      <div className="grid min-h-0 flex-1 grid-cols-[19fr_21.5fr_15fr] gap-[1.6em] px-[2em]">
        {/* Coluna 1: chamada da coleção */}
        <div className="flex min-w-0 flex-col justify-between pb-[1.8em] pt-[1.7em]">
          <div className="flex items-center gap-[0.8em]">
            <span className="font-mono text-[0.58em] uppercase tracking-[0.2em] text-[#b5603f]">{d.edicao}</span>
            <span className="h-px flex-1 bg-[#2b211b]/25" />
            <span className="font-mono text-[0.58em] uppercase tracking-[0.2em] opacity-60">{d.lookbook}</span>
          </div>

          <div>
            <p className={`${SERIF} text-[4.6em] font-normal leading-[0.9] tracking-[-0.035em]`}>
              {TITULO_A}
              <br />
              <em className="text-[#b5603f]">{TITULO_B.join(" ")}</em>
            </p>
            <p className="mt-[1.5em] max-w-[24em] text-pretty text-[0.74em] leading-[1.55] opacity-70">{d.intro}</p>
            <div className="mt-[1.5em] flex items-center gap-[1.4em]">
              <span className="flex h-[2.9em] items-center gap-[0.8em] bg-[#2b211b] px-[1.4em] text-[#f3ede3]">
                <span className="text-[0.64em] font-semibold uppercase tracking-[0.16em]">{data.action}</span>
                <svg viewBox="0 0 16 10" className="w-[0.9em]" fill="none" stroke="#f3ede3" strokeWidth="1.3">
                  <path d="M0 5h14M10 1l4 4-4 4" />
                </svg>
              </span>
              <span className="text-[0.66em] font-medium underline decoration-[#2b211b]/40 underline-offset-[0.45em]">
                {d.secundaria}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#2b211b]/15 pt-[0.9em]">
            <span className="font-mono text-[0.54em] uppercase tracking-[0.18em] opacity-60">{d.cores.titulo}</span>
            <div className="flex items-center gap-[0.55em]">
              {d.cores.nomes.map((nome, i) => (
                <span
                  key={nome}
                  className={`size-[1.05em] rounded-full ${i === 1 ? "ring-[0.09em] ring-[#2b211b] ring-offset-[0.16em] ring-offset-[#f3ede3]" : "ring-[0.06em] ring-[#2b211b]/20"}`}
                  style={{ background: CORES[i] }}
                />
              ))}
              <span className="ml-[0.2em] text-[0.6em] font-medium">{d.cores.nomes[1]}</span>
            </div>
          </div>
        </div>

        {/* Coluna 2: foto de campanha com "compre o look" */}
        <div className="relative min-w-0 overflow-hidden bg-[#e2cba9]">
          <Foto src={d.look.foto} position="62% 40%" eager />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(243_237_227/0.35),transparent_18%,transparent_70%,rgb(43_33_27/0.25))]" />
          <span className="absolute left-[1.1em] top-[1em] font-mono text-[0.5em] uppercase tracking-[0.2em] text-[#2b211b]/65">
            {d.local}
          </span>
          <span className="absolute right-[1.1em] top-[1em] font-mono text-[0.5em] tracking-[0.12em] text-[#2b211b]/65">
            {d.contador}
          </span>

          {/* Ponto clicável sobre o vestido */}
          <span className="absolute left-[64%] top-[46%] grid size-[1.3em] -translate-x-1/2 place-items-center rounded-full bg-[#fbf6ee]/90 shadow-[0_0.2em_0.6em_rgb(43_33_27/0.25)]">
            <span className="size-[0.45em] rounded-full bg-[#b5603f]" />
          </span>

          {/* Cartão do look */}
          <div className="absolute bottom-[1.9em] left-[1em] flex w-[13.5em] items-center gap-[0.8em] bg-[#fbf6ee] p-[0.7em] shadow-[0_0.6em_1.6em_-0.6em_rgb(43_33_27/0.45)]">
            <div className="relative h-[2.7em] w-[2.1em] shrink-0 overflow-hidden bg-[#e5d2b6]">
              <Foto src={d.look.miniatura} position="50% 35%" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[0.46em] uppercase tracking-[0.2em] text-[#b5603f]">{d.look.numero}</p>
              <p className={`${SERIF} mt-[0.1em] text-[0.92em] leading-tight`}>{d.look.nome}</p>
              <p className="mt-[0.15em] text-[0.54em] opacity-60">{d.look.tecido}</p>
            </div>
            <div className="flex flex-col items-end gap-[0.35em]">
              <span className="font-mono text-[0.62em] font-medium">{d.look.preco}</span>
              <span className="grid size-[1.4em] place-items-center bg-[#2b211b] text-[#f3ede3]">
                <svg viewBox="0 0 10 10" className="size-[0.6em]" stroke="#f3ede3" strokeWidth="1.4">
                  <path d="M5 0v10M0 5h10" />
                </svg>
              </span>
            </div>
          </div>

          {/* Indicador do carrossel */}
          <div className="absolute inset-x-[1em] bottom-[0.85em] flex gap-[0.3em]">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className={`h-[0.12em] flex-1 ${i === 0 ? "bg-[#2b211b]" : "bg-[#2b211b]/20"}`} />
            ))}
          </div>
        </div>

        {/* Coluna 3: mais desejados */}
        <div className="flex min-w-0 flex-col pb-[1.8em] pt-[1.7em]">
          <div className="flex items-baseline justify-between">
            <span className={`${SERIF} text-[1.15em] italic leading-none`}>{d.vitrine.titulo}</span>
            <span className="text-[0.58em] font-medium underline underline-offset-[0.4em] opacity-70">
              {d.vitrine.link}
            </span>
          </div>
          <div className="mt-[1em] flex min-h-0 flex-1 flex-col gap-[1.1em]">
            {d.produtos.map((p, i) => (
              <div key={p.nome} className="flex min-h-0 flex-1 flex-col">
                <div className="relative min-h-0 flex-1 overflow-hidden bg-[#e3dccd]">
                  <Foto src={p.foto} position={p.posicao} />
                  <span className="absolute left-[0.7em] top-[0.7em] bg-[#fbf6ee] px-[0.6em] py-[0.25em] font-mono text-[0.46em] uppercase tracking-[0.18em]">
                    {p.selo}
                  </span>
                  <svg
                    viewBox="0 0 16 14"
                    className="absolute right-[0.7em] top-[0.65em] w-[0.85em]"
                    fill={i === 0 ? "#b5603f" : "none"}
                    stroke={i === 0 ? "#b5603f" : TINTA}
                    strokeWidth="1.3"
                  >
                    <path d="M8 13S1 8.6 1 4.4A3.4 3.4 0 0 1 8 2.8a3.4 3.4 0 0 1 7 1.6C15 8.6 8 13 8 13Z" />
                  </svg>
                </div>
                <div className="mt-[0.55em] flex items-baseline justify-between gap-[0.5em]">
                  <span className={`${SERIF} text-[0.86em] leading-none`}>{p.nome}</span>
                  <span className="font-mono text-[0.6em] font-medium">{p.preco}</span>
                </div>
                <div className="mt-[0.35em] flex items-center justify-between">
                  <span className="text-[0.54em] opacity-60">{p.tecido}</span>
                  <span className="flex gap-[0.25em]">
                    {CORES_PRODUTO[i]!.map((cor) => (
                      <span
                        key={cor}
                        className="size-[0.5em] rounded-full ring-[0.05em] ring-[#2b211b]/25"
                        style={{ background: cor }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
