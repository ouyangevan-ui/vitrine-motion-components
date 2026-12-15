import { clamp, outCubic, outQuad, inOutQuad } from "./runtime/ease.js";
import { art, cutlery, napkin, TABLE_SET } from "./art.js";
const SECTIONS = 4;
const DIETS = 4;
const MIN_ITEMS = 1;
const MAX_ITEMS = 12;
const DEFAULT_COUNTS = [5, 5, 4, 5];
const SPANS = [["head", 0, 0.53], ["menu", 0.53, 3.59], ["leave", 3.59, 3.82]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.45, menu: 0.1, leave: 0.6 };
const PREVIEW_POINTS = { menu: ["menu", 0.02], filtered: ["menu", 0.02], "filter-none": ["menu", 0.48], "dish-hover": ["menu", 0.05] };
const STAMP_MS = 260, RING_MS = 320, HEAD_STAMP_AT = 200, HEAD_STAMP_STEP = 80;
const MATCH_MS = 380, MATCH_STEP = 30, UNMATCH_MS = 260, PRESS_MS = 180, CHIP_PRESS_MS = 200, FLASH_MS = 120, NOMATCH_MS = 240;
const POLL = 150, STALL = 100;
const EASE = "cubic-bezier(.2,.7,.2,1)", STAMP_EASE = "cubic-bezier(.3,1.4,.5,1)";
const ANGLES = [-6, 4, -3, 5];
const MAX_CHIPS = 4;
const seg = (v, a, b) => clamp((v - a) / (b - a));
const q3 = (v) => Math.round(v * 1e3) / 1e3;
const q1 = (v) => Math.round(v * 10) / 10;
const P_FULL = 0.85;
const DEF = {
  paper: "#fbf7ef",
  ink: "#1d2742",
  muted: "#4f5a73",
  faded: "#686e82",
  accent: "#2c5aa0",
  card: "#ffffff",
  table: "#2b4f8e",
  line: "#e4ddcd",
  line2: "#b9c3d6",
  tint: "#fde3e6",
  sun: "#f6d35b",
  diet1: "#4d7a28",
  diet2: "#276650",
  diet3: "#9a5716",
  diet4: "#2b689a",
  onDiet: "#ffffff",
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
const pushTo = (colour, end, ok) => {
  if (ok(colour)) return colour;
  if (!ok(end)) return end;
  let lo = 0, hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (ok(mixRgb(end, colour, mid))) hi = mid;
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
const justAbove = (tx, pg, min) => {
  let lo = 0, hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (contrast(mixRgb(tx, pg, mid), pg) >= min) hi = mid;
    else lo = mid;
  }
  return mixRgb(tx, pg, hi);
};
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const theme = palette === "theme";
  let pg, tx, mu, fd, acc, cd, ln, l2, tn, sn, tb;
  if (theme) {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const subtle = get("subtle");
    mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
    fd = justAbove(tx, pg, 4.5);
    if (contrast(mu, fd) < 1.18) mu = mixRgb(tx, fd, 0.45);
    acc = get("highlight");
    const surface = get("surface");
    cd = contrast(surface, pg) >= 1.04 ? surface : mixRgb(away(pg), pg, 0.06);
    const rule = get("rule");
    ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
    l2 = mixRgb(tx, pg, 0.32);
    tn = mixRgb(acc, pg, 0.14);
    sn = mixRgb(acc, pg, 0.35);
    const user = rgbOf(style.table);
    const darker = luminance(pg) <= luminance(tx) ? pg : tx, lighter = darker === pg ? tx : pg;
    if (user && hexOf(user) !== DEF.table && contrast(user, pg) >= 1.25 && contrast(user, rgbOf(style.paper) || pg) >= 1.1) tb = user;
    else {
      tb = pushTo(mixRgb(acc, darker, 0.65), mixRgb(darker, BLACK, 0.6), (c) => contrast(lighter, c) >= 3.2);
      if (contrast(tb, pg) < 1.25) {
        const back = pushTo(tb, acc, (c) => contrast(c, pg) >= 1.25);
        if (contrast(lighter, back) >= 3) tb = back;
      }
    }
  } else {
    pg = get("paper");
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("base"), get("text")]), pg, 7);
    const muted = get("muted");
    mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
    const faded = get("faded");
    fd = contrast(faded, pg) >= 4.5 && sameSide(faded, pg, tx) && contrast(faded, pg) < contrast(tx, pg) ? faded : justAbove(tx, pg, 4.5);
    acc = get("accent");
    cd = get("card");
    const line = get("line"), line2 = get("line2");
    ln = within(line, pg, 1.05, 2.6) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
    l2 = within(line2, pg, 1.3, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.32);
    const tint = get("tint"), sun = get("sun");
    tn = sameSide(tint, tx, pg) ? tint : mixRgb(acc, pg, 0.14);
    sn = sameSide(sun, tx, pg) ? sun : mixRgb(acc, pg, 0.35);
    tb = get("table");
    if (contrast(tb, pg) < 1.25) tb = pushTo(tb, tx, (c) => contrast(pg, c) >= 3.2);
  }
  mu = lift(mu, pg, 4.5);
  fd = lift(fd, pg, 4.5);
  const ag = lift(acc, pg, 3);
  let ac = lift(acc, pg, 4.5);
  if (theme && contrast(ac, pg) < 4.5) ac = tx;
  if (contrast(tn, pg) < 1.08) tn = mixRgb(ag, pg, 0.18);
  if (contrast(sn, pg) < 1.25) sn = mixRgb(ag, pg, 0.4);
  tn = fitGround(tn, pg, [[tx, 7], [mu, 4.5], [ac, 4.5]]);
  sn = fitGround(sn, pg, [[tx, 4.5]]);
  const raw = [1, 2, 3, 4].map((n) => get(`diet${n}`));
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  const distinct = raw.every((d, i) => raw.every((e, j) => i === j || gap(d, e) >= 28));
  const diets = distinct ? raw.map((d) => lift(d, pg, 3)) : [3, 4.5, 6.5, 9].map((min) => lift(raw[0], pg, Math.min(min, contrast(away(pg), pg) - 0.2)));
  const pool = [theme ? WHITE : get("onDiet"), WHITE, tx, pg];
  const shared = pool.find((c) => diets.every((d) => contrast(c, d) >= 4.5));
  const onDiets = diets.map((d) => shared || lift(best(d, pool), d, 4.5));
  const bf = lift(best(tx, [pg, theme ? get("base") : get("paper")]), tx, 4.5);
  const hb = lift(best(ag, [pg, tx]), ag, 4.5);
  const lighterOf = luminance(pg) >= luminance(tx) ? pg : tx;
  const st = lift(theme ? lighterOf : contrast(pg, tb) >= contrast(tx, tb) ? pg : tx, tb, 3);
  const mt = mixRgb(st, tb, 0.12), nm = mixRgb(st, tb, 0.3);
  const out = { pg, tx, mu, fd, ac, ag, cd, ln, l2, tn, sn, bf, hb, tb, st, mt, nm };
  diets.forEach((d, i) => {
    out[`d${i + 1}`] = d;
    out[`o${i + 1}`] = onDiets[i];
  });
  for (const key of Object.keys(out)) out[key] = hexOf(out[key]);
  return out;
}
const artColours = (plan) => ({ pg: plan.pg, tx: plan.tx, ac: plan.ag, sun: plan.sn, tint: plan.tn, d1: plan.d1, d2: plan.d2, d3: plan.d3, d4: plan.d4, card: plan.cd, l2: plan.l2, ln: plan.ln });
const BRAND_ART = JSON.stringify(artColours(colourPlan(DEF, "brand")));
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const HAND = 'var(--chapter-font-hand, "Ink Free", "Segoe Print", "Bradley Hand", "Noteworthy", "Chalkboard SE", cursive)';
const LAND = "var(--land,1)", SET = "var(--set,1)";
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};text-align:left;
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--faded);
  outline:0 solid var(--accent);text-decoration-color:var(--card);caret-color:var(--line)}
