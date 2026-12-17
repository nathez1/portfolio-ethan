// Éléments de motion design posés à côté des titres. Styles : motion.css, animations calculées : motion.js.
const repeat = (count, render) => Array.from({ length: count }, (_, i) => render(i)).join("");
const spoken = (text) => `<span class="sr">${text}</span>`;

/* Bandeau : les mots défilent, séparés par une forme. Le second groupe est une copie pour boucler sans couture. */
export const band = (words, tone) => {
  const group = words.map((word) => `<span>${word}</span><i class="shape" data-static></i>`).join("");
  return `
  <div class="band band--${tone}" data-motion><div class="band__track"><p>${group}</p><p aria-hidden="true">${group}</p></div></div>`;
};

/* Cadre de sélection : le curseur tire la poignée, les lettres se resserrent puis se relâchent. */
export const pulled = (text) => `<b class="pull" data-motion>${text}<b class="pull__frame">${repeat(8, () => "<b></b>")}<svg viewBox="0 0 24 24"><path d="M3 2l17 9-7.5 2L9 20z"/></svg></b></b>`;

export const sparks = `<div class="sparks" data-motion aria-hidden="true">${repeat(3, () => `<i class="shape" data-static></i>`)}</div>`;

export const shapes = `<div class="shapes" data-motion aria-hidden="true">${repeat(3, (i) => `<i class="shape" data-morph="${i}"></i>`)}</div>`;

/* Le O s'étire et un point roule dedans. */
export const stretched = `${spoken("À propos de moi")}<span aria-hidden="true" data-motion class="stretch"><em>À PROP<i><b></b></i>S</em> DE MOI</span>`;

export const hopping = (word) => `<span class="hop" data-motion>${[...word].map((c, i) => `<i style="--i:${i}">${c}</i>`).join("")}</span>`;

export const tiles = `<div class="tiles" data-motion aria-hidden="true">${repeat(8, (i) => `<i style="--i:${i}"></i>`)}</div>`;

/* Anneau : la part remplie est une fraction de 1. */
export const ring = (part) => `<svg class="ring" viewBox="0 0 100 100" data-motion data-once aria-hidden="true"><circle cx="50" cy="50" r="41"/><circle cx="50" cy="50" r="41" pathLength="1" style="--part:${part}"/></svg>`;

export const globe = `<canvas class="globe" aria-hidden="true"></canvas>`;

export const sticker = (text) => `<p class="sticker" data-motion><i class="shape" data-static="burst"></i><span>${text}</span></p>`;
