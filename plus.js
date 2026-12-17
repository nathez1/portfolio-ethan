// Seconde couche de motion design. Chaque effet ne tourne que lorsqu'il est visible.
(() => {
  "use strict";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const canHover = matchMedia("(hover: hover)").matches;
  const { outline } = window.SHAPES_KIT;
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const make = (tag, className, text = "") => Object.assign(document.createElement(tag), { className, textContent: text });

  const onceVisible = (elements, run, options) => {
    const observer = new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach((entry) => {
      observer.unobserve(entry.target);
      run(entry.target);
    }), options);
    elements.forEach((element) => observer.observe(element));
  };

  /* ---------- Titres en vague ---------- */
  function splitLetters(node, counter) {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType !== Node.TEXT_NODE) {
        if (child.nodeName !== "SUP") splitLetters(child, counter);
        return;
      }
      const parts = child.textContent.split(/(\s+)/).map((part) => {
        if (!part.trim()) return document.createTextNode(part);
        const word = make("span", "word");
        word.append(...[...part].map((letter) => {
          const span = make("span", "ch", letter);
          span.style.setProperty("--i", counter.next);
          counter.next += 1;
          return span;
        }));
        return word;
      });
      child.replaceWith(...parts);
    });
  }

  function setupWaves() {
    const titles = $$("[data-wave]");
    titles.forEach((title) => {
      const spoken = make("span", "sr", title.textContent);
      const shown = make("span", "");
      shown.setAttribute("aria-hidden", "true");
      shown.append(...title.childNodes);
      splitLetters(shown, { next: 0 });
      title.append(spoken, shown);
      if (!canHover) return;
      title.addEventListener("pointerenter", () => {
        if (title.getAnimations({ subtree: true }).length) return;
        title.classList.remove("is-in");
        void title.offsetWidth; // relance l'animation
        title.classList.add("is-in");
      });
    });
    onceVisible(titles, (title) => title.classList.add("is-in"), { rootMargin: "0px 0px -10% 0px" });
  }

  /* ---------- Scènes typographiques ---------- */
  const CUT_MS = 2700;
  function setupCuts() {
    const [panel] = $$(".cuts");
    if (!panel) return;
    const cuts = $$(".cut", panel);
    let index = 0;
    let timer = 0;
    const show = (next) => {
      cuts[index].classList.remove("is-on");
      index = next % cuts.length;
      cuts[index].classList.add("is-on");
    };
    new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      cuts[index].classList.remove("is-on");
      void panel.offsetWidth;
      show(index);
      timer = setInterval(() => show(index + 1), CUT_MS);
    }, { threshold: 0.35 }).observe(panel);
  }

  /* ---------- Bandeaux : accélèrent et penchent avec le défilement ---------- */
  function setupBands() {
    const tracks = $$(".band__track");
    let last = scrollY;
    let speed = 0;
    let frame = 0;
    const tick = () => {
      speed += (scrollY - last - speed) * 0.18;
      last = scrollY;
      const isStill = Math.abs(speed) < 0.2;
      tracks.forEach((track) => {
        const [animation] = track.getAnimations();
        if (animation) animation.playbackRate = isStill ? 1 : 1 + Math.min(Math.abs(speed) * 0.14, 7);
        track.style.setProperty("--lean", isStill ? "0deg" : `${clamp(speed * -0.35, -16, 16)}deg`);
      });
      frame = isStill ? 0 : requestAnimationFrame(tick);
    };
    addEventListener("scroll", () => { if (!frame) frame = requestAnimationFrame(tick); }, { passive: true });
  }

  /* ---------- Étiquette qui suit la souris ---------- */
  const LABELS = [[".tile", "OUVRIR"], [".project__main", "OUVRIR"], [".reel", "LIRE"], [".work button", "VOIR"], [".shots button", "VOIR"]];
  function setupTip() {
    if (!canHover) return;
    const tip = make("div", "tip");
    const shape = make("i", "");
    const label = make("span", "");
    tip.setAttribute("aria-hidden", "true");
    tip.append(shape, label);
    shape.style.clipPath = outline("burst");
    document.body.append(tip);
    let mouse = { x: 0, y: 0 };
    let spot = { x: 0, y: 0 };
    let frame = 0;
    const tick = () => {
      spot = { x: spot.x + (mouse.x - spot.x) * 0.2, y: spot.y + (mouse.y - spot.y) * 0.2 };
      tip.style.transform = `translate(${spot.x}px, ${spot.y}px) rotate(${clamp((mouse.x - spot.x) * 0.25, -28, 28)}deg)`;
      const isSettled = Math.hypot(mouse.x - spot.x, mouse.y - spot.y) < 0.3;
      frame = isSettled ? 0 : requestAnimationFrame(tick);
    };
    document.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const match = LABELS.find(([selector]) => event.target.closest?.(selector));
      mouse = { x: event.clientX, y: event.clientY };
      if (match) label.textContent = match[1];
      if (match && !tip.classList.contains("is-on")) spot = mouse;
      tip.classList.toggle("is-on", Boolean(match));
      if (!frame) frame = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => tip.classList.remove("is-on"));
  }

  /* ---------- Impact au clic ---------- */
  const RAYS = 9;
  function setupHits() {
    document.addEventListener("pointerdown", (event) => {
      if (event.target.closest("dialog, video, .film__window, .film__bar, .piece")) return;
      const hit = make("div", "hit");
      Object.assign(hit.style, { left: `${event.clientX}px`, top: `${event.clientY}px` });
      const rays = Array.from({ length: RAYS }, () => make("i", ""));
      hit.append(...rays);
      document.body.append(hit);
      const runs = rays.map((ray, i) => {
        const turn = `rotate(${(i * 360) / RAYS}deg)`;
        return ray.animate([
          { transform: `${turn} translateY(-10px) scaleY(.2)` },
          { transform: `${turn} translateY(-34px) scaleY(1)`, offset: 0.45 },
          { transform: `${turn} translateY(-52px) scaleY(0)` },
        ], { duration: 430, easing: "ease-out", fill: "forwards" }).finished;
      });
      Promise.all(runs).then(() => hit.remove());
    });
  }

  setupWaves();
  setupCuts();
  setupBands();
  setupTip();
  setupHits();
})();
