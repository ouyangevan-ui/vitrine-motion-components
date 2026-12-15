import { clamp } from "./runtime/ease.js";
import { PICTURES, PICTURE_KEYS, svgLayer, miniLayers } from "./art.js";
const TOPICS = 4;
const MIN_ITEMS = 1;
const MAX_ITEMS = 10;
const DEFAULT_COUNTS = [4, 4, 3, 3];
const DEFAULT_PICS = ["plant", "parcel", "calendar", "tag"];
const SPANS = [["head", 0.14, 0.658], ["topic-0", 0.658, 1.341], ["topic-1", 1.341, 2.024], ["topic-2", 2.024, 2.707], ["topic-3", 2.707, 3.39], ["contact", 3.39, 3.866]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.4, "topic-0": 0.45, "topic-1": 0.45, "topic-2": 0.45, "topic-3": 0.45, contact: 0.5 };
const PREVIEW_POINTS = { list: ["topic-0", 0.5], popping: ["topic-0", 0.3], "open-third": ["topic-0", 0.6], "all-open": ["topic-0", 0.5] };
const TEXT_MS = 420, TEXT_STEP = 60, OPEN_AFTER = 120, SLIP_MS = 440, CLOSE_MS = 240, BOUNCE_MS = 360, ORDER_STEP = 160, CHIP_AT = 220, CHIP_STEP = 60, CHIP_MS = 300;
const JUMP = 0.3, POLL = 150, STALL = 100, HEADER_GAP = 96;
const MIN_SPAN = 0.25, BLEND_MS = 300, INTRO_MS = 600, RISE_AT = 0.35;
const easeOut2 = (x) => 1 - (1 - x) * (1 - x);
const easeOut3 = (x) => 1 - (1 - x) ** 3;
const easeIO = (x) => x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
const backAt = (p) => 78 * (1 - easeOut3(seg(p, 0, 0.5)));
const layerAt = (p, i) => {
  const s = seg(p, 0.3 + 0.12 * i, 0.62 + 0.12 * i);
  return s < 0.8 ? -86 + 94 * easeOut2(s / 0.8) : 8 * (1 - easeIO((s - 0.8) / 0.2));
};
const bump = (x) => x <= 0 || x >= 1 ? 0 : x < 0.4 ? easeOut2(x / 0.4) : 1 - easeIO((x - 0.4) / 0.6);
const EASE = "cubic-bezier(.2,.7,.2,1)", SPRING = "cubic-bezier(.25,1.35,.45,1)", SLIP_EASE = "cubic-bezier(.2,.85,.25,1)";
const DEF = {
  paper: "#fbf5e6",
  ink: "#1d1a17",
  muted: "#5e574e",
  line: "#e4d9c4",
  line2: "#c9b99c",
  accent: "#f2b431",
  onAccent: "#1d1a17",
  tile1: "#a9d3ef",
  tile2: "#f3a489",
  tile3: "#bdd49c",
  tile4: "#cdb9e6",
  slip: "#fffdf6",
  panel: "#2c63ad",
  onPanel: "#fffaf0",
  draw1: "#e1533a",
  draw2: "#2e6a4f",
  draw3: "#f8e8c6",
  draw4: "#b9774a",
  draw5: "#ffd45a",
  draw6: "#213f7a",
  base: "#f7f4ee",
  text: "#1d1b17",
  subtle: "#6b665c",
  rule: "#d9d3c7",
  highlight: "#c2410c",
  surface: "#ffffff"
};
const COLOUR_KEYS = Object.keys(DEF);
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
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const crowd = (list) => Math.max(...list.map((a) => list.filter((b) => dist(a, b) < 28).length));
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
  h = (h % 360 + 360) % 360 / 360;
  if (!s) return [l, l, l].map((v) => v * 255);
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t) => {
    t = (t + 1) % 1;
    return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
  };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => v * 255);
};
const rot = (rgb, deg, sat = 1) => {
  const [h, s, l] = toHsl(rgb);
  return fromHsl([h + deg, clamp(s * sat, 0, 1), l]);
};
function deriveTiles(seed, pg) {
  const seedHsl = toHsl(seed);
  const source = seedHsl[1] < 0.12 ? fromHsl([seedHsl[0] || 205, 0.55, 0.55]) : seed;
  return [[0, 1], [60, 1], [140, 0.7], [-70, 1]].map(([deg, sat]) => mixRgb(rot(source, deg, sat), pg, 0.55));
}
function deriveDraws(ac, pg, tx) {
  return [ac, mixRgb(tx, ac, 0.7), mixRgb(WHITE, pg, 0.5), mixRgb(rot(ac, 25), tx, 0.75), mixRgb(rot(ac, 45), pg, 0.7), mixRgb(tx, ac, 0.85)];
}
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, l2, ac, tiles, sl, pn, opList, oaList, draws;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const subtle = get("subtle");
    mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
    const rule = get("rule");
    ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
    l2 = mixRgb(tx, pg, 0.3);
    ac = get("highlight");
    tiles = deriveTiles(ac, pg);
    const surface = get("surface");
    const light = luminance(pg) > luminance(tx);
    sl = !sameSide(surface, tx, pg) || contrast(surface, pg) > 1.6 ? mixRgb(WHITE, pg, light ? 0.6 : 0.1) : surface;
    pn = light ? mixRgb(tx, ac, 0.8) : mixRgb(ac, pg, 0.7);
    opList = [pg, tx];
    oaList = [tx, pg];
    draws = deriveDraws(ac, pg, tx);
  } else {
    pg = get("paper");
    const ink = get("ink"), base = get("base"), text = get("text");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
    const muted = get("muted");
    mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
    const line = get("line"), line2 = get("line2");
    ln = within(line, pg, 1.08, 2.4) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
    l2 = within(line2, pg, 1.3, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.3);
    ac = get("accent");
    tiles = ["tile1", "tile2", "tile3", "tile4"].map(get);
    if (crowd(tiles) >= 3) tiles = deriveTiles(tiles[0], pg);
    const slip = get("slip");
    sl = !sameSide(slip, tx, pg) || contrast(slip, pg) > 1.6 ? mixRgb(away(tx), pg, luminance(pg) > luminance(tx) ? 0.6 : 0.1) : slip;
    pn = get("panel");
    opList = [get("onPanel"), pg, tx, base, text];
    oaList = [get("onAccent"), tx, pg, base, text];
    draws = ["draw1", "draw2", "draw3", "draw4", "draw5", "draw6"].map(get);
    if (crowd(draws) >= 4) draws = deriveDraws(lift(ac, pg, 1.6), pg, tx);
  }
  mu = lift(mu, pg, 4.5);
  tiles = tiles.map((t) => {
    let out2 = lift(t, tx, 4.5);
    if (contrast(out2, pg) < 1.12) out2 = mixRgb(tx, out2, 0.1);
    return out2;
  });
  if (contrast(pn, pg) < 1.4) pn = mixRgb(tx, pn, 0.6);
  const op = lift(best(pn, opList), pn, 4.5);
  const oa = lift(best(ac, oaList), ac, 4.5);
  const ts = lift(tx, sl, 7);
  const acd = lift(ac, pg, 3);
  const out = { pg, tx, mu, ln, l2, ac, acd, oa, sl, ts, pn, op };
  tiles.forEach((t, i) => {
    out[`t${i + 1}`] = t;
  });
  draws.forEach((d, i) => {
    out[`d${i + 1}`] = d;
  });
  return Object.fromEntries(Object.entries(out).map(([key, value]) => [key, hexOf(value)]));
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const RAW = COLOUR_KEYS.map((key) => "--" + key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()));
const rawCss = () => {
  let out = "", i = 0;
  for (let n = 0; n < RAW.length; n += 4, i++) {
    const [a, b, c, d] = RAW.slice(n, n + 4);
    out += `.raw i:nth-child(${i + 1}){border-top-color:var(${a})${b ? `;border-right-color:var(${b})` : ""}${c ? `;border-bottom-color:var(${c})` : ""}${d ? `;border-left-color:var(${d})` : ""}}
`;
  }
  return out;
};
const RAW_COUNT = Math.ceil(RAW.length / 4);
const css = `
.root{container-type:inline-size}
.root :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px)}
.chapter.narrow{padding-inline:16px}
.raw{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;pointer-events:none}
.raw i{display:block;inline-size:0;block-size:0;border:0 solid}
${rawCss()}
.sr{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.wrap{max-inline-size:1200px;margin:0 auto}
.head{max-inline-size:860px}
.nw{overflow:hidden;padding:.12em 0 .16em;margin:-.12em 0 -.16em}
.eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:600 13px/1.4 ${BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.eyebrow::before{content:"";flex:none;inline-size:8px;block-size:8px;border-radius:50%;background:var(--k-acd)}
.heading{margin:0;font:400 clamp(48px,6cqi,92px)/1 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.narrow .heading{font-size:40px;line-height:1.04}
.intro{margin:18px 0 0;max-inline-size:560px;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .intro{font-size:16px}
.chips{margin-top:36px}
.chips ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px}
.chips li{margin:0;padding:0;max-inline-size:100%;min-inline-size:0}
.chip{display:inline-flex;align-items:center;max-inline-size:100%;min-block-size:48px;box-sizing:border-box;margin:0;padding:6px 18px 6px 6px;
  border:1.5px solid var(--k-tx);border-radius:999px;background:var(--k-pg);color:var(--k-tx);font:600 15px/1.25 ${BODY};text-align:left;cursor:pointer;
  transition:background-color .2s;-webkit-tap-highlight-color:transparent}
.hv .chip:hover,.chip:focus-visible{background:color-mix(in srgb,var(--tile) 40%,var(--k-pg))}
.mini{position:relative;flex:none;inline-size:36px;block-size:36px;margin-right:10px;border-radius:50%;background:var(--tile);overflow:hidden;perspective:160px}
.mini svg{position:absolute;left:3px;bottom:5px;inline-size:30px;block-size:22px;transform-origin:50% 100%}
.hv .chip:hover .mm,.chip:focus-visible .mm{animation:psf-pop .3s ${SPRING}}
@keyframes psf-pop{from{transform:rotateX(-50deg)}to{transform:none}}
.chw{display:flex;flex-direction:column;min-inline-size:0}
.cn{min-inline-size:0;overflow-wrap:anywhere}
.cc{margin-top:2px;font:400 12.5px/1.2 ${BODY};letter-spacing:.01em;font-variant-numeric:tabular-nums;color:var(--k-mu);overflow-wrap:anywhere}
.nopics .chip{padding-left:18px}
.narrow .chip{min-block-size:44px}
.topics{margin-top:calc(96px * var(--k-d))}
.nochips .topics{margin-top:calc(64px * var(--k-d))}
.topic{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start;padding-top:40px;border-top:1px solid var(--k-ln)}
.topic+.topic{margin-top:calc(112px * var(--k-d))}
.left{grid-column:1 / span 4;min-inline-size:0}
.qa{grid-column:5 / span 8;min-inline-size:0}
@container (min-width:1100px){.left{grid-column:1 / span 5}.qa{grid-column:6 / span 7}}
.narrow .topic{display:block}
.narrow .topic+.topic{margin-top:calc(72px * var(--k-d))}
.narrow .qa{margin-top:24px}
.card{position:relative;aspect-ratio:4 / 3;border-radius:var(--k-r);background:var(--tile);overflow:hidden;isolation:isolate;margin-bottom:22px}
.narrow .card{margin-bottom:18px}
.stage{position:absolute;inset:0;perspective:1100px;perspective-origin:50% 40%}
.back{position:absolute;left:0;right:0;top:0;bottom:22%;background:color-mix(in srgb,var(--tile) 68%,var(--k-sl));transform-origin:50% 100%}
.ground{position:absolute;left:0;right:0;bottom:0;block-size:22%;background:color-mix(in srgb,var(--tile) 93%,var(--k-tx))}
.crease{position:absolute;left:0;right:0;top:78%;block-size:1px;margin-top:-1px;background:color-mix(in srgb,var(--k-tx) 30%,var(--tile))}
.shd{position:absolute;left:20%;top:calc(78% - 9px);inline-size:56%;block-size:20px;transform-origin:50% 40%;overflow:visible}
.shd ellipse{fill:var(--k-l2)}
.ly{position:absolute;left:-6.43%;top:-1%;inline-size:112.86%;block-size:79%;transform-origin:50% 100%;overflow:visible}
.f1{fill:var(--k-d1)}.f2{fill:var(--k-d2)}.f3{fill:var(--k-d3)}.f4{fill:var(--k-d4)}.f5{fill:var(--k-d5)}.f6{fill:var(--k-d6)}
.fb{fill:color-mix(in srgb,var(--tile) 68%,var(--k-sl))}
.fp{fill:color-mix(in srgb,var(--tile) 80%,var(--k-tx))}
.tname{margin:0;font:400 clamp(30px,2.6cqi,40px)/1.05 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.tname:focus{outline:none}
.tnote{margin:10px 0 0;font:400 16px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .tname{font-size:28px}
.narrow .tnote{font-size:15.5px}
.qs{list-style:none;margin:0;padding:0}
.qi{position:relative;margin:0;padding:0}
.ql{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ln);transform-origin:left center}
.qh{margin:0;font:inherit}
.q{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;inline-size:100%;min-block-size:64px;box-sizing:border-box;margin:0;padding:18px 0;
  border:0;background:none;color:var(--k-tx);font:400 22px/1.3 ${DISPLAY};text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.narrow .q{font-size:19px;gap:14px}
.qt{min-inline-size:0;overflow-wrap:anywhere}
.fold{position:relative;flex:none;inline-size:20px;block-size:20px;margin-top:.22em}
.fsq{position:absolute;inset:0;box-sizing:border-box;border:1.5px solid var(--k-tx);background:var(--k-pg);
  clip-path:polygon(0 0,50% 0,100% 50%,100% 100%,0 100%);transition:background-color .26s,clip-path .26s ${EASE}}
.flap{position:absolute;right:0;top:0;inline-size:50%;block-size:50%;background:var(--tile);clip-path:polygon(0 0,100% 0,100% 100%);
  transform-origin:0 0;transform:rotate3d(1,1,0,180deg);transition:transform .26s ${EASE}}
.open .fsq{background:var(--tile);clip-path:polygon(0 0,100% 0,100% 0,100% 100%,0 100%)}
.open .flap{transform:none}
.ans{display:grid;grid-template-rows:0fr;overflow:hidden;transition:grid-template-rows .24s ${EASE}}
.open .ans{grid-template-rows:1fr;transition-duration:.36s}
.slip{min-block-size:0;transform-origin:50% 0}
.slipin{position:relative;margin:4px 0 18px;padding:18px 22px;border-radius:10px;border-left:4px solid var(--tile);background:var(--k-sl)}
.narrow .slipin{padding:14px 16px}
.shade{position:absolute;inset:0;border-radius:inherit;background-image:linear-gradient(var(--k-ln),transparent);background-repeat:no-repeat;background-size:100% 0%;pointer-events:none}
.at{position:relative;margin:0;max-inline-size:64ch;font:400 17px/1.6 ${BODY};color:var(--k-ts);white-space:pre-line;overflow-wrap:anywhere}
.narrow .at{font-size:16px}
.snap .ans,.snap .fsq,.snap .flap{transition:none!important}
.sepbar{margin:0;padding:22px 0 6px;list-style:none}
.sepbar i{display:block;inline-size:48px;block-size:4px;border-radius:2px;background:var(--tile)}
.contact{display:flex;align-items:center;gap:clamp(24px,4cqi,56px);margin-top:calc(112px * var(--k-d));padding:clamp(28px,4cqi,56px);
  border-radius:calc(var(--k-r) + 6px);background:var(--k-pn);color:var(--k-op)}
.narrow .contact{flex-direction:column;align-items:flex-start;gap:24px;margin-top:calc(72px * var(--k-d))}
.env{position:relative;flex:none;inline-size:120px;block-size:96px}
.envin{position:absolute;left:0;top:0;inline-size:120px;block-size:96px;perspective:420px;transform-origin:0 0}
.narrow .env{inline-size:96px;block-size:76px}
.narrow .envin{transform:scale(.8)}
.eback{position:absolute;left:0;right:0;top:30px;bottom:0;z-index:1;border-radius:4px;background:color-mix(in srgb,var(--k-d3) 80%,var(--k-tx))}
.eflap{position:absolute;left:0;right:0;top:30px;block-size:42px;z-index:2;background:var(--k-d4);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:50% 0;transform:rotateX(-180deg)}
.ecard{position:absolute;left:14px;right:14px;top:14px;block-size:62px;z-index:3;border-radius:4px;background:var(--k-sl)}
.eheart{position:absolute;left:50%;top:12px;inline-size:22px;block-size:20px;margin-left:-11px;overflow:visible}
.eheart path{fill:var(--k-ac)}
.efront{position:absolute;left:0;right:0;top:30px;bottom:0;z-index:4;border-radius:0 0 4px 4px;background:var(--k-d3);clip-path:polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)}
.ct{min-inline-size:0;flex:1}
.ch{margin:0;font:400 clamp(30px,3cqi,44px)/1.1 ${DISPLAY};color:var(--k-op);overflow-wrap:anywhere}
.ctext{margin:10px 0 0;max-inline-size:520px;font:400 17px/1.55 ${BODY};color:var(--k-op);overflow-wrap:anywhere}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.btns .nw{padding:4px 4px 8px;margin:-4px -4px -8px}
.cta,.cta2{display:inline-flex;align-items:center;justify-content:center;min-block-size:52px;max-inline-size:100%;box-sizing:border-box;padding:0 26px;border-radius:999px;
  font:600 15px/1.2 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transition:transform .16s,box-shadow .16s,background-color .16s}
.cta{background:var(--k-ac);color:var(--k-oa)}
.cta2{border:1.5px solid var(--k-op);background:transparent;color:var(--k-op)}
.hv a.cta:hover,a.cta:focus-visible{transform:translateY(-2px);box-shadow:0 3px 0 var(--k-tx)}
.hv a.cta2:hover,a.cta2:focus-visible{background:color-mix(in srgb,var(--k-op) 14%,var(--k-pn))}
a.cta:active,a.cta2:active{transform:none;box-shadow:none;transition-duration:.08s}
.narrow .btns{flex-direction:column;align-items:stretch;inline-size:100%}
.narrow .cta,.narrow .cta2{inline-size:100%}
.narrow .ct{inline-size:100%}
.pend .rz,.pendt .rz{transform:translateY(12px)}
.pend .mm{transform:rotateX(-50deg)}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
`;
const filled = (value) => String(value ?? "").trim().length > 0;
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const HEART = '<svg class="eheart" viewBox="0 0 22 20" aria-hidden="true" focusable="false"><path d="M11 19 2.6 10.8A5.2 5.2 0 0 1 11 4.3a5.2 5.2 0 0 1 8.4 6.5z"/></svg>';
const SHADOW = '<svg class="shd" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true" focusable="false"><ellipse cx="50" cy="8" rx="48" ry="6" opacity=".55"/></svg>';
const MINI_VIEW = "70 0 260 210";
const miniSvg = (inner, cls) => `<svg class="${cls}" viewBox="${MINI_VIEW}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${inner}</svg>`;
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 18, 0, 28);
  const chipsOn = motion.chips !== false;
  const picsOn = motion.pictures !== false;
  const single = motion.single !== false;
  const openFirst = motion.openFirst !== false;
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
  const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `psf${++uid}`;
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["nochips", !chipsOn], ["nopics", !picsOn]]) chapter.classList.toggle(cls, on);
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.style.setProperty("--k-d", String(density));
  chapter.style.setProperty("--k-r", `${radius}px`);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  const raw = hidden(make("div", "raw"));
  for (let i = 0; i < RAW_COUNT; i++) raw.append(make("i"));
  chapter.append(raw);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const stash = (path) => {
    const box = hidden(make("span", "stash"));
    box.append(ctx.text("span", "", path));
    return box;
  };
  for (const key of ["topics", "count", "countOne"]) if (filled(config.a11y?.[key])) chapter.append(stash(`a11y.${key}`));
  for (const key of ["other", "one"]) if (filled(config.counts?.[key])) chapter.append(stash(`counts.${key}`));
  const pageLang = (() => {
    try {
      return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
    } catch {
      return "en";
    }
  })();
  const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
  const countLabel = (n) => {
    const other = String(config.counts?.other ?? "").trim(), one = String(config.counts?.one ?? "").trim();
    const t = plural.select(n) === "one" && one || other || one;
    return t ? t.replace(/{n}/g, numFmt.format(n)) : "";
  };
  const countText = (n) => {
    const other = String(config.a11y?.count ?? "").trim(), one = String(config.a11y?.countOne ?? "").trim();
    const t = plural.select(n) === "one" && one || other || one;
    return t ? t.replace(/{n}/g, numFmt.format(n)) : numFmt.format(n);
  };
  const windowed = (tag, cls, path) => {
    const w = make("div", "nw");
    const el = ctx.text(tag, `${cls} rz`, path);
    w.append(el);
    return { w, el };
  };
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const headRise = [];
  if (filled(config.eyebrow)) {
    const p = windowed("p", "eyebrow", "eyebrow");
    head.append(p.w);
    headRise.push(p.el);
  }
  const hd = windowed("h2", "heading", "heading");
  hd.el.id = `${id}-h`;
  head.append(hd.w);
  headRise.push(hd.el);
  if (filled(config.intro)) {
    const p = windowed("p", "intro", "intro");
    head.append(p.w);
    headRise.push(p.el);
  }
  const topicsEl = make("div", "topics");
  const topicOk = (k) => {
    const t = config.topics?.[k] || {};
    return filled(t.name) && (Array.isArray(t.items) ? t.items : []).some((it) => filled(it?.q));
  };
  const anyTopic = Array.from({ length: TOPICS }, (_, k) => topicOk(k)).some(Boolean);
  const topics = [];
  for (let k = 0; k < TOPICS; k++) {
    const t = config.topics?.[k] || {};
    const items = (Array.isArray(t.items) ? t.items : []).slice(0, MAX_ITEMS);
    if (!topicOk(k) && (anyTopic || k > 0)) continue;
    const pic = PICTURE_KEYS.includes(motion[`pic${k}`]) ? motion[`pic${k}`] : DEFAULT_PICS[k];
    const el = make("section", "topic");
    el.dataset.actBlock = `topic-${k}`;
    el.style.setProperty("--tile", `var(--k-t${k + 1})`);
    el.setAttribute("aria-labelledby", `${id}-t${k}`);
    el.setAttribute("aria-describedby", `${id}-c${k}`);
    const topic = { k, el, pic, items: [], layers: [], back: null, shd: null, rise: [], open: null };
    const left = make("div", "left");
    if (picsOn) {
      const card = hidden(make("div", "card"));
      const stage = make("div", "stage");
      topic.back = make("div", "back");
      stage.append(topic.back, make("div", "ground"), make("div", "crease"));
      stage.insertAdjacentHTML("beforeend", SHADOW);
      topic.shd = stage.lastElementChild;
      for (const layer of PICTURES[pic]) {
        stage.insertAdjacentHTML("beforeend", svgLayer(layer));
        topic.layers.push(stage.lastElementChild);
      }
      card.append(stage);
      left.append(card);
      topic.card = card;
    }
    const nm = windowed("h3", "tname", `topics.${k}.name`);
    nm.el.id = `${id}-t${k}`;
    nm.el.tabIndex = -1;
    nm.w.classList.add("tn-w");
    topic.name = nm.el;
    left.append(nm.w);
    topic.rise.push(nm.el);
    if (filled(t.note)) {
      const p = windowed("p", "tnote", `topics.${k}.note`);
      left.append(p.w);
      topic.rise.push(p.el);
    }
    const count = hidden(make("span", "sr"));
    count.removeAttribute("aria-hidden");
    count.id = `${id}-c${k}`;
    count.textContent = countText(items.length);
    left.append(count);
    const qa = make("div", "qa");
    const ul = make("ul", "qs");
    items.forEach((item, n) => {
      if (n && n % 6 === 0) {
        const bar = hidden(make("li", "sepbar"));
        bar.append(make("i"));
        ul.append(bar);
      }
      const base = `topics.${k}.items.${n}`;
      const li = make("li", "qi");
      const h4 = make("h4", "qh");
      const btn = make("button", "q");
      btn.type = "button";
      btn.id = `${id}-q${k}-${n}`;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", `${id}-a${k}-${n}`);
      const fold = hidden(make("span", "fold"));
      fold.append(make("span", "fsq"), make("span", "flap"));
      btn.append(ctx.text("span", "qt", `${base}.q`), fold);
      h4.append(btn);
      const ans = make("div", "ans");
      ans.id = `${id}-a${k}-${n}`;
      ans.setAttribute("role", "region");
      ans.setAttribute("aria-labelledby", btn.id);
      ans.inert = true;
      const slip = make("div", "slip");
      const slipin = make("div", "slipin");
      const shade = hidden(make("span", "shade"));
      slipin.append(shade, ctx.text("p", "at", `${base}.a`));
      slip.append(slipin);
      ans.append(slip);
      const ql = hidden(make("span", "ql"));
      li.append(h4, ans, ql);
      ul.append(li);
      const it = { k, n, li, btn, ans, slip, shade, ql, on: false, topic, closing: 0 };
      topic.items.push(it);
      scope.listen(btn, "click", () => toggle(it));
    });
    qa.append(ul);
    el.append(left, qa);
    topics.push(topic);
  }
  const normQ = (q) => String(q ?? "").normalize("NFKC").replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase();
  const sampleSet = new Set((Array.isArray(ctx.sampleQuestions) ? ctx.sampleQuestions : []).map(normQ));
  const isSample = (q) => /^\s*sample\b/i.test(String(q ?? "")) || sampleSet.has(normQ(q));
  const shownQs = topics.flatMap((topic) => (Array.isArray(config.topics?.[topic.k]?.items) ? config.topics[topic.k].items : []).slice(0, MAX_ITEMS).map((raw2) => raw2?.q).filter(filled));
  const countsOn = motion.showCounts !== false && shownQs.length > 0 && shownQs.every((q) => !isSample(q));
  let nav = null;
  const minis = [];
  if (topics.length < 2) chapter.classList.add("nochips");
  if (chipsOn && topics.length > 1) {
    nav = make("nav", "chips");
    if (filled(config.a11y?.topics)) nav.setAttribute("aria-label", String(config.a11y.topics).trim());
    const ul = make("ul");
    for (const topic of topics) {
      const li = make("li");
      const btn = make("button", "chip");
      btn.type = "button";
      btn.style.setProperty("--tile", `var(--k-t${topic.k + 1})`);
      if (picsOn) {
        const mini = hidden(make("span", "mini"));
        const [back, main] = miniLayers(topic.pic);
        mini.insertAdjacentHTML("beforeend", miniSvg(back, "mb") + miniSvg(main, "mm"));
        btn.append(mini);
        minis.push(mini.lastElementChild);
      }
      const cn = hidden(make("span", "cn", String(config.topics[topic.k].name ?? "")));
      cn.dataset.fieldCopy = `topics.${topic.k}.name`;
      const words = make("span", "chw");
      words.append(cn);
      const label = countsOn ? countLabel(topic.items.length) : "";
      if (label) words.append(hidden(make("span", "cc", label)));
      const sr = make("span", "sr", label ? `${String(config.topics[topic.k].name ?? "")}, ${label}` : String(config.topics[topic.k].name ?? ""));
      btn.append(words, sr);
      li.append(btn);
      ul.append(li);
      scope.listen(btn, "click", () => goTo(topic));
    }
    nav.append(ul);
    head.append(nav);
  }
  for (const topic of topics) topicsEl.append(topic.el);
  const C = config.contact || {};
  let board = null;
  const boardRise = [];
  const ctaKeys = ["cta", "cta2"].filter((key) => filled(C[key]?.text));
  if (filled(C.heading) || filled(C.text) || ctaKeys.length) {
    board = make("div", "contact");
    board.dataset.actBlock = "contact";
    const env = hidden(make("div", "env"));
    const envin = make("div", "envin");
    board.flap = make("div", "eflap");
    board.card = make("div", "ecard");
    board.card.insertAdjacentHTML("beforeend", HEART);
    board.heart = board.card.lastElementChild;
    envin.append(make("div", "eback"), board.flap, board.card, make("div", "efront"));
    env.append(envin);
    const ct = make("div", "ct");
    if (filled(C.heading)) {
      const h = windowed("h3", "ch", "contact.heading");
      ct.append(h.w);
      boardRise.push(h.el);
    }
    if (filled(C.text)) {
      const p = windowed("p", "ctext", "contact.text");
      ct.append(p.w);
      boardRise.push(p.el);
    }
    if (ctaKeys.length) {
      const btns = make("div", "btns");
      for (const key of ctaKeys) {
        const href = ctx.href(`contact.${key}.link`);
        const w = make("div", "nw");
        const a = make(href ? "a" : "span", `${key} rz`);
        if (href) a.href = href;
        a.append(ctx.text("span", "bt", `contact.${key}.text`));
        w.append(a);
        btns.append(w);
        boardRise.push(a);
      }
      ct.append(btns);
    }
    board.append(env, ct);
  }
  wrap.append(head, topicsEl);
  if (board) wrap.append(board);
  const running = /* @__PURE__ */ new Set();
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
  function animate(el, frames, duration, delay = 0, easing = EASE, fill = "backwards") {
    if (!el || typeof el.animate !== "function") return null;
    const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill });
    running.add(anim);
    scope.animation(anim);
    const end = () => running.delete(anim);
    anim.finished.then(end, end);
    startLoop();
    return anim;
  }
  const deferred = /* @__PURE__ */ new Set();
  function later(fn, ms) {
    const job = { fn };
    deferred.add(job);
    job.off = scope.later(() => {
      if (deferred.delete(job)) fn();
    }, ms);
    return job;
  }
  function finishAll() {
    for (const job of [...deferred]) {
      deferred.delete(job);
      job.off();
      job.fn(true);
    }
    for (const anim of [...running]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
    }
    running.clear();
  }
  const rise = (el, at, px = 12) => animate(el, [{ transform: `translateY(${px}px)` }, { transform: "none" }], TEXT_MS, at, EASE);
  function snapClass(el, fn) {
    el.classList.add("snap");
    fn();
    void el.offsetHeight;
    el.classList.remove("snap");
  }
  function setOpen(it, on, instant = false) {
    if (it.on === on && !instant) return;
    it.on = on;
    for (const anim of it.slip.getAnimations()) anim.cancel();
    for (const anim of it.shade.getAnimations()) anim.cancel();
    const apply = () => {
      it.li.classList.toggle("open", on);
      it.btn.setAttribute("aria-expanded", String(on));
    };
    clearTimeout(it.closing);
    if (on) it.ans.inert = false;
    if (instant || still) {
      snapClass(it.li, apply);
      if (!on) it.ans.inert = true;
      return;
    }
    apply();
    if (on) {
      if (!lite) {
        animate(it.slip, [{ transform: "perspective(900px) rotateX(-72deg)" }, { transform: "none" }], SLIP_MS, 0, SLIP_EASE);
        animate(it.shade, [{ backgroundSize: "100% 100%", opacity: 1 }, { backgroundSize: "100% 0%", opacity: 1 }], SLIP_MS, 0, SLIP_EASE);
      }
    } else {
      if (!lite) animate(it.slip, [{ transform: "none" }, { transform: "perspective(900px) rotateX(-40deg)" }], CLOSE_MS, 0, "cubic-bezier(.4,0,.6,1)", "none");
      it.closing = setTimeout(() => {
        if (!it.on) it.ans.inert = true;
      }, CLOSE_MS + 20);
    }
  }
  scope.add(() => {
    for (const topic of topics) for (const it of topic.items) clearTimeout(it.closing);
  });
  function toggle(it) {
    clearFreeze();
    const on = !it.on;
    if (on && single && !still) {
      for (const other of it.topic.items) if (other !== it && other.on) setOpen(other, false);
    }
    setOpen(it, on);
  }
  function resetOpen() {
    for (const topic of topics) topic.items.forEach((it, n) => setOpen(it, still || openFirst && n === 0, true));
  }
  scope.listen(topicsEl, "keydown", (event) => {
    const btn = event.target.closest?.(".q");
    if (!btn) return;
    const topic = topics.find((tp) => tp.items.some((it) => it.btn === btn));
    if (!topic) return;
    const list = topic.items.map((it) => it.btn), i = list.indexOf(btn);
    let next = null;
    if (event.key === "ArrowDown") next = list[Math.min(list.length - 1, i + 1)];
    else if (event.key === "ArrowUp") next = list[Math.max(0, i - 1)];
    else if (event.key === "Home") next = list[0];
    else if (event.key === "End") next = list[list.length - 1];
    if (!next) return;
    event.preventDefault();
    next.focus();
  });
  function playHead(instant) {
    if (instant || still) return;
    headRise.forEach((el, i) => rise(el, i * TEXT_STEP));
    if (!lite) minis.forEach((mm, i) => animate(mm, [{ transform: "rotateX(-50deg)" }, { transform: "none" }], CHIP_MS, CHIP_AT + i * CHIP_STEP, SPRING));
  }
  let headState = memo.has("head") ? "done" : "idle";
  function headBegin(instant) {
    headState = "done";
    memo.add("head");
    head.classList.remove("pend");
    playHead(instant);
  }
  function headCheck() {
    if (headState !== "pending") return;
    const r = head.getBoundingClientRect();
    if (r.bottom <= 0) headBegin(true);
    else if (r.top < window.innerHeight) headBegin(false);
  }
  const END = narrow ? 0.6 : 0.58, BOARD_END = 0.6;
  const PAR = narrow ? [0, -3, -6, -8] : [0, -6, -12, -16];
  const CLOSE_BACK = narrow ? 16 : 24, CLOSE_LY = narrow ? -14 : -20;
  const tracks = topics.map((topic) => ({ kind: "topic", topic, key: `t${topic.k}`, el: topic.card || topic.el, box: topic.el, end: END, rise: topic.rise }));
  if (board) tracks.push({ kind: "board", key: "contact", el: board, box: board, end: BOARD_END, rise: boardRise });
  for (const tr of tracks) Object.assign(tr, { top: 0, h: 0, s0: 0, s1: 1, intro: 0, hold: null, blend: 0, bounce: 0, risen: true, reached: true, dirty: true });
  const trackOf = (topic) => tracks.find((tr) => tr.topic === topic) || null;
  let vh = window.innerHeight || 1;
  function measure() {
    vh = window.innerHeight || 1;
    const sy = window.scrollY;
    const maxS = Math.max(0, document.documentElement.scrollHeight - vh);
    for (const tr of tracks) {
      const r = tr.el.getBoundingClientRect();
      tr.top = r.top + sy;
      tr.h = r.height;
      let s1 = tr.top - tr.end * vh, s0 = tr.top - vh;
      if (s1 > maxS) {
        s1 = maxS;
        s0 = Math.min(s0, s1 - MIN_SPAN * vh);
      }
      tr.s0 = s0;
      tr.s1 = s1;
    }
  }
  const posOf = (tr, y) => clamp((y - tr.s0) / Math.max(1, tr.s1 - tr.s0), 0, 1);
  const setT = (el, value) => {
    if (el && el.__psfT !== value) {
      el.__psfT = value;
      el.style.transform = value;
    }
  };
  const deg = (v) => v.toFixed(2);
  function drawTopic(tr, p, y, now) {
    const topic = tr.topic, n = topic.layers.length;
    if (topic.back && lite) {
      const ty = 16 * (1 - easeOut2(seg(p, 0, 0.6)));
      for (const ly of topic.layers) setT(ly, ty > 0.01 ? `translateY(${deg(ty)}px)` : "");
    } else if (topic.back && frozen === topic) {
      setT(topic.back, "rotateX(30deg)");
      for (const ly of topic.layers) setT(ly, "rotateX(-86deg)");
      setT(topic.shd, "scaleX(.3)");
    } else if (topic.back) {
      const yt = (tr.top - y) / vh, yb = (tr.top + tr.h - y) / vh;
      const d = clamp((tr.end - yt) / tr.end, 0, 1);
      const c = easeIO(clamp((0.3 - yb) / 0.3, 0, 1));
      const bt = tr.bounce ? now - tr.bounce : -1;
      const back = backAt(p) + CLOSE_BACK * c + (bt >= 0 ? 10 * bump(bt / BOUNCE_MS) : 0);
      setT(topic.back, Math.abs(back) > 0.01 ? `rotateX(${deg(back)}deg)` : "");
      topic.layers.forEach((ly, i) => {
        const ci = n > 1 ? seg(c, 0.12 * (n - 1 - i), 1) : c;
        let a = layerAt(p, i) + CLOSE_LY * ci;
        if (bt >= 0) a -= 14 * bump((bt - 40 * (i + 1)) / BOUNCE_MS);
        const ty = (PAR[i] ?? PAR[PAR.length - 1]) * d;
        setT(ly, Math.abs(a) > 0.01 || Math.abs(ty) > 0.01 ? `translateY(${deg(ty)}px) rotateX(${deg(a)}deg)` : "");
      });
      const sc = 0.3 + 0.7 * easeOut2(seg(p, 0.42, 0.74));
      setT(topic.shd, sc < 0.999 ? `scaleX(${sc.toFixed(3)})` : "");
    }
    if (!lite) topic.items.forEach((it, i) => {
      const s = easeOut2(seg(p, Math.min(0.15 + 0.06 * i, 0.9), Math.min(1, 0.55 + 0.06 * i)));
      setT(it.ql, s < 0.999 ? `scaleX(${s.toFixed(3)})` : "");
    });
  }
  function drawBoard(q) {
    const cy = 18 * (1 - easeOut3(seg(q, 0.4, 0.9)));
    setT(board.card, cy > 0.01 ? `translateY(${deg(cy)}px)` : "");
    if (lite) return;
    const fa = -180 * easeIO(seg(q, 0, 0.5));
    setT(board.flap, fa > -179.99 ? `rotateX(${deg(fa)}deg)` : "");
    const z = fa > -90 ? "5" : "";
    if (board.flap.__psfZ !== z) {
      board.flap.__psfZ = z;
      board.flap.style.zIndex = z;
    }
    const s = seg(q, 0.8, 1);
    const sc = s < 0.55 ? 0.6 + 0.5 * easeOut2(s / 0.55) : 1.1 - 0.1 * easeIO((s - 0.55) / 0.45);
    setT(board.heart, s < 1 ? `scale(${sc.toFixed(3)})` : "");
  }
  const openFirstOf = (topic, fast) => {
    if (openFirst && topic.items[0] && !topic.items.some((it) => it.on)) setOpen(topic.items[0], true, Boolean(fast));
  };
  function riseNow(tr, instant) {
    tr.risen = true;
    tr.box.classList.remove("pendt");
    if (!instant) tr.rise.forEach((el, i) => rise(el, i * TEXT_STEP, tr.kind === "board" ? 10 : 12));
  }
  let rafOff = null, lastY = -1, lastRender = 0;
  function request() {
    if (!rafOff && scope.alive && !still) rafOff = scope.frame(() => {
      rafOff = null;
      render();
    });
  }
  function render() {
    if (still) return;
    const y = window.scrollY, now = performance.now();
    lastY = y;
    lastRender = now;
    let active = false;
    for (const tr of tracks) {
      const pos = posOf(tr, y);
      if (tr.hold !== null && Math.abs(y - tr.hold) > 0.25 * vh) {
        tr.hold = null;
        tr.blend = now;
      }
      let p = pos;
      if (tr.hold !== null) p = 1;
      else if (tr.blend) {
        const t = (now - tr.blend) / BLEND_MS;
        if (t >= 1) tr.blend = 0;
        else {
          p = 1 + (pos - 1) * easeOut2(t);
          active = true;
        }
      }
      if (tr.intro) {
        const t = (now - tr.intro) / INTRO_MS;
        if (t >= 1) tr.intro = 0;
        else {
          p *= easeOut2(clamp(t, 0, 1));
          active = true;
        }
      }
      if (tr.bounce) {
        if (now - tr.bounce > BOUNCE_MS + 200) tr.bounce = 0;
        else active = true;
      }
      if (!tr.risen && p >= RISE_AT) riseNow(tr, false);
      if (tr.kind === "topic" && !tr.reached && p >= 0.999) {
        tr.reached = true;
        memo.add(tr.key);
        const topic = tr.topic;
        later((fast) => openFirstOf(topic, fast), OPEN_AFTER);
      }
      const near = tr.top + tr.h > y - vh && tr.top < y + 2 * vh;
      if (near || active || tr.dirty) {
        tr.dirty = !near;
        if (tr.kind === "topic") drawTopic(tr, p, y, now);
        else drawBoard(p);
      }
    }
    if (active) request();
  }
  function bounce(topic) {
    const tr = trackOf(topic);
    if (still || lite || !topic.back || !tr) return;
    if (tr.hold === null && posOf(tr, window.scrollY) < 0.999) return;
    tr.bounce = performance.now();
    request();
  }
  function prime() {
    resetOpen();
    if (still) {
      headState = "done";
      memo.add("head");
      for (const tr of tracks) memo.add(tr.key);
      return;
    }
    for (const topic of topics) topic.items.forEach((it) => setOpen(it, false, true));
    const vhNow = window.innerHeight;
    if (headState !== "done") {
      const r = head.getBoundingClientRect();
      if (r.top >= vhNow) {
        headState = "pending";
        head.classList.add("pend");
      } else if (r.bottom > 0) headBegin(false);
      else headBegin(true);
    } else playHead(true);
    measure();
    const y = window.scrollY, now = performance.now();
    let order = 0;
    for (const tr of tracks) {
      const pos = posOf(tr, y);
      const cardIn = tr.top < y + vh && tr.top + tr.h > y;
      tr.risen = pos >= RISE_AT;
      tr.reached = pos >= 0.999;
      if (!memo.has(tr.key) && pos > 0 && cardIn) {
        memo.add(tr.key);
        tr.intro = now + order++ * ORDER_STEP;
        tr.risen = false;
        tr.reached = false;
      } else if (pos >= 0.999) memo.add(tr.key);
      if (!tr.risen) tr.box.classList.add("pendt");
      if (tr.kind === "topic" && tr.reached) openFirstOf(tr.topic, true);
    }
    render();
  }
  function settleAll() {
    if (headState === "pending") headBegin(true);
    for (const tr of tracks) {
      tr.intro = 0;
      if (!tr.risen) riseNow(tr, true);
      if (tr.kind === "topic" && !tr.reached) {
        tr.reached = true;
        memo.add(tr.key);
        openFirstOf(tr.topic, true);
      }
    }
    finishAll();
  }
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function goTo(topic) {
    clearFreeze();
    const y = Math.min(maxScroll(), Math.max(0, docTop(topic.el) - HEADER_GAP));
    window.scrollTo({ top: y, behavior: still ? "instant" : "smooth" });
    let done = false;
    const land = () => {
      if (done || !scope.alive) return;
      done = true;
      off();
      render();
      finishAll();
      topic.name.focus({ preventScroll: true });
      bounce(topic);
    };
    const off = scope.listen(window, "scrollend", land);
    scope.later(land, still || Math.abs(window.scrollY - y) < 2 ? 0 : 1e3);
  }
  let frozen = null, frozenY = 0;
  function clearFreeze() {
    if (frozen) {
      frozen = null;
      request();
    }
  }
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), polls = 0;
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
    prevY = eventY = y;
    lastEventAt = performance.now();
    if (frozen && Math.abs(y - frozenY) > 0.25 * window.innerHeight) clearFreeze();
    if (still) return;
    headCheck();
    if (jump) {
      for (const tr of tracks) tr.intro = 0;
      render();
      finishAll();
    } else request();
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    polls++;
    if (!still) {
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        if (frozen && Math.abs(y - frozenY) > 0.25 * window.innerHeight) clearFreeze();
        headCheck();
        measure();
        for (const tr of tracks) tr.intro = 0;
        render();
        finishAll();
      } else {
        if (busy() && now - lastFrame > STALL) finishAll();
        if (now - lastRender > STALL && (rafOff || Math.abs(y - lastY) > 0.5)) render();
        if (polls % 4 === 0 && now - lastEventAt > 300) {
          measure();
          render();
        }
      }
    }
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
  let lastW = -1;
  const relayout = () => {
    if (still) return;
    headCheck();
    measure();
    request();
  };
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
      }
      relayout();
    });
    watch.observe(chapter);
    for (const topic of topics) watch.observe(topic.el);
    scope.observe(watch);
  }
  lastW = chapter.clientWidth;
  prime();
  const topicOf = (k) => topics.find((tp) => tp.k === k) || null;
  function posFor(key) {
    const vhNow = window.innerHeight;
    const tm = /^topic-(\d)$/.exec(key);
    const first = topics[0];
    let y;
    if (key === "head") y = docTop(chapter);
    else if (tm) y = docTop(topicOf(Number(tm[1])).el) - 0.1 * vhNow;
    else if (key === "contact") y = board ? docTop(board) - 0.3 * vhNow : docTop(topics[topics.length - 1].el) + topics[topics.length - 1].el.offsetHeight - 0.5 * vhNow;
    else if (key === "open-third") {
      const it = first.items[Math.min(2, first.items.length - 1)];
      y = docTop(it.li) - 0.3 * vhNow;
    } else y = docTop(first.el) - 0.1 * vhNow;
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vhNow));
    return Math.min(maxScroll(), y);
  }
  function holdUpTo(act, y) {
    const tm = /^topic-(\d)$/.exec(act);
    const upto = act === "contact" ? Infinity : tm ? Number(tm[1]) : -1;
    for (const tr of tracks) {
      tr.blend = 0;
      const k = tr.kind === "topic" ? tr.topic.k : act === "contact" ? -1 : Infinity;
      tr.hold = k <= upto ? y : null;
    }
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    const tm = /^topic-(\d)$/.exec(act);
    if (tm && !topicOf(Number(tm[1]))) return null;
    settleAll();
    clearFreeze();
    resetOpen();
    const first = topics[0];
    if (key === "open-third" && first) {
      const target = first.items[Math.min(2, first.items.length - 1)];
      first.items.forEach((it) => setOpen(it, it === target || still || !single && it.on, true));
    } else if (key === "all-open") {
      for (const topic of topics) for (const it of topic.items) setOpen(it, true, true);
    } else if (key === "popping" && first?.back && !still) {
      frozen = first;
    }
    measure();
    const y = posFor(key);
    frozenY = y;
    holdUpTo(act, y);
    prevY = eventY = y;
    lastEventAt = performance.now();
    render();
    return y;
  }
  const reveal = (path) => {
    const p = String(path || "");
    let y = null;
    const im = /^topics\.(\d+)\.items\.(\d+)/.exec(p);
    const tm = /^topics\.(\d+)\./.exec(p);
    if (im && topicOf(Number(im[1]))) {
      const topic = topicOf(Number(im[1])), it = topic.items[Number(im[2])];
      y = locate(`topic-${topic.k}`);
      if (it) {
        if (single && !still) {
          for (const other of topic.items) if (other !== it) setOpen(other, false, true);
        }
        setOpen(it, true, true);
        measure();
        y = Math.min(maxScroll(), Math.max(0, docTop(it.li) - 0.3 * window.innerHeight));
        for (const tr of tracks) if (tr.hold !== null) tr.hold = y;
      }
    } else if (tm && topicOf(Number(tm[1]))) {
      const topic = topicOf(Number(tm[1]));
      y = locate(`topic-${topic.k}`);
      scope.later(() => bounce(topic), 60);
    } else if (/^contact\./.test(p)) y = locate("contact");
    else y = locate("head");
    if (y !== null) {
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      render();
    }
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  COLOUR_KEYS,
  DEFAULT_COUNTS,
  DEFAULT_PICS,
  MAX_ITEMS,
  MIN_ITEMS,
  PICTURE_KEYS,
  PREVIEW_POINTS,
  RAW_COUNT,
  TOPICS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  setup,
  timeline
};
