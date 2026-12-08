# Redesign "experiência" — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refazer visual, componentes e copy do site da Play Software na direção "Vitrine viva": a página leva o dono de pequena/média empresa a clicar em "Quanto custa meu site?" e mandar um orçamento pronto pelo WhatsApp.

**Architecture:** Continua sendo o mesmo app Next.js 16 estático. Todo o conteúdo novo fica em `src/content/site.ts`. A lógica pura (mensagem do orçamento, URL do WhatsApp, tipo de mídia) mora em `src/lib/` e tem testes Vitest. As animações usam a lib `motion` (`motion/react`), sempre com o estado final já visível no HTML do servidor. O motivo visual central é um componente `BrowserWindow`, reutilizado no hero e nos trabalhos.

**Tech Stack:** Next.js 16.3 (App Router) · React 19 · Tailwind v4 (`@theme`) · TypeScript strict · Vitest · `motion`.

**Spec:** [`docs/superpowers/specs/2026-12-08-redesign-experiencia-design.md`](../specs/2026-12-08-redesign-experiencia-design.md)

## Global Constraints

- Ler `node_modules/next/dist/docs/` antes de usar qualquer API do Next (fonts, metadata, `ImageResponse`).
- Nenhum texto, rótulo, URL ou dado no JSX: tudo vem de `src/content/site.ts`. Isso vale também para os textos dos mini-sites ilustrados do hero.
- Link com `url === "#"` não é renderizado (projetos e redes sociais).
- Mobile-first, verificado em 360px: `document.documentElement.scrollWidth <= window.innerWidth`, e todo link/botão com `min-h-11` (≥ 44px).
- O HTML do servidor mostra o estado final visível de tudo. Nada parte de `opacity: 0` no SSR. Usar `initial={false}` ou animar só após montar. Não usar IntersectionObserver para reveal; `.reveal` em CSS puro continua permitido.
- Única lib de animação: `motion`. Proibido GSAP, Lenis/rolagem suavizada, WebGL/3D.
- Paleta atual (tokens `--color-*` em `globals.css`), verde `#00e39b` como única cor de destaque. Fundo do hero: gradiente radial `#0f2a22` → `#0a0e10`.
- Fontes: Inter Tight (títulos 800/900, `tracking` negativo, `clamp()`; também no corpo) e JetBrains Mono (rótulos/eyebrows).
- Nenhum preço em lugar nenhum. Nada de jargão de big tech (SaaS, MVP, workflow, sprint, "arquitetura").
- `prefers-reduced-motion`: sem cursor custom, marquee parado, trocas só com fade.
- Antes de cada commit: `npm test && npm run lint && npm run build` limpos.
- Trabalhar no branch `redesign-experiencia` (criado a partir de `main` no início da Task 1).

## Review Focus

1. **Bloqueador de pop-up:** o botão final do orçamento precisa ser um `<a href={url} target="_blank" rel="noopener noreferrer">` com o `href` já calculado, não `window.open` depois de um clique. O WhatsApp tem que abrir também no Safari do iPhone. (Task 6)
2. **Texto livre com `&`, `#`, `?`, emoji e quebra de linha** no campo "mais detalhes": a mensagem tem que chegar intacta no WhatsApp. (teste na Task 2)
3. **Voltar e trocar a resposta / pular etapas:** a mensagem reflete só a última escolha de cada etapa e omite as não respondidas. (testes na Task 2)
4. **JS desligado ou lento:** o hero mostra a primeira palavra e o primeiro mini-site, os 4 projetos aparecem e o orçamento mostra um link direto de WhatsApp. (verificação via HTML do build na Task 7)
5. **Overflow em 360px** causado pela perspectiva 3D da janela do hero ou pelo marquee: medir `scrollWidth` na Task 7.

---

## File Structure

