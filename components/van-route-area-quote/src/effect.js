const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const SPANS = [["head", 0.1244, 0.4631], ["route", 0.4631, 1.2478], ["strip", 1.2478, 1.3867]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.5, route: 0.5, strip: 0.5 };
const PREVIEW_POINTS = { route: ["route", 0.3], matched: ["route", 0.45], sent: ["route", 0.6], failed: ["route", 0.75], download: ["route", 0.5] };
const DEMO_NOTE = "Preview — this form does not send.";
const RISE_MS = 360, RISE_STEP = 70, LINE_MS = 1200, POP_MS = 200, TAG_MS = 260, VAN_IN_MS = 500, BAND_MS = 600, CELL_MS = 300, CELL_STEP = 50, STRIP_STEP = 90;
const SPEED = 900, DRIVE_MIN = 500, DRIVE_MAX = 1600, BUB_MS = 200, SHAKE_MS = 360, DROP_MS = 260, PIN_MS = 320, BRAKE_MS = 180, SKID_MS = 400, STATUS_MS = 240, LIFT_MS = 240;
const JUMP = 0.3, POLL = 150, STALL = 100, DEBOUNCE = 200, PARK = 46;
const RISE_EASE = "cubic-bezier(.2,.7,.2,1)", LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
const easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const DEF = {
  paper: "#eef3f1",
  board: "#ffffff",
  card: "#ffffff",
  field: "#f5f8f7",
  ink: "#13243b",
  muted: "#4c5a6b",
  line: "#d3dcdf",
  line2: "#7d8b99",
  zone1: "#1f6fd6",
  zone2: "#1c9a58",
  zone3: "#c97a0a",
  zone4: "#c2416b",
  van: "#fbfaf6",
  beacon: "#f4b400",
  accent: "#15784a",
  onAccent: "#ffffff",
  danger: "#c0322b",
  strip: "#13243b",
  onStrip: "#f3f6f8",
  base: "#f7f6f2",
  text: "#1b1d22",
  subtle: "#5c6068",
  rule: "#dcdad3",
  highlight: "#2f5fd0",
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
const liftAll = (colour, list, min) => {
  let c = colour;
  for (let k = 0; k < 3; k++) c = list.reduce((x, bg) => lift(x, bg, min), c);
  return c;
};
const okAll = (colour, list, min) => list.every((bg) => contrast(colour, bg) >= min);
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const lower = (v) => String(v ?? "").trim().toLowerCase();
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
  h = (h % 360 + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [r, g, b].map((v) => (v + m) * 255);
};
const turn = (rgb, deg, light) => {
  const [h, s, l] = toHsl(rgb);
  return fromHsl([h + deg, Math.max(s, 0.45), light ?? l]);
};
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const theme = palette === "theme";
  let pg = get(theme ? "base" : "paper");
  const a0 = get(theme ? "highlight" : "accent");
  if (!theme && (contrast(pg, a0) < 1.3 || contrast(pg, get("zone1")) < 1.3)) pg = luminance(a0) < 0.3 ? mixRgb(WHITE, a0, 0.88) : mixRgb(BLACK, a0, 0.8);
  const light = luminance(pg) > 0.18;
  let tx = get(theme ? "text" : "ink");
  if (contrast(tx, pg) < 4.5) tx = best(pg, [tx, get("text"), get("ink"), away(pg)]);
  const surf = light ? mixRgb(WHITE, pg, 0.7) : mixRgb(tx, pg, 0.06);
  const fit = (c, fallback) => contrast(c, tx) >= 6 && sameSide(c, tx, pg) && contrast(c, pg) < 1.9 ? c : fallback;
  const bd = theme ? surf : fit(get("board"), surf);
  const cd = theme ? surf : fit(get("card"), surf);
  const fd = theme ? light ? mixRgb(WHITE, pg, 0.35) : mixRgb(tx, pg, 0.1) : fit(get("field"), light ? mixRgb(WHITE, pg, 0.35) : mixRgb(tx, pg, 0.1));
  const grounds = [pg, bd, cd, fd];
  tx = liftAll(tx, grounds, 7);
  const m0 = get("muted");
  let mu = !theme && okAll(m0, grounds, 4.5) && sameSide(m0, pg, tx) && contrast(m0, pg) < contrast(tx, pg) ? m0 : mixRgb(tx, pg, 0.62);
  mu = liftAll(mu, grounds, 4.5);
  const l0 = get("line");
  const ln = !theme && contrast(l0, bd) >= 1.08 && contrast(l0, bd) <= 2.6 && sameSide(l0, bd, tx) ? l0 : mixRgb(tx, pg, 0.16);
  const q0 = get("line2");
  const l2 = liftAll(!theme && sameSide(q0, fd, tx) ? q0 : mixRgb(tx, pg, 0.45), [fd, cd], 3);
  let zones = [1, 2, 3, 4].map((k) => get(`zone${k}`));
  if (theme) zones = [a0, turn(a0, 120), turn(a0, -120), turn(a0, 60)];
  else {
    const close = (a, b) => contrast(a, b) < 1.12 && Math.abs(toHsl(a)[0] - toHsl(b)[0]) < 18;
    let same = 0;
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (close(zones[i], zones[j])) same++;
    if (same >= 3) zones = [zones[0], turn(zones[0], 120), turn(zones[0], -120), turn(zones[0], 60)];
  }
  zones = zones.map((z) => liftAll(z, [bd], 3));
  const vn = theme ? bd : get("van");
  const bc = theme ? fromHsl([toHsl(a0)[0] + 45, 0.85, 0.6]) : get("beacon");
  let ac = a0;
  if (contrast(ac, cd) < 3) ac = liftAll(ac, [cd], 3);
  const o0 = get("onAccent");
  let oa = !theme && contrast(o0, ac) >= 4.5 ? o0 : best(ac, [tx, pg, WHITE, BLACK]);
  if (contrast(oa, ac) < 4.5) {
    ac = lift(ac, oa, 4.5);
  }
  const ea = okAll(ac, [pg], 4.5) ? ac : okAll(liftAll(ac, [pg], 4.5), [pg], 4.5) ? liftAll(ac, [pg], 4.5) : tx;
  let sw = mixRgb(tx, ac, 0.18);
  if (contrast(oa, sw) < 4.5) sw = mixRgb(pg, ac, 0.18);
  if (contrast(oa, sw) < 4.5) sw = ac;
  const d0 = rgbOf(style.danger);
  const dg = liftAll(d0 && (!theme || lower(style.danger) !== DEF.danger) ? d0 : rgbOf("#c0322b"), [cd, fd], 4.5);
  let st = theme ? tx : get("strip");
  if (contrast(st, pg) < 1.25) st = light ? mixRgb(BLACK, st, 0.35) : mixRgb(WHITE, st, 0.2);
  const os = lift(theme ? pg : best(st, [get("onStrip"), pg, tx]), st, 7);
  const nlt = lift(best(zones[0], [os, tx, WHITE, BLACK]), zones[0], 4.5);
  const out = { pg, bd, cd, fd, tx, mu, ln, l2, z1: zones[0], z2: zones[1], z3: zones[2], z4: zones[3], vn, bc, ac, ea, oa, sw, dg, st, os, nlt };
  const hex = Object.fromEntries(Object.entries(out).map(([k, v]) => [k, hexOf(v)]));
  return { ...hex, scheme: light ? "light" : "dark" };
}
const SVGNS = "http://www.w3.org/2000/svg";
const CHEV = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="var(--k-tx)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TICK = '<svg class="tk" viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path d="M4.5 9.2l3 3 6-6.4" fill="none" stroke="var(--k-cd)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CLOCK = '<svg class="clk" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="6.6" fill="none" stroke="var(--k-os)" stroke-width="1.4"/><path d="M8 4.2V8l2.6 1.6" fill="none" stroke="var(--k-os)" stroke-width="1.4" stroke-linecap="round"/></svg>';
const MINI_VAN = '<svg class="mv" viewBox="0 0 22 14" aria-hidden="true" focusable="false"><path d="M1.5 2.5h11l4 4h3v4h-18z" fill="none" stroke="var(--k-oa)" stroke-width="1.4" stroke-linejoin="round"/><g class="mw"><circle cx="5.5" cy="11.2" r="1.9" fill="var(--k-ac)" stroke="var(--k-oa)" stroke-width="1.3"/><path d="M5.5 9.6v3.2" stroke="var(--k-oa)" stroke-width="1"/></g><g class="mw"><circle cx="16" cy="11.2" r="1.9" fill="var(--k-ac)" stroke="var(--k-oa)" stroke-width="1.3"/><path d="M16 9.6v3.2" stroke="var(--k-oa)" stroke-width="1"/></g></svg>';
const vanSvg = (cid) => `<svg class="vsvg" viewBox="0 0 64 36" width="64" height="36" aria-hidden="true" focusable="false">
<rect class="lamp" x="21" y="0.5" width="8" height="3.6" rx="1.4"/>
<path d="M3 6.5Q3 4.5 5 4.5H41L50.5 11.5H58Q62 11.5 62 15.5V27Q62 29 60 29H5Q3 29 3 27Z" fill="var(--k-vn)" stroke="var(--k-tx)" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M42.5 7.5L49 12.3H42.5Z" fill="var(--k-tx)"/>
<path d="M5 20.5H39L36 24.5H5Z" fill="var(--k-ac)"/>
<rect x="8" y="7.5" width="22" height="10" rx="1.6" fill="var(--k-bd)" stroke="var(--k-tx)" stroke-width="1"/>
<svg x="8.5" y="8" width="21" height="9" viewBox="0 0 21 9" overflow="hidden"><rect x="0" y="7" width="21" height="2" fill="var(--k-bc)"/><g class="box"><rect x="5.5" y="2.6" width="10" height="4.4" rx=".8" fill="var(--k-bc)" stroke="var(--k-tx)" stroke-width=".8"/><path d="M8.6 2.6V1.2H12.4V2.6" fill="none" stroke="var(--k-tx)" stroke-width=".9"/></g></svg>
<path d="M58 22.5H62" stroke="var(--k-tx)" stroke-width="1.4"/>
<g class="wheel"><circle cx="15" cy="29.5" r="5" fill="var(--k-tx)"/><circle cx="15" cy="29.5" r="2" fill="var(--k-bd)"/><circle cx="15" cy="26.6" r=".9" fill="var(--k-bd)"/></g>
<g class="wheel"><circle cx="50" cy="29.5" r="5" fill="var(--k-tx)"/><circle cx="50" cy="29.5" r="2" fill="var(--k-bd)"/><circle cx="50" cy="26.6" r=".9" fill="var(--k-bd)"/></g>
</svg>`.replace(/\n/g, "");
const PIN = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M12 23.5C12 23.5 3 15 3 9.2A9 9 0 0 1 21 9.2C21 15 12 23.5 12 23.5Z" fill="var(--k-ac)"/><path class="pck" d="M7.8 9.4l2.9 2.9 5.4-5.6" fill="none" stroke="var(--k-cd)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1"/></svg>';
const HOUSE = '<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true" focusable="false"><path d="M2 9.2L9 3l7 6.2M4.2 7.6V16h9.6V7.6" fill="var(--k-bd)" stroke="var(--k-tx)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M7.6 16v-4h2.8v4" fill="none" stroke="var(--k-tx)" stroke-width="1.4"/></svg>';
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const V = (s) => `.chapter[data-view="${s}"]`;
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  border:0 solid var(--paper);border-right-color:var(--board);border-bottom-color:var(--card);border-left-color:var(--field);outline:0 solid var(--ink)}
.main{position:relative;padding:calc(112px * var(--k-d)) clamp(16px,4.45cqi,64px) calc(104px * var(--k-d));
  border:0 solid var(--muted);border-right-color:var(--line);border-bottom-color:var(--line2);border-left-color:var(--zone1);outline:0 solid var(--zone2)}
