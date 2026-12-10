import type { MiniSite } from "@/content/site";

/** Texto do exemplo "plataforma" da vitrine do hero (marca fictícia). */
export const plataforma = {
  kind: "plataforma",
  word: "startup de software.",
  address: "fluxo.app",
  tab: "Plataforma online",
  action: "Teste grátis",
  brandName: "Fluxo",
  headline: "O financeiro da sua empresa no piloto automático.",
  /** Planos, mostrados embaixo dos botões; o do meio é o destacado. */
  items: ["Básico", "Pro", "Empresa"],
  details: {
    /** Trecho final do `headline` que ganha o degradê (precisa existir no `headline`). */
    emphasis: "piloto automático.",
    nav: ["Produto", "Planos", "Clientes", "Ajuda"],
    login: "Entrar",
    announcement: { tag: "Novo", text: "Conciliação de Pix em tempo real" },
    subtitle: "Boletos, Pix e notas fiscais se organizam sozinhos. Você só aprova o que importa.",
    secondary: "Ver como funciona",
    plansLabel: "Planos",
    plansNote: "14 dias grátis, sem cartão",
    rating: { score: "4,9", text: "nota de 3.200 empresas" },
    logos: ["Ateliê Moura", "Casa Brava", "Norte Café", "Vértice", "Odonto Lumen"],
    dashboard: {
      company: "Ateliê Moura",
      title: "Fluxo de caixa",
      periods: ["7d", "30d", "12m"],
      balanceLabel: "Saldo em conta",
      balance: "248.320",
      cents: ",90",
      delta: "+12,4%",
      deltaNote: "no mês",
      months: ["Jul", "Ago", "Set", "Out", "Nov", "Dez"],
      forecast: "Previsão",
      axis: ["300 mil", "200 mil", "100 mil"],
    },
    toast: { title: "Pix recebido", time: "agora", amount: "+4.850,00", from: "Casa Brava Ltda." },
    invoice: {
      label: "Boleto agendado",
      number: "Nº 2.481",
      supplier: "Têxtil Sul",
      due: "Vence 15/12",
      amount: "12.400,00",
      auto: "Pagar sozinho no vencimento",
    },
    metric: { value: "86%", label: "das contas conciliadas sozinhas" },
  },
} as const satisfies MiniSite;
