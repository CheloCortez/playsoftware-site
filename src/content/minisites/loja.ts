import type { MiniSite } from "@/content/site";

/** Texto do exemplo "loja" da vitrine do hero (marca fictícia). */
export const loja = {
  kind: "loja",
  word: "loja de roupas.",
  address: "atelieluma.com.br",
  tab: "Loja virtual",
  action: "Comprar a coleção",
  brandName: "Ateliê Luma",
  headline: "Coleção de verão",
  items: ["Novidades", "Vestidos", "Linho", "Acessórios"],
  details: {
    /** Faixa fina do topo. */
    avisos: ["Frete grátis acima de 299,00", "Trocas fáceis em 30 dias", "Feito à mão em pequenas tiragens"],
    menu: { buscar: "Buscar", conta: "Conta", sacola: "Sacola", qtd: "2" },
    edicao: "Verão 27",
    lookbook: "Lookbook nº 04",
    intro:
      "Linho lavado, algodão cru e cortes soltos para os dias longos. Peças costuradas uma a uma, em tiragens pequenas.",
    secundaria: "Ver o lookbook",
    cores: {
      titulo: "Cores da estação",
      nomes: ["Areia", "Terracota", "Oliva", "Cru"],
    },
    /** Legenda da foto de campanha ("compre o look"). */
    look: {
      numero: "Look 04",
      nome: "Vestido Maré",
      tecido: "Linho natural",
      preco: "489,00",
      foto: "/minisites/loja-campanha.webp",
      miniatura: "/minisites/loja-look.webp",
    },
    local: "Fotografado em Paraty",
    contador: "01 / 06",
    vitrine: { titulo: "Mais desejados", link: "Ver tudo" },
    produtos: [
      {
        nome: "Camisa Brisa",
        foto: "/minisites/loja-camisa.webp",
        posicao: "50% 30%",
        tecido: "Linho lavado",
        preco: "259,00",
        selo: "Novo",
      },
      {
        nome: "Bolsa Cesto",
        foto: "/minisites/loja-bolsa.webp",
        posicao: "60% 50%",
        tecido: "Palha de buriti",
        preco: "189,00",
        selo: "Últimas peças",
      },
    ],
  },
} as const satisfies MiniSite;