```
src/content/site.ts              REESCRITO — tipos e copy novos
src/content/site.test.ts         REESCRITO
src/lib/whatsapp.ts (+test)      buildWhatsappUrl(phone, text)
src/lib/quote.ts (+test)         tipos do orçamento, buildQuoteMessage, evento de pré-seleção
src/lib/media.ts (+test)         mediaKind(src)
src/lib/contact.ts (+test)       APAGADOS
src/app/layout.tsx               Inter Tight, metadata/JSON-LD novos
src/app/globals.css              tokens de fonte, utilitários novos, limpa .bg-grid/.bg-glow
src/app/page.tsx                 nova ordem de seções
src/app/icon.svg                 = docs/marca/logo/svg/play-software-icone.svg
src/app/opengraph-image.tsx, not-found.tsx   reestilizados
src/components/layout/  Navbar, MobileMenu, Footer, Logo (SVG do logo novo), FloatingCta (novo), Cursor (novo)
src/components/ui/      BrowserWindow (novo), Marquee (novo), Section/Eyebrow/Heading/Button/Icon (ajustados)
                        Card, IconBox, Reveal APAGADOS se ficarem sem uso
src/components/sections/
  Hero.tsx, hero/MiniSite.tsx, hero/useAutoCycle.ts
  Work.tsx                  (trabalhos reais)
  Levels.tsx                (o que fazemos)
  HowItWorks.tsx
  About.tsx                 (quem somos)
  QuoteSection.tsx, QuoteWizard.tsx
  APAGADOS: Services, Differentials, Portfolio, Process, Founders, CtaStats, Contact, ContactForm, CodeCard
```

---

### Task 1: Fundação (branch, dependência, fontes, tokens, logo)

**Files:**
- Modify: `package.json` (dependência `motion`), `.gitignore` (+ `.superpowers/`), `src/app/layout.tsx` (fontes), `src/app/globals.css`, `src/app/icon.svg`, `src/components/layout/Logo.tsx`
- Add to git: `docs/marca/` (já existe no disco, não versionado)

**Interfaces:**
- Produces: CSS var `--font-sans` = Inter Tight; `--font-mono` = JetBrains Mono; classe utilitária `.bg-hero` (gradiente radial `#0f2a22` → `#0a0e10`); `<Logo className? />`, que renderiza inline o SVG de `play-software-horizontal-animado.svg` com `aria-label` vindo de `site.brand.name`.

- [ ] **Step 1:** `git checkout -b redesign-experiencia`
- [ ] **Step 2:** `npm i motion` e confirmar em `package.json` (versão atual: 15.x; importar de `motion/react`).
- [ ] **Step 3:** No `layout.tsx`, trocar `Inter` por `Inter_Tight` de `next/font/google` (pesos 400/600/800/900, variável `--font-inter-tight`) e apontar `--font-sans` para ela em `globals.css`. Remover `.bg-grid`/`.bg-glow` e adicionar `.bg-hero`.
- [ ] **Step 4:** Substituir `src/app/icon.svg` pelo conteúdo de `docs/marca/logo/svg/play-software-icone.svg`. Reescrever `Logo.tsx` com os paths do SVG horizontal animado, com altura controlada por classe (`h-7` padrão).
- [ ] **Step 5:** `npm test && npm run lint && npm run build`. Esperado: tudo verde, com o site antigo ainda renderizando, agora com a fonte e o logo novos.
- [ ] **Step 6:** Commit:
```bash
git add package.json package-lock.json .gitignore src/app docs/marca src/components/layout/Logo.tsx
git commit -m "chore: fundação do redesign (motion, Inter Tight, logo novo)"
```

---

### Task 2: Lógica pura do orçamento e mídia (TDD)

**Files:**
- Create: `src/lib/quote.ts`, `src/lib/quote.test.ts`, `src/lib/media.ts`, `src/lib/media.test.ts`
- Modify: `src/lib/whatsapp.ts`, `src/lib/whatsapp.test.ts`, `src/components/sections/ContactForm.tsx` (adaptar à nova assinatura até ser apagado na Task 3)

