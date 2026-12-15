import { clamp } from "./runtime/ease.js";
import { artHtml, artOf } from "./art.js";
const MIN_CARDS = 2, MAX_CARDS = 8, DEFAULT_CARDS = 4, SLOTS = 4;
const SPANS = [["head", 0.14, 0.39], ["cards", 0.39, 1.11]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.35, cards: 0.3 };
const PREVIEW_POINTS = { shelf: ["cards", 0.1], pulling: ["cards", 0.08], fanned: ["cards", 0.12] };
const LITE_PX = 16, IN_STEP = 70, IN_MS = 480, IN_PX = 12, LEAVE_GRACE = 90, PICK_MS = 600;
const JUMP = 0.3, POLL = 150, STALL = 100, SHOW_HEAD = 0.2;
const EASE = "cubic-bezier(.2,.7,.2,1)";
const TAB_EXT = 10;
const PULL_P = 0.33;
const FROM = 1, TO = 0.5, MIN_SPAN = 0.25, GUARD = 24, INTRO_MS = 1300, BLEND_MS = 300, LEAVE_HOLD = 0.25;
const sub = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
const outQ = (s) => 1 - (1 - s) * (1 - s);
const smooth = (s) => s * s * (3 - 2 * s);
const DEF = {
  paper: "#f5efe3",
  ink: "#221f1b",
  muted: "#5e574c",
  line: "#d8cdb9",
  card1: "#e9b54d",
  card2: "#9dbfa4",
  card3: "#e49a7c",
  card4: "#a9bcdd",
  stage: "#fbf7ee",
  accent: "#b0402b",
  draw1: "#c4623b",
  draw2: "#3e5a47",
  draw3: "#ecc76c",
  draw4: "#7a5939",
  draw5: "#f6efe1",
  base: "#f7f4ee",
  text: "#1f2024",
  subtle: "#5d5b60",
  rule: "#dcd7cd",
  highlight: "#c0612e",
  surface: "#fffdf8"
};
const rgbOf = (value) => {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
  if (!m) return null;
  const hex = m[1].length === 3 ? m[1].replace(/./g, (ch) => ch + ch) : m[1];
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
};
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const mixRgb = (a, b, p) => a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
const hexOf = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
const WHITE = [255, 255, 255], BLACK = [0, 0, 0];
const away = (bg) => contrast(WHITE, bg) >= contrast(BLACK, bg) ? WHITE : BLACK;
const best = (bg, list) => list.reduce((a, b) => contrast(b, bg) > contrast(a, bg) ? b : a);
const lift = (colour, bg, min) => {
  if (contrast(colour, bg) >= min) return colour;
  const end = away(bg);
  if (contrast(end, bg) < min) return end;
  let lo = 0, hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (contrast(mixRgb(end, colour, mid), bg) >= min) hi = mid;
    else lo = mid;
  }
  return mixRgb(end, colour, hi);
};
const pushTo = (card, toward, fg, min) => {
  if (contrast(fg, card) >= min) return card;
  if (contrast(fg, toward) < min) return toward;
  let lo = 0, hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (contrast(fg, mixRgb(toward, card, mid)) >= min) hi = mid;
    else lo = mid;
  }
  return mixRgb(toward, card, hi);
};
const hueTurn = (rgb, deg) => {
  const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  h = (h + deg + 360) % 360;
  const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
  const [a, bb, c3] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
  return [a, bb, c3].map((v) => (v + m) * 255);
};
const desat = (rgb, p) => {
  const g = (rgb[0] + rgb[1] + rgb[2]) / 3;
  return mixRgb([g, g, g], rgb, p);
};
const deriveCards = (acc, pg, p) => [acc, desat(hueTurn(acc, 120), 0.35), hueTurn(acc, 30), desat(hueTurn(acc, -120), 0.3)].map((c) => mixRgb(c, pg, p));
const deriveDraws = (acc, tx, pg) => [acc, mixRgb(tx, acc, 0.65), mixRgb(hueTurn(acc, 45), pg, 0.65), mixRgb(tx, acc, 0.45), mixRgb(WHITE, pg, 0.6)];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const apart = (list, min) => list.filter((c, i) => list.some((o, j) => j !== i && dist(c, o) < min)).length;
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, cards, st, acc, dr;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    mu = mixRgb(tx, pg, 0.4);
    ln = mixRgb(tx, pg, 0.18);
    acc = get("highlight");
    if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
    cards = deriveCards(acc, pg, 0.5);
    st = luminance(pg) > 0.18 ? mixRgb(WHITE, pg, 0.5) : mixRgb(tx, pg, 0.06);
    dr = deriveDraws(acc, tx, pg);
  } else {
    pg = get("paper");
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
    mu = get("muted");
    ln = get("line");
    if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.18);
    acc = get("accent");
    if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
    cards = [1, 2, 3, 4].map((i) => get(`card${i}`));
    if (apart(cards, 28) >= 3 || cards.filter((c) => dist(c, pg) < 20).length >= 3) {
      const seed = contrast(cards[0], pg) >= 1.3 ? cards[0] : lift(cards[0], pg, 1.6);
      cards = deriveCards(seed, pg, 0.75);
    }
    st = get("stage");
    dr = [1, 2, 3, 4, 5].map((i) => get(`draw${i}`));
    if (apart(dr, 28) >= 3) dr = deriveDraws(contrast(dr[0], st) >= 1.6 ? dr[0] : lift(dr[0], st, 2.2), tx, pg);
  }
  mu = lift(mu, pg, 4.5);
  if (palette === "theme") cards = cards.map((c) => pushTo(c, pg, tx, 4.5));
  const hl = luminance(st) > 0.4 ? mixRgb(WHITE, st, 0.6) : mixRgb(WHITE, st, 0.25);
  const sh = mixRgb(tx, pg, 0.25);
  const fr = contrast(acc, pg) >= 3 ? acc : tx;
  const out = { pg, tx, mu, ln, st, ac: acc, hl, sh, fr };
  cards.forEach((c, i) => {
    const on = contrast(tx, c) >= 4.5 ? tx : lift(best(c, [tx, pg]), c, 4.5);
    out[`m${i + 1}`] = c;
    out[`o${i + 1}`] = on;
    out[`k${i + 1}`] = mixRgb(tx, c, 0.08);
  });
  dr.forEach((d, i) => {
    out[`d${i + 1}`] = d;
  });
  return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const FILL_CSS = [1, 2, 3, 4, 5].map((i) => `.f${i}{fill:var(--k-d${i})}`).join("") + ".fh{fill:var(--k-hl)}.fl{fill:var(--k-ln)}";
