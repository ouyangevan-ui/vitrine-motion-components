import { clamp } from "./runtime/ease.js";
import { artHtml, bindArt } from "./art.js";
const SLOTS = 4;
const GROUPS = { gallery: [1, 6, 4], options: [0, 6, 4], details: [1, 6, 4] };
const SPANS = [["product", 0.13, 1.97], ["details", 1.97, 2.41]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { product: 0.3, details: 0.35 };
const PREVIEW_POINTS = { pulling: ["product", 0.45], detail: ["product", 0.15], set: ["product", 0.15], "all-open": ["details", 0.3] };
const PULL_MS = 620, BUMP_MS = 140, LITE_PULL = 500;
const THUMB_EASE_MS = 240, CLIP_MS = 260, CLIP_OFF = 200, SQUASH_MS = 140, NOTE_MS = 240, ROLL_MS = 300;
const OPEN_MS = 360, CARD_MS = 420, CLOSE_MS = 240;
const RZ_AT = 120, RZ_STEP = 60, RZ_MS = 420, RZ_PX = 12;
const JUMP = 0.3, POLL = 150, STALL = 100, SWIPE = 40;
const SHOW_AT = 0.2;
const PULL_EASE = "cubic-bezier(.6,0,.2,1)", EASE = "cubic-bezier(.2,.7,.2,1)", CLIP_EASE = "cubic-bezier(.3,1.5,.5,1)", ROLL_EASE = "cubic-bezier(.4,0,.2,1)";
const CARD_EASE = "cubic-bezier(.2,.85,.25,1)";
const CAP_H = 32, D_PER = 0.28, D_MAX = 1.2, PIN_MAX = 2.4, PIECE_MAX = 0.6, SHORT_VH = 600, MIN_W = 360;
const REST = [-0.8, 0.6, -0.4, 0.9, -0.6, 0.3];
const WIDE = { tw: 84, extra: 30, over: 16, front: 38, notch: 36, vis: 0.64, gap: 12, raise: 12, rise: 26, top: 0.88 };
const PHONE = { tw: 64, extra: 26, over: 12, front: 30, notch: 28, vis: 0.62, gap: 8, raise: 8, rise: 18, top: 0.86 };
const outCubic = (t) => 1 - (1 - t) ** 3;
const inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
const DEF = {
  paper: "#f6f1e9",
  ink: "#26211d",
  muted: "#61584f",
  line: "#e1d6c7",
  line2: "#c2b29e",
  stage: "#eadfd0",
  sheet: "#fffcf6",
  sleeve: "#c98f5c",
  chip: "#efe6d8",
  chipOn: "#fdf8ef",
  clip: "#b8902c",
  card: "#eee4d4",
  accent: "#8a2f44",
  onAccent: "#fff6ee",
  draw1: "#6d7b48",
  draw2: "#e6d8bd",
  draw3: "#2e4868",
  draw4: "#b86b46",
  draw5: "#4a2f22",
  draw6: "#f5ecdc",
  base: "#f7f4ee",
  text: "#1f2024",
  subtle: "#5d5b60",
  rule: "#dcd7cd",
  highlight: "#8a2f44",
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
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const apart = (list, min) => list.filter((c, i) => list.some((o, j) => j !== i && dist(c, o) < min)).length;
const deriveDraws = (acc, tx, pg) => [acc, mixRgb(tx, pg, 0.12), mixRgb(acc, tx, 0.3), mixRgb(hueTurn(acc, 25), pg, 0.7), mixRgb(acc, tx, 0.2), mixRgb(WHITE, pg, 0.5)];
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, l2, st, sh, sv, cp, co, cl, cd, acc, oa0, dr;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const dark = luminance(pg) < 0.18;
    mu = mixRgb(tx, pg, 0.38);
    ln = mixRgb(tx, pg, 0.14);
    l2 = mixRgb(tx, pg, 0.3);
    acc = get("highlight");
    if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
    st = dark ? mixRgb(WHITE, pg, 0.08) : mixRgb(tx, pg, 0.08);
    sh = dark ? mixRgb(WHITE, pg, 0.12) : mixRgb(WHITE, pg, 0.7);
    sv = mixRgb(hueTurn(acc, 30), pg, 0.6);
    for (let p = 0.2; dist(sv, pg) < 36 && p <= 1; p += 0.2) sv = mixRgb(acc, mixRgb(hueTurn(acc, 30), pg, 0.6), p);
    cp = mixRgb(tx, pg, 0.06);
    co = sh;
    cl = mixRgb(tx, hueTurn(acc, 50), 0.2);
    cd = mixRgb(tx, pg, 0.08);
    oa0 = best(acc, [tx, pg]);
    dr = deriveDraws(acc, tx, pg);
  } else {
    pg = get("paper");
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
    mu = get("muted");
    ln = get("line");
    if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.14);
    l2 = get("line2");
    if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.3);
    acc = get("accent");
    if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
    st = get("stage");
    sh = get("sheet");
    sv = get("sleeve");
    cp = get("chip");
    co = get("chipOn");
    cl = get("clip");
    cd = get("card");
    oa0 = get("onAccent");
    dr = [1, 2, 3, 4, 5, 6].map((i) => get(`draw${i}`));
    if (apart(dr, 28) >= 3) dr = deriveDraws(contrast(dr[0], st) >= 1.6 ? dr[0] : lift(dr[0], st, 2.2), tx, pg);
  }
  if (dist(st, pg) < 10) st = luminance(pg) > 0.18 ? mixRgb(tx, pg, 0.07) : mixRgb(WHITE, pg, 0.08);
  if (dist(sv, st) < 28) sv = mixRgb(tx, sv, 0.2);
  if (dist(sv, st) < 28 || dist(sv, sh) < 28) sv = mixRgb(tx, st, 0.35);
  if (dist(co, cp) < 28) {
    co = luminance(cp) > 0.4 ? mixRgb(WHITE, cp, 0.75) : mixRgb(acc, cp, 0.4);
    if (dist(co, cp) < 28) co = mixRgb(acc, cp, 0.45);
  }
  if (dist(cl, co) < 28 || dist(cl, cp) < 28) cl = mixRgb(tx, cl, 0.4);
  mu = lift(mu, pg, 4.5);
  const oa = best(acc, [oa0, tx, pg]);
  const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
  const darkPage = luminance(pg) < 0.18;
  const out = {
    pg,
    tx,
    mu,
    ln,
    l2,
    st,
    sh,
    sv,
    cp,
    co,
    cl,
    cd,
    ac,
    oa,
    ct: lift(best(cp, [tx, pg]), cp, 7),
    cm: lift(mu, cp, 4.5),
    cot: lift(best(co, [tx, pg]), co, 7),
    com: lift(mu, co, 4.5),
    qt: lift(best(cd, [tx, pg]), cd, 7),
    qm: lift(mu, cd, 4.5),
    ss: mixRgb(tx, pg, 0.25),
    sd: mixRgb(tx, pg, 0.35),
    se: mixRgb(tx, sh, 0.1),
    svf: darkPage ? mixRgb(WHITE, sv, 0.1) : mixRgb(tx, sv, 0.12),
    svl: mixRgb(sh, sv, 0.35),
    ah: mixRgb(tx, ac, 0.12)
  };
  if (contrast(oa, out.ah) < 4.5) out.ah = ac;
  dr.forEach((d, i) => {
    out[`d${i + 1}`] = d;
  });
  out.dm = mixRgb(dr[2], dr[1], 0.5);
  out.dk = mixRgb(tx, dr[3], 0.3);
  return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const FILL_CSS = [1, 2, 3, 4, 5, 6].map((i) => `.f${i}{fill:var(--k-d${i})}`).join("") + ".fm{fill:var(--k-dm)}.fk{fill:var(--k-dk)}.fb{fill:var(--k-st)}.fl{fill:var(--k-ln)}.fs{fill:var(--k-l2)}.lt{fill:var(--k-sh);fill-opacity:.45}.lt2{fill:var(--k-sh);fill-opacity:.22}.dk{fill:var(--k-tx);fill-opacity:.18}.dk2{fill:var(--k-tx);fill-opacity:.32}";
