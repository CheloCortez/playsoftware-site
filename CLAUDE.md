@AGENTS.md

# CLAUDE.md — playsoftware-site

> A linha `@AGENTS.md` acima é gerada e sobrescrita automaticamente pelo `next dev`
> (`node_modules/next/dist/server/lib/generate-agent-files.js`). Não a remova nem a mova —
> ela precisa continuar sendo a primeira linha do arquivo para que `next dev` e a
> documentação abaixo coexistam sem um sobrescrever o outro.

## Visão

Site de página única (`/`) da Play Software: dois devs que fazem sites, lojas virtuais e
sistemas para **donos de pequenas e médias empresas**. Não é vitrine de big tech: a página
inteira existe para o visitante clicar em **"Quanto custa meu site?"** e mandar um orçamento
pelo WhatsApp (o preço nunca aparece no site; ele descobre na conversa que é barato).
Linguagem de dono de empresa, sem jargão (SaaS, MVP, sprint, workflow — há teste barrando;
única exceção: o rótulo "SaaS" da AulaMarcada em "Trabalhos reais", pedido dos fundadores em 2026-12-16).

100% estático — sem backend, sem banco de dados, sem CMS. Todo o conteúdo textual vive em
`src/content/site.ts`.

Spec de design atual (redesign "experiência", aprovado pelos fundadores em 2026-12-08):
[`docs/superpowers/specs/2026-12-08-redesign-experiencia-design.md`](./docs/superpowers/specs/2026-12-08-redesign-experiencia-design.md),
com o plano em [`docs/superpowers/plans/2026-12-08-redesign-experiencia.md`](./docs/superpowers/plans/2026-12-08-redesign-experiencia.md).
A spec/plano de 2026-08-14 são histórico da primeira versão (visual e copy substituídos).

## Stack e versões

- **Next.js 16** (App Router, Turbopack) — ver `node_modules/next/dist/docs/` para as
  mudanças de API desta versão antes de assumir comportamento de versões anteriores.
- **React 19**
- **Tailwind CSS v4** — tokens de design via `@theme` em `src/app/globals.css`, não em
  `tailwind.config.*` (v4 não usa mais arquivo de config para tokens).
- **TypeScript** em modo `strict`.
- **Vitest** para testes unitários (`src/**/*.test.ts`).
- **Motion** (`motion/react`) — **única** lib de animação. Nada de GSAP, Lenis/rolagem
  suavizada, WebGL/3D.
- **ESLint** com `eslint-config-next`.

## Estrutura de pastas

```
src/
  app/                  # App Router: rotas, layout raiz, metadata, CSS global
    layout.tsx          #   fonts (next/font), <head> metadata, JSON-LD, skip-link, <Cursor />
    page.tsx            #   monta a página: Navbar + seções + Footer + FloatingCta
    globals.css         #   tokens (@theme), base, utilitários (.bg-hero, .marquee-track, .logo-cursor, .reveal)
    not-found.tsx       #   404 (BrowserWindow com endereço "404")
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg (= ícone de docs/marca)
  content/
    site.ts             # ÚNICA fonte de verdade para todo texto/dado do site
    minisites/<tipo>.ts #   texto de cada exemplo da vitrine do hero (importado por site.ts)
    site.test.ts        #   integridade do conteúdo (quantidades, nada vazio, sem preço/jargão…)
  components/
    ui/                 # primitivos agnósticos de conteúdo: BrowserWindow, Marquee, Button,
                        #   Section, Eyebrow, Heading, Icon
    layout/             # Navbar, MobileMenu, Footer, Logo (SVG da marca), FloatingCta, Cursor, Intro (abertura)
    sections/           # Hero (+ hero/MiniSite, hero/minisites/<Tipo>.tsx, hero/useAutoCycle), Work, Levels, HowItWorks,
                        #   About, QuoteSection, QuoteWizard — cada uma consome site.ts
  lib/
    cn.ts               # concatenação de classes
    whatsapp.ts         # normalização de telefone + URL wa.me (+ testes)
    quote.ts            # tipos do orçamento, buildQuoteMessage, evento de pré-seleção (+ testes)
    media.ts            # mediaKind: vídeo (.mp4/.webm) ou imagem (+ testes)
    minisites.ts        # minisitePhotos: fotos dos mini-sites, para pré-carregar (+ testes)
    intro.ts            # quando a abertura roda + o script inline do <head> (+ testes)
public/
  portfolio/            # capturas reais dos projetos em WebP (aceita .mp4/.webm)
  founders/             # fotos dos fundadores em WebP
  minisites/            # fotos reais dos exemplos da vitrine (créditos em docs/fotos-minisites.md)
scripts/
  shot.sh               # screenshots headless para auditoria responsiva (leia os
                        #   comentários do topo: este Chrome tem armadilhas)
docs/
  marca/                # logo (SVG/JPG) e o gerador — ver docs/marca/LEIAME.md
  superpowers/          # specs e planos (histórico do SDD)
```

