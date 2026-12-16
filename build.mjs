// Génère index.html et projets.html à partir de content.mjs.  Usage : node build.mjs
import { writeFileSync } from "node:fs";
import { person, sites, skills, videos, ugcMore, ugcStats, ugcStory, posters, designs, about, jobs, studies, languages, tools } from "./content.mjs";

const pad = (n) => String(n).padStart(2, "0");
const arrow = `<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h19M13 4l8 8-8 8"/></svg>`;
const blurTail = (word, count) =>
  [...word].map((c, i) => {
    const step = i - (word.length - count) + 1;
    return step > 0 ? `<i style="--b:${step}">${c}</i>` : c;
  }).join("");

const siteTile = (s) => `
        <a class="tile tile--${s.size}" href="${s.url}" target="_blank" rel="noopener" aria-label="Ouvrir le site ${s.name}, nouvel onglet">
          <span class="tile__img"><img src="assets/img/${s.img}" alt="Page d'accueil du site ${s.name}" loading="lazy">${aiTag(s)}</span>
          <span class="tile__cap"><span>${s.name}</span><b>${s.type}</b></span>
        </a>`;

const skillRow = (s, i) => `
        <li class="skill">
          <h3><button type="button" aria-expanded="false" aria-controls="skill-${i}">
            <span class="skill__name">${s.name}<sup>[${pad(s.items.length)}]</sup></span>${arrow}
          </button></h3>
          <img class="skill__img" src="assets/img/${s.img}" alt="" loading="lazy">
          <div class="skill__body" id="skill-${i}" hidden><ul>${s.items.map((t) => `<li>${t}</li>`).join("")}</ul></div>
        </li>`;

const videoTile = (v) => `
        <li><button class="reel" type="button" data-video="assets/video/${v.id}.mp4" data-title="${v.brand}, ${v.title}">
          <span class="reel__media"><img src="assets/img/v-${v.id}.webp" alt="" loading="lazy">
            <video muted loop playsinline preload="none" data-src="assets/video/${v.id}-loop.mp4" aria-hidden="true" tabindex="-1"></video></span>
          <span class="tile__cap"><span>${v.brand}</span><b>${v.time}</b></span>
          <span class="reel__sub">${v.title}</span><span class="sr">Lire la vidéo</span>
        </button></li>`;

const aiTag = (item) => (item.ai ? `<span class="ai">CRÉÉ AVEC L'IA</span>` : "");

// Une phrase par ligne.
const lines = (text) => text.replace(/([.?!]) (?=\S)/g, "$1<br>");

const shotTile = (s) => `
          <figure><button type="button" data-image="assets/img/${s.img}" data-title="${s.caption}"><img src="assets/img/${s.img}" alt="${s.alt}" loading="lazy"></button>
            <figcaption>${s.caption}</figcaption></figure>`;

const brandList = () => `<dl>${ugcMore.map((u) => `<div><dt>${u.brand}</dt><dd>${u.text}</dd></div>`).join("")}</dl>`;

// Chaque bloc de texte est posé à côté de ses captures, ou de la liste des marques.
const storyRow = (s) => `
      <div class="story"><div class="story__text"><h3>${s.title}</h3>${s.items.map((t) => `<p>${t}</p>`).join("")}</div>
        <div class="${s.shots ? `shots${s.shots.length > 1 && !s.stacked ? " shots--2" : ""}` : "brands"}">${s.shots ? s.shots.map(shotTile).join("") : brandList()}</div></div>`;

