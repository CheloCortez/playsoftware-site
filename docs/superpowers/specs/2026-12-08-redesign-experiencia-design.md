# Redesign "experiência" do site Play Software — design

Data: 2026-12-08 · Substitui o visual e o conteúdo definidos em
[`2026-08-14-playsoftware-site-design.md`](./2026-08-14-playsoftware-site-design.md).

## 1. Intenção e porquê

O site atual é feio, sem graça e com cara de "vibe-coded": cards genéricos, jargão de big tech
("SaaS multi-tenant", "Workflow de Engenharia", "CEO & Business Architect"). Ele fala com o
público errado.

**Quem visita:** donos de pequenas e médias empresas que procuram alguém para fazer um site
simples, bonito, barato e sem burocracia.

**O que o site precisa fazer:** causar um "uau" na entrada e levar o visitante a **querer saber
imediatamente quanto custa um site para a empresa dele**, fazendo o primeiro contato pelo
WhatsApp. O preço não aparece no site: ele descobre que é barato na conversa. O sucesso se mede
em contatos iniciados.

**Como a Play Software quer ser vista:** dois desenvolvedores de verdade (Henrique e Marcelo),
não uma big tech, que fazem **desde um site simples até um sistema avançado**.

**Referência de nível:** sites de tecnologia premiados no Awwwards (ex.: Redstone Software).
O "uau" vem de movimento, tipografia e projetos reais, não de 3D pesado.

## 2. Objetivos, não-objetivos, anti-objetivos

**Objetivos**
- Primeira tela com impacto e interação viva, que funcione em celular comum.
- Toda a página conduz a uma única ação: "Quanto custa meu site?", que leva a um orçamento
  interativo e depois ao WhatsApp com a mensagem pronta.
- Mostrar a escala "simples → loja → sistema" na prática, com os 4 projetos reais.
- Linguagem de dono de empresa, sem jargão técnico.

**Não-objetivos**
- Mostrar preços ou tabela de planos.
- Backend, CMS, blog, modo claro, múltiplas páginas.
- WebGL/3D, rolagem suavizada que sequestra o scroll (Lenis/GSAP smooth scroll).

**Anti-objetivos (é falha mesmo que funcione)**
- Parecer agência cara ou big tech, a ponto de o dono da padaria achar que "não é para ele".
- Hero em branco ou conteúdo invisível se o JS falhar ou demorar.
- Site lento ou travando em celular Android barato.
- Overflow horizontal ou botões pequenos em 360px.

## 3. Restrições (herdadas do projeto, continuam valendo)

- Next.js 16 (App Router) + React 19 + Tailwind v4 (tokens em `@theme` no `globals.css`) +
  TypeScript strict + Vitest. Deploy na Vercel (`playsoftware.dev`). Ler
  `node_modules/next/dist/docs/` antes de usar APIs do Next.
- **Todo texto, rótulo, URL e dado vive em `src/content/site.ts`.** Componentes não hardcodam
  conteúdo. Links com `url: "#"` não são renderizados.
- Mobile-first, verificado em 360px (`scrollWidth <= innerWidth`, alvos ≥ 44px).
- Site 100% estático.

## 4. Abordagens consideradas (para as animações)

1. **CSS + JS próprio, sem biblioteca.** É o mais leve, mas as transições ricas (morph da janela,
   etapas do orçamento) dão mais trabalho e ficam mais duras.
2. **Motion (biblioteca de animação para React). ← ESCOLHIDA.** Cobre bem a troca de conteúdo
   da janela (`AnimatePresence`), a sequência de projetos ligada ao scroll (`useScroll`), as etapas
   do orçamento e o cursor. O peso é moderado e aceitável no celular.
3. **GSAP + rolagem suavizada.** É o mais cinematográfico, mas é pesado e a rolagem suavizada
   incomoda no celular. Passa sensação de agência, não de "dois devs práticos".

**Por que a 2:** entrega o "uau" sem sacrificar a velocidade no celular do público-alvo.

**Regra que continua valendo:** o HTML renderizado no servidor já mostra o estado final visível
de tudo (texto do hero, projetos, seções). Animações de entrada nunca partem de `opacity: 0`
no SSR. Usar `initial={false}` ou animar só depois de montar, para que nada dependa de JS para
aparecer. O `.reveal` em CSS puro (`animation-timeline: view()`) pode continuar sendo usado para
entradas simples. Não reintroduzir reveal via IntersectionObserver.

