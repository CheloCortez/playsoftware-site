import type { NeedId, QuoteStep } from "@/lib/quote";

export type IconName =
  | "message"
  | "mail"
  | "arrowRight"
  | "externalLink"
  | "github"
  | "linkedin"
  | "instagram";

export type NavLink = { label: string; href: string };
export type MiniSiteKind = "institucional" | "loja" | "sistema";
export type MiniSite = {
  kind: MiniSiteKind;
  /** Palavra que completa o título do hero ("Seu site novo, seja para uma …"). */
  word: string;
  /** Endereço fictício mostrado na barra da janela. */
  address: string;
  /** Rótulo do botão que seleciona este mini-site embaixo da janela. */
  tab: string;
  /** Rótulo do botão de ação dentro do mini-site ilustrado. */
  action: string;
  brandName: string;
  headline: string;
  items: readonly string[];
};
export type Project = {
  tag: string;
  title: string;
  description: string;
  /** "#" = sem link público (o link não é renderizado). */
  url: string;
  /** Endereço mostrado na barra da janela de navegador. */
  address: string;
  /** Imagem ou vídeo (.mp4/.webm) em /public. */
  media: string;
};
export type Level = {
  need: Exclude<NeedId, "nao-sei">;
  number: string;
  title: string;
  description: string;
  examples: string;
  cta: string;
};
export type Step = { number: string; title: string; description: string };
export type Founder = { name: string; role: string; quote: string; photo: string };
export type SocialLink = { icon: IconName; label: string; url: string };

