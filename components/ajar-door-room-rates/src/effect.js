import { clamp } from "./runtime/ease.js";
import { artHtml } from "./art.js";
const MIN_ROOMS = 1, MAX_ROOMS = 8, DEFAULT_ROOMS = 4, SLOTS = 4, GROUP_SLOTS = 4, MAX_TAGS = 6;
const SPANS = [["head", 0.13, 0.51], ["rooms", 0.51, 1.58], ["desk", 1.58, 1.79]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.4, rooms: 0.3, desk: 0.6 };
const PREVIEW_POINTS = { corridor: ["rooms", 0.05], opening: ["rooms", 0.05], "room-hover": ["rooms", 0.05], grouped: ["rooms", 0.4] };
const WALL_MS = 420, DOOR_AT = 300, DOOR_STEP = 140, DOOR_MS = 760, FOB_MS = 1100, INFO_MS = 420, INFO_STEP = 60;
const SIGN_MS = 320, HEAD_MS = 460, HEAD_STEP = 80, DIR_MS = 360, DIR_STEP = 50, SCREW_MS = 200;
const DESK_LINE = 520, DESK_ICON = 300, DESK_STEP = 80, PEEK_MS = 1e3, LITE_MS = 700, HOVER_FOB = 700;
const JUMP = 0.3, POLL = 150, STALL = 100;
const EASE = "cubic-bezier(.2,.7,.2,1)", DOOR_EASE = "cubic-bezier(.25,.8,.25,1)";
const REST = 84, OPEN = 100, PEEK_NARROW = 92;
const DEF = {
  paper: "#f6f0e8",
  wall: "#ead2cb",
  skirting: "#3a302b",
  ink: "#1e1a17",
  muted: "#5d544d",
  line: "#d8cabd",
  line2: "#2a2420",
  frame: "#fbf8f3",
  door1: "#2f5a4c",
  door2: "#c79ea2",
  door3: "#2d3a56",
  door4: "#c98a3b",
  brass: "#b58a3f",
  fob: "#f1e4c9",
  sign: "#fbf8f3",
  tagFill: "#efe4d8",
  accent: "#1f6a4e",
  onAccent: "#f7f2ea",
  draw1: "#e8d6c2",
  draw2: "#2f5a4c",
  draw3: "#c98a3b",
  draw4: "#a9bccd",
  draw5: "#b8644d",
  draw6: "#6c7d52",
  base: "#f7f3ec",
  text: "#1f1c19",
  subtle: "#5f5850",
  rule: "#ddd3c8",
  highlight: "#3d6b8c",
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
const withL = (rgb, deg, l) => {
  const [h, s] = hsl(rgb);
  return fromHsl([(h + deg + 360) % 360, clamp(Math.max(s, 0.35), 0, 1), l]);
};
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const apart = (list, min) => list.filter((c, i) => list.some((o, j) => j !== i && dist(c, o) < min)).length;
const deriveDoors = (acc, pg, tx) => [acc, mixRgb(turn(acc, 40), pg, 0.65), mixRgb(tx, acc, 0.4), turn(acc, -50)];
const deriveDraws = (acc, pg, tx, d1, d4) => [mixRgb(acc, pg, 0.12), d1, d4, mixRgb(turn(acc, 180), pg, 0.45), mixRgb(turn(acc, -20), tx, 0.8), turn(acc, 90, 0.3)];
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, l2, wl, sk, fr, doors, br, fb, sg, tf, acc, oa0, draws;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const dark = luminance(pg) < 0.18;
    mu = mixRgb(tx, pg, 0.6);
    ln = mixRgb(tx, pg, 0.18);
    l2 = mixRgb(tx, pg, 0.85);
    acc = get("highlight");
    if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
    wl = mixRgb(acc, pg, 0.22);
    sk = mixRgb(tx, pg, 0.8);
    fr = dark ? mixRgb(tx, pg, 0.1) : mixRgb(WHITE, pg, 0.5);
    doors = deriveDoors(acc, pg, tx);
    br = withL(acc, 25, 0.55);
    fb = dark ? mixRgb(tx, pg, 0.16) : mixRgb(WHITE, pg, 0.6);
    sg = fr;
    tf = mixRgb(tx, pg, 0.08);
    oa0 = best(acc, [tx, pg]);
    draws = deriveDraws(acc, pg, tx, doors[0], doors[3]);
  } else {
    pg = get("paper");
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
    mu = get("muted");
    ln = get("line");
    if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.18);
    l2 = get("line2");
    acc = get("accent");
    if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
    wl = get("wall");
    sk = get("skirting");
    fr = get("frame");
    doors = [get("door1"), get("door2"), get("door3"), get("door4")];
    br = get("brass");
    fb = get("fob");
    sg = get("sign");
    tf = get("tagFill");
    oa0 = get("onAccent");
    draws = [1, 2, 3, 4, 5, 6].map((i) => get(`draw${i}`));
    if (apart(doors, 28) >= 3) {
      const d1 = dist(doors[0], pg) < 40 ? lift(doors[0], pg, 1.8) : doors[0];
      doors = deriveDoors(d1, pg, tx);
      if (apart(doors, 28) >= 3) doors = [d1, mixRgb(turn(d1, 40), WHITE, 0.7), mixRgb(tx, d1, 0.55), mixRgb(turn(d1, -50), BLACK, 0.8)];
    }
    if (apart(draws, 24) >= 4) draws = deriveDraws(doors[0], pg, tx, doors[0], doors[3]).map((c, i) => i === 0 && dist(c, pg) < 12 ? mixRgb(tx, pg, 0.1) : c);
  }
  if (dist(wl, pg) < 10) {
    wl = mixRgb(acc, wl, 0.15);
    if (dist(wl, pg) < 10) wl = mixRgb(tx, pg, 0.08);
  }
  if (dist(fr, wl) < 8) fr = luminance(wl) > 0.3 ? mixRgb(WHITE, wl, 0.6) : mixRgb(tx, wl, 0.2);
  if (dist(sk, wl) < 20) sk = mixRgb(tx, wl, 0.7);
  if (dist(tf, pg) < 4) tf = mixRgb(tx, pg, 0.07);
  mu = lift(mu, pg, 4.5);
  const oa = best(acc, [oa0, tx, pg]);
  const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
  const out = {
    pg,
    tx,
    mu,
    ln,
    l2,
    wl,
    sk,
    fr,
    br,
    fb,
    sg,
    tf,
    ac,
    oa,
    ph: mixRgb(wl, pg, 0.5),
    sx: lift(best(sg, [tx, pg]), sg, 7),
    sm: lift(mu, sg, 4.5),
    kt: lift(best(tf, [tx, pg]), tf, 7),
    hb: tx,
    ht: lift(best(tx, [pg, WHITE, BLACK]), tx, 4.5),
    fm: lift(mu, fr, 4.5),
    fx: lift(best(fb, [tx, pg]), fb, 4.5),
    ra: lift(ac, pg, 4.5)
  };
  doors.forEach((d, i) => {
    out[`d${i + 1}`] = d;
  });
  draws.forEach((d, i) => {
    out[`dr${i + 1}`] = d;
  });
  return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const RAW = [
  "paper",
  "wall",
  "skirting",
  "ink",
  "muted",
  "line",
  "line2",
  "frame",
  "door1",
  "door2",
  "door3",
  "door4",
  "brass",
  "fob",
  "sign",
  "tag-fill",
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
const rawUse = (sel, list) => `${sel}{border:0 solid var(--${list[0]});border-left-color:var(--${list[1] || list[0]});border-right-color:var(--${list[2] || list[0]});border-bottom-color:var(--${list[3] || list[0]});outline-color:var(--${list[4] || list[0]});caret-color:var(--${list[5] || list[0]});${list[6] ? `text-decoration-color:var(--${list[6]})` : ""}}`;
const RAW_CSS = [[".chapter", 0], [".wrap", 7], [".head", 14], [".rooms", 21], [".desk", 28]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
const DOOR_CSS = [1, 2, 3, 4].map((i) => `.room.d${i}{--k-dc:var(--k-d${i})}`).join("");
const ON = (inner) => [".hv .room:hover", ".wide .room:has(:focus-visible)", ".room.open"].map((s) => `${s} ${inner}`).join(",");
const ON3D = (inner) => [".d3.hv .room:hover", ".d3.wide .room:has(:focus-visible)", ".d3 .room.open"].map((s) => `${s} ${inner}`).join(",");
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(120px * var(--k-d)) clamp(24px,4.45cqi,64px);overflow-x:clip}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px;padding-block:calc(80px * var(--k-d))}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1312px;margin:0 auto}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>*{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0;margin:0;padding:0;border:0}

