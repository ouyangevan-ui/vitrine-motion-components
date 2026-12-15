import { clamp } from "./runtime/ease.js";
const SPANS = [["head", 0.142, 0.359], ["nights", 0.359, 0.698], ["details", 0.698, 1.435]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.6, nights: 0.5, details: 0.5 };
const PREVIEW_POINTS = { idle: ["details", 0.5], filled: ["nights", 0.5], sent: ["nights", 0.55], failed: ["details", 0.6], download: ["details", 0.5] };
const DEMO_NOTE = "Preview — this form does not send.";
const SAMPLE = { checkin: "2027-06-11", checkout: "2027-06-14", guests: "2", name: "Mara Quinn", email: "mara@example.com" };
const G_MIN = 1, G_MAX = 12, DAY = 864e5;
const RISE_MS = 360, RISE_STEP = 70, ROOF_MS = 520, WIN_MS = 240, WIN_STEP = 30, MOON_UP = 240, PANEL_MS = 480, CELL_MS = 300, CELL_STEP = 40;
const LIT_STEP = 70, DOOR_MS = 260, SWAP_MS = 200, MOON_GO = 720, MOON_SINK = 160, BREATH = 200, TAG_MS = 240, BACK_MS = 360, TAG_OFF = 160, FLICK = 80, STATUS_MS = 240;
const JUMP = 0.3, POLL = 150, STALL = 100;
const RISE_EASE = "cubic-bezier(.2,.7,.2,1)", LINE_EASE = "cubic-bezier(.3,.6,.15,1)", MOON_EASE = "cubic-bezier(.4,.1,.3,1)";
const DEF = {
  ground: "#1c2431",
  surface: "#243042",
  field: "#2b384c",
  fieldFocus: "#33425a",
  ink: "#f3ecdf",
  muted: "#b4ad9f",
  line: "#34404f",
  line2: "#7c8698",
  lamp: "#f2c46d",
  lampHalo: "#5a4a2c",
  lampDim: "#b38a45",
  moon: "#f3ecdf",
  accent: "#e9b45a",
  onAccent: "#1c2431",
  danger: "#ff8f7a",
  base: "#f6f3ee",
  text: "#1f1c1a",
  subtle: "#5f5853",
  rule: "#ddd5cc",
  highlight: "#9a4a2a"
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
const liftAll = (colour, list, min) => list.reduce((c, bg) => lift(c, bg, min), colour);
const okAll = (colour, list, min) => list.every((bg) => contrast(colour, bg) >= min);
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const within = (a, b, lo, hi) => {
  const c = contrast(a, b);
  return c >= lo && c <= hi;
};
const lower = (v) => String(v ?? "").trim().toLowerCase();
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const theme = palette === "theme";
  let pg = get(theme ? "base" : "ground");
  const same = !theme && rgbOf(style.ground) && lower(style.ground) === lower(style.accent);
  if (same) pg = luminance(get("ink")) > 0.4 ? mixRgb(BLACK, get("accent"), 0.82) : mixRgb(WHITE, get("accent"), 0.88);
  let tx;
  if (theme) tx = lift(get("text"), pg, 7);
  else {
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text"), get("base")]), pg, 7);
  }
  const light = luminance(pg) > 0.18;
  const s0 = get("surface");
  const sf = !same && within(s0, pg, 1.03, 1.8) && contrast(s0, tx) >= 5 && sameSide(s0, tx, pg) ? s0 : light ? mixRgb(WHITE, pg, 0.55) : mixRgb(tx, pg, 0.06);
  const f0 = get("field");
  const fd = !same && within(f0, sf, 1, 1.5) && contrast(f0, tx) >= 5 && sameSide(f0, tx, pg) ? f0 : mixRgb(tx, sf, 0.04);
  const q0 = get("fieldFocus");
  const ff = !same && within(q0, fd, 1.02, 1.6) && contrast(q0, tx) >= 5 && sameSide(q0, tx, pg) ? q0 : mixRgb(tx, sf, 0.08);
  const grounds = [pg, sf, fd, ff];
  tx = liftAll(tx, grounds, 7);
  const m0 = get(theme ? "subtle" : "muted");
  let mu = !same && okAll(m0, grounds, 4.5) && sameSide(m0, pg, tx) && contrast(m0, pg) < contrast(tx, pg) ? m0 : mixRgb(tx, pg, 0.62);
  mu = liftAll(mu, grounds, 4.5);
  const l0 = get(theme ? "rule" : "line");
  const ln = !same && within(l0, pg, 1.05, 2.6) && sameSide(l0, pg, tx) ? l0 : mixRgb(tx, pg, 0.14);
  const e0 = get("line2");
  let l2 = !theme && !same && within(e0, sf, 3, 6) && sameSide(e0, sf, tx) ? e0 : mixRgb(tx, pg, 0.42);
  l2 = liftAll(l2, [pg, sf, fd], 3);
  let a0 = get(theme ? "highlight" : "accent");
  if (contrast(a0, pg) < 1.5) a0 = lift(a0, pg, 3);
  const ac = liftAll(a0, [pg, sf], 4.5);
  const ea = okAll(ac, grounds, 4.5) ? ac : okAll(liftAll(ac, grounds, 4.5), grounds, 4.5) ? liftAll(ac, grounds, 4.5) : tx;
  const o0 = get("onAccent");
  const oa = !theme && !same && contrast(o0, ac) >= 4.5 ? o0 : lift(best(ac, [pg, tx]), ac, 4.5);
  let sw = mixRgb(tx, ac, 0.16);
  if (contrast(oa, sw) < 4.5) sw = mixRgb(pg, ac, 0.16);
  if (contrast(oa, sw) < 4.5) sw = ac;
  const p0 = get("lamp");
  const derivedLamp = light ? ac : mixRgb(WHITE, ac, 0.35);
  let lp = !theme && !same && contrast(p0, pg) >= 3 ? p0 : derivedLamp;
  if (contrast(lp, pg) < 3) lp = lift(lp, pg, 3);
  const mw = contrast(pg, lp) >= 3 ? pg : best(lp, [pg, tx]);
  const h0 = get("lampHalo");
  const lh = !theme && !same && within(h0, pg, 1.15, 3) && contrast(h0, lp) >= 1.5 ? h0 : mixRgb(lp, pg, 0.3);
  const d0 = get("lampDim");
  const ld = !theme && !same && within(d0, lp, 1.25, 3.2) && contrast(d0, pg) >= 1.6 ? d0 : mixRgb(lp, pg, 0.65);
  const n0 = get("moon");
  const mo = !theme && !same && contrast(n0, pg) >= 3 ? n0 : light ? ac : tx;
  const x0 = rgbOf(style.danger);
  const custom = x0 && lower(style.danger) !== DEF.danger && lower(style.danger) !== lower(style.highlight) && lower(style.danger) !== lower(style.accent);
  const dg = liftAll(custom ? x0 : light ? rgbOf("#b3261e") : theme || same ? rgbOf("#ff8a73") : get("danger"), [pg, sf, fd], 4.5);
  const out = { pg, sf, fd, ff, tx, mu, ln, l2, ac, ea, oa, sw, lp, mw, lh, ld, mo, dg };
  const plan = { scheme: light ? "light" : "dark" };
  for (const [key, value] of Object.entries(out)) plan[key] = hexOf(value);
  return plan;
}
const MOON_PATH = "M13.2 2.4A9 9 0 1 0 19.8 15.2A7.6 7.6 0 0 1 13.2 2.4Z";
const MOON_SVG = `<svg viewBox="0 0 22 22" aria-hidden="true" focusable="false"><path d="${MOON_PATH}"/></svg>`;
const ICON = `<svg class="mic" viewBox="0 0 22 22" aria-hidden="true" focusable="false"><path d="${MOON_PATH}" fill="currentColor"/></svg>`;
const CHEV = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const DOOR_SVG = '<svg class="door" viewBox="0 0 30 56" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><path pathLength="1" d="M2 56V16A13 13 0 0 1 28 16V56"/></svg>';
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const V = (s) => `.chapter[data-view="${s}"]`;
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--ground);border-left-color:var(--surface);border-right-color:var(--field);border-bottom-color:var(--field-focus)}
.wrap{position:relative;max-inline-size:1180px;margin:0 auto;border:0 solid var(--ink);border-left-color:var(--muted);border-right-color:var(--line);border-bottom-color:var(--line2)}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none;font-size:1px;line-height:1px}
.snap,.snap *,.snap *::before,.snap *::after{transition:none!important}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
.sr{position:absolute;left:-9999px;top:auto;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}


