import { clamp, lerp } from "./runtime/ease.js";
const ease = Array.from({ length: 129 }, (_, i) => {
  const x = i / 128;
  let lo = 0, hi = 1;
  for (let j = 0; j < 14; j++) {
    const t2 = (lo + hi) / 2, u = 1 - t2;
    if (3 * u * u * t2 * 0.2 + 3 * u * t2 * t2 * 0.1 + t2 ** 3 < x) lo = t2;
    else hi = t2;
  }
  const t = (lo + hi) / 2;
  return 3 * (1 - t) ** 2 * t * 0.7 + 3 * (1 - t) * t * t + t ** 3;
});
function phase(p, a, b) {
  if (p <= a) return 0;
  if (p >= b) return 1;
  const n = (p - a) / (b - a) * 128;
  return lerp(ease[Math.floor(n)], ease[Math.ceil(n)], n % 1);
}
function move(node, y, unit = "px") {
  if (node) node.style.transform = y ? "translateY(" + y + unit + ")" : "none";
}
function opacity(node, value) {
  if (node) node.style.opacity = value;
}
function scale(node, value) {
  if (node) node.style.transform = "scaleX(" + value + ")";
}
function rise(ink, mask, progress) {
  move(ink, (1 - progress) * 1.05, "em");
  mask.classList.toggle("rising", progress < 1);
}
const qualityByElement = /* @__PURE__ */ new WeakMap();
function driveScroll(ctx, v) {
  const { host, scope, motion } = ctx;
  const printing = matchMedia("print");
  let quality = qualityByElement.get(host) || "full", viewport = 1, height = 1, maxScroll = 0;
  let target = 1, drawn = 1, frame = null, lastFrame = 0, lastY = NaN;
  let active = false, detach = null, stopWatch = null, preview = null;
  let lastP = NaN, lastQ = NaN;
  const still = () => ctx.reduced || ctx.editing || quality === "static" || viewport < 600 || printing.matches;
  const low = () => quality === "simplified";
  function paint(position, force = false) {
    const p = still() ? 1 : clamp(position), q = still() ? 0 : clamp(position - 1);
    if (p === lastP && q === lastQ && !force) return;
    const enterChanged = p !== lastP || force;
    lastP = p;
    lastQ = q;
    const open = phase(p, 0.05, 0.55);
    if (enterChanged) {
      v.band.style.clipPath = open === 1 ? "none" : "inset(" + 100 * (1 - open) + "% 0 0 0)";
      scale(v.rule, phase(p, 0.22, 0.52));
      v.items.forEach((item, i) => {
        const a = 0.28 + 0.03 * i, f2 = phase(p, a, a + 0.12);
        move(item, 6 * (1 - f2));
        opacity(item, f2);
      });
      const f = phase(p, 0.5, 0.78);
      const width = v.current === 1 ? v.firstWidth * f : lerp(v.firstWidth, v.activeWidth, f);
      v.here.style.transform = "translateX(" + lerp(v.firstX, v.activeX, f) + "px) scaleX(" + width + ")";
      const roll = !low() && p < 0.72 && v.reels.length > 0;
      v.literal.hidden = roll;
      if (v.reels.length) {
        for (const [k, reel] of v.reels.entries()) {
          reel.mask.hidden = !roll;
          if (roll) move(reel.strip, -reel.value * phase(p, 0.4, 0.72 - 0.04 * k), "em");
        }
      } else {
        rise(v.literal, v.literal.parentElement, low() ? 1 : phase(p, 0.4, 0.72));
      }
      const namePhase = phase(p, 0.48, 0.66);
      opacity(v.name, namePhase);
      scale(v.hairline, namePhase);
      if (v.diamond) v.diamond.style.transform = "rotate(45deg) scale(" + namePhase + ")";
      opacity(v.intro, phase(p, 0.3, 0.46));
      for (const [i, mask] of v.rows.entries()) {
        const a = 0.34 + 0.07 * i;
        rise(mask.firstElementChild, mask, p === 1 ? 1 : phase(p, a, a + 0.3));
      }
      if (v.figureValue) rise(v.figureValue, v.figureValue.parentElement, phase(p, 0.38, 0.7));
      opacity(v.unit, phase(p, 0.6, 0.76));
      opacity(v.caption, phase(p, 0.6, 0.76));
      const notesPhase = phase(p, 0.56, 0.8);
      opacity(v.notes, notesPhase);
      move(v.notes, 10 * (1 - notesPhase));
    }
    if (low() || still() || v.fullImage || !motion.parallax && p === 1) v.media.style.transform = "none";
    else {
      const y = 44 * (1 - p) - 24 * (1 - open) - motion.parallax * q;
      v.media.style.transform = "translateY(" + y + "px) scale(" + (1 + 0.06 * (1 - open)) + ")";
    }
    move(v.spread, -20 * q);
  }
  function cancelFrame() {
    if (frame) frame();
    frame = null;
  }
  function settle(force = false) {
    cancelFrame();
    drawn = target;
    paint(drawn, force);
  }
  function tick(time) {
    frame = null;
    const delta = Math.max(1, time - lastFrame);
    lastFrame = time;
    drawn = lerp(drawn, target, 1 - Math.exp(-4 * delta / Math.max(1, motion.glideMs)));
    if (Math.abs(drawn - target) < 1e-4) settle();
    else {
      paint(drawn);
      frame = scope.frame(tick);
    }
  }
  function sample(instant = false, force = false) {
    const y = window.scrollY;
    lastY = y;
    const top = host.getBoundingClientRect().top;
    const endTop = Math.max(0, top + y - maxScroll);
    const p = clamp((viewport - top) / Math.max(1, viewport - endTop));
    target = top < 0 ? 1 + clamp(-top / height) : p;
    if (preview) {
      if (Math.abs(y - preview.y) < 2) target = preview.at;
      else if (Math.abs(y - preview.from) >= 2) preview = null;
    }
    if (instant || still() || !active || !motion.glideMs || Math.abs(target - drawn) > 0.3) settle(force);
    else if (!frame && target !== drawn) {
      lastFrame = performance.now();
      frame = scope.frame(tick);
    }
  }
  function watch() {
    if (lastY !== window.scrollY || frame && performance.now() - lastFrame > 100) sample(true);
    stopWatch = scope.later(watch, 150);
  }
  function syncListeners() {
    if (active && !still()) {
      if (!detach) detach = scope.listen(window, "scroll", () => sample(), { passive: true });
      if (!stopWatch) stopWatch = scope.later(watch, 150);
    } else {
      detach?.();
      detach = null;
      stopWatch?.();
      stopWatch = null;
      cancelFrame();
    }
  }
  const observer = new IntersectionObserver((entries) => {
    active = entries[entries.length - 1].isIntersecting;
    syncListeners();
    sample(true);
  }, { rootMargin: "8% 0px" });
  observer.observe(host);
  scope.observe(observer);
  function refresh() {
    viewport = window.innerHeight;
    height = host.offsetHeight || 1;
    maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport);
    syncListeners();
    sample(true, true);
  }
  scope.listen(printing, "change", refresh);
  const pageSize = new ResizeObserver(refresh);
  pageSize.observe(document.documentElement);
  scope.observe(pageSize);
  function locate(id) {
    const stops = { enter: 0.95, read: 1, leave: 1.05, "marker-sliding": 0.64, figure: 1 };
    let at = stops[id], node;
    if (typeof at !== "number") {
      const path = id.replace(/^(field:|media:)/, "");
      if (path === "photo") node = v.band;
      else if (path.startsWith("index.") || path === "a11y.indexName") node = v.scroller;
      else if (path.startsWith("chapter.") || path === "a11y.chapterPrefix") node = v.number;
      else if (path === "lede" || path.startsWith("link.")) node = v.notes;
      else if (path.startsWith("figure.") || ["leadIn", "line", "lineItalic"].includes(path)) node = v.lead;
      else return null;
      at = 1;
    }
    const top = host.getBoundingClientRect().top + window.scrollY;
    let dest = at > 1 ? top + (at - 1) * height : top - (1 - at) * viewport;
    if (node) dest = node.getBoundingClientRect().top + window.scrollY - (viewport - Math.min(node.offsetHeight, viewport)) / 2;
    const y = clamp(dest, 0, Math.max(0, document.documentElement.scrollHeight - viewport));
    preview = { y, at, from: window.scrollY };
    if (Math.abs(window.scrollY - y) < 2) {
      target = at;
      settle();
    }
    return y;
  }
  return {
    refresh,
    api: {
      locate,
      reveal(path) {
        const top = locate(path);
        if (top !== null) {
          window.scrollTo({ top, behavior: "instant" });
          sample(true);
        }
      },
      setQuality(value) {
        quality = value;
        qualityByElement.set(host, value);
        refresh();
      }
    }
  };
}
export {
  driveScroll
};
