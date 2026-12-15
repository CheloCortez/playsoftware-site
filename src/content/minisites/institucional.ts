import type { MiniSite } from "@/content/site";

/** Texto do exemplo "institucional" da vitrine do hero (marca fictícia). */
export const institucional = {
  kind: "institucional",
  word: "construtora.",
  address: "prumoconstrutora.com.br",
  tab: "Site da empresa",
  action: "Pedir orçamento",
  brandName: "Prumo",
  headline: "Construímos o que fica.",
  items: ["Obras", "Serviços", "A empresa", "Contato"],
  details: {
    /** Faixa fina do topo. */
    topbar: ["Obras em Campinas e região", "Engenheiro na obra todos os dias", "Atendimento de segunda a sábado"],
    /** Linha pequena ao lado do nome, no logotipo. */
    kicker: "Construtora",
    eyebrow: "Construtora · desde 1998",
    /** O título grande, partido para a segunda linha ganhar o destaque amarelo. */
    title: { lead: "Construímos", emphasis: "o que fica." },
    intro:
      "Casas, prédios e galpões entregues no prazo, com orçamento fechado antes de começar e engenheiro acompanhando cada etapa.",
    secondary: "Ver obras",
    /** Foto do hero e as anotações técnicas por cima dela. */
    foto: "/minisites/obra-destaque.webp",
    planta: {
      coordenadas: "22°54'S · 47°03'W",
      medida: "48,60 m",
      status: "Obra em andamento",
      obra: "Residencial Ipê · Torre B",
      progresso: 78,
      concluida: "78% concluída",
      entrega: "Entrega em março",
    },
    numeros: [
      { valor: "26", unidade: "anos", rotulo: "construindo na região" },
      { valor: "340", unidade: "obras", rotulo: "entregues no prazo" },
      { valor: "410 mil", unidade: "m²", rotulo: "de área construída" },
      { valor: "5", unidade: "anos", rotulo: "de garantia em toda obra" },
    ],
    obrasTitulo: "Obras recentes",
    obrasLink: "Ver todas as obras",
    obras: [
      { foto: "/minisites/obra-residencial.webp", posicao: "50% 40%", nome: "Residencial Ipê", tipo: "Edifício residencial", local: "Campinas", ano: "2025" },
      { foto: "/minisites/obra-comercial.webp", posicao: "50% 50%", nome: "Centro Empresarial Nova", tipo: "Prédio comercial", local: "Valinhos", ano: "2024" },
      { foto: "/minisites/obra-galpao.webp", posicao: "50% 55%", nome: "Galpão LogPark", tipo: "Industrial · 6.800 m²", local: "Sumaré", ano: "2024" },
      { foto: "/minisites/obra-casa.webp", posicao: "50% 50%", nome: "Casa Alto da Serra", tipo: "Residência", local: "Vinhedo", ano: "2023" },
    ],
  },
} as const satisfies MiniSite;
