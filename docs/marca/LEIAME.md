# Logo Play Software (03/12/2026)

**A ideia:** um "P" cujo vão (o furo da barriga) é um botão de play ▶ verde, com um cursor de
terminal `_` ao pé da haste. Play + software numa letra só, e o cursor conversa com o efeito de
"decodificação" do crédito nos sites dos clientes.

**Construção** (nada desenhado a olho): grade de 120 unidades de altura — haste 26, barriga 80
(meio círculo de raio 40), vão triangular de 44 encostado na haste, ▶ verde recuado 3,2 do vão
em direção ao incentro, cursor 28×11. No logo horizontal o x-height do texto ocupa a metade de
baixo da barriga: a ponta do ▶ aponta para o topo das minúsculas e a base do texto coincide com o
pé da barriga.

**Texto:** JetBrains Mono (a fonte do site) convertida em curvas — "play" ExtraBold, "software"
Medium no cinza `#8A9BA3`. Os SVGs não dependem de fonte instalada.

**Cores:** `#0A0E10` (fundo/tinta) · `#E8EDEF` (P sobre escuro) · `#00E39B` (verde; `#00C487` sobre
branco, para ler melhor) · `#8A9BA3` / `#5B6B73` (software).

## Arquivos (`logo/svg` e `logo/jpg`)

- `horizontal-fundo-escuro` / `-fundo-claro` — uso principal (header, assinatura, documentos).
- `vertical-fundo-escuro` / `-fundo-claro` — capas, redes sociais, cartão.
- `simbolo-fundo-escuro` / `-fundo-claro` — só o P, para espaços pequenos.
- `icone` — avatar/app/favicon (P num quadrado escuro arredondado).
- `svg/play-software-horizontal-animado.svg` — com o cursor piscando, para web.

JPGs em 2400 px de largura (ícone em 1024 px). SVGs com fundo transparente.

## Regerar

    mkdir /tmp/logo && cd /tmp/logo && npm i opentype.js @resvg/resvg-js
    NODE_PATH=/tmp/logo/node_modules node docs/marca/gerar-logo.mjs <pasta com as TTF da JetBrains Mono v2.304>

O script grava PNG temporário; os JPGs saem com Pillow (fundo branco, qualidade 95).
