import type { MiniSite } from "@/content/site";

/** Texto do exemplo "delivery" da vitrine do hero (marca fictícia). */
export const delivery = {
  kind: "delivery",
  word: "hamburgueria.",
  address: "brasaburger.com.br",
  tab: "Cardápio online",
  action: "Pedir agora",
  brandName: "Brasa Burger",
  headline: "Smash na brasa, direto na sua casa.",
  items: ["Smash duplo", "Bacon na brasa", "Smash veggie", "Batata rústica"],
  details: {
    /** Faixa de avisos do topo. */
    promo: ["Frete grátis acima de 60", "Entrega em 25 a 35 min", "Cupom PRIMEIRA10 no 1º pedido"],
    nav: ["Cardápio", "Combos", "Unidades"],
    bag: "Sacola",
    bagCount: "2",
    status: "Aberto agora · até 23h",
    /** O título do hero em linhas (o `headline` completo, quebrado para o desenho). */
    title: ["Smash", "na brasa,"],
    titleEnd: "direto na sua casa.",
    lead: "Blend de 160 g prensado na chapa, cheddar derretido e brioche na manteiga.",
    cep: "Digite seu CEP",
    rating: "4,9",
    reviews: "2.318 avaliações",
    eta: "25–35 min",
    /** Foto do hero. */
    foto: "/minisites/burger-destaque.webp",
    /** Texto do selo redondo que gira em volta da chama. */
    sticker: "Feito na hora • Smash na chapa • Desde 2016 •",
    tag: { label: "O mais pedido", price: "34,90" },
    tape: ["Suculento", "Cheddar derretido", "Pão brioche", "Na brasa", "Batata crocante"],
    menuTitle: "Cardápio",
    categories: ["Burgers", "Combos", "Porções", "Bebidas"],
    seeAll: "Ver tudo",
    /** Na mesma ordem de `items`. */
    dishes: [
      { foto: "/minisites/burger-smash.webp", posicao: "50% 78%", note: "Duas carnes de 80 g, cheddar duplo e picles", price: "34,90", badge: "Mais pedido" },
      { foto: "/minisites/burger-bacon.webp", posicao: "50% 55%", note: "Bacon crocante, cebola caramelizada e barbecue", price: "38,90" },
      { foto: "/minisites/burger-veggie.webp", posicao: "50% 70%", note: "Grão-de-bico na chapa, tomate e maionese verde", price: "32,90", badge: "Novo" },
      { foto: "/minisites/burger-batata.webp", posicao: "50% 50%", note: "Com casca, alecrim e maionese da casa", price: "18,90" },
    ],
  },
} as const satisfies MiniSite;
