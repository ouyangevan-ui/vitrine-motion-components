import { clamp } from "./runtime/ease.js";
import { ICON_KEYS, iconSvg, ARROW, BACK, PHONE, MAIL } from "./icons.js";
const TOPICS = 6;
const MIN_ITEMS = 1;
const MAX_ITEMS = 6;
const DEFAULT_COUNT = 3;
const DEFAULT_ICONS = ["wrench", "calendar", "parcel", "return", "ruler", "pin"];
const SPANS = [["head", 0.142, 0.416], ["topics", 0.416, 0.994], ["help", 0.994, 1.445]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.4, topics: 0.5, help: 0.5 };
const PREVIEW_POINTS = { directory: ["topics", 0.5], unfolding: ["topics", 0.5], open: ["topics", 0.5], switching: ["topics", 0.5], "all-open": ["topics", 0.5] };
const F1 = 300, F1N = 160, F2 = 340, F3 = 260, B1 = 220, B2 = 300, B3 = 260, B3N = 160, LITE = 360;
const LINE_MS = 560, GRID_AT = 200, GRID_STEP = 50, GRID_MS = 360, ICON_MS = 380, TEXT_MS = 420, CELL_STEP = 60, TEXT_STEP = 40;
const SW_OUT = 300, SW_IN = 360, SW_GAP = 60, WIPE_MS = 420, HELP_MS = 460, LEAD_AT = 200, LEAD_STEP = 80, LEAD_MS = 420, CTA_AT = 200, BACK_SCROLL = 340, FLASH_MS = 600;
const JUMP = 0.3, POLL = 150, STALL = 100, SHOW_AT = 0.2;
const EASE = "cubic-bezier(.2,.7,.2,1)", FOLD = "cubic-bezier(.7,0,.25,1)", POP = "cubic-bezier(.3,1.5,.5,1)", WIPE = "cubic-bezier(.2,.8,.2,1)";
const DEF = {
  paper: "#f6f1e6",
  ink: "#1e1b17",
  muted: "#5b554b",
  line: "#d9cfbd",
  line2: "#a99d86",
  panel: "#fcf8f0",
  wash: "#ece3cf",
  topic1: "#f0c04f",
  topic2: "#9fd2c4",
  topic3: "#f3a79c",
  topic4: "#bab3e6",
  topic5: "#c6db78",
  topic6: "#f1b67e",
  accent: "#2d55d6",
  onAccent: "#ffffff",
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
function deriveTopics(seed, pg) {
  const hsl = toHsl(seed);
  const source = hsl[1] < 0.12 ? fromHsl([hsl[0] || 220, 0.6, 0.55]) : seed;
  return [0, 60, 120, 180, 240, 300].map((deg) => mixRgb(deg ? rot(source, deg, 0.75) : source, pg, 0.45));
}
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, l2, pn, wa, ac, topics, oaList;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const subtle = get("subtle");
    mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.6);
    const rule = get("rule");
    ln = within(rule, pg, 1.08, 2.4) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.16);
    l2 = mixRgb(tx, pg, 0.36);
    const light = luminance(pg) > luminance(tx);
    pn = light ? mixRgb(WHITE, pg, 0.5) : mixRgb(tx, pg, 0.06);
    ac = get("highlight");
    wa = mixRgb(ac, pg, 0.14);
    topics = deriveTopics(ac, pg);
    oaList = [tx, pg];
  } else {
    pg = get("paper");
    const ink = get("ink"), base = get("base"), text = get("text");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
    const muted = get("muted");
    mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.6);
    const line = get("line"), line2 = get("line2");
    ln = within(line, pg, 1.08, 2.4) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.16);
    l2 = within(line2, pg, 1.3, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.36);
    const light = luminance(pg) > luminance(tx);
    const panel = get("panel"), wash = get("wash");
    pn = sameSide(panel, tx, pg) && contrast(panel, pg) < 1.25 ? panel : light ? mixRgb(WHITE, pg, 0.5) : mixRgb(tx, pg, 0.06);
    ac = get("accent");
    if (contrast(ac, pg) < 1.6) ac = lift(ac, pg, 3);
    wa = sameSide(wash, tx, pg) && contrast(wash, pg) < 1.45 ? wash : mixRgb(ac, pg, 0.14);
    topics = ["topic1", "topic2", "topic3", "topic4", "topic5", "topic6"].map(get);
    if (crowd(topics) >= 4) topics = deriveTopics(topics[0], pg);
    oaList = [get("onAccent"), tx, pg];
  }
  tx = lift(lift(tx, pn, 7), wa, 7);
  mu = lift(lift(lift(mu, pg, 4.5), pn, 4.5), wa, 4.5);
  ac = lift(ac, pg, 3);
  topics = topics.map((t) => lift(t, tx, 7));
  const oa = lift(best(ac, oaList), ac, 4.5);
  const out = { pg, tx, mu, ln, l2, pn, wa, ac, oa };
  topics.forEach((t, i) => {
    out[`t${i + 1}`] = t;
  });
  return Object.fromEntries(Object.entries(out).map(([key, value]) => [key, hexOf(value)]));
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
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
.root :focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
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
.nw{display:block;overflow:hidden;padding:.12em 0 .18em;margin:-.12em 0 -.18em}
.head{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end}
.ha{grid-column:1 / span 7;min-inline-size:0}
.hb{grid-column:8 / span 5;min-inline-size:0}
.narrow .head{display:block}
.eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.eyebrow::before{content:"";flex:none;inline-size:10px;block-size:10px;background:var(--k-ac)}
.heading{margin:0;font:400 clamp(44px,5.4cqi,84px)/1 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.narrow .heading{font-size:36px;line-height:1.05}
.intro{margin:0;max-inline-size:440px;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .hb{margin-top:16px}
.narrow .intro{font-size:16px}
.tarea{position:relative;margin-top:calc(56px * var(--k-d))}
.board{position:relative}
.board.sizing{overflow:clip}
.bl{position:absolute;left:0;right:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%;z-index:4;pointer-events:none}
.bl.t{top:0}.bl.b{bottom:0}
.dir{position:relative;z-index:1}
.isopen .dir{position:absolute;left:0;right:0;top:0}
.dir.away{block-size:0;overflow:hidden;clip-path:inset(50%)}
.grid{list-style:none;margin:0;padding:1px 0;display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr))}
.cell{position:relative;display:flex;margin:0;padding:0;min-inline-size:0;min-block-size:clamp(220px,18cqi,272px);background-color:var(--k-pn)}
.cell.blank{background-image:repeating-linear-gradient(45deg,var(--k-l2) 0 1px,transparent 1px 10px)}
.lv{position:absolute;top:0;bottom:0;right:0;inline-size:1px;background:var(--k-ln);transform-origin:50% 0;z-index:2;pointer-events:none}
.lh{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%;z-index:2;pointer-events:none}
.cb{position:relative;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:20px;min-inline-size:0;box-sizing:border-box;margin:0;padding:28px;
  border:0;background:none;color:var(--k-tx);font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cb:focus-visible{outline-offset:-6px}
.fill{position:absolute;inset:0;background:var(--tc);clip-path:inset(100% 0 0 0);transition:clip-path .32s ${EASE};pointer-events:none}
.hv .cb:hover .fill,.cb:focus-visible .fill,.flash .fill{clip-path:inset(0)}
.ctop{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.num{display:block;font:500 12px/1.3 ${MONO};letter-spacing:.06em;font-variant-numeric:tabular-nums;color:var(--k-mu);transition:color .32s}
.ic{flex:none;display:grid;place-items:center;inline-size:56px;block-size:56px;border-radius:50%;background:var(--tc);transition:background-color .32s}
.ic svg,.mini svg,.bigic svg,.cl svg{fill:none;stroke:var(--k-tx);stroke-linecap:round;stroke-linejoin:round}
.ic svg{inline-size:26px;block-size:26px;stroke-width:1.85}
.hv .cb:hover .ic,.cb:focus-visible .ic,.flash .ic{background:var(--k-pn)}
.cbot{position:relative;display:flex;flex-direction:column}
.cname{display:block;font:400 clamp(26px,2.2cqi,32px)/1.08 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.cnote{display:block;margin-top:8px;font:400 15px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;transition:color .32s}
.hv .cb:hover .cnote,.cb:focus-visible .cnote,.hv .cb:hover .num,.cb:focus-visible .num,.flash .cnote,.flash .num{color:var(--k-tx)}
.crow{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px}
.ccount{display:block;font:500 12px/1.3 ${MONO};letter-spacing:.06em;font-variant-numeric:tabular-nums;color:var(--k-tx)}
.arr{flex:none;display:grid;place-items:center;inline-size:36px;block-size:36px;box-sizing:border-box;border:1.5px solid var(--k-tx);border-radius:50%;
  transition:transform .32s ${EASE},background-color .32s}
.arr svg{inline-size:16px;block-size:16px;fill:none;stroke:var(--k-tx);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:stroke .32s}
.hv .cb:hover .arr,.cb:focus-visible .arr,.flash .arr{transform:translateX(4px);background:var(--k-tx)}
.hv .cb:hover .arr svg,.cb:focus-visible .arr svg,.flash .arr svg{stroke:var(--k-pn)}
.narrow .cell{min-block-size:88px}
.narrow .cb{display:grid;grid-template-columns:44px minmax(0,1fr) 36px;column-gap:14px;row-gap:0;align-content:center;padding:14px 2px}
.narrow .ctop,.narrow .cbot,.narrow .crow{display:contents}
.narrow .numw{display:none}
.narrow .ic{grid-column:1;grid-row:1 / span 3;align-self:center;inline-size:44px;block-size:44px}
.narrow .ic svg{inline-size:21px;block-size:21px}
.narrow .namew{grid-column:2;grid-row:1}
.narrow .notew{grid-column:2;grid-row:2;block-size:0;margin:0;padding:0;overflow:hidden;clip-path:inset(50%)}
.narrow.still .notew{block-size:auto;margin:2px 0 0;padding:.12em 0 .18em;clip-path:none}
.narrow.still .cnote{margin-top:0;font-size:14px}
.narrow .countw{grid-column:2;grid-row:3;margin-top:2px}
.narrow.nocount:not(.still) .namew{grid-row:1 / span 3;align-self:center}
.narrow .arr{grid-column:3;grid-row:1 / span 3;align-self:center}
.narrow .cname{font-size:20px;line-height:1.15}
.narrow .ccount{font-size:11px}
.pages{position:absolute;left:0;right:0;top:0;z-index:2;background:var(--k-pn)}
.pages.shut{block-size:0;overflow:hidden;clip-path:inset(50%)}
.isopen .pages{position:relative;min-block-size:var(--dirh,0px)}
.tint{position:absolute;left:0;right:0;top:1px;block-size:4px;background:var(--cur);transition:background-color .3s;pointer-events:none}
.sheet{position:absolute;inset:0;z-index:6;background:var(--sh);clip-path:inset(100% 0 0 0);pointer-events:none}
.crease{position:absolute;left:0;top:0;inline-size:8px;block-size:0;z-index:7;opacity:0;pointer-events:none}
.crease.l{background:linear-gradient(90deg,color-mix(in srgb,var(--k-tx) 10%,var(--sh)),var(--sh))}
.crease.r{background:linear-gradient(270deg,color-mix(in srgb,var(--k-tx) 10%,var(--sh)),var(--sh))}
.ptop{position:relative;display:flex;align-items:center;gap:24px;min-block-size:64px;box-sizing:border-box;padding:0 28px;border-bottom:1px solid var(--k-ln)}
.back{flex:none;display:inline-flex;align-items:center;gap:8px;min-block-size:44px;margin:0;padding:0 4px;border:0;background:none;color:var(--k-tx);font:600 15px/1.2 ${BODY};cursor:pointer}
.back .bk{inline-size:18px;block-size:18px;fill:none;stroke:var(--k-tx);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.chips{flex:1;min-inline-size:0;display:flex;gap:8px;overflow-x:auto;padding:10px 3px;scrollbar-width:thin}
.chip{flex:none;display:inline-flex;align-items:center;gap:8px;block-size:36px;box-sizing:border-box;margin:0;padding:0 14px 0 6px;border:1px solid var(--k-ln);
  border-radius:min(calc(var(--k-r) * 1.5),18px);background:transparent;color:var(--k-tx);font:500 14px/1 ${BODY};white-space:nowrap;cursor:pointer;transition:background-color .3s,border-color .3s}
.chip:first-child{margin-left:auto}
.chip[aria-selected="true"]{background:var(--tc);border-color:var(--k-tx)}
.mini{flex:none;display:grid;place-items:center;inline-size:22px;block-size:22px;border-radius:50%;background:var(--tc);transition:background-color .3s}
.mini svg{inline-size:13px;block-size:13px;stroke-width:2.3}
.chip[aria-selected="true"] .mini{background:var(--k-pn)}
.narrow .ptop{flex-direction:column;align-items:stretch;gap:0;padding:0 16px}
.narrow .back{align-self:flex-start;min-block-size:52px}
.narrow .chips{padding:0 3px 12px}
.narrow .chip:first-child{margin-left:0}
.pstack{display:grid}
.pw{grid-area:1 / 1;align-self:start;display:grid;grid-template-rows:0fr;overflow:hidden;min-inline-size:0}
.pw.cur{grid-template-rows:1fr}
.pw.cur.gone{grid-template-rows:0fr}
.pin{min-block-size:0;min-inline-size:0}
.page{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start;padding:48px 28px 40px}
.pl{grid-column:1 / span 4;min-inline-size:0}
.pr{grid-column:5 / span 8;min-inline-size:0}
.bigic{display:grid;place-items:center;inline-size:112px;block-size:112px;margin-bottom:24px;border-radius:50%;background:var(--tc)}
.bigic svg{inline-size:52px;block-size:52px;stroke-width:1.15}
.pname{margin:0;font:400 clamp(36px,3.4cqi,52px)/1.04 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.pname:focus{outline:none}
.pnc{display:block}
.pages.shut button,.pw:not(.cur) button,.dir.away button{display:contents}
.pnote{margin:10px 0 0;font:400 17px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.pcount{margin:16px 0 0;font:500 12px/1.3 ${MONO};letter-spacing:.06em;font-variant-numeric:tabular-nums;color:var(--k-tx)}
.narrow .page{display:block;padding:32px 16px}
.narrow .bigic{inline-size:72px;block-size:72px;margin-bottom:18px}
.narrow .bigic svg{inline-size:34px;block-size:34px;stroke-width:1.5}
.narrow .pname{font-size:30px}
.narrow .pnote{font-size:15.5px}
.narrow .pr{margin-top:28px}
.qs{list-style:none;margin:0;padding:0}
.qi{position:relative;margin:0;padding:0}
.ql{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.qh{margin:0;font:inherit}
.q{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;inline-size:100%;box-sizing:border-box;margin:0;padding:20px 0;border:0;background:none;
  color:var(--k-tx);font:400 22px/1.3 ${DISPLAY};text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.qt{min-inline-size:0;overflow-wrap:anywhere}
.tg{position:relative;flex:none;inline-size:28px;block-size:28px;box-sizing:border-box;margin-top:1px;border:1.5px solid var(--k-tx);border-radius:4px;
  perspective:60px;transition:background-color .26s}
.tg i{position:absolute;left:50%;top:50%;background:var(--k-tx)}
.tg .h{inline-size:12px;block-size:2px;margin:-1px 0 0 -6px}
.tg .v{inline-size:2px;block-size:12px;margin:-6px 0 0 -1px;transition:transform .26s ${EASE}}
.open .tg{background:var(--tc)}
.open .tg .v{transform:rotateX(90deg)}
.ans{display:grid;grid-template-rows:0fr;overflow:hidden;transition:grid-template-rows .38s ${EASE}}
.open .ans{grid-template-rows:1fr}
.ain{min-block-size:0}
.bar{position:relative;margin:2px 0 16px;padding:18px 22px 18px 26px;border-radius:calc(var(--k-r) / 2);background:var(--k-wa);overflow:hidden}
.stripe{position:absolute;left:0;top:0;bottom:0;inline-size:4px;background:var(--tc);transform-origin:50% 0;transform:scaleY(0);transition:transform .3s ${EASE}}
.open .stripe{transform:none}
.at{position:relative;margin:0;max-inline-size:64ch;font:400 17px/1.6 ${BODY};color:var(--k-tx);white-space:pre-line;overflow-wrap:anywhere;
  transform:translateY(8px);transition:transform .38s ${EASE}}
.open .at{transform:none}
.narrow .q{font-size:19px;gap:14px}
.narrow .at{font-size:16px}
.narrow .bar{padding:14px 16px 14px 20px}
.pfoot{margin:40px 0 0}
.blink{margin:0;padding:6px 0;border:0;background:none;color:var(--k-tx);font:400 14px/1.3 ${BODY};text-decoration:underline;text-decoration-color:var(--k-tx);
  text-decoration-thickness:1px;text-underline-offset:3px;cursor:pointer}
.secs{margin-top:calc(72px * var(--k-d))}
.sec{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start;padding-top:40px;border-top:1px solid var(--k-ln)}
.sec+.sec{margin-top:calc(72px * var(--k-d))}
.sec .bigic{inline-size:72px;block-size:72px;margin-bottom:18px}
.sec .bigic svg{inline-size:34px;block-size:34px;stroke-width:1.5}
.narrow .sec{display:block}
.helpwrap{padding-top:calc(72px * var(--k-d))}
.help{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;row-gap:28px;padding:clamp(24px,3cqi,40px);border-radius:var(--k-r);background:var(--k-wa);color:var(--k-tx)}
.h1{grid-column:1 / span 4;min-inline-size:0}.h2{grid-column:5 / span 4;min-inline-size:0}.h3{grid-column:9 / span 4;min-inline-size:0}
.mid .h1{grid-column:1 / span 6;grid-row:1 / span 2}.mid .h2,.mid .h3{grid-column:7 / span 6}
.narrow .help{display:flex;flex-direction:column;gap:24px}
.htitle{margin:0;font:400 clamp(26px,2.4cqi,36px)/1.1 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.htext{margin:8px 0 0;max-inline-size:340px;font:400 16px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.hours{list-style:none;margin:0;padding:0}
.hrow{display:flex;align-items:baseline;gap:10px;padding:5px 0;font:500 15px/1.4 ${BODY};color:var(--k-tx)}
.hdays{min-inline-size:0;overflow-wrap:anywhere}
.lead{flex:1;min-inline-size:16px;align-self:flex-end;margin-bottom:6px;border-bottom:1px dotted var(--k-l2);transform-origin:0 50%}
.htime{font-weight:400;font-variant-numeric:tabular-nums;white-space:nowrap}
.contacts{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
.cl{display:inline-flex;align-items:center;gap:10px;font:400 15px/1.4 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;padding-block:2px;margin-block:-2px}
.cl svg{flex:none;inline-size:14px;block-size:14px;stroke-width:2}
.ctx{text-decoration:underline;text-decoration-color:var(--k-tx);text-decoration-thickness:1px;text-underline-offset:3px;min-inline-size:0;overflow-wrap:anywhere}
.ctaw{margin-top:20px}
.cta{display:inline-flex;align-items:center;justify-content:center;min-block-size:50px;max-inline-size:100%;box-sizing:border-box;padding:0 24px;border-radius:999px;
  background:var(--k-ac);color:var(--k-oa);font:600 15px/1.2 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transition:transform .16s}
.hv a.cta:hover,a.cta:focus-visible{transform:translateY(-2px)}
a.cta:active{transform:none;transition-duration:.08s}
.narrow .cta{inline-size:100%;min-block-size:52px}
.pend .bl,.pend .lh{transform:scaleX(0)}
.pend .lv{transform:scaleY(0)}
.pend .ic{transform:scale(.4)}
.pend .rz{transform:translateY(12px)}
.pend .help{transform:translateY(16px)}
.pend .lead{transform:scaleX(0)}
.pend .cta{transform:translateY(12px)}
.pendl .rz{transform:translateY(12px)}
.pendl .help{transform:translateY(16px)}
.snap,.snap *{transition:none!important}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
`;
const filled = (value) => String(value ?? "").trim().length > 0;
const DEFAULT_OTHER = "questions", DEFAULT_ONE = "question";
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
const stackView = /* @__PURE__ */ new WeakSet();
function forgetView(holder) {
  if (holder) stackView.delete(holder);
}
const liveApi = /* @__PURE__ */ new WeakMap();
let uid = 0;
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const holder = host.parentNode;
  const viewAll = Boolean(holder && stackView.has(holder));
  const forcedStill = Boolean(ctx.reduced) || quality === "static";
  const still = forcedStill || viewAll;
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 12, 0, 24);
  const indexOn = motion.index !== false;
  const single = motion.single !== false;
  const helpOn = motion.help !== false;
  const unfoldOn = motion.unfold !== false;
  const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
  const W0 = widthNow();
  const narrow = W0 < 720, mid = !narrow && W0 < 1100;
  const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `cuf${++uid}`;
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const copyOf = (tag, cls, path) => {
    const el = hidden(make(tag, cls, String(readAt(config, path) ?? "")));
    el.dataset.fieldCopy = path;
    return el;
  };
  const svgEl = (html) => {
    const t = document.createElement("template");
    t.innerHTML = html;
    return t.content.firstElementChild;
  };
  const win = (tag, cls, inner) => {
    const w = make(tag, `nw ${cls}`);
    w.append(inner);
    return w;
  };
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  for (const [cls, on] of [["narrow", narrow], ["mid", mid], ["still", still], ["lite", lite], ["hv", hoverable]]) chapter.classList.toggle(cls, on);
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
  for (const key of ["topics", "back", "backTop"]) if (filled(config.a11y?.[key])) chapter.append(stash(`a11y.${key}`));
  const a11y = (key) => String(config.a11y?.[key] ?? "").trim();
  for (const key of ["countLabel", "countLabelOne"]) if (filled(config[key])) chapter.append(stash(key));
  const pageLang = (() => {
    try {
      return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
    } catch {
      return "en";
    }
  })();
  const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
  const labelOther = String(config.countLabel ?? "").trim();
  const labelOne = (() => {
    const one = String(config.countLabelOne ?? "").trim();
    return one === DEFAULT_ONE && labelOther && labelOther !== DEFAULT_OTHER ? "" : one;
  })();
  const countParts = (n2) => {
    const useOne = plural.select(n2) === "one" && labelOne;
    const t = useOne ? labelOne : labelOther || labelOne;
    if (!t) return null;
    const path = useOne || !labelOther ? "countLabelOne" : "countLabel";
    const num = numFmt.format(n2);
    const at = t.indexOf("{n}");
    return at < 0 ? { path, before: "", num, after: ` ${t}` } : { path, before: t.slice(0, at), num, after: t.slice(at + 3).replace(/{n}/g, num) };
  };
  const countStr = (n2) => {
    const p = countParts(n2);
    return p ? `${p.before}${p.num}${p.after}` : "";
  };
  const countInto = (box, n2) => {
    const p = countParts(n2);
    if (!p) return;
    const lab = (txt) => {
      const el = make("span", "clab", txt);
      el.dataset.fieldCopy = p.path;
      return el;
    };
    if (p.before) box.append(lab(p.before));
    box.append(make("span", "cnum", p.num));
    if (p.after) box.append(lab(p.after));
  };
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const headRise = [];
  const ha = make("div", "ha");
  if (filled(config.eyebrow)) {
    const el = ctx.text("p", "eyebrow rz", "eyebrow");
    ha.append(win("div", "", el));
    headRise.push(el);
  }
  const hd = ctx.text("h2", "heading rz", "heading");
  hd.id = `${id}-h`;
  ha.append(win("div", "", hd));
  headRise.push(hd);
  head.append(ha);
  if (filled(config.intro)) {
    const hb = make("div", "hb");
    const el = ctx.text("p", "intro rz", "intro");
    hb.append(win("div", "", el));
    head.append(hb);
    headRise.push(el);
  }
  const topicOk = (k) => {
    const t = config.topics?.[k] || {};
    return filled(t.name) && (Array.isArray(t.items) ? t.items : []).some((it) => filled(it?.q));
  };
  const anyTopic = Array.from({ length: TOPICS }, (_, k) => topicOk(k)).some(Boolean);
  const vis = [];
  for (let k = 0; k < TOPICS; k++) {
    const t = config.topics?.[k] || {};
    const items = (Array.isArray(t.items) ? t.items : []).slice(0, MAX_ITEMS);
    if (!topicOk(k) && (anyTopic || k > 0)) continue;
    const icon = ICON_KEYS.includes(motion[`icon${k}`]) ? motion[`icon${k}`] : DEFAULT_ICONS[k];
    vis.push({ k, i: vis.length, t, items, icon, tc: `var(--k-t${k + 1})`, its: [], rise: [] });
  }
  const n = vis.length;
  const cols = narrow ? 1 : mid ? 2 : n <= 3 ? n : n === 4 ? 2 : 3;
  const rows = Math.ceil(n / cols);
  const normQ = (q) => String(q ?? "").normalize("NFKC").replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase();
  const sampleSet = new Set((Array.isArray(ctx.sampleQuestions) ? ctx.sampleQuestions : []).map(normQ));
  const isSample = (q) => /^\s*sample\b/i.test(String(q ?? "")) || sampleSet.has(normQ(q));
  const shownQs = vis.flatMap((v) => v.items.map((it) => it?.q).filter(filled));
  const countsOn = motion.showCounts !== false && shownQs.length > 0 && shownQs.every((q) => !isSample(q)) && Boolean(labelOther || labelOne);
  chapter.classList.toggle("nocount", !countsOn);
  const tarea = make("div", "tarea");
  tarea.dataset.actBlock = "topics";
  const board = make("div", "board");
  const lineT = hidden(make("span", "bl t")), lineB = hidden(make("span", "bl b"));
  const dir = make("div", "dir");
  const grid = make("ul", "grid");
  grid.style.setProperty("--cols", String(cols));
  dir.append(grid);
  board.append(lineT, lineB, dir);
  const cellLines = [];
  const addLines = (li, index) => {
    const col = index % cols, row = Math.floor(index / cols);
    if (col < cols - 1) {
      const l = hidden(make("span", "lv"));
      li.append(l);
      cellLines.push(l);
    }
    if (row < rows - 1) {
      const l = hidden(make("span", "lh"));
      li.append(l);
      cellLines.push(l);
    }
  };
  for (const v of vis) {
    const li = make("li", "cell");
    li.style.setProperty("--tc", v.tc);
    addLines(li, v.i);
    const btn = make("button", "cb");
    btn.type = "button";
    btn.append(hidden(make("span", "fill")));
    const ctop = make("span", "ctop");
    const numEl = hidden(make("span", "num rz", indexOn ? String(v.i + 1).padStart(2, "0") : ""));
    ctop.append(win("span", "numw", numEl));
    const ic = hidden(make("span", "ic"));
    ic.append(svgEl(iconSvg(v.icon)));
    ctop.append(ic);
    const cbot = make("span", "cbot");
    const name = ctx.text("span", "cname rz", `topics.${v.k}.name`);
    name.id = `${id}-n${v.k}`;
    cbot.append(win("span", "namew", name));
    v.rise.push(numEl, name);
    if (filled(v.t.note)) {
      const note = ctx.text("span", "cnote rz", `topics.${v.k}.note`);
      note.id = `${id}-d${v.k}`;
      cbot.append(win("span", "notew", note));
      btn.setAttribute("aria-describedby", note.id);
      if (!narrow) v.rise.push(note);
    }
    const crow = make("span", "crow");
    let sr = null;
    if (countsOn) {
      const count = hidden(make("span", "ccount rz"));
      countInto(count, v.items.length);
      crow.append(win("span", "countw", count));
      v.rise.push(count);
      sr = make("span", "sr", countStr(v.items.length));
      sr.id = `${id}-s${v.k}`;
    }
    const arr = hidden(make("span", "arr"));
    arr.append(svgEl(ARROW));
    crow.append(arr);
    cbot.append(crow);
    btn.append(ctop, cbot);
    if (sr) btn.append(sr);
    btn.setAttribute("aria-labelledby", sr ? `${name.id} ${sr.id}` : name.id);
    li.append(btn);
    grid.append(li);
    Object.assign(v, { li, btn, ic });
    scope.listen(btn, "click", () => still ? jumpTo(v) : unfold(v));
  }
  for (let b = n; b < cols * rows; b++) {
    const li = hidden(make("li", "cell blank"));
    addLines(li, b);
    grid.append(li);
  }
  let pages = null, sheet = null, creaseL = null, creaseR = null, chipsRow = null, backBtn = null;
  const buildQa = (v, ul, primary) => {
    v.items.forEach((item, j) => {
      const base = `topics.${v.k}.items.${j}`;
      const li = make("li", "qi");
      const h4 = make("h4", "qh");
      const btn = make("button", "q");
      btn.type = "button";
      btn.id = `${id}-q${v.k}-${j}`;
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", `${id}-a${v.k}-${j}`);
      const tg = hidden(make("span", "tg"));
      tg.append(make("i", "h"), make("i", "v"));
      btn.append(primary ? ctx.text("span", "qt", `${base}.q`) : copyOf("span", "qt", `${base}.q`), tg);
      h4.append(btn);
      const ans = make("div", "ans");
      ans.id = `${id}-a${v.k}-${j}`;
      ans.setAttribute("role", "region");
      ans.setAttribute("aria-labelledby", btn.id);
      ans.inert = true;
      const ain = make("div", "ain");
      const bar = make("div", "bar");
      bar.append(hidden(make("span", "stripe")), ctx.text("p", "at", `${base}.a`));
      ain.append(bar);
      ans.append(ain);
      const ql = hidden(make("span", "ql"));
      li.append(h4, ans, ql);
      ul.append(li);
      const it = { v, j, li, btn, ans, bar, ql, on: false, closing: null };
      v.its.push(it);
      scope.listen(btn, "click", () => toggle(it));
    });
  };
  const buildLeft = (v, cls) => {
    const pl = make("div", "pl");
    const big = hidden(make("span", "bigic"));
    big.append(svgEl(iconSvg(v.icon)));
    pl.append(big);
    const h3 = make("h3", "pname");
    h3.id = `${id}-p${v.k}`;
    h3.tabIndex = -1;
    const pnc = copyOf("span", "pnc rz", `topics.${v.k}.name`);
    h3.append(win("span", "", pnc), make("span", "sr", String(v.t.name ?? "")));
    pl.append(h3);
    const pr = [pnc];
    if (filled(v.t.note)) {
      const p = copyOf("p", "pnote rz", `topics.${v.k}.note`);
      pl.append(win("div", "", p));
      pr.push(p);
    }
    if (countsOn) {
      const c = hidden(make("p", "pcount rz"));
      countInto(c, v.items.length);
      pl.append(win("div", "", c));
      pr.push(c);
      pl.append(make("p", "sr", countStr(v.items.length)));
    }
    return { pl, big, h3, rise: pr, cls };
  };
  const backLabel = () => filled(config.backText) ? null : a11y("back") || null;
  if (!still) {
    pages = make("div", "pages shut");
    pages.inert = true;
    pages.append(hidden(make("span", "tint")));
    const ptop = make("div", "ptop");
    backBtn = make("button", "back");
    backBtn.type = "button";
    backBtn.append(svgEl(BACK), ctx.text("span", "", "backText"));
    if (backLabel()) backBtn.setAttribute("aria-label", backLabel());
    scope.listen(backBtn, "click", () => fold());
    chipsRow = make("div", "chips");
    chipsRow.setAttribute("role", "tablist");
    if (a11y("topics")) chipsRow.setAttribute("aria-label", a11y("topics"));
    ptop.append(backBtn, chipsRow);
    const stack = make("div", "pstack");
    for (const v of vis) {
      const chip = make("button", "chip");
      chip.type = "button";
      chip.setAttribute("role", "tab");
      chip.setAttribute("aria-selected", "false");
      chip.setAttribute("aria-controls", `${id}-pg${v.k}`);
      chip.tabIndex = -1;
      chip.style.setProperty("--tc", v.tc);
      const mini = hidden(make("span", "mini"));
      mini.append(svgEl(iconSvg(v.icon)));
      chip.append(mini, copyOf("span", "chn", `topics.${v.k}.name`), make("span", "sr", countsOn ? `${String(v.t.name ?? "")}, ${countStr(v.items.length)}` : String(v.t.name ?? "")));
      chipsRow.append(chip);
      scope.listen(chip, "click", () => switchTo(v));
      const pw = make("div", "pw");
      pw.inert = true;
      pw.style.setProperty("--tc", v.tc);
      const page = make("section", "page");
      page.id = `${id}-pg${v.k}`;
      page.setAttribute("role", "tabpanel");
      page.setAttribute("aria-labelledby", `${id}-p${v.k}`);
      const left = buildLeft(v);
      const pr = make("div", "pr");
      const ul = make("ul", "qs");
      buildQa(v, ul, true);
      const foot = make("p", "pfoot");
      const blink = make("button", "blink");
      blink.type = "button";
      blink.append(hidden(make("span", "", "← ")), copyOf("span", "", "backText"), make("span", "sr", filled(config.backText) ? String(config.backText) : a11y("back")));
      scope.listen(blink, "click", () => fold());
      foot.append(blink);
      pr.append(ul, foot);
      page.append(left.pl, pr);
      const pin = make("div", "pin");
      pin.append(page);
      pw.append(pin);
      stack.append(pw);
      Object.assign(v, { chip, pw, page, big: left.big, pname: left.h3, prise: left.rise });
    }
    sheet = hidden(make("span", "sheet"));
    creaseL = hidden(make("span", "crease l"));
    creaseR = hidden(make("span", "crease r"));
    pages.append(ptop, stack, sheet, creaseL, creaseR);
    board.append(pages);
  }
  tarea.append(board);
  if (still) {
    const secs = make("div", "secs");
    vis.forEach((v, idx) => {
      const sec = make("section", "sec");
      sec.id = `${id}-sec${v.k}`;
      sec.style.setProperty("--tc", v.tc);
      sec.setAttribute("aria-labelledby", `${id}-p${v.k}`);
      const left = buildLeft(v);
      const pr = make("div", "pr");
      const ul = make("ul", "qs");
      buildQa(v, ul, true);
      const foot = make("p", "pfoot");
      const blink = make("button", "blink");
      blink.type = "button";
      blink.append(hidden(make("span", "", "← ")), idx === 0 ? ctx.text("span", "", "backText") : copyOf("span", "", "backText"));
      if (!filled(config.backText) || idx > 0) blink.append(make("span", "sr", filled(config.backText) ? String(config.backText) : a11y("backTop")));
      scope.listen(blink, "click", () => {
        window.scrollTo({ top: Math.max(0, docTop(board) - 24), behavior: "instant" });
        v.btn.focus({ preventScroll: true });
      });
      foot.append(blink);
      pr.append(ul, foot);
      sec.append(left.pl, pr);
      secs.append(sec);
      v.sec = sec;
      v.pname = left.h3;
    });
    tarea.append(secs);
  }
  const H = config.help || {};
  const helpwrap = make("div", "helpwrap");
  helpwrap.dataset.actBlock = "help";
  const hours = [0, 1, 2].map((r) => H.hours?.[r] || {});
  const showPanel = helpOn && (filled(H.title) || filled(H.text) || hours.some((h) => filled(h.days)) || filled(H.phone?.text) || filled(H.email?.text) || filled(H.cta?.text));
  let panel = null, leads = [], cta = null;
  if (showPanel) {
    panel = make("div", "help");
    const h1 = make("div", "h1");
    if (filled(H.title)) h1.append(ctx.text("h3", "htitle", "help.title"));
    if (filled(H.text)) h1.append(ctx.text("p", "htext", "help.text"));
    const h2 = make("div", "h2");
    if (hours.some((h) => filled(h.days))) {
      const ul = make("ul", "hours");
      hours.forEach((h, r) => {
        if (!filled(h.days)) return;
        const li = make("li", "hrow");
        const lead = hidden(make("span", "lead"));
        li.append(ctx.text("span", "hdays", `help.hours.${r}.days`), lead, ctx.text("span", "htime", `help.hours.${r}.time`));
        leads.push(lead);
        ul.append(li);
      });
      h2.append(ul);
    }
    const h3 = make("div", "h3");
    const contacts = make("ul", "contacts");
    for (const [key, icon] of [["phone", PHONE], ["email", MAIL]]) {
      if (!filled(H[key]?.text)) continue;
      const li = make("li");
      const href = ctx.href(`help.${key}.link`);
      const a = make(href ? "a" : "span", "cl");
      if (href) a.href = href;
      a.append(svgEl(icon), ctx.text("span", "ctx", `help.${key}.text`));
      li.append(a);
      contacts.append(li);
    }
    if (contacts.childElementCount) h3.append(contacts);
    if (filled(H.cta?.text)) {
      const href = ctx.href("help.cta.link");
      const w = make("div", "ctaw");
      cta = make(href ? "a" : "span", "cta");
      if (href) cta.href = href;
      cta.append(ctx.text("span", "", "help.cta.text"));
      w.append(cta);
      h3.append(w);
    }
    for (const part of [h1, h2, h3]) if (part.childElementCount) panel.append(part);
    helpwrap.append(panel);
  }
  wrap.append(head, tarea, helpwrap);
  const running = /* @__PURE__ */ new Set();
  let lastFrame = performance.now(), stopLoop = null, seq = null, frozen = null;
  const busy = () => running.size > 0 || Boolean(seq);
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
    anim.addEventListener("finish", end);
    anim.addEventListener("cancel", end);
    startLoop();
    return anim;
  }
  function newSeq() {
    cancelSeq();
    const s = { list: [], off: null, fin: null };
    s.anim = (el, frames, duration, delay = 0, easing = "linear") => {
      const anim = el.animate(frames, { duration, delay, easing, fill: "both" });
      scope.animation(anim);
      s.list.push(anim);
      return anim;
    };
    s.done = (ms, fn) => {
      s.fin = fn;
      s.off = scope.later(() => endSeq(s), ms);
      seq = s;
      startLoop();
    };
    s.freeze = (at, restore) => {
      for (const a of s.list) {
        a.pause();
        a.currentTime = at;
      }
      frozen = { list: s.list, restore };
    };
    return s;
  }
  function endSeq(s) {
    if (seq !== s) return;
    seq = null;
    s.off?.();
    s.fin?.();
    for (const a of s.list) a.cancel();
  }
  function cancelSeq() {
    if (!seq) return;
    const s = seq;
    seq = null;
    s.off?.();
    for (const a of s.list) a.cancel();
  }
  function finishAll() {
    if (seq) endSeq(seq);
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
  const snapDo = (el, fn) => {
    el.classList.add("snap");
    fn();
    void el.offsetHeight;
    el.classList.remove("snap");
  };
  function setOpen(it, on, instant = false) {
    if (it.on === on && !instant) return;
    it.on = on;
    it.closing?.();
    it.closing = null;
    for (const a of it.bar.getAnimations()) a.cancel();
    const apply = () => {
      it.li.classList.toggle("open", on);
      it.btn.setAttribute("aria-expanded", String(on));
    };
    if (on) it.ans.inert = false;
    if (instant || still) {
      snapDo(it.li, apply);
      if (!on) it.ans.inert = true;
      return;
    }
    apply();
    if (on && !lite) animate(it.bar, [{ clipPath: "inset(0px 100% 0px 0px)" }, { clipPath: "inset(0px 0px 0px 0px)" }], WIPE_MS, 0, WIPE);
    if (!on) it.closing = scope.later(() => {
      if (!it.on) it.ans.inert = true;
    }, 420);
  }
  function toggle(it) {
    clearFreeze();
    const on = !it.on;
    if (on && single && !still) {
      for (const other of it.v.its) if (other !== it && other.on) setOpen(other, false);
    }
    setOpen(it, on);
  }
  const closeItems = (v) => v.its.forEach((it) => setOpen(it, false, true));
  let cur = null, phase = "dir";
  const rectIn = (el) => {
    const b = board.getBoundingClientRect(), r = el.getBoundingClientRect();
    return { l: r.left - b.left, t: r.top - b.top, r: r.right - b.left, b: r.bottom - b.top };
  };
  function rowOf(v) {
    const C = rectIn(v.li);
    if (narrow) return { l: C.l, r: C.r, t: Math.max(0, C.t - 12), b: C.b + 12 };
    const row = Math.floor(v.i / cols), cells = [...grid.children].slice(row * cols, row * cols + cols).map(rectIn);
    return { l: Math.min(...cells.map((c) => c.l)), r: Math.max(...cells.map((c) => c.r)), t: C.t, b: C.b };
  }
  const ins = (r, w, h) => `inset(${r.t}px ${w - r.r}px ${h - r.b}px ${r.l}px)`;
  const FULL = "inset(0px 0px 0px 0px)";
  function setCur(v, on) {
    v.pw.classList.toggle("cur", on);
    v.pw.classList.remove("gone");
    v.pw.inert = !on;
  }
  function selectChip(v) {
    pages.style.setProperty("--cur", v.tc);
    for (const w of vis) {
      const on = w === v;
      w.chip.setAttribute("aria-selected", String(on));
      w.chip.tabIndex = on ? 0 : -1;
    }
    const row = chipsRow, c = v.chip;
    if (row.scrollWidth > row.clientWidth) row.scrollLeft = Math.max(0, c.offsetLeft - row.offsetLeft - (row.clientWidth - c.offsetWidth) / 2);
  }
  const ensureFirst = (v) => {
    if (v.its[0] && !v.its.some((it) => it.on)) setOpen(v.its[0], true, true);
  };
  function showDir() {
    cancelSeq();
    if (!pages) return;
    board.classList.remove("isopen", "sizing");
    dir.classList.remove("away");
    dir.inert = false;
    pages.classList.add("shut");
    pages.inert = true;
    for (const v of vis) {
      setCur(v, false);
      closeItems(v);
    }
    cur = null;
    phase = "dir";
  }
  function prepOpen(v) {
    const dirH = dir.offsetHeight;
    for (const w of vis) setCur(w, w === v);
    closeItems(v);
    selectChip(v);
    pages.style.setProperty("--sh", v.tc);
    board.style.setProperty("--dirh", `${dirH}px`);
    pages.classList.remove("shut");
    pages.inert = false;
    board.classList.add("isopen");
    cur = v;
    return dirH;
  }
  function showPage(v) {
    if (!pages) return;
    showDir();
    prepOpen(v);
    dir.classList.add("away");
    dir.inert = true;
    ensureFirst(v);
    phase = "open";
  }
  function unfold(v, freezeAt = null) {
    if (!pages || phase !== "dir") return;
    clearFreeze();
    finishAll();
    const w = board.clientWidth, C = rectIn(v.li), R = rowOf(v);
    const dirH = prepOpen(v);
    const h = pages.offsetHeight;
    phase = "opening";
    board.classList.add("sizing");
    const s = newSeq();
    let total;
    if (lite) {
      s.anim(pages, [{ clipPath: ins(C, w, h) }, { clipPath: FULL }], LITE, 0, FOLD);
      if (h > dirH) s.anim(board, [{ height: `${dirH}px` }, { height: `${h}px` }], LITE, 0, FOLD);
      total = LITE;
    } else if (!unfoldOn) {
      s.anim(pages, [{ transformOrigin: "0 0", transform: `translate(${C.l}px,${C.t}px) scale(${(C.r - C.l) / w},${(C.b - C.t) / h})`, opacity: 0 }, { transformOrigin: "0 0", transform: "none", opacity: 1 }], LITE, 0, EASE);
      if (h > dirH) s.anim(board, [{ height: `${dirH}px` }, { height: `${h}px` }], LITE, 0, EASE);
      total = LITE;
    } else {
      const f1 = narrow ? F1N : F1, o1 = f1 / (f1 + F2);
      s.anim(pages, [{ clipPath: ins(C, w, h), easing: FOLD }, { clipPath: ins(R, w, h), offset: o1, easing: FOLD }, { clipPath: FULL }], f1 + F2);
      if (h > dirH) s.anim(board, [{ height: `${dirH}px` }, { height: `${h}px` }], F2, f1, FOLD);
      s.anim(sheet, [{ clipPath: FULL }, { clipPath: "inset(100% 0px 0px 0px)" }], F3, f1 + F2, EASE);
      for (const [el, x0, x1] of [[creaseL, C.l, R.l], [creaseR, C.r - 8, R.r - 8]]) {
        el.style.top = `${R.t}px`;
        el.style.height = `${R.b - R.t}px`;
        s.anim(el, [{ transform: `translateX(${x0}px)`, opacity: 1, easing: FOLD }, { transform: `translateX(${x1}px)`, opacity: 1, offset: 0.8 }, { transform: `translateX(${x1}px)`, opacity: 0 }], f1 / 0.8);
      }
      total = f1 + F2 + F3;
      if (freezeAt === null) contentIn(v, f1 + F2 + 40);
    }
    if (freezeAt !== null) {
      s.freeze(freezeAt === "mid" ? (narrow ? F1N : F1) + F2 / 2 : freezeAt, () => showDir());
      seq = null;
      return;
    }
    s.done(total, () => {
      board.classList.remove("sizing");
      dir.classList.add("away");
      dir.inert = true;
      phase = "open";
      v.pname.focus({ preventScroll: true });
      if (v.its[0]) setOpen(v.its[0], true, lite);
    });
  }
  function contentIn(v, at) {
    if (lite || still) return;
    animate(v.big, [{ transform: "scale(.6)" }, { transform: "none" }], ICON_MS, at + 40, POP);
    v.prise.forEach((el, i) => rise(el, at + 80 + i * CELL_STEP));
    v.its.forEach((it, i) => animate(it.ql, [{ transform: "scaleX(0)" }, { transform: "none" }], GRID_MS, at + 120 + i * TEXT_STEP, EASE));
  }
  function fold() {
    if (!pages || phase !== "open" || !cur) return;
    clearFreeze();
    finishAll();
    const top = board.getBoundingClientRect().top;
    if (top < 0) {
      phase = "closing";
      window.scrollTo({ top: Math.max(0, docTop(board) - 24), behavior: "smooth" });
      const s = newSeq();
      s.done(BACK_SCROLL, () => {
        phase = "open";
        doFold();
      });
      return;
    }
    doFold();
  }
  function doFold() {
    const v = cur;
    const h = pages.offsetHeight;
    dir.classList.remove("away");
    dir.inert = false;
    const w = board.clientWidth, C = rectIn(v.li), R = rowOf(v), dirH = dir.offsetHeight;
    phase = "closing";
    board.classList.add("sizing");
    const s = newSeq();
    let total;
    if (lite) {
      s.anim(pages, [{ clipPath: FULL }, { clipPath: ins(C, w, h) }], LITE, 0, FOLD);
      if (h > dirH) s.anim(board, [{ height: `${h}px` }, { height: `${dirH}px` }], LITE, 0, FOLD);
      total = LITE;
    } else if (!unfoldOn) {
      s.anim(pages, [{ transformOrigin: "0 0", transform: "none", opacity: 1 }, { transformOrigin: "0 0", transform: `translate(${C.l}px,${C.t}px) scale(${(C.r - C.l) / w},${(C.b - C.t) / h})`, opacity: 0 }], B2, 0, EASE);
      if (h > dirH) s.anim(board, [{ height: `${h}px` }, { height: `${dirH}px` }], B2, 0, EASE);
      total = B2;
    } else {
      const f3 = narrow ? B3N : B3, T = B1 + B2 + f3;
      pages.style.setProperty("--sh", v.tc);
      s.anim(sheet, [{ clipPath: "inset(100% 0px 0px 0px)" }, { clipPath: FULL }], B1, 0, EASE);
      s.anim(pages, [{ clipPath: FULL, offset: 0 }, { clipPath: FULL, offset: B1 / T, easing: FOLD }, { clipPath: ins(R, w, h), offset: (B1 + B2) / T, easing: FOLD }, { clipPath: ins(C, w, h) }], T);
      if (h > dirH) s.anim(board, [{ height: `${h}px` }, { height: `${dirH}px` }], B2, B1, FOLD);
      for (const [el, x0, x1] of [[creaseL, R.l, C.l], [creaseR, R.r - 8, C.r - 8]]) {
        el.style.top = `${R.t}px`;
        el.style.height = `${R.b - R.t}px`;
        s.anim(el, [{ transform: `translateX(${x0}px)`, opacity: 0 }, { transform: `translateX(${x0}px)`, opacity: 1, offset: 0.15, easing: FOLD }, { transform: `translateX(${x1}px)`, opacity: 1 }], f3, B1 + B2);
      }
      total = T;
    }
    s.done(total, () => {
      showDir();
      v.btn.focus({ preventScroll: true });
    });
  }
  function switchTo(v, freezeAt = null) {
    if (!pages || phase !== "open" || !cur || v === cur) return;
    clearFreeze();
    finishAll();
    const old = cur, dirn = v.i > old.i ? 1 : -1;
    const hOld = board.offsetHeight;
    ensureFirst(v);
    setCur(v, true);
    old.pw.classList.add("gone");
    const hNew = board.offsetHeight;
    old.pw.classList.remove("gone");
    selectChip(v);
    cur = v;
    if (lite) {
      setCur(old, false);
      return;
    }
    phase = "switching";
    board.classList.add("sizing");
    const s = newSeq();
    const shut = (side) => side > 0 ? "inset(0px 100% 0px 0px)" : "inset(0px 0px 0px 100%)";
    s.anim(old.pw, [{ transform: "none", clipPath: FULL }, { transform: `translateX(${-48 * dirn}px)`, clipPath: shut(dirn) }], SW_OUT, 0, EASE);
    s.anim(v.pw, [{ transform: `translateX(${48 * dirn}px)`, clipPath: shut(-dirn) }, { transform: "none", clipPath: FULL }], SW_IN, SW_GAP, EASE);
    if (Math.abs(hOld - hNew) > 0.5) s.anim(board, [{ height: `${hOld}px` }, { height: `${hNew}px` }], SW_IN, 0, EASE);
    if (freezeAt !== null) {
      s.freeze(freezeAt, () => showDir());
      seq = null;
      return;
    }
    s.done(SW_IN + SW_GAP, () => {
      setCur(old, false);
      board.classList.remove("sizing");
      phase = "open";
    });
  }
  function jumpTo(v) {
    if (!v.sec) return;
    window.scrollTo({ top: Math.max(0, docTop(v.sec) - 24), behavior: "instant" });
    v.pname.focus({ preventScroll: true });
  }
  scope.listen(grid, "keydown", (event) => {
    const btn = event.target.closest?.(".cb");
    const v = btn && vis.find((x) => x.btn === btn);
    if (!v) return;
    let j = null;
    if (event.key === "ArrowRight") j = v.i + 1;
    else if (event.key === "ArrowLeft") j = v.i - 1;
    else if (event.key === "ArrowDown") j = v.i + cols;
    else if (event.key === "ArrowUp") j = v.i - cols;
    else if (event.key === "Home") j = 0;
    else if (event.key === "End") j = n - 1;
    if (j === null || j < 0 || j >= n) return;
    event.preventDefault();
    vis[j].btn.focus();
  });
  scope.listen(tarea, "keydown", (event) => {
    const q = event.target.closest?.(".q");
    if (q) {
      const v = vis.find((x) => x.its.some((it) => it.btn === q));
      const list = v.its.map((it) => it.btn), i = list.indexOf(q);
      const next = { ArrowDown: list[i + 1], ArrowUp: list[i - 1], Home: list[0], End: list[list.length - 1] }[event.key];
      if (next) {
        event.preventDefault();
        next.focus();
        return;
      }
    }
    const chip = event.target.closest?.(".chip");
    if (chip && (event.key === "ArrowRight" || event.key === "ArrowLeft")) {
      const v = vis.find((x) => x.chip === chip), j = v.i + (event.key === "ArrowRight" ? 1 : -1);
      if (vis[j]) {
        event.preventDefault();
        vis[j].chip.focus();
        switchTo(vis[j]);
      }
      return;
    }
    if (event.key === "Escape" && pages && phase === "open") {
      event.preventDefault();
      fold();
    }
  });
  function playHead(instant) {
    if (instant || still) return;
    headRise.forEach((el, i) => rise(el, i * 60));
  }
  function playBoard(instant) {
    if (instant || still) return;
    if (lite) {
      vis.forEach((v) => v.rise.forEach((el, i) => rise(el, v.i * CELL_STEP + i * TEXT_STEP)));
      return;
    }
    for (const l of [lineT, lineB]) animate(l, [{ transform: "scaleX(0)" }, { transform: "none" }], LINE_MS, 0, EASE);
    cellLines.forEach((l, i) => animate(l, [{ transform: l.classList.contains("lv") ? "scaleY(0)" : "scaleX(0)" }, { transform: "none" }], GRID_MS, GRID_AT + i * GRID_STEP, EASE));
    vis.forEach((v) => {
      animate(v.ic, [{ transform: "scale(.4)" }, { transform: "none" }], ICON_MS, 120 + v.i * CELL_STEP, POP);
      v.rise.forEach((el, i) => rise(el, 160 + v.i * CELL_STEP + i * TEXT_STEP));
    });
  }
  function playHelp(instant) {
    if (instant || still || !panel) return;
    animate(panel, [{ transform: "translateY(16px)" }, { transform: "none" }], HELP_MS, 0, EASE);
    if (lite) return;
    leads.forEach((l, i) => animate(l, [{ transform: "scaleX(0)" }, { transform: "none" }], LEAD_MS, LEAD_AT + i * LEAD_STEP, EASE));
    if (cta) animate(cta, [{ transform: "translateY(12px)" }, { transform: "none" }], TEXT_MS, CTA_AT, EASE);
  }
  const pendClass = lite ? "pendl" : "pend";
  const entries = [
    { key: "head", el: head, play: playHead },
    { key: "board", el: tarea, play: playBoard },
    { key: "help", el: helpwrap, play: playHelp }
  ];
  for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
  function begin(entry, instant) {
    entry.state = "done";
    memo.add(entry.key);
    entry.el.classList.remove(pendClass);
    entry.play(instant);
  }
  function prime() {
    if (still) {
      for (const entry of entries) {
        entry.state = "done";
        memo.add(entry.key);
      }
      vis.forEach((v) => v.its.forEach((it) => setOpen(it, true, true)));
      return;
    }
    const vh = window.innerHeight;
    for (const entry of entries) {
      if (entry.state === "done") continue;
      const r = entry.el.getBoundingClientRect();
      if (r.top >= vh) {
        entry.state = "pending";
        entry.el.classList.add(pendClass);
      } else if (r.bottom > 0) begin(entry, false);
      else {
        entry.state = "done";
        memo.add(entry.key);
      }
    }
  }
  function triggers(instant) {
    const vh = window.innerHeight;
    for (const entry of entries) {
      if (entry.state !== "pending") continue;
      const r = entry.el.getBoundingClientRect();
      if (r.bottom <= 0) begin(entry, true);
      else if (vh - r.top >= SHOW_AT * Math.min(r.height, vh)) begin(entry, instant);
    }
  }
  function settleEntries() {
    for (const entry of entries) if (entry.state === "pending") begin(entry, true);
  }
  let frozenY = 0, leaveArmed = false;
  function clearFreeze() {
    if (!frozen) return;
    const f = frozen;
    frozen = null;
    for (const a of f.list) a.cancel();
    f.restore();
  }
  const leaveAll = () => {
    if (!viewAll || !holder || leaveArmed) return;
    leaveArmed = true;
    stackView.delete(holder);
    scope.later(() => host.restart?.(), 0);
  };
  scope.listen(chapter, "pointerdown", () => {
    clearFreeze();
    leaveAll();
  });
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
    prevY = eventY = y;
    lastEventAt = performance.now();
    if (Math.abs(y - frozenY) > 0.25 * window.innerHeight) {
      if (frozen) clearFreeze();
      leaveAll();
    }
    if (!still) {
      if (jump) {
        triggers(true);
        for (const anim of [...running]) {
          try {
            anim.finish();
          } catch {
            anim.cancel();
          }
        }
      } else triggers(false);
    }
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
      prevY = eventY = y;
      if (Math.abs(y - frozenY) > 0.25 * window.innerHeight) {
        if (frozen) clearFreeze();
        leaveAll();
      }
      if (!still) {
        triggers(true);
        finishAll();
      }
    } else if (busy() && now - lastFrame > STALL) finishAll();
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  const kindOf = (w) => w < 720 ? "n" : w < 1100 ? "m" : "w";
  const relayout = () => {
    if (!still) triggers(false);
  };
  let lastW = chapter.clientWidth;
  scope.listen(window, "resize", () => {
    if (kindOf(widthNow()) !== kindOf(W0)) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  });
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      if (chapter.clientWidth !== lastW) {
        lastW = chapter.clientWidth;
        if (kindOf(widthNow()) !== kindOf(W0)) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
      }
      relayout();
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  prime();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function posFor(key) {
    const vh = window.innerHeight;
    let y;
    if (key === "head") y = docTop(chapter);
    else if (key === "help") y = docTop(helpwrap) - 0.35 * vh;
    else y = docTop(board) - 0.08 * vh;
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
    return Math.min(maxScroll(), y);
  }
  const api = { reveal, refresh() {
    relayout();
  }, locate };
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    const wantAll = key === "all-open" && !forcedStill;
    if (wantAll !== viewAll && holder) {
      if (wantAll) stackView.add(holder);
      else stackView.delete(holder);
      host.restart();
      const next = liveApi.get(host);
      return next && next !== api ? next.locate(key) : null;
    }
    settleEntries();
    finishAll();
    clearFreeze();
    showDir();
    host.shadowRoot?.activeElement?.blur?.();
    if (!still) {
      if (key === "open") showPage(vis[0]);
      else if (key === "unfolding") unfold(vis[0], "mid");
      else if (key === "switching" && vis[1]) {
        showPage(vis[0]);
        phase = "open";
        switchTo(vis[1], 200);
      }
    }
    const y = posFor(key);
    frozenY = y;
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  function reveal(path) {
    const p = String(path || "");
    let y = null;
    const im = /^topics\.(\d+)\.items\.(\d+)/.exec(p);
    const tm = /^topics\.(\d+)\./.exec(p);
    const vOf = (k) => vis.find((v) => v.k === k) || null;
    if (im && vOf(Number(im[1]))) {
      const v = vOf(Number(im[1])), it = v.its[Number(im[2])];
      y = locate("topics");
      if (!still) {
        showPage(v);
        if (it) {
          if (single) closeItems(v);
          setOpen(it, true, true);
        }
      } else if (it) y = Math.min(maxScroll(), Math.max(0, docTop(it.li) - 0.3 * window.innerHeight));
    } else if (tm && vOf(Number(tm[1]))) {
      const v = vOf(Number(tm[1]));
      y = locate("topics");
      v.li.classList.add("flash");
      scope.later(() => v.li.classList.remove("flash"), FLASH_MS);
    } else if (p === "countLabel" || p === "countLabelOne") y = locate("topics");
    else if (p === "backText") {
      y = locate("topics");
      if (!still) showPage(vis[0]);
    } else if (/^help\./.test(p)) y = locate("help");
    else y = locate("head");
    if (y !== null) {
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = frozenY = window.scrollY;
    }
  }
  liveApi.set(host, api);
  scope.add(() => {
    if (liveApi.get(host) === api) liveApi.delete(host);
  });
  return api;
}
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
export {
  ACT_FOCUS,
  COLOUR_KEYS,
  DEF,
  DEFAULT_COUNT,
  DEFAULT_ICONS,
  DEFAULT_ONE,
  DEFAULT_OTHER,
  ICON_KEYS,
  MAX_ITEMS,
  MIN_ITEMS,
  PREVIEW_POINTS,
  TOPICS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  forgetView,
  setup,
  timeline
};
