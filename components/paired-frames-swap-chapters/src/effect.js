import { passProgress } from "./runtime/scroll-progress.js";
import { clamp, lerp, segment, inOutCubic, outCubic, approach } from "./runtime/ease.js";
import { resolveColors, paletteOf } from "./tones.js";
const ITEMS = 3;
const NARROW = 720;
const SHORT = 520;
const DOCK = 0.35;
const HOLD_LAST = 0.1;
const REACH = 0.05;
const LEAD = 0.05;
const BETWEEN = 0.12;
const LITE_MS = 28;
const TIP = 0.8, TIP_N = 0.86;
const RULE = 0.14;
const NODE_PX = 36;
const PAN = 0.06;
const ZOOM = 1.14, ZOOM_SMALL = 0.1, ZOOM_LEAVE = 0.2;
const LAG = 0.1;
const CAP_HANDOFF = 0.06;
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const viewH = () => document.documentElement.clientHeight || window.innerHeight;
const maxScroll = () => Math.max(0, (document.scrollingElement || document.documentElement).scrollHeight - viewH());
const px = (n) => `${n.toFixed(1)}px`;
let headSeq = 0;
const fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const mixBox = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t) });
const swapOf = (motion) => clamp(num(motion?.swap, 0.35), 0.2, 0.6);
const glideOf = (motion) => clamp(num(motion?.glideMs, 80), 0, 200);
const REF = [["enter", 0, 0.65], ["dock", 0.65, 1], ["chapters", 1, 2.08], ["leave", 2.08, 3.05]];
function timeline() {
  return REF.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { enter: 0.95, dock: 0.95, chapters: 0.5, leave: 0.05 };
const PREVIEWS = [
  {
    id: "docked",
    act: "dock",
    at: 0.95,
    label: "",
    note: ""
  },
  {
    id: "second",
    act: "chapters",
    at: 0.5,
    label: "",
    note: ""
  }
];
const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
const css = `
:host{--fd:${SANS};--fb:${SANS}}
.pf{position:relative;overflow-x:clip;padding-block:var(--pt,112px) var(--pb,90px);background:var(--st,#f1f0ec);color:var(--tc,#151517);
  font-family:var(--fb);font-weight:400;
  border:0 solid;border-color:var(--brand,#f1f0ec) var(--paper,#f1f0ec) var(--ink,#151517) var(--accent,#3b5bdb);outline:0 solid var(--frame,#dcdad3)}
.intro{position:relative;z-index:3;margin:0;inline-size:var(--iw,518px)}
.kicker{margin:0 0 14px;font-size:var(--ks,12px);line-height:1.3;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--mu,#696868);overflow-wrap:anywhere}
.heading{margin:0;font-family:var(--fd);font-weight:500;font-size:var(--hs,46px);line-height:1.08;letter-spacing:-.02em;text-wrap:balance;overflow-wrap:anywhere}
.stage{position:relative;display:flex;align-items:flex-start}
.rail{position:sticky;z-index:2;inset-block-start:var(--rt,112px);flex:none;margin-inline-start:var(--gx,86px);inline-size:var(--rw,518px);block-size:var(--rh,676px)}
.band-bg{display:none}
.group{position:absolute;inset-block-start:var(--gy,166px);inset-inline-start:var(--gl,0px);inline-size:var(--bw,374px);block-size:var(--bh,468px)}
.frame{position:absolute;inset-block-start:0;inset-inline-start:0;inline-size:var(--bw,374px);block-size:var(--bh,468px);transform-origin:0 0;
  background:var(--frame,#dcdad3);box-shadow:0 0 0 10px var(--st,#f1f0ec);will-change:transform,opacity}

.frame>img,.frame>video{transform:translate3d(0,var(--py,0px),0) scale(var(--pz,1));will-change:transform}
.f0{z-index:1}.f1{z-index:2}.f2{z-index:3}
.meta{position:absolute;z-index:4;inset-block-start:var(--my,648px);inset-inline-start:var(--gl,0px);inline-size:var(--mw,432px);
  display:flex;align-items:center;gap:16px;min-block-size:20px}
.caps{display:grid;flex:1 1 auto;min-inline-size:0}
.caps>.cap{grid-area:1/1}
.cap{margin:0;font-size:var(--cs,14px);line-height:1.4;letter-spacing:.01em;color:var(--mu,#696868);overflow-wrap:anywhere}
.dots{display:flex;flex:none;gap:7px;margin-inline-start:auto}
.dot{position:relative;inline-size:7px;block-size:7px;border-radius:50%;background:var(--dt,#c8c7c4)}
.dot::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--ac,#3b5bdb);opacity:var(--on,0)}
.text{position:relative;flex:none;margin-inline-start:var(--tx,115px);inline-size:var(--tw,605px);padding-block:var(--tpt,0px) var(--tpb,0px)}
.chapter+.chapter{margin-block-start:var(--cg,108px)}
.chapter.c3{margin-block-start:calc(var(--cg,108px) + var(--c3x,0px))}
.num{margin:0 0 12px;font-size:14px;line-height:1.3;font-weight:600;letter-spacing:.08em;color:var(--ac,#3b5bdb);font-variant-numeric:tabular-nums}
.title{margin:0;font-family:var(--fd);font-weight:500;font-size:var(--ts,37px);line-height:1.1;letter-spacing:-.015em;overflow-wrap:anywhere}
.lede{margin:14px 0 0;max-inline-size:34em;font-size:var(--ls,19px);line-height:1.5;overflow-wrap:anywhere}
.points{list-style:none;margin:22px 0 0;padding:0}
.point{position:relative;padding-block:12px 13px;border-block-start:1px solid transparent}

.point::before,.point::after{content:"";position:absolute;inset-inline:0;inset-block-start:-1px;block-size:1px;transform-origin:0 50%;transform:scaleX(var(--r,1));pointer-events:none}
.point::before{background:var(--ln,#d4d3d0)}
.point::after{background:var(--ac,#3b5bdb);opacity:var(--rt,0)}

.thread{position:absolute;inset-block-start:var(--thy,0px);inset-inline-start:var(--thx,-32px);inline-size:0;block-size:var(--thh,0px);pointer-events:none}
.thread::before{content:"";position:absolute;inset-block:0;inset-inline-start:-.5px;inline-size:1px;background:var(--ln,#d4d3d0)}
.thread-ink{position:absolute;inset-block:0;inset-inline-start:-1px;inline-size:2px;background:var(--ac,#3b5bdb);transform-origin:50% 0;transform:scaleY(var(--th,1));will-change:transform}
.node{position:absolute;inset-block-start:var(--ny,0px);inset-inline-start:-6px;inline-size:12px;block-size:12px;margin-block-start:-6px;border-radius:50%;
  background:var(--st,#f1f0ec);box-shadow:inset 0 0 0 1.5px var(--ln,#d4d3d0)}
.node::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--ac,#3b5bdb);transform:scale(var(--n,1));opacity:var(--n,1)}
.is-narrow .thread{display:none}
.band-bar{display:none}
.pname{margin:0;font-size:var(--ns,16px);line-height:1.35;font-weight:600;overflow-wrap:anywhere}
.ptext{margin:3px 0 0;font-size:var(--ps,16px);line-height:1.5;color:var(--so,#414141);overflow-wrap:anywhere}
.is-moving .intro{will-change:transform,opacity}

.is-narrow .intro{margin-inline:var(--gx,20px);margin-block-end:var(--ig,16px);inline-size:auto}
.is-narrow .stage{flex-direction:column;align-items:stretch}
.is-narrow .rail{inset-block-start:0;margin-inline-start:0;inline-size:auto}
.is-narrow .band-bg{display:block;position:absolute;inset:0;background:var(--st,#f1f0ec);border-block-end:1px solid var(--ln,#d4d3d0)}
.is-narrow .band-bar{display:block;position:absolute;inset-inline:0;inset-block-end:-1px;block-size:3px;background:var(--ac,#3b5bdb);transform-origin:0 50%;transform:scaleX(var(--bp,1));will-change:transform}
.is-narrow .text{margin-inline:var(--gx,20px);inline-size:auto}
.is-narrow .lede{max-inline-size:none}

.is-still .intro{margin-inline-start:var(--gx,86px)}
.srows{margin-block-start:var(--sg,72px)}
.srow{display:grid;grid-template-columns:var(--sw,374px) var(--tw,605px);column-gap:var(--sc,288px);align-items:start;padding-inline-start:var(--gx,86px)}
.srow+.srow{margin-block-start:var(--cg,96px)}
.sfig{margin:0;min-inline-size:0}
.spic{inline-size:100%;aspect-ratio:4/5;background:var(--frame,#dcdad3)}
.sfig .cap{margin-block-start:12px}
.stext{min-inline-size:0}
.is-narrow .srow{grid-template-columns:minmax(0,1fr);row-gap:22px;padding-inline:var(--gx,20px)}
.is-narrow .sfig{inline-size:min(100%,var(--sw,300px))}
`;
const typeVars = (W, narrow) => narrow ? { "--hs": clamp(0.075 * W, 24, 34), "--ts": clamp(0.065 * W, 22, 28), "--ls": "16px", "--ns": "15px", "--ps": "15px", "--cs": "13px", "--ks": "12px" } : { "--hs": clamp(0.032 * W, 28, 46), "--ts": clamp(0.026 * W, 24, 38), "--ls": px(clamp(0.0132 * W, 17, 19)), "--ns": "16px", "--ps": "16px", "--cs": "14px", "--ks": "12px" };
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, slot } = context;
  const glide = glideOf(motion), swapLen = swapOf(motion);
  const str = (path) => String(readAt(config, path) ?? "").trim();
  const has = (path) => Boolean(str(path));
  const still = reduced || viewH() < SHORT;
  const fontName = (value) => String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
  const roles = [["--fd", config.font?.display, "display"], ["--fb", config.font?.body, "body"]];
  for (const [prop, value, role] of roles) {
    const name = fontName(value);
    host.style.setProperty(prop, name ? `"${name}", var(--site-font-${role}, ${SANS})` : `var(--site-font-${role}, ${SANS})`);
  }
  scope.add(() => {
    for (const [prop] of roles) host.style.removeProperty(prop);
    delete host.dataset.mode;
    delete host.dataset.act;
    delete host.dataset.current;
    delete host.dataset.palette;
    delete host.dataset.ink;
    delete host.dataset.accent;
  });
  root.classList.toggle("is-reduced", Boolean(reduced));
  const section = make("section", "pf");
  const palette = paletteOf(motion);
  const tones = resolveColors(config.style, palette);
  for (const key of ["st", "tc", "mu", "so", "ln", "dt", "ac"]) section.style.setProperty(`--${key}`, tones[key]);
  root.classList.toggle("is-brand", palette === "brand");
  host.dataset.palette = palette;
  host.dataset.ink = tones.from.text;
  host.dataset.accent = tones.from.accent;
  const intro = make("header", "intro");
  intro.dataset.actBlock = "enter";
  if (has("kicker")) intro.append(text("p", "kicker", "kicker"));
  if (has("heading")) {
    const head = text("h2", "heading", "heading");
    head.id = `pfsc-heading-${++headSeq}`;
    section.setAttribute("aria-labelledby", head.id);
    intro.append(head);
  }
  const chapterText = (k, className) => {
    const base = `chapters.${k}`;
    const el = make("article", className);
    const number = make("p", "num", String(k + 1).padStart(2, "0"));
    number.setAttribute("aria-hidden", "true");
    el.append(number);
    const title = has(`${base}.title`) ? text("h3", "title", `${base}.title`) : null;
    if (title) el.append(title);
    if (has(`${base}.intro`)) el.append(text("p", "lede", `${base}.intro`));
    const list = make("ul", "points");
    for (let n = 1; n <= 3; n++) {
      if (!has(`${base}.p${n}`)) continue;
      const li = make("li", "point");
      li.append(text("h4", "pname", `${base}.p${n}`));
      if (has(`${base}.t${n}`)) li.append(text("p", "ptext", `${base}.t${n}`));
      list.append(li);
    }
    if (list.childElementCount) el.append(list);
    return { el, title: title || number };
  };
  const captionOf = (k) => has(`chapters.${k}.caption`) ? text("p", "cap", `chapters.${k}.caption`) : null;
  if (still) {
    root.classList.add("is-still");
    host.dataset.mode = "still";
    const rowsBox = make("div", "srows");
    const rows2 = Array.from({ length: ITEMS }, (_, k) => {
      const row = make("div", `srow srow-${k + 1}`);
      const fig = make("figure", "sfig");
      fig.append(slot(`chapters.${k}.media`, { className: "spic" }));
      const cap = captionOf(k);
      if (cap) {
        const holder = make("figcaption", "caps");
        holder.append(cap);
        fig.append(holder);
      }
      const words2 = chapterText(k, "stext");
      row.append(fig, words2.el);
      rowsBox.append(row);
      return { row, fig };
    });
    rows2[0].fig.dataset.actBlock = "dock";
    rows2[1].row.dataset.actBlock = "chapters";
    rows2[ITEMS - 1].row.dataset.actBlock = "leave";
    section.append(intro, rowsBox);
    root.append(section);
    const place = () => {
      const W2 = root.clientWidth || 1, V2 = viewH(), narrow2 = W2 < NARROW;
      root.classList.toggle("is-narrow", narrow2);
      const set2 = (name, value) => section.style.setProperty(name, typeof value === "number" ? px(value) : value);
      const gx = narrow2 ? Math.max(16, 0.05 * W2) : 0.06 * W2;
      set2("--gx", gx);
      set2("--pt", Math.max(48, (narrow2 ? 0.08 : 0.12) * V2));
      set2("--pb", Math.max(48, 0.1 * V2));
      set2("--iw", narrow2 ? W2 - 2 * gx : 0.42 * W2);
      for (const [name, value] of Object.entries(typeVars(W2, narrow2))) set2(name, value);
      set2("--sw", narrow2 ? Math.min(W2 - 2 * gx, 320) : 0.26 * W2);
      set2("--tw", narrow2 ? "minmax(0,1fr)" : px(0.42 * W2));
      set2("--sc", 0.18 * W2);
      set2("--sg", clamp(0.08 * V2, 40, 96));
      set2("--cg", clamp(0.1 * V2, 56, 120));
    };
    place();
    const sizes2 = new ResizeObserver(() => place());
    sizes2.observe(root);
    scope.observe(sizes2);
    if (!reduced) scope.listen(window, "resize", () => {
      if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
    });
    const blocks = { enter: intro, dock: rows2[0].fig, chapters: rows2[1].row, leave: rows2[ITEMS - 1].row };
    const previewNode = { docked: rows2[0].fig, second: rows2[1].row };
    const topOf = (node) => node.getBoundingClientRect().top + window.scrollY;
    const blockTop = (node) => Math.max(0, topOf(node) - viewH() * 0.1);
    return {
      refresh: place,
      reveal(path) {
        const m = /^chapters\.(\d+)\./.exec(path);
        const node = m && rows2[+m[1]] ? rows2[+m[1]].row : intro;
        window.scrollTo({ top: Math.min(blockTop(node), maxScroll()), behavior: "instant" });
      },
      locate(id) {
        const node = previewNode[id] || blocks[id];
        return node ? Math.min(blockTop(node), maxScroll()) : null;
      },
      setQuality(quality) {
        if (quality !== "static" && host.reduced === true) host.reduced = null;
      }
    };
  }
  const stage = make("div", "stage");
  const rail = make("div", "rail");
  const bandBg = make("div", "band-bg");
  bandBg.setAttribute("aria-hidden", "true");
  const group = make("div", "group");
  group.dataset.actBlock = "dock";
  const frames = Array.from({ length: ITEMS }, (_, k) => {
    const el = slot(`chapters.${k}.media`, { className: `frame f${k}` });
    group.append(el);
    return { k, el };
  });
  const meta = make("div", "meta");
  const capsBox = make("div", "caps");
  const caps = [];
  for (let k = 0; k < ITEMS; k++) {
    const cap = captionOf(k);
    if (cap) {
      capsBox.append(cap);
      caps.push({ k, el: cap });
    }
  }
  const dotsBox = make("div", "dots");
  dotsBox.setAttribute("aria-hidden", "true");
  const dots = Array.from({ length: ITEMS }, () => {
    const dot = make("span", "dot");
    dotsBox.append(dot);
    return dot;
  });
  meta.append(capsBox, dotsBox);
  rail.append(bandBg, group, meta);
  const words = make("div", "text");
  const chapters = Array.from({ length: ITEMS }, (_, k) => {
    const made = chapterText(k, `chapter c${k + 1}`);
    words.append(made.el);
    return { k, ...made, top: 0, height: 0 };
  });
  chapters[1].el.dataset.actBlock = "chapters";
  const thread = make("div", "thread");
  thread.setAttribute("aria-hidden", "true");
  const threadInk = make("div", "thread-ink");
  const nodes = chapters.map(() => make("span", "node"));
  thread.append(threadInk, ...nodes);
  words.append(thread);
  const bandBar = make("div", "band-bar");
  bandBg.append(bandBar);
  const rows = chapters.flatMap((ch) => [...ch.el.querySelectorAll(".point")]).map((el) => ({ el, y: 0 }));
  rail.dataset.actBlock = "leave";
  stage.append(rail, words);
  section.append(stage);
  root.append(section);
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
  const set = (name, value) => section.style.setProperty(name, typeof value === "number" ? px(value) : value);
  let W = 0, V = 0, narrow = false, lite = false;
  let G = null;
  let A = { enter: [0, 0.65], dock: [0.65, 1], chapters: [1, 2], leave: [2, 3] };
  const wideGeometry = () => {
    const gx = 0.06 * W, capGap = 14, capRow = 28, gapIG = clamp(0.04 * V, 22, 40);
    const vars = {
      "--gx": gx,
      "--rw": 0.36 * W,
      "--iw": 0.36 * W,
      "--gl": 0,
      "--tx": 0.08 * W,
      "--tw": 0.42 * W,
      "--cg": clamp(0.12 * V, 64, 120),
      ...typeVars(W, false)
    };
    for (const [name, value] of Object.entries(vars)) set(name, value);
    const introH = intro.offsetHeight;
    let bw = 0.26 * W;
    const maxH = V - 0.1 * V - introH - gapIG - capGap - capRow;
    if (1.25 * bw > maxH) bw = Math.max(120, maxH / 1.25);
    const bh = 1.25 * bw, sw = bw * (0.09 / 0.26), gy = introH + gapIG;
    const R = gy + bh + capGap + capRow, T = clamp((V - R) / 2, 0.05 * V, 0.14 * V), pt = Math.max(T, 56);
    const big = { x: 0, y: 0, w: bw };
    const small = { x: bw * (1 + 0.04 / 0.26) - sw, y: bw * (0.035 / 0.26), w: sw };
    const ew = 0.6 * bw;
    const exit = { x: 0.2 * bw - ew / 2, y: bh / 2 + 0.25 * bw - 1.25 * ew / 2, w: ew };
    const side = { x: bw + 0.022 * W, y: 0.32 * bh, w: 0.46 * bw };
    Object.assign(vars, { "--rt": T, "--pt": pt, "--pb": Math.max(56, 0.1 * V), "--rh": R, "--gy": gy, "--bw": bw, "--bh": bh, "--my": gy + bh + capGap, "--mw": bw * (1 + 0.04 / 0.26) });
    return { T, R, f0: 0.6, bw, bh, big, small, exit, enter: [big, side], riseBy: 0.22 * V, vars };
  };
  const narrowGeometry = () => {
    const gx = Math.max(16, 0.05 * W), Bh = 0.34 * V, padY = 12, capGap = 8, capRow = 22;
    let bh = Bh - padY - capGap - capRow - 10, bw = 0.8 * bh;
    if (bw > 0.5 * W) {
      bw = 0.5 * W;
      bh = 1.25 * bw;
    }
    const sw = 0.48 * bw;
    const big = { x: 0, y: 0, w: bw };
    const small = { x: bw + 12, y: 0, w: sw };
    const ew = 0.6 * bw;
    const exit = { x: 0.26 * bw - ew / 2, y: bh / 2 + 0.1 * bw - 1.25 * ew / 2, w: ew };
    const side = { x: bw + 12, y: 0.22 * bh, w: Math.min(0.6 * bw, (bh - 0.22 * bh) / 1.25) };
    const vars = {
      "--gx": gx,
      "--pt": Math.max(40, 0.06 * V),
      "--pb": Math.max(48, 0.1 * V),
      "--rt": 0,
      "--rw": "auto",
      "--rh": Bh,
      "--ig": 16,
      "--gy": padY,
      "--gl": gx,
      "--bw": bw,
      "--bh": bh,
      "--my": padY + bh + capGap,
      "--mw": W - 2 * gx,
      "--iw": "auto",
      "--tx": gx,
      "--tw": "auto",
      "--cg": clamp(0.1 * V, 56, 96),
      ...typeVars(W, true)
    };
    return { T: 0, R: Bh, f0: Bh / V + 0.42, bw, bh, big, small, exit, enter: [big, side], riseBy: 0.15 * V, vars };
  };
  const measure = () => {
    W = root.clientWidth || 1;
    V = viewH();
    narrow = W < NARROW;
    root.classList.toggle("is-narrow", narrow);
    host.dataset.mode = narrow ? "narrow" : "wide";
    if (narrow && intro.parentNode !== section) section.insertBefore(intro, stage);
    if (!narrow && intro.parentNode !== rail) rail.insertBefore(intro, group);
    const g = narrow ? narrowGeometry() : wideGeometry();
    for (const [name, value] of Object.entries(g.vars)) set(name, value);
    set("--tpt", 0);
    set("--tpb", 0);
    set("--c3x", 0);
    const top0 = section.getBoundingClientRect().top;
    const rel = (el) => el.getBoundingClientRect().top - top0;
    g.unborn = { x: g.small.x + g.small.w / 2, y: g.small.y + 1.25 * g.small.w / 2, w: 0 };
    const yRail = rel(stage);
    const sStick = 1 + (yRail - g.T) / V, dockStart = sStick - DOCK;
    const swapAt = (k) => 1 - g.f0 + rel(chapters[k].title) / V;
    const padTop = Math.max(0, (sStick + LEAD - swapAt(1)) * V);
    set("--tpt", padTop);
    set("--c3x", Math.max(0, (swapAt(1) + swapLen + BETWEEN - swapAt(2)) * V));
    for (const ch of chapters) {
      ch.top = rel(ch.el);
      ch.height = ch.el.offsetHeight;
    }
    const swaps = [1, 2].map((k) => {
      const a = swapAt(k);
      return [a, a + swapLen];
    });
    const lastBottom = rel(words) + words.offsetHeight;
    const pb = parseFloat(g.vars["--pb"]) || 0;
    const reach = swaps[1][1] + REACH + 1 - (g.T + g.R + pb) / V;
    const sU = Math.max(swaps[1][1] + HOLD_LAST, 1 + (lastBottom - g.T - g.R) / V, reach);
    set("--tpb", Math.max(0, g.T + g.R + V * (sU - 1) - lastBottom));
    const end = Math.max(sU + 0.3, 1 + section.offsetHeight / V);
    A = { enter: [0, dockStart], dock: [dockStart, sStick], chapters: [sStick, sU], leave: [sU, end] };
    const ga = rel(group) / V + 0.05;
    const rise = [0, 1].map((k) => {
      const r1 = Math.min(ga + 0.5 + 0.06 * k, sStick);
      return [Math.min(ga + 0.06 * k, r1 - 0.25), r1];
    });
    const ir = 1 - 0.92 + rel(intro) / V;
    const top1 = section.getBoundingClientRect().top;
    const at = (el) => el.getBoundingClientRect().top - top1;
    const wordsTop = at(words);
    const numY = chapters.map((ch) => {
      const r = ch.el.querySelector(".num").getBoundingClientRect();
      return r.top - top1 + r.height / 2;
    });
    const lineEnd = at(chapters[ITEMS - 1].el) + chapters[ITEMS - 1].el.offsetHeight;
    for (const row of rows) row.y = at(row.el);
    set("--thx", -clamp(0.025 * W - 4, 14, 34));
    set("--thy", numY[0] - wordsTop);
    set("--thh", Math.max(0, lineEnd - numY[0]));
    nodes.forEach((node, k) => node.style.setProperty("--ny", px(numY[k] - numY[0])));
    const pan = [[rise[0][0], swaps[0][1]], [rise[1][0], swaps[1][1]], [swaps[0][0], sU + (g.T + g.R) / V]];
    const traceEnd = 1 + (lineEnd - (narrow ? TIP_N : TIP) * V) / V;
    const close = [Math.max(swaps[1][1], Math.min(traceEnd, sU) - 0.08), sU + Math.min(0.5, (g.T + g.R) / V)];
    G = {
      ...g,
      swaps,
      sStick,
      dockStart,
      introRise: [ir, ir + 0.3],
      lift: 0.04 * V,
      rise,
      trace: { y0: numY[0], y1: lineEnd, nodes: numY },
      pan,
      close,
      lag: narrow ? 0 : Math.max(0, Math.min(LAG * V, pb - 16))
    };
    written.clear();
  };
  const actAt = (x) => x < A.enter[1] ? "enter" : x < A.dock[1] ? "dock" : x < A.chapters[1] ? "chapters" : "leave";
  const rankState = (rho) => {
    const { big, small, exit, unborn } = G;
    if (lite) {
      if (rho >= 2 || rho <= -1) return { b: big, o: 0 };
      if (rho >= 1) return { b: small, o: segment(2 - rho, 0.5, 1) };
      if (rho >= 0) {
        const v = 1 - rho;
        return v < 0.5 ? { b: small, o: 1 - segment(v, 0, 0.5) } : { b: big, o: segment(v, 0.5, 1) };
      }
      return { b: big, o: 1 };
    }
    if (rho >= 2) return { b: unborn, o: 0 };
    if (rho <= -1) return { b: exit, o: 0 };
    if (rho >= 1) return { b: mixBox(unborn, small, outCubic(segment(2 - rho, 0.3, 1))), o: 1 };
    if (rho >= 0) return { b: mixBox(small, big, inOutCubic(1 - rho)), o: 1 };
    return { b: mixBox(big, exit, inOutCubic(-rho)), o: 1 - segment(-rho, 0.1, 0.8) };
  };
  const paint = (frame, { b, o }) => {
    const off = b.w < 0.5 || o < 4e-3;
    put(frame.el, "visibility", off ? "hidden" : "");
    put(frame.el, "opacity", fix(o));
    if (off) return false;
    put(frame.el, "transform", `translate3d(${px(b.x)},${px(b.y)},0) scale(${(b.w / G.bw).toFixed(4)})`);
    return true;
  };
  let sCap = Infinity;
  const passAt = (y) => 1 + (y - (narrow ? TIP_N : TIP) * V) / V;
  const traceLayer = (s2) => {
    const T = G.trace;
    const t0 = passAt(T.y0), t1 = Math.max(t0 + 1e-3, Math.min(passAt(T.y1), sCap));
    const th = segment(s2, t0, t1);
    put(threadInk, "--th", fix(th));
    if (narrow) put(bandBar, "--bp", fix(segment(s2, t0, Math.max(t0 + 1e-3, Math.min(A.leave[0], sCap)))));
    const tip = T.y0 + th * (T.y1 - T.y0);
    nodes.forEach((node, k) => put(node, "--n", fix(clamp((tip - T.nodes[k]) / NODE_PX))));
    for (const row of rows) {
      let a = passAt(row.y), b = a + RULE;
      if (b > sCap) {
        b = sCap;
        a = b - RULE;
      }
      const r = segment(s2, a, b);
      put(row.el, "--r", fix(r));
      put(row.el, "--rt", fix(1 - segment(r, 0.7, 1)));
    }
  };
  const leaveOf = (s2) => segment(s2, G.close[0], G.close[1]);
  const innerOf = (k, rho, s2) => {
    const u = segment(s2, G.pan[k][0], G.pan[k][1]);
    const push = leaveOf(s2);
    return { py: px(G.bh * PAN * (1 - 2 * u)), pz: (ZOOM + ZOOM_SMALL * (1 - clamp(1 - Math.abs(rho))) + ZOOM_LEAVE * push).toFixed(4) };
  };
  let lastAct = "", current = -1;
  const render = (s2) => {
    const act = actAt(s2);
    if (act !== lastAct) {
      host.dataset.act = act;
      lastAct = act;
    }
    root.classList.toggle("is-moving", s2 > 0 && s2 < A.dock[1]);
    const e = outCubic(segment(s2, G.introRise[0], G.introRise[1]));
    put(intro, "opacity", fix(e));
    put(intro, "transform", e >= 0.9999 ? "none" : `translate3d(0,${px(G.lift * (1 - e))},0)`);
    const d = inOutCubic(segment(s2, A.dock[0], A.dock[1]));
    const c = segment(s2, G.swaps[0][0], G.swaps[0][1]) + segment(s2, G.swaps[1][0], G.swaps[1][1]);
    for (const frame of frames) {
      const rho = frame.k - c;
      let state = rankState(rho);
      if (frame.k < 2 && s2 < A.dock[1]) {
        const p = segment(s2, G.rise[frame.k][0], G.rise[frame.k][1]);
        const at = frame.k === 0 ? G.enter[0] : mixBox(G.enter[1], state.b, d);
        state = { b: { ...at, y: at.y + G.riseBy * (1 - outCubic(p)) }, o: segment(p, 0, 0.35) };
      }
      if (paint(frame, state)) {
        const p = lite ? { py: "0px", pz: "1" } : innerOf(frame.k, rho, s2);
        put(frame.el, "--py", p.py);
        put(frame.el, "--pz", p.pz);
      }
    }
    const lag = lite ? 0 : G.lag * leaveOf(s2);
    const shift = lag > 0.05 ? `translate3d(0,${px(lag)},0)` : "none";
    put(group, "transform", shift);
    put(meta, "transform", shift);
    traceLayer(s2);
    const p0 = segment(s2, G.rise[0][0], G.rise[0][1]);
    put(meta, "opacity", fix(Math.max(segment(p0, 0.35, 0.75), segment(s2, A.dock[1] - 0.22, A.dock[1]))));
    for (const cap of caps) put(cap.el, "opacity", fix(clamp((0.5 - Math.abs(cap.k - c)) / CAP_HANDOFF)));
    dots.forEach((dot, k) => put(dot, "--on", fix(clamp(1 - Math.abs(k - c)))));
    if (narrow) put(bandBg, "opacity", fix(d));
    const now = clamp(Math.round(c), 0, ITEMS - 1);
    if (now !== current) {
      current = now;
      host.dataset.current = String(now);
    }
    if (s2 >= A.dock[1] && s2 <= A.leave[0]) sample();
  };
  const JUMP = 0.3;
  const read = () => {
    const top = section.getBoundingClientRect().top, unit = Math.max(1, V);
    sCap = (V - top + maxScroll() - window.scrollY) / unit;
    return clamp((V - top) / unit, 0, A.leave[1] + 0.1);
  };
  let s = 0, target = 0, chase = null, primed = false, visible = true, lastTick = 0;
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
    if (!primed || glide <= 0 || Math.abs(target - s) > JUMP) {
      halt();
      primed = true;
      s = target;
      render(s);
      return;
    }
    if (chase) return;
    lastTick = 0;
    chase = scope.loop((time, delta) => {
      const dt = lastTick ? Math.max(0, time - lastTick) : delta;
      lastTick = time;
      s = approach(s, target, dt, glide);
      if (Math.abs(s - target) < 5e-4) {
        s = target;
        halt();
      }
      render(s);
    });
  };
  let sampled = false;
  const setLite = (on) => {
    lite = on;
    root.classList.toggle("is-lite", on);
    written.clear();
    if (primed) render(s);
  };
  function sample() {
    if (sampled || lite) return;
    sampled = true;
    let sum = 0, frameCount = 0, began = 0;
    const stop = scope.loop((time, delta) => {
      if (!began) {
        began = time;
        return;
      }
      sum += delta;
      frameCount++;
      if (time - began > 1500) {
        stop();
        if (frameCount && sum / frameCount > LITE_MS) setLite(true);
      }
    });
  }
  measure();
  passProgress(scope, section, onScroll, { smooth: 0 });
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) snap();
    }
  }, { rootMargin: "25% 0px" });
  seen.observe(section);
  scope.observe(seen);
  const relayout = () => {
    const y = window.scrollY;
    measure();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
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
  const scrollFor = (at) => section.getBoundingClientRect().top + window.scrollY - V + at * V;
  const inAct = (name, at) => A[name][0] + at * (A[name][1] - A[name][0]);
  const holdS = (k) => {
    const ch = chapters[k], mid = narrow ? (G.R + V) / 2 : V / 2;
    const want = 1 + (ch.top + ch.height / 2 - mid) / V;
    const lo = k === 0 ? A.dock[1] + 0.02 : G.swaps[k - 1][1] + 0.03;
    const hi = k === ITEMS - 1 ? A.chapters[1] - 0.02 : G.swaps[k][0] - 0.03;
    return clamp(want, lo, Math.max(lo, hi));
  };
  const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
  const locate = (id) => {
    check();
    let at;
    if (id === "second" || id === "chapters") at = holdS(1);
    else {
      const [name, where] = PREVIEW[id] || [id, ACT_FOCUS[id]];
      if (!A[name] || where === void 0) return null;
      at = inAct(name, where);
    }
    return Math.min(Math.max(0, scrollFor(at)), maxScroll());
  };
  const goTo = (at) => {
    window.scrollTo({ top: Math.min(Math.max(0, scrollFor(at)), maxScroll()), behavior: "instant" });
    snap();
  };
  return {
    refresh() {
      known = `${root.clientWidth}x${viewH()}`;
      relayout();
    },
    reveal(path) {
      const m = /^chapters\.(\d+)\./.exec(path);
      if (m && +m[1] < ITEMS) return goTo(holdS(+m[1]));
      goTo(inAct("enter", ACT_FOCUS.enter));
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
  glideOf,
  setup,
  swapOf,
  timeline
};