.head{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:32px}
.hl{grid-column:1/8;align-self:start;min-inline-size:0}
.nodir .hl{grid-column:1/9}
.eb{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:500 12.5px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.eb::before{content:'';flex:none;inline-size:8px;block-size:8px;background-color:var(--k-d1)}
.hd{margin:0;font:400 clamp(40px,4.4cqi,64px)/1.04 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere}
.in{margin:18px 0 0;max-inline-size:52ch;font:400 17px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.dir{grid-column:9/13;align-self:end;position:relative;min-inline-size:0;padding:18px 22px 14px;background-color:var(--k-sg);border:1.5px solid var(--k-tx);border-radius:var(--k-r2);color:var(--k-sx)}
.sc{position:absolute;inline-size:6px;block-size:6px;border-radius:50%;background-color:var(--k-br);overflow:hidden}
.sc::after{content:'';position:absolute;left:0;right:0;top:2.5px;block-size:1px;background-color:var(--k-sk)}
.dir>.sc:nth-of-type(1){left:7px;top:7px}.dir>.sc:nth-of-type(2){right:7px;top:7px}.dir>.sc:nth-of-type(3){left:7px;bottom:7px}.dir>.sc:nth-of-type(4){right:7px;bottom:7px}
.dh{display:flex;align-items:center;gap:10px;margin:0 0 6px}
.dl{flex:none;max-inline-size:75%;font:500 11.5px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-sm);overflow-wrap:anywhere}
.dline{flex:1;block-size:1px;background-color:var(--k-ln)}
.dlist{list-style:none;margin:0;padding:0}
.dg{padding:8px 0 2px;font:500 11px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-sm);overflow-wrap:anywhere}
.drow{display:grid;grid-template-columns:30px minmax(0,1fr) 16px;align-items:center;inline-size:calc(100% + 16px);min-block-size:36px;margin:0 -8px;padding:5px 8px;border:0;border-radius:4px;
  background-color:transparent;color:var(--k-sx);cursor:pointer;text-align:left;font:inherit;transition:background-color 160ms ease}
.drow:hover,.drow:focus-visible{background-color:var(--k-tf);color:var(--k-kt)}
.dn{font:500 13px/1 ${MONO}}

.dnm{min-inline-size:0;font:400 18px/1.15 ${DISPLAY};overflow-wrap:anywhere;line-break:auto}
.dnm.l1{font-size:16px}.dnm.l2{font-size:14.5px}
.da{font:400 14px/1 ${BODY};transition:transform 160ms ease}
.drow:hover .da,.drow:focus-visible .da{transform:translate(3px,3px)}
.narrow .head{display:block}
.narrow .hd{font-size:36px;line-height:1.06}
.narrow .in{font-size:16px}
.narrow .dir{margin-top:28px}
.narrow .dlist{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px}
.narrow .dg{grid-column:1/-1}
.narrow .drow{min-block-size:40px;grid-template-columns:26px minmax(0,1fr) 14px}
.narrow .dnm{font-size:16px}.narrow .dnm.l1{font-size:14.5px}.narrow .dnm.l2{font-size:13px}

.rooms{position:relative;margin-top:calc(72px * var(--k-d))}
.seg+.seg{margin-top:calc(112px * var(--k-d))}
.gsign{position:relative;display:inline-flex;align-items:center;gap:10px;max-inline-size:100%;margin:0 0 24px;padding:8px 14px;background-color:var(--k-sg);border:1.5px solid var(--k-tx);
  border-radius:4px;color:var(--k-sx);transform-origin:50% 0}