### Responsabilidade de cada camada

- **`content/site.ts`** é o único lugar onde texto, rótulo, número, URL ou copy de
  marketing deveria existir. Componentes leem daqui; nunca escrevem conteúdo.
- **`components/ui/`** não sabe nada sobre a Play Software especificamente — são primitivos de
  layout/estilo reutilizáveis (uma `BrowserWindow` não sabe que site vai dentro dela).
- **`components/layout/`** é o "esqueleto" que envolve as seções (navbar fixa, menu
  mobile, rodapé) — aparece uma vez por página.
- **`components/sections/`** é uma seção = um componente = um pedaço de `site.ts`. Ordem
  das seções na página é definida em `app/page.tsx`: Hero → Work (trabalhos reais) →
  Levels (o que fazemos) → HowItWorks → About (quem somos) → QuoteSection (orçamento).
- **`lib/`** só tem funções puras e testáveis, sem JSX, sem estado de componente.

## Regra: nada de marca ou contato hardcoded

Nenhum componente em `src/components/` deve ter texto de marca, número de telefone,
e-mail, URL de rede social ou qualquer copy de conteúdo escrito diretamente no JSX. Se você
se pegar digitando um texto direto num componente, pare e mova o valor para
`src/content/site.ts` (crie um novo campo tipado se precisar). Isso vale mesmo para
placeholders — os valores atuais de `site.contact.email`,
`site.founders[].linkedin`, `site.footer.socials[].url` e `site.brand.url` **são** placeholders
documentados (ver `README.md`), e o padrão é que troca desses dados seja só editar
`site.ts`, nunca procurar por strings espalhadas em componentes.

Exemplo do padrão a seguir: `src/components/layout/Footer.tsx` filtra
`site.footer.socials` por `url !== "#"` antes de renderizar os ícones — assim, um social
sem URL real simplesmente não aparece, em vez de aparecer um link quebrado.

## Regra: mobile-first, com verificação em 360px

Toda seção nova ou alterada deve ser desenhada mobile-first (classes base = mobile,
`sm:`/`md:`/`lg:` para telas maiores) e verificada visualmente em **360px de largura**
(o menor breakpoint alvo do projeto) antes de ser considerada pronta — não só em 1440px
ou na largura da janela do editor.

Ao verificar responsividade:

- Meça `document.documentElement.scrollWidth <= window.innerWidth` — não confie só em
  olhar a screenshot, porque overflow horizontal nem sempre é visualmente óbvio.
- Todo alvo clicável (link, botão) deve ter pelo menos 44px de altura — o padrão do
  projeto é `min-h-11` (ou `min-h-12`/`min-h-14` onde já há mais padding natural).
- Um Chrome headless local tem viewport mínimo de 500px e não tira screenshot confiável
  acima de ~6000px de altura; se for gerar screenshots para auditoria, veja
  `scripts/shot.sh` e leia os comentários no topo do
  arquivo antes de usar — e desconfie de qualquer elemento que apareça "em branco" bem
  perto de um múltiplo de 5000px de altura: é a técnica de fatiar+costurar screenshots
  criando um artefato de captura, não um bug do site (visto e confirmado na Task 13; a
  forma de confirmar é inspecionar o elemento via CDP — opacidade, posição, texto — em
  vez de confiar só na imagem).

## Design system

Tema escuro único (sem modo claro). Os tokens vivem em `src/app/globals.css`, dentro de
`@theme` — é o único lugar onde essas cores/fontes devem ser definidas. As exceções
intencionais são os **mini-sites ilustrados do hero** (`hero/MiniSite.tsx`), que têm paleta
própria porque representam sites de clientes, não a Play Software.

### Mini-sites da vitrine

Seis "sites de cliente" desenhados em HTML/CSS/SVG (marcas fictícias), um arquivo por tipo em
`hero/minisites/<Tipo>.tsx`, com o texto em `content/minisites/<tipo>.ts` (campos base do tipo
`MiniSite` + `details` livre, lido com tipo exato pelo próprio componente). Regras:

