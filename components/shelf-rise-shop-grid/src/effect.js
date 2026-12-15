import { clamp } from "./runtime/ease.js";
import { artOf, artHtml, spinner, riseUnits, THETA0, EMPTY_JAR } from "./art.js";
const CATS = 6, SORTS = 3;
const MIN_PRODUCTS = 4, MAX_PRODUCTS = 24, DEFAULT_PRODUCTS = 12, SLOTS = 12;
const SPANS = [["head", 0, 0.43], ["shelf", 0.43, 1.93], ["foot", 1.93, 2.14]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.35, shelf: 0.4, foot: 0.6 };
const PREVIEW_POINTS = { grid: ["shelf", 0.2], filtered: ["shelf", 0.25], sorted: ["shelf", 0.3], "card-hover": ["shelf", 0.2], empty: ["shelf", 0.25] };
const R_AT = 0.98, R_TO = 0.62, T_SPAN = 1.6, STAG = 0.34, U_FROM = 0.22, U_LEN = 0.4, SWING = 70;
const FLIP_AT = 140, FLIP_MS = 420, LIFT_PX = 8, LEAVE_MS = 200, ENTER_AT = 220, ENTER_MS = 520, ENTER_STEP = 40, ENTER_SPREAD = 360, BOARD_MS = 260;
const PLANK_OUT = 220, PLANK_IN = 260, PLANK_AT = 160, SPIN_IN = 900, SPIN_OUT = 700, SWAY_MS = 600;
const HEIGHT_MS = 340, COUNT_MS = 240, SLAB_MS = 300, SLAB_OVER = 2, SORT_STEP = 20, SORT_MAX = 300, UL_MS = 260;
const IN_STEP = 70, IN_MS = 480, IN_PX = 14, ROW_IN_STEP = 35, ROW_IN_PX = 12, LITE_MS = 400, LITE_PX = 12;
const JUMP = 0.3, POLL = 150, STALL = 100;
const SHOW_AT = { head: 0.2, shelf: 0.15, foot: 0.2 };
const EASE = "cubic-bezier(.2,.7,.2,1)", SINK_EASE = "cubic-bezier(.42,0,1,1)", FLIP_EASE = "cubic-bezier(.45,0,.2,1)";
const SLAB_EASE = "cubic-bezier(.3,.9,.3,1)";
const PLANK = { wide: { top: 7, front: 20, edge: 2, out: 12, bw: 18, bh: 22 }, narrow: { top: 5, front: 14, edge: 2, out: 8, bw: 12, bh: 14 } };
const KNOTS = [0.22, 0.63, 0.41, 0.78, 0.3, 0.55];
const outCubic = (t) => 1 - (1 - t) ** 3;
const smooth = (t) => t * t * (3 - 2 * t);
const spinEase = /* @__PURE__ */ (() => {
  const x1 = 0.45, y1 = 0, x2 = 0.2, y2 = 1;
  const bx = (t) => 3 * (1 - t) * (1 - t) * t * x1 + 3 * (1 - t) * t * t * x2 + t * t * t;
  const by = (t) => 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t;
  return (x) => {
    let lo = 0, hi = 1;
    for (let i = 0; i < 20; i++) {
      const mid = (lo + hi) / 2;
      if (bx(mid) < x) lo = mid;
      else hi = mid;
    }
    return by((lo + hi) / 2);
  };
})();
const WOBBLE = [[0.72, 0], [0.8, 3], [0.88, -1.6], [0.95, 0.6], [1, 0]];
const wobbleAt = (u) => {
  if (u <= 0.72 || u >= 1) return 0;
  for (let i = 1; i < WOBBLE.length; i++) if (u <= WOBBLE[i][0]) {
    const [a, va] = WOBBLE[i - 1], [b, vb] = WOBBLE[i];
    return va + (vb - va) * (u - a) / (b - a);
  }
  return 0;
};
const BRACKET_L = '<svg viewBox="0 0 18 22" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="bkp" d="M0 0h18v3H3v17.5a1.5 1.5 0 0 1-3 0Z"/><path class="bks" d="M2.5 16.5 15.5 2.5"/></svg>';
const BRACKET_R = '<svg viewBox="0 0 18 22" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path class="bkp" d="M18 0H0v3h15v17.5a1.5 1.5 0 0 0 3 0Z"/><path class="bks" d="M15.5 16.5 2.5 2.5"/></svg>';
function grainSvg(w, h, ri, narrow) {
  let d = "";
  [0.35, 0.7].forEach((p, j) => {
    const y0 = +(h * p).toFixed(2);
    d += `M0 ${y0}`;
    for (let x = 0; x < w; x += 96) {
      const x1 = Math.min(w, x + 96), amp = 1.1 * Math.sin(x / 96 * 1.3 + ri * 1.7 + j * 2.3);
      d += `Q${((x + x1) / 2).toFixed(1)} ${(y0 + amp).toFixed(2)} ${x1.toFixed(1)} ${y0}`;
    }
  });
  const kx = (KNOTS[ri % KNOTS.length] * w).toFixed(1), rx = narrow ? 4 : 5, ry = narrow ? 2 : 2.5;
  return `<svg width="${w.toFixed(1)}" height="${h}" viewBox="0 0 ${w.toFixed(1)} ${h}" aria-hidden="true" focusable="false"><path class="pgr" d="${d}"/><ellipse class="pgr" cx="${kx}" cy="${(h * 0.52).toFixed(2)}" rx="${rx}" ry="${ry}"/></svg>`;
}
const DEF = {
  paper: "#f5f0e8",
  ink: "#221d18",
  muted: "#6a6057",
  tile: "#ebe3d6",
  tileDim: "#e0dbd3",
  tileShadow: "#d6ccbd",
  shelf: "#9c6a43",
  tint: "#e6dccb",
  line: "#d8cdbd",
  line2: "#a89c8c",
  accent: "#b9472a",
  onAccent: "#fbf7f1",
  glaze1: "#2a48b0",
  glaze2: "#e36a3c",
  glaze3: "#93b39c",
  glaze4: "#8e3b26",
  glaze5: "#e9dfcd",
  glaze6: "#e8c25a",
  glazeDim: "#c9c2b8",
  base: "#f7f5f0",
  text: "#1d1b20",
  subtle: "#5e5a63",
  rule: "#ddd8cf",
  highlight: "#b4532a",
  surface: "#fffdf9"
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
const room = (bg, fg, min) => lift(bg, fg, min);
const liftAll = (colour, bgs, min) => {
  let x = colour;
  for (let i = 0; i < 3; i++) for (const bg of bgs) x = lift(x, bg, min);
  return x;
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
const deriveGlazes = (acc, tx, pg) => [acc, hueTurn(acc, 35), desat(hueTurn(acc, -60), 0.5), mixRgb(tx, acc, 0.35), mixRgb(tx, pg, 0.16), mixRgb(pg, hueTurn(acc, 70), 0.25)];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, tl, td, ts, ti, ln, l2, acc, oa0, gl, gd, sh;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const light = luminance(pg) > 0.4;
    tl = mixRgb(tx, pg, 0.07);
    td = mixRgb(tx, pg, 0.11);
    ts = light ? mixRgb(tx, tl, 0.14) : mixRgb(BLACK, tl, 0.3);
    acc = get("highlight");
    ti = mixRgb(acc, pg, 0.14);
    ln = mixRgb(tx, pg, 0.15);
    l2 = mixRgb(tx, pg, 0.36);
    mu = mixRgb(tx, pg, 0.6);
    oa0 = best(acc, [tx, pg]);
    gl = deriveGlazes(acc, tx, pg);
    gd = mixRgb(tx, pg, 0.24);
    sh = lift(lift(mixRgb(tx, acc, 0.4), pg, 2.4), tl, 1.6);
  } else {
    pg = get("paper");
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
    tl = get("tile");
    if (contrast(tl, pg) < 1.04) tl = mixRgb(tx, pg, 0.07);
    td = get("tileDim");
    ts = get("tileShadow");
    if (contrast(ts, tl) < 1.04) ts = mixRgb(tx, tl, 0.14);
    ti = get("tint");
    ln = get("line");
    l2 = get("line2");
    if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.36);
    if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.15);
    mu = get("muted");
    acc = get("accent");
    if (contrast(acc, pg) < 1.6) acc = lift(acc, pg, 3);
    oa0 = get("onAccent");
    gl = [1, 2, 3, 4, 5, 6].map((n) => get(`glaze${n}`));
    gd = get("glazeDim");
    if (gl.filter((g) => contrast(g, tl) < 1.12).length >= 3) {
      gl = deriveGlazes(contrast(gl[0], tl) >= 1.6 ? gl[0] : lift(gl[0], tl, 2.2), tx, pg).map((g) => contrast(g, tl) >= 1.18 ? g : lift(g, tl, 1.3));
    }
    if (contrast(gd, tl) < 1.08) gd = mixRgb(tx, tl, 0.25);
    sh = get("shelf");
  }
  tl = room(tl, tx, 7);
  if (dist(sh, tl) < 40) {
    const s0 = sh;
    for (let p = 0.1; p <= 1.001 && dist(sh, tl) < 40; p += 0.1) sh = mixRgb(tx, s0, p);
  }
  const dark = luminance(pg) <= 0.4;
  const pt = dark ? mixRgb(WHITE, sh, 0.18) : mixRgb(pg, sh, 0.32);
  const pe = mixRgb(dark ? BLACK : tx, sh, 0.3);
  const pgr = mixRgb(tx, sh, 0.14);
  const pgl = mixRgb(dark ? WHITE : pg, sh, 0.55);
  td = room(td, tx, 7);
  ti = room(ti, tx, 7);
  mu = liftAll(mu, [pg, ti, td, tl], 4.5);
  const bf = lift(best(tx, [pg, tl]), tx, 4.5);
  const oa = best(acc, [oa0, tx, pg]);
  const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
  const hb = mixRgb(tx, ac, 0.12);
  const hf = lift(best(hb, [oa, tx, pg]), hb, 4.5);
  const hl = luminance(pg) > 0.4 ? pg : mixRgb(WHITE, tl, 0.7);
  const out = { pg, tx, mu, tl, td, ts, ti, ln, l2, ac, oa, hb, hf, ad: acc, bf, hl, gd, sh, pt, pe, pgr, pgl };
  gl.forEach((g, i) => {
    out[`g${i + 1}`] = g;
  });
  return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const GLAZE_CSS = [1, 2, 3, 4, 5, 6].map((n) => `.c${n}{fill:var(--k-g${n})}.k${n}{fill:color-mix(in srgb,var(--k-g${n}) 72%,#000)}`).join("");
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(64px,8cqi,120px) * var(--k-d)) clamp(16px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--tile)}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1240px;margin:0 auto;border:0 solid var(--tile-dim);border-left-color:var(--tile-shadow);border-right-color:var(--tint);border-bottom-color:var(--line)}
.head{max-inline-size:760px;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--on-accent);border-bottom-color:var(--glaze1)}
.eb{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;color:var(--k-tx)}
.ebt{display:block;min-inline-size:0;text-transform:uppercase;overflow-wrap:anywhere}
.sq{flex:none;inline-size:10px;block-size:10px;border-radius:2px;background:var(--k-ad)}
.heading{margin:0;font:400 clamp(36px,4cqi,60px)/1.04 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:16px 0 0;max-inline-size:560px;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .heading{font-size:32px;line-height:1.08}
.narrow .intro{font-size:15.5px}
.shelf{display:grid;grid-template-columns:216px minmax(0,1fr);column-gap:40px;align-items:start;margin-top:calc(48px * var(--k-d));
  border:0 solid var(--glaze2);border-left-color:var(--glaze3);border-right-color:var(--glaze4);border-bottom-color:var(--glaze5)}
.shelf.norail,.narrow .shelf{grid-template-columns:minmax(0,1fr)}
.narrow .shelf{row-gap:22px}
.main{min-inline-size:0;border:0 solid var(--glaze6);border-left-color:var(--glaze-dim);border-right-color:var(--base);border-bottom-color:var(--text)}
.rail{position:sticky;top:max(96px,12vh);min-inline-size:0}
.rail.free,.still .rail,.narrow .rail{position:static}
.fl{display:block;padding-bottom:14px;border-bottom:1px solid var(--k-ln);font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.cats{position:relative;display:flex;flex-direction:column}
.slab{position:absolute;left:0;right:0;top:0;block-size:44px;border-radius:var(--k-r10);background:var(--k-ti);pointer-events:none;transform-origin:0 50%;will-change:transform}
.cat{position:relative;z-index:1;display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;min-block-size:44px;padding:10px;margin:0;border:0;border-bottom:1px solid var(--k-ln);
  background:transparent;color:var(--k-tx);font:500 15px/1.3 ${BODY};text-align:left;cursor:pointer;transition:transform 90ms}
.cat .cn{flex:1 1 7em;min-inline-size:0;overflow-wrap:anywhere;transition:transform .2s}
.hv .cat:hover .cn{transform:translateX(4px)}
.dot{position:relative;flex:none;inline-size:9px;block-size:9px;border-radius:50%;border:1.5px solid var(--k-l2);transition:border-color .16s}
.dot b{position:absolute;inset:-1.5px;border-radius:50%;background:var(--k-tx);transform:scale(0);transition:transform 160ms cubic-bezier(.4,0,.6,1)}
.cat[aria-checked="true"] .dot,.hv .cat:hover .dot{border-color:var(--k-tx)}
.cat[aria-checked="true"] .dot b{transform:none;transition:transform 220ms cubic-bezier(.2,.9,.3,1.25) 80ms}
.cc{flex:none;margin-inline-start:auto;font:500 12px/1.2 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-mu);white-space:nowrap}
.cat[aria-checked="true"] .cc{color:var(--k-tx)}
.narrow .fl{border-bottom:0;padding-bottom:10px}
.narrow .cats{flex-direction:row;flex-wrap:wrap;gap:8px}
.narrow .slab{display:none}
.narrow .cat{min-block-size:36px;padding:6px 12px;border:1px solid var(--k-l2);border-radius:var(--k-r6);font-size:14px;transition:background-color 160ms,border-color 160ms,transform 90ms}
.narrow .cat[aria-checked="true"]{background:var(--k-ti);border-color:var(--k-tx)}
.narrow .cat .cn{flex:0 1 auto}
.narrow .cc{font-size:11px}
.bar{position:relative;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px 24px;min-block-size:40px;margin-bottom:28px;border-bottom:1px solid var(--k-ln)}
.count{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .45em;margin:0;padding:10px 0;font:500 13px/1.3 ${MONO};color:var(--k-tx)}
.cw{position:relative;display:inline-block;overflow:hidden;block-size:1.3em;vertical-align:bottom;font-variant-numeric:tabular-nums}
.cw>span{display:block;white-space:nowrap}
.cw>span+span{position:absolute;left:0;top:0}
.sn{color:var(--k-mu);white-space:nowrap}
.sn .snl{text-transform:lowercase}
.bar.nocount{justify-content:flex-end}
.bar .keep{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0;pointer-events:none}
.sn.off{display:inline-block;inline-size:0;margin-inline-start:-.45em;overflow:hidden;vertical-align:bottom;clip-path:inset(50%)}
.cnn.off{display:inline-block;inline-size:0;overflow:hidden;vertical-align:bottom;white-space:nowrap;clip-path:inset(50%)}
.sort{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}
.sl{font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu)}
.sorts{position:relative;display:flex;gap:18px}
.so{margin:0;padding:10px 0;border:0;background:none;color:var(--k-mu);font:500 14px/1.2 ${BODY};cursor:pointer;white-space:nowrap;transition:color .16s,transform 90ms}
.so[aria-checked="true"],.hv .so:hover{color:var(--k-tx)}
.ul{position:absolute;left:0;bottom:4px;inline-size:100px;block-size:2px;background:var(--k-tx);transform-origin:0 50%;pointer-events:none}
.narrow .bar{display:block;padding-bottom:4px}
.narrow .sort{display:block}
.narrow .sl{display:block;margin-top:2px}
.narrow .sorts{display:grid;grid-template-columns:repeat(var(--ns,3),minmax(0,1fr));gap:0 8px}
.narrow .so{font-size:13.5px;white-space:normal;text-align:center}