**Interfaces:**
- Produces (`src/lib/quote.ts`):
```ts
export type QuoteStepId = "business" | "need" | "when";
export type NeedId = "site" | "loja" | "sistema" | "nao-sei";
export type QuoteOption = { id: string; label: string };
export type QuoteStep = {
  id: QuoteStepId;
  question: string;      // "Que tipo de negócio?"
  summaryLabel: string;  // "Tipo de negócio" — rótulo na mensagem
  options: readonly QuoteOption[];
};
export type QuoteAnswers = Partial<Record<QuoteStepId, string>> & { details?: string };
export function buildQuoteMessage(
  intro: string, steps: readonly QuoteStep[], answers: QuoteAnswers, detailsLabel: string,
): string;
export const QUOTE_PRESELECT_EVENT = "playsoftware:quote-preselect"; // detail: { need: NeedId }
```
- Produces (`src/lib/whatsapp.ts`): `normalizeWhatsappPhone(phone): string` (inalterado), `buildWhatsappLink(phone): string` (inalterado), `buildWhatsappUrl(phone: string, text: string): string`. Com `text.trim() === ""`, retorna o mesmo que `buildWhatsappLink`.
- Produces (`src/lib/media.ts`): `mediaKind(src: string): "video" | "image"`. Retorna `"video"` para `.mp4`/`.webm` (sem diferenciar maiúsculas, ignorando `?query`) e `"image"` para o resto.

**Formato exato da mensagem** (linhas só para etapas respondidas, na ordem de `steps`, usando o `label` da opção; bloco de detalhes só se `details.trim()` não for vazio):
```
{intro}

• {summaryLabel}: {option.label}
• {summaryLabel}: {option.label}

{detailsLabel}: {details.trim()}
```

- [ ] **Step 1: Testes que falham** em `quote.test.ts`, com fixture `steps` de 3 etapas:
  - `monta a mensagem com as três respostas na ordem das etapas`: compara a string exata no formato acima.
  - `omite etapas não respondidas`: `{ need: "loja" }` gera só a linha de "O que preciso".
  - `usa só a última escolha de cada etapa`: um objeto de respostas sobrescrito (`{...a, need: "sistema"}`) gera a linha com o rótulo de "sistema" e nenhuma menção a "loja".
  - `inclui detalhes só quando preenchidos`: `details: "   "` gera uma mensagem sem a linha de detalhes.
  - `ignora id de opção desconhecido`: `{ business: "xyz" }` gera uma mensagem sem linha de negócio.
- [ ] **Step 2:** Em `whatsapp.test.ts`, reescrever os casos de `buildWhatsappUrl` para `(phone, text)` e adicionar:
  - `preserva &, #, ?, emoji e quebras de linha`: `decodeURIComponent(url.split("?text=")[1])` é exatamente igual a `"Oi & tal #1?\n😀"`.
  - `sem texto, cai no link direto`: `buildWhatsappUrl("5511988887777", "  ")` é igual a `"https://wa.me/5511988887777"`.
- [ ] **Step 3:** `media.test.ts`: `/a.mp4` → video, `/a.WEBM?v=2` → video, `/a.png` → image, `/a.svg` → image.
- [ ] **Step 4:** `npm test`. Esperado: FAIL (funções inexistentes ou assinatura antiga).
- [ ] **Step 5:** Implementar as três libs. Em `ContactForm.tsx`, trocar a chamada para `buildWhatsappUrl(phone, textoMontado)` para o build continuar verde.
- [ ] **Step 6:** `npm test && npm run lint && npm run build`. Esperado: PASS.
- [ ] **Step 7:** Commit `feat: lógica do orçamento por WhatsApp e detecção de mídia`.

---

### Task 3: Conteúdo novo, esqueleto da página e chrome (navbar, rodapé, CTA flutuante)