.head{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);align-items:end;column-gap:48px;margin-bottom:calc(56px * var(--k-d));
  border:0 solid var(--lamp);border-left-color:var(--lamp-halo);border-right-color:var(--lamp-dim);border-bottom-color:var(--moon)}
.hl,.hr{min-inline-size:0}
.eyebrow{margin:0 0 14px;font:500 12px/1.3 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:15ch;font:400 clamp(36px,3.6cqi,56px)/1.06 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.heading .w{display:inline-block}
.intro{margin:0;max-inline-size:44ch;font:400 17px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.nights{position:relative;-webkit-user-select:none;user-select:none;
  border:0 solid var(--accent);border-left-color:var(--on-accent);border-right-color:var(--danger);border-bottom-color:var(--base)}
.ntop{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 24px;min-block-size:40px}
.rng{min-inline-size:0;font:500 15px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cntw{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:8px 14px;min-inline-size:0;margin-left:auto}
.cnt{position:relative;display:inline-grid;overflow:hidden;min-inline-size:0;padding:2px 0;font:400 clamp(24px,2.2cqi,32px)/1.2 ${DISPLAY};color:var(--k-tx)}
.cnt>span{grid-area:1/1;overflow-wrap:anywhere}
.tag{display:inline-flex;align-items:center;block-size:24px;padding:0 10px;box-sizing:border-box;border:1px solid var(--k-ea);border-radius:999px;
  font:500 12px/1 ${BODY};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);white-space:nowrap;max-inline-size:100%;overflow:hidden}
.roof{position:relative;block-size:76px;margin-top:10px}
.house{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;overflow:visible}
.house path,.house rect{fill:none;stroke:var(--k-l2);stroke-width:1.5;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}
.house rect{fill:var(--k-lh)}
.moon{position:absolute;left:var(--mx,58px);top:26px;inline-size:22px;block-size:22px}
.my,.mz{display:block;inline-size:22px;block-size:22px}
.moon svg{display:block;inline-size:22px;block-size:22px;fill:var(--k-mo)}
.row{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));column-gap:16px;margin-top:12px}
.wc{position:relative;min-inline-size:0}
.win{position:relative;box-sizing:border-box;aspect-ratio:1/1.15;border:1.5px solid var(--k-l2);border-radius:3px;background-color:var(--k-pg);
  transition:background-color .12s ease var(--dl,0ms),border-color .12s ease var(--dl,0ms),box-shadow .12s ease var(--dl,0ms)}
.win::before,.win::after{content:"";position:absolute;background-color:var(--k-l2);transition:background-color .12s ease var(--dl,0ms)}
.win::before{left:50%;top:0;bottom:0;inline-size:1px;margin-left:-.5px}
.win::after{top:50%;left:0;right:0;block-size:1px;margin-top:-.5px}
.win[data-k="lit"]{background-color:var(--k-lp);border-color:var(--k-lp);box-shadow:0 0 0 4px var(--k-lh)}
.win[data-k="lit"]::before,.win[data-k="lit"]::after{background-color:var(--k-mw)}
.win[data-k="half"]{border-color:var(--k-lp);transition-duration:.16s}
.win[data-k="half"]::before,.win[data-k="half"]::after{background-color:var(--k-lp);transition-duration:.16s}
.win[data-k="door"],.win[data-k="more"]{border-color:transparent;background-color:transparent}
.win[data-k="door"]::before,.win[data-k="door"]::after,.win[data-k="more"]::before,.win[data-k="more"]::after{display:none}
.door{position:absolute;left:18%;right:18%;top:8%;bottom:0;inline-size:64%;block-size:92%;display:none;overflow:visible}
.door path{fill:none;stroke:var(--k-l2);stroke-width:1.5;stroke-dasharray:1;stroke-dashoffset:0}
.knob{position:absolute;right:30%;top:60%;inline-size:4px;block-size:4px;border-radius:50%;background-color:var(--k-ld);display:none}
.win[data-k="door"] .door,.win[data-k="door"] .knob{display:block}
.more{position:absolute;inset:0;display:none;align-items:center;justify-content:center;font:400 20px/1 ${DISPLAY};color:var(--k-tx)}
.win[data-k="more"] .more{display:flex}
.wl{display:flex;justify-content:center;margin-top:8px;min-block-size:16px;font:500 12px/16px ${BODY};color:var(--k-mu);white-space:nowrap}
.wc.first .wl{justify-content:flex-start}
.wc.last .wl{justify-content:flex-end}
.wl.on{color:var(--k-tx)}
.wl.out,.wl.in{color:var(--k-ea)}
.kerb{block-size:1px;margin-top:22px;background:var(--k-ln)}
.chapter:not(.still):not(.lite)${V("sending").slice(8)} .win[data-k="lit"]{animation:ln-blink 1.4s step-end infinite;animation-delay:calc(var(--i) * 90ms)}
@keyframes ln-blink{0%{background-color:var(--k-ld)}12.857%{background-color:var(--k-lp)}100%{background-color:var(--k-lp)}}


.panel{position:relative;box-sizing:border-box;margin-top:40px;padding:clamp(28px,3.2cqi,48px);background:var(--k-sf);border-radius:calc(var(--k-r) * 2);
  border:0 solid var(--text);border-left-color:var(--subtle);border-right-color:var(--rule);border-bottom-color:var(--highlight)}
.fm{position:relative;margin:0;display:block}
.fm[hidden]{display:none!important}
.stay{position:relative;margin:0;padding:0;border:0;min-inline-size:0}
.bar{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,.7fr);min-block-size:84px;box-sizing:border-box;
  border:1px solid var(--k-l2);border-radius:calc(var(--k-r) * 1.5);background-color:var(--k-fd);overflow:hidden}