.gsign>.sc{position:relative;flex:none}
.gn{font:500 13px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;overflow-wrap:anywhere;min-inline-size:0}
.corr{position:relative;margin-inline:-32px;padding:40px 32px 0;overflow-x:clip}
.narrow .corr{margin-inline:-16px;padding-inline:16px}
.wall{position:absolute;left:0;right:0;top:0;block-size:0;background-color:var(--k-wl);pointer-events:none}
.wall::after{content:'';position:absolute;left:0;right:0;bottom:0;block-size:6px;background-color:var(--k-sk)}
.list{position:relative;list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;column-gap:32px;row-gap:calc(96px * var(--k-d) + 40px)}
.narrow .list{row-gap:calc(64px * var(--k-d) + 40px)}
.room{position:relative;display:flex;flex-direction:column;min-inline-size:0;inline-size:calc((100% - (var(--k-cols) - 1) * 32px) / var(--k-cols));max-inline-size:420px}
.narrow .room{inline-size:100%;max-inline-size:none}
${DOOR_CSS}
.door{position:relative;padding:46px 10px 10px;background-color:var(--k-fr)}
.narrow .door{inline-size:min(280px,78%);margin-inline:auto}
.lintel{position:absolute;left:10px;right:10px;top:5px;block-size:36px;display:flex;align-items:center;justify-content:center;font:500 12px/1 ${MONO};letter-spacing:.1em;color:var(--k-fm);
  border-bottom:1px solid var(--k-ln)}
.win{position:relative;aspect-ratio:3/4;perspective:1100px;perspective-origin:0% 50%}
.narrow .win{aspect-ratio:4/5}
.photo{position:absolute;inset:0;overflow:hidden;background-color:var(--k-ph)}
.pic{position:absolute;inset:0;transform-origin:50% 60%;transition:transform 900ms ${EASE}}
.pic>.art,.pic>.slot{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block}
.leaf{position:absolute;inset:0;background-color:var(--k-dc);transform-origin:0 50%;transform:rotateY(${REST}deg);backface-visibility:visible;pointer-events:none;
  transition:transform 420ms ${EASE}}