const CARD_CSS = [1, 2, 3, 4].map((i) => `.c${i}{--cn:var(--k-m${i});--on:var(--k-o${i});--dk:var(--k-k${i})}`).join("");
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px);overflow-x:clip;
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line);
  outline-color:var(--card1);caret-color:var(--card2);text-decoration-color:var(--card3)}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-fr);outline-offset:3px}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1240px;margin:0 auto;border:0 solid var(--card4);border-left-color:var(--stage);border-right-color:var(--accent);border-bottom-color:var(--draw1);
  outline-color:var(--draw2);caret-color:var(--draw3);text-decoration-color:var(--draw4)}

.head{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px 48px;
  border:0 solid var(--draw5);border-left-color:var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle);
  outline-color:var(--rule);caret-color:var(--highlight);text-decoration-color:var(--surface)}
.hl{flex:1 1 520px;max-inline-size:820px;min-inline-size:0}
.hr{flex:none;max-inline-size:100%}
.eb{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.heading{margin:0;font:400 clamp(40px,4.8cqi,72px)/1.02 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:16px 0 0;max-inline-size:520px;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cta{display:inline-flex;align-items:center;gap:8px;padding:6px 0;font:600 15px/1.3 ${BODY};color:var(--k-tx);text-decoration:none;max-inline-size:100%}
.ctt{border-bottom:1.5px solid var(--k-ac);padding-bottom:2px;overflow-wrap:anywhere;min-inline-size:0;transition:border-color 160ms ease}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform 160ms ease}
a.cta:hover .ctt{border-bottom-color:var(--k-tx)}
a.cta:hover svg{transform:translateX(4px)}
.narrow .head{flex-direction:column;align-items:flex-start;gap:18px}
.narrow .hl{flex:none;inline-size:100%}
.narrow .heading{font-size:34px;line-height:1.06}
.narrow .intro{font-size:16px}

.cards{position:relative;margin-top:calc(56px * var(--k-d))}
.grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;row-gap:calc(64px * var(--k-d))}
.narrow .grid{column-gap:12px;row-gap:calc(40px * var(--k-d))}
${CARD_CSS}
.card{position:relative;min-inline-size:0;display:flex;flex-direction:column;transform-origin:50% 100%;
  transform:translate(var(--lx,0px),calc(var(--ly,0px) + var(--py,0px))) rotate(var(--rot,0deg));transition:transform 500ms cubic-bezier(.2,.8,.2,1)}
.tw{position:relative;flex:none;block-size:54px;margin-bottom:-1px}
.tab{position:absolute;left:var(--tl,0px);bottom:-${TAB_EXT}px;inline-size:max-content;min-inline-size:96px;max-inline-size:72%;
  padding:10px 18px ${10 + TAB_EXT}px;border-radius:var(--k-r) var(--k-r) 0 0;background-color:var(--cn);transition:transform 500ms cubic-bezier(.2,.8,.2,1)}
