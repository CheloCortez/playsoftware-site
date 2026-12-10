import { sistema as data } from "@/content/minisites/sistema";
import { useSvgId } from "./svgId";

/**
 * Sistema de gestão da "Clínica Vida": barra lateral escura em azul-petróleo, área de trabalho
 * clara e clínica. Agenda do dia em linha do tempo (com a linha do "agora"), indicadores com
 * minigráficos, calendário do mês e ocupação da semana. Tudo em `em` para escalar como captura.
 */

const d = data.details;

type IconName = "agenda" | "pacientes" | "financeiro" | "relatorios" | "busca" | "sino" | "mais" | "relogio";

/** Ícones de traço fino, desenhados à mão (viewBox 24). */
const ICONES: Record<IconName, React.ReactNode> = {
  agenda: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8 14h3" />
    </>
  ),
  pacientes: (
    <>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M2.5 20c.8-3.6 3.3-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
      <path d="M15.5 5.2a3.4 3.4 0 0 1 0 6.6M18 14.8c1.9.7 3 2.3 3.5 5.2" />
    </>
  ),
  financeiro: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="3" />
      <path d="M3 10.5h18M7 15h3" />
    </>
  ),
  relatorios: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />
    </>
  ),
  busca: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  sino: (
    <>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" />
      <path d="M10 20.5a2.2 2.2 0 0 0 4 0" />
    </>
  ),
  mais: <path d="M12 5v14M5 12h14" />,
  relogio: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
};

const ICONE_MENU: IconName[] = ["agenda", "pacientes", "financeiro", "relatorios"];
const ICONE_KPI: IconName[] = ["agenda", "relatorios", "financeiro"];

function Icone({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {ICONES[name]}
    </svg>
  );
}

/** Degradês dos avatares dos pacientes (iniciais sobre círculo colorido). */
const AVATARES = [
  "linear-gradient(135deg,#fbd3c0,#f59e8b)",
  "linear-gradient(135deg,#c7d2fe,#93a5f5)",
  "linear-gradient(135deg,#a7e3e0,#4fb8b3)",
  "linear-gradient(135deg,#fde68a,#f5b94a)",
  "linear-gradient(135deg,#f5c6e0,#e58fbd)",
  "linear-gradient(135deg,#bfe3c8,#7cc496)",
  "linear-gradient(135deg,#d9cff7,#a993ea)",
];

/** Cor de cada situação da consulta: fundo do selo, texto e bolinha. */
const STATUS = {
  done: { chip: "bg-[#eef1f3] text-[#7a8a93]", dot: "bg-[#a9b6bd]" },
  now: { chip: "bg-[#dff1f3] text-[#0f6f7c]", dot: "bg-[#14a3b0]" },
  wait: { chip: "bg-[#fdf0dc] text-[#a0610f]", dot: "bg-[#f0a43a]" },
  ok: { chip: "bg-[#e4f4ec] text-[#237a50]", dot: "bg-[#3bb37a]" },
} as const;

/** Minigráficos dos indicadores (pontos de 0 a 100, desenhados como curva suave). */
const SPARKS = [
  [30, 42, 38, 55, 48, 62, 70, 66, 82],
  [50, 46, 58, 54, 66, 62, 74, 80, 86],
  [24, 36, 30, 44, 52, 48, 64, 72, 90],
];

/** Converte pontos em um caminho SVG suave (curvas de Bézier entre os pontos médios). */
function curva(pontos: readonly number[], w: number, h: number) {
  const passo = w / (pontos.length - 1);
  const xy = pontos.map((v, i) => [i * passo, h - (v / 100) * h] as const);
  let caminho = `M${xy[0][0]} ${xy[0][1]}`;
  for (let i = 1; i < xy.length; i++) {
    const [x0, y0] = xy[i - 1];
    const [x1, y1] = xy[i];
    const mx = (x0 + x1) / 2;
    caminho += ` C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`;
  }
  return caminho;
}