- Tudo medido em `em` sobre a fonte `1.6cqw` do `MiniSite`: o desenho escala como uma captura,
  de ~330px (hero no celular) a ~1100px. Também aparecem nos cards de "O que fazemos" (16/9) e o
  `sistema` borrado no projeto confidencial (12/5) — conteúdo de baixo pode ser cortado.
- O mesmo mini-site aparece várias vezes na página, então **todo id SVG passa por `sid()`**
  (`useSvgId()` de `minisites/svgId.tsx`), em `id=`, `url(#…)` e `href="#…"`. Id fixo quebra os
  degradês no mobile (a primeira cópia fica num bloco `display:none`).
- Comida, roupa e produto são **fotos reais** (Unsplash, créditos em
  [`docs/fotos-minisites.md`](./docs/fotos-minisites.md)), nada de objeto desenhado em SVG/CSS — o
  traço "feito por IA" foi rejeitado pelos fundadores. Ficam em `public/minisites/` como WebP já no
  tamanho de uso (miniatura ~420px, foto grande ≤1000px), o caminho vai no `details` do conteúdo e o
  componente usa `<Foto>` (`hero/minisites/Foto.tsx`; `eager` só na foto grande). O Hero pré-carrega
  todas (`lib/minisites.ts`), e `site.test.ts` confere que cada arquivo existe.
- Preço aparece sem "R$" (o teste de conteúdo barra o símbolo); animação só `motion-safe:` com
  transform/opacity; keyframes ficam em `globals.css`, não em `<style>` dentro do componente.

### Paleta

| Token | Hex/valor | Uso |
|---|---|---|
| `--color-bg` | `#0a0e10` | Fundo padrão das seções |
| `--color-bg-alt` | `#0d1214` | Seções alternadas (`<Section alt>`) e rodapé |
| `--color-surface` | `#12171a` | Fundo de cards e da janela de navegador |
| `--color-surface-2` | `#171d21` | Inputs, barra da janela |
| `--color-border` | `#1f262a` | Borda padrão |
| `--color-border-soft` | `#2a3338` | Borda em hover/estado ativo, borda da janela |
| `--color-text` | `#e8edef` | Texto principal |
| `--color-muted` | `#8a9ba3` | Texto secundário |
| `--color-accent` | `#00e39b` | **Única cor de destaque do site.** Verde. |
| `--color-accent-dim` | `#0b7a5a` | Reservado; contraste insuficiente para texto pequeno sobre `surface` |
| `--color-accent-soft` | `rgb(0 227 155 / 0.1)` | Hover sutil de chips |

`.bg-hero` = gradiente radial `#0f2a22` → `--color-bg` (hero, orçamento, 404).
Verde é só para destaque de verdade (CTA, palavra-chave do título, estado ativo).

### Tipografia

- **Inter Tight** (`--font-sans`) — tudo. Títulos `font-extrabold`/`font-black` com
  `tracking` bem negativo (`-0.03em` a `-0.05em`) e tamanho fluido via `clamp()`.
- **JetBrains Mono** (`--font-mono`) — eyebrows, tags de projeto, endereços na barra da
  janela, números de etapa. Eyebrows em **caixa normal** (sem uppercase/tracking largo).

### Padrões visuais

- **`BrowserWindow` é o motivo visual do site** (substituiu o antigo CodeCard): três
  bolinhas + barra de endereço; o corpo é `@container`, então o conteúdo pode escalar em
  `cqw`. Usado no hero (mini-sites), nos trabalhos (mídia dos projetos) e na 404.
- **Trabalhos reais** (`Work.tsx`): grade com os 5 projetos visíveis de uma vez (sem rolagem
  presa). A captura é mais larga que a janela e `.work-pan` (`globals.css`) a desliza até o fim
  — no hover/foco no desktop, acompanhando a rolagem no celular (`animation-timeline: view()`);
  no hover os outros cards apagam. Card inteiro é link (exceto o confidencial).
- **Uma ousadia só:** a janela do hero (inclinada, endireita com o scroll, troca sozinha
  a cada `site.hero.cycleMs` e **não para no hover** — pedido dos fundadores; só o foco de
  teclado pausa; abas escolhem e a troca continua a partir dali). A primeira troca
  automática ("Site da empresa" → "Cardápio online") usa `site.hero.firstCycleMs`, 25% mais
  rápida; depois dela, ou se o visitante escolher uma aba antes, vale `cycleMs`. A abertura
  (abaixo) é o começo dessa mesma janela, não uma segunda ousadia. O resto da página
  é calmo — não espalhe animações de entrada por seção.