.chapter.narrow{padding-inline:16px}
.chapter.narrow.n360{padding-inline:20px}
.wrap{max-inline-size:1280px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--tint);border-right-color:var(--sun);border-bottom-color:var(--diet1);
  outline:0 solid var(--diet2);text-decoration-color:var(--diet3);caret-color:var(--diet4)}
.head{border:0 solid var(--onDiet);border-left-color:var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle);
  outline:0 solid var(--rule);text-decoration-color:var(--highlight);caret-color:var(--surface)}
.menu{border:0 solid var(--table)}
.htop{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;align-items:end}
.hl{grid-column:1 / span 7;min-inline-size:0}
.hr{grid-column:8 / span 5;min-inline-size:0;padding-bottom:10px}
.narrow .htop{display:block}
.narrow .hr{margin-top:18px;padding:0}
.eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-ac);overflow-wrap:anywhere}
.edot{flex:none;inline-size:10px;block-size:10px;border-radius:50%;background:var(--k-d1)}
.heading{margin:0;font:400 clamp(44px,5.4cqi,80px)/1.02 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.narrow .heading{font-size:40px;line-height:1.05}
.intro{margin:0;max-inline-size:560px;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .intro{font-size:16px}
.hours{display:flex;align-items:baseline;gap:9px;margin:14px 0 0;font:500 13px/1.45 ${MONO};color:var(--k-tx);overflow-wrap:anywhere}
.hours:first-child{margin-top:0}
.narrow .hours{font-size:12px}
.hdot{flex:none;inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-ag);transform:translateY(-1px)}
.fbar{display:flex;flex-wrap:wrap;align-items:center;gap:12px 10px;margin-top:calc(40px * var(--k-d));padding-top:18px;border-top:1px solid var(--k-ln)}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.flabel{margin-right:4px;font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu)}
.fgroup{display:flex;flex-wrap:wrap;gap:10px}
.fb{display:inline-flex;align-items:center;gap:8px;block-size:40px;margin:0;padding:0 14px 0 6px;box-sizing:border-box;border:1.5px solid var(--k-l2);border-radius:999px;
  background:var(--k-pg);color:var(--k-tx);font:500 14px/1 ${BODY};cursor:pointer;-webkit-tap-highlight-color:transparent;
  transition:background-color .16s,color .16s,border-color .16s}
.narrow .fb{block-size:44px}
.fb:focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.fb[aria-checked="true"]{background:var(--k-tx);border-color:var(--k-tx);color:var(--k-bf)}
.fb[aria-checked="true"] .fchip{box-shadow:0 0 0 2px var(--k-pg)}
.fchip{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;inline-size:28px;block-size:28px;border-radius:50%;
  font:600 11px/1 ${MONO};text-transform:uppercase;letter-spacing:.02em}
.fchip::after{content:"";position:absolute;inset:-1.5px;border-radius:50%;border:1.5px solid var(--cr,currentColor);opacity:0;pointer-events:none}
.fchip.all{box-sizing:border-box;border:1.5px solid currentColor;font-size:12px}
.fl{white-space:nowrap}
.fcount{flex:1 0 auto;text-align:right;font:500 13px/1.3 ${MONO};white-space:nowrap}
.fcount.wrapped{text-align:left}
.fnum{font-variant-numeric:tabular-nums;color:var(--k-tx)}
.fnoun{color:var(--k-fd)}
.sr{position:absolute;left:-9999px;top:auto;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.menu{margin-top:calc(56px * var(--k-d))}
.cdiv{position:relative;block-size:1px;margin:calc(56px * var(--k-d)) 0;background:var(--k-ln)}
.cdiv::before{content:"";position:absolute;left:0;top:-2.5px;inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-l2)}
.cgrid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px}
.cright{grid-column:6 / span 7;grid-row:1;min-inline-size:0}
.track{grid-column:1 / span 5;grid-row:1;align-self:stretch;min-inline-size:0;max-block-size:var(--k-tmax,none)}
.mirror .cright{grid-column:1 / span 7}
.mirror .track{grid-column:8 / span 5}
.narrow .cgrid{display:flex;flex-direction:column}
.narrow .cright{display:contents}
.narrow .ctop{order:1}
.narrow .track{order:2;margin-top:16px;max-block-size:none}
.narrow .list{order:3}
.ctitle{margin:0;font:400 clamp(32px,3.2cqi,48px)/1.05 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.narrow .ctitle{font-size:32px}
.cnote{margin:10px 0 0;max-inline-size:52ch;font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.nox{display:grid;grid-template-rows:0fr;overflow:hidden;clip-path:inset(0 0 100% 0);transition:grid-template-rows .24s ${EASE},clip-path .24s ${EASE}}
.empty .nox{grid-template-rows:1fr;clip-path:inset(0)}
.noi{min-block-size:0;overflow:hidden}
.nop{display:flex;align-items:flex-start;gap:10px;margin:0;padding-top:10px;font:italic 400 0px/0 ${BODY};color:var(--k-tx)}
.empty .nop{font-size:14px;line-height:1.45}
.noc{display:inline-flex;align-items:center;justify-content:center;flex:none;inline-size:22px;block-size:22px;box-sizing:border-box;border-radius:50%;
  border:1.5px solid var(--k-fd);color:var(--k-fd);font:600 12px/1 ${MONO};font-style:normal}
.list{margin-top:calc(22px * var(--k-d))}
.narrow .list{margin-top:20px}
.list.one{max-inline-size:640px}
.sizes{display:flex;justify-content:flex-end;margin:0 0 4px;padding:0 14px;font:500 11px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-fd)}
.dishes{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:calc(10px * var(--k-d)) 40px}
.dishes.two{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:28px}
.dishes.two .dish{padding-inline:12px}
.dishes.two.tight{column-gap:24px}
.dishes.two.tight .dish{padding-inline:10px}
.dishes.two.tight .price{font-size:26px}
.dish{position:relative;isolation:isolate;margin:0;padding:calc(12px * var(--k-d)) 14px;border-radius:var(--k-rm);min-inline-size:0}
.mbg{position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--k-tn);clip-path:circle(0px at 0 0);pointer-events:none}
.l1{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:16px;align-items:baseline}
.l1.np{grid-template-columns:minmax(0,1fr)}
.nw{min-inline-size:0;font:600 17px/1.3 ${BODY}}
.dname{color:var(--k-tx);overflow-wrap:anywhere;transition:color .22s}
.tags{display:inline-block;max-inline-size:100%;margin-left:4px;font:600 9.5px/22px ${MONO};text-transform:uppercase;white-space:normal;vertical-align:2px}
.chip{position:relative;display:inline-flex;align-items:center;justify-content:center;min-inline-size:22px;block-size:22px;padding:0 4px;box-sizing:border-box;border-radius:11px;white-space:nowrap;
  vertical-align:middle;letter-spacing:0;background:var(--cb);color:var(--ct);transform:rotate(var(--ca,var(--r))) scale(var(--cs,1));
  transition:background-color .22s,color .22s,box-shadow .22s}
