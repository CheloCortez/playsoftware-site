// Gera a logo da Play Software (SVG + JPG) a partir de geometria construída à mão
// e da JetBrains Mono (a fonte do site), convertida em curvas.
//
// Uso (as dependências não ficam no projeto):
//   mkdir /tmp/logo && cd /tmp/logo && npm i opentype.js @resvg/resvg-js
//   NODE_PATH=/tmp/logo/node_modules node docs/marca/gerar-logo.mjs <pasta-das-ttf-da-JetBrainsMono>
// As TTFs vêm do release oficial: github.com/JetBrains/JetBrainsMono/releases (v2.304).
//
// A MARCA: um "P" cujo miolo (o vão da barriga) é um botão de play ▶, com um
// cursor de terminal "_" ao pé da haste — play + software numa letra só.
// Grade de 120 unidades de altura; tudo abaixo é número, nada desenhado a olho.

import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const opentype = require("opentype.js");
const { Resvg } = require("@resvg/resvg-js");

const FONTES = process.argv[2];
if (!FONTES) throw new Error("informe a pasta com as TTF da JetBrains Mono");
const SAIDA = join(dirname(fileURLToPath(import.meta.url)), "logo");
mkdirSync(join(SAIDA, "svg"), { recursive: true });
mkdirSync(join(SAIDA, "jpg"), { recursive: true });

const fonte = (peso) => {
  const b = readFileSync(join(FONTES, `JetBrainsMono-${peso}.ttf`));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const EXTRABOLD = fonte("ExtraBold");
const MEDIUM = fonte("Medium");

// ── Cores (as do site: globals.css do playsoftware-site) ─────────────────────
const COR = {
  fundoEscuro: "#0A0E10",
  fundoClaro: "#FFFFFF",
  texto: "#E8EDEF",
  tinta: "#0A0E10",
  verde: "#00E39B",
  verdeClaro: "#00C487", // o mesmo verde, um passo mais escuro para ler sobre branco
  apagado: "#8A9BA3",
  apagadoClaro: "#5B6B73",
};

// ── Geometria da marca ───────────────────────────────────────────────────────
const H = 120; // altura total (haste)
const HASTE = 26; // largura da haste
const BARRIGA = 80; // altura da barriga
const R = BARRIGA / 2; // raio do lado direito
const LARG = 90; // ponta direita da barriga
const CX = LARG - R; // centro do arco
const TRI_H = 44; // altura do lado vertical do ▶ (o vão)
const TRI_PROF = 0.9; // profundidade do ▶ em relação à altura
const FOLGA = 3.2; // filete escuro entre o P e o ▶ verde (o ▶ "encaixado" no vão)
const CANTO = 1.6; // arredondamento do ▶ (meia largura do traço de contorno)
const CURSOR = { x: HASTE + 8, y: H - 11, w: 28, h: 11 };

const f = (n) => +n.toFixed(2);

// Vão triangular (furo do P), com o lado vertical encostado na haste.
const vao = [
  [HASTE, R - TRI_H / 2],
  [HASTE, R + TRI_H / 2],
  [HASTE + TRI_H * TRI_PROF, R],
];

// ▶ verde: o vão encolhido em direção ao incentro (recuo FOLGA + CANTO em cada lado).
function recuar(tri, d) {
  const lado = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const [A, B, C] = tri;
  const a = lado(B, C), b = lado(A, C), c = lado(A, B);
  const p = a + b + c;
  const I = [(a * A[0] + b * B[0] + c * C[0]) / p, (a * A[1] + b * B[1] + c * C[1]) / p];
  const s = p / 2;
  const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
  const k = (area / s - d) / (area / s);
  return tri.map(([x, y]) => [I[0] + (x - I[0]) * k, I[1] + (y - I[1]) * k]);
}
const play = recuar(vao, FOLGA + CANTO);
const poli = (pts) => "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "Z";

// Silhueta do P (haste + barriga) com o vão furado (evenodd).
const pathP =
  `M0 0H${CX}A${R} ${R} 0 0 1 ${CX} ${BARRIGA}H${HASTE}V${H}H0Z` + poli(vao);

function simbolo({ tinta, verde, animado = false }) {
  const pisca = animado
    ? `<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.5;.5;1" dur="1.06s" repeatCount="indefinite"/>`
    : "";
  return (
    `<path d="${pathP}" fill="${tinta}" fill-rule="evenodd"/>` +
    `<path d="${poli(play)}" fill="${verde}" stroke="${verde}" stroke-width="${CANTO * 2}" stroke-linejoin="round"/>` +
    `<rect x="${CURSOR.x}" y="${CURSOR.y}" width="${CURSOR.w}" height="${CURSOR.h}" fill="${verde}">${pisca}</rect>`
  );
}
const SIMB_W = LARG;

// ── Texto em curvas ──────────────────────────────────────────────────────────
// Monta o texto glifo a glifo com espaçamento extra (tracking, em unidades).
function texto(font, str, size, tracking = 0) {
  const escala = size / font.unitsPerEm;
  let x = 0;
  const partes = [];
  for (const ch of str) {
    const g = font.charToGlyph(ch);
    partes.push(g.getPath(x, 0, size).toPathData(2));
    x += g.advanceWidth * escala + tracking;
  }
  const largura = x - tracking;
  const asc = font.tables.os2.sCapHeight * escala; // altura de maiúscula
  const xh = font.tables.os2.sxHeight * escala;
  return { d: partes.join(""), largura, asc, xh, escala };
}

// ── Composições ──────────────────────────────────────────────────────────────
// Linha "play software": x-height = metade de baixo da barriga (y 40→80), então
// a ponta do ▶ (y 40) aponta para o topo das minúsculas e a base do texto
// coincide com o pé da barriga. "play" pesado, "software" médio e apagado.
const XH = BARRIGA - R; // 40
function linha(cores, xh = XH) {
  const p = texto(EXTRABOLD, "play", 100, -1);
  const s = texto(MEDIUM, "software", 100, -1);
  const esc = xh / p.xh;
  const espaco = 0.42 * xh;
  const largura = (p.largura + s.largura) * esc + espaco;
  const corpo = (x, base) =>
    `<path transform="translate(${f(x)} ${base}) scale(${f(esc)})" d="${p.d}" fill="${cores.tinta}"/>` +
    `<path transform="translate(${f(x + p.largura * esc + espaco)} ${base}) scale(${f(esc)})" d="${s.d}" fill="${cores.apagado}"/>`;
  return { largura, corpo, desc: 0.42 * xh };
}

function horizontal(cores) {
  const l = linha(cores);
  const x0 = SIMB_W + 34;
  return { w: x0 + l.largura, h: H, corpo: simbolo(cores) + l.corpo(x0, BARRIGA) };
}

// Vertical: símbolo centrado em cima, a mesma linha embaixo.
function vertical(cores) {
  const xh = 22;
  const l = linha(cores, xh);
  const w = Math.max(l.largura, SIMB_W);
  const base = H + 26 + xh * 1.45; // respiro + ascendentes
  return {
    w,
    h: base + l.desc,
    corpo:
      `<g transform="translate(${f((w - SIMB_W) / 2)} 0)">${simbolo(cores)}</g>` +
      l.corpo((w - l.largura) / 2, base),
  };
}

function soSimbolo(cores) {
  return { w: SIMB_W, h: H, corpo: simbolo(cores) };
}

// Ícone de app / avatar: símbolo num quadrado escuro arredondado.
function icone() {
  const lado = 200;
  const esc = 0.92;
  const tx = (lado - SIMB_W * esc) / 2;
  const ty = (lado - H * esc) / 2;
  return {
    w: lado,
    h: lado,
    corpo:
      `<rect width="${lado}" height="${lado}" rx="44" fill="${COR.fundoEscuro}"/>` +
      `<g transform="translate(${f(tx)} ${f(ty)}) scale(${esc})">${simbolo({ tinta: COR.texto, verde: COR.verde })}</g>`,
  };
}

// ── Saída ────────────────────────────────────────────────────────────────────
const ESCURO = { tinta: COR.texto, verde: COR.verde, apagado: COR.apagado };
const CLARO = { tinta: COR.tinta, verde: COR.verdeClaro, apagado: COR.apagadoClaro };

function svg({ w, h, corpo }, titulo, margem = 0, fundo = null) {
  const W = w + margem * 2, Hh = h + margem * 2;
  const bg = fundo ? `<rect width="${f(W)}" height="${f(Hh)}" fill="${fundo}"/>` : "";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(W)} ${f(Hh)}" width="${f(W)}" height="${f(Hh)}" role="img" aria-label="${titulo}">` +
    `<title>${titulo}</title>${bg}<g transform="translate(${margem} ${margem})">${corpo}</g></svg>\n`
  );
}