- **Abertura** (`layout/Intro.tsx`, aprovada pelos fundadores em 2026-12-15): a cada
  carregamento da home (refresh incluído), uma janela grande (até 94% da largura / 90% da
  altura) digita `site.intro.address`, mostra a "planta" do site em contornos verdes, vira o
  primeiro exemplo da vitrine e encolhe até pousar na janela do hero. Ritmo único em `RITMO`
  (hoje 1,25 = 25% mais lento que o desenho original); ~2,7 s no total. Qualquer clique,
  toque, rolagem ou tecla pula. O encaixe é exato (medido em ≤0,1px): a janela da abertura é
  montada no tamanho da do hero, só ampliada por `scale`, e termina com o mesmo
  `scale()`/`rotateX()` que o Motion escreveu nela; a do hero fica escondida durante a
  abertura e as duas trocam no último quadro, sem fade. **Sem perspectiva** na abertura: o
  `perspective` do palco do hero está no avô da janela e não tem efeito (a "inclinação" do
  hero é um achatamento vertical) — se um dia corrigir isso no hero, corrija na abertura junto.
  O pouso é uma curva de tempo fixo, não mola (a cauda da mola rastejava ~1 s).
- **Heading**: `text` + `emphasis` (verde, não itálico) + `end` opcional.
- **Botões**: pill (`rounded-full`), `min-h-12`; primário `bg-accent text-bg`.
- **Seções**: `py-20 md:py-28 lg:py-36`, alternando `bg-bg`/`bg-bg-alt`.

### Fluidez (pouco custo de GPU)

- Nada de `backdrop-filter`, `mix-blend-mode` ou animação de `filter: blur()` em elementos
  grandes/fixos: custam um repaint por quadro de rolagem. A navbar usa fundo sólido.
- Só anime `transform` e `opacity`; elementos animados por scroll levam `will-change-transform`.
- O `Cursor` não usa estado React por movimento: o círculo é movido por
  `requestAnimationFrame` escrevendo `transform` direto; hover/clique mudam `data-*` e o CSS
  (`.cursor-ring` em `globals.css`) faz a transição. Ele é a **única** exceção à regra do
  `mix-blend-mode` (inverte as cores sob o mouse, pedido dos fundadores) — é um elemento
  pequeno, então o custo é baixo.
- Avalie fluidez no build de produção (`npm run build && npm start`); o `next dev` é bem
  mais lento e engana.

### Regra de animação: o servidor já mostra tudo

O HTML pré-renderizado mostra o estado final visível de tudo (primeira palavra e primeiro
mini-site do hero, os 5 projetos, o orçamento na etapa 1 e o link direto de WhatsApp).
Animações nunca partem de `opacity: 0` no SSR: use `initial={false}` no `AnimatePresence`
ou anime só depois de montar. `.reveal` em CSS puro (`animation-timeline: view()`) continua
permitido; **não** reintroduza reveal via JS/IntersectionObserver (ver commit `947809c`).
`prefers-reduced-motion`: sem cursor custom, marquee parado, trocas só com fade, sem abertura.

**Exceção controlada: a abertura.** Ela cobre o hero por ~2,7 s, mas o HTML continua com
tudo pronto: a camada é `display: none` por padrão e só aparece quando o script inline do
`<head>` (`lib/intro.ts`) marca `<html data-intro>` antes do primeiro quadro — e ele só marca
na home, sem âncora (`#orcamento` vai direto) e sem `prefers-reduced-motion`. Sem JS, para
robôs e nesses casos a página aparece pronta. Se o JS não assumir em 3,5 s, um failsafe em
CSS esconde a camada e revela a janela do hero. Quando a abertura roda, o refresh começa do
topo (`history.scrollRestoration = "manual"`), que é onde a janela pousa.

### Orçamento → WhatsApp

`QuoteWizard` monta a mensagem com `buildQuoteMessage` e o botão final é um `<a href>`
comum com `target="_blank"` — **não** troque por `window.open` (Safari/iOS bloqueia
pop-up aberto fora do clique). Os cards de `Levels` disparam `QUOTE_PRESELECT_EVENT` para
pré-selecionar o que o visitante precisa.

## Testes

Cada helper em `src/lib/` tem um `*.test.ts` colocado ao lado. `src/content/site.test.ts`
garante a integridade do conteúdo (nenhum campo placeholder acidentalmente vazio, listas
com o tamanho esperado etc.). Ao adicionar um campo novo em `site.ts` que tenha uma
invariante importante (formato, obrigatoriedade), considere cobri-lo lá.
