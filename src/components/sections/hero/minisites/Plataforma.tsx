import { useSvgId } from "./svgId";
import { plataforma as data } from "@/content/minisites/plataforma";

/*
 * "Fluxo": landing de uma startup de automação financeira. Página clara e arejada, tinta
 * violeta-escura, um violeta elétrico de destaque e menta só para dinheiro entrando. O lado
 * direito é o produto "flutuando" em camadas: painel de fluxo de caixa, aviso de Pix, boleto
 * agendado e um selo de conciliação. Tudo em `em` para escalar como uma captura de tela.
 */

const d = data.details;
const cut = data.headline.indexOf(d.emphasis);
const headlineStart = cut >= 0 ? data.headline.slice(0, cut) : data.headline;
const headlineEnd = cut >= 0 ? d.emphasis : "";

// Curva do saldo (realizado) e da previsão, já suavizadas (Catmull-Rom → Bézier), viewBox 300×110.
// O SVG mantém a proporção, então as linhas engrossam junto com a janela, como numa captura.
const REAL =
  "M0 96 C4.4 94.7 17.8 88.8 26.7 88 C35.6 87.2 44.4 93 53.3 91 C62.2 89 71.1 77.8 80 76 C88.9 74.2 97.8 82 106.7 80 C115.6 78 124.4 66.2 133.3 64 C142.2 61.8 151.1 69.3 160 67 C168.9 64.7 177.8 52.2 186.7 50 C195.6 47.8 204.4 56 213.3 54 C222.2 52 235.6 40.7 240 38";
const FORECAST = "M240 38 C243.3 37.2 253.3 35.2 260 33 C266.7 30.8 273.3 27.8 280 25 C286.7 22.2 296.7 17.5 300 16";

const AVATAR_BG = [
  "bg-[linear-gradient(135deg,#c4b5fd,#7c5cff)]",
  "bg-[linear-gradient(135deg,#99f6e4,#14b8a6)]",
  "bg-[linear-gradient(135deg,#fed7aa,#fb923c)]",
  "bg-[linear-gradient(135deg,#fbcfe8,#db2777)]",
];