.bc{position:relative;min-inline-size:0;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;padding:12px 18px;transition:background-color .16s ease}
.bc+.bc{border-left:1px solid var(--k-l2)}
.bc[data-name="checkin"]{padding-right:26px}
.bc[data-name="checkout"]{padding-left:30px}
.bc:focus-within{background-color:var(--k-ff)}
.bl,.fl{display:block;font:500 11px/1.3 ${BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere;transition:color .16s ease}
.fl{margin-bottom:8px}
.req{margin-left:3px;color:var(--k-ea)}
.bw{position:relative;min-inline-size:0}
.bi{display:block;box-sizing:border-box;inline-size:100%;block-size:40px;margin:2px 0 0;padding:0;border:0;border-radius:2px;background:transparent;box-shadow:none;
  font:400 24px/1.2 ${DISPLAY};color:var(--k-tx);caret-color:var(--k-ac);accent-color:var(--k-ac);min-inline-size:0;transition:color .2s ease}
.bi::-webkit-datetime-edit{padding:0}
.bi::-webkit-calendar-picker-indicator{cursor:pointer}
.num{text-align:center;padding:0 40px;-moz-appearance:textfield;appearance:textfield}
.num::-webkit-inner-spin-button,.num::-webkit-outer-spin-button{-webkit-appearance:none;appearance:none;margin:0}
.pm{position:absolute;top:50%;display:block;-webkit-user-select:none;user-select:none;inline-size:30px;block-size:30px;margin:-15px 0 0;border-radius:50%;
  box-shadow:inset 0 0 0 1px var(--k-l2);color:var(--k-mu);font:400 20px/30px ${BODY};text-align:center;cursor:pointer;transition:background-color .16s ease,color .16s ease}
.pm.dn{left:0}.pm.up{right:0}
.pm.lim{color:var(--k-l2);cursor:default}
.stamp{position:absolute;left:calc(100% / 2.7);top:50%;inline-size:28px;block-size:28px;margin:-14px 0 0 -14px;box-sizing:border-box;border:1px solid var(--k-l2);border-radius:50%;
  background:var(--k-sf);display:grid;place-items:center;overflow:hidden;font:400 15px/1 ${DISPLAY};color:var(--k-tx);pointer-events:none;z-index:1}
.stamp>span{grid-area:1/1;white-space:nowrap}
.bh{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,.7fr);margin-top:8px}
.bh>p{margin:0;padding:0 18px;min-inline-size:0;font:400 13px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.bh>p:nth-child(2){padding-left:30px}
.cg{display:grid;grid-template-columns:var(--cols);gap:calc(20px * var(--k-d)) 20px;margin-top:calc(32px * var(--k-d))}
.cg+.cg{margin-top:calc(20px * var(--k-d))}
.c{position:relative;min-inline-size:0;display:flex;flex-direction:column}
.c.wide{grid-column:1 / -1}
.cw{position:relative;min-inline-size:0}
.ctl{display:block;box-sizing:border-box;inline-size:100%;block-size:48px;margin:0;padding:0 14px;border:1px solid var(--k-l2);border-radius:var(--k-r);background-color:var(--k-fd);box-shadow:none;
  font:400 17px/1.3 ${BODY};color:var(--k-tx);caret-color:var(--k-ac);accent-color:var(--k-ac);min-inline-size:0;text-overflow:ellipsis;transition:border-color .16s ease,color .2s ease}
.root .ctl:focus{outline:none;border-color:var(--k-ac)}
.root .ctl:focus-visible,.root .bi:focus-visible{outline:2px solid var(--k-ac);outline-offset:2px}
.root .bi:focus{outline-color:var(--k-ac)}
.ctl::placeholder,.bi::placeholder{color:var(--k-mu);opacity:1}
.ctl:-webkit-autofill,.bi:-webkit-autofill{-webkit-box-shadow:0 0 0 40px var(--k-fd) inset;box-shadow:0 0 0 40px var(--k-fd) inset;-webkit-text-fill-color:var(--k-tx)}
.sel{-webkit-appearance:none;appearance:none;padding-right:36px;cursor:pointer;white-space:nowrap;overflow:hidden}
.sel.ph{color:var(--k-mu)}
.sel option{color:var(--k-tx);background-color:var(--k-fd)}
.chev{position:absolute;right:14px;top:50%;inline-size:12px;block-size:12px;margin-top:-6px;color:var(--k-mu);pointer-events:none;transition:transform .2s ${RISE_EASE}}
.c:focus-within .chev{transform:rotate(180deg)}
.ta{block-size:auto;min-block-size:calc(3lh + 24px);max-block-size:calc(8lh + 24px);padding:12px 14px;line-height:1.6;resize:none;overflow-y:auto;text-overflow:clip}
@supports (field-sizing:content){.ta{field-sizing:content}}
.ue{position:absolute;inset:0;box-sizing:border-box;border:2px solid var(--k-dg);border-radius:var(--k-r);pointer-events:none;clip-path:inset(0 100% 0 0);transition:clip-path .16s ease}
.bc>.ue{border-radius:0}
.bad>.ue,.bad>.cw>.ue{clip-path:inset(0);transition-duration:.24s}
.bad .bl,.bad .fl{color:var(--k-dg)}
${V("sending")} .bi,${V("sending")} .ctl{color:var(--k-mu)}


.subm{display:flex;flex-direction:row-reverse;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px 28px;margin-top:calc(28px * var(--k-d))}
.send{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;block-size:54px;padding:0 30px;margin:0;border:0;border-radius:999px;flex:none;
  background:var(--k-ac);color:var(--k-oa);font:500 15px/1.2 ${BODY};cursor:pointer;overflow:hidden;white-space:nowrap;max-inline-size:100%;transition:transform .12s ease}
.send:active{transform:scale(.98)}
.send:disabled{cursor:progress}
.sweep{position:absolute;inset:0;background:var(--k-sw);clip-path:inset(0 100% 0 0);transition:clip-path .22s ${LINE_EASE};pointer-events:none}
.bwin{position:relative;display:inline-grid;overflow:hidden;padding:2px 0;min-inline-size:0}
.lab,.lab-old{grid-area:1/1;display:block;overflow:hidden;text-overflow:ellipsis}
.bic{position:relative;display:inline-flex;flex:none;inline-size:16px;block-size:16px}
.mic{inline-size:16px;block-size:16px;transition:transform .22s ${RISE_EASE}}
.chapter:not(.still)${V("sending").slice(8)} .mic{animation:ln-spin 2.4s linear infinite}
@keyframes ln-spin{to{transform:rotate(360deg)}}
@media (hover:hover){
  .chapter:not(.lite) .send:not(:disabled):hover .sweep{clip-path:inset(0)}
  .send:not(:disabled):hover .mic{transform:rotate(20deg)}
  .pm:not(.lim):hover{background-color:var(--k-ln)}
  a.big:hover{background-size:100% 2px,100% 2px}
}
.root a:focus-visible,.root .send:focus-visible{outline:2px solid var(--k-ac);outline-offset:2px}
.sl{flex:1 1 280px;min-inline-size:0}
.rnote{margin:0 0 4px;min-inline-size:0;font:400 13px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.stx{position:relative;margin:0;padding-left:22px;min-block-size:1.45em;font:500 15px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.stx::before,.stx::after{content:"";position:absolute;display:none;box-sizing:border-box}
.stx::before{left:0;top:calc(.725em - 8px);inline-size:16px;block-size:16px;border-radius:50%;font:700 11px/13px ${BODY};text-align:center;color:var(--k-dg)}
.stx:empty::before,.stx:empty::after{display:none!important}
${V("sent")} .stx::before{display:block;background:var(--k-ac)}
${V("sent")} .stx::after{display:block;left:5px;top:calc(.725em - 4px);inline-size:7px;block-size:4px;border-left:2px solid var(--k-oa);border-bottom:2px solid var(--k-oa);transform:rotate(-45deg)}
${V("failed")} .stx{color:var(--k-dg)}
${V("failed")} .stx::before{display:block;content:"!";border:1.5px solid var(--k-dg);color:var(--k-dg)}
${V("preview")} .stx::before{display:block;content:"i";border:1.5px dashed var(--k-mu);color:var(--k-mu);font-family:${DISPLAY};font-style:italic}


.dlv{display:block}
.dlead{margin:0;max-inline-size:34ch;font:400 clamp(24px,2.4cqi,32px)/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.dlinks{display:grid;justify-items:start;gap:10px;margin-top:22px}
.big{display:inline-block;max-inline-size:100%;font:400 clamp(22px,2cqi,28px)/1.3 ${DISPLAY};color:var(--k-tx);text-decoration:none;overflow-wrap:anywhere;padding-bottom:2px;
  background:linear-gradient(var(--k-tx),var(--k-tx)) 0 100%/0% 2px no-repeat;transition:background-size .2s ${LINE_EASE}}
.big.mail{color:var(--k-ea);background:linear-gradient(var(--k-ac),var(--k-ac)) 0 100%/0% 2px no-repeat,linear-gradient(var(--k-ea),var(--k-ea)) 0 100%/100% 2px no-repeat}
.dnote{margin:20px 0 0;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.narrow.chapter{padding-inline:16px}
.narrow .head{grid-template-columns:minmax(0,1fr);row-gap:16px}
.narrow .heading{font-size:32px}
.narrow .intro{font-size:16px}
.narrow .ntop{flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:2px}
.narrow .cntw{margin-left:0;justify-content:flex-start}
.narrow .cnt{font-size:24px}
.narrow .row{column-gap:10px}
.narrow .panel{padding:18px}
.narrow .bar{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.narrow .bc{padding:12px 10px;min-block-size:82px}
.narrow .bc[data-name="checkin"]{padding-right:18px}
.narrow .bc[data-name="checkout"]{padding-left:20px}
.narrow .bc.g{grid-column:1 / -1;border-left:0;border-top:1px solid var(--k-l2)}
.narrow .bi{font-size:18px}
.narrow .stamp{left:50%;top:41px}
.narrow .bh{grid-template-columns:minmax(0,1fr) minmax(0,1fr);row-gap:4px}
.narrow .bh>p{padding:0 12px}
.narrow .bh>.g{grid-column:1 / -1}
.narrow .cg{grid-template-columns:minmax(0,1fr)}
.narrow .pm{inline-size:36px;block-size:36px;margin-top:-18px;line-height:36px}
.narrow .num{padding:0 46px}
.narrow .subm{flex-direction:column;align-items:stretch}
.narrow .send{inline-size:100%}
.narrow .sl{flex:none}
.narrow .big,.narrow .dlead{font-size:22px}


.pending .rz{clip-path:inset(0 0 100% 0)}
.nights.pending .ntop{clip-path:inset(0 0 100% 0)}
.chapter:not(.lite) .nights.pending .house path,.chapter:not(.lite) .nights.pending .house rect{stroke-dashoffset:1}
.chapter:not(.lite) .nights.pending .win{clip-path:inset(0 100% 0 0)}
.nights.pending .mz{clip-path:inset(0 0 100% 0)}
.panel.pending{clip-path:inset(0 0 100% 0)}
`;
const filledText = (value) => String(value ?? "").trim().length > 0;
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const SVGNS = "http://www.w3.org/2000/svg";
const utcOf = (v) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v ?? "").trim());
  if (!m) return null;
  const t = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const d = new Date(t);
  return d.getUTCDate() === Number(m[3]) && d.getUTCMonth() === Number(m[2]) - 1 ? t : null;
};
const guestsOf = (v) => {
  const s = String(v ?? "").trim();
  if (!/^\d{1,3}$/.test(s)) return 0;
  const n = Number(s);
  return n >= 1 ? n : 0;
};
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 16);
  const showPhone = motion.showPhone !== false, askRoom = motion.askRoom === true;
  const hostW = host.getBoundingClientRect().width || window.innerWidth;
  const narrow = hostW < 720;
  const W = narrow ? 7 : 14;
  const formApi = ctx.form && typeof ctx.form.attach === "function" ? ctx.form : null;
  const realDownload = formApi?.mode === "download";
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `ln${++uid}`;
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
  const fmtCache = /* @__PURE__ */ new Map();
  const intl = (opts) => {
    const key = JSON.stringify(opts);
    if (!fmtCache.has(key)) {
      let f = null;
      try {
        f = new Intl.DateTimeFormat(en ? "en-GB" : lang, { ...opts, timeZone: "UTC" });
      } catch {
        f = null;
      }
      fmtCache.set(key, f);
    }
    return fmtCache.get(key);
  };
  const partsOf = (t, opts) => {
    const f = intl(opts);
    if (!f) return {};
    return Object.fromEntries(f.formatToParts(new Date(t)).map((p) => [p.type, p.value]));
  };
  const longDay = (t) => {
    if (en) {
      const p = partsOf(t, { weekday: "short", day: "numeric", month: "short" });
      return `${p.weekday} ${p.day} ${p.month}`;
    }
    return intl({ weekday: "short", day: "numeric", month: "short" })?.format(new Date(t)) || "";
  };
  const shortDay = (t) => {
    if (en) {
      const p = partsOf(t, { weekday: "short", day: "numeric" });
      return narrow ? p.day : `${p.weekday} ${p.day}`;
    }
    return intl(narrow ? { day: "numeric" } : { weekday: "short", day: "numeric" })?.format(new Date(t)) || "";
  };
  const chapter = make("section", "chapter");
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite]]) chapter.classList.toggle(cls, on);
  chapter.dataset.palette = palette;
  chapter.dataset.view = "idle";
  const vars = { "--k-r": `${radius}px`, "--k-d": String(density) };
  for (const [key, value] of Object.entries(plan)) if (key !== "scheme") vars[`--k-${key}`] = value;
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  chapter.style.colorScheme = plan.scheme;
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const hl = make("div", "hl"), hr = make("div", "hr");
  const headRisers = [];
  if (filled("eyebrow")) {
    const e = rz(ctx.text("p", "eyebrow", "eyebrow"));
    hl.append(e);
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
  hl.append(heading);
  let introEl = null;
  if (filled("intro")) {
    introEl = rz(ctx.text("p", "intro", "intro"));
    hr.append(introEl);
  }
  head.append(hl, hr);
  wrap.append(head);
  const nights = hide(make("div", "nights"));
  nights.dataset.actBlock = "nights";
  const ntop = make("div", "ntop");
  const rng = make("p", "rng");
  rng.style.margin = "0";
  const cntw = make("div", "cntw");
  const cnt = make("span", "cnt");
  cntw.append(cnt);
  ntop.append(rng, cntw);
  const roof = make("div", "roof");
  const house = document.createElementNS(SVGNS, "svg");
  house.setAttribute("class", "house");
  house.setAttribute("focusable", "false");
  const ridge = document.createElementNS(SVGNS, "path"), chimney = document.createElementNS(SVGNS, "rect");
  for (const p of [ridge, chimney]) {
    p.setAttribute("pathLength", "1");
    house.append(p);
  }
  const moonEl = make("div", "moon"), moonX = moonEl, moonY = make("span", "my"), moonZ = make("span", "mz");
  moonZ.innerHTML = MOON_SVG;
  moonY.append(moonZ);
  moonEl.append(moonY);
  const restX = narrow ? 34 : 58;
  moonEl.style.setProperty("--mx", `${restX}px`);
  roof.append(house, moonEl);
  const row = make("div", "row");
  row.style.setProperty("--n", String(W));
  const wins = [];
  for (let i = 0; i < W; i++) {
    const wc = make("div", "wc");
    if (i === 0) wc.classList.add("first");
    if (i === W - 1) wc.classList.add("last");
    const win = make("div", "win");
    win.dataset.k = "off";
    win.style.setProperty("--i", String(i));
    win.insertAdjacentHTML("beforeend", DOOR_SVG);
    const knob = make("span", "knob"), more = make("span", "more");
    win.append(knob, more);
    const wl = make("span", "wl");
    wc.append(win, wl);
    row.append(wc);
    wins.push({ wc, win, wl, more, door: win.querySelector(".door path") });
  }
  nights.append(ntop, roof, row, make("div", "kerb"));
  wrap.append(nights);
  const panel = make("div", "panel");
  panel.dataset.actBlock = "details";
  const fm = make("form", "fm");
  fm.setAttribute("aria-labelledby", heading.id);
  const ctrls = [];
  const drawn = [];
  let ta = null;
  const reqStar = () => hide(make("span", "req", "*"));
  const stay = make("fieldset", "stay");
  const legend = make("legend", "sr", val("heading"));
  stay.append(legend);
  const bar = make("div", "bar");
  const hints = make("div", "bh");
  function barCell(name, type) {
    const c = make("div", `bc ${name === "guests" ? "g" : ""}`.trim());
    c.dataset.name = name;
    const cid = `${id}-${name}`;
    const lab2 = make("label", "bl");
    lab2.htmlFor = cid;
    lab2.append(ctx.text("span", "", `form.labels.${name}`), reqStar());
    const bw = make("div", "bw");
    const el = make("input", "bi");
    el.type = type;
    el.id = cid;
    el.name = name;
    el.required = true;
    let dn = null, up = null;
    if (type === "number") {
      el.classList.add("num");
      el.min = String(G_MIN);
      el.max = String(G_MAX);
      el.step = "1";
      el.inputMode = "numeric";
      dn = hide(make("span", "pm dn", "−"));
      up = hide(make("span", "pm up", "+"));
    }
    bw.append(el);
    if (dn) bw.append(dn, up);
    c.append(lab2, bw, hide(make("span", "ue")));
    bar.append(c);
    const hp = make("p", name === "guests" ? "g" : "");
    if (filled(`form.hints.${name}`)) {
      hp.textContent = val(`form.hints.${name}`);
      ctx.mark(hp, `form.hints.${name}`);
      hp.id = `${id}-${name}-h`;
      el.setAttribute("aria-describedby", hp.id);
    }
    hints.append(hp);
    ctrls.push({ name, type, c, el, dn, up });
    return c;
  }
  barCell("checkin", "date");
  barCell("checkout", "date");
  barCell("guests", "number");
  const stamp = hide(make("span", "stamp"));
  const stampIn = make("span", "", "→");
  stamp.append(stampIn);
  bar.append(stamp);
  stay.append(bar);
  if ([...hints.children].some((p) => p.textContent)) stay.append(hints);
  drawn.push(bar);
  function cell(d) {
    const c = make("div", d.wide ? "c wide" : "c");
    c.dataset.name = d.name;
    const cid = `${id}-${d.name}`;
    const lab2 = make("label", "fl");
    lab2.htmlFor = cid;
    lab2.append(ctx.text("span", "", `form.labels.${d.name}`));
    if (d.req) lab2.append(reqStar());
    const cw = make("div", "cw");
    let el;
    if (d.type === "textarea") {
      el = make("textarea", "ctl ta");
      el.rows = 3;
      ta = el;
    } else if (d.type === "select") {
      el = make("select", "ctl sel ph");
      const option = (textValue, value) => {
        const o = make("option");
        o.label = textValue;
        o.value = value;
        return o;
      };
      el.append(option(val("form.roomHint").trim() || "—", ""));
      for (const k of roomKeys) {
        const t = val(`form.rooms.${k}`).trim();
        el.append(option(t, t));
      }
    } else {
      el = make("input", "ctl");
      el.type = d.type;
    }
    el.id = cid;
    el.name = d.name;
    if (d.req) el.required = true;
    if (d.max) el.maxLength = d.max;
    if (d.auto) el.autocomplete = d.auto;
    if (["text", "email", "textarea"].includes(d.type) && filled(`form.hints.${d.name}`)) el.placeholder = val(`form.hints.${d.name}`);
    cw.append(el);
    if (d.type === "select") cw.insertAdjacentHTML("beforeend", CHEV);
    cw.append(hide(make("span", "ue")));
    c.append(lab2, cw);
    drawn.push(cw);
    ctrls.push({ ...d, c, el });
    return c;
  }
  const roomKeys = [0, 1, 2, 3, 4, 5].filter((k) => filled(`form.rooms.${k}`));
  const roomOn = askRoom && roomKeys.length > 0;
  const who = make("div", "cg");
  who.style.setProperty("--cols", showPhone ? "minmax(0,1fr) minmax(0,1.2fr) minmax(0,1fr)" : "minmax(0,1fr) minmax(0,1fr)");
  who.append(cell({ name: "name", type: "text", req: true, max: 100, auto: "name" }), cell({ name: "email", type: "email", req: true, max: 254, auto: "email" }));
  if (showPhone) who.append(cell({ name: "phone", type: "tel", req: false, max: 40, auto: "tel" }));
  const more2 = make("div", "cg");
  more2.style.setProperty("--cols", roomOn ? "minmax(0,1fr) minmax(0,2fr)" : "minmax(0,1fr)");
  if (roomOn) more2.append(cell({ name: "room", type: "select", req: false }));
  more2.append(cell({ name: "message", type: "textarea", req: false, max: 2e3 }));
  const subm = make("div", "subm");
  const btn = make("button", "send");
  btn.type = "submit";
  const sweep = hide(make("span", "sweep"));
  const bic = hide(make("span", "bic"));
  bic.innerHTML = ICON;
  const bwin = make("span", "bwin");
  const lab = make("span", "lab");
  bwin.append(lab);
  btn.append(sweep, bwin, bic);
  const sl = make("div", "sl");
  if (filled("form.requiredNote")) sl.append(ctx.text("p", "rnote", "form.requiredNote"));
  const stx = make("p", "stx");
  stx.dataset.formStatus = "";
  stx.setAttribute("role", "status");
  stx.setAttribute("aria-live", "polite");
  sl.append(stx);
  subm.append(btn, sl);
  fm.append(stay, who, more2, subm);
  fm.style.colorScheme = plan.scheme;
  panel.append(fm);
  wrap.append(panel);
  let dlv = null, dlOn = false, hidByLook = false;
  const telOf = () => {
    const digits = val("download.phone").replace(/[^\d+]/g, "");
    return digits ? `tel:${digits}` : "";
  };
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
    if (filled("download.email")) links.append(bigLink("download.email", "download.emailLink", mailOf(), "big mail"));
    if (filled("download.phone")) links.append(bigLink("download.phone", "download.phoneLink", telOf(), "big tel"));
    if (links.firstChild) box.append(links);
    if (filled("download.note")) box.append(ctx.text("p", "dnote", "download.note"));
    return box;
  };
  function setDownload(on) {
    if (on === dlOn) return;
    dlOn = on;
    chapter.classList.toggle("dl", on);
    if (on) root.dataset.mode = "download";
    else delete root.dataset.mode;
    if (on) {
      dlv = dlv || buildDl();
      panel.append(dlv);
    } else dlv?.remove();
    paintAll(EMPTY_SRC(), false);
    syncTpl();
  }
  const tplBox = hide(make("div", "tpl"));
  chapter.append(tplBox);
  const tplSpans = /* @__PURE__ */ new Map();
  const DYN = [
    "form.submit",
    "form.sending",
    "form.sent",
    "form.failed",
    "form.demoNote",
    "download.lead",
    "download.email",
    "download.phone",
    "download.note",
    "strip.empty",
    "strip.nightOne",
    "strip.nightMany",
    "strip.guestOne",
    "strip.guestMany",
    "strip.inLabel",
    "strip.outLabel",
    "strip.sentTag"
  ];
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
  const busy = () => running.size > 0;
  const startLoop = () => {
    lastFrame = performance.now();
    if (stopLoop) return;
    stopLoop = scope.loop(() => {
      lastFrame = performance.now();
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
  function drawRoof() {
    const w = Math.round(row.clientWidth || nights.clientWidth);
    if (!w) return;
    const B = 75, gw = narrow ? 36 : 72, gh = narrow ? 10.5 : 21, cw = narrow ? 10 : 14, ch = narrow ? 16 : 22, cx = w - (narrow ? 40 : 64);
    house.setAttribute("viewBox", `0 0 ${w} 76`);
    ridge.setAttribute("d", `M0.75 ${B} L${gw / 2} ${B - gh} L${gw} ${B} L${w} ${B}`);
    for (const [a, v] of [["x", cx], ["y", B - ch], ["width", cw], ["height", ch]]) chimney.setAttribute(a, String(v));
  }
  const ctrlNamed = (name) => ctrls.find((c) => c.name === name) || null;
  const valueOf = (name) => String(ctrlNamed(name)?.el.value ?? "").trim();
  const EMPTY_SRC = () => ({ checkin: "", checkout: "", guests: "" });
  const readControls = () => ({ checkin: valueOf("checkin"), checkout: valueOf("checkout"), guests: valueOf("guests") });
  function layoutOf(src) {
    const a = dlOn ? null : utcOf(src.checkin), b = utcOf(src.checkout);
    if (a === null) return { kind: "none", n: 0, g: 0 };
    const n = b === null ? 0 : Math.round((b - a) / DAY);
    const g = guestsOf(src.guests);
    if (n < 1) return { kind: "in", a, n: 0, g };
    return { kind: "stay", a, b, n, g };
  }
  function plainOf(L) {
    const kinds = Array(W).fill("off"), labels = Array(W).fill(null);
    let lit = 0, more = 0;
    if (L.kind === "in") {
      kinds[0] = "half";
      labels[0] = ["in", L.a];
    } else if (L.kind === "stay") {
      if (L.n <= W - 1) lit = L.n;
      else {
        lit = W - 2;
        more = L.n - lit;
        kinds[W - 2] = "more";
      }
      for (let i = 0; i < lit; i++) {
        kinds[i] = "lit";
        labels[i] = ["on", L.a + i * DAY];
      }
      const door = more ? W - 1 : lit;
      kinds[door] = "door";
      labels[door] = ["out", L.b];
    }
    return { kinds, labels, lit, more };
  }
  const word = (n, one, many) => n === 1 ? one : many;
  function countNode(L) {
    const box = make("span");
    if (L.kind !== "stay") return box;
    const piece = (n, one, many) => {
      const path = word(n, one, many);
      box.append(`${n}`);
      if (filled(path)) {
        box.append(" ");
        box.append(ctx.text("span", "", path));
      }
    };
    piece(L.n, "strip.nightOne", "strip.nightMany");
    if (L.g) {
      box.append(" · ");
      piece(L.g, "strip.guestOne", "strip.guestMany");
    }
    return box;
  }
  const shown = { key: null, lit: 0, kinds: Array(W).fill("off"), count: "", stamp: "→", L: { kind: "none", n: 0, g: 0 } };
  function swapIn(boxEl, next, animated) {
    const old = [...boxEl.children].filter((n) => !n.classList.contains("old"));
    boxEl.append(next);
    for (const o of old) {
      if (animated && !still && o.textContent) {
        o.classList.add("old");
        for (const m of o.querySelectorAll("[data-field]")) {
          m.setAttribute("data-field-copy", m.dataset.field);
          m.removeAttribute("data-field");
        }
        animate(o, [{ transform: "none" }, { transform: "translateY(-110%)" }], SWAP_MS, 0, { fill: "forwards", done: () => o.remove() });
      } else o.remove();
    }
    if (animated && !still && old.some((o) => o.textContent) && next.textContent) animate(next, [{ transform: "translateY(110%)" }, { transform: "none" }], SWAP_MS, 0);
  }
  function paintWindows(L, animated) {
    const P = plainOf(L);
    const anim = animated && !still;
    const from = shown.lit;
    for (let i = 0; i < W; i++) {
      const w = wins[i], k = P.kinds[i], was = shown.kinds[i];
      let dl = 0;
      if (anim) {
        if (P.lit > from && i >= from && i < P.lit) dl = (i - from) * LIT_STEP;
        else if (P.lit < from && i >= P.lit && i < from) dl = (from - 1 - i) * LIT_STEP;
      }
      if (was !== k) {
        w.win.style.setProperty("--dl", `${dl}ms`);
        w.win.dataset.k = k;
        if (k === "door" && anim) animate(w.door, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], DOOR_MS, Math.max(0, P.lit - from) * LIT_STEP + 60, { easing: LINE_EASE });
      }
      w.more.textContent = k === "more" ? `+${P.more}` : "";
      const lb = P.labels[i];
      w.wl.className = `wl${lb ? ` ${lb[0]}` : ""}`;
      w.wl.replaceChildren();
      if (lb) {
        const s = make("span", "", shortDay(lb[1]));
        if (lb[0] === "in" || lb[0] === "out") {
          const path = lb[0] === "in" ? "strip.inLabel" : "strip.outLabel";
          if (filled(path)) {
            s.append(" · ");
            s.append(ctx.text("span", "", path));
          }
        }
        w.wl.append(s);
      }
    }
    if (!anim) {
      nights.classList.add("snap");
      void nights.offsetHeight;
      scope.later(() => nights.classList.remove("snap"), 0);
    }
    shown.kinds = P.kinds;
    shown.lit = P.lit;
  }
  function paintTop(L, animated) {
    rng.replaceChildren();
    if (L.kind === "none") rng.append(ctx.text("span", "", "strip.empty"));
    else rng.textContent = L.kind === "in" ? `${longDay(L.a)} →` : `${longDay(L.a)} → ${longDay(L.b)}`;
    const key = L.kind === "stay" ? `${L.n}|${L.g}` : "";
    if (key !== shown.count) {
      shown.count = key;
      swapIn(cnt, countNode(L), animated);
    }
    const st = L.kind === "stay" ? L.n > 99 ? "99+" : String(L.n) : "→";
    if (st !== shown.stamp) {
      shown.stamp = st;
      swapIn(stamp, make("span", "", st), animated);
    }
  }
  let moonAt = 0, moonUp = false, tag = null;
  const centreOf = (i) => {
    const w = wins[i]?.wc;
    return w ? w.offsetLeft + w.offsetWidth / 2 : restX + 11;
  };
  const targetDx = () => shown.lit > 0 ? centreOf(shown.lit - 1) - 11 - restX : 0;
  function moonTo(dx, mode) {
    const from = moonAt;
    moonAt = dx;
    moonX.style.transform = dx ? `translateX(${dx}px)` : "";
    if (!mode || still || Math.abs(dx - from) < 0.5) return;
    const arc = narrow ? 18 : 28;
    if (mode === "go") {
      animate(moonZ, [{ transform: "translateY(14px)", clipPath: "inset(-4px -4px 14px -4px)" }, { transform: "none", clipPath: "inset(-4px)" }], MOON_UP, 0);
      animate(moonX, [{ transform: `translateX(${from}px)` }, { transform: `translateX(${dx}px)` }], MOON_GO, MOON_UP, { easing: MOON_EASE });
      animate(moonY, [{ transform: "none", easing: "cubic-bezier(.3,.6,.5,1)" }, { transform: `translateY(${-arc}px)`, offset: 0.5, easing: "cubic-bezier(.5,0,.7,.4)" }, { transform: "none" }], MOON_GO, MOON_UP, { easing: "linear" });
      animate(moonZ, [{ transform: "none" }, { transform: "translateY(4px)" }, { transform: "none" }], MOON_SINK, MOON_UP + MOON_GO, { easing: "ease-in-out", fill: "none" });
      if (!lite) {
        const x0 = restX + 11, x1 = x0 + dx;
        for (let i = 0; i < shown.lit; i++) {
          const f = clamp((centreOf(i) - x0) / Math.max(1, x1 - x0), 0, 1);
          animate(wins[i].win, [{ backgroundColor: plan.lp }, { backgroundColor: plan.lh }, { backgroundColor: plan.lp }], BREATH * 2, MOON_UP + MOON_GO * f - BREATH, { easing: "ease-in-out", fill: "none" });
        }
      }
    } else {
      animate(moonX, [{ transform: `translateX(${from}px)` }, { transform: `translateX(${dx}px)` }], BACK_MS, 0, { easing: "cubic-bezier(.4,0,.2,1)" });
      animate(moonY, [{ transform: "none" }, { transform: `translateY(${-arc / 2}px)`, offset: 0.5 }, { transform: "none" }], BACK_MS, 0, { easing: "ease-in-out" });
    }
  }
  function moonSent(on, animated) {
    if (on === moonUp && !on) return;
    if (on) {
      const dx = targetDx();
      const was = moonUp;
      moonUp = true;
      if (!was || Math.abs(dx - moonAt) > 0.5) moonTo(dx, animated && !was ? "go" : null);
      if (!tag && filled("strip.sentTag")) {
        tag = ctx.text("span", "tag", "strip.sentTag");
        cntw.append(tag);
        if (animated && !was) rise(tag, MOON_UP + MOON_GO, "28px", TAG_MS);
      }
    } else {
      moonUp = false;
      moonTo(0, animated ? "back" : null);
      const t = tag;
      tag = null;
      if (t) {
        if (animated && !still) animate(t, [{ clipPath: "inset(-2px)" }, { clipPath: "inset(-2px 100% -2px -2px)" }], TAG_OFF, 0, { fill: "forwards", done: () => {
          t.remove();
          syncTpl();
        } });
        else t.remove();
      }
    }
    syncTpl();
  }
  function flicker() {
    if (lite || shown.lit < 1) return;
    const w = wins[shown.lit - 1].win, on = { backgroundColor: plan.lp, boxShadow: `0 0 0 4px ${plan.lh}` }, off = { backgroundColor: plan.pg, boxShadow: `0 0 0 4px ${plan.pg}` };
    animate(w, [off, { ...off, offset: 0.25 }, { ...on, offset: 0.25 }, { ...on, offset: 0.5 }, { ...off, offset: 0.5 }, { ...off, offset: 0.75 }, { ...on, offset: 0.75 }, on], FLICK * 4, 0, { easing: "linear", fill: "none" });
  }
  function paintAll(src, animated) {
    const L = layoutOf(src);
    shown.L = L;
    paintWindows(L, animated);
    paintTop(L, animated);
    if (moonUp) {
      const dx = targetDx();
      if (Math.abs(dx - moonAt) > 0.5) moonTo(dx, null);
    }
    syncTpl();
  }
  const gCtl = ctrlNamed("guests");
  function limits() {
    const n = Number.parseInt(gCtl.el.value, 10);
    gCtl.dn.classList.toggle("lim", !Number.isFinite(n) || n <= G_MIN);
    gCtl.up.classList.toggle("lim", Number.isFinite(n) && n >= G_MAX);
  }
  for (const [b, dir] of [[gCtl.dn, -1], [gCtl.up, 1]]) {
    scope.listen(b, "pointerdown", (event) => event.preventDefault());
    scope.listen(b, "click", (event) => {
      event.preventDefault();
      const el = gCtl.el, n = Number.parseInt(el.value, 10);
      const next = Number.isFinite(n) ? clamp(n + dir, G_MIN, G_MAX) : dir > 0 ? 2 : 1;
      if (String(next) === el.value || el.disabled) return;
      el.value = String(next);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      try {
        el.focus({ preventScroll: true });
      } catch {
      }
    });
  }
  const autoGrow = !(typeof CSS !== "undefined" && CSS.supports?.("field-sizing", "content"));
  function grow() {
    if (!ta || !autoGrow) return;
    ta.style.height = "auto";
    const lh = parseFloat(getComputedStyle(ta).lineHeight) || 27;
    ta.style.height = `${Math.min(Math.max(ta.scrollHeight + 2, lh * 3 + 26), lh * 8 + 26)}px`;
  }
  function evaluate() {
    for (const c of ctrls) if (c.type === "select") c.el.classList.toggle("ph", !c.el.value);
    limits();
  }
  const sourceNow = () => viewOf() === "sent" || viewOf() === "sending" && !look ? look ? SAMPLE : record : look && lookSrc ? lookSrc : readControls();
  const onEdit = (event) => {
    if (event.target === ta) grow();
    evaluate();
    paintAll(sourceNow(), true);
  };
  scope.listen(fm, "input", onEdit);
  scope.listen(fm, "change", onEdit);
  scope.listen(fm, "reset", () => scope.later(() => {
    if (ta && autoGrow) ta.style.height = "";
    evaluate();
    paintAll(sourceNow(), false);
  }, 0));
  let look = null, lookSrc = null, savedText = "", sampled = false, lastView = null;
  let record = EMPTY_SRC();
  const viewOf = () => look || fm.dataset.formState || "idle";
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
      bwin.append(old);
      animate(old, [{ transform: "none" }, { transform: "translateY(-130%)" }], SWAP_MS, 0, { fill: "forwards", done: () => old.remove() });
      animate(lab, [{ transform: "translateY(130%)" }, { transform: "none" }], SWAP_MS, 0);
    }
    lab.textContent = textNow;
    lab.dataset.key = key;
    btn.removeAttribute("aria-label");
    ctx.mark(lab, path);
  };
  function syncView(animated) {
    const v = viewOf();
    if (v === "download") setDownload(true);
    chapter.dataset.view = v;
    if (v === "sending" && lastView !== "sending" && !look) record = readControls();
    const anim = animated && lastView !== null;
    paintAll(sourceNow(), anim);
    moonSent(v === "sent" && !dlOn && shown.L.kind === "stay", anim);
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
      flicker();
      riseStatus();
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
      stx.textContent = val("form.demoNote").trim();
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
  function fillSample(src = SAMPLE) {
    sampled = true;
    for (const c of ctrls) {
      if (c.type === "select") c.el.selectedIndex = c.el.options.length > 1 ? 1 : 0;
      else if (src[c.name] !== void 0 && src[c.name] !== "") c.el.value = src[c.name];
    }
    grow();
    evaluate();
  }
  function clearLook() {
    if (sampled) {
      sampled = false;
      for (const c of ctrls) {
        if (c.type === "select") c.el.selectedIndex = 0;
        else c.el.value = "";
      }
      if (ta && autoGrow) ta.style.height = "";
    }
    if (hidByLook) {
      hidByLook = false;
      fm.hidden = false;
    }
    if (dlOn && !realDownload && fm.dataset.formState !== "download") setDownload(false);
    if (look) {
      look = null;
      stx.textContent = savedText;
    }
    lookSrc = null;
    markBad(null);
    syncView(false);
    evaluate();
    markStatus();
    syncTpl();
  }
  const EXTRA = { arriving: { checkin: SAMPLE.checkin, checkout: "", guests: "" }, single: { checkin: SAMPLE.checkin, checkout: "2027-06-12", guests: "1" } };
  function applyLook(key) {
    clearLook();
    if (!key || key === "idle") return;
    snap();
    if (key === "filled") {
      fillSample();
      paintAll(readControls(), false);
    } else if (EXTRA[key]) {
      fillSample(EXTRA[key]);
      paintAll(readControls(), false);
    } else if (key === "download") {
      setDownload(true);
      if (!fm.hidden) {
        fm.hidden = true;
        hidByLook = true;
      }
    } else {
      if (key === "failed") fillSample();
      look = key;
      lookSrc = key === "failed" || key === "sending" ? SAMPLE : null;
      savedText = stx.textContent;
      stx.textContent = key === "sent" ? val("form.sent") : key === "failed" ? val("form.failed") : key === "preview" ? val("form.demoNote").trim() : "";
      syncView(false);
      if (key === "failed") markBad(null);
    }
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
    if (introEl) rise(introEl, delay + RISE_STEP);
  }
  function playNights(delay = 0) {
    animate(ntop, [{ transform: "translateY(.6em)", clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(0 0 -4px 0)" }], RISE_MS, delay);
    if (!lite) {
      animate(ridge, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], ROOF_MS, delay, { easing: LINE_EASE });
      animate(chimney, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 200, delay + ROOF_MS - 160, { easing: LINE_EASE });
      wins.forEach((w, i) => animate(w.win, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(-8px -8px -8px -8px)" }], WIN_MS, delay + 120 + i * WIN_STEP, { easing: LINE_EASE }));
    }
    animate(moonZ, [{ transform: "translateY(14px)", clipPath: "inset(-4px -4px 14px -4px)" }, { transform: "none", clipPath: "inset(-4px)" }], MOON_UP, delay + 260);
  }
  function playPanel(delay = 0) {
    const r = `${radius * 2}px`;
    animate(panel, [{ clipPath: `inset(0 0 100% 0 round ${r})`, transform: "translateY(16px)" }, { clipPath: `inset(0 0 0 0 round ${r})`, transform: "none" }], PANEL_MS, delay, { easing: LINE_EASE });
    if (!lite) drawn.forEach((el, i) => animate(el, [{ clipPath: "inset(-4px 100% -4px -4px)" }, { clipPath: "inset(-4px -4px -4px -4px)" }], CELL_MS, delay + 200 + i * CELL_STEP, { easing: LINE_EASE }));
  }
  const entries = [{ key: "head", el: head, play: playHead }, { key: "nights", el: nights, play: playNights }, { key: "panel", el: panel, play: playPanel }];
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
    grow();
    drawRoof();
    if (moonUp) moonTo(targetDx(), null);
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
  drawRoof();
  setLabel("submit", false);
  paintAll(EMPTY_SRC(), false);
  if (realDownload) setDownload(true);
  for (const path of [.../* @__PURE__ */ new Set([...ctx.textPaths || [], ...DYN])]) {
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
    if (key === "head") y = docTop(head) - 0.25 * vh;
    else if (key === "nights" || key === "filled" || key === "sent") {
      const top = docTop(nights), h = nights.offsetHeight;
      y = key === "nights" ? top + h / 2 - 0.5 * vh : top - (narrow ? 0.1 : 0.06) * vh;
    } else {
      const top = docTop(panel), h = panel.offsetHeight;
      y = h <= vh * 0.92 ? top + h / 2 - 0.5 * vh : top - 0.04 * vh;
      if (!dlOn && key === "failed") y = Math.max(y, docTop(subm) + subm.offsetHeight - 0.85 * vh);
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
  const reveal = (path) => {
    const key = String(path || "");
    settleAll();
    const map = {
      "form.sent": "sent",
      "strip.sentTag": "sent",
      "form.failed": "failed",
      "form.sending": "sending",
      "form.demoNote": "preview",
      "strip.inLabel": "arriving",
      "strip.nightOne": "single",
      "strip.guestOne": "single",
      "strip.nightMany": "filled",
      "strip.guestMany": "filled",
      "strip.outLabel": "filled"
    };
    const lk = map[key] || (/^download\./.test(key) ? "download" : null);
    applyLook(lk);
    finishAll();
    let y;
    if (/^strip\./.test(key)) y = posFor("nights");
    else if (lk === "sent") y = posFor("sent");
    else if (lk) y = posFor(lk === "download" ? "download" : lk === "failed" ? "failed" : "details");
    else if (/^(form|download)\./.test(key)) y = posFor("details");
    else y = posFor("head");
    y = Math.min(maxScroll(), Math.max(0, y));
    window.scrollTo({ top: y, behavior: "instant" });
    prevY = eventY = window.scrollY;
    lastEventAt = performance.now();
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
