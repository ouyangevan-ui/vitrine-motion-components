import { clamp, inOutCubic, outCubic } from "./runtime/ease.js";
import { artHtml, fogHtml, initialsOf } from "./art.js";
const MIN_PEOPLE = 2, MAX_PEOPLE = 16, DEFAULT_PEOPLE = 7, SLOTS = 7, GROUP_SLOTS = 4;
const SPANS = [["head", 0.14, 0.4], ["people", 0.4, 3.37], ["foot", 3.37, 3.67]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.4, people: 0.3, foot: 0.6 };
const PREVIEW_POINTS = { mirror: ["people", 0], roster: ["people", 0.05], "card-hover": ["people", 0.05], group: ["people", 0.1] };
const RISE = 0.55, STAG = 0.08, TEXT_AT = 0.55;
const TEXT_MS = 420, TEXT_STEP = 60, TEXT_PX = 10, THREAD_MS = 360, CHIP_MS = 300, CHIP_STEP = 70;
const HEAD_MS = 460, HEAD_STEP = 80, FOOT_MS = 420, FOOT_STEP = 90;
const SWIVEL_OUT = 220, SWIVEL_IN = 400, SWIVEL_STEP = 40, PILL_AT = 300, PILL_MS = 260, PILL_STEP = 30, LITE_MS = 200, BOUNCE_MS = 160, SWEEP_MS = 520;
const JUMP = 0.3, POLL = 150, STALL = 100;
const EASE = "cubic-bezier(.2,.7,.2,1)", CHIP_EASE = "cubic-bezier(.3,1.3,.5,1)", FLIP_EASE = "cubic-bezier(.3,.8,.2,1)";
const u = (x, a, b) => clamp((x - a) / (b - a));
const DEF = {
  paper: "#eceae5",
  ink: "#161616",
  muted: "#5b5853",
  line: "#d6d2ca",
  line2: "#a9a39a",
  card: "#f8f7f4",
  chip: "#e9e4da",
  stub: "#f1ede5",
  tone1: "#c9b39a",
  tone2: "#d79c86",
  tone3: "#a9b8a4",
  tone4: "#cfc7b9",
  onTone: "#161616",
  shine: "#ffffff",
  accent: "#161616",
  onAccent: "#f8f7f4",
  base: "#f5f3ee",
  text: "#1d1c1a",
  subtle: "#5f5b55",
  rule: "#dad5cc",
  highlight: "#a2573c",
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
const hsl = (rgb) => {
  const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  return [(h + 360) % 360, s, l];
};
const fromHsl = ([h, s, l]) => {
  const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
  const [a, bb, c3] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
  return [a, bb, c3].map((v) => (v + m) * 255);
};
const turn = (rgb, deg, satDrop = 0) => {
  const [h, s, l] = hsl(rgb);
  return fromHsl([(h + deg + 360) % 360, clamp(s * (1 - satDrop), 0, 1), l]);
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const apart = (list, min) => list.filter((c, i) => list.some((o, j) => j !== i && dist(c, o) < min)).length;
const deriveTones = (acc, pg) => [mixRgb(acc, pg, 0.45), mixRgb(turn(acc, 40), pg, 0.45), mixRgb(turn(acc, -80, 0.3), pg, 0.45)];
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, l2, cd, cp, sb, tones, t4, on0, sh, acc, oa0;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const dark = luminance(pg) < 0.18;
    mu = mixRgb(tx, pg, 0.62);
    ln = mixRgb(tx, pg, 0.14);
    l2 = mixRgb(tx, pg, 0.34);
    cd = dark ? mixRgb(WHITE, pg, 0.06) : mixRgb(WHITE, pg, 0.55);
    acc = get("highlight");
    if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
    cp = mixRgb(acc, cd, 0.14);
    sb = mixRgb(tx, cd, 0.05);
    tones = deriveTones(acc, pg);
    t4 = mixRgb(tx, pg, 0.18);
    const avg = (c) => tones.reduce((s, t) => s + contrast(c, t), 0);
    on0 = avg(tx) >= avg(pg) ? tx : pg;
    sh = dark ? mixRgb(WHITE, pg, 0.4) : WHITE;
    oa0 = best(acc, [tx, pg]);
  } else {
    pg = get("paper");
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
    mu = get("muted");
    ln = get("line");
    if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.14);
    l2 = get("line2");
    if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.34);
    cd = get("card");
    cp = get("chip");
    sb = get("stub");
    tones = [get("tone1"), get("tone2"), get("tone3")];
    t4 = get("tone4");
    on0 = get("onTone");
    sh = get("shine");
    acc = get("accent");
    if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
    oa0 = get("onAccent");
    if (apart(tones, 28) >= 2) {
      const t1 = dist(tones[0], pg) < 40 ? lift(tones[0], pg, 1.6) : tones[0];
      const [, d2, d3] = deriveTones(t1, pg);
      tones = [t1, mixRgb(d2, t1, 0.8), mixRgb(d3, t1, 0.8)];
      if (apart(tones, 28) >= 2) tones = [t1, mixRgb(turn(t1, 40), WHITE, 0.85), mixRgb(turn(t1, -80, 0.3), BLACK, 0.85)];
    }
  }
  if (dist(cd, pg) < 8) cd = luminance(pg) > 0.18 ? mixRgb(WHITE, pg, 0.6) : mixRgb(WHITE, pg, 0.08);
  if (dist(t4, cd) < 10) t4 = mixRgb(tx, cd, 0.18);
  if (dist(sb, cd) < 4) sb = mixRgb(tx, cd, 0.05);
  mu = lift(mu, pg, 4.5);
  const oa = best(acc, [oa0, tx, pg]);
  const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
  const ct = lift(best(cd, [tx, pg]), cd, 7);
  const out = {
    pg,
    tx,
    mu,
    ln,
    l2,
    cd,
    ct,
    cm: lift(mu, cd, 4.5),
    cp,
    kt: lift(best(cp, [tx, pg]), cp, 7),
    sb,
    stx: lift(best(sb, [tx, pg]), sb, 7),
    t4,
    sh,
    ac,
    oa,
    ah: mixRgb(tx, ac, 0.15),
    lvt: lift(best(ct, [cd, pg, WHITE]), ct, 4.5)
  };
  if (contrast(oa, out.ah) < 4.5) out.ah = ac;
  tones.forEach((t, i) => {
    out[`t${i + 1}`] = t;
    out[`o${i + 1}`] = lift(best(t, [on0, tx, pg]), t, 3);
  });
  out.o4 = lift(best(t4, [on0, tx, pg]), t4, 3);
  const fogMix = luminance(pg) < 0.18 ? 0.65 : 0.78;
  for (let i = 1; i <= 4; i++) {
    const t = out[`t${i}`], o = out[`o${i}`];
    out[`f${i}`] = mixRgb(sh, t, fogMix);
    out[`h${i}`] = mixRgb(sh, t, 0.55);
    out[`w${i}`] = mixRgb(sh, t, 0.35);
    out[`b${i}`] = mixRgb(sh, t, 0.5);
    out[`d${i}`] = mixRgb(o, t, 0.18);
    out[`c${i}`] = mixRgb(o, t, 0.3);
  }
  return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Didot", "Bodoni 72", "Iowan Old Style", "Palatino Linotype", Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const RAW = [
  "paper",
  "ink",
  "muted",
  "line",
  "line2",
  "card",
  "chip",
  "stub",
  "tone1",
  "tone2",
  "tone3",
  "tone4",
  "on-tone",
  "shine",
  "accent",
  "on-accent",
  "base",
  "text",
  "subtle",
  "rule",
  "highlight",
  "surface"
];
const rawUse = (sel, list) => `${sel}{border:0 solid var(--${list[0]});border-left-color:var(--${list[1] || list[0]});border-right-color:var(--${list[2] || list[0]});border-bottom-color:var(--${list[3] || list[0]});outline-color:var(--${list[4] || list[0]});caret-color:var(--${list[5] || list[0]});${list[6] ? `text-decoration-color:var(--${list[6]})` : ""}}`;
const RAW_CSS = [[".chapter", 0], [".wrap", 7], [".head", 14], [".people", 21]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
const TONE_CSS = [1, 2, 3, 4].map((i) => `.t${i}{background-color:var(--k-t${i});--fog:var(--k-f${i});--ghost:var(--k-h${i});--sn:var(--k-t${i});--sl:var(--k-w${i});--sb:var(--k-b${i});--sd:var(--k-d${i});--sc:var(--k-c${i});--sw:var(--k-o${i})}.t${i} .ini{color:var(--k-o${i})}.t${i} .gl{fill:var(--k-o${i})}`).join("");
const DROPS = "radial-gradient(circle at 45% 45%,var(--k-sh) 0 .9px,var(--ghost) 1.3px,transparent 1.9px),radial-gradient(circle at 45% 45%,var(--k-sh) 0 1.3px,var(--ghost) 1.8px,transparent 2.3px)";
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px);overflow-x:clip}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1240px;margin:0 auto}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}