.pn{position:absolute;left:14%;right:14%;block-size:38%;border:1.5px solid var(--k-l2);border-radius:2px}
.pn.t{top:7%}.pn.b{bottom:7%}
.kn{position:absolute;right:7%;top:50%;inline-size:14px;block-size:14px;margin-top:-7px;border-radius:50%;background-color:var(--k-br)}
.hook{position:absolute;right:18px;top:30px;inline-size:8px;block-size:12px;border:0 solid var(--k-br);border-width:0 0 3px 3px;pointer-events:none}
.fw{position:absolute;right:-6px;top:40px;inline-size:56px;transform-origin:50% 0;pointer-events:none;z-index:3}
.ring{display:block;inline-size:10px;block-size:10px;margin:0 auto;border-radius:50%;border:2.5px solid var(--k-br)}
.fob{position:relative;inline-size:56px;block-size:92px;margin-top:-2px}
.fob>svg{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible}
.fob path{fill:var(--k-fb);stroke:var(--k-tx);stroke-width:1.5}
.fob circle{fill:none;stroke:var(--k-fx);stroke-width:1.5}
.fd{position:absolute;left:0;right:0;top:29px;text-align:center;font:400 26px/.94 ${DISPLAY};color:var(--k-fx)}
.fd>span{display:block}
.narrow .fw{inline-size:46px;right:-4px}
.narrow .fob{inline-size:46px;block-size:76px}
.narrow .fd{top:24px;font-size:21px}
.narrow .hook{right:15px}
.nonum .fw{display:none}
.info{display:flex;flex-direction:column;flex:1;margin-top:24px;min-inline-size:0}
.nm{margin:0;font:400 clamp(24px,2cqi,30px)/1.1 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.nm>a,.nm>span{color:inherit;text-decoration:none;padding-bottom:3px;background-image:linear-gradient(var(--k-tx),var(--k-tx));background-repeat:no-repeat;background-position:0 100%;
  background-size:0% 1.5px;transition:background-size 260ms ${EASE}}
.nm>a::after{content:'';position:absolute;inset:0;z-index:1}
.rate{margin:6px 0 0;font:italic 400 19px/1.3 ${DISPLAY};color:var(--k-ra);overflow-wrap:anywhere}
.bl{margin:10px 0 0;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.spec{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:14px 0 0;font:500 12px/1.4 ${MONO};letter-spacing:.06em;color:var(--k-tx)}
.sp{display:inline-flex;align-items:center;gap:6px;min-inline-size:0;overflow-wrap:anywhere}
.sp>svg{flex:none;inline-size:12px;block-size:12px;fill:none;stroke:var(--k-tx);stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round}
.dot{flex:none;inline-size:4px;block-size:4px;border-radius:50%;background-color:var(--k-ln)}
.am{list-style:none;display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0;padding:0}
.tg{position:relative;display:inline-flex;align-items:center;block-size:26px;max-inline-size:100%;padding:0 10px;border-radius:var(--k-rt);background-color:var(--k-tf);color:var(--k-kt);
  border:1px solid var(--k-ln);font:500 11.5px/1 ${MONO};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  transition:background-color 120ms ease,color 120ms ease;transition-delay:calc(var(--i, 0) * 50ms)}
.note{display:flex;align-items:baseline;gap:8px;margin:12px 0 0;font:italic 400 13.5px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.note>i{flex:none;inline-size:6px;block-size:6px;border-radius:50%;background-color:var(--k-dc);transform:translateY(-1px)}
.bw{margin-top:auto;padding-top:18px}
.book{position:relative;z-index:2;display:inline-flex;align-items:center;gap:10px;min-block-size:44px;padding:8px 18px;border-radius:var(--k-r);background-color:var(--k-ac);color:var(--k-oa);
  font:500 15px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere}
.key{flex:none;inline-size:16px;block-size:16px;fill:none;stroke:var(--k-oa);stroke-width:1.5;stroke-linecap:round;transition:transform 240ms ${EASE}}
.narrow .nm{font-size:28px}.narrow .rate{font-size:18px}
.narrow .book{display:flex;justify-content:center;inline-size:100%;min-block-size:52px}

${ON3D(".leaf")}{transform:rotateY(${OPEN}deg);transition-duration:360ms}
.d3 .room.peek .leaf{transform:rotateY(${PEEK_NARROW}deg);transition-duration:360ms}
${ON3D(".pic")}{transform:scale(1.035)}
${ON(".tg")},.room.fill .tg{background-color:var(--k-hb);color:var(--k-ht)}
${ON(".nm>a")},${ON(".nm>span")}{background-size:100% 1.5px}
${ON(".key")}{transform:rotate(90deg)}
.still .leaf,.still .pic,.still .tg,.still .key,.still .nm>a,.still .nm>span{transition:none}
.lite .win{perspective:none}
.lite .leaf{transform:scaleX(.09)}

.desk{margin-top:calc(96px * var(--k-d))}
.dkl{block-size:1px;background-color:var(--k-ln);transform-origin:0 50%}
.dkr{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px 32px;margin-top:28px}
.dkr:empty{display:none}
.times{display:flex;align-items:center;flex-wrap:wrap;gap:12px 16px;min-inline-size:0}
.dicon{flex:none;inline-size:20px;block-size:20px;fill:none;stroke:var(--k-tx);stroke-width:1.4;stroke-linejoin:round;overflow:visible}
.dicon .lf{transform-box:view-box;transform-origin:5px 10px}
.tm{font:400 22px/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;min-inline-size:0}
.vb{flex:none;inline-size:1px;block-size:22px;background-color:var(--k-ln)}
.dcta{position:relative;display:inline-flex;align-items:center;justify-content:center;min-block-size:48px;padding:10px 24px;border:1.5px solid var(--k-tx);border-radius:var(--k-r);
  color:var(--k-tx);font:500 15px/1.25 ${BODY};text-decoration:none;overflow:hidden;isolation:isolate;overflow-wrap:anywhere;transition:color 220ms ease}
.dfill{position:absolute;inset:0;z-index:-1;background-color:var(--k-hb);clip-path:inset(0 100% 0 0);transition:clip-path 220ms ${EASE};pointer-events:none}
a.dcta:hover,a.dcta:focus-visible{color:var(--k-ht)}
a.dcta:hover .dfill,a.dcta:focus-visible .dfill{clip-path:inset(0 0 0 0)}
.still .dfill,.still .dcta{transition:none}
.narrow .dkr{flex-direction:column;align-items:stretch}
.narrow .times{flex-direction:column;align-items:flex-start;gap:8px}
.narrow .times .vb{display:none}
.narrow .dcta{inline-size:100%}

.head.pend .hz,.desk.pend .dz{clip-path:inset(0 0 100% 0)}
.head.pend .dz{clip-path:inset(0 100% 0 0)}
.head.pend .dir>.sc{transform:rotate(-90deg)}
.desk.pend .dkl{transform:scaleX(0)}
.room.pend .iz{clip-path:inset(0 0 100% 0)}
.swing .room.pend .leaf{transform:none}
.swing.lite .room.pend .leaf{transform:none}
.swing .room.pend .pic{transform:scale(1.06)}
.swing .wall.pend{clip-path:inset(0 100% 0 0)}
.swing .gsign.pend{transform:translateY(-12px) rotate(-3deg);clip-path:inset(0 0 100% 0)}
`;
const ICONS = {
  sleeps: '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><circle cx="6" cy="3.6" r="2.1"/><path d="M1.8 11c.4-2.6 2.1-4 4.2-4s3.8 1.4 4.2 4"/></svg>',
  bed: '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M1 10.5V3M1 7.5h10v3M11 7.5V6.2c0-.9-.6-1.4-1.5-1.4H5.2v2.7"/><circle cx="3.2" cy="5.9" r="1"/></svg>',
  size: '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><rect x="1.5" y="1.5" width="9" height="9"/><path d="M1.5 4.5h2M8.5 10.5v-2"/></svg>'
};
const KEY = '<svg class="key" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="4.6" cy="8" r="3"/><path d="M7.6 8H15M12.4 8v2.6M14.6 8v2"/></svg>';
const DOOR_ICON = '<svg class="dicon" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 18.5V1.5h11v17M2 18.5h16"/><path class="lf" d="M5 1.5l7 1.6v15.4l-7-.0z"/></svg>';
const FOB_SVG = '<svg viewBox="0 0 56 92" aria-hidden="true" focusable="false"><path d="M28 1.5 53.5 15v52c0 9-10.5 17-25.5 23.5C13 84 2.5 76 2.5 67V15z"/><circle cx="28" cy="15" r="4.6"/></svg>';
const filled = (value) => String(value ?? "").trim().length > 0;
const trim = (value) => String(value ?? "").trim();
const pad2 = (n) => String(n).padStart(2, "0");
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
const groupIndex = (value) => {
  const s = trim(value);
  return /^[1-4]$/.test(s) ? Number(s) - 1 : -1;
};
function splitTags(raw) {
  const text = String(raw ?? "");
  const out = [];
  let rest = "", at = 0;
  const re = /[,，]/g;
  const pieces = [];
  let m;
  while (m = re.exec(text)) {
    pieces.push([text.slice(at, m.index), m[0]]);
    at = m.index + 1;
  }
  pieces.push([text.slice(at), ""]);
  for (const [part, comma] of pieces) {
    const word = part.trim();
    if (!word || out.length >= MAX_TAGS) {
      rest += part + comma;
      continue;
    }
    const i = part.indexOf(word);
    out.push({ lead: rest + part.slice(0, i), word, tail: part.slice(i + word.length) + comma });
    rest = "";
  }
  for (let i = 0; i < out.length - 1; i++) {
    out[i + 1].lead = out[i].tail + out[i + 1].lead;
  }
  const last = out.length ? out[out.length - 1].tail + rest : rest;
  return { tags: out.map(({ lead, word }) => ({ lead, word })), last };
}
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 10, 0, 24);
  const dirOn = motion.directory !== false, numbers = motion.numbers !== false, groupedWanted = motion.grouped === true;
  const swing = motion.swing !== false && !still;
  const width0 = host.getBoundingClientRect().width || window.innerWidth;
  const narrow = width0 < 720;
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `ad${++uid}`;
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const stash = (path, tag = "span") => {
    const box = hidden(make("span", "stash"));
    box.append(ctx.text(tag, "", path));
    return box;
  };
  const srOnly = (text) => make("span", "sr-only", text);
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  for (const [cls, on] of [["narrow", narrow], ["wide", !narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["d3", !still && !lite], ["swing", swing], ["nonum", !numbers], ["nodir", !dirOn]]) chapter.classList.toggle(cls, on);
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.style.setProperty("--k-d", String(density));
  chapter.style.setProperty("--k-r", `${radius}px`);
  chapter.style.setProperty("--k-r2", `${radius * 0.5}px`);
  chapter.style.setProperty("--k-rt", `${Math.min(13, radius * 1.3)}px`);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const names = Array.from({ length: GROUP_SLOTS }, (_, n) => trim(config.groups?.[n]?.name));
  const list = (Array.isArray(config.rooms) ? config.rooms : []).slice(0, MAX_ROOMS).map((p) => p && typeof p === "object" ? p : {});
  const placed = [];
  list.forEach((p, k) => {
    if (filled(p.name)) placed.push({ k, p, n: placed.length, gi: groupIndex(p.group) });
  });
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
  let dir = null, dirList = null;
  const screws = [];
  if (dirOn) {
    dir = make("nav", "dir");
    if (filled(config.directory?.label)) dir.setAttribute("aria-label", trim(config.directory.label));
    else if (filled(config.heading)) dir.setAttribute("aria-labelledby", `${id}-h`);
    for (let i = 0; i < 4; i++) {
      const sc = hidden(make("i", "sc"));
      dir.append(sc);
      screws.push(sc);
    }
    if (filled(config.directory?.label)) {
      const dh = make("div", "dh hz");
      dh.append(ctx.text("span", "dl", "directory.label"), hidden(make("i", "dline")));
      dir.append(dh);
      hz.push(dh);
    }
    dirList = make("ol", "dlist");
    dir.append(dirList);
    head.append(dir);
  } else if (filled(config.directory?.label)) head.append(stash("directory.label"));
  wrap.append(head);
  const roomsBox = make("div", "rooms");
  roomsBox.dataset.actBlock = "rooms";
  const gstash = hidden(make("div", "stash"));
  const signs = names.map((nm, g) => {
    if (!nm) return null;
    const el = make("div", "gsign");
    const sl = hidden(make("i", "sc")), sr = hidden(make("i", "sc"));
    el.append(sl, ctx.text("span", "gn", `groups.${g}.name`), sr);
    return { g, el, state: memo.has(`sign-${g}`) ? "done" : "idle" };
  });
  const rooms = placed.map((x) => buildRoom(x));
  wrap.append(roomsBox);
  const desk = make("div", "desk");
  desk.dataset.actBlock = "desk";
  const dkl = hidden(make("div", "dkl"));
  const dkr = make("div", "dkr");
  const dz = [];
  let deskLeaf = null;
  const ci = filled(config.desk?.checkin), co = filled(config.desk?.checkout);
  if (ci || co) {
    const times = make("div", "times dz");
    times.insertAdjacentHTML("afterbegin", DOOR_ICON);
    deskLeaf = times.querySelector(".lf");
    if (ci) times.append(ctx.text("span", "tm", "desk.checkin"));
    if (ci && co) times.append(hidden(make("i", "vb")));
    if (co) times.append(ctx.text("span", "tm", "desk.checkout"));
    dkr.append(times);
    dz.push(times);
  }
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    const btn = make(href ? "a" : "span", "dcta dz");
    if (href) btn.href = href;
    btn.append(hidden(make("span", "dfill")), ctx.text("span", "", "cta.text"));
    dkr.append(btn);
    dz.push(btn);
  }
  desk.append(dkl, dkr);
  wrap.append(desk);
  function buildRoom(x) {
    const { k, p, n } = x;
    const base = `rooms.${k}`;
    const el = make("li", `room d${n % 4 + 1}`);
    el.dataset.k = String(k);
    const door = make("div", "door");
    const lintel = hidden(make("span", "lintel", numbers ? pad2(n + 1) : ""));
    const win = make("div", "win");
    const photo = make("div", "photo");
    const pic = make("div", "pic");
    pic.insertAdjacentHTML("afterbegin", artHtml(n));
    const name = trim(p.name);
    if (k < SLOTS && p.media && typeof p.media === "object") {
      const box = ctx.slot(`${base}.media`, { className: "ph" });
      const img = box.querySelector("img");
      if (hasImg(p.media)) {
        if (img && !filled(p.media.alt)) img.alt = name;
      } else {
        box.classList.add("empty");
        if (img) img.alt = "";
      }
      pic.append(box);
    }
    photo.append(pic);
    const leaf = hidden(make("div", "leaf"));
    leaf.append(make("i", "pn t"), make("i", "pn b"), make("i", "kn"));
    win.append(photo, leaf);
    const hook = hidden(make("i", "hook"));
    const fw = hidden(make("div", "fw"));
    fw.append(make("i", "ring"));
    const fob = make("div", "fob");
    fob.innerHTML = FOB_SVG;
    const fd = make("span", "fd");
    for (const ch of pad2(n + 1)) fd.append(make("span", "", ch));
    fob.append(fd);
    fw.append(fob);
    door.append(lintel, win, hook, fw);
    el.append(door);
    const info = make("div", "info");
    const iz = [];
    const h3 = make("h3", "nm iz");
    const href = ctx.href(`${base}.link`);
    const nameEl = ctx.text(href ? "a" : "span", "", `${base}.name`);
    if (href) {
      nameEl.href = href;
      nameEl.setAttribute("aria-label", filled(p.rate) ? `${name}, ${trim(p.rate)}` : name);
    }
    h3.append(nameEl);
    info.append(h3);
    iz.push(h3);
    if (filled(p.rate)) {
      const rt = ctx.text("p", "rate iz", `${base}.rate`);
      info.append(rt);
      iz.push(rt);
    }
    if (filled(p.blurb)) {
      const bl = ctx.text("p", "bl iz", `${base}.blurb`);
      info.append(bl);
      iz.push(bl);
    }
    const specKeys = ["sleeps", "bed", "size"].filter((key) => filled(p[key]));
    if (specKeys.length) {
      const spec = make("p", "spec iz");
      specKeys.forEach((key, i) => {
        if (i) spec.append(hidden(make("i", "dot")));
        const sp = make("span", "sp");
        sp.insertAdjacentHTML("afterbegin", ICONS[key]);
        sp.append(ctx.text("span", "", `${base}.${key}`));
        spec.append(sp);
      });
      info.append(spec);
      iz.push(spec);
    }
    const chips = [];
    const { tags, last } = splitTags(p.amenities);
    if (tags.length) {
      const am = make("ul", "am iz");
      am.dataset.field = `${base}.amenities`;
      tags.forEach(({ lead, word }, i) => {
        const li = make("li", "tg");
        li.style.setProperty("--i", String(i));
        if (lead) li.append(make("span", "sep sr-only", lead));
        li.append(document.createTextNode(word));
        if (i === tags.length - 1 && last) li.append(make("span", "sep sr-only", last));
        am.append(li);
        chips.push(li);
      });
      info.append(am);
      iz.push(am);
    }
    if (filled(p.note)) {
      const note = make("p", "note iz");
      note.append(hidden(make("i")), ctx.text("span", "", `${base}.note`));
      info.append(note);
      iz.push(note);
    }
    if (filled(p.cta?.text)) {
      const bw = make("div", "bw iz");
      const bhref = ctx.href(`${base}.cta.link`);
      const book = make(bhref ? "a" : "span", "book");
      if (bhref) book.href = bhref;
      book.append(ctx.text("span", "", `${base}.cta.text`), srOnly(`: ${name}`));
      book.insertAdjacentHTML("beforeend", KEY);
      bw.append(book);
      info.append(bw);
      iz.push(bw);
    }
    if (filled(p.group)) info.append(stash(`${base}.group`));
    el.append(info);
    const r = { ...x, el, door, win, pic, leaf, fw, iz, chips, nameEl, state: memo.has(`room-${k}`) ? "done" : "idle" };
    if (hoverable) scope.listen(el, "pointerenter", () => swingFob(r, "small"));
    if (!narrow) scope.listen(el, "focusin", () => {
      if (el.matches(":has(:focus-visible)")) swingFob(r, "small");
    });
    return r;
  }
  let grouped = null, segs = [], rows = [];
  const colsFor = (count, w) => {
    const want = count === 4 || count >= 7 ? 4 : 3;
    const cap = w < 1e3 ? 2 : w < 1240 ? 3 : 4;
    return Math.min(want, cap);
  };
  const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
  function arrange(on) {
    grouped = on;
    let parts = [];
    if (on) {
      for (let g = 0; g < GROUP_SLOTS; g++) {
        if (!names[g]) continue;
        const members = rooms.filter((r) => r.gi === g);
        if (members.length) parts.push({ g, rooms: members });
      }
      const loose = rooms.filter((r) => !(r.gi >= 0 && names[r.gi]));
      if (!parts.length) parts = [{ g: -1, rooms }];
      else if (loose.length) parts.push({ g: -1, rooms: loose });
    } else parts = [{ g: -1, rooms }];
    const shown = new Set(parts.map((s) => s.g));
    segs = parts.map((s) => {
      const seg = make("div", "seg");
      const sign = s.g >= 0 ? signs[s.g] : null;
      if (sign) seg.append(sign.el);
      const corr = make("div", "corr");
      const ol = make("ol", "list");
      const olName = s.g >= 0 ? names[s.g] : trim(config.heading);
      if (olName) ol.setAttribute("aria-label", olName);
      ol.append(...s.rooms.map((r) => r.el));
      corr.append(ol);
      seg.append(corr);
      return { ...s, seg, sign, corr, ol, bands: [] };
    });
    gstash.replaceChildren(...signs.filter((s) => s && !shown.has(s.g)).map((s) => stash(`groups.${s.g}.name`)));
    for (const s of signs) if (s && !shown.has(s.g)) s.el.remove();
    roomsBox.replaceChildren(...segs.map((s) => s.seg), gstash);
    if (dirList) {
      const items = [];
      for (const s of segs) {
        if (segs.length > 1 && s.g >= 0) {
          const li = hidden(make("li", "dg", names[s.g]));
          li.dataset.fieldCopy = `groups.${s.g}.name`;
          items.push(li);
        }
        for (const r of s.rooms) {
          const li = make("li", "dz");
          const btn = make("button", "drow");
          btn.type = "button";
          btn.setAttribute("aria-label", trim(r.p.name));
          const nm = hidden(make("span", `dnm${nameSize(r.p.name)}`, String(r.p.name ?? "")));
          nm.dataset.fieldCopy = `rooms.${r.k}.name`;
          btn.append(hidden(make("span", "dn", pad2(r.n + 1))), nm, hidden(make("span", "da", "↘")));
          scope.listen(btn, "click", () => goTo(r));
          li.append(btn);
          items.push(li);
        }
      }
      dirList.replaceChildren(...items);
    }
    setCols();
    measureRows();
  }
  function setCols() {
    const w = widthNow();
    for (const s of segs) s.ol.style.setProperty("--k-cols", String(narrow ? 1 : colsFor(s.rooms.length, w)));
  }
  function measureRows() {
    rows = [];
    for (const s of segs) {
      const byTop = /* @__PURE__ */ new Map();
      for (const r of s.rooms) {
        const t = Math.round(r.el.offsetTop);
        if (!byTop.has(t)) byTop.set(t, []);
        byTop.get(t).push(r);
      }
      const tops = [...byTop.keys()].sort((a, b) => a - b);
      tops.forEach((t, i) => {
        let band = s.bands[i];
        if (!band) {
          band = hidden(make("i", "wall"));
          s.bands[i] = band;
          s.corr.insertBefore(band, s.ol);
        }
        const members = byTop.get(t);
        band.style.top = `${s.ol.offsetTop + t - 40}px`;
        band.style.height = `${members[0].door.offsetHeight + 40}px`;
        rows.push({ seg: s, band, rooms: members, sign: i === 0 ? s.sign : null });
      });
      for (const extra of s.bands.splice(tops.length)) extra.remove();
    }
    for (const row of rows) syncRow(row);
  }
  const rowPending = (row) => row.rooms.some((r) => r.state === "pending");
  function syncRow(row) {
    const pend = rowPending(row);
    row.band.classList.toggle("pend", pend);
    if (row.sign) row.sign.el.classList.toggle("pend", pend && row.sign.state !== "done");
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
  const busyOn = (el) => [...running.keys()].some((a) => a.effect?.target === el);
  function swingFob(r, size) {
    if (still || !numbers || r.state !== "done" || busyOn(r.fw)) return;
    if (size === "small") animate(r.fw, [{ transform: "rotate(0deg)" }, { transform: "rotate(6deg)", offset: 0.25 }, { transform: "rotate(-3deg)", offset: 0.6 }, { transform: "rotate(0deg)" }], HOVER_FOB, 0, "ease-in-out");
    else animate(r.fw, [
      { transform: "rotate(0deg)" },
      { transform: "rotate(10deg)", offset: 0.12 },
      { transform: "rotate(-7deg)", offset: 0.36 },
      { transform: "rotate(4deg)", offset: 0.58 },
      { transform: "rotate(-2deg)", offset: 0.8 },
      { transform: "rotate(0deg)" }
    ], FOB_MS, size || 0, "ease-in-out");
  }
  function nameSize(v) {
    let w = 0;
    for (const ch of String(v ?? "").trim()) w += /[⺀-￯]/.test(ch) ? 2 : 1;
    return w > 26 ? " l2" : w > 16 ? " l1" : "";
  }
  const riseClip = (el, delay, ms, px = "10px") => animate(el, [{ transform: `translateY(${px})`, clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(0 0 -20% 0)" }], ms, delay, EASE);
  function playHead(instant) {
    if (instant || still) return;
    hz.forEach((el, i) => riseClip(el, i * HEAD_STEP, HEAD_MS, "12px"));
    if (!dirList) return;
    const rowsEl = [...dirList.children];
    const d0 = 160;
    rowsEl.forEach((li, i) => animate(li, [{ transform: "translateX(-14px)", clipPath: "inset(0 100% 0 0)" }, { transform: "none", clipPath: "inset(0 0% 0 0)" }], DIR_MS, d0 + i * DIR_STEP, EASE));
    const s0 = d0 + rowsEl.length * DIR_STEP + DIR_MS - 120;
    screws.forEach((sc, i) => animate(sc, [{ transform: "rotate(-90deg)" }, { transform: "none" }], SCREW_MS, s0 + i * 40, "cubic-bezier(.3,1.4,.5,1)"));
  }
  function playDesk(instant) {
    if (instant || still) return;
    animate(dkl, [{ transform: "scaleX(0)" }, { transform: "none" }], DESK_LINE, 0, "cubic-bezier(.45,0,.2,1)");
    if (deskLeaf) animate(deskLeaf, [{ transform: "rotate(-30deg)" }, { transform: "none" }], DESK_ICON, 260, "cubic-bezier(.3,1.3,.5,1)");
    dz.forEach((el, i) => riseClip(el, 220 + i * DESK_STEP, INFO_MS));
  }
  function playRow(row, instant) {
    if (instant || still) return;
    let t0 = 0;
    if (row.sign && row.sign.played) {
      row.sign.played = false;
      if (swing) {
        animate(row.sign.el, [{ transform: "translateY(-12px) rotate(-3deg)", clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(0 0 -20% 0)" }], SIGN_MS, 0, "cubic-bezier(.3,1.3,.5,1)");
        t0 = 200;
      }
    }
    if (swing) animate(row.band, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], WALL_MS, t0, "cubic-bezier(.6,0,.2,1)");
    row.rooms.filter((r) => r.playNow).forEach((r, i) => {
      r.playNow = false;
      const d = swing ? t0 + DOOR_AT + i * DOOR_STEP : t0 + i * DOOR_STEP;
      if (swing) {
        if (lite) animate(r.leaf, [{ transform: "scaleX(1)" }, { transform: "scaleX(.09)" }], LITE_MS, d, DOOR_EASE);
        else {
          animate(r.leaf, [{ transform: "rotateY(0deg)", easing: DOOR_EASE }, { transform: "rotateY(87deg)", offset: 0.842, easing: "ease-in-out" }, { transform: `rotateY(${REST}deg)` }], DOOR_MS, d, "linear");
          animate(r.pic, [{ transform: "scale(1.06)" }, { transform: "none" }], DOOR_MS, d, DOOR_EASE);
        }
        if (numbers) animate(r.fw, [
          { transform: "rotate(0deg)" },
          { transform: "rotate(10deg)", offset: 0.12 },
          { transform: "rotate(-7deg)", offset: 0.36 },
          { transform: "rotate(4deg)", offset: 0.58 },
          { transform: "rotate(-2deg)", offset: 0.8 },
          { transform: "rotate(0deg)" }
        ], FOB_MS, d + DOOR_MS * 0.5, "ease-in-out");
      }
      const i0 = swing ? d + DOOR_MS * 0.6 : d;
      r.iz.forEach((el, j) => riseClip(el, i0 + j * INFO_STEP, INFO_MS, "0.6em"));
    });
  }
  const blocks = [
    { key: "head", el: head, play: playHead },
    { key: "desk", el: desk, play: playDesk }
  ];
  for (const b of blocks) b.state = memo.has(b.key) ? "done" : "idle";
  function beginBlock(b, instant) {
    b.state = "done";
    memo.add(b.key);
    b.el.classList.remove("pend");
    b.play(instant);
  }
  function beginRow(row, instant) {
    for (const r of row.rooms) {
      if (r.state !== "done") {
        r.playNow = r.state === "pending" || r.state === "idle";
        r.state = "done";
        memo.add(`room-${r.k}`);
        r.el.classList.remove("pend");
      }
    }
    if (row.sign && row.sign.state !== "done") {
      row.sign.state = "done";
      row.sign.played = true;
      memo.add(`sign-${row.sign.g}`);
    }
    syncRow(row);
    playRow(row, instant);
    for (const r of row.rooms) r.playNow = false;
    if (row.sign) row.sign.played = false;
  }
  const rowRect = (row) => {
    const a = row.band.getBoundingClientRect();
    const bottom = Math.max(a.bottom, ...row.rooms.map((r) => r.el.getBoundingClientRect().bottom));
    return { top: a.top, bottom, height: bottom - a.top };
  };
  function prime() {
    if (still) {
      for (const b of blocks) {
        b.state = "done";
        memo.add(b.key);
      }
      for (const r of rooms) {
        r.state = "done";
        memo.add(`room-${r.k}`);
      }
      for (const s of signs) if (s) {
        s.state = "done";
        memo.add(`sign-${s.g}`);
      }
      for (const row of rows) syncRow(row);
      return;
    }
    const vh = window.innerHeight;
    for (const b of blocks) {
      if (b.state === "done") continue;
      const r = b.el.getBoundingClientRect();
      if (r.top >= vh) {
        b.state = "pending";
        b.el.classList.add("pend");
      } else if (r.bottom > 0) beginBlock(b, false);
      else {
        b.state = "done";
        memo.add(b.key);
      }
    }
    for (const row of rows) {
      if (row.rooms.every((r2) => r2.state === "done")) {
        syncRow(row);
        continue;
      }
      const r = rowRect(row);
      if (r.top >= vh) {
        for (const x of row.rooms) if (x.state !== "done") {
          x.state = "pending";
          x.el.classList.add("pend");
        }
        syncRow(row);
      } else if (r.bottom > 0) beginRow(row, false);
      else beginRow(row, true);
    }
  }
  function triggers(instant) {
    const vh = window.innerHeight;
    for (const b of blocks) {
      if (b.state !== "pending") continue;
      const r = b.el.getBoundingClientRect();
      if (r.bottom <= 0) beginBlock(b, true);
      else if (vh - r.top >= 0.2 * Math.min(r.height || 1, vh)) beginBlock(b, instant);
    }
    for (const row of rows) {
      if (!rowPending(row)) continue;
      const r = rowRect(row);
      if (r.bottom <= 0) beginRow(row, true);
      else if (vh - r.top >= 0.25 * Math.min(r.height || 1, vh)) beginRow(row, instant);
    }
  }
  function settleAll() {
    for (const b of blocks) if (b.state === "pending") beginBlock(b, true);
    for (const row of rows) if (rowPending(row)) beginRow(row, true);
    finishAll();
  }
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const centre = (el) => docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2;
  let peekTimer = null, goToken = 0;
  function peek(r, fill = false) {
    peekTimer?.();
    peekTimer = null;
    for (const x of rooms) x.el.classList.remove("open", "peek", "fill");
    if (still) {
      if (fill) {
        r.el.classList.add("fill");
        peekTimer = scope.later(() => r.el.classList.remove("fill"), PEEK_MS);
      }
      return;
    }
    r.el.classList.add(narrow ? "peek" : "open");
    if (fill) r.el.classList.add("fill");
    swingFob(r, "small");
    peekTimer = scope.later(() => {
      r.el.classList.remove("open", "peek", "fill");
      peekTimer = null;
    }, PEEK_MS);
  }
  function waitStill(done) {
    const token = ++goToken, t0 = performance.now();
    let last = window.scrollY, same = 0;
    const tick = () => {
      if (token !== goToken) return;
      const y = window.scrollY;
      same = Math.abs(y - last) < 1 ? same + 1 : 0;
      last = y;
      if (same >= 2 || performance.now() - t0 > 2200) done();
      else scope.later(tick, 100);
    };
    scope.later(tick, 120);
  }
  function goTo(r) {
    const row = rows.find((x) => x.rooms.includes(r));
    if (row && rowPending(row)) beginRow(row, true);
    const y = Math.min(maxScroll(), Math.max(0, centre(r.door)));
    window.scrollTo({ top: y, behavior: still ? "auto" : "smooth" });
    const arrive = () => {
      peek(r);
      r.nameEl.focus?.({ preventScroll: true });
    };
    if (still) arrive();
    else waitStill(arrive);
  }
  arrange(groupedWanted);
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
    prevY = eventY = y;
    lastEventAt = performance.now();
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
    setCols();
    measureRows();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    if (!still) triggers(false);
  };
  let lastW = -1;
  const onResize = () => {
    const w = widthNow();
    if (w < 720 !== narrow) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  };
  scope.listen(window, "resize", onResize);
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      if (chapter.clientWidth !== lastW) {
        lastW = chapter.clientWidth;
        onResize();
      }
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  lastW = chapter.clientWidth;
  prime();
  let frozen = null;
  const firstRoom = () => segs[0]?.rooms[0] || null;
  function freeze(key) {
    const r = firstRoom();
    if (!r) return;
    if (key === "opening" && !still) {
      r.leaf.style.transform = lite ? "scaleX(.55)" : "rotateY(42deg)";
      r.pic.style.transform = "scale(1.03)";
      r.fw.style.transform = "rotate(8deg)";
    }
    if (key === "room-hover") r.el.classList.add("open");
    frozen = r;
  }
  function unfreeze() {
    if (!frozen) return;
    frozen.leaf.style.transform = "";
    frozen.pic.style.transform = "";
    frozen.fw.style.transform = "";
    frozen.el.classList.remove("open");
    frozen = null;
  }
  const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
  function resetState(on = groupedWanted) {
    goToken++;
    settleAll();
    unfreeze();
    peekTimer?.();
    peekTimer = null;
    chapter.classList.add("now");
    for (const r of rooms) r.el.classList.remove("open", "peek", "fill");
    if (grouped !== on) {
      arrange(on);
      settleAll();
    }
    void chapter.offsetWidth;
    scope.later(() => chapter.classList.remove("now"), 60);
  }
  function posFor(key) {
    const vh = window.innerHeight;
    let y;
    if (key === "head") y = docTop(head) - 0.18 * vh;
    else if (key === "desk") y = docTop(desk) - 0.5 * vh;
    else if (key === "grouped") {
      const shownSigns = segs.filter((s) => s.sign).map((s) => s.sign.el);
      const target = shownSigns[1] || shownSigns[0];
      y = target ? docTop(target) - 0.08 * vh : docTop(roomsBox) - 0.06 * vh;
    } else y = docTop(roomsBox) - 0.06 * vh;
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, chapterEnd());
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    resetState(key === "grouped" ? true : groupedWanted);
    if (key === "opening" || key === "room-hover") freeze(key);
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
  const into = (el) => scrollToY(Math.min(maxScroll(), Math.max(0, centre(el))));
  const reveal = (path) => {
    const key = String(path || "");
    resetState(groupedWanted);
    let m;
    if (m = /^rooms\.(\d+)(?:\.(.+))?$/.exec(key)) {
      const r = rooms.find((x) => x.k === Number(m[1]));
      if (!r) {
        scrollToY(locate("rooms"));
        return;
      }
      const field = m[2] || "";
      into(/^(cta\.|note|amenities)/.test(field) ? r.el : r.door);
      if (field !== "media" && field !== "group") peek(r, field === "amenities");
    } else if (m = /^groups\.(\d+)/.exec(key)) {
      const s = segs.find((x) => x.g === Number(m[1]));
      if (s && s.sign) into(s.sign.el);
      else scrollToY(locate("rooms"));
    } else if (/^(desk\.|cta\.)/.test(key)) into(desk);
    else into(head);
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  DEF,
  DEFAULT_ROOMS,
  GROUP_SLOTS,
  MAX_ROOMS,
  MAX_TAGS,
  MIN_ROOMS,
  PREVIEW_POINTS,
  SLOTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  groupIndex,
  setup,
  splitTags,
  timeline
};
