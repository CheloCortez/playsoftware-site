import type { MiniSite } from "@/content/site";

/** Texto do exemplo "ecommerce" da vitrine do hero (marca fictícia). */
export const ecommerce = {
  kind: "ecommerce",
  word: "loja de tênis.",
  address: "passolivre.store",
  tab: "E-commerce",
  action: "Adicionar ao carrinho",
  brandName: "Passo Livre",
  headline: "Corrida Leve 3",
  /** Numeração disponível (tamanhos brasileiros). */
  items: ["37", "38", "39", "40", "41", "42"],
  details: {
    /** Faixa fina do topo. */
    aviso: "Frete grátis para todo o Brasil acima de 299,00",
    avisoExtra: "Troca grátis em 30 dias",
    menu: ["Lançamentos", "Corrida", "Treino", "Casual", "Outlet"],
    sacola: "2",
    /** Palco do produto (lado esquerdo). */
    palco: {
      selo: "Novo",
      categoria: "Corrida · Asfalto",
      fundo: "LEVE",
      foto: "/minisites/tenis-par.webp",
      contador: "01 / 04",
      destaques: ["Espuma NitroLeve", "Malha respirável"],
      ficha: [
        { rotulo: "Peso", valor: "228 g" },
        { rotulo: "Drop", valor: "8 mm" },
        { rotulo: "Retorno", valor: "+18%" },
      ],
    },
    /** Coluna de compra (lado direito). */
    caminho: "Corrida / Masculino",
    nota: "4,9",
    avaliacoes: "1.248 avaliações",
    chamada: "Macio no asfalto, rápido na reta final.",
    preco: "699,90",
    precoAntigo: "849,90",
    desconto: "-18%",
    parcelas: "ou 10x de 69,99 sem juros",
    cor: { rotulo: "Cor:", nome: "Branco / Menta" },
    tamanho: { rotulo: "Tamanho", guia: "Guia de medidas", escolhido: "40", esgotado: "42" },
    vantagens: ["Frete grátis", "Troca em 30 dias", "Chega em 2 dias"],
  },
} as const satisfies MiniSite;