.gbox{position:relative;border:0 solid var(--shelf)}
.planks{position:absolute;left:0;right:0;top:0;bottom:0;z-index:0;pointer-events:none}
.prow{position:absolute;left:calc(var(--po) * -1);right:calc(var(--po) * -1);top:0;block-size:calc(var(--pkh) + var(--bh) + 8px)}
.prow.mv{transition:transform ${FLIP_MS}ms ${FLIP_EASE}}
.plank{position:relative;z-index:1;block-size:var(--pkh);border-radius:3px;box-shadow:0 14px 18px -14px color-mix(in srgb,var(--k-tx) 40%,transparent)}
.pt{block-size:var(--ptop);border-radius:3px 3px 0 0;background:var(--k-pt)}
.pf{position:relative;block-size:var(--pfr);background-color:var(--k-sh);overflow:hidden}
.pf svg{position:absolute;left:0;top:0;display:block}
.pgr{fill:none;stroke:var(--k-pgr);stroke-width:1}
.pe{block-size:2px;border-radius:0 0 3px 3px;background:var(--k-pe)}
.bk{position:absolute;top:calc(var(--pkh) - 1px);display:block;inline-size:var(--bw);block-size:var(--bh)}
.bk.l{left:14px;transform-origin:0 0}
.bk.r{right:14px;transform-origin:100% 0}
.bk svg{display:block;inline-size:100%;block-size:100%;overflow:visible}
.bkp{fill:var(--k-l2)}
.bks{fill:none;stroke:var(--k-l2);stroke-width:2.2px;stroke-linecap:round;vector-effect:non-scaling-stroke}
.narrow .bks{stroke-width:1.6px}
.grid{position:relative;z-index:1;display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));align-items:start;column-gap:24px;row-gap:calc(48px * var(--k-d));margin:0;padding:0;list-style:none;
  border:0 solid var(--subtle);border-left-color:var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.narrow .grid{column-gap:12px;row-gap:calc(32px * var(--k-d))}
.cell{position:relative;overflow:hidden;min-inline-size:0;margin:-4px;padding:4px}
.cell.moving{overflow:visible;z-index:2}
.cell.leaving{position:absolute;margin:0;z-index:0}

.cell.gone{display:none;clip-path:inset(0 0 100% 0)}
.emptyc{grid-column:span var(--es,2)}
.card{position:relative}
.lift{display:flex;flex-direction:column}

.tile{order:1;position:relative;cursor:pointer;overflow:hidden;aspect-ratio:1/1.15;border-radius:var(--k-r) var(--k-r) 0 0;background:var(--k-tl);transition:background-color .2s}
.narrow .tile{aspect-ratio:1/1.2}
.pk{order:2;position:relative;block-size:var(--pkh)}
.pk i{position:absolute;left:0;right:0;top:2px;block-size:2px;background:var(--k-pgl);transform:scaleX(0);transform-origin:100% 50%;transition:transform 360ms cubic-bezier(.4,0,.2,1)}
.hov .pk i{transform:none;transform-origin:0 50%}
.still .pk i{transition:none}
.txt{order:3;position:relative;padding-top:28px}
.narrow .txt{padding-top:20px}
.r1{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.nm{flex:1 1 auto;min-inline-size:0;margin:0;padding-top:1px;font:500 15.5px/1.3 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;transition:color .2s}
.nl{color:inherit;text-decoration:none}
a.nl{padding-block:3px}
a.nl::after{content:"";position:absolute;inset:0;z-index:1}

.pr{position:relative;flex:none;display:inline-flex;align-items:center;block-size:24px;padding:0 10px 0 20px;border:1px solid var(--k-l2);border-radius:4px;background:var(--k-tl);
  white-space:nowrap;font:500 14px/1 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-tx);rotate:-2deg;transform-origin:9px 50%;transition:background-color .2s,color .2s}