**Files:**
- Rewrite: `src/content/site.ts`, `src/content/site.test.ts`, `src/app/page.tsx`, `src/components/layout/{Navbar,MobileMenu,Footer}.tsx`
- Create: `src/components/layout/FloatingCta.tsx`
- Modify: `src/app/layout.tsx` (JSON-LD: `jobTitle` ← `founder.role`; remove `education`)
- Delete: `src/components/sections/{Services,Differentials,Portfolio,Process,Founders,CtaStats,Contact,ContactForm,CodeCard}.tsx`, `src/lib/contact.ts`, `src/lib/contact.test.ts`. Apagar também os primitivos de `components/ui/` que ficarem sem uso.

**Interfaces:**
- Consumes: tipos de `@/lib/quote` (Task 2).
- Produces: o formato de `site` abaixo. Todas as tasks seguintes leem estes nomes. Os campos já existentes (`brand`, `contact`, `footer.socials`, `seo`) mantêm o formato atual.
```ts
export type MiniSiteKind = "institucional" | "loja" | "sistema";
export type MiniSite = { kind: MiniSiteKind; word: string; address: string; brandName: string; headline: string; items: readonly string[] };
export type Project = { tag: string; title: string; description: string; url: string; address: string; media: string };
export type Level = { need: Exclude<NeedId, "nao-sei">; number: string; title: string; description: string; cta: string };
export type Step = { number: string; title: string; description: string };
export type Founder = { name: string; role: string; quote: string; photo: string };
site.nav: NavLink[]                     // Trabalhos #trabalhos · O que fazemos #servicos · Como funciona #como-funciona · Quem somos #sobre
site.navCta: { label: "Quanto custa meu site?"; href: "#orcamento" }
site.hero: { titleLead: "Seu site novo, seja para uma"; subtitle: "Do site simples ao sistema completo. Feito por dois devs, sem burocracia."; cycleMs: 3000; miniSites: readonly MiniSite[] /* 3, um por kind, nesta ordem */; secondaryCta: NavLink }
site.work: { eyebrow; title; titleEmphasis; linkLabel }   // title ≈ "Do mais simples ao" + emphasis "mais completo."
site.projects: Project[]               // ordem: TSTECK, Vortex Patins, Site Mercado Livre, AulaMarcada; media = SVGs atuais de /portfolio
site.levels: { eyebrow; title; titleEmphasis; items: Level[] /* site, loja, sistema */ }
site.howItWorks: { eyebrow; title; titleEmphasis; steps: Step[] /* Você chama · A gente mostra · Seu site no ar */ }
site.about: { eyebrow; title; titleEmphasis; subtitle }
site.founders: Founder[]               // Henrique, Marcelo; role humano (ex.: "Cuida do negócio e de você" / "Cuida do código")
site.quote: { eyebrow; title: "Quanto custa o"; titleEmphasis: "seu"; titleEnd: "site?"; subtitle; steps: readonly QuoteStep[];
              details: { question; placeholder; summaryLabel: "Mais detalhes" };
              intro: "Olá! Vim pelo site da Play Software e quero saber quanto custa.";
              nextLabel; backLabel; skipLabel; submitLabel: "Receber meu orçamento no WhatsApp";
              progressLabel /* ex.: "Etapa {n} de {total}" */; directPrompt; directLabel }
site.floatingCta: { label: "Quanto custa meu site?"; href: "#orcamento" }
```
  Opções do orçamento: business = Loja · Serviço · Restaurante/Comida · Saúde/Beleza · Outro; need = Site simples (`site`) · Loja virtual (`loja`) · Sistema (`sistema`) · Não sei ainda (`nao-sei`); when = O quanto antes · Este mês · Sem pressa. Os mini-sites sugeridos são: padaria (institucional), loja de roupas (loja), clínica inteira (sistema). Os textos de `seo`, `brand.tagline` e `footer` são reescritos para "sites e sistemas para pequenas e médias empresas". O resto da copy fica a critério do builder, no tom da spec §1/§2.
