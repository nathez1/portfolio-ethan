// Seconde couche de motion design : ouverture, scènes typographiques, bandeaux croisés, formes à lancer.
import { band } from "./motion.mjs";

const COLS = 6;
const ROWS = 4;
const repeat = (count, render) => Array.from({ length: count }, (_, i) => render(i)).join("");

/* Ouverture : un mur de carreaux pivote puis s'efface. Une fois par visite, sans dépendre des scripts de fin de page. */
export const openingGate = `<script>if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.vu){sessionStorage.vu=1;document.documentElement.classList.add("is-opening")}</script>`;
export const opening = `<div class="opening" aria-hidden="true">${repeat(COLS * ROWS, (i) => {
  const far = Math.hypot((i % COLS) - (COLS - 1) / 2, Math.floor(i / COLS) - (ROWS - 1) / 2);
  return `<i style="--far:${far.toFixed(1)}"><b></b></i>`;
})}</div>`;

/* Cinq scènes, une par verbe. Chacune bouge comme ce qu'elle raconte. */
const letters = (text) => [...text].map((c, i) => `<i style="--i:${i}">${c}</i>`).join("");
const HANDLES = [[36, 46], [500, 46], [964, 46], [36, 152], [500, 152], [964, 152]];
const handle = ([x, y], i) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" style="--i:${i}"/>`;

export const cuts = `
  <section class="cuts" aria-label="J'écris, je filme, je monte, je code, je dessine.">
    <div class="cut cut--write is-on" aria-hidden="true"><p>${letters("J'ÉCRIS")}<b></b></p></div>
    <div class="cut cut--film" aria-hidden="true"><p>JE FILME</p><span class="cut__rec">REC</span><span class="cut__time">00:0</span><i></i><i></i><i></i><i></i></div>
    <div class="cut cut--edit" aria-hidden="true"><p>${repeat(4, (i) => `<span style="--i:${i}">JE MONTE</span>`)}</p><b></b></div>
    <div class="cut cut--code" aria-hidden="true"><p><b>&lt;</b><span>JE CODE</span><b>/&gt;</b></p></div>
    <div class="cut cut--draw" aria-hidden="true"><svg viewBox="0 0 1000 190"><text x="500" y="150" text-anchor="middle" textLength="930">JE DESSINE</text>${HANDLES.map(handle).join("")}</svg></div>
  </section>`;

export const crossed = (first, second) => `
  <div class="cross">${band(first, "ink")}${band(second, "blue")}</div>`;

/* Bac à formes : on les attrape et on les lance. [mot, forme, couleur] */
const PIECES = [
  ["UGC", "burst", "blue"], ["WEB", "circle", "ink"], ["MONTAGE", "clover", "blue"], ["SCRIPT", "circle", "line"],
  ["DESIGN", "burst", "ink"], ["", "spark", "blue"], ["SOCIAL", "circle", "blue"], ["FIGMA", "clover", "ink"],
  ["", "burst", "line"], ["CAPCUT", "circle", "line"], ["", "spark", "ink"], ["TIKTOK", "burst", "blue"],
  ["", "clover", "ink"], ["", "circle", "blue"],
];
const piece = ([word, shape, tone]) => `<span class="piece piece--${tone}" data-shape="${shape}"><i></i><b>${word}</b></span>`;

export const pit = `
<div class="pit" aria-hidden="true"><p class="mono if-hover">ATTRAPE UNE FORME ET LANCE-LA.</p>${PIECES.map(piece).join("")}</div>`;
