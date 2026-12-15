import { clamp, segment } from "./runtime/ease.js";
import { fitHeading } from "./title-lines.js";
const rgb = (color) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
const light = (color) => rgb(color).map((v) => v / 255).reduce((sum, v, i) => sum + [0.2126, 0.7152, 0.0722][i] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), 0);
const ratio = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);
function readable(color, paper, minimum) {
  if (ratio(color, paper) >= minimum) return color;
  const target = ratio("#ffffff", paper) > ratio("#000000", paper) ? 255 : 0;
  const original = rgb(color);
  for (let i = 1; i <= 32; i++) {
    const mixed = "#" + original.map((v) => Math.round(v + (target - v) * i / 32).toString(16).padStart(2, "0")).join("");
    if (ratio(mixed, paper) >= minimum || i === 32) return mixed;
  }
}
const cubic = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
const easing = Array.from({ length: 257 }, (_, i) => {
  if (i === 0 || i === 256) return i / 256;
  let low = 0, high = 1;
  for (let j = 0; j < 15; j++) {
    const t = (low + high) / 2;
    if (cubic(t, 0.2, 0.1) < i / 256) low = t;
    else high = t;
  }
  return cubic((low + high) / 2, 0.7, 1);
});
const ease = (t) => {
  const n = t * 256, i = Math.floor(n);
  return easing[i] + ((easing[i + 1] ?? 1) - easing[i]) * (n - i);
};
function setup(ctx) {
  const { root, host, config, motion, make, text, scope } = ctx;
  const page = make("div", "page"), spread = make("section", "spread");
  const style = config.style, theme = motion.palette === "theme";
  const paper = theme ? style.base : style.paper, dark = light(paper) < 0.24;
  const oppositeTheme = !theme && light(style.base) < 0.24 !== dark;
  const mount = oppositeTheme && light(style.mat) < 0.24 !== dark ? dark ? "#393634" : "#fbf8f2" : style.mat;
  const rule = oppositeTheme && light(style.line) < 0.24 !== dark ? dark ? "#55504b" : "#cfc6b6" : style.line;
  for (const [key, value] of Object.entries({
    ground: paper,
    type: readable(style.ink, paper, 7),
    sub: readable(style.muted, paper, 4.5),
    mark: theme ? style.highlight : style.accent,
    spot: readable(theme ? style.highlight : style.accent, paper, 4.5),
    mount,
    rule,
    shadow: dark ? 0.55 : 0.38,
    tilt: motion.tilt + "deg",
    round: motion.radius + "px",
    density: motion.density,
    bleed: Math.max(36, motion.parallax) + "px"
  })) spread.style.setProperty("--" + key, value);
  for (const role of ["serif", "body"]) if (config.font[role]) spread.style.setProperty("--" + role + "-font", config.font[role]);
  spread.classList.toggle("mirror", motion.mirror);
  const decoration = (tag, name, value) => {
    const el = make(tag, name, value);
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const horizon = decoration("div", "horizon"), before = make("i", "before"), after = make("i", "after"), diamond = make("b", "diamond");
  horizon.append(before, after, diamond);
  const head = make("header", "head"), heading = make("h2"), phrases = [];
  head.dataset.actBlock = "enter";
  let kicker, dash;
  if (config.kicker.trim()) {
    kicker = make("div", "kicker");
    dash = decoration("i");
    kicker.append(dash, text("span", "", "kicker"));
    head.append(kicker);
  }
  for (const path of ["title", "titleItalic"]) {
    if (!config[path].trim()) continue;
    const node = text("span", path === "title" ? "phrase" : "phrase italic", path);
    heading.append(node);
    phrases.push({ node, value: config[path] });
  }
  heading.setAttribute("aria-label", phrases.map((p) => p.value).join(" "));
  head.append(heading);
  const wideFigure = make("figure", "scene"), large = ctx.slot("pair.large", { className: "landscape" });
  large.dataset.actBlock = "read";
  const bigImage = large.firstElementChild, entry = config.pair.large;
  const contained = bigImage.style.objectFit === "contain";
  large.classList.toggle("contained", contained);
  const suppliedFocus = bigImage.style.objectPosition;
  function focus(narrow) {
    const point = narrow && entry.focusNarrow || !entry.focalPoint && entry.focalX == null && entry.focalY == null && entry.focus;
    bigImage.style.objectPosition = point && Number.isFinite(point.x) && Number.isFinite(point.y) ? [point.x, point.y].map((v) => clamp(v) * 100 + "%").join(" ") : suppliedFocus;
  }
  const detail = make("figure", "detail"), print = make("div", "print"), cast = decoration("i", "cast");
  const portrait = ctx.slot("pair.small", { className: "portrait" });
  const smallEntry = config.pair.small;
  if (!smallEntry.focalPoint && smallEntry.focalX == null && smallEntry.focalY == null && smallEntry.focus) {
    const { x, y } = smallEntry.focus;
    if (Number.isFinite(x) && Number.isFinite(y)) portrait.firstElementChild.style.objectPosition = [x, y].map((v) => clamp(v) * 100 + "%").join(" ");
  }
  print.append(cast, portrait);
  detail.append(print);
  wideFigure.append(large);
  const captions = [];
  let numbers;
  try {
    numbers = new Intl.NumberFormat(document.documentElement.lang || void 0, { minimumIntegerDigits: 2 });
  } catch {
    numbers = new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2 });
  }
  for (const [i, key] of ["large", "small"].entries()) {
    if (!config.pair[key].caption.trim()) continue;
    const cap = make("figcaption", i ? "print-caption" : "wide-caption");
    if (motion.captionNumbers) cap.append(make("span", "index", numbers.format(i + 1)));
    cap.append(text("span", "", "pair." + key + ".caption"));
    (i ? detail : wideFigure).append(cap);
    captions.push(cap);
  }
  const notes = make("div", "notes");
  if (config.body.trim()) notes.append(text("p", "", "body"));
  if (config.link.label.trim()) {
    const url = ctx.href("link.href"), link = make(url ? "a" : "span", "link");
    if (url) link.href = url;
    link.append(text("span", "", "link.label"), decoration("span", "arrow", "→"));
    notes.append(link);
  }
  (notes.childElementCount ? notes : detail).dataset.actBlock = "leave";
  page.append(head, horizon, wideFigure, detail, notes);
  spread.append(page);
  root.append(spread);
  let quality = host.spreadQuality || "full";
  let still = false, simple = false, lines = [], viewport = innerHeight, height = 0, ceiling = 0;
  const initialBox = host.getBoundingClientRect();
  let initialVisible = initialBox.top < viewport && initialBox.bottom > 0;
  let lockedAt = null, visible = false, target = 1, painted = 1, tick = 0, lastTime = 0, sampledY = window.scrollY;
  const sign = motion.mirror ? -1 : 1;
  function paint(value) {
    painted = value;
    const p = still || lockedAt !== null ? 1 : clamp(value), q = still || lockedAt !== null ? 0 : clamp(value - 1);
    const unveil = segment(p, 0.05, 0.5, ease), fall = segment(p, 0.3, 0.7, ease), trace = segment(p, 0.2, 0.55, ease);
    const symbol = segment(p, 0.16, 0.34, ease), copy = segment(p, 0.55, 0.82, ease);
    const cut = (1 - unveil) * 100 + "%";
    large.style.clipPath = unveil === 1 ? "none" : motion.mirror ? "inset(0 " + cut + " 0 0)" : "inset(0 0 0 " + cut + ")";
    const travel = simple || contained ? 0 : motion.parallax * (1 - p - q);
    bigImage.style.transform = "translateY(" + travel + "px) scale(" + (simple || contained ? 1 : 1 + 0.08 * (1 - unveil)) + ")";
    before.style.transform = after.style.transform = "scaleX(" + trace + ")";
    diamond.style.transform = "translate(-50%,-50%) rotate(" + (45 + 90 * symbol) + "deg) scale(" + symbol + ")";
    const angle = sign * (-motion.tilt + (simple ? 0 : 5 * (1 - fall)));
    print.style.transform = "translateY(" + (80 * (1 - fall) - (simple ? 0 : 3.2 * motion.parallax * q)) + "px) rotate(" + angle + "deg)";
    print.style.opacity = segment(p, 0.3, 0.42, ease);
    cast.style.opacity = fall;
    head.style.transform = "translateY(" + -16 * q + "px)";
    lines.forEach(({ mask, ink }, i) => {
      const start = 0.28 + 0.06 * i, rise = segment(p, start, start + 0.3, ease);
      mask.style.clipPath = rise === 1 ? "none" : "inset(-.03em -.12em 0)";
      ink.style.transform = "translateY(" + 1.05 * (1 - rise) + "em)";
    });
    if (kicker) {
      const k = segment(p, 0.24, 0.4, ease);
      kicker.style.opacity = k;
      dash.style.transform = "scaleX(" + k + ")";
    }
    for (const el of [...captions, notes]) {
      el.style.opacity = copy;
      el.style.transform = "translateY(" + 10 * (1 - copy) + "px)";
    }
  }
  function cancelFrame() {
    cancelAnimationFrame(tick);
    tick = 0;
  }
  function glide(time) {
    tick = 0;
    const delta = Math.max(1, time - lastTime);
    lastTime = time;
    const next = target + (painted - target) * Math.exp(-5 * delta / motion.glideMs);
    if (Math.abs(target - next) < 1e-4) {
      paint(target);
      return;
    }
    paint(next);
    tick = requestAnimationFrame(glide);
  }
  function sample(immediate = false) {
    sampledY = window.scrollY;
    if (lockedAt !== null && Math.abs(lockedAt - sampledY) > 1) lockedAt = null;
    if (still || lockedAt !== null) {
      cancelFrame();
      paint(1);
      return;
    }
    const top = host.getBoundingClientRect().top, origin2 = top + sampledY;
    if (top >= viewport) initialVisible = false;
    const runway = Math.max(1, Math.min(viewport, ceiling - (origin2 - viewport)));
    target = (initialVisible ? 1 : clamp((viewport - top) / runway)) + clamp(-top / height);
    if (immediate || !motion.glideMs || Math.abs(target - painted) > 0.3) {
      cancelFrame();
      paint(target);
    } else if (!tick && painted !== target) {
      lastTime = performance.now();
      tick = requestAnimationFrame(glide);
    }
  }
  function onScroll() {
    sample();
  }
  let offScroll = null, watchdog = 0;
  function watch() {
    if (offScroll) {
      offScroll();
      offScroll = null;
    }
    clearInterval(watchdog);
    if (visible && !still) {
      offScroll = scope.listen(window, "scroll", onScroll, { passive: true });
      watchdog = setInterval(() => {
        if (sampledY !== window.scrollY || tick && performance.now() - lastTime > 100) sample(true);
      }, 150);
    }
  }
  function modes() {
    still = ctx.editing || ctx.reduced || quality === "static" || viewport < 600;
    simple = still || quality === "simplified" || navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
    spread.classList.toggle("still", still);
    watch();
  }
  let lastWidth = -1, lastViewport = -1;
  const measure = (fontsChanged = false) => {
    if (!scope.alive) return;
    const width = root.clientWidth;
    viewport = innerHeight;
    if (fontsChanged || lastWidth !== width || lastViewport !== viewport) {
      const narrow = width < 720, frameH = viewport < 600 ? 600 : clamp(viewport, 680, 1100);
      lines = fitHeading(heading, phrases, narrow, narrow ? Infinity : frameH * 0.38 - 24, make);
      focus(narrow);
      lastWidth = width;
      lastViewport = viewport;
      modes();
    }
    height = Math.max(1, host.offsetHeight);
    ceiling = Math.max(0, document.documentElement.scrollHeight - viewport);
    sample(true);
  };
  measure(true);
  document.fonts?.ready.then(() => measure(true));
  if (document.fonts) scope.listen(document.fonts, "loadingdone", () => measure(true));
  const resize = new ResizeObserver(() => measure());
  resize.observe(root);
  resize.observe(document.body);
  scope.observe(resize);
  scope.listen(window, "resize", () => measure());
  const observer = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting;
    watch();
    sample(true);
  });
  observer.observe(host);
  scope.observe(observer);
  scope.add(() => {
    cancelFrame();
    clearInterval(watchdog);
  });
  const origin = () => window.scrollY + host.getBoundingClientRect().top;
  function locate(id) {
    const start = origin(), max = Math.max(0, document.documentElement.scrollHeight - viewport);
    const runway = clamp(max - (start - viewport), 1, viewport);
    const positions = { enter: start - viewport + 0.95 * runway, read: start, settling: start - viewport + 0.55 * runway, leave: start + 0.05 * height };
    if (Object.hasOwn(positions, id)) {
      if (id === "settling" && !still) initialVisible = false;
      return clamp(positions[id], 0, max);
    }
    const field = [...page.querySelectorAll("[data-field]")].find((el) => el.dataset.field === id);
    const block = field || (id === "link.href" ? notes : null);
    if (!block) return null;
    lockedAt = clamp(window.scrollY + block.getBoundingClientRect().top - viewport * 0.35, 0, max);
    cancelFrame();
    paint(1);
    return lockedAt;
  }
  return {
    refresh: () => measure(),
    locate,
    reveal(path) {
      const slot = path === "pair.small" ? print : large;
      slot.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      lockedAt = window.scrollY;
      cancelFrame();
      paint(1);
    },
    setQuality(mode) {
      quality = mode;
      host.spreadQuality = mode;
      modes();
      sample(true);
    }
  };
}
export {
  setup
};