## 5. Direção visual (decidida pelos fundadores)

**Direção B, "Vitrine viva"**: o próprio site mostra o que eles fazem. É temperada com um pouco
da ousadia da direção A (mockups em `.superpowers/brainstorm/`, arquivo `direcao-visual.html`).

- **Tema escuro** mantido, com a paleta atual (`--color-bg #0a0e10` … `--color-accent #00e39b`).
  Verde continua sendo a única cor de destaque.
- **Fundo do hero:** gradiente radial esverdeado bem sutil no topo
  (`#0f2a22` → `#0a0e10`).
- **Tipografia:** títulos em **Inter Tight** (800/900, `tracking` bem negativo, tamanhos
  grandes via `clamp()`, maiores que os atuais, que é a "ousadia da A"). JetBrains Mono para
  rótulos/eyebrows e para a marca. *Chamada do builder:* Inter Tight substitui Inter também no
  corpo, para usar uma família só.
- **Logo:** o novo logo de `docs/marca/` (o "P" com ▶ verde e cursor `_`). Usar a versão
  horizontal animada (cursor piscando) na navbar e o `icone` como favicon/`icon.svg`.
- **Cursor personalizado** só em dispositivos com `pointer: fine`. É um círculo que segue o mouse
  e cresce sobre links/botões. Desligado com `prefers-reduced-motion`.
- **Faixa de clientes** (marquee CSS) com os nomes dos projetos reais, logo abaixo do hero.
- Fim do motivo "CodeCard"/editor de código.

## 6. Estrutura da página (aprovada)

Mockup de referência: `estrutura.html` em `.superpowers/brainstorm/`.

**Navbar fixa:** logo à esquerda; links âncora (Trabalhos · O que fazemos · Como funciona ·
Quem somos); à direita o botão pill verde **"Quanto custa meu site?"** → `#orcamento`. No
celular, um menu enxuto e, *chamada do builder*, um botão flutuante fixo no rodapé da tela
("Quanto custa meu site?") que aparece depois que o hero sai de vista e some quando a seção de
orçamento está visível.

1. **Abertura (hero).** Título "Seu site novo, seja para uma **[palavra]**", em que a palavra verde
   troca junto com a janela. Subtítulo: "Do site simples ao sistema completo. Feito por dois devs,
   sem burocracia." Embaixo, uma janela de navegador grande (leve perspectiva 3D em CSS) que
   **troca sozinha a cada ~3 s** entre três mini-sites ilustrados: um site institucional (padaria),
   uma loja virtual e um sistema/painel. A troca **pausa no hover/toque** e retoma depois. Os
   mini-sites são ilustrações em HTML/CSS (marcas fictícias, blocos estilizados, não capturas). Com
   `prefers-reduced-motion`, a troca vira só fade, sem deslocamento. No SSR, o primeiro estado
   já vem visível.
2. **Trabalhos reais.** Título no estilo "Do mais simples ao mais completo." Os 4 projetos em
   escada: **TSTECK (institucional) → Vortex Patins (loja) → Site Mercado Livre (operação
   comercial) → AulaMarcada (sistema)**. No desktop, a mesma linguagem de janela de navegador: a
   seção fica presa (`sticky`) enquanto o scroll avança, a janela "carrega" cada projeto (o
   endereço é digitado na barra, a mídia troca) e ao lado aparecem a tag, o nome e uma frase.
   No celular, sem sticky: uma lista vertical de janelas, uma por projeto. Cada projeto aceita
   **imagem ou vídeo curto** (mp4/webm, mudo, autoplay, loop, `playsInline`). Os fundadores vão
   mandar capturas/vídeos depois; até lá, usar os SVGs placeholder atuais. O link "ver site" só
   aparece se `url !== "#"`.
3. **O que fazemos.** Três níveis lado a lado (empilhados no celular): **Site da empresa**,
   **Loja virtual**, **Sistema sob medida**, cada um com uma frase de "pra quem é". Cada card
   leva a `#orcamento` já com o tipo pré-selecionado. Substitui os 6 serviços atuais.
4. **Como funciona.** Três passos: **Você chama** (conta o que precisa no WhatsApp) →
   **A gente mostra** (proposta com preço e prazo, direto) → **Seu site no ar** (e a gente
   continua por perto). Substitui o processo de 5 etapas e os 4 diferenciais.
