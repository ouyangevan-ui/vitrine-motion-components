import { clamp } from "./runtime/ease.js";
const CATS = 5, DURS = 3;
const MIN_SERVICES = 1, MAX_SERVICES = 12, DEFAULT_SERVICES = 8, SLOTS = 8;
const MIN_ADDONS = 1, MAX_ADDONS = 8, DEFAULT_ADDONS = 4;
const SPANS = [["head", 0, 0.43], ["cards", 0.43, 1.28], ["extras", 1.28, 1.67]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.35, cards: 0.45, extras: 0.6 };
const PREVIEW_POINTS = { cards: ["cards", 0.3], filtered: ["cards", 0.35], length: ["cards", 0.4], "card-hover": ["cards", 0.3], empty: ["cards", 0.35] };
const LEAD_MS = 220, TRAIL_AT = 90, TRAIL_MS = 260, OVER_PX = 2.5, POP_MS = 240;
const SHRINK_MS = 240, FLIP_AT = 120, FLIP_MS = 380, GROW_AT = 200, GROW_MS = 360, GROW_STEP = 35, GROW_SPREAD = 350, HEIGHT_MS = 320;
const CHAR_STEP = 22, CHAR_MS = 420, CARD_STEP = 30, SLIDE_MS = 260, SLIDE_OVER = 2;
const IN_STEP = 45, IN_MS = 300, IN_PX = 8, CARD_IN_STEP = 50, CARD_IN_SPREAD = 400, DRAW_AT = 150, DRAW_MS = 320, CHIP_STEP = 40, LITE_MS = 400, LITE_PX = 12;
const JUMP = 0.3, POLL = 150, STALL = 100;
const ROLL_IN = 0.45, ROLL_OUT = 0.35, COL_LAG = 0.03, TILT_IN = 40, TILT_OUT = 22, TILT_IN_N = 30, TILT_OUT_N = 14, ROLL_SCALE = 0.07;
const NARROW_TILT_EDGE_PX = 24;
const PAT_SHIFT = 0.18, PAT_TURN = 22, IMG_SHIFT = 0.06, IMG_ZOOM = 1.14;
const RISE_SPAN = 0.3, PILL_RISE = 26, PILL_LAG = 0.05, DG_SLIDE = 44, CHIP_RISE = 22, CHIP_LAG = 0.04, PLUS_TURN = 180, HEAD_SLIDE = 28, HEAD_RISE = 18, CHIP_LIT = 0.9;
const easeOut = (t) => 1 - (1 - t) * (1 - t) * (1 - t), smooth = (t) => t * t * (3 - 2 * t);
const SHOW_AT = { head: 0.2, cards: 0.15, extras: 0.2 };
const EASE = "cubic-bezier(.2,.7,.2,1)", SHRINK_EASE = "cubic-bezier(.5,0,.75,0)", FLIP_EASE = "cubic-bezier(.3,1.2,.45,1)", GROW_EASE = "cubic-bezier(.2,.75,.25,1)";
const CHAR_EASE = "cubic-bezier(.2,.85,.25,1.12)", ROW_EASE = "cubic-bezier(.2,.85,.25,1.08)";
const DEF = {
  paper: "#fbf3e8",
  ink: "#2a1f35",
  muted: "#66596f",
  card: "#fffaf3",
  cardDim: "#efe6d9",
  line: "#e6d9c7",
  line2: "#b9aab8",
  accent: "#c8431d",
  onAccent: "#fffaf3",
  tint: "#f6e7d6",
  tint2: "#f1d9c2",
  pillAll: "#f3d7c6",
  cat1: "#ffb48c",
  cat2: "#c9b8ff",
  cat3: "#a3e4cb",
  cat4: "#ffd873",
  cat5: "#ffa6c9",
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
const room = (bg, fg, min) => lift(bg, fg, min);
const liftAll = (colour, bgs, min) => {
  let c = colour;
  for (let i = 0; i < 3; i++) for (const bg of bgs) c = lift(c, bg, min);
  return c;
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
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2;
  const [a, bb, cc] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [a, bb, cc].map((v) => (v + m) * 255);
};
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, cd, cdd, ln, l2, acc, oa0, ti, ti2, pa, cats;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const light = luminance(pg) > 0.4;
    cd = mixRgb(WHITE, pg, light ? 0.5 : 0.06);
    cdd = mixRgb(tx, pg, 0.07);
    mu = mixRgb(tx, pg, 0.6);
    ln = mixRgb(tx, pg, 0.14);
    l2 = mixRgb(tx, pg, 0.34);
    acc = get("highlight");
    oa0 = best(acc, [tx, pg]);
    ti = mixRgb(acc, pg, 0.1);
    ti2 = mixRgb(acc, pg, 0.18);
    pa = mixRgb(tx, pg, 0.12);
    const P = light ? pg : cd;
    cats = [mixRgb(acc, P, 0.26), mixRgb(hueTurn(acc, 40), P, 0.3), mixRgb(hueTurn(acc, -40), P, 0.3), mixRgb(tx, P, 0.16), mixRgb(acc, P, 0.42)];
  } else {
    pg = get("paper");
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
    cd = get("card");
    cdd = get("cardDim");
    mu = get("muted");
    ln = get("line");
    l2 = get("line2");
    acc = get("accent");
    oa0 = get("onAccent");
    ti = get("tint");
    ti2 = get("tint2");
    pa = get("pillAll");
    cats = [1, 2, 3, 4, 5].map((n) => get(`cat${n}`));
  }
  cd = room(cd, tx, 7);
  cdd = room(cdd, tx, 7);
  ti = room(ti, tx, 7);
  ti2 = room(ti2, tx, 7);
  pa = room(pa, tx, 7);
  cats = cats.map((c) => room(c, tx, 7));
  mu = liftAll(mu, [pg, cd, cdd, ti], 4.5);
  const oa = best(acc, [oa0, tx, pg]);
  const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
  const ad = lift(acc, pg, 3);
  const bf = lift(best(tx, [pg, cd]), tx, 4.5);
  const hb = mixRgb(ac, tx, 0.2);
  const hf = lift(best(hb, [bf, tx]), hb, 4.5);
  const bands = cats.map((c) => mixRgb(c, cd, 0.78));
  const bandAll = mixRgb(pa, cd, 0.85);
  const pk = cats.map((c) => mixRgb(tx, c, 0.7));
  const out = { pg, tx, mu, cd, cdd, ln, l2, ac, oa, ad, bf, hb, hf, ti, ti2, pa, ba: bandAll, pa2: mixRgb(tx, pa, 0.7) };
  cats.forEach((c, i) => {
    out[`c${i + 1}`] = c;
    out[`b${i + 1}`] = bands[i];
    out[`p${i + 1}`] = pk[i];
  });
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, hexOf(v)]));
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(64px,8cqi,120px) * var(--k-d)) clamp(16px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--card)}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.wrap{max-inline-size:1240px;margin:0 auto;border:0 solid var(--card-dim);border-left-color:var(--line);border-right-color:var(--line2);border-bottom-color:var(--accent)}
.chapter .sr-only{left:-9999px;top:0}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.cnum::before{content:"0"}
.cnum::after{content:"·";margin-left:7px}
.head{border:0 solid var(--on-accent);border-left-color:var(--tint);border-right-color:var(--tint2);border-bottom-color:var(--pill-all)}
.top{display:flex;justify-content:space-between;align-items:flex-end;gap:24px 40px}
.hl{flex:0 1 56%;min-inline-size:0}
.hr{flex:0 1 min(380px,32%);min-inline-size:0}
.eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 12px;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.eyebrow::before{content:"";flex:none;inline-size:8px;block-size:8px;border-radius:50%;background:var(--k-ad)}
.heading{margin:0;font:400 clamp(34px,3.8cqi,56px)/1.05 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:0;font:400 16px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.ctl{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:18px 40px;margin-top:calc(40px * var(--k-d));
  border:0 solid var(--cat1);border-left-color:var(--cat2);border-right-color:var(--cat3);border-bottom-color:var(--cat4)}
.fg{min-inline-size:0;flex:0 1 auto}
.dg{flex:none;margin-left:auto}
.cl{display:block;margin:0 0 10px;font:500 11px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu)}
.pills{position:relative;display:flex;flex-wrap:wrap;gap:10px 8px}
.pill{position:relative;z-index:1;display:inline-flex;align-items:center;gap:8px;block-size:40px;padding:0 18px;margin:0;border:1.5px solid var(--k-l2);
  border-radius:var(--k-r);background:transparent;color:var(--k-tx);font:500 15px/1 ${BODY};cursor:pointer;white-space:nowrap;
  transition:border-color .16s,transform 90ms}
.hv .pill:not([aria-checked="true"]):hover{border-color:var(--k-tx)}
.pill[aria-checked="true"]{border-color:var(--jc)}
.pdot{flex:none;inline-size:8px;block-size:8px;border-radius:50%;background:var(--pc);transition:background-color .3s}
.pill[aria-checked="true"] .pdot{background:var(--k-tx)}

.pill.wc{block-size:auto;min-block-size:48px;padding-block:5px}
.pst{display:inline-grid;justify-items:start;row-gap:2px}
.pc{font:500 10.5px/1.2 ${MONO};letter-spacing:.02em;color:var(--k-mu);white-space:nowrap}
.pill[aria-checked="true"] .pc{color:var(--k-tx)}
.jelly{position:absolute;left:0;top:0;z-index:0;pointer-events:none;--jc:var(--k-pa)}
.jelly>span{position:absolute;left:0;top:0;block-size:100%;background:var(--jc);transition:background-color .3s;will-change:transform}
.jelly .jm{inline-size:100px;transform-origin:0 50%}
.seg{position:relative;display:inline-flex;block-size:40px;padding:4px;border:1.5px solid var(--k-l2);border-radius:var(--k-r);background:var(--k-cd)}
.sl{position:absolute;left:0;top:4px;bottom:4px;inline-size:10px;border-radius:max(0px,calc(var(--k-r) - 4px));background:var(--k-tx);will-change:transform}
.sb{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;padding:0 16px;margin:0;border:0;border-radius:max(0px,calc(var(--k-r) - 4px));
  background:transparent;color:var(--k-mu);font:500 14.5px/1 ${BODY};cursor:pointer;white-space:nowrap;transition:color .2s,transform 90ms}