// Bulles décoratives : [bord, x, y, diamètre] en vw.
const BUBBLES = {
  sites: [["right", -4, 3, 11], ["right", 9, 8.4, 2.6]],
  apropos: [["left", -4, 0.4, 8], ["left", 5.4, 2.2, 1.7]],
  competences: [["right", -3, 0.6, 7.6], ["right", 6.4, 5, 1.6]],
  "cv-video": [["left", -3.4, 0.6, 7.6], ["left", 5.6, 1.4, 2.2]],
  videos: [["right", -4.4, -0.6, 10], ["right", 7.4, 2, 2]],
  design: [["right", -5, 0.8, 13], ["right", 10, 7.6, 3], ["right", 14.6, 5.4, 1.2]],
  parcours: [["left", 5, -4, 9], ["left", 15.6, -2, 3.6], ["right", -2, -5, 12]],
  projets: [["right", -4, 2, 13], ["right", 11, 10, 2.8]],
};
const bubbles = (id) => BUBBLES[id].map(([side, x, y, size]) => `<i class="bubble bubble--${side}" style="--x:${x};--y:${y};--s:${size}" aria-hidden="true"></i>`).join("");

const designTile = (d) => `
        <figure class="work"${d.ratio ? ` style="--r:${d.ratio}"` : ""}>
          <button type="button" data-image="assets/img/${d.img}" data-title="${d.name}, ${d.type}${d.ai ? ", créé avec l'IA" : ""}"><img src="assets/img/${d.img}" alt="${d.alt}" loading="lazy">${aiTag(d)}</button>
          <figcaption class="tile__cap"><span>${d.name}</span><b>${d.type}</b></figcaption>
        </figure>`;

const bullets = (items) => `<ul class="dots">${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;

const jobRow = (j) => `
        <li class="job"><span class="job__year">${j.year}</span>
          <h3>${j.role}<span>${j.company}</span></h3>
          <div><p class="job__meta">${j.meta}</p>${bullets(j.items)}</div></li>`;

const studyCol = (s) => `<div><h3>${s.name}</h3><p class="job__meta">${s.meta}</p>${bullets(s.items)}</div>`;

const projectRow = (s, i) => `
      <article class="project" id="${s.id}">
        <a class="project__main" href="${s.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="assets/img/p-${s.id}.webp" alt="" ${i ? 'loading="lazy"' : ""}>${aiTag(s)}</a>
        <div class="project__side">
          <img src="assets/img/p-${s.id}2.webp" alt="Autre page du site ${s.name}" loading="lazy">
          <h2>${s.name}</h2>
          <p class="job__meta">${s.type}</p>
          <p>${lines(s.text)}</p>
          <a class="more" href="${s.url}" target="_blank" rel="noopener">ouvrir le site<span class="sr"> ${s.name}, nouvel onglet</span> ${arrow}</a>
        </div>
      </article>`;

const links = (base) => [["sites", "sites web"], ["videos", "expérience UGC"], ["design", "design"], ["parcours", "parcours"]]
  .map(([id, label]) => `<a href="${base}#${id}">${label}${arrow}</a>`).join("");

const head = (title, description) => `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="https://nathez1.github.io/portfolio-ethan/assets/img/hero.webp">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/jbmono.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css">
<script>document.documentElement.classList.add("js")</script>
</head>
<body>`;

const header = (base) => `
<header class="top wrap" id="haut">
  <a class="brand" href="${base || "#haut"}">ETHAN.P</a>
  <a class="top__tel" href="tel:${person.telHref}">${person.tel}</a>
  <div class="drop">
    <button class="menu" type="button" aria-expanded="false" aria-controls="nav">menu ${arrow}</button>
    <nav id="nav" aria-label="Navigation principale">${links(base)}</nav>
  </div>
  <a class="top__cta" href="${base}#contact">contact</a>
</header>`;

const footer = (base) => `
<footer class="foot wrap">
  <a class="foot__brand" href="${base || "#haut"}">ETHAN.P</a>
  <nav aria-label="Pied de page">${links(base)}</nav>
  <div class="foot__links"><a href="projets.html">tous les projets</a><a href="mailto:${person.email}">email</a><a href="tel:${person.telHref}">téléphone</a></div>
  <small>@2026 Ethan Pierre</small><small>Bagneaux-sur-Loing, 77</small><small>Permis B</small>
</footer>`;

const html = `${head("Ethan Pierre, créateur de contenu et webdesigner", "Portfolio d'Ethan Pierre : sites web, vidéos UGC, réseaux sociaux et design graphique.")}
<a class="skip" href="#sites">Aller aux projets</a>
${header("")}