.pr::before{content:"";position:absolute;left:6px;top:calc(50% - 2.5px);inline-size:5px;block-size:5px;border-radius:50%;background:var(--k-pg);box-shadow:inset 0 0 0 1px var(--k-l2)}
.pr::after{content:"";position:absolute;right:calc(100% - 9px);bottom:calc(50% + 2px);inline-size:10px;block-size:18px;border:solid var(--k-l2);border-width:1px 1px 0 0;border-radius:0 10px 0 0}
.pr.wrap{display:inline-block;max-inline-size:100%;block-size:auto;min-block-size:24px;padding-block:4px;white-space:normal;line-height:1.3;overflow-wrap:anywhere}
.r1.stack{display:block}
.r1.stack .pr{margin-top:8px}
.note{margin:6px 0 0;font:400 13.5px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .r1{display:block}
.narrow .pr{block-size:22px;margin-top:8px;font-size:13px}
.narrow .note{font-size:12.5px}
.film{display:flex;inline-size:200%;block-size:100%;transition:transform 480ms cubic-bezier(.65,0,.25,1)}
.ph{flex:0 0 50%;block-size:100%}
.ph.solo{position:relative;flex-basis:100%;inline-size:100%}
.hov.alt .film,.peek .film{transform:translateX(-50%)}
.ph>img{transition:transform 600ms cubic-bezier(0,0,.2,1),filter .2s}
.hov.zoom .ph1>img{transform:scale(1.04)}
.art{position:absolute;inset:0;inline-size:100%;block-size:100%;pointer-events:none}
.obj{position:absolute;inset:0;pointer-events:none;transform-origin:50% calc(100% - 2px)}
.hold{position:absolute;inset:0;transition:transform 420ms cubic-bezier(.3,1.3,.5,1)}
.shm{transition:transform 420ms cubic-bezier(.3,1.3,.5,1)}
.hov.drawn .ph1 .hold{transform:translateY(-6px)}
.hov.drawn .ph1 .shm{transform:translate(2.6px,-2.6px)}
.still .film,.still .hold,.still .shm,.still .ph>img{transition:none}
.still .hov.drawn .ph1 .hold,.still .hov.drawn .ph1 .shm,.still .hov.zoom .ph1>img{transform:none}
.sh{fill:var(--k-ts)}
${GLAZE_CSS}
.cb{fill:var(--k-g5)}.kb{fill:color-mix(in srgb,var(--k-g5) 80%,#3a2a18)}.ko{fill:color-mix(in srgb,var(--k-g5) 90%,#5a4430)}
.s3{fill:none;stroke:var(--k-g3);stroke-width:1.6;stroke-linecap:round}
.h{fill:none;stroke:var(--k-hl);stroke-width:2.2;stroke-linecap:round}
.dk{fill:var(--k-tx);opacity:.15}
.st{fill:color-mix(in srgb,var(--k-g4) 70%,var(--k-tx))}
.sold .tile{background:var(--k-td)}
.sold .ph>img{filter:grayscale(.75)}
.sold .pc [class^="c"]{fill:var(--k-gd)}
.sold .pc [class^="k"],.sold .pc .st{fill:color-mix(in srgb,var(--k-gd) 84%,#000)}
.sold .pc .s3{stroke:var(--k-gd)}
.sold .nm{color:var(--k-mu)}
.sold .pr{background:var(--k-td);color:var(--k-mu)}
.tag{position:absolute;left:12px;top:12px;z-index:2;pointer-events:none;display:inline-flex;align-items:center;max-inline-size:calc(62% - 12px);min-block-size:24px;padding:3px 9px;border-radius:3px;
  background:var(--k-pg);color:var(--k-tx);font:500 10.5px/1.2 ${MONO};letter-spacing:.1em;text-transform:uppercase;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.sold .tag{background:var(--k-tx);color:var(--k-bf)}
.cnum{position:absolute;right:12px;top:17px;z-index:2;pointer-events:none;max-inline-size:calc(34% - 12px);font:500 10.5px/1.2 ${MONO};letter-spacing:.08em;color:var(--k-mu);text-align:right;overflow-wrap:anywhere}
.cnum.num::before{content:"0"}
.narrow .tag{left:8px;top:8px;min-block-size:20px;padding:2px 7px;font-size:9.5px}
.narrow .cnum{right:8px;top:12px;font-size:9.5px}
.bw{position:absolute;left:12px;right:12px;bottom:12px;z-index:2;pointer-events:none}
.bw .add{pointer-events:auto}
.add{position:relative;display:flex;align-items:center;justify-content:center;gap:7px;min-block-size:40px;padding:4px 12px;border-radius:var(--k-r);background:var(--k-tx);color:var(--k-bf);
  font:600 14px/1.2 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transform:translateY(calc(100% + 12px));transition:transform 320ms cubic-bezier(.2,.8,.2,1)}
.hov .add{transform:none;transition-delay:60ms}
.add svg{flex:none;inline-size:10px;block-size:10px}
.bw.below{position:static;margin-top:12px}
.bw.below .add{transform:none;transition:transform 90ms}
.narrow .bw.below .add{min-block-size:36px;font-size:13px}

.ebox{display:flex;flex-direction:column;align-items:center;gap:12px;min-block-size:var(--th,260px);padding:28px 22px 0;border:1.5px dashed var(--k-l2);border-bottom:0;
  border-radius:var(--k-r) var(--k-r) 0 0;background:var(--k-td);text-align:center}
.eart{display:block;flex:none;inline-size:64px;block-size:auto;margin-top:auto}
.eo{fill:none;stroke:var(--k-l2);stroke-width:1.5;stroke-dasharray:4 4}
.et{margin:0;max-inline-size:440px;font:400 24px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.ecta{position:relative;display:inline-flex;align-items:center;gap:8px;min-block-size:40px;padding:6px 18px;border:1.5px solid var(--k-tx);border-radius:var(--k-r);color:var(--k-tx);
  font:600 14px/1.2 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .16s,transform 90ms}
.ecta svg{flex:none;inline-size:14px;block-size:14px}
.hv .ecta:hover{background:var(--k-pg)}
.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:calc(64px * var(--k-d));padding-top:28px;border-top:1px solid var(--k-ln)}
.foot.bare{padding-top:0;min-block-size:2px}
.fnote{flex:0 1 560px;min-inline-size:0;margin:0;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cta{position:relative;display:inline-flex;align-items:center;gap:10px;min-block-size:48px;padding:8px 24px;border-radius:var(--k-r);background:var(--k-ac);color:var(--k-oa);
  font:600 15px/1.2 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s,transform 90ms}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
.hv .cta:hover{background:var(--k-hb);color:var(--k-hf)}
.hv .cta:hover svg{transform:translateX(4px)}
.narrow .foot{display:block}
.narrow .cta{display:flex;justify-content:center;inline-size:100%;margin-top:18px}
.cat:active,.so:active,.ecta:active,.cta:active,.bw.below .add:active,.hov .add:active{transform:scale(.97)}
.head.pend .ein{opacity:0}
.shelf.pend .cat,.shelf.pend .fl,.shelf.pend .slab,.shelf.pend .bar>*{opacity:0}
.foot.pend{opacity:0}
.pendl{opacity:0}
@media print{.ph>img,.obj,.pr,.prow,.bk{translate:none!important;rotate:none!important;scale:none!important;clip-path:none!important}.pr{rotate:-2deg!important}}
`;
const PLUS = '<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M5 1.2v7.6M1.2 5h7.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const filled = (value) => String(value ?? "").trim().length > 0;
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const priceOf = (value) => {
  const m = /\d[\d,]*(?:\.\d+)?/.exec(String(value ?? ""));
  return m ? parseFloat(m[0].replace(/,/g, "")) : Infinity;
};
const hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
const matrixOf = (el) => {
  const t = getComputedStyle(el).transform;
  return t && t !== "none" ? new DOMMatrixReadOnly(t) : null;
};
const tyOf = (el) => matrixOf(el)?.m42 ?? 0;
const txOf = (el) => matrixOf(el)?.m41 ?? 0;
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 24);
  const railOn = motion.rail !== false, sortOn = motion.sort !== false, countsWanted = motion.counts === true;
  const colCap = String(motion.columns) === "3" ? 3 : 4;
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
  const PK = narrow ? PLANK.narrow : PLANK.wide;
  const pkh = PK.top + PK.front + PK.edge;
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `sr${++uid}`;
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const noun = String(config.countNoun ?? "").trim();
  const nounOne = String(config.countNounOne ?? "").trim();
  const pageLang = document.documentElement.lang || void 0;
  const plural = (() => {
    try {
      return new Intl.PluralRules(pageLang);
    } catch {
      return new Intl.PluralRules();
    }
  })();
  const numFmt = (() => {
    try {
      return new Intl.NumberFormat(pageLang);
    } catch {
      return new Intl.NumberFormat();
    }
  })();
  const wordFor = (n) => plural.select(n) === "one" && nounOne || noun || nounOne;
  const countLine = (n) => `${numFmt.format(n)} ${wordFor(n)}`.trim();
  const cats = [];
  for (let n = 0; n < CATS; n++) {
    const name = String(config.categories?.[n]?.name ?? "");
    if (filled(name)) cats.push({ n, name: name.trim() });
  }
  const products = (Array.isArray(config.products) ? config.products : []).slice(0, MAX_PRODUCTS);
  const sampleNames = ctx.sampleNames instanceof Set ? ctx.sampleNames : /* @__PURE__ */ new Set();
  const named = products.map((p) => String(p?.name ?? "").trim()).filter(Boolean);
  const ownShelf = named.length > 0 && named.every((name) => !/^sample\b/i.test(name) && !sampleNames.has(name.toLowerCase()));
  const countsOn = countsWanted && ownShelf && Boolean(noun || nounOne);
  const catOf = (p) => {
    const v = String(p?.cat ?? "").trim();
    if (/^[1-6]$/.test(v)) return cats.some((x) => x.n === Number(v) - 1) ? Number(v) - 1 : null;
    const hit = cats.find((x) => x.name.toLowerCase() === v.toLowerCase());
    return v && hit ? hit.n : null;
  };
  const soldWord = String(config.soldLabel ?? "").trim().toLowerCase();
  const isSold = (p) => Boolean(soldWord) && String(p?.tag ?? "").trim().toLowerCase() === soldWord;
  const options = [];
  const rail = railOn && cats.length > 0;
  if (rail) {
    if (filled(config.allLabel)) options.push({ key: "all", name: String(config.allLabel).trim(), path: "allLabel", n: null });
    for (const x of cats) options.push({ key: x.n, name: x.name, path: `categories.${x.n}.name`, n: x.n });
  }
  const sorts = [];
  for (let n = 0; n < SORTS; n++) {
    const label = String(config.sorts?.[n]?.label ?? "");
    if (filled(label)) sorts.push({ n, label: label.trim() });
  }
  const sortUi = sortOn && sorts.length >= 2;
  const startKey = options.length ? options[0].key : "all";
  const startSort = sortUi ? sorts[0].n : 0;
  let filter = startKey, sortMode = startSort, previewEmpty = false;
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable]]) chapter.classList.toggle(cls, on);
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.style.setProperty("--k-d", String(density));
  chapter.style.setProperty("--k-r", `${radius}px`);
  chapter.style.setProperty("--k-r6", `${Math.min(radius, 6)}px`);
  chapter.style.setProperty("--k-r10", `${Math.min(radius, 10)}px`);
  for (const [key, value] of [["--pkh", pkh], ["--ptop", PK.top], ["--pfr", PK.front], ["--po", PK.out], ["--bw", PK.bw], ["--bh", PK.bh]]) chapter.style.setProperty(key, `${value}px`);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const headIn = [];
  if (filled(config.eyebrow)) {
    const eb = make("p", "eb");
    const sq = hidden(make("i", "sq ein"));
    const ebt = ctx.text("span", "ebt ein", "eyebrow");
    eb.append(sq, ebt);
    head.append(eb);
    headIn.push(sq, ebt);
  }
  const heading = ctx.text("h2", "heading ein", "heading");
  heading.id = `${id}-h`;
  head.append(heading);
  headIn.push(heading);
  if (filled(config.intro)) {
    const intro = ctx.text("p", "intro ein", "intro");
    head.append(intro);
    headIn.push(intro);
  }
  const shelf = make("div", "shelf");
  shelf.dataset.actBlock = "shelf";
  let railEl = null, catsBox = null, slab = null, fl = null;
  if (rail) {
    railEl = make("aside", "rail");
    let labelId = null;
    if (filled(config.filterLabel)) {
      fl = ctx.text("span", "fl", "filterLabel");
      fl.id = labelId = `${id}-fl`;
      railEl.append(fl);
    }
    catsBox = make("div", "cats");
    catsBox.setAttribute("role", "radiogroup");
    if (labelId) catsBox.setAttribute("aria-labelledby", labelId);
    slab = hidden(make("span", "slab"));
    catsBox.append(slab);
    for (const option of options) {
      const btn = make("button", "cat");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      const dot = hidden(make("i", "dot"));
      dot.append(make("b"));
      btn.append(dot, ctx.text("span", "cn", option.path));
      option.count = option.key === "all" ? products.length : products.filter((p) => catOf(p) === option.n).length;
      if (countsOn && option.count > 0) btn.append(hidden(make("span", "cc", countLine(option.count))));
      if (countsOn && option.count > 0) btn.setAttribute("aria-label", `${option.name}, ${countLine(option.count)}`);
      option.el = btn;
      catsBox.append(btn);
    }
    railEl.append(catsBox);
    shelf.append(railEl);
  } else shelf.classList.add("norail");
  const main = make("div", "main");
  const bar = make("div", "bar");
  const count = make("p", "count");
  const countMain = make("span", "cm");
  const cw = make("span", "cw");
  countMain.append(cw);
  const nounEls = [];
  if (filled(noun) || filled(nounOne)) countMain.append(document.createTextNode(" "));
  if (filled(noun)) {
    const el = ctx.text("span", "cnn", "countNoun");
    countMain.append(el);
    nounEls.push({ el, one: false });
  }
  if (filled(nounOne)) {
    const el = ctx.text("span", "cnn", "countNounOne");
    countMain.append(el);
    nounEls.push({ el, one: true });
  }
  count.append(countMain);
  const soldNote = make("span", "sn");
  const soldNum = make("span", "snn");
  soldNote.append(hidden(make("span", "sdot", "· ")), soldNum, document.createTextNode(" "), ctx.text("span", "snl", "soldLabel"));
  count.append(soldNote);
  if (countsOn) bar.append(count);
  else {
    bar.classList.add("nocount");
    for (const path of ["countNoun", "countNounOne", "soldLabel"]) if (filled(config[path])) {
      const keep = ctx.text("span", "keep", path);
      keep.setAttribute("aria-hidden", "true");
      bar.append(keep);
    }
  }
  const sortBtns = [];
  let sortsBox = null, underline = null;
  if (sortUi) {
    const sortEl = make("div", "sort");
    let labelId = null;
    if (filled(config.sortLabel)) {
      const sl = ctx.text("span", "sl", "sortLabel");
      sl.id = labelId = `${id}-sl`;
      sortEl.append(sl);
    }
    sortsBox = make("div", "sorts");
    sortsBox.setAttribute("role", "radiogroup");
    if (labelId) sortsBox.setAttribute("aria-labelledby", labelId);
    sortsBox.style.setProperty("--ns", String(sorts.length));
    for (const s of sorts) {
      const btn = make("button", "so");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      const label = ctx.text("span", "sot", `sorts.${s.n}.label`);
      btn.append(label);
      s.el = btn;
      s.label_ = label;
      sortBtns.push(btn);
      sortsBox.append(btn);
    }
    underline = hidden(make("span", "ul"));
    sortsBox.append(underline);
    sortEl.append(sortsBox);
    bar.append(sortEl);
  }
  const live = make("div", "sr-only");
  live.setAttribute("aria-live", "polite");
  bar.append(live);
  if (filled(config.a11y?.sorted)) {
    const keep = ctx.text("span", "keep", "a11y.sorted");
    keep.setAttribute("aria-hidden", "true");
    bar.append(keep);
  }
  main.append(bar);
  const gbox = make("div", "gbox");
  const planks = hidden(make("div", "planks"));
  const grid = make("ul", "grid");
  grid.setAttribute("aria-label", String(config.heading ?? ""));
  gbox.append(planks, grid);
  main.append(gbox);
  shelf.append(main);
  const below = narrow || still;
  const items = [];
  const newItem = (extra) => ({ state: "in", mode: null, links: [], rz: [], pr: null, paint: null, spinOk: false, done: false, tw: null, sp: null, spin: 0, lastU: -1, lastTh: NaN, tagAmp: 1, row: null, col: 0, riseObj: 0, riseImg: 0, shds: [], ...extra });
  products.forEach((p, k) => {
    const base = `products.${k}`;
    const n = catOf(p);
    const sold = isSold(p);
    const li = make("li", "cell");
    const card = make("div", "card");
    const lift2 = make("div", "lift");
    card.append(lift2);
    li.append(card);
    const it = newItem({ k, n, li, card, lift: lift2, sold, price: priceOf(p?.price) });
    const txt = make("div", "txt");
    const r1 = make("div", "r1");
    const h3 = make("h3", "nm");
    const href = ctx.href(`${base}.link`);
    const name = String(p?.name ?? "").trim();
    const nl = ctx.text(href ? "a" : "span", "nl", `${base}.name`);
    if (href) {
      nl.href = href;
      it.links.push([nl, href]);
      nl.setAttribute("aria-label", filled(p?.price) ? `${name}, ${String(p.price).trim()}` : name);
    }
    h3.append(nl);
    r1.append(h3);
    if (filled(p?.price)) {
      it.pr = ctx.text("span", "pr", `${base}.price`);
      r1.append(it.pr);
    }
    txt.append(r1);
    if (filled(p?.note)) txt.append(ctx.text("p", "note", `${base}.note`));
    it.txt = txt;
    it.r1 = r1;
    const tile = make("div", "tile");
    const has1 = k < SLOTS && hasImg(p?.media), has2 = k < SLOTS && hasImg(p?.media2);
    it.riseU = riseUnits(artOf(k, n));
    const prep = (slot, has, entry, theta) => {
      const img = slot.querySelector("img");
      if (!has) {
        slot.insertAdjacentHTML("afterbegin", artHtml(artOf(k, n), theta));
        if (img) img.alt = "";
        it.rz.push({ el: slot.querySelector(".obj"), kind: "obj" });
      } else {
        if (img && !filled(entry?.alt)) img.alt = "";
        if (img) it.rz.push({ el: img, kind: "img" });
      }
    };
    let front;
    if (k < SLOTS) {
      const film = make("div", "film");
      const s1 = ctx.slot(`${base}.media`, { className: "ph ph1" });
      const s2 = ctx.slot(`${base}.media2`, { className: "ph ph2" });
      prep(s1, has1, p?.media, THETA0);
      prep(s2, has2, p?.media2, THETA0 + 180);
      hidden(s2);
      film.append(s1, s2);
      tile.append(film);
      front = has1 ? null : s1;
    } else {
      const ph = make("div", "ph ph1 solo");
      ph.innerHTML = artHtml(artOf(k, n), THETA0);
      tile.append(ph);
      it.rz.push({ el: ph.querySelector(".obj"), kind: "obj" });
      front = ph;
    }
    if (front) {
      const svg = front.querySelector("svg.art");
      it.paint = svg ? spinner(svg) : null;
      it.shds = [...front.querySelectorAll(".shd")];
    }
    const drawn = !has1 && !has2;
    card.classList.add(has2 ? "alt" : has1 ? "zoom" : "drawn");
    it.spinOk = drawn && Boolean(it.paint) && hoverable && !still && !lite;
    if (sold) card.classList.add("sold");
    if (filled(p?.tag)) tile.append(ctx.text("span", "tag", `${base}.tag`));
    if (filled(p?.cat)) {
      const cn = hidden(ctx.text("span", "cnum", `${base}.cat`));
      if (/^\d$/.test(String(p.cat).trim())) cn.classList.add("num");
      tile.append(cn);
    }
    if (filled(p?.cta?.text)) {
      const h2 = ctx.href(`${base}.cta.link`);
      const btn = make(h2 ? "a" : "span", "add");
      btn.append(ctx.text("span", "at", `${base}.cta.text`));
      btn.insertAdjacentHTML("beforeend", PLUS);
      if (h2) {
        btn.href = h2;
        it.links.push([btn, h2]);
        btn.setAttribute("aria-label", `${String(p.cta.text).trim()}: ${name}`);
      }
      const bw = make("div", below ? "bw below" : "bw");
      bw.append(btn);
      (below ? txt : tile).append(bw);
    }
    if (href) scope.listen(tile, "click", (event) => {
      if (!event.target.closest(".add")) nl.click();
    });
    const pk = hidden(make("div", "pk"));
    it.glint = make("i");
    pk.append(it.glint);
    lift2.append(txt, tile, pk);
    it.tileEl = tile;
    grid.append(li);
    items.push(it);
  });
  const emptyLi = make("li", "cell emptyc");
  const emptyCard = make("div", "card");
  const emptyLift = make("div", "lift");
  const ebox = make("div", "ebox");
  ebox.append(ctx.text("p", "et", "emptyText"));
  const empty = newItem({ k: -1, n: null, li: emptyLi, card: emptyCard, lift: emptyLift, sold: false, empty: true, tileEl: ebox, txt: null });
  if (filled(config.emptyCta?.text)) {
    const href = ctx.href("emptyCta.link");
    const btn = make(href ? "a" : "span", "ecta");
    if (href) {
      btn.href = href;
      empty.links.push([btn, href]);
    }
    btn.append(ctx.text("span", "bt", "emptyCta.text"));
    btn.insertAdjacentHTML("beforeend", ARROW);
    ebox.append(btn);
  }
  ebox.insertAdjacentHTML("beforeend", EMPTY_JAR);
  const epk = hidden(make("div", "pk"));
  epk.append(make("i"));
  emptyLift.append(ebox, epk);
  emptyCard.append(emptyLift);
  emptyLi.append(emptyCard);
  grid.append(emptyLi);
  const all = [...items, empty];
  const foot = make("div", "foot");
  foot.dataset.actBlock = "foot";
  if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    const btn = make(href ? "a" : "span", "cta");
    if (href) btn.href = href;
    btn.append(ctx.text("span", "bt", "cta.text"));
    btn.insertAdjacentHTML("beforeend", ARROW);
    foot.append(btn);
  }
  if (!foot.childElementCount) foot.classList.add("bare");
  wrap.append(head, shelf, foot);
  const running = /* @__PURE__ */ new Set();
  let lastFrame = performance.now(), tickOff = null, frameOff = null;
  const active = () => running.size > 0 || items.some((it) => it.tw || it.sp);
  const busy = () => running.size > 0;
  function tick() {
    lastFrame = performance.now();
    if (tickOff) return;
    tickOff = scope.loop((time) => {
      lastFrame = performance.now();
      compute();
      if (!active()) {
        tickOff?.();
        tickOff = null;
      }
    });
  }
  function animate(el, frames, duration, delay = 0, easing = EASE, fill = "backwards") {
    if (!el || typeof el.animate !== "function") return null;
    const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill });
    running.add(anim);
    scope.animation(anim);
    const end = () => running.delete(anim);
    anim.addEventListener("finish", end);
    anim.addEventListener("cancel", end);
    tick();
    return anim;
  }
  function finishAll() {
    for (const anim of [...running]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
    }
    running.clear();
    for (const it of items) {
      if (it.tw) {
        it.tw = null;
        it.done = true;
      }
      if (it.sp) {
        it.spin = it.sp.to;
        it.sp = null;
      }
    }
    compute();
  }
  const groups = { cards: /* @__PURE__ */ new Set(), grid: /* @__PURE__ */ new Set(), slab: /* @__PURE__ */ new Set(), ul: /* @__PURE__ */ new Set(), count: /* @__PURE__ */ new Set(), planks: /* @__PURE__ */ new Set() };
  const track = (group, anim) => {
    if (anim) {
      groups[group].add(anim);
      const off = () => groups[group].delete(anim);
      anim.addEventListener("finish", off);
      anim.addEventListener("cancel", off);
    }
    return anim;
  };
  const stopGroup = (group) => {
    for (const anim of [...groups[group]]) anim.cancel();
    groups[group].clear();
  };
  const finishGroup = (group) => {
    for (const anim of [...groups[group]]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
    }
    groups[group].clear();
  };
  const onEnd = (anim, fn) => {
    if (!anim) {
      fn();
      return;
    }
    anim.addEventListener("finish", fn);
    anim.addEventListener("cancel", fn);
  };
  let countText = null;
  function paintNoun(value) {
    const useOne = nounOne && (plural.select(value) === "one" || !noun);
    for (const { el, one } of nounEls) {
      const off = one !== Boolean(useOne);
      el.classList.toggle("off", off);
      if (off) el.setAttribute("aria-hidden", "true");
      else el.removeAttribute("aria-hidden");
    }
  }
  function setCount(value, instant) {
    paintNoun(value);
    const text = numFmt.format(value);
    if (text === countText) return;
    const old = cw.firstElementChild;
    finishGroup("count");
    const row = make("span", "", text);
    countText = text;
    if (instant || still || lite || !old) {
      cw.replaceChildren(row);
      return;
    }
    cw.append(row);
    track("count", animate(old, [{ transform: "none" }, { transform: "translateY(-100%)" }], COUNT_MS, 0, EASE, "forwards"));
    const anim = track("count", animate(row, [{ transform: "translateY(100%)" }, { transform: "none" }], COUNT_MS, 0, EASE));
    onEnd(anim, () => {
      if (old.isConnected) old.remove();
    });
  }
  function setSoldNote(n) {
    soldNum.textContent = String(n);
    soldNote.classList.toggle("off", n === 0);
    if (n === 0) soldNote.setAttribute("aria-hidden", "true");
    else soldNote.removeAttribute("aria-hidden");
  }
  let slabNow = null;
  function moveSlab(instant) {
    const option = optionOf(filter);
    if (!slab || !option || narrow) return;
    const to = { y: option.el.offsetTop, h: option.el.offsetHeight };
    const from = slabNow ? { y: tyOf(slab), h: slab.getBoundingClientRect().height || slabNow.h } : null;
    stopGroup("slab");
    slab.style.transform = `translateY(${to.y}px)`;
    slab.style.height = `${to.h}px`;
    slabNow = to;
    if (instant || still || !from || Math.abs(from.y - to.y) < 0.5 && Math.abs(from.h - to.h) < 0.5) return;
    const dir = Math.sign(to.y - from.y);
    track("slab", animate(slab, [
      { transform: `translateY(${from.y}px)`, height: `${from.h}px` },
      { transform: `translateY(${to.y + dir * SLAB_OVER}px)`, height: `${to.h}px`, offset: 0.78 },
      { transform: `translateY(${to.y}px)`, height: `${to.h}px` }
    ], SLAB_MS, 0, SLAB_EASE));
  }
  let ulNow = null;
  function moveUnderline(instant) {
    const s = sorts.find((x) => x.n === sortMode);
    if (!underline || !s) return;
    const label = s.label_;
    const to = { x: label.offsetLeft, w: label.offsetWidth };
    const from = ulNow ? { x: txOf(underline), w: underline.getBoundingClientRect().width || ulNow.w } : null;
    stopGroup("ul");
    const tf = (g) => `translateX(${g.x.toFixed(2)}px) scaleX(${(g.w / 100).toFixed(4)})`;
    underline.style.transform = tf(to);
    ulNow = to;
    if (instant || still || !from || Math.abs(from.x - to.x) < 0.5) return;
    track("ul", animate(underline, [{ transform: tf(from) }, { transform: tf(to) }], UL_MS, 0, SLAB_EASE));
  }
  const plankEls = [];
  function makePlank() {
    const row = make("div", "prow");
    const bl = make("i", "bk l"), br = make("i", "bk r");
    bl.innerHTML = BRACKET_L;
    br.innerHTML = BRACKET_R;
    const plank = make("div", "plank");
    const pf = make("div", "pf");
    plank.append(make("div", "pt"), pf, make("div", "pe"));
    row.append(bl, br, plank);
    planks.append(row);
    const pl = { row, bl, br, pf, w: -1, ri: -1, y: null, shown: true, R: -1 };
    plankEls.push(pl);
    return pl;
  }
  let rows = [], vh = window.innerHeight, maxS = 0, gTop = 0, cols = 4;
  function measureRows() {
    vh = window.innerHeight;
    maxS = Math.max(0, document.documentElement.scrollHeight - vh);
    gTop = grid.getBoundingClientRect().top + window.scrollY;
    const list = all.filter((it) => it.state === "in");
    const found = [];
    for (const it of list) {
      const top = it.li.offsetTop;
      let g = found.find((r) => Math.abs(r.top - top) < 2);
      if (!g) found.push(g = { top, items: [] });
      g.items.push(it);
    }
    found.sort((a, b) => a.top - b.top);
    rows = found.map((g, ri) => {
      g.items.sort((a, b) => a.li.offsetLeft - b.li.offsetLeft);
      let py = 0, th = 0;
      for (const it of g.items) {
        const t = it.tileEl, y = it.li.offsetTop + it.card.offsetTop + t.offsetTop + t.offsetHeight;
        if (y > py) {
          py = y;
          th = t.offsetHeight;
        }
      }
      const row = { ri, items: g.items, py, th, docY: gTop + py, tileDocY: gTop + py - th, pl: null };
      g.items.forEach((it, i) => {
        it.row = row;
        it.col = i;
        const w = it.tileEl.offsetWidth, h = it.tileEl.offsetHeight;
        it.riseObj = it.riseU * w / 100 + 8;
        it.riseImg = h + 8;
        it.lastU = -1;
      });
      return row;
    });
  }
  function placePlanks(mode) {
    const gw = grid.clientWidth, w = gw + 2 * PK.out;
    const animated = mode === "filter" && !still && !lite;
    rows.forEach((row, i) => {
      const pl = plankEls[i] || makePlank();
      row.pl = pl;
      const wasHidden = !pl.shown;
      if (pl.out) {
        pl.out.cancel();
        pl.out = null;
      }
      pl.row.style.display = "";
      const moved = pl.y !== null && Math.abs(pl.y - row.py) > 0.5;
      pl.row.classList.toggle("mv", animated && !wasHidden && moved);
      pl.row.style.transform = `translateY(${(row.py - 0.5).toFixed(2)}px)`;
      pl.y = row.py;
      if (Math.abs(pl.w - w) > 0.5 || pl.ri !== i) {
        pl.pf.innerHTML = grainSvg(w, PK.front, i, narrow);
        pl.w = w;
        pl.ri = i;
      }
      pl.shown = true;
      pl.R = -1;
      pl.fresh = wasHidden;
    });
    for (let i = rows.length; i < plankEls.length; i++) {
      const pl = plankEls[i];
      if (!pl.shown) continue;
      pl.shown = false;
      pl.R = -1;
      if (animated) {
        const anim = track("planks", animate(pl.row, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }], PLANK_OUT, 0, SINK_EASE, "forwards"));
        pl.out = anim;
        onEnd(anim, () => {
          if (!pl.shown) pl.row.style.display = "none";
          if (pl.out === anim) {
            pl.out = null;
            anim.cancel();
          }
        });
      } else pl.row.style.display = "none";
    }
    if (animated) scope.later(() => {
      for (const pl of plankEls) pl.row.classList.remove("mv");
    }, FLIP_MS + 60);
  }
  function markDoneUpTo(line) {
    for (const row of rows) if (row.docY < line) for (const it of row.items) it.done = true;
  }
  const thetaAmp = narrow ? 0.7 : 1;
  let exact = false;
  function paintPlank(row, R) {
    const pl = row.pl;
    if (!pl || pl.R >= 0 && (R === pl.R || !exact && Math.abs(R - pl.R) < 2e-3 && R > 0 && R < 1)) return;
    pl.R = R;
    const e = outCubic(clamp(R / 0.28));
    pl.row.style.clipPath = e >= 0.999 ? "" : `inset(0 ${((1 - e) * 100).toFixed(2)}% 0 0)`;
    const a = (1 - outCubic(clamp((R - 0.18) / 0.18))) * 80;
    pl.bl.style.rotate = a > 0.05 ? `${(-a).toFixed(2)}deg` : "";
    pl.br.style.rotate = a > 0.05 ? `${a.toFixed(2)}deg` : "";
  }
  function paintItem(it, u) {
    if (u === it.lastU || !exact && it.lastU >= 0 && Math.abs(u - it.lastU) < 2e-3 && u > 0 && u < 1) return;
    it.lastU = u;
    const e = outCubic(clamp(u / 0.72));
    const wob = lite ? 0 : wobbleAt(u);
    for (const r of it.rz) {
      const ty = (1 - e) * (r.kind === "img" ? it.riseImg : it.riseObj);
      r.el.style.translate = ty > 0.05 ? `0 ${ty.toFixed(2)}px` : "";
      if (lite) continue;
      if (r.kind === "obj") r.el.style.rotate = Math.abs(wob) > 5e-3 ? `${wob.toFixed(3)}deg` : "";
      else {
        const sc = u < 0.72 ? 1.035 : 1.035 - 0.035 * (u - 0.72) / 0.28;
        r.el.style.scale = sc > 1.0005 ? sc.toFixed(4) : "";
      }
    }
    if (it.pr && !lite) {
      const p = clamp((u - 0.55) / 0.15);
      it.pr.style.clipPath = p >= 1 ? "" : p <= 0 ? "inset(50%)" : `inset(-12px ${((1 - p) * 100).toFixed(1)}% -2px -2px)`;
      let ang = u < 0.7 ? -16 : u < 0.85 ? -16 + 21 * smooth((u - 0.7) / 0.15) : 5 - 7 * smooth((u - 0.85) / 0.15);
      ang = -2 + (ang + 2) * it.tagAmp;
      it.pr.style.rotate = Math.abs(ang + 2) < 0.01 ? "" : `${ang.toFixed(2)}deg`;
    }
  }
  function compute() {
    if (still) return;
    const now = performance.now(), y = window.scrollY;
    for (const row of rows) {
      const done = row.items.some((it) => it.done);
      let R = 1;
      if (!done) {
        const s0 = row.docY - R_AT * vh;
        const s1 = Math.min(row.docY - R_TO * vh, maxS);
        R = s0 >= maxS ? 1 : clamp((y - s0) / Math.max(1, s1 - s0));
      }
      const T = clamp((y - (row.tileDocY - R_AT * vh)) / (T_SPAN * vh));
      paintPlank(row, lite ? 1 : R);
      for (const it of row.items) {
        let u;
        if (it.tw) {
          u = clamp((now - it.tw.start) / it.tw.dur);
          if (u >= 1) {
            it.tw = null;
            it.done = true;
          }
        } else if (it.done) u = 1;
        else u = clamp((R - U_FROM - STAG * it.col / Math.max(cols - 1, 1)) / U_LEN);
        paintItem(it, u);
        if (!it.paint || lite) continue;
        if (it.sp) {
          const q = clamp((now - it.sp.start) / it.sp.dur);
          it.spin = it.sp.from + (it.sp.to - it.sp.from) * spinEase(q);
          if (q >= 1) it.sp = null;
        }
        const th = THETA0 - SWING * thetaAmp + 2 * SWING * thetaAmp * T + it.spin;
        if (!(Math.abs(th - it.lastTh) < (exact ? 1e-6 : 0.3))) {
          it.paint(th);
          it.lastTh = th;
        }
      }
    }
  }
  const request = () => {
    if (tickOff || frameOff) return;
    frameOff = scope.frame(() => {
      frameOff = null;
      compute();
    });
  };
  function spinTo(it, to, dur) {
    if (!it.spinOk) return;
    if (Math.abs(it.spin - to) < 0.01 && !it.sp) return;
    it.sp = { from: it.spin, to, start: performance.now(), dur };
    tick();
  }
  const optionOf = (key) => options.find((o) => o.key === key) || null;
  const inFilter = (it, key) => key === "all" || it.n === key;
  function sortList(list) {
    if (sortMode === 0) return list.slice();
    const up = sortMode === 1;
    return list.slice().sort((a, b) => {
      const fa = Number.isFinite(a.price), fb = Number.isFinite(b.price);
      if (fa !== fb) return fa ? -1 : 1;
      if (!fa) return a.k - b.k;
      return (up ? a.price - b.price : b.price - a.price) || a.k - b.k;
    });
  }
  function wantList() {
    if (previewEmpty) return [empty];
    const list = items.filter((it) => inFilter(it, filter));
    return list.length ? sortList(list) : [empty];
  }
  const park = (it, on) => {
    it.state = on ? "in" : "gone";
    it.li.classList.toggle("gone", !on);
    it.li.classList.remove("leaving", "moving");
    it.li.style.left = it.li.style.top = it.li.style.width = it.li.style.height = "";
    it.li.inert = !on;
    if (on) it.li.removeAttribute("aria-hidden");
    else it.li.setAttribute("aria-hidden", "true");
    for (const [el, href] of it.links) {
      if (on) el.setAttribute("href", href);
      else el.removeAttribute("href");
    }
    if (!on) {
      it.card.classList.remove("hov", "peek");
      it.tw = null;
      it.sp = null;
      it.spin = 0;
      it.lastTh = NaN;
    }
  };
  const byPlace = (a, b) => a.li.offsetTop - b.li.offsetTop || a.li.offsetLeft - b.li.offsetLeft;
  const cardPos = (it) => ({ x: it.li.offsetLeft + it.card.offsetLeft, y: it.li.offsetTop + it.card.offsetTop });
  function announce(kind) {
    if (kind === "sort") {
      const s = sorts.find((x) => x.n === sortMode);
      const tpl = String(config.a11y?.sorted ?? "").trim();
      live.textContent = s ? tpl ? tpl.split("{label}").join(s.label) : s.label : "";
      return;
    }
    const option = optionOf(filter);
    const n = previewEmpty ? 0 : items.filter((it) => inFilter(it, filter)).length;
    live.textContent = countsOn ? `${option ? option.name : ""}: ${countLine(n)}`.trim() : option ? option.name : "";
  }
  function paintControls() {
    const current = optionOf(filter);
    for (const o of options) {
      const on = o === current;
      o.el.setAttribute("aria-checked", String(on));
      o.el.tabIndex = on ? 0 : -1;
    }
    for (const s of sorts) if (s.el) {
      const on = s.n === sortMode;
      s.el.setAttribute("aria-checked", String(on));
      s.el.tabIndex = on ? 0 : -1;
    }
  }
  function apply({ instant = false, kind = "filter" } = {}) {
    const wanted = wantList();
    const wantSet = new Set(wanted);
    paintControls();
    setCount(wanted[0] === empty ? 0 : wanted.length, instant);
    setSoldNote(wanted.filter((it) => it.sold).length);
    if (kind === "filter") moveSlab(instant);
    else moveUnderline(instant);
    if (instant || still) {
      stopGroup("cards");
      stopGroup("grid");
      stopGroup("planks");
      wanted.forEach((it, i) => {
        it.li.style.order = String(i);
      });
      for (const it of all) {
        it.card.style.transform = "";
        it.mode = null;
        park(it, wantSet.has(it));
      }
      grid.style.height = "";
      layoutGrid();
      measureRows();
      placePlanks("instant");
      markDoneUpTo(window.scrollY + vh);
      compute();
      return;
    }
    const gbox0 = grid.getBoundingClientRect(), h0 = gbox0.height;
    const first = /* @__PURE__ */ new Map();
    for (const it of all) if (it.state !== "gone") {
      const r = it.card.getBoundingClientRect();
      first.set(it, { x: r.left - gbox0.left, y: r.top - gbox0.top, lx: it.li.offsetLeft, ly: it.li.offsetTop, lw: it.li.offsetWidth, lh: it.li.offsetHeight, state: it.state });
    }
    stopGroup("cards");
    stopGroup("grid");
    for (const it of all) {
      it.card.style.transform = "";
      it.li.classList.remove("moving");
      it.mode = null;
    }
    const leaving = [], staying = [], entering = [];
    for (const it of all) {
      const f = first.get(it), on = wantSet.has(it);
      if (on) {
        if (f && f.state === "in") staying.push(it);
        else entering.push(it);
        park(it, true);
      } else if (f && f.state === "in") leaving.push({ it, f });
      else park(it, false);
    }
    wanted.forEach((it, i) => {
      it.li.style.order = String(i);
    });
    for (const { it, f } of leaving) {
      it.state = "leaving";
      it.li.classList.remove("gone");
      it.li.classList.add("leaving");
      Object.assign(it.li.style, { left: `${f.lx}px`, top: `${f.ly}px`, width: `${f.lw}px`, height: `${f.lh}px` });
      it.li.inert = true;
      it.li.setAttribute("aria-hidden", "true");
      it.card.classList.remove("hov", "peek");
      it.tw = null;
      it.sp = null;
      for (const [el] of it.links) el.removeAttribute("href");
    }
    layoutGrid();
    measureRows();
    placePlanks("filter");
    const h1 = grid.offsetHeight;
    staying.sort(byPlace);
    staying.forEach((it, i) => {
      const f = first.get(it), now = cardPos(it);
      const dx = f.x - now.x, dy = f.y - now.y;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      const delay = lite ? 0 : kind === "sort" ? Math.min(i * SORT_STEP, SORT_MAX) : FLIP_AT;
      it.li.classList.add("moving");
      it.mode = "flip";
      const anim = track("cards", animate(it.card, [{ transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px)` }, { transform: "none" }], FLIP_MS, delay, FLIP_EASE));
      onEnd(anim, () => {
        it.li.classList.remove("moving");
        if (it.mode === "flip") it.mode = null;
      });
      if (lite) return;
      track("cards", animate(it.lift, [{ transform: "none" }, { transform: `translateY(-${LIFT_PX}px)`, offset: 0.5 }, { transform: "none" }], FLIP_MS, delay, "ease-in-out"));
      for (const g of it.shds) track("cards", animate(g, [{ opacity: 1 }, { opacity: 0.4, offset: 0.5 }, { opacity: 1 }], FLIP_MS, delay, "ease-in-out"));
    });
    for (const { it } of leaving) {
      const done = () => {
        if (it.state === "leaving") park(it, false);
      };
      if (lite) {
        done();
        continue;
      }
      const list = [];
      for (const r of it.rz) list.push(track("cards", animate(r.el, [{ translate: "0 110%" }], LEAVE_MS, 0, SINK_EASE, "forwards")));
      if (it.txt) list.push(track("cards", animate(it.txt, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], LEAVE_MS, 0, SINK_EASE, "forwards")));
      const last = track("cards", animate(it.tileEl, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(100% 0 0 0)" }], LEAVE_MS, 40, SINK_EASE, "forwards"));
      list.push(last);
      if (last) last.addEventListener("finish", () => {
        done();
        for (const a of list) a?.cancel();
      });
      else done();
    }
    const line = window.scrollY + vh;
    entering.sort(byPlace);
    const show = entering.filter((it) => it.row && it.row.docY < line);
    const step = show.length > 1 ? Math.min(ENTER_STEP, ENTER_SPREAD / (show.length - 1)) : 0;
    const t0 = performance.now();
    show.forEach((it, i) => {
      if (lite) return;
      const delay = ENTER_AT + i * step;
      track("cards", animate(it.tileEl, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], BOARD_MS, delay, EASE));
      if (it.txt) track("cards", animate(it.txt, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], BOARD_MS, delay, EASE));
      it.tw = { start: t0 + delay + 60, dur: ENTER_MS };
    });
    for (const it of entering) if (!show.includes(it)) {
      it.done = false;
      it.lastU = -1;
    }
    for (const row of rows) {
      if (!row.pl?.fresh || row.docY >= line || lite) continue;
      track("planks", animate(row.pl.row, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], PLANK_IN, PLANK_AT, "cubic-bezier(.25,.8,.3,1)"));
      track("planks", animate(row.pl.bl, [{ rotate: "-80deg" }, { rotate: "0deg" }], PLANK_IN, PLANK_AT + 120, "cubic-bezier(.3,1.25,.5,1)"));
      track("planks", animate(row.pl.br, [{ rotate: "80deg" }, { rotate: "0deg" }], PLANK_IN, PLANK_AT + 120, "cubic-bezier(.3,1.25,.5,1)"));
    }
    markDoneUpTo(line);
    if (Math.abs(h1 - h0) > 0.5) {
      const anim = track("grid", animate(grid, [{ height: `${h0}px` }, { height: `${h1}px` }], HEIGHT_MS, h1 < h0 && !lite ? FLIP_AT : 0, EASE));
      if (anim) anim.addEventListener("finish", () => relayout());
    } else scope.later(() => {
      if (!groups.grid.size) relayout();
    }, FLIP_AT + FLIP_MS + 40);
    compute();
  }
  function setFilter(key, { instant = false, say = false } = {}) {
    if (key !== "all" && !optionOf(key)) return;
    filter = key;
    apply({ instant, kind: "filter" });
    if (say) announce("filter");
  }
  function setSort(mode, { instant = false, say = false } = {}) {
    sortMode = mode;
    apply({ instant, kind: "sort" });
    if (say) announce("sort");
  }
  function roving(list, onPick) {
    list.forEach((btn, i) => {
      scope.listen(btn, "click", () => onPick(i));
      scope.listen(btn, "keydown", (event) => {
        const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        let to = null;
        if (event.key in keys) to = clamp(i + keys[event.key], 0, list.length - 1);
        else if (event.key === "Home") to = 0;
        else if (event.key === "End") to = list.length - 1;
        if (to === null) return;
        event.preventDefault();
        if (to !== i) {
          onPick(to);
          list[to].focus();
        }
      });
    });
  }
  roving(options.map((o) => o.el), (i) => {
    const was = previewEmpty;
    previewEmpty = false;
    if (options[i].key !== filter || was) setFilter(options[i].key, { say: true });
  });
  roving(sortBtns, (i) => {
    if (sorts[i].n !== sortMode) setSort(sorts[i].n, { say: true });
  });
  const setHov = (it, on) => {
    if (on && it.state !== "in") return;
    const was = it.card.classList.contains("hov");
    it.card.classList.toggle("hov", on);
    if (was === on) return;
    spinTo(it, on ? 180 : 0, on ? SPIN_IN : SPIN_OUT);
    if (on && it.pr && !still && !lite && it.lastU >= 1) {
      animate(it.pr, [{ transform: "rotate(0deg)" }, { transform: `rotate(${(8 * it.tagAmp).toFixed(2)}deg)`, offset: 0.35 }, { transform: `rotate(${(-2 * it.tagAmp).toFixed(2)}deg)`, offset: 0.72 }, { transform: "rotate(0deg)" }], SWAY_MS, 0, "ease-in-out", "none");
    }
  };
  for (const it of items) {
    if (hoverable) {
      scope.listen(it.card, "pointerenter", (event) => {
        if (event.pointerType === "mouse" || event.pointerType === "pen") setHov(it, true);
      });
      scope.listen(it.card, "pointerleave", () => setHov(it, false));
    }
    if (!narrow) {
      scope.listen(it.card, "focusin", () => setHov(it, true));
      scope.listen(it.card, "focusout", (event) => {
        if (!it.card.contains(event.relatedTarget)) setHov(it, false);
      });
    }
  }
  const rise14 = (el, delay, dur = IN_MS) => animate(el, [
    { opacity: 0, transform: `translateY(${IN_PX}px)` },
    { opacity: 1, transform: `translateY(${IN_PX * 0.4}px)`, offset: 0.4 },
    { opacity: 1, transform: "none" }
  ], dur, delay, EASE);
  const liteIn = (el) => animate(el, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
  function playHead(instant) {
    if (instant || still) return;
    if (lite) {
      liteIn(head);
      return;
    }
    headIn.forEach((el, i) => rise14(el, i * IN_STEP));
  }
  function playShelf(instant) {
    if (instant || still) return;
    if (lite) {
      liteIn(shelf);
      return;
    }
    if (fl) animate(fl, [{ opacity: 0, transform: `translateX(-${ROW_IN_PX}px)` }, { opacity: 1, transform: `translateX(-${ROW_IN_PX * 0.4}px)`, offset: 0.4 }, { opacity: 1, transform: "none" }], 420, 0, EASE);
    options.forEach((o, i) => animate(o.el, [
      { opacity: 0, transform: `translateX(-${ROW_IN_PX}px)` },
      { opacity: 1, transform: `translateX(-${ROW_IN_PX * 0.4}px)`, offset: 0.4 },
      { opacity: 1, transform: "none" }
    ], 420, (i + 1) * ROW_IN_STEP, EASE));
    if (slab && slabNow && !narrow) {
      const y = `translateY(${slabNow.y}px)`;
      animate(slab, [{ opacity: 0, transform: `${y} scaleX(0)` }, { opacity: 1, transform: `${y} scaleX(.3)`, offset: 0.25 }, { opacity: 1, transform: `${y} scaleX(1)` }], 380, 120 + options.findIndex((o) => o.key === filter) * ROW_IN_STEP, "cubic-bezier(.25,.8,.3,1)");
    }
    for (const el of bar.children) if (el !== live && !el.classList.contains("keep")) rise14(el, 60, 420);
  }
  function playFoot(instant) {
    if (instant || still) return;
    if (lite) {
      liteIn(foot);
      return;
    }
    rise14(foot, 0);
  }
  const pendCls = lite ? "pendl" : "pend";
  const entries = [
    { key: "head", el: head, pend: head, play: playHead, top: 0, h: 0 },
    { key: "shelf", el: grid, pend: shelf, play: playShelf, top: 0, h: 0 },
    { key: "foot", el: foot, pend: foot, play: playFoot, top: 0, h: 0 }
  ];
  for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
  function begin(entry, instant) {
    entry.state = "done";
    memo.add(entry.key);
    entry.pend.classList.remove(pendCls);
    entry.play(instant);
  }
  function measureEntries() {
    const y = window.scrollY;
    for (const entry of entries) {
      const r = entry.el.getBoundingClientRect();
      entry.top = r.top + y;
      entry.h = r.height;
    }
  }
  function prime() {
    if (still) {
      for (const entry of entries) {
        entry.state = "done";
        memo.add(entry.key);
      }
      return;
    }
    for (const entry of entries) {
      if (entry.state === "done") continue;
      const r = entry.el.getBoundingClientRect();
      if (r.top >= vh) {
        entry.state = "pending";
        entry.pend.classList.add(pendCls);
      } else if (r.bottom > 0) begin(entry, false);
      else {
        entry.state = "done";
        memo.add(entry.key);
      }
    }
  }
  function triggers(instant) {
    const y = window.scrollY;
    for (const entry of entries) {
      if (entry.state !== "pending") continue;
      const top = entry.top - y;
      if (top + entry.h <= 0) begin(entry, true);
      else if (vh - top >= SHOW_AT[entry.key] * Math.min(entry.h || 1, vh)) begin(entry, instant);
    }
  }
  function settleAll() {
    for (const entry of entries) if (entry.state === "pending") begin(entry, true);
    finishAll();
    for (const it of all) it.mode = null;
  }
  function layoutGrid() {
    const w = grid.clientWidth || main.clientWidth;
    cols = narrow ? 2 : Math.min(colCap, w >= 900 ? 4 : w >= 640 ? 3 : 2);
    const gap = narrow ? 12 : 24, cwid = Math.max(100, (w - gap * (cols - 1)) / cols);
    grid.style.setProperty("--cols", String(cols));
    grid.style.setProperty("--cw", `${cwid.toFixed(1)}px`);
    grid.style.setProperty("--th", `${(cwid * (narrow ? 1.2 : 1.15)).toFixed(1)}px`);
    emptyLi.style.setProperty("--es", String(Math.min(2, cols)));
    for (const it of items) if (it.pr) it.pr.classList.remove("wrap");
    for (const it of items) if (it.pr && it.pr.offsetWidth > cwid) it.pr.classList.add("wrap");
    for (const it of items) {
      if (!it.pr) continue;
      const tw = Math.min(it.pr.offsetWidth, cwid);
      const stack = narrow || tw > 0.4 * cwid;
      if (!narrow) it.r1.classList.toggle("stack", stack);
      it.tagAmp = stack ? clamp(Math.asin(Math.min(1, 6 / Math.max(tw, 1))) * (180 / Math.PI) / 14, 0.25, 1) : 1;
    }
  }
  function layout() {
    layoutGrid();
    if (railEl) railEl.classList.toggle("free", window.innerHeight < 520 || railEl.offsetHeight > window.innerHeight - 120);
    if (!groups.slab.size) moveSlab(true);
    if (!groups.ul.size) moveUnderline(true);
    measureRows();
    placePlanks("instant");
    measureEntries();
  }
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * vh;
    prevY = eventY = y;
    lastEventAt = performance.now();
    settled = false;
    if (!still) {
      if (jump) {
        triggers(true);
        finishAll();
      } else triggers(false);
    }
    request();
  }, { passive: true });
  let settled = true;
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (!settled && now - lastEventAt > 120 && !active()) {
      settled = true;
      exact = true;
      compute();
      exact = false;
    }
    if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
      prevY = eventY = y;
      lastEventAt = now;
      if (!still) {
        triggers(true);
        finishAll();
      }
      compute();
    } else if (active() && now - lastFrame > STALL) finishAll();
    else if (now - lastEventAt > 300 && !busy() && !still) {
      const ms = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const gt = grid.getBoundingClientRect().top + y;
      if (Math.abs(ms - maxS) > 1 || Math.abs(gt - gTop) > 1 || window.innerHeight !== vh) relayout();
    }
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  const relayout = () => {
    const y = window.scrollY;
    if (!groups.grid.size) grid.style.height = "";
    layout();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    if (!still) triggers(false);
    compute();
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
        if (!busy()) relayout();
      }
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive && !busy()) relayout();
  });
  lastW = chapter.clientWidth;
  layoutGrid();
  apply({ instant: true });
  layout();
  markDoneUpTo(window.scrollY + vh);
  prime();
  compute();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const clearHover = () => {
    for (const it of items) {
      it.card.classList.remove("hov", "peek");
      it.sp = null;
      it.spin = 0;
    }
  };
  const snapHover = (it, peek = false) => {
    chapter.classList.add("now");
    it.card.classList.add("hov");
    if (peek) it.card.classList.add("peek");
    if (it.spinOk && !peek) {
      it.sp = null;
      it.spin = 180;
    }
    void it.card.offsetWidth;
    scope.later(() => chapter.classList.remove("now"), 60);
  };
  function resetState({ key = startKey, sort = startSort, emptyPreview = false } = {}) {
    settleAll();
    clearHover();
    previewEmpty = emptyPreview;
    sortMode = sort;
    filter = key === "all" || optionOf(key) ? key : startKey;
    apply({ instant: true, kind: "filter" });
    moveUnderline(true);
    layout();
  }
  const settleAt = (y) => {
    markDoneUpTo(y + window.innerHeight);
    for (const it of all) it.lastU = -1;
    for (const it of items) it.lastTh = NaN;
    compute();
  };
  const firstCatWithItems = (wantN) => optionOf(wantN) && items.some((it) => it.n === wantN) ? wantN : cats.find((x) => optionOf(x.n) && items.some((it) => it.n === x.n))?.n ?? startKey;
  function posFor(key) {
    const h = window.innerHeight;
    let y;
    if (key === "head") y = docTop(chapter);
    else if (key === "foot") y = docTop(foot) - 0.45 * h;
    else if (key === "shelf" || key === "grid" || key === "card-hover") y = docTop(shelf) - 0.1 * h;
    else y = docTop(shelf) - 0.08 * h;
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - h));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    if (key === "filtered") resetState({ key: options.length ? firstCatWithItems(1) : startKey });
    else if (key === "sorted") resetState({ sort: sorts.length >= 2 && sortUi ? sorts[1].n : startSort });
    else if (key === "empty") {
      const lonely = cats.find((x) => optionOf(x.n) && !items.some((it) => it.n === x.n));
      if (lonely) resetState({ key: lonely.n });
      else resetState({ emptyPreview: true });
    } else resetState();
    if (key === "card-hover") {
      const it = items.find((x) => x.state === "in");
      if (it) snapHover(it);
    }
    const y = posFor(key);
    settleAt(y);
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  const scrollToY = (y) => {
    if (y !== null) {
      settleAt(y);
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      compute();
    }
  };
  const reveal = (path) => {
    const key = String(path || "");
    const pm = /^products\.(\d+)(?:\.(.+))?$/.exec(key);
    const cm = /^categories\.(\d+)\./.exec(key);
    const sm = /^sorts\.(\d+)\./.exec(key);
    if (pm && items[Number(pm[1])]) {
      const it = items[Number(pm[1])];
      resetState({ key: optionOf("all") ? "all" : it.n !== null && optionOf(it.n) ? it.n : startKey });
      if (it.state === "in") snapHover(it, pm[2] === "media2");
      const h = window.innerHeight;
      const y = it.row ? it.row.docY - 0.55 * h : docTop(it.card) + it.card.offsetHeight / 2 - h / 2;
      scrollToY(Math.min(maxScroll(), Math.max(0, y)));
    } else if (cm) {
      const n = Number(cm[1]);
      resetState({ key: optionOf(n) ? n : startKey });
      scrollToY(posFor("filtered"));
    } else if (sm) {
      const n = Number(sm[1]);
      resetState({ sort: sortUi && sorts.some((s) => s.n === n) ? n : startSort });
      scrollToY(posFor("sorted"));
    } else if (/^(emptyText|emptyCta)(\.|$)/.test(key)) scrollToY(locate("empty"));
    else if (/^(footnote|cta)(\.|$)/.test(key)) scrollToY(locate("foot"));
    else if (/^(filterLabel|allLabel|countNoun|countNounOne|sortLabel|soldLabel)$/.test(key) || key === "a11y.sorted") scrollToY(locate("shelf"));
    else scrollToY(locate("head"));
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  CATS,
  DEFAULT_PRODUCTS,
  MAX_PRODUCTS,
  MIN_PRODUCTS,
  PREVIEW_POINTS,
  SLOTS,
  SORTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  priceOf,
  setup,
  timeline
};