- Produces: `<FloatingCta />`, só no mobile (`md:hidden`). Aparece quando `#home` sai da viewport e some quando `#orcamento` está visível (aqui pode usar IntersectionObserver, porque é visibilidade de um botão e não reveal de conteúdo). Fixo em `bottom-4`, pill verde, `min-h-12`. IDs das seções: `home`, `trabalhos`, `servicos`, `como-funciona`, `sobre`, `orcamento`.

- [ ] **Step 1: Reescrever `site.test.ts` (falha):**
  - `tem as quantidades esperadas`: `hero.miniSites` 3, com kinds `["institucional","loja","sistema"]`; `projects` 4; `levels.items` 3, com need `["site","loja","sistema"]`; `howItWorks.steps` 3, numerados `01..03`; `founders` 2; `quote.steps` 3, com ids `["business","need","when"]`, cada um com ≥ 2 opções e ids únicos.
  - `cada need de levels existe como opção da etapa need`.
  - `não deixa texto vazio` (percorre todos os campos de string acima).
  - `não fala em preço nem jargão`: o JSON de `site` não casa com `/R\$|\bSaaS\b|\bMVP\b|workflow|sprint/i`.
  - `usa acentuação em português` (mantém a ideia do teste atual) e `WhatsApp só com dígitos` (mantém).
  - `projetos na ordem de escada`: títulos `["TSTECK Equipamentos","Vortex Patins","Site Mercado Livre","AulaMarcada"]`.
- [ ] **Step 2:** `npm test`. Esperado: FAIL.
- [ ] **Step 3:** Reescrever `site.ts`, apagar as seções/libs antigas e montar `page.tsx` com `Navbar`, `<main id="conteudo">` vazio por enquanto (as seções entram nas tasks seguintes), `Footer` e `FloatingCta`. Reescrever Navbar (logo + links + pill verde; fundo `bg-bg/85 backdrop-blur` ao rolar), MobileMenu (mantém o foco preso e o Esc do atual) e Footer no visual novo.
- [ ] **Step 4:** `npm test && npm run lint && npm run build`. Esperado: PASS.
- [ ] **Step 5:** Commit `feat: conteúdo novo, esqueleto da página e navegação`.

---

### Task 4: `BrowserWindow`, Hero com troca automática e faixa de clientes

**Files:**
- Create: `src/components/ui/BrowserWindow.tsx`, `src/components/ui/Marquee.tsx`, `src/components/sections/Hero.tsx`, `src/components/sections/hero/MiniSite.tsx`, `src/components/sections/hero/useAutoCycle.ts`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Produces: `<BrowserWindow address?: string; tilt?: boolean; className?; children />`: barra com 3 bolinhas e endereço em JetBrains Mono, corpo `bg-surface`, borda `border-border-soft`, `rounded-xl`. `tilt` aplica `perspective` + `rotateX(~12deg)` só a partir de `md:`, para não estourar 360px.
- Produces: `useAutoCycle(count: number, intervalMs: number): { index: number; pause(): void; resume(): void }`. Começa em 0 (igual ao SSR), avança `(i+1) % count` e respeita `document.hidden` (não avança com a aba oculta).
- Produces: `<Marquee items: readonly string[] />`: duplica a lista e anima com CSS `translateX(-50%)`; fica parado com reduced-motion.

