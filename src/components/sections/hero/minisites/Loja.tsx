import { loja as data } from "@/content/minisites/loja";
import { useSvgId } from "./svgId";

/*
 * "Ateliê Luma": loja de uma butique de moda autoral. Visual editorial de revista: fundo de linho,
 * serifa de alta-costura, foto de campanha (vestido de linho pendurado numa parede ensolarada, com a
 * luz da janela e a sombra dura do sol) e uma coluna curta de "mais desejados" com preço.
 * Tudo em `em` (o pai define font-size: 1.6cqw), para escalar como uma captura de tela.
 */

const SERIF = "font-[ui-serif,Georgia,'Times_New_Roman',serif]";

// Paleta: linho, tinta marrom, terracota e oliva.
const TINTA = "#2b211b";
const CORES = ["#d9c3a0", "#b5603f", "#6f7250", "#efe6d6"] as const;
const CORES_PRODUTO = [["#b5603f", "#efe6d6", "#6f7250"], ["#d2b077"]] as const;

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
          <Campanha />
          <span className="absolute left-[1.1em] top-[1em] font-mono text-[0.5em] uppercase tracking-[0.2em] text-[#2b211b]/65">
            {d.local}
          </span>
          <span className="absolute right-[1.1em] top-[1em] font-mono text-[0.5em] tracking-[0.12em] text-[#2b211b]/65">
            {d.contador}
          </span>

          {/* Ponto clicável sobre o vestido */}
          <span className="absolute left-[50%] top-[40%] grid size-[1.3em] -translate-x-1/2 place-items-center rounded-full bg-[#fbf6ee]/90 shadow-[0_0.2em_0.6em_rgb(43_33_27/0.25)]">
            <span className="size-[0.45em] rounded-full bg-[#b5603f]" />
          </span>

          {/* Cartão do look */}
          <div className="absolute bottom-[1.9em] left-[1em] flex w-[13.5em] items-center gap-[0.8em] bg-[#fbf6ee] p-[0.7em] shadow-[0_0.6em_1.6em_-0.6em_rgb(43_33_27/0.45)]">
            <div className="h-[2.7em] w-[2.1em] shrink-0 overflow-hidden bg-[#e5d2b6]">
              <MiniVestido />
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
                <div
                  className="relative min-h-0 flex-1 overflow-hidden"
                  style={{
                    backgroundImage:
                      i === 0 ? "linear-gradient(180deg,#ece2d2,#ddcdb6)" : "linear-gradient(180deg,#e3e0cd,#cfcbb2)",
                  }}
                >
                  {i === 0 ? <Camisa /> : <Bolsa />}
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

/** Caminho do vestido (reaproveitado na sombra projetada na parede). */
const VESTIDO =
  "M85 88 Q105 97 125 88 L123 122 C133 165 148 214 157 252 Q146 259 133 254 Q119 261 105 255 Q91 261 77 254 Q64 259 53 252 C62 214 77 165 87 122 Z";

