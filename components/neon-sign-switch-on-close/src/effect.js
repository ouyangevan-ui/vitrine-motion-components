import { clamp } from "./runtime/ease.js";
const INFO = 3;
const LENGTHS = {};
const SPANS = [["enter", 0, 0.45], ["light", 0.45, 1], ["leave", 1, 2]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { enter: 0.6667, light: 1, leave: 0 };
const PREVIEW_POINTS = { unlit: ["light", 1], half: ["light", 1], lit: ["light", 1], info: ["light", 1] };
const DEF = { wall: "#150a26", neon1: "#ff3f95", neon2: "#2fe6ff", neon3: "#ffd84a", base: "#150a26", ink: "#f7f1ff", accent: "#ff3f95" };
const rgbOf = (value) => {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
  if (!m) return null;
  const hex = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
};
const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const mixRgb = (a, b, p) => a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
const hexOf = (rgb) => "#" + rgb.map((v) => clamp(v, 0, 255).toString(16).padStart(2, "0")).join("");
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
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const theme = palette === "theme";
  const st = theme ? get("base") : get("wall");
  const dark = luminance(st) < 0.2;
  const tx = lift(theme ? get("ink") : best(st, [get("ink"), get("base")]), st, 7);
  const raw = theme ? [get("accent"), tx, get("accent")] : [get("neon1"), get("neon2"), get("neon3")];
  const n = raw.map((c2) => lift(c2, st, 3));
  const c = raw.map((x) => lift(x, st, 4.5));
  const h = dark ? n.map((x) => lift(mixRgb(tx, x, 0.8), st, 7)) : c;
  const out = {
    st,
    tx,
    n1: n[0],
    n2: n[1],
    n3: n[2],
    c1: c[0],
    c2: c[1],
    c3: c[2],
    h1: h[0],
    h2: h[1],
    h3: h[2],
    o1: lift(mixRgb(tx, st, 0.3), st, 3.2),
    oS: lift(mixRgb(tx, st, 0.45), st, 4.5),
    o2: mixRgb(tx, st, 0.24),
    k3: lift(best(c[2], [st, tx, get("ink"), get("base")]), c[2], 4.5),
    sh: dark ? mixRgb(st, BLACK, 0.5) : mixRgb(st, tx, 0.94),
    ln: mixRgb(tx, st, 0.2)
  };
  const plan = { dark };
  for (const [key, value] of Object.entries(out)) plan[key] = hexOf(value);
  return plan;
}
const PLAN_KEYS = ["st", "tx", "n1", "n2", "n3", "c1", "c2", "c3", "h1", "h2", "h3", "o1", "oS", "o2", "k3", "sh", "ln"];
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Helvetica Neue", "Segoe UI", Arial, "PingFang SC", "Microsoft YaHei", sans-serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const css = `
.chapter{position:relative;display:flex;flex-direction:column;align-items:center;inline-size:100%;isolation:isolate;overflow:clip;
  padding:var(--pt,110px) var(--gx) 0;background:var(--st);color:var(--tx);
  --gx:48px;--sf:19px;--bf:17px;--af:15px;--itf:12px;--ixf:16px;--tf:13px;--cw:13px;--g1:30px;--g2:30px;--g3:18px;--gb:44px;--iy:30px;
  border:0 solid var(--wall);border-bottom-color:var(--base);border-left-color:var(--ink)}
.chapter.narrow{--gx:16px;--sf:16px;--bf:16px;--af:14px;--ixf:15px;--tf:11.5px;--cw:9px;--g1:24px;--g2:26px;--gb:36px;--iy:26px}
.bloom,.floor,.hang{position:absolute;pointer-events:none}
.bloom{inset:0;z-index:0;opacity:0;transition:opacity .22s linear;
  border:0 solid var(--neon1);border-bottom-color:var(--neon2);border-left-color:var(--neon3);caret-color:var(--accent);
  background:radial-gradient(58% 44% at 50% var(--by,36%),color-mix(in srgb,var(--n1) var(--b1),transparent),transparent 72%),
    radial-gradient(40% 58% at 9% 44%,color-mix(in srgb,var(--n2) var(--b2),transparent),transparent 72%),
    radial-gradient(40% 58% at 91% 44%,color-mix(in srgb,var(--n2) var(--b2),transparent),transparent 72%)}
