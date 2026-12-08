import type { NeedId, QuoteStep } from "@/lib/quote";

export type IconName =
  | "lock"
  | "message"
  | "mail"
  | "arrowRight"
  | "externalLink"
  | "github"
  | "linkedin"
  | "instagram";

export type NavLink = { label: string; href: string };
export type MiniSiteKind = "institucional" | "delivery" | "loja" | "ecommerce" | "plataforma" | "sistema";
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
} & (
  | {
      /** Imagem ou vídeo (.mp4/.webm) em /public. */
      media: string;
      confidential?: false;
    }
  | {
      /** Projeto sob confidencialidade: sem link e sem tela real (mostra um painel ilustrado borrado). */
      confidential: true;
    }
);
export type Level = {
  need: Exclude<NeedId, "nao-sei">;
  number: string;
  title: string;
  description: string;
  examples: string;
  cta: string;
  /** Qual exemplo da vitrine do hero aparece no card ao passar o mouse. */
  preview: MiniSiteKind;
};
export type Step = { number: string; title: string; description: string };
export type Founder = {
  name: string;
  role: string;
  quote: string;
  photo: string;
  /** "#" = sem link (não é renderizado). */
  linkedin: string;
};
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
        kind: "delivery",
        word: "hamburgueria.",
        address: "brasaburger.com.br",
        tab: "Cardápio online",
        action: "Pedir agora",
        brandName: "Brasa Burger",
        headline: "Smash na brasa, direto na sua casa.",
        items: ["Smash duplo", "Bacon & cheddar", "Veggie", "Batata rústica"],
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
        kind: "ecommerce",
        word: "loja de tênis.",
        address: "passolivre.store",
        tab: "E-commerce",
        action: "Adicionar ao carrinho",
        brandName: "Passo Livre",
        headline: "Corrida Leve 3",
        items: ["37", "38", "39", "40", "41", "42"],
      },
      {
        kind: "plataforma",
        word: "startup de software.",
        address: "fluxo.app",
        tab: "Plataforma online",
        action: "Teste grátis",
        brandName: "Fluxo",
        headline: "O financeiro da sua empresa no piloto automático.",
        items: ["Básico", "Pro", "Empresa"],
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
    confidentialLabel: "Projeto confidencial",
    /** `{title}` é substituído pelo nome do projeto. */
    mediaAlt: "Tela do projeto {title}",
  },

  projects: [
    {
      tag: "Site institucional",
      title: "TSTECK Equipamentos",
      description:
        "Site para uma empresa de equipamentos para obras passar solidez e receber pedidos de orçamento de todo o Brasil.",
      url: "https://tsteckequipamentos.com.br/",
      address: "tsteckequipamentos.com.br",
      media: "/portfolio/tsteck.webp",
    },
    {
      tag: "Site · escola e marca",
      title: "Vortex Patins",
      description:
        "Site de uma escola e marca de patinação artística, com identidade forte e contato direto pelo WhatsApp.",
      url: "https://escolavortex.com.br/",
      address: "escolavortex.com.br",
      media: "/portfolio/vortex.webp",
    },
    {
      tag: "Site · empresa de tecnologia",
      title: "Lemontech",
      description:
        "Site de uma empresa de gestão de viagens e despesas corporativas, feito para apresentar a solução e gerar contatos.",
      url: "https://lemontech.com.br/",
      address: "lemontech.com.br",
      media: "/portfolio/lemontech.webp",
    },
    {
      tag: "Sistema completo",
      title: "AulaMarcada",
      description:
        "Sistema de agendamento para professores particulares: agenda, alunos, pagamentos e lembretes num lugar só.",
      url: "https://aulamarcada.com",
      address: "aulamarcada.com",
      media: "/portfolio/aulamarcada.webp",
    },
    {
      tag: "Sistema sob medida · confidencial",
      title: "Meli Warehouse",
      description:
        "Gestão de docas feita em parceria com o Mercado Livre: mais de 200 docas em tempo real e chamada de motoristas pelo WhatsApp.",
      url: "#",
      address: "projeto confidencial",
      confidential: true,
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
        preview: "institucional",
      },
      {
        need: "loja",
        number: "02",
        title: "Loja virtual",
        description:
          "Para vender online com a sua marca, sem depender só de marketplace e redes sociais.",
        examples: "Roupas, acessórios, produtos artesanais, peças.",
        cta: "Quero uma loja",
        preview: "ecommerce",
      },
      {
        need: "sistema",
        number: "03",
        title: "Sistema sob medida",
        description:
          "Para organizar a operação: agenda, clientes, pedidos e financeiro, do jeito que a sua empresa funciona.",
        examples: "Agendamentos, controle de pedidos, painéis internos.",
        cta: "Quero um sistema",
        preview: "sistema",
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
    linkedinLabel: "LinkedIn de {name}",
    subtitle:
      "Não somos uma agência gigante. Somos dois desenvolvedores que respondem o WhatsApp, entendem o seu negócio e fazem o site com as próprias mãos.",
  },

  founders: [
    {
      name: "Henrique Valentino",
      role: "Cuida do negócio e de você",
      quote:
        "Cada projeto é uma parceria. Nosso papel é traduzir ambição em estratégia e estratégia em resultado mensurável.",
      photo: "/founders/henrique.webp",
      linkedin: "#",
    },
    {
      name: "Marcelo Monteiro",
      role: "Cuida do código",
      quote:
        "Tecnologia boa é a que resolve dores reais de negócio. A inovação é o canal, não o objetivo.",
      photo: "/founders/marcelo.webp",
      linkedin: "https://www.linkedin.com/in/marcelo-cortez-monteiro/",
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
