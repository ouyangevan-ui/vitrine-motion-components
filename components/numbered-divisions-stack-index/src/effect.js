import { passProgress } from "./runtime/scroll-progress.js";
import { clamp, segment, inOutQuad, inOutSine, outCubic, approach } from "./runtime/ease.js";
const ITEMS = 3;
const NARROW = 720;
const SHORT = 520;
const HOLD = 0.6;
const ZOOM = 0.06;
const LITE_MS = 28;
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const viewH = () => document.documentElement.clientHeight || window.innerHeight;
const maxScroll = () => Math.max(0, (document.scrollingElement || document.documentElement).scrollHeight - viewH());
const px = (n) => `${n.toFixed(1)}px`;
const fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
function timeline(motion = {}) {
  const per = clamp(num(motion.perItem, 1), 0.6, 2);
  const parts = [["enter", 1], ["stack", per * ITEMS], ["leave", 1]];
  const out = [];
  let at = 0;
  for (const [id, length] of parts) {
    out.push({ id, start: at, end: at + length });
    at += length;
  }
  return out;
}
const ACT_FOCUS = { enter: 0.95, stack: 0.97, leave: 0.05 };
const PREVIEWS = [
  { id: "first", act: "enter", at: 0.95, label: "" },
  { id: "second", act: "stack", at: 0.5, label: "" },
  { id: "stacked", act: "stack", at: 0.97, label: "" }
];
const holdAt = (k) => (k + 0.3) / ITEMS;
const TINTS = ["#f0d97a", "#c8e86a", "#f27a86", "#7aa8f0"];
const rgbOf = (value, fallback) => {
  const t = String(value ?? "").trim();
  let m = /^#([0-9a-f]{6})$/i.exec(t);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  m = /^#([0-9a-f]{3})$/i.exec(t);
  if (m) return [...m[1]].map((c) => parseInt(c + c, 16));
  return fallback ? rgbOf(fallback) : [136, 136, 136];
};
const toLinear = (c) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
const toByte = (c) => Math.round(clamp(c <= 31308e-7 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055) * 255);
function toLab(rgb) {
  const [r, g, b] = rgb.map(toLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function fromLab([L, A, B]) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  return [toByte(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), toByte(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), toByte(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s)];
}
function palette(style) {
  const labs = TINTS.map((fallback, i) => toLab(rgbOf(style?.[`tint${i + 1}`], fallback)));
  return (c) => {
    const x = clamp(c, 0, ITEMS), i = Math.min(ITEMS - 1, Math.floor(x)), f = x - i;
    const lab = labs[i].map((v, j) => v + (labs[i + 1][j] - v) * f);
    const [r, g, b] = fromLab(lab).map((v) => Math.round(0.6 * v + 0.4 * 255));
    return `rgb(${r}, ${g}, ${b})`;
  };
}
const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
const css = `
:host{--fb:${SANS}}
.root{--hair:color-mix(in srgb,var(--ink,#141416) 10%,var(--paper,#ffffff));--soft:color-mix(in srgb,var(--ink,#141416) 45%,var(--paper,#ffffff));
  --cap:color-mix(in srgb,var(--ink,#141416) 60%,var(--paper,#ffffff));font-family:var(--fb);font-weight:400;color:var(--ink,#141416)}
.track{position:relative;block-size:calc(var(--span,4)*100vh);block-size:calc(var(--span,4)*100svh);background:var(--paper,#ffffff)}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;isolation:isolate;
  background:var(--paper,#ffffff);color:var(--ink,#141416)}
.band-box{position:absolute;z-index:4;inset-inline:0;inset-block-start:0;block-size:var(--bh,90px);pointer-events:none}
.band{position:absolute;inset:0;transform-origin:50% 0;background:linear-gradient(90deg,var(--ba,#f6e8af),var(--bb,#def1a6));will-change:transform}
.deck{position:absolute;z-index:1;inset-inline:0;inset-block:var(--bh,90px) 0}
.card{position:absolute;inset-inline:0;inset-block-end:0;overflow:hidden;overflow:clip;background:var(--paper,#ffffff);
  border-block-start:1px solid var(--hair);will-change:transform}
.card-1{z-index:1;inset-block-start:0;border-block-start-color:transparent}
.card-2{z-index:2;inset-block-start:var(--rh,45px)}
.card-3{z-index:3;inset-block-start:calc(2*var(--rh,45px))}
.head{position:absolute;z-index:2;inset-block-start:0;inset-inline-start:0;inline-size:var(--hw,48%);block-size:var(--rh,45px);margin:0;font:inherit}
.row{display:flex;align-items:center;inline-size:100%;block-size:100%;margin:0;padding:0 var(--rp,29px) 0 var(--nx,29px);border:0;border-radius:0;
  background:none;color:inherit;font:inherit;text-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent}
.root .row:focus-visible{outline:2px solid var(--ink,#141416);outline-offset:-3px}
.num{flex:none;inline-size:var(--nw,72px);font-size:13px;line-height:1.3;letter-spacing:.02em;color:var(--soft);font-variant-numeric:tabular-nums}
.name{min-inline-size:0;font-size:var(--fs,22px);line-height:1.3;font-weight:500;letter-spacing:-.012em;overflow-wrap:anywhere}
.row:hover .name{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.2em}
.chip{position:absolute;z-index:2;inset-inline-end:var(--cx,29px);inset-block-start:calc(var(--rh,45px)/2 - 4px);inline-size:28px;block-size:8px;border-radius:4px;pointer-events:none}
.chip-1{background:linear-gradient(90deg,var(--tint1,#f0d97a),var(--tint2,#c8e86a))}
.chip-2{background:linear-gradient(90deg,var(--tint2,#c8e86a),var(--tint3,#f27a86))}
.chip-3{background:linear-gradient(90deg,var(--tint3,#f27a86),var(--tint4,#7aa8f0))}
.body{position:absolute;inset:0;will-change:opacity,transform}
.desc{position:absolute;margin:0;inset-inline-start:var(--dx,720px);inset-block-start:var(--dy,8px);inline-size:var(--dw,432px);min-block-size:calc(var(--fs,22px)*1.3);
  font-size:var(--fs,22px);line-height:1.3;letter-spacing:-.006em;overflow-wrap:anywhere}
.more{color:var(--soft);text-decoration:none;white-space:nowrap}
a.more{cursor:pointer}
a.more:hover .label{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.2em}
.arr{display:inline-block;inline-size:.62em;block-size:.62em;margin-inline-end:.32em;vertical-align:.02em;fill:none;stroke:currentColor;stroke-width:1.5;transition:transform .25s cubic-bezier(.3,.7,.2,1)}
a.more:hover .arr,a.more:focus-visible .arr{transform:translateX(2px)}
.work{position:absolute;margin:0;inset-inline-start:var(--dx,720px);inset-block-start:var(--fy,135px);inline-size:var(--fw,374px)}
.cap{display:flex;align-items:baseline;gap:12px;margin:0 0 8px;font-size:var(--cs,10px);line-height:1.35;letter-spacing:.02em;color:var(--cap)}
.caption{flex:1 1 auto;min-inline-size:0;overflow-wrap:anywhere}
.tags{flex:0 1 auto;max-inline-size:50%;margin-inline-start:auto;text-align:end;overflow-wrap:anywhere}
.pic{inline-size:100%;aspect-ratio:16/10;background:var(--hair)}
.pic>img,.pic>video{will-change:transform}
.is-reduced .arr{transition:none}

.is-still .track{block-size:auto}
.is-still .stage{position:relative;block-size:auto;overflow:visible;isolation:auto;padding-block-start:var(--top,40px)}
.is-still .band-box{position:relative;z-index:auto}
.is-still .band{transform:none;will-change:auto;background:linear-gradient(90deg,
  color-mix(in srgb,var(--tint1,#f0d97a) 60%,#ffffff) 0%,color-mix(in srgb,var(--tint2,#c8e86a) 60%,#ffffff) 33.34%,
  color-mix(in srgb,var(--tint3,#f27a86) 60%,#ffffff) 66.67%,color-mix(in srgb,var(--tint4,#7aa8f0) 60%,#ffffff) 100%)}
.is-still .deck{position:relative;inset:auto;z-index:auto}
.s-card{display:grid;grid-template-columns:var(--hw,720px) var(--dw,432px) minmax(0,1fr);align-items:start;padding-block:var(--cpt,28px) var(--cpb,80px);
  border-block-start:1px solid var(--hair);background:var(--paper,#ffffff)}
.s-card:first-child{border-block-start-color:transparent}
.s-head{grid-column:1;grid-row:1;display:flex;align-items:baseline;min-inline-size:0;margin:0;padding-inline:var(--nx,29px);font:inherit}
.s-body{grid-column:2;grid-row:1;min-inline-size:0}
.s-desc{margin:0;min-block-size:calc(var(--fs,22px)*1.3);font-size:var(--fs,22px);line-height:1.3;letter-spacing:-.006em;overflow-wrap:anywhere}
.s-work{margin:var(--fgap,36px) 0 0;inline-size:var(--fw,374px)}
.s-card .chip{position:static;grid-column:3;grid-row:1;justify-self:end;margin:calc(var(--fs,22px)*.65 - 4px) var(--cx,29px) 0 0}
.is-narrow .s-card{grid-template-columns:minmax(0,1fr) auto}
.is-narrow .s-body{grid-column:1/-1;grid-row:2;padding-inline:var(--nx,20px);margin-block-start:12px}
.is-narrow .s-card .chip{grid-column:2}
`;
function arrow() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg"), path = document.createElementNS(ns, "path");
  svg.setAttribute("viewBox", "0 0 12 12");
  svg.setAttribute("class", "arr");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  path.setAttribute("d", "M1 6h10M6.5 1.5 11 6l-4.5 4.5");
  svg.append(path);
  return svg;
}
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, slot, href } = context;
  const glide = clamp(num(motion.glideMs, 80), 0, 200);
  const str = (path) => String(readAt(config, path) ?? "").trim();
  const has = (path) => Boolean(str(path));
  const acts = timeline(motion), act = Object.fromEntries(acts.map((a) => [a.id, a]));
  const still = reduced || viewH() < SHORT;
  const colorAt = palette(config.style);
  const fontName = String(config.font?.body ?? "").trim().replace(/["\\;{}<>]/g, "");
  host.style.setProperty("--fb", fontName ? `"${fontName}", var(--site-font-body, ${SANS})` : `var(--site-font-body, ${SANS})`);
  scope.add(() => {
    host.style.removeProperty("--fb");
    delete host.dataset.mode;
    delete host.dataset.act;
    delete host.dataset.current;
  });
  root.classList.toggle("is-reduced", Boolean(reduced));
  const number = (k) => {
    const el = make("span", "num", String(k + 1));
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const chip = (k) => {
    const el = make("span", `chip chip-${k + 1}`);
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const descOf = (base, className) => {
    const p = make("p", className);
    let more = null;
    if (has(`${base}.text`)) p.append(text("span", "text", `${base}.text`));
    if (has(`${base}.label`)) {
      const link = href(`${base}.link`);
      more = make(link ? "a" : "span", "more");
      if (link) more.setAttribute("href", link);
      more.append(arrow(), text("span", "label", `${base}.label`));
      if (p.childNodes.length) p.append(" ");
      p.append(more);
    }
    return { p, more };
  };
  const workOf = (base, className) => {
    const fig = make("figure", className);
    let cap = null;
    if (has(`${base}.caption`) || has(`${base}.tags`)) {
      cap = make("figcaption", "cap");
      if (has(`${base}.caption`)) cap.append(text("span", "caption", `${base}.caption`));
      if (has(`${base}.tags`)) cap.append(text("span", "tags", `${base}.tags`));
      fig.append(cap);
    }
    const pic = slot(`${base}.media`, { className: "pic" });
    fig.append(pic);
    return { fig, cap, pic, img: pic.querySelector("img,video") };
  };
  const track = make("section", "track"), stage = make("div", "stage");
  const bandBox = make("div", "band-box"), band = make("div", "band");
  bandBox.setAttribute("aria-hidden", "true");
  bandBox.append(band);
  const deck = make("div", "deck");
  deck.dataset.actBlock = "stack";
  const set = (name, value) => stage.style.setProperty(name, value);
  if (still) {
    root.classList.add("is-still");
    host.dataset.mode = "still";
    const cards2 = Array.from({ length: ITEMS }, (_, k) => {
      const base = `divisions.${k}`;
      const card = make("article", `s-card s-card-${k + 1}`);
      const head = make("h3", "s-head");
      head.append(number(k), text("span", "name", `${base}.name`));
      const body = make("div", "s-body");
      const { p } = descOf(base, "s-desc");
      const { fig } = workOf(base, "s-work");
      body.append(p, fig);
      card.append(head, body, chip(k));
      deck.append(card);
      return { card, desc: p };
    });
    cards2[0].desc.dataset.actBlock = "enter";
    cards2[ITEMS - 1].card.dataset.actBlock = "leave";
    stage.append(bandBox, deck);
    track.append(stage);
    root.append(track);
    const place = () => {
      const W2 = root.clientWidth || 1, V2 = viewH(), narrow2 = W2 < NARROW;
      root.classList.toggle("is-narrow", narrow2);
      const pad = narrow2 ? Math.max(16, 0.05 * W2) : 0.02 * W2;
      set("--fs", px(narrow2 ? clamp(0.045 * W2, 16, 20) : clamp(0.016 * W2, 15, 22)));
      set("--nx", px(pad));
      set("--cx", px(pad));
      set("--nw", px(narrow2 ? 34 : 0.05 * W2));
      set("--hw", px(0.5 * W2));
      set("--dw", px(0.3 * W2));
      set("--fw", narrow2 ? "100%" : px(0.26 * W2));
      set("--cs", px(clamp(68e-4 * W2, 10, 12)));
      set("--bh", px(clamp((narrow2 ? 0.06 : 0.1) * V2, 28, 108)));
      set("--top", px(clamp(0.05 * V2, 24, 56)));
      set("--cpt", px(clamp(0.03 * V2, 18, 32)));
      set("--cpb", px(clamp(0.09 * V2, 40, 96)));
      set("--fgap", px(clamp(0.04 * V2, 20, 44)));
    };
    place();
    const sizes2 = new ResizeObserver(() => place());
    sizes2.observe(root);
    scope.observe(sizes2);
    if (!reduced) scope.listen(window, "resize", () => {
      if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
    });
    const blockOf = { enter: cards2[0].desc, stack: deck, leave: cards2[ITEMS - 1].card };
    const previewNode = { first: cards2[0].desc, second: cards2[1].card, stacked: cards2[ITEMS - 1].card };
    const topOf = (node) => node.getBoundingClientRect().top + window.scrollY;
    const blockTop = (node) => Math.max(0, topOf(node) - viewH() * 0.1);
    return {
      refresh: place,
      reveal(path) {
        const m = /^divisions\.(\d+)\./.exec(path);
        const card = m && cards2[+m[1]] ? cards2[+m[1]].card : deck;
        window.scrollTo({ top: blockTop(card), behavior: "instant" });
      },
      locate(id) {
        const node = previewNode[id] || blockOf[id];
        return node ? Math.min(blockTop(node), maxScroll()) : null;
      },
      setQuality(quality) {
        if (quality !== "static" && host.reduced === true) host.reduced = null;
      }
    };
  }
  const cards = Array.from({ length: ITEMS }, (_, k) => {
    const base = `divisions.${k}`;
    const card = make("article", `card card-${k + 1}`);
    const head = make("h3", "head");
    const row = make("button", `row row-${k + 1}`);
    row.type = "button";
    row.append(number(k), text("span", "name", `${base}.name`));
    head.append(row);
    const body = make("div", "body");
    const { p, more } = descOf(base, "desc");
    const work = workOf(base, "work");
    body.append(p, work.fig);
    card.append(head, body, chip(k));
    deck.append(card);
    return { k, card, row, body, desc: p, more, ...work };
  });
  cards[0].desc.dataset.actBlock = "enter";
  bandBox.dataset.actBlock = "leave";
  stage.append(deck, bandBox);
  track.append(stage);
  root.append(track);
  track.style.setProperty("--span", String(act.leave.start));
  const written = /* @__PURE__ */ new Map();
  const put = (node, prop, value) => {
    let store = written.get(node);
    if (!store) {
      store = {};
      written.set(node, store);
    }
    if (store[prop] === value) return;
    store[prop] = value;
    if (prop.startsWith("--")) node.style.setProperty(prop, value);
    else node.style[prop] = value;
  };
  let W = 0, H = 0, V = 0, narrow = false, lite = false, deckH = 0, rowH = 0, lift = 0;
  const measure = () => {
    W = stage.clientWidth || root.clientWidth || 1;
    H = stage.clientHeight || viewH();
    V = viewH();
    narrow = root.clientWidth < NARROW;
    root.classList.toggle("is-narrow", narrow);
    host.dataset.mode = narrow ? "narrow" : "pinned";
    written.clear();
    const fs = narrow ? clamp(0.045 * W, 16, 20) : clamp(0.016 * W, 15, 22);
    const pad = narrow ? Math.max(16, 0.05 * W) : 0.02 * W;
    const bandH = (narrow ? 0.06 : 0.1) * H;
    rowH = Math.max((narrow ? 0.06 : 0.05) * H, fs * 1.3 + 10);
    deckH = H - bandH;
    lift = (narrow ? 0.012 : 0.02) * H;
    set("--bh", px(bandH));
    set("--rh", px(rowH));
    set("--fs", px(fs));
    set("--nx", px(pad));
    set("--cx", px(pad));
    set("--rp", px(narrow ? pad + 40 : pad));
    set("--nw", px(narrow ? 34 : 0.05 * W));
    set("--hw", narrow ? "100%" : px(0.48 * W));
    set("--cs", px(clamp(68e-4 * W, 10, 12)));
    const dx = narrow ? pad : 0.5 * W, dw = narrow ? W - 2 * pad : 0.3 * W;
    const dy = narrow ? rowH + Math.max(4, 6e-3 * H) : (rowH - fs * 1.3) / 2;
    set("--dx", px(dx));
    set("--dw", px(dw));
    set("--dy", px(dy));
    let fw = narrow ? W - 2 * pad : 0.26 * W;
    set("--fw", px(fw));
    const descMax = Math.max(...cards.map((c) => c.desc.offsetHeight));
    const fy = narrow ? dy + descMax + Math.max(14, 0.022 * H) : Math.max(0.15 * H, dy + descMax + 0.035 * H);
    set("--fy", px(fy));
    const capH = Math.max(0, ...cards.map((c) => c.cap ? c.cap.offsetHeight + 8 : 0));
    const room = H - (bandH + (ITEMS - 1) * rowH + fy + capH) - Math.max(16, 0.04 * H);
    if (room * 1.6 < fw) {
      fw = Math.max(narrow ? 0.5 * W : 0.16 * W, room * 1.6);
      set("--fw", px(fw));
    }
    written.clear();
  };
  const within = (x, id) => segment(x, act[id].start, act[id].end);
  const actAt = (x) => {
    for (const a of acts) if (x < a.end - 4e-3) return a.id;
    return acts[acts.length - 1].id;
  };
  let current = -1, lastQ = 0;
  const riseOf = (k, q) => k === 0 ? 1 : segment(q - (k - 1), HOLD, 1);
  const coverOf = (k, q) => k >= ITEMS - 1 ? 0 : segment(q - k, HOLD, 1);
  const render = (s2) => {
    host.dataset.act = actAt(s2);
    const q = within(s2, "stack") * ITEMS;
    lastQ = q;
    const grow = outCubic(segment(s2, 0.1, 1));
    put(band, "transform", grow >= 0.9999 ? "none" : `scaleY(${grow.toFixed(4)})`);
    const c = lite ? Math.min(ITEMS, Math.floor(q + 0.2)) : q;
    put(band, "--ba", colorAt(c));
    put(band, "--bb", colorAt(Math.min(ITEMS, c + 1)));
    for (const card of cards) {
      const { k } = card;
      if (k > 0) {
        const off = (deckH - k * rowH) * (1 - inOutQuad(riseOf(k, q)));
        put(card.card, "transform", off < 0.05 ? "none" : `translate3d(0,${px(off)},0)`);
      }
      if (k < ITEMS - 1) {
        const t = coverOf(k, q);
        const o = t <= 0.75 ? 1 - 0.8 * inOutSine(t / 0.75) : 0.2 * (1 - segment(t, 0.8, 1));
        put(card.body, "opacity", fix(o));
        put(card.body, "pointerEvents", o < 0.5 ? "none" : "");
        const up = lift * inOutSine(t);
        put(card.body, "transform", up < 0.05 ? "none" : `translate3d(0,${px(-up)},0)`);
      }
      if (card.img) {
        const z = lite ? 1 : 1 + ZOOM * (1 - inOutSine(segment(q - k, 0, HOLD)));
        put(card.img, "transform", z <= 1.0001 ? "none" : `scale(${z.toFixed(4)})`);
      }
    }
    const now = clamp(Math.floor(q + 0.2), 0, ITEMS - 1);
    if (now !== current) {
      cards[current]?.row.removeAttribute("aria-current");
      cards[now].row.setAttribute("aria-current", "true");
      current = now;
      host.dataset.current = String(now);
    }
  };
  const read = () => clamp((V - track.getBoundingClientRect().top) / Math.max(1, H), 0, act.leave.end + 0.1);
  let s = 0, target = 0, chase = null, primed = false, visible = true;
  const halt = () => {
    chase?.();
    chase = null;
  };
  const snap = () => {
    halt();
    target = read();
    s = target;
    primed = true;
    render(s);
  };
  const onScroll = () => {
    target = read();
    if (!visible) {
      halt();
      s = target;
      return;
    }
    if (!primed || glide <= 0 || Math.abs(target - s) > 1.2) {
      halt();
      primed = true;
      s = target;
      render(s);
      sample();
      return;
    }
    if (chase) return;
    chase = scope.loop((_, delta) => {
      s = approach(s, target, delta, glide);
      if (Math.abs(s - target) < 5e-4) {
        s = target;
        halt();
      }
      render(s);
    });
    sample();
  };
  let sampled = false;
  const setLite = (on) => {
    lite = on;
    root.classList.toggle("is-lite", on);
    written.clear();
    if (primed) render(s);
  };
  const sample = () => {
    if (sampled || s < act.stack.start || s > act.leave.start) return;
    sampled = true;
    let sum = 0, frames = 0, began = 0;
    const stop = scope.loop((time, delta) => {
      if (!began) {
        began = time;
        return;
      }
      sum += delta;
      frames++;
      if (time - began > 1500) {
        stop();
        if (frames && sum / frames > LITE_MS) setLite(true);
      }
    });
  };
  measure();
  passProgress(scope, track, onScroll, { smooth: 0 });
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) snap();
    }
  }, { rootMargin: "25% 0px" });
  seen.observe(track);
  scope.observe(seen);
  const relayout = () => {
    measure();
    snap();
  };
  let known = `${root.clientWidth}x${viewH()}`;
  const check = () => {
    const now = `${root.clientWidth}x${viewH()}`;
    if (now === known) return;
    known = now;
    if (viewH() < SHORT) {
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
  snap();
  const scrollFor = (at) => track.getBoundingClientRect().top + window.scrollY - V + at * H;
  const inAct = (name, at) => act[name].start + at * (act[name].end - act[name].start);
  const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
  const locate = (id) => {
    const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
    if (!act[name] || at === void 0) return null;
    return Math.min(Math.max(0, scrollFor(inAct(name, at))), maxScroll());
  };
  const goTo = (at, smooth = false) => {
    window.scrollTo({ top: Math.max(0, scrollFor(at)), behavior: smooth ? "smooth" : "instant" });
    if (!smooth) snap();
  };
  const holdS = (k) => inAct("stack", holdAt(k));
  const inside = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.top >= 0 && r.bottom <= viewH() && r.left >= 0 && r.right <= root.clientWidth + 1;
  };
  const usable = (card, el) => {
    if (!inside(el) || riseOf(card.k, lastQ) < 0.999) return false;
    return el === card.row || coverOf(card.k, lastQ) <= 0;
  };
  for (const card of cards) {
    scope.listen(card.row, "click", () => goTo(holdS(card.k), true));
    for (const el of [card.row, card.more]) {
      if (el?.localName === "a" || el === card.row) scope.listen(el, "focus", () => scope.frame(() => {
        if (!usable(card, el)) goTo(holdS(card.k));
      }));
    }
  }
  scope.listen(deck, "keydown", (event) => {
    const at = cards.findIndex(({ row }) => row === root.getRootNode().activeElement);
    if (at < 0) return;
    const next = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: ITEMS - 1 }[event.key];
    if (next === void 0) return;
    event.preventDefault();
    cards[clamp(next, 0, ITEMS - 1)].row.focus();
  });
  return {
    refresh() {
      known = `${root.clientWidth}x${viewH()}`;
      relayout();
    },
    reveal(path) {
      const m = /^divisions\.(\d+)\./.exec(path);
      goTo(holdS(m && +m[1] < ITEMS ? +m[1] : 0));
    },
    locate,
    setQuality(quality) {
      if (quality === "static") {
        host.reduced = true;
        return;
      }
      setLite(quality === "simplified");
    }
  };
}
export {
  ACT_FOCUS,
  ITEMS,
  PREVIEWS,
  css,
  holdAt,
  setup,
  timeline
};