.chip.other{background:transparent;color:var(--k-tx);box-shadow:inset 0 0 0 1.5px var(--k-tx)}
.chip::after{content:"";position:absolute;inset:-1.5px;border-radius:12.5px;border:1.5px solid var(--cr);opacity:var(--ro,0);transform:scale(var(--rs,1));pointer-events:none}
.chip.over{min-inline-size:0;inline-size:0;block-size:0;padding:0;overflow:hidden;clip-path:inset(50%);border:0;box-shadow:none}
.hv .dish:hover .chip,.dish.hov .chip{transform:translateY(-1px) rotate(0deg);transition:transform .18s ${EASE},background-color .22s,color .22s,box-shadow .22s}
.pw{position:relative;display:inline-block;justify-self:end}
.price{display:block;font:400 30px/1 ${HAND};font-variant-numeric:tabular-nums;color:var(--k-ac);white-space:nowrap;text-align:right;padding:0 .06em;transition:color .22s}
.narrow .price{font-size:26px}
.go .price{clip-path:polygon(-30% 0,calc(var(--wx,114) * 1%) 0,calc((var(--wx,114) - 14) * 1%) 100%,-30% 100%)}
.go .w1 .price{clip-path:none}
.nib{position:absolute;left:calc((var(--wx,114) - 9.8) * 1%);top:70%;inline-size:7px;block-size:7px;border-radius:50%;background:var(--k-ac);
  transform:translate(-50%,-50%) scale(var(--ns,1));opacity:var(--no,0);pointer-events:none}
.ul{position:absolute;left:-5px;bottom:-11px;inline-size:calc(100% + 10px);block-size:10px;overflow:visible;pointer-events:none;
  clip-path:inset(0 calc((1 - var(--uv,1)) * 100%) 0 0)}
.ul path{fill:none;stroke:var(--k-ac);stroke-width:2px;stroke-linecap:round;vector-effect:non-scaling-stroke;transition:stroke-width .16s,stroke .22s}
.hv .dish:hover .ul path,.dish.hov .ul path{stroke-width:3px}
.desc{margin:6px 0 0;font:400 15px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;transition:color .22s}
.narrow .desc{font-size:14px}
.badge{position:relative;isolation:isolate;display:inline-flex;align-items:center;block-size:22px;margin-top:8px;padding:0 8px 0 13px;
  font:400 15px/1 ${HAND};color:var(--k-tx);white-space:nowrap;transform-origin:right center;
  transform:translateY(calc(-3px * (1 - var(--bt,1)))) rotate(calc(-8deg + 6deg * var(--bt,1)))}
.badge::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--k-sn);clip-path:polygon(0 0,100% 0,100% 100%,0 100%,6px 50%)}
.dim .dname,.dim .desc,.dim .price{color:var(--k-fd)}
.dim .ul path{stroke:var(--k-fd)}
.dim .chip,.dim .chip.other{background:var(--k-pg);color:var(--k-fd);box-shadow:inset 0 0 0 1.5px var(--k-fd)}
.table{position:relative;inline-size:100%;block-size:var(--k-th,560px);box-sizing:border-box;border-radius:var(--k-r);overflow:hidden;isolation:isolate;background:var(--k-tb)}
.chapter:not(.narrow):not(.still) .table{position:sticky;top:var(--k-stk,48px)}
.tnum{position:absolute;left:22px;top:14px;overflow:hidden;font:400 72px/1 ${DISPLAY};color:var(--k-nm);font-variant-numeric:tabular-nums;pointer-events:none}
.narrow .tnum{left:16px;top:10px;font-size:52px}
.tnum>span{display:block;transform:translateY(calc(24px * (1 - ${SET})))}
.mat{position:absolute;left:50%;top:var(--k-pcy);inline-size:calc(var(--k-u) * .76);aspect-ratio:1;border-radius:50%;background:var(--k-mt);
  transform:translate(-50%,-50%) scale(calc(.86 + .14 * ${SET}))}
.cut{position:absolute;top:var(--k-pcy);inline-size:calc(var(--k-u) * .09);block-size:calc(var(--k-u) * .6);pointer-events:none}
.cut>svg,.nap>svg{display:block;inline-size:100%;block-size:100%}
.cut.l{left:calc(50% - var(--k-u) * .435);transform:translate(-50%,-50%) translateX(calc(-48px * (1 - ${SET}))) rotate(calc(-6deg * (1 - ${SET})))}
.cut.r{left:calc(50% + var(--k-u) * .435);transform:translate(-50%,-50%) translateX(calc(48px * (1 - ${SET}))) rotate(calc(6deg * (1 - ${SET})))}
.nap{position:absolute;left:calc(50% - var(--k-u) * .52);top:calc(var(--k-pcy) + var(--k-u) * .1);inline-size:calc(var(--k-u) * .28);aspect-ratio:1;
  transform-origin:30% 30%;transform:rotate(calc(-10deg + 7deg * ${SET}));pointer-events:none}
.shade{position:absolute;left:50%;top:var(--k-pcy);inline-size:calc(var(--k-u) * .6);aspect-ratio:1;border-radius:50%;background:rgb(0 0 0 / .3);filter:blur(18px);
  transform:translate(-50%,-50%) translateY(calc(46px - 36px * ${LAND})) scale(calc(1.25 - .25 * ${LAND}));opacity:calc(.25 + .3 * ${LAND});pointer-events:none}
.dishon{position:absolute;left:50%;top:var(--k-pcy);inline-size:calc(var(--k-u) * .7);aspect-ratio:1;
  transform:translate(-50%,-50%) translateY(calc(var(--k-th) * -.62 * (1 - ${LAND}))) rotate(calc(var(--k-tilt,-12deg) * (1 - ${LAND}))) scale(calc((1.14 - .14 * ${LAND}) * var(--sq,1)));
  transition:filter .24s}
.photo .shade,.photo .dishon{top:var(--k-ccy);inline-size:var(--k-cw);aspect-ratio:4 / 5;border-radius:var(--k-rc)}
.photo .dishon{--k-tilt:-4deg;box-sizing:border-box;padding:8px;background:var(--k-cd)}
.dishon>.ph{position:absolute;inset:0;inline-size:100%;block-size:100%}
.photo .dishon>.ph{inset:8px;inline-size:auto;block-size:auto;border-radius:var(--k-ri);overflow:hidden}
.ph>img,.ph>video,.ph>.art{display:block;inline-size:100%;block-size:100%}
.ph>.art{position:absolute;inset:0;pointer-events:none}
.empty .dishon{filter:grayscale(.6)}
.steam{position:absolute;left:50%;top:0;overflow:visible;pointer-events:none;z-index:2;
  transform:translate(-50%,0) translateY(calc(var(--k-th) * var(--sy,-.12)));opacity:var(--so,1)}
