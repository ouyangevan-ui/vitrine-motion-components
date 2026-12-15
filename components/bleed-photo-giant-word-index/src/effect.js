import { clamp, segment } from "./runtime/ease.js";
import { trackSpread } from "./scroll.js";
import { shadeSpread } from "./veil.js";
function boxIn(el, ancestor) {
  let x = 0, y = 0;
  for (let node = el; node && node !== ancestor; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}
const cubic = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
function rise(t) {
  if (t === 0 || t === 1) return t;
  let lo = 0, hi = 1;
  for (let n = 0; n < 10; n++) {
    const mid = (lo + hi) / 2;
    if (cubic(mid, 0.2, 0.1) < t) lo = mid;
    else hi = mid;
  }
  return cubic((lo + hi) / 2, 0.7, 1);
}
const move = (el, progress, dx, dy) => {
  if (!el) return;
  el.style.opacity = String(progress);
  el.style.transform = progress === 1 ? "none" : `translate(${dx * (1 - progress)}px,${dy * (1 - progress)}px)`;
};
function setup(ctx) {
  const { root, config, motion, make, text, href, scope } = ctx;
  const stage = make("section", "spread");
  stage.dataset.size = motion.wordSize;
  const bleed = Math.max(48, motion.parallax + 2);
  stage.style.setProperty("--bleed", bleed + "px");
  for (const role of ["serif", "body"]) {
    if (config.font[role]?.trim()) stage.style.setProperty("--chosen-" + role, `"${CSS.escape(config.font[role].trim())}"`);
  }
  const photo = ctx.slot("photo", { className: "photo" }), img = photo.firstElementChild;
  const veil = make("div", "veil");
  veil.setAttribute("aria-hidden", "true");
  for (const name of ["wash", "left-fall", "corner-fall", "index-fall"]) veil.append(make("i", name));
  const block = make("header", "wordblock"), read = make("div", "read-block"), mask = make("div", "mask");
  block.dataset.actBlock = "enter";
  read.dataset.actBlock = "read";
  const word = text(motion.headingLevel === "h2" ? "h2" : "h1", "word", "title");
  const pin = make("i", "pin");
  pin.setAttribute("aria-hidden", "true");
  word.append(pin);
  mask.append(word);
  read.append(mask);
  block.append(read);
  const kicker = config.kicker.trim() ? text("p", "kicker", "kicker") : null;
  if (kicker) block.append(kicker);
  const caption = make("footer", "caption");
  caption.dataset.actBlock = "leave";
  const lede = config.lede.trim() ? text("p", "", "lede") : null;
  if (lede) caption.append(lede);
  const to = href("link.href");
  let cta;
  if (config.link.label.trim()) {
    cta = make(to ? "a" : "span", "small-link");
    if (to) cta.href = to;
    const arrow = make("span", "arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    cta.append(text("span", "", "link.label"), arrow);
    caption.append(cta);
  }
  const nav = make("nav", "contents"), list = make("ul", "entries"), line = make("i", "indicator");
  nav.setAttribute("aria-label", config.indexLabel.trim() || config.a11y.indexName);
  const indexName = text("span", "", "a11y.indexName"), currentHint = text("span", "", "a11y.current");
  for (const reference of [indexName, currentHint]) {
    reference.hidden = true;
    reference.setAttribute("aria-hidden", "true");
  }
  indexName.id = "index-name";
  currentHint.id = "current-hint";
  if (!config.indexLabel.trim() && config.a11y.indexName) nav.setAttribute("aria-labelledby", indexName.id);
  const navLabel = config.indexLabel.trim() ? text("p", "nav-title", "indexLabel") : null;
  if (navLabel) nav.append(navLabel);
  line.setAttribute("aria-hidden", "true");
  nav.append(list, line, indexName, currentHint);
  const rows = [];
  const items = config.index.slice(0, 6);
  for (const [i, item] of items.entries()) {
    if (!item.label.trim()) continue;
    const li = make("li"), url = href(`index.${i}.href`);
    const el = make(url ? "a" : "span", "entry");
    if (items.some((other, j) => j !== i && other.label.trim() === item.label.trim())) {
      el.append(make("span", "ordinal", String(i + 1) + ". "));
    }
    el.append(text("span", "", `index.${i}.label`));
    if (url) el.href = url;
    if (rows.length) {
      const dot = make("i", "dot");
      dot.setAttribute("aria-hidden", "true");
      li.append(dot);
    }
    li.append(el);
    list.append(li);
    rows.push({ li, el });
  }
  stage.append(photo, veil, block);
  if (rows.length) stage.append(nav);
  stage.append(caption);
  root.append(stage);
  let narrow, spots = [], active = -1, hover = -1, focus = -1, fromScroll = 0;
  function point() {
    const next = hover >= 0 ? hover : focus >= 0 ? focus : fromScroll;
    if (!spots[next]) return;
    if (active !== next) {
      if (rows[active]) {
        rows[active].el.removeAttribute("aria-current");
        rows[active].el.removeAttribute("aria-describedby");
      }
      rows[next].el.setAttribute("aria-current", "true");
      if (config.a11y.current.trim()) rows[next].el.setAttribute("aria-describedby", currentHint.id);
      active = next;
    }
    const pos = spots[next];
    line.style.transform = `translate(${pos.x}px,${pos.y}px) scaleX(${pos.scale})`;
  }
  rows.forEach(({ el }, i) => {
    scope.listen(el, "pointerenter", (e) => {
      if (e.pointerType !== "touch") {
        hover = i;
        point();
      }
    });
    scope.listen(el, "pointerleave", () => {
      hover = -1;
      point();
    });
    scope.listen(el, "focus", () => {
      focus = i;
      point();
    });
    scope.listen(el, "blur", () => {
      focus = -1;
      point();
    });
  });
  function paint(p, q, state) {
    const index = state.fixed ? Math.round(motion.litIndex) - 1 : Math.floor(clamp((q - 0.05) / 0.65) * rows.length);
    fromScroll = clamp(index, 0, Math.max(rows.length - 1, 0));
    stage.classList.toggle("moving-line", !state.still);
    point();
    const shift = state.parallax ? motion.parallax * (1 - p - q) : 0;
    img.style.transform = shift ? `translateY(${shift}px)` : "none";
    const up = rise(segment(p, 0.3, 0.62));
    mask.classList.toggle("rising", up < 1);
    word.style.transform = up === 1 ? "none" : `translateY(calc(${(1 - up) * 105}% + ${(1 - up) * 0.3}em))`;
    mask.style.opacity = up === 0 ? "0" : "1";
    read.style.transform = q && !state.settled ? `translateY(${-24 * q}px)` : "none";
    move(kicker, segment(p, 0.5, 0.68), 0, 10);
    move(navLabel, segment(p, 0.38, 0.54), 14, 0);
    rows.forEach(({ li }, i) => move(li, segment(p, 0.42 + 0.05 * i, 0.58 + 0.05 * i), 14, 0));
    line.style.opacity = String(segment(p, 0.42 + 0.05 * Math.max(0, active), 0.58 + 0.05 * Math.max(0, active)));
    move(caption, segment(p, 0.55, 0.8), 0, 16);
  }
  function sizeWord(w) {
    const large = motion.wordSize === "large";
    const limit = narrow ? w - 40 : w * (large ? 0.46 : 0.62);
    const ideal = narrow ? clamp(w * 0.21, 56, 120) * (large ? 0.82 : 1) : clamp(w * 0.155, 112, 280);
    const put = (n) => stage.style.setProperty("--size", n + "px");
    word.classList.remove("wrap");
    put(ideal);
    const single = Math.min(ideal, ideal * (limit - 1) / Math.max(1, word.getBoundingClientRect().width));
    let size = single;
    put(size);
    if (single < (narrow ? 32 : 64) || word.getBoundingClientRect().width > limit) {
      word.classList.add("wrap");
      size = Math.min(ideal, narrow ? 48 : 64);
      put(size);
      while (size > 1 && (word.scrollWidth > limit || word.offsetHeight > size * 1.12 * 2 + 1)) {
        put(--size);
      }
    }
    stage.style.setProperty("--descent", Math.max(0, word.offsetHeight - pin.offsetTop) + "px");
    if (kicker) {
      const g = document.createElement("canvas").getContext("2d");
      if (g) {
        const face = getComputedStyle(word);
        g.font = `${face.fontWeight} ${face.fontSize} ${face.fontFamily}`;
        const desc = Math.max(0, g.measureText(config.title).actualBoundingBoxDescent || 0);
        kicker.style.marginTop = `max(0px,calc(${Math.ceil(desc + 3)}px - var(--tag-gap)))`;
      }
    }
  }
  function setFocus() {
    const ph = config.photo;
    const axis = (k) => {
      const percent = ph[k === "x" ? "focalX" : "focalY"];
      const v = (narrow ? ph.focusNarrow?.[k] : void 0) ?? ph.focalPoint?.[k] ?? (Number.isFinite(percent) ? percent / 100 : ph.focus?.[k]) ?? 0.5;
      return clamp(Number.isFinite(v) ? v : 0.5) * 100;
    };
    img.style.objectPosition = `${axis("x")}% ${axis("y")}%`;
  }
  let tracker;
  function measure() {
    if (!scope.alive || !stage.clientWidth) return;
    const w = stage.clientWidth;
    narrow = w < 720;
    setFocus();
    sizeWord(w);
    list.classList.remove("compact");
    if (narrow && rows.length && new Set(rows.map(({ li }) => li.offsetTop)).size > 2) list.classList.add("compact");
    const navH = rows.length ? nav.offsetHeight : 0, capH = caption.offsetHeight;
    const base = narrow ? 0.6 : 0.66;
    const foot = parseFloat(getComputedStyle(caption).bottom) || 0;
    const tag = kicker ? kicker.offsetHeight + parseFloat(getComputedStyle(kicker).marginTop) + 24 : 0;
    const minimum = narrow ? Math.max((88 + navH + (navH ? 32 : 0) + block.offsetHeight) / base, (tag + capH + foot + 32) / (1 - base)) : Math.max(112 + navH + capH + foot + 40, (navH + capH + foot + 40) / 0.84);
    stage.style.setProperty("--content-height", Math.ceil(minimum) + "px");
    spots = rows.map(({ el }) => {
      const r = boxIn(el, nav);
      return narrow ? { x: r.x, y: r.y + r.h - 1, scale: r.w } : { x: r.x - 32, y: r.y + r.h / 2, scale: 1 };
    });
    point();
    const n = rows.length ? boxIn(nav, stage) : { x: w, y: 0, w: 0, h: 0 };
    const boxes = [word, kicker, navLabel, ...rows.map((r) => r.el), lede, cta].filter((el) => el?.isConnected).map((el) => ({ ...boxIn(el, stage), large: el === word, secondary: el === navLabel || el.classList.contains("entry") }));
    shadeSpread({ stage, img, narrow, bleed, boxes, nav: { x: n.x + n.w / 2, y: n.y + n.h / 2 }, config });
    tracker?.refresh();
  }
  measure();
  tracker = trackSpread(ctx, stage, paint);
  let pending = false;
  const schedule = () => {
    if (pending || !scope.alive) return;
    pending = true;
    scope.frame(() => {
      pending = false;
      measure();
    });
  };
  const sizes = new ResizeObserver(schedule);
  scope.observe(sizes);
  sizes.observe(stage);
  const page = new ResizeObserver(() => tracker.refresh());
  scope.observe(page);
  page.observe(document.body);
  scope.listen(window, "resize", schedule, { passive: true });
  scope.listen(img, "load", schedule);
  scope.listen(img, "error", () => {
    img.classList.add("failed");
    schedule();
  });
  document.fonts?.ready.then(schedule);
  if (document.fonts) scope.listen(document.fonts, "loadingdone", schedule);
  return { ...tracker, refresh: measure };
}
export {
  setup
};
