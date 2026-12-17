// Bac à formes : elles tombent, se cognent, et on peut les attraper pour les lancer.
(() => {
  "use strict";
  const pit = document.querySelector(".pit");
  if (!pit || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const GRAVITY = 2300;
  const BOUNCE = 0.42;
  const STEP = 1 / 120;
  const THROW_MAX = 2600;
  const REST_SPEED = 60;
  const SIZES = { circle: 0.86, burst: 1, clover: 1, spark: 0.78 };
  const { outline } = window.SHAPES_KIT;
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  let bodies = [];
  let held = null;
  let frame = 0;
  let last = 0;
  let left = 0;

  function createBody(element, i, unit) {
    const { shape } = element.dataset;
    const [skin, label] = element.children;
    const word = label.textContent;
    const radius = unit * SIZES[shape] * (word ? 1 : 0.68);
    Object.assign(element.style, { width: `${radius * 2}px`, height: `${radius * 2}px` });
    label.style.fontSize = `${(radius * 2) / Math.max(word.length * 0.82, 3.4)}px`;
    skin.style.clipPath = shape === "circle" ? "circle(50%)" : outline(shape);
    const old = bodies[i];
    const room = pit.clientWidth - radius * 2;
    return {
      element, radius, core: radius * 0.93, spin: 0, vy: 0,
      x: old ? clamp(old.x, radius, pit.clientWidth - radius) : ((i * 0.382) % 1) * room + radius,
      y: old ? old.y : -radius - i * unit * 1.05,
      vx: old ? old.vx : ((i % 3) - 1) * 130,
      angle: old ? old.angle : (i % 5) * 0.3 - 0.6,
    };
  }

  function build() {
    const unit = clamp(pit.clientWidth * 0.062, 40, 108);
    bodies = [...pit.querySelectorAll(".piece")].map((element, i) => createBody(element, i, unit));
  }

  // La simulation modifie les corps sur place : 120 pas par seconde, sans créer d'objets.
  function keepInside(body) {
    const { clientWidth: width, clientHeight: height } = pit;
    if (body.x < body.core) {
      body.x = body.core;
      body.vx = Math.abs(body.vx) * BOUNCE;
    }
    if (body.x > width - body.core) {
      body.x = width - body.core;
      body.vx = -Math.abs(body.vx) * BOUNCE;
    }
    if (body.y > height - body.core) {
      body.y = height - body.core;
      body.vy = body.vy > REST_SPEED ? -body.vy * BOUNCE : 0;
      body.vx *= 0.985;
      body.spin = body.vx / body.core;
    }
  }

  function collide(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const distance = Math.hypot(dx, dy) || 0.01;
    const overlap = a.core + b.core - distance;
    if (overlap <= 0) return;
    const nx = dx / distance;
    const ny = dy / distance;
    const shareA = a === held ? 0 : b === held ? 1 : b.core ** 2 / (a.core ** 2 + b.core ** 2);
    const shareB = 1 - shareA;
    a.x -= nx * overlap * shareA;
    a.y -= ny * overlap * shareA;
    b.x += nx * overlap * shareB;
    b.y += ny * overlap * shareB;
    const closing = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
    if (closing >= 0) return;
    const push = -closing * (closing < -80 ? 1 + BOUNCE : 1);
    a.vx -= nx * push * shareA;
    a.vy -= ny * push * shareA;
    b.vx += nx * push * shareB;
    b.vy += ny * push * shareB;
    const slide = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx;
    a.spin += (slide / a.core - a.spin) * 0.04;
    b.spin += (slide / b.core - b.spin) * 0.04;
  }

  function advance() {
    bodies.forEach((body) => {
      if (body !== held) {
        body.vy += GRAVITY * STEP;
        body.x += body.vx * STEP;
        body.y += body.vy * STEP;
      }
      body.spin *= 0.992;
      body.angle += body.spin * STEP;
    });
    for (let i = 0; i < bodies.length; i += 1) {
      for (let j = i + 1; j < bodies.length; j += 1) collide(bodies[i], bodies[j]);
    }
    bodies.forEach(keepInside);
  }

  function tick(now) {
    left = Math.min(left + (last ? now - last : 16) / 1000, 0.05);
    last = now;
    for (; left >= STEP; left -= STEP) advance();
    bodies.forEach(({ element, x, y, radius, angle }) => {
      element.style.visibility = "visible";
      element.style.transform = `translate(${x - radius}px, ${y - radius}px) rotate(${angle}rad)`;
    });
    frame = requestAnimationFrame(tick);
  }

  const locate = (event) => {
    const rect = pit.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  pit.addEventListener("pointerdown", (event) => {
    const piece = event.target.closest(".piece");
    if (!piece) return;
    held = bodies.find((body) => body.element === piece);
    piece.setPointerCapture(event.pointerId);
    const point = locate(event);
    Object.assign(held, { gripX: held.x - point.x, gripY: held.y - point.y, at: event.timeStamp, vx: 0, vy: 0 });
  });
  pit.addEventListener("pointermove", (event) => {
    if (!held) return;
    const point = locate(event);
    const elapsed = Math.max(event.timeStamp - held.at, 4) / 1000;
    const x = point.x + held.gripX;
    const y = point.y + held.gripY;
    const blend = (speed, moved) => clamp(speed * 0.5 + (moved / elapsed) * 0.5, -THROW_MAX, THROW_MAX);
    Object.assign(held, { vx: blend(held.vx, x - held.x), vy: blend(held.vy, y - held.y), x, y, at: event.timeStamp });
  });
  ["pointerup", "pointercancel"].forEach((type) => pit.addEventListener(type, () => { held = null; }));

  build();
  addEventListener("resize", build);
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    last = 0;
    if (entry.isIntersecting) frame = requestAnimationFrame(tick);
  }, { threshold: 0.25 }).observe(pit);
})();