.floor{left:0;right:0;bottom:0;z-index:0;block-size:var(--fh,18%);background:linear-gradient(to bottom,var(--sh),color-mix(in srgb,var(--sh) 35%,transparent))}
.floor::before{content:"";position:absolute;left:0;right:0;top:0;block-size:1px;background:linear-gradient(90deg,transparent,var(--ln) 16%,var(--ln) 84%,transparent)}
.pool{position:absolute;inset:0;opacity:0;transition:opacity .22s linear;
  background:radial-gradient(36% 130% at 50% 0,color-mix(in srgb,var(--n1) var(--b1),transparent),transparent 72%),
    radial-gradient(22% 100% at 13% 0,color-mix(in srgb,var(--n2) var(--b2),transparent),transparent 72%),
    radial-gradient(22% 100% at 87% 0,color-mix(in srgb,var(--n2) var(--b2),transparent),transparent 72%);
  -webkit-mask-image:repeating-linear-gradient(to bottom,rgb(0 0 0) 0 3px,rgb(0 0 0 / .42) 3px 7px);
  mask-image:repeating-linear-gradient(to bottom,rgb(0 0 0) 0 3px,rgb(0 0 0 / .42) 3px 7px)}
.hang{left:50%;top:0;z-index:1;inline-size:0;block-size:var(--ch,0px);transform-origin:50% 0}
.cable{position:absolute;left:-1px;top:0;inline-size:2px;block-size:100%;background:var(--o2)}
.pulse{position:absolute;left:-3px;top:-36px;inline-size:6px;block-size:36px;border-radius:3px;background:var(--h3);opacity:0;
  box-shadow:0 0 8px var(--n3),0 0 20px var(--n3)}
.col{position:relative;z-index:2;flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;
  inline-size:100%;padding-block-end:var(--gb)}
.sign{position:relative;max-inline-size:100%;transform-origin:50% calc(-1 * var(--so,200px))}
.frame{position:relative;inline-size:fit-content;min-inline-size:min(100%,280px);max-inline-size:100%;margin-inline:auto;
  font-size:var(--fs,120px);padding:max(.44em,34px) .62em max(.4em,28px);border-radius:var(--r)}
.narrow .frame{padding-inline:max(.36em,18px)}
.frame::before,.fg{content:"";position:absolute;inset:0;border-radius:inherit;border:clamp(3px,.026em,5px) solid var(--o2);pointer-events:none}
.fg{border-color:var(--h2);opacity:0;
  box-shadow:0 0 8px var(--n2),0 0 26px color-mix(in srgb,var(--n2) var(--hl),transparent),inset 0 0 8px var(--n2),inset 0 0 26px color-mix(in srgb,var(--n2) var(--hl),transparent)}
.sway .sign,.sway .hang{will-change:transform}
.fg.lit,.tb.lit{opacity:1}
.tag{position:absolute;left:50%;top:0;z-index:1;transform:translate(-50%,-50%);padding:.64em 1.15em .58em 1.35em;background:var(--st);
  border-radius:calc(var(--r) * .45);font:700 var(--tf)/1 ${BODY};letter-spacing:.2em;text-transform:uppercase;white-space:nowrap;
  --off:var(--oS);--on:var(--c3);--hot:var(--h3);--glw:0 0 4px var(--n3),0 0 12px var(--n3)}
.tag::before,.tb{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid var(--o2);pointer-events:none}
.tb{border-color:var(--h3);opacity:0;
  box-shadow:0 0 6px var(--n3),0 0 18px color-mix(in srgb,var(--n3) var(--hl),transparent),inset 0 0 6px color-mix(in srgb,var(--n3) var(--hl),transparent)}