const RAW = [
  "paper",
  "ink",
  "muted",
  "line",
  "line2",
  "stage",
  "sheet",
  "sleeve",
  "chip",
  "chip-on",
  "clip",
  "card",
  "accent",
  "on-accent",
  "draw1",
  "draw2",
  "draw3",
  "draw4",
  "draw5",
  "draw6",
  "base",
  "text",
  "subtle",
  "rule",
  "highlight",
  "surface"
];
const rawUse = (sel, list) => `${sel}{border:0 solid var(--${list[0]});border-left-color:var(--${list[1]});border-right-color:var(--${list[2]});border-bottom-color:var(--${list[3]});outline-color:var(--${list[4]});caret-color:var(--${list[5]});${list[6] ? `text-decoration-color:var(--${list[6]})` : ""}}`;
const RAW_CSS = [[".chapter", 0], [".wrap", 7], [".prod", 14], [".gal", 21]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
const notch = (r) => {
  const pts = Array.from({ length: 15 }, (_, i) => {
    const a = Math.PI - Math.PI * i / 14;
    return `calc(50% + ${(r * Math.cos(a)).toFixed(2)}px) ${(r * Math.sin(a)).toFixed(2)}px`;
  });
  return `polygon(0 0,${pts.join(",")},100% 0,100% 100%,0 100%)`;
};
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(64px,8cqi,120px) * var(--k-d)) clamp(16px,6cqi,96px);overflow-x:clip}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1240px;margin:0 auto}
.prod{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start}
.gal{grid-column:1/8;grid-row:1;min-inline-size:0}
.info{grid-column:8/13;grid-row:1;min-inline-size:0;padding-inline-start:12px}
.mir .gal{grid-column:6/13}.mir .info{grid-column:1/6;padding-inline:0 12px}
.galin{position:relative;display:flex;flex-direction:column;align-items:flex-start}
.mir .galin{align-items:flex-end}
.infoin{position:relative}

.pin .prod{grid-template-rows:var(--k-rows,auto)}
.pin .gal{block-size:var(--k-galbox,auto)}
.pin .info{align-self:stretch}
.pin .galin{position:sticky;top:var(--k-top,24px)}
.pin .infoin{position:sticky;top:var(--k-itop,24px)}
.narrow .prod{display:flex;flex-direction:column;align-items:stretch}
.narrow .gal{margin-top:24px}
.narrow .galin{align-items:stretch}
.narrow .rest{margin-top:28px}
.narrow .rest>:first-child{margin-top:0}

.win{position:relative;overflow:hidden;inline-size:var(--k-w,100%);max-inline-size:100%;aspect-ratio:1/1;border-radius:var(--k-r);background-color:var(--k-st);touch-action:pan-y;isolation:isolate;flex:none}
.portrait .win{aspect-ratio:4/5}
.win::after{content:"";position:absolute;left:0;right:0;bottom:0;block-size:44px;z-index:45;pointer-events:none;background:linear-gradient(to bottom,rgba(0,0,0,0),var(--k-ss));opacity:.22}
.sheet{position:absolute;left:6%;right:6%;top:5%;bottom:0;padding:10px;border-radius:2px;background-color:var(--k-sh);
  box-shadow:0 0 0 1px var(--k-se),0 14px 28px -16px var(--k-sd);transform-origin:50% 100%;z-index:var(--zs);transform:rotate(var(--rest))}
.narrow .sheet{left:4%;right:4%;top:4%;padding:6px}
.bare .sheet{inset:0;padding:0;border-radius:0;box-shadow:none}
.live .sheet{z-index:var(--zl);transform:translateY(calc((1 - var(--p,1)) * (100% + 8px))) rotate(calc(var(--rest) - (1 - var(--p,1)) * 2.4deg))}
.live.narrow .sheet,.live.lite .sheet{transform:translateY(calc((1 - var(--p,1)) * (100% + 8px))) rotate(var(--rest))}
.sheet.man{z-index:40}.sheet.man2{z-index:39}
.lift{position:absolute;left:0;right:0;bottom:100%;block-size:18px;background:linear-gradient(to top,var(--k-ss),rgba(0,0,0,0));opacity:var(--lift,0);pointer-events:none}
.pic{position:absolute;inset:10px;overflow:hidden;border-radius:1px;background-color:var(--k-st)}
.narrow .pic{inset:6px}
.bare .pic{inset:0;border-radius:0}
.pd,.hz,.pk{position:absolute;inset:0}
.live .pd{transform:translateY(calc((1 - var(--p,1)) * -6%))}
.live.narrow .pd,.live.lite .pd{transform:none}
.hz{transition:transform 800ms cubic-bezier(.2,.7,.2,1)}
.hv .win:hover .sheet.cur .hz{transform:scale(1.03);transition-duration:1400ms}
.pk{transform:translateY(calc(var(--z,0) * -2%)) scale(calc(1 + var(--z,0) * .04))}
.pk>.ph{position:absolute;inset:0;inline-size:100%;block-size:100%}
.art{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block;pointer-events:none}
${FILL_CSS}
.st6{fill:none;stroke:var(--k-d6);stroke-width:1.6;stroke-linecap:round}

.bag{position:relative;z-index:2;inline-size:var(--k-w,100%);max-inline-size:100%;block-size:var(--k-bagh,114px);margin-top:calc(-1 * var(--k-over,16px));flex:none;
  clip-path:inset(-24px -24px 0 -24px)}
.bk,.lb{position:absolute;left:0;right:0;top:0;background-color:var(--k-sv)}
.bk{bottom:0;border-radius:0 0 var(--k-r2) var(--k-r2)}
.lb{block-size:calc(var(--k-over,16px) + 4px);transform:translateY(calc(var(--bump,0) * -2px))}
.lip{position:absolute;left:0;right:0;top:0;block-size:3px;background-color:var(--k-svl);transform-origin:0 50%;transform:scaleX(var(--u,1))}
.fr{position:absolute;left:0;right:0;bottom:0;block-size:${WIDE.front}px;background-color:var(--k-svf);border-top:1px solid var(--k-svl);
  border-radius:0 0 var(--k-r2) var(--k-r2);clip-path:${notch(WIDE.notch / 2)};pointer-events:none;z-index:3}
.narrow .fr{block-size:${PHONE.front}px;clip-path:${notch(PHONE.notch / 2)}}
.bag.solo .fr{block-size:calc(100% - var(--k-over,16px) - 3px);clip-path:none}
.thumbs{position:absolute;left:16px;right:16px;top:var(--k-tt,22px);display:flex;gap:${WIDE.gap}px;z-index:1}
.narrow .thumbs{gap:${PHONE.gap}px}
.th{position:relative;flex:none;inline-size:var(--k-tw,84px);block-size:var(--k-th,84px);padding:4px;margin:0;border:0;border-radius:2px;background-color:var(--k-sh);
  outline:1px solid var(--k-cd);outline-offset:0;cursor:pointer;color:inherit;font:inherit;transform-origin:50% 100%;
  transform:translateY(calc(var(--e,0) * 1px - var(--r,0) * var(--k-raise,12px))) rotate(var(--tr,0deg));transition:translate 200ms ease,scale 120ms ease}
.narrow .th{padding:3px}
.th[aria-pressed="true"]{box-shadow:0 6px 0 -2px var(--k-l2)}
.th:focus-visible{outline:2px solid var(--k-tx);outline-offset:2px}
.hv .th:hover{translate:0 -4px}
.th:active{scale:.97}
.ease .th{transition:transform ${THUMB_EASE_MS}ms cubic-bezier(.3,1.4,.5,1),translate 200ms ease,scale 120ms ease}
.ti{position:relative;display:block;inline-size:100%;block-size:100%;overflow:hidden;background-color:var(--k-st)}
.ti>img{display:block;inline-size:100%;block-size:100%;object-fit:cover}
.tcap{position:absolute;left:0;top:0;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}

.caprow{display:flex;justify-content:space-between;align-items:baseline;gap:16px;inline-size:var(--k-w,100%);max-inline-size:100%;min-block-size:${CAP_H}px;padding-top:12px;
  font:500 12px/1.4 ${MONO};letter-spacing:.1em;color:var(--k-mu)}
.capt{text-transform:uppercase;overflow-wrap:anywhere;min-inline-size:0}
.count{flex:none;font-variant-numeric:tabular-nums}