function jpg(nome, peca, fundo, larguraPx) {
  const margem = Math.max(peca.w, peca.h) * 0.22;
  const conteudo = svg(peca, "Play Software", margem, fundo);
  const png = new Resvg(conteudo, { fitTo: { mode: "width", value: larguraPx } }).render().asPng();
  writeFileSync(join(SAIDA, "jpg", `${nome}.png.tmp`), png);
}

const pecas = {
  "play-software-horizontal-fundo-escuro": [horizontal(ESCURO), COR.fundoEscuro],
  "play-software-horizontal-fundo-claro": [horizontal(CLARO), COR.fundoClaro],
  "play-software-vertical-fundo-escuro": [vertical(ESCURO), COR.fundoEscuro],
  "play-software-vertical-fundo-claro": [vertical(CLARO), COR.fundoClaro],
  "play-software-simbolo-fundo-escuro": [soSimbolo(ESCURO), COR.fundoEscuro],
  "play-software-simbolo-fundo-claro": [soSimbolo(CLARO), COR.fundoClaro],
};

for (const [nome, [peca, fundo]] of Object.entries(pecas)) {
  writeFileSync(join(SAIDA, "svg", `${nome}.svg`), svg(peca, "Play Software"));
  jpg(nome, peca, fundo, 2400);
}

const ic = icone();
writeFileSync(join(SAIDA, "svg", "play-software-icone.svg"), svg(ic, "Play Software"));
writeFileSync(
  join(SAIDA, "jpg", "play-software-icone.png.tmp"),
  new Resvg(svg(ic, "Play Software"), { fitTo: { mode: "width", value: 1024 } }).render().asPng(),
);

// Versão animada (cursor piscando), para web.
writeFileSync(
  join(SAIDA, "svg", "play-software-horizontal-animado.svg"),
  svg(
    (() => {
      const h = horizontal(ESCURO);
      return { ...h, corpo: h.corpo.replace(simbolo(ESCURO), simbolo({ ...ESCURO, animado: true })) };
    })(),
    "Play Software",
  ),
);

console.log("ok:", SAIDA);
