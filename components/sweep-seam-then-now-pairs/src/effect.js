import { clamp, approach, inOutCubic, outCubic, inOutQuad } from "./runtime/ease.js";
import { drawArt, artUrl } from "./art.js";
const MIN_PAIRS = 1, MAX_PAIRS = 4, DEFAULT_PAIRS = 2;
const POLL = 150, STALL = 100, HALF = 58, JUMP = 0.3;
const S0 = -0.1, S1 = 1.16;
const TAN7 = Math.tan(7 * Math.PI / 180), TAN4 = Math.tan(4 * Math.PI / 180), COS7 = Math.cos(7 * Math.PI / 180), COS4 = Math.cos(4 * Math.PI / 180);
const BAND = 0.09, BAND_N = 0.1;
const seg = (v, a, b) => clamp((v - a) / (b - a));
const r2 = (v) => Math.round(v * 100) / 100;
const r4 = (v) => Math.round(v * 1e4) / 1e4;
function plan(n) {
  const k = n <= 3 ? 1 : (2.85 - 0.3) / (0.9 * n - 0.15);
  const pre = 0.075, sweep = 0.75 * k, change = 0.15 * k, tail = 0.225;
  return { n, k, pre, sweep, change, tail, T: pre + n * sweep + Math.max(0, n - 1) * change + tail };
}
const startOf = (L, k) => L.pre + k * (L.sweep + L.change);
function timeline() {
  const { T } = plan(DEFAULT_PAIRS);
  return [{ id: "head", start: 0, end: 1 }, { id: "stage", start: 1, end: +(1 + T).toFixed(4) }];
}
const ACT_FOCUS = { head: 0.3, stage: 0.5 };
const xDone = (L) => L.T - L.tail * 0.5;
const xPair = (L, k) => startOf(L, k) + L.sweep;
const PREVIEW_POINTS = (() => {
  const L = plan(DEFAULT_PAIRS);
  return { done: ["stage", r4(xDone(L) / L.T)], "pair-1": ["stage", r4(xPair(L, 0) / L.T)], "pair-2": ["stage", r4(xPair(L, 1) / L.T)] };
})();
const DEF = {
  paper: "#ece5d8",
  ink: "#1d1b18",
  muted: "#5c554b",
  line: "#c6bcac",
  accent: "#a9431f",
  tint: "#ddd2c0",
  art1: "#b9ae9c",
  art2: "#9c8f7b",
  art3: "#e8c9a2",
  art4: "#bcd3d0",
  art5: "#6e8b5e",
  art6: "#2f4a3f",
  base: "#f6f3ee",
  text: "#1d1f24",
  subtle: "#5b5f69",
  rule: "#dedad2",
  highlight: "#b04a2f",
  surface: "#ffffff"
};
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
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const within = (a, b, lo, hi) => {
  const c = contrast(a, b);
  return c >= lo && c <= hi;
};
const fitGround = (bg, toward, pairs) => {
  const ok = (c) => pairs.every(([fg, min]) => contrast(fg, c) >= min);
  if (ok(bg)) return bg;
  let lo = 0, hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (ok(mixRgb(toward, bg, mid))) hi = mid;
    else lo = mid;
  }
  return mixRgb(toward, bg, hi);
};
const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const toHsl = ([r, g, b]) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
};
const fromHsl = ([h, s, l]) => {
  const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)].map((v) => Math.round(v * 255));
};
const hueToward = (rgb, target, amount, sat) => {
  const [h, s, l] = toHsl(rgb);
  const d = (target - h + 540) % 360 - 180;
  return fromHsl([(h + d * amount + 360) % 360, sat ?? s, l]);
};
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const touched = (key) => {
    const v = rgbOf(style[key]);
    return Boolean(v) && hexOf(v) !== DEF[key];
  };
  const theme = palette === "theme";
  let pg, tx, mu, ln, acc, tn;
  if (theme) {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const subtle = get("subtle");
    mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
    const rule = get("rule");
    ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.18);
    acc = get("highlight");
    tn = mixRgb(acc, pg, 0.1);
    if (contrast(tn, pg) < 1.06) tn = mixRgb(tx, pg, 0.08);
  } else {
    pg = get("paper");
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("base"), get("text")]), pg, 7);
    const muted = get("muted");
    mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
    const line = get("line");
    ln = within(line, pg, 1.08, 2.6) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.18);
    acc = get("accent");
    if (gap(acc, pg) < 24) acc = hueToward(acc, 18, 0.4, 0.6);
    tn = get("tint");
    if (!sameSide(tn, tx, pg) || !within(tn, pg, 1.03, 1.8)) tn = mixRgb(acc, pg, 0.12);
  }
  mu = lift(mu, pg, 4.5);
  const ag = lift(acc, pg, 3);
  let ac = lift(acc, pg, 4.5);
  if (theme && contrast(ac, pg) < 4.5) ac = tx;
  tn = fitGround(tn, pg, [[tx, 4.5]]);
  const pf = lift(best(tx, [pg, get(theme ? "base" : "paper")]), tx, 4.5);
  const gl = mixRgb(ag, pg, 0.65);
  const lightC = luminance(pg) >= luminance(tx) ? pg : tx, darkC = lightC === pg ? tx : pg;
  const art = { ap: theme ? lightC : pg, ai: theme ? darkC : tx };
  for (let i = 1; i <= 6; i++) art[`a${i}`] = get(`art${i}`);
  if (theme) {
    if (!touched("art3")) art.a3 = mixRgb(acc, lightC, 0.45);
    if (!touched("art1")) art.a1 = mixRgb(darkC, lightC, 0.28);
    if (!touched("art2")) art.a2 = mixRgb(darkC, lightC, 0.4);
    if (!touched("art4")) {
      const sf = get("surface");
      const l = clamp(toHsl(sf)[2], 0.62, 0.86);
      art.a4 = mixRgb(fromHsl([180, 0.32, l]), contrast(sf, lightC) < 1.6 ? sf : lightC, 0.7);
    }
  }
  const out = { pg, tx, mu, ln, ac, ag, tn, pf, gl, ...art };
  for (const key of Object.keys(out)) out[key] = hexOf(out[key]);
  return out;
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const NOISE = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .9 0"/></filter><rect width="160" height="160" filter="url(#n)"/></svg>')}")`;
const css = `
:host{display:block}
.chapter{position:relative;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(72px * var(--dens,1)) var(--m,24px) calc(80px * var(--dens,1));
  border:0 solid;border-color:var(--paper) var(--ink) var(--muted) var(--line);outline:0 solid var(--accent);caret-color:var(--tint)}
.track{border:0 solid;border-color:var(--art1) var(--art2) var(--art3) var(--art4);outline:0 solid var(--art5);caret-color:var(--art6)}
.stage{border:0 solid;border-color:var(--base) var(--text) var(--subtle) var(--rule);outline:0 solid var(--highlight);caret-color:var(--surface)}
.sr{position:absolute;left:-9999px;top:auto;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.head{max-inline-size:40rem}
.eyebrow{margin:0 0 12px;font:500 12px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-ac)}
.heading{margin:0;font:400 clamp(34px,3.4vw,52px)/1.04 ${DISPLAY};color:var(--k-tx);text-wrap:balance;letter-spacing:-.01em}
.intro{margin:14px 0 0;max-inline-size:34ch;font:400 15.5px/1.5 ${BODY};color:var(--k-mu)}

.pairword{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:.18em .3em;margin:calc(28px * var(--dens,1)) 0 0;
  font:700 clamp(44px,6vw,96px)/1 ${DISPLAY};letter-spacing:-.03em;color:var(--k-tx)}
.pairword .pw-a{position:relative;padding-bottom:.12em}
.pairword .pw-arrow{inline-size:.8em;block-size:.5em;color:var(--k-ag)}
.pairword .pw-u{position:absolute;left:0;right:0;bottom:-.04em;block-size:.18em;inline-size:100%;overflow:visible}
.peekrow{margin:calc(18px * var(--dens,1)) 0 0}
.stage{display:flex;flex-direction:column;gap:calc(56px * var(--dens,1));margin-top:calc(40px * var(--dens,1))}
.pair{display:flex;flex-direction:column;gap:16px}
.pics{position:relative}
.frame{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:24px}
.zoom{display:contents}
.lay{position:relative;aspect-ratio:6/5;border-radius:var(--rad,6px);overflow:hidden;background:var(--k-tn)}
.lay>img{object-fit:cover}
.l-before{grid-column:1;grid-row:1}
.l-after{grid-column:2;grid-row:1}
.ghost{display:none;grid-column:2;grid-row:1;position:relative;aspect-ratio:6/5;border-radius:var(--rad,6px);overflow:hidden;pointer-events:none;z-index:1}
.ghost>img{display:block;inline-size:100%;block-size:100%;object-fit:cover}
.peeking .ghost{display:block}
.l-band,.edge,.backing{display:none}
.lay>.art{position:absolute;inset:0}
.aged>img:not(.art),.ghost.aged>img{filter:sepia(.42) saturate(.62) contrast(.9) brightness(1.03)}
.grain,.vig{position:absolute;inset:0;pointer-events:none;display:none}
.aged>.grain,.ghost.aged>.grain{display:block;background-image:${NOISE};background-size:160px 160px;mix-blend-mode:multiply;opacity:.14}
.aged>.vig,.ghost.aged>.vig{display:block;background:radial-gradient(ellipse at center,transparent 55%,rgb(0 0 0 / .16) 100%)}
.tag{position:absolute;left:10px;bottom:10px;padding:4px 8px;font:500 10.5px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;
  color:var(--k-tx);background:var(--k-pg);border-radius:calc(var(--rad,6px) * .5);pointer-events:none;white-space:nowrap;z-index:2}
.pill{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;display:flex;align-items:center;gap:6px;block-size:24px;padding:0 10px;
  background:var(--k-tx);color:var(--k-pf);border-radius:calc(var(--rad,6px) * .6);font:500 10.5px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;
  white-space:nowrap;pointer-events:none}
.pill .tri{display:none}
.pill .parr{font-family:${BODY};letter-spacing:0;color:var(--k-pf)}
.copy{display:flex;flex-direction:column}
.numrow{order:1;display:flex;align-items:baseline;gap:8px;font:500 11px/1.3 ${MONO}}
.num{color:var(--k-ac);letter-spacing:.06em}
.place{color:var(--k-mu);letter-spacing:.1em;text-transform:uppercase}
.title{order:2;margin:8px 0 0;font:italic 400 clamp(22px,1.9vw,28px)/1.15 ${DISPLAY};color:var(--k-tx)}
.notes{order:3;display:flex;flex-direction:column;gap:8px;margin-top:10px}
.note{position:relative;display:grid;grid-template-columns:64px 1fr;align-items:baseline;font:400 15px/1.45 ${BODY}}
.lab{font:500 10.5px/1.3 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--k-mu);padding-right:8px;overflow-wrap:anywhere}
.n-a .lab{color:var(--k-ac)}
.txt{position:relative;display:block;color:color-mix(in srgb,var(--k-mu) calc(var(--mm,1) * 100%),var(--k-tx))}
.n-a .txt{color:var(--k-tx)}
.n-b .ink{background-image:linear-gradient(to right,transparent calc(var(--r,1) * 100%),var(--k-pg) 0),var(--wave);
  background-repeat:no-repeat,repeat-x;background-size:100% 100%,16px 6px;background-position:0 0,0 58%;-webkit-box-decoration-break:slice;box-decoration-break:slice}
.dirl .n-b .ink{background-image:linear-gradient(to left,transparent calc(var(--r,1) * 100%),var(--k-pg) 0),var(--wave)}
.caret{display:none}
.ctarow{margin-top:calc(28px * var(--dens,1))}
.cta{display:inline-flex;align-items:center;gap:8px;min-block-size:24px;font:500 14.5px/1.3 ${BODY};color:var(--k-tx);text-decoration:none;
  border-bottom:1px solid var(--k-ag);padding-bottom:2px}
.cta .arr{transition:transform .2s ease}
.cta:hover .arr{transform:translateX(3px)}
.peek{display:inline-flex;align-items:center;gap:8px;block-size:34px;padding:0 14px;border:1px solid var(--k-tx);border-radius:var(--rad,6px);
  background:transparent;color:var(--k-tx);font:500 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;touch-action:none;
  -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;white-space:nowrap}
.peek .pdot{inline-size:10px;block-size:10px;border-radius:50%;border:1.5px solid var(--k-tx);flex:none;transition:background-color .12s,border-color .12s}
.peek.on .pdot{background:var(--k-ag);border-color:var(--k-ag)}
.peek:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.cta:focus-visible{outline:2px solid var(--k-ac);outline-offset:4px}
.giant{position:relative;display:inline-block;justify-self:start;margin-top:calc(32px * var(--dens,1));line-height:1}
.flip{display:flex;font:700 var(--gf,96px)/1 ${DISPLAY};letter-spacing:-.03em;color:var(--k-tx);white-space:pre}
.cell{display:block;block-size:1.04em;overflow:clip;flex:none}
.rail{display:flex;flex-direction:column;transform:translateY(calc(var(--f,1) * -50%))}
.ch{display:block;block-size:1.04em;line-height:1.04;color:color-mix(in srgb,var(--k-ag) calc(var(--h,0) * 100%),var(--k-tx))}
.garrow{position:absolute;left:calc(100% + 6px);top:.1em;font:400 18px/1 ${BODY};color:var(--k-ag)}
.uline{position:absolute;left:0;bottom:calc(var(--gf,96px) * -.1);block-size:calc(var(--gf,96px) * .14);overflow:visible;pointer-events:none}
.uline path,.pw-u path{fill:none;stroke:var(--k-ag);stroke-width:4;stroke-linecap:round;vector-effect:non-scaling-stroke}
.uline path{stroke-dasharray:1 1;stroke-dashoffset:calc(1 - var(--u,1))}
.pw-arrow path{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.rulerrow{display:flex;align-items:center;gap:16px;margin-top:22px}
.ruler{display:none}
.meas{position:absolute;left:0;top:0;visibility:hidden;white-space:pre;pointer-events:none;font:700 100px/1 ${DISPLAY};letter-spacing:-.03em}
@media (max-width:719px){.frame{grid-template-columns:1fr}.l-after,.ghost{grid-column:1;grid-row:2}}
.narrow .frame{grid-template-columns:1fr}
.narrow .l-after,.narrow .ghost{grid-column:1;grid-row:2}


@media screen{
.is-live{padding:0}
.is-live .track{position:relative;block-size:calc(var(--vhpx) + var(--travel))}
.is-live .stage{position:sticky;top:0;margin:0;block-size:var(--vhpx);overflow:clip;display:grid;gap:0;align-content:stretch;
  grid-template-columns:var(--lw) 1fr;grid-template-rows:auto auto auto 1fr auto auto;
  padding:calc(11vh * var(--dens,1) * var(--fit,1)) var(--m) calc(7vh * var(--fit,1));background:var(--k-pg)}
.is-live .head{grid-column:1;grid-row:1;max-inline-size:none;will-change:transform}
.is-live.mirror .stage{grid-template-columns:1fr var(--lw)}
.is-live.mirror .head,.is-live.mirror .copy,.is-live.mirror .ctarow,.is-live.mirror .giant,.is-live.mirror .rulerrow{grid-column:2}
.is-live.mirror .giant{justify-self:end}
.is-live .pair{display:contents}
.is-live .copy{grid-column:1;grid-row:2;margin-top:calc(36px * var(--dens,1) * var(--fit,1));align-self:start;will-change:transform}
.is-live .ctarow{grid-column:1;grid-row:3;margin-top:20px}
.is-live .giant{grid-column:1;grid-row:5;margin-top:0;justify-self:start}
.is-live .rulerrow{grid-column:1;grid-row:6;margin-top:22px}
.is-live .ruler{display:flex;gap:10px;flex:1 1 auto;min-inline-size:0;align-self:flex-end;padding-top:16px}
.is-live .seg{position:relative;flex:1 1 0;block-size:2px}
.is-live .seg .sn{position:absolute;left:0;bottom:8px;font:500 10px/1 ${MONO};letter-spacing:.06em;color:var(--k-mu)}
.is-live .seg.cur .sn{color:var(--k-tx)}
.is-live .seg .bar{position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-ln)}
.is-live .seg .fill{position:absolute;left:0;right:0;top:-.5px;block-size:2px;background:var(--k-ag);transform-origin:0 50%;transform:scaleX(0)}
.is-live .seg .dot{position:absolute;left:-3.5px;top:-2.5px;inline-size:7px;block-size:7px;border-radius:50%;background:var(--k-ag);display:none}
.is-live .seg.cur .dot{display:block}
.is-live.dirl .seg .fill{transform-origin:100% 50%}
.is-live.dirl .seg .dot{left:auto;right:-3.5px}
.is-live .peek{flex:none}
.is-live .pics{position:absolute;top:var(--ftop);right:var(--m);inline-size:var(--fw);block-size:var(--fh);will-change:transform}
.is-live.mirror .pics{right:auto;left:var(--m)}
.is-live .backing{display:block;position:absolute;inset:0;background:var(--k-tn);border-radius:var(--rad,6px);will-change:transform}
.is-live .frame{position:absolute;inset:0;display:block;border-radius:var(--rad,6px);overflow:clip;box-shadow:0 0 0 1px var(--k-ln);background:var(--k-tn)}
.is-live .zoom{display:block;position:absolute;inset:0;transform-origin:50% 50%;will-change:transform}
.is-live .lay{position:absolute;inset:0;aspect-ratio:auto;border-radius:0}
.is-live .l-band{display:block;pointer-events:none;overflow:hidden}
.is-live .l-band>img{display:block;inline-size:100%;block-size:100%;object-fit:cover}
.is-live .l-band.photo>img{filter:grayscale(1) contrast(1.25) brightness(1.06)}
.is-live .l-band.drawn{background:var(--k-pg)}
.is-live .l-band>.grid{position:absolute;inset:0;background-image:repeating-linear-gradient(0deg,var(--k-gl) 0 1px,transparent 1px 16px),repeating-linear-gradient(90deg,var(--k-gl) 0 1px,transparent 1px 16px);opacity:.75}
.is-live .l-band>.wash{position:absolute;inset:0;background:color-mix(in srgb,var(--k-ag) 12%,transparent)}
.is-live.lite .l-band>.grid,.is-live.lite .grain{display:none}
.is-live .ghost{display:none}
.is-live .edge{display:block;position:absolute;left:0;top:50%;pointer-events:none;z-index:2}
.is-live .e-front{inline-size:2px;block-size:calc(var(--fh) / ${COS7.toFixed(5)} + 6px);background:var(--k-tx);margin-top:calc((var(--fh) / ${COS7.toFixed(5)} + 6px) / -2)}
.is-live .e-back{inline-size:1px;block-size:calc(var(--fh) / ${COS7.toFixed(5)} + 6px);margin-top:calc((var(--fh) / ${COS7.toFixed(5)} + 6px) / -2);
  background:repeating-linear-gradient(to bottom,var(--k-ag) 0 4px,transparent 4px 8px)}

.is-live .tag{left:4%;bottom:4.5%}
.is-live .t-a{left:auto;right:4%}
.is-live.dirl .t-b{left:auto;right:4%}
.is-live.dirl .t-a{right:auto;left:4%}
.is-live .pill{left:0;top:-36px;transform:none;opacity:0;will-change:transform,opacity}
.is-live .pill .tri{display:block;position:absolute;left:50%;top:100%;margin-left:-6px;inline-size:0;block-size:0;border:6px solid transparent;border-top-color:var(--k-tx);border-bottom:0}
.is-live .pill .parr{display:none}
.is-live .n-a .txt{clip-path:inset(0 calc((1 - var(--r,1)) * 100%) 0 0)}
.is-live.dirl .n-a .txt{clip-path:inset(0 0 0 calc((1 - var(--r,1)) * 100%))}
.is-live .caret{display:block;position:absolute;top:0;bottom:0;left:calc(64px + (100% - 64px) * var(--r,1));inline-size:1.5px;background:var(--k-ag);opacity:var(--cv,0);pointer-events:none}
.is-live.dirl .caret{left:calc(100% - (100% - 64px) * var(--r,1))}

.is-live.narrow .headwrap{padding:calc(48px * var(--dens,1)) var(--m) calc(24px * var(--dens,1))}
.is-live.narrow .heading{font-size:28px}
.is-live.narrow .intro{font-size:15px}
.is-live.narrow .stage{grid-template-columns:auto 1fr;grid-template-rows:var(--fh) auto auto auto auto 1fr;
  padding:calc(var(--ftop)) var(--m) 12px}
.is-live.narrow .pics{position:relative;top:auto;right:auto;grid-column:1 / -1;grid-row:1;justify-self:center}
.is-live.narrow .copy{grid-column:1 / -1;grid-row:2;margin-top:calc(12px * var(--fit,1))}
.is-live.narrow .title{font-size:20px}
.is-live.narrow .note{font-size:14.5px}
.is-live.narrow .giant{grid-column:1 / -1;grid-row:3;margin-top:calc(14px * var(--fit,1))}
.is-live.narrow .rulerrow{display:contents}
.is-live.narrow .ruler{grid-column:1 / -1;grid-row:4;margin-top:calc(10px * var(--fit,1))}
.is-live.narrow .peek{grid-column:1;grid-row:5;margin-top:12px;justify-self:start}
.is-live.narrow .ctarow{grid-column:2;grid-row:5;margin:12px 0 0 14px;align-self:center}
.is-live.narrow .frame .l-before,.is-live.narrow .frame .l-after{grid-column:auto;grid-row:auto}
.is-live.narrow .e-front,.is-live.narrow .e-back{left:50%;top:0;margin:0;block-size:2px;inline-size:calc(var(--fw) / ${COS4.toFixed(5)} + 6px);margin-left:calc((var(--fw) / ${COS4.toFixed(5)} + 6px) / -2)}
.is-live.narrow .e-back{block-size:1px;background:repeating-linear-gradient(to right,var(--k-ag) 0 4px,transparent 4px 8px)}
.is-live.narrow .t-a{right:auto;left:4%;bottom:auto;top:4.5%}
.is-live.narrow .t-b{right:auto;left:4%}
.is-live.narrow .pill{top:0}
.is-live.narrow .pill .tri{display:none}
}
@media print{
  .chapter *{transform:none!important;clip-path:none!important;opacity:1!important;visibility:visible!important}
  .txt{color:var(--k-mu)!important}.n-a .txt{color:var(--k-tx)!important}
}
`;
const played = /* @__PURE__ */ new WeakSet();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
const filled = (v) => typeof v === "string" && v.trim() !== "";
const hasMedia = (entry) => Boolean(entry && (typeof entry.src === "string" && entry.src.trim() || typeof Blob === "function" && entry.file instanceof Blob));
const fill = (template, map) => String(template).replace(/\{(\w+)\}/g, (all, key) => key in map ? map[key] : all);
const SVG_NS = "http://www.w3.org/2000/svg";
function setup(ctx) {
  const { host, root, config, scope, make, mark } = ctx;
  const motion = config.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const dirLeft = motion.direction === "left";
  const mirror = Boolean(motion.mirror);
  const dens = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 40);
  const scene = ["home", "garden", "surface"].includes(motion.scene) ? motion.scene : "home";
  const agePhoto = motion.agePhoto !== false;
  const lang = document.documentElement.lang || void 0;
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const text = (tag, cls, path) => ctx.text(tag, cls, path);
  const hostW = () => host.getBoundingClientRect().width || root.getBoundingClientRect().width || innerWidth;
  const narrow = hostW() < 720;
  const plan0 = colourPlan(config.style || {}, palette);
  const before = String(config.beforeLabel ?? "");
  const after = String(config.afterLabel ?? "");
  const chapter = make("section", "chapter");
  chapter.classList.toggle("narrow", narrow);
  chapter.classList.toggle("mirror", mirror && !narrow);
  chapter.classList.toggle("dirl", dirLeft);
  chapter.classList.toggle("lite", lite);
  const vars = {
    "--k-pg": plan0.pg,
    "--k-tx": plan0.tx,
    "--k-mu": plan0.mu,
    "--k-ln": plan0.ln,
    "--k-ac": plan0.ac,
    "--k-ag": plan0.ag,
    "--k-tn": plan0.tn,
    "--k-pf": plan0.pf,
    "--k-gl": plan0.gl,
    "--dens": dens,
    "--rad": `${radius}px`,
    "--wave": `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="6" viewBox="0 0 16 6"><path d="M0 3.4C4 1.6 4 1.6 8 3S12 4.4 16 2.6" fill="none" stroke="${plan0.ag}" stroke-width="1.5"/></svg>`)}")`
  };
  for (const [k, v] of Object.entries(vars)) chapter.style.setProperty(k, String(v));
  root.append(chapter);
  const live = hidden(make("div", "sr"));
  live.removeAttribute("aria-hidden");
  live.setAttribute("aria-live", "polite");
  chapter.append(live);
  const stash = (path) => {
    const box = hidden(make("span", "stash"));
    box.append(text("span", "", path));
    return box;
  };
  for (const path of ["a11y.labelsLine", "a11y.pairOf", "a11y.peekHint"]) {
    const [a, b] = path.split(".");
    if (filled(config[a]?.[b])) chapter.append(stash(path));
  }
  const head = make("div", "head");
  head.dataset.actBlock = "head";
  if (filled(config.eyebrow)) head.append(text("p", "eyebrow", "eyebrow"));
  const h2 = text("h2", "heading", "heading");
  h2.id = "h";
  head.append(h2);
  chapter.setAttribute("aria-labelledby", "h");
  if (filled(config.intro)) head.append(text("p", "intro", "intro"));
  const labelsTemplate = filled(config.a11y?.labelsLine) ? config.a11y.labelsLine : "{before} {after}";
  const labelsLine = make("p", "sr", fill(labelsTemplate, { before, after }).trim());
  let peekBtn = null;
  if (filled(config.peekLabel)) {
    peekBtn = make("button", "peek");
    peekBtn.type = "button";
    peekBtn.append(hidden(make("i", "pdot")), text("span", "plab", "peekLabel"));
    if (filled(config.a11y?.peekHint)) {
      const hint = make("span", "sr", String(config.a11y.peekHint).trim());
      hint.id = "hint";
      chapter.append(hint);
      peekBtn.setAttribute("aria-describedby", "hint");
    }
  }
  let ctaRow = null;
  const href = ctx.href ? ctx.href("cta.link") : "";
  if (filled(config.cta?.text) && href) {
    ctaRow = make("div", "ctarow");
    const a = make("a", "cta");
    a.href = href;
    a.append(text("span", "", "cta.text"), hidden(make("span", "arr", "→")));
    ctaRow.append(a);
  }
  const pairsCfg = (Array.isArray(config.pairs) ? config.pairs : []).slice(0, MAX_PAIRS);
  const list = pairsCfg.map((p, k) => ({ p: p || {}, k })).filter(({ p, k }) => k === 0 || filled(p.title));
  const n = list.length;
  const numFmt = (() => {
    try {
      return new Intl.NumberFormat(lang, { minimumIntegerDigits: 2, useGrouping: false });
    } catch {
      return new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2 });
    }
  })();
  const artColours = { a1: plan0.a1, a2: plan0.a2, a3: plan0.a3, a4: plan0.a4, a5: plan0.a5, a6: plan0.a6, ink: plan0.ai, paper: plan0.ap, accent: plan0.ag };
  const items = list.map(({ p, k }, idx) => {
    const art = document.createElement("article");
    art.className = "pair";
    art.dataset.k = String(k);
    const photo = hasMedia(p.before?.media) && hasMedia(p.after?.media);
    const pics = make("div", "pics");
    const backing = hidden(make("div", "backing"));
    const frame2 = make("div", "frame");
    const zoom = make("div", "zoom");
    const bSlot = ctx.slot(`pairs.${k}.before.media`, { className: "lay l-before" });
    const aSlot = ctx.slot(`pairs.${k}.after.media`, { className: "lay l-after" });
    const bImg = bSlot.querySelector("img,video"), aImg = aSlot.querySelector("img,video");
    let beforeSrc, afterSrc, outlineSrc;
    if (photo) {
      beforeSrc = bImg?.currentSrc || bImg?.src || "";
      afterSrc = aImg?.currentSrc || aImg?.src || "";
      if (agePhoto) bSlot.classList.add("aged");
    } else {
      bSlot.classList.add("drawn");
      aSlot.classList.add("drawn");
      beforeSrc = artUrl(drawArt(scene, idx, "before", false, artColours));
      afterSrc = artUrl(drawArt(scene, idx, "after", false, artColours));
      outlineSrc = artUrl(drawArt(scene, idx, "after", true, artColours));
      for (const [box, src] of [[bSlot, beforeSrc], [aSlot, afterSrc]]) {
        const img = make("img", "art");
        img.alt = "";
        img.decoding = "async";
        img.draggable = false;
        img.src = src;
        hidden(img);
        box.querySelector("img,video")?.after(img);
      }
    }
    bSlot.append(hidden(make("div", "grain")), hidden(make("div", "vig")));
    const tb = text("span", "tag t-b", "beforeLabel");
    bSlot.append(tb);
    const ta = text("span", "tag t-a", "afterLabel");
    aSlot.append(ta);
    const band = hidden(make("div", `lay l-band ${photo ? "photo" : "drawn"}`));
    const bandImg = make("img");
    bandImg.alt = "";
    bandImg.decoding = "async";
    bandImg.draggable = false;
    bandImg.src = photo ? afterSrc : outlineSrc;
    if (photo && aImg) {
      bandImg.style.objectFit = aImg.style.objectFit;
      bandImg.style.objectPosition = aImg.style.objectPosition;
    }
    band.append(bandImg, make("div", "grid"), make("div", "wash"));
    const ghost = hidden(make("div", `ghost${photo && agePhoto ? " aged" : ""}`));
    const ghostImg = make("img");
    ghostImg.alt = "";
    ghostImg.src = beforeSrc;
    if (photo && bImg) {
      ghostImg.style.objectFit = bImg.style.objectFit;
      ghostImg.style.objectPosition = bImg.style.objectPosition;
    }
    ghost.append(ghostImg, make("div", "grain"), make("div", "vig"));
    zoom.append(bSlot, band, aSlot, ghost);
    const front = hidden(make("i", "edge e-front")), back = hidden(make("i", "edge e-back"));
    frame2.append(zoom, back, front);
    pics.append(backing, frame2);
    let pill = null;
    if (filled(config.seamLabel)) {
      pill = make("div", "pill");
      pill.append(text("span", "pt", "seamLabel"), hidden(make("span", "parr", "→")), hidden(make("i", "tri")));
      pics.append(pill);
    }
    const copy = make("div", "copy");
    const title = text("h3", "title", `pairs.${k}.title`);
    const numrow = make("div", "numrow");
    numrow.append(hidden(make("span", "num", numFmt.format(idx + 1))));
    if (filled(p.place)) numrow.append(text("span", "place", `pairs.${k}.place`));
    copy.append(title, numrow);
    const notes = make("div", "notes");
    let nb = null, na = null;
    if (filled(p.beforeNote)) {
      nb = make("div", "note n-b");
      const txt = make("span", "txt");
      txt.append(make("span", "ink", String(p.beforeNote)));
      mark(txt, `pairs.${k}.beforeNote`);
      nb.append(text("span", "lab", "beforeLabel"), txt);
      notes.append(nb);
    }
    if (filled(p.afterNote)) {
      na = make("div", "note n-a");
      const txt = text("span", "txt", `pairs.${k}.afterNote`);
      na.append(text("span", "lab", "afterLabel"), txt, hidden(make("i", "caret")));
      notes.append(na);
    }
    if (nb || na) copy.append(notes);
    art.append(pics, copy);
    return { k, idx, art, pics, backing, frame: frame2, zoom, bSlot, aSlot, band, front, back, pill, copy, photo, last: {} };
  });
  const bChars = Array.from(before), aChars = Array.from(after);
  const N = Math.max(bChars.length, aChars.length, 1);
  const giant = hidden(make("div", "giant"));
  const flip = make("div", "flip");
  const cells = [];
  for (let i = 0; i < N; i++) {
    const cell = make("span", "cell");
    const rail = make("span", "rail");
    const cb = make("span", "ch b", bChars[i] ?? " "), ca = make("span", "ch a", aChars[i] ?? " ");
    cb.dataset.fieldCopy = "beforeLabel";
    ca.dataset.fieldCopy = "afterLabel";
    rail.append(cb, ca);
    cell.append(rail);
    flip.append(cell);
    cells.push({ cell, rail, last: {} });
  }
  const uline = document.createElementNS(SVG_NS, "svg");
  uline.setAttribute("class", "uline");
  uline.setAttribute("viewBox", "0 0 400 20");
  uline.setAttribute("preserveAspectRatio", "none");
  const upath = document.createElementNS(SVG_NS, "path");
  upath.setAttribute("d", "M4 12C60 4 110 18 170 10S280 3 396 11");
  upath.setAttribute("pathLength", "1");
  uline.append(upath);
  const meas = make("span", "meas");
  giant.append(flip, hidden(make("span", "garrow", "→")), uline, meas);
  const ruler = hidden(make("div", "ruler"));
  const segs = items.map((it) => {
    const s = make("div", "seg");
    const sn = make("span", "sn", numFmt.format(it.idx + 1));
    const fillEl = make("i", "fill"), dot = make("i", "dot");
    s.append(sn, make("i", "bar"), fillEl, dot);
    ruler.append(s);
    return { s, fill: fillEl, dot, last: {} };
  });
  const rulerRow = make("div", "rulerrow");
  rulerRow.append(ruler);
  if (peekBtn) rulerRow.append(peekBtn);
  const track = make("div", "track");
  const stage = make("div", "stage");
  stage.dataset.actBlock = "stage";
  track.append(stage);
  if (still) {
    const pw = hidden(make("div", "pairword"));
    const sb = make("span", "pw-b", before);
    sb.dataset.fieldCopy = "beforeLabel";
    const sa = make("span", "pw-a", after);
    sa.dataset.fieldCopy = "afterLabel";
    const arrow = document.createElementNS(SVG_NS, "svg");
    arrow.setAttribute("class", "pw-arrow");
    arrow.setAttribute("viewBox", "0 0 40 24");
    arrow.innerHTML = '<path d="M3 12h32M25 3l10 9-10 9"/>';
    const u = document.createElementNS(SVG_NS, "svg");
    u.setAttribute("class", "pw-u");
    u.setAttribute("viewBox", "0 0 400 20");
    u.setAttribute("preserveAspectRatio", "none");
    u.innerHTML = '<path d="M4 12C60 4 110 18 170 10S280 3 396 11"/>';
    sa.append(u);
    if (dirLeft) pw.append(sa, arrow, sb);
    else pw.append(sb, arrow, sa);
    chapter.append(head, labelsLine, pw);
    if (peekBtn) {
      const row = make("div", "peekrow");
      row.append(peekBtn);
      chapter.append(row);
    }
    for (const it of items) stage.append(it.art);
    chapter.append(track);
    if (ctaRow) chapter.append(ctaRow);
  } else {
    if (narrow) {
      const hw = make("div", "headwrap");
      hw.append(head);
      chapter.append(hw);
    } else stage.append(head);
    for (const it of items) stage.append(it.art);
    if (ctaRow) stage.append(ctaRow);
    stage.append(labelsLine, giant, rulerRow);
    chapter.append(track);
  }
  let peekT = 0, peekA = 0;
  const press = (on) => {
    if (!peekBtn) return;
    const next = on ? 1 : 0;
    if (next === peekT) return;
    peekT = next;
    peekBtn.classList.toggle("on", on);
    chapter.classList.toggle("peeking", on);
    if (isLive) kick();
  };
  if (peekBtn) {
    scope.listen(peekBtn, "pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      try {
        peekBtn.setPointerCapture(e.pointerId);
      } catch {
      }
      peekBtn.focus({ preventScroll: true });
      press(true);
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) scope.listen(peekBtn, type, () => press(false));
    scope.listen(peekBtn, "keydown", (e) => {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) {
        e.preventDefault();
        press(true);
      } else if (e.key === " " || e.key === "Enter") e.preventDefault();
    });
    scope.listen(peekBtn, "keyup", (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        press(false);
      }
    });
    scope.listen(peekBtn, "blur", () => press(false));
    scope.listen(peekBtn, "contextmenu", (e) => e.preventDefault());
    scope.listen(peekBtn, "click", (e) => e.preventDefault());
  }
  const L = plan(Math.max(1, n));
  let isLive = false;
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  if (still || !n) {
    const pos = (el) => Math.max(0, Math.min(maxScroll(), Math.round(docTop(el) - 0.12 * window.innerHeight)));
    const locate2 = (id) => {
      const key = String(id);
      if (key === "head") return pos(head);
      if (key === "stage" || key === "done") return pos(stage);
      const m = /^pair-(\d+)$/.exec(key);
      if (m) {
        const it = items[Number(m[1]) - 1];
        return it ? pos(it.art) : null;
      }
      return null;
    };
    const reveal2 = (path) => {
      const key = String(path || "");
      const m = /^pairs\.(\d+)\./.exec(key);
      const it = m ? items.find((x) => x.k === Number(m[1])) : null;
      const el = it ? it.art : /^(eyebrow|heading|intro)$/.test(key) ? head : stage;
      window.scrollTo({ top: pos(el), behavior: "instant" });
    };
    return { locate: locate2, reveal: reveal2, refresh() {
    } };
  }
  let vh = innerHeight, start = 0, travel = 0, maxS = 0, FW = 0, FH = 0, ftop = 0, startY = 0, pillW = [], segW = 0, cellW = [], cellB = [], cellA = [];
  const setVar = (name, value) => chapter.style.setProperty(name, value);
  function letterWidths() {
    const w = /* @__PURE__ */ new Map();
    for (const ch of /* @__PURE__ */ new Set([...bChars, ...aChars, " "])) {
      meas.textContent = ch === " " ? " " : ch;
      w.set(ch, meas.getBoundingClientRect().width);
    }
    meas.textContent = "";
    return w;
  }
  function measure() {
    vh = window.innerHeight;
    const Wc = chapter.clientWidth || hostW();
    const m = narrow ? Wc >= 360 ? 20 : 16 : clamp(Wc * 0.05, 20, 80);
    const W = Wc - 2 * m;
    setVar("--m", `${m}px`);
    setVar("--vhpx", `${vh}px`);
    travel = L.T * vh;
    setVar("--travel", `${travel}px`);
    chapter.classList.add("is-live");
    const widths = letterWidths();
    const wB = Array.from({ length: N }, (_, i) => widths.get(bChars[i] ?? " ") || 0), wA = Array.from({ length: N }, (_, i) => widths.get(aChars[i] ?? " ") || 0);
    const per = wB.map((w, i) => Math.max(w, wA[i]));
    const sum100 = per.reduce((a, b) => a + b, 0) || 1;
    let ok = false;
    for (let level = 0; level <= 6 && !ok; level++) {
      const fit = 1 - 0.08 * level;
      setVar("--fit", String(fit));
      let gf;
      if (!narrow) {
        FW = Math.min(0.58 * W, 0.84 * vh) * fit;
        FH = FW / 1.2;
        ftop = 0.47 * vh - FH / 2;
        const lw = 0.36 * W;
        const room = Math.min(0.42 * W, W - FW - 40);
        gf = clamp(room / (sum100 / 100), 72 * fit, 140 * fit);
        setVar("--lw", `${lw}px`);
      } else {
        FW = (Wc - 40) * Math.min(1, fit + 0.04);
        FH = FW / 1.2;
        if (FH > 0.46 * vh * fit) {
          FH = 0.46 * vh * fit;
          FW = FH * 1.2;
        }
        ftop = Math.max(12, 0.03 * vh);
        gf = Math.min((Wc - 40) / (sum100 / 100), 0.23 * Wc) * (level ? fit : 1);
        gf = Math.max(gf, 36);
      }
      setVar("--fw", `${FW}px`);
      setVar("--fh", `${FH}px`);
      setVar("--ftop", `${ftop}px`);
      setVar("--gf", `${gf}px`);
      cellW = per.map((w) => w * gf / 100);
      cellB = wB.map((w) => w * gf / 100);
      cellA = wA.map((w) => w * gf / 100);
      cells.forEach((c, i) => {
        c.cell.style.width = `${cellW[i].toFixed(2)}px`;
      });
      const aw = cellA.reduce((a, b) => a + b, 0);
      uline.style.width = `${aw.toFixed(1)}px`;
      const sb = stage.getBoundingClientRect();
      const rr = rulerRow.getBoundingClientRect();
      const peekBox = peekBtn ? peekBtn.getBoundingClientRect() : rr;
      const bottom = Math.max(rr.bottom, peekBox.bottom, ctaRow && narrow ? ctaRow.getBoundingClientRect().bottom : 0) - sb.top;
      if (!narrow) {
        const gb = giant.getBoundingClientRect();
        const upper = Math.max(...items.map((it) => it.copy.getBoundingClientRect().bottom), ctaRow ? ctaRow.getBoundingClientRect().bottom : 0, head.getBoundingClientRect().bottom);
        ok = upper + 24 <= gb.top + 0.5 && bottom <= vh - 4 && ftop >= 44 && ftop + FH + 30 <= vh;
      } else ok = bottom <= vh - 4;
    }
    if (!ok) {
      chapter.classList.remove("is-live");
      cells.forEach((c, i) => {
        c.cell.style.width = `${cellA[i].toFixed(2)}px`;
      });
      return false;
    }
    startY = vh - ftop + 14;
    pillW = items.map((it) => it.pill ? it.pill.getBoundingClientRect().width : 0);
    segW = segs[0] ? segs[0].s.getBoundingClientRect().width : 0;
    start = docTop(track);
    maxS = maxScroll();
    for (const it of items) it.last = {};
    for (const c of cells) c.last = {};
    for (const s of segs) s.last = {};
    lastHead = "";
    return true;
  }
  const put = (cache, el, key, value, write) => {
    if (cache[key] !== value) {
      cache[key] = value;
      write(el, value);
    }
  };
  const st = (prop) => (el, v) => {
    el.style[prop] = v;
  };
  const cv = (name) => (el, v) => {
    el.style.setProperty(name, v);
  };
  let lastHead = "", announced = -1;
  const sOf = (q) => S0 + (S1 - S0) * seg(q, 0.06, 0.94);
  function progress() {
    const y = window.scrollY;
    const reach = maxS - start;
    if (reach <= 0) return y >= maxS - 1 ? 1 : 0;
    return clamp((y - start) / Math.min(travel, reach));
  }
  function paint(p) {
    const x = p * L.T;
    const phases = items.map((_, k) => {
      const a = startOf(L, k);
      return { q: seg(x, a, a + L.sweep), t: k < n - 1 ? seg(x, a + L.sweep, a + L.sweep + L.change) : 0 };
    });
    let cur = 0;
    for (let k = 1; k < n; k++) if (phases[k - 1].t >= 0.5) cur = k;
    const pk = inOutQuad(peekA);
    let flipMode = "done", flipK = n - 1, flipT = 0;
    for (let k = 0; k < n; k++) {
      const a = startOf(L, k);
      if (x <= a + L.sweep) {
        flipMode = "sweep";
        flipK = k;
        break;
      }
      if (k < n - 1 && x < a + L.sweep + L.change) {
        flipMode = "change";
        flipK = k;
        flipT = phases[k].t;
        break;
      }
    }
    const intro = seg(x, 0, L.pre);
    items.forEach((it, k) => {
      const { q, t } = phases[k];
      const tIn = k > 0 ? phases[k - 1].t : 1;
      let s = sOf(q);
      if (k === cur && pk > 0) s += (S0 - s) * pk;
      const c = it.last;
      let ty = 0, rot = 0, sc = 1, op = 1, vis = "visible", lag = 0;
      if (k === 0 && intro < 1) {
        const e = outCubic(intro);
        sc = 0.96 + 0.04 * e;
        ty = 12 * (1 - e);
      }
      if (k > 0 && tIn < 1) {
        if (tIn <= 0) vis = "hidden";
        const e = outCubic(seg(tIn, 0, 0.9)), eb = outCubic(seg(tIn, 0.08, 0.98));
        ty = (1 - e) * startY;
        rot = narrow ? 0 : 3 * (1 - e);
        lag = (e - eb) * startY;
      }
      if (t > 0) {
        ty = -(narrow ? 0.05 : 0.07) * vh * t;
        rot = narrow ? 0 : -2.5 * t;
        sc = 1 - (narrow ? 0.08 : 0.1) * t;
        op = 1 - seg(t, 0.55, 1);
        if (t >= 1) vis = "hidden";
      }
      put(c, it.pics, "vis", vis, st("visibility"));
      if (vis === "visible") {
        put(c, it.pics, "tf", `translate3d(0,${r2(ty)}px,0) rotate(${r2(rot)}deg) scale(${r4(sc)})`, st("transform"));
        put(c, it.pics, "op", String(r4(op)), st("opacity"));
        put(c, it.backing, "bk", `translate3d(${r2(18 + 6 * p)}px,${r2(18 + 8 * p + lag)}px,0)`, st("transform"));
        put(c, it.zoom, "zm", lite ? "none" : `scale(${r4(1.06 - 0.06 * q)})`, st("transform"));
        let afterClip, bandClip, fT, bT;
        if (!narrow) {
          const X = s * FW, sk = TAN7 * FH, bw = BAND * FW;
          const xt = X + sk / 2, xb = X - sk / 2, at = xt - bw, ab = xb - bw;
          if (!dirLeft) {
            afterClip = `polygon(0px 0px,${r2(at)}px 0px,${r2(ab)}px 100%,0px 100%)`;
            bandClip = `polygon(${r2(at)}px 0px,${r2(xt)}px 0px,${r2(xb)}px 100%,${r2(ab)}px 100%)`;
            fT = `translate3d(${r2(X - 1)}px,0,0) rotate(7deg)`;
            bT = `translate3d(${r2(X - bw - 0.5)}px,0,0) rotate(7deg)`;
          } else {
            afterClip = `polygon(${r2(FW - at)}px 0px,100% 0px,100% 100%,${r2(FW - ab)}px 100%)`;
            bandClip = `polygon(${r2(FW - xt)}px 0px,${r2(FW - at)}px 0px,${r2(FW - ab)}px 100%,${r2(FW - xb)}px 100%)`;
            fT = `translate3d(${r2(FW - X - 1)}px,0,0) rotate(-7deg)`;
            bT = `translate3d(${r2(FW - X + bw - 0.5)}px,0,0) rotate(-7deg)`;
          }
          if (it.pill) {
            const a = seg(q, 0.04, 0.1) * (1 - seg(q, 0.9, 0.96)) * (1 - pk);
            const px = (dirLeft ? FW - xt : xt) - pillW[k] / 2;
            put(c, it.pill, "pt", `translate3d(${r2(px)}px,${r2(-6 * (1 - seg(q, 0.04, 0.1)))}px,0)`, st("transform"));
            put(c, it.pill, "po", String(r4(a)), st("opacity"));
          }
        } else {
          const Y = s * FH, sk = TAN4 * FW, bh = BAND_N * FH;
          const yl = Y - sk / 2, yr = Y + sk / 2;
          afterClip = `polygon(0px 0px,100% 0px,100% ${r2(yr - bh)}px,0px ${r2(yl - bh)}px)`;
          bandClip = `polygon(0px ${r2(yl - bh)}px,100% ${r2(yr - bh)}px,100% ${r2(yr)}px,0px ${r2(yl)}px)`;
          fT = `translate3d(0,${r2(Y - 1)}px,0) rotate(4deg)`;
          bT = `translate3d(0,${r2(Y - bh - 0.5)}px,0) rotate(4deg)`;
          if (it.pill) {
            const a = seg(q, 0.04, 0.1) * (1 - seg(q, 0.9, 0.96)) * (1 - pk);
            put(c, it.pill, "pt", `translate3d(8px,${r2(clamp(yl - 12, 8, FH - 32))}px,0)`, st("transform"));
            put(c, it.pill, "po", String(r4(a)), st("opacity"));
          }
        }
        put(c, it.aSlot, "ac", afterClip, st("clipPath"));
        put(c, it.band, "bc", bandClip, st("clipPath"));
        put(c, it.front, "ft", fT, st("transform"));
        put(c, it.back, "bt", bT, st("transform"));
      }
      let cty = 0, clip = "none";
      if (k < cur) clip = "inset(100% 0px 0px 0px)";
      else if (k > cur) clip = "inset(0px 0px 100% 0px)";
      if (k < n - 1 && t > 0 && t < 1) {
        const e1 = seg(t, 0.2, 0.6);
        cty = -28 * e1;
        clip = e1 >= 1 ? "inset(100% 0px 0px 0px)" : `inset(${r2(e1 * 100)}% 0px 0px 0px)`;
      }
      if (k > 0 && tIn > 0 && tIn < 1) {
        const e2 = seg(tIn, 0.4, 0.8);
        cty = 28 * (1 - e2);
        clip = e2 <= 0 ? "inset(0px 0px 100% 0px)" : `inset(0px 0px ${r2((1 - e2) * 100)}% 0px)`;
      }
      put(c, it.copy, "cc", clip, st("clipPath"));
      put(c, it.copy, "ct", cty ? `translate3d(0,${r2(cty)}px,0)` : "none", st("transform"));
      const rr = seg(s, 0.15, 0.85);
      put(c, it.copy, "r", String(r4(rr)), cv("--r"));
      put(c, it.copy, "mm", String(r4(seg(rr, 0.3, 1))), cv("--mm"));
      put(c, it.copy, "cv", rr > 0 && rr < 1 ? "1" : "0", cv("--cv"));
      const sg = segs[k];
      if (sg) {
        put(sg.last, sg.fill, "f", `scaleX(${r4(q)})`, st("transform"));
        put(sg.last, sg.s, "cur", k === cur ? "cur" : "", (el, v) => el.classList.toggle("cur", Boolean(v)));
        if (k === cur) put(sg.last, sg.dot, "d", `translate3d(${r2((dirLeft ? -1 : 1) * q * segW)}px,0,0)`, st("transform"));
      }
    });
    let sFlip = 0;
    if (flipMode === "sweep") {
      sFlip = sOf(phases[flipK].q);
      if (flipK === cur && pk > 0) sFlip += (S0 - sFlip) * pk;
    }
    cells.forEach((cl, i) => {
      let f, h = 0;
      if (flipMode === "change") {
        const j = dirLeft ? i : N - 1 - i;
        const l = seg(flipT, 0.1 + 0.6 * j / N, 0.1 + 0.6 * j / N + 0.3);
        f = (1 - inOutCubic(l)) * (1 - pk);
      } else {
        const j = dirLeft ? N - 1 - i : i;
        const s = flipMode === "done" ? pk > 0 ? S1 + (S0 - S1) * pk : S1 : sFlip;
        const a = 0.08 + 0.7 * j / N;
        const l = seg(s, a, a + 0.22);
        f = inOutCubic(l);
        if (l > 0 && l < 1) h = clamp((0.5 - Math.abs(l - 0.5)) / 0.15);
      }
      put(cl.last, cl.cell, "f", String(r4(f)), cv("--f"));
      put(cl.last, cl.cell, "w", `${(cellB[i] + (cellA[i] - cellB[i]) * f).toFixed(1)}px`, st("width"));
      put(cl.last, cl.cell, "h", String(r4(h)), cv("--h"));
    });
    const u = seg(phases[n - 1].q, 0.82, 1);
    if (cells.length) put(cells[0].last, uline, "u", String(r4(u)), cv("--u"));
    if (!narrow) {
      const v = `translate3d(0,${r2(-28 * p)}px,0)`;
      if (v !== lastHead) {
        lastHead = v;
        head.style.transform = v;
      }
    }
    if (announced === -1) announced = cur;
    else if (cur !== announced) {
      announced = cur;
      if (filled(config.a11y?.pairOf)) live.textContent = fill(config.a11y.pairOf, { n: String(cur + 1), total: String(n) });
    }
  }
  let target = 0, shown = 0, stopLoop = null, lastFrame = 0, paintedY = -1, lastEventAt = 0;
  const frame = (_, dt) => {
    lastFrame = performance.now();
    shown = approach(shown, target, dt, HALF);
    if (Math.abs(shown - target) < 5e-4) shown = target;
    if (peekA !== peekT) peekA = peekT ? Math.min(1, peekA + dt / 220) : Math.max(0, peekA - dt / 260);
    paint(shown);
    if (shown === target && peekA === peekT) {
      stopLoop?.();
      stopLoop = null;
    }
  };
  function kick() {
    if (!isLive) return;
    if (!stopLoop) {
      lastFrame = performance.now();
      stopLoop = scope.loop(frame);
    }
  }
  function schedule() {
    if (!isLive) return;
    paintedY = window.scrollY;
    target = progress();
    if (Math.abs(target - shown) * L.T > JUMP) {
      shown = target;
      paint(shown);
    }
    if (shown !== target || peekA !== peekT) kick();
  }
  function lockAt(y) {
    paintedY = y;
    target = shown = clamp((y - start) / Math.max(1, Math.min(travel, maxS - start)));
    if (maxS - start <= 0) target = shown = y >= maxS - 1 ? 1 : 0;
    paint(shown);
  }
  function relayout() {
    const y = window.scrollY;
    isLive = measure();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    if (isLive) {
      target = shown = progress();
      paintedY = window.scrollY;
      paint(shown);
    }
  }
  isLive = measure();
  if (isLive) {
    target = shown = progress();
    paintedY = window.scrollY;
    paint(shown);
    played.add(host.parentNode);
  }
  scope.listen(window, "scroll", () => {
    lastEventAt = performance.now();
    schedule();
  }, { passive: true });
  let ticks = 0;
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (isLive) {
      if (y !== paintedY && now - lastEventAt > 120) schedule();
      else if (stopLoop && now - lastFrame > STALL) {
        shown = target;
        peekA = peekT;
        paint(shown);
        stopLoop?.();
        stopLoop = null;
      }
      if (++ticks % 4 === 0 && (Math.abs(docTop(track) - start) > 1 || Math.abs(maxScroll() - maxS) > 1)) relayout();
    }
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  scope.listen(window, "resize", () => {
    if (hostW() < 720 !== narrow) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  });
  let lastW = chapter.clientWidth;
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      const w = chapter.clientWidth;
      if (Math.abs(w - lastW) < 0.5) return;
      lastW = w;
      if (hostW() < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  const clampY = (y) => Math.max(0, Math.min(maxScroll(), Math.round(y)));
  const yOfX = (x) => start + x / L.T * Math.max(1, Math.min(travel, maxS - start));
  function posFor(key) {
    if (!isLive) return null;
    if (key === "head") return narrow ? docTop(head) - 0.1 * vh : start - 0.3 * vh;
    if (key === "stage") return start;
    if (key === "done") return yOfX(xDone(L));
    const m = /^pair-(\d+)$/.exec(key);
    if (m) {
      const k = Number(m[1]) - 1;
      return k >= 0 && k < n ? yOfX(xPair(L, k)) : null;
    }
    return null;
  }
  function settle(y) {
    press(false);
    peekA = 0;
    stopLoop?.();
    stopLoop = null;
    lockAt(y);
    lastEventAt = performance.now();
  }
  function locate(id) {
    const key = String(id);
    if (!isLive) {
      if (key === "head") return clampY(docTop(head) - 0.12 * vh);
      const m = /^pair-(\d+)$/.exec(key);
      if (m) {
        const it = items[Number(m[1]) - 1];
        return it ? clampY(docTop(it.art) - 0.12 * vh) : null;
      }
      return key === "stage" || key === "done" ? clampY(docTop(stage) - 0.12 * vh) : null;
    }
    const raw = posFor(key);
    if (raw === null) return null;
    const y = clampY(raw);
    settle(y);
    return y;
  }
  const reveal = (path) => {
    const key = String(path || "");
    const m = /^pairs\.(\d+)\.(.+)$/.exec(key);
    const idx = m ? items.findIndex((it) => it.k === Number(m[1])) : -1;
    let y;
    if (!isLive) {
      const el = idx >= 0 ? items[idx].art : /^(eyebrow|heading|intro)$/.test(key) ? head : stage;
      y = clampY(docTop(el) - 0.12 * vh);
      window.scrollTo({ top: y, behavior: "instant" });
      return;
    }
    if (idx >= 0 && m[2] === "before.media") y = yOfX(startOf(L, idx));
    else if (idx >= 0) y = yOfX(xPair(L, idx));
    else if (/^(beforeLabel|afterLabel)$/.test(key)) y = yOfX(xPair(L, 0));
    else if (key === "seamLabel") y = yOfX(startOf(L, 0) + (0.06 + 0.88 * ((0.5 - S0) / (S1 - S0))) * L.sweep);
    else if (/^(eyebrow|heading|intro)$/.test(key)) y = posFor("head");
    else y = yOfX(xDone(L));
    y = clampY(y);
    window.scrollTo({ top: y, behavior: "instant" });
    settle(y);
  };
  return { locate, reveal, refresh() {
    relayout();
  } };
}
export {
  ACT_FOCUS,
  DEF,
  DEFAULT_PAIRS,
  MAX_PAIRS,
  MIN_PAIRS,
  PREVIEW_POINTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  plan,
  setup,
  timeline
};