export const site = {
  brand: {
    name: "Play Software",
    url: "https://playsoftware.dev",
    tagline:
      "Dois devs que fazem sites e sistemas para pequenas e médias empresas. Do simples ao completo, sem burocracia.",
    copyright: "© 2026 Play Software. Todos os direitos reservados.",
  },

  a11y: {
    skipLink: "Pular para o conteúdo",
    homeLink: "Play Software — início",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    menuLabel: "Menu de navegação",
    mainNav: "Navegação principal",
    footerNav: "Navegação do rodapé",
  },

  nav: [
    { label: "Trabalhos", href: "#trabalhos" },
    { label: "O que fazemos", href: "#servicos" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Quem somos", href: "#sobre" },
  ] satisfies NavLink[],

  navCta: { label: "Quanto custa meu site?", href: "#orcamento" },
  floatingCta: { label: "Quanto custa meu site?", href: "#orcamento" },

  hero: {
    titleLead: "Seu site novo, seja para uma",
    subtitle:
      "Do site simples ao sistema completo. Feito por dois devs, sem burocracia e com preço que cabe no seu negócio.",
    secondaryCta: { label: "Ver trabalhos reais", href: "#trabalhos" },
    tabsLabel: "Tipo de site mostrado na janela",
    marqueeLabel: "Clientes",
    cycleMs: 3000,
    miniSites: [
      {
        kind: "institucional",
        word: "padaria.",
        address: "padariadonarosa.com.br",
        tab: "Site da empresa",
        action: "Fazer encomenda",
        brandName: "Padaria Dona Rosa",
        headline: "Pão quentinho desde 1987.",
        items: ["Cardápio", "Encomendas", "Como chegar"],
      },
      {
        kind: "loja",
        word: "loja de roupas.",
        address: "atelieluma.com.br",
        tab: "Loja virtual",
        action: "Comprar",
        brandName: "Ateliê Luma",
        headline: "Coleção de verão",
        items: ["Vestidos", "Camisas", "Acessórios", "Calças"],
      },
      {
        kind: "sistema",
        word: "clínica inteira.",
        address: "app.clinicavida.com.br",
        tab: "Sistema",
        action: "Novo agendamento",
        brandName: "Clínica Vida",
        headline: "Agenda de hoje",
        items: ["Agenda", "Pacientes", "Financeiro", "Relatórios"],
      },
    ] satisfies MiniSite[],
  },

  work: {
    eyebrow: "Trabalhos reais, já no ar",
    title: "Do mais simples ao",
    titleEmphasis: "mais completo.",
    subtitle:
      "Cada projeto resolveu um problema diferente: aparecer no Google, vender online ou organizar a operação inteira.",
    linkLabel: "Ver site",
    /** `{title}` é substituído pelo nome do projeto. */
    mediaAlt: "Tela do projeto {title}",
  },

  projects: [
    {
      tag: "Site institucional",
      title: "TSTECK Equipamentos",
      description:
        "Site para uma empresa de equipamentos industriais passar solidez e ser encontrada por novos clientes.",
      url: "#",
      address: "tsteck.com.br",
      media: "/portfolio/tsteck.svg",
    },
    {
      tag: "Loja virtual · marca",
      title: "Vortex Patins",
      description:
        "Loja de uma marca de patins com identidade forte, para vender direto ao cliente sem depender de marketplace.",
      url: "#",
      address: "vortexpatins.com.br",
      media: "/portfolio/vortex.svg",
    },
    {
      tag: "Operação de vendas",
      title: "Site Mercado Livre",
      description:
        "Site para uma operação de vendas online, rápido e pensado para quem compra pelo celular.",
      url: "#",
      address: "loja-mercadolivre.com.br",
      media: "/portfolio/mercado-livre.svg",
    },
    {
      tag: "Sistema completo",
      title: "AulaMarcada",
      description:
        "Sistema de agendamento para professores particulares: agenda, alunos, pagamentos e lembretes num lugar só.",
      url: "https://aulamarcada.com",
      address: "aulamarcada.com",
      media: "/portfolio/aulamarcada.svg",
    },
  ] satisfies Project[],

  levels: {
    eyebrow: "O que fazemos",
    title: "Um site do tamanho",
    titleEmphasis: "do seu negócio.",
    items: [
      {
        need: "site",
        number: "01",
        title: "Site da empresa",
        description:
          "Para aparecer no Google, passar confiança e receber contatos pelo WhatsApp.",
        examples: "Padarias, oficinas, consultórios, escritórios.",
        cta: "Quero um site",
      },
      {
        need: "loja",
        number: "02",
        title: "Loja virtual",
        description:
          "Para vender online com a sua marca, sem depender só de marketplace e redes sociais.",
        examples: "Roupas, acessórios, produtos artesanais, peças.",
        cta: "Quero uma loja",
      },
      {
        need: "sistema",
        number: "03",
        title: "Sistema sob medida",
        description:
          "Para organizar a operação: agenda, clientes, pedidos e financeiro, do jeito que a sua empresa funciona.",
        examples: "Agendamentos, controle de pedidos, painéis internos.",
        cta: "Quero um sistema",
      },
    ] satisfies Level[],
  },

  howItWorks: {
    eyebrow: "Como funciona",
    title: "Sem reunião infinita.",
    titleEmphasis: "Sem burocracia.",
    steps: [
      {
        number: "01",
        title: "Você chama",
        description: "Conta pelo WhatsApp o que a sua empresa precisa. Pode ser do seu jeito, sem termo técnico.",
      },
      {
        number: "02",
        title: "A gente mostra",
        description: "Você recebe uma proposta direta, com preço e prazo. Sem letra miúda.",
      },
      {
        number: "03",
        title: "Seu site no ar",
        description: "A gente entrega, coloca no ar e continua por perto para o que precisar.",
      },
    ] satisfies Step[],
  },

  about: {
    eyebrow: "Quem somos",
    title: "Prazer, somos",
    titleEmphasis: "o Henrique e o Marcelo.",
    subtitle:
      "Não somos uma agência gigante. Somos dois desenvolvedores que respondem o WhatsApp, entendem o seu negócio e fazem o site com as próprias mãos.",
  },

  founders: [
    {
      name: "Henrique",
      role: "Cuida do negócio e de você",
      quote:
        "Antes de falar de tecnologia, eu quero entender como a sua empresa ganha dinheiro. O site tem que ajudar nisso.",
      photo: "/founders/henrique.svg",
    },
    {
      name: "Marcelo",
      role: "Cuida do código",
      quote:
        "Gosto de site rápido, bonito e que funciona no celular de qualquer cliente. Do simples ao complicado, eu resolvo.",
      photo: "/founders/marcelo.svg",
    },
  ] satisfies Founder[],

  quote: {
    eyebrow: "Orçamento",
    title: "Quanto custa o",
    titleEmphasis: "seu",
    titleEnd: "site?",
    subtitle:
      "Responda três perguntinhas e mande direto no nosso WhatsApp. A gente te responde com preço e prazo.",
    steps: [
      {
        id: "business",
        question: "Que tipo de negócio você tem?",
        summaryLabel: "Tipo de negócio",
        options: [
          { id: "loja", label: "Loja" },
          { id: "servico", label: "Serviço" },
          { id: "comida", label: "Restaurante / Comida" },
          { id: "saude", label: "Saúde / Beleza" },
          { id: "outro", label: "Outro" },
        ],
      },
      {
        id: "need",
        question: "O que você precisa?",
        summaryLabel: "O que preciso",
        options: [
          { id: "site", label: "Site simples" },
          { id: "loja", label: "Loja virtual" },
          { id: "sistema", label: "Sistema" },
          { id: "nao-sei", label: "Não sei ainda" },
        ],
      },
      {
        id: "when",
        question: "Pra quando?",
        summaryLabel: "Pra quando",
        options: [
          { id: "logo", label: "O quanto antes" },
          { id: "mes", label: "Este mês" },
          { id: "sem-pressa", label: "Sem pressa" },
        ],
      },
    ] satisfies QuoteStep[],
    details: {
      question: "Quer contar mais alguma coisa?",
      placeholder: "Ex.: já tenho logo e fotos, quero aparecer no Google…",
      summaryLabel: "Mais detalhes",
    },
    summaryTitle: "Pronto! Sua mensagem vai assim:",
    intro: "Olá! Vim pelo site da Play Software e quero saber quanto custa.",
    nextLabel: "Continuar",
    backLabel: "Voltar",
    skipLabel: "Pular",
    restartLabel: "Recomeçar",
    submitLabel: "Receber meu orçamento no WhatsApp",
    /** `{n}` e `{total}` são substituídos pelo componente. */
    progressLabel: "Etapa {n} de {total}",
    directPrompt: "Prefere só mandar um oi?",
    directLabel: "Chamar no WhatsApp",
  },

  contact: {
    /** Placeholder — substituir pelo número real. Só dígitos, com DDI. */
    whatsapp: "5511999999999",
    /** Placeholder — substituir pelo e-mail real. */
    email: "contato@playsoftware.dev",
  },

  footer: {
    navTitle: "Navegação",
    contactTitle: "Contato",
    whatsappLabel: "WhatsApp",
    links: [
      { label: "Trabalhos", href: "#trabalhos" },
      { label: "O que fazemos", href: "#servicos" },
      { label: "Como funciona", href: "#como-funciona" },
      { label: "Quem somos", href: "#sobre" },
      { label: "Orçamento", href: "#orcamento" },
    ] satisfies NavLink[],
    socials: [
      { icon: "github", label: "GitHub", url: "#" },
      { icon: "linkedin", label: "LinkedIn", url: "#" },
      { icon: "instagram", label: "Instagram", url: "#" },
    ] satisfies SocialLink[],
  },

  notFound: {
    address: "playsoftware.dev/404",
    title: "Essa página não existe.",
    subtitle: "Mas o seu site pode existir. Volte para o início e veja o que a gente faz.",
    cta: "Voltar para o início",
  },

  seo: {
    title: "Play Software — Sites e sistemas para pequenas e médias empresas",
    description:
      "Dois devs que fazem sites, lojas virtuais e sistemas sob medida para pequenas e médias empresas. Sem burocracia, com preço justo. Peça seu orçamento pelo WhatsApp.",
    keywords: [
      "criação de sites",
      "site para pequenas empresas",
      "site para empresa",
      "loja virtual",
      "sistema sob medida",
      "desenvolvedor de sites",
    ],
  },
} as const;