.hv .sb:not([aria-checked="true"]):hover{color:var(--k-tx)}
.sb[aria-checked="true"]{color:var(--k-bf)}
.count{margin:14px 0 0;font:500 12px/1.4 ${MONO};color:var(--k-mu)}
.cw{display:inline-grid;overflow:hidden;vertical-align:bottom}
.cw>span{grid-area:1/1;display:inline-flex}
.cw .ch{display:inline-block}
.gw{margin-top:calc(28px * var(--k-d));border:0 solid var(--cat5);border-left-color:var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle)}
.grid{position:relative;display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));gap:20px;margin:0;padding:0;list-style:none}
.card{position:relative;display:flex;flex-direction:column;min-inline-size:0;background:var(--k-cd);border:1px solid var(--k-ln);border-radius:min(var(--k-r),22px);
  overflow:hidden;transition:border-color .16s,background-color .2s}
.card.hov,.hv .card:hover{border-color:var(--k-tx)}

.card.gone,.emptyc.gone{display:none;clip-path:circle(0px at 0 0)}
.card.leaving,.emptyc.leaving{position:absolute;margin:0;z-index:0}
.band{position:relative;flex:none;aspect-ratio:2/1;display:flex;align-items:center;justify-content:center;background:var(--bb);overflow:hidden}
.band>img{position:absolute;inset:0;inline-size:100%;block-size:100%;transition:transform .32s cubic-bezier(.3,1.4,.5,1)}
.band .pat{position:relative;pointer-events:none}
.card.hov .band.img>img,.hv .card:hover .band.img>img{transform:scale(1.04)}
.pat{display:block;block-size:55%;inline-size:auto;aspect-ratio:5/3;overflow:visible;transition:transform .32s cubic-bezier(.3,1.5,.5,1)}
.card.hov .pat,.hv .card:hover .pat{transform:rotate(8deg) scale(1.05)}
.still .card .pat{transition:none;transform:none}
.pat .d{fill:none;stroke:var(--pk);stroke-width:var(--sw,1.6);stroke-linecap:round;stroke-linejoin:round}
.pat .f{fill:var(--pk)}
.pat .h{fill:var(--k-pg)}
.pat .f,.pat .h{transform-box:fill-box;transform-origin:center}

.roll .grid{perspective:1300px}
.roll .pat:not(.joined) .f,.roll .pat:not(.joined) .h{translate:0 calc(var(--pv, 0) * 7px)}
.roll .pat:not(.joined) .d{translate:0 calc(var(--pv, 0) * -3px)}
.cb{display:flex;flex-direction:column;flex:1;padding:18px 20px 20px;min-inline-size:0}
.tagrow{order:-1;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px 12px;margin:0 0 10px;font:500 10.5px/1.3 ${MONO};
  letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu)}
.tag{display:inline-flex;align-items:center;gap:7px;min-inline-size:0}
.dk{position:relative;flex:none;inline-size:8px;block-size:8px}
.dk>i{position:absolute;inset:0;border-radius:50%;background:var(--pk);z-index:1}
.rk{position:absolute;left:-6px;top:-6px;inline-size:20px;block-size:20px;border-radius:50%;overflow:hidden;pointer-events:none}
.rk>b{position:absolute;left:6px;top:6px;inline-size:8px;block-size:8px;box-sizing:border-box;border-radius:50%;border:1.5px solid var(--pk);transform:scale(.6)}
.time{overflow-wrap:anywhere}
.name{margin:0;font:400 clamp(20px,1.6cqi,24px)/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;transition:color .2s}
.desc{margin:8px 0 0;font:400 14.5px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;text-wrap:balance}
.bot{margin-top:auto;padding-top:16px}
.bl{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px 12px;padding-top:14px;border-top:1px solid var(--k-ln)}
.meta{display:flex;flex-direction:column;gap:3px;min-inline-size:0;flex:1 1 auto}
.tl{font:500 11.5px/1.3 ${MONO};color:var(--k-mu);overflow-wrap:anywhere}
.tw{display:inline-grid;justify-items:start;overflow:hidden}
.tw>span{grid-area:1/1;font:500 11.5px/1.3 ${MONO};color:var(--k-mu);white-space:nowrap}
.tw>.up{transform:translateY(-115%)}
.tw>.dn{transform:translateY(115%)}
.pw{display:inline-grid;justify-items:start;align-items:end;overflow:hidden;max-inline-size:100%}
.pw>.pr{grid-area:1/1}
.pr,.pv{font:600 19px/1.3 ${BODY};color:var(--k-tx);white-space:nowrap;font-variant-numeric:tabular-nums}
.pr.na,.pv.na{font:500 13px/1.35 ${BODY};color:var(--k-mu);white-space:normal;overflow-wrap:anywhere}
.ch{display:inline-block;white-space:pre}
.pr.up .ch{transform:translateY(calc(-1 * var(--wh,2em)))}
.pr.dn .ch{transform:translateY(var(--wh,2em))}
.pt{display:grid;gap:2px;inline-size:100%}
.ptr{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:3px 8px;margin:0 -8px;border-radius:8px}
.ptr .pl{font:500 11.5px/1.3 ${MONO};color:var(--k-mu);white-space:nowrap}
.ptr .pv{font-size:15px}
.ptr.cur{background:var(--k-ti)}
.ptr.cur .pv{font-weight:800}
.ptr.cur .pv.na{font-weight:700}
.book,.ecta{display:inline-flex;align-items:center;gap:6px;flex:none;block-size:38px;padding:0 14px 0 16px;border-radius:var(--k-r);background:var(--k-ac);color:var(--k-oa);
  font:600 14px/1 ${BODY};text-decoration:none;white-space:nowrap;transition:transform 90ms,background-color .2s,color .2s,box-shadow .2s}
.book svg,.ecta svg,.cta svg{inline-size:14px;block-size:14px;flex:none;transition:transform .2s cubic-bezier(.3,1.4,.5,1)}
.card.hov .book svg,.hv .card:hover .book svg,.hv .ecta:hover svg,.hv .cta:hover svg{transform:translateX(4px)}
.card.dim{background:var(--k-cdd)}
.card.dim .name{color:var(--k-mu)}
.ecta{background:transparent;color:var(--k-tx);box-shadow:inset 0 0 0 1.5px var(--k-l2)}
.card.dim .book{background:transparent;color:var(--k-mu);box-shadow:inset 0 0 0 1px var(--k-ln);font-weight:500}
.card.dim .pr.na,.card.dim .ptr.cur .pv.na{color:var(--k-tx);font-weight:700}
.emptyc{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:36px 28px;text-align:center;background:var(--k-cdd);
  border:1.5px dashed var(--k-l2);border-radius:min(var(--k-r),22px);min-block-size:240px}
.emptyc .pat{block-size:64px;--sw:2.2}
.et{margin:0;font:400 22px/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;max-inline-size:30ch}
.extras{padding-top:calc(56px * var(--k-d));border:0 solid var(--rule);border-left-color:var(--highlight);border-right-color:var(--surface);border-bottom-color:var(--rule)}
.extras.bare{padding-top:calc(48px * var(--k-d))}
.at{margin:0 0 16px;font:400 24px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin:0;padding:0;list-style:none}
.chip{display:inline-flex;align-items:center;gap:10px;min-block-size:40px;padding:6px 16px 6px 11px;border-radius:var(--k-r);background:var(--k-ti);
  font:500 15px/1.25 ${BODY};color:var(--k-tx);transition:background-color .2s}
.hv .chip:hover{background:var(--k-ti2)}
.plus{flex:none;inline-size:18px;block-size:18px;border-radius:50%;background:var(--k-pg);display:grid;place-items:center;transition:transform .24s cubic-bezier(.3,1.6,.5,1)}
.plus svg{inline-size:10px;block-size:10px}
.hv .chip:hover .plus{transform:rotate(90deg)}
.an{overflow-wrap:anywhere}
.cs{flex:none;inline-size:1px;block-size:16px;background:var(--k-l2)}
.ap{font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px 32px;margin-top:calc(40px * var(--k-d))}
.foot.first{margin-top:0}
.fnote{margin:0;max-inline-size:62ch;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:8px;block-size:48px;padding:0 24px;margin-left:auto;border-radius:var(--k-r);background:var(--k-tx);color:var(--k-bf);
  font:600 15px/1 ${BODY};text-decoration:none;white-space:nowrap;transition:background-color .2s,color .2s,transform 90ms}
.hv .cta:hover{background:var(--k-hb);color:var(--k-hf)}
.pill:active,.sb:active,.book:active,.ecta:active,.cta:active{transform:scale(.97)}
.still .pill,.still .sb,.still .book,.still .ecta,.still .cta{transition:border-color .16s,color .2s}
.ctl.pend .pill,.ctl.pend .dg,.ctl.pend .jelly{opacity:0}
.grid.pend .card{clip-path:circle(0px at var(--dx,24px) var(--dy,24px))}
.extras.pend .chip{opacity:0}
.pendl{opacity:0}