.head{margin:0;font:700 1em/1.06 ${DISPLAY};letter-spacing:-.012em;text-align:center;text-wrap:balance;overflow-wrap:break-word;
  --off:var(--o1);--on:var(--c1);--hot:var(--h1);
  --glw:0 0 .03em var(--n1),0 0 .1em var(--n1),0 0 .24em var(--n1),0 0 .5em color-mix(in srgb,var(--n1) var(--hl),transparent)}
.head .glow .w{-webkit-text-stroke:.028em var(--n1);paint-order:stroke fill}
.lite .head{--glw:0 0 .03em var(--n1),0 0 .12em var(--n1)}
.day .head{--glw:0 0 .14em color-mix(in srgb,var(--n1) 40%,transparent),0 0 .42em color-mix(in srgb,var(--n1) var(--hl),transparent)}
.day .head .glow .w{-webkit-text-stroke:0}
.tube{position:relative;display:block}
.core{display:block}
.glow{position:absolute;inset:0;display:block;pointer-events:none;user-select:none;-webkit-user-select:none}
.core .w{color:var(--off)}
.core .w.lit{color:var(--on)}
.glow .w{opacity:0;color:var(--hot);text-shadow:var(--glw)}
.glow .w.lit{opacity:1}
.below{display:flex;flex-direction:column;align-items:center;inline-size:100%;margin-block-start:var(--g1)}
.dim{transition:opacity .7s cubic-bezier(.2,.7,.2,1)}
.chapter:not(.lit) .dim{opacity:.5}
.still .dim,.still .bloom,.still .pool{transition:none}
.sub{margin:0;max-inline-size:34em;font:400 var(--sf)/1.5 ${BODY};text-align:center;color:var(--tx);text-wrap:pretty}
.cta{display:flex;align-items:center;justify-content:center;gap:calc(var(--cw) * 1.6);max-inline-size:100%}
.sub + .cta{margin-block-start:var(--g2)}
.chevs{display:flex;flex:none;gap:calc(var(--cw) * .45)}
.chevs.r{transform:scaleX(-1)}
.nochev .chevs{display:none}
.chev{position:relative;display:block;inline-size:var(--cw);block-size:calc(var(--cw) * 1.7)}
.chev svg{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.chev .d{stroke:var(--o2)}
.chev .l{stroke:var(--h3);opacity:0;filter:drop-shadow(0 0 3px var(--n3)) drop-shadow(0 0 8px var(--n3))}
.chapter.lit .chev .l{opacity:1}
.chapter.lit.chase .chev .l{animation:nsso-chase 1.08s steps(1,end) infinite;animation-delay:calc(var(--i) * .16s - 1.08s)}
.chapter.away .chev .l{animation-play-state:paused}
@keyframes nsso-chase{0%{opacity:1}42%{opacity:.14}100%{opacity:.14}}
.btn{position:relative;display:inline-flex;align-items:center;gap:.6em;min-inline-size:0;padding:.92em 1.6em;border-radius:var(--r);
  border:2px solid var(--c3);color:var(--c3);font:600 var(--bf)/1.15 ${BODY};text-decoration:none;text-align:center;
  box-shadow:0 0 8px color-mix(in srgb,var(--n3) var(--hl),transparent),inset 0 0 8px color-mix(in srgb,var(--n3) 30%,transparent);
  transition:background-color .18s linear,color .18s linear,box-shadow .18s linear}
a.btn:hover,a.btn:focus-visible{background:var(--c3);color:var(--k3);box-shadow:0 0 14px var(--n3),0 0 34px color-mix(in srgb,var(--n3) var(--hl),transparent)}
a.btn:focus-visible{outline:2px solid var(--tx);outline-offset:4px}
.btn svg{flex:none;inline-size:1em;block-size:1em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.alt{margin-block-start:var(--g3);font:500 var(--af)/1.3 ${BODY};color:var(--tx);text-align:center;text-decoration:none}
a.alt{text-decoration:underline;text-decoration-color:var(--ln);text-underline-offset:.3em}
a.alt:hover{text-decoration-color:var(--c3)}
.info{position:relative;z-index:2;flex:none;display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));
  inline-size:min(100%,1120px);padding-block:var(--iy) calc(var(--iy) * 1.2)}
