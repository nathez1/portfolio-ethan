// Le film « Un point » : le point du titre s'ouvre au défilement et devient le film. Il se referme quand on s'en va.
(() => {
  "use strict";
  const section = document.getElementById("film");
  if (!section || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const find = (selector) => section.querySelector(selector);
  const stage = find(".film__stage");
  const words = find(".film__words");
  const dot = find(".film__dot");
  const frame = find(".film__window");
  const red = find(".film__red");
  const head = find(".film__head");
  const now = find(".film__now");
  const video = find("video");
  const chapters = [...section.querySelectorAll("[data-time]")];

  const OPEN_SCREENS = 1.05; // défilement nécessaire pour ouvrir le point, en hauteurs d'écran
  const CLOSE_SCREENS = 0.5; // et pour le refermer en partant vers le bas
  const START_DELAY_MS = 280; // un passage rapide par le menu ne lance pas le film
  const RESTART_BELOW_S = 15;
  const SQUARE_UNTIL = 0.7;
  const NIGHT_SPREAD = 14; // taille du carré noir par rapport au point, en fin d'ouverture
  const FILM_RATIO = 9 / 16;

  const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
  const mix = (a, b, t) => a + (b - a) * t;
  const between = (value, start, end) => clamp((value - start) / (end - start));

  let box = null;
  let startTimer = 0;
  let isOnStage = false;
  let isPausedByHand = false;
  let isQueued = false;

  section.classList.add("is-live");
  video.controls = false;
  video.removeAttribute("poster"); // la première image du film est blanche, comme la page
  video.muted = true;
  video.tabIndex = -1;
  if (innerWidth < 821) video.src = video.dataset.small;

  function measure() {
    words.style.transform = "none";
    const origin = stage.getBoundingClientRect();
    const point = dot.getBoundingClientRect();
    const wordsBox = words.getBoundingClientRect();
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const barHeight = find(".film__bar").offsetHeight + 14;
    const filmWidth = Math.min(width, (height - barHeight) / FILM_RATIO);
    const start = { x: point.left - origin.left + point.width / 2, y: point.top - origin.top + point.height / 2, width: point.width };
    const full = { x: width / 2, y: (height - barHeight) / 2, width: filmWidth, height: filmWidth * FILM_RATIO };
    const ratio = full.width / start.width;
    box = {
      height, start, full,
      // Point fixe du zoom : le titre et le point grandissent autour de lui.
      focus: { x: (start.x * ratio - full.x) / (ratio - 1), y: (start.y * ratio - full.y) / (ratio - 1) },
      pinned: section.offsetHeight - height,
    };
    words.style.transformOrigin = `${start.x - (wordsBox.left - origin.left)}px ${start.y - (wordsBox.top - origin.top)}px`;
    frame.style.width = `${full.width}px`;
    frame.style.height = `${full.height}px`;
    render();
  }

  function place({ x, y, width, height }) {
    frame.style.transform = `translate(${x - width / 2}px, ${y - height / 2}px) scale(${width / box.full.width}, ${height / box.full.height})`;
  }

  function openPoint(progress) {
    const { start, full, focus } = box;
    const width = start.width * (full.width / start.width) ** progress;
    const zoom = width / start.width;
    const x = focus.x + (start.x - focus.x) * zoom;
    const y = focus.y + (start.y - focus.y) * zoom;
    const spread = between(progress, 0.42, 0.82);
    place({ x, y, width, height: width * mix(1, FILM_RATIO, clamp(progress / SQUARE_UNTIL)) });
    words.style.transform = `translate(${x - start.x}px, ${y - start.y}px) scale(${zoom})`;
    words.style.opacity = 1 - between(zoom, 4, 12);
    words.style.visibility = zoom > 12 ? "hidden" : "";
    red.style.opacity = 1 - between(progress, 0.8, 0.98);
    stage.style.setProperty("--nx", `${x}px`);
    stage.style.setProperty("--ny", `${y}px`);
    stage.style.setProperty("--night", spread ? (width / 100) * mix(1, NIGHT_SPREAD, spread ** 2) : 0);
  }

  // En partant vers le bas, le film redevient un point rouge au milieu du noir, puis disparaît.
  function closeFilm(leaving) {
    const { full } = box;
    const closing = clamp(leaving / (box.height * CLOSE_SCREENS));
    const width = full.width * (1 - closing) ** 2;
    place({ x: full.x, y: full.y - leaving * 0.5, width, height: width * mix(FILM_RATIO, 1, closing) });
    red.style.opacity = between(closing, 0.12, 0.5);
    return closing;
  }

  function render() {
    isQueued = false;
    if (!box) return;
    const scrolled = -section.getBoundingClientRect().top;
    const progress = clamp(scrolled / (box.height * OPEN_SCREENS));
    const leaving = scrolled - box.pinned;
    openPoint(progress);
    const closing = leaving > 0 ? closeFilm(leaving) : 0;
    frame.style.visibility = progress > 0 && closing < 1 ? "visible" : "hidden";
    dot.style.visibility = progress > 0 ? "hidden" : "";
    section.toggleAttribute("data-open", progress > 0.9 && closing === 0);
    if (progress > 0.2 && video.preload === "none") video.preload = "auto";
    updatePlayback(progress > 0.9 && closing < 0.1);
  }

  function updatePlayback(isNowOnStage) {
    if (isNowOnStage === isOnStage) return;
    isOnStage = isNowOnStage;
    clearTimeout(startTimer);
    if (!isOnStage) video.pause();
    else if (!isPausedByHand && !video.ended) startTimer = setTimeout(play, START_DELAY_MS);
  }

  // Le navigateur peut refuser la lecture avec le son : on repasse alors en muet.
  function play() {
    isPausedByHand = false;
    video.play().catch(() => {
      video.muted = true;
      return video.play().catch(() => {}); // refus complet : le bouton LECTURE reste disponible
    });
  }

  function toggleSound() {
    video.muted = !video.muted;
    if (!video.muted && video.currentTime < RESTART_BELOW_S) video.currentTime = 0;
    play();
  }

  function togglePause() {
    if (video.paused) {
      play();
      return;
    }
    isPausedByHand = true;
    video.pause();
  }

  function label() {
    find(".film__sound").textContent = video.muted ? "ACTIVER LE SON" : "COUPER LE SON";
    find('[data-film="pause"]').textContent = video.ended ? "REVOIR" : video.paused ? "LECTURE" : "PAUSE";
  }

  const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

  function follow() {
    const time = video.currentTime;
    const current = chapters.findLast((button) => time >= Number(button.dataset.time)) || chapters[0];
    const index = chapters.indexOf(current);
    const begin = Number(current.dataset.time);
    const end = Number(chapters[index + 1]?.dataset.time) || video.duration || begin + 1;
    const cell = current.parentElement;
    head.style.transform = `translateX(${cell.offsetLeft + cell.offsetWidth * clamp((time - begin) / (end - begin)) - 6}px) rotate(${index * 90}deg)`;
    if (!current.hasAttribute("aria-current")) {
      chapters.forEach((button) => button.removeAttribute("aria-current"));
      current.setAttribute("aria-current", "true");
    }
    now.textContent = `${current.textContent} ${clock(time)} / 1:23`;
    if (!video.paused) requestAnimationFrame(follow);
  }

  const queue = () => {
    if (isQueued) return;
    isQueued = true;
    requestAnimationFrame(render);
  };

  section.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button?.dataset.film === "sound") toggleSound();
    else if (button?.dataset.film === "pause" || event.target.closest(".film__window")) togglePause();
    else if (button?.dataset.time) {
      video.currentTime = Number(button.dataset.time);
      play();
    }
  });
  ["play", "pause", "volumechange", "ended"].forEach((type) => video.addEventListener(type, label));
  ["play", "seeked"].forEach((type) => video.addEventListener(type, follow));
  addEventListener("scroll", queue, { passive: true });
  new ResizeObserver(measure).observe(stage);
  document.fonts.ready.then(measure);
})();
