import type { MiniSite } from "@/content/site";

/** Texto do exemplo "institucional" da vitrine do hero (marca fictícia). */
export const institucional = {
  kind: "institucional",
  word: "padaria.",
  address: "padariadonarosa.com.br",
  tab: "Site da empresa",
  action: "Fazer encomenda",
  brandName: "Dona Rosa",
  headline: "Pão quentinho desde 1987.",
  items: ["Cardápio", "Encomendas", "Nossa história", "Como chegar"],
  details: {
    /** Faixa fina do topo. */
    topbar: ["Fornadas às 6h, 11h e 16h", "Entrega no bairro em até 40 min", "Aberto hoje até as 20h"],
    /** Linha pequena acima do nome, no logotipo. */
    kicker: "Padaria & Confeitaria",
    cartCount: "2",
    live: "Fornada das 11h saindo agora",
    /** Foto dentro do arco do hero. */
    foto: "/minisites/padaria-destaque.webp",
    /** O título grande, partido para a segunda linha ganhar o itálico em destaque. */
    title: { lead: "Pão quentinho", emphasis: "desde 1987." },
    intro:
      "Fermentação natural, manteiga de verdade e a receita da vó Rosa. Assado aqui no bairro, três vezes por dia.",
    secondary: "Ver o cardápio",
    rating: { score: "4,9", label: "2.318 avaliações de vizinhos", initials: ["AL", "MC", "JP"] },
    /** Texto que corre em volta do selo redondo. */
    seal: "Feito à mão · Fermentação natural · Desde 1987 · ",
    sealCenter: "87",
    special: { label: "Pão do dia", name: "Italiano de fermentação lenta", price: "18,90", unit: "a unidade" },
    marquee: ["Pão francês", "Sonho de creme", "Bolo de fubá", "Pão de queijo", "Croissant", "Broa de milho", "Rosca da vó"],
    menuTitle: "Saindo do forno",
    menuLink: "Cardápio completo",
    products: [
      { foto: "/minisites/padaria-pao.webp", name: "Pão de fermentação natural", note: "Sai às 6h", price: "18,90" },
      { foto: "/minisites/padaria-croissant.webp", name: "Croissant de manteiga", note: "Mais pedido", price: "9,50" },
      { foto: "/minisites/padaria-sonho.webp", name: "Sonho de creme", note: "Receita de 1987", price: "7,90" },
      { foto: "/minisites/padaria-bolo.webp", name: "Bolo de fubá", note: "Inteiro ou fatia", price: "32,00" },
    ],
  },
} as const satisfies MiniSite;