.cell{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.55em;min-inline-size:0;padding-inline:20px;text-align:center}
.cell + .cell{border-inline-start:1px solid var(--ln)}
.it{font:600 var(--itf)/1.2 ${BODY};letter-spacing:.18em;text-transform:uppercase;color:var(--c2)}
.ix{font:400 var(--ixf)/1.45 ${BODY};color:var(--tx);text-decoration:none;overflow-wrap:anywhere}
a.ix:hover{text-decoration:underline;text-underline-offset:.25em}
.narrow .info{grid-template-columns:minmax(0,1fr);gap:22px}
.narrow .cell + .cell{border:0}
`;
const CHEVRON = '<path d="M2 2l6 6.5L2 15"/>';
const ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const filled = (value) => String(value ?? "").trim().length > 0;
function flickFrames(amount) {
  if (amount < 0.05) return { frames: [{ opacity: 0 }, { opacity: 1 }], ms: 160 };
  const blips = 1 + Math.round(amount * 4), parts = [];
  let t = 0;
  for (let i = 0; i < blips; i++) {
    parts.push([t, 0.55 + Math.random() * 0.45]);
    t += 20 + Math.random() * 50;
    parts.push([t, Math.random() * 0.15]);
    t += 30 + Math.random() * (60 + 70 * amount);
  }
  parts.push([t, 1]);
  const total = t + 80, frames = [{ opacity: 0, offset: 0 }];
  let prev = 0;
  for (const [at, value] of parts) {
    const offset = +(at / total).toFixed(4);
    frames.push({ opacity: prev, offset }, { opacity: value, offset });
    prev = value;
  }
  frames.push({ opacity: 1, offset: 1 });
  return { frames, ms: total };
}
const BUZZ = [[0, 1], [0.12, 0.2], [0.3, 1], [0.44, 0.45], [0.6, 1]];
function setup(ctx) {
  const { host, root, config, scope, make, text, href } = ctx;
  const motion = config.motion || {};
  const quality = ctx.quality || null;
  const short = () => window.innerHeight < 520;
  const still = Boolean(ctx.reduced) || quality === "static" || short();
  const lite = quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
  const D = lite ? 700 : clamp(Number(motion.switchMs ?? 1800), 600, 4e3);
  const F = lite ? 0 : clamp(Number(motion.flicker ?? 0.6), 0, 1);
  const chaseOn = motion.chase !== false && !lite && !still;
  const buzzOn = motion.buzz !== false && !lite && !still;
  const replay = Boolean(motion.replay);
  const swayOn = motion.sway !== false && !lite && !still;
  const radius = clamp(Number(motion.radius ?? 26), 0, 40) * (narrow ? 0.7 : 1);
  const chapter = make("section", `chapter${narrow ? " narrow" : ""}${still ? " still lit" : ""}${lite ? " lite" : ""}${chaseOn ? " chase" : ""}${swayOn ? " sway" : ""}`);
  const plan = colourPlan(config.style, palette);
  if (!plan.dark) chapter.classList.add("day");
  for (const key of PLAN_KEYS) chapter.style.setProperty(`--${key}`, plan[key]);
  chapter.style.setProperty("--hl", plan.dark ? "72%" : "36%");
  chapter.style.setProperty("--b1", plan.dark ? "40%" : "16%");
  chapter.style.setProperty("--b2", plan.dark ? "22%" : "10%");
  chapter.style.setProperty("--r", `${radius}px`);
  chapter.dataset.palette = palette;
  root.append(chapter);
  const bloom = make("div", "bloom"), floor = make("div", "floor"), pool = make("div", "pool");
  const hang = make("div", "hang"), pulse = make("span", "pulse");
  for (const node of [bloom, floor, hang]) node.setAttribute("aria-hidden", "true");
  floor.append(pool);
  hang.append(make("span", "cable"), pulse);
  chapter.append(bloom, floor, hang);
  const fillWords = (el, value) => {
    const out = [];
    el.textContent = "";
    for (const piece of value.split(/(\s+)/)) {
      if (!piece) continue;
      if (/^\s+$/.test(piece)) {
        el.append(" ");
        continue;
      }
      const word = make("span", "w", piece);
      el.append(word);
      out.push(word);
    }
    return out;
  };
  const tube = (path) => {
    const value = String(readAt(config, path) ?? "").trim();
    const box = make("span", "tube"), core = text("span", "core", path), glow = make("span", "glow");
    glow.dataset.fieldCopy = path;
    glow.setAttribute("aria-hidden", "true");
    const cw = fillWords(core, value), gw = fillWords(glow, value);
    box.append(core, glow);
    return { box, cw, gw };
  };
  const col = make("div", "col"), sign = make("div", "sign"), frame = make("div", "frame"), fg = make("span", "fg");
  sign.dataset.actBlock = "light";
  chapter.dataset.actBlock = "enter";
  col.dataset.actBlock = "leave";
  const units = [];
  let tagEl = null;
  if (filled(config.tag)) {
    tagEl = make("div", "tag");
    const t = tube("tag"), tb = make("span", "tb");
    tagEl.append(t.box, tb);
    units.push({ anim: [...t.gw, tb], mark: [...t.cw, ...t.gw, tb], at: 0.16, level: 0.14 });
  }
  units.push({ anim: [fg], mark: [fg], at: tagEl ? 0.3 : 0.18, level: 0.38 });
  const head = make("h2", "head"), ht = tube("heading");
  head.append(ht.box);
  const nWords = ht.cw.length, step = nWords > 1 ? Math.min(0.14, 0.34 / (nWords - 1)) : 0;
  ht.cw.forEach((word, i) => units.push({ anim: [ht.gw[i]], mark: [word, ht.gw[i]], at: 0.44 + i * step, level: 0.38 + 0.62 * (i + 1) / nWords, word: true }));
  const lastAt = 0.44 + Math.max(0, nWords - 1) * step;
  frame.append(fg, head);
  if (tagEl) frame.append(tagEl);
  sign.append(frame);
  col.append(sign);
  const below = make("div", "below dim");
  if (filled(config.subline)) below.append(text("p", "sub", "subline"));
  let cta = null;
  if (filled(config.cta?.label)) {
    cta = make("div", "cta");
    const chevs = (side) => {
      const group = make("span", `chevs ${side}`);
      group.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 3; i++) {
        const chev = make("span", "chev");
        chev.style.setProperty("--i", String(i));
        chev.innerHTML = `<svg class="d" viewBox="0 0 10 17">${CHEVRON}</svg><svg class="l" viewBox="0 0 10 17">${CHEVRON}</svg>`;
        group.append(chev);
      }
      return group;
    };
    const to = href("cta.link"), btn = make(to ? "a" : "span", "btn");
    if (to) btn.href = to;
    btn.append(text("span", "bl", "cta.label"));
    btn.insertAdjacentHTML("beforeend", ARROW);
    cta.append(chevs("l"), btn, chevs("r"));
    below.append(cta);
  }
  if (filled(config.alt?.label)) {
    const to = href("alt.link"), alt = text(to ? "a" : "span", "alt", "alt.label");
    if (to) alt.href = to;
    below.append(alt);
  }
  if (below.childElementCount) col.append(below);
  chapter.append(col);
  let info = null;
  const cells = (Array.isArray(config.info) ? config.info : []).slice(0, INFO).map((item, k) => ({ k, title: filled(item?.title), body: filled(item?.text) })).filter((item) => item.title || item.body);
  if (cells.length) {
    info = make("div", "info dim");
    info.style.setProperty("--n", String(cells.length));
    for (const { k, title, body } of cells) {
      const cell = make("div", "cell");
      if (title) cell.append(text("span", "it", `info.${k}.title`));
      if (body) {
        const to = href(`info.${k}.link`), line = text(to ? "a" : "span", "ix", `info.${k}.text`);
        if (to) line.href = to;
        cell.append(line);
      }
      info.append(cell);
    }
    chapter.append(info);
  }
  let W = 0, H = 0, cableLen = 0;
  const px = (n) => `${Math.round(n * 100) / 100}px`;
  function layout() {
    sign.style.transform = "";
    hang.style.transform = "";
    W = chapter.clientWidth || window.innerWidth;
    H = window.innerHeight;
    const minH = clamp(H, 560, 1200);
    chapter.style.minBlockSize = px(minH);
    chapter.style.setProperty("--pt", px(narrow ? clamp(0.11 * H, 64, 110) : clamp(0.13 * H, 84, 150)));
    const base = Math.max(34, narrow ? 0.17 * W : Math.min(0.125 * W, 0.21 * H));
    const pad = narrow ? 0.36 : 0.62, room = col.clientWidth;
    frame.style.setProperty("--fs", px(base));
    head.style.whiteSpace = "nowrap";
    head.style.inlineSize = "max-content";
    const perEm = head.offsetWidth / base;
    head.style.whiteSpace = "";
    head.style.inlineSize = "";
    const oneLine = room / (perEm + 2 * pad + 0.02);
    let f = base;
    if (oneLine >= (narrow ? 0.9 : 0.7) * base) {
      f = Math.min(base, oneLine);
      for (let i = 0; i < 5; i++) {
        frame.style.setProperty("--fs", px(f));
        if (head.offsetHeight < f * 1.06 * 1.5) break;
        f *= 0.97;
      }
    } else {
      const maxLines = narrow ? 4 : 3, cap = (narrow ? 0.62 : 0.5) * minH;
      for (let i = 0; i < 18; i++) {
        frame.style.setProperty("--fs", px(f));
        const lines = Math.round(head.offsetHeight / (f * 1.06));
        const wide = ht.cw.some((word) => word.offsetWidth > head.clientWidth + 1);
        if (lines <= maxLines && !wide && frame.offsetHeight <= cap || f <= 28) break;
        f *= 0.93;
      }
    }
    frame.style.setProperty("--fs", px(f));
    if (cta) {
      chapter.classList.remove("nochev");
      if (cta.scrollWidth > cta.clientWidth + 1) chapter.classList.add("nochev");
    }
    const top = chapter.getBoundingClientRect().top, fr = frame.getBoundingClientRect();
    cableLen = Math.max(0, (tagEl || frame).getBoundingClientRect().top - top);
    chapter.style.setProperty("--ch", px(cableLen));
    chapter.style.setProperty("--so", px(Math.max(0, sign.getBoundingClientRect().top - top)));
    applySwing();
    chapter.style.setProperty("--by", `${((fr.top + fr.height / 2 - top) / Math.max(1, chapter.offsetHeight) * 100).toFixed(2)}%`);
    chapter.style.setProperty("--fh", px(info ? info.offsetHeight + 0.045 * minH : 0.15 * minH));
  }
  let ang = 0, vel = 0, swingOff = null, lastY = window.scrollY;
  function applySwing() {
    const turn = Math.abs(ang) < 2e-3 ? "" : `rotate(${ang.toFixed(3)}deg)`;
    sign.style.transform = turn;
    hang.style.transform = turn;
  }
  const stopSwing = () => {
    ang = 0;
    vel = 0;
    if (swingOff) {
      swingOff();
      swingOff = null;
    }
    applySwing();
  };
  const swingTick = (time, delta) => {
    for (let rem = Math.min(delta, 64); rem > 0; rem -= 8) {
      const h = Math.min(rem, 8) / 1e3;
      vel += (-38 * ang - 2.6 * vel) * h;
      ang += vel * h;
    }
    if (Math.abs(ang) < 4e-3 && Math.abs(vel) < 0.02) stopSwing();
    else applySwing();
  };
  const kick = (push) => {
    if (!swayOn) return;
    vel = clamp(vel + push, -9, 9);
    if (!swingOff) swingOff = scope.loop(swingTick);
  };
  let phase = still ? "on" : "off";
  let frozen = null, frozenY = 0;
  let level = still ? 1 : 0, buzzOff = null;
  const pending = /* @__PURE__ */ new Set(), anims = /* @__PURE__ */ new Set();
  const later = (fn, ms) => {
    let off = null;
    off = scope.later(() => {
      pending.delete(off);
      fn();
    }, ms);
    pending.add(off);
  };
  const play = (node, frames, ms, done) => {
    const anim = node.animate(frames, { duration: ms, fill: "forwards" });
    anims.add(anim);
    anim.onfinish = () => {
      anims.delete(anim);
      if (done) done();
      anim.cancel();
    };
  };
  scope.add(() => {
    for (const anim of anims) anim.cancel();
    anims.clear();
  });
  const setLevel = (value) => {
    level = value;
    const shown = value >= 1 ? "1" : value.toFixed(3);
    bloom.style.opacity = shown;
    pool.style.opacity = shown;
  };
  const clearRun = () => {
    for (const off of [...pending]) off();
    pending.clear();
    for (const anim of [...anims]) anim.cancel();
    anims.clear();
  };
  const markUnit = (unit, on) => {
    for (const node of unit.mark) node.classList.toggle("lit", on);
  };
  function lightUnit(unit) {
    const { frames, ms } = flickFrames(F), from = level, to = unit.level;
    unit.anim.forEach((node, i) => play(node, frames, ms, i ? null : () => markUnit(unit, true)));
    const glowFrames = frames.map((frame2) => ({ ...frame2, opacity: +(from + (to - from) * frame2.opacity).toFixed(3) }));
    level = to;
    play(bloom, glowFrames, ms, () => {
      bloom.style.opacity = to >= 1 ? "1" : to.toFixed(3);
    });
    play(pool, glowFrames, ms, () => {
      pool.style.opacity = to >= 1 ? "1" : to.toFixed(3);
    });
  }
  function finish() {
    clearRun();
    for (const unit of units) markUnit(unit, true);
    chapter.classList.add("lit");
    setLevel(1);
    phase = "on";
    armBuzz();
  }
  function reset() {
    clearRun();
    for (const unit of units) markUnit(unit, false);
    chapter.classList.remove("lit");
    setLevel(0);
    phase = "off";
  }
  function start() {
    if (phase !== "off") return;
    phase = "run";
    kick(5);
    if (!lite) play(pulse, [
      { transform: "translateY(0)", opacity: 0 },
      { opacity: 1, offset: 0.15 },
      { opacity: 1, offset: 0.8 },
      { transform: `translateY(${Math.round(cableLen + 36)}px)`, opacity: 0 }
    ], Math.max(160, 0.18 * D));
    for (const unit of units) later(() => lightUnit(unit), unit.at * D);
    later(() => chapter.classList.add("lit"), (lastAt + 0.1) * D);
    later(finish, D + 700);
  }
  function half() {
    reset();
    const words = units.filter((unit) => unit.word), lit = Math.ceil(words.length / 2);
    let reached = 0;
    for (const unit of units) {
      if (unit.word && words.indexOf(unit) >= lit) continue;
      markUnit(unit, true);
      reached = Math.max(reached, unit.level);
    }
    setLevel(Math.min(reached, 0.8));
  }
  function armBuzz() {
    if (!buzzOn || buzzOff) return;
    buzzOff = scope.later(() => {
      buzzOff = null;
      if (phase === "on" && frozen === null && inView() && ht.gw.length) {
        const node = ht.gw[Math.floor(Math.random() * ht.gw.length)], frames = [];
        let prev = 1;
        for (const [offset, value] of BUZZ) {
          frames.push({ opacity: prev, offset }, { opacity: value, offset });
          prev = value;
        }
        frames.push({ opacity: 1, offset: 1 });
        play(node, frames, 300, null);
      }
      armBuzz();
    }, 3800 + Math.random() * 5200);
  }
  const inView = () => {
    const b = chapter.getBoundingClientRect();
    return b.bottom > 0 && b.top < window.innerHeight;
  };
  function check() {
    if (still) return;
    const vh = window.innerHeight, cb = chapter.getBoundingClientRect();
    chapter.classList.toggle("away", cb.bottom <= 0 || cb.top >= vh);
    if (frozen !== null) {
      if (Math.abs(window.scrollY - frozenY) <= 40) return;
      frozen = null;
      reset();
    }
    if (phase === "off") {
      const b = sign.getBoundingClientRect();
      if (cb.bottom < 0) {
        if (!replay) finish();
      } else if (cb.top < vh && b.top + b.height / 2 < 0.8 * vh) start();
    } else if (phase === "on" && replay && (cb.bottom <= 0 || cb.top >= vh)) reset();
  }
  if (!still) {
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, dy = y - lastY;
      lastY = y;
      check();
      if (Math.abs(dy) < 0.3 * window.innerHeight && inView()) kick(clamp(dy * 0.012, -1.5, 1.5));
    }, { passive: true });
    const poll = () => {
      check();
      scope.later(poll, 150);
    };
    scope.later(poll, 150);
  }
  let lastW = -1, lastH = -1;
  const relayout = () => {
    layout();
    lastW = W;
    lastH = H;
    check();
  };
  const wasShort = short();
  scope.listen(window, "resize", () => {
    const nowNarrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    if (nowNarrow !== narrow || !ctx.reduced && quality !== "static" && short() !== wasShort) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    if (chapter.clientWidth !== lastW || window.innerHeight !== lastH) relayout();
  });
  const sizeWatch = new ResizeObserver(() => {
    if (chapter.clientWidth === lastW) return;
    if ((host.getBoundingClientRect().width || window.innerWidth) < 720 !== narrow) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  });
  sizeWatch.observe(chapter);
  scope.observe(sizeWatch);
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  if (still) {
    for (const unit of units) markUnit(unit, true);
    setLevel(1);
  }
  layout();
  lastW = W;
  lastH = H;
  check();
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const posFor = (act) => {
    const vh = window.innerHeight, cb = chapter.getBoundingClientRect(), top = cb.top + window.scrollY, h = cb.height;
    const end = top + (h >= vh ? h - vh : (h - vh) / 2);
    let y = end;
    if (act === "enter") y = top - 0.7 * vh;
    else if (act === "light" && h > 1.02 * vh) {
      const b = sign.getBoundingClientRect();
      y = clamp(b.top + window.scrollY + b.height / 2 - 0.5 * vh, top - 0.3 * vh, end);
    }
    return Math.round(Math.min(maxScroll(), Math.max(0, y)));
  };
  function locate(id) {
    const key = String(id), preview = PREVIEW_POINTS[key], act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    const y = posFor(key === "info" ? "leave" : act);
    stopSwing();
    lastY = y;
    if (!still) {
      if (key === "enter" || key === "unlit") {
        reset();
        frozen = "off";
        frozenY = y;
      } else if (key === "half") {
        half();
        frozen = "half";
        frozenY = y;
      } else {
        frozen = null;
        finish();
      }
    }
    return y;
  }
  const reveal = (path) => {
    const y = locate(/^(tag|heading)/.test(String(path || "")) ? "lit" : "info");
    if (y !== null) window.scrollTo({ top: y, behavior: "instant" });
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  DEF,
  INFO,
  LENGTHS,
  PREVIEW_POINTS,
  colourPlan,
  contrast,
  css,
  setup,
  timeline
};
