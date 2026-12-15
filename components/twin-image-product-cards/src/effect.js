import { clamp, outCubic, outQuad, segment } from "./runtime/ease.js";
const COUNT = 8;
const HOVER_CARD = 1;
const NARROW = 720;
const SHORT = 520;
const BAND = [0.95, 0.75];
const STAGGER = 0.025;
const TAG = 64, OFFSET = 18, CORNER = 14;
const EASE = "cubic-bezier(.3,.75,.2,1)";
const BACK = "cubic-bezier(.55,0,.35,1)";
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const viewH = () => document.documentElement.clientHeight || window.innerHeight;
const px = (n) => `${n.toFixed(1)}px`;
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const wipeOf = (motion) => clamp(num(motion?.wipeMs, 450), 200, 800);
const lagOf = (motion) => clamp(num(motion?.lag, 0.18), 0.06, 0.4);
const PLACE = [
  [1, 1, 1, "4 / 5"],
  [2, 1, 1, "4 / 5"],
  [3, 1, 1, "4 / 5"],
  [4, 1, 1, "4 / 5"],
  [1, 1, 2, "3 / 4"],
  [2, 1, 2, "15 / 16"],
  [3, 2, 2, "16 / 10"],
  [2, 2, 3, "16 / 10"]
];
const H_REF = 1.7767;
const REF = [["enter", 0, 1], ["browse", 1, H_REF], ["leave", H_REF, 1 + H_REF]];
function timeline() {
  return REF.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { enter: 0.95, browse: 0.3, leave: 0.05 };
const PREVIEWS = [
  { id: "cards", act: "browse", at: 0.3, label: "" },
  { id: "hover", act: "browse", at: 0.04, label: "" }
];
const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
const css = `
:host{--fb:${SANS}}
.sec{position:relative;overflow:clip;background:var(--ground,#efe7df);color:var(--ink,#1b1b1b);font-family:var(--fb);padding:var(--py,45px) var(--px,12px)}
.wrap{position:relative}
.wall{position:relative;display:flex;flex-direction:column;gap:var(--g,12px)}
.band{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));column-gap:var(--g,12px);align-items:start}
.card{position:relative;display:block;min-inline-size:0;color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
a.card{cursor:pointer}
.root .card:focus-visible{outline:2px solid var(--ink,#1b1b1b);outline-offset:4px}
.pic{position:relative;overflow:hidden;aspect-ratio:var(--ar,4 / 5)}
.zoom{position:absolute;inset:0;transform-origin:50% 100%}
.zoom>.slot{position:absolute;inset:0}
.slot.main{transition:visibility 0s}
.slot.alt{clip-path:inset(100% 0 0 0);transition:clip-path var(--out,350ms) ${BACK}}
.slot.alt>img,.slot.alt>video{transform:scale(1.06);transform-origin:50% 100%;transition:transform var(--out,350ms) ${BACK}}
.is-on .slot.alt{clip-path:inset(0 0 0 0);transition:clip-path var(--wipe,450ms) ${EASE}}
.is-on .slot.alt>img,.is-on .slot.alt>video{transform:none;transition:transform var(--wipe,450ms) ${EASE}}
.is-on .slot.main{visibility:hidden;transition:visibility 0s linear var(--wipe,450ms)}
.meta{padding:8px 0 12px;font-size:12px;line-height:1.3}
.line1{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.name{min-inline-size:0;font-weight:500;color:var(--accent,#c8141c);overflow-wrap:anywhere}
.price{flex:none;max-inline-size:50%;font-weight:500;color:var(--accent,#c8141c);font-variant-numeric:tabular-nums;text-align:end;overflow-wrap:anywhere}
.line2{display:flex;align-items:center;gap:6px;margin-block-start:4px;font-size:9px;line-height:1.3;letter-spacing:.1em;text-transform:uppercase}
.dot{flex:none;inline-size:5px;block-size:5px;border-radius:50%;background:var(--accent,#c8141c)}
.type{min-inline-size:0;color:var(--ink,#1b1b1b);overflow-wrap:anywhere}
.tag{position:absolute;left:0;top:0;z-index:3;inline-size:${TAG}px;block-size:${TAG}px;pointer-events:none;will-change:transform}
.tag-in{display:grid;place-items:center;inline-size:100%;block-size:100%;border-radius:50%;background:var(--accent,#c8141c);color:var(--ground,#efe7df);
  transform:scale(0);transition:transform 200ms cubic-bezier(.3,.7,.2,1)}
.tag.is-shown .tag-in{transform:scale(1)}
.tag-tx{max-inline-size:${TAG - 12}px;font-size:9px;font-weight:500;line-height:1.15;letter-spacing:.12em;text-transform:uppercase;text-align:center;overflow-wrap:anywhere}

.is-narrow .wall{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--g,8px)}
.is-narrow .band{display:contents}
.is-narrow .band.b1{display:grid;grid-column:1 / -1;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--g,8px)}
.is-narrow .card{grid-column:auto!important}
.is-narrow .pic{aspect-ratio:4 / 5}

.is-still *,.is-still *::before,.is-still *::after,.no-tr *,.no-tr *::before,.no-tr *::after{transition:none!important}
`;
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, href, slot } = context;
  const str = (path) => String(readAt(config, path) ?? "");
  const has = (path) => Boolean(str(path).trim());
  const still = reduced || viewH() < SHORT;
  const WIPE = wipeOf(motion), LAG = lagOf(motion);
  const fontName = String(config.font?.body ?? "").trim().replace(/["\\;{}<>]/g, "");
  host.style.setProperty("--fb", fontName ? `"${fontName}", var(--site-font-body, ${SANS})` : `var(--site-font-body, ${SANS})`);
  scope.add(() => {
    host.style.removeProperty("--fb");
    for (const key of ["mode", "act", "active", "pinned", "quality", "forced", "tag"]) delete host.dataset[key];
  });
  root.classList.toggle("is-still", still);
  root.style.setProperty("--wipe", `${WIPE}ms`);
  root.style.setProperty("--out", `${Math.round(WIPE * 0.78)}ms`);
  const hidden = (node) => {
    node.setAttribute("aria-hidden", "true");
    return node;
  };
  const sec = make("section", "sec");
  const wrap = make("div", "wrap");
  wrap.dataset.actBlock = "leave";
  const wall = make("div", "wall");
  wall.dataset.actBlock = "browse";
  const bands = [1, 2, 3].map((n) => make("div", `band b${n}`));
  bands[0].dataset.actBlock = "enter";
  const given = Array.isArray(config.cards) ? config.cards.slice(0, COUNT) : [];
  const cards = given.map((_, k) => {
    const base = `cards.${k}`;
    const [col, span, row, ratio] = PLACE[k];
    const link = href(`${base}.link`);
    const el = make(link ? "a" : "div", "card");
    if (link) el.setAttribute("href", link);
    else el.tabIndex = 0;
    el.dataset.k = String(k);
    el.style.gridColumn = `${col} / span ${span}`;
    const pic = make("div", "pic");
    pic.style.setProperty("--ar", ratio);
    const zoom = make("div", "zoom");
    const main = slot(`${base}.media`, { className: "main" });
    const alt = slot(`${base}.alt`, { className: "alt" });
    zoom.append(main, alt);
    pic.append(zoom);
    const meta = make("div", "meta");
    const line1 = make("div", "line1");
    line1.append(text("span", "name", `${base}.name`));
    if (has(`${base}.price`)) line1.append(text("span", "price", `${base}.price`));
    meta.append(line1);
    if (has(`${base}.type`)) {
      const line2 = make("div", "line2");
      line2.append(hidden(make("span", "dot")), text("span", "type", `${base}.type`));
      meta.append(line2);
    }
    el.append(pic, meta);
    bands[row - 1].append(el);
    return { k, el, pic, zoom, main, alt, meta, top: 0, h: 0, col: col - 1, corner: { x: 0, y: 0 } };
  });
  wall.append(...bands.filter((band) => band.childElementCount));
  wrap.append(wall);
  sec.append(wrap);
  let tag = null, tagIn = null;
  if (has("labels.view")) {
    tag = hidden(make("div", "tag"));
    tagIn = make("div", "tag-in");
    tagIn.append(text("span", "tag-tx", "labels.view"));
    tag.append(tagIn);
    sec.append(tag);
  }
  root.append(sec);
  const written = /* @__PURE__ */ new Map();
  const write = (node, prop, value) => {
    if (!node) return;
    let store = written.get(node);
    if (!store) {
      store = {};
      written.set(node, store);
    }
    if (store[prop] === value) return;
    store[prop] = value;
    node.style[prop] = value;
  };
  const set = (name, value) => root.style.setProperty(name, typeof value === "number" ? px(value) : value);
  let quiet = 0;
  const instantly = (fn) => {
    quiet++;
    root.classList.add("no-tr");
    try {
      fn();
    } finally {
      if (--quiet === 0) {
        void root.offsetHeight;
        root.classList.remove("no-tr");
      }
    }
  };
  let active = -1, hoverK = -1, focusK = -1, touchK = -1, lastBy = "", soft = -1, pinned = null, lite = false;
  let W = 0, V = viewH(), narrow = false;
  const setActive = (k, how = "animate") => {
    const next = cards[k] ? k : -1;
    if (next === active) return;
    const run = () => {
      if (active >= 0) cards[active].el.classList.remove("is-on");
      active = next;
      if (next >= 0) cards[next].el.classList.add("is-on");
    };
    if (how === "animate") run();
    else instantly(run);
    host.dataset.active = String(next);
  };
  const pick = () => {
    if (pinned) return pinned.which === "alt" ? pinned.k : -1;
    if (lastBy === "hover" && hoverK >= 0) return hoverK;
    if (lastBy === "focus" && focusK >= 0) return focusK;
    if (lastBy === "touch" && touchK >= 0) return touchK;
    if (hoverK >= 0) return hoverK;
    if (focusK >= 0) return focusK;
    if (touchK >= 0) return touchK;
    return soft;
  };
  let tagMode = "off", tx = 0, ty = 0, gx = 0, gy = 0, ptrX = 0, ptrY = 0, hiddenAt = -1e9, stopTag = null, holdOff = null;
  const writeTag = () => write(tag, "transform", `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0)`);
  const pointerTarget = () => {
    const box = sec.getBoundingClientRect();
    gx = ptrX - box.left + OFFSET;
    gy = ptrY - box.top + OFFSET;
  };
  const modeNow = () => {
    if (!tag || narrow || pinned) return "off";
    if (active < 0) return holdOff ? "pointer" : "off";
    if (active === hoverK && (lastBy === "hover" || focusK < 0 && touchK < 0)) return still ? "corner" : "pointer";
    if (active === touchK) return "off";
    return "corner";
  };
  const tagTick = (_, delta) => {
    if (tagMode === "pointer") pointerTarget();
    if (still || lite && tagMode === "pointer") {
      tx = gx;
      ty = gy;
    } else {
      const share = 1 - (1 - LAG) ** (Math.min(delta, 64) / 16.667);
      tx += (gx - tx) * share;
      ty += (gy - ty) * share;
      if (Math.abs(gx - tx) < 0.1 && Math.abs(gy - ty) < 0.1) {
        tx = gx;
        ty = gy;
      }
    }
    writeTag();
    if (tx === gx && ty === gy) {
      stopTag?.();
      stopTag = null;
    }
  };
  const wakeTag = () => {
    if (tag && !stopTag) stopTag = scope.loop(tagTick);
  };
  const placeTag = (snap = false) => {
    if (!tag) return;
    const mode = modeNow();
    const was = tagMode;
    tagMode = mode;
    if (host.dataset.tag !== mode) host.dataset.tag = mode;
    if (mode === "off") {
      if (was !== "off") {
        tag.classList.remove("is-shown");
        hiddenAt = performance.now();
      }
      return;
    }
    if (mode === "pointer") pointerTarget();
    else {
      const c = cards[active];
      gx = c.corner.x;
      gy = c.corner.y;
    }
    const fresh = was === "off" && performance.now() - hiddenAt > 220;
    if (snap || fresh || still) {
      tx = gx;
      ty = gy;
      writeTag();
    }
    if (was === "off") tag.classList.add("is-shown");
    wakeTag();
  };
  const sync = (how) => {
    setActive(pick(), how || (still ? "instant" : "animate"));
    placeTag();
  };
  host.dataset.active = "-1";
  host.dataset.pinned = "";
  host.dataset.tag = "off";
  cards.forEach((c, k) => {
    scope.listen(c.el, "pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      ptrX = event.clientX;
      ptrY = event.clientY;
      holdOff?.();
      holdOff = null;
      hoverK = k;
      lastBy = "hover";
      soft = -1;
      sync();
    });
    scope.listen(c.el, "pointerleave", (event) => {
      if (event.pointerType === "touch" || hoverK !== k) return;
      hoverK = -1;
      if (tagMode === "pointer" && !holdOff) holdOff = scope.later(() => {
        holdOff = null;
        placeTag();
      }, 90);
      sync();
    });
  });
  scope.listen(wall, "pointermove", (event) => {
    if (event.pointerType === "touch") return;
    ptrX = event.clientX;
    ptrY = event.clientY;
    if (tagMode === "pointer") wakeTag();
  }, { passive: true });
  let touchAt = -1e9;
  scope.listen(wall, "pointerdown", (event) => {
    if (event.pointerType === "touch") touchAt = performance.now();
  }, { passive: true });
  scope.listen(root, "click", (event) => {
    const card = event.target.closest?.(".card");
    if (card && performance.now() - touchAt < 900) {
      const k = Number(card.dataset.k);
      if (active !== k) {
        event.preventDefault();
        touchK = k;
        lastBy = "touch";
        soft = -1;
        sync();
        return;
      }
    }
    const a = event.target.closest?.("a");
    if (a && a.getAttribute("href") === "#") event.preventDefault();
  });
  scope.listen(document, "pointerdown", (event) => {
    if (event.pointerType !== "touch" || touchK < 0 || event.composedPath().includes(wall)) return;
    touchK = -1;
    sync();
  }, { passive: true });
  scope.listen(wall, "focusin", (event) => {
    const card = event.target.closest?.(".card");
    if (!card) return;
    let keyboard = true;
    try {
      keyboard = card.matches(":focus-visible");
    } catch {
    }
    if (!keyboard) return;
    focusK = Number(card.dataset.k);
    lastBy = "focus";
    soft = -1;
    sync();
  });
  scope.listen(wall, "focusout", (event) => {
    const card = event.target.closest?.(".card");
    if (card && focusK === Number(card.dataset.k)) {
      focusK = -1;
      sync();
    }
  });
  const pickWatch = new MutationObserver(() => {
    if (!pinned) return;
    const box = cards[pinned.k]?.[pinned.which === "alt" ? "alt" : "main"];
    if (box && !box.classList.contains("is-picked")) {
      pinned = null;
      host.dataset.pinned = "";
      sync();
    }
  });
  for (const c of cards) for (const box of [c.main, c.alt]) pickWatch.observe(box, { attributes: true, attributeFilter: ["class"] });
  scope.observe(pickWatch);
  const pickNone = () => {
    pinned = null;
    host.dataset.pinned = "";
    for (const node of root.querySelectorAll(".is-picked")) node.classList.remove("is-picked");
  };
  const setLite = (on) => {
    lite = on;
    root.classList.toggle("is-lite", on);
    host.dataset.quality = still ? "static" : on ? "simplified" : "full";
  };
  host.dataset.quality = still ? "static" : "full";
  let A = { enter: [0, 1], browse: [1, H_REF], leave: [H_REF, 1 + H_REF] };
  const computeActs = () => {
    const h = sec.offsetHeight / V;
    const B = Math.max(h, 1.05);
    A = { enter: [0, 1], browse: [1, B], leave: [B, Math.max(1 + h, B + 0.1)] };
  };
  let forced = null;
  const force = (y) => {
    if (still) return;
    forced = { y, until: performance.now() + 1500, seen: false };
  };
  const paint = (c, p, screenTop = 0) => {
    const e = outQuad(segment(p, 0, 0.9));
    const seen = Math.max(0, Math.min(V, screenTop + c.h) - screenTop);
    write(c.pic, "clipPath", p >= 1 ? "" : p <= 0 || !(seen > 0) ? "inset(100% 0 0 0)" : `inset(${((1 - e) * seen).toFixed(1)}px 0 0 0)`);
    write(c.zoom, "transform", p >= 1 ? "" : `scale(${(1 + 0.08 * (1 - outCubic(p))).toFixed(4)})`);
    const m = segment(p, 0.4, 1);
    write(c.meta, "opacity", p >= 1 ? "" : m.toFixed(3));
    write(c.meta, "transform", p >= 1 ? "" : `translate3d(0,${((1 - outCubic(m)) * 8).toFixed(1)}px,0)`);
  };
  const sAt = (top) => (V - top) / V;
  const actAt = (s) => s <= A.enter[1] + 1e-3 ? "enter" : s <= A.browse[1] + 1e-3 ? "browse" : "leave";
  const update = () => {
    V = viewH();
    const box = sec.getBoundingClientRect();
    if (forced) {
      if (!forced.seen) {
        if (Math.abs(window.scrollY - forced.y) <= 2) forced.seen = true;
        else if (performance.now() > forced.until) forced = null;
      } else if (box.bottom <= 0 || box.top >= V) forced = null;
    }
    const full = still || lite || Boolean(forced);
    const span = (BAND[0] - BAND[1]) * V;
    for (const c of cards) {
      const top = box.top + c.top;
      paint(c, full ? 1 : clamp((BAND[0] * V - top - c.col * STAGGER * V) / span), top);
    }
    const value = forced ? forced.seen ? "held" : "pending" : "scroll";
    if (host.dataset.forced !== value) host.dataset.forced = value;
    const name = actAt(sAt(box.top));
    if (host.dataset.act !== name) host.dataset.act = name;
  };
  const measure = () => {
    W = root.clientWidth || 1;
    V = viewH();
    narrow = W < NARROW;
    root.classList.toggle("is-narrow", narrow);
    host.dataset.mode = still ? "still" : narrow ? "narrow" : "wide";
    set("--px", narrow ? Math.max(12, 0.03 * W) : Math.max(8, 8e-3 * W));
    set("--g", narrow ? Math.max(8, 0.02 * W) : Math.max(8, 8e-3 * W));
    set("--py", Math.max(40, 0.05 * V));
    written.clear();
    for (const c of cards) for (const node of [c.pic, c.zoom, c.meta]) {
      node.style.clipPath = "";
      node.style.transform = "";
      node.style.opacity = "";
    }
    const box = sec.getBoundingClientRect();
    for (const c of cards) {
      const r = c.pic.getBoundingClientRect();
      c.top = r.top - box.top;
      c.h = r.height;
      c.col = narrow ? c.k % 2 : PLACE[c.k][0] - 1;
      c.corner = { x: r.right - box.left - TAG - CORNER, y: r.bottom - box.top - TAG - CORNER };
    }
    computeActs();
    update();
    if (tagMode === "corner") {
      const c = cards[active];
      if (c) {
        tx = gx = c.corner.x;
        ty = gy = c.corner.y;
      }
    }
    if (tag) writeTag();
    placeTag();
  };
  const gaps = [];
  let stopLoop = null, lastScroll = 0;
  const tick = (_, delta) => {
    update();
    if (!still && !lite && delta < 120) {
      gaps.push(delta);
      if (gaps.length > 20) gaps.shift();
      if (gaps.length === 20 && gaps.reduce((a, b) => a + b, 0) / 20 > 34) {
        gaps.length = 0;
        setLite(true);
        update();
      }
    }
    if (performance.now() - lastScroll > 200) {
      stopLoop?.();
      stopLoop = null;
      gaps.length = 0;
    }
  };
  scope.listen(window, "scroll", () => {
    lastScroll = performance.now();
    if (!stopLoop) stopLoop = scope.loop(tick);
    if (tagMode === "pointer") wakeTag();
  }, { passive: true });
  measure();
  const relayout = () => {
    const y = window.scrollY;
    measure();
    if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
    update();
  };
  let known = `${root.clientWidth}x${viewH()}`;
  const check = () => {
    const now = `${root.clientWidth}x${viewH()}`;
    if (now === known) return;
    known = now;
    if (!reduced && viewH() < SHORT !== still) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  };
  const sizes = new ResizeObserver(check);
  sizes.observe(root);
  scope.observe(sizes);
  scope.listen(window, "resize", check);
  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  const absTop = (node) => node.getBoundingClientRect().top + window.scrollY;
  const reach = (y) => Math.max(0, Math.min(y, document.documentElement.scrollHeight - viewH()));
  const scrollFor = (s) => absTop(sec) - V + s * V;
  const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
  const clearInput = () => {
    hoverK = -1;
    focusK = -1;
    touchK = -1;
    lastBy = "";
    holdOff?.();
    holdOff = null;
  };
  const locate = (id) => {
    check();
    const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
    const span = A[name];
    if (!Array.isArray(span) || at === void 0) return null;
    pickNone();
    clearInput();
    soft = id === "hover" && cards[HOVER_CARD] ? HOVER_CARD : -1;
    instantly(() => {
      setActive(soft, "instant");
      placeTag(true);
    });
    computeActs();
    const y = reach(scrollFor(span[0] + at * (span[1] - span[0])));
    force(y);
    update();
    return y;
  };
  return {
    refresh() {
      known = `${root.clientWidth}x${viewH()}`;
      relayout();
    },
    reveal(path) {
      const m = /^cards\.(\d+)\.(\w+)$/.exec(String(path));
      if (!m || !cards.length) {
        const y2 = reach(scrollFor(A.enter[0] + ACT_FOCUS.enter * (A.enter[1] - A.enter[0])));
        force(y2);
        window.scrollTo({ top: y2, behavior: "instant" });
        update();
        return;
      }
      const k = clamp(Number(m[1]), 0, cards.length - 1), c = cards[k];
      if (m[2] === "media" || m[2] === "alt") {
        pinned = { k, which: m[2] };
        host.dataset.pinned = `${k}.${m[2]}`;
        soft = -1;
        instantly(() => {
          setActive(pick(), "instant");
          placeTag(true);
        });
      }
      const box = c.el.getBoundingClientRect();
      const y = reach(box.height <= viewH() ? absTop(c.el) + box.height / 2 - viewH() / 2 : absTop(c.el) - 16);
      force(y);
      window.scrollTo({ top: y, behavior: "instant" });
      update();
    },
    locate,
    setQuality(quality) {
      if (quality === "static") {
        host.reduced = true;
        return;
      }
      if (host.reduced === true) {
        host.reduced = null;
        return;
      }
      setLite(quality === "simplified");
      update();
    }
  };
}
export {
  ACT_FOCUS,
  COUNT,
  HOVER_CARD,
  PLACE,
  PREVIEWS,
  css,
  lagOf,
  setup,
  timeline,
  wipeOf
};
