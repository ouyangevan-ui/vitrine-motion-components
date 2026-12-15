import { clamp, segment } from "./runtime/ease.js";
import { readPath } from "./runtime/element.js";
const rgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
function luminance(color) {
  const [r, g, b] = rgb(color).map((n) => {
    const x = n / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
function mix(a, b, weight) {
  const other = rgb(b);
  return "#" + rgb(a).map((n, i) => Math.round(n + (other[i] - n) * weight).toString(16).padStart(2, "0")).join("");
}
function readable(color, stock, minimum) {
  if (contrast(color, stock) >= minimum) return color;
  const end = contrast("#000000", stock) > contrast("#ffffff", stock) ? "#000000" : "#ffffff";
  for (let i = 1; i < 20; i++) {
    const next = mix(color, end, i / 20);
    if (contrast(next, stock) >= minimum) return next;
  }
  return end;
}
const cubic = (t, a, b) => 3 * t * (1 - t) ** 2 * a + 3 * t ** 2 * (1 - t) * b + t ** 3;
const samples = Array.from({ length: 129 }, (_, i) => {
  if (i === 0 || i === 128) return i / 128;
  let lo = 0, hi = 1;
  for (let j = 0; j < 15; j++) {
    const t = (lo + hi) / 2;
    if (cubic(t, 0.2, 0.1) < i / 128) lo = t;
    else hi = t;
  }
  return cubic((lo + hi) / 2, 0.7, 1);
});
function ease(x) {
  const index = Math.min(127, Math.floor(x * 128));
  return samples[index] + (samples[index + 1] - samples[index]) * (x * 128 - index);
}
const stage = (p, a, b) => segment(p, a, b, ease);
const fraction = (value) => clamp(value, 0, 1);
function setup(ctx) {
  const { root, config, make, text, motion, scope } = ctx;
  const spread = make("section", motion.mirror ? "spread mirror" : "spread");
  spread.dataset.actBlock = "read";
  const frame = ctx.slot("photo", { className: "frame" });
  frame.dataset.actBlock = "leave";
  const image = frame.firstElementChild;
  if (!image.hasAttribute("src")) image.setAttribute("aria-hidden", "true");
  const contained = image.style.objectFit === "contain";
  image.classList.toggle("contained", contained);
  const photo = config.photo;
  const hostFocus = photo.focalPoint || Number.isFinite(photo.focalX) || Number.isFinite(photo.focalY);
  const point = (focus) => [focus.x, focus.y].every(Number.isFinite) ? fraction(focus.x) * 100 + "% " + fraction(focus.y) * 100 + "%" : null;
  const wideFocus = !hostFocus && photo.focus && point(photo.focus) || image.style.objectPosition;
  const narrowFocus = photo.focusNarrow && point(photo.focusNarrow) || wideFocus;
  const marks = make("div", "marks");
  marks.setAttribute("aria-hidden", "true");
  const horizontal = make("i", "mark mark-x"), vertical = make("i", "mark mark-y");
  marks.append(horizontal, vertical);
  const plate = make("div", "plate");
  plate.dataset.actBlock = "enter";
  const has = (path) => String(readPath(config, path) ?? "").trim().length > 0;
  if (has("kicker")) plate.append(text("div", "kicker", "kicker"));
  const heading = make("h2", "heading");
  heading.append(text("span", "", "title"));
  if (has("titleItalic")) heading.append(text("em", "", "titleItalic"));
  plate.append(heading);
  if (has("body")) plate.append(text("p", "body-copy", "body"));
  const specs = make("dl", "specs");
  config.specs.slice(0, 4).forEach((item, index) => {
    if (!item.label.trim() || !item.value.trim()) return;
    const row = make("div"), path = "specs." + index;
    row.append(text("dt", "", path + ".label"), text("dd", "", path + ".value"));
    specs.append(row);
  });
  if (specs.childElementCount) plate.append(specs);
  if (has("link.label")) {
    const href = ctx.href("link.href");
    const link = make(href ? "a" : "span", "plate-link");
    if (href) link.setAttribute("href", href);
    const arrow = make("i");
    arrow.setAttribute("aria-hidden", "true");
    link.append(text("span", "", "link.label"), arrow);
    const row = make("div", "link-row");
    row.append(link);
    plate.append(row);
  }
  const folio = make("div", "folio");
  if (has("aside")) {
    const note = text("div", "side-note", "aside");
    if (/\p{Script=Han}/u.test(note.textContent)) note.classList.add("upright-note");
    folio.append(note);
  }
  if (has("captionMark") || has("caption")) {
    const caption = make("p", "caption");
    if (has("captionMark")) caption.append(text("span", "figure-mark", "captionMark"));
    if (has("caption")) caption.append(text("span", "", "caption"));
    folio.append(caption);
  }
  spread.append(frame, marks, plate, folio);
  const style = config.style;
  const theme = motion.palette === "theme";
  const stock = theme ? style.ink : style.plate;
  const source = theme || contrast(style.paper, stock) > contrast(style.plateInk, stock) ? style.paper : style.plateInk;
  const letter = readable(source, stock, 7);
  const variables = {
    stock,
    letter,
    "minor-letter": readable(mix(stock, letter, 0.71), stock, 4.5),
    "body-letter": readable(mix(stock, letter, 0.88), stock, 4.5),
    "margin-ink": readable(style.muted, style.paper, 4.5),
    hairline: mix(stock, letter, 0.22),
    "rule-accent": readable(style.accent, stock, 3),
    density: motion.density,
    radius: motion.radius + "px",
    bleed: (contained ? 0 : motion.parallax) + "px"
  };
  for (const [key, value] of Object.entries(variables)) spread.style.setProperty("--" + key, value);
  for (const key of ["body", "serif"]) if (config.font[key]) spread.style.setProperty("--" + key + "-face", config.font[key]);
  root.append(spread);
  const groups = [...plate.children], notes = [...folio.children];
  let quality = "full", still = false, visible = false, firstVisible = false;
  let height = 1, vh = 1, entryDistance = 1, maxY = 0;
  let destination = null, lastY = NaN, pending = 0, target = 1, painted = 1, lastTime = 0;
  let offScroll = null, fallback = 0;
  function draw(position) {
    painted = position;
    const p = fraction(position), q = fraction(position - 1);
    const reveal = stage(p, 0.05, 0.55), rule = stage(p, 0.4, 0.66), rise = stage(p, 0.45, 0.8);
    frame.style.clipPath = reveal === 1 ? "none" : "inset(0 0 " + (100 - 100 * reveal) + "% 0)";
    image.style.transform = still || quality === "simplified" || contained ? "none" : "translateY(" + motion.parallax * (1 - p - 0.9 * q) + "px) scale(" + (1 + 0.08 * (1 - reveal)) + ")";
    horizontal.style.transform = "scaleX(" + rule + ")";
    vertical.style.transform = "scaleY(" + rule + ")";
    spread.style.setProperty("--tick", stage(p, 0.62, 0.66));
    folio.style.setProperty("--closing", rule);
    plate.style.clipPath = rise === 1 ? "none" : "inset(" + (100 - rise * 100) + "% 0 0 0)";
    plate.style.transform = "translateY(" + (96 * (1 - rise) - 28 * q) + "px)";
    groups.forEach((el, i) => {
      const amount = stage(p, 0.6 + 0.04 * i, 0.76 + 0.04 * i);
      el.style.opacity = amount;
      el.style.transform = amount === 1 ? "none" : "translateY(" + 12 * (1 - amount) + "px)";
    });
    for (const note of notes) note.style.opacity = stage(p, 0.62, 0.82);
  }
  function stopFrame() {
    cancelAnimationFrame(pending);
    pending = 0;
  }
  function animate(now) {
    pending = 0;
    const elapsed = Math.max(0, now - lastTime);
    lastTime = now;
    const next = target + (painted - target) * Math.exp(-4 * elapsed / motion.glideMs);
    if (Math.abs(next - target) < 2e-4) {
      draw(target);
      return;
    }
    draw(next);
    pending = requestAnimationFrame(animate);
  }
  function sync(snap = false) {
    const y = window.scrollY, top = spread.getBoundingClientRect().top;
    lastY = y;
    if (top >= vh) firstVisible = false;
    const enter = firstVisible ? 1 : fraction((vh - top) / entryDistance);
    const leave = fraction(-top / height);
    const atDestination = destination && Math.abs(y - destination.y) < 2;
    const next = still ? 1 : atDestination ? destination.pose : enter + leave;
    if (destination && !atDestination && !snap) destination = null;
    const jump = Math.abs(next - target) > 0.3;
    target = next;
    if (snap || still || jump || !motion.glideMs || atDestination) {
      stopFrame();
      draw(next);
    } else if (!pending && next !== painted) {
      lastTime = performance.now();
      pending = requestAnimationFrame(animate);
    }
  }
  function watchScroll() {
    const active = visible && !still;
    if (active && !offScroll) {
      offScroll = scope.listen(window, "scroll", () => sync(), { passive: true });
      fallback = setInterval(() => {
        if (lastY !== window.scrollY || pending && performance.now() - lastTime > 100) sync(true);
      }, 150);
    } else if (!active && offScroll) {
      offScroll();
      offScroll = null;
      clearInterval(fallback);
      stopFrame();
    }
  }
  function measure() {
    vh = innerHeight;
    const narrow = root.clientWidth < 720;
    image.style.objectPosition = narrow ? narrowFocus : wideFocus;
    heading.style.removeProperty("--fit-size");
    const ideal = parseFloat(getComputedStyle(heading).fontSize);
    const fits = () => heading.offsetHeight <= 3 * parseFloat(getComputedStyle(heading).lineHeight) + 1;
    if (!fits()) {
      let lo = 18, hi = ideal;
      for (let i = 0; i < 6; i++) {
        const mid = (lo + hi) / 2;
        heading.style.setProperty("--fit-size", mid + "px");
        if (fits()) lo = mid;
        else hi = mid;
      }
      heading.style.setProperty("--fit-size", lo + "px");
    }
    if (!narrow) spread.style.setProperty("--needed", Math.ceil((plate.offsetHeight + 80) / 0.94) + "px");
    const rect = spread.getBoundingClientRect();
    height = Math.max(1, rect.height);
    maxY = Math.max(0, document.documentElement.scrollHeight - vh);
    entryDistance = clamp(maxY - (window.scrollY + rect.top - vh), 1, vh);
    still = ctx.reduced || ctx.editing || quality === "static" || vh < 560;
    spread.classList.toggle("still", still);
    watchScroll();
    sync(true);
  }
  firstVisible = spread.getBoundingClientRect().top < innerHeight;
  measure();
  const sizeObserver = new ResizeObserver(measure);
  for (const el of [root, plate, document.documentElement]) sizeObserver.observe(el);
  scope.observe(sizeObserver);
  scope.listen(window, "resize", measure);
  if (document.fonts) {
    scope.listen(document.fonts, "loadingdone", measure);
    document.fonts.ready.then(() => {
      if (scope.alive) measure();
    });
  }
  const observer = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (!visible) firstVisible = false;
    watchScroll();
    sync(true);
  });
  observer.observe(spread);
  scope.observe(observer);
  scope.listen(plate, "focusin", () => {
    destination = { y: window.scrollY, pose: 1 };
    sync(true);
  });
  scope.add(() => {
    clearInterval(fallback);
    stopFrame();
  });
  function locate(id) {
    const sectionY = window.scrollY + spread.getBoundingClientRect().top;
    let y, pose = 1;
    if (id === "plate-rising" || id === "enter") {
      const at = id === "plate-rising" ? 0.62 : 0.95;
      y = sectionY - vh + entryDistance * at;
      if (id === "plate-rising") pose = at;
    } else if (id === "read") y = sectionY;
    else if (id === "leave") {
      y = sectionY + 0.05 * height;
      pose = 1.05;
    } else return null;
    y = clamp(y, 0, maxY);
    destination = { y, pose };
    if (Math.abs(window.scrollY - y) < 2) sync(true);
    return y;
  }
  return {
    refresh: measure,
    locate,
    reveal(path) {
      const field = [...spread.querySelectorAll("[data-field]")].find((el) => el.dataset.field === path);
      const element = path === "photo" ? frame : field || plate;
      element.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      destination = { y: window.scrollY, pose: 1 };
      sync(true);
    },
    setQuality(value) {
      quality = value;
      measure();
    }
  };
}
export {
  setup
};