.wrap{position:relative;max-inline-size:1312px;margin:0 auto;display:grid;grid-template-columns:minmax(0,766fr) minmax(0,512fr);grid-template-rows:auto 1fr;column-gap:34px;align-items:start;
  border:0 solid var(--zone3);border-right-color:var(--zone4);border-bottom-color:var(--van);border-left-color:var(--beacon);outline:0 solid var(--accent)}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none;font-size:1px;line-height:1px}
.cut{display:inline-block;inline-size:0!important;block-size:0!important;overflow:hidden;clip-path:inset(50%);white-space:nowrap;padding:0!important;margin:0!important;vertical-align:top;font-size:0!important;line-height:0!important}
.snap,.snap *{transition:none!important}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}


.head{grid-column:1;grid-row:1;min-inline-size:0;border:0 solid var(--on-accent);border-right-color:var(--danger);border-bottom-color:var(--strip);border-left-color:var(--on-strip);outline:0 solid var(--base)}
.eyebrow{margin:0 0 14px;font:500 12.5px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.heading{margin:0;font:700 clamp(38px,4cqi,58px)/1.05 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere}
.heading .w{display:inline-block}
.intro{margin:16px 0 0;max-inline-size:54ch;font:400 17px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.board{grid-column:1;grid-row:2;position:relative;min-inline-size:0;margin-top:56px;padding:32px;background:var(--k-bd);border:1px solid var(--k-ln);border-radius:var(--k-r)}
.blabel{margin:0 0 24px;font:500 12px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.map{position:relative;block-size:var(--map-h,420px)}
.lines{position:absolute;left:0;top:0;overflow:visible;pointer-events:none}
.seg{fill:none;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:var(--len) calc(var(--len) + 10)}
.z1{--zc:var(--k-z1)}.z2{--zc:var(--k-z2)}.z3{--zc:var(--k-z3)}.z4{--zc:var(--k-z4)}.z0{--zc:var(--k-tx)}
.seg.z1{stroke:var(--k-z1)}.seg.z2{stroke:var(--k-z2)}.seg.z3{stroke:var(--k-z3)}.seg.z4{stroke:var(--k-z4)}.seg.z0{stroke:var(--k-tx)}
.garage{position:absolute;inline-size:14px;block-size:14px;box-sizing:border-box;margin:-7px 0 0 -7px;border:2px solid var(--k-tx);background:var(--k-bd)}
.garage::after{content:'';position:absolute;left:1px;right:1px;top:4px;block-size:2px;background:var(--k-tx)}
.house{position:absolute;inline-size:18px;block-size:18px;margin:-17px 0 0 -9px;pointer-events:none}
.house svg{display:block}
.stns{list-style:none;margin:0;padding:0}
.stn{position:absolute;inline-size:0;block-size:0}
.sb{position:absolute;display:flex;flex-direction:column;align-items:center;left:calc(var(--sw) / -2);top:-12px;inline-size:var(--sw);margin:0;padding:2px 0 0;border:0;background:none;color:inherit;font:inherit;text-align:center;cursor:pointer;border-radius:6px;-webkit-tap-highlight-color:transparent}
span.sb{cursor:default}
.dot{display:block;flex:none;inline-size:20px;block-size:20px;box-sizing:border-box;border-radius:50%;background:var(--k-bd);border:4px solid var(--zc);transition:background-color .2s ease,transform .16s ease,box-shadow .16s ease}
.nmw{display:block;inline-size:100%;margin-top:12px}
.nm{position:relative;display:inline;font:600 16.5px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;
  background:linear-gradient(var(--zc),var(--zc)) left bottom / 0% 2px no-repeat;padding-bottom:3px;transition:background-size .22s ease;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.nt{display:block;margin-top:4px;font:500 11px/1.3 ${MONO};letter-spacing:.04em;color:var(--k-mu);overflow-wrap:anywhere}
.stn.on .dot{background:var(--zc)}
.stn.on .nm{background-size:100% 2px}
.fine .sb:hover .dot{transform:scale(1.25);box-shadow:0 0 0 2px var(--k-bd),0 0 0 4px var(--zc)}
.fine .sb:hover .nm{background-size:100% 2px}
.sb:focus-visible{outline:2px solid var(--k-tx);outline-offset:2px}
.tag{position:absolute;transform:translateY(-100%);perspective:300px;pointer-events:none}
.tagi{display:flex;align-items:center;gap:6px;box-sizing:border-box;padding:3px 7px;white-space:nowrap;background:var(--k-pg);border:1px solid var(--k-ln);border-radius:4px;
  font:500 11.5px/1.25 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--k-tx);transform-origin:top center}
.tagi i{flex:none;inline-size:10px;block-size:10px;background:var(--zc)}
.tagi span{white-space:nowrap}
.layer{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none}
.van{position:absolute;left:0;top:0;inline-size:64px;block-size:36px;z-index:3}
.vin,.vflip,.vbody{position:absolute;inset:0}
.vflip.left{transform:scaleX(-1)}
.vbody{transform-origin:78% 92%}
.vsvg{display:block;overflow:visible}
.lamp{fill:var(--k-ln);stroke:var(--k-tx);stroke-width:.8}
.van.beacon .lamp{fill:var(--k-bc)}
.van.alarm .lamp{fill:var(--k-dg)}
.box{transform:translateY(-9px)}
.van.cargo .box{transform:none}
.wheel{transform-box:fill-box;transform-origin:center}
.van.drive .wheel,${V("sending")} .van .wheel{animation:vrq-spin .42s linear infinite}
${V("sending")} .vbody{animation:vrq-bump .44s ease-in-out infinite}
.puffs{position:absolute;left:-18px;top:17px;inline-size:20px;block-size:14px;overflow:hidden;display:none}
.puffs i{position:absolute;right:0;top:3px;inline-size:8px;block-size:8px;border-radius:50%;background:var(--k-ln);transform:scale(.4) translateX(0)}
${V("sending")} .puffs{display:block}
${V("sending")} .puffs i{animation:vrq-puff .6s linear infinite}
${V("sending")} .puffs i:nth-child(2){animation-delay:.2s}${V("sending")} .puffs i:nth-child(3){animation-delay:.4s}
.lite .puffs{display:none!important}
@keyframes vrq-spin{to{transform:rotate(360deg)}}
@keyframes vrq-bump{0%,100%{transform:none}50%{transform:translateY(-1.5px)}}
@keyframes vrq-puff{0%{transform:translateX(0) scale(.4)}100%{transform:translateX(-14px) scale(1)}}
.bub{position:absolute;left:0;top:0;z-index:4}
.bubi{position:relative;display:flex;align-items:center;block-size:24px;padding:0 10px;border-radius:12px;background:var(--k-tx);color:var(--k-bd);font:500 11.5px/1 ${MONO};letter-spacing:.04em;white-space:nowrap;transform:translateX(-50%)}
.narrow .bubi{transform:translateX(-100%)}
.bubi::after{content:'';position:absolute;left:50%;bottom:-5px;margin-left:-5px;border:5px solid transparent;border-bottom:0;border-top-color:var(--k-tx)}
.narrow .bubi::after{left:auto;right:18px}
.bub:not(.has) .bubi{clip-path:inset(50%)}
.pin{position:absolute;left:0;top:0;inline-size:24px;block-size:24px;z-index:5}
.pin svg{display:block}
.pin .pck{stroke-dasharray:1;stroke-dashoffset:0}


.card{grid-column:2;grid-row:1 / span 2;position:relative;min-inline-size:0;padding:42px 36px 36px;background:var(--k-cd);border:1px solid var(--k-ln);border-radius:var(--k-r)}
.band{position:absolute;left:-1px;right:-1px;top:-1px;block-size:6px;display:flex;border-radius:var(--k-r) var(--k-r) 0 0;overflow:hidden}
.band i{flex:1;transform-origin:left center}
.band .b1{background:var(--k-z1)}.band .b2{background:var(--k-z2)}.band .b3{background:var(--k-z3)}.band .b4{background:var(--k-z4)}
.fm{position:relative;margin:0;display:block}
.fm[hidden]{display:none!important}
.ftitle{margin:0;font:700 28px/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.flead{margin:8px 0 0;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cells{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:calc(18px * var(--k-d)) 16px;margin-top:24px}
.c{position:relative;min-inline-size:0;display:flex;flex-direction:column}
.c.wide{grid-column:1 / -1}
.fl{display:block;margin-bottom:7px;font:500 13.5px/1.35 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;transition:color .16s ease}
.req{margin-left:3px;color:var(--k-ea)}
.cw{position:relative;min-inline-size:0;border-radius:calc(var(--k-r) * .5)}
.cw::after{content:'';position:absolute;inset:0;border:2px solid var(--k-dg);border-radius:inherit;clip-path:inset(0 100% 0 0);transition:clip-path .16s ease;pointer-events:none}
.c.bad .cw::after{clip-path:inset(0 0 0 0);transition-duration:.24s}
.c.bad .fl{color:var(--k-dg)}
.ctl{display:block;box-sizing:border-box;inline-size:100%;block-size:46px;margin:0;padding:0 12px;border:1.5px solid var(--k-l2);border-radius:calc(var(--k-r) * .5);background-color:var(--k-fd);box-shadow:none;
  font:400 16px/1.3 ${BODY};color:var(--k-tx);caret-color:var(--k-ac);accent-color:var(--k-ac);min-inline-size:0;text-overflow:ellipsis;transition:border-color .16s ease,color .2s ease}
.ctl:focus{outline:none;border-color:var(--k-ac);box-shadow:0 0 0 1px var(--k-ac)}
textarea.ctl{block-size:auto;min-block-size:calc(4 * 1.5em + 22px);padding:10px 12px;line-height:1.5;resize:vertical}
select.ctl{appearance:none;-webkit-appearance:none;padding-right:34px;cursor:pointer}
select.ctl.ph{color:transparent}
select.ctl option{color:var(--k-tx);background:var(--k-fd)}
.face{position:absolute;left:13.5px;right:34px;top:50%;transform:translateY(-50%);font:400 16px/1.3 ${BODY};color:var(--k-mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.chev{position:absolute;right:13px;top:50%;inline-size:12px;block-size:12px;margin-top:-6px;pointer-events:none}
.hint{margin:6px 0 0;font:400 13px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
${V("sending")} .ctl{color:var(--k-mu)}
.ck{position:relative;display:flex;align-items:flex-start;gap:10px;cursor:pointer}
.bx{position:relative;flex:none;inline-size:18px;block-size:18px;margin-top:1px}
.bx i{position:absolute;inset:0;box-sizing:border-box;border:1.5px solid var(--k-l2);border-radius:3px;background:var(--k-fd);transition:background-color .18s ease,border-color .18s ease}
.bx .tk{position:absolute;inset:0;inline-size:18px;block-size:18px;clip-path:inset(0 100% 0 0);transition:clip-path .18s ease}
.cb{position:absolute;inset:-4px;inline-size:26px;block-size:26px;margin:0;opacity:0;cursor:pointer}
.cb:checked+i{background:var(--k-ac);border-color:var(--k-ac)}
.cb:checked~.tk{clip-path:inset(0)}
.cb:focus-visible+i{outline:2px solid var(--k-ac);outline-offset:2px}
.ckt{font:400 14px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.subm{margin-top:calc(22px * var(--k-d))}
.go{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;inline-size:100%;block-size:52px;margin:0;padding:0 18px;border:0;border-radius:calc(var(--k-r) * .6);background:var(--k-ac);color:var(--k-oa);font:600 16px/1 ${BODY};cursor:pointer;overflow:hidden;transition:transform .12s ease}
.go:active{transform:scale(.98)}
.go:focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.go .sw{position:absolute;inset:0;background:var(--k-sw);clip-path:inset(0 100% 0 0);transition:clip-path .22s ease}
.fine .go:hover .sw{clip-path:inset(0)}
.bw{position:relative;display:inline-block;overflow:hidden;padding:.1em 0}
.lab{display:inline-block}
.lab-old{position:absolute;left:0;top:.1em}
.mv{position:relative;inline-size:22px;block-size:14px;flex:none;transition:transform .22s ease}
.fine .go:hover .mv{transform:translateX(4px)}
.mw{transform-box:fill-box;transform-origin:center}
${V("sending")} .mw{animation:vrq-spin .5s linear infinite}
.st{position:relative;min-block-size:3em;margin:12px 0 0;font:400 14.5px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.st:not(:empty){padding-left:26px}
.st:not(:empty)::before{content:'';position:absolute;left:0;top:.2em;inline-size:16px;block-size:16px;box-sizing:border-box;border-radius:50%}
${V("sent")} .st::before{background:var(--k-ac)}
${V("sent")} .st:not(:empty)::after{content:'';position:absolute;left:5.6px;top:calc(.2em + 3.2px);inline-size:4px;block-size:7.5px;border:solid var(--k-cd);border-width:0 2px 2px 0;transform:rotate(45deg)}
${V("failed")} .st{color:var(--k-dg);font-weight:500}
${V("failed")} .st::before{border:1.5px solid var(--k-dg)}
${V("failed")} .st:not(:empty)::after,${V("preview")} .st:not(:empty)::after{position:absolute;left:0;top:.2em;inline-size:16px;text-align:center;font:700 10.5px/16px ${BODY}}
${V("failed")} .st:not(:empty)::after{content:'!';color:var(--k-dg)}
${V("preview")} .st::before,${V("idle")} .st::before{border:1.5px dashed var(--k-mu)}
${V("preview")} .st:not(:empty)::after{content:'i';color:var(--k-mu)}
.rnote{margin:6px 0 0;font:400 13px/1.4 ${BODY};color:var(--k-mu)}
.dlv{display:none}
.card.dl .dlv{display:block}
.dlead{margin:0;font:700 clamp(22px,2cqi,28px)/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.dlinks{display:flex;flex-direction:column;align-items:flex-start;gap:10px;margin-top:22px}
.big{font:700 clamp(24px,2.2cqi,32px)/1.2 ${DISPLAY};color:var(--k-tx);text-decoration:none;overflow-wrap:anywhere}
.big.tel{color:var(--k-ea);text-decoration:underline 2px var(--k-ea);text-underline-offset:5px}
.dnote{margin:18px 0 0;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.strip{position:relative;background:var(--k-st);color:var(--k-os)}
.stripin{box-sizing:border-box;max-inline-size:calc(1312px + 2 * clamp(16px,4.45cqi,64px));margin:0 auto;padding:36px clamp(16px,4.45cqi,64px);display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:24px 34px;align-items:start;
  border:0 solid var(--text);border-right-color:var(--subtle);border-bottom-color:var(--rule);border-left-color:var(--highlight);outline:0 solid var(--surface)}
.stripin.none{padding:0;block-size:48px}
.sc{display:flex;align-items:flex-start;gap:12px;min-inline-size:0}
.dotd{flex:none;inline-size:12px;block-size:12px;margin-top:5px;border-radius:50%;background:var(--k-dg)}
.etext{margin:0;font:500 15px/1.45 ${BODY};color:var(--k-os);overflow-wrap:anywhere}
.ephone{display:inline-block;margin-top:2px;font:700 24px/1.25 ${DISPLAY};color:var(--k-os);text-decoration:none;overflow-wrap:anywhere;
  background:linear-gradient(var(--k-os),var(--k-os)) left bottom / 0% 1.5px no-repeat;transition:background-size .22s ease}
.fine a.ephone:hover{background-size:100% 1.5px}
.clk{flex:none;inline-size:16px;block-size:16px;margin-top:1px}
.hlab{margin:0;font:500 11.5px/1.4 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-os);overflow-wrap:anywhere}
.htext{margin:4px 0 0;font:400 15px/1.5 ${BODY};color:var(--k-os);overflow-wrap:anywhere}
.sc.nl{padding:6px 10px;margin:-6px -10px;border-radius:6px;transition:background-color .2s ease}
.nlb{display:inline;margin:0;padding:0 0 3px;border:0;background:linear-gradient(var(--k-os),var(--k-os)) left bottom / 100% 1.5px no-repeat;color:var(--k-os);font:700 20px/1.35 ${DISPLAY};text-align:left;text-decoration:none;cursor:pointer;overflow-wrap:anywhere;transition:background-size .2s ease}
.nlb .arr{display:inline-block;margin-left:.35em;transition:transform .2s ease}
.fine .nlb:hover .arr{transform:translateX(3px)}
.sc.nl.lit{background:var(--k-z1)}
.sc.nl.lit .nlb{color:var(--k-nlt);background-image:linear-gradient(var(--k-nlt),var(--k-nlt));background-size:100% 3px}


.pending .rz{clip-path:inset(0 0 100% 0)}
.card.pending .band i{transform:scaleX(0)}
.card.pending .cw{clip-path:inset(-3px 100% -3px -3px)}
.board.pending .seg{stroke-dashoffset:var(--len)}
.board.pending .dot{transform:scale(0)}
.board.pending .nmw{clip-path:inset(0 0 100% 0)}
.board.pending .tagi{transform:rotateX(-90deg)}
.board.pending .lines{clip-path:inset(0 100% 0 0)}
.board.pending .vin{transform:translateX(-140px)}


.narrow .wrap{display:block}
.narrow .card{margin-top:40px;padding:38px 20px 24px}
.narrow .cells{grid-template-columns:minmax(0,1fr)}
.narrow .board{margin-top:40px;padding:24px 20px}
.narrow .sb{flex-direction:row;align-items:flex-start;left:-12px;top:-12px;inline-size:var(--sw);text-align:left}
.narrow .dot{margin-top:2px}
.narrow .nmw{margin:1px 0 0 10px;inline-size:auto;min-inline-size:0;flex:1}
.narrow .nm{font-size:17px}
.narrow .st{min-block-size:4.5em}
.narrow .stripin{grid-template-columns:minmax(0,1fr);padding:32px 16px}
.narrow .heading{font-size:clamp(32px,9cqi,40px)}
`;
const filledText = (value) => String(value ?? "").trim().length > 0;
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const norm = (s) => String(s ?? "").toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const CJK = /[　-鿿가-힯]/;
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 12, 0, 20);
  const perRow = Math.round(clamp(Number(motion.perRow) || 4, 3, 5));
  const showPhone = motion.showPhone !== false, showConsent = motion.showConsent !== false, showEmergency = motion.showEmergency !== false;
  const hostW = host.getBoundingClientRect().width || window.innerWidth;
  const narrow = hostW < 720;
  const fineHover = typeof matchMedia === "function" && matchMedia("(pointer: fine)").matches && !narrow;
  const formApi = ctx.form && typeof ctx.form.attach === "function" ? ctx.form : null;
  const realDownload = formApi?.mode === "download";
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `vq${++uid}`;
  const val = (path) => String(readAt(config, path) ?? "");
  const filled = (path) => filledText(readAt(config, path));
  const plan = colourPlan(config.style, palette);
  const hide = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const rz = (el) => {
    el.classList.add("rz");
    return el;
  };
  const lang = String(host.closest?.("[lang]")?.getAttribute("lang") || document.documentElement.lang || "en");
  const en = /^en\b/i.test(lang) || !lang;
  const html = (el, markup) => {
    el.innerHTML = markup;
    return el;
  };
  const chapter = make("section", "chapter");
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["fine", fineHover]]) chapter.classList.toggle(cls, on);
  chapter.dataset.palette = palette;
  chapter.dataset.view = "idle";
  const vars = { "--k-r": `${radius}px`, "--k-d": String(density) };
  for (const [key, value] of Object.entries(plan)) if (key !== "scheme") vars[`--k-${key}`] = value;
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  chapter.style.colorScheme = plan.scheme;
  root.append(chapter);
  const main = make("div", "main");
  const wrap = make("div", "wrap");
  main.append(wrap);
  chapter.append(main);
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const headRisers = [];
  if (filled("eyebrow")) {
    const e = rz(ctx.text("p", "eyebrow", "eyebrow"));
    head.append(e);
    headRisers.push(e);
  }
  const heading = make("h2", "heading");
  heading.id = `${id}-h`;
  ctx.mark(heading, "heading");
  const words = [];
  for (const part of val("heading").split(/(\s+)/)) {
    if (!part) continue;
    if (/^\s+$/.test(part)) {
      heading.append(document.createTextNode(" "));
      continue;
    }
    const w = rz(make("span", "w", part));
    words.push(w);
    heading.append(w);
  }
  head.append(heading);
  let introEl = null;
  if (filled("intro")) {
    introEl = rz(ctx.text("p", "intro", "intro"));
    head.append(introEl);
  }
  wrap.append(head);
  const card = make("div", "card");
  const band = hide(make("div", "band"));
  for (let k = 1; k <= 4; k++) band.append(make("i", `b${k}`));
  card.append(band);
  const fm = make("form", "fm");
  fm.noValidate = false;
  const ftitle = ctx.text("h3", "ftitle", "form.title");
  ftitle.id = `${id}-ft`;
  fm.setAttribute("aria-labelledby", ftitle.id);
  fm.append(ftitle);
  const cardRisers = [ftitle];
  if (filled("form.lead")) {
    const l = ctx.text("p", "flead", "form.lead");
    fm.append(l);
    cardRisers.push(l);
  }
  const cells = make("div", "cells");
  fm.append(cells);
  const ctrls = [];
  const cellWraps = [];
  const serviceKeys = Array.from({ length: 20 }, (_, k) => k).filter((k) => filled(`form.services.${k}`));
  const whenKeys = [0, 1, 2, 3].filter((k) => filled(`form.when.${k}`));
  const firstWhen = whenKeys.length ? val(`form.when.${whenKeys[0]}`).trim() : "";
  function cell(d) {
    const c = make("div", d.wide ? "c wide" : "c");
    c.dataset.name = d.name;
    const cid = `${id}-${d.name}`;
    let el;
    if (d.type === "checkbox") {
      const lab3 = make("label", "ck");
      const bx = make("span", "bx");
      el = make("input", "cb");
      el.type = "checkbox";
      el.name = d.name;
      el.id = cid;
      bx.append(el, make("i"));
      bx.insertAdjacentHTML("beforeend", TICK);
      lab3.append(bx, ctx.text("span", "ckt", `form.labels.${d.name}`));
      c.append(lab3);
      const cw2 = make("div", "cw");
      cw2.style.display = "none";
      ctrls.push({ name: d.name, type: d.type, el, c });
      cells.append(c);
      return c;
    }
    const lab2 = make("label", "fl");
    lab2.htmlFor = cid;
    lab2.append(ctx.text("span", "flt", `form.labels.${d.name}`));
    if (d.required) lab2.append(hide(make("span", "req", "*")));
    c.append(lab2);
    const cw = make("div", "cw");
    if (d.type === "select") {
      el = make("select", "ctl ph");
      const hint = make("option");
      hint.value = "";
      hint.label = val(d.hintPath).trim() || "—";
      el.append(hint);
      for (const k of d.keys) {
        const o = make("option");
        const t = val(`${d.optPath}.${k}`).trim();
        o.value = t;
        o.label = t;
        el.append(o);
      }
      const face = hide(ctx.text("span", "face", d.hintPath));
      cw.append(el, face);
      cw.insertAdjacentHTML("beforeend", CHEV);
      ctrls.push({ name: d.name, type: d.type, el, c, face });
    } else if (d.type === "textarea") {
      el = make("textarea", "ctl");
      el.rows = 4;
      if (filled("form.hints.message")) el.placeholder = val("form.hints.message");
      cw.append(el);
      ctrls.push({ name: d.name, type: d.type, el, c });
    } else {
      el = make("input", "ctl");
      el.type = d.type;
      if (d.auto) el.autocomplete = d.auto;
      if (d.type === "tel") el.inputMode = "tel";
      cw.append(el);
      ctrls.push({ name: d.name, type: d.type, el, c });
    }
    el.name = d.name;
    el.id = cid;
    if (d.max) el.maxLength = d.max;
    if (d.required) el.required = true;
    c.append(cw);
    cellWraps.push(cw);
    if (d.hint && filled(d.hint)) c.append(ctx.text("p", "hint", d.hint));
    cells.append(c);
    return c;
  }
  const both = serviceKeys.length && whenKeys.length && !narrow;
  if (serviceKeys.length) cell({ name: "service", type: "select", keys: serviceKeys, optPath: "form.services", hintPath: "form.serviceHint", wide: !both });
  if (whenKeys.length) cell({ name: "when", type: "select", keys: whenKeys, optPath: "form.when", hintPath: "form.whenHint", wide: !both });
  cell({ name: "place", type: "text", required: true, max: 80, hint: "form.hints.place", wide: true });
  cell({ name: "message", type: "textarea", max: 2e3, wide: true });
  cell({ name: "name", type: "text", required: true, max: 100, auto: "name" });
  cell({ name: "email", type: "email", required: true, max: 254, auto: "email" });
  if (showPhone) cell({ name: "phone", type: "tel", max: 40, auto: "tel" });
  if (showConsent) cell({ name: "consent", type: "checkbox", wide: true });
  const subm = make("div", "subm");
  const go = make("button", "go");
  go.type = "submit";
  const bw = make("span", "bw");
  const lab = make("span", "lab");
  bw.append(lab);
  go.append(hide(make("span", "sw")), bw);
  go.insertAdjacentHTML("beforeend", MINI_VAN);
  const stx = make("p", "st");
  stx.dataset.formStatus = "";
  stx.setAttribute("role", "status");
  stx.setAttribute("aria-live", "polite");
  subm.append(go, stx);
  if (filled("form.requiredNote")) subm.append(ctx.text("p", "rnote", "form.requiredNote"));
  fm.append(subm);
  card.append(fm);
  wrap.append(card);
  const ctrlNamed = (name) => ctrls.find((c) => c.name === name) || null;
  const valueOf = (name) => String(ctrlNamed(name)?.el.value ?? "").trim();
  const board = make("div", "board");
  board.dataset.actBlock = "route";
  let blabel = null;
  if (filled("board.label")) {
    blabel = ctx.text("p", "blabel", "board.label");
    blabel.id = `${id}-bl`;
    board.append(blabel);
  }
  const map = make("div", "map");
  board.append(map);
  const lines = document.createElementNS(SVGNS, "svg");
  lines.setAttribute("class", "lines");
  lines.setAttribute("aria-hidden", "true");
  map.append(lines);
  const garage = hide(make("span", "garage"));
  const house = hide(html(make("span", "house"), HOUSE));
  map.append(garage, house);
  const ol = make("ol", "stns");
  if (blabel) ol.setAttribute("aria-labelledby", blabel.id);
  map.append(ol);
  const layer = make("div", "layer");
  const van = hide(make("div", "van"));
  const vin = make("div", "vin"), vflip = make("div", "vflip"), vbody = make("div", "vbody");
  const puffs = make("span", "puffs");
  puffs.append(make("i"), make("i"), make("i"));
  vbody.append(puffs);
  vbody.insertAdjacentHTML("beforeend", vanSvg(id));
  vflip.append(vbody);
  vin.append(vflip);
  van.append(vin);
  const bub = make("div", "bub");
  const bubi = make("div", "bubi");
  const bubOn = ctx.text("span", "bt cut", "board.onRoute");
  const bubReq = ctx.text("span", "bt cut", "board.requested");
  bubi.append(hide(bubOn), hide(bubReq));
  bub.append(bubi);
  layer.append(van, bub);
  board.append(layer);
  wrap.append(board);
  const areas = Array.isArray(config.areas) ? config.areas : [];
  const zoneName = (z) => val(`zones.${z - 1}.name`).trim();
  const named = [1, 2, 3, 4].filter((z) => zoneName(z));
  const zoneOf = (a) => {
    const n = Number.parseInt(String(a?.zone ?? "").trim(), 10);
    return n >= 1 && n <= 4 ? n : 1;
  };
  const raw = areas.map((a, k) => ({ k, name: String(a?.name ?? "").trim(), note: String(a?.note ?? "").trim(), zone: zoneOf(a) })).filter((a) => a.name);
  let live;
  if (!named.length) live = raw.map((a) => ({ ...a, cls: "z1", first: false }));
  else {
    live = [];
    for (const z of named) live.push(...raw.filter((a) => a.zone === z).map((a, i) => ({ ...a, cls: `z${z}`, first: i === 0, zname: zoneName(z) })));
    live.push(...raw.filter((a) => !named.includes(a.zone)).map((a) => ({ ...a, cls: "z0", first: false })));
  }
  const tags = /* @__PURE__ */ new Map();
  for (const st of live) {
    if (!st.first) continue;
    const z = Number(st.cls.slice(1));
    const tag = hide(make("div", `tag ${st.cls}`));
    const ti = make("div", "tagi");
    ti.append(make("i"), ctx.text("span", "", `zones.${z - 1}.name`));
    tag.append(ti);
    map.append(tag);
    tags.set(z, { tag, ti, st });
  }
  let dlOn = false;
  function buildStations() {
    ol.replaceChildren();
    for (const st of live) {
      const li = make("li", `stn ${st.cls}`);
      li.dataset.k = String(st.k);
      const b = make(dlOn ? "span" : "button", "sb");
      if (!dlOn) {
        b.type = "button";
        const pre = st.first && st.zname ? `${st.zname}: ` : "";
        const who = `${pre}${st.name}${st.note ? `, ${st.note}` : ""}`;
        const tpl = val("a11y.pick").trim();
        b.setAttribute("aria-label", tpl ? tpl.replace(/\{name\}/g, who) : who);
      }
      const dot = make("span", "dot");
      const nmw = make("span", "nmw");
      nmw.append(ctx.text("span", "nm", `areas.${st.k}.name`));
      if (st.note) nmw.append(ctx.text("span", "nt", `areas.${st.k}.note`));
      b.append(dot, nmw);
      li.append(b);
      ol.append(li);
      st.li = li;
      st.btn = b;
      st.nmw = nmw;
      st.dot = dot;
    }
  }
  buildStations();
  scope.listen(ol, "click", (event) => {
    const b = event.target.closest?.("button.sb");
    if (!b || dlOn) return;
    const st = live.find((s) => s.btn === b);
    if (st) pickStation(st);
  });
  const strip = make("div", "strip");
  strip.dataset.actBlock = "strip";
  const stripin = make("div", "stripin");
  strip.append(stripin);
  const stripRisers = [];
  const telOf = (text) => {
    const digits = String(text).replace(/[^\d+]/g, "");
    return digits ? `tel:${digits}` : "";
  };
  if (showEmergency && (filled("emergency.text") || filled("emergency.phone"))) {
    const sc = rz(make("div", "sc em"));
    sc.append(hide(make("span", "dotd")));
    const box = make("div");
    if (filled("emergency.text")) box.append(ctx.text("p", "etext", "emergency.text"));
    if (filled("emergency.phone")) {
      const href = ctx.href("emergency.link") || telOf(val("emergency.phone"));
      const a = make(href ? "a" : "span", "ephone", val("emergency.phone"));
      if (href) a.href = href;
      box.append(ctx.mark(a, "emergency.phone"));
    }
    sc.append(box);
    stripin.append(sc);
    stripRisers.push(sc);
  }
  if (filled("hours.text")) {
    const sc = rz(make("div", "sc hr"));
    sc.insertAdjacentHTML("beforeend", CLOCK);
    const box = make("div");
    if (filled("hours.label")) box.append(ctx.text("p", "hlab", "hours.label"));
    box.append(ctx.text("p", "htext", "hours.text"));
    sc.append(box);
    stripin.append(sc);
    stripRisers.push(sc);
  }
  let nlCell = null;
  if (filled("notListed.text")) {
    nlCell = rz(make("div", "sc nl"));
    const href = ctx.href("notListed.link");
    const a = make(href ? "a" : "button", "nlb");
    if (href) a.href = href;
    else a.type = "button";
    a.append(ctx.text("span", "", "notListed.text"), hide(make("span", "arr", "→")));
    if (!href) scope.listen(a, "click", () => askUs());
    nlCell.append(a);
    stripin.append(nlCell);
    stripRisers.push(nlCell);
  }
  stripin.style.setProperty("--n", String(Math.max(1, stripRisers.length)));
  if (!stripRisers.length) stripin.classList.add("none");
  chapter.append(strip);
  let dlv = null, hidByLook = false;
  const mailOf = () => {
    const mail = val("download.email").trim();
    return /^[^\s<>"']+@[^\s<>"']+$/.test(mail) ? `mailto:${mail}` : "";
  };
  const bigLink = (textPath, linkPath, auto, cls) => {
    const href = ctx.href(linkPath) || auto;
    const el = make(href ? "a" : "span", cls);
    if (href) el.href = href;
    if (textPath === "download.email") for (const piece of val(textPath).split(/(?<=@)|(?=\.)/)) {
      if (el.firstChild) el.append(make("wbr"));
      el.append(piece);
    }
    else el.textContent = val(textPath);
    return ctx.mark(el, textPath);
  };
  const buildDl = () => {
    const box = make("div", "dlv");
    if (filled("download.lead")) box.append(ctx.text("p", "dlead", "download.lead"));
    const links = make("div", "dlinks");
    if (filled("download.phone")) links.append(bigLink("download.phone", "download.phoneLink", telOf(val("download.phone")), "big tel"));
    if (filled("download.email")) links.append(bigLink("download.email", "download.emailLink", mailOf(), "big mail"));
    if (links.firstChild) box.append(links);
    if (filled("download.note")) box.append(ctx.text("p", "dnote", "download.note"));
    return box;
  };
  function setDownload(on) {
    if (on === dlOn) return;
    dlOn = on;
    card.classList.toggle("dl", on);
    if (on) root.dataset.mode = "download";
    else delete root.dataset.mode;
    if (on) {
      dlv = dlv || buildDl();
      card.append(dlv);
    } else dlv?.remove();
    buildStations();
    layout();
    paint(false);
    syncTpl();
  }
  const tplBox = hide(make("div", "tpl"));
  chapter.append(tplBox);
  const tplSpans = /* @__PURE__ */ new Map();
  const DYN = ["form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "download.lead", "download.phone", "download.email", "download.note"];
  const liveMark = (path, except) => [...chapter.querySelectorAll(`[data-field="${CSS.escape(path)}"]`)].some((n) => n !== except && !tplBox.contains(n));
  function syncTpl() {
    for (const [path, span] of tplSpans) {
      if (liveMark(path, span)) {
        span.removeAttribute("data-field");
        span.setAttribute("data-field-copy", path);
      } else {
        span.removeAttribute("data-field-copy");
        span.dataset.field = path;
      }
    }
  }
  const running = /* @__PURE__ */ new Set();
  let lastFrame = performance.now(), stopLoop = null;
  const busy = () => running.size > 0 || Boolean(drive);
  const startLoop = () => {
    lastFrame = performance.now();
    if (stopLoop) return;
    stopLoop = scope.loop(() => {
      lastFrame = performance.now();
      stepDrive();
      if (!busy()) {
        stopLoop?.();
        stopLoop = null;
      }
    });
  };
  scope.add(() => {
    for (const anim of [...running]) anim.cancel();
    running.clear();
  });
  function animate(el, frames, duration, delay = 0, { easing = RISE_EASE, fill = "backwards", done } = {}) {
    if (!el || still) {
      done?.();
      return null;
    }
    const anim = el.animate(frames, { duration, delay, easing, fill });
    running.add(anim);
    startLoop();
    let ended = false;
    const end = () => {
      if (ended) return;
      ended = true;
      running.delete(anim);
      done?.(anim);
    };
    anim.onfinish = end;
    anim.oncancel = end;
    return anim;
  }
  const rise = (el, delay, dist = ".8em", ms = RISE_MS) => animate(el, [
    { transform: `translateY(${dist})`, clipPath: `inset(-.15em -.2em ${dist} -.2em)` },
    { transform: "none", clipPath: "inset(-.15em -.2em -.15em -.2em)" }
  ], ms, delay);
  function finishAll() {
    if (drive) {
      const d = drive;
      drive = null;
      placeVan(d.to);
      d.done?.();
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
  const snap = () => {
    chapter.classList.add("snap");
    void chapter.offsetHeight;
    scope.later(() => chapter.classList.remove("snap"), 0);
  };
  let geo = null;
  function layout() {
    const W = map.clientWidth || 600;
    const n = live.length;
    const sw = narrow ? Math.max(120, W - 16) : Math.min(160, W / perRow - 12);
    map.style.setProperty("--sw", `${sw}px`);
    const lh = live.map((st) => st.nmw.offsetHeight || 20);
    const pts = [], stIdx = [];
    let mapH, endPt;
    const turnIn = [];
    if (!n) {
      geo = null;
      map.style.setProperty("--map-h", "120px");
      return;
    }
    if (narrow) {
      const x = 28, gy = 80;
      pts.push([x, gy]);
      let prevBottom = gy + 8, prevY2 = gy;
      live.forEach((st, i) => {
        const zf = st.first && tags.has(Number(st.cls.slice(1)));
        const y = Math.max(i === 0 ? gy + 56 : prevY2 + 64, prevBottom + (zf ? 42 : 16));
        pts.push([x, y]);
        stIdx.push(pts.length - 1);
        prevY2 = y;
        prevBottom = y - 11 + lh[i];
      });
      endPt = [x, prevY2 + 44];
      pts.push(endPt);
      mapH = Math.max(endPt[1] + 22, prevBottom + 10);
    } else {
      const P = perRow, R = Math.ceil(n / P), TOP = 66, few = R === 1 && n < P, s = few ? W / n : W / P;
      const ys = [TOP];
      for (let r = 0; r < R - 1; r++) {
        const rowLh = Math.max(...lh.slice(r * P, r * P + P));
        ys.push(ys[r] + Math.max(132, 22 + rowLh + 10 + 62));
      }
      const xOf = (r, c) => r % 2 === 0 ? s * (c + 0.5) : W - s * (c + 0.5);
      pts.push([few ? Math.min(24, xOf(0, 0) - 56) : xOf(0, 0) - 56, ys[0]]);
      for (let r = 0; r < R; r++) {
        const count = Math.min(P, n - r * P);
        for (let c = 0; c < count; c++) {
          pts.push([xOf(r, c), ys[r]]);
          stIdx.push(pts.length - 1);
        }
        if (r < R - 1) {
          const rad = (ys[r + 1] - ys[r]) / 2, right = r % 2 === 0;
          const xT = right ? Math.max(xOf(r, P - 1), W - rad - 4) : Math.min(xOf(r, P - 1), rad + 4);
          const last2 = pts[pts.length - 1];
          turnIn[r + 1] = { x: xT, right };
          if (Math.abs(last2[0] - xT) > 0.5) pts.push([xT, ys[r]]);
          for (let j = 1; j <= 16; j++) {
            const f = Math.PI * j / 16;
            pts.push([xT + (right ? 1 : -1) * rad * Math.sin(f), ys[r] + rad - rad * Math.cos(f)]);
          }
        }
      }
      const last = pts[pts.length - 1], dir = (R - 1) % 2 === 0 ? 1 : -1;
      endPt = few ? [W - 24, last[1]] : [clamp(last[0] + 44 * dir, 10, W - 10), last[1]];
      pts.push(endPt);
      const lastLh = Math.max(...lh.slice((R - 1) * P));
      mapH = ys[R - 1] + 22 + lastLh + 14;
    }
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = cum[cum.length - 1];
    geo = { W, pts, cum, total, sd: stIdx.map((i) => cum[i]), end: total, start: pts[0], endPt };
    map.style.setProperty("--map-h", `${Math.ceil(mapH)}px`);
    lines.setAttribute("width", String(Math.ceil(W)));
    lines.setAttribute("height", String(Math.ceil(mapH)));
    lines.setAttribute("viewBox", `0 0 ${Math.ceil(W)} ${Math.ceil(mapH)}`);
    lines.replaceChildren();
    const cuts = [];
    let from = 0;
    for (let i = 0; i < n; i++) {
      const next = i + 1 < n ? (geo.sd[i] + geo.sd[i + 1]) / 2 : total;
      if (i + 1 >= n || live[i + 1].cls !== live[i].cls) {
        cuts.push({ a: from, b: next, cls: live[i].cls });
        from = next;
      }
    }
    if (cuts.length) cuts[0].a = 0;
    geo.segs = cuts.map((cut) => {
      const p = document.createElementNS(SVGNS, "path");
      const list = slice(cut.a, cut.b);
      p.setAttribute("d", "M" + list.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L"));
      p.setAttribute("class", `seg ${cut.cls}`);
      const len = Math.max(1, cut.b - cut.a);
      p.style.setProperty("--len", `${len.toFixed(1)}`);
      lines.append(p);
      return { el: p, a: cut.a, b: cut.b, len };
    });
    garage.style.left = `${geo.start[0]}px`;
    garage.style.top = `${geo.start[1]}px`;
    house.style.left = `${endPt[0]}px`;
    house.style.top = `${endPt[1]}px`;
    live.forEach((st, i) => {
      const [x, y] = pts[stIdx[i]];
      st.li.style.left = `${x}px`;
      st.li.style.top = `${y}px`;
      st.x = x;
      st.y = y;
      st.d = geo.sd[i];
    });
    const placed = [];
    for (const [, t] of tags) {
      const st = t.st, w = Math.ceil(t.ti.offsetWidth || 0);
      t.tag.style.right = "auto";
      if (narrow) {
        t.tag.style.left = "44px";
        t.tag.style.top = `${st.y - 14}px`;
        continue;
      }
      const r = Math.floor(live.indexOf(st) / perRow), turn2 = turnIn[r];
      let lo = 4, hi = W - 4;
      if (turn2) {
        if (turn2.right) hi = Math.min(hi, turn2.x - 4);
        else lo = Math.max(lo, turn2.x + 4);
      }
      const fits = (x02) => x02 >= lo && x02 + w <= hi;
      const fwd = r % 2 === 0 ? st.x - 10 : st.x + 10 - w, back = r % 2 === 0 ? st.x + 10 - w : st.x - 10;
      let x0 = fits(fwd) ? fwd : fits(back) ? back : clamp(fwd, lo, Math.max(lo, hi - w));
      let tier = 0;
      const clash = (tr) => placed.some((p) => p.r === r && p.tier === tr && x0 < p.x1 + 6 && x0 + w > p.x0 - 6);
      if (clash(0)) tier = 1;
      placed.push({ r, tier, x0, x1: x0 + w });
      t.tag.style.left = `${x0}px`;
      t.tag.style.top = `${st.y - 18 - tier * 24}px`;
    }
    placeVan(vanD);
    placeExtras();
  }
  function pointAt(d) {
    const { pts, cum } = geo;
    d = clamp(d, 0, geo.total);
    let i = 1;
    while (i < cum.length - 1 && cum[i] < d) i++;
    const seg = cum[i] - cum[i - 1] || 1, f = (d - cum[i - 1]) / seg;
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    return { x: x0 + (x1 - x0) * f, y: y0 + (y1 - y0) * f, dx: x1 - x0 };
  }
  function slice(a, b) {
    const out = [];
    const p = pointAt(a);
    out.push([p.x, p.y]);
    for (let i = 0; i < geo.pts.length; i++) if (geo.cum[i] > a && geo.cum[i] < b) out.push(geo.pts[i]);
    const q = pointAt(b);
    out.push([q.x, q.y]);
    return out;
  }
  let vanD = 0, facing = 1, drive = null;
  const mapOff = () => ({ x: map.offsetLeft, y: map.offsetTop });
  function placeVan(d) {
    vanD = d;
    if (!geo) return;
    const p = pointAt(d), o = mapOff();
    if (Math.abs(p.dx) > 0.5) facing = p.dx > 0 ? 1 : -1;
    if (narrow) van.style.transform = `translate(${o.x + p.x - 32}px,${o.y + p.y - 44 - 18}px) rotate(90deg)`;
    else van.style.transform = `translate(${o.x + p.x - 32}px,${o.y + p.y - 34}px)`;
    vflip.classList.toggle("left", !narrow && facing < 0);
  }
  function stepDrive() {
    if (!drive) return;
    const t = clamp((performance.now() - drive.t0) / drive.ms, 0, 1);
    placeVan(drive.from + (drive.to - drive.from) * easeInOut(t));
    if (t >= 1) {
      const d = drive;
      drive = null;
      van.classList.remove("drive");
      d.done?.();
    }
  }
  function driveTo(to, animated, done) {
    to = geo ? clamp(to, 0, geo.total) : 0;
    if (drive) {
      drive = null;
      van.classList.remove("drive");
    }
    if (!animated || still || !geo || Math.abs(to - vanD) < 1) {
      placeVan(to);
      done?.();
      return;
    }
    if (lite) {
      placeVan(to);
      animate(vin, [{ clipPath: "inset(100% 0 0 0)", transform: "translateY(8px)" }, { clipPath: "inset(0 0 0 0)", transform: "none" }], 240, 0, { done });
      return;
    }
    const ms = clamp(Math.abs(to - vanD) / SPEED * 1e3, DRIVE_MIN, DRIVE_MAX);
    drive = { from: vanD, to, t0: performance.now(), ms, done };
    van.classList.add("drive");
    startLoop();
  }
  let bubKey = null, pinEl = null, pinAt = null;
  function bubPoint(st) {
    const o = mapOff();
    if (!geo) return { x: 0, y: 0 };
    if (narrow) return { x: o.x + geo.W, y: o.y + (st ? st.y : geo.endPt[1]) - 34 - 46 };
    const p = pointAt(vanD);
    return { x: o.x + p.x, y: o.y + p.y - 34 - 6 - 24 };
  }
  function placeExtras() {
    if (!geo) return;
    const st = bubKey ? targetSt() : null;
    const b = bubPoint(st);
    bub.style.transform = `translate(${b.x}px,${b.y}px)`;
    if (pinEl && pinAt) {
      const o = mapOff();
      pinEl.style.transform = `translate(${o.x + pinAt.x - 12}px,${o.y + pinAt.y - 34}px)`;
    }
  }
  function setBubble(key, animated) {
    if (key && !filled(key === "on" ? "board.onRoute" : "board.requested")) key = null;
    if (bubKey === key) {
      placeExtras();
      return;
    }
    bubKey = key;
    for (const [span, k] of [[bubOn, "on"], [bubReq, "req"]]) {
      span.classList.toggle("cut", key !== k);
      if (key === k) span.removeAttribute("aria-hidden");
      else span.setAttribute("aria-hidden", "true");
    }
    bub.classList.toggle("has", Boolean(key));
    placeExtras();
    if (key && animated) animate(bubi, [{ clipPath: "inset(100% 0 0 0)", translate: "0 6px" }, { clipPath: "inset(-6px -2px -8px -2px)", translate: "0 0" }], BUB_MS, 0);
  }
  function dropPin(at, animated) {
    if (pinEl) {
      pinEl.remove();
      pinEl = null;
    }
    pinAt = at;
    pinEl = hide(html(make("div", "pin"), PIN));
    layer.append(pinEl);
    placeExtras();
    if (animated && !still) {
      const svg = pinEl.firstChild;
      animate(svg, [{ transform: "translateY(-40px)", offset: 0 }, { transform: "translateY(0) scaleY(1)", offset: 0.55 }, { transform: "scaleY(.85)", offset: 0.75 }, { transform: "scaleY(1)", offset: 1 }], PIN_MS, 0, { easing: "ease-in" });
      svg.style.transformOrigin = "50% 100%";
      animate(svg.querySelector(".pck"), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 200, PIN_MS - 40, { easing: "ease-out" });
    }
  }
  function liftPin(animated) {
    if (!pinEl) return;
    const p = pinEl;
    pinEl = null;
    pinAt = null;
    if (!animated || still) {
      p.remove();
      return;
    }
    animate(p.firstChild, [{ transform: "none", clipPath: "inset(0 0 0 0)" }, { transform: "translateY(-30px)", clipPath: "inset(0 0 100% 0)" }], LIFT_MS, 0, { easing: "ease-in", fill: "forwards", done: () => p.remove() });
  }
  const brake = (deg) => animate(vbody, deg === "skid" ? [{ transform: "none" }, { transform: "rotate(3deg)" }, { transform: "rotate(-1deg)" }, { transform: "rotate(2deg)" }, { transform: "none" }] : [{ transform: "none" }, { transform: "rotate(2deg)" }, { transform: "none" }], deg === "skid" ? SKID_MS : BRAKE_MS, 0, { easing: "ease-out", fill: "none" });
  const shake = () => animate(vin, [{ transform: "translateX(0)" }, { transform: "translateX(-5px)" }, { transform: "translateX(4px)" }, { transform: "translateX(0)" }], SHAKE_MS, 0, { easing: "ease-in-out", fill: "none" });
  let cargoOn = false, beaconOn = false;
  function setCargo(on, animated) {
    if (on === cargoOn) return;
    cargoOn = on;
    van.classList.toggle("cargo", on);
    const box = van.querySelector(".box");
    if (animated && on) {
      animate(box, [{ transform: "translateY(-18px)" }, { transform: "none" }], DROP_MS, 0, { easing: "cubic-bezier(.5,0,.75,0)" });
      animate(vbody, [{ transform: "none" }, { transform: "scaleY(.96)" }, { transform: "none" }], 160, DROP_MS - 20, { easing: "ease-out", fill: "none" });
    } else if (animated) animate(box, [{ transform: "none" }, { transform: "translateY(-18px)" }], DROP_MS, 0, { easing: "ease-in", fill: "none" });
  }
  function setBeacon(on, animated) {
    if (on === beaconOn) return;
    beaconOn = on;
    van.classList.toggle("beacon", on);
    if (on && animated) {
      const lamp = van.querySelector(".lamp");
      const a = `var(--k-bc)`, b = `var(--k-ln)`;
      animate(lamp, [{ fill: a, easing: "step-end" }, { fill: b, easing: "step-end" }, { fill: a, easing: "step-end" }, { fill: b, easing: "step-end" }, { fill: a }], 1e3, 0, { easing: "linear" });
    }
  }
  const nameKeys = () => live.map((st) => ({ st, n: norm(st.name), words: norm(st.name).split(" ") }));
  function matchIndex(value) {
    const v = norm(value);
    if (Array.from(v).length < 3) return { idx: -1, enough: false };
    for (let i = 0; i < live.length; i++) {
      const { n, words: words2 } = nameKeys()[i];
      if (!n) continue;
      const cjk = CJK.test(n) || CJK.test(v);
      const hit = cjk ? n.includes(v) || v.includes(n) : words2.some((w) => w.startsWith(v)) || n.startsWith(v) || ` ${v} `.includes(` ${n} `);
      if (hit) return { idx: i, enough: true };
    }
    return { idx: -1, enough: true };
  }
  const targetSt = () => onIdx >= 0 ? live[onIdx] : null;
  let onIdx = -1, record = null, look = null, missOn = false;
  const EMPTY_SRC = () => ({ place: "", service: "", when: "" });
  const readControls = () => ({ place: valueOf("place"), service: valueOf("service"), when: valueOf("when") });
  const viewOf = () => look || fm.dataset.formState || "idle";
  const sourceNow = () => viewOf() === "sent" ? record || EMPTY_SRC() : readControls();
  function setOn(i) {
    if (i === onIdx) return;
    if (onIdx >= 0) live[onIdx]?.li.classList.remove("on");
    onIdx = i;
    if (i >= 0) live[i]?.li.classList.add("on");
  }
  function setMiss(on) {
    missOn = on;
    nlCell?.classList.toggle("lit", on);
  }
  function paint(animated) {
    const v = viewOf();
    const src = dlOn ? EMPTY_SRC() : sourceNow();
    setCargo(Boolean(src.service), animated);
    setBeacon(Boolean(firstWhen) && src.when === firstWhen, animated);
    if (dlOn) {
      setOn(-1);
      setBubble(null);
      liftPin(false);
      setMiss(false);
      driveTo(0, false);
      return;
    }
    const m = matchIndex(src.place);
    if (v === "sent") {
      const st = m.idx >= 0 ? live[m.idx] : null;
      const at = st ? { x: st.x, y: narrow ? st.y + 20 : st.y - 10 } : { x: geo?.endPt[0] ?? 0, y: (geo?.endPt[1] ?? 0) + (narrow ? 4 : -16) };
      const to = (st ? st.d : geo?.end ?? 0) - (narrow ? st ? 0 : 30 : PARK);
      setMiss(false);
      if (pinEl && pinAt && Math.abs(pinAt.x - at.x) < 1 && Math.abs(pinAt.y - at.y) < 1) return;
      setBubble(null);
      setOn(-1);
      driveTo(to, animated, () => {
        setOn(m.idx);
        if (animated && !still) brake();
        dropPin(at, animated);
        setBubble("req", animated);
      });
      return;
    }
    if (pinEl) liftPin(animated);
    if (bubKey === "req") setBubble(null);
    if (m.idx >= 0) {
      setMiss(false);
      if (onIdx === m.idx && !drive && Math.abs(vanD - live[m.idx].d) < 1) {
        setBubble("on", false);
        return;
      }
      setBubble(null);
      setOn(-1);
      const target = m.idx;
      driveTo(live[target].d, animated, () => {
        setOn(target);
        setBubble("on", animated);
      });
    } else {
      setOn(-1);
      setBubble(null);
    }
  }
  function pickStation(st) {
    const place = ctrlNamed("place")?.el;
    if (!place || dlOn) return;
    if (look) clearLook();
    place.value = st.name;
    place.dispatchEvent(new Event("input", { bubbles: true }));
    place.dispatchEvent(new Event("change", { bubbles: true }));
    debounce?.();
    debounce = null;
    setMiss(false);
    paint(true);
    const focus = () => {
      try {
        place.focus({ preventScroll: true });
      } catch {
        place.focus();
      }
    };
    if (narrow) {
      const r = place.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) {
        window.scrollTo({ top: window.scrollY + r.top - window.innerHeight * 0.3, behavior: still ? "auto" : "smooth" });
        scope.later(focus, still ? 0 : 450);
        return;
      }
    }
    focus();
  }
  function askUs() {
    const ta = ctrlNamed("message")?.el;
    if (!ta || dlOn) {
      card.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "center" });
      return;
    }
    const r = ta.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top - window.innerHeight * 0.35, behavior: still ? "auto" : "smooth" });
    scope.later(() => {
      try {
        ta.focus({ preventScroll: true });
      } catch {
        ta.focus();
      }
    }, still ? 0 : 450);
  }
  let debounce = null;
  function evaluate() {
    for (const c of ctrls) if (c.type === "select") {
      const empty = !c.el.value;
      c.el.classList.toggle("ph", empty);
      c.face.classList.toggle("cut", !empty);
    }
  }
  const onEdit = (event) => {
    evaluate();
    if (look) return;
    const placeEdit = event.target?.name === "place";
    if (placeEdit) {
      setMiss(false);
      debounce?.();
      debounce = scope.later(() => {
        debounce = null;
        if (!scope.alive || look) return;
        const m = matchIndex(valueOf("place"));
        if (m.enough && m.idx < 0 && viewOf() !== "sent") {
          setMiss(true);
          if (!still) shake();
        }
        paint(true);
      }, DEBOUNCE);
      return;
    }
    paint(true);
  };
  scope.listen(fm, "input", onEdit);
  scope.listen(fm, "change", onEdit);
  scope.listen(fm, "reset", () => scope.later(() => {
    evaluate();
    paint(false);
  }, 0));
  let savedText = "", sampled = false, lastView = null;
  function markStatus() {
    const text = stx.textContent.trim();
    const path = !text ? null : text === val("form.sent").trim() ? "form.sent" : text === val("form.failed").trim() ? "form.failed" : text === val("form.demoNote").trim() ? "form.demoNote" : null;
    if (path) stx.dataset.field = path;
    else stx.removeAttribute("data-field");
  }
  const setLabel = (key, animated) => {
    if (lab.dataset.key === key) return;
    const path = `form.${key}`;
    const textNow = val(path).trim() || (key === "sending" ? "…" : val("form.submit"));
    if (animated && !still && lab.dataset.key) {
      const old = hide(make("span", "lab-old", lab.textContent));
      bw.append(old);
      animate(old, [{ transform: "none" }, { transform: "translateY(-130%)" }], BUB_MS, 0, { fill: "forwards", done: () => old.remove() });
      animate(lab, [{ transform: "translateY(130%)" }, { transform: "none" }], BUB_MS, 0);
    }
    lab.textContent = textNow;
    lab.dataset.key = key;
    ctx.mark(lab, path);
  };
  function syncView(animated) {
    const v = viewOf();
    if (v === "download") setDownload(true);
    chapter.dataset.view = v;
    chapter.dataset.state = v;
    if (v === "sending" && lastView !== "sending" && !look) record = readControls();
    const anim = animated && lastView !== null;
    if (v !== lastView || v === "sent" || v === "idle") paint(anim);
    setLabel(v === "sending" ? "sending" : "submit", animated && (v === "sending" || lastView === "sending"));
    lastView = v;
    markStatus();
    syncTpl();
  }
  if (typeof MutationObserver === "function") {
    const watch = new MutationObserver(() => {
      if (!look) syncView(true);
    });
    watch.observe(fm, { attributes: true, attributeFilter: ["data-form-state", "hidden"] });
    scope.observe(watch);
  }
  const riseStatus = () => {
    if (stx.textContent.trim()) rise(stx, 0, ".6em", STATUS_MS);
  };
  const markBad = (fields) => {
    for (const c of ctrls) c.c.classList.toggle("bad", Boolean(fields && typeof fields === "object" && fields[c.name]));
  };
  let alarmT = null;
  function onState(state, detail = {}) {
    if (look) clearLook();
    if (state === "download") {
      setDownload(true);
      syncView(false);
      return;
    }
    syncView(true);
    if (state === "sent") {
      evaluate();
      riseStatus();
      markBad(null);
    } else if (state === "failed") {
      markBad(detail.fields);
      riseStatus();
      if (!still) brake("skid");
      van.classList.add("alarm");
      alarmT?.();
      alarmT = scope.later(() => van.classList.remove("alarm"), 320);
    } else if (state === "preview") {
      riseStatus();
      markBad(null);
    } else if (state === "idle") markBad(null);
    markStatus();
    syncTpl();
  }
  scope.listen(fm, "vitrine-form", (event) => onState(String(event.detail?.state || fm.dataset.formState || "idle"), event.detail || {}));
  function previewOnly() {
    fm.dataset.formState = "idle";
    const onSubmit = (event) => {
      event.preventDefault();
      if (!fm.checkValidity()) {
        fm.reportValidity();
        return;
      }
      stx.textContent = val("form.demoNote").trim() || DEMO_NOTE;
      fm.dataset.formState = "preview";
      onState("preview", { reason: "preview" });
    };
    const onInput = () => {
      if (!["preview", "sent", "failed"].includes(fm.dataset.formState)) return;
      stx.textContent = "";
      fm.dataset.formState = "idle";
      onState("idle");
    };
    fm.addEventListener("submit", onSubmit);
    fm.addEventListener("input", onInput);
    fm.addEventListener("change", onInput);
    return () => {
      fm.removeEventListener("submit", onSubmit);
      fm.removeEventListener("input", onInput);
      fm.removeEventListener("change", onInput);
      delete fm.dataset.formState;
    };
  }
  const sampleSrc = () => ({ place: (live[1] || live[0])?.name || "", service: serviceKeys.length ? val(`form.services.${serviceKeys[0]}`).trim() : "", when: firstWhen });
  function fillSample() {
    sampled = true;
    const s = sampleSrc();
    const put = { place: s.place, name: "Dana Okafor", email: "dana@example.com", message: "The kitchen tap drips all night." };
    for (const c of ctrls) {
      if (c.type === "select") c.el.selectedIndex = c.el.options.length > 1 ? 1 : 0;
      else if (c.type === "checkbox") c.el.checked = true;
      else if (put[c.name] !== void 0) c.el.value = put[c.name];
    }
    evaluate();
  }
  let flashT = null;
  function clearLook() {
    flashT?.();
    flashT = null;
    if (sampled) {
      sampled = false;
      for (const c of ctrls) {
        if (c.type === "select") c.el.selectedIndex = 0;
        else if (c.type === "checkbox") c.el.checked = false;
        else c.el.value = "";
      }
    }
    if (hidByLook) {
      hidByLook = false;
      fm.hidden = false;
    }
    if (dlOn && !realDownload && fm.dataset.formState !== "download") setDownload(false);
    const wasLook = look;
    if (look) {
      look = null;
      stx.textContent = savedText;
    }
    record = null;
    setMiss(false);
    markBad(null);
    evaluate();
    lastView = wasLook ? "__" : lastView;
    syncView(false);
    if (!wasLook && !sampled) paint(false);
    markStatus();
    syncTpl();
  }
  function applyLook(key) {
    clearLook();
    finishAll();
    if (!key || key === "route") {
      driveTo(0, false);
      setOn(-1);
      setBubble(null);
      return;
    }
    snap();
    if (key === "matched") {
      fillSample();
      paint(false);
    } else if (key === "download") {
      setDownload(true);
      if (!fm.hidden) {
        fm.hidden = true;
        hidByLook = true;
      }
    } else {
      if (key === "failed") fillSample();
      if (key === "sent") record = sampleSrc();
      look = key;
      savedText = stx.textContent;
      stx.textContent = key === "sent" ? val("form.sent") : key === "failed" ? val("form.failed") : key === "preview" ? val("form.demoNote").trim() || DEMO_NOTE : "";
      syncView(false);
      if (key === "failed") markBad({ email: "format" });
    }
    finishAll();
    markStatus();
    syncTpl();
  }
  const lineIndex = (els) => {
    const tops = [...new Set(els.map((w) => Math.round(w.offsetTop)))].sort((a, b) => a - b);
    return (w) => tops.indexOf(Math.round(w.offsetTop));
  };
  function playHead(delay = 0) {
    let t = delay;
    for (const el of headRisers) {
      rise(el, t);
      t += RISE_STEP;
    }
    const line = lineIndex(words);
    let count = 0;
    for (const w of words) {
      const i = line(w);
      count = Math.max(count, i + 1);
      rise(w, t + i * RISE_STEP);
    }
    t += Math.max(1, count) * RISE_STEP;
    if (introEl) rise(introEl, t);
  }
  function playCard(delay = 0) {
    band.querySelectorAll("i").forEach((b, i) => animate(b, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], BAND_MS / 4, delay + i * BAND_MS / 4, { easing: "linear" }));
    cardRisers.forEach((el, i) => rise(el, delay + 60 + i * RISE_STEP, ".7em", 320));
    if (!lite) cellWraps.forEach((cw, i) => animate(cw, [{ clipPath: "inset(-3px 100% -3px -3px)" }, { clipPath: "inset(-3px -3px -3px -3px)" }], CELL_MS, delay + 160 + i * CELL_STEP, { easing: LINE_EASE }));
    rise(subm, delay + 160 + cellWraps.length * CELL_STEP, ".6em", 320);
  }
  function playBoard(delay = 0) {
    if (!geo) return;
    const T = geo.total || 1, at = (d) => delay + d / T * LINE_MS;
    if (lite) animate(lines, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], 600, delay, { easing: LINE_EASE });
    else for (const s of geo.segs) animate(s.el, [{ strokeDashoffset: s.len }, { strokeDashoffset: 0 }], Math.max(60, s.len / T * LINE_MS), at(s.a), { easing: "linear" });
    for (const st of live) {
      const t0 = lite ? delay + st.x / geo.W * 600 : at(st.d);
      animate(st.dot, [{ transform: "scale(0)" }, { transform: "scale(1.15)", offset: 0.7 }, { transform: "scale(1)" }], POP_MS, t0, { easing: "ease-out" });
      animate(st.nmw, [{ clipPath: "inset(0 0 100% 0)", transform: "translateY(.6em)" }, { clipPath: "inset(-.2em -.4em -.3em -.4em)", transform: "none" }], 280, t0 + 40);
    }
    for (const [, t] of tags) animate(t.ti, [{ transform: "rotateX(-90deg)" }, { transform: "none" }], TAG_MS, lite ? delay : at(t.st.d) - 60, { easing: "cubic-bezier(.3,.7,.3,1.2)" });
    van.classList.add("drive");
    animate(vin, [{ transform: "translateX(-140px)" }, { transform: "none" }], VAN_IN_MS, delay, { easing: "cubic-bezier(.2,.7,.25,1)", done: () => {
      if (!drive) van.classList.remove("drive");
    } });
  }
  function playStrip(delay = 0) {
    stripRisers.forEach((el, i) => rise(el, delay + i * STRIP_STEP, ".7em", 320));
  }
  const entries = [{ key: "head", el: head, play: playHead }, { key: "card", el: card, play: playCard }, { key: "board", el: board, play: playBoard }, { key: "strip", el: strip, play: playStrip }];
  function playEntry(entry, instant) {
    entry.state = "done";
    memo.add(entry.key);
    entry.el.classList.remove("pending");
    if (instant || still) return;
    entry.play(0);
  }
  function prime() {
    for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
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
        entry.el.classList.add("pending");
      } else playEntry(entry, true);
    }
  }
  function triggers(instant) {
    const vh = window.innerHeight;
    for (const entry of entries) {
      if (entry.state !== "pending") continue;
      const r = entry.el.getBoundingClientRect();
      if (r.bottom <= 0) playEntry(entry, true);
      else if (vh - r.top >= 0.2 * Math.min(r.height, vh)) playEntry(entry, instant);
    }
  }
  function settleAll() {
    for (const entry of entries) if (entry.state === "pending") playEntry(entry, true);
    finishAll();
  }
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  if (!still) {
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (jump) {
        triggers(true);
        finishAll();
      } else triggers(false);
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        triggers(true);
        finishAll();
      } else if (busy() && now - lastFrame > STALL) finishAll();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
  }
  const relayout = () => {
    const y = window.scrollY;
    layout();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    if (!still) triggers(false);
  };
  const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
  scope.listen(window, "resize", () => {
    if (widthNow() < 720 !== narrow) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  });
  if (typeof ResizeObserver === "function") {
    let lastW = chapter.clientWidth;
    const watch = new ResizeObserver(() => {
      if (chapter.clientWidth !== lastW) {
        lastW = chapter.clientWidth;
        if (widthNow() < 720 !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        relayout();
      }
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  setLabel("submit", false);
  layout();
  if (realDownload) setDownload(true);
  const areaPaths = areas.flatMap((_, k) => [`areas.${k}.name`, `areas.${k}.note`, `areas.${k}.zone`]);
  for (const path of [.../* @__PURE__ */ new Set([...ctx.textPaths || [], ...areaPaths, ...DYN])]) {
    if (!filled(path) || !DYN.includes(path) && liveMark(path, null)) continue;
    const span = make("span", "", val(path));
    span.dataset.field = path;
    tplBox.append(span);
    tplSpans.set(path, span);
  }
  let detach = null;
  if (formApi) {
    try {
      detach = formApi.attach(fm, { sent: val("form.sent"), failed: val("form.failed") });
    } catch {
      detach = null;
    }
  }
  if (typeof detach !== "function") detach = previewOnly();
  scope.add(() => {
    try {
      detach?.();
    } catch {
    }
  });
  evaluate();
  syncView(false);
  snap();
  prime();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function posFor(key) {
    const vh = window.innerHeight;
    let y;
    if (key === "head") y = docTop(head) - 0.2 * vh;
    else if (key === "strip") y = docTop(strip) - 0.55 * vh;
    else if (narrow) {
      if (key === "failed") y = docTop(stx) + stx.offsetHeight - 0.6 * vh;
      else if (key === "download") y = docTop(card) - 0.06 * vh;
      else y = docTop(board) - 0.1 * vh;
    } else {
      y = docTop(board) - 0.15 * vh;
      if (["sent", "failed"].includes(key)) y = Math.min(Math.max(y, docTop(stx) + stx.offsetHeight + 24 - vh), docTop(board) + 60);
    }
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    settleAll();
    applyLook(preview ? key : null);
    finishAll();
    const y = posFor(key);
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  const go2 = (y) => {
    y = Math.min(maxScroll(), Math.max(0, y));
    window.scrollTo({ top: y, behavior: "instant" });
    prevY = eventY = window.scrollY;
    lastEventAt = performance.now();
  };
  const reveal = (path) => {
    const key = String(path || "");
    settleAll();
    const map2 = { "form.sent": "sent", "form.failed": "failed", "form.demoNote": "preview", "board.onRoute": "matched", "board.requested": "sent" };
    const lk = map2[key] || (/^download\./.test(key) ? "download" : null);
    applyLook(lk);
    finishAll();
    if (key === "board.onRoute" || key === "board.requested") flashT = scope.later(() => {
      flashT = null;
      applyLook(null);
    }, 1600);
    let y;
    const am = /^areas\.(\d+)\./.exec(key), zm = /^zones\.(\d+)\./.exec(key);
    if (lk) y = posFor(lk);
    else if (am || zm || /^board\./.test(key)) {
      y = posFor("route");
      const st = am ? live.find((s) => s.k === Number(am[1])) : null;
      const tg = zm ? tags.get(Number(zm[1]) + 1) : null;
      const target = st?.li || tg?.tag || null;
      if (target) y = docTop(target) - 0.4 * window.innerHeight;
      if (st && !still) animate(st.dot, [{ boxShadow: "0 0 0 2px var(--k-bd),0 0 0 2px var(--zc)" }, { boxShadow: "0 0 0 2px var(--k-bd),0 0 0 8px var(--zc)" }, { boxShadow: "0 0 0 2px var(--k-bd),0 0 0 2px var(--zc)" }], 400, 0, { fill: "none" });
    } else if (/^form\./.test(key)) {
      const name = /^form\.labels\.(\w+)/.exec(key)?.[1];
      const target = name && ctrlNamed(name)?.c || card;
      y = docTop(target) - 0.3 * window.innerHeight;
    } else if (/^(emergency|hours|notListed)\./.test(key)) y = posFor("strip");
    else y = posFor("head");
    go2(y);
    return true;
  };
  return { reveal, locate, refresh() {
    relayout();
  } };
}
export {
  ACT_FOCUS,
  DEF,
  DEMO_NOTE,
  PREVIEW_POINTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  setup,
  timeline
};