.tn{margin:0;font:400 20px/24px ${DISPLAY};color:var(--on);overflow-wrap:anywhere;text-wrap:balance}
.nl{color:inherit;text-decoration:none}
a.nl{padding-block:2px}
a.nl::after{content:"";position:absolute;inset:0}
.nl:focus-visible{outline-offset:4px;border-radius:2px}
.bw{position:relative;flex:1 1 auto;display:flex;min-block-size:0}
.body{position:relative;flex:1 1 auto;display:flex;flex-direction:column;min-inline-size:0;padding:12px 12px 16px;border-radius:var(--k-r);background-color:var(--cn);
  transition:box-shadow 360ms ease}
.tl0 .body{border-top-left-radius:0}
.tr0 .body{border-top-right-radius:0}
.lk .body{cursor:pointer}
.win{order:0;position:relative;flex:none;overflow:hidden;block-size:var(--wh,300px);border-radius:var(--k-r2);background-color:var(--k-st)}
.win>.ph{position:absolute;inset:0;inline-size:100%;block-size:100%}
.aw{position:absolute;inset:0;pointer-events:none}
.desk{position:absolute;left:0;right:0;bottom:0;block-size:33.4%;background-color:var(--dk);border-top:1px solid var(--k-ln)}
.art{position:absolute;left:0;top:14%;inline-size:100%;block-size:58%;overflow:visible}
.obj{transform-box:view-box}
.sd{transform-box:fill-box;transform-origin:50% 50%}
${FILL_CSS}
.hs{fill:none;stroke:var(--k-hl);stroke-width:1.4;stroke-linecap:round}
.s3{fill:none;stroke:var(--k-d3);stroke-width:3;stroke-linecap:round}
.s4{fill:none;stroke:var(--k-d4);stroke-width:3.2;stroke-linecap:round}
.bl{order:1;margin:14px 0 0;font:400 15.5px/1.45 ${BODY};color:var(--on);overflow-wrap:anywhere}
.meta{order:2;display:flex;align-items:center;justify-content:space-between;gap:8px 12px;margin-top:auto;padding-top:14px;min-inline-size:0}
.ct{display:flex;align-items:center;gap:8px;min-inline-size:0;font:500 12px/1.3 ${MONO};color:var(--on);overflow-wrap:anywhere}
.dot{flex:none;display:block;inline-size:6px;block-size:6px;border-radius:50%;background-color:var(--on)}
.go{display:flex;align-items:center;gap:10px;margin-left:auto;min-inline-size:0}
.lt{position:relative;font:600 14px/1.2 ${BODY};color:var(--on);overflow-wrap:anywhere;min-inline-size:0}
.lt::after{content:"";position:absolute;left:0;right:0;bottom:-3px;block-size:1.5px;background-color:var(--on);transform:scaleX(0);transform-origin:0 50%;transition:transform 320ms cubic-bezier(.3,.7,.3,1)}
.arc{flex:none;display:grid;place-items:center;inline-size:30px;block-size:30px;border-radius:50%;border:1.5px solid var(--on);color:var(--on);transition:background-color 220ms ease,color 220ms ease}
.arc svg{inline-size:13px;block-size:13px;transition:transform 320ms cubic-bezier(.2,.8,.2,1)}
.tpl{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.tpl>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.narrow .tab{max-inline-size:100%;min-inline-size:72px;padding:9px 12px ${9 + TAB_EXT}px}
.narrow .tn{font-size:16px;line-height:20px}
.narrow .body{padding:10px 10px 14px}
.narrow .bl{font-size:14px}
.narrow .meta{flex-direction:column;align-items:stretch;gap:10px}
.narrow .ct{font-size:11px}
.narrow .go{margin-left:0;justify-content:space-between}
.narrow .arc{inline-size:26px;block-size:26px}

.card.hov .arc{background-color:var(--on);color:var(--cn)}
.card.hov .arc svg{transform:translateX(4px)}
.card.hov .lt::after{transform:none}

.lifts .card.hov:not(.clip),.lifts .card.pick:not(.clip){--ly:-14px;transition-duration:360ms}
.lifts .card.hov:not(.clip) .tab,.lifts .card.pick:not(.clip) .tab{transform:translateY(-8px);transition-duration:360ms}
.lifts .card.hov:not(.clip) .body,.lifts .card.pick:not(.clip) .body{box-shadow:0 18px 28px -18px var(--k-sh)}
.lifts .card.fl:not(.clip){--rot:-1.6deg;--lx:-6px;transition-duration:420ms}
.lifts .card.fr:not(.clip){--rot:1.6deg;--lx:6px;transition-duration:420ms}
.card.down{--py:4px;transition-duration:80ms}
.still .card{transition:transform 50ms linear}
.still .arc,.still .arc svg,.still .lt::after,.still .ctt,.still .cta svg{transition:none}
.still .card.hov .arc svg{transform:none}

.rim{position:absolute;left:0;top:0;inline-size:100%;block-size:1px;background-color:var(--k-ln);transform-origin:0 50%;z-index:3;pointer-events:none}
.rim.gone{opacity:0}
.rim.off{display:none}
.card.clip .tw,.card.clip .bw{overflow:hidden}
.card.clip .tab,.card.clip .body{transition:none}
@media print{.card.clip .tw,.card.clip .bw{overflow:visible}.tab,.body,.aw,.ph>img,.obj,.sd,.arc{transform:none!important}.rim{display:none}}
.head.pend .ein{clip-path:inset(0 0 100% 0)}
`;
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const filled = (value) => String(value ?? "").trim().length > 0;
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
function rowSizes(units, max) {
  if (units <= max) return [units];
  const r = Math.ceil(units / max), base = Math.floor(units / r), extra = units % r;
  return Array.from({ length: r }, (_, i) => base + (i < extra ? 1 : 0));
}
function arrange(n, width, layout = "even", narrow = false) {
  const rows = [];
  if (narrow) {
    for (let i = 0; i < n; i += 2) rows.push(i + 1 < n ? [{ k: i, span: 6 }, { k: i + 1, span: 6 }] : [{ k: i, span: 12, full: true }]);
    return rows;
  }
  const max = width >= 1100 ? 4 : 3, big = layout === "feature" && n >= 2;
  let k = 0;
  for (const u of rowSizes(n + (big ? 1 : 0), max)) {
    const row = [];
    let left = u;
    while (left > 0 && k < n) {
      const w = big && k === 0 ? 2 : 1;
      row.push({ k, units: w, big: w === 2 });
      left -= w;
      k++;
    }
    for (const c of row) c.span = 12 / u * c.units;
    rows.push(row);
  }
  return rows;
}
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const layoutMode = motion.layout === "feature" ? "feature" : "even";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 10, 0, 20);
  const fanOn = motion.fan !== false && !lite, staggerOn = motion.stagger !== false;
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `dt${++uid}`;
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["lifts", !still]]) chapter.classList.toggle(cls, on);
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.style.setProperty("--k-d", String(density));
  chapter.style.setProperty("--k-r", `${radius}px`);
  chapter.style.setProperty("--k-r2", `${Math.max(radius - 4, 0)}px`);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const headIn = [];
  const hl = make("div", "hl");
  if (filled(config.eyebrow)) {
    const eb = ctx.text("p", "eb ein", "eyebrow");
    hl.append(eb);
    headIn.push(eb);
  }
  const heading = ctx.text("h2", "heading ein", "heading");
  heading.id = `${id}-h`;
  hl.append(heading);
  headIn.push(heading);
  if (filled(config.intro)) {
    const intro = ctx.text("p", "intro ein", "intro");
    hl.append(intro);
    headIn.push(intro);
  }
  head.append(hl);
  if (filled(config.cta?.text)) {
    const hr = make("div", "hr ein");
    const href = ctx.href("cta.link");
    const cta = make(href ? "a" : "span", "cta");
    if (href) cta.href = href;
    cta.append(ctx.text("span", "ctt", "cta.text"));
    cta.insertAdjacentHTML("beforeend", ARROW);
    hr.append(cta);
    head.append(hr);
    headIn.push(hr);
  }
  const box = make("div", "cards");
  box.dataset.actBlock = "cards";
  const grid = make("ul", "grid");
  const listName = String(config.heading ?? "").trim();
  if (listName) grid.setAttribute("aria-label", listName);
  box.append(grid);
  const list = (Array.isArray(config.categories) ? config.categories : []).slice(0, MAX_CARDS);
  const cards = list.map((entry, k) => {
    const base = `categories.${k}`;
    const n = k % 4 + 1;
    const li = make("li", `card c${n}`);
    li.dataset.k = String(k);
    const c = { k, li, row: 0, pos: 0 };
    const name = String(entry?.name ?? "").trim(), count = String(entry?.count ?? "").trim();
    const tw = make("div", "tw");
    const tab = make("div", "tab");
    const h3 = make("h3", "tn");
    const href = ctx.href(`${base}.link`);
    const nl = ctx.text(href ? "a" : "span", "nl", `${base}.name`);
    if (href) {
      nl.href = href;
      nl.setAttribute("aria-label", [name, count].filter(Boolean).join(", "));
      li.classList.add("lk");
    }
    h3.append(nl);
    tab.append(h3);
    tw.append(tab);
    const bw = make("div", "bw");
    const body = make("div", "body");
    const win = make("div", "win");
    const kind = artOf(entry?.art, k, name);
    let media;
    if (k < SLOTS) {
      media = ctx.slot(`${base}.media`, { className: "ph" });
      const img = media.querySelector("img");
      if (hasImg(entry?.media)) {
        c.photo = img;
        if (img && !filled(entry?.media?.alt)) img.alt = name;
      } else {
        media.insertAdjacentHTML("afterbegin", artHtml(kind));
        if (img) img.alt = "";
      }
    } else {
      media = make("div", "ph");
      media.innerHTML = artHtml(kind);
    }
    win.append(media);
    c.aw = media.querySelector(".aw");
    c.obj = media.querySelector(".obj");
    c.sd = media.querySelector(".sd");
    c.move = c.photo || c.aw;
    body.append(win);
    const meta = make("div", "meta");
    if (filled(count)) {
      const ct = make("span", "ct");
      ct.append(hidden(make("i", "dot")), ctx.text("span", "ctn", `${base}.count`));
      meta.append(ct);
    }
    const go = hidden(make("span", "go"));
    if (filled(entry?.linkText)) go.append(ctx.text("span", "lt", `${base}.linkText`));
    const arc = make("span", "arc");
    arc.innerHTML = ARROW;
    go.append(arc);
    meta.append(go);
    body.append(meta);
    if (filled(entry?.blurb)) body.append(ctx.text("p", "bl", `${base}.blurb`));
    const tpl = hidden(make("span", "tpl"));
    tpl.append(ctx.text("span", "", `${base}.art`));
    body.append(tpl);
    bw.append(body);
    li.append(tw, bw);
    if (href) scope.listen(body, "click", () => nl.click());
    grid.append(li);
    Object.assign(c, { tw, tab, bw, body, win, media, arc, nl });
    return c;
  });
  const rims = Array.from({ length: Math.ceil(MAX_CARDS / 2) }, () => {
    const r = hidden(make("i", "rim gone off"));
    box.append(r);
    return r;
  });
  wrap.append(head, box);
  const running = /* @__PURE__ */ new Set(), jobs = /* @__PURE__ */ new Set();
  let lastFrame = performance.now(), stopLoop = null;
  const busy = () => running.size > 0 || jobs.size > 0;
  function tick() {
    const now = performance.now();
    lastFrame = now;
    for (const job of [...jobs]) job.step(now);
    if (!busy()) {
      stopLoop?.();
      stopLoop = null;
    }
  }
  function startLoop() {
    lastFrame = performance.now();
    if (stopLoop) return;
    stopLoop = scope.loop(tick);
  }
  function animate(el, frames, duration, delay = 0, easing = EASE, fill = "backwards") {
    if (!el || typeof el.animate !== "function") return null;
    const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill });
    running.add(anim);
    scope.animation(anim);
    const end = () => running.delete(anim);
    anim.addEventListener("finish", end);
    anim.addEventListener("cancel", end);
    startLoop();
    return anim;
  }
  function finishAll() {
    for (const job of [...jobs]) job.finish();
    for (const anim of [...running]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
    }
    running.clear();
  }
  let rows = [];
  function layout() {
    const width = chapter.clientWidth;
    rows = arrange(cards.length, width, layoutMode, narrow).map((row) => row.map((slot) => ({ ...slot, c: cards[slot.k] })));
    rows.forEach((row, r) => row.forEach((slot, pos) => {
      const c = slot.c;
      c.li.style.gridColumn = `span ${slot.span}`;
      Object.assign(c, { row: r, pos, big: Boolean(slot.big), full: Boolean(slot.full) });
    }));
    for (const row of rows) {
      const n = row.length;
      let th = 0, wh = 0;
      for (const { c } of row) {
        const pos = c.pos;
        c.tab.style.setProperty("--tl", "0px");
        const tw = c.tab.offsetWidth, cw = c.li.offsetWidth;
        const left = staggerOn && n > 1 ? Math.round(pos / (n - 1) * Math.max(0, cw - tw)) : 0;
        c.tab.style.setProperty("--tl", `${left}px`);
        c.li.classList.toggle("tl0", left < 1);
        c.li.classList.toggle("tr0", left + tw >= cw - 1);
        th = Math.max(th, c.tab.offsetHeight - TAB_EXT);
        const aspect = c.big ? 8 / 5 : narrow ? c.full ? 4 / 3 : 4 / 5 : cw > 360 ? 4 / 3 : 4 / 5;
        wh = Math.max(wh, c.win.clientWidth / aspect);
      }
      for (const { c } of row) {
        c.tw.style.blockSize = `${th + TAB_EXT}px`;
        c.win.style.setProperty("--wh", `${Math.round(wh)}px`);
      }
    }
    rims.forEach((rim, r) => {
      const row = rows[r];
      rim.classList.toggle("off", !row);
      if (row) {
        const c = row[0].c;
        rim.style.top = `${c.li.offsetTop + c.bw.offsetTop}px`;
      }
    });
  }
  const STEP = narrow ? 0.04 : 0.03;
  let lanes = [];
  let boxDoc = 0, maxS = 0, vh = window.innerHeight || 1, paintedY = NaN;
  let hold = null;
  let freeze = false;
  let raf = 0, rafAsked = 0;
  const setT = (el, value) => {
    if (el && el._dt !== value) {
      el._dt = value;
      el.style.transform = value;
    }
  };
  function measure() {
    vh = window.innerHeight || 1;
    boxDoc = box.getBoundingClientRect().top + window.scrollY;
    maxS = Math.max(0, document.documentElement.scrollHeight - vh);
    lanes = rows.map((row, r) => {
      const first = row[0].c;
      for (const { c } of row) {
        c.th = c.tab.offsetHeight;
        c.bh = c.body.offsetHeight;
      }
      return { cards: row.map((s) => s.c), rim: rims[r], rimTop: first.li.offsetTop + first.bw.offsetTop, intro: lanes[r]?.intro || 0, key: "" };
    });
  }
  function recheck() {
    const h = window.innerHeight || 1, b = box.getBoundingClientRect().top + window.scrollY, m = Math.max(0, document.documentElement.scrollHeight - h);
    if (Math.abs(b - boxDoc) < 0.5 && Math.abs(m - maxS) < 0.5 && h === vh) return false;
    boxDoc = b;
    maxS = m;
    vh = h;
    return true;
  }
  function targetP(lane, y) {
    const doc = boxDoc + lane.rimTop, at = (doc - y) / vh;
    const end = Math.max(TO, (doc - maxS) / vh), start = Math.max(FROM, end + MIN_SPAN);
    return clamp((start - at) / (start - end), 0, 1);
  }
  function paintLane(lane, p, y, guard) {
    const done = p >= 1;
    if (lite) {
      lane.cards.forEach((c, i) => {
        const s = sub(p, 0.03 * i, 0.4 + 0.03 * i), v = done || s >= 1 ? "" : `translateY(${((1 - outQ(s)) * LITE_PX).toFixed(2)}px)`;
        setT(c.tab, v);
        setT(c.body, v);
      });
      return;
    }
    const rv = boxDoc + lane.rimTop - y;
    lane.cards.forEach((c, i) => {
      c.li.classList.toggle("clip", !done);
      if (done) {
        for (const el of [c.tab, c.body, c.move, c.obj, c.sd, c.arc]) setT(el, "");
        return;
      }
      const at = i * STEP;
      const ts = sub(p, 0.02 + at, 0.14 + at), th = c.th || 44;
      const tY = ts < 0.8 ? th + (-3 - th) * outQ(ts / 0.8) : -3 + 3 * ((ts - 0.8) / 0.2);
      setT(c.tab, ts >= 1 ? "" : `translateY(${tY.toFixed(2)}px)`);
      const bh = c.bh || 1;
      let pulled = outQ(sub(p, 0.06 + at, Math.min(1, 0.86 + at))) * bh;
      if (guard && rv < vh) pulled = Math.max(pulled, Math.min(bh, vh - rv + GUARD));
      const e = pulled / bh;
      setT(c.body, e >= 1 ? "" : `translateY(${(pulled - bh).toFixed(2)}px)`);
      setT(c.move, e >= 1 ? "" : `translateY(${(18 * (1 - e)).toFixed(2)}%)`);
      if (!c.photo && c.obj) {
        const os = outQ(sub(p, 0.6 + at, 0.95));
        setT(c.obj, os >= 1 ? "" : `translateY(${(4 * (1 - os)).toFixed(2)}px)`);
        setT(c.sd, os >= 1 ? "" : `scaleX(${(0.7 + 0.3 * os).toFixed(3)})`);
      }
      const as = sub(p, 0.8 + 0.02 * i, 0.98);
      setT(c.arc, as >= 1 ? "" : `scale(${(as < 0.7 ? 0.6 + 0.48 * outQ(as / 0.7) : 1.08 - 0.08 * ((as - 0.7) / 0.3)).toFixed(3)})`);
    });
    const rim = lane.rim;
    if (done) {
      if (!rim.classList.contains("gone")) {
        rim.classList.add("gone");
        rim.style.transform = "";
        rim.style.opacity = "";
      }
    } else {
      rim.classList.remove("gone");
      rim.style.transform = `scaleX(${sub(p, 0, 0.1).toFixed(3)})`;
      rim.style.opacity = (1 - sub(p, 0.9, 1)).toFixed(3);
    }
  }
  function paintPull() {
    const lane = lanes[0];
    if (!lane) return;
    paintLane(lane, 1, window.scrollY, false);
    for (const c of lane.cards) {
      c.li.classList.add("clip");
      setT(c.body, `translateY(${(-(c.bh || 0) / 2).toFixed(1)}px)`);
      setT(c.move, "translateY(9%)");
    }
    lane.rim.classList.remove("gone");
    lane.rim.style.transform = "none";
    lane.rim.style.opacity = "1";
    lane.key = "freeze";
  }
  function frame() {
    raf = 0;
    if (still || !scope.alive) return;
    const now = performance.now(), y = window.scrollY;
    paintedY = y;
    let again = false, w = 0, from0 = 1;
    if (hold) {
      if (!hold.seen) {
        if (Math.abs(y - hold.y) < 2) hold.seen = true;
      } else if (!hold.blend && Math.abs(y - hold.y) > LEAVE_HOLD * vh) {
        hold.blend = now;
        if (freeze) {
          freeze = false;
          hold.from0 = PULL_P;
        }
      }
      from0 = hold.from0 ?? 1;
      if (hold.blend) {
        const s = (now - hold.blend) / BLEND_MS;
        if (s >= 1) hold = null;
        else {
          w = 1 - smooth(s);
          again = true;
        }
      } else w = 1;
    }
    lanes.forEach((lane, r) => {
      if (freeze && r === 0) return;
      let p = targetP(lane, y), guard = true;
      if (lane.intro) {
        const s = (now - lane.intro) / INTRO_MS;
        if (s >= 1 || p <= 0) lane.intro = 0;
        else {
          p = Math.min(p, smooth(s));
          guard = false;
          again = true;
        }
      }
      if (w) p = w * (r === 0 ? from0 : 1) + (1 - w) * p;
      const rv = boxDoc + lane.rimTop - y;
      const key = `${p.toFixed(4)}|${guard && p < 1 && rv < vh ? Math.round(rv) : ""}`;
      if (key === lane.key) return;
      lane.key = key;
      paintLane(lane, p, y, guard);
    });
    if (again) queue();
  }
  function queue() {
    if (raf || still) return;
    rafAsked = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function paintNow() {
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    frame();
  }
  scope.add(() => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  });
  function endIntros() {
    for (const lane of lanes) lane.intro = 0;
  }
  function playHead(instant) {
    head.classList.remove("pend");
    memo.add("head");
    headState = "done";
    if (instant || still) return;
    headIn.forEach((el, i) => animate(el, [
      { clipPath: "inset(-10% -4% 100% -4%)", transform: `translateY(${IN_PX}px)` },
      { clipPath: "inset(-10% -4% -12% -4%)", transform: "none" }
    ], IN_MS, i * IN_STEP, EASE));
  }
  let headState = memo.has("head") ? "done" : "idle";
  function prime() {
    if (still) {
      headState = "done";
      memo.add("head");
      return;
    }
    vh = window.innerHeight || 1;
    if (headState !== "done") {
      const r = head.getBoundingClientRect();
      if (r.top >= vh) {
        headState = "pending";
        head.classList.add("pend");
      } else if (r.bottom > 0) playHead(false);
      else playHead(true);
    }
    const y = window.scrollY, now = performance.now();
    lanes.forEach((lane, r) => {
      if (memo.has(`r${r}`)) return;
      memo.add(`r${r}`);
      const rv = boxDoc + lane.rimTop - y, tall = Math.max(...lane.cards.map((c) => c.bh || 0));
      if (rv < vh && rv + tall > 0 && targetP(lane, y) > 0) lane.intro = now;
    });
    paintNow();
  }
  function triggers(instant) {
    if (headState !== "pending") return;
    const r = head.getBoundingClientRect();
    if (r.bottom <= 0) playHead(true);
    else if (vh - r.top >= SHOW_HEAD * Math.min(r.height || 1, vh)) playHead(instant);
  }
  function settleAll() {
    if (headState === "pending") playHead(true);
    finishAll();
    endIntros();
  }
  let current = null, picked = null, leaveTimer = null;
  function paintHover() {
    for (const c of cards) c.li.classList.remove("hov", "fl", "fr");
    if (!current) return;
    current.li.classList.add("hov");
    if (!fanOn || still) return;
    const row = rows[current.row] || [];
    row[current.pos - 1]?.c.li.classList.add("fl");
    row[current.pos + 1]?.c.li.classList.add("fr");
  }
  const hoverOn = (c) => {
    if (leaveTimer) {
      leaveTimer();
      leaveTimer = null;
    }
    current = c;
    paintHover();
  };
  const hoverOff = (c, soon) => {
    if (current !== c) return;
    if (leaveTimer) {
      leaveTimer();
      leaveTimer = null;
    }
    if (soon) {
      current = null;
      paintHover();
      return;
    }
    leaveTimer = scope.later(() => {
      leaveTimer = null;
      if (current === c) {
        current = null;
        paintHover();
      }
    }, LEAVE_GRACE);
  };
  for (const c of cards) {
    if (hoverable) {
      scope.listen(c.li, "pointerenter", (event) => {
        if (event.pointerType === "mouse" || event.pointerType === "pen") hoverOn(c);
      });
      scope.listen(c.li, "pointerleave", () => hoverOff(c, false));
    }
    if (!narrow) {
      scope.listen(c.li, "focusin", () => hoverOn(c));
      scope.listen(c.li, "focusout", (event) => {
        if (!c.li.contains(event.relatedTarget)) hoverOff(c, true);
      });
    }
    scope.listen(c.li, "pointerdown", (event) => {
      if (event.button === 0) c.li.classList.add("down");
    });
    for (const type of ["pointerup", "pointercancel", "pointerleave"]) scope.listen(c.li, type, () => c.li.classList.remove("down"));
  }
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
    prevY = eventY = y;
    lastEventAt = performance.now();
    if (still) return;
    if (jump) {
      triggers(true);
      finishAll();
      endIntros();
    } else triggers(false);
    queue();
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
      prevY = eventY = y;
      if (!still) {
        triggers(true);
        finishAll();
      }
    } else if (busy() && now - lastFrame > STALL) finishAll();
    if (!still) {
      if (raf && now - rafAsked > STALL) {
        endIntros();
        if (hold?.blend) hold = null;
        paintNow();
      } else if (recheck() || Math.abs(y - paintedY) > 0.5) queue();
    }
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  const relayout = () => {
    const y = window.scrollY;
    layout();
    measure();
    paintHover();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    if (!still) {
      triggers(false);
      paintNow();
      if (freeze) paintPull();
    }
  };
  const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
  let lastW = -1;
  scope.listen(window, "resize", () => {
    if (narrowNow() !== narrow) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  });
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      if (chapter.clientWidth !== lastW) {
        lastW = chapter.clientWidth;
        if (narrowNow() !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        relayout();
      }
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  lastW = chapter.clientWidth;
  layout();
  measure();
  prime();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function clearPick() {
    if (picked) {
      picked.li.classList.remove("pick");
      picked = null;
    }
  }
  function resetState() {
    settleAll();
    clearPick();
    if (freeze) {
      freeze = false;
      if (lanes[0]) lanes[0].key = "";
    }
    if (leaveTimer) {
      leaveTimer();
      leaveTimer = null;
    }
    current = null;
    paintHover();
  }
  function holdAt(y) {
    if (still) return;
    hold = { y, seen: false, blend: 0 };
    for (const lane of lanes) lane.key = "";
    paintNow();
  }
  function snapHover(c) {
    chapter.classList.add("now");
    current = c;
    paintHover();
    void c.li.offsetWidth;
    scope.later(() => chapter.classList.remove("now"), 60);
  }
  const centre = (el) => docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2;
  const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
  function posFor(key) {
    let y = key === "head" ? docTop(chapter) : docTop(grid) - 0.1 * window.innerHeight;
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, chapterEnd());
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    resetState();
    const y = posFor(key);
    holdAt(y);
    if (key === "pulling" && !still) {
      freeze = true;
      paintPull();
    }
    if (key === "fanned" && cards.length) snapHover(cards[Math.min(1, cards.length - 1)]);
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  const scrollToY = (y) => {
    if (y !== null) {
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
    }
  };
  const reveal = (path) => {
    const m = /^categories\.(\d+)(?:\.(.+))?$/.exec(String(path || ""));
    const c = m ? cards[Number(m[1])] : null;
    if (!c) {
      scrollToY(locate("head"));
      return;
    }
    resetState();
    const y = Math.min(maxScroll(), Math.max(0, centre(c.li)));
    holdAt(y);
    scrollToY(y);
    if (still) return;
    picked = c;
    c.li.classList.add("pick");
    scope.later(() => {
      if (picked === c) clearPick();
    }, PICK_MS);
    if (m[2] === "media" && c.move) animate(c.move, [{ transform: "scale(1.04)" }, { transform: "none" }], 520, 0, EASE);
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  DEFAULT_CARDS,
  MAX_CARDS,
  MIN_CARDS,
  PREVIEW_POINTS,
  SLOTS,
  arrange,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  rowSizes,
  setup,
  timeline
};
