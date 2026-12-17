(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover)").matches;

  /* ---------- Logotype : lettres brossées et pixels qui s'effritent ---------- */
  const WORD = "ETHAN.P";
  const HEAL_MS = 1400;
  const BRISTLES = 26;

  const createRandom = (seed) => {
    let state = seed;
    return () => {
      state = (state * 16807) % 2147483647;
      return state / 2147483647;
    };
  };

  const createCanvas = (width, height) => Object.assign(document.createElement("canvas"), { width, height });

  function drawWord(width, height) {
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const probe = 100;
    ctx.font = `800 ${probe}px "JetBrains Mono"`;
    ctx.letterSpacing = "-5px";
    const box = ctx.measureText(WORD);
    const inkWidth = box.actualBoundingBoxLeft + box.actualBoundingBoxRight;
    const size = (probe * width * 0.985) / inkWidth;
    ctx.font = `800 ${size}px "JetBrains Mono"`;
    ctx.letterSpacing = `${-size * 0.05}px`;
    const ink = ctx.measureText(WORD);
    ctx.fillStyle = "#0a0a0a";
    ctx.fillText(WORD, ink.actualBoundingBoxLeft, (height + ink.actualBoundingBoxAscent - ink.actualBoundingBoxDescent) / 2);
    return canvas;
  }

  function crumbleEdges(canvas, random) {
    const ctx = canvas.getContext("2d");
    const { width, height } = canvas;
    const cell = Math.max(2, Math.round(width / 520));
    const { data } = ctx.getImageData(0, 0, width, height);
    const isInk = (x, y) => x >= 0 && data[(y * width + x) * 4 + 3] > 128;
    for (let y = 0; y < height; y += cell) {
      for (let x = cell; x < width; x += cell) {
        if (isInk(x, y)) continue;
        const distance = [1, 2, 3, 4].find((step) => isInk(x - step * cell, y));
        if (distance && random() < 0.8 - distance * 0.17) ctx.fillRect(x, y, cell - 0.5, cell - 0.5);
      }
    }
  }

  function brush(canvas, random, [x0, y0, x1, y1, x2, y2], thickness) {
    const ctx = canvas.getContext("2d");
    const { width: w, height: h } = canvas;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    for (let i = 0; i < BRISTLES; i += 1) {
      const offset = (i / (BRISTLES - 1) - 0.5) * thickness * h;
      const isEdge = Math.abs(i / (BRISTLES - 1) - 0.5) > 0.28;
      ctx.lineWidth = ((thickness * h) / BRISTLES) * (1.1 + random());
      ctx.setLineDash(isEdge ? [w * (0.01 + random() * 0.07), w * (0.004 + random() * 0.035)] : [w * 0.5, w * random() * 0.012]);
      ctx.lineDashOffset = random() * w;
      ctx.beginPath();
      ctx.moveTo(x0 * w, y0 * h + offset);
      ctx.quadraticCurveTo(x1 * w, y1 * h + offset * 1.2, x2 * w, y2 * h + offset * 0.8);
      ctx.stroke();
    }
    ctx.restore();
  }

  function renderLogo(width, height, strip) {
    const random = createRandom(77);
    const canvas = drawWord(width, height);
    crumbleEdges(canvas, random);
    brush(canvas, random, [-0.01, 0.46, 0.2, 0.28, 0.43, 0.2], 0.085);
    brush(canvas, random, [0.0, 0.3, 0.06, 0.2, 0.13, 0.0], 0.06);
    brush(canvas, random, [0.4, 0.98, 0.47, 0.5, 0.62, 0.4], 0.08);
    brush(canvas, random, [0.58, 0.78, 0.8, 0.5, 1.01, 0.3], 0.085);
    if (strip) canvas.getContext("2d").clearRect(0, height * (0.5 - strip / 2), width, height * strip);
    return canvas;
  }

  function setupLogo() {
    const canvas = $("#logo");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let base = null;
    let scratches = [];
    let frame = 0;

    const paint = () => {
      const now = performance.now();
      scratches = scratches.filter((s) => now - s.at < HEAL_MS);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, 0, 0);
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      scratches.forEach((s) => {
        ctx.lineWidth = canvas.height * 0.13 * (1 - (now - s.at) / HEAL_MS);
        ctx.beginPath();
        ctx.moveTo(s.x0, s.y0);
        ctx.lineTo(s.x1, s.y1);
        ctx.stroke();
      });
      ctx.restore();
      frame = scratches.length ? requestAnimationFrame(paint) : 0;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio || 1, 2);
      const width = Math.round(rect.width * ratio);
      const height = Math.round(rect.height * ratio);
      if (!width || !height || (base && width === canvas.width && height === canvas.height)) return;
      canvas.width = width;
      canvas.height = height;
      const words = $(".logo__words");
      const strip = innerWidth > 820 ? (words.offsetHeight * ratio * 1.35) / height : 0;
      base = renderLogo(width, height, strip);
      scratches = [];
      paint();
    };

    new ResizeObserver(resize).observe(canvas);
    if (isCalm || !canHover) return;
    let last = null;
    canvas.addEventListener("pointerleave", () => { last = null; });
    canvas.addEventListener("pointermove", (event) => {
      const ratio = canvas.width / canvas.clientWidth;
      const point = { x: event.offsetX * ratio, y: event.offsetY * ratio };
      if (last) scratches = [...scratches, { x0: last.x, y0: last.y, x1: point.x, y1: point.y, at: performance.now() }];
      last = point;
      if (!frame) frame = requestAnimationFrame(paint);
    });
  }

  /* ---------- Menu déroulant ---------- */
  function setupMenu() {
    const button = $(".menu");
    const nav = $("#nav");
    const setOpen = (isOpen) => {
      button.setAttribute("aria-expanded", String(isOpen));
      nav.classList.toggle("is-open", isOpen);
    };
    button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (event) => { if (event.target.closest("a")) setOpen(false); });
    document.addEventListener("click", (event) => { if (!event.target.closest(".drop")) setOpen(false); });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
      setOpen(false);
      button.focus();
    });
  }

  /* ---------- Titres : mise au point à l'arrivée ---------- */
  function setupFocus() {
    if (isCalm || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        entry.target.classList.remove("is-soft");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    $$("h2:not(.sr):not([data-wave]):not(#h-film)").forEach((title) => {
      title.classList.add("is-soft");
      observer.observe(title);
    });
  }

  /* ---------- Compétences ---------- */
  function setupSkills() {
    $$(".skill button").forEach((button) => {
      button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(isOpen));
        button.closest(".skill").classList.toggle("is-open", isOpen);
        document.getElementById(button.getAttribute("aria-controls")).hidden = !isOpen;
      });
    });
  }

  /* ---------- Vidéos : aperçu au survol, défilement ---------- */
  function setupReels() {
    const strip = $(".reels");
    if (!strip) return;
    $$(".reels__nav button").forEach((button) => {
      button.addEventListener("click", () => {
        strip.scrollBy({ left: Number(button.dataset.dir) * strip.clientWidth * 0.7, behavior: isCalm ? "auto" : "smooth" });
      });
    });
    if (isCalm) {
      $(".stage__aside video").pause();
      $(".stage__aside video").removeAttribute("autoplay");
      return;
    }
    if (!canHover) return;
    $$(".reel").forEach((reel) => {
      const video = $("video", reel);
      reel.addEventListener("pointerenter", () => {
        if (!video.src) video.src = video.dataset.src;
        // Le survol peut finir avant le chargement : l'image fixe reste alors affichée.
        video.play().then(() => reel.classList.add("is-live")).catch(() => reel.classList.remove("is-live"));
      });
      reel.addEventListener("pointerleave", () => {
        video.pause();
        reel.classList.remove("is-live");
      });
    });
  }

  /* ---------- Visionneuse ---------- */
  function setupViewer() {
    const viewer = $(".viewer");
    if (!viewer) return;
    const body = $(".viewer__body");
    const buildMedia = ({ video, image, title }) => {
      if (video) return Object.assign(document.createElement("video"), { src: video, controls: true, autoplay: true, playsInline: true });
      return Object.assign(document.createElement("img"), { src: image, alt: title });
    };
    $$("[data-video], [data-image]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        $("#viewer-title").textContent = trigger.dataset.title;
        body.replaceChildren(buildMedia(trigger.dataset));
        viewer.showModal();
      });
    });
    const clear = () => {
      const video = $("video", body);
      if (video) video.pause();
      body.replaceChildren();
    };
    const close = () => {
      clear();
      viewer.close();
    };
    $(".viewer__close").addEventListener("click", close);
    viewer.addEventListener("click", (event) => { if (event.target === viewer) close(); });
    viewer.addEventListener("close", () => { if (!viewer.open) clear(); }); // touche Échap
  }

  /* ---------- « Voir en entier » : lance le CV vidéo ---------- */
  function setupPlayLinks() {
    $$("[data-play]").forEach((link) => {
      link.addEventListener("click", () => {
        // Si le navigateur refuse la lecture automatique, les contrôles restent disponibles.
        document.getElementById(link.dataset.play).play().catch(() => {});
      });
    });
  }

  setupMenu();
  setupPlayLinks();
  setupFocus();
  setupSkills();
  setupReels();
  setupViewer();
  document.fonts.load('800 100px "JetBrains Mono"').then(setupLogo, setupLogo);
})();
