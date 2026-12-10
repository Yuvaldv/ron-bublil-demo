/* From sketch to home. Two copies of the same room: a pencil sketch on paper, and the finished photograph above it,
   revealed by a soft mask that sweeps in from the open door (left) to the right, so colour and light fill the room.
   The handwritten notes point at real objects (photo fractions through the SVG's xMidYMid slice) and each one fades
   as the colour reaches it. */
(() => {
  const hero = document.querySelector("[data-hero]");
  const real = hero && hero.querySelector(".room__real");
  if (!real) return;
  const stage = hero.querySelector(".hero__stage"), room = hero.querySelector(".room");
  const notes = [...hero.querySelectorAll(".note")];
  const caps = [...hero.querySelectorAll("[data-caps] li")];
  const clamp = (x) => Math.min(1, Math.max(0, x));
  const ramp = (p, a, z) => clamp((p - a) / (z - a));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const IA = 2200 / 1467;
  let W = 0, H = 0, last = -1;
  function measure() { W = stage.clientWidth; H = stage.clientHeight; }
  const screenX = (fx) => { const dw = W / H > IA ? W : H * IA; return ((W - dw) * 0.5 + fx * dw) / W; };
  function update(p) {
    if (!W) measure();
    stage.style.setProperty("--p", p.toFixed(4));
    const t = ease(ramp(p, 0.08, 0.84));
    const w = -16 + 132 * t; // wipe front, % of the screen width
    const m = `linear-gradient(90deg, #000 ${(w - 16).toFixed(2)}%, rgba(0,0,0,.55) ${w.toFixed(2)}%, transparent ${(w + 16).toFixed(2)}%)`;
    real.style.webkitMaskImage = real.style.maskImage = m;
    room.style.setProperty("--rz", (1.1 - 0.1 * ease(ramp(p, 0, 0.92))).toFixed(4));
    notes.forEach((n) => {
      const x = screenX(+n.dataset.x) * 100;
      n.style.opacity = clamp((x - w + 4) / 14).toFixed(3);
    });
    const cap = p < 0.2 ? 0 : p < 0.45 ? 1 : p < 0.7 ? 2 : 3;
    if (cap !== last) { last = cap; caps.forEach((li, i) => li.classList.toggle("is-now", i === cap)); }
  }
  window.HERO = { update };
  addEventListener("resize", () => { measure(); update(+stage.style.getPropertyValue("--p") || 0); });
  update(0);
})();