function Sparkline({ pontos, id }: { pontos: readonly number[]; id: string }) {
  const linha = curva(pontos, 100, 34);
  return (
    <svg viewBox="0 -3 100 40" preserveAspectRatio="none" className="h-full w-full overflow-visible">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14a3b0" stopOpacity="0.28" />
          <stop offset="1" stopColor="#14a3b0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${linha} L100 37 L0 37 Z`} fill={`url(#${id})`} />
      <path d={linha} fill="none" stroke="#14a3b0" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Marca da clínica: folha estilizada dentro de um quadrado com degradê. */
function Marca() {
  return (
    <span className="grid size-[2.2em] shrink-0 place-items-center rounded-[0.7em] bg-[linear-gradient(140deg,#5fd0d6,#138392)] shadow-[0_0.4em_1em_-0.3em_rgb(20_163_176/0.7)]">
      <svg viewBox="0 0 24 24" className="size-[1.3em]" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
        <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" fill="white" fillOpacity="0.18" />
        <path d="M8.5 11.5h2l1-2 1.6 4 1-2h1.4" />
      </svg>
    </span>
  );
}

function BarraLateral() {
  return (
    <aside className="flex w-[12.2em] shrink-0 flex-col bg-[linear-gradient(180deg,#0d2e35,#0a242a)] px-[1em] py-[1.4em] text-[#cfe3e6]">
      <div className="flex items-center gap-[0.65em] px-[0.3em]">
        <Marca />
        <div className="min-w-0 leading-tight">
          <p className="text-[1.05em] font-extrabold tracking-[-0.02em] text-white">{data.brandName}</p>
          <p className="text-[0.68em] text-[#7fa3a9]">{d.brandNote}</p>
        </div>
      </div>

      <p className="mt-[2em] px-[0.6em] text-[0.62em] font-semibold tracking-[0.08em] text-[#5f8389] uppercase">
        {d.menuLabel}
      </p>
      <nav className="mt-[0.6em] flex flex-col gap-[0.25em]">
        {data.items.map((item, i) => (
          <span
            key={item}
            className={`flex items-center gap-[0.7em] rounded-[0.65em] px-[0.7em] py-[0.62em] text-[0.82em] ${
              i === 0 ? "bg-white/[0.09] font-semibold text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]" : "text-[#9dbcc1]"
            }`}
          >
            <Icone name={ICONE_MENU[i]} className={`size-[1.35em] ${i === 0 ? "text-[#6fd6dc]" : ""}`} />
            <span className="flex-1">{item}</span>
            {i === 0 ? (
              <span className="rounded-full bg-[#14a3b0] px-[0.55em] py-[0.1em] text-[0.8em] font-bold text-white">
                {d.menuBadge}
              </span>
            ) : null}
          </span>
        ))}
      </nav>

      <p className="mt-[1.8em] px-[0.6em] text-[0.62em] font-semibold tracking-[0.08em] text-[#5f8389] uppercase">
        {d.extraLabel}
      </p>
      <div className="mt-[0.7em] flex flex-col gap-[0.7em] px-[0.6em]">
        {d.team.map((m, i) => (
          <span key={m.name} className="flex items-center gap-[0.6em] text-[0.78em] text-[#b5cfd3]">
            <span className="relative">
              <span
                className="grid size-[2.7em] place-items-center rounded-full text-[0.56em] font-bold text-[#0d2e35]"
                style={{ background: AVATARES[(i + 2) % AVATARES.length] }}
              >
                {m.initials}
              </span>
              <span
                className={`absolute -right-[0.05em] -bottom-[0.05em] size-[0.45em] rounded-full ring-[0.12em] ring-[#0c2a30] ${
                  m.online ? "bg-[#4fd39a]" : "bg-[#5f7479]"
                }`}
              />
            </span>
            {m.name}
          </span>
        ))}
      </div>

      <div className="mt-auto rounded-[0.9em] bg-[linear-gradient(150deg,rgb(95_208_214/0.18),rgb(95_208_214/0.04))] p-[0.8em] shadow-[inset_0_0_0_1px_rgb(111_214_220/0.15)]">
        <p className="flex items-center gap-[0.45em] text-[0.7em] font-semibold text-white">
          <Icone name="sino" className="size-[1.2em] text-[#6fd6dc]" />
          {d.reminders.title}
        </p>
        <p className="mt-[0.4em] text-[0.62em] leading-snug text-[#9dbcc1]">{d.reminders.text}</p>
        <div className="mt-[0.6em] h-[0.3em] overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[linear-gradient(90deg,#5fd0d6,#a7f0e6)]"
            style={{ width: `${d.reminders.progress}%` }}
          />
        </div>
      </div>

      <div className="mt-[0.7em] flex items-center gap-[0.6em] rounded-[0.8em] bg-white/[0.06] p-[0.6em]">
        <span className="grid size-[2em] place-items-center rounded-full bg-[linear-gradient(135deg,#ffd9b8,#f2a77a)] text-[0.75em] font-bold text-[#5a2e12]">
          {d.user.initials}
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[0.74em] font-semibold text-white">{d.user.name}</p>
          <p className="text-[0.62em] text-[#7fa3a9]">{d.user.role}</p>
        </div>
      </div>
    </aside>
  );
}

function Topo() {
  return (
    <header className="flex items-end justify-between gap-[1em]">
      <div>
        <p className="text-[0.72em] font-medium text-[#6b7f88]">{d.date}</p>
        <p className="mt-[0.15em] text-[2em] leading-none font-extrabold tracking-[-0.04em] text-[#0d2229]">
          {data.headline}
        </p>
      </div>
      <div className="flex items-center gap-[0.6em]">
        <span className="flex h-[2.4em] w-[13em] items-center gap-[0.5em] rounded-full whitespace-nowrap bg-white px-[0.9em] text-[0.74em] text-[#8a9aa2] shadow-[0_0_0_1px_#e3e9ec]">
          <Icone name="busca" className="size-[1.2em]" />
          {d.search}
        </span>
        <span className="relative grid size-[1.8em] place-items-center rounded-full bg-white text-[#3f5660] shadow-[0_0_0_1px_#e3e9ec]">
          <Icone name="sino" className="size-[0.95em]" />
          <span className="absolute top-[0.35em] right-[0.4em] size-[0.32em] rounded-full bg-[#f0763a]" />
        </span>
        <span className="flex h-[2.3em] items-center gap-[0.4em] rounded-full bg-[linear-gradient(180deg,#17a5b2,#0f8593)] px-[1.05em] text-[0.8em] font-semibold text-white shadow-[0_0.5em_1.2em_-0.4em_rgb(15_133_147/0.8),inset_0_1px_0_rgb(255_255_255/0.25)]">
          <Icone name="mais" className="size-[1.1em]" />
          {data.action}
        </span>
      </div>
    </header>
  );
}

function Indicadores() {
  const sid = useSvgId();
  return (
    <div className="grid grid-cols-3 gap-[0.9em]">
      {d.kpis.map((k, i) => (
        <div
          key={k.label}
          className="flex items-stretch justify-between gap-[0.6em] rounded-[1em] bg-white p-[1em] shadow-[0_0_0_1px_#e6ecee,0_0.6em_1.4em_-0.9em_rgb(13_46_53/0.25)]"
        >
          <div className="min-w-0">
            <p className="flex items-center gap-[0.5em] text-[0.7em] font-medium text-[#6b7f88]">
              <span className="grid size-[1.9em] place-items-center rounded-[0.55em] bg-[#e6f5f6] text-[#0f8593]">
                <Icone name={ICONE_KPI[i]} className="size-[1.15em]" />
              </span>
              {k.label}
            </p>
            <p className="mt-[0.45em] text-[1.75em] leading-none font-extrabold tracking-[-0.035em] text-[#0d2229] tabular-nums">
              {k.value}
              {"unit" in k ? <span className="text-[0.6em] text-[#8a9aa2]">{k.unit}</span> : null}
            </p>
            <p className="mt-[0.6em] flex items-center gap-[0.4em] text-[0.62em] text-[#8a9aa2]">
              <span className="rounded-full bg-[#e4f4ec] px-[0.5em] py-[0.1em] font-bold text-[#237a50]">{k.delta}</span>
              {k.note}
            </p>
          </div>
          <div className="w-[42%] self-end pb-[0.2em]">
            <div className="h-[2.6em]">
              <Sparkline pontos={SPARKS[i]} id={sid(`sistema-spark-${i}`)} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Agenda() {
  const s = d.schedule;
  return (
    <div className="flex min-h-0 flex-col rounded-[1em] bg-white shadow-[0_0_0_1px_#e6ecee,0_0.6em_1.4em_-0.9em_rgb(13_46_53/0.25)]">
      <div className="flex items-center justify-between px-[1.1em] pt-[0.95em] pb-[0.7em]">
        <p className="flex items-baseline gap-[0.5em]">
          <span className="text-[0.95em] font-bold tracking-[-0.02em] text-[#0d2229]">{s.title}</span>
          <span className="text-[0.66em] text-[#8a9aa2]">{s.count}</span>
        </p>
        <div className="flex rounded-full bg-[#f0f4f5] p-[0.2em] text-[0.62em] font-semibold">
          {s.filters.map((f, i) => (
            <span
              key={f}
              className={`rounded-full px-[0.8em] py-[0.3em] ${i === 0 ? "bg-white text-[#0d2229] shadow-[0_1px_2px_rgb(13_46_53/0.15)]" : "text-[#7a8a93]"}`}
            >
              {f}
            </span>
          ))}
        </div>
      </div>
      <div className="relative flex flex-col px-[0.6em]">
        {s.rows.map((r, i) => {
          const st = STATUS[r.status];
          const agora = r.status === "now";
          return (
            <div key={r.time}>
              {/* Linha do "agora", logo depois da consulta em andamento. */}
              {i > 0 && s.rows[i - 1].status === "now" ? (
                <div className="relative my-[0.1em] flex items-center gap-[0.4em] pl-[0.5em]">
                  <span className="rounded-full bg-[#f0763a] px-[0.5em] py-[0.1em] text-[0.56em] font-bold text-white tabular-nums">
                    {s.now}
                  </span>
                  <span className="h-px flex-1 bg-[#f0763a]/70" />
                </div>
              ) : null}
              <div
                className={`flex items-center gap-[0.75em] rounded-[0.7em] px-[0.5em] py-[0.5em] ${
                  agora ? "bg-[#effafa] shadow-[inset_0_0_0_1px_#cbeaec]" : ""
                } ${r.status === "done" ? "opacity-60" : ""}`}
              >
                <span className="w-[3.2em] text-[0.7em] font-semibold text-[#51666f] tabular-nums">{r.time}</span>
                <span className={`relative h-[2.1em] w-[0.22em] rounded-full ${st.dot}`} />
                <span
                  className="grid size-[2.1em] shrink-0 place-items-center rounded-full text-[0.68em] font-bold text-[#24343a]"
                  style={{ background: AVATARES[i % AVATARES.length] }}
                >
                  {r.initials}
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[0.78em] font-semibold text-[#0d2229]">{r.name}</p>
                  <p className="truncate text-[0.64em] text-[#7a8a93]">
                    {r.what} · {r.who}
                  </p>
                </div>
                <span
                  className={`flex items-center gap-[0.4em] rounded-full px-[0.65em] py-[0.25em] text-[0.6em] font-semibold whitespace-nowrap ${st.chip}`}
                >
                  <span className={`relative size-[0.5em] rounded-full ${st.dot}`}>
                    {agora ? (
                      <span className={`absolute inset-0 rounded-full ${st.dot} motion-safe:animate-ping`} />
                    ) : null}
                  </span>
                  {s.statusLabels[r.status]}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Calendario() {
  const c = d.calendar;
  const busy: readonly number[] = c.busy;
  const celulas = Array.from({ length: c.weeks * 7 }, (_, i) => i - c.offset + 1);
  return (
    <div className="rounded-[1em] bg-white p-[1em] shadow-[0_0_0_1px_#e6ecee,0_0.6em_1.4em_-0.9em_rgb(13_46_53/0.25)]">
      <div className="flex items-center justify-between">
        <p className="text-[0.82em] font-bold tracking-[-0.02em] text-[#0d2229]">{c.month}</p>
        <span className="flex gap-[0.3em] text-[#8a9aa2]">
          <svg viewBox="0 0 24 24" className="size-[1em]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="m14 7-5 5 5 5" />
          </svg>
          <svg viewBox="0 0 24 24" className="size-[1em]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="m10 7 5 5-5 5" />
          </svg>
        </span>
      </div>
      <div className="mt-[0.7em] grid grid-cols-7 gap-y-[0.25em] text-center">
        {c.weekdays.map((w, i) => (
          <span key={i} className="text-[0.55em] font-semibold text-[#9aa9b0]">
            {w}
          </span>
        ))}
        {celulas.map((dia, i) => {
          const valido = dia >= 1 && dia <= c.days;
          const hoje = dia === c.today;
          return (
            <span key={i} className="flex flex-col items-center">
              <span
                className={`grid size-[1.9em] place-items-center rounded-full text-[0.62em] tabular-nums ${
                  hoje
                    ? "bg-[#0d2e35] font-bold text-white"
                    : valido
                      ? dia < c.today
                        ? "text-[#a9b6bd]"
                        : "font-medium text-[#24343a]"
                      : ""
                }`}
              >
                {valido ? dia : ""}
              </span>
              <span
                className={`mt-[0.05em] size-[0.22em] rounded-full ${valido && busy.includes(dia) ? (hoje ? "bg-[#f0763a]" : "bg-[#14a3b0]") : "bg-transparent"}`}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}

function Ocupacao() {
  const o = d.occupancy;
  return (
    <div className="flex flex-col rounded-[1em] bg-white p-[1em] shadow-[0_0_0_1px_#e6ecee,0_0.6em_1.4em_-0.9em_rgb(13_46_53/0.25)]">
      <div className="flex items-baseline justify-between">
        <p className="text-[0.82em] font-bold tracking-[-0.02em] text-[#0d2229]">{o.title}</p>
        <p className="text-[0.95em] font-extrabold tracking-[-0.03em] text-[#0f8593]">{o.value}</p>
      </div>
      <div className="mt-[0.8em] flex h-[5.2em] items-end gap-[0.45em]">
        {o.levels.map((v, i) => (
          <div key={o.days[i]} className="flex h-full flex-1 flex-col items-center justify-end gap-[0.3em]">
            <div className="relative w-full flex-1 overflow-hidden rounded-[0.4em] bg-[#f0f4f5]">
              <div
                className={`absolute inset-x-0 bottom-0 rounded-[0.4em] ${
                  i === o.todayIndex
                    ? "bg-[linear-gradient(180deg,#2fc0cb,#0f8593)]"
                    : "bg-[linear-gradient(180deg,#bfe7ea,#9fd8dd)]"
                }`}
                style={{ height: `${v}%` }}
              />
            </div>
            <span className={`text-[0.52em] ${i === o.todayIndex ? "font-bold text-[#0d2229]" : "text-[#9aa9b0]"}`}>
              {o.days[i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Sistema() {
  return (
    <div className="flex h-full bg-[#0a242a] font-sans">
      <BarraLateral />
      {/* Área de trabalho: cantos arredondados "encaixados" na barra lateral. */}
      <main className="flex min-w-0 flex-1 flex-col gap-[1.1em] overflow-hidden rounded-l-[1.4em] bg-[linear-gradient(180deg,#f6f9f9,#eef3f4)] px-[1.6em] pt-[1.4em]">
        <Topo />
        <Indicadores />
        <div className="grid min-h-0 flex-1 grid-cols-[1.75fr_1fr] gap-[0.9em]">
          <Agenda />
          <div className="flex flex-col gap-[0.9em]">
            <Calendario />
            <Ocupacao />
          </div>
        </div>
      </main>
    </div>
  );
}