.eb{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.nm{margin:0;font:400 clamp(36px,3.6cqi,56px)/1.04 ${DISPLAY};letter-spacing:-.005em;color:var(--k-tx);overflow-wrap:anywhere}
.narrow .nm{font-size:32px;line-height:1.08}
.prow{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 14px;margin-top:16px}
.pwin{display:inline-grid;overflow:hidden;align-items:end;flex:none;max-inline-size:100%}
.pv{grid-area:1/1;display:block;font:400 28px/1.2 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-tx);white-space:nowrap}
.pv.gone{clip-path:inset(50%)}
.pn{font:400 14px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;min-inline-size:0}
.bl{margin:18px 0 0;max-inline-size:460px;font:400 17px/1.6 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.narrow .bl{font-size:16px;margin-top:0}
.opts{margin-top:28px}
.ol{margin:0 0 12px;font:500 12px/1.4 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.osel{color:var(--k-mu)}
.chips{position:relative;display:flex;flex-wrap:wrap;gap:14px 10px;padding-top:8px}
.chip{position:relative;display:inline-flex;align-items:center;gap:6px;min-block-size:44px;max-inline-size:100%;padding:6px 18px;margin:0;border-radius:4px;border:1.5px solid var(--k-tx);
  background-color:var(--k-cp);color:var(--k-ct);font:500 15px/1.25 ${BODY};text-align:left;cursor:pointer;user-select:none;transform-origin:50% 100%;transition:background-color 160ms ease,box-shadow 160ms ease}
.chip.on{background-color:var(--k-co);color:var(--k-cot)}
.hv .chip:hover{box-shadow:0 2px 0 var(--k-tx)}
.cn{overflow-wrap:anywhere;min-inline-size:0}
.cpr{flex:none;color:var(--k-cm);white-space:nowrap}
.chip.on .cpr{color:var(--k-com)}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.clip{position:absolute;left:0;top:0;z-index:2;inline-size:20px;block-size:16px;overflow:visible;pointer-events:none;transform-origin:50% 0}
.clip .cb{fill:var(--k-cl)}
.clip .cm{stroke:var(--k-tx);stroke-width:1;fill:none}
.clip .ch{fill:var(--k-co)}
.onw{overflow:hidden;margin-top:12px}
.onw.none{display:none}
.onote{display:flex;align-items:baseline;gap:9px;margin:0;font:400 14px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.dot{flex:none;inline-size:7px;block-size:7px;border-radius:50%;background-color:var(--k-ac);transform:translateY(-1px)}
.cta{display:flex;align-items:center;justify-content:center;gap:10px;inline-size:100%;min-block-size:56px;padding:10px 20px;margin-top:28px;border-radius:var(--k-r);
  background-color:var(--k-ac);color:var(--k-oa);font:600 16px/1.25 ${BODY};text-decoration:none;text-align:center;overflow-wrap:anywhere;transition:background-color 160ms ease,transform 80ms ease}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform 160ms ease}
a.cta:hover{background-color:var(--k-ah)}
a.cta:hover svg{transform:translateX(3px)}
a.cta:active{transform:translateY(1px)}
.c2w{margin:14px 0 0;text-align:center}
.cta2{font:500 15px/1.4 ${BODY};color:var(--k-tx);text-decoration:underline 1px;text-decoration-color:var(--k-tx);text-underline-offset:4px;overflow-wrap:anywhere}
.qt{margin:32px 0 0;padding:20px 22px;border-radius:var(--k-r);background-color:var(--k-cd)}
.qq{margin:0;font:italic 400 19px/1.4 ${DISPLAY};color:var(--k-qt);overflow-wrap:anywhere}
.qb{display:flex;align-items:center;gap:10px;margin:10px 0 0;font:500 12px/1.4 ${MONO};letter-spacing:.06em;color:var(--k-qm);overflow-wrap:anywhere}
.qb i{flex:none;inline-size:16px;block-size:1px;background-color:var(--k-qm)}
.made{display:flex;align-items:center;gap:12px;margin-top:20px}
.made.solo{margin-top:32px}
.stamp{flex:none;inline-size:28px;block-size:28px}
.stamp .sr{fill:none;stroke:var(--k-ac);stroke-width:1.5}
.stamp .sw{fill:var(--k-ac)}
.mn{margin:0;font:400 14px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;min-inline-size:0}

.det{position:relative;margin-top:calc(88px * var(--k-d))}
.drule{display:block;block-size:1px;background-color:var(--k-ln);transform-origin:0 50%;transform:scaleX(var(--s,1))}
.dr{position:relative}
.rl{position:absolute;left:0;right:0;bottom:0;block-size:1px;background-color:var(--k-ln);transform-origin:0 50%;transform:scaleX(var(--s,1))}
.dhw{margin:0;font:inherit}
.dh{display:flex;align-items:center;justify-content:space-between;gap:24px;inline-size:100%;min-block-size:72px;padding:14px 0;margin:0;border:0;background:none;
  color:var(--k-tx);font:400 24px/1.25 ${DISPLAY};text-align:left;cursor:pointer}
.dt{overflow-wrap:anywhere;min-inline-size:0}
.ico{flex:none;inline-size:18px;block-size:14px;overflow:visible}
.ico .fr2{fill:var(--k-pg);stroke:var(--k-tx);stroke-width:1.5}
.ico .cd{fill:var(--k-tx);transition:transform 260ms ease}
.open .ico .cd{transform:translateY(5px)}
.ans{display:grid;grid-template-rows:0fr;overflow:hidden;transition:grid-template-rows ${CLOSE_MS}ms ${EASE}}
.open .ans{grid-template-rows:1fr;transition-duration:${OPEN_MS}ms}
.ain{min-block-size:0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.card{grid-column:5/12;padding-bottom:28px;min-inline-size:0}
.db{margin:0;max-inline-size:62ch;font:400 17px/1.65 ${BODY};color:var(--k-tx);white-space:pre-line;overflow-wrap:anywhere}
.narrow .dh{font-size:20px;min-block-size:64px}
.narrow .ain{display:block}
.narrow .db{font-size:16px}
.still .ans,.still .ico .cd,.still .th,.still .chip,.still .hz,.still .cta,.still .cta svg{transition:none!important}

.pend .rz{clip-path:inset(0 0 100% 0)}
.pend .clip{opacity:0}
`;
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CLIP = '<svg class="clip" viewBox="0 0 20 16" aria-hidden="true" focusable="false"><path class="cb" d="M3.4 0h13.2l2.6 8.6H.8z"/><rect class="cb" x=".6" y="7.6" width="18.8" height="8.4" rx="1.6"/><path class="cm" d="M1.4 12.2h17.2"/><circle class="ch" cx="10" cy="4.4" r="1.8"/></svg>';
const ICON = '<svg class="ico" viewBox="0 0 18 14" aria-hidden="true" focusable="false"><rect class="fr2" x=".75" y=".75" width="16.5" height="12.5" rx="1.5"/><rect class="cd" x="4.5" y="3.4" width="9" height="4.6" rx=".8"/></svg>';
const STAMP = '<svg class="stamp" viewBox="0 0 28 28" aria-hidden="true" focusable="false"><circle class="sr" cx="14" cy="14" r="12.6"/><rect class="sw" x="7" y="16.6" width="14" height="2.4" rx="1.2"/><path class="sw" d="M10.4 16.2c-.6-2.4-.2-4.6 1.2-6.2h4.8c1.4 1.6 1.8 3.8 1.2 6.2z"/><rect class="sw" x="13.2" y="19" width="1.6" height="3.4"/></svg>';
const filled = (value) => String(value ?? "").trim().length > 0;
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
const picOf = (option, count) => {
  const p = parseInt(String(option?.pic ?? "").trim(), 10);
  return Number.isFinite(p) && p >= 1 && p <= count ? p - 1 : -1;
};
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 20);
  const portrait = motion.ratio === "portrait", border = motion.border !== false, detailsOn = motion.details !== false;
  const single = motion.single !== false, mirror = motion.mirror === true;
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
  const P = narrow ? PHONE : WIDE;
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `sp${++uid}`;
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const stash = (path, readable = false) => {
    const box = make("span", "stash");
    if (!readable) hidden(box);
    box.append(ctx.text("span", "", path));
    return box;
  };
  const copyOf = (cls, path, value) => {
    const el = hidden(make("span", cls, value));
    el.dataset.fieldCopy = path;
    return el;
  };
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter now");
  chapter.dataset.palette = palette;
  const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["portrait", portrait], ["bare", !border], ["mir", mirror && !narrow]]) chapter.classList.toggle(cls, on);
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.style.setProperty("--k-d", String(density));
  chapter.style.setProperty("--k-r", `${radius}px`);
  chapter.style.setProperty("--k-r2", `${Math.max(radius - 2, 0)}px`);
  chapter.style.setProperty("--k-r3", `${Math.max(radius - 4, 0)}px`);
  chapter.style.setProperty("--k-raise", `${P.raise}px`);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const gallery = (Array.isArray(config.gallery) ? config.gallery : []).slice(0, GROUPS.gallery[1]);
  const G = Math.max(1, gallery.length);
  const options = (Array.isArray(config.options) ? config.options : []).slice(0, GROUPS.options[1]).filter((o) => o && typeof o === "object");
  const details = detailsOn ? (Array.isArray(config.details) ? config.details : []).slice(0, GROUPS.details[1]).filter((d) => d && (filled(d.title) || filled(d.body))) : [];
  const name = String(config.name ?? "").trim();
  const prod = make("div", "prod");
  prod.dataset.actBlock = "product";
  const rz = [];
  const ihead = make("div", "ihead");
  if (filled(config.eyebrow)) {
    const eb = ctx.text("p", "eb rz", "eyebrow");
    ihead.append(eb);
    rz.push(eb);
  }
  const nm = ctx.text("h2", "nm rz", "name");
  nm.id = `${id}-h`;
  ihead.append(nm);
  rz.push(nm);
  const basePrice = String(config.price ?? "").trim();
  let pwin = null, pvBase = null;
  const pvAlt = [];
  if (basePrice) {
    const prow = make("div", "prow rz");
    pwin = make("span", "pwin");
    pvBase = ctx.text("span", "pv", "price");
    pwin.append(pvBase);
    options.forEach((o, k) => {
      if (!filled(o.price)) return;
      const alt = copyOf("pv gone", `options.${k}.price`, String(o.price));
      pvAlt[k] = alt;
      pwin.append(alt);
    });
    prow.append(pwin);
    if (filled(config.priceNote)) prow.append(ctx.text("span", "pn", "priceNote"));
    ihead.append(prow);
    rz.push(prow);
  }
  const gal = make("div", "gal");
  const galin = make("div", "galin");
  gal.append(galin);
  const win = make("div", "win");
  const sheets = [];
  for (let k = 0; k < G; k++) {
    const g = gallery[k] || {};
    const sheet = make("div", "sheet");
    sheet.style.setProperty("--rest", `${border ? REST[k % 6] : 0}deg`);
    sheet.style.setProperty("--zs", String(G - k));
    sheet.style.setProperty("--zl", String(k + 1));
    const lifted = hidden(make("i", "lift"));
    const pic = make("div", "pic");
    const pd = make("div", "pd"), hz = make("div", "hz"), pk = make("div", "pk");
    pd.append(hz);
    hz.append(pk);
    pic.append(pd);
    let photo = null, svg = null;
    if (k < SLOTS && gallery[k]) {
      const box = ctx.slot(`gallery.${k}.media`, { className: "ph" });
      const img = box.querySelector("img");
      if (hasImg(g.media)) {
        photo = img;
        if (img && !filled(g.media?.alt)) img.alt = String(g.caption ?? "").trim() || name || "";
      } else {
        box.insertAdjacentHTML("afterbegin", artHtml(k));
        if (img) img.alt = "";
        svg = box.querySelector("svg.art");
      }
      pk.append(box);
    } else {
      pk.innerHTML = artHtml(k);
      svg = pk.querySelector("svg.art");
    }
    sheet.append(lifted, pic);
    win.append(sheet);
    sheets.push({ k, el: sheet, pd, lift: lifted, photo, pose: svg ? bindArt(svg) : null, tPose: null });
  }
  galin.append(win);
  const bag = make("div", G > 1 ? "bag" : "bag solo");
  const lb = hidden(make("div", "lb"));
  lb.append(make("i", "lip"));
  bag.append(hidden(make("div", "bk")), lb);
  const thumbs = [];
  const thumbTpl = String(config.a11y?.thumb ?? "").trim();
  if (G > 1) {
    const row = make("div", "thumbs");
    row.setAttribute("role", "group");
    if (filled(config.a11y?.thumbs)) row.setAttribute("aria-label", String(config.a11y.thumbs).trim());
    for (let k = 0; k < G; k++) {
      const g = gallery[k] || {};
      const btn = make("button", "th");
      btn.type = "button";
      btn.setAttribute("aria-pressed", "false");
      btn.style.setProperty("--tr", `${k % 2 ? -1.2 : 1.2}deg`);
      const ti = hidden(make("span", "ti"));
      const src = sheets[k].photo;
      let tsvg = null;
      if (src) {
        const img = make("img");
        img.alt = "";
        img.decoding = "async";
        img.draggable = false;
        img.src = src.currentSrc || src.src;
        img.style.objectPosition = src.style.objectPosition;
        ti.append(img);
      } else {
        ti.innerHTML = artHtml(k);
        tsvg = ti.querySelector("svg");
      }
      btn.append(ti);
      btn.append(ctx.text("span", "tcap", `gallery.${k}.caption`));
      if (!filled(g.caption)) btn.setAttribute("aria-label", thumbTpl ? thumbTpl.replace(/{n}/g, String(k + 1)).replace(/{total}/g, String(G)) : `${k + 1} / ${G}`);
      row.append(btn);
      thumbs.push(btn);
      sheets[k].tpose = tsvg ? bindArt(tsvg) : null;
    }
    bag.append(row);
  }
  bag.append(hidden(make("div", "fr")));
  galin.append(bag);
  const caprow = make("div", "caprow");
  const capt = copyOf("capt", "gallery.0.caption", String(gallery[0]?.caption ?? ""));
  caprow.append(capt);
  let count = null;
  if (G > 1) {
    count = hidden(make("span", "count", `1 / ${G}`));
    caprow.append(count);
  }
  galin.append(caprow);
  for (const key of ["thumbs", "thumb"]) if (filled(config.a11y?.[key])) galin.append(stash(`a11y.${key}`));
  if (G === 1 && gallery[0]) caprow.append(stash("gallery.0.caption"));
  const rest = make("div", "rest");
  if (filled(config.blurb)) {
    const bl = ctx.text("p", "bl rz", "blurb");
    rest.append(bl);
    rz.push(bl);
  }
  const chips = [];
  let clip = null, chipBox = null, osel = null, onw = null, onote = null, optsBox = null;
  if (options.length) {
    optsBox = make("div", "opts rz");
    const groupName = String(config.optionLabel ?? "").trim();
    if (groupName) {
      const ol = make("p", "ol");
      ol.id = `${id}-ol`;
      ol.append(ctx.text("span", "", "optionLabel"), hidden(make("span", "sep", ": ")));
      osel = copyOf("osel", "options.0.name", String(options[0]?.name ?? ""));
      ol.append(osel);
      optsBox.append(ol);
    }
    chipBox = make("div", "chips");
    chipBox.setAttribute("role", "radiogroup");
    if (groupName) chipBox.setAttribute("aria-labelledby", `${id}-ol`);
    else if (name) chipBox.setAttribute("aria-label", name);
    options.forEach((o, k) => {
      const chip = make("div", "chip");
      chip.setAttribute("role", "radio");
      chip.setAttribute("aria-checked", "false");
      chip.tabIndex = -1;
      chip.append(ctx.text("span", "cn", `options.${k}.name`));
      if (filled(o.price)) {
        const pr = make("span", "cpr");
        pr.append(hidden(make("span", "", "· ")), ctx.text("span", "", `options.${k}.price`));
        chip.append(pr);
      }
      if (filled(o.note)) chip.append(stash(`options.${k}.note`));
      if (filled(o.pic)) chip.append(stash(`options.${k}.pic`));
      chipBox.append(chip);
      chips.push(chip);
    });
    chipBox.insertAdjacentHTML("beforeend", CLIP);
    clip = chipBox.querySelector(".clip");
    optsBox.append(chipBox);
    onw = make("div", "onw");
    onote = make("p", "onote");
    onote.append(hidden(make("i", "dot")));
    onote.append(make("span", "ont"));
    onw.append(onote);
    optsBox.append(onw);
    rest.append(optsBox);
    rz.push(optsBox);
  }
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    const btn = make(href ? "a" : "span", "cta rz");
    if (href) btn.href = href;
    btn.append(ctx.text("span", "bt", "cta.text"));
    btn.insertAdjacentHTML("beforeend", ARROW);
    rest.append(btn);
    rz.push(btn);
  }
  if (filled(config.cta2?.text)) {
    const href = ctx.href("cta2.link");
    const p = make("p", "c2w rz");
    const a = ctx.text(href ? "a" : "span", "cta2", "cta2.text");
    if (href) a.href = href;
    p.append(a);
    rest.append(p);
    rz.push(p);
  }
  let quoteBox = null;
  if (filled(config.quote)) {
    quoteBox = make("figure", "qt rz");
    const bq = make("blockquote", "qw");
    bq.style.margin = "0";
    bq.append(ctx.text("p", "qq", "quote"));
    quoteBox.append(bq);
    if (filled(config.quoteBy)) {
      const fc = make("figcaption", "qb");
      fc.append(hidden(make("i")), ctx.text("span", "", "quoteBy"));
      quoteBox.append(fc);
    }
    rest.append(quoteBox);
    rz.push(quoteBox);
  }
  if (filled(config.madeNote)) {
    const made = make("div", quoteBox ? "made rz" : "made solo rz");
    made.insertAdjacentHTML("afterbegin", STAMP);
    made.append(ctx.text("p", "mn", "madeNote"));
    rest.append(made);
    rz.push(made);
  }
  let info = null, infoin = null;
  if (narrow) prod.append(ihead, gal, rest);
  else {
    info = make("div", "info");
    infoin = make("div", "infoin");
    infoin.append(ihead, rest);
    info.append(infoin);
    prod.append(gal, info);
  }
  wrap.append(prod);
  const rows = [];
  let det = null, drule = null;
  if (details.length) {
    det = make("div", "det");
    det.dataset.actBlock = "details";
    drule = hidden(make("i", "drule"));
    det.append(drule);
    details.forEach((d, k) => {
      const dr = make("div", "dr");
      const hw = make("h3", "dhw");
      const btn = make("button", "dh");
      btn.type = "button";
      btn.id = `${id}-d${k}`;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", `${id}-a${k}`);
      btn.append(ctx.text("span", "dt", `details.${k}.title`));
      btn.insertAdjacentHTML("beforeend", ICON);
      hw.append(btn);
      const ans = make("div", "ans");
      ans.id = `${id}-a${k}`;
      ans.setAttribute("role", "region");
      ans.setAttribute("aria-labelledby", btn.id);
      const ain = make("div", "ain");
      const card = make("div", "card");
      card.append(ctx.text("p", "db", `details.${k}.body`));
      ain.append(card);
      ans.append(ain);
      ans.inert = true;
      const rl = hidden(make("i", "rl"));
      dr.append(hw, ans, rl);
      det.append(dr);
      rows.push({ k, dr, btn, ans, card, rl, on: false, timer: null });
    });
    wrap.append(det);
  }
  const running = /* @__PURE__ */ new Map();
  let lastFrame = performance.now(), stopLoop = null;
  const busy = () => running.size > 0;
  function startLoop() {
    lastFrame = performance.now();
    if (stopLoop) return;
    stopLoop = scope.loop(() => {
      lastFrame = performance.now();
      if (!busy()) {
        stopLoop?.();
        stopLoop = null;
      }
    });
  }
  function animate(el, frames, duration, delay = 0, easing = EASE, done = null) {
    if (!el || typeof el.animate !== "function") {
      done?.();
      return null;
    }
    const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: "backwards" });
    let over = false;
    const end = () => {
      if (over) return;
      over = true;
      running.delete(anim);
      done?.();
    };
    running.set(anim, end);
    scope.animation(anim);
    anim.addEventListener("finish", end, { once: true });
    anim.addEventListener("cancel", end, { once: true });
    startLoop();
    return anim;
  }
  function finishAll() {
    for (const [anim, end] of [...running]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
      end();
    }
    running.clear();
  }
  const lastVar = /* @__PURE__ */ new Map();
  const setVar = (el, name2, value, eps = 2e-3) => {
    let rec = lastVar.get(el);
    if (!rec) {
      rec = {};
      lastVar.set(el, rec);
    }
    const old = rec[name2];
    if (old !== void 0 && Math.abs(old - value) < eps && !(value === 0 || value === 1)) return;
    if (old === value) return;
    rec[name2] = value;
    el.style.setProperty(name2, String(Math.round(value * 1e4) / 1e4));
  };
  const state = { img: 0, opt: options.length ? 0 : -1 };
  function markThumbs(k) {
    thumbs.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
    const g = gallery[k] || {};
    capt.textContent = String(g.caption ?? "");
    capt.dataset.fieldCopy = `gallery.${k}.caption`;
    if (count) count.textContent = `${k + 1} / ${G}`;
    sheets.forEach((s) => {
      s.el.classList.toggle("cur", s.k === k);
      s.el.classList.toggle("top", s.k === k);
    });
  }
  function setCurrent(k) {
    if (k === state.img) return;
    state.img = k;
    markThumbs(k);
  }
  function stillLook() {
    for (const s of sheets) {
      s.el.style.removeProperty("--p");
      s.el.style.removeProperty("--lift");
      s.el.style.removeProperty("--z");
    }
    thumbs.forEach((b, i) => {
      b.style.setProperty("--e", "0");
      b.style.setProperty("--r", i === state.img ? "1" : "0");
    });
    lastVar.clear();
  }
  let geo = null, lock = null;
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function measure() {
    if (!scope.alive) return;
    const vh = window.innerHeight, colW = gal.clientWidth || wrap.clientWidth;
    const f = portrait ? 1.25 : 1, top = Math.max(24, 0.05 * vh);
    const thumbsFor = (W2) => {
      const cap = portrait ? 72 : P.tw;
      const tw = G > 1 ? Math.max(28, Math.min(cap, (W2 - 32 - (G - 1) * P.gap) / G)) : 0;
      const th = portrait ? tw * 1.25 : tw;
      return { tw, th, bagH: G > 1 ? th + P.extra : P.extra };
    };
    let W, t, short = false;
    if (narrow) {
      W = colW;
      t = thumbsFor(W);
    } else {
      t = thumbsFor(Math.min(colW, 680));
      W = Math.min(colW, (vh - 2 * top - (t.bagH - P.over) - CAP_H) / f);
      t = thumbsFor(W);
      W = Math.min(colW, (vh - 2 * top - (t.bagH - P.over) - CAP_H) / f);
      if (vh < SHORT_VH || W < MIN_W) {
        short = true;
        W = Math.max(Math.min(colW, 200), Math.min(colW, vh - 140));
        t = thumbsFor(W);
      }
    }
    const pin = !narrow && !short && !still;
    chapter.classList.toggle("short", short);
    chapter.classList.toggle("pin", pin);
    const cs = chapter.style;
    cs.setProperty("--k-w", `${Math.floor(W)}px`);
    cs.setProperty("--k-tw", `${t.tw.toFixed(1)}px`);
    cs.setProperty("--k-th", `${t.th.toFixed(1)}px`);
    cs.setProperty("--k-bagh", `${t.bagH.toFixed(1)}px`);
    cs.setProperty("--k-over", `${P.over}px`);
    cs.setProperty("--k-tt", `${(t.bagH - P.front - P.vis * t.th).toFixed(1)}px`);
    cs.setProperty("--k-top", `${top.toFixed(1)}px`);
    if (!pin) {
      cs.removeProperty("--k-rows");
      cs.removeProperty("--k-galbox");
    }
    const galH = galin.offsetHeight, infoH = infoin ? infoin.offsetHeight : 0;
    let D = 0, galbox = galH, itop = top;
    if (pin) {
      const extra = Math.max(0, infoH - galH);
      D = G > 1 ? Math.min(D_MAX, D_PER * (G - 1)) * vh : 0;
      if (extra + D > PIN_MAX * vh) D = Math.max(0, PIN_MAX * vh - extra);
      const track = Math.max(galH, infoH) + D;
      galbox = Math.min(track, galH + PIN_MAX * vh);
      itop = infoH <= vh - 2 * top ? top : vh - infoH - top;
      cs.setProperty("--k-rows", `minmax(${Math.ceil(track)}px, auto)`);
      cs.setProperty("--k-galbox", `${Math.ceil(galbox)}px`);
      cs.setProperty("--k-itop", `${itop.toFixed(1)}px`);
    }
    const y0 = window.scrollY, M = maxScroll();
    const colTop = gal.getBoundingClientRect().top + y0;
    const winOff = win.offsetTop, bagOff = bag.offsetTop, winH = win.offsetHeight;
    const winTop = colTop + winOff, bagTop = colTop + bagOff;
    const pinStart = colTop - top, pinEnd = colTop + (galbox - galH) - top;
    let A = bagTop - 0.96 * vh;
    let B = pin ? pinEnd : winTop + 0.2 * vh;
    const starts = [], lens = [];
    if (pin && G > 1) {
      A = Math.min(winTop - 0.8 * vh, pinStart - 0.3 * vh);
      if (B - pinStart < 0.2 * vh * (G - 1)) B = pinStart + 0.2 * vh * (G - 1);
      const Lp = Math.min(PIECE_MAX * vh, (B - pinStart) / (G - 1));
      starts.push(A);
      lens.push(pinStart - A);
      for (let k = 1; k < G; k++) {
        starts.push(pinStart + (k - 1) * Lp);
        lens.push(Lp);
      }
    } else {
      A = Math.min(winTop - 0.8 * vh, A);
      if (B - A < 0.3 * vh) B = A + 0.3 * vh;
      const L2 = Math.min(PIECE_MAX * vh, (B - A) / G);
      for (let k = 0; k < G; k++) {
        starts.push(A + k * L2);
        lens.push(L2);
      }
    }
    const allDone = A >= M;
    const E = starts[G - 1] + lens[G - 1];
    if (!allDone && E > M) {
      const r = (M - A) / (E - A);
      for (let k = 0; k < G; k++) {
        starts[k] = A + (starts[k] - A) * r;
        lens[k] *= r;
      }
    }
    if (B > M) B = M;
    const L = lens[G - 1];
    const tEnd = Math.max(starts[G - 1] + 0.18 * lens[G - 1] + 1, Math.min(B + 0.5 * vh, M));
    const emA = bagTop - vh, emB = bagTop - P.top * vh;
    const lines = [];
    if (det) {
      const all = [drule, ...rows.map((r) => r.rl)];
      for (const el of all) {
        const y = el.getBoundingClientRect().top + y0;
        lines.push({ el, a: y - 0.96 * vh, b: y - 0.8 * vh });
      }
    }
    const prodTop = prod.getBoundingClientRect().top + y0, prodH = prod.offsetHeight;
    geo = { vh, top, pin, short, W, winH, winTop, bagTop, pinStart, pinEnd, A, B, L, starts, lens, tEnd, emA, emB, M, allDone, lines, prodTop, prodH, D, galH, infoH, galbox, itop };
    if (lock === null) {
      const winV = winTopAt(y0);
      lock = winV < vh;
    }
    if (!still) chapter.classList.add("live");
  }
  function winTopAt(y) {
    if (!geo) return 0;
    if (!geo.pin) return geo.winTop - y;
    if (y < geo.pinStart) return geo.winTop - y;
    if (y <= geo.pinEnd) return geo.top + (geo.winTop - geo.pinStart - geo.top);
    return geo.winTop + (geo.pinEnd - geo.pinStart) - y;
  }
  const winSeen = (y) => {
    const t = winTopAt(y);
    return t < geo.vh && t + geo.winH > 0;
  };
  function prog(y, a, b) {
    const M = geo.M;
    if (b > M) {
      b = M;
      if (a > b - 1) a = b - 1;
    }
    if (b <= a) return y >= b ? 1 : 0;
    return clamp((y - a) / (b - a), 0, 1);
  }
  let manual = -1, lastY = null, manualHome = null;
  function render(force = false) {
    if (still || !geo) return;
    const y = window.scrollY;
    if (!force && y === lastY) return;
    lastY = y;
    if (manual >= 0 && manualHome === null && !winSeen(y)) cancelManual();
    const { A, starts, lens } = geo;
    const u = lock || geo.allDone || lite ? 1 : prog(y, geo.emA, geo.emB);
    setVar(bag, "--u", u);
    thumbs.forEach((b, j) => setVar(b, "--e", P.rise * (1 - outCubic(clamp((u - 0.08 * j) / 0.5, 0, 1))), 0.05));
    if (manual < 0) {
      let cur = 0, bump = 0;
      const pulled = sheets.map((s, k) => {
        const q = geo.allDone ? 1 : prog(y, starts[k], starts[k] + lens[k]);
        const fixed = k === 0 && lock;
        const lin = fixed ? 1 : clamp((q - 0.18) / 0.64, 0, 1);
        if (fixed || q >= 0.5) cur = k;
        if (!fixed && q > 0.8 && q < 0.9) bump = Math.sin(Math.PI * (q - 0.8) / 0.1);
        const shade = fixed || lite ? 0 : q < 0.18 ? 0 : q < 0.62 ? 1 : q < 0.76 ? 1 - (q - 0.62) / 0.14 : 0;
        setVar(s.el, "--p", inOutCubic(lin));
        setVar(s.el, "--lift", shade, 0.01);
        return outCubic(lin);
      });
      thumbs.forEach((b, k) => setVar(b, "--r", clamp(pulled[k] - (pulled[k + 1] || 0), 0, 1)));
      setVar(bag, "--bump", lite ? 0 : bump, 0.01);
      setCurrent(cur);
    }
    for (const s of sheets) {
      let t;
      if (manual >= 0) {
        if (s.k !== manual) continue;
        t = prog(y, A - 0.5 * geo.vh, geo.B + 0.5 * geo.vh);
      } else {
        const start = starts[s.k] + 0.18 * lens[s.k], end = s.k < G - 1 ? starts[s.k + 1] + 0.82 * lens[s.k + 1] : geo.tEnd;
        t = prog(y, start, end);
      }
      if (s.tPose !== null && Math.abs(s.tPose - t) < 2e-3 && !(t === 0 || t === 1)) continue;
      if (s.tPose === t) continue;
      s.tPose = t;
      if (s.pose) {
        s.pose(t, lite);
        s.tpose?.(t, lite);
      } else if (s.photo && !lite) setVar(s.el, "--z", t);
    }
    for (const ln of geo.lines) setVar(ln.el, "--s", prog(y, ln.a, ln.b), 4e-3);
  }
  function finishPull() {
    for (const [anim, end] of [...running]) {
      const t = anim.effect?.target;
      if (t && (t.classList?.contains("sheet") || t.classList?.contains("pd") || t.classList?.contains("lift") || t.classList?.contains("lb"))) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
        end();
      }
    }
  }
  function settleThumbs(k, mode) {
    if (mode === "pull" && !still) {
      bag.classList.add("ease");
      scope.later(() => bag.classList.remove("ease"), THUMB_EASE_MS + 60);
    }
    thumbs.forEach((b, i) => setVar(b, "--r", i === k ? 1 : 0));
  }
  function show(k, mode = "pull") {
    k = clamp(k, 0, G - 1);
    if (manual === k) return;
    if (manual < 0 && state.img === k && (still || !geo || sheetOut(k))) {
      if (!still && geo) {
        manual = k;
        sheets[k].el.classList.add("man");
        sheets[k].tPose = null;
      }
      return;
    }
    finishPull();
    const prev = manual;
    for (const s2 of sheets) s2.el.classList.remove("man", "man2");
    if (prev >= 0 && prev !== k) sheets[prev].el.classList.add("man2");
    manual = still ? -1 : k;
    const s = sheets[k];
    s.el.classList.add("man");
    state.img = k;
    markThumbs(k);
    settleThumbs(k, mode);
    if (still || !geo) return;
    setVar(s.el, "--p", 1);
    setVar(s.el, "--lift", 0, 0.01);
    s.tPose = null;
    render(true);
    if (mode !== "pull") {
      if (prev >= 0) sheets[prev].el.classList.remove("man2");
      return;
    }
    const rest2 = border ? REST[k % 6] : 0, H = s.el.offsetHeight + 8;
    const done = () => {
      if (manual === k) {
        for (const o of sheets) if (o !== s) o.el.classList.remove("man2");
      }
    };
    if (lite || narrow) {
      animate(s.el, [{ transform: `translateY(${H}px) rotate(${rest2}deg)` }, { transform: `rotate(${rest2}deg)` }], lite ? LITE_PULL : PULL_MS, 0, PULL_EASE, done);
      if (!lite) animate(s.lift, [{ opacity: 1 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], PULL_MS, 0, "linear");
      return;
    }
    const total = PULL_MS + BUMP_MS, at = PULL_MS / total;
    animate(s.el, [
      { transform: `translateY(${H}px) rotate(${rest2 - 2.4}deg)`, easing: PULL_EASE },
      { transform: `translateY(0px) rotate(${rest2}deg)`, offset: at, easing: "ease-out" },
      { transform: `translateY(3px) rotate(${rest2}deg)`, offset: at + (1 - at) * 0.45, easing: "ease-in-out" },
      { transform: `translateY(0px) rotate(${rest2}deg)` }
    ], total, 0, "linear", done);
    animate(s.pd, [{ transform: "translateY(-6%)" }, { transform: "none" }], PULL_MS + 80, 0, PULL_EASE);
    animate(s.lift, [{ opacity: 1 }, { opacity: 1, offset: 0.82 }, { opacity: 0 }], PULL_MS, 0, "linear");
    animate(lb, [{ transform: "none" }, { transform: "translateY(-2px)", offset: 0.5 }, { transform: "none" }], BUMP_MS, PULL_MS, "ease-in-out");
  }
  const sheetOut = (k) => {
    const rec = lastVar.get(sheets[k].el);
    return !rec || rec["--p"] === void 0 || rec["--p"] >= 0.999;
  };
  function cancelManual() {
    if (manual < 0) return;
    finishPull();
    manual = -1;
    manualHome = null;
    for (const s of sheets) {
      s.el.classList.remove("man", "man2");
      s.tPose = null;
    }
    if (geo) {
      lastY = null;
      render(true);
    }
  }
  let clipAt = null;
  function clipSpot(k) {
    const chip = chips[k];
    return chip ? { x: chip.offsetLeft + chip.offsetWidth / 2 - 10, y: chip.offsetTop - 8 } : null;
  }
  function placeClip() {
    if (!clip || state.opt < 0) return;
    const p = clipSpot(state.opt);
    clipAt = p;
    clip.style.left = `${Math.round(p.x)}px`;
    clip.style.top = `${Math.round(p.y)}px`;
  }
  function currentPrice() {
    return state.opt >= 0 && pvAlt[state.opt] ? pvAlt[state.opt] : pvBase;
  }
  function syncPrice(to) {
    for (const el of [pvBase, ...pvAlt]) if (el) el.classList.toggle("gone", el !== to);
  }
  function setPrice(from, mode) {
    if (!pwin) return;
    const to = currentPrice();
    if (to === from || mode !== "pull" || still || from.textContent.trim() === to.textContent.trim()) {
      syncPrice(to);
      return;
    }
    for (const el of [pvBase, ...pvAlt]) if (el && el !== to && el !== from) el.classList.add("gone");
    to.classList.remove("gone");
    from.classList.remove("gone");
    animate(from, [{ transform: "none" }, { transform: "translateY(-100%)" }], ROLL_MS, 0, ROLL_EASE, () => {
      if (currentPrice() !== from) from.classList.add("gone");
    });
    animate(to, [{ transform: "translateY(100%)" }, { transform: "none" }], ROLL_MS, 0, ROLL_EASE);
  }
  function setNote(k, mode) {
    if (!onw) return;
    const o = options[k] || {};
    const text = String(o.note ?? "").trim();
    const t = onote.querySelector(".ont");
    t.textContent = text;
    if (text) t.dataset.fieldCopy = `options.${k}.note`;
    else delete t.dataset.fieldCopy;
    t.setAttribute("aria-hidden", "true");
    onw.classList.toggle("none", !text);
    if (text && mode === "pull" && !still) animate(onote, [{ transform: "translateY(8px)" }, { transform: "none" }], NOTE_MS, 0, EASE);
  }
  function pick(k, mode = "pull", { focus = false, image = true } = {}) {
    if (!chips.length) return;
    k = clamp(k, 0, chips.length - 1);
    const prev = state.opt, fromPrice = currentPrice();
    state.opt = k;
    chips.forEach((c, i) => {
      const on = i === k;
      c.setAttribute("aria-checked", String(on));
      c.classList.toggle("on", on);
      c.tabIndex = on ? 0 : -1;
    });
    if (focus) chips[k].focus({ preventScroll: true });
    if (osel) {
      osel.textContent = String(options[k]?.name ?? "");
      osel.dataset.fieldCopy = `options.${k}.name`;
    }
    setNote(k, prev === k ? "now" : mode);
    if (fromPrice) setPrice(fromPrice, mode);
    const to = clipSpot(k);
    if (clip && to) {
      const from = clipAt;
      clipAt = to;
      clip.style.left = `${Math.round(to.x)}px`;
      clip.style.top = `${Math.round(to.y)}px`;
      if (mode === "pull" && !still && prev !== k) {
        if (from && prev >= 0) {
          const ghost = clip.cloneNode(true);
          ghost.style.left = `${Math.round(from.x)}px`;
          ghost.style.top = `${Math.round(from.y)}px`;
          chipBox.append(ghost);
          animate(ghost, [{ transform: "none", opacity: 1 }, { transform: "translateY(-12px) rotate(10deg)", opacity: 0 }], CLIP_OFF, 0, "cubic-bezier(.4,0,.6,1)", () => ghost.remove());
        }
        animate(clip, [{ transform: "translateY(-16px) rotate(-14deg)" }, { transform: "none" }], lite ? 200 : CLIP_MS, 0, lite ? EASE : CLIP_EASE);
        if (!lite) animate(chips[k], [{ transform: "none" }, { transform: "scale(1.02, .92)", offset: 0.4 }, { transform: "none" }], SQUASH_MS, CLIP_MS * 0.62, "ease-out");
      }
    }
    if (image) {
      const p = picOf(options[k], G);
      if (p >= 0) show(p, mode);
    }
  }
  function setOpen(row, on, mode = "pull") {
    if (row.on === on) return;
    row.on = on;
    row.dr.classList.toggle("open", on);
    row.btn.setAttribute("aria-expanded", String(on));
    if (row.timer) {
      row.timer();
      row.timer = null;
    }
    if (on) {
      row.ans.inert = false;
      if (mode === "pull" && !still) animate(row.card, [{ transform: "translateY(-28px)" }, { transform: "none" }], CARD_MS, 0, CARD_EASE);
    } else if (mode === "pull" && !still) {
      animate(row.card, [{ transform: "none" }, { transform: "translateY(-28px)" }], CLOSE_MS, 0, "cubic-bezier(.4,0,.6,1)");
      row.timer = scope.later(() => {
        row.timer = null;
        if (!row.on) row.ans.inert = true;
      }, CLOSE_MS + 20);
    } else row.ans.inert = true;
  }
  function defaultOpen(mode) {
    rows.forEach((row, i) => setOpen(row, still || i === 0, mode));
  }
  for (const row of rows) {
    scope.listen(row.btn, "click", () => {
      const on = !row.on;
      if (on && single && !still) {
        for (const other of rows) if (other !== row) setOpen(other, false, "pull");
      }
      setOpen(row, on, "pull");
      scope.later(remeasure, OPEN_MS + 60);
    });
  }
  thumbs.forEach((btn, k) => {
    scope.listen(btn, "click", () => show(k, "pull"));
    scope.listen(btn, "keydown", (event) => {
      const keys = { ArrowRight: k + 1, ArrowDown: k + 1, ArrowLeft: k - 1, ArrowUp: k - 1, Home: 0, End: G - 1 };
      if (!(event.key in keys)) return;
      event.preventDefault();
      const next = clamp(keys[event.key], 0, G - 1);
      thumbs[next].focus({ preventScroll: true });
      show(next, "pull");
    });
  });
  chips.forEach((chip, k) => {
    scope.listen(chip, "click", () => {
      if (state.opt !== k) pick(k, "pull");
    });
    scope.listen(chip, "keydown", (event) => {
      const keys = { ArrowRight: k + 1, ArrowDown: k + 1, ArrowLeft: k - 1, ArrowUp: k - 1, Home: 0, End: chips.length - 1 };
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        if (state.opt !== k) pick(k, "pull");
        return;
      }
      if (!(event.key in keys)) return;
      event.preventDefault();
      const next = clamp(keys[event.key], 0, chips.length - 1);
      if (next !== state.opt) pick(next, "pull", { focus: true });
      else chips[next].focus();
    });
  });
  if (G > 1 && narrow) {
    let sx = 0, sy = 0, down = false;
    scope.listen(win, "pointerdown", (event) => {
      down = true;
      sx = event.clientX;
      sy = event.clientY;
    }, { passive: true });
    scope.listen(win, "pointerup", (event) => {
      if (!down) return;
      down = false;
      const dx = event.clientX - sx, dy = event.clientY - sy;
      if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) show((state.img + (dx < 0 ? 1 : -1) + G) % G, "pull");
    }, { passive: true });
    scope.listen(win, "pointercancel", () => {
      down = false;
    });
  }
  const rise = (el, delay) => animate(el, [
    { transform: `translateY(${RZ_PX}px)`, clipPath: "inset(0 0 100% 0)" },
    { transform: "none", clipPath: "inset(0 0 -10% 0)" }
  ], RZ_MS, delay, EASE);
  let intro = memo.has("product") || still ? "done" : "idle";
  function playProduct(instant) {
    if (instant || still) return;
    rz.forEach((el, i) => rise(el, RZ_AT + i * RZ_STEP));
    if (clip) {
      const at = RZ_AT + Math.max(0, rz.indexOf(optsBox)) * RZ_STEP + RZ_MS;
      animate(clip, [{ transform: "translateY(-16px) rotate(-14deg)", opacity: 0 }, { transform: "translateY(-10px) rotate(-10deg)", opacity: 1, offset: 0.3 }, { transform: "none", opacity: 1 }], lite ? 200 : CLIP_MS + 60, at, lite ? EASE : CLIP_EASE);
      if (!lite && chips[state.opt]) animate(chips[state.opt], [{ transform: "none" }, { transform: "scale(1.02, .92)", offset: 0.4 }, { transform: "none" }], SQUASH_MS, at + CLIP_MS * 0.7, "ease-out");
    }
  }
  function begin(instant) {
    intro = "done";
    memo.add("product");
    prod.classList.remove("pend");
    playProduct(instant);
  }
  function prime() {
    if (intro !== "idle" || !geo) return;
    const y = window.scrollY, vh = geo.vh, trig = geo.prodTop + SHOW_AT * Math.min(geo.prodH, vh) - vh;
    if (geo.prodTop - y >= vh && trig <= geo.M) {
      intro = "pending";
      prod.classList.add("pend");
    } else if (geo.prodTop + geo.prodH - y > 0) begin(false);
    else {
      intro = "done";
      memo.add("product");
    }
  }
  function triggers(instant) {
    if (intro !== "pending" || !geo) return;
    const y = window.scrollY, trig = geo.prodTop + SHOW_AT * Math.min(geo.prodH, geo.vh) - geo.vh;
    if (y > geo.prodTop + geo.prodH) begin(true);
    else if (y >= trig) begin(instant);
  }
  function settleAll() {
    if (intro === "pending") begin(true);
    finishAll();
  }
  markThumbs(0);
  stillLook();
  if (chips.length) pick(0, "now", { image: false });
  defaultOpen("now");
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), queued = false;
  const frame = () => {
    queued = false;
    render();
  };
  const home = (y) => {
    if (manualHome === null) return;
    if (Math.abs(y - manualHome) < 2) manualHome = null;
    else cancelManual();
  };
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
    prevY = eventY = y;
    lastEventAt = performance.now();
    if (still) return;
    home(y);
    if (jump) {
      triggers(true);
      finishAll();
      render();
    } else {
      triggers(false);
      if (!queued) {
        queued = true;
        scope.frame(frame);
      }
    }
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
      prevY = eventY = y;
      if (!still) {
        home(y);
        triggers(true);
        finishAll();
        render();
      }
    } else if (busy() && now - lastFrame > STALL) finishAll();
    else if (!still && y !== lastY) render();
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  let mq = false;
  function remeasure() {
    if (!scope.alive) return;
    const y = window.scrollY;
    placeClip();
    measure();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    lastY = null;
    render(true);
    if (!still) triggers(false);
  }
  const later = () => {
    if (mq) return;
    mq = true;
    scope.frame(() => {
      mq = false;
      remeasure();
    });
  };
  const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
  let lastW = -1, lastVh = window.innerHeight;
  scope.listen(window, "resize", () => {
    if (narrowNow() !== narrow) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    if (narrow && Math.abs(window.innerHeight - lastVh) < 0.15 * lastVh && chapter.clientWidth === lastW) return;
    lastVh = window.innerHeight;
    later();
  });
  if (typeof ResizeObserver === "function") {
    const seen = /* @__PURE__ */ new Map();
    const watch = new ResizeObserver((entries) => {
      let changed = false, widthChanged = false;
      for (const e of entries) {
        const box = e.borderBoxSize && e.borderBoxSize[0];
        const w = box ? box.inlineSize : e.contentRect.width, h = box ? box.blockSize : e.contentRect.height;
        const old = seen.get(e.target);
        if (!old) {
          seen.set(e.target, [w, h]);
          continue;
        }
        if (Math.abs(w - old[0]) < 1 && Math.abs(h - old[1]) < 1.5) continue;
        if (e.target === chapter && Math.abs(w - old[0]) >= 1) widthChanged = true;
        seen.set(e.target, [w, h]);
        changed = true;
      }
      if (!changed) return;
      if (widthChanged && narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      later();
    });
    watch.observe(chapter);
    for (const el of [ihead, rest]) watch.observe(el);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) later();
  });
  lastW = chapter.clientWidth;
  placeClip();
  measure();
  if (!still) {
    render(true);
    prime();
  }
  scope.frame(() => scope.frame(() => chapter.classList.remove("now")));
  const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
  const natTop = (el) => {
    let shift = 0;
    if (infoin && infoin.contains(el)) shift = infoin.getBoundingClientRect().top - info.getBoundingClientRect().top;
    else if (galin.contains(el)) shift = galin.getBoundingClientRect().top - gal.getBoundingClientRect().top;
    return el.getBoundingClientRect().top + window.scrollY - shift;
  };
  const doneAt = (k) => geo ? Math.min(geo.M, Math.max(0, k < G - 1 ? geo.starts[k + 1] + 0.04 * geo.lens[k + 1] : geo.starts[k] + geo.lens[k])) : null;
  function resetState() {
    settleAll();
    cancelManual();
    chapter.classList.add("now");
    if (chips.length) pick(0, "now", { image: false });
    if (still) {
      for (const s of sheets) s.el.classList.remove("man", "man2");
      state.img = -1;
      setCurrent(0);
      stillLook();
    }
    defaultOpen("now");
    void chapter.offsetWidth;
    scope.later(() => chapter.classList.remove("now"), 60);
  }
  function posFor(key) {
    const vh = window.innerHeight, M = maxScroll();
    let y;
    if (key === "details" || key === "all-open") y = det ? docTop(det) - (key === "all-open" ? 0.15 : 0.3) * vh : docTop(prod) + prod.offsetHeight - 0.5 * vh;
    else if (still || !geo) y = docTop(prod) - 0.08 * vh;
    else y = doneAt(key === "pulling" ? Math.min(2, G - 1) : 0);
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, chapterEnd());
    return Math.min(M, y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    if (!still) measure();
    resetState();
    const y = posFor(key);
    if (key === "set" && chips.length) {
      if (!still && Math.abs(window.scrollY - y) >= 2) manualHome = y;
      pick(chips.length - 1 >= 3 ? 3 : chips.length - 1, "now");
      if (manual < 0) manualHome = null;
    }
    if (key === "all-open") for (const row of rows) setOpen(row, true, "now");
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  const scrollToY = (y) => {
    if (y !== null) {
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      lastY = null;
      render(true);
    }
  };
  const into = (el) => scrollToY(Math.min(maxScroll(), Math.max(0, natTop(el) + el.offsetHeight / 2 - window.innerHeight / 2)));
  const toWin = () => {
    if (geo && geo.pin) scrollToY(doneAt(0));
    else scrollToY(Math.min(maxScroll(), Math.max(0, natTop(win) + win.offsetHeight / 2 - window.innerHeight / 2)));
  };
  const reveal = (path) => {
    const key = String(path || "");
    settleAll();
    let m;
    if ((m = /^gallery\.(\d+)(?:\.(.+))?$/.exec(key)) && sheets[Number(m[1])]) {
      toWin();
      show(Number(m[1]), m[2] === "media" ? "now" : "pull");
    } else if ((m = /^options\.(\d+)/.exec(key)) && chips[Number(m[1])]) {
      into(chipBox);
      pick(Number(m[1]), "pull");
    } else if ((m = /^details\.(\d+)/.exec(key)) && rows[Number(m[1])]) {
      const row = rows[Number(m[1])];
      if (single && !still) {
        for (const other of rows) if (other !== row) setOpen(other, false, "now");
      }
      setOpen(row, true, "now");
      remeasure();
      into(row.dr);
    } else if (/^(price|priceNote)$/.test(key) && pwin) {
      if (pvAlt[state.opt]) {
        const plain = options.findIndex((o) => !filled(o.price));
        pick(plain >= 0 ? plain : 0, "now", { image: false });
      }
      into(pwin);
    } else {
      const el = root.querySelector(`[data-field="${CSS.escape(key)}"]`);
      if (el && prod.contains(el)) into(el);
      else scrollToY(locate("product"));
    }
  };
  return { reveal, refresh() {
    remeasure();
  }, locate };
}
export {
  ACT_FOCUS,
  GROUPS,
  PREVIEW_POINTS,
  SLOTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  picOf,
  setup,
  timeline
};