.head{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end}
.hl{grid-column:1/8;min-inline-size:0}
.hr{grid-column:8/13;min-inline-size:0;display:flex;justify-content:flex-end}
.eb{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.hd{margin:0;font:400 clamp(40px,4.8cqi,72px)/1.03 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere}
.in{margin:18px 0 0;max-inline-size:540px;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.tabs{position:relative;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:12px 28px;padding-bottom:12px;max-inline-size:100%}
.tab{position:relative;display:inline-flex;flex-direction:column;align-items:flex-start;gap:3px;padding:4px 0;margin:0;border:0;background:none;cursor:pointer;color:var(--k-tx);
  font:500 15px/1.3 ${BODY};white-space:nowrap}
.tl{display:inline-block}
.cnt{display:block;font:500 11px/1.2 ${MONO};letter-spacing:.02em;font-variant-numeric:tabular-nums;color:var(--k-mu);transform-origin:0 50%}
.tline{position:absolute;left:0;bottom:4px;inline-size:0;block-size:2px;background-color:var(--k-tx);transition:left 300ms ${FLIP_EASE},inline-size 300ms ${FLIP_EASE};pointer-events:none}
.narrow .head{display:block}
.narrow .hd{font-size:34px;line-height:1.06}
.narrow .in{font-size:16px}
.narrow .hr{display:block;margin-top:24px}
.narrow .tabs{flex-wrap:nowrap;justify-content:flex-start;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;padding-bottom:12px}
.narrow .tabs::-webkit-scrollbar{display:none}

.people{position:relative;margin-top:calc(56px * var(--k-d))}
.grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--k-cols),minmax(0,1fr));column-gap:24px;row-gap:calc(40px * var(--k-d));align-items:stretch}
.narrow .grid{grid-template-columns:minmax(0,1fr);row-gap:24px}
.gh{grid-column:1/-1;display:flex;align-items:center;gap:12px;margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-tx)}
.gh:not(:first-child){margin-top:calc(16px * var(--k-d))}
.gh .ghn{flex:none;max-inline-size:70%;overflow-wrap:anywhere}
.gh i{flex:1;block-size:1px;background-color:var(--k-ln);transform-origin:0 50%}
.gh .ghc{flex:none;color:var(--k-mu);letter-spacing:.04em}
.card.brk{grid-column-start:1}

.card{position:relative;display:flex;flex-direction:column;min-inline-size:0;background-color:var(--k-cd);border:1px solid var(--k-ln);border-radius:var(--k-r);color:var(--k-ct);
  --A:1;--W:1;--S:0;--P:0;--N:1;--F:0;--rx:0px;--ry:0px}
.card::after{content:"";position:absolute;inset:-1px;border-radius:inherit;background-color:rgb(0 0 0 / .2);opacity:0;pointer-events:none;z-index:8}
.mir{position:relative;margin:18px 18px 0;aspect-ratio:4/5}
.narrow .mir{aspect-ratio:4/4.4}
.arch{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible;pointer-events:none}
.arch path{fill:none;stroke:var(--k-tx);stroke-width:1.5;stroke-linejoin:round;stroke-dasharray:101 101;stroke-dashoffset:calc((1 - var(--A)) * 101px)}
.ring{position:absolute;inset:1.5px;border-radius:999px 999px 0 0;background-color:var(--k-t4)}
.glass{position:absolute;inset:6px;overflow:hidden;border-radius:999px 999px 0 0;container-type:inline-size;isolation:isolate}
.face{position:absolute;inset:0}
.face>.ph{position:absolute;inset:0;inline-size:100%;block-size:100%}
.face>.ph>img{position:relative;z-index:1}
.face>.ph:not(.empty)>img{translate:0 var(--ry);scale:1.12;transition:scale 220ms ease}
.art{position:absolute;inset:0;display:block;pointer-events:none}
.refl{position:absolute;inset:0;display:block;translate:var(--rx) var(--ry);scale:1.12;transition:scale 220ms ease}
.refl svg{display:block;inline-size:100%;block-size:100%}
.sl{fill:var(--sl)}.sn{fill:var(--sn)}.sb{fill:var(--sb)}.sd{fill:var(--sd)}.sc{fill:var(--sc)}
.sw{fill:none;stroke:var(--sw);stroke-width:1.2;vector-effect:non-scaling-stroke}
.ini{position:absolute;left:0;right:0;top:58%;transform:translateY(-50%);text-align:center;font:400 34cqi/1 ${DISPLAY};letter-spacing:-.02em;white-space:nowrap}
.glyph{position:absolute;right:9cqi;bottom:9cqi;inline-size:11cqi;block-size:11cqi}
.sheen{position:absolute;left:16%;top:8%;inline-size:7%;block-size:46%;transform:rotate(24deg);border-radius:99px;opacity:.5;
  background-image:linear-gradient(180deg,var(--k-sh),transparent);pointer-events:none;z-index:2}

.edge{position:absolute;left:0;right:0;bottom:0;block-size:7%;pointer-events:none;z-index:3;opacity:.9;
  background-image:linear-gradient(0deg,var(--fog) 18%,transparent)}
