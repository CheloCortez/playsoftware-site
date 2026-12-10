import type { MiniSite } from "@/content/site";

/** Texto do exemplo "sistema" da vitrine do hero (marca fictícia). */
export const sistema = {
  kind: "sistema",
  word: "clínica inteira.",
  address: "app.clinicavida.com.br",
  tab: "Sistema",
  action: "Novo agendamento",
  brandName: "Clínica Vida",
  headline: "Agenda de hoje",
  /** Menu lateral; o primeiro é a página aberta. */
  items: ["Agenda", "Pacientes", "Financeiro", "Relatórios"],
  details: {
    brandNote: "Unidade Centro",
    menuLabel: "Menu",
    /** Contador ao lado do primeiro item do menu (consultas do dia). */
    menuBadge: "18",
    extraLabel: "Equipe",
    team: [
      { initials: "HC", name: "Dra. Helena", online: true },
      { initials: "AM", name: "Dr. André", online: true },
      { initials: "PR", name: "Dra. Paula", online: false },
    ],
    /** Cartão de lembretes automáticos, no pé da barra lateral. */
    reminders: { title: "Lembretes enviados", text: "14 de 18 pacientes já confirmaram", progress: 78 },
    user: { initials: "LS", name: "Larissa Souza", role: "Recepção" },
    date: "Quinta-feira, 10 de dezembro",
    search: "Buscar paciente…",
    kpis: [
      { label: "Consultas hoje", value: "18", delta: "+3", note: "vs. ontem" },
      { label: "Ocupação", value: "86", unit: "%", delta: "+8%", note: "na semana" },
      { label: "Recebido hoje", value: "18.450", delta: "+12%", note: "vs. média" },
    ],
    schedule: {
      title: "Consultas",
      count: "7 de 18",
      filters: ["Todos", "Dra. Helena", "Dr. André"],
      now: "10:24",
      nowLabel: "agora",
      rows: [
        { time: "08:30", initials: "LP", name: "Lucas P.", what: "Retorno", who: "Dr. André", status: "done" },
        { time: "09:15", initials: "AR", name: "Ana Clara R.", what: "Check-up anual", who: "Dra. Helena", status: "done" },
        { time: "10:00", initials: "BL", name: "Beatriz L.", what: "Ultrassom", who: "Dra. Paula", status: "now" },
        { time: "10:45", initials: "RM", name: "Rafael M.", what: "Cardiologia", who: "Dr. André", status: "wait" },
        { time: "11:30", initials: "JT", name: "Juliana T.", what: "Pediatria", who: "Dra. Helena", status: "ok" },
        { time: "13:00", initials: "PH", name: "Pedro H.", what: "Dermatologia", who: "Dra. Paula", status: "ok" },
        { time: "14:15", initials: "CF", name: "Camila F.", what: "Fisioterapia", who: "Dr. André", status: "ok" },
      ],
      statusLabels: {
        done: "Concluído",
        now: "Em atendimento",
        wait: "Aguardando",
        ok: "Confirmado",
      },
    },
    calendar: {
      month: "Dezembro 2026",
      weekdays: ["D", "S", "T", "Q", "Q", "S", "S"],
      /** Dias em branco antes do dia 1 (1º de dezembro de 2026 cai numa terça). */
      offset: 2,
      days: 31,
      today: 10,
      /** Dias com consultas marcadas (pontinho embaixo do número). */
      busy: [1, 2, 3, 4, 7, 8, 9, 11, 14, 15, 16, 17, 18, 21, 22],
      /** Quantas semanas do mês aparecem no desenho. */
      weeks: 5,
    },
    occupancy: {
      title: "Ocupação da semana",
      value: "86%",
      days: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
      /** Altura de cada barra em % (o índice `todayIndex` fica em destaque). */
      levels: [72, 88, 64, 86, 94, 41],
      todayIndex: 3,
    },
  },
} as const satisfies MiniSite;
