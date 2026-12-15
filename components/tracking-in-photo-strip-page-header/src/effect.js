import { SYMBOLS, SCENES, PROPS, sceneTile } from "./scenes.js";
const ACT_FOCUS = { enter: 0.5 };
const PREVIEW_POINTS = { settled: ["enter", 0.6] };
const SPANS = [["enter", 0, 1.55]];
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const CRUMBS = 2;
const FRAMES = 4;
const STAMP_MS = 360, WEL_MS = 420, WEL_PX = 10, LITE_ROW_AT = 100, LITE_ROW_MS = 350, LITE_TILE_AT = 400, LITE_TILE_MS = 400;
const NUDGE_AT = 100, NUDGE_MS = 100, DOOR_AT = 200, DOOR_MS = 580, ROLL_AT = 780, ROLL_MS = 160;
const DOT_AT = [620, 700], DOT_MS = 160;
const BAND_AT = 300, BAND_MS = 600, RAIL_AT = 300, RAIL_MS = 400;
const ARRIVE0 = 800, ARRIVE_STEP = 140, DECEL_MS = 200, DECEL_PX = 36, BOUNCE_MS = 300, BELT = 1.6, LIFT_PX = 10, TILT = 1.5;
const TICKS_AT = 20, TICK_SPEED = 300, TICK_STOP = 300, TICK_SPAN = 448, LIFE_AFTER = 60;
const TAB_AT = 1300, TAB_MS = 320;
const BRIEF = { arrive0: 300, step: 50, decel: 120, bounce: 150, belt: 4, tabAt: 430, tabMs: 170 };
const JUMP = 0.3, POLL = 150, STALL = 100, VISIBLE = 0.3, FONT_WAIT = 400;
const STAMP_EASE = "cubic-bezier(.3,1.4,.5,1)", WIPE_EASE = "cubic-bezier(.16,1,.3,1)", DOOR_EASE = "cubic-bezier(.65,0,.3,1)";
const SLIDE_EASE = "cubic-bezier(.2,.7,.2,1)", DROP_EASE = "cubic-bezier(.3,1.25,.5,1)", DECEL_EASE = "cubic-bezier(.2,.7,.3,1)";
const TRACK_K = 0.14, MID_K = 0.05, FRONT_K = 0.11, PHOTO_K = 0.04, TOP_K = 0.12, NARROW_K = 0.7;
const WIDTHS = { 4: [1.25, 1, 1.55, 0.9], 3: [1.2, 1, 1.4] };
const HEIGHTS = [1, 0.82, 0.94, 0.74];
const NARROW_STRIP = 0.8, PROP_H = 0.42, FINE_MIN = 120;
const BAND_AT_FRACTION = 0.55;
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const SVGNS = "http://www.w3.org/2000/svg";
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const filled = (value) => String(value ?? "").trim().length > 0;
const isSpace = (g) => /^\s+$/.test(g);
const hasMedia = (m) => Boolean(m && (typeof m.src === "string" && m.src.trim() || typeof Blob === "function" && m.file instanceof Blob));
const DEF = {
  paper: "#faf5ec",
  ink: "#1c1813",
  muted: "#645b50",
  line: "#ddd2c2",
  line2: "#b9a993",
  accent: "#b8612e",
  band: "#2d463c",
  bandLine: "#1e3029",
  tab: "#f3e6cf",
  tile1: "#dca46a",
  tile2: "#9db396",
  tile3: "#e3c27a",
  tile4: "#c97b62",
  base: "#faf5ec",
  highlight: "#b8612e",
  surface: "#fffaf1"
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
const pushUntil = (colour, target, test) => {
  if (test(colour)) return colour;
  if (!test(target)) return null;
  let lo = 0, hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (test(mixRgb(target, colour, mid))) hi = mid;
    else lo = mid;
  }
  return mixRgb(target, colour, hi);
};
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const hueTurn = (rgb, deg) => {
  const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h *= 60;
  }
  h = ((h + deg) % 360 + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2;
  const [a, bb, cc] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [a, bb, cc].map((v) => Math.round((v + m) * 255));
};
const themeTiles = (seed, pp, tx) => [mixRgb(seed, pp, 0.55), mixRgb(hueTurn(seed, 110), pp, 0.55), mixRgb(hueTurn(seed, 40), pp, 0.5), mixRgb(tx, seed, 0.15)];
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const theme = palette === "theme";
  const ink = get("ink"), base = get("base");
  const pp = theme ? base : get("paper");
  const tx = contrast(ink, pp) >= 7 ? ink : lift(best(pp, [ink, base]), pp, 7);
  const muted = get("muted");
  let mu = !theme && contrast(muted, pp) >= 4.5 && sameSide(muted, pp, tx) && contrast(muted, pp) < contrast(tx, pp) ? muted : mixRgb(tx, pp, 0.62);
  mu = lift(mu, pp, 4.5);
  const lineOk = (c, lo, hi) => contrast(c, pp) >= lo && contrast(c, pp) <= hi && sameSide(c, pp, tx);
  const ln = !theme && lineOk(get("line"), 1.1, 3) ? get("line") : mixRgb(tx, pp, 0.14);
  const l2 = !theme && lineOk(get("line2"), 1.5, 4.5) ? get("line2") : mixRgb(tx, pp, 0.34);
  let ac = theme ? get("highlight") : get("accent");
  if (contrast(ac, pp) < 3) ac = pushUntil(ac, tx, (c) => contrast(c, pp) >= 3) || tx;
  const mk = contrast(pp, ac) >= 3 ? pp : lift(best(ac, [pp, tx]), ac, 3);
  let bd = theme ? mixRgb(tx, ac, 0.45) : get("band");
  const bandOk = (c) => contrast(c, pp) >= 3;
  if (!bandOk(bd)) bd = pushUntil(bd, BLACK, bandOk) || pushUntil(bd, tx, bandOk) || tx;
  let bl = theme ? mixRgb(tx, bd, 0.3) : get("bandLine");
  if (!theme && !(contrast(bl, bd) >= 1.15 && contrast(bl, bd) <= 3)) bl = luminance(bd) > 0.03 ? mixRgb(BLACK, bd, 0.35) : mixRgb(WHITE, bd, 0.2);
  let tb = theme ? mixRgb(ac, get("surface"), 0.1) : get("tab");
  if (!theme && contrast(tb, pp) > 1.6) tb = pushUntil(tb, pp, (c) => contrast(c, pp) <= 1.6) || pp;
  if (contrast(tb, bd) < 1.5) tb = pushUntil(tb, away(bd), (c) => contrast(c, bd) >= 1.5) || tb;
  const tt = contrast(tx, tb) >= 7 ? tx : lift(best(tb, [tx, ink, base, pp]), tb, 7);
  let tiles = ["tile1", "tile2", "tile3", "tile4"].map(get);
  if (theme) tiles = themeTiles(ac, pp, tx);
  else {
    const groups = [];
    for (const t of tiles) if (!groups.some((g) => distance(g, t) < 22)) groups.push(t);
    if (groups.length <= 2) tiles = themeTiles(tiles[0], pp, tx);
  }
  tiles = tiles.map((t) => contrast(t, pp) >= 1.35 ? t : pushUntil(t, tx, (c) => contrast(c, pp) >= 1.35) || t);
  const lighter = luminance(pp) >= luminance(tx) ? pp : tx, darker = lighter === pp ? tx : pp;
  const out = { pp, tx, mu, ln, l2, ac, mk, bd, bl, tb, tt };
  tiles.forEach((t, k) => {
    out[`t${k}`] = t;
    out[`f${k}`] = mixRgb(darker, t, 0.18);
    out[`h${k}`] = mixRgb(lighter, t, 0.4);
    out[`d${k}`] = mixRgb(darker, t, 0.28);
    out[`sk${k}`] = lift(best(t, [pp, tx]), t, 3);
  });
  out.wm = mixRgb(lighter, tiles[2], 0.55);
  out.bh = mixRgb(lighter, bd, 0.14);
  out.rd = mixRgb(darker, bd, 0.2);
  out.tk = mixRgb(lighter, bd, 0.25);
  out.cr = mixRgb(darker, tiles[0], 0.25);
  out.pk = best(bd, [pp, tx]);
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, hexOf(v)]));
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, Georgia, "Times New Roman", "Songti SC", "SimSun", serif))';
const SERIF = 'var(--chapter-font-serif, var(--site-font-serif, Georgia, "Times New Roman", "Songti SC", "SimSun", serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
const K = [0, 1, 2, 3];
const FILLS = ["a:ac", "b:bd", "bh:bh", "p:pp", "k:tx", "wm:wm", "cr:cr", ...K.flatMap((k) => [`t${k}:t${k}`, `h${k}:h${k}`, `d${k}:d${k}`])];
const sceneCss = [
  ".sc .w{fill:var(--w)}.sc .f{fill:var(--f)}.sc .h{fill:var(--hi)}.sc .d{fill:var(--lo)}.sc .s-o{stroke:var(--sk)}.sc .s-h{stroke:var(--hi)}.sc .s-d{stroke:var(--lo)}",
  FILLS.map((x) => {
    const [cl, v] = x.split(":");
    return `.sc .${cl}{fill:var(--k-${v})}.sc .s-${cl}{stroke:var(--k-${v})}`;
  }).join(""),
  ".sc .glow{fill:var(--k-wm);opacity:.35}.sc .mkf{fill:var(--k-mk)}",
  ".sc .o{stroke:var(--sk);stroke-width:1.5px;vector-effect:non-scaling-stroke;stroke-linejoin:round}",
  ".sc .ok{stroke:var(--k-tx);stroke-width:1.5px;vector-effect:non-scaling-stroke}",
  ".sc .sl{fill:none;stroke-width:1.5px;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}",
  ".sc .sx{fill:none;stroke-linecap:round;stroke-linejoin:round}",
  ".sc .life{transform-box:fill-box}",
  ".sc .steam{fill:none;stroke:var(--sk);stroke-width:1.6px;vector-effect:non-scaling-stroke;stroke-linecap:round;opacity:0;stroke-dasharray:1 1;stroke-dashoffset:1;transform-box:fill-box}",
  K.map((k) => `.s${k}{--w:var(--k-t${k});--f:var(--k-f${k});--hi:var(--k-h${k});--lo:var(--k-d${k});--sk:var(--k-sk${k})}.s${k} .tin{background:var(--k-t${k})}`).join("")
].join("\n");
const css = `
.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;white-space:nowrap;font-size:0;line-height:0}
.chapter{position:relative;box-sizing:border-box;inline-size:100%;padding-top:76px;overflow-x:clip;isolation:isolate;--h:0;
  background:var(--k-pp);color:var(--k-tx);font-family:${SERIF};
  border:0 solid var(--paper);border-top-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.chapter *{box-sizing:border-box}
.band{position:absolute;left:0;right:0;bottom:0;top:var(--k-bt,300px);z-index:0;background:var(--k-bd)}
.body{position:relative;z-index:1;padding:28px var(--k-m,96px) 0;
  border:0 solid var(--line2);border-top-color:var(--accent);border-right-color:var(--band);border-bottom-color:var(--band-line)}
.wrap{max-inline-size:1240px;margin-inline:auto;border:0 solid var(--tab);border-top-color:var(--tile1);border-right-color:var(--tile2);border-bottom-color:var(--tile3)}
.top{position:relative}
.b3 .top{transform:translateY(calc(var(--h) * var(--k-ch,500) * -${TOP_K}px));will-change:transform}
.row1{display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;min-block-size:32px;
  border:0 solid var(--tile4);border-top-color:var(--base);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.mirror .row1{flex-direction:row-reverse}
.hello{display:flex;align-items:center;gap:10px;min-inline-size:0}
.mirror .hello{flex-direction:row-reverse}
.mk{position:relative;flex:none;inline-size:32px;block-size:32px;border-radius:50%;overflow:hidden;background:var(--k-ac)}
.sym{position:absolute;left:50%;top:50%;inline-size:62%;block-size:62%;transform:translate(-50%,-50%);fill:var(--k-mk)}
.mk .pic{position:absolute;inset:0}
.pic img,.pic video{display:block;inline-size:100%;block-size:100%}
.pic.empty img{object-fit:fill}
.welcome{margin:0;font:italic 400 18px/1.3 ${SERIF};color:var(--k-tx);overflow-wrap:anywhere;min-inline-size:0}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;row-gap:4px;
  font:500 11px/1.5 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu)}
.cr{display:inline-flex;align-items:center;min-inline-size:0}
.sep{margin-inline:10px;color:var(--k-ln);letter-spacing:0}
.cr a,.cr>span{color:var(--k-mu);text-decoration:none;overflow-wrap:anywhere;border-radius:2px}
.cr a{padding-block:4px;margin-block:-4px}
.cr a:hover{color:var(--k-tx);text-decoration:underline;text-underline-offset:3px}
.cr .cur{color:var(--k-tx)}
.row2{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end;margin-top:16px}
.title{grid-column:1 / span 8;margin:0;min-inline-size:0;font-family:${DISPLAY};font-weight:400;font-size:78px;line-height:1;letter-spacing:-.01em;color:var(--k-tx)}
.solo .title{grid-column:1 / span 10}
.mirror .title{grid-column:5 / span 8;text-align:right}
.mirror.solo .title{grid-column:3 / span 10}
.tv{display:block;text-wrap:balance;overflow-wrap:anywhere}
.li{display:block;white-space:nowrap}
.bl{display:inline-block;inline-size:0;block-size:0;vertical-align:baseline}
.side{grid-column:9 / span 4;grid-row:1;justify-self:end;display:flex;flex-direction:column;align-items:flex-end;text-align:right;min-inline-size:0;max-inline-size:100%}
.mirror .side{grid-column:1 / span 4;justify-self:start;align-items:flex-start;text-align:left}
.info{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;align-items:inherit;font:400 15px/1.45 ${SERIF};color:var(--k-tx)}
.inf{display:flex;align-items:baseline;gap:8px;max-inline-size:100%}
.dot{flex:none;align-self:center;inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-ac)}
.iw{display:block;min-inline-size:0;overflow-wrap:anywhere}
.iw a{padding-block:4px;color:var(--k-tx);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:var(--k-l2)}
.iw a:hover{text-decoration-color:var(--k-tx)}
.ctaw{margin-top:12px;max-inline-size:100%}
.info:empty+.ctaw,.side>.ctaw:first-child{margin-top:0}
.cta{display:inline-flex;align-items:center;justify-content:center;min-block-size:36px;padding:4px 16px;border-radius:999px;border:1.5px solid var(--k-tx);
  background:var(--k-pp);color:var(--k-tx);font:500 11.5px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;text-decoration:none;text-align:center;
  overflow-wrap:anywhere;transition:background-color .2s,color .2s}
a.cta:hover{background:var(--k-tx);color:var(--k-pp)}
a:focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.stripw{position:relative;margin-top:28px;padding-bottom:36px}
.scrolly .stripw{transform:translateX(calc(var(--h) * var(--k-S,200) * var(--k-dir,1) * -1px));will-change:transform}
.strip{position:relative;z-index:1;list-style:none;margin:0;padding:0;display:flex;align-items:flex-end;gap:12px;block-size:var(--k-sh,172px)}
.mirror .strip{flex-direction:row-reverse}
.tile{position:relative;flex:1 1 0;min-inline-size:0;block-size:var(--k-h,172px);transform-origin:50% 100%;transition:transform .3s cubic-bezier(.2,.7,.2,1)}
.tin{position:absolute;inset:0;z-index:1;overflow:hidden;border-radius:var(--k-r,3px);background:var(--k-t0)}
.lay{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;display:block;overflow:visible;pointer-events:none}
.follow .lay.mid{transform:translateX(calc(var(--h) * var(--k-tw,300) * var(--k-dir,1) * var(--k-pf,1) * -${MID_K}px));will-change:transform}
.follow .lay.front{transform:translateX(calc(var(--h) * var(--k-tw,300) * var(--k-dir,1) * var(--k-pf,1) * -${FRONT_K}px));will-change:transform}
.pan,.zoom{position:absolute;inset:0}
.follow .tile.has:not(.fit) .pan{transform:translateX(calc(var(--h) * var(--k-tw,300) * var(--k-dir,1) * var(--k-pf,1) * -${PHOTO_K}px)) scale(1.1);will-change:transform}
.zoom{transition:transform .3s cubic-bezier(.2,.7,.2,1)}
.tile .pic{position:absolute;inset:0;z-index:2}
.tile .pic.fitbox{inset:auto}
.tiny .fine{display:none}
.shade{position:absolute;z-index:0;left:5%;right:5%;bottom:-7px;block-size:14px;border-radius:50%;background:radial-gradient(closest-side,rgb(0 0 0 / .22),rgb(0 0 0 / 0));pointer-events:none}
.tile.flash{outline:2px solid var(--k-tx);outline-offset:2px}
.rail,.ticks{position:absolute;left:calc(var(--k-ox,0) * -1px);inline-size:calc((var(--k-cw,1440) + var(--k-S,200)) * 1px)}
.mirror .rail,.mirror .ticks{left:calc((var(--k-ox,0) + var(--k-S,200)) * -1px)}
.rail{bottom:33px;block-size:3px;background:var(--k-ln);transform-origin:calc(var(--k-cw,1440) * 1px) 50%}
.mirror .rail{transform-origin:calc(var(--k-S,200) * 1px) 50%}
.inband .rail{background:var(--k-bl);box-shadow:inset 0 1px 0 var(--k-tk)}
.ticks{bottom:24px;block-size:6px;overflow:hidden;pointer-events:none}
.tk{position:absolute;top:0;bottom:0;left:0;right:-${TICK_SPAN}px;background:repeating-linear-gradient(90deg,var(--k-ln) 0 2px,transparent 2px 14px)}
.mirror .tk{left:-${TICK_SPAN}px;right:0}
.inband .tk{background:repeating-linear-gradient(90deg,var(--k-tk) 0 2px,transparent 2px 14px)}
.props{position:absolute;bottom:36px;left:0;display:flex;align-items:flex-end;gap:28px;pointer-events:none}
.mirror .props{flex-direction:row-reverse}
.props svg{display:block;block-size:var(--k-ph,72px);inline-size:auto;overflow:visible}
.pr{--sk:var(--k-tx)}
.inband .pr{--sk:var(--k-pk)}
.tab{position:absolute;z-index:3;left:0;top:0;margin:0;max-inline-size:min(420px,100%);padding:10px 16px;border-radius:2px;background:var(--k-tb);color:var(--k-tt);
  font:italic 400 16px/1.35 ${SERIF};overflow-wrap:break-word;transform:rotate(-1.5deg);transform-origin:50% 100%;box-shadow:0 4px 0 var(--k-bl)}
.sill{position:relative;margin-top:36px;block-size:40px}
.shutter{position:absolute;z-index:4;left:0;right:0;top:var(--k-st,200px);block-size:var(--k-sz,120px);pointer-events:none}
.shutter .box{position:absolute;left:0;right:0;top:14px;bottom:0;overflow:hidden}
.door{position:absolute;inset:0;background:repeating-linear-gradient(180deg,var(--k-bd) 0 9px,var(--k-bl) 9px 10px,var(--k-bh) 10px 12px)}
.narrow .door{background:repeating-linear-gradient(180deg,var(--k-bd) 0 6.5px,var(--k-bl) 6.5px 7.5px,var(--k-bh) 7.5px 9px)}
.bar{position:absolute;left:0;right:0;bottom:0;block-size:10px;background:var(--k-bl)}
.grip{position:absolute;left:50%;top:2px;inline-size:26px;block-size:6px;margin-left:-13px;border-radius:3px;background:var(--k-ac)}
.roll{position:absolute;left:0;right:0;top:0;block-size:14px;background:var(--k-rd);box-shadow:inset 0 -1px 0 var(--k-bh);transform-origin:50% 0}
@media (hover:hover){
  .chapter:not(.pre):not(.running):not(.still) .tile:hover{transform:translateY(-4px)}
  .chapter:not(.pre):not(.running):not(.still) .tile.has:hover .zoom{transform:scale(1.036)}
}
.pre .mk{opacity:0;transform:scale(1.25) rotate(-14deg)}
.pre .welcome{opacity:0;transform:translateX(-${WEL_PX}px)}
.mirror.pre .welcome{transform:translateX(${WEL_PX}px)}
.pre .dot{transform:scale(0)}
.pre .band{clip-path:inset(0 0 0 100%)}
.mirror.pre .band{clip-path:inset(0 100% 0 0)}
.pre .rail{transform:scaleX(0)}
.pre .tile{transform:translate(calc(var(--k-dx,1600) * 1px),-${LIFT_PX}px) rotate(calc(var(--k-dir,1) * ${TILT}deg))}
.pre .shade{opacity:0;transform:scaleX(.6)}
.pre .tab{opacity:0;transform:translateY(-12px) rotate(-5deg);box-shadow:0 0 0 var(--k-bl)}
.brief.pre .mk,.brief.pre .welcome,.brief.pre .dot,.brief.pre .rail{opacity:1;transform:none}
.brief.pre .band{clip-path:none}
.brief.pre .tab{transform:translateY(-8px) rotate(-4deg)}
.lite.pre .row2{opacity:0}
.lite.pre .tile{transform:none;opacity:0}
.lite.pre .shade{opacity:1;transform:none}
.lite.pre .tab{opacity:1;transform:rotate(-1.5deg);box-shadow:0 4px 0 var(--k-bl)}
@media print{
  .shutter{display:none!important}
  .mk,.welcome,.dot,.band,.rail,.tile,.shade,.tk,.row2,.stripw,.top,.lay{transform:none!important;opacity:1!important;clip-path:none!important}
  .tab{opacity:1!important;transform:rotate(-1.5deg)!important}
}
.narrow.chapter{padding-top:68px}
.narrow .body{padding:18px 16px 0}
.narrow .row1{flex-direction:column-reverse;align-items:flex-start;justify-content:flex-start;gap:12px}
.narrow .crumbs ol{justify-content:flex-start}
.narrow .mk{inline-size:28px;block-size:28px}
.narrow .welcome{font-size:16px}
.narrow .row2{display:block;margin-top:10px}
.narrow .side{justify-self:start;align-items:flex-start;text-align:left;margin-top:14px}
.narrow .info{font-size:14px}
.narrow .cta{min-block-size:40px}
.narrow .stripw{margin-top:22px;padding-bottom:28px}
.narrow .strip{gap:8px}
.narrow .rail{bottom:25px}
.narrow .ticks{bottom:16px}
.narrow .props{bottom:28px;gap:20px}
.narrow .tab{font-size:15px;max-inline-size:100%}
.narrow .sill{margin-top:28px}
${sceneCss}
`;
const segmenter = typeof Intl === "object" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
const graphemes = (s) => segmenter ? [...segmenter.segment(s)].map((x) => x.segment) : Array.from(s);
const svgOf = (className, [box, inner], extra = {}) => {
  const svg = document.createElementNS(SVGNS, "svg");
  svg.setAttribute("viewBox", box);
  svg.setAttribute("class", className);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  for (const [k, v] of Object.entries(extra)) svg.setAttribute(k, v);
  svg.innerHTML = inner;
  return svg;
};
function paintTile(tin, scene, k) {
  const parts = sceneTile(scene, k);
  for (const layer of ["back", "mid", "front"]) {
    tin.append(svgOf(`sc lay ${layer}`, [parts.viewBox || "0 0 480 200", `<g class="${layer}">${parts[layer] || ""}</g>`], { preserveAspectRatio: "xMidYMax slice" }));
  }
}
const LIFE = {
  swing: [1100, [0, -8, 6, -3, 1, 0], "rotate", "deg"],
  lamp: [1e3, [0, -6, 5, -2, 0], "rotate", "deg"],
  hook: [900, [0, -7, 5, -2, 0], "rotate", "deg"],
  sway: [1e3, [0, 3, -2, 0], "skewX", "deg"],
  rock: [800, [0, 4, -4, 2, 0], "rotate", "deg"],
  tilt: [900, [0, -5, 2, 0], "rotate", "deg"],
  stem: [1100, [0, 3, -3, 1.5, 0], "skewX", "deg"],
  flame: [600, [1, 1.18, 0.94, 1], "scaleY", ""],
  peel: [1e3, [0, 6, 6, 0], "translateX", "px"]
};
function lifeOf(root, at, speed, animate) {
  for (const el of root.querySelectorAll("[data-life]")) {
    const kind = el.dataset.life, i = Number(el.dataset.i || 0);
    if (kind === "steam") {
      animate(el, [
        { opacity: 0, strokeDashoffset: 1, transform: "translateY(0px)" },
        { opacity: 0.6, strokeDashoffset: 0.55, offset: 0.25 },
        { opacity: 0.6, strokeDashoffset: 0, transform: "translateY(-5px)", offset: 0.6 },
        { opacity: 0, strokeDashoffset: 0, transform: "translateY(-10px)" }
      ], 1e3 * speed, at * speed, "ease-out");
      continue;
    }
    if (kind === "pour") {
      animate(el, [{ strokeDashoffset: 0 }, { strokeDashoffset: -48 }], 800 * speed, at * speed, "linear");
      continue;
    }
    const spec = LIFE[kind];
    if (!spec) continue;
    const [ms, values, fn, unit] = spec, sign = kind === "stem" && i % 2 === 0 ? -1 : 1;
    const delay = kind === "stem" ? Math.max(0, i - 1) * 100 : 0;
    animate(el, values.map((v) => ({ transform: `${fn}(${fn === "scaleY" ? v : v * sign}${unit})` })), ms * speed, (at + delay) * speed, "ease-in-out");
  }
}
const played = /* @__PURE__ */ new WeakSet();
const keyOf = (host) => host.parentNode || host;
const SESSION_KEY = "own-tracking-in-photo-strip-page-header:opened";
let openedHere = false;
const opened = () => {
  if (openedHere) return true;
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
};
function markOpened(on = true) {
  openedHere = on;
  try {
    if (on) window.sessionStorage.setItem(SESSION_KEY, "1");
    else window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
  }
}
function forgetPlayed(host) {
  played.delete(host);
  if (host.parentNode) played.delete(host.parentNode);
  markOpened(false);
}
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const short = window.innerHeight < 520;
  const still = Boolean(ctx.reduced) || quality === "static" || short;
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const scene = SCENES.includes(motion.scene) ? motion.scene : "shop";
  const speed = clamp(Number(motion.speed) || 1, 0.6, 1.6);
  const stripOn = motion.strip !== false;
  const bandOn = motion.band !== false;
  const frames = String(motion.frames) === "3" ? 3 : 4;
  const stripH = clamp(Number(motion.stripHeight) || 172, 100, 220);
  const mirrorWanted = motion.mirror === true;
  const radiusRaw = Number(motion.radius);
  const radius = clamp(Number.isFinite(radiusRaw) && motion.radius !== "" && motion.radius !== null && motion.radius !== void 0 ? radiusRaw : 3, 0, 16);
  const titleText = String(config.title ?? "");
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  chapter.dataset.scene = scene;
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.classList.toggle("lite", lite);
  chapter.classList.toggle("still", still);
  chapter.classList.toggle("scrolly", !still);
  chapter.classList.toggle("follow", !still && !lite);
  const widthNow = () => chapter.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
  root.append(chapter);
  chapter.classList.toggle("narrow", widthNow() < 720);
  let band = null;
  if (bandOn) {
    band = make("div", "band");
    band.setAttribute("aria-hidden", "true");
    chapter.append(band);
  }
  const body = make("div", "body");
  body.dataset.actBlock = "enter";
  const wrap = make("div", "wrap");
  body.append(wrap);
  chapter.append(body);
  const top = make("div", "top");
  wrap.append(top);
  const row1 = make("div", "row1");
  const hello = make("div", "hello");
  const mk = make("div", "mk");
  const markMedia = hasMedia(config.mark);
  if (!markMedia) mk.append(svgOf("sym", SYMBOLS[scene]));
  const markPic = ctx.slot("mark", { className: "pic" });
  if (!markMedia) {
    markPic.classList.add("empty");
    const im = markPic.querySelector("img");
    if (im) {
      im.src = BLANK;
      im.alt = "";
    }
  }
  mk.append(markPic);
  hello.append(mk);
  let welcome = null;
  if (filled(config.welcome)) {
    welcome = ctx.text("p", "welcome", "welcome");
    hello.append(welcome);
  }
  row1.append(hello);
  const crumbs = (Array.isArray(config.crumbs) ? config.crumbs : []).slice(0, CRUMBS).map((c, k) => ({ c, k })).filter(({ c }) => c && typeof c === "object" && filled(c.text));
  if (crumbs.length) {
    const nav = make("nav", "crumbs");
    if (filled(config.a11y?.breadcrumb)) {
      nav.setAttribute("aria-label", String(config.a11y.breadcrumb).trim());
      const keep = ctx.text("span", "stash", "a11y.breadcrumb");
      keep.setAttribute("aria-hidden", "true");
      nav.append(keep);
    }
    const ol = make("ol", "");
    nav.append(ol);
    crumbs.forEach(({ k }, i) => {
      const last = i === crumbs.length - 1;
      const href = ctx.href(`crumbs.${k}.link`);
      const li = make("li", "cr");
      if (i > 0) {
        const sep = make("span", "sep", "/");
        sep.setAttribute("aria-hidden", "true");
        li.append(sep);
      }
      const el = make(href ? "a" : "span", last ? "cur" : "lk");
      if (href) el.setAttribute("href", href);
      if (last) el.setAttribute("aria-current", "page");
      el.append(ctx.text("span", "", `crumbs.${k}.text`));
      li.append(el);
      ol.append(li);
    });
    row1.append(nav);
  }
  top.append(row1);
  const row2 = make("div", "row2");
  const h1 = make(motion.headingLevel === "h2" ? "h2" : "h1", "title");
  const tv = ctx.mark(make("span", "tv"), "title");
  h1.append(tv);
  row2.append(h1);
  const side = make("div", "side");
  const info = make("ul", "info");
  const rows = [];
  for (let k = 0; k < 2; k++) {
    if (!filled(config.info?.[k]?.text)) continue;
    const li = make("li", "inf"), dot = make("span", "dot"), iw = make("span", "iw");
    dot.setAttribute("aria-hidden", "true");
    const href = ctx.href(`info.${k}.link`);
    const t = ctx.text("span", "", `info.${k}.text`);
    if (href) {
      const a = make("a", "");
      a.setAttribute("href", href);
      a.append(t);
      iw.append(a);
    } else iw.append(t);
    li.append(dot, iw);
    info.append(li);
    rows.push({ dot, iw });
  }
  if (rows.length) side.append(info);
  let ctaw = null;
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    ctaw = make("div", "ctaw");
    const a = make(href ? "a" : "span", "cta");
    if (href) a.setAttribute("href", href);
    a.append(ctx.text("span", "", "cta.text"));
    ctaw.append(a);
    side.append(ctaw);
  }
  if (rows.length || ctaw) row2.append(side);
  else chapter.classList.add("solo");
  top.append(row2);
  const tiles = [];
  let stripw = null, strip = null, rail = null, ticks = null, tk = null, props = null, sill = null, tab = null;
  if (stripOn) {
    stripw = make("div", "stripw");
    strip = make("ul", "strip");
    for (let k = 0; k < frames; k++) {
      const path = `strip.${k}.media`;
      const li = make("li", `tile s${k}`), tin = make("div", "tin"), shade = make("i", "shade");
      shade.setAttribute("aria-hidden", "true");
      const has = hasMedia(config.strip?.[k]?.media);
      const pic = ctx.slot(path, { className: "pic" });
      if (has) {
        const pan = make("div", "pan"), zoom = make("div", "zoom");
        zoom.append(pic);
        pan.append(zoom);
        tin.append(pan);
        li.classList.add("has");
      } else {
        paintTile(tin, scene, k);
        pic.classList.add("empty");
        const im = pic.querySelector("img");
        if (im) {
          im.src = BLANK;
          im.alt = "";
        }
        tin.append(pic);
      }
      li.append(shade, tin);
      strip.append(li);
      const ratio = has && typeof ctx.ratio === "function" ? ctx.ratio(path) : null;
      if (ratio) li.classList.add("fit");
      tiles.push({ li, tin, pic, shade, has, ratio, k, dx: 0, life: [] });
    }
    rail = make("i", "rail");
    rail.setAttribute("aria-hidden", "true");
    ticks = make("i", "ticks");
    ticks.setAttribute("aria-hidden", "true");
    tk = make("i", "tk");
    ticks.append(tk);
    props = make("div", "props");
    props.setAttribute("aria-hidden", "true");
    for (const [w, h, inner] of PROPS) props.append(svgOf("sc pr", [`0 0 ${w} ${h}`, inner]));
    stripw.append(rail, ticks, props, strip);
    if (bandOn) stripw.classList.add("inband");
    wrap.append(stripw);
  } else {
    sill = make("div", "sill");
    wrap.append(sill);
  }
  if (filled(config.tagline)) {
    tab = ctx.text("p", "tab", "tagline");
    (stripw || sill).append(tab);
  }
  let state = still || played.has(keyOf(host)) ? "done" : "wait";
  const editing = ctx.editing === true;
  const brief = state === "wait" && !lite && !editing && opened();
  chapter.classList.toggle("brief", brief);
  let shutter = null, door = null, roll = null;
  if (state === "wait") {
    chapter.classList.add("pre");
    if (!lite && !brief) {
      shutter = make("div", "shutter");
      shutter.setAttribute("aria-hidden", "true");
      const boxEl = make("div", "box");
      door = make("div", "door");
      roll = make("div", "roll");
      const bar = make("div", "bar");
      bar.append(make("i", "grip"));
      door.append(bar);
      boxEl.append(door);
      shutter.append(boxEl, roll);
      chapter.append(shutter);
    }
  }
  const dropShutter = () => {
    if (shutter) {
      shutter.remove();
      shutter = null;
    }
  };
  const range = document.createRange();
  let titleLines = [], baseProbe = null;
  function measureTitle(fs) {
    tv.replaceChildren(document.createTextNode(titleText));
    const node = tv.firstChild, lines = [];
    let cur = null, topAt = null, off = 0;
    for (const g of graphemes(titleText)) {
      const start = off;
      off += g.length;
      if (isSpace(g)) {
        if (cur) cur.end = off;
        continue;
      }
      range.setStart(node, start);
      range.setEnd(node, off);
      const rect = range.getClientRects()[0];
      if (rect && (topAt === null || rect.top > topAt + fs * 0.5)) {
        cur = { start, end: off };
        lines.push(cur);
        topAt = rect.top;
      } else if (cur) cur.end = off;
    }
    if (lines.length) {
      lines[0].start = 0;
      lines[lines.length - 1].end = titleText.length;
    }
    return lines;
  }
  function buildTitle(lines) {
    tv.replaceChildren();
    titleLines = lines.map(({ start, end }) => {
      const el = make("span", "li", titleText.slice(start, end));
      tv.append(el);
      return el;
    });
    baseProbe = make("span", "bl");
    baseProbe.setAttribute("aria-hidden", "true");
    (titleLines[titleLines.length - 1] || tv).append(baseProbe);
  }
  function fitTitle(W, narrow) {
    let fs = narrow ? Math.min(0.1 * W, 42) : clamp(0.054 * W, 44, 84);
    const minFs = narrow ? 26 : Math.max(26, 0.034 * W);
    const maxLines = narrow ? 3 : 2;
    h1.style.fontSize = `${fs}px`;
    if (!titleText.trim()) {
      buildTitle([]);
      return;
    }
    let lines = [];
    for (let k = 0; k < 16; k++) {
      h1.style.fontSize = `${fs}px`;
      lines = measureTitle(fs);
      if (lines.length <= maxLines || fs <= minFs + 0.1) break;
      fs = Math.max(minFs, fs * 0.94);
    }
    buildTitle(lines);
    for (let k = 0; k < 6; k++) {
      const avail = tv.clientWidth;
      const widest = Math.max(0, ...titleLines.map((l) => l.scrollWidth));
      if (!avail || widest <= avail + 0.5) break;
      fs = fs * Math.max(0.88, avail / widest * 0.995);
      h1.style.fontSize = `${fs}px`;
      buildTitle(measureTitle(fs));
    }
  }
  const offIn = (el) => {
    let x = 0, y = 0;
    for (let at = el; at && at !== chapter; at = at.offsetParent) {
      x += at.offsetLeft;
      y += at.offsetTop;
    }
    return { x, y };
  };
  let tallest = 0;
  function placeStrip(narrow, W) {
    if (!stripw) return;
    const k0 = narrow ? NARROW_STRIP : 1;
    const heights = tiles.map((t) => Math.round(stripH * k0 * HEIGHTS[t.k] * 10) / 10);
    tallest = Math.max(...heights);
    strip.style.setProperty("--k-sh", `${tallest}px`);
    const weights = WIDTHS[frames];
    const gap = narrow ? 8 : 12;
    const cw = Math.max(1, strip.clientWidth || W - 32);
    const unit = (cw - gap * (frames - 1)) / weights.reduce((a, b) => a + b, 0);
    tiles.forEach((t, i) => {
      t.li.style.setProperty("--k-h", `${heights[i]}px`);
      const want = t.ratio ? heights[i] * clamp(t.ratio, 0.6, 2.2) : weights[t.k] * unit;
      t.li.style.flexGrow = String(Math.round(want * 100) / 100);
    });
    const ox = offIn(stripw).x;
    for (const t of tiles) {
      const tw = t.li.clientWidth, th = t.li.clientHeight;
      t.li.style.setProperty("--k-tw", String(Math.round(tw * 10) / 10));
      t.li.classList.toggle("tiny", tw < FINE_MIN);
      const left = ox + t.li.offsetLeft;
      t.dx = mirror ? -(left + tw + 24) : W - left + 24;
      t.li.style.setProperty("--k-dx", String(Math.round(t.dx)));
      if (!t.ratio) {
        t.pic.classList.remove("fitbox");
        for (const key of ["left", "top", "width", "height"]) t.pic.style[key] = "";
        continue;
      }
      if (!tw || !th) continue;
      let w, h;
      if (tw / th > t.ratio) {
        h = th;
        w = th * t.ratio;
      } else {
        w = tw;
        h = tw / t.ratio;
      }
      t.pic.classList.add("fitbox");
      Object.assign(t.pic.style, { left: `${(tw - w) / 2}px`, top: `${th - h}px`, width: `${w}px`, height: `${h}px` });
    }
    chapter.style.setProperty("--k-ox", String(Math.round(ox * 10) / 10));
    chapter.style.setProperty("--k-ph", `${Math.round(tallest * PROP_H * 10) / 10}px`);
    const pw = props.offsetWidth;
    props.style.left = `${mirror ? -ox - 16 - pw : W - ox + 16}px`;
  }
  function placeTab(narrow) {
    if (!tab) return;
    const th = tab.offsetHeight;
    if (stripw) {
      const bottom = strip.offsetTop + strip.offsetHeight;
      let left = 0;
      const second = tiles[1];
      const sw = stripw.clientWidth, tw = Math.min(tab.offsetWidth, sw);
      if (!narrow && second) {
        left = mirror ? second.li.offsetLeft + second.li.offsetWidth - tw : second.li.offsetLeft;
        left = clamp(left, 0, Math.max(0, sw - tw));
      } else if (mirror && !narrow) left = Math.max(0, sw - tw);
      tab.style.left = `${left}px`;
      tab.style.top = `${bottom - th / 2}px`;
    } else {
      tab.style.left = mirror && !narrow ? `${Math.max(0, sill.clientWidth - tab.offsetWidth)}px` : "0px";
      tab.style.top = `${-th / 2}px`;
    }
  }
  function placeBand() {
    if (!band) return;
    const y = stripw ? offIn(strip).y + tallest * BAND_AT_FRACTION : offIn(sill).y;
    chapter.style.setProperty("--k-bt", `${Math.round(y * 10) / 10}px`);
  }
  function placeShutter(narrow) {
    if (!shutter) return;
    const tTop = offIn(h1).y;
    let a = narrow ? tTop : offIn(row2).y, b = tTop + h1.offsetHeight;
    if (side.isConnected) b = Math.max(b, offIn(side).y + side.offsetHeight);
    const pad = narrow ? 12 : 16;
    chapter.style.setProperty("--k-st", `${Math.round((a - pad) * 10) / 10}px`);
    chapter.style.setProperty("--k-sz", `${Math.round((b - a + 2 * pad) * 10) / 10}px`);
  }
  function alignSide() {
    if (!side.isConnected || chapter.classList.contains("narrow")) {
      side.style.paddingBottom = "";
      return;
    }
    side.style.paddingBottom = "0px";
    if (!baseProbe) return;
    const drop = h1.getBoundingClientRect().bottom - baseProbe.getBoundingClientRect().bottom;
    side.style.paddingBottom = `${Math.max(0, Math.round(drop * 10) / 10)}px`;
  }
  let mirror = false;
  function layout() {
    const W = widthNow(), narrow = W < 720;
    chapter.classList.toggle("narrow", narrow);
    mirror = mirrorWanted && !narrow;
    chapter.classList.toggle("mirror", mirror);
    chapter.classList.toggle("b3", !still && !lite && !narrow);
    chapter.style.setProperty("--k-m", `${Math.round(clamp(0.06 * W, 16, 96) * 10) / 10}px`);
    chapter.style.setProperty("--k-r", `${Math.round(radius * clamp(W / 1440, 0.5, 1) * 10) / 10}px`);
    chapter.style.setProperty("--k-cw", String(W));
    chapter.style.setProperty("--k-S", String(Math.round(TRACK_K * W * 10) / 10));
    chapter.style.setProperty("--k-dir", mirror ? "-1" : "1");
    chapter.style.setProperty("--k-pf", narrow ? String(NARROW_K) : "1");
    fitTitle(W, narrow);
    alignSide();
    placeStrip(narrow, W);
    placeTab(narrow);
    placeBand();
    placeShutter(narrow);
    chapter.style.setProperty("--k-ch", String(chapter.offsetHeight));
  }
  const geo = { top: 0, height: 1 };
  let lastH = -1, seenY = window.scrollY, rafPending = false;
  function measure() {
    geo.top = chapter.getBoundingClientRect().top + window.scrollY;
    geo.height = Math.max(1, chapter.offsetHeight);
  }
  function applyH(force = false) {
    seenY = window.scrollY;
    if (still) return;
    const h = clamp((seenY - geo.top) / geo.height, 0, 1);
    if (!force && (h === lastH || Math.abs(h - lastH) < 1e-3 && h > 0 && h < 1)) return;
    lastH = h;
    chapter.style.setProperty("--h", String(Math.round(h * 1e4) / 1e4));
  }
  const frameH = () => {
    rafPending = false;
    applyH();
  };
  const anims = /* @__PURE__ */ new Set(), extras = /* @__PURE__ */ new Set();
  let raf = 0, lastFrame = 0;
  const tick = () => {
    lastFrame = performance.now();
    raf = state === "run" ? requestAnimationFrame(tick) : 0;
  };
  scope.add(() => {
    if (raf) cancelAnimationFrame(raf);
    for (const a of anims) a.cancel();
    anims.clear();
    for (const a of extras) a.cancel();
    extras.clear();
  });
  const run = (el, kf, ms, at, easing, fill = "backwards", after = null) => {
    if (!el) return null;
    const a = el.animate(kf, { duration: ms * speed, delay: at * speed, easing, fill });
    anims.add(a);
    a.onfinish = () => {
      anims.delete(a);
      after?.();
      if (!anims.size && state === "run") done();
    };
    return a;
  };
  const lifeIn = (t, at, entrance) => {
    for (const a of t.life) a.cancel();
    t.life = [];
    lifeOf(t.tin, at, entrance ? speed : 1, (el, kf, ms, delay, easing) => {
      const a = el.animate(kf, { duration: ms, delay, easing });
      t.life.push(a);
      (entrance ? anims : extras).add(a);
      a.onfinish = () => {
        anims.delete(a);
        extras.delete(a);
        if (entrance && !anims.size && state === "run") done();
      };
    });
  };
  const T = (x, y, r, a = 1, b = 1) => `translate(${Math.round(x * 10) / 10}px, ${y}px) rotate(${Math.round(r * 100) / 100}deg) scale(${a}, ${b})`;
  function play() {
    if (state !== "wait") return;
    state = "run";
    chapter.classList.add("running");
    chapter.classList.remove("pre");
    if (!editing) markOpened(true);
    if (brief) {
      playBrief();
      return;
    }
    const sx = mirror ? -1 : 1;
    run(mk, [{ opacity: 0, transform: "scale(1.25) rotate(-14deg)" }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: "none" }], STAMP_MS, 0, STAMP_EASE);
    run(welcome, [{ opacity: 0, transform: `translateX(${-sx * WEL_PX}px)` }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: "none" }], WEL_MS, 0, SLIDE_EASE);
    if (shutter) {
      run(shutter, [{ transform: "none" }, { transform: "translateY(3px)", offset: 0.5 }, { transform: "none" }], NUDGE_MS, NUDGE_AT, "ease-in-out");
      run(door, [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], DOOR_MS, DOOR_AT, DOOR_EASE, "both");
      run(roll, [{ transform: "scaleY(1)", opacity: 1 }, { transform: "scaleY(0)", opacity: 0 }], ROLL_MS, ROLL_AT, "ease-in", "both", dropShutter);
    }
    if (lite) run(row2, [{ opacity: 0 }, { opacity: 1 }], LITE_ROW_MS, LITE_ROW_AT, "ease-out");
    rows.forEach(({ dot }, i) => run(dot, [{ transform: "scale(0)" }, { transform: "none" }], DOT_MS, DOT_AT[i], STAMP_EASE));
    if (band) run(band, [{ clipPath: mirror ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0)" }], BAND_MS, BAND_AT, WIPE_EASE);
    if (rail) run(rail, [{ transform: "scaleX(0)" }, { transform: "none" }], RAIL_MS, RAIL_AT, WIPE_EASE);
    const v = BELT * lastW / 1e3;
    tiles.forEach((t, i) => {
      if (lite) {
        run(t.li, [{ opacity: 0 }, { opacity: 1 }], LITE_TILE_MS, LITE_TILE_AT, "ease-out");
        return;
      }
      const arrive = ARRIVE0 + i * ARRIVE_STEP, dist = Math.abs(t.dx);
      const depart = Math.max(0, arrive - DECEL_MS - Math.max(0, dist - DECEL_PX) / v);
      const travel = arrive - DECEL_MS - depart, total = travel + DECEL_MS + BOUNCE_MS;
      run(t.li, [
        { offset: 0, transform: T(t.dx, -LIFT_PX, TILT * sx), easing: "linear" },
        { offset: travel / total, transform: T(sx * Math.min(DECEL_PX, dist), -LIFT_PX, TILT * sx), easing: DECEL_EASE },
        { offset: (travel + DECEL_MS) / total, transform: T(0, -LIFT_PX, TILT * sx), easing: "cubic-bezier(.5,0,.9,.5)" },
        { offset: (travel + DECEL_MS + 0.55 * BOUNCE_MS) / total, transform: T(0, 0, -0.8 * sx, 1.015, 0.965), easing: "ease-out" },
        { offset: (travel + DECEL_MS + 0.78 * BOUNCE_MS) / total, transform: T(0, -2, 0), easing: "ease-in-out" },
        { offset: 1, transform: T(0, 0, 0) }
      ], total, depart, "linear");
      run(t.shade, [{ opacity: 0, transform: "scaleX(.6)" }, { opacity: 1, transform: "none" }], BOUNCE_MS, arrive, "ease-out");
      if (!t.has) lifeIn(t, arrive + LIFE_AFTER, true);
    });
    if (tk && tiles.length && !lite) {
      const lin = ARRIVE0 + (tiles.length - 1) * ARRIVE_STEP - TICKS_AT, x1 = TICK_SPEED * lin / 1e3;
      const x2 = Math.min(TICK_SPAN, Math.ceil((x1 + TICK_SPEED * TICK_STOP / 2e3) / 14) * 14), dir = mirror ? 1 : -1;
      run(tk, [
        { transform: "translateX(0px)", easing: "linear" },
        { offset: lin / (lin + TICK_STOP), transform: `translateX(${dir * x1}px)`, easing: DECEL_EASE },
        { transform: `translateX(${dir * x2}px)` }
      ], lin + TICK_STOP, TICKS_AT, "linear");
    }
    if (tab && !lite) {
      run(tab, [
        { opacity: 0, transform: "translateY(-12px) rotate(-5deg)", boxShadow: "0 0 0 var(--k-bl)" },
        { opacity: 1, offset: 0.4 },
        { opacity: 1, transform: "rotate(-1.5deg)", boxShadow: "0 4px 0 var(--k-bl)" }
      ], TAB_MS, TAB_AT, DROP_EASE);
    }
    if (!anims.size) {
      done();
      return;
    }
    tick();
  }
  function playBrief() {
    const sx = mirror ? -1 : 1, k = Math.min(speed, 1), v = BRIEF.belt * lastW / 1e3;
    const go = (el, kf, ms, at, easing) => run(el, kf, ms / speed * k, at / speed * k, easing);
    tiles.forEach((t, i) => {
      const arrive = BRIEF.arrive0 + i * BRIEF.step, dist = Math.abs(t.dx);
      const depart = Math.max(0, arrive - BRIEF.decel - Math.max(0, dist - DECEL_PX) / v);
      const travel = arrive - BRIEF.decel - depart, total = travel + BRIEF.decel + BRIEF.bounce;
      go(t.li, [
        { offset: 0, transform: T(t.dx, -LIFT_PX, TILT * sx), easing: "linear" },
        { offset: travel / total, transform: T(sx * Math.min(DECEL_PX, dist), -LIFT_PX, TILT * sx), easing: DECEL_EASE },
        { offset: (travel + BRIEF.decel) / total, transform: T(0, -LIFT_PX, TILT * sx), easing: "cubic-bezier(.5,0,.9,.5)" },
        { offset: (travel + BRIEF.decel + 0.6 * BRIEF.bounce) / total, transform: T(0, 0, -0.6 * sx, 1.01, 0.975), easing: "ease-out" },
        { offset: 1, transform: T(0, 0, 0) }
      ], total, depart, "linear");
      go(t.shade, [{ opacity: 0, transform: "scaleX(.6)" }, { opacity: 1, transform: "none" }], BRIEF.bounce, arrive, "ease-out");
    });
    if (tk && tiles.length) {
      const lin = BRIEF.arrive0 + (tiles.length - 1) * BRIEF.step, x = Math.round(TICK_SPEED * lin / 1e3 / 14) * 14;
      go(tk, [{ transform: "translateX(0px)" }, { transform: `translateX(${(mirror ? 1 : -1) * x}px)` }], lin, 0, DECEL_EASE);
    }
    if (tab) go(tab, [
      { opacity: 0, transform: "translateY(-8px) rotate(-4deg)", boxShadow: "0 0 0 var(--k-bl)" },
      { opacity: 1, offset: 0.4 },
      { opacity: 1, transform: "rotate(-1.5deg)", boxShadow: "0 4px 0 var(--k-bl)" }
    ], BRIEF.tabMs, BRIEF.tabAt, DROP_EASE);
    if (!anims.size) {
      done();
      return;
    }
    tick();
  }
  function done() {
    state = "done";
    played.add(keyOf(host));
    chapter.classList.remove("running", "pre");
    dropShutter();
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (deferred) relayout(true);
  }
  function finishAll() {
    for (const a of [...anims]) {
      try {
        a.finish();
      } catch {
        a.cancel();
      }
    }
    anims.clear();
    done();
  }
  function settle() {
    if (state === "run") finishAll();
    else if (state === "wait") done();
  }
  const visibleEnough = () => {
    const t = geo.top - window.scrollY, b = t + geo.height, vh = window.innerHeight;
    const seen = Math.min(b, vh) - Math.max(t, 0);
    return geo.height > 1 && seen >= VISIBLE * Math.min(geo.height, vh);
  };
  let ready = false;
  function check(jump) {
    if (state === "done") return;
    if (jump) {
      settle();
      return;
    }
    if (state === "wait" && ready && visibleEnough()) {
      try {
        play();
      } catch {
        finishAll();
      }
    }
  }
  let lastW = -1, lastVh = -1, deferred = false;
  function relayout(force = false) {
    const y = window.scrollY, w = widthNow(), vh = window.innerHeight;
    if (!force && w === lastW && vh === lastVh) {
      measure();
      applyH(true);
      return;
    }
    if (state === "run" && w === lastW && vh === lastVh) {
      deferred = true;
      return;
    }
    lastW = w;
    lastVh = vh;
    deferred = false;
    if (state === "run") finishAll();
    layout();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    measure();
    applyH(true);
  }
  relayout(true);
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), driftAt = 0;
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
    prevY = eventY = y;
    lastEventAt = performance.now();
    if (!rafPending && !still) {
      rafPending = true;
      requestAnimationFrame(frameH);
    }
    check(jump);
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (y !== seenY && !rafPending) applyH();
    if (state !== "done") {
      const off = Math.abs(y - eventY) > 0.5;
      if (!off) driftAt = 0;
      else if (!driftAt) driftAt = now;
      if (off && now - driftAt >= 200 && now - lastEventAt > 200) {
        prevY = eventY = y;
        lastEventAt = now;
        driftAt = 0;
        settle();
      } else if (state === "run" && now - lastFrame > STALL) finishAll();
      else check(false);
    }
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  scope.listen(window, "beforeprint", () => settle());
  scope.listen(window, "resize", () => {
    if (window.innerHeight < 520 !== short) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  });
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      if (widthNow() !== lastW) relayout();
      else if (state !== "run") {
        const narrow = chapter.classList.contains("narrow");
        alignSide();
        placeStrip(narrow, widthNow());
        placeTab(narrow);
        placeBand();
        placeShutter(narrow);
        chapter.style.setProperty("--k-ch", String(chapter.offsetHeight));
        measure();
        applyH(true);
      } else {
        measure();
        applyH(true);
      }
    });
    watch.observe(chapter);
    const page = new ResizeObserver(() => {
      measure();
      applyH(true);
    });
    page.observe(document.documentElement);
    scope.observe(watch);
    scope.observe(page);
  }
  for (const t of tiles) {
    const im = t.has ? t.pic.querySelector("img") : null;
    if (im) scope.listen(im, "load", () => {
      measure();
      applyH(true);
    });
    if (!t.has && !still && !lite) scope.listen(t.li, "pointerenter", (event) => {
      if (event.pointerType !== "mouse" || state !== "done" || !window.matchMedia?.("(hover:hover)").matches) return;
      lifeIn(t, 0, false);
    });
  }
  const fontsReady = document.fonts?.ready || Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, FONT_WAIT))]).then(() => {
    if (!scope.alive) return;
    relayout(true);
    ready = true;
    check(false);
  });
  fontsReady.then(() => {
    if (scope.alive && ready) relayout(true);
  });
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function posFor(key) {
    const topY = docTop(chapter), bottom = topY + chapter.offsetHeight, vh = window.innerHeight;
    let y = Math.max(0, topY);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const act = PREVIEW_POINTS[key] ? PREVIEW_POINTS[key][0] : key;
    if (!SPANS.some((s) => s[0] === act)) return null;
    settle();
    measure();
    const y = posFor(key);
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  function reveal(path) {
    settle();
    const y = posFor("enter");
    window.scrollTo({ top: y, behavior: "instant" });
    prevY = eventY = window.scrollY;
    lastEventAt = performance.now();
    measure();
    applyH(true);
    const m = /^strip\.(\d+)\.media$/.exec(String(path ?? ""));
    const t = m ? tiles[Number(m[1])] : null;
    if (t) {
      t.li.classList.add("flash");
      scope.later(() => t.li.classList.remove("flash"), 400);
    }
  }
  return { reveal, refresh() {
    relayout(true);
  }, locate };
}
export {
  ACT_FOCUS,
  CRUMBS,
  FRAMES,
  PREVIEW_POINTS,
  SCENES,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  markOpened,
  paintTile,
  setup,
  timeline
};