.steam path{fill:none;stroke:var(--k-st);stroke-width:var(--sw,6px);stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0}
.steam path:nth-child(1){stroke-dashoffset:var(--d0,0);transform:translateX(var(--x0,0px))}
.steam path:nth-child(2){stroke-dashoffset:var(--d1,0);transform:translateX(var(--x1,0px))}
.steam path:nth-child(3){stroke-dashoffset:var(--d2,0);transform:translateX(var(--x2,0px))}
.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:calc(72px * var(--k-d));padding-top:28px;border-top:1px solid var(--k-ln)}
.fnote{flex:1 1 360px;margin:0;max-inline-size:620px;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.btns{display:flex;flex-wrap:wrap;align-items:center;gap:16px 24px}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:48px;padding:12px 24px;box-sizing:border-box;border-radius:var(--k-rb);
  background:var(--k-tx);color:var(--k-bf);font:600 15px/1.2 ${BODY};text-decoration:none;transition:background-color .2s,color .2s,transform .12s}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s ${EASE}}
a.cta:hover,a.cta:focus-visible{background:var(--k-ag);color:var(--k-hb)}
a.cta:hover svg,a.cta:focus-visible svg{transform:translateX(3px)}
a.cta:active{transform:scale(.98)}
.cta2{display:inline-block;padding:4px 0;font:600 15px/1.2 ${BODY};color:var(--k-tx);text-decoration:underline;text-decoration-color:var(--k-ag);
  text-decoration-thickness:1.5px;text-underline-offset:5px;transition:text-decoration-thickness .16s}
a.cta2:hover,a.cta2:focus-visible{text-decoration-thickness:3px}
.root :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.narrow .foot{flex-direction:column;align-items:stretch}
.narrow .fnote{flex:none}
.narrow .btns{flex-direction:column;align-items:stretch}
.narrow .cta{inline-size:100%}
.narrow .cta2{align-self:flex-start}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
@media print{.table{position:static!important}
  .table,.pw,.chip,.badge{--land:1!important;--set:1!important;--sq:1!important;--sy:-.12!important;--so:1!important;--sw:6px!important;--d0:0!important;--d1:0!important;--d2:0!important;
    --x0:0px!important;--x1:0px!important;--x2:0px!important;--wx:114!important;--uv:1!important;--no:0!important;--cs:1!important;--ca:var(--r)!important;--rs:1!important;--ro:0!important;--bt:1!important}
  .go .price{clip-path:none!important}}