- [ ] **Step 1:** `Hero` (client) com `id="home"` e `.bg-hero`. Título `titleLead` + palavra verde `miniSites[index].word`, trocada com `AnimatePresence mode="wait"` (sobe e esmaece; com reduced-motion, só fade via `useReducedMotion`). No primeiro render, `initial={false}`. Subtítulo, CTA primário (`navCta`) e secundário (`secondaryCta`, que vai para `#trabalhos`).
- [ ] **Step 2:** `BrowserWindow tilt address={miniSites[index].address}` com `MiniSite` trocando via `AnimatePresence`. `onMouseEnter`/`onFocus`/`onPointerDown` chamam `pause`; `onMouseLeave`/`onBlur` chamam `resume`. `MiniSite` desenha três layouts distintos em HTML/Tailwind (institucional: banner + 3 cards; loja: grade de produtos com preço genérico em blocos, sem valor numérico; sistema: sidebar + KPIs + gráfico de barras), com textos de `brandName`/`headline`/`items`.
- [ ] **Step 3:** `Marquee` logo abaixo do hero, com os `projects[].title`.
- [ ] **Step 4:** `npm run dev`. Conferir no navegador em 360px e 1440px: troca a cada 3s, pausa no hover, sem overflow (`scrollWidth <= innerWidth`).
- [ ] **Step 5:** `npm test && npm run lint && npm run build`, depois commit `feat: hero vitrine viva com troca automática`.

---

### Task 5: Trabalhos reais

**Files:**
- Create: `src/components/sections/Work.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `BrowserWindow` (Task 4), `mediaKind` (Task 2), `site.work`/`site.projects` (Task 3).

- [ ] **Step 1:** Seção `id="trabalhos"`. **Desktop (`lg:`):** contêiner com altura `projects.length × 100vh`, filho `sticky top-0 h-screen`. `useScroll({ target })` gera o índice ativo `min(floor(progress × n), n−1)`. À esquerda, a lista de projetos (tag, título, descrição, link se `url !== "#"`), com o ativo destacado. À direita, `BrowserWindow address={p.address}` com a mídia trocando por crossfade. O endereço é "digitado" caractere a caractere, ou simplesmente trocado se reduced-motion. **Mobile/tablet:** lista vertical, uma `BrowserWindow` por projeto, sem sticky. O SSR renderiza os 4 projetos visíveis.
- [ ] **Step 2:** Mídia: `mediaKind(media) === "video"` vira `<video muted autoPlay loop playsInline preload="metadata">`; caso contrário, `next/image` com `loading="lazy"`, exceto o primeiro.
- [ ] **Step 3:** Verificar em 360/768/1440 que a rolagem pela seção troca os 4 projetos no desktop e que não há overflow.
- [ ] **Step 4:** `npm test && npm run lint && npm run build`, depois commit `feat: seção de trabalhos reais em escada`.

---

### Task 6: O que fazemos, Como funciona, Quem somos e Orçamento

**Files:**
- Create: `src/components/sections/{Levels,HowItWorks,About,QuoteSection,QuoteWizard}.tsx`
- Modify: `src/app/page.tsx` (ordem final: Hero, Work, Levels, HowItWorks, About, QuoteSection)

**Interfaces:**
- Consumes: `buildQuoteMessage`, `QUOTE_PRESELECT_EVENT`, `NeedId` (Task 2); `buildWhatsappUrl`, `buildWhatsappLink`; `site.levels/howItWorks/about/founders/quote`.

- [ ] **Step 1:** `Levels` (`id="servicos"`): 3 cards (empilhados no mobile, 3 colunas em `md:`). O botão de cada card é `<a href="#orcamento">` com `onClick` que faz `window.dispatchEvent(new CustomEvent(QUOTE_PRESELECT_EVENT, { detail: { need } }))`.
- [ ] **Step 2:** `HowItWorks` (`id="como-funciona"`): 3 passos com número mono `accent-dim`, ligados por uma linha que se preenche com `.reveal`/scroll em CSS. `About` (`id="sobre"`): 2 fotos sobrepostas, nome, `role` e `quote` de cada um.
- [ ] **Step 3:** `QuoteWizard` (client): estado `{ step: number; answers: QuoteAnswers }`, com uma etapa por vez (as 3 do `site.quote.steps` + detalhes) e `AnimatePresence` deslizando. Chips são `<button aria-pressed>` com `min-h-12`; escolher uma opção avança sozinho. Tem "Voltar", "Pular" (na etapa de detalhes) e indicador `progressLabel`. Ao montar, escuta `QUOTE_PRESELECT_EVENT`: define `answers.need` e vai para a primeira etapa sem resposta. A etapa final mostra o resumo e um **`<a href={buildWhatsappUrl(phone, buildQuoteMessage(...))} target="_blank" rel="noopener noreferrer">`** com `submitLabel`.
- [ ] **Step 4:** `QuoteSection` (`id="orcamento"`): título, subtítulo, `QuoteWizard` e, abaixo, `directPrompt` + link `buildWhatsappLink`. Esse link aparece também no SSR, que é o fallback sem JS.
- [ ] **Step 5:** Verificar no navegador: clicar em "Loja virtual" em Levels rola até o orçamento com "Loja virtual" marcado; responder, voltar, trocar a resposta e conferir que o `href` final decodificado tem só a última escolha; texto com `&#?😀` chega intacto. Testar em 360px.
- [ ] **Step 6:** `npm test && npm run lint && npm run build`, depois commit `feat: níveis, como funciona, quem somos e orçamento interativo`.

