# Play Software — Site Institucional

Site da Play Software: dois devs que fazem sites, lojas virtuais e sistemas para pequenas e
médias empresas. A página inteira leva a uma ação, "Quanto custa meu site?": um orçamento
interativo de três perguntas que abre o WhatsApp com a mensagem já preenchida. No caminho,
o visitante vê a "vitrine viva" (uma janela de navegador que vira padaria, loja e sistema),
os trabalhos reais em escada, o que fazemos, como funciona e quem somos.

Site 100% estático, página única (`/`), construído com **Next.js 16** (App Router) e
**Tailwind CSS v4**. Sem backend, sem banco de dados — todo o conteúdo textual vive num
único arquivo TypeScript tipado.

Para detalhes de arquitetura, design system e convenções de código, veja
[`CLAUDE.md`](./CLAUDE.md). Para o spec de design original (aprovado pelo cliente), veja
[`docs/superpowers/specs/2026-08-14-playsoftware-site-design.md`](./docs/superpowers/specs/2026-08-14-playsoftware-site-design.md).

## Comandos

Node 22 (ou mais recente) é necessário — o script `dev`/`build`/etc. usa recursos do
Next 16 que exigem uma versão recente. Se o Node padrão da máquina for mais antigo, use o
[nvm](https://github.com/nvm-sh/nvm) para instalar/ativar a versão certa antes de rodar
qualquer comando abaixo:

```bash
nvm install 22
nvm use 22
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Sobe o servidor de desenvolvimento (`next dev`), com hot reload. |
| `npm run build` | Gera o build de produção estático (`next build`). A rota `/` é pré-renderizada. |
| `npm start` | Serve o build de produção já gerado (rode `build` antes). |
| `npm test` | Roda a suíte de testes (Vitest) uma vez. |
| `npm run test:watch` | Roda os testes em modo watch. |
| `npm run lint` | Roda o ESLint. Deve terminar sem nenhum aviso. |

Antes de considerar qualquer mudança pronta, os três comandos abaixo devem passar limpos:

```bash
npm test && npm run build && npm run lint
```

## Como atualizar o conteúdo

**Todo o conteúdo textual do site vive em [`src/content/site.ts`](./src/content/site.ts).**
Títulos, mini-sites do hero, projetos, níveis, passos, fundadores, perguntas e opções do
orçamento, modelo da mensagem do WhatsApp, links do rodapé, SEO — tudo isso é um único
objeto `site` tipado. Nenhum componente em `src/components/` deveria ter texto de
marca ou de conteúdo escrito diretamente no JSX; se algo assim aparecer, é para ser movido
para `site.ts`.

Para trocar um texto, uma opção do orçamento, um projeto etc., edite o campo
correspondente em `site.ts` — os componentes só consomem esses valores, não precisam ser
tocados.

### Imagens

- **Trabalhos:** `public/portfolio/` — hoje contém SVGs placeholder (`tsteck.svg`,
  `aulamarcada.svg`, `mercado-livre.svg`, `vortex.svg`). Cada projeto aceita **imagem ou
  vídeo**: coloque o arquivo em `public/portfolio/` e aponte o campo `media` do projeto em
  `site.projects`. Arquivos `.mp4`/`.webm` viram vídeo mudo em loop automaticamente
  (`src/lib/media.ts`); o resto vira imagem. Proporção ideal: 16:10 (é a janela de
  navegador onde a mídia aparece).
- **Fundadores:** `public/founders/` — mesma lógica, com os campos `photo` em
  `site.founders`.

### Pendências conhecidas (placeholders a substituir com o cliente)

O site funciona normalmente com os placeholders atuais — nada abaixo bloqueia o
funcionamento ou o deploy. Quando os dados reais estiverem disponíveis, atualize:

| Campo | Onde | Placeholder atual |
|---|---|---|
| WhatsApp (só dígitos, com DDI) | `site.contact.whatsapp` | `5511999999999` |
| E-mail | `site.contact.email` | `contato@playsoftware.dev` |
| URL de cada projeto | `site.projects[].url` | `#` em 3 projetos (AulaMarcada já tem a URL real) — com `#`, o link "Ver site" não aparece |
| Endereço mostrado na barra da janela de cada projeto | `site.projects[].address` | `tsteck.com.br`, `vortexpatins.com.br`, `loja-mercadolivre.com.br` são palpites — conferir |
| URLs de GitHub / LinkedIn / Instagram | `site.footer.socials[].url` | `#` (os 3 — o rodapé já esconde automaticamente qualquer social cuja URL seja `#`) |

O link de WhatsApp é normalizado (só dígitos) tanto no botão final do orçamento quanto nos
links diretos — ver `src/lib/whatsapp.ts` — então qualquer formatação (`+55 (11)
98888-7777`, com espaços, traços etc.) funciona no campo `whatsapp`.

## Deploy (Vercel)

O site está no projeto Vercel `playsoftware-site` (time `cheloideas`), conectado ao
repositório GitHub `CheloCortez/playsoftware-site`:

- todo push na `main` gera um deploy de **produção** automaticamente;
- pushes em outras branches geram deploys de **preview**.

Domínios do projeto: `playsoftware.dev` (principal) e `www.playsoftware.dev`
(redireciona 308 para o principal). O DNS do domínio fica na name.com.

Deploy manual pela CLI, se necessário: `npx vercel --prod`.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS v4** (tokens de design em `src/app/globals.css`, via `@theme`)
- **Motion** (`motion/react`) — única biblioteca de animação
- **TypeScript** (strict)
- **Vitest** para testes unitários
- **ESLint** (`eslint-config-next`)