`;
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const UNDERLINE = '<svg class="ul" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M1 7.6 C 30 8.6, 64 5.8, 99 2.4"/></svg>';
function wisps(W, H) {
  const out = [];
  [[0.27, 0.16, 1], [0.5, 0.03, -1], [0.73, 0.12, 1]].forEach(([fx, ft, dir]) => {
    const x = fx * W, a = W * 0.085 * dir, y0 = H - 4, y3 = ft * H + 4, span = y0 - y3;
    out.push(`M${q1(x)} ${q1(y0)} C ${q1(x - a)} ${q1(y0 - span * 0.24)}, ${q1(x + a)} ${q1(y0 - span * 0.42)}, ${q1(x)} ${q1(y0 - span * 0.56)} S ${q1(x - a * 0.9)} ${q1(y0 - span * 0.86)}, ${q1(x + a * 0.25)} ${q1(y3)}`);
  });
  return out;
}
const filled = (value) => String(value ?? "").trim().length > 0;
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
const defaultMediaSrc = (k) => new URL(`./media/section-${k + 1}.svg`, import.meta.url).href;
let uid = 0;
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const go = !still && !lite;
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 20, 0, 28);
  const filterOn = motion.filter !== false;
  const steamOn = motion.steam !== false;
  const mirror = motion.mirror === true;
  const hostW = () => host.getBoundingClientRect().width || window.innerWidth;
  const narrow = hostW() < 760;
  const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `ss${++uid}`;
  const plan = colourPlan(config.style, palette);
  const artC = artColours(plan);
  const artDiffers = JSON.stringify(artC) !== BRAND_ART;
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  for (const [cls, on] of [["narrow", narrow], ["n360", narrow && hostW() >= 360], ["still", still], ["lite", lite], ["go", go], ["mirror", mirror], ["hv", hoverable]]) chapter.classList.toggle(cls, on);
  const vars = { "--k-d": String(density), "--k-r": `${radius}px`, "--k-ri": `${Math.max(0, radius - 14)}px`, "--k-rc": `${Math.max(0, radius - 6)}px`, "--k-rm": `${Math.round(radius * 0.6)}px`, "--k-rb": radius >= 20 ? "999px" : `${radius}px` };
  for (const [key, value] of Object.entries(plan)) vars[`--k-${key}`] = value;
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const stash = (path) => {
    const box = hidden(make("span", "stash"));
    box.append(ctx.text("span", "", path));
    return box;
  };
  if (filled(config.a11y?.filter)) chapter.append(stash("a11y.filter"));
  const diets = [];
  for (let i = 0; i < DIETS; i++) {
    const d = config.diets?.[i] || {};
    if (filled(d.code) && filled(d.label)) diets.push({ i, code: String(d.code).trim().toLowerCase(), label: String(d.label).trim() });
  }
  const dietOf = (token) => diets.find((d) => d.code === token.toLowerCase()) || null;
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const htop = make("div", "htop"), hl = make("div", "hl");
  if (filled(config.eyebrow)) {
    const p = make("p", "eyebrow");
    p.append(hidden(make("span", "edot")), ctx.text("span", "", "eyebrow"));
    hl.append(p);
  }
  const heading = ctx.text("h2", "heading", "heading");
  heading.id = `${id}-h`;
  hl.append(heading);
  htop.append(hl);
  if (filled(config.intro) || filled(config.hours)) {
    const hr = make("div", "hr");
    if (filled(config.intro)) hr.append(ctx.text("p", "intro", "intro"));
    if (filled(config.hours)) {
      const p = make("p", "hours");
      p.append(hidden(make("span", "hdot")), ctx.text("span", "", "hours"));
      hr.append(p);
    }
    htop.append(hr);
  }
  head.append(htop);
  const opts = [];
  let fbar = null, fnum = null, fcount = null, live = null;
  const hasAll = filled(config.allLabel);
  const noun = String(config.countNoun ?? "").trim();
  if (filterOn && diets.length) {
    fbar = make("div", "fbar");
    const group = make("div", "fgroup");
    group.setAttribute("role", "radiogroup");
    if (filled(config.filterLabel)) {
      const fl = ctx.text("span", "flabel", "filterLabel");
      fl.id = `${id}-fl`;
      fbar.append(fl);
      group.setAttribute("aria-labelledby", fl.id);
    } else if (filled(config.a11y?.filter)) group.setAttribute("aria-label", String(config.a11y.filter).trim());
    const addOpt = (diet) => {
      const btn = make("button", "fb");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      const chip = make("span", diet ? "fchip" : "fchip all");
      let fl;
      if (diet) {
        chip.style.background = `var(--k-d${diet.i + 1})`;
        chip.style.color = `var(--k-o${diet.i + 1})`;
        chip.style.setProperty("--cr", `var(--k-d${diet.i + 1})`);
        chip.append(ctx.text("span", "", `diets.${diet.i}.code`));
        fl = ctx.text("span", "fl", `diets.${diet.i}.label`);
      } else {
        hidden(chip).textContent = "★";
        fl = ctx.text("span", "fl", "allLabel");
      }
      btn.append(chip, fl);
      group.append(btn);
      const opt = { diet, btn, chip, fl };
      opts.push(opt);
      scope.listen(btn, "click", () => choose(opt, true));
    };
    if (hasAll) addOpt(null);
    for (const diet of diets) addOpt(diet);
    scope.listen(group, "keydown", onKey);
    fbar.append(group);
    fcount = make("span", "fcount");
    fnum = make("span", "fnum");
    fcount.append(fnum, document.createTextNode(" "));
    fcount.append(ctx.text("span", "fnoun", "countNoun"));
    fbar.append(fcount);
    live = make("div", "sr");
    live.setAttribute("aria-live", "polite");
    fbar.append(live);
    head.append(fbar);
  }
  const menu = make("div", "menu");
  menu.dataset.actBlock = "menu";
  const cats = [];
  const noneDiet = diets[2] || diets[diets.length - 1] || null;
  const tokensOf = (item) => String(item?.tags ?? "").trim().split(/\s+/).filter(Boolean);
  const rendered = [];
  const secOk = (k) => {
    const s = config.sections?.[k] || {};
    return filled(s.title) && (Array.isArray(s.items) ? s.items : []).some((d) => filled(d?.name));
  };
  const anySec = Array.from({ length: SECTIONS }, (_, k) => secOk(k)).some(Boolean);
  for (let k = 0; k < SECTIONS; k++) if (secOk(k) || !anySec && k === 0) rendered.push(k);
  const emptyUnder = (k, diet) => diet && !(config.sections?.[k]?.items || []).slice(0, MAX_ITEMS).some((it) => tokensOf(it).some((t) => t.toLowerCase() === diet.code));
  const demoK = rendered.find((k) => emptyUnder(k, noneDiet)) ?? (rendered.includes(2) ? 2 : rendered[rendered.length - 1]);
  let numFmt;
  try {
    numFmt = new Intl.NumberFormat(document.documentElement.lang || void 0, { minimumIntegerDigits: 2, useGrouping: false });
  } catch {
    numFmt = new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2 });
  }
  for (const k of rendered) {
    const s = config.sections?.[k] || {};
    const el = make("section", "cat");
    el.setAttribute("aria-labelledby", `${id}-c${k}`);
    const cat = { k, el, dishes: [], vars: {}, top: 0, lastP: NaN };
    if (cats.length) el.append(hidden(make("div", "cdiv")));
    const grid = make("div", "cgrid");
    const right = make("div", "cright");
    const top = make("div", "ctop");
    const title = ctx.text("h3", "ctitle", `sections.${k}.title`);
    title.id = `${id}-c${k}`;
    top.append(title);
    if (filled(s.note)) top.append(ctx.text("p", "cnote", `sections.${k}.note`));
    const nox = make("div", "nox"), noi = make("div", "noi"), nop = make("p", "nop");
    cat.noc = hidden(make("span", "noc", "–"));
    const nt = make("span", "not", String(config.noMatchText ?? ""));
    if (k === demoK) ctx.mark(nt, "noMatchText");
    else {
      nt.dataset.fieldCopy = "noMatchText";
      hidden(nop);
    }
    nop.append(cat.noc, nt);
    noi.append(nop);
    nox.append(noi);
    top.append(nox);
    cat.nox = hidden(nox);
    right.append(top);
    const list = make("div", "list");
    if (filled(s.sizes)) list.append(ctx.text("div", "sizes", `sections.${k}.sizes`));
    const ul = make("ul", "dishes");
    const items = Array.isArray(s.items) ? s.items.slice(0, MAX_ITEMS) : [];
    items.forEach((item, n) => {
      const base = `sections.${k}.items.${n}`;
      const li = make("li", "dish");
      const d = { n, li, chips: [], tokens: tokensOf(item), price: null, pw: null, desc: null, badge: null, hit: false, centre: null, top: 0, lastR: NaN, vars: {}, w1: null };
      d.mbg = hidden(make("span", "mbg"));
      li.append(d.mbg);
      const l1 = make("div", "l1");
      const nw = make("div", "nw");
      d.name = ctx.text("span", "dname", `${base}.name`);
      nw.append(d.name);
      if (filled(item?.tags)) {
        nw.append(document.createTextNode(" "));
        const tags = ctx.mark(make("span", "tags"), `${base}.tags`);
        let shown = 0;
        for (const part of String(item.tags).split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            tags.append(document.createTextNode(part));
            continue;
          }
          const diet = dietOf(part);
          const chip = make("span", diet ? "chip" : "chip other", part);
          const angle = ANGLES[shown % ANGLES.length];
          chip.style.setProperty("--r", `${angle}deg`);
          if (diet) {
            chip.style.setProperty("--cb", `var(--k-d${diet.i + 1})`);
            chip.style.setProperty("--ct", `var(--k-o${diet.i + 1})`);
            chip.style.setProperty("--cr", `var(--k-d${diet.i + 1})`);
          } else chip.style.setProperty("--cr", "var(--k-tx)");
          if (shown >= MAX_CHIPS) chip.classList.add("over");
          else d.chips.push({ el: chip, angle, token: part.toLowerCase(), vars: {} });
          shown++;
          tags.append(chip);
        }
        nw.append(tags);
        const names = d.tokens.map((t) => dietOf(t)?.label || t).join(", ");
        nw.append(make("span", "sr", ` (${names})`));
      }
      l1.append(nw);
      if (filled(item?.price)) {
        d.pw = make("span", "pw");
        d.price = ctx.text("span", "price", `${base}.price`);
        d.pw.append(d.price);
        d.pw.insertAdjacentHTML("beforeend", UNDERLINE);
        d.pw.append(hidden(make("span", "nib")));
        l1.append(d.pw);
      } else l1.classList.add("np");
      li.append(l1);
      if (filled(item?.desc)) {
        d.desc = ctx.text("p", "desc", `${base}.desc`);
        li.append(d.desc);
      }
      if (filled(item?.badge)) {
        d.badge = ctx.text("span", "badge", `${base}.badge`);
        li.append(d.badge);
      }
      d.matchNote = make("span", "sr");
      li.append(d.matchNote);
      ul.append(li);
      cat.dishes.push(d);
    });
    list.append(ul);
    right.append(list);
    cat.list = list;
    cat.ul = ul;
    cat.top0 = top;
    cat.right = right;
    if (items.length <= 5) list.classList.add("one");
    const track = make("div", "track");
    const table = make("div", "table");
    const entry = s.media || {};
    const src = typeof entry.src === "string" ? entry.src : "";
    const isDefault = /\/media\/section-\d\.svg(?:[?#].*)?$/.test(src);
    const hasFile = typeof Blob === "function" && entry.file instanceof Blob;
    const plateMode = !src && !hasFile || isDefault;
    table.classList.add(plateMode ? "plate" : "photo");
    const num = hidden(make("div", "tnum"));
    num.append(make("span", "", numFmt.format(cats.length + 1)));
    table.append(num);
    if (plateMode) {
      table.append(hidden(make("div", "mat")));
      const nap = hidden(make("div", "nap"));
      nap.innerHTML = napkin(artC);
      table.append(nap);
      const [lk, rk] = TABLE_SET[k] || [null, null];
      if (lk) {
        const c = hidden(make("div", "cut l"));
        c.innerHTML = cutlery(lk, artC);
        table.append(c);
      }
      if (rk) {
        const c = hidden(make("div", "cut r"));
        c.innerHTML = cutlery(rk, artC);
        table.append(c);
      }
    }
    table.append(hidden(make("div", "shade")));
    const dishon = make("div", "dishon");
    const slot = ctx.slot(`sections.${k}.media`, { className: "ph" });
    const img = slot.querySelector("img, video");
    const ownDefault = src === defaultMediaSrc(k);
    if (plateMode && (!ownDefault || artDiffers || !img)) {
      slot.insertAdjacentHTML("beforeend", art(k, artC, "art"));
      if (img) img.style.opacity = "0";
    }
    if (img && plateMode) {
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
    }
    dishon.append(slot);
    table.append(dishon);
    cat.steam = null;
    if (steamOn) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("class", "steam");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");
      for (let i = 0; i < 3; i++) {
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("pathLength", "1");
        svg.append(p);
      }
      table.append(svg);
      cat.steam = svg;
    }
    track.append(table);
    grid.append(right, track);
    el.append(grid);
    menu.append(el);
    Object.assign(cat, { grid, track, table, plateMode, dishon });
    cats.push(cat);
  }
  const foot = make("footer", "foot");
  foot.dataset.actBlock = "leave";
  if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
  const btns = make("div", "btns");
  for (const [key, cls] of [["cta", "cta"], ["cta2", "cta2"]]) {
    const href = ctx.href(`${key}.link`);
    if (!filled(config[key]?.text) || !href) continue;
    const el = make("a", cls);
    el.href = href;
    el.append(ctx.text("span", "bt", `${key}.text`));
    if (cls === "cta") el.insertAdjacentHTML("beforeend", ARROW);
    btns.append(el);
  }
  if (btns.childElementCount) foot.append(btns);
  wrap.append(head, menu);
  if (!foot.childElementCount) foot.classList.add("bare");
  wrap.append(foot);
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
  function animate(el, frames, duration, delay = 0, easing = EASE, extra = {}) {
    if (!el || typeof el.animate !== "function") return null;
    const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: "backwards", ...extra });
    running.add(anim);
    scope.animation(anim);
    const end = () => running.delete(anim);
    anim.finished.then(end, end);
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
  function stamp(el, angle, at, ring = true) {
    animate(el, [
      { transform: `scale(1.45) rotate(-16deg)` },
      { transform: `scale(.92) rotate(${angle}deg)`, offset: 0.6 },
      { transform: `rotate(${angle}deg)` }
    ], STAMP_MS, at, STAMP_EASE);
    if (ring) animate(el, [{ transform: "scale(1)", opacity: 0.9 }, { transform: "scale(1.7)", opacity: 0 }], RING_MS, at + STAMP_MS * 0.6, "ease-out", { pseudoElement: "::after" });
  }
  let vh = window.innerHeight, maxS = 0, docTop0 = 0, headTop = 0, headBottom = 0, chapterBottom = 0, size = "";
  function measure() {
    vh = window.innerHeight || 900;
    const y = window.scrollY;
    const first = cats[0];
    if (first) {
      for (const cat of cats) {
        const rw = cat.top0.clientWidth;
        const two = !narrow && cat.dishes.length > 6 && rw >= 560;
        const tight = two && (rw - 28) / 2 - 24 < 300;
        cat.ul.classList.toggle("two", two);
        cat.ul.classList.toggle("tight", tight);
        cat.list.classList.toggle("one", !two);
      }
      const tw = first.track.clientWidth || 300;
      const th = Math.max(240, narrow ? Math.min(440, 1.05 * tw) : Math.min(0.74 * vh, 1.15 * tw));
      const u = Math.min(tw, th / 1.1);
      const pcy = 0.58 * th;
      const cw = Math.min(0.78 * tw, 0.64 * th), ccy = 0.56 * th, chh = cw * 1.25;
      const geo = { "--k-tw": tw, "--k-th": th, "--k-u": u, "--k-pcy": pcy, "--k-cw": cw, "--k-ccy": ccy, "--k-stk": Math.max(24, 0.07 * vh), "--k-tmax": th + 0.6 * vh };
      for (const [key2, value] of Object.entries(geo)) chapter.style.setProperty(key2, `${q1(value)}px`);
      const key = [tw, th].map(q1).join("x");
      if (key !== size) {
        size = key;
        const sbP = pcy + 0.02 * u, sbC = ccy - chh / 2 + chh / 3;
        for (const cat of cats) {
          if (!cat.steam) continue;
          const sb = cat.plateMode ? sbP : sbC;
          const W = Math.round(tw * 0.5), H = Math.round(Math.max(60, Math.min(0.46 * th, sb - 0.06 * th)));
          cat.steam.setAttribute("viewBox", `0 0 ${W} ${H}`);
          cat.steam.setAttribute("width", String(W));
          cat.steam.setAttribute("height", String(H));
          cat.steam.style.top = `${q1(sb - H)}px`;
          wisps(W, H).forEach((d, i) => cat.steam.children[i].setAttribute("d", d));
        }
      }
    }
    for (const cat of cats) {
      const br = (narrow ? cat.table : cat.grid).getBoundingClientRect();
      cat.top = br.top + y;
      cat.bottom = br.bottom + y;
      for (const d of cat.dishes) {
        const lr = d.li.getBoundingClientRect();
        d.top = lr.top + y;
        d.bottom = lr.bottom + y;
      }
    }
    const hr = head.getBoundingClientRect(), cr = chapter.getBoundingClientRect();
    headTop = hr.top + y;
    headBottom = hr.bottom + y;
    docTop0 = cr.top + y;
    chapterBottom = cr.bottom + y;
    maxS = Math.max(0, document.documentElement.scrollHeight - vh);
    if (fcount && opts[0]) fcount.classList.toggle("wrapped", fcount.getBoundingClientRect().top > opts[0].btn.getBoundingClientRect().bottom - 2);
  }
  const put = (el, cache, name, value) => {
    if (cache[name] !== value) {
      cache[name] = value;
      el.style.setProperty(name, String(value));
    }
  };
  const px = (v) => `${q1(v)}px`;
  const steamK = narrow ? 0.7 : 1, steamW = narrow ? 5 : 7;
  function paintTable(cat, P) {
    const el = cat.table, c = cat.vars;
    const land = outCubic(seg(P, 0.15, 0.62));
    const sq = P < 0.58 || P > 0.62 ? 1 : P <= 0.6 ? 1 - 0.015 * seg(P, 0.58, 0.6) : 0.985 + 0.015 * seg(P, 0.6, 0.62);
    put(el, c, "--land", q3(land));
    put(el, c, "--sq", q3(sq));
    if (!go) return;
    put(el, c, "--set", q3(outCubic(seg(P, 0.08, 0.4))));
    if (!cat.steam) return;
    const fade = seg(P, 1.1, 1.45), drift = inOutQuad(seg(P, 0.85, 1.1));
    for (let i = 0; i < 3; i++) {
      const grow = outQuad(seg(P, 0.5 + 0.05 * i, 0.75 + 0.05 * i));
      put(el, c, `--d${i}`, q3(1 - grow - fade));
    }
    const sy = P < 0.85 ? -0.08 * outQuad(seg(P, 0.5, 0.85)) : -0.08 - 0.12 * drift;
    put(el, c, "--sy", q3(sy));
    put(el, c, "--x0", px((-6 * drift - 18 * fade) * steamK));
    put(el, c, "--x1", px(4 * drift * steamK));
    put(el, c, "--x2", px((8 * drift + 18 * fade) * steamK));
    put(el, c, "--sw", px(steamW - (steamW - 2) * fade));
    put(el, c, "--so", q3(1 - fade));
  }
  function paintDish(d, R) {
    if (d.pw) {
      const w = inOutQuad(seg(R, 0, 0.55)), wx = -30 + 144 * w, nx = wx - 9.8;
      const on = R > 0.02 && R < 0.53 && nx > 1 && nx < 104;
      put(d.pw, d.vars, "--wx", q1(wx));
      put(d.pw, d.vars, "--no", on ? 1 : 0);
      put(d.pw, d.vars, "--ns", q3(0.6 + 0.4 * seg(R, 0.02, 0.1)));
      put(d.pw, d.vars, "--uv", q3(outQuad(seg(R, 0.5, 0.72))));
      const done = w >= 1;
      if (d.w1 !== done) {
        d.w1 = done;
        d.li.classList.toggle("w1", done);
      }
    }
    const base = d.pw ? 0.6 : 0.1;
    d.chips.forEach((chip, j) => {
      const t = (R - (base + 0.07 * j)) / 0.14;
      const k = outQuad(clamp(t / 0.7));
      const cs = t < 0.7 ? 1.45 - 0.53 * k : 0.92 + 0.08 * seg(t, 0.7, 1);
      const ca = t < 0.7 ? -16 + (chip.angle + 16) * k : chip.angle;
      const rt = seg(t, 0.7, 1.35);
      put(chip.el, chip.vars, "--cs", q3(cs));
      put(chip.el, chip.vars, "--ca", `${q1(ca)}deg`);
      put(chip.el, chip.vars, "--rs", q3(1 + 0.7 * rt));
      put(chip.el, chip.vars, "--ro", rt > 0 && rt < 1 ? q3(0.9 * (1 - rt)) : 0);
    });
    if (d.badge) put(d.badge, d.vars, "--bt", q3(outQuad(seg(R, 0.8, 1))));
  }
  let raf = 0, paintedY = NaN, headDone = memo.has("head") || !go || !fbar;
  const outOf = (item, y) => item.top >= y + vh || item.bottom <= y;
  function lockView(y) {
    for (const cat of cats) {
      if (!outOf(cat, y)) cat.lock = true;
      for (const d of cat.dishes) if (!outOf(d, y)) d.lock = true;
    }
  }
  function progressOf(cat, y) {
    let P = (vh - (cat.top - y)) / vh;
    const top = (vh - (cat.top - maxS)) / vh;
    if (top < P_FULL && top > 0 && P > 0) P = Math.min(P_FULL, P * P_FULL / top);
    if (cat.lock) {
      if (outOf(cat, y)) cat.lock = false;
      else P = Math.max(P, P_FULL);
    }
    return clamp(P, -0.1, 1.6);
  }
  function rowOf(d, y) {
    if (d.lock) {
      if (outOf(d, y)) d.lock = false;
      else return 1;
    }
    const end = Math.min(d.top - 0.62 * vh, maxS), begin = Math.min(d.top - 0.92 * vh, end - 0.12 * vh);
    return end <= begin ? 1 : clamp((y - begin) / (end - begin));
  }
  function paint() {
    raf = 0;
    if (still) return;
    const y = window.scrollY;
    paintedY = y;
    for (const cat of cats) {
      const P = progressOf(cat, y);
      if (P === cat.lastP) continue;
      cat.lastP = P;
      paintTable(cat, P);
    }
    if (go) {
      for (const cat of cats) for (const d of cat.dishes) {
        const R = rowOf(d, y);
        if (R === d.lastR) continue;
        d.lastR = R;
        paintDish(d, R);
      }
    }
    if (!headDone && y + vh > headTop && y < headBottom) {
      headDone = true;
      memo.add("head");
      opts.forEach((opt, i) => stamp(opt.chip, 0, HEAD_STAMP_AT + i * HEAD_STAMP_STEP));
    }
  }
  const schedule = () => {
    if (!raf && !still) raf = requestAnimationFrame(paint);
  };
  scope.add(() => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  });
  function reflow() {
    measure();
    for (const cat of cats) {
      cat.lastP = NaN;
      for (const d of cat.dishes) d.lastR = NaN;
    }
    paint();
  }
  let selected = null;
  const allDishes = () => cats.flatMap((cat) => cat.dishes);
  function setEmpty(cat, on) {
    cat.el.classList.toggle("empty", on);
    if (on) cat.nox.removeAttribute("aria-hidden");
    else cat.nox.setAttribute("aria-hidden", "true");
  }
  const matches = (d, diet) => Boolean(diet) && d.tokens.some((t) => t.toLowerCase() === diet.code);
  const countFor = (diet) => diet ? allDishes().filter((d) => matches(d, diet)).length : allDishes().length;
  const words = (n) => `${n}${noun ? " " + noun : ""}`;
  function centreOf(d, diet) {
    const lr = d.li.getBoundingClientRect();
    const chip = d.chips.find((c) => c.token === diet.code)?.el || d.name;
    const r = chip.getBoundingClientRect();
    return [Math.round(r.left + r.width / 2 - lr.left), Math.round(r.top + r.height / 2 - lr.top)];
  }
  function syncButtons() {
    const checkedIdx = opts.findIndex((opt) => opt.diet === selected);
    opts.forEach((opt, i) => {
      const on = i === checkedIdx;
      opt.btn.setAttribute("aria-checked", on ? "true" : "false");
      opt.btn.tabIndex = on || checkedIdx < 0 && i === 0 ? 0 : -1;
      const label = opt.diet ? opt.diet.label : String(config.allLabel ?? "").trim();
      opt.btn.setAttribute("aria-label", `${label}, ${words(countFor(opt.diet))}`);
    });
    if (fnum) fnum.textContent = String(countFor(selected));
  }
  let remeasure = null;
  function applyFilter(diet, animated) {
    const prev = selected;
    selected = diet;
    const moving = animated && !still;
    let toggled = false;
    for (const cat of cats) {
      let hits = 0;
      cat.dishes.forEach((d) => {
        const hit = matches(d, diet);
        if (hit) {
          const [x, y] = centreOf(d, diet);
          const to = `circle(150% at ${x}px ${y}px)`;
          d.mbg.style.clipPath = to;
          if (moving && !lite) {
            const from = d.hit && d.centre ? `circle(0px at ${d.centre[0]}px ${d.centre[1]}px)` : `circle(0px at ${x}px ${y}px)`;
            animate(d.mbg, [{ clipPath: d.hit ? from.replace("circle(0px", "circle(150%") : from }, { clipPath: to }], MATCH_MS, hits * MATCH_STEP, EASE);
            const chip = d.chips.find((c) => c.token === diet.code);
            if (chip) animate(chip.el, [{ transform: `rotate(${chip.angle}deg) scale(.9)` }, { transform: `rotate(${chip.angle}deg)` }], CHIP_PRESS_MS, hits * MATCH_STEP, EASE);
          }
          d.centre = [x, y];
          hits++;
        } else if (d.hit) {
          const [x, y] = d.centre || [0, 0];
          const to = `circle(0px at ${x}px ${y}px)`;
          d.mbg.style.clipPath = to;
          if (moving && !lite) animate(d.mbg, [{ clipPath: `circle(150% at ${x}px ${y}px)` }, { clipPath: to }], UNMATCH_MS, 0, EASE);
        }
        d.hit = hit;
        d.li.classList.toggle("dim", Boolean(diet) && !hit);
        d.matchNote.textContent = hit ? ` matches ${diet.label}` : "";
      });
      const empty = Boolean(diet) && hits === 0;
      const was = cat.el.classList.contains("empty");
      cat.el.classList.remove("forced");
      setEmpty(cat, empty);
      if (empty !== was) toggled = true;
      if (empty && !was && moving && !lite) stamp(cat.noc, 0, 60, false);
    }
    syncButtons();
    if (moving && fnum && prev !== diet) animate(fnum, [{ opacity: 0.4 }, { opacity: 1 }], FLASH_MS, 0, "linear");
    if (toggled) {
      remeasure?.();
      remeasure = scope.later(() => {
        remeasure = null;
        reflow();
      }, still ? 0 : NOMATCH_MS + 60);
    }
  }
  function choose(opt, animated, focus = false) {
    const next = !opt.diet ? null : opt.diet === selected && !hasAll ? null : opt.diet;
    if (next !== selected) {
      if (animated && !still) {
        animate(opt.btn, [{ transform: "scale(.95)" }, { transform: "none" }], PRESS_MS, 0, EASE);
        if (!lite) stamp(opt.chip, 0, 0, false);
      }
      applyFilter(next, animated);
      if (live) {
        const label = next ? next.label : String(config.allLabel ?? "").trim();
        live.textContent = label ? `${label}: ${words(countFor(next))}` : words(countFor(next));
      }
    }
    if (focus) opt.btn.focus();
  }
  function onKey(event) {
    const at = opts.findIndex((opt2) => opt2.btn === event.target.closest?.(".fb"));
    if (at < 0) return;
    let to = -1;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") to = Math.min(opts.length - 1, at + 1);
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") to = Math.max(0, at - 1);
    else if (event.key === "Home") to = 0;
    else if (event.key === "End") to = opts.length - 1;
    else return;
    event.preventDefault();
    if (to === at) return;
    const opt = opts[to];
    if (opt.diet !== selected) choose(opt, true);
    opts.forEach((o) => {
      o.btn.tabIndex = o === opt ? 0 : -1;
    });
    opt.btn.focus();
  }
  let lastEventAt = performance.now(), ticks = 0;
  scope.listen(window, "scroll", () => {
    lastEventAt = performance.now();
    schedule();
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (y !== paintedY && now - lastEventAt > 120 && y + vh > docTop0 - vh && y < chapterBottom + vh) schedule();
    else if (busy() && now - lastFrame > STALL) finishAll();
    if (++ticks % 4 === 0 && !still) {
      const top = chapter.getBoundingClientRect().top + window.scrollY;
      if (Math.abs(top - docTop0) > 1 || Math.abs(document.documentElement.scrollHeight - vh - maxS) > 1) reflow();
    }
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  const relayout = () => {
    const y = window.scrollY;
    reflow();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
  };
  const narrowNow = () => hostW() < 760;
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
      }
      relayout();
    });
    watch.observe(chapter);
    for (const cat of cats) watch.observe(cat.top0);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  lastW = chapter.clientWidth;
  syncButtons();
  measure();
  {
    const y0 = window.scrollY;
    lockView(y0);
    if (y0 + vh > headTop && y0 < headBottom) {
      headDone = true;
      memo.add("head");
    }
  }
  reflow();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const catOf = (k) => cats.find((cat) => cat.k === k) || null;
  const clearHover = () => {
    for (const d of allDishes()) d.li.classList.remove("hov");
  };
  const resetFilter = () => {
    for (const cat of cats) cat.el.classList.remove("forced");
    if (selected !== null) applyFilter(null, false);
    else for (const cat of cats) setEmpty(cat, false);
  };
  const pick = (n) => diets[n] || diets[diets.length - 1] || null;
  function posFor(key) {
    const h = window.innerHeight;
    const first = cats[0];
    let y;
    if (key === "head") y = docTop(chapter);
    else if (key === "leave") y = docTop(foot) - 0.3 * h;
    else if (key === "dish-hover") y = first ? docTop(first.el) - 0.08 * h : docTop(menu);
    else if (key === "filter-none") {
      const cat = cats.find((c) => c.el.classList.contains("empty")) || catOf(demoK) || first;
      y = cat ? docTop(cat.el) - 0.25 * h : docTop(menu);
    } else y = first ? docTop(first.el) - 0.3 * h : docTop(menu);
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - h));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    finishAll();
    clearHover();
    if (key === "filtered" && fbar) {
      if (selected !== pick(1)) applyFilter(pick(1), false);
    } else if (key === "filter-none" || key === "noMatchText") {
      if (fbar && selected !== pick(2)) applyFilter(pick(2), false);
      const c = catOf(demoK);
      if (c && !cats.some((x) => x.el.classList.contains("empty"))) {
        setEmpty(c, true);
        c.el.classList.add("forced");
      }
    } else resetFilter();
    remeasure?.();
    remeasure = null;
    reflow();
    if (key === "dish-hover") cats[0]?.dishes[0]?.li.classList.add("hov");
    const y = posFor(key === "noMatchText" ? "filter-none" : key);
    lockView(y);
    if (y + vh > headTop && y < headBottom) headDone = true;
    for (const cat of cats) {
      cat.lastP = NaN;
      for (const d of cat.dishes) d.lastR = NaN;
    }
    schedule();
    lastEventAt = performance.now();
    return y;
  }
  const reveal = (path) => {
    const key = String(path || "");
    let y = null;
    const im = /^sections\.(\d+)\.items\.(\d+)/.exec(key);
    const sm = /^sections\.(\d+)\./.exec(key);
    if (im && catOf(Number(im[1]))) {
      const cat = catOf(Number(im[1])), d = cat.dishes[Number(im[2])];
      y = locate("menu");
      if (d) {
        d.li.classList.add("hov");
        y = Math.min(maxScroll(), Math.max(0, docTop(d.li) + d.li.offsetHeight / 2 - window.innerHeight * 0.45));
      }
    } else if (sm && catOf(Number(sm[1]))) {
      locate("menu");
      y = Math.min(maxScroll(), Math.max(0, docTop(catOf(Number(sm[1])).el) - 0.12 * window.innerHeight));
    } else if (/^noMatchText$/.test(key)) y = locate("filter-none");
    else if (/^(diets|filterLabel|allLabel|countNoun)(\.|$)/.test(key)) {
      locate("head");
      y = Math.max(0, (fbar ? docTop(fbar) : docTop(head)) - 0.4 * window.innerHeight);
    } else if (/^(footnote|cta|cta2)(\.|$)/.test(key)) y = locate("leave");
    else y = locate("head");
    if (y !== null) {
      lockView(y);
      window.scrollTo({ top: y, behavior: "instant" });
      for (const cat of cats) {
        cat.lastP = NaN;
        for (const d of cat.dishes) d.lastR = NaN;
      }
      paint();
    }
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  DEF,
  DEFAULT_COUNTS,
  DIETS,
  MAX_ITEMS,
  MIN_ITEMS,
  PREVIEW_POINTS,
  SECTIONS,
  artColours,
  colourPlan,
  contrast,
  css,
  defaultMediaSrc,
  forgetPlayed,
  setup,
  timeline
};
