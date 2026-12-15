import { colours, densityFor } from "./contrast.js";
import { scrollMotion } from "./scroll.js";
const wipeEase = "cubic-bezier(.65,0,.15,1)", rollEase = "cubic-bezier(.2,.7,.1,1)";
const emptyClip = "inset(0% 0% 0% 0%)";
const qualityState = /* @__PURE__ */ new WeakMap();
const format = () => {
  try {
    return new Intl.NumberFormat(document.documentElement.lang || void 0, { minimumIntegerDigits: 2, useGrouping: false });
  } catch {
    return new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2, useGrouping: false });
  }
};
function setup(ctx) {
  const { root, config, scope, make, text, motion, host } = ctx, owner = host.parentElement;
  let quality = qualityState.get(owner) || "full", printing = false, short = innerHeight < 560;
  const instant = () => ctx.reduced || short || printing || quality === "static";
  const simple = () => quality === "simplified";
  const number = format(), palette = colours(config.style, motion.palette === "theme");
  const viewer = make("section", "viewer"), stage = make("div", "stage"), pictures = make("div", "pictures");
  viewer.dir = "ltr";
  root.append(viewer);
  viewer.append(stage);
  stage.append(pictures);
  for (const [key, value] of Object.entries(palette)) viewer.style.setProperty("--" + key, value);
  for (const role of ["serif", "body"]) if (config.font[role]) viewer.style.setProperty("--" + role, JSON.stringify(config.font[role]) + "," + (role === "body" ? "sans-serif" : "serif"));
  viewer.style.setProperty("--half", motion.swapMs * 0.5 + "ms");
  const head = make("header", "head"), caption = make("div", "caption"), index = make("div", "index");
  const dial = make("div", "dial"), of = make("div", "of");
  index.dataset.actBlock = "enter";
  dial.dataset.actBlock = "view";
  caption.dataset.actBlock = "leave";
  for (const [key, tag] of [["kicker", "p"], ["heading", "h2"]]) if (config[key].trim()) {
    const line = text(tag, key, key);
    line.dir = "auto";
    head.append(line);
  }
  if (head.lastElementChild?.tagName === "H2") {
    head.lastElementChild.id = "heading";
    viewer.setAttribute("aria-labelledby", "heading");
  }
  const faces = ["ink", "light"].map((tone) => {
    const face = make("div", "face " + tone), roll = make("div", "roll");
    face.setAttribute("aria-hidden", "true");
    face.append(roll);
    dial.append(face);
    return roll;
  });
  of.setAttribute("aria-hidden", "true");
  of.hidden = !motion.showTotal;
  index.append(dial, of);
  const rail = make("div", "rail"), track = make("div", "track"), ring = make("div", "ring");
  rail.setAttribute("role", "group");
  rail.setAttribute("aria-label", config.a11y.rail);
  const reference = (parent, key, id, value) => {
    const node = ctx.mark(make("span", "", value), key);
    node.id = id;
    node.hidden = true;
    node.setAttribute("aria-hidden", "true");
    parent.append(node);
    return id;
  };
  rail.setAttribute("aria-labelledby", reference(rail, "a11y.rail", "rail-label", config.a11y.rail));
  const previousHint = reference(rail, "a11y.prev", "previous-hint", "← " + config.a11y.prev);
  const nextHint = reference(rail, "a11y.next", "next-hint", "→ " + config.a11y.next);
  rail.setAttribute("aria-describedby", previousHint + " " + nextHint);
  ring.setAttribute("aria-hidden", "true");
  rail.append(track);
  const live = make("div", "sr-only");
  live.setAttribute("aria-live", "polite");
  live.setAttribute("aria-atomic", "true");
  viewer.append(head, index, rail, caption, live);
  let measurePending = false;
  function scheduleMeasure() {
    if (!scope.alive || measurePending) return;
    measurePending = true;
    scope.frame(() => {
      measurePending = false;
      measure();
    });
  }
  const items = [];
  config.looks.slice(0, 6).forEach((look, k) => {
    if (!look.title.trim()) return;
    const path = "looks." + k + ".", n = number.format(items.length + 1);
    const frame = make("div", "frame"), zoom = make("div", "image-zoom");
    const photo = ctx.slot(path + "media", { className: "photo" }), img = photo.firstElementChild;
    const wash = make("div", "wash"), shade = make("div", "shade");
    zoom.append(photo);
    frame.append(zoom, wash, shade);
    pictures.append(frame);
    const button = make("button", "thumb"), thumb = photo.cloneNode(true), tick = make("span", "tick", n);
    thumb.className = "slot";
    thumb.removeAttribute("data-slot");
    thumb.removeAttribute("data-media-path");
    thumb.firstElementChild.alt = "";
    thumb.setAttribute("aria-hidden", "true");
    tick.setAttribute("aria-hidden", "true");
    button.type = "button";
    button.append(thumb, tick);
    track.append(button);
    const name = config.a11y.show.replaceAll("{title}", () => look.title || n) || look.title;
    button.setAttribute("aria-label", name);
    if (!items.length) button.setAttribute("aria-labelledby", reference(button, "a11y.show", "thumb-label", name));
    const copy = make("div", "copy");
    copy.append(text("p", "name", path + "title"));
    if (look.note.trim()) copy.append(text("p", "note", path + "note"));
    if (look.linkLabel.trim()) {
      const url = ctx.href(path + "href"), link = text(url ? "a" : "span", "link", path + "linkLabel");
      if (url) link.href = url;
      copy.append(link);
    }
    for (const line of copy.children) line.dir = "auto";
    caption.append(copy);
    const i = items.length;
    items.push({ k, path, n, look, frame, photo, img, zoom, shade, wash, button, copy, density: null });
    frame.hidden = copy.hidden = true;
    scope.listen(img, "load", () => {
      items[i].density = null;
      scheduleMeasure();
    });
    for (const image of [img, thumb.firstElementChild]) scope.listen(image, "error", () => {
      image.classList.add("broken");
    });
    scope.listen(button, "click", () => select(i));
  });
  if (!items.length) {
    viewer.hidden = true;
    return {};
  }
  track.append(ring);
  of.append(make("span", "", "/ " + number.format(items.length)));
  let active = -1, serial = 0, swapTimer, scroll, geometry = "", narrow = false, bleed = 0;
  let photoArea, numberArea;
  const running = /* @__PURE__ */ new Map(), snapshots = /* @__PURE__ */ new Set();
  function animate(node, frames, duration, easing, options = {}) {
    const a = node.animate(frames, { duration, easing, ...options });
    running.set(a, node);
    a.onfinish = () => {
      running.delete(a);
      a.cancel();
    };
    return a;
  }
  function stopAnimations(freeze) {
    for (const [a, node] of running) {
      if (freeze && node.isConnected) {
        const props = Object.keys(a.effect.getKeyframes()[0]).filter((p) => !["offset", "computedOffset", "easing", "composite"].includes(p));
        const computed = getComputedStyle(node);
        for (const p of props) node.style[p] = computed[p];
      }
      a.cancel();
    }
    running.clear();
    swapTimer?.();
    swapTimer = null;
  }
  scope.add(() => stopAnimations(false));
  function resetFrame(item) {
    item.frame.style.clipPath = emptyClip;
    item.zoom.style.transform = "none";
    item.wash.style.opacity = "0";
  }
  function discardOld() {
    for (const clone of snapshots) clone.remove();
    snapshots.clear();
    items.forEach((item, i) => {
      item.frame.hidden = item.copy.hidden = i !== active;
      item.copy.inert = i !== active;
      item.copy.style.cssText = "";
      resetFrame(item);
    });
  }
  function settle() {
    stopAnimations(false);
    discardOld();
    const item = items[active];
    for (const roll of faces) for (const cell of roll.children) {
      const glyph = cell.lastElementChild;
      glyph.style.transform = "none";
      cell.replaceChildren(glyph);
    }
    live.textContent = item.n + " " + item.look.title;
  }
  function digits(value, dir, ms) {
    const sequence = Array.from(value);
    for (const face of faces) {
      while (face.children.length < sequence.length) face.append(make("span", "cell"));
      sequence.forEach((digit, i) => {
        const cell = face.children[i], previous = cell.lastElementChild;
        if (ms && previous?.textContent === digit && cell.childElementCount === 1) return;
        const glyph = make("span", "", digit);
        if (!ms || !previous) {
          cell.replaceChildren(glyph);
          return;
        }
        const delay = (sequence.length - 1 - i) * 0.08 * ms;
        const out = "translateY(" + -100 * dir + "%)";
        for (const old of cell.children) {
          const from = old.style.transform || "none";
          old.style.transform = out;
          animate(old, [{ transform: from }, { transform: out }], ms * 0.6, rollEase, { delay, fill: "backwards" });
        }
        cell.append(glyph);
        animate(glyph, [{ transform: "translateY(" + 100 * dir + "%)" }, { transform: "none" }], ms * 0.6, rollEase, { delay, fill: "backwards" });
      });
    }
  }
  function shadeOf(item) {
    if (item.density === null && photoArea && numberArea) {
      item.density = densityFor(item.img, photoArea, numberArea, bleed, narrow, palette, motion.imageShade);
    }
    return item.density ?? 0;
  }
  function placeRing(allowMotion) {
    const button = items[active].button;
    ring.style.transitionDuration = allowMotion ? "" : "0ms";
    ring.style.transform = "translate(" + button.offsetLeft + "px," + button.offsetTop + "px)";
    if (narrow) {
      const left = button.offsetLeft - rail.scrollLeft, right = left + button.offsetWidth + 10;
      if (left < 0 || right > rail.clientWidth) rail.scrollTo({ left: button.offsetLeft - (rail.clientWidth - button.offsetWidth) / 2, behavior: allowMotion ? "smooth" : "instant" });
    }
  }
  function measure() {
    const wasStatic = instant();
    short = innerHeight < 560;
    narrow = host.clientWidth < 720;
    bleed = simple() || instant() ? 0 : motion.parallax;
    viewer.style.setProperty("--bleed", bleed + "px");
    viewer.classList.toggle("instant", instant());
    const area = stage.getBoundingClientRect(), box = dial.getBoundingClientRect();
    const lift = parseFloat(index.style.getPropertyValue("--lift")) || 0;
    const key = [area.width, area.height, box.left - area.left, box.top - area.top - lift, box.width, box.height, bleed, narrow].map((v) => typeof v === "number" ? Math.round(v) : v).join("/");
    photoArea = area;
    numberArea = { left: box.left, right: box.right, top: box.top - lift, bottom: box.bottom - lift };
    const resized = key !== geometry;
    if (resized) {
      geometry = key;
      for (const item of items) item.density = null;
    }
    if (active >= 0) {
      const item = items[active], density = shadeOf(item);
      item.shade.style.opacity = density;
      viewer.style.setProperty("--shadow", density >= 0.65 ? "35%" : "0%");
      if (resized) placeRing(false);
    }
    if (scroll && wasStatic !== instant()) {
      if (instant() && active >= 0) settle();
      scroll.modeChanged();
    } else scroll?.refresh();
  }
  function select(next, immediate = false) {
    if (next < 0 || next >= items.length) return;
    if (next === active) {
      if (immediate) {
        viewer.classList.add("jump");
        settle();
        placeRing(false);
      }
      return;
    }
    const old = items[active], item = items[next], dir = next < active ? -1 : 1;
    const ms = old && !immediate && !instant() ? motion.swapMs : 0;
    viewer.classList.toggle("jump", !ms);
    stopAnimations(Boolean(ms));
    const returningCopy = ms && !item.copy.hidden;
    const incomingOpacity = returningCopy ? Number(item.copy.style.opacity || 1) : 0;
    const incomingTransform = returningCopy ? item.copy.style.transform || "none" : "translateY(8px)";
    const outgoingCopies = ms ? items.filter((row) => row !== item && !row.copy.hidden) : [];
    if (ms && !item.frame.hidden) {
      const frozen = item.frame.cloneNode(true);
      frozen.setAttribute("aria-hidden", "true");
      frozen.inert = true;
      const slot = frozen.querySelector(".photo");
      slot.removeAttribute("data-slot");
      slot.removeAttribute("data-media-path");
      item.frame.before(frozen);
      snapshots.add(frozen);
    }
    serial++;
    active = next;
    const token = serial;
    items.forEach((row, i) => {
      row.button.setAttribute("aria-pressed", String(i === next));
      row.button.tabIndex = i === next ? 0 : -1;
      row.frame.setAttribute("aria-hidden", String(i !== next));
      row.copy.inert = i !== next;
      row.copy.setAttribute("aria-hidden", String(i !== next));
    });
    item.frame.hidden = false;
    resetFrame(item);
    pictures.append(item.frame);
    const density = shadeOf(item);
    item.shade.style.opacity = density;
    viewer.style.setProperty("--shadow", density >= 0.65 ? "35%" : "0%");
    item.copy.hidden = false;
    item.copy.style.cssText = "";
    digits(item.n, dir, ms);
    placeRing(Boolean(ms));
    const neighbors = [items[(next + 1) % items.length], items[(next + items.length - 1) % items.length]];
    neighbors.forEach(({ img }) => {
      if (img.hasAttribute("src")) img.decode?.().catch(() => {
      });
    });
    if (!ms) {
      settle();
      return;
    }
    animate(item.frame, [{ clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }, { clipPath: emptyClip }], ms, wipeEase);
    animate(item.shade, [{ opacity: shadeOf(old) }, { opacity: density }], ms, wipeEase);
    if (!simple()) {
      animate(item.zoom, [{ transform: "scale(1.06)" }, { transform: "none" }], ms, wipeEase);
      const from = old.zoom.style.transform || "none";
      old.zoom.style.transform = "scale(.97)";
      animate(old.zoom, [{ transform: from }, { transform: "scale(.97)" }], ms, wipeEase);
    }
    const dark = old.wash.style.opacity;
    old.wash.style.opacity = ".25";
    animate(old.wash, [{ opacity: dark || 0 }, { opacity: 0.25 }], ms, wipeEase);
    for (const { copy } of outgoingCopies) {
      const opacity = Number(copy.style.opacity || 1), transform = copy.style.transform || "none";
      if (!opacity) {
        copy.hidden = true;
        continue;
      }
      copy.style.position = "absolute";
      copy.style.inset = "0";
      copy.style.opacity = "0";
      animate(copy, [{ opacity, transform }, { opacity: 0, transform: "translateY(-8px)" }], ms * 0.25, "ease-out");
    }
    animate(
      item.copy,
      [{ opacity: incomingOpacity, transform: incomingTransform }, { opacity: 1, transform: "none" }],
      ms * 0.45,
      "ease-out",
      { delay: incomingOpacity > 0 ? 0 : ms * 0.3, fill: "backwards" }
    );
    swapTimer = scope.later(() => {
      if (token === serial) settle();
    }, ms + 1);
  }
  function step(delta) {
    return (active + delta + items.length) % items.length;
  }
  scope.listen(rail, "keydown", (e) => {
    const target = { ArrowLeft: step(-1), ArrowUp: step(-1), ArrowRight: step(1), ArrowDown: step(1), Home: 0, End: items.length - 1 }[e.key];
    if (!Number.isInteger(target)) return;
    e.preventDefault();
    select(target);
    items[target].button.focus({ preventScroll: true });
  });
  let swipe = null;
  scope.listen(stage, "pointerdown", (e) => {
    if (!narrow || !e.isPrimary || e.button !== 0) return;
    swipe = { id: e.pointerId, x: e.clientX, y: e.clientY };
    stage.setPointerCapture(e.pointerId);
  });
  scope.listen(stage, "pointercancel", () => {
    swipe = null;
  });
  scope.listen(stage, "pointerup", (e) => {
    if (swipe?.id !== e.pointerId) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) select(step(dx < 0 ? 1 : -1));
  });
  measure();
  select(0, true);
  scroll = scrollMotion(ctx, { viewer, stage, index, head, caption, of, ring, buttons: items.map((i) => i.button) }, instant, simple);
  const ro = new ResizeObserver(scheduleMeasure);
  ro.observe(viewer);
  ro.observe(dial);
  scope.observe(ro);
  scope.listen(window, "resize", scheduleMeasure);
  document.fonts?.ready.then(scheduleMeasure);
  let beforePrint = 0;
  scope.listen(window, "beforeprint", () => {
    beforePrint = active;
    printing = true;
    select(0, true);
    measure();
    scroll.finish();
  });
  scope.listen(window, "afterprint", () => {
    printing = false;
    select(beforePrint, true);
    measure();
    scroll.modeChanged();
  });
  const topOf = () => viewer.getBoundingClientRect().top + scrollY;
  const destination = (y) => Math.min(Math.max(0, document.documentElement.scrollHeight - innerHeight), Math.max(0, y));
  function reveal(path) {
    const match = /^looks\.(\d+)\.(media|title|note|linkLabel|href)$/.exec(path);
    let node;
    if (match) {
      const i = items.findIndex((item) => item.k === Number(match[1]));
      if (i < 0) return;
      select(i, true);
      node = match[2] === "media" ? stage : caption;
    } else if (path === "heading" || path === "kicker") node = head;
    if (node) {
      node.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      scroll.finish();
    }
  }
  return {
    refresh: measure,
    reveal,
    locate(id) {
      if (/^looks\.|^(heading|kicker)$/.test(id)) {
        reveal(id);
        return window.scrollY;
      }
      if (!["enter", "view", "third", "leave"].includes(id)) return null;
      select(id === "third" ? Math.min(2, items.length - 1) : 0, true);
      scroll.finish();
      const start = topOf();
      if (id === "enter") return destination(start - 0.05 * innerHeight);
      if (id === "leave") return destination(Math.max(start + 0.05 * innerHeight, caption.getBoundingClientRect().bottom + scrollY - 0.92 * innerHeight));
      return destination(start);
    },
    setQuality(mode) {
      quality = mode;
      qualityState.set(owner, mode);
      settle();
      measure();
      scroll.modeChanged();
    }
  };
}
export {
  setup
};