/** Foto de campanha: parede de reboco ao sol, luz da janela, vestido de linho e um vaso com galho seco. */
function Campanha() {
  const sid = useSvgId();
  return (
    <svg viewBox="0 6 210 316" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id={sid("loja-parede")} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#efe0c8" />
          <stop offset="0.6" stopColor="#e3cba8" />
          <stop offset="1" stopColor="#d3b48c" />
        </linearGradient>
        <radialGradient id={sid("loja-brilho")} cx="0.3" cy="0.25" r="0.7">
          <stop offset="0" stopColor="#fff6e4" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff6e4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={sid("loja-luz")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7e8" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff7e8" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id={sid("loja-chao")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c09a72" />
          <stop offset="1" stopColor="#a98159" />
        </linearGradient>
        <linearGradient id={sid("loja-vestido")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fdf8f0" />
          <stop offset="0.55" stopColor="#f1e6d6" />
          <stop offset="1" stopColor="#d6c2a5" />
        </linearGradient>
        <linearGradient id={sid("loja-vaso")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c87b57" />
          <stop offset="1" stopColor="#8c4a30" />
        </linearGradient>
        <radialGradient id={sid("loja-vinheta")} cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.6" stopColor="#5a3b24" stopOpacity="0" />
          <stop offset="1" stopColor="#5a3b24" stopOpacity="0.22" />
        </radialGradient>
      </defs>

      {/* Parede e brilho quente */}
      <rect width="210" height="330" fill={`url(#${sid("loja-parede")})`} />
      <rect width="210" height="330" fill={`url(#${sid("loja-brilho")})`} />

      {/* Luz da janela batendo na parede, inclinada */}
      <g transform="skewX(-22) translate(70 0)" fill={`url(#${sid("loja-luz")})`} opacity="0.6">
        <rect x="80" y="30" width="34" height="86" />
        <rect x="118" y="30" width="34" height="86" />
        <rect x="80" y="120" width="34" height="86" />
        <rect x="118" y="120" width="34" height="86" />
      </g>

      {/* Rodapé e chão */}
      <rect y="262" width="210" height="6" fill="#e9d8bd" />
      <rect y="268" width="210" height="60" fill={`url(#${sid("loja-chao")})`} />
      <polygon points="40,268 120,268 96,328 0,328 0,300" fill="#f6e3c6" opacity="0.22" />

      {/* Sombra dura do sol (vestido e cabide) */}
      <g transform="translate(10 5)" fill="#6e4a2f" opacity="0.16">
        <path d={VESTIDO} />
        <path d="M105 52 L74 64 L136 64 Z" />
      </g>

      {/* Pino, gancho e cabide de madeira */}
      <circle cx="105" cy="33" r="3.2" fill="#8a5a3c" />
      <path
        d="M105 33 q4.5 0 4.5 5 q0 4 -4.5 6 L105 53"
        fill="none"
        stroke="#3b2a1f"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M105 52 L73 64.5 Q71.5 66.5 74 66.5 L136 66.5 Q138.5 66.5 137 64.5 Z" fill="#a46c45" />

      {/* Alças */}
      <path d="M89 66 L86.5 90 M121 66 L123.5 90" stroke="#d8c5a8" strokeWidth="1.4" />

      {/* Vestido de linho */}
      <path d={VESTIDO} fill={`url(#${sid("loja-vestido")})`} />
      <g fill="none" strokeLinecap="round">
        <path d="M96 93 Q97 106 96 120 M114 93 Q113 106 114 120" stroke="#cbb699" strokeWidth="0.6" />
        <path
          d="M95 128 C92 175 84 215 77 254 M104 128 C104 180 102 220 104 255 M114 127 C118 175 126 218 133 254 M120 126 C130 170 142 215 150 250"
          stroke="#bea888"
          strokeWidth="0.75"
          opacity="0.7"
        />
        <path
          d="M99 129 C98 178 94 218 90 256 M109 129 C111 178 114 218 118 256"
          stroke="#fffaf2"
          strokeWidth="1.3"
          opacity="0.8"
        />
      </g>
      {/* Barra: sombra do avesso dando volume à saia */}
      <path
        d="M55 250 Q64 256 77 251 Q91 258 105 252 Q119 258 133 251 Q146 256 155 250"
        fill="none"
        stroke="#c3ab8a"
        strokeWidth="1.4"
        opacity="0.7"
      />
      {/* Faixa da cintura com laço */}
      <path d="M86.3 120 Q105 127 123.7 120 L123.4 125 Q105 132 86.6 125 Z" fill="#c4ad8c" />
      <path
        d="M110 128 C112 141 109 153 113 166 M112.5 128 C119 139 118 151 123 161"
        fill="none"
        stroke="#c4ad8c"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Vaso de cerâmica com galho seco */}
      <g transform="translate(188 286) scale(0.8) translate(-182 -286)">
        <ellipse cx="182" cy="287" rx="17" ry="2.6" fill="#6e4a2f" opacity="0.3" />
        <g fill="none" stroke="#6b5338" strokeWidth="0.9" strokeLinecap="round">
          <path d="M180 230 C182 205 186 180 197 152" />
          <path d="M182 205 C174 192 168 182 163 170" />
          <path d="M186 182 C192 176 197 172 204 170" />
        </g>
        <g fill="#7d7b55">
          {[
            [196, 156, -30],
            [192, 166, 40],
            [168, 178, -50],
            [164, 172, 20],
            [199, 172, 10],
            [188, 190, 50],
            [175, 190, -40],
          ].map(([x, y, r]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="3.4" ry="1.3" transform={`rotate(${r} ${x} ${y})`} />
          ))}
        </g>
        <path
          d="M172 238 C162 250 162 276 170 286 L194 286 C202 276 202 250 192 238 Q196 232 192 228 L172 228 Q168 232 172 238 Z"
          fill={`url(#${sid("loja-vaso")})`}
        />
        <ellipse cx="182" cy="228" rx="10" ry="1.6" fill="#6f3a24" />
      </g>

      <rect y="6" width="210" height="316" fill={`url(#${sid("loja-vinheta")})`} />
    </svg>
  );
}

/** Miniatura do vestido no cartão do look. */
function MiniVestido() {
  return (
    <svg viewBox="50 60 110 205" preserveAspectRatio="xMidYMid slice" className="size-full">
      <path d={VESTIDO} fill="#f8f0e4" />
      <path d="M86.3 120 Q105 127 123.7 120 L123.4 125 Q105 132 86.6 125 Z" fill="#c4ad8c" />
    </svg>
  );
}

/** Foto de produto: camisa de linho terracota no cabide. */
function Camisa() {
  const sid = useSvgId();
  const corpo =
    "M36 27 L50 32 L64 27 Q74 29 79 34 Q84 52 87 73 L77 76 Q74 62 72 52 L72 95 Q50 99 28 95 L28 52 Q26 62 23 76 L13 73 Q16 52 21 34 Q26 29 36 27 Z";
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 size-full p-[6%]">
      <defs>
        <linearGradient id={sid("loja-camisa")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d08661" />
          <stop offset="1" stopColor="#a65b3c" />
        </linearGradient>
      </defs>
      <path d={corpo} fill="#6e4a2f" opacity="0.12" transform="translate(4 3)" />
      <path
        d="M50 6 q3.5 0 3.5 4 q0 3 -3.5 4.5 L50 19"
        fill="none"
        stroke="#3b2a1f"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path d="M50 18 L25 27.5 Q24 29 26 29 L74 29 Q76 29 75 27.5 Z" fill="#a46c45" />
      <path d={corpo} fill={`url(#${sid("loja-camisa")})`} />
      {/* Gola, carcela, botões e bolso */}
      <path
        d="M36 27 L50 32 L43 41 Z M64 27 L50 32 L57 41 Z"
        fill="#b8673f"
        stroke="#94492d"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path d="M50 32 L50 96" stroke="#8f4629" strokeWidth="0.6" />
      {[46, 58, 70, 82].map((y) => (
        <circle key={y} cx="51.6" cy={y} r="0.9" fill="#f3e6d6" />
      ))}
      <path d="M56 46 h9 v9 Q60.5 57 56 55 Z" fill="none" stroke="#94492d" strokeWidth="0.5" />
      <g fill="none" stroke="#8f4629" strokeWidth="0.5" opacity="0.55" strokeLinecap="round">
        <path d="M36 60 C37 72 35 84 36 95 M64 62 C63 74 65 85 64 95 M22 45 Q24 58 20 72 M78 45 Q76 58 80 72" />
      </g>
    </svg>
  );
}

/** Foto de produto: bolsa de palha trançada com alças de couro. */
function Bolsa() {
  const sid = useSvgId();
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 size-full p-[6%]">
      <defs>
        <pattern id={sid("loja-trama")} width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="5" height="5" fill="#d6b67c" />
          <path d="M0 2.5h5M2.5 0v5" stroke="#b8945a" strokeWidth="0.7" />
          <path d="M0 0l5 5" stroke="#e8cf9c" strokeWidth="0.5" opacity="0.7" />
        </pattern>
        <linearGradient id={sid("loja-bolsa-sombra")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff3d9" stopOpacity="0.25" />
          <stop offset="0.6" stopColor="#5a3b24" stopOpacity="0" />
          <stop offset="1" stopColor="#5a3b24" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <ellipse cx="52" cy="90" rx="34" ry="3" fill="#5a4a2f" opacity="0.2" />
      {/* Alça de trás */}
      <path d="M40 44 C40 20 62 20 62 44" fill="none" stroke="#5a3420" strokeWidth="2.4" />
      <path d="M24 44 L76 44 L82 86 Q52 93 18 86 Z" fill={`url(#${sid("loja-trama")})`} />
      <path d="M24 44 L76 44 L82 86 Q52 93 18 86 Z" fill={`url(#${sid("loja-bolsa-sombra")})`} />
      <path d="M24 44 L76 44 L76.8 50 L23.2 50 Z" fill="#b8915a" />
      {/* Alça da frente com presilhas de couro */}
      <path d="M34 47 C33 16 67 16 66 47" fill="none" stroke="#6e4029" strokeWidth="2.6" />
      <rect x="31.5" y="45" width="5" height="7" rx="0.8" fill="#6e4029" />
      <rect x="63.5" y="45" width="5" height="7" rx="0.8" fill="#6e4029" />
    </svg>
  );
}