.narrow .top{flex-direction:column;align-items:stretch;gap:14px}
.narrow .hl,.narrow .hr{flex:none;inline-size:100%}
.narrow .heading{font-size:30px;line-height:1.1}
.narrow .intro{font-size:15px}
.narrow .ctl{flex-direction:column;align-items:stretch;gap:14px}
.narrow .pills{gap:8px 6px}
.narrow .pill{min-block-size:36px;block-size:auto;max-inline-size:100%;padding:0 14px;font-size:14px;white-space:normal;overflow-wrap:anywhere}
.narrow .pst{min-inline-size:0}
.narrow .pc{white-space:normal}
.narrow .cl,.narrow .count{overflow-wrap:anywhere}
.narrow .pill.wc{block-size:auto;min-block-size:44px;padding-block:4px}
.narrow .dg{margin-left:0}
.narrow .seg{display:flex;inline-size:100%;block-size:auto;min-block-size:40px}
.narrow .sb{flex:1 1 0;min-inline-size:0;min-block-size:24px;padding:2px 3px;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;line-height:1.2}
.narrow .sb.single-word{word-break:break-all}
.narrow .card{display:grid;grid-template-columns:88px minmax(0,1fr);column-gap:14px;padding:14px}
.narrow .card.np{grid-template-columns:minmax(0,1fr)}
.narrow .cb{display:contents}
.narrow .band{grid-column:1;grid-row:1/span 3;align-self:start;inline-size:88px;block-size:88px;aspect-ratio:auto;border-radius:14px}
.narrow .tagrow{grid-column:2;grid-row:1;margin-bottom:6px}
.narrow .name{grid-column:2;grid-row:2;font-size:20px}
.narrow .desc{grid-column:2;grid-row:3;font-size:14px;margin-top:6px}
.narrow .card.np .tagrow,.narrow .card.np .name,.narrow .card.np .desc{grid-column:1}
.narrow .bot{grid-column:1/-1;grid-row:4;padding-top:14px}
.narrow .bl{padding-top:12px}
.narrow .pr{font-size:18px}
.narrow .pr.na{font-size:13px}
.narrow .book{block-size:36px;font-size:13.5px}
.narrow .band .pat{block-size:46%;--sw:2.6}
.narrow .chip{min-block-size:36px;padding-block:4px}
.narrow .foot{flex-direction:column;align-items:stretch}
.narrow .cta{inline-size:100%;margin-left:0}
`;
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const PLUS = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1.5v7M1.5 5h7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const PATTERNS = [
  '<circle class="d" pathLength="1" cx="50" cy="30" r="24"/><circle class="d" pathLength="1" cx="50" cy="30" r="17"/><circle class="d" pathLength="1" cx="50" cy="30" r="10"/><circle class="f" cx="50" cy="30" r="4.6"/><circle class="h" cx="48.4" cy="28.4" r="1.6"/>',
  '<path class="d" pathLength="1" d="M10 17q10-7 20 0t20 0 20 0 20 0"/><path class="d" pathLength="1" d="M10 30q10-7 20 0t20 0 20 0 20 0"/><path class="d" pathLength="1" d="M10 43q10-7 20 0t20 0 20 0 20 0"/><circle class="h" cx="40" cy="25" r="2.4"/>',
  '<path class="d" pathLength="1" d="M20 46Q50 6 80 46"/>' + [[20, 46], [35, 31], [50, 26], [65, 31], [80, 46]].map(([x, y]) => `<circle class="f" cx="${x}" cy="${y}" r="4.6"/><circle class="h" cx="${x - 1.4}" cy="${y - 1.4}" r="1.5"/>`).join(""),
  '<circle class="d" pathLength="1" cx="40" cy="41" r="13"/><circle class="d" pathLength="1" cx="61" cy="23" r="8.5"/><circle class="d" pathLength="1" cx="72" cy="9" r="4.6"/><circle class="h" cx="35" cy="36" r="3"/><circle class="h" cx="58" cy="20" r="2"/><circle class="f" cx="22" cy="50" r="2.4"/>',
  '<path class="d h" pathLength="1" d="M46 7Q49 27 69 30Q49 33 46 53Q43 33 23 30Q43 27 46 7Z"/><circle class="f" cx="73" cy="13" r="3.4"/><circle class="f" cx="77" cy="45" r="2.3"/>'
];
const outline = (d) => `<path class="d" pathLength="1" d="${d}"/>`;
const face = outline("M31 18Q34 6 47 7Q61 7 64 18L62 34Q59 48 47 52Q34 48 32 34Z M37 25Q40 28 43 25 M51 25Q54 28 57 25 M46 29L44 35L48 35 M42 41Q47 44 52 40");
const palm = outline("M42 53C36 50 32 42 28 34Q26 28 31 29L38 36L35 17Q35 12 39 15L43 29L41 9Q42 4 45 9L48 28L48 7Q50 2 52 8L53 28L55 12Q58 8 59 14L58 33Q58 46 52 53Z");
const sampleArt = /* @__PURE__ */ new Map([
  ["glow reset facial", face + outline("M30 19Q45 12 64 18 M70 15Q76 15 77 8Q78 15 84 15Q78 17 77 23Q76 17 70 15Z")],
  ["deep calm facial", face + outline("M73 21Q65 32 66 36Q67 44 74 43Q83 42 80 34Z")],
  ["swedish massage", outline("M12 35Q29 15 47 24T88 18 M14 44Q31 24 49 33T88 27 M18 51Q34 35 49 41T83 38")],
  ["deep tissue massage", outline("M13 41Q29 33 39 38Q47 46 55 38Q64 31 85 35 M35 14L44 29Q48 34 52 28L60 11 M31 24L35 30 M61 23L57 30 M16 48Q30 42 39 46T58 45T83 42")],
  ["hot stone massage", outline("M19 33C23 21 48 18 54 25C60 34 38 39 24 37Q18 37 19 33Z M49 18C53 8 75 6 80 13C85 20 66 25 54 23Q48 23 49 18Z M12 45Q23 39 34 45T56 45T78 45T91 44 M17 51Q27 47 36 51T56 51T76 51")],
  ["classic manicure", palm + outline("M64 31L77 12L83 16L69 34Z M63 33Q58 36 60 41Q67 40 68 35")],
  ["paraffin hand dip", outline("M38 35L35 16Q36 12 39 15L43 29L41 10Q42 5 45 9L49 28L49 8Q51 3 53 9L54 28L56 14Q59 10 60 16L59 35 M37 34L32 28Q28 25 27 30L30 35 M18 36H79Q75 52 60 53H37Q23 52 18 36Z M31 41Q39 38 46 41T63 41")]
]);
const patternSvg = (kind, name = "") => {
  const art = sampleArt.get(name.trim().toLowerCase());
  const joined = art || kind === 2;
  return `<svg class="pat${joined ? " joined" : ""}" viewBox="0 0 100 60" aria-hidden="true" focusable="false">${art || PATTERNS[kind] || PATTERNS[0]}</svg>`;
};
const filled = (value) => String(value ?? "").trim().length > 0;
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const PRICE_KEYS = ["price", "price2", "price3"];
const bezier = (x1, y1, x2, y2) => (t) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let lo = 0, hi = 1, u = t;
  for (let i = 0; i < 22; i++) {
    u = (lo + hi) / 2;
    const x = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
    if (x < t) lo = u;
    else hi = u;
  }
  return 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;
};
const leadEase = bezier(0.3, 0.7, 0.2, 1), popEase = bezier(0.3, 1.25, 0.5, 1);
const bump = (u) => u <= 0.45 ? 0 : Math.sin(Math.PI * clamp((u - 0.45) / 0.55));
const tyOf = (el) => {
  const t = getComputedStyle(el).transform;
  return t && t !== "none" ? new DOMMatrixReadOnly(t).m42 : 0;
};
const radiusOf = (el) => {
  const m = /circle\(\s*([\d.]+)px/.exec(getComputedStyle(el).clipPath || "");
  return m ? parseFloat(m[1]) : null;
};
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 40, 0, 40);
  const picsOn = motion.pictures !== false;
  const countsWanted = motion.showCounts !== false && motion.counts !== false;
  const samples = ctx.sampleNames instanceof Set ? ctx.sampleNames : /* @__PURE__ */ new Set();
  const can3d = typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("rotate", "x 10deg") && CSS.supports("translate", "0 1px") && CSS.supports("scale", "1");
  const rollOn = !still && !lite && can3d;
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `ps${++uid}`;
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const copyOf = (tag, cls, path, text) => {
    const el = hidden(make(tag, cls, String(text ?? "")));
    el.dataset.fieldCopy = path;
    return el;
  };
  const noun = String(config.countNoun ?? "").trim(), nounOne = String(config.countNounOne ?? "").trim();
  const pageLang = (() => {
    try {
      return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
    } catch {
      return "en";
    }
  })();
  const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
  const wordOf = (n) => plural.select(n) === "one" && filled(nounOne) ? { word: nounOne, path: "countNounOne" } : filled(noun) ? { word: noun, path: "countNoun" } : { word: nounOne, path: "countNounOne" };
  const countLabel = (n) => `${numFmt.format(n)} ${wordOf(n).word}`;
  const cats = [];
  for (let n = 0; n < CATS; n++) {
    const name = String(config.categories?.[n]?.name ?? "");
    if (filled(name)) cats.push({ n, name: name.trim() });
  }
  const durs = [];
  for (let n = 0; n < DURS; n++) {
    const label = String(config.durations?.[n]?.label ?? "");
    if (filled(label)) durs.push({ n, label: label.trim() });
  }
  const durOn = motion.durations !== false && durs.length >= 2;
  const services = (Array.isArray(config.services) ? config.services : []).slice(0, MAX_SERVICES);
  const named = (s) => filled(s?.name);
  const isSample = (s) => /^\s*sample\b/i.test(String(s?.name ?? "")) || samples.has(String(s?.name ?? "").trim().toLowerCase());
  const countsOn = countsWanted && (filled(noun) || filled(nounOne)) && services.some(named) && services.filter(named).every((s) => !isSample(s));
  const durationRise = narrow && countsOn ? 6 : PILL_RISE;
  const durationEntrance = narrow && countsOn ? 4 : IN_PX * 1.5;
  const addons = (Array.isArray(config.addons) ? config.addons : []).slice(0, MAX_ADDONS);
  const catOf = (service) => {
    const v = String(service?.cat ?? "").trim();
    if (/^[1-5]$/.test(v)) return cats.some((c) => c.n === Number(v) - 1) ? Number(v) - 1 : null;
    const hit = cats.find((c) => c.name.toLowerCase() === v.toLowerCase());
    return v && hit ? hit.n : null;
  };
  const options = [];
  if (filled(config.allLabel)) options.push({ key: "all", name: String(config.allLabel).trim(), path: "allLabel", n: null });
  for (const c of cats) options.push({ key: c.n, name: c.name, path: `categories.${c.n}.name`, n: c.n });
  const startN = clamp(Math.round(Number(motion.durationStart) || 2), 1, 3) - 1;
  let durIdx = 0;
  durs.forEach((d, i) => {
    if (d.n <= startN) durIdx = i;
  });
  const startDur = durIdx;
  const startKey = options.length ? options[0].key : "all";
  let filter = startKey;
  let previewEmpty = false;
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["roll", rollOn]]) chapter.classList.toggle(cls, on);
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.style.setProperty("--k-d", String(density));
  chapter.style.setProperty("--k-r", `${radius}px`);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const stash = (path) => {
    const box = hidden(make("span", "stash"));
    box.append(ctx.text("span", "", path));
    return box;
  };
  for (const key of ["filter", "length", "notOffered", "prices"]) if (filled(config.a11y?.[key])) chapter.append(stash(`a11y.${key}`));
  const sayWith = (key, label) => {
    const t = String(config.a11y?.[key] ?? "").trim();
    return t ? t.replace(/{label}/g, label) : label;
  };
  const catVar = (n, kind) => n === null || n === void 0 ? kind === "c" ? "var(--k-pa)" : kind === "b" ? "var(--k-ba)" : "var(--k-pa2)" : `var(--k-${kind}${n + 1})`;
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const top = make("div", "top"), hl = make("div", "hl");
  if (filled(config.eyebrow)) hl.append(ctx.text("p", "eyebrow", "eyebrow"));
  const heading = ctx.text("h2", "heading", "heading");
  heading.id = `${id}-h`;
  hl.append(heading);
  top.append(hl);
  if (filled(config.intro)) {
    const hr = make("div", "hr");
    hr.append(ctx.text("p", "intro", "intro"));
    top.append(hr);
  }
  head.append(top);
  const ctl = make("div", "ctl");
  let pillsBox = null, jelly = null, seg = null, slider = null;
  const pills = [], segs = [];
  if (options.length) {
    const fg = make("div", "fg");
    let labelId = null;
    if (filled(config.filterLabel)) {
      const cl = ctx.text("span", "cl", "filterLabel");
      cl.id = labelId = `${id}-fl`;
      fg.append(cl);
    }
    pillsBox = make("div", "pills");
    pillsBox.setAttribute("role", "radiogroup");
    if (labelId) pillsBox.setAttribute("aria-labelledby", labelId);
    else if (filled(config.a11y?.filter)) pillsBox.setAttribute("aria-label", String(config.a11y.filter).trim());
    jelly = hidden(make("div", "jelly"));
    jelly.append(make("span", "jl"), make("span", "jm"), make("span", "jr"));
    pillsBox.append(jelly);
    for (const option of options) {
      const btn = make("button", "pill");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      if (option.n !== null) {
        const dot = hidden(make("i", "pdot"));
        dot.style.setProperty("--pc", catVar(option.n, "p"));
        btn.append(dot);
      }
      option.count = option.key === "all" ? services.filter(named).length : services.filter((s) => named(s) && catOf(s) === option.n).length;
      if (countsOn) {
        btn.classList.add("wc");
        const st = make("span", "pst"), pc = hidden(make("span", "pc")), w = wordOf(option.count);
        const word = make("span", "", w.word);
        word.dataset.fieldCopy = w.path;
        pc.append(make("span", "pcn", numFmt.format(option.count)), document.createTextNode(" "), word);
        st.append(ctx.text("span", "pn", option.path), pc);
        btn.append(st);
      } else btn.append(ctx.text("span", "pn", option.path));
      btn.setAttribute("aria-label", countsOn ? `${option.name}, ${countLabel(option.count)}` : option.name);
      option.el = btn;
      pills.push(btn);
      pillsBox.append(btn);
    }
    fg.append(pillsBox);
    ctl.append(fg);
  }
  if (durOn) {
    const dg = make("div", "dg");
    let labelId = null;
    if (filled(config.durationLabel)) {
      const cl = ctx.text("span", "cl", "durationLabel");
      cl.id = labelId = `${id}-dl`;
      dg.append(cl);
    }
    seg = make("div", "seg");
    seg.setAttribute("role", "radiogroup");
    if (labelId) seg.setAttribute("aria-labelledby", labelId);
    else if (filled(config.a11y?.length)) seg.setAttribute("aria-label", String(config.a11y.length).trim());
    slider = hidden(make("span", "sl"));
    seg.append(slider);
    for (const d of durs) {
      const btn = ctx.text("button", "sb", `durations.${d.n}.label`);
      if (!/\s/.test(d.label)) btn.classList.add("single-word");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      segs.push(btn);
      seg.append(btn);
    }
    dg.append(seg);
    ctl.append(dg);
  }
  if (ctl.childElementCount) head.append(ctl);
  const count = make("p", "count");
  const cw = make("span", "cw");
  count.append(cw, document.createTextNode(" "));
  const nounStash = /* @__PURE__ */ new Map();
  let wordEl = null, wordPath = "";
  const keepStashed = (except) => {
    for (const [path, text] of [["countNoun", noun], ["countNounOne", nounOne]]) {
      const want = filled(text) && path !== except, has = nounStash.get(path);
      if (want && !has) {
        const box = stash(path);
        chapter.append(box);
        nounStash.set(path, box);
      } else if (!want && has) {
        has.remove();
        nounStash.delete(path);
      }
    }
  };
  function placeWord(n) {
    const { path } = wordOf(n);
    if (path === wordPath) return;
    wordPath = path;
    const el = ctx.text("span", "cn", path);
    if (wordEl) wordEl.replaceWith(el);
    else count.append(el);
    wordEl = el;
    keepStashed(path);
  }
  if (countsOn) head.append(count);
  else keepStashed("");
  const live = make("div", "sr-only");
  live.setAttribute("aria-live", "polite");
  head.append(live);
  const gw = make("div", "gw");
  gw.dataset.actBlock = "cards";
  const grid = make("ul", "grid");
  grid.setAttribute("aria-label", String(config.heading ?? ""));
  gw.append(grid);
  const cards = [];
  const naList = [];
  const splitInto = (el, text) => {
    if (lite || still) {
      el.append(make("span", "ch", text));
      return;
    }
    for (const letter of Array.from(text)) el.append(make("span", "ch", letter));
  };
  services.forEach((s, k) => {
    if (!named(s)) return;
    const base = `services.${k}`;
    const n = catOf(s);
    const li = make("li", "card");
    li.style.setProperty("--bb", catVar(n, "b"));
    li.style.setProperty("--pk", catVar(n, "p"));
    const card = { k, n, el: li, rows: [], trows: [], priced: false, state: "in", band: null, dot: null, ring: null, sum: null, book: null };
    if (picsOn) {
      const entry = s?.media;
      const hasImg = k < SLOTS && entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob);
      const band = k < SLOTS ? ctx.slot(`${base}.media`, { className: hasImg ? "band img" : "band" }) : make("div", "band");
      if (!hasImg) {
        band.insertAdjacentHTML("afterbegin", patternSvg(n ?? 0, String(s.name)));
        band.querySelector("img")?.setAttribute("alt", "");
      }
      if (hasImg && !filled(entry.alt)) band.querySelector("img")?.setAttribute("alt", String(s?.name ?? ""));
      li.append(band);
      card.band = band;
      card.art = hasImg ? band.querySelector("img") : band.querySelector("svg.pat");
      card.artImg = Boolean(hasImg);
    } else li.classList.add("np");
    const cb = make("div", "cb");
    cb.append(ctx.text("h3", "name", `${base}.name`));
    const tagrow = make("div", "tagrow");
    const tag = make("span", "tag");
    const dk = hidden(make("span", "dk"));
    const rk = make("span", "rk");
    card.ring = make("b");
    rk.append(card.ring);
    dk.append(make("i"), rk);
    tag.append(dk);
    card.dot = dk;
    const catText = String(s?.cat ?? "").trim();
    if (n !== null && /^[1-5]$/.test(catText)) {
      const c = cats.find((x) => x.n === n);
      tag.append(ctx.text("span", "cnum", `${base}.cat`), copyOf("span", "tn", `categories.${n}.name`, c.name), make("span", "sr-only", c.name));
    } else if (catText) tag.append(ctx.text("span", "tn", `${base}.cat`));
    tagrow.append(tag);
    if (durOn && filled(s?.time)) tagrow.append(ctx.text("span", "time", `${base}.time`));
    cb.append(tagrow);
    if (filled(s?.desc)) cb.append(ctx.text("p", "desc", `${base}.desc`));
    const bot = make("div", "bot"), bl = make("div", "bl");
    const meta = hidden(make("div", "meta"));
    const has = durs.map((d) => filled(s?.[PRICE_KEYS[d.n]]));
    card.has = has;
    card.priced = durOn ? has.some(Boolean) : filled(s?.price);
    if (durOn && still && card.priced) {
      const pt = make("div", "pt");
      durs.forEach((d, i) => {
        const row = make("div", "ptr");
        row.append(copyOf("span", "pl", `durations.${d.n}.label`, d.label));
        if (has[i]) row.append(ctx.text("span", "pv", `${base}.${PRICE_KEYS[d.n]}`));
        else {
          const na = make("span", "pv na", String(config.naText ?? ""));
          naList.push({ el: na, i });
          row.append(na);
        }
        card.rows.push(row);
        pt.append(row);
      });
      meta.append(pt);
    } else if (durOn && card.priced) {
      const tw = make("span", "tw");
      durs.forEach((d) => {
        const r = copyOf("span", "", `durations.${d.n}.label`, d.label);
        card.trows.push(r);
        tw.append(r);
      });
      meta.append(tw);
      card.tw = tw;
      {
        const pw = make("span", "pw");
        card.rowOf = [];
        card.posOf = [];
        durs.forEach((d, i) => {
          if (!has[i]) return;
          const row = make("span", "pr");
          row.dataset.field = `${base}.${PRICE_KEYS[d.n]}`;
          splitInto(row, String(s[PRICE_KEYS[d.n]]));
          card.rowOf[i] = card.rows.length;
          card.posOf.push(i);
          card.rows.push(row);
          pw.append(row);
        });
        const naRow = make("span", "pr na");
        splitInto(naRow, String(config.naText ?? ""));
        naRow.dataset.na = "1";
        naList.push({ el: naRow, i: has[startDur] ? -1 : startDur });
        durs.forEach((_, i) => {
          if (!has[i]) card.rowOf[i] = card.rows.length;
        });
        card.posOf.push(-1);
        card.rows.push(naRow);
        pw.append(naRow);
        meta.append(pw);
        card.pw = pw;
      }
    } else if (!durOn) {
      if (filled(s?.time)) meta.append(ctx.text("span", "tl", `${base}.time`));
      if (filled(s?.price)) {
        const p = ctx.text("span", "pr", `${base}.price`);
        meta.append(p);
      }
    }
    bl.append(meta);
    if (filled(s?.cta?.text)) {
      const href = ctx.href(`${base}.cta.link`);
      const btn = make(href ? "a" : "span", "book");
      if (href) btn.href = href;
      btn.append(ctx.text("span", "bt", `${base}.cta.text`));
      btn.insertAdjacentHTML("beforeend", ARROW);
      btn.setAttribute("aria-label", `${String(s.cta.text).trim()}: ${String(s?.name ?? "").trim()}`);
      bl.append(btn);
      card.book = btn;
    }
    card.sum = make("span", "sr-only");
    if (meta.childNodes.length || card.book) bot.append(bl);
    bot.append(card.sum);
    cb.append(bot);
    li.append(cb);
    grid.append(li);
    cards.push(card);
  });
  const naMain = (naList.find((x) => x.i === startDur) || naList[0])?.el || null;
  for (const { el } of naList) {
    if (el === naMain) el.dataset.field = "naText";
    else {
      el.dataset.fieldCopy = "naText";
      hidden(el);
    }
  }
  let emptyLink = null, emptyHref = "";
  const emptyEl = make("li", "emptyc");
  const emptyPat = make("div", "ep");
  emptyEl.append(emptyPat);
  emptyEl.append(ctx.text("p", "et", "emptyText"));
  if (filled(config.emptyCta?.text)) {
    const href = ctx.href("emptyCta.link");
    const btn = make(href ? "a" : "span", "ecta");
    if (href) {
      btn.href = href;
      emptyLink = btn;
      emptyHref = href;
    }
    btn.append(ctx.text("span", "bt", "emptyCta.text"));
    btn.insertAdjacentHTML("beforeend", ARROW);
    emptyEl.append(btn);
  }
  grid.append(emptyEl);
  const empty = { k: -1, el: emptyEl, state: "in", dot: emptyPat, empty: true };
  const extras = make("div", "extras");
  extras.dataset.actBlock = "extras";
  const chips = [];
  const hasAddons = filled(config.addonsTitle);
  if (hasAddons) {
    const box = make("div", "adds");
    box.append(ctx.text("h3", "at", "addonsTitle"));
    const ul = make("ul", "chips");
    addons.forEach((a, k) => {
      const li = make("li", "chip");
      const plus = hidden(make("span", "plus"));
      plus.innerHTML = PLUS;
      li.append(plus, ctx.text("span", "an", `addons.${k}.name`));
      if (filled(a?.price)) li.append(hidden(make("span", "cs")), ctx.text("span", "ap", `addons.${k}.price`));
      ul.append(li);
      chips.push(li);
    });
    box.append(ul);
    extras.append(box);
  } else extras.classList.add("bare");
  const foot = make("div", "foot");
  if (!hasAddons) foot.classList.add("first");
  if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    const btn = make(href ? "a" : "span", "cta");
    if (href) btn.href = href;
    btn.append(ctx.text("span", "bt", "cta.text"));
    btn.insertAdjacentHTML("beforeend", ARROW);
    foot.append(btn);
  }
  if (foot.childElementCount) extras.append(foot);
  wrap.append(head, gw, extras);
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
    anim.addEventListener("finish", end);
    anim.addEventListener("cancel", end);
    startLoop();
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
  const groups = { jelly: /* @__PURE__ */ new Set(), slider: /* @__PURE__ */ new Set(), cards: /* @__PURE__ */ new Set(), price: /* @__PURE__ */ new Set(), count: /* @__PURE__ */ new Set(), grid: /* @__PURE__ */ new Set() };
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
  let jellyNow = null;
  let jellyRun = null;
  const capOf = (h) => Math.min(radius, h / 2);
  const jellyFrames = (L, R, h) => {
    const cap = capOf(h);
    const mid = Math.max(0, R - L - 2 * cap + 1);
    return [`translateX(${L.toFixed(2)}px)`, `translateX(${(L + cap - 0.5).toFixed(2)}px) scaleX(${(mid / 100).toFixed(4)})`, `translateX(${(R - cap).toFixed(2)}px)`];
  };
  const jellyParts = () => jelly ? [...jelly.children] : [];
  function placeJelly(g) {
    if (!jelly) return;
    const cap = capOf(g.h);
    jelly.style.transform = `translateY(${g.y}px)`;
    jelly.style.height = `${g.h}px`;
    const [l, m, r] = jellyParts();
    l.style.width = r.style.width = `${cap}px`;
    l.style.borderRadius = `${cap}px 0 0 ${cap}px`;
    r.style.borderRadius = `0 ${cap}px ${cap}px 0`;
    const tf = jellyFrames(g.L, g.R, g.h);
    [l, m, r].forEach((el, i) => {
      el.style.transform = tf[i];
    });
  }
  const geomOf = (btn) => ({ L: btn.offsetLeft, R: btn.offsetLeft + btn.offsetWidth, y: btn.offsetTop, h: btn.offsetHeight });
  function jellyAt() {
    if (!jellyRun) return jellyNow;
    const t = performance.now() - jellyRun.t0, s = jellyRun.samples;
    if (t >= jellyRun.total) return jellyRun.to;
    const i = clamp(Math.floor(t / jellyRun.total * (s.length - 1)), 0, s.length - 2), f = t / jellyRun.total * (s.length - 1) - i;
    return { ...jellyRun.to, L: s[i].L + (s[i + 1].L - s[i].L) * f, R: s[i].R + (s[i + 1].R - s[i].R) * f };
  }
  function runJelly(samples2, total, to) {
    stopGroup("jelly");
    placeJelly(to);
    const parts = jellyParts();
    parts.forEach((el, p) => {
      const frames = samples2.map((g, i) => ({ transform: jellyFrames(g.L, g.R, to.h)[p], offset: i / (samples2.length - 1) }));
      track("jelly", animate(el, frames, total, 0, "linear"));
    });
    jellyRun = { t0: performance.now(), samples: samples2, total, to };
    jellyNow = to;
    scope.later(() => {
      if (jellyRun && jellyRun.to === to) jellyRun = null;
    }, total + 20);
  }
  function moveJelly(to, { instant = false, from = null } = {}) {
    if (!jelly) return;
    const now = from || jellyAt();
    if (instant || still || !now) {
      stopGroup("jelly");
      jellyRun = null;
      jellyNow = to;
      placeJelly(to);
      return;
    }
    const N = 28;
    if (Math.abs(now.y - to.y) > 2) {
      const c = (to.L + to.R) / 2, w = to.R - to.L, samples3 = [];
      for (let i = 0; i < N; i++) {
        const e = popEase(i / (N - 1)), half = w * (0.6 + 0.4 * e) / 2;
        samples3.push({ L: c - half, R: c + half });
      }
      runJelly(samples3, POP_MS, to);
      return;
    }
    const right = to.R + to.L > now.R + now.L, total = TRAIL_AT + TRAIL_MS, samples2 = [];
    for (let i = 0; i < N; i++) {
      const t = i / (N - 1) * total;
      const a = leadEase(clamp(t / LEAD_MS)), u = clamp((t - TRAIL_AT) / TRAIL_MS), b = leadEase(u);
      const sign = right ? 1 : -1;
      let L, R;
      if (right) {
        R = now.R + (to.R - now.R) * a;
        L = now.L + (to.L - now.L) * b + sign * OVER_PX * bump(u);
      } else {
        L = now.L + (to.L - now.L) * a;
        R = now.R + (to.R - now.R) * b + sign * OVER_PX * bump(u);
      }
      if (R - L < 2 * capOf(to.h)) {
        const c = (L + R) / 2;
        L = c - capOf(to.h);
        R = c + capOf(to.h);
      }
      samples2.push({ L, R });
    }
    runJelly(samples2, total, to);
  }
  const jellyColour = (option) => option.key === "all" ? "var(--k-pa)" : catVar(option.n, "c");
  let sliderNow = null;
  const placeSlider = (g) => {
    slider.style.transform = `translateX(${g.x}px)`;
    slider.style.width = `${g.w}px`;
  };
  function moveSlider(to, instant) {
    if (!slider) return;
    const from = sliderNow;
    stopGroup("slider");
    sliderNow = to;
    placeSlider(to);
    if (instant || still || !from || from.x === to.x && from.w === to.w) return;
    const N = 20, frames = [], sign = to.x > from.x ? 1 : -1;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1), e = leadEase(u);
      frames.push({ transform: `translateX(${(from.x + (to.x - from.x) * e + sign * SLIDE_OVER * bump(u)).toFixed(2)}px)`, width: `${(from.w + (to.w - from.w) * e).toFixed(2)}px`, offset: u });
    }
    track("slider", animate(slider, frames, SLIDE_MS, 0, "linear"));
  }
  let countText = null;
  function setCount(value, dirUp, instant) {
    if (!countsOn) return;
    placeWord(value);
    const text = numFmt.format(value);
    if (text === countText) return;
    const old = cw.firstElementChild;
    finishGroup("count");
    const row = make("span");
    splitInto(row, text);
    if (instant || still || lite || !old) {
      cw.replaceChildren(row);
      countText = text;
      return;
    }
    cw.append(row);
    countText = text;
    const h = cw.offsetHeight || 16, sign = dirUp ? -1 : 1;
    const outs = [...old.children], ins = [...row.children];
    outs.forEach((ch, j) => track("count", animate(ch, [{ transform: "none" }, { transform: `translateY(${sign * h}px)` }], CHAR_MS, (outs.length - 1 - j) * CHAR_STEP, CHAR_EASE, "both")));
    let last = null;
    ins.forEach((ch, j) => {
      last = track("count", animate(ch, [{ transform: `translateY(${-sign * h}px)` }, { transform: "none" }], CHAR_MS, (ins.length - 1 - j) * CHAR_STEP, CHAR_EASE));
    });
    const done = () => {
      if (old.isConnected) old.remove();
    };
    if (last) {
      last.addEventListener("finish", done);
      last.addEventListener("cancel", done);
    } else done();
  }
  const optionOf = (key) => options.find((o) => o.key === key) || null;
  const visibleIn = (card, key) => previewEmpty ? false : key === "all" || card.n === key;
  const shownCount = (key) => key === "all" ? cards.length : cards.filter((c) => c.n === key).length;
  const emptyWanted = (key) => previewEmpty || key !== "all" && shownCount(key) === 0 || !cards.length;
  const parkPrices = (c) => {
    if (!c.pw) return;
    const cur = c.rowOf[durIdx];
    c.rows.forEach((row, r) => {
      const pos = c.posOf[r];
      row.classList.toggle("on", r === cur);
      row.classList.toggle("up", r !== cur && pos >= 0 && pos < durIdx);
      row.classList.toggle("dn", r !== cur && !(pos >= 0 && pos < durIdx));
    });
  };
  const rowsCls = (rows, cur) => rows.forEach((row, i) => {
    row.classList.toggle("on", i === cur);
    row.classList.toggle("up", i < cur);
    row.classList.toggle("dn", i > cur);
    row.setAttribute("aria-hidden", "true");
  });
  function paintDur() {
    for (const c of cards) {
      if (!durOn) {
        c.el.classList.remove("dim");
        c.sum.textContent = "";
        continue;
      }
      const label = durs[durIdx].label;
      const dim = c.priced && !c.has[durIdx];
      c.el.classList.toggle("dim", dim);
      if (still) c.rows.forEach((row, i) => row.classList.toggle("cur", i === durIdx));
      c.sum.textContent = !c.priced ? label : dim ? sayWith("notOffered", label) : `${label}, ${String(services[c.k]?.[PRICE_KEYS[durs[durIdx].n]] ?? "").trim()}`;
    }
    segs.forEach((btn, i) => {
      const on = i === durIdx;
      btn.setAttribute("aria-checked", String(on));
      btn.tabIndex = on ? 0 : -1;
    });
  }
  function paintPills() {
    const current = optionOf(filter);
    for (const o of options) {
      const on = o === current;
      o.el.setAttribute("aria-checked", String(on));
      o.el.tabIndex = on ? 0 : -1;
    }
    if (jelly && current) {
      jelly.style.setProperty("--jc", jellyColour(current));
      current.el.style.setProperty("--jc", jellyColour(current));
    }
    for (const o of options) if (o !== current) o.el.style.removeProperty("--jc");
  }
  const setEmptyPattern = () => {
    emptyPat.innerHTML = patternSvg(typeof filter === "number" ? filter : 0);
    emptyEl.style.setProperty("--pk", catVar(typeof filter === "number" ? filter : null, "p"));
  };
  const parkState = (item, on) => {
    item.state = on ? "in" : "gone";
    item.el.classList.toggle("gone", !on);
    item.el.classList.remove("leaving");
    item.el.style.left = item.el.style.top = item.el.style.width = item.el.style.height = "";
    if (on) item.el.style.transformOrigin = "";
    item.el.inert = !on;
    if (on && item.pw && item.pw.offsetHeight) item.pw.style.setProperty("--wh", `${item.pw.offsetHeight + 2}px`);
    if (item.empty && emptyLink) {
      if (on) emptyLink.setAttribute("href", emptyHref);
      else emptyLink.removeAttribute("href");
    }
    if (on) item.el.removeAttribute("aria-hidden");
    else item.el.setAttribute("aria-hidden", "true");
  };
  const allItems = () => [...cards, empty];
  const wantOn = (item) => item.empty ? emptyWanted(filter) : visibleIn(item, filter);
  function measureDot(item) {
    const w = item.el.offsetWidth, h = item.el.offsetHeight;
    if (!w) return false;
    let x = item.el.clientLeft + item.dot.offsetWidth / 2, y = item.el.clientTop + item.dot.offsetHeight / 2;
    for (let at = item.dot; at && at !== item.el; at = at.offsetParent) {
      x += at.offsetLeft;
      y += at.offsetTop;
    }
    item.dx = x;
    item.dy = y;
    item.rmax = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 4;
    return true;
  }
  function measureDots() {
    for (const item of allItems()) {
      if (!measureDot(item)) continue;
      item.el.style.setProperty("--dx", `${item.dx.toFixed(1)}px`);
      item.el.style.setProperty("--dy", `${item.dy.toFixed(1)}px`);
    }
  }
  const circle = (item, r) => `circle(${Math.max(0, r).toFixed(1)}px at ${(item.dx ?? 24).toFixed(1)}px ${(item.dy ?? 24).toFixed(1)}px)`;
  function applyFilterInstant() {
    stopGroup("cards");
    stopGroup("grid");
    for (const item of allItems()) {
      item.el.style.transform = "";
      parkState(item, wantOn(item));
    }
    grid.style.height = "";
    setEmptyPattern();
    layoutGrid();
    if (rollOn) {
      cacheRoll();
      queueRoll();
    }
  }
  function setFilter(key, { instant = false, announce = false } = {}) {
    const option = optionOf(key);
    if (key !== "all" && !option && !previewEmpty) return;
    const prevShown = previewEmpty ? 0 : shownCount(filter);
    filter = key;
    paintPills();
    const n = previewEmpty ? 0 : shownCount(key);
    setCount(n, n >= prevShown, instant);
    if (option && pillsBox) moveJelly(geomOf(option.el), { instant });
    if (announce) live.textContent = countsOn ? `${option ? option.name : ""}: ${countLabel(n)}` : option ? option.name : "";
    if (instant || still) {
      applyFilterInstant();
      return;
    }
    if (rollOn) for (const item of allItems()) {
      put(item.el, "rotate", "none");
      put(item.el, "scale", "none");
    }
    const gbox = grid.getBoundingClientRect();
    const h0 = gbox.height;
    const first = /* @__PURE__ */ new Map();
    for (const item of allItems()) if (item.state !== "gone") {
      const r = item.el.getBoundingClientRect();
      first.set(item, { x: r.left - gbox.left, y: r.top - gbox.top, w: item.el.offsetWidth, h: item.el.offsetHeight, rad: radiusOf(item.el), was: item.state });
    }
    stopGroup("cards");
    stopGroup("grid");
    const leaving = [], staying = [], entering = [];
    for (const item of allItems()) {
      const on = wantOn(item), f = first.get(item);
      item.el.style.transform = "";
      if (on) {
        if (f && f.was === "in" && f.rad === null) {
          staying.push(item);
          parkState(item, true);
        } else {
          entering.push({ item, from: f && f.rad !== null ? f.rad : 0 });
          parkState(item, true);
        }
      } else if (f) {
        leaving.push({ item, f });
      } else parkState(item, false);
    }
    if (empty.state === "in" || leaving.some((x) => x.item === empty)) setEmptyPattern();
    for (const { item, f } of leaving) {
      item.state = "leaving";
      item.el.classList.remove("gone");
      item.el.classList.add("leaving");
      Object.assign(item.el.style, { left: `${f.x}px`, top: `${f.y}px`, width: `${f.w}px`, height: `${f.h}px` });
      item.el.inert = true;
      item.el.setAttribute("aria-hidden", "true");
    }
    layoutGrid();
    const h1 = grid.offsetHeight;
    for (const item of staying) {
      const f = first.get(item);
      const dx = f.x - item.el.offsetLeft, dy = f.y - item.el.offsetTop;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) continue;
      if (lite) {
        track("cards", animate(item.el, [{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], FLIP_MS, 0, FLIP_EASE));
        continue;
      }
      track("cards", animate(item.el, [{ transform: `translate(${dx}px,${dy}px)` }, { transform: "none" }], FLIP_MS, FLIP_AT, FLIP_EASE));
    }
    for (const { item, f } of leaving) {
      const r0 = f.rad !== null ? f.rad : item.rmax;
      item.el.style.transformOrigin = `${item.dx}px ${item.dy}px`;
      const done = () => {
        if (item.state === "leaving") parkState(item, false);
      };
      if (lite) {
        done();
        continue;
      }
      const anim = track("cards", animate(item.el, [
        { clipPath: circle(item, r0), transform: "none" },
        { clipPath: circle(item, 0), transform: "scale(.96)" }
      ], SHRINK_MS * clamp(r0 / (item.rmax || 1), 0.3, 1), 0, SHRINK_EASE, "forwards"));
      if (anim) anim.addEventListener("finish", () => {
        done();
        anim.cancel();
      });
      else done();
    }
    entering.sort((a, b) => a.item.el.offsetTop - b.item.el.offsetTop || a.item.el.offsetLeft - b.item.el.offsetLeft);
    measureDotsFor(entering.map((x) => x.item));
    const step = entering.length > 1 ? Math.min(GROW_STEP, GROW_SPREAD / (entering.length - 1)) : 0;
    entering.forEach(({ item, from }, i) => {
      if (lite) return;
      track("cards", animate(item.el, [{ clipPath: circle(item, from) }, { clipPath: circle(item, item.rmax) }], GROW_MS, GROW_AT + i * step, GROW_EASE));
    });
    if (Math.abs(h1 - h0) > 0.5) {
      const anim = track("grid", animate(grid, [{ height: `${h0}px` }, { height: `${h1}px` }], HEIGHT_MS, h1 < h0 && !lite ? FLIP_AT : 0, EASE));
      if (anim) anim.addEventListener("finish", () => relayout());
    }
    if (rollOn) {
      cacheRoll();
      roll();
    }
  }
  function measureDotsFor(list) {
    for (const item of list) measureDot(item);
  }
  function setDur(next, { instant = false, announce = false } = {}) {
    if (!durOn || next < 0 || next >= durs.length) return;
    const prev = durIdx;
    durIdx = next;
    paintDur();
    if (seg) moveSlider({ x: segs[next].offsetLeft, w: segs[next].offsetWidth }, instant);
    if (announce) live.textContent = sayWith("prices", durs[next].label);
    if (still || instant || prev === next) {
      stopGroup("price");
      for (const c of cards) {
        parkPrices(c);
        rowsCls(c.trows, durIdx);
      }
      return;
    }
    const order = cards.filter((c) => c.state === "in").sort((a, b) => a.el.offsetTop - b.el.offsetTop || a.el.offsetLeft - b.el.offsetLeft);
    const rank = new Map(order.map((c, i) => [c, i]));
    const plans = [];
    for (const c of cards) {
      const delay0 = (rank.get(c) ?? 0) * CARD_STEP;
      const wh = c.pw ? c.pw.offsetHeight : 0;
      const chars = c.rows.map((row) => [...row.children].map((ch) => ({ y: tyOf(ch), live: ch.getAnimations().length > 0 })));
      const trows = c.trows.map((row) => tyOf(row));
      plans.push({ c, delay0, wh, chars, trows });
    }
    stopGroup("price");
    for (const { c, delay0, wh, chars, trows } of plans) {
      parkPrices(c);
      rowsCls(c.trows, durIdx);
      if (rank.has(c) === false) continue;
      const up = next > prev, oldRow = c.pw ? c.rowOf[prev] : -1, newRow = c.pw ? c.rowOf[next] : -1;
      if (oldRow !== newRow) c.rows.forEach((row, i) => {
        if (i !== oldRow && i !== newRow) return;
        const to = i === newRow ? 0 : up ? -wh : wh;
        const list = [...row.children];
        list.forEach((ch, j) => {
          const from = i === newRow && !chars[i][j].live ? up ? wh : -wh : chars[i][j].y;
          if (Math.abs(from - to) < 0.5) return;
          track("price", animate(ch, [{ transform: `translateY(${from}px)` }, { transform: `translateY(${to}px)` }], CHAR_MS, delay0 + (list.length - 1 - j) * CHAR_STEP, CHAR_EASE));
        });
      });
      const th = c.tw ? c.tw.offsetHeight * 1.15 : 0;
      c.trows.forEach((row, i) => {
        const to = i === durIdx ? 0 : i < durIdx ? -th : th, from = trows[i];
        if (Math.abs(from - to) < 0.5) return;
        track("price", animate(row, [{ transform: `translateY(${from}px)` }, { transform: `translateY(${to}px)` }], CHAR_MS, delay0, ROW_EASE));
      });
    }
  }
  function roving(list, onPick) {
    list.forEach((btn, i) => {
      scope.listen(btn, "click", () => onPick(i, false));
      scope.listen(btn, "keydown", (event) => {
        const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        let to = null;
        if (event.key in keys) to = clamp(i + keys[event.key], 0, list.length - 1);
        else if (event.key === "Home") to = 0;
        else if (event.key === "End") to = list.length - 1;
        if (to === null) return;
        event.preventDefault();
        if (to !== i) {
          onPick(to, true);
          list[to].focus();
        }
      });
    });
  }
  roving(pills, (i) => {
    const was = previewEmpty;
    previewEmpty = false;
    if (options[i].key !== filter || was) setFilter(options[i].key, { announce: true });
  });
  roving(segs, (i) => {
    if (i !== durIdx) setDur(i, { announce: true });
  });
  const pulse = (card) => {
    if (still || lite || !card.ring) return;
    animate(card.ring, [{ transform: "scale(1)" }, { transform: "scale(4.2)" }], 360, 0, "cubic-bezier(.2,.6,.3,1)", "none");
  };
  for (const card of cards) {
    scope.listen(card.el, "pointerenter", (event) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") pulse(card);
    });
    if (card.book) {
      scope.listen(card.book, "focus", () => {
        card.el.classList.add("hov");
        pulse(card);
      });
      scope.listen(card.book, "blur", () => card.el.classList.remove("hov"));
    }
  }
  function playHead(instant) {
    if (instant || still || !ctl.childElementCount) return;
    if (lite) {
      animate(ctl, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
      return;
    }
    pills.forEach((btn, i) => animate(btn, [
      { opacity: 0, transform: `translateY(${IN_PX}px) scale(.92)` },
      { opacity: 1, transform: `translateY(${IN_PX * 0.45}px) scale(.965)`, offset: 0.4 },
      { opacity: 1, transform: "none" }
    ], IN_MS, i * IN_STEP, EASE));
    const current = optionOf(filter);
    if (current && jelly) {
      const to = geomOf(current.el), c = capOf(to.h);
      animate(jelly, [{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 1 }], IN_MS, options.indexOf(current) * IN_STEP, "linear");
      moveJelly(to, { from: { ...to, L: to.L, R: to.L + 2 * c } });
    }
    const dg = ctl.querySelector(".dg");
    if (dg) animate(dg, [{ opacity: 0, transform: `translateY(${durationEntrance}px)` }, { opacity: 1, transform: `translateY(${durationEntrance / 3}px)`, offset: 0.4 }, { opacity: 1, transform: "none" }], IN_MS + 80, Math.min(pills.length, 4) * IN_STEP, EASE);
  }
  function playCards(instant) {
    if (instant || still) return;
    if (lite) {
      animate(grid, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
      return;
    }
    const list = allItems().filter((item) => item.state === "in").sort((a, b) => a.el.offsetTop - b.el.offsetTop || a.el.offsetLeft - b.el.offsetLeft);
    measureDotsFor(list);
    const step = list.length > 1 ? Math.min(CARD_IN_STEP, CARD_IN_SPREAD / (list.length - 1)) : 0;
    list.forEach((item, i) => {
      const at = i * step;
      track("cards", animate(item.el, [{ clipPath: circle(item, 0) }, { clipPath: circle(item, item.rmax) }], GROW_MS, at, GROW_EASE));
      const pat = item.el.querySelector(".pat");
      if (!pat) return;
      pat.querySelectorAll(".d").forEach((el) => animate(el, [{ strokeDasharray: "1 1", strokeDashoffset: "1" }, { strokeDasharray: "1 1", strokeDashoffset: "0" }], DRAW_MS, at + DRAW_AT, "cubic-bezier(.3,.6,.3,1)"));
      pat.querySelectorAll(".f").forEach((el, j) => animate(el, [{ transform: "scale(0)" }, { transform: "none" }], 260, at + DRAW_AT + 120 + j * 30, "cubic-bezier(.3,1.5,.5,1)"));
    });
  }
  function playExtras(instant) {
    if (instant || still || !chips.length) return;
    if (lite) {
      animate(extras, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
      return;
    }
    chips.forEach((chip, i) => animate(chip, [
      { opacity: 0, transform: `translateY(${IN_PX}px) scale(.92)` },
      { opacity: 1, transform: `translateY(${IN_PX * 0.45}px) scale(.965)`, offset: 0.4 },
      { opacity: 1, transform: "none" }
    ], IN_MS, i * CHIP_STEP, EASE));
  }
  const pendOf = (key) => lite ? "pendl" : "pend";
  const entries = [
    { key: "head", el: head, pend: ctl, play: playHead },
    { key: "cards", el: gw, pend: lite ? gw : grid, play: playCards },
    { key: "extras", el: extras, pend: extras, play: playExtras }
  ];
  for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
  function begin(entry, instant) {
    entry.state = "done";
    memo.add(entry.key);
    entry.pend.classList.remove(pendOf(entry.key));
    entry.play(instant);
  }
  function prime() {
    if (still) {
      for (const entry of entries) {
        entry.state = "done";
        memo.add(entry.key);
      }
      return;
    }
    const vh = window.innerHeight;
    for (const entry of entries) {
      if (entry.state === "done") continue;
      const r = entry.el.getBoundingClientRect();
      if (r.top >= vh) {
        entry.state = "pending";
        entry.pend.classList.add(pendOf(entry.key));
      } else if (r.bottom > 0) begin(entry, false);
      else {
        entry.state = "done";
        memo.add(entry.key);
      }
    }
  }
  let rewound = false;
  ctx.replayOnReturn?.(() => {
    if (still) return;
    finishAll();
    jellyRun = null;
    rewound = true;
    for (const entry of entries) {
      entry.state = "pending";
      memo.delete(entry.key);
      entry.pend.classList.add(pendOf(entry.key));
    }
  });
  function triggers(instant) {
    const vh = window.innerHeight;
    for (const entry of entries) {
      if (entry.state !== "pending") continue;
      const r = entry.el.getBoundingClientRect();
      if (rewound) {
        if (Math.min(r.bottom, vh) - Math.max(r.top, 0) >= SHOW_AT[entry.key] * Math.min(r.height, vh)) begin(entry, instant);
        continue;
      }
      if (r.bottom <= 0) begin(entry, true);
      else if (vh - r.top >= SHOW_AT[entry.key] * Math.min(r.height, vh)) begin(entry, instant);
    }
  }
  function settleAll() {
    for (const entry of entries) if (entry.state === "pending") begin(entry, true);
    finishAll();
    jellyRun = null;
  }
  let cols = 4;
  function layoutGrid() {
    const w = grid.clientWidth || wrap.clientWidth;
    cols = narrow ? 1 : w >= 1180 ? 4 : w >= 860 ? 3 : w >= 600 ? 2 : 1;
    const few = !narrow && cards.length > 0 && cards.length < cols;
    if (few) cols = cards.length;
    const gw2 = few ? Math.min(w, cols * 420 + 20 * (cols - 1)) : w;
    grid.style.maxInlineSize = few ? `${gw2}px` : "";
    grid.style.setProperty("--cols", String(cols));
    grid.style.setProperty("--cw", `${Math.max(120, (gw2 - 20 * (cols - 1)) / cols)}px`);
    emptyEl.style.gridColumn = `span ${Math.min(2, cols)}`;
  }
  function layout() {
    layoutGrid();
    for (const c of cards) if (c.pw && c.pw.offsetHeight) c.pw.style.setProperty("--wh", `${c.pw.offsetHeight + 2}px`);
    const current = optionOf(filter);
    if (current && jelly && !jellyRun) moveJelly(geomOf(current.el), { instant: true });
    if (seg && segs[durIdx]) moveSlider({ x: segs[durIdx].offsetLeft, w: segs[durIdx].offsetWidth }, true);
    measureDots();
    if (rollOn) cacheRoll();
  }
  const rollCards = [];
  const written = /* @__PURE__ */ new WeakMap();
  const put = (el, prop, value) => {
    if (!el) return;
    let seen = written.get(el);
    if (!seen) {
      seen = {};
      written.set(el, seen);
    }
    if (seen[prop] === value) return;
    seen[prop] = value;
    if (prop.startsWith("--")) el.style.setProperty(prop, value);
    else el.style[prop] = value;
  };
  const dgEl = ctl.querySelector(".dg");
  const chipsBox = extras.querySelector(".chips");
  const topEl = head.querySelector(".top"), hlEl = head.querySelector(".hl"), hrEl = head.querySelector(".hr");
  const chipBase = rgbOf(plan.ti), chipLit = [1, 2, 3, 4, 5].map((n) => rgbOf(plan[`c${n}`]));
  let rollQueued = false;
  function cacheRoll() {
    rollCards.length = 0;
    const lefts = [];
    for (const item of allItems()) {
      if (item.state !== "in") continue;
      const x = item.el.offsetLeft;
      rollCards.push({ item, rt: item.el.offsetTop, rh: item.el.offsetHeight, x, bh: item.band ? item.band.offsetHeight : 0 });
      if (!lefts.some((l) => Math.abs(l - x) < 4)) lefts.push(x);
    }
    lefts.sort((a, b) => a - b);
    for (const rc of rollCards) rc.col = narrow ? 0 : Math.max(0, lefts.findIndex((l) => Math.abs(l - rc.x) < 4));
  }
  function queueRoll() {
    if (!rollOn || rollQueued) return;
    rollQueued = true;
    scope.frame(roll);
  }
  function roll() {
    rollQueued = false;
    if (!rollOn || !scope.alive) return;
    const vh = window.innerHeight || 1;
    const cr = chapter.getBoundingClientRect();
    if (cr.bottom < -0.5 * vh || cr.top > 1.5 * vh) return;
    const gr = grid.getBoundingClientRect();
    const pr = pillsBox ? pillsBox.getBoundingClientRect() : null;
    const dr = dgEl ? dgEl.getBoundingClientRect() : null;
    const xr = chipsBox ? chipsBox.getBoundingClientRect() : null;
    const tr = topEl ? topEl.getBoundingClientRect() : null;
    const room2 = Math.max(0, document.documentElement.scrollHeight - vh - window.scrollY) / vh;
    const reach = (t, start, end) => {
      const stop = Math.min(end, t + room2), from = Math.min(start, stop - 0.05);
      return stop <= from ? 1 : clamp((t - from) / (stop - from));
    };
    const tiltIn = narrow ? TILT_IN_N : TILT_IN, tiltOut = narrow ? TILT_OUT_N : TILT_OUT;
    const rollOutPx = narrow ? NARROW_TILT_EDGE_PX : ROLL_OUT * vh;
    put(grid, "perspectiveOrigin", `50% ${Math.round(vh / 2 - gr.top)}px`);
    for (const rc of rollCards) {
      const { item } = rc;
      if (item.state !== "in") continue;
      const top2 = gr.top + rc.rt, bottom = top2 + rc.rh, lag = rc.col * COL_LAG;
      const ein = smooth(narrow ? clamp((vh - top2) / NARROW_TILT_EDGE_PX) : reach((vh - top2) / vh, lag, ROLL_IN));
      const eout = smooth(clamp((rollOutPx - bottom) / rollOutPx));
      const a = tiltIn * (1 - ein) - tiltOut * eout, s = 1 - ROLL_SCALE * Math.max(1 - ein, eout);
      put(item.el, "rotate", Math.abs(a) < 0.05 ? "none" : `x ${a.toFixed(2)}deg`);
      put(item.el, "scale", s > 0.9995 ? "none" : s.toFixed(4));
      if (!item.art) continue;
      const v = clamp((top2 + rc.rh / 2 - vh / 2) / (vh / 2 + rc.rh / 2), -1, 1);
      if (item.artImg) {
        put(item.art, "scale", String(IMG_ZOOM));
        put(item.art, "translate", `0 ${(-v * IMG_SHIFT * rc.bh).toFixed(1)}px`);
      } else {
        put(item.art, "translate", `0 ${(-v * PAT_SHIFT * rc.bh).toFixed(1)}px`);
        put(item.art, "rotate", `${(v * PAT_TURN).toFixed(2)}deg`);
        put(item.art, "--pv", v.toFixed(3));
      }
    }
    if (tr) {
      const e = easeOut(reach((vh - tr.top) / vh, 0, RISE_SPAN));
      put(hlEl, "translate", e > 0.999 ? "none" : narrow ? `0 ${((1 - e) * HEAD_RISE).toFixed(1)}px` : `${(-(1 - e) * HEAD_SLIDE).toFixed(1)}px 0`);
      put(hrEl, "translate", e > 0.999 ? "none" : narrow ? `0 ${((1 - e) * HEAD_RISE).toFixed(1)}px` : `${((1 - e) * HEAD_SLIDE).toFixed(1)}px 0`);
    }
    if (pr) {
      const t = (vh - pr.top) / vh, current = optionOf(filter);
      pills.forEach((btn, i) => {
        const e = easeOut(reach(t, i * PILL_LAG, i * PILL_LAG + RISE_SPAN));
        const value = e > 0.999 ? "none" : `0 ${((1 - e) * PILL_RISE).toFixed(1)}px`;
        put(btn, "translate", value);
        if (jelly && current && current.el === btn) put(jelly, "translate", value);
      });
    }
    if (dr) {
      const k = Math.min(pills.length, 4) * PILL_LAG, e = easeOut(reach((vh - dr.top) / vh, k, k + RISE_SPAN));
      put(dgEl, "translate", e > 0.999 ? "none" : narrow ? `0 ${((1 - e) * durationRise).toFixed(1)}px` : `${((1 - e) * DG_SLIDE).toFixed(1)}px 0`);
    }
    if (xr) {
      const t = (vh - xr.top) / vh;
      const f = reach(t, 0.05, 1 + xr.height / vh) * (chips.length + 1.2) - 0.6;
      chips.forEach((chip, i) => {
        const w = clamp(1 - Math.abs(f - i)) * CHIP_LIT;
        put(chip, "backgroundColor", w < 0.01 ? "" : hexOf(mixRgb(chipLit[i % 5], chipBase, w)));
        const e = easeOut(reach(t, i * CHIP_LAG, i * CHIP_LAG + RISE_SPAN));
        put(chip, "translate", e > 0.999 ? "none" : `0 ${((1 - e) * CHIP_RISE).toFixed(1)}px`);
        put(chip.querySelector(".plus"), "rotate", e > 0.999 ? "none" : `${(-(1 - e) * PLUS_TURN).toFixed(1)}deg`);
      });
    }
  }
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
    prevY = eventY = y;
    lastEventAt = performance.now();
    queueRoll();
    if (!still) {
      if (jump) {
        triggers(true);
        finishAll();
      } else triggers(false);
    }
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
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  const relayout = () => {
    const y = window.scrollY;
    if (!groups.grid.size) grid.style.height = "";
    layout();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    queueRoll();
    if (!still) triggers(false);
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
  paintPills();
  for (const item of allItems()) parkState(item, wantOn(item));
  setEmptyPattern();
  setCount(shownCount(filter), true, true);
  if (durOn) {
    paintDur();
    for (const c of cards) {
      parkPrices(c);
      rowsCls(c.trows, durIdx);
    }
  }
  lastW = chapter.clientWidth;
  layout();
  prime();
  if (rollOn) roll();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const clearHover = () => {
    for (const c of cards) c.el.classList.remove("hov");
  };
  function resetState({ key = startKey, dur = startDur, emptyPreview = false } = {}) {
    settleAll();
    clearHover();
    previewEmpty = emptyPreview;
    if (durOn) setDur(dur, { instant: true });
    setFilter(key, { instant: true });
    layout();
  }
  const firstCatWithCards = (wantN) => cats.some((c) => c.n === wantN) && cards.some((c) => c.n === wantN) ? wantN : cats.find((c) => cards.some((x) => x.n === c.n))?.n ?? startKey;
  function posFor(key) {
    const vh = window.innerHeight;
    let y;
    if (key === "head") y = docTop(chapter);
    else if (key === "cards" || key === "card-hover") y = docTop(grid) - 0.08 * vh;
    else if (key === "filtered" || key === "empty") y = docTop(ctl.childElementCount ? ctl : grid) - 0.08 * vh;
    else if (key === "length") y = docTop(grid) - 0.16 * vh;
    else if (key === "extras") y = docTop(extras) - 0.3 * vh;
    else y = docTop(chapter);
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    if (key === "filtered") resetState({ key: options.length ? firstCatWithCards(1) : startKey });
    else if (key === "length") resetState({ dur: durs.length - 1 });
    else if (key === "empty") {
      const lonely = cats.find((c) => !cards.some((x) => x.n === c.n));
      if (lonely) resetState({ key: lonely.n });
      else resetState({ emptyPreview: true });
    } else resetState();
    if (key === "card-hover") cards.find((c) => c.state === "in")?.el.classList.add("hov");
    const y = posFor(key);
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
    const key = String(path || "");
    const sm = /^services\.(\d+)(?:\.(\w+))?/.exec(key);
    const cm = /^categories\.(\d+)\./.exec(key);
    const dm = /^durations\.(\d+)\./.exec(key);
    const smCard = sm ? cards.find((c) => c.k === Number(sm[1])) : null;
    if (smCard) {
      const card = smCard;
      const field = sm[2];
      let dur = startDur;
      if (field === "price2" || field === "price3") {
        const i = durs.findIndex((d) => d.n === (field === "price2" ? 1 : 2));
        if (i >= 0) dur = i;
      }
      if (field === "price") {
        const i = durs.findIndex((d) => d.n === 0);
        if (i >= 0) dur = i;
      }
      resetState({ key: options.some((o) => o.key === "all") ? "all" : card.n ?? startKey, dur });
      card.el.classList.add("hov");
      const vh = window.innerHeight;
      scrollToY(Math.min(maxScroll(), Math.max(0, docTop(grid) + card.el.offsetTop + card.el.offsetHeight / 2 - vh / 2)));
    } else if (cm) {
      const n = Number(cm[1]);
      resetState({ key: options.some((o) => o.key === n) ? n : startKey });
      scrollToY(posFor("filtered"));
    } else if (dm) {
      const i = durs.findIndex((d) => d.n === Number(dm[1]));
      resetState({ dur: i >= 0 ? i : startDur });
      scrollToY(posFor("length"));
    } else if (key === "naText") {
      let i = durs.findIndex((_, j) => cards.some((c) => c.priced && !c.has[j]));
      if (cards.some((c) => c.priced && !c.has[startDur])) i = startDur;
      resetState({ dur: i >= 0 ? i : startDur });
      const card = cards.find((c) => c.el.classList.contains("dim"));
      const vh = window.innerHeight;
      scrollToY(card ? Math.min(maxScroll(), Math.max(0, docTop(grid) + card.el.offsetTop + card.el.offsetHeight / 2 - vh / 2)) : posFor("cards"));
    } else if (/^(emptyText|emptyCta)(\.|$)/.test(key)) scrollToY(locate("empty"));
    else if (/^(addonsTitle|addons|footnote|cta)(\.|$)/.test(key)) scrollToY(locate("extras"));
    else scrollToY(locate("head"));
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  CATS,
  DEFAULT_ADDONS,
  DEFAULT_SERVICES,
  DURS,
  MAX_ADDONS,
  MAX_SERVICES,
  MIN_ADDONS,
  MIN_SERVICES,
  PREVIEW_POINTS,
  SLOTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  setup,
  timeline
};