<main>
  <section class="hero wrap" aria-labelledby="titre">
    <p class="tagline"><span>CRÉER LE CONTENU,</span><span>CODER LE SITE,</span><span>FAIRE PARLER LA MARQUE.</span></p>
    <div class="stage">
      <img class="stage__photo" src="assets/img/hero.webp" alt="Ethan Pierre en t-shirt blanc, en extérieur, devant une forêt et un ciel bleu" fetchpriority="high">
      <h1 id="titre"><span class="sr">Ethan Pierre, créateur de contenu et webdesigner</span>
        <span aria-hidden="true"><span>${blurTail("CRÉATEUR", 3)}</span><span>DE ${blurTail("CONTENU", 4)}</span><span>&amp; WEBDESIGN</span></span></h1>
      <div class="stage__aside">
        <p>MON CV EN VIDÉO.</p>
        <video muted loop playsinline autoplay preload="metadata" poster="assets/img/cv-cle.webp" src="assets/video/cv-video-loop.mp4" aria-hidden="true" tabindex="-1"></video>
        <a class="more" href="#cv-player" data-play="cv-player">voir en entier ${arrow}</a>
      </div>
    </div>
    <div class="sign">
      <div class="logo" aria-hidden="true">
        <canvas id="logo"></canvas>
        <p class="logo__words"><span>SCRIPT.</span><span>TOURNAGE.</span><span>MONTAGE.</span><span>WEB.</span><span>SOCIAL.</span></p>
      </div>
      <p class="sign__text mono">JE CHERCHE UN POSTE EN MARKETING DIGITAL : <span>CRÉATEUR DE CONTENU, COMMUNITY MANAGER OU PORTE-PAROLE.</span></p>
    </div>
  </section>

  <section class="wrap block" id="sites" aria-labelledby="h-sites">${bubbles("sites")}
    <h2 id="h-sites"><em>MES</em> SITES WEB</h2>
    <div class="grid">${sites.map(siteTile).join("")}
        <div class="grid__note"><p>${sites.length} SITES EN LIGNE, <span>DE LA MAQUETTE AU CODE.</span><br>CHAQUE MARQUE A SON TON, SA TYPO ET SA COULEUR.<br><span>CLIQUE SUR UNE IMAGE POUR OUVRIR LE SITE.</span></p>
          <a class="more" href="projets.html">tous les projets ${arrow}</a></div>
    </div>
  </section>

  <section class="wrap block about" id="apropos" aria-labelledby="h-about">${bubbles("apropos")}
    <div class="about__text">
      <h2 id="h-about"><em>À PROPOS</em> DE MOI</h2>
      <div class="about__lead">${about.map((p) => `<p${p.soft ? ' class="soft"' : ""}>${p.text}</p>`).join("")}</div>
      <a class="more" href="#parcours">voir mon parcours ${arrow}</a>
    </div>
    <img class="about__big" src="assets/img/ethan-portrait.webp" alt="Portrait d'Ethan Pierre en extérieur, t-shirt blanc, devant une forêt" loading="lazy">
  </section>

  <section class="wrap block" id="competences" aria-labelledby="h-skills">${bubbles("competences")}
    <h2 class="sr" id="h-skills">Compétences</h2>
    <ul class="skills">${skills.map(skillRow).join("")}
    </ul>
  </section>

  <section class="wrap block" id="cv-video" aria-labelledby="h-cv">${bubbles("cv-video")}
    <div class="split"><h2 id="h-cv"><em>ET SI ON FAISAIT</em> MIEUX QU'UN CV ?</h2>
      <p class="mono">CONCEPT, SCRIPT, TOURNAGE ET MONTAGE.<br><span>MON CV EN 1 MIN 29, DIFFUSÉ SUR LINKEDIN.</span></p></div>
    <video class="player" id="cv-player" controls playsinline preload="metadata" poster="assets/img/cv-affiche.webp" src="assets/video/cv-video.mp4" aria-label="CV vidéo d'Ethan Pierre"></video>
  </section>

  <section class="block" id="videos" aria-labelledby="h-videos">${bubbles("videos")}
    <div class="wrap">
      <div class="split"><h2 id="h-videos"><em>MON EXPÉRIENCE</em> UGC, EN VIDÉO</h2>
        <p class="mono"><span class="if-hover">SURVOLE UNE VIDÉO POUR UN APERÇU.<br></span>CLIQUE POUR LA LIRE AVEC LE SON.</p></div>
      <ul class="stats">${ugcStats.map((s) => `<li><b>${s.value}</b><span>${s.label}</span></li>`).join("")}</ul>
    </div>
    <ul class="reels" tabindex="0" aria-label="Vidéos, défilement horizontal">${videos.map(videoTile).join("")}
    </ul>
    <div class="wrap">
      <div class="reels__nav"><button type="button" data-dir="-1" aria-label="Vidéos précédentes">${arrow}</button><button type="button" data-dir="1" aria-label="Vidéos suivantes">${arrow}</button></div>
      ${ugcStory.map(storyRow).join("")}
    </div>
  </section>

  <section class="wrap block" id="design" aria-labelledby="h-design">${bubbles("design")}
    <h2 id="h-design"><em>DESIGN</em> GRAPHIQUE<sup>[${pad(posters.length + designs.length)}]</sup></h2>
    <div class="posters">${posters.map(designTile).join("")}
    </div>
    <div class="works">${designs.map(designTile).join("")}
    </div>
  </section>

  <section class="dark" id="parcours" aria-labelledby="h-parcours">${bubbles("parcours")}
    <div class="wrap">
      <h2 class="focus" id="h-parcours">[ PARCOURS ]</h2>
      <p class="dark__lead">Trois alternances, deux stages et un premier job en équipe.<br>À chaque fois, une marque à faire connaître et des gens à qui parler.</p>
      <ol class="jobs">${jobs.map(jobRow).join("")}
      </ol>
      <div class="cols">
        <div class="cols__head">FORMATION</div>${studies.map(studyCol).join("")}
        <div class="cols__head">LANGUES</div>${languages.map(studyCol).join("")}
        <div class="cols__head">OUTILS</div><p class="tools">${tools.join("<i> / </i>")}</p>
      </div>
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="h-contact">
    <img class="contact__bg" src="assets/img/contact.webp" alt="" loading="lazy">
    <div class="card">
      <img src="assets/img/contact-photo.webp" alt="Ethan Pierre, souriant, en chemise claire" loading="lazy">
      <h2 id="h-contact">ON TRAVAILLE ENSEMBLE ?</h2>
      <p class="mono">UN POSTE, UNE CAMPAGNE OU UN SITE À CRÉER.<br><span>ÉCRIS-MOI OU APPELLE-MOI.</span></p>
      <a class="line" href="mailto:${person.email}">${person.email} ${arrow}</a>
      <a class="line" href="tel:${person.telHref}">${person.tel} ${arrow}</a>
    </div>
  </section>
</main>

${footer("")}

<dialog class="viewer" aria-labelledby="viewer-title">
  <div class="viewer__bar"><p id="viewer-title"></p><button type="button" class="viewer__close">fermer</button></div>
  <div class="viewer__body"></div>
</dialog>
<script src="script.js" defer></script>
</body>
</html>
`;

const projects = `${head("Mes sites web, Ethan Pierre", "Tous les sites web conçus et codés par Ethan Pierre.")}
<a class="skip" href="#projets">Aller aux projets</a>
${header("index.html")}

<main class="wrap projects" id="projets">${bubbles("projets")}
  <a class="back" href="index.html#sites">${arrow} accueil</a>
  <h1 class="projects__title"><em>TOUS MES</em> PROJETS WEB<sup>[${pad(sites.length)}]</sup></h1>
  ${sites.map(projectRow).join("")}
</main>
${footer("index.html")}
<script src="script.js" defer></script>
</body>
</html>
`;

writeFileSync(new URL("./index.html", import.meta.url), html);
writeFileSync(new URL("./projets.html", import.meta.url), projects);
