(() => {
  "use strict";
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Formes : un rayon selon l'angle, donc toutes se transforment l'une en l'autre ---------- */
  const POINTS = 144;
  const SPIKES = 12;
  const wave = (turn) => Math.abs(((turn * SPIKES) % 1) * 2 - 1);
  const SHAPES = {
    spark: (a) => 1 / (Math.sqrt(Math.abs(Math.cos(a))) + Math.sqrt(Math.abs(Math.sin(a)))) ** 2,
    burst: (a) => 0.7 + 0.3 * wave(a / (2 * Math.PI) + 1),
    clover: (a) => 0.4 + 0.6 * Math.abs(Math.cos(2 * a)) ** 0.55,
    square: (a) => 0.74 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))),
  };
  const outline = (shape) => {
    const points = Array.from({ length: POINTS }, (_, i) => {
      const angle = (i / POINTS) * 2 * Math.PI;
      const radius = SHAPES[shape](angle) * 50;
      return `${(50 + Math.cos(angle) * radius).toFixed(2)}% ${(50 + Math.sin(angle) * radius).toFixed(2)}%`;
    });
    return `polygon(${points.join(",")})`;
  };
  window.SHAPES_KIT = { outline }; // partagé avec plus.js et pit.js

  const MORPH_ORDER = ["burst", "spark", "clover", "square"];
  const MORPH_MS = 8000;

  // Chaque forme tient la pose, puis passe à la suivante en pivotant d'un quart de tour.
  function morph(element) {
    const start = Number(element.dataset.morph);
    const order = MORPH_ORDER.map((_, i) => outline(MORPH_ORDER[(start + i) % MORPH_ORDER.length]));
    element.style.clipPath = order[0];
    if (isCalm) return null;
    const step = 1 / order.length;
    const frames = order.flatMap((clipPath, i) => [
      { offset: i * step, clipPath, rotate: `${i * 90}deg` },
      { offset: (i + 0.62) * step, clipPath, rotate: `${i * 90}deg`, easing: "cubic-bezier(.7, 0, .2, 1)" },
    ]);
    const animation = element.animate([...frames, { offset: 1, clipPath: order[0], rotate: "360deg" }], { duration: MORPH_MS, iterations: Infinity });
    animation.pause();
    return animation;
  }

  /* ---------- Démarre et arrête selon la visibilité ---------- */
  function watch(element, onChange, threshold = 0) {
    new IntersectionObserver((entries) => onChange(entries[entries.length - 1].isIntersecting), { threshold }).observe(element);
  }

  function setupShapes() {
    $$("[data-static]").forEach((element) => { element.style.clipPath = outline(element.dataset.static || "spark"); });
    $$(".shapes").forEach((group) => {
      const animations = [...group.children].map(morph).filter(Boolean);
      if (animations.length) watch(group, (isVisible) => animations.forEach((a) => (isVisible ? a.play() : a.pause())));
    });
  }

  function setupLoops() {
    $$("[data-motion]").forEach((element) => {
      const isOnce = "once" in element.dataset;
      watch(element, (isVisible) => {
        if (isVisible || !isOnce) element.classList.toggle("is-on", isVisible);
      }, isOnce ? 0.9 : 0);
    });
  }

  /* ---------- Chiffres qui montent ---------- */
  const COUNT_MS = 1500;
  function count(element) {
    const text = element.textContent;
    const [, digits, rest] = text.match(/^([\d,]+)(.*)$/);
    const target = Number(digits.replace(",", "."));
    const decimals = digits.includes(",") ? 1 : 0;
    const begin = performance.now();
    const tick = (now) => {
      const progress = Math.min(Math.max((now - begin) / COUNT_MS, 0), 1);
      const value = target * (1 - (1 - progress) ** 4);
      element.textContent = progress < 1 ? value.toFixed(decimals).replace(".", ",") + rest : text;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function setupStats() {
    if (isCalm) return;
    $$(".stats b").forEach((element) => {
      let isDone = false;
      watch(element, (isVisible) => {
        if (!isVisible || isDone) return;
        isDone = true;
        count(element);
      }, 0.9);
    });
  }

  /* ---------- Globe en points, qui devient étoile, éclat puis trèfle ---------- */
  const GRID = 46;
  const HOLD_MS = 3600;
  const SHIFT_MS = 1100;
  const TILT = 0.42;
  const SCENES = ["globe", "spark", "globe", "burst", "globe", "clover"];
  const clamp = (value) => Math.min(Math.max(value, 0), 1);
  const nearLine = (value, spacing, width) => {
    const distance = Math.abs(value / spacing - Math.round(value / spacing)) * spacing;
    return clamp(1.6 - distance / width);
  };

  function globeDot(x, y, time) {
    const flat = x * x + y * y;
    if (flat > 1) return 0;
    const z = Math.sqrt(1 - flat);
    const up = y * Math.cos(TILT) - z * Math.sin(TILT);
    const depth = y * Math.sin(TILT) + z * Math.cos(TILT);
    const latitude = Math.asin(Math.min(Math.max(up, -1), 1));
    const longitude = Math.atan2(x, depth) + time * 0.00035;
    const around = Math.max(Math.cos(latitude), 0.15);
    const lines = Math.max(nearLine(latitude, Math.PI / 7, 0.05), nearLine(longitude, Math.PI / 6, 0.05 / around));
    return Math.max(lines, flat > 0.93 ? 1 : 0.16);
  }

  function shapeDot(shape, x, y, time) {
    const angle = Math.atan2(y, x) + time * 0.0003 + 2 * Math.PI;
    const distance = Math.hypot(x, y);
    if (distance > SHAPES[shape](angle)) return 0;
    return 0.62 + 0.38 * Math.sin(distance * 13 - time * 0.004);
  }

  const dotAt = (scene, x, y, time) => (scene === "globe" ? globeDot(x, y, time) : shapeDot(scene, x, y, time));

  function paintGlobe(canvas, ctx, time) {
    const size = canvas.width;
    const cell = size / GRID;
    const index = Math.floor(time / HOLD_MS);
    const scene = SCENES[index % SCENES.length];
    const next = SCENES[(index + 1) % SCENES.length];
    const shift = (time % HOLD_MS) - (HOLD_MS - SHIFT_MS);
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    for (let row = 0; row < GRID; row += 1) {
      for (let col = 0; col < GRID; col += 1) {
        const x = ((col + 0.5) / GRID) * 2 - 1;
        const y = ((row + 0.5) / GRID) * 2 - 1;
        // Le changement part du centre et gagne les bords.
        const mix = shift > 0 ? clamp((shift / SHIFT_MS) * 2 - Math.hypot(x, y)) : 0;
        const value = mix < 1 ? dotAt(scene, x, y, time) * (1 - mix) + (mix ? dotAt(next, x, y, time) * mix : 0) : dotAt(next, x, y, time);
        const radius = value * cell * 0.46;
        if (radius < 0.3) continue;
        const cx = (col + 0.5) * cell;
        const cy = (row + 0.5) * cell;
        ctx.moveTo(cx + radius, cy);
        ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      }
    }
    ctx.fill();
  }

  function setupGlobe() {
    const [canvas] = $$(".globe");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let frame = 0;
    let time = 0;
    let last = 0;
    const tick = (now) => {
      time += last ? Math.min(now - last, 50) : 0;
      last = now;
      paintGlobe(canvas, ctx, time);
      frame = requestAnimationFrame(tick);
    };
    new ResizeObserver(() => {
      const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2));
      if (!size || size === canvas.width) return;
      canvas.width = size;
      canvas.height = size;
      paintGlobe(canvas, ctx, time);
    }).observe(canvas);
    if (isCalm) return;
    watch(canvas, (isVisible) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (isVisible) frame = requestAnimationFrame(tick);
    });
  }

  setupShapes();
  setupLoops();
  setupStats();
  setupGlobe();
})();