5. **Quem somos.** Henrique e Marcelo: foto, nome, uma frase pessoal cada, em tom de conversa,
   e um título humano para cada um (ex.: "cuida do negócio e de você" / "cuida do código"), sem
   cargos corporativos. Fotos: placeholders atuais até chegarem as reais.
6. **Orçamento interativo** (`#orcamento`). Título "Quanto custa o **seu** site?". Etapas com
   chips grandes (≥ 44px), uma pergunta por vez, com transição deslizante e indicador de progresso:
   1. Que tipo de negócio? (Loja · Serviço · Restaurante/Comida · Saúde/Beleza · Outro)
   2. O que você precisa? (Site simples · Loja virtual · Sistema · Não sei ainda)
   3. Pra quando? (O quanto antes · Este mês · Sem pressa)
   4. Opcional: "Quer contar mais alguma coisa?", campo de texto curto, que pode ser pulado.

   No final, o botão **"Receber meu orçamento no WhatsApp"** abre `wa.me` em nova aba com a
   mensagem montada a partir das respostas. Ele também permite voltar etapas. Sem JS, mostrar um
   link direto de WhatsApp como fallback. Abaixo, um link discreto "Prefere só mandar um oi? WhatsApp
   direto". Não pede nome nem e-mail, porque o WhatsApp já identifica a pessoa.
7. **Rodapé.** Logo, frase curta, WhatsApp, e-mail e redes (filtradas por `url !== "#"`),
   copyright.

**Removido:** seção de números (CtaStats), Differentials, Process de 5 etapas, CodeCard,
formulário nome/e-mail/mensagem.

## 7. Conteúdo e lógica

- `src/content/site.ts` é reescrito com a nova estrutura e o novo texto, em linguagem de dono
  de empresa. *Chamada do builder:* eu escrevo a copy completa; os fundadores revisam no
  preview. Os placeholders documentados (WhatsApp, e-mail, URLs de projetos e redes)
  continuam placeholders.
- As opções do orçamento, os rótulos e o modelo da mensagem do WhatsApp ficam em `site.ts`.
- `src/lib/whatsapp.ts`: mantém `normalizeWhatsappPhone`/`buildWhatsappLink`; substitui
  `buildWhatsappUrl(phone, ContactInput)` por uma função pura que monta a mensagem a partir das
  respostas do orçamento (respostas → texto → URL), com testes. `src/lib/contact.ts` (validação
  de nome/e-mail) sai, e os testes dele também.
- `site.test.ts` é atualizado para a nova estrutura: 3 níveis, 3 passos, 4 projetos, 2
  fundadores, cada etapa do orçamento com ≥ 2 opções, nenhum campo obrigatório vazio.
- **SEO:** `seo.title`/`description`/`keywords` e `brand.tagline` reescritos para o novo
  posicionamento ("sites e sistemas para pequenas e médias empresas"). O JSON-LD usa os novos
  títulos dos fundadores. `opengraph-image.tsx` é refeito no novo visual. `not-found.tsx`
  também é reestilizado.

## 8. Qualidade e verificação

- Verificar em 360px, 768px e 1440px: sem overflow horizontal, alvos ≥ 44px, hero legível.
- Com JS desligado: todo o conteúdo visível, e o orçamento cai no link direto do WhatsApp.
- `prefers-reduced-motion`: sem cursor custom, sem marquee correndo, trocas só com fade.
- Performance: Lighthouse mobile ≥ 90 em Performance e ≥ 95 em Acessibilidade. As mídias de
  projeto ficam com lazy-load, exceto a primeira.
- `npm run lint`, `npm test` e `npm run build` passando.
- Atualizar o `CLAUDE.md` do projeto: design system novo (Inter Tight, janela de navegador como
  motivo visual no lugar do CodeCard, Motion como única lib de animação, regra do SSR visível),
  estrutura de seções e componentes.
- Adicionar `.superpowers/` ao `.gitignore`.

## 9. Deixado para o builder

- A copy exata (dentro do tom acima) e as três palavras do hero (sugestão: padaria · loja de
  roupas · clínica inteira).
- O desenho dos três mini-sites ilustrados do hero.
- Os detalhes de easing e duração das animações, e o layout fino de cada seção.
- A organização interna de componentes (pode reaproveitar ou apagar os primitivos de
  `components/ui/` conforme fizer sentido).
