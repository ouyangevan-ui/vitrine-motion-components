import { clamp } from "./runtime/ease.js";
const PACKS = 4;
const MIN_ITEMS = 1;
const MAX_ITEMS = 10;
const DEFAULT_COUNTS = [5, 7, 9, 6];
const MAX_INCLUDED = 6;
const DEFAULT_INCLUDED = 4;
const MAX_ADDONS = 8;
const DEFAULT_ADDONS = 4;
const SPANS = [["head", 0, 0.41], ["included", 0.41, 0.65], ["packages", 0.65, 1.62], ["addons", 1.62, 2.03], ["foot", 2.03, 2.28]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.3, included: 0.5, packages: 0.4, addons: 0.5, foot: 0.6 };
const PREVIEW_POINTS = { packed: ["packages", 0.7], packing: ["packages", 0.3], "detail-open": ["packages", 0.55], "tag-swing": ["packages", 0.45] };
const RISE_MS = 420, RISE_PX = 12, HEAD_STEP = 90, LITE_MS = 300;
const INTRO_MS = 900, BLEND_MS = 450, RESWING_MS = 800, PRESS_MS = 140, HOVER_MS = 700, JUMP_MS = 300, JUMP_STEP = 50, SLIP_MS = 400;
const JUMP = 0.3, POLL = 150, STALL = 100, UNFREEZE = 0.15;
const EASE = "cubic-bezier(.2,.7,.2,1)", SLIP_EASE = "cubic-bezier(.3,1.35,.5,1)", CORD_EASE = "cubic-bezier(.33,1,.68,1)";
const NARROW = 720, MIN_CARD = 250, TOOTH = 8, TOOTH_H = 5, FEED_PAD = 8, TUCK = 14;
const TILT = [-1.5, 1, -0.5, 1.5, -1, 0.5];
const DEF = {
  paper: "#1a1714",
  onPaper: "#f3ebdd",
  mutedOnPaper: "#b9ad9b",
  lineOnPaper: "#3d3730",
  card: "#f3ebdd",
  ink: "#1f1b17",
  muted: "#5d554a",
  line: "#ddd1bf",
  line2: "#9d907c",
  string: "#8a6f52",
  slip: "#e8dcc7",
  tag: "#d5b88a",
  eyelet: "#a58b5c",
  tape: "#e9c9a3",
  newDot: "#b4553d",
  itemHi: "#ece1cf",
  accent: "#b4553d",
  accentSoft: "#e3a08a",
  onAccent: "#fff8ef",
  receipt: "#fffaf2",
  base: "#f7f4ee",
  text: "#1d1b17",
  subtle: "#6b665c",
  rule: "#d9d3c7",
  highlight: "#b4553d",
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
const mix = (a, b, p) => a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
const hexOf = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const WHITE = [255, 255, 255], BLACK = [0, 0, 0], NEAR_BLACK = [28, 25, 22];
const away = (bg) => contrast(WHITE, bg) >= contrast(BLACK, bg) ? WHITE : BLACK;
const best = (bg, list) => list.reduce((a, b) => contrast(b, bg) > contrast(a, bg) ? b : a);
const lift = (colour, bg, min) => {
  if (contrast(colour, bg) >= min) return colour;
  const end = away(bg);
  if (contrast(end, bg) < min) return end;
  let lo = 0, hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (contrast(mix(end, colour, mid), bg) >= min) hi = mid;
    else lo = mid;
  }
  return mix(end, colour, hi);
};
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const within = (a, b, lo, hi) => {
  const c = contrast(a, b);
  return c >= lo && c <= hi;
};
const pickText = (own, bg, min, others) => contrast(own, bg) >= min ? own : lift(best(bg, [own, ...others]), bg, min);
const toHsl = ([r, g, b]) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
};
const fromHsl = ([h, s, l]) => {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [r, g, b].map((v) => (v + m) * 255);
};
const shift = (rgb, dh, sat) => {
  const [h, s, l] = toHsl(rgb);
  return fromHsl([(h + dh + 360) % 360, clamp(s * sat, 0, 1), l]);
};
const receiptFrom = (cd, pg, ik) => {
  let to = luminance(pg) >= luminance(ik) ? pg : ik;
  if (luminance(to) <= luminance(cd)) to = WHITE;
  let rc = luminance(pg) > 0.5 ? mix(WHITE, cd, 0.8) : mix(to, cd, 0.55);
  if (dist(rc, cd) < 12) rc = mix(ik, cd, 0.04);
  return rc;
};
function colourPlan(style = {}, palette = "brand") {
  const g = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, op, mo, lo, cd, ik, mu, ln, l2, st, sl, tg, ey, tp, nd, ih, ac, as, oa, rc;
  const tagFrom = (accent, card) => mix(shift(accent, 30, 0.65), card, 0.45);
  const stringFrom = (accent, ink) => shift(mix(ink, accent, 0.4), 0, 0.7);
  if (palette === "theme") {
    pg = g("base");
    op = lift(g("text"), pg, 7);
    const sub = g("subtle");
    mo = contrast(sub, pg) >= 4.5 && sameSide(sub, pg, op) && contrast(sub, pg) < contrast(op, pg) ? sub : mix(op, pg, 0.62);
    const rule = g("rule");
    lo = within(rule, pg, 1.12, 2.8) && sameSide(rule, pg, op) ? rule : mix(op, pg, 0.18);
    cd = luminance(pg) < 0.2 ? mix(WHITE, pg, 0.85) : mix(NEAR_BLACK, pg, 0.06);
    ik = lift(best(cd, [g("text"), NEAR_BLACK, WHITE]), cd, 7);
    ac = g("highlight");
    mu = mix(ik, cd, 0.62);
    ln = mix(ik, cd, 0.15);
    l2 = mix(ik, cd, 0.4);
    st = stringFrom(ac, ik);
    sl = mix(ik, cd, 0.06);
    tg = tagFrom(ac, cd);
    ey = mix(ik, tg, 0.25);
    tp = mix(ac, cd, 0.25);
    nd = ac;
    ih = mix(ac, cd, 0.1);
    as = ac;
    oa = best(ac, [ik, cd]);
    rc = receiptFrom(cd, pg, ik);
  } else {
    pg = g("paper");
    op = pickText(g("onPaper"), pg, 7, [g("text"), g("base"), g("card")]);
    const mop = g("mutedOnPaper");
    mo = contrast(mop, pg) >= 4.5 && sameSide(mop, pg, op) && contrast(mop, pg) < contrast(op, pg) ? mop : mix(op, pg, 0.62);
    const lop = g("lineOnPaper");
    lo = within(lop, pg, 1.12, 3) && sameSide(lop, pg, op) ? lop : mix(op, pg, 0.18);
    cd = g("card");
    if (dist(cd, pg) < 28 || contrast(cd, pg) < 1.25) cd = lift(cd, pg, 1.6);
    ik = pickText(g("ink"), cd, 7, [g("text"), g("base"), op]);
    ac = g("accent");
    const muted = g("muted");
    mu = contrast(muted, cd) >= 4.5 && sameSide(muted, cd, ik) && contrast(muted, cd) < contrast(ik, cd) ? muted : mix(ik, cd, 0.62);
    const line = g("line"), line2 = g("line2");
    ln = within(line, cd, 1.06, 2.4) && sameSide(line, cd, ik) ? line : mix(ik, cd, 0.15);
    l2 = within(line2, cd, 1.6, 6) && sameSide(line2, cd, ik) ? line2 : mix(ik, cd, 0.4);
    const string = g("string");
    st = contrast(string, pg) >= 1.5 && contrast(string, cd) >= 1.5 ? string : stringFrom(ac, ik);
    const slip = g("slip");
    sl = within(slip, cd, 1, 1.4) && contrast(slip, pg) >= 1.4 ? slip : mix(ik, cd, 0.06);
    const tag = g("tag");
    tg = dist(tag, cd) >= 28 && contrast(tag, pg) >= 1.3 ? tag : tagFrom(ac, cd);
    const eyelet = g("eyelet");
    ey = contrast(eyelet, cd) >= 1.3 ? eyelet : mix(ik, tg, 0.25);
    const tape = g("tape");
    tp = dist(tape, cd) >= 20 ? tape : mix(ac, cd, 0.25);
    nd = g("newDot");
    const hi = g("itemHi");
    ih = within(hi, cd, 1, 1.3) ? hi : mix(ac, cd, 0.1);
    as = g("accentSoft");
    oa = g("onAccent");
    const receipt = g("receipt");
    rc = dist(receipt, cd) >= 12 && contrast(receipt, pg) >= 1.3 && sameSide(receipt, pg, cd) ? receipt : receiptFrom(cd, pg, ik);
  }
  mo = lift(mo, pg, 4.5);
  mu = lift(mu, cd, 4.5);
  const acB = lift(ac, cd, 3);
  nd = lift(nd, cd, 3);
  as = lift(as, pg, 4.5);
  const oaB = lift(best(acB, [oa, ik, cd, WHITE]), acB, 4.5);
  return {
    pg: hexOf(pg),
    op: hexOf(op),
    mo: hexOf(mo),
    lo: hexOf(lo),
    cd: hexOf(cd),
    ik: hexOf(ik),
    mu: hexOf(mu),
    ln: hexOf(ln),
    l2: hexOf(l2),
    st: hexOf(st),
    sl: hexOf(sl),
    tg: hexOf(tg),
    ey: hexOf(ey),
    tp: hexOf(tp),
    nd: hexOf(nd),
    ih: hexOf(ih),
    ac: hexOf(acB),
    as: hexOf(as),
    oa: hexOf(oaB),
    rc: hexOf(rc),
    ir: hexOf(lift(ik, rc, 7)),
    mr: hexOf(lift(mu, rc, 4.5)),
    it: hexOf(lift(ik, tg, 7)),
    is: hexOf(lift(ik, sl, 7)),
    ip: hexOf(lift(ik, tp, 4.5)),
    ii: hexOf(lift(ik, ih, 7)),
    mi: hexOf(lift(mu, ih, 4.5)),
    fo: hexOf(lift(acB, pg, 3))
  };
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const ZIGZAG = `linear-gradient(#000 0 0) 0 0/100% calc(100% - ${TOOTH_H}px) no-repeat,conic-gradient(from -38.66deg at 50% 100%,#000 77.32deg,#0000 0) 0 100%/${TOOTH}px ${TOOTH_H}px repeat-x`;
const css = `
.root{container-type:inline-size}
.root :focus-visible{outline:2px solid var(--k-fo);outline-offset:3px}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-op);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--on-paper);border-right-color:var(--muted-on-paper);border-bottom-color:var(--line-on-paper);
  outline:0 solid var(--card);text-decoration-color:var(--ink);caret-color:var(--muted);overflow-x:clip}
.chapter.narrow{padding-inline:16px}
.wrap{max-inline-size:1240px;margin:0 auto;border:0 solid var(--line);border-left-color:var(--line2);border-right-color:var(--string);border-bottom-color:var(--slip);
  outline:0 solid var(--tag);text-decoration-color:var(--eyelet);caret-color:var(--tape)}
.head{max-inline-size:760px;margin:0 auto;text-align:center;border:0 solid var(--new-dot);border-left-color:var(--item-hi);border-right-color:var(--accent);border-bottom-color:var(--accent-soft);
  outline:0 solid var(--on-accent);text-decoration-color:var(--base);caret-color:var(--text)}
.pk{position:relative;margin-top:calc(88px * var(--k-d));border:0 solid var(--subtle);border-left-color:var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--surface);
  outline:0 solid var(--receipt)}
.head + .pk{margin-top:calc(72px * var(--k-d))}
.eyebrow{margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-op);overflow-wrap:anywhere}
.heading{margin:0;font:400 clamp(40px,5cqi,76px)/1.03 ${DISPLAY};letter-spacing:-.01em;color:var(--k-op);overflow-wrap:anywhere;text-wrap:balance}
.heading em{font-style:italic;color:var(--k-as)}
.narrow .heading{font-size:36px;line-height:1.06}
.intro{margin:18px auto 0;max-inline-size:580px;font:400 18px/1.55 ${BODY};color:var(--k-mo);overflow-wrap:anywhere}
.narrow .intro{font-size:16px}

.inc{margin-top:calc(64px * var(--k-d))}
.ilab{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-op);overflow-wrap:anywhere}
.line{position:relative;margin-top:20px}
.cord{position:absolute;left:0;right:0;top:0;block-size:1.5px;background:var(--k-st);transform-origin:left center;transform:scaleX(var(--s,1))}
.slips{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--k-n),minmax(0,1fr));gap:16px;align-items:start}
.slipw{position:relative;margin:0;padding-top:14px;min-inline-size:0}
.hook{position:absolute;left:50%;top:0;inline-size:1.5px;block-size:16px;margin-left:-.75px;background:var(--k-st);transform-origin:top center;transform:scaleY(var(--u,1))}
.slip{position:relative;box-sizing:border-box;min-block-size:64px;padding:18px 16px 14px;border-radius:min(10px,var(--k-r));background:var(--k-sl);transform-origin:50% 0;
  transform:translateY(calc((var(--u,1) - 1) * 18px)) rotate(calc((var(--t,0) + var(--w,0)) * 1deg))}
.slip.cl{clip-path:inset(0 0 calc((1 - var(--u,1)) * 100%) 0)}
.hole{position:absolute;left:50%;top:6px;inline-size:6px;block-size:6px;margin-left:-3px;border-radius:50%;background:var(--k-pg)}
.sname{margin:0;font:500 15.5px/1.4 ${BODY};color:var(--k-is);overflow-wrap:anywhere;text-align:center}
.narrow .cord{left:6px;right:auto;top:0;bottom:0;inline-size:1.5px;block-size:auto;transform-origin:center top;transform:scaleY(var(--s,1))}
.narrow .slips{grid-template-columns:minmax(0,1fr);gap:12px}
.narrow .slipw{padding:0 0 0 30px}
.narrow .hook{left:6px;top:50%;inline-size:34px;block-size:1.5px;margin:0;transform-origin:left center;transform:scaleX(var(--u,1))}
.narrow .slip{padding:14px 16px 14px 26px;transform-origin:0 50%;transform:translateX(calc((var(--u,1) - 1) * 14px)) rotate(calc(var(--w,0) * 1deg))}
.narrow .slip.cl{clip-path:inset(0 calc((1 - var(--u,1)) * 100%) 0 0)}
.narrow .hole{left:10px;top:50%;margin:-3px 0 0}
.narrow .sname{text-align:left}

.pkgs{display:grid;grid-template-columns:repeat(var(--k-c),minmax(0,1fr));column-gap:24px;row-gap:0;align-items:start;margin-bottom:calc(-40px * var(--k-d))}
.pkgs.two{max-inline-size:980px;margin-inline:auto}
.pkgs.one{max-inline-size:520px;margin-inline:auto}
.pack{display:grid;grid-row:span 3;grid-template-rows:subgrid;min-inline-size:0;margin:0}
.pgap{block-size:calc(40px * var(--k-d))}
.card{position:relative;z-index:2;align-self:stretch;box-sizing:border-box;min-inline-size:0;padding:44px clamp(22px,2.4cqi,36px) calc(clamp(18px,1.8cqi,26px) + 30px);
  border:2px solid transparent;border-radius:var(--k-r);background:var(--k-cd);color:var(--k-ik)}
.narrow .card{padding:44px 20px 48px}
.card.pop{border-color:var(--k-ac)}
.flag{position:absolute;top:-13px;left:clamp(20px,2.2cqi,34px);display:flex;align-items:center;block-size:26px;max-inline-size:calc(100% - var(--k-tw) - 60px);padding:0 12px;box-sizing:border-box;border-radius:999px;
  background:var(--k-ac);color:var(--k-oa);font:500 11px/1 ${MONO};letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:clip}
.narrow .flag{left:18px}
.eyelet{position:absolute;top:9px;right:calc(var(--k-tr) + var(--k-tw) / 2 - 5px);inline-size:10px;block-size:10px;border-radius:50%;background:var(--k-ey);z-index:3;transform:scale(var(--e,1))}
.eyelet::after{content:"";position:absolute;left:3px;top:3px;inline-size:4px;block-size:4px;border-radius:50%;background:var(--k-pg)}
.hang{position:absolute;top:14px;right:calc(var(--k-tr) + var(--k-tw) / 2);inline-size:0;block-size:0;z-index:2;transform-origin:0 0;transform:rotate(calc(var(--a,4) * 1deg))}
.flick{position:absolute;left:0;top:0;inline-size:0;block-size:0;transform-origin:0 0}
.string{position:absolute;left:-.75px;top:0;inline-size:1.5px;block-size:28px;background:var(--k-st);transform-origin:top center;transform:scaleY(var(--s,1))}
.tdrop{position:absolute;top:20px;left:calc(var(--k-tw) / -2);inline-size:var(--k-tw);transform:translateY(calc((var(--s,1) - 1) * 36px))}
.tdrop.cl{clip-path:inset(0 0 calc((1 - var(--s,1)) * 100%) 0)}
.tag{position:relative;box-sizing:border-box;min-block-size:100px;padding:22px 10px 14px;background:var(--k-tg);color:var(--k-it);text-align:center;
  clip-path:polygon(18px 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%,0 18px)}
.tag::before{content:"";position:absolute;left:50%;top:6px;inline-size:8px;block-size:8px;margin-left:-4px;border-radius:50%;background:var(--k-cd)}
.price{display:block;margin:0;font:400 32px/1.05 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-it);overflow-wrap:anywhere}
.price.fit{white-space:nowrap;overflow-wrap:normal}
.unit{display:block;margin:5px 0 0;font:500 12px/1.35 ${MONO};letter-spacing:.04em;color:var(--k-it);overflow-wrap:anywhere}
.ctop{display:flow-root}
.tsp{float:right;inline-size:0;block-size:0}
.pname{margin:0;font:400 clamp(28px,2.6cqi,40px)/1.05 ${DISPLAY};letter-spacing:-.005em;color:var(--k-ik);overflow-wrap:anywhere}
.n4 .pname{font-size:clamp(24px,2.1cqi,32px)}
.narrow .pname{font-size:30px}
.blurb{margin:10px 0 0;font:400 16px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}

.slot{position:absolute;left:16px;right:16px;bottom:12px;block-size:8px;border-radius:4px;background:var(--k-ik)}
.slot::after{content:"";position:absolute;left:4px;right:4px;bottom:2px;block-size:2px;border-radius:1px;background:var(--k-rc);opacity:.85}
.lip{position:absolute;left:14px;right:14px;bottom:9px;block-size:4px;border-radius:2px;background:var(--k-cd);box-shadow:0 -1px 0 rgb(0 0 0 / .18)}

.feed{position:relative;z-index:1;align-self:start;min-inline-size:0;margin:-${TUCK}px 12px 0;overflow:hidden}
.feed::after{content:"";position:absolute;left:${FEED_PAD}px;right:${FEED_PAD}px;top:${TUCK}px;block-size:14px;background:linear-gradient(rgb(0 0 0 / .13),rgb(0 0 0 / 0));opacity:var(--sh,1);pointer-events:none}
.rcpt{position:relative;padding:0 ${FEED_PAD}px;transform-origin:50% 0;transform:translateY(calc((var(--q,1) - 1) * 12px)) rotate(calc((1 - var(--q,1)) * -.8deg))}
.rcpt.cut{clip-path:var(--zz)}
.rbody{position:relative;padding:${TUCK + 14}px 16px 14px;background:var(--k-rc);color:var(--k-ir)}
.rbody.cut2{padding-bottom:0}
.narrow .rbody{padding-inline:14px}
.zz{-webkit-mask:${ZIGZAG};mask:${ZIGZAG}}
.rtail{block-size:10px;background:var(--k-rc)}
.rhead{display:flex;align-items:center;gap:12px;margin:0 0 4px}
.rdash{flex:1 1 0;min-inline-size:12px;block-size:1px;background:repeating-linear-gradient(90deg,var(--k-l2) 0 3px,#0000 3px 6px)}
.ilabel{flex:0 1 auto;min-inline-size:0;max-inline-size:72%;margin:0;font:500 11px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mr);overflow-wrap:anywhere;text-align:center}
.items{list-style:none;margin:0;padding:0}
.it{position:relative;margin:0;padding:0 0 1px}
.hi{position:absolute;left:-8px;right:-8px;top:0;bottom:1px;border-radius:6px;background:var(--k-ih);transform:scaleX(0);transform-origin:left center;transition:transform .32s cubic-bezier(.2,.8,.2,1)}
.open > .hi{transform:none}
.row{position:relative;display:flex;align-items:flex-start;gap:10px;inline-size:100%;box-sizing:border-box;margin:0;padding:calc(7px * var(--k-d)) 0;border:0;background:none;
  font:400 15.5px/1.45 ${BODY};color:var(--k-ir);text-align:left;-webkit-tap-highlight-color:transparent}
button.row{cursor:pointer}
.num{flex:none;inline-size:22px;margin-top:3px;font:500 11px/1.4 ${MONO};letter-spacing:.04em;font-variant-numeric:tabular-nums;color:var(--k-mr)}
.box{position:relative;flex:none;inline-size:10px;block-size:10px;margin-top:6px;box-sizing:border-box;border:1.5px solid var(--k-l2);border-radius:2px}
.fill{position:absolute;inset:-1.5px;border-radius:2px;background:var(--k-nd);transform:scale(0)}
.new .fill{transform:scale(var(--f,1))}
.nm{flex:1 1 auto;min-inline-size:0;overflow-wrap:anywhere}
.new .nm{font-weight:500}
.open .nm{color:var(--k-ii)}
.plus{flex:none;inline-size:18px;block-size:18px;margin-top:2px;color:var(--k-ir);transition:transform .32s cubic-bezier(.2,.8,.2,1)}
.open .plus{transform:rotate(45deg);color:var(--k-ii)}
.dw{position:relative;display:grid;grid-template-rows:0fr;transition:grid-template-rows .32s cubic-bezier(.2,.8,.2,1)}
.open > .dw{grid-template-rows:1fr}
.dc{min-block-size:0;overflow:hidden}
.dc.shut{clip-path:inset(50%)}
.detail{margin:0;padding:0 0 calc(10px * var(--k-d)) 52px;font:400 14.5px/1.5 ${BODY};color:var(--k-mi);overflow-wrap:anywhere}
.dash{display:block;block-size:1px;background:repeating-linear-gradient(90deg,var(--k-ln) 0 2px,#0000 2px 6px)}
.sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}

.tapew{position:relative;margin:14px -16px 0;transform:rotate(-.6deg)}
.narrow .tapew{margin-inline:-14px}
.tapein{position:relative;display:flex;align-items:center;gap:12px;min-block-size:30px;box-sizing:border-box;padding:6px 14px;background:var(--k-tp);transform-origin:right center}
.tapein::before,.tapein::after{content:"";position:absolute;top:0;bottom:0;inline-size:6px}
.tapein::before{right:100%;background:conic-gradient(from 56.31deg at 0 50%,var(--k-tp) 0 67.38deg,#0000 0) 0 50%/6px 8px repeat-y}
.tapein::after{left:100%;background:conic-gradient(from 236.31deg at 100% 50%,var(--k-tp) 0 67.38deg,#0000 0) 0 50%/6px 8px repeat-y}
.tt{flex:1 1 auto;min-inline-size:0;font:500 12px/1.3 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-ip);overflow-wrap:anywhere}
.tp{flex:0 1 auto;min-inline-size:0;font:500 13px/1.3 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-ip);text-align:right;overflow-wrap:anywhere}

.perf{position:relative;block-size:8px;margin:16px -16px 0}
.narrow .perf{margin-inline:-14px}
.perf::before{content:"";position:absolute;left:12px;right:12px;top:0;bottom:0;background:radial-gradient(circle,var(--k-l2) 0 1.6px,#0000 2.2px) 0 50%/8px 8px repeat-x}
.notch{position:absolute;top:50%;z-index:2;inline-size:12px;block-size:12px;margin-top:-6px;border-radius:50%;background:var(--k-pg)}
.notch.l{left:-6px}
.notch.r{right:-6px}
.stub{position:relative;padding:10px 14px ${10 + TOOTH_H}px;background:var(--k-rc);transform-origin:0 0;transition:transform .2s ${EASE}}
.cta{display:flex;align-items:center;justify-content:center;gap:10px;inline-size:100%;box-sizing:border-box;min-block-size:44px;padding:10px 18px;border-radius:999px;
  border:1.5px solid var(--k-ir);background:transparent;color:var(--k-ir);font:600 15px/1.25 ${BODY};text-decoration:none;text-align:center;transition:transform .12s ${EASE}}
.cta.solid{border-color:var(--k-ac);background:var(--k-ac);color:var(--k-oa)}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s ${EASE}}
a.cta:active{transform:scale(.98)}
@media (hover:hover){.chapter:not(.still) .stub:hover,.chapter:not(.still) .stub:focus-within{transform:rotate(2deg)}
  .chapter:not(.still) .stub:hover .cta svg,.chapter:not(.still) .stub:focus-within .cta svg{transform:translateX(3px)}}
.bt{overflow-wrap:anywhere}
.stash{position:relative;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%)}
.stash p{margin:0;inline-size:0;block-size:0;overflow:hidden;white-space:nowrap;font-size:0;line-height:0}

.add{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;margin-top:calc(80px * var(--k-d))}
.ahead{grid-column:1 / span 4;min-inline-size:0;padding-right:16px}
.alist{grid-column:5 / span 8;list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);column-gap:40px;align-content:start}
.alist.cols{grid-template-columns:repeat(2,minmax(0,1fr))}
.alabel{margin:0;font:400 clamp(26px,2.4cqi,36px)/1.1 ${DISPLAY};color:var(--k-op);overflow-wrap:anywhere}
.anote{margin:10px 0 0;font:400 15.5px/1.5 ${BODY};color:var(--k-mo);overflow-wrap:anywhere}
.arow{display:flex;flex-wrap:wrap;align-items:flex-start;gap:8px 12px;margin:0;padding:16px 0;border-top:1px solid var(--k-lo);min-inline-size:0;transform:translateX(calc((var(--a,1) - 1) * 12px))}
.pc{flex:none;inline-size:16px;block-size:16px;margin-top:3px;color:var(--k-op)}
.pc circle{stroke-dasharray:44;stroke-dashoffset:calc((1 - var(--a,1)) * 44px)}
.atext{flex:1 1 180px;min-inline-size:0}
.aname{display:block;margin:0;font:500 16.5px/1.4 ${BODY};color:var(--k-op);overflow-wrap:anywhere}
.anote2{display:block;margin:2px 0 0;font:400 14px/1.45 ${BODY};color:var(--k-mo);overflow-wrap:anywhere}
.mtag{position:relative;flex:none;display:flex;align-items:center;box-sizing:border-box;block-size:28px;max-inline-size:100%;padding:0 12px 0 20px;background:var(--k-tg);transform-origin:10px 50%;
  clip-path:polygon(10px 0,100% 0,100% 100%,10px 100%,0 50%);transform:translateX(calc((1 - var(--m,1)) * 10px)) rotate(calc(var(--ma,0) * 1deg))}
.mtag::before{content:"";position:absolute;left:8px;top:50%;inline-size:4px;block-size:4px;margin-top:-2px;border-radius:50%;background:var(--k-pg)}
.mprice{font:500 13px/1 ${MONO};color:var(--k-it);white-space:nowrap;overflow:hidden;text-overflow:clip}
.narrow .add{display:block}
.narrow .alist{margin-top:24px}
.narrow .mtag{margin-left:28px}

.foot{margin-top:calc(72px * var(--k-d))}
.fline{block-size:1px;background:var(--k-lo);transform-origin:left center;transform:scaleX(var(--f,1))}
.frow{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px 40px;padding-top:32px}
.fnote{flex:1 1 360px;max-inline-size:680px;margin:0;font:400 clamp(20px,1.8cqi,28px)/1.3 ${DISPLAY};color:var(--k-op);overflow-wrap:anywhere}
.fcta{display:inline-flex;align-items:center;justify-content:center;gap:10px;box-sizing:border-box;min-block-size:52px;padding:12px 28px;border-radius:999px;
  background:var(--k-ac);color:var(--k-oa);font:600 15px/1.25 ${BODY};text-decoration:none;text-align:center}
.fcta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .24s ${EASE}}
a.fcta:hover svg,a.fcta:focus-visible svg{transform:translateX(3px)}
.narrow .frow{flex-direction:column;align-items:stretch}
.narrow .fcta{inline-size:100%}

.pend .hx,.pend .fx,.pendl .hx,.pendl .fx{opacity:0}
.pack.pendl .rcpt{clip-path:inset(0 0 100% 0)}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
@media print{
  .cord,.hook,.string,.eyelet,.tdrop,.rcpt,.arow,.mtag,.fline,.flick{transform:none!important;clip-path:none!important}
  .slip{transform:rotate(calc(var(--t,0) * 1deg))!important;clip-path:none!important}
  .hang{transform:rotate(4deg)!important}
  .new .fill{transform:none!important}
  .pc circle{stroke-dashoffset:0!important}
  .hx,.fx{opacity:1!important}
}
`;
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLUS = '<svg class="plus" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 3.5v11M3.5 9h11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const PC = '<svg class="pc" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 5v6M5 8h6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const filled = (value) => String(value ?? "").trim().length > 0;
const norm = (value) => String(value ?? "").trim().replace(/\s+/g, " ").replace(/[.。]+$/, "").toLowerCase();
const smooth = (t) => t * t * (3 - 2 * t);
const inOut = (t) => t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
const damped = (x, amp, k) => x >= 1 ? 0 : amp * Math.exp(-k * x) * Math.cos(4 * Math.PI * x);
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const follow = !still && !lite;
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 20, 0, 28);
  const markNew = motion.markNew !== false;
  const tapeOn = motion.tape !== false;
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < NARROW;
  const hoverable = !narrow && !still && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = { keys: /* @__PURE__ */ new Set(), forced: null };
    if (holder) played.set(holder, memo);
  }
  const id = `ht${++uid}`;
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite]]) chapter.classList.toggle(cls, on);
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.style.setProperty("--k-d", String(density));
  chapter.style.setProperty("--k-r", `${radius}px`);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const headParts = [];
  if (filled(config.eyebrow)) {
    const el = ctx.text("p", "eyebrow hx", "eyebrow");
    head.append(el);
    headParts.push(el);
  }
  const heading = ctx.mark(make("h2", "heading hx"), "heading");
  heading.id = `${id}-h`;
  const raw = String(config.heading ?? "");
  const parts = raw.split(/\*([^*]+)\*/);
  if (parts.length > 1) parts.forEach((part, i) => {
    if (!part) return;
    if (i % 2) heading.append(make("em", "", part));
    else heading.append(document.createTextNode(part));
  });
  else heading.textContent = raw;
  head.append(heading);
  headParts.push(heading);
  if (filled(config.intro)) {
    const el = ctx.text("p", "intro hx", "intro");
    head.append(el);
    headParts.push(el);
  }
  wrap.append(head);
  const incItems = (Array.isArray(config.included) ? config.included : []).slice(0, MAX_INCLUDED).filter((item2) => filled(item2?.name));
  let inc = null;
  const slips = [];
  if (incItems.length) {
    inc = make("div", "inc");
    inc.dataset.actBlock = "included";
    if (filled(config.includedLabel)) {
      inc.ilab = ctx.text("p", "ilab", "includedLabel");
      inc.append(inc.ilab);
    }
    inc.line = make("div", "line");
    inc.cord = hidden(make("span", "cord"));
    const ul = make("ul", "slips");
    ul.style.setProperty("--k-n", String(incItems.length));
    (config.included || []).slice(0, MAX_INCLUDED).forEach((item2, k) => {
      if (!filled(item2?.name)) return;
      const li = make("li", "slipw");
      const hook = hidden(make("span", "hook"));
      const slip = make("div", "slip");
      const tilt = narrow ? 0 : TILT[slips.length % TILT.length];
      slip.style.setProperty("--t", String(tilt));
      slip.append(hidden(make("span", "hole")), ctx.text("p", "sname", `included.${k}.name`));
      li.append(hook, slip);
      ul.append(li);
      slips.push({ k, li, hook, slip, tilt });
    });
    inc.line.append(inc.cord, ul);
    inc.append(inc.line);
    wrap.append(inc);
  }
  const pk = make("div", "pk");
  pk.dataset.actBlock = "packages";
  const pkgs = make("div", "pkgs");
  const stash = hidden(make("div", "stash"));
  stash.inert = true;
  const pageLang = (() => {
    try {
      return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
    } catch {
      return "en";
    }
  })();
  const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
  const numFmt2 = new Intl.NumberFormat(pageLang, { minimumIntegerDigits: 2, useGrouping: false });
  const tapeOther = String(config.tape?.other ?? "").trim(), tapeOne = String(config.tape?.one ?? "").trim();
  const tapeText = (n2) => (plural.select(n2) === "one" && tapeOne || tapeOther || tapeOne).replace(/{n}/g, numFmt.format(n2));
  if (tapeOn) {
    for (const key of ["other", "one"]) if (filled(config.tape?.[key])) stash.append(ctx.text("p", "", `tape.${key}`));
  }
  const newWord = String(config.a11y?.new ?? "").trim();
  if (newWord) stash.append(ctx.text("p", "", "a11y.new"));
  const cards = [];
  const item = () => ({ shown: 1, from: 1 });
  let prevNames = null, labelMarked = false;
  for (let k = 0; k < PACKS; k++) {
    const p = config.packages?.[k] || {};
    const items = (Array.isArray(p.items) ? p.items : []).slice(0, MAX_ITEMS);
    const base = `packages.${k}`;
    if (!filled(p.name)) {
      for (const key of ["blurb", "price", "unit", "flag", "cta.text"]) if (filled(key === "cta.text" ? p.cta?.text : p[key])) stash.append(ctx.text("p", "", `${base}.${key}`));
      items.forEach((it, j) => {
        for (const key of ["name", "detail"]) if (filled(it?.[key])) stash.append(ctx.text("p", "", `${base}.items.${j}.${key}`));
      });
      continue;
    }
    const pack = make("article", "pack");
    pack.setAttribute("aria-labelledby", `${id}-p${k}`);
    const card = make("div", "card");
    const c = {
      k,
      pack,
      el: card,
      rows: [],
      hang: null,
      flick: null,
      tdrop: null,
      tag: null,
      price: null,
      flag: null,
      tape: null,
      tapein: null,
      cta: null,
      tagItem: item(),
      rItem: item(),
      L: 0,
      Lspan: 0,
      tapeOut: true,
      olTop: 0,
      tapeBottom: Infinity
    };
    const pop = filled(p.flag);
    card.classList.toggle("pop", pop);
    if (pop) {
      c.flag = ctx.text("span", "flag", `${base}.flag`);
      card.append(c.flag);
    }
    c.eyelet = hidden(make("span", "eyelet"));
    card.append(c.eyelet);
    const top = make("div", "ctop");
    if (filled(p.price)) {
      c.hang = make("div", "hang");
      c.flick = make("div", "flick");
      c.string = hidden(make("span", "string"));
      c.tdrop = make("div", "tdrop");
      c.tag = make("div", "tag");
      c.price = ctx.text("p", "price", `${base}.price`);
      c.tag.append(c.price);
      if (filled(p.unit)) c.tag.append(ctx.text("p", "unit", `${base}.unit`));
      c.tdrop.append(c.tag);
      c.flick.append(c.string, c.tdrop);
      c.hang.append(c.flick);
      card.append(c.hang);
      c.space = hidden(make("span", "tsp"));
      top.append(c.space);
    }
    const name = ctx.text("h3", "pname", `${base}.name`);
    name.id = `${id}-p${k}`;
    c.name = name;
    top.append(name);
    if (filled(p.blurb)) top.append(ctx.text("p", "blurb", `${base}.blurb`));
    c.slot = hidden(make("span", "slot"));
    card.append(top, c.slot, hidden(make("span", "lip")));
    pack.append(card);
    c.feed = make("div", "feed");
    c.rcpt = make("div", "rcpt");
    const body = make("div", "rbody");
    const rhead = make("div", "rhead");
    rhead.append(hidden(make("span", "rdash")));
    if (filled(config.itemsLabel)) {
      const lab = make("p", "ilabel", String(config.itemsLabel));
      if (!labelMarked) {
        ctx.mark(lab, "itemsLabel");
        labelMarked = true;
      } else {
        lab.dataset.fieldCopy = "itemsLabel";
        hidden(lab);
      }
      rhead.append(lab, hidden(make("span", "rdash")));
    }
    body.append(rhead);
    c.ol = make("ol", "items");
    const names = /* @__PURE__ */ new Set();
    items.forEach((it, j) => {
      if (!filled(it?.name)) return;
      const key = norm(it.name);
      names.add(key);
      const isNew = markNew && prevNames !== null && !prevNames.has(key);
      const li = make("li", "it");
      li.classList.toggle("new", isNew);
      const hasDetail = filled(it.detail);
      const row = make(hasDetail ? "button" : "div", "row");
      const box = hidden(make("span", "box"));
      const fill = make("i", "fill");
      box.append(fill);
      row.append(hidden(make("span", "num", numFmt2.format(c.rows.length + 1))), box, ctx.text("span", "nm", `${base}.items.${j}.name`));
      if (isNew && newWord) row.append(make("span", "sr-only", ` (${newWord})`));
      const r = { j, li, row, box, fill, isNew, open: false, dc: null, btn: null, bottom: 0 };
      if (hasDetail) {
        li.append(hidden(make("span", "hi")));
        row.type = "button";
        row.insertAdjacentHTML("beforeend", PLUS);
        const dw = make("div", "dw");
        const dc = make("div", "dc");
        dc.id = `${id}-d${k}-${j}`;
        row.setAttribute("aria-controls", dc.id);
        dc.append(ctx.text("p", "detail", `${base}.items.${j}.detail`));
        dw.append(dc);
        li.append(row, dw);
        r.dc = dc;
        r.btn = row;
        scope.listen(row, "click", () => setOpen(r, !r.open));
      } else li.append(row);
      li.append(hidden(make("span", "dash")));
      c.ol.append(li);
      c.rows.push(r);
    });
    prevNames = names;
    body.append(c.ol);
    if (tapeOn && (tapeText(c.rows.length).trim() || filled(p.price))) {
      c.tape = hidden(make("div", "tapew"));
      c.tapein = make("div", "tapein");
      c.tapein.append(make("span", "tt", tapeText(c.rows.length)));
      if (filled(p.price)) {
        const copy = hidden(make("span", "tp", String(p.price).trim()));
        copy.dataset.fieldCopy = `${base}.price`;
        c.tapein.append(copy);
      }
      c.tape.append(c.tapein);
      body.append(c.tape);
    }
    c.rcpt.append(body);
    if (filled(p.cta?.text)) {
      const perf = hidden(make("div", "perf"));
      perf.append(make("span", "notch l"), make("span", "notch r"));
      body.append(perf);
      body.classList.add("cut2");
      c.stub = make("div", "stub zz");
      const href = ctx.href(`${base}.cta.link`);
      c.cta = make(href ? "a" : "span", `cta${pop ? " solid" : ""}`);
      if (href) c.cta.href = href;
      c.cta.append(ctx.text("span", "bt", `${base}.cta.text`));
      c.cta.insertAdjacentHTML("beforeend", ARROW);
      c.stub.append(c.cta);
      c.rcpt.append(c.stub);
    } else c.rcpt.append(hidden(make("div", "rtail zz")));
    c.feed.append(c.rcpt);
    pack.append(c.feed, hidden(make("div", "pgap")));
    pkgs.append(pack);
    cards.push(c);
    if (hoverable) {
      scope.listen(pack, "pointerenter", (event) => {
        if (event.pointerType !== "touch") swing(c);
      });
      scope.listen(pack, "focusin", (event) => {
        if (!pack.contains(event.relatedTarget)) swing(c);
      });
    }
  }
  const n = cards.length;
  pkgs.classList.toggle("two", n === 2 && !narrow);
  pkgs.classList.toggle("one", n === 1 && !narrow);
  pkgs.classList.toggle("n4", n === 4);
  pk.append(pkgs);
  if (stash.childElementCount) pk.append(stash);
  wrap.append(pk);
  const addItems = (Array.isArray(config.addons) ? config.addons : []).slice(0, MAX_ADDONS);
  const rowsA = [];
  let add = null;
  if (addItems.some((it) => filled(it?.name))) {
    add = make("div", "add");
    add.dataset.actBlock = "addons";
    const ah = make("div", "ahead");
    if (filled(config.addonsLabel)) ah.append(ctx.text("h3", "alabel", "addonsLabel"));
    if (filled(config.addonsNote)) ah.append(ctx.text("p", "anote", "addonsNote"));
    const ul = make("ul", "alist");
    addItems.forEach((it, k) => {
      if (!filled(it?.name)) return;
      const li = make("li", "arow");
      li.insertAdjacentHTML("afterbegin", PC);
      const tx = make("div", "atext");
      tx.append(ctx.text("span", "aname", `addons.${k}.name`));
      if (filled(it.note)) tx.append(ctx.text("span", "anote2", `addons.${k}.note`));
      li.append(tx);
      const a = { k, li, mtag: null, item: item(), tr: null };
      if (filled(it.price)) {
        a.mtag = make("span", "mtag");
        a.mtag.append(ctx.text("span", "mprice", `addons.${k}.price`));
        li.append(a.mtag);
      }
      ul.append(li);
      rowsA.push(a);
    });
    ul.classList.toggle("cols", rowsA.length > 4 && !narrow);
    if (ah.childElementCount) add.append(ah);
    else ul.style.gridColumn = "1 / -1";
    add.append(ul);
    wrap.append(add);
  }
  const foot = make("footer", "foot");
  foot.dataset.actBlock = "foot";
  foot.line = hidden(make("div", "fline"));
  foot.append(foot.line);
  const frow = make("div", "frow");
  const footParts = [];
  if (filled(config.footnote)) {
    const el = ctx.text("p", "fnote fx", "footnote");
    frow.append(el);
    footParts.push(el);
  }
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    const el = make(href ? "a" : "span", "fcta fx");
    if (href) el.href = href;
    el.append(ctx.text("span", "bt", "cta.text"));
    el.insertAdjacentHTML("beforeend", ARROW);
    frow.append(el);
    footParts.push(el);
  }
  if (frow.childElementCount) foot.append(frow);
  wrap.append(foot);
  const running = /* @__PURE__ */ new Set();
  let lastFrame = performance.now(), stopAnimLoop = null;
  function animate(el, frames, duration, delay = 0, easing = EASE, extra = {}) {
    if (!el || typeof el.animate !== "function") return null;
    const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: "backwards", ...extra });
    running.add(anim);
    scope.animation(anim);
    const end = () => running.delete(anim);
    anim.finished.then(end, end);
    lastFrame = performance.now();
    if (!stopAnimLoop) stopAnimLoop = scope.loop(() => {
      lastFrame = performance.now();
      if (!running.size) {
        stopAnimLoop?.();
        stopAnimLoop = null;
      }
    });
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
  }
  const rise = (el, at2, px = RISE_PX, ms = RISE_MS) => animate(el, [{ opacity: 0, transform: `translateY(${px}px)` }, { opacity: 1, offset: 0.4 }, { transform: "none" }], ms, at2, EASE);
  function playHead(instant) {
    if (instant || still) return;
    headParts.forEach((el, i) => lite ? rise(el, 0, 10, LITE_MS) : rise(el, i * HEAD_STEP));
  }
  function playFoot(instant, order) {
    if (instant || still) return;
    footParts.forEach((el, i) => rise(el, order * 140 + 200 + i * 120, lite ? 10 : RISE_PX, lite ? LITE_MS : RISE_MS));
  }
  function playLite(c, at2) {
    animate(c.rcpt, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], LITE_MS, at2, "ease-out");
  }
  let hoverAnims = [];
  function swing(c) {
    if (still || c.tagItem.shown < 0.75) return;
    for (const anim of hoverAnims) anim.cancel();
    hoverAnims = [];
    if (c.flick) hoverAnims.push(animate(c.flick, [{ transform: "none" }, { transform: "rotate(-7deg)", offset: 0.35 }, { transform: "rotate(1.5deg)", offset: 0.7 }, { transform: "none" }], HOVER_MS, 0, "ease-in-out"));
    c.rows.filter((r) => r.isNew).forEach((r, i) => hoverAnims.push(animate(r.box, [{ transform: "none" }, { transform: "scale(1.35)", offset: 0.45 }, { transform: "none" }], JUMP_MS, i * JUMP_STEP, "ease-in-out")));
    hoverAnims = hoverAnims.filter(Boolean);
  }
  const press = (c) => animate(c.tapein, [{ transform: "none" }, { transform: "scaleY(.92)", offset: 0.5 }, { transform: "none" }], PRESS_MS, 0, "ease-in-out");
  function setOpen(r, on, instant = false) {
    if (!r.btn) return;
    r.open = on;
    r.btn.setAttribute("aria-expanded", String(on));
    r.li.classList.toggle("open", on);
    if (on) r.dc.classList.remove("shut");
    else if (still || instant) r.dc.classList.add("shut");
    else scope.later(() => {
      if (!r.open) r.dc.classList.add("shut");
    }, 340);
  }
  const allRows = () => cards.flatMap((c) => c.rows);
  function resetDetails() {
    for (const r of allRows()) if (r.btn) setOpen(r, still, true);
  }
  resetDetails();
  const pendClass = lite ? "pendl" : "pend";
  const entries = [{ key: "head", el: head, show: 0.2, play: (instant) => playHead(instant) }];
  if (lite) for (const c of cards) entries.push({ key: `c${c.k}`, el: c.el, pendEl: c.pack, show: 0.25, play: (instant, order) => {
    if (!instant) playLite(c, order * 140);
  } });
  entries.push({ key: "foot", el: foot, show: 0.2, play: (instant, order) => playFoot(instant, order) });
  for (const entry of entries) {
    entry.state = memo.keys.has(entry.key) ? "done" : "idle";
    entry.top = 0;
    entry.h = 0;
  }
  function begin(entry, instant, order = 0) {
    entry.state = "done";
    memo.keys.add(entry.key);
    (entry.pendEl || entry.el).classList.remove(pendClass);
    entry.play(instant, order);
  }
  function prime() {
    if (still) {
      for (const entry of entries) {
        entry.state = "done";
        memo.keys.add(entry.key);
      }
      return;
    }
    const y = window.scrollY;
    let order = 0;
    for (const entry of entries) {
      if (entry.state === "done") continue;
      const top = entry.top - y;
      if (top >= vh) {
        entry.state = "pending";
        (entry.pendEl || entry.el).classList.add(pendClass);
      } else if (top + entry.h > 0) begin(entry, false, order++);
      else {
        entry.state = "done";
        memo.keys.add(entry.key);
      }
    }
  }
  function triggers(y, instant) {
    let order = 0;
    for (const entry of entries) {
      if (entry.state !== "pending") continue;
      const top = entry.top - y;
      if (top + entry.h <= 0) begin(entry, true);
      else if (vh - top >= entry.show * Math.min(entry.h, vh)) begin(entry, instant, order++);
    }
  }
  let cols = 1;
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function zigzag(width) {
    const b = "var(--b,99999px)", v = `calc(var(--b,99999px) - ${TOOTH_H}px)`;
    const pts = ["0 -24px", `${width}px -24px`, `${width}px ${v}`];
    const right = width - FEED_PAD, left = FEED_PAD;
    const teeth = Math.floor((right - left) / TOOTH + 1e-3);
    pts.push(`${right}px ${v}`);
    for (let m = teeth; m >= 1; m--) pts.push(`${(left + m * TOOTH).toFixed(1)}px ${v}`, `${(left + m * TOOTH - TOOTH / 2).toFixed(1)}px ${b}`);
    pts.push(`${left}px ${v}`, `0 ${v}`);
    return `polygon(${pts.join(",")})`;
  }
  function layout() {
    const w = pkgs.clientWidth || wrap.clientWidth;
    cols = narrow ? 1 : Math.max(1, n);
    while (cols > 1 && (w - (cols - 1) * 24) / cols < MIN_CARD) cols = cols === 4 ? 2 : cols - 1;
    pkgs.style.setProperty("--k-c", String(cols));
    const cardW = (w - (cols - 1) * 24) / cols;
    let tw = narrow ? 120 : n === 4 || cardW < 300 ? 128 : 156;
    const tr = narrow ? 12 : 14;
    const maxSize = narrow || tw < 156 ? 26 : 32, minSize = 20;
    pkgs.style.setProperty("--k-tw", `${tw}px`);
    pkgs.style.setProperty("--k-tr", `${tr}px`);
    const priced = cards.filter((c) => c.price);
    for (const c of priced) {
      c.price.style.fontSize = `${maxSize}px`;
      c.price.classList.add("fit");
    }
    const need = Math.max(0, ...priced.map((c) => c.price.scrollWidth)) + 24;
    const cap = narrow ? Math.min(150, cardW * 0.42) : Math.min(n === 4 || cardW < 300 ? 140 : 168, cardW * 0.44);
    if (need > tw) {
      tw = Math.round(Math.max(tw, Math.min(need, cap)));
      pkgs.style.setProperty("--k-tw", `${tw}px`);
    }
    for (const c of priced) {
      let size = maxSize;
      while (size > minSize && c.price.scrollWidth > c.price.clientWidth + 0.5) {
        size -= 1;
        c.price.style.fontSize = `${size}px`;
      }
      c.price.classList.remove("fit");
    }
    for (const c of priced) {
      const padR = parseFloat(getComputedStyle(c.el).paddingRight) || 0;
      c.space.style.inlineSize = `${Math.max(0, tr + tw - padR + 12)}px`;
      c.space.style.blockSize = `${Math.max(0, c.tag.offsetHeight - 2)}px`;
    }
    const probe = make("span");
    probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap";
    let scale = 1;
    for (const c of cards) {
      c.name.style.fontSize = "";
      const words = c.name.textContent.split(/\s+/).filter(Boolean);
      if (!words.length) continue;
      c.name.append(probe);
      let widest = 0;
      for (const word of words) {
        probe.textContent = word;
        widest = Math.max(widest, probe.getBoundingClientRect().width);
      }
      probe.remove();
      const cs = getComputedStyle(c.el);
      const avail = c.el.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - (c.space ? c.space.getBoundingClientRect().width : 0) - 4;
      if (widest > avail && avail > 0) scale = Math.min(scale, avail / widest);
    }
    if (scale < 1) for (const c of cards) {
      const base = parseFloat(getComputedStyle(c.name).fontSize) || 40;
      c.name.style.fontSize = `${Math.max(22, Math.floor(base * scale))}px`;
    }
    if (follow) for (const c of cards) c.rcpt.style.setProperty("--zz", zigzag(c.rcpt.clientWidth));
  }
  let vh = window.innerHeight || 1, maxY = 0, cordTr = null, footTr = null;
  const cordItem = item(), footItem = item();
  const track = (start, span) => {
    span = Math.max(1, span);
    let s0 = start, s1 = start + span;
    if (s1 > maxY) {
      s1 = maxY;
      s0 = Math.min(start, s1 - Math.max(48, span * 0.35));
    }
    return { s0, len: Math.max(1, s1 - s0) };
  };
  const at = (tr, y) => !tr || maxY <= 0 ? 1 : clamp((y - tr.s0) / tr.len);
  function measure(full = false) {
    const y = window.scrollY;
    vh = window.innerHeight || 1;
    maxY = maxScroll();
    const top = (el) => el.getBoundingClientRect().top + y;
    for (const entry of entries) {
      entry.top = top(entry.el);
      entry.h = entry.el.offsetHeight;
    }
    if (!follow) return;
    if (inc) cordTr = track(top(inc.line) - 0.95 * vh, (narrow ? 0.5 : 0.35) * vh);
    cards.forEach((c, i) => {
      const col = narrow ? 0 : i % cols, span = 0.4 * vh;
      c.tagTr = track(top(c.el) - 0.95 * vh + 0.06 * col * span, span);
      c.L = c.rcpt.offsetHeight;
      if (full || !c.Lspan) c.Lspan = c.L;
      c.rTr = track(top(c.slot) - 0.9 * vh + 0.03 * vh * col, 0.6 * c.Lspan + 0.1 * vh);
      c.olTop = c.ol.offsetTop;
      for (const r of c.rows) {
        r.top = r.li.offsetTop;
        r.bottom = r.top + r.li.offsetHeight;
      }
      c.tapeBottom = c.tape ? c.tape.offsetTop + c.tape.offsetHeight + 2 : Infinity;
    });
    for (const a of rowsA) a.tr = track(top(a.li) - 0.95 * vh, 0.25 * vh);
    footTr = track(top(foot) - 0.95 * vh, 0.3 * vh);
  }
  const write = (el, name, value) => {
    const cache = el.__ht || (el.__ht = {});
    if (cache[name] !== void 0 && Math.abs(cache[name] - value) < 1e-3 && !(value === 1 && cache[name] !== 1) && !(value === 0 && cache[name] !== 0)) return;
    cache[name] = value;
    el.style.setProperty(name, String(Math.round(value * 1e4) / 1e4));
  };
  const writePx = (el, name, value) => {
    const cache = el.__ht || (el.__ht = {});
    if (cache[name] !== void 0 && Math.abs(cache[name] - value) < 0.05) return;
    cache[name] = value;
    el.style.setProperty(name, `${value.toFixed(1)}px`);
  };
  const toggle = (el, cls, on) => {
    if (el.classList.contains(cls) !== on) el.classList.toggle(cls, on);
  };
  function applyCord(g) {
    write(inc.cord, "--s", clamp(g / 0.6));
    const N = slips.length;
    slips.forEach((s, i) => {
      const p = 0.6 * (i + 0.5) / N;
      const u = clamp((g - p) / 0.08), x = clamp((g - p - 0.04) / 0.4);
      write(s.li, "--u", u);
      write(s.li, "--w", damped(x, narrow ? 5 : 9, 4));
      toggle(s.slip, "cl", u < 1);
    });
  }
  function applyTag(c, v, swingK) {
    write(c.eyelet, "--e", v >= 0.08 ? 1 : v <= 0.05 ? 1.15 * v / 0.05 : 1.15 - 0.15 * (v - 0.05) / 0.03);
    if (!c.hang) return;
    const s = clamp((v - 0.04) / 0.18);
    let a = v < 0.22 ? 4 + 14 * smooth(clamp((v - 0.1) / 0.12)) : 4 + damped(clamp((v - 0.22) / 0.53), 14, 4.5);
    if (swingK) a = a * (1 - swingK) - 3 * swingK;
    write(c.hang, "--s", s);
    write(c.hang, "--a", a);
    toggle(c.tdrop, "cl", s < 1);
  }
  function applyReceipt(c, q, live) {
    const out = q * c.L;
    write(c.rcpt, "--q", q);
    if (q < 1) writePx(c.rcpt, "--b", out);
    toggle(c.rcpt, "cut", q < 1);
    write(c.feed, "--sh", clamp((out - TUCK) / 24));
    if (markNew) {
      for (const r of c.rows) if (r.isNew) write(r.fill, "--f", clamp((out - r.bottom) / 24));
    }
    for (const r of c.rows) {
      const hide = q < 1 && out < r.top + 0.4 * (r.bottom - r.top);
      if (hide !== Boolean(r.hid)) {
        r.hid = hide;
        r.li.style.opacity = hide ? "0" : "";
      }
    }
    const tapeOut = out >= c.tapeBottom;
    if (tapeOut && !c.tapeOut && live && c.tapein) press(c);
    c.tapeOut = tapeOut;
  }
  function applyAdd(a, v) {
    write(a.li, "--a", v);
    if (!a.mtag) return;
    const x = clamp((v - 0.2) / 0.8);
    write(a.mtag, "--m", x);
    write(a.mtag, "--ma", damped(x, 8, 4));
  }
  const second = () => cards[1] || cards[0];
  function packingFor(i) {
    const s = cards.indexOf(second());
    const c = cards[i];
    if (i < s) return { c: 1, q: 1 };
    if (i === s) {
      const r = c.rows[3] || c.rows[c.rows.length - 1];
      return { c: 0.25, q: c.L ? clamp((r.bottom + 10) / c.L) : 1 };
    }
    if (i === s + 1) return { c: 1, q: c.L ? clamp((c.olTop + 6) / c.L) : 1 };
    return { c: 1, q: 0 };
  }
  let forced = null, intro = null, blend = null, framePending = false, loopOff = null, lastPaintY = window.scrollY, lastPaintAt = performance.now();
  const timed = /* @__PURE__ */ new Map();
  const stageOf = (t, from, width, ease = inOut) => ease(clamp((t - from) / width));
  function shown(it, target, now, from, width, ease) {
    let v = target;
    if (intro) v = target * stageOf((now - intro.t0) / INTRO_MS, from, width, ease);
    else if (blend) v = it.from + (target - it.from) * inOut(clamp((now - blend.t0) / BLEND_MS));
    it.shown = v;
    return v;
  }
  function paint(now = performance.now()) {
    if (!follow) return;
    const y = window.scrollY;
    lastPaintY = y;
    lastPaintAt = now;
    if (forced && Math.abs(y - forced.y) > UNFREEZE * vh) release(now);
    if (intro && now - intro.t0 >= INTRO_MS) intro = null;
    if (blend && now - blend.t0 >= BLEND_MS) blend = null;
    const kind = forced ? forced.kind : null;
    const live = !forced && !blend;
    if (inc) applyCord(shown(cordItem, kind ? 1 : at(cordTr, y), now, 0, 0.55));
    const swingCard = kind === "swing" || blend?.swing ? second() : null;
    const swingK = kind === "swing" ? 1 : blend?.swing ? 1 - inOut(clamp((now - blend.t0) / BLEND_MS)) : 0;
    cards.forEach((c, i) => {
      let tc = kind ? 1 : at(c.tagTr, y), tq = kind ? 1 : at(c.rTr, y);
      if (kind === "packing") ({ c: tc, q: tq } = packingFor(i));
      let vc = shown(c.tagItem, tc, now, 0.04, 0.96, (t) => t);
      const t0 = timed.get(c);
      if (t0 !== void 0) {
        const t = (now - t0) / RESWING_MS;
        if (t >= 1) timed.delete(c);
        else vc = clamp(t);
      }
      applyTag(c, vc, c === swingCard ? swingK : 0);
      applyReceipt(c, shown(c.rItem, tq, now, 0.22, 0.78), live || Boolean(intro));
    });
    for (const a of rowsA) applyAdd(a, shown(a.item, kind ? 1 : at(a.tr, y), now, 0.42, 0.58));
    write(foot.line, "--f", shown(footItem, kind ? 1 : at(footTr, y), now, 0.45, 0.55));
  }
  const busyClock = () => intro || blend || timed.size;
  function ensureLoop() {
    if (loopOff || !follow) return;
    loopOff = scope.loop((time) => {
      paint();
      if (!busyClock()) {
        loopOff?.();
        loopOff = null;
      }
    });
  }
  function request() {
    if (!follow || framePending || loopOff) return;
    framePending = true;
    scope.frame(() => {
      framePending = false;
      paint();
    });
  }
  function release(now) {
    const wasSwing = forced?.kind === "swing";
    forced = null;
    memo.forced = null;
    for (const it of [cordItem, footItem, ...cards.flatMap((c) => [c.tagItem, c.rItem]), ...rowsA.map((a) => a.item)]) it.from = it.shown;
    blend = { t0: now, swing: wasSwing };
    ensureLoop();
  }
  function force(kind, y) {
    if (!follow) return;
    intro = null;
    blend = null;
    timed.clear();
    forced = { kind, y };
    memo.forced = { kind, y };
    if (Math.abs(window.scrollY - y) <= UNFREEZE * vh) paint();
  }
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * vh;
    prevY = eventY = y;
    lastEventAt = performance.now();
    if (!still) {
      triggers(y, jump);
      if (jump) finishAll();
    }
    request();
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
      prevY = eventY = y;
      if (!still) {
        triggers(y, true);
        finishAll();
      }
      request();
    } else if (follow && Math.abs(y - lastPaintY) > 0.5 && now - lastPaintAt > POLL) request();
    if (running.size && now - lastFrame > STALL) finishAll();
    if (busyClock() && now - lastPaintAt > STALL) {
      intro = null;
      blend = null;
      timed.clear();
      paint(now);
    }
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  const relayout = (full = true) => {
    const y = window.scrollY;
    if (full) layout();
    measure(full);
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    if (!still) triggers(window.scrollY, false);
    paint();
  };
  const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < NARROW;
  let lastW = -1, lastH = -1, lastDoc = -1;
  scope.listen(window, "resize", () => {
    if (narrowNow() !== narrow) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout(true);
  });
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      const w = chapter.clientWidth, h = chapter.offsetHeight, d = document.documentElement.scrollHeight;
      if (w === lastW && h === lastH && d === lastDoc) return;
      const widthChanged = w !== lastW;
      lastW = w;
      lastH = h;
      lastDoc = d;
      if (widthChanged && narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout(widthChanged);
    });
    watch.observe(chapter);
    watch.observe(document.documentElement);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout(true);
  });
  lastW = chapter.clientWidth;
  lastH = chapter.offsetHeight;
  lastDoc = document.documentElement.scrollHeight;
  layout();
  measure(true);
  prime();
  if (follow) {
    const y0 = window.scrollY;
    if (memo.forced && Math.abs(y0 - memo.forced.y) <= UNFREEZE * vh) forced = { ...memo.forced };
    else if (!memo.keys.has("intro")) {
      memo.keys.add("intro");
      const any = inc && at(cordTr, y0) > 0 || cards.some((c) => at(c.tagTr, y0) > 0 || at(c.rTr, y0) > 0) || rowsA.some((a) => at(a.tr, y0) > 0) || at(footTr, y0) > 0;
      if (any) {
        intro = { t0: performance.now() };
        ensureLoop();
      }
    }
    paint();
  }
  const cardOf = (k) => cards.find((c) => c.k === k) || null;
  function posFor(key) {
    const vhNow = window.innerHeight;
    let y;
    if (key === "head") y = docTop(chapter);
    else if (key === "included") y = docTop(inc) - 0.22 * vhNow;
    else if (key === "packages") y = docTop(pk) - 0.1 * vhNow;
    else if (key === "packed") y = docTop(pk) - 0.06 * vhNow;
    else if (key === "packing" || key === "tag-swing") y = docTop(second().el) - 0.1 * vhNow;
    else if (key === "detail-open") {
      const c2 = second(), r = c2.rows[5] || c2.rows.find((x) => x.btn) || c2.rows[0];
      const t = c2.rcpt.style.transform;
      c2.rcpt.style.transform = "none";
      y = docTop(r.li) - 0.42 * vhNow;
      c2.rcpt.style.transform = t;
    } else if (key === "addons") y = docTop(add) - 0.3 * vhNow;
    else if (key === "foot") y = docTop(foot) - 0.5 * vhNow;
    else y = docTop(chapter);
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vhNow));
    return Math.min(maxScroll(), y);
  }
  function settle() {
    for (const entry of entries) if (entry.state === "pending") begin(entry, true);
    finishAll();
    for (const anim of hoverAnims) anim.cancel();
    hoverAnims = [];
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    if (act === "included" && !inc || act === "addons" && !add) return null;
    settle();
    resetDetails();
    if (key === "detail-open") {
      const r = second().rows[5]?.btn ? second().rows[5] : second().rows.find((x) => x.btn);
      if (r) setOpen(r, true, true);
    }
    if (key === "detail-open") measure(false);
    const y = posFor(key);
    force(key === "packing" ? "packing" : key === "tag-swing" && second().hang ? "swing" : "done", y);
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  const centre = (el) => Math.min(maxScroll(), Math.max(0, docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2));
  const reveal = (path) => {
    const key = String(path || "");
    let y = null;
    const pm = /^packages\.(\d+)\.(.*)$/.exec(key);
    const im = /^(included|addons)\.(\d+)\./.exec(key);
    if (pm && cardOf(Number(pm[1]))) {
      const c = cardOf(Number(pm[1])), rest = pm[2];
      settle();
      resetDetails();
      const rm = /^items\.(\d+)/.exec(rest);
      if (rm) {
        const r = c.rows.find((x) => x.j === Number(rm[1]));
        if (r?.btn) {
          setOpen(r, true, true);
          measure(false);
        } else if (r && !still) animate(r.box, [{ transform: "none" }, { transform: "scale(1.35)", offset: 0.45 }, { transform: "none" }], JUMP_MS, 0, "ease-in-out");
        y = centre(r ? r.li : c.el);
      } else if (/^cta\./.test(rest) && c.stub) y = centre(c.stub);
      else {
        y = Math.min(maxScroll(), Math.max(0, docTop(c.el) - 0.12 * window.innerHeight));
        if (rest === "flag" && c.flag && !still) animate(c.flag, [{ transform: "none" }, { transform: "scale(1.08)", offset: 0.4 }, { transform: "none" }], 360, 0, "ease-in-out");
      }
      force("done", y);
      if (/^(price|unit)$/.test(rest) && c.hang && follow) {
        timed.set(c, performance.now());
        ensureLoop();
      }
    } else if (/^tape\./.test(key) && cards[0]) {
      settle();
      resetDetails();
      y = centre(cards[0].tape || cards[0].el);
      force("done", y);
    } else if (im && im[1] === "included" && inc) {
      settle();
      resetDetails();
      y = locate("included");
      const s = slips.find((x) => x.k === Number(im[2]));
      if (s && !still) animate(s.slip, narrow ? [{ transform: "translateX(-6px)" }, { transform: "none" }] : [{ transform: `rotate(${s.tilt - 6}deg)` }, { transform: `rotate(${s.tilt}deg)` }], SLIP_MS, 0, SLIP_EASE);
    } else if (im && im[1] === "addons" && add) {
      settle();
      resetDetails();
      const a = rowsA.find((x) => x.k === Number(im[2]));
      y = a ? centre(a.li) : locate("addons");
      if (a) force("done", y);
      if (a?.mtag && !still) animate(a.mtag, [{ transform: "rotate(8deg)" }, { transform: "rotate(-3deg)", offset: 0.5 }, { transform: "none" }], 480, 0, "ease-in-out");
    } else if (/^(addonsLabel|addonsNote)$/.test(key) && add) y = locate("addons");
    else if (/^(includedLabel)$/.test(key) && inc) y = locate("included");
    else if (/^itemsLabel$/.test(key)) y = locate("packages");
    else if (/^(footnote|cta)(\.|$)/.test(key)) y = locate("foot");
    else y = locate("head");
    if (y !== null) {
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      if (forced) {
        forced.y = window.scrollY;
        memo.forced = { ...forced };
      }
      paint();
    }
  };
  return { reveal, refresh() {
    relayout(true);
  }, locate };
}
export {
  ACT_FOCUS,
  DEF,
  DEFAULT_ADDONS,
  DEFAULT_COUNTS,
  DEFAULT_INCLUDED,
  MAX_ADDONS,
  MAX_INCLUDED,
  MAX_ITEMS,
  MIN_ITEMS,
  PACKS,
  PREVIEW_POINTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  setup,
  timeline
};