---

### Task 7: Cursor, 404, OG image, docs e verificação final

**Files:**
- Create: `src/components/layout/Cursor.tsx`
- Modify: `src/app/layout.tsx` (monta `<Cursor />`), `src/app/not-found.tsx`, `src/app/opengraph-image.tsx`, `CLAUDE.md`, `README.md`

- [ ] **Step 1:** `Cursor` (client): só monta se `matchMedia("(pointer: fine)")` e não houver reduced-motion. É um círculo `accent` com `mix-blend-difference` que segue o mouse via `useSpring` e cresce sobre `a, button`. Tem `pointer-events-none` e `aria-hidden`. O cursor nativo continua visível (não usar `cursor: none`).
- [ ] **Step 2:** Refazer `not-found.tsx` (BrowserWindow com endereço "404") e `opengraph-image.tsx` no visual novo (fundo `.bg-hero`, título do hero e pill verde), textos de `site.ts`.
- [ ] **Step 3:** Atualizar o `CLAUDE.md` do projeto: estrutura de seções/componentes nova, tipografia Inter Tight, `BrowserWindow` como motivo visual (no lugar do CodeCard), `motion` como única lib de animação, regra do SSR visível, orçamento → WhatsApp. Atualizar a descrição no `README.md`. Manter `@AGENTS.md` na primeira linha.
- [ ] **Step 4: Verificação sem JS:** `npm run build` e depois `grep -c` no HTML pré-renderizado (`.next/server/app/index.html`). Ele deve conter o `titleLead`, a primeira `word` do hero, os 4 títulos de projeto e `https://wa.me/`.
- [ ] **Step 5: Verificação responsiva:** `npm start` + `scripts/shot.sh /tmp/claude-1000/s/021818199639/scratchpad/shots 360 768 1440` (ler os comentários do topo do script antes). Via Chrome, medir `scrollWidth <= innerWidth` em 360px e listar links/botões com altura < 44px (esperado: nenhum).
- [ ] **Step 6: Reduced motion:** emular `prefers-reduced-motion: reduce` (CDP `Emulation.setEmulatedMedia`) e confirmar: sem cursor custom, marquee parado, hero ainda trocando só com fade.
- [ ] **Step 7: Lighthouse mobile** (`npx lighthouse http://localhost:3000 --preset=perf --form-factor=mobile` ou via Chrome DevTools). Meta: Performance ≥ 90, Acessibilidade ≥ 95. Se ficar abaixo, registrar o principal ofensor e corrigir antes do commit.
- [ ] **Step 8:** `npm test && npm run lint && npm run build`, depois commit `feat: cursor, 404 e OG no visual novo; docs atualizados`.
