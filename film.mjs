// Le film « Un point », intégré au défilement. Styles : film.css, comportement : film.js.
export const FILM_SECONDS = 82.8;
const CHAPTERS = [[0, "LE POINT"], [11, "MÉTIER"], [21, "VISUELS"], [56, "SITES"], [60.8, "VIDÉOS"], [67.8, "CHIFFRES"], [75.8, "CONTACT"]];

const chapter = ([start, label], i) => {
  const end = CHAPTERS[i + 1]?.[0] ?? FILM_SECONDS;
  return `<li style="flex:${(end - start).toFixed(1)}"><button type="button" data-time="${start}">${label}</button></li>`;
};

export const film = `
  <section class="film" id="film" aria-labelledby="h-film">
    <div class="film__stage">
      <div class="film__words">
        <h2 id="h-film"><em>1 MIN 23</em> <span>POUR FAIRE LE POINT<i class="film__dot" aria-hidden="true"></i></span></h2>
        <p class="mono">MON FILM DE PRÉSENTATION, EN MOTION DESIGN.<br><span class="film__hint">CONTINUE DE DESCENDRE, LE POINT S'OUVRE.</span></p>
      </div>
      <div class="film__bar">
        <div class="film__buttons"><button type="button" data-film="pause">PAUSE</button><button type="button" data-film="sound" class="film__sound">ACTIVER LE SON</button><span class="film__now" aria-hidden="true"></span></div>
        <div class="film__line"><ol aria-label="Chapitres du film">${CHAPTERS.map(chapter).join("")}</ol><i class="film__head" aria-hidden="true"></i></div>
      </div>
    </div>
    <div class="film__window"><video controls playsinline preload="none" poster="assets/img/film-affiche.webp" src="assets/video/film.mp4" data-small="assets/video/film-720.mp4" aria-label="Film de présentation d'Ethan Pierre"></video><i class="film__red" aria-hidden="true"></i></div>
  </section>`;