/** Marca do Fluxo: duas ondas que se encontram, num quadrado arredondado. */
function Mark({ className }: { className?: string }) {
  const sid = useSvgId();
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <defs>
        <linearGradient id={sid("fluxo-mark")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b6cff" />
          <stop offset="1" stopColor="#4c1dff" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="7" fill={`url(#${sid("fluxo-mark")})`} />
      <path d="M5.5 9.5c3-2.6 5.6 2.6 8.6 0s3.4-1.6 4.4-.6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M5.5 15c3-2.6 5.6 2.6 8.6 0s3.4-1.6 4.4-.6" fill="none" stroke="#5ff2c6" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Logos fictícios da faixa de clientes: um glifo geométrico + nome. */
const LOGO_GLYPHS = [
  <circle key="c" cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="2" />,
  <path key="t" d="M6 1 11 11H1Z" fill="currentColor" />,
  <path key="s" d="M1 6a5 5 0 0 1 10 0H1Z" fill="currentColor" />,
  <path key="v" d="M1 1h4l1 6 1-6h4L7.5 11h-3Z" fill="currentColor" />,
  <rect key="r" x="1.5" y="1.5" width="9" height="9" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />,
];

function Check() {
  return (
    <svg viewBox="0 0 12 12" className="size-[0.95em] shrink-0">
      <circle cx="6" cy="6" r="6" fill="#d9fbef" />
      <path d="M3.4 6.2 5.2 8l3.4-3.8" fill="none" stroke="#0e9f7c" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Plataforma() {
  const sid = useSvgId();
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[#f7f5fd] font-sans text-[#160f2e]">
      {/* Fundo: malha de brilhos suaves + grade pontilhada que some nas bordas. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(38em_26em_at_78%_42%,rgb(124_92_255/0.28),transparent_62%),radial-gradient(22em_18em_at_96%_88%,rgb(45_212_170/0.26),transparent_65%),radial-gradient(26em_16em_at_8%_-6%,rgb(253_186_116/0.28),transparent_65%),radial-gradient(20em_14em_at_48%_108%,rgb(196_181_253/0.35),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(22_15_46/0.11)_0.06em,transparent_0.08em)] bg-[length:1.6em_1.6em] [mask-image:radial-gradient(30em_22em_at_72%_45%,#000,transparent_75%)]" />
      {/* Órbitas finas atrás do produto. */}
      <svg viewBox="0 0 400 400" className="pointer-events-none absolute right-[-4em] top-[2.5em] w-[36em] text-[#7c5cff]">
        <circle cx="200" cy="200" r="198" fill="none" stroke="currentColor" strokeOpacity="0.14" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeOpacity="0.12" />
        <circle cx="348" cy="100" r="4" fill="#2dd4aa" />
        <circle cx="62" cy="268" r="3" fill="#7c5cff" />
      </svg>

      {/* Navegação: marca, links numa pílula translúcida e ações. */}
      <header className="relative z-10 flex items-center justify-between px-[2.4em] pt-[1.4em]">
        <span className="flex items-center gap-[0.45em] text-[1.3em] font-bold tracking-[-0.04em]">
          <Mark className="size-[1.25em]" />
          {data.brandName}
        </span>
        <nav className="flex items-center gap-[0.2em] rounded-full border border-[#160f2e]/[0.07] bg-white/70 p-[0.3em] text-[0.78em] font-medium text-[#160f2e]/70 shadow-[0_0.2em_0.8em_-0.3em_rgb(22_15_46/0.12)]">
          {d.nav.map((link, i) => (
            <span
              key={link}
              className={`rounded-full px-[1em] py-[0.45em] ${i === 0 ? "bg-[#160f2e]/[0.06] text-[#160f2e]" : ""}`}
            >
              {link}
            </span>
          ))}
        </nav>
        <span className="flex items-center gap-[1.1em] text-[0.82em] font-semibold">
          <span className="text-[#160f2e]/75">{d.login}</span>
          <span className="flex items-center gap-[0.45em] rounded-full bg-[#160f2e] py-[0.6em] pl-[1.15em] pr-[0.6em] text-white shadow-[0_0.5em_1.2em_-0.5em_rgb(22_15_46/0.6)]">
            {data.action}
            <span className="grid size-[1.35em] place-items-center rounded-full bg-[#7c5cff]">
              <svg viewBox="0 0 10 10" className="size-[0.7em]">
                <path d="M2 5h6M5.5 2.5 8 5 5.5 7.5" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </span>
      </header>

      <div className="relative flex-1">
        {/* Coluna da esquerda: mensagem, ações e prova social. */}
        <div className="absolute left-[2.4em] top-[2.6em] w-[27em]">
          <span className="inline-flex items-center gap-[0.6em] rounded-full border border-[#7c5cff]/20 bg-white/80 py-[0.3em] pl-[0.3em] pr-[0.9em] text-[0.74em] font-medium text-[#160f2e]/80">
            <span className="rounded-full bg-[#7c5cff] px-[0.7em] py-[0.2em] font-semibold text-white">
              {d.announcement.tag}
            </span>
            {d.announcement.text}
            <span className="text-[#7c5cff]">→</span>
          </span>
          <p className="mt-[0.45em] text-[3.55em] font-semibold leading-[0.98] tracking-[-0.05em]">
            {headlineStart}
            <span className="bg-[linear-gradient(100deg,#6a3dff_10%,#9b6bff_55%,#17c79b_100%)] bg-clip-text text-transparent">
              {headlineEnd}
            </span>
          </p>
          <p className="mt-[1.1em] max-w-[24em] text-[1em] leading-[1.45] text-[#160f2e]/62">{d.subtitle}</p>

          <div className="mt-[1.5em] flex items-center gap-[0.7em] text-[0.9em] font-semibold">
            <span className="rounded-full bg-[linear-gradient(180deg,#8566ff,#5b2fff)] px-[1.5em] py-[0.85em] text-white shadow-[0_0.7em_1.6em_-0.6em_rgb(91_47_255/0.75),inset_0_0.06em_0_rgb(255_255_255/0.35)]">
              {data.action}
            </span>
            <span className="flex items-center gap-[0.55em] rounded-full border border-[#160f2e]/10 bg-white/80 py-[0.85em] pl-[0.95em] pr-[1.4em]">
              <span className="grid size-[1.3em] place-items-center rounded-full bg-[#160f2e]">
                <svg viewBox="0 0 10 10" className="ml-[0.08em] size-[0.55em]">
                  <path d="M2 1.2v7.6L8.6 5Z" fill="#fff" />
                </svg>
              </span>
              {d.secondary}
            </span>
          </div>

          <div className="mt-[1.3em] flex items-center gap-[0.55em] text-[0.74em] text-[#160f2e]/60">
            <Check />
            <span>{d.plansNote}</span>
            <span className="mx-[0.3em] h-[1em] w-px bg-[#160f2e]/15" />
            <span>{d.plansLabel}</span>
            <span className="flex gap-[0.3em]">
              {data.items.map((plan, i) => (
                <span
                  key={plan}
                  className={`rounded-full px-[0.65em] py-[0.15em] font-semibold ${
                    i === 1 ? "bg-[#160f2e] text-white" : "border border-[#160f2e]/12 bg-white/70 text-[#160f2e]/75"
                  }`}
                >
                  {plan}
                </span>
              ))}
            </span>
          </div>

        </div>

        {/* Coluna da direita: o produto em camadas. */}
        <div className="absolute left-[32em] top-[1.6em] h-[26em] w-[30em]">
          {/* Painel principal: fluxo de caixa. */}
          <div className="absolute left-[1em] top-[2.6em] w-[27.5em] rounded-[1.3em] border border-white bg-white/90 p-[0.35em] shadow-[0_2.4em_4em_-1.6em_rgb(60_30_160/0.45),0_0_0_0.06em_rgb(22_15_46/0.06)]">
            <div className="rounded-[1em] bg-white px-[1.3em] pb-[1.1em] pt-[1em]">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-[0.55em]">
                  <span className="grid size-[1.7em] place-items-center rounded-[0.5em] bg-[#f1edff] text-[0.72em] font-bold text-[#5b2fff]">
                    {d.dashboard.company.slice(0, 1)}
                  </span>
                  <span className="leading-[1.15]">
                    <span className="block text-[0.6em] text-[#160f2e]/50">{d.dashboard.company}</span>
                    <span className="block text-[0.82em] font-semibold">{d.dashboard.title}</span>
                  </span>
                </span>
                <span className="flex rounded-full bg-[#f4f2fa] p-[0.2em] text-[0.6em] font-semibold text-[#160f2e]/55">
                  {d.dashboard.periods.map((p, i) => (
                    <span
                      key={p}
                      className={`rounded-full px-[0.8em] py-[0.3em] ${
                        i === d.dashboard.periods.length - 1 ? "bg-white text-[#160f2e] shadow-[0_0.1em_0.3em_rgb(22_15_46/0.12)]" : ""
                      }`}
                    >
                      {p}
                    </span>
                  ))}
                </span>
              </div>

              <div className="mt-[0.9em] flex items-end justify-between">
                <span>
                  <span className="block text-[0.62em] text-[#160f2e]/50">{d.dashboard.balanceLabel}</span>
                  <span className="mt-[0.1em] block text-[2.05em] font-semibold leading-none tracking-[-0.045em] tabular-nums">
                    {d.dashboard.balance}
                    <span className="text-[#160f2e]/35">{d.dashboard.cents}</span>
                  </span>
                </span>
                <span className="mb-[0.2em] flex items-center gap-[0.4em] text-[0.62em]">
                  <span className="rounded-full bg-[#dcfaef] px-[0.6em] py-[0.2em] font-bold text-[#0c8f6f]">
                    ↗ {d.dashboard.delta}
                  </span>
                  <span className="text-[#160f2e]/45">{d.dashboard.deltaNote}</span>
                </span>
              </div>

              {/* Gráfico de área: realizado (cheio) + previsão (tracejada). */}
              <div className="relative mt-[0.7em]">
                <svg viewBox="0 0 300 110" className="block h-auto w-full overflow-visible">
                  <defs>
                    <linearGradient id={sid("fluxo-area")} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#7c5cff" stopOpacity="0.32" />
                      <stop offset="1" stopColor="#7c5cff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id={sid("fluxo-line")} x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#a48bff" />
                      <stop offset="1" stopColor="#5b2fff" />
                    </linearGradient>
                  </defs>
                  {[22, 50, 78].map((y) => (
                    <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#160f2e" strokeOpacity="0.07" strokeWidth="0.6" strokeDasharray="3 4" />
                  ))}
                  <rect x="240" y="0" width="60" height="110" fill="#7c5cff" fillOpacity="0.045" />
                  <path d={`${REAL} L240 110 L0 110 Z`} fill={`url(#${sid("fluxo-area")})`} />
                  <path d={REAL} fill="none" stroke={`url(#${sid("fluxo-line")})`} strokeWidth="1.7" strokeLinecap="round" />
                  <path d={FORECAST} fill="none" stroke="#17c79b" strokeWidth="1.6" strokeDasharray="3.5 3.5" strokeLinecap="round" />
                  <line x1="240" x2="240" y1="38" y2="110" stroke="#5b2fff" strokeOpacity="0.35" strokeWidth="0.7" strokeDasharray="2 3" />
                </svg>
                {d.dashboard.axis.map((label, i) => (
                  <span
                    key={label}
                    className="absolute left-0 -translate-y-[115%] text-[0.5em] text-[#160f2e]/35 tabular-nums"
                    style={{ top: `${[20, 45.5, 71][i]}%` }}
                  >
                    {label}
                  </span>
                ))}
                {/* Ponto de "hoje" (fora do SVG esticado, para continuar redondo). */}
                <span className="absolute left-[80%] top-[34.5%] size-[0.75em] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.18em] border-white bg-[#5b2fff] shadow-[0_0_0_0.35em_rgb(124_92_255/0.18)]" />
                <span className="absolute right-[0.2em] top-[-0.2em] rounded-full bg-[#160f2e] px-[0.6em] py-[0.2em] text-[0.55em] font-semibold text-white">
                  {d.dashboard.forecast}
                </span>
              </div>
              <div className="relative mt-[0.5em] h-[1em] text-[0.56em] text-[#160f2e]/40">
                {d.dashboard.months.map((m, i, all) => (
                  <span
                    key={m}
                    className={`absolute top-0 ${i === 0 ? "" : i === all.length - 1 ? "-translate-x-full" : "-translate-x-1/2"} ${
                      i === all.length - 2 ? "font-semibold text-[#5b2fff]" : ""
                    }`}
                    style={{ left: `${(i / (all.length - 1)) * 100}%` }}
                  >
                    {m}
                  </span>
                ))}
              </div>

            </div>
          </div>

          {/* Aviso de Pix chegando, por cima do canto do painel. */}
          <div className="absolute right-[0.2em] top-0 flex w-[14em] items-center gap-[0.7em] rounded-[1em] border border-white/80 bg-[#160f2e] px-[0.85em] py-[0.7em] text-white shadow-[0_1.4em_2.6em_-1em_rgb(22_15_46/0.6)] rotate-[2deg]">
            <span className="grid size-[2.1em] shrink-0 place-items-center rounded-[0.65em] bg-[linear-gradient(135deg,#5ff2c6,#14b88f)]">
              <svg viewBox="0 0 16 16" className="size-[1.05em]">
                <path d="M8 1.5 14.5 8 8 14.5 1.5 8Z" fill="none" stroke="#06352a" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M8 5 11 8 8 11 5 8Z" fill="#06352a" />
              </svg>
            </span>
            <span className="min-w-0 flex-1 leading-[1.2]">
              <span className="flex justify-between text-[0.6em] text-white/55">
                <span className="font-semibold text-white">{d.toast.title}</span>
                {d.toast.time}
              </span>
              <span className="block text-[0.95em] font-semibold tabular-nums text-[#5ff2c6]">{d.toast.amount}</span>
              <span className="block text-[0.58em] text-white/55">{d.toast.from}</span>
            </span>
          </div>

          {/* Boleto agendado, saindo pela esquerda do painel. */}
          <div className="absolute left-[-2.4em] top-[20.3em] w-[14.8em] rounded-[1em] border border-white bg-white px-[0.95em] py-[0.85em] shadow-[0_1.6em_3em_-1.2em_rgb(60_30_160/0.45),0_0_0_0.06em_rgb(22_15_46/0.06)] rotate-[-2deg]">
            <div className="flex items-center justify-between text-[0.58em]">
              <span className="flex items-center gap-[0.5em] font-semibold text-[#5b2fff]">
                <span className="size-[0.6em] rounded-full bg-[#7c5cff] shadow-[0_0_0_0.3em_rgb(124_92_255/0.18)]" />
                {d.invoice.label}
              </span>
              <span className="text-[#160f2e]/45">{d.invoice.number}</span>
            </div>
            <div className="mt-[0.6em] flex items-end justify-between">
              <span className="leading-[1.2]">
                <span className="block text-[0.8em] font-semibold">{d.invoice.supplier}</span>
                <span className="block text-[0.58em] text-[#160f2e]/50">{d.invoice.due}</span>
              </span>
              <span className="text-[1.05em] font-semibold tracking-[-0.03em] tabular-nums">{d.invoice.amount}</span>
            </div>
            <div className="mt-[0.7em] flex items-center justify-between border-t border-dashed border-[#160f2e]/12 pt-[0.6em]">
              <span className="text-[0.58em] text-[#160f2e]/65">{d.invoice.auto}</span>
              <span className="flex h-[0.95em] w-[1.7em] items-center justify-end rounded-full bg-[#17c79b] p-[0.12em]">
                <span className="size-[0.72em] rounded-full bg-white shadow-[0_0.05em_0.15em_rgb(0_0_0/0.2)]" />
              </span>
            </div>
          </div>

          {/* Selo de conciliação com anel de progresso. */}
          <div className="absolute right-[0.4em] top-[22.8em] flex items-center gap-[0.6em] rounded-full border border-white bg-white/95 py-[0.4em] pl-[0.4em] pr-[1em] shadow-[0_1.2em_2.4em_-1em_rgb(60_30_160/0.4)]">
            <svg viewBox="0 0 36 36" className="size-[2.3em] -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="#efeafe" strokeWidth="4.5" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="#7c5cff" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="81 94.2" />
            </svg>
            <span className="leading-[1.15]">
              <span className="block text-[0.95em] font-bold tracking-[-0.03em]">{d.metric.value}</span>
              <span className="block text-[0.56em] text-[#160f2e]/55">{d.metric.label}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Faixa de clientes. */}
      <footer className="relative z-10 flex items-center gap-[2em] border-t border-[#160f2e]/[0.06] bg-white/40 px-[2.4em] py-[1em]">
        <div className="flex shrink-0 items-center gap-[0.7em]">
          <span className="flex">
            {AVATAR_BG.map((bg) => (
              <span
                key={bg}
                className={`-ml-[0.5em] size-[1.75em] overflow-hidden rounded-full border-[0.13em] border-[#f7f5fd] first:ml-0 ${bg}`}
              >
                <svg viewBox="0 0 20 20" className="size-full">
                  <circle cx="10" cy="8" r="3.6" fill="#fff" fillOpacity="0.9" />
                  <path d="M3 20c.6-4.4 3.4-6.6 7-6.6s6.4 2.2 7 6.6Z" fill="#fff" fillOpacity="0.9" />
                </svg>
              </span>
            ))}
          </span>
          <span className="leading-[1.2]">
            <span className="flex items-center gap-[0.15em] text-[0.7em] text-[#f5a524]">
              {[0, 1, 2, 3, 4].map((s) => (
                <svg key={s} viewBox="0 0 12 12" className="size-[1em]">
                  <path d="m6 .8 1.6 3.4 3.7.4-2.8 2.5.8 3.7L6 9 2.7 10.8l.8-3.7L.7 4.6l3.7-.4Z" fill="currentColor" />
                </svg>
              ))}
              <span className="ml-[0.4em] font-bold text-[#160f2e]">{d.rating.score}</span>
            </span>
            <span className="text-[0.7em] text-[#160f2e]/55">{d.rating.text}</span>
          </span>
        </div>
        <span className="h-[2em] w-px shrink-0 bg-[#160f2e]/10" />
        <span className="flex flex-1 items-center justify-between text-[#160f2e]/45">
          {d.logos.map((name, i) => (
            <span key={name} className="flex items-center gap-[0.4em] text-[0.85em] font-bold tracking-[-0.03em]">
              <svg viewBox="0 0 12 12" className="size-[0.85em]">
                {LOGO_GLYPHS[i % LOGO_GLYPHS.length]}
              </svg>
              {name}
            </span>
          ))}
        </span>
      </footer>
    </div>
  );
}
