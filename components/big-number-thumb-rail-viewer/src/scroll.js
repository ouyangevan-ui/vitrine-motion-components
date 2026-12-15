import { clamp, segment } from "./runtime/ease.js";
const cubic = (t, a, b) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
const curve = Array.from({ length: 101 }, (_, i) => {
  let lo = 0, hi = 1;
  for (let n = 0; n < 14; n++) {
    const m = (lo + hi) / 2;
    if (cubic(m, 0.2, 0.1) < i / 100) lo = m;
    else hi = m;
  }
  return i === 0 ? 0 : i === 100 ? 1 : cubic((lo + hi) / 2, 0.7, 1);
});
const ease = (value) => {
  const t = value * 100, i = Math.floor(t);
  return curve[i] + (curve[Math.min(100, i + 1)] - curve[i]) * (t - i);
};
function scrollMotion(ctx, ui, staticMode, simplified) {
  const { scope, motion, editing } = ctx;
  const { viewer, stage, head, caption, of, index, buttons, ring } = ui;
  let height = 1, vh = 1, maxY = 0, current = 1, target = 1, previous = 0, raf = 0;
  let lastY = window.scrollY, stopListening, heldY = null;
  function draw(value) {
    const p = clamp(value), q = clamp(value - 1), open = segment(p, 0.1, 0.55, ease);
    stage.style.clipPath = "inset(" + (1 - open) * 100 + "% 0 0)";
    viewer.style.setProperty("--drift", (simplified() ? 0 : motion.parallax * (1 - p - q)) + "px");
    viewer.style.setProperty("--reveal-scale", String(simplified() ? 1 : 1 + 0.08 * (1 - open)));
    index.style.setProperty("--rise", 0.9 * (1 - segment(p, 0.35, 0.65, ease)) + "em");
    index.style.setProperty("--lift", -20 * q + "px");
    of.style.opacity = segment(p, 0.6, 0.72);
    for (const [el, start, end] of [[head, 0.45, 0.7], [caption, 0.55, 0.8]]) {
      const amount = segment(p, start, end);
      el.style.opacity = amount;
      el.style.transform = "translateY(" + 12 * (1 - amount) + "px)";
    }
    buttons.forEach((button, i) => {
      const start = 0.4 + 0.04 * i, amount = segment(p, start, start + 0.14);
      button.style.opacity = amount;
      button.style.transform = "translateX(" + 24 * (1 - amount) + "px)";
    });
    ring.style.opacity = segment(p, 0.4, 0.54);
  }
  function paintNow(value) {
    cancelAnimationFrame(raf);
    raf = 0;
    current = target = value;
    draw(value);
  }
  function tick(time) {
    raf = 0;
    const dt = Math.max(0, time - previous);
    previous = time;
    current = target + (current - target) * Math.exp(-dt / Math.max(1, motion.glideMs / 3));
    if (Math.abs(current - target) < 5e-4) current = target;
    draw(current);
    if (current !== target) raf = requestAnimationFrame(tick);
  }
  function read(snap = false) {
    lastY = window.scrollY;
    if (staticMode() || editing || lastY === heldY) {
      paintNow(1);
      return;
    }
    heldY = null;
    const top = viewer.getBoundingClientRect().top;
    const remaining = Math.max(0, top + lastY - maxY);
    const next = top >= 0 ? clamp((vh - top) / Math.max(1, vh - Math.min(remaining, vh - 1))) : 1 + clamp(-top / height);
    if (snap || !motion.glideMs || Math.abs(next - current) > 0.3) {
      paintNow(next);
      return;
    }
    target = next;
    if (!raf && current !== target) {
      previous = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }
  function refresh() {
    height = viewer.offsetHeight || 1;
    vh = window.innerHeight || 1;
    maxY = Math.max(0, document.documentElement.scrollHeight - vh);
    read(true);
  }
  function finish() {
    heldY = window.scrollY;
    paintNow(1);
  }
  function watch(on) {
    stopListening?.();
    stopListening = null;
    if (!on || editing || staticMode()) return;
    const scroll = () => read();
    window.addEventListener("scroll", scroll, { passive: true });
    const fallback = setInterval(() => {
      if (window.scrollY !== lastY || raf && performance.now() - previous > 120) read(true);
    }, 150);
    stopListening = () => {
      window.removeEventListener("scroll", scroll);
      clearInterval(fallback);
    };
  }
  const io = new IntersectionObserver((entries) => {
    const on = entries.at(-1).isIntersecting;
    watch(on);
    refresh();
  });
  io.observe(viewer);
  scope.observe(io);
  scope.add(() => {
    stopListening?.();
    cancelAnimationFrame(raf);
  });
  refresh();
  if (viewer.getBoundingClientRect().top < vh && viewer.getBoundingClientRect().bottom > 0) finish();
  return { refresh, finish, modeChanged() {
    const rect = viewer.getBoundingClientRect();
    watch(rect.top < vh && rect.bottom > 0);
    refresh();
  } };
}
export {
  scrollMotion
};