.edge::after{content:"";position:absolute;inset:0;background-image:${DROPS};background-size:9px 9px,13px 11px;background-position:0 0,5px 3px;opacity:.55;
  -webkit-mask-image:linear-gradient(0deg,#000 35%,transparent);mask-image:linear-gradient(0deg,#000 35%,transparent)}

.fog{position:absolute;inset:0;display:none;pointer-events:none;z-index:4;
  clip-path:polygon(calc(var(--W) * 180% - 80%) 0,100% 0,100% 100%,calc(var(--W) * 180% - 40%) 100%,calc(var(--W) * 180% - 54%) 50%)}
.card.fogged .fog{display:block}
.mist{position:absolute;inset:0;background-color:var(--fog);opacity:.82}
.dk .mist{opacity:.7}
.ghost{position:absolute;left:0;right:0;top:58%;transform:translateY(-50%);text-align:center;font:400 34cqi/1 ${DISPLAY};letter-spacing:-.02em;white-space:nowrap;
  color:transparent;text-shadow:0 0 .06em var(--ghost),0 0 .015em var(--ghost)}
.drops{position:absolute;inset:0;opacity:.5;background-image:${DROPS};background-size:9px 9px,14px 12px;background-position:0 0,5px 4px}

.sweep{position:absolute;top:-25%;bottom:-25%;left:0;inline-size:22cqi;opacity:var(--S);z-index:5;pointer-events:none;
  background-image:linear-gradient(90deg,transparent,var(--k-sh) 50%,transparent);transform:translateX(calc((var(--W) * 180 - 65) * 1cqi)) rotate(-18deg)}
.narrow .sweep{transform:translateX(calc((var(--W) * 180 - 65) * 1cqi)) rotate(-20deg)}
.noshine .sweep,.noshine .sheen{display:none}
.lite .fog{clip-path:none;opacity:var(--F)}

.refl,.face>.ph:not(.empty)>img{will-change:transform}
.card.fogged .fog{will-change:transform}
.card.fogged .sweep{will-change:transform,opacity}
.still .refl,.still .face>.ph>img{will-change:auto}
.body{position:relative;display:flex;flex-direction:column;padding:18px 18px 20px;flex:1}
.nr{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}
.nm{margin:0;font:400 clamp(24px,2cqi,30px)/1.1 ${DISPLAY};color:var(--k-ct);overflow-wrap:anywhere;min-inline-size:0}
.nm a{color:inherit;text-decoration:none}
.nm a:hover{text-decoration:underline 1px;text-decoration-color:var(--k-ct);text-underline-offset:4px}
.lv{flex:none;display:inline-flex;align-items:center;block-size:22px;padding:0 8px;border:1px solid var(--k-ct);border-radius:999px;color:var(--k-ct);
  font:500 11px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
.lv.solid{background-color:var(--k-ct);color:var(--k-lvt)}
.ro{margin:6px 0 0;font:400 15px/1.4 ${BODY};color:var(--k-cm);overflow-wrap:anywhere}
.sk{position:relative;display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.thr{position:absolute;left:0;right:0;top:13px;block-size:1px;background-color:var(--k-l2);transform-origin:0 50%}
.chip{position:relative;display:inline-block;min-block-size:26px;padding:5px 10px;border-radius:13px;background-color:var(--k-cp);color:var(--k-kt);
  font:500 13px/16px ${BODY};max-inline-size:100%;overflow-wrap:anywhere}
.sk>.cm{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.ln{margin:14px 0 0;font:400 16px/1.5 ${BODY};color:var(--k-ct);overflow-wrap:anywhere}
.mt{margin:12px 0 0;font:500 12px/1.4 ${MONO};color:var(--k-cm);overflow-wrap:anywhere}
.stubw{position:relative;block-size:60px;flex:none;background-color:var(--k-pg);border-radius:0 0 var(--k-r1) var(--k-r1)}
.stub{position:absolute;inset:0;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 18px;border-radius:0 0 var(--k-r1) var(--k-r1);
  background-color:var(--k-sb);color:var(--k-stx);font:600 15px/1.25 ${BODY};text-decoration:none;transform-origin:0 0;transition:transform 220ms ease}
.stt{min-inline-size:0;overflow-wrap:anywhere}
.arr{flex:none;inline-size:22px;block-size:22px;border-radius:50%;border:1.5px solid var(--k-stx);display:grid;place-items:center;
  transition:transform 200ms ease,background-color 200ms ease,border-color 200ms ease}
.arr svg{inline-size:11px;block-size:11px;color:var(--k-stx);transition:color 200ms ease}
.dash{position:absolute;left:10px;top:-1px;inline-size:calc(100% - 20px);block-size:2px;overflow:visible;z-index:2;pointer-events:none}
.dash line{stroke:var(--k-l2);stroke-width:1.5;stroke-dasharray:4 6;stroke-dashoffset:calc(var(--P) * 20px)}
.nt{position:absolute;top:-9px;inline-size:18px;block-size:18px;border-radius:50%;background-color:var(--k-pg);z-index:3;pointer-events:none;transform:scale(var(--N))}
.nt.l{left:-10px}.nt.r{right:-10px}
.nostub .body{padding-bottom:22px}
.hv .card:hover .stub,.hv .card:focus-within .stub,.card.hov .stub{transform:translateY(3px) rotate(2.5deg);transition:transform 280ms cubic-bezier(.3,1.4,.5,1)}
.hv .card:hover .arr,.hv .card:focus-within .arr,.card.hov .arr,.still .card:hover .arr{transform:translateX(4px);background-color:var(--k-ac);border-color:var(--k-ac)}
.hv .card:hover .arr svg,.hv .card:focus-within .arr svg,.card.hov .arr svg,.still .card:hover .arr svg{color:var(--k-oa)}
.hv .card:hover .refl,.hv .card:focus-within .refl,.card.hov .refl,.hv .card:hover .ph:not(.empty)>img,.hv .card:focus-within .ph:not(.empty)>img,.card.hov .ph:not(.empty)>img{scale:1.15;transition:scale 900ms ${EASE}}
.still .stub{transform:none!important}.still .card:hover .arr{transform:none}
.c4 .nm{font-size:22px}.c4 .ro{font-size:14px}.c4 .chip{font-size:12px}.c4 .ln{font-size:15px}.c4 .stub{font-size:14px}
.narrow .nm{font-size:24px}.narrow .ro{font-size:14px}.narrow .ln{font-size:15px}.narrow .stubw{block-size:56px}.narrow .stub{font-size:14px}
${TONE_CSS}

.others{margin-top:calc(56px * var(--k-d))}
.others.off{block-size:0;margin:0;overflow:hidden;clip-path:inset(0 0 100% 0)}
.ol{margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.tags{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:12px}
.narrow .tags{flex-direction:column}
.tag{display:flex;align-items:center;gap:12px;min-block-size:56px;max-inline-size:100%;padding:6px 16px 6px 6px;border-radius:999px;background-color:var(--k-cd);border:1px solid var(--k-ln);
  color:var(--k-ct);text-decoration:none;transition:border-color 160ms ease}
a.tag:hover{border-color:var(--k-ct)}
.av{position:relative;flex:none;inline-size:44px;block-size:44px;border-radius:50%;overflow:hidden;container-type:inline-size}
.av img{display:block;inline-size:100%;block-size:100%;object-fit:cover}
.av .ini{font-size:16px;top:50%}
.tt{display:flex;flex-direction:column;min-inline-size:0}
.tn{font:600 15px/1.25 ${BODY};color:var(--k-ct);overflow-wrap:anywhere}
.tr{font:400 13px/1.3 ${BODY};color:var(--k-cm);overflow-wrap:anywhere}
.stow{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);pointer-events:none}
.stow>ul{list-style:none;margin:0;padding:0;inline-size:360px}

.foot{display:flex;flex-direction:column;align-items:center;text-align:center;margin-top:calc(96px * var(--k-d))}
.fn{margin:0;max-inline-size:640px;font:400 clamp(22px,2cqi,30px)/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.narrow .fn{font-size:20px}
.cta{display:inline-flex;align-items:center;justify-content:center;min-block-size:52px;padding:10px 28px;margin-top:20px;border-radius:999px;background-color:var(--k-ac);
  color:var(--k-oa);font:600 15px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color 160ms ease,transform 80ms ease}
.cta:first-child{margin-top:0}
a.cta:hover{background-color:var(--k-ah)}
a.cta:active{transform:translateY(1px)}
.narrow .cta{align-self:stretch}

.head.pend .hz,.foot.pend .fz{clip-path:inset(0 0 100% 0)}
.card.pend .rz{opacity:0}
.card.pend .chip{clip-path:inset(0 100% 0 0)}
.card.pend .thr{transform:scaleX(0)}

@media print{
  .card{--A:1!important;--W:1!important;--S:0!important;--P:0!important;--N:1!important;--rx:0px!important;--ry:0px!important}
  .fog,.sweep{display:none!important}
  .pend .rz,.pend .chip,.pend .thr,.pend .hz,.pend .fz{opacity:1!important;clip-path:none!important;transform:none!important}
}
`;
const ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 6h7.4M6.2 2.8 9.4 6 6.2 9.2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const SOLID = /^(senior|lead|owner)$/i;
const filled = (value) => String(value ?? "").trim().length > 0;
const trim = (value) => String(value ?? "").trim();
const fillIn = (tpl, vars) => trim(tpl).replace(/{(n|total|name)}/g, (_, key) => String(vars[key] ?? ""));
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
function groupIndex(value, names) {
  const s = trim(value);
  if (!s) return -1;
  if (/^[1-4]$/.test(s)) return Number(s) - 1;
  return names.findIndex((n) => n && n.toLowerCase() === s.toLowerCase());
}
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const editing = Boolean(ctx.editing);
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 18, 0, 28);
  const shineOn = motion.shine !== false && !lite;
  const tabsWanted = motion.groups !== false, headsWanted = motion.groupHeads !== false;
  const columns = ["2", "4"].includes(String(motion.columns)) ? Number(motion.columns) : 0;
  const width0 = host.getBoundingClientRect().width || window.innerWidth;
  const narrow = width0 < 720;
  const persp = narrow ? 1e3 : 1200;
  const colsFor = (w) => w < 720 ? 1 : w < 1100 ? 2 : columns || 3;
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `am${++uid}`;
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const stash = (path) => {
    const box = hidden(make("span", "stash"));
    box.append(ctx.text("span", "", path));
    return box;
  };
  const srOnly = (text) => make("span", "sr-only", text);
  const plan = colourPlan(config.style, palette);
  const darkGround = luminance(rgbOf(plan.pg)) < 0.18;
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  const hoverable = !narrow && !still && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["noshine", !shineOn], ["dk", darkGround]]) chapter.classList.toggle(cls, on);
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.style.setProperty("--k-d", String(density));
  chapter.style.setProperty("--k-r", `${radius}px`);
  chapter.style.setProperty("--k-r1", `${Math.max(radius - 1, 0)}px`);
  const setCols = (w) => {
    const c = colsFor(w);
    chapter.style.setProperty("--k-cols", String(c));
    chapter.classList.toggle("c4", c === 4);
  };
  setCols(width0);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const names = Array.from({ length: GROUP_SLOTS }, (_, n) => trim(config.groups?.[n]?.name));
  const named = names.map((n, i) => n ? i : -1).filter((i) => i >= 0);
  const tabsOn = tabsWanted && named.length >= 2;
  const headsOn = headsWanted && named.length >= 2;
  const list = (Array.isArray(config.people) ? config.people : []).slice(0, MAX_PEOPLE).map((p) => p && typeof p === "object" ? p : {});
  const people = list.map((p, k) => {
    const gi = groupIndex(p.group, names);
    const inGroup = gi >= 0 && Boolean(names[gi]);
    return { k, p, gi, inGroup, tone: inGroup ? gi + 1 : 1 };
  });
  const members = (g) => people.filter((x) => x.inGroup && x.gi === g);
  const normName = (v) => String(v ?? "").normalize("NFKC").replace(/[‘’ʼ]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();
  const sampleSet = new Set((Array.isArray(ctx.sampleNames) ? ctx.sampleNames : []).map(normName));
  const isSample = (v) => /^\s*sample\b/i.test(String(v ?? "")) || sampleSet.has(normName(v));
  const shownNames = people.map((x) => x.p.name).filter(filled);
  const countsOn = motion.showCounts !== false && shownNames.length > 0 && shownNames.every((v) => !isSample(v));
  const pageLang = (() => {
    try {
      return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
    } catch {
      return "en";
    }
  })();
  const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
  const countLabel = (n) => {
    if (!countsOn) return "";
    const other = trim(config.counts?.other), one = trim(config.counts?.one);
    const t = plural.select(n) === "one" && one || other || one;
    return t ? t.replace(/{n}/g, numFmt.format(n)) : "";
  };
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const hz = [];
  const hl = make("div", "hl");
  if (filled(config.eyebrow)) {
    const eb = ctx.text("p", "eb hz", "eyebrow");
    hl.append(eb);
    hz.push(eb);
  }
  const hd = ctx.text("h2", "hd hz", "heading");
  hd.id = `${id}-h`;
  hl.append(hd);
  hz.push(hd);
  if (filled(config.intro)) {
    const it = ctx.text("p", "in hz", "intro");
    hl.append(it);
    hz.push(it);
  }
  head.append(hl);
  const tabs = [];
  let tline = null, tabBox = null;
  if (tabsOn) {
    const hr = make("div", "hr hz");
    tabBox = make("div", "tabs");
    tabBox.setAttribute("role", "radiogroup");
    if (filled(config.heading)) tabBox.setAttribute("aria-labelledby", `${id}-h`);
    const addTab = (view2, path, count) => {
      const btn = make("button", "tab");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", "false");
      btn.tabIndex = -1;
      const label = countLabel(count);
      const cnt = label ? make("span", "cnt", label) : null;
      btn.append(ctx.text("span", "tl", path));
      if (cnt) btn.append(srOnly(", "), cnt);
      tabBox.append(btn);
      tabs.push({ view: view2, btn, cnt });
    };
    if (filled(config.allLabel)) addTab(-1, "allLabel", people.length);
    for (const g of named) addTab(g, `groups.${g}.name`, members(g).length);
    tline = hidden(make("i", "tline"));
    tabBox.append(tline);
    hr.append(tabBox);
    head.append(hr);
    hz.push(hr);
  }
  for (const key of ["other", "one"]) if (filled(config.counts?.[key])) head.append(stash(`counts.${key}`));
  wrap.append(head);
  const peopleBox = make("div", "people");
  peopleBox.dataset.actBlock = "people";
  const grid = make("ul", "grid");
  if (filled(config.heading)) grid.setAttribute("aria-label", trim(config.heading));
  const heads = /* @__PURE__ */ new Map();
  if (headsOn) {
    for (const g of named) {
      const li = make("li", "gh");
      const nm = tabsOn ? hidden(make("span", "ghn", names[g])) : ctx.text("span", "ghn", `groups.${g}.name`);
      if (tabsOn) nm.dataset.fieldCopy = `groups.${g}.name`;
      li.append(nm, hidden(make("i")));
      const label = countLabel(members(g).length);
      if (label) li.append(hidden(make("span", "ghc", label)));
      heads.set(g, li);
    }
  }
  const cards = people.map((x) => buildCard(x));
  const tags = people.map((x) => buildTag(x, cards[x.k]));
  const others = make("div", "others off");
  if (filled(config.othersLabel)) others.append(ctx.text("p", "ol", "othersLabel"));
  else others.append(stash("othersLabel"));
  const tagList = make("ul", "tags");
  if (filled(config.othersLabel)) tagList.setAttribute("aria-label", trim(config.othersLabel));
  others.append(tagList);
  const stow = hidden(make("div", "stow"));
  const stowList = make("ul");
  stow.append(stowList);
  stow.inert = true;
  const live = make("p", "sr-only");
  live.setAttribute("aria-live", "polite");
  peopleBox.append(grid, others, stow, live);
  peopleBox.append(stash("a11y.book"), stash("a11y.showing"));
  if (!tabsOn) {
    if (filled(config.allLabel)) peopleBox.append(stash("allLabel"));
    for (let g = 0; g < GROUP_SLOTS; g++) if (names[g] && !headsOn) peopleBox.append(stash(`groups.${g}.name`));
  }
  wrap.append(peopleBox);
  const foot = make("div", "foot");
  foot.dataset.actBlock = "foot";
  const fz = [];
  if (filled(config.footnote)) {
    const fn = ctx.text("p", "fn fz", "footnote");
    foot.append(fn);
    fz.push(fn);
  }
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    const btn = make(href ? "a" : "span", "cta fz");
    if (href) btn.href = href;
    btn.append(ctx.text("span", "", "cta.text"));
    foot.append(btn);
    fz.push(btn);
  }
  wrap.append(foot);
  function buildCard(x) {
    const { k, p, gi, tone } = x;
    const base = `people.${k}`;
    const el = make("li", "card");
    el.dataset.k = String(k);
    const mir = make("div", "mir");
    mir.insertAdjacentHTML("afterbegin", '<svg class="arch" aria-hidden="true" focusable="false"><path pathLength="100"/></svg>');
    const ring = make("div", "ring");
    const glass = make("div", `glass t${tone}`);
    const face = make("div", "face");
    let photo = null;
    const name = trim(p.name);
    const art = artHtml(name, x.inGroup ? gi : -1);
    if (k < SLOTS && p.media && typeof p.media === "object") {
      const box = ctx.slot(`${base}.media`, { className: "ph" });
      const img = box.querySelector("img");
      if (hasImg(p.media)) {
        photo = img;
        if (img && !filled(p.media.alt)) img.alt = name ? `${name}${filled(p.role) ? `, ${trim(p.role)}` : ""}` : "";
      } else {
        box.classList.add("empty");
        box.insertAdjacentHTML("afterbegin", art);
        if (img) img.alt = "";
      }
      face.append(box);
    } else face.insertAdjacentHTML("afterbegin", art);
    glass.append(face, hidden(make("i", "sheen")), hidden(make("i", "edge")));
    glass.insertAdjacentHTML("beforeend", fogHtml(name, !photo));
    const sweep = hidden(make("i", "sweep"));
    glass.append(sweep);
    ring.append(glass);
    mir.append(ring);
    el.append(mir);
    const body = make("div", "body");
    const rz = [];
    const nr = make("div", "nr rz");
    const h3 = make("h3", "nm");
    const href = ctx.href(`${base}.link`);
    const nameEl = ctx.text(href ? "a" : "span", "", `${base}.name`);
    if (href) nameEl.href = href;
    h3.append(nameEl);
    nr.append(h3);
    if (filled(p.level)) nr.append(ctx.text("span", SOLID.test(trim(p.level)) ? "lv solid" : "lv", `${base}.level`));
    body.append(nr);
    rz.push(nr);
    let roleEl = null;
    if (filled(p.role)) {
      roleEl = ctx.text("p", "ro rz", `${base}.role`);
      body.append(roleEl);
      rz.push(roleEl);
    }
    const chips = [];
    let thr = null;
    const raw = String(p.skills ?? "");
    if (filled(raw)) {
      const sk = make("div", "sk");
      sk.dataset.field = `${base}.skills`;
      thr = hidden(make("i", "thr"));
      sk.append(thr);
      const parts = raw.split(",");
      let shown = 0, tail = "";
      parts.forEach((part, i) => {
        const sep = i < parts.length - 1 ? "," : "";
        const word = part.trim();
        if (shown >= 4 || !word) {
          tail += part + sep;
          return;
        }
        const lead = part.slice(0, part.indexOf(word)), rest = part.slice(part.indexOf(word) + word.length);
        if (tail || lead) sk.append(make("span", "cm sr-only", tail + lead));
        tail = "";
        const chip = make("span", "chip", word);
        sk.append(chip);
        chips.push(chip);
        shown++;
        tail = rest + sep;
      });
      if (tail) sk.append(make("span", "cm sr-only", tail));
      body.append(sk);
    }
    if (filled(p.line)) {
      const ln = ctx.text("p", "ln rz", `${base}.line`);
      body.append(ln);
      rz.push(ln);
    }
    if (filled(p.days) || filled(p.from)) {
      const mt = make("p", "mt rz");
      if (filled(p.days)) mt.append(ctx.text("span", "", `${base}.days`));
      if (filled(p.days) && filled(p.from)) mt.append(hidden(make("span", "", " · ")));
      if (filled(p.from)) mt.append(ctx.text("span", "", `${base}.from`));
      body.append(mt);
      rz.push(mt);
    }
    body.append(stash(`${base}.group`));
    el.append(body);
    let stub = null;
    if (filled(p.cta?.text)) {
      const stubw = make("div", "stubw");
      const bhref = ctx.href(`${base}.cta.link`);
      stub = make(bhref ? "a" : "div", "stub");
      if (bhref) stub.href = bhref;
      stub.append(ctx.text("span", "stt", `${base}.cta.text`));
      if (filled(p.role)) stub.append(srOnly(` — ${trim(p.role)}`));
      const arr = hidden(make("span", "arr"));
      arr.innerHTML = ARROW;
      stub.append(arr);
      stubw.insertAdjacentHTML("beforeend", '<svg class="dash" aria-hidden="true" focusable="false"><line x1="0" y1="1" x2="100%" y2="1"/></svg>');
      stubw.append(stub, hidden(make("i", "nt l")), hidden(make("i", "nt r")));
      el.append(stubw);
    } else el.classList.add("nostub");
    const c = {
      k,
      x,
      el,
      mir,
      glass,
      sweep,
      path: mir.querySelector("path"),
      rz,
      chips,
      thr,
      stub,
      nameEl,
      roleEl,
      photo,
      mode: "idle",
      pendText: false,
      rel: 0,
      h: 0,
      col: 0,
      cols: 1,
      gw: 0,
      gh: 0,
      vals: /* @__PURE__ */ Object.create(null),
      fogged: false
    };
    if (hoverable) {
      const again = () => {
        if ((c.vals["--W"] ?? 1) >= 0.999 && !busyCard(c)) sweepOnce(c);
      };
      scope.listen(el, "pointerenter", again);
      scope.listen(el, "focusin", again);
    }
    return c;
  }
  function buildTag(x, card) {
    const { k, p, tone } = x;
    const base = `people.${k}`;
    const li = make("li", "tg");
    const href = ctx.href(`${base}.cta.link`);
    const tag = make(href ? "a" : "span", "tag");
    if (href) tag.href = href;
    const av = hidden(make("span", `av t${tone}`));
    if (card.photo) {
      const img = make("img");
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;
      img.src = card.photo.currentSrc || card.photo.src;
      img.style.objectPosition = card.photo.style.objectPosition;
      av.append(img);
    } else {
      const ini = make("span", "ini", initialsOf(p.name));
      av.append(ini);
    }
    const tt = make("span", "tt");
    const tn = make("span", "tn", String(p.name ?? ""));
    const book = trim(config.a11y?.book), cut = book.indexOf("{name}");
    const bookPre = !href || !book ? "" : cut < 0 ? `${book} ` : book.slice(0, cut), bookPost = href && cut >= 0 ? book.slice(cut + 6) : "";
    tt.append(srOnly(bookPre), tn);
    if (bookPost) tt.append(srOnly(bookPost));
    let tr = null;
    if (filled(p.role)) {
      tt.append(srOnly(" — "));
      tr = make("span", "tr", String(p.role ?? ""));
      tt.append(tr);
    }
    tag.append(av, tt);
    li.append(tag);
    return { k, li, tag, av, tn, tr };
  }
  const markAs = (el, path, main) => {
    if (!el) return;
    if (main) {
      el.dataset.field = path;
      delete el.dataset.fieldCopy;
      el.removeAttribute("aria-hidden");
    } else {
      el.dataset.fieldCopy = path;
      delete el.dataset.field;
      el.setAttribute("aria-hidden", "true");
    }
  };
  let view = -1;
  const initialView = tabsOn && !filled(config.allLabel) ? named[0] : -1;
  const gridPeople = (v) => v < 0 ? people.map((x) => x.k) : people.filter((x) => x.inGroup && x.gi === v).map((x) => x.k);
  const inGrid = () => cards.filter((c) => c.el.parentNode === grid);
  function allItems() {
    if (!headsOn) return people.map((x) => cards[x.k].el);
    const items = [];
    for (const g of named) {
      const m = members(g);
      if (!m.length) continue;
      items.push(heads.get(g), ...m.map((x) => cards[x.k].el));
    }
    const loose = people.filter((x) => !x.inGroup);
    loose.forEach((x, i) => {
      cards[x.k].el.classList.toggle("brk", i === 0 && items.length > 0);
      items.push(cards[x.k].el);
    });
    return items;
  }
  function arrange(v) {
    view = v;
    const keep = new Set(gridPeople(v));
    for (const c of cards) c.el.classList.remove("brk");
    grid.replaceChildren(...v < 0 ? allItems() : [...keep].map((k) => cards[k].el));
    const out = people.filter((x) => !keep.has(x.k)).map((x) => x.k);
    stowList.replaceChildren(...out.map((k) => cards[k].el));
    tagList.replaceChildren(...out.map((k) => tags[k].li));
    others.classList.toggle("off", out.length === 0);
    others.inert = out.length === 0;
    if (out.length === 0) others.setAttribute("aria-hidden", "true");
    else others.removeAttribute("aria-hidden");
    for (const x of people) {
      const main = keep.has(x.k), c = cards[x.k], t = tags[x.k];
      markAs(c.nameEl, `people.${x.k}.name`, main);
      markAs(t.tn, `people.${x.k}.name`, !main);
      if (c.roleEl) {
        markAs(c.roleEl, `people.${x.k}.role`, main);
        markAs(t.tr, `people.${x.k}.role`, !main);
      }
      if (t.tn) t.tn.removeAttribute("aria-hidden");
      if (t.tr) t.tr.removeAttribute("aria-hidden");
      c.el.inert = !main;
      if (c.pendText) settleText(c);
      c.mode = armed ? "lock" : "idle";
      paint(c, 1, 0.5);
    }
  }
  function setTabs(v, mode) {
    if (!tabs.length) return;
    let current = null;
    for (const t of tabs) {
      const on = t.view === v;
      t.btn.setAttribute("aria-checked", String(on));
      t.btn.tabIndex = on ? 0 : -1;
      if (on) current = t;
    }
    placeLine(current, mode);
    if (current?.cnt && mode === "pull" && !still) animate(current.cnt, [{ transform: "scale(1.12)" }, { transform: "none" }], BOUNCE_MS, 0, "ease-out");
    const shownCount = gridPeople(v).length;
    live.textContent = mode === "pull" ? fillIn(config.a11y?.showing, { n: v < 0 ? people.length : shownCount, total: people.length, name: v < 0 ? trim(config.allLabel) : names[v] }) : "";
  }
  function placeLine(t, mode) {
    if (!tline) return;
    if (!t) {
      tline.style.inlineSize = "0px";
      return;
    }
    if (mode !== "pull") {
      tline.style.transition = "none";
    }
    tline.style.left = `${t.btn.offsetLeft}px`;
    tline.style.inlineSize = `${t.btn.offsetWidth}px`;
    if (mode !== "pull") {
      void tline.offsetWidth;
      tline.style.transition = "";
    }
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
  function animate(el, frames, duration, delay = 0, easing = EASE, done = null, pseudoElement = null) {
    if (!el || typeof el.animate !== "function") {
      done?.();
      return null;
    }
    const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: "backwards", ...pseudoElement ? { pseudoElement } : {} });
    let over = false;
    const end = () => {
      if (over) return;
      over = true;
      running.delete(anim);
      done?.();
    };
    running.set(anim, end);
    scope.animation(anim);
    anim.addEventListener("finish", end);
    anim.addEventListener("cancel", end);
    startLoop();
    return anim;
  }
  function finishAll() {
    for (let round = 0; round < 4 && running.size; round++) for (const [anim, end] of [...running]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
      end();
    }
    running.clear();
  }
  const busyCard = (c) => [...running.keys()].some((a) => {
    const t = a.effect?.target;
    return t && c.el.contains(t);
  });
  const tilt = narrow ? -20 : -18;
  function sweepOnce(c, delay = 0) {
    if (!shineOn || still) return;
    animate(c.sweep, [{ transform: `translateX(-40cqi) rotate(${tilt}deg)`, opacity: 0 }, { opacity: 0.9, offset: 0.45 }, { transform: `translateX(125cqi) rotate(${tilt}deg)`, opacity: 0 }], SWEEP_MS, delay, "ease-in-out");
  }
  function drawArch(c) {
    const w = c.mir.offsetWidth, h = c.mir.offsetHeight;
    if (!w || !h) return;
    const s = 0.75, r = (w - 2 * s) / 2;
    const svg = c.path.ownerSVGElement;
    svg.setAttribute("viewBox", `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);
    c.path.setAttribute("d", `M${s} ${(h - s).toFixed(2)}V${(s + r).toFixed(2)}A${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${(w - s).toFixed(2)} ${(s + r).toFixed(2)}V${(h - s).toFixed(2)}Z`);
  }
  let vh = window.innerHeight, maxS = 0, chapTop = 0, scrollH = 0;
  let armed = false, calmY = null, frameOff = null;
  const blockList = [{ key: "head", el: head, items: hz, ms: HEAD_MS, step: HEAD_STEP, px: 12 }, { key: "foot", el: foot, items: fz, ms: FOOT_MS, step: FOOT_STEP, px: 10 }].map((b) => ({ ...b, rel: 0, h: 0, pend: false }));
  function measure() {
    vh = window.innerHeight || 1;
    const y = window.scrollY;
    const cr = chapter.getBoundingClientRect();
    chapTop = cr.top + y;
    scrollH = document.documentElement.scrollHeight;
    maxS = Math.max(0, scrollH - vh);
    const rows = /* @__PURE__ */ new Map();
    for (const c of cards) c.h = 0;
    for (const c of inGrid()) {
      drawArch(c);
      const r = c.el.getBoundingClientRect();
      c.rel = r.top - cr.top;
      c.h = r.height;
      c.gw = c.glass.offsetWidth;
      c.gh = c.glass.offsetHeight;
      const key = Math.round(c.rel / 4);
      if (!rows.has(key)) rows.set(key, []);
      rows.get(key).push([r.left, c]);
    }
    for (const row of rows.values()) {
      row.sort((a, b) => a[0] - b[0]);
      row.forEach(([, c], i) => {
        c.col = i;
        c.cols = row.length;
      });
    }
    for (const b of blockList) {
      const r = b.el.getBoundingClientRect();
      b.rel = r.top - cr.top;
      b.h = r.height;
    }
  }
  const setVar = (c, name, value, eps = 1e-3) => {
    const was = c.vals[name];
    if (was === value || was !== void 0 && Math.abs(was - value) < eps && value !== 0 && value !== 1) return;
    c.vals[name] = value;
    c.el.style.setProperty(name, name === "--rx" || name === "--ry" ? `${value.toFixed(2)}px` : value.toFixed(4));
  };
  function paint(c, m, v) {
    if (still) return;
    const A = inOutCubic(u(m, 0, 0.32)), W = inOutCubic(u(m, 0.2, 0.78));
    setVar(c, "--A", A);
    setVar(c, "--P", u(m, 0.6, 1));
    setVar(c, "--N", outCubic(u(m, 0.7, 0.88)));
    let fogged;
    if (lite) {
      const F = 1 - u(m, 0.2, 0.6);
      setVar(c, "--F", F);
      fogged = F > 1e-3;
      setVar(c, "--W", 1);
    } else {
      setVar(c, "--W", W);
      setVar(c, "--S", shineOn ? 0.9 * Math.sin(Math.PI * W) : 0);
      fogged = W < 0.999;
      const d = v - 0.5;
      setVar(c, "--ry", d * (narrow ? 0.06 : 0.1) * c.gh, 0.05);
      setVar(c, "--rx", narrow ? 0 : -d * 0.04 * c.gw, 0.05);
    }
    if (fogged !== c.fogged) {
      c.fogged = fogged;
      c.el.classList.toggle("fogged", fogged);
    }
  }
  function progressOf(c, T, y) {
    const y0 = T - vh, k = RISE * vh;
    if (y0 >= maxS - 0.5) return 1;
    let s = y0 + STAG * c.col * k, e = y0 + (1 + STAG * c.col) * k;
    const eMax = y0 + (1 + STAG * Math.max(0, c.cols - 1)) * k;
    if (eMax > maxS) {
      const f = (maxS - y0) / (eMax - y0);
      s = y0 + (s - y0) * f;
      e = y0 + (e - y0) * f;
    }
    return clamp((y - s) / Math.max(1, e - s));
  }
  const inViewAt = (T, h, y) => T - y < vh && T + h - y > 0;
  function compute(yAt = null) {
    frameOff = null;
    if (still) return;
    const y = yAt ?? window.scrollY;
    if (calmY !== null && Math.abs(y - calmY) > 3) calmY = null;
    for (const c of inGrid()) {
      if (!c.h) continue;
      const T = chapTop + c.rel;
      const shown = inViewAt(T, c.h, y);
      if (c.mode === "lock" && !shown) c.mode = "follow";
      if (T - y > 2 * vh || T + c.h - y < -vh) continue;
      const m = armed && c.mode === "follow" ? progressOf(c, T, y) : 1;
      const v = calmY !== null ? 0.5 : clamp((y - (T - vh)) / (vh + c.h));
      paint(c, m, v);
      if (c.pendText && m >= TEXT_AT) playText(c);
    }
    for (const b of blockList) {
      if (!b.pend) continue;
      const top = chapTop + b.rel - y;
      if (top + b.h <= 0) settleBlock(b);
      else if (vh - top >= 0.2 * Math.min(b.h || 1, vh)) playBlock(b);
    }
  }
  const request = () => {
    if (!frameOff && !still) frameOff = scope.frame(() => compute());
  };
  function lockAt(y) {
    for (const c of inGrid()) {
      if (!c.h || !inViewAt(chapTop + c.rel, c.h, y)) continue;
      c.mode = "lock";
      if (c.pendText) settleText(c);
    }
    for (const b of blockList) if (b.pend && inViewAt(chapTop + b.rel, b.h, y)) settleBlock(b);
  }
  function arm(y, jump) {
    armed = true;
    for (const c of inGrid()) {
      if (!c.h) {
        c.mode = "follow";
        continue;
      }
      const T = chapTop + c.rel;
      c.mode = inViewAt(T, c.h, y) ? "lock" : "follow";
      const below = T - y >= vh;
      if (!jump && !editing && below && !memo.has(`card-${c.k}`)) {
        c.pendText = true;
        c.el.classList.add("pend");
      } else memo.add(`card-${c.k}`);
    }
    for (const b of blockList) {
      if (!jump && !editing && chapTop + b.rel - y >= vh && !memo.has(b.key) && b.items.length) {
        b.pend = true;
        b.el.classList.add("pend");
      } else memo.add(b.key);
    }
  }
  function land(y) {
    if (!armed) arm(y, true);
    else lockAt(y);
    compute(y);
  }
  function settleText(c) {
    c.pendText = false;
    memo.add(`card-${c.k}`);
    c.el.classList.remove("pend");
  }
  function playText(c) {
    settleText(c);
    c.rz.forEach((el, i) => animate(el, [{ transform: `translateY(${TEXT_PX}px)`, opacity: 0, easing: EASE }, { transform: `translateY(${TEXT_PX * 0.45}px)`, opacity: 1, offset: 0.4, easing: EASE }, { transform: "none", opacity: 1 }], TEXT_MS, i * TEXT_STEP, "linear"));
    const s0 = 160;
    if (c.thr) animate(c.thr, [{ transform: "scaleX(0)" }, { transform: "none" }], THREAD_MS, s0, "cubic-bezier(.45,0,.2,1)");
    c.chips.forEach((chip, i) => animate(chip, [{ transform: "translateX(-14px)", clipPath: "inset(0 100% 0 0)" }, { transform: "none", clipPath: "inset(0 0% 0 0)" }], CHIP_MS, s0 + 80 + i * CHIP_STEP, CHIP_EASE));
  }
  const riseClip = (el, delay, ms, px) => animate(el, [{ transform: `translateY(${px}px)`, clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(0 0 -20% 0)" }], ms, delay, EASE);
  function settleBlock(b) {
    b.pend = false;
    memo.add(b.key);
    b.el.classList.remove("pend");
  }
  function playBlock(b) {
    settleBlock(b);
    b.items.forEach((el, i) => riseClip(el, i * b.step, b.ms, b.px));
  }
  function settleAll() {
    for (const c of cards) if (c.pendText) settleText(c);
    for (const b of blockList) if (b.pend) settleBlock(b);
    finishAll();
  }
  let switching = null;
  const cardInView = (c) => c.h > 0 && inViewAt(chapTop + c.rel, c.h, window.scrollY);
  function endSwitch() {
    if (!switching) return;
    const s = switching;
    switching = null;
    s.timer?.();
    finishAll();
    if (view !== s.next) {
      arrange(s.next);
      measure();
      compute();
    }
  }
  function afterArrange() {
    measure();
    lockAt(window.scrollY);
    compute();
  }
  function switchTo(next, mode = "pull", { focus = false } = {}) {
    endSwitch();
    if (focus) tabs.find((t) => t.view === next)?.btn.focus({ preventScroll: true });
    if (next === view && mode !== "force") {
      setTabs(next, "now");
      return;
    }
    settleAll();
    setTabs(next, mode === "force" ? "now" : mode);
    if (mode !== "pull" || still) {
      arrange(next);
      afterArrange();
      return;
    }
    if (lite) {
      arrange(next);
      afterArrange();
      animate(grid, [{ opacity: 0 }, { opacity: 1 }], LITE_MS, 0, "ease-out");
      if (!others.classList.contains("off")) animate(tagList, [{ opacity: 0 }, { opacity: 1 }], LITE_MS, 0, "ease-out");
      return;
    }
    const many = people.length > 9;
    const P = `perspective(${persp}px)`;
    const s = { next, timer: null, went: false };
    switching = s;
    let first = true;
    for (const c of inGrid()) {
      if (many && !cardInView(c)) continue;
      animate(c.el, [{ transform: `${P} rotateY(0deg)` }, { transform: `${P} rotateY(90deg)` }], SWIVEL_OUT, 0, "cubic-bezier(.5,0,.75,0)", first ? () => swap() : null);
      first = false;
      animate(c.el, [{ opacity: 0 }, { opacity: 1 }], SWIVEL_OUT, 0, "ease-in", null, "::after");
      if (shineOn) animate(c.sweep, [{ opacity: 0, transform: `translateX(39cqi) rotate(${tilt}deg)` }, { opacity: 0.8, offset: 0.7 }, { opacity: 0, transform: `translateX(39cqi) rotate(${tilt}deg)` }], SWIVEL_OUT, 0, "linear");
    }
    const back = new Set(gridPeople(next));
    for (const t of tags) if (t.li.parentNode === tagList && back.has(t.k)) animate(t.tag, [{ clipPath: "inset(0px 0px 0px 0px round 999px)" }, { clipPath: "inset(0px calc(100% - 56px) 0px 0px round 999px)" }], SWIVEL_OUT, 0, "cubic-bezier(.4,0,.6,1)");
    s.timer = scope.later(() => swap(), SWIVEL_OUT + 120);
    function swap() {
      if (switching !== s || s.went) return;
      s.went = true;
      s.timer?.();
      s.timer = null;
      finishAll();
      const headsBefore = /* @__PURE__ */ new Set([...grid.querySelectorAll(".gh")]);
      arrange(next);
      afterArrange();
      let n = 0;
      for (const c of inGrid()) {
        if (many && !cardInView(c)) continue;
        const d = n++ * SWIVEL_STEP;
        animate(c.el, [{ transform: `${P} rotateY(-90deg)`, easing: "cubic-bezier(.2,.9,.3,1)" }, { transform: `${P} rotateY(12deg)`, offset: 0.62, easing: "cubic-bezier(.4,0,.3,1)" }, { transform: `${P} rotateY(0deg)` }], SWIVEL_IN, d, "linear");
        animate(c.el, [{ opacity: 1 }, { opacity: 0 }], SWIVEL_IN * 0.55, d, "ease-out", null, "::after");
      }
      [...tagList.children].forEach((li, i) => {
        const t = tags.find((x) => x.li === li);
        if (t) animate(t.tag, [{ clipPath: "inset(0px calc(100% - 56px) 0px 0px round 999px)" }, { clipPath: "inset(0px 0px 0px 0px round 999px)" }], PILL_MS, PILL_AT - SWIVEL_OUT + i * PILL_STEP, EASE);
      });
      for (const li of grid.querySelectorAll(".gh")) if (!headsBefore.has(li)) animate(li, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], 320, 80, EASE);
      scope.later(() => {
        if (switching === s) switching = null;
      }, SWIVEL_IN + n * SWIVEL_STEP + 60);
    }
  }
  tabs.forEach((t, i) => {
    scope.listen(t.btn, "click", () => switchTo(t.view, "pull"));
    scope.listen(t.btn, "keydown", (event) => {
      const keys = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 };
      if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        switchTo(t.view, "pull");
        return;
      }
      if (!(event.key in keys)) return;
      event.preventDefault();
      const n = clamp(keys[event.key], 0, tabs.length - 1);
      switchTo(tabs[n].view, "pull", { focus: true });
    });
  });
  arrange(initialView);
  setTabs(initialView, "now");
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * vh;
    prevY = eventY = y;
    lastEventAt = performance.now();
    if (still) return;
    if (!armed) arm(y, jump);
    else if (jump) {
      lockAt(y);
      if (!switching) finishAll();
    }
    request();
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (!still) {
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        const jump = Math.abs(y - prevY) > JUMP * vh;
        prevY = eventY = y;
        if (!armed) arm(y, jump);
        else if (jump) lockAt(y);
        endSwitch();
        finishAll();
        compute();
      } else if (busy() && now - lastFrame > STALL) {
        endSwitch();
        finishAll();
      } else if (now - lastEventAt > 200 && !switching) {
        const top = chapter.getBoundingClientRect().top + y;
        if (Math.abs(top - chapTop) > 1 || document.documentElement.scrollHeight !== scrollH || window.innerHeight !== vh) {
          measure();
          compute();
        }
      }
    }
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  const relayout = () => {
    const y = window.scrollY;
    measure();
    placeLine(tabs.find((t) => t.view === view), "now");
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    compute();
  };
  const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
  let lastW = -1, lastH = -1;
  const onResize = () => {
    const w = widthNow();
    if (w < 720 !== narrow) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    setCols(w);
    relayout();
  };
  scope.listen(window, "resize", onResize);
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      if (chapter.clientWidth !== lastW) {
        lastW = chapter.clientWidth;
        lastH = chapter.clientHeight;
        onResize();
      } else if (chapter.clientHeight !== lastH) {
        lastH = chapter.clientHeight;
        relayout();
      }
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  for (const c of cards) if (c.photo && !c.photo.complete) scope.listen(c.photo, "load", () => {
    if (scope.alive) relayout();
  }, { once: true });
  scope.listen(window, "beforeprint", () => {
    settleAll();
    for (const c of cards) {
      if (armed) c.mode = "lock";
      paint(c, 1, 0.5);
    }
  });
  lastW = chapter.clientWidth;
  lastH = chapter.clientHeight;
  measure();
  compute();
  let frozen = null;
  const firstCard = () => {
    const el = grid.querySelector(".card");
    return el ? cards[Number(el.dataset.k)] : null;
  };
  function freeze(key) {
    const c = firstCard();
    if (!c) return;
    if (key === "card-hover") c.el.classList.add("hov");
    frozen = c;
  }
  function unfreeze() {
    if (!frozen) return;
    frozen.el.classList.remove("hov");
    frozen = null;
  }
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
  const centre = (el) => docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2;
  function resetState(v = initialView) {
    settleAll();
    endSwitch();
    unfreeze();
    chapter.classList.add("now");
    if (view !== v) arrange(v);
    setTabs(v, "now");
    void chapter.offsetWidth;
    scope.later(() => chapter.classList.remove("now"), 60);
  }
  function posFor(key) {
    const vh0 = window.innerHeight;
    let y;
    if (key === "head") y = docTop(head) - 0.18 * vh0;
    else if (key === "foot") y = docTop(foot) - 0.5 * vh0;
    else if (key === "mirror") {
      y = docTop(head) - 0.06 * vh0;
      const first = firstCard();
      if (first) {
        const mb = docTop(first.mir) + first.mir.offsetHeight;
        if (mb + 24 - y > vh0) y = mb + 24 - vh0;
      }
    } else if (key === "group") {
      y = docTop(peopleBox) - 0.08 * vh0;
      if (!others.classList.contains("off")) y = Math.max(y, docTop(others) + others.offsetHeight - 0.94 * vh0);
      y = Math.min(y, docTop(peopleBox) + Math.max(0, grid.offsetHeight - 0.3 * vh0));
    } else y = docTop(peopleBox) - 0.08 * vh0;
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, chapterEnd());
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    const groupView = key === "group" && tabsOn ? named[1] ?? named[0] : initialView;
    resetState(groupView);
    if (key === "card-hover") freeze(key);
    measure();
    const y = posFor(key);
    prevY = eventY = y;
    lastEventAt = performance.now();
    calmY = key === "mirror" ? y : null;
    land(y);
    return y;
  }
  const scrollToY = (y) => {
    if (y === null) return;
    measure();
    land(y);
    window.scrollTo({ top: y, behavior: "instant" });
    prevY = eventY = window.scrollY;
    lastEventAt = performance.now();
  };
  const into = (el) => scrollToY(Math.min(maxScroll(), Math.max(0, centre(el))));
  const reveal = (path) => {
    const key = String(path || "");
    settleAll();
    unfreeze();
    let m;
    if ((m = /^people\.(\d+)(?:\.(.+))?$/.exec(key)) && cards[Number(m[1])]) {
      const c = cards[Number(m[1])];
      if (!gridPeople(view).includes(c.k)) resetState(tabsOn && filled(config.allLabel) ? -1 : view);
      if (c.el.parentNode !== grid) {
        const own = people[c.k];
        if (own.inGroup && tabsOn) switchTo(own.gi, "now");
      }
      into(c.el.parentNode === grid ? c.el : others);
      if (c.el.parentNode === grid) {
        if (m[2] !== "media") sweepOnce(c);
        if (/^cta\./.test(m[2] || "") && c.stub) {
          c.el.classList.add("hov");
          scope.later(() => c.el.classList.remove("hov"), 900);
        }
      }
    } else if ((m = /^groups\.(\d+)/.exec(key)) && tabsOn && names[Number(m[1])]) {
      switchTo(Number(m[1]), "pull");
      into(head);
    } else if (key === "othersLabel" && tabsOn) {
      switchTo(named[0], "now");
      into(others);
    } else if (key === "allLabel" && tabsOn) {
      if (tabs.some((t) => t.view === -1)) switchTo(-1, "pull");
      into(head);
    } else if (/^(footnote|cta\.)/.test(key)) into(foot);
    else {
      const el = root.querySelector(`[data-field="${CSS.escape(key)}"]`);
      if (el && head.contains(el)) into(head);
      else scrollToY(locate("people"));
    }
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  DEF,
  DEFAULT_PEOPLE,
  GROUP_SLOTS,
  MAX_PEOPLE,
  MIN_PEOPLE,
  PREVIEW_POINTS,
  SLOTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  groupIndex,
  setup,
  timeline
};
