import { clamp, outCubic, inOutSine } from "./runtime/ease.js";
const SPANS = [["head", 0, 0.45], ["form", 0.45, 1.1], ["info", 1.1, 1.6]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.8, form: 0.5, info: 0.5 };
const PREVIEW_POINTS = { idle: ["form", 0.5], filled: ["form", 0.55], sent: ["form", 0.6], failed: ["form", 0.6], download: ["info", 0.6] };
const DEMO_NOTE = "Preview — this form does not send.";
const SAMPLE = { name: "Maya Chen", email: "maya.chen@example.com", phone: "(416) 555-0148", message: "I hurt my knee running last month.\nCould I book an assessment next week?" };
const RISE_MS = 360, RISE_STEP = 70;
const SWAP_MS = 200, SHRINK_MS = 280, CHECK_AT = 240, CHECK_MS = 360, HOLD_MS = 1400, SHAKE_MS = 320, STATUS_MS = 240;
const JUMP = 0.3, POLL = 150, STALL = 100;
const CARD_LINE = 0.92;
const CARD_TAIL = 36;
const CARD_TOP = 36;
const ULEN = 64;
const USTAG = 28;
const RAIL_LINE = 0.82;
const RAIL_TAIL = 40;
const RAIL_EXIT = 0.14;
const NODE_BAND = 72;
const SVGNS = "http://www.w3.org/2000/svg";
const RISE_EASE = "cubic-bezier(.2,.7,.2,1)", LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
const DEF = {
  ground: "#23221f",
  surface: "#2b2a26",
  ink: "#f2eee6",
  muted: "#aaa397",
  line: "#46433d",
  line2: "#807a6e",
  accent: "#e0a868",
  danger: "#ff8a73",
  base: "#f6f3ec",
  text: "#1f1d1a",
  subtle: "#5e5950",
  rule: "#dcd6ca",
  highlight: "#a0581f"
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
const lift2 = (colour, a, b, min) => lift(lift(colour, a, min), b, min);
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const within = (a, b, lo, hi) => {
  const c = contrast(a, b);
  return c >= lo && c <= hi;
};
const lower = (v) => String(v ?? "").trim().toLowerCase();
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const theme = palette === "theme";
  const pg = get(theme ? "base" : "ground");
  let tx;
  if (theme) tx = lift(get("text"), pg, 7);
  else {
    const ink = get("ink");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text"), get("base")]), pg, 7);
  }
  const surface = get("surface");
  let sf = within(surface, pg, 1.02, 1.6) && (theme || sameSide(surface, pg, tx)) ? surface : mixRgb(tx, pg, 0.04);
  tx = lift2(tx, pg, sf, 7);
  const m0 = get(theme ? "subtle" : "muted");
  let mu = contrast(m0, pg) >= 4.5 && contrast(m0, sf) >= 4.5 && sameSide(m0, pg, tx) && contrast(m0, pg) < contrast(tx, pg) ? m0 : mixRgb(tx, pg, 0.62);
  mu = lift2(mu, pg, sf, 4.5);
  const l0 = get(theme ? "rule" : "line");
  const ln = within(l0, pg, 1.12, 2.6) && within(l0, sf, 1.08, 2.6) && sameSide(l0, pg, tx) ? l0 : mixRgb(tx, pg, 0.14);
  const q0 = get("line2");
  let l2 = !theme && within(q0, sf, 3, 5.5) && sameSide(q0, pg, tx) ? q0 : mixRgb(tx, pg, 0.4);
  l2 = lift(l2, sf, 3);
  let a0 = get(theme ? "highlight" : "accent");
  if (contrast(a0, pg) < 1.5) a0 = lift(a0, pg, 3);
  const ac = lift2(a0, sf, pg, 3);
  let ea = lift2(ac, sf, pg, 4.5);
  if (contrast(ea, sf) < 4.5 || contrast(ea, pg) < 4.5) ea = tx;
  const oa = lift(best(ac, [pg, tx]), ac, 4.5);
  let b0 = mixRgb(ac, pg, 0.82);
  if (contrast(oa, b0) < 4.5) b0 = mixRgb(ac, pg, 0.92);
  if (contrast(oa, b0) < 4.5) b0 = ac;
  const fw = mixRgb(ac, sf, 0.07);
  let sw = mixRgb(tx, ac, 0.12);
  if (contrast(oa, sw) < 4.5) sw = mixRgb(pg, ac, 0.12);
  if (contrast(oa, sw) < 4.5) sw = ac;
  const darkCard = luminance(sf) < 0.18;
  const d0 = rgbOf(style.danger);
  const custom = d0 && lower(style.danger) !== DEF.danger && lower(style.danger) !== lower(style.highlight) && lower(style.danger) !== lower(style.accent);
  const dg = lift2(custom ? d0 : rgbOf(darkCard ? "#ff8a73" : "#b3261e"), sf, pg, 4.5);
  return {
    pg: hexOf(pg),
    sf: hexOf(sf),
    tx: hexOf(tx),
    mu: hexOf(mu),
    ln: hexOf(ln),
    l2: hexOf(l2),
    ac: hexOf(ac),
    ea: hexOf(ea),
    oa: hexOf(oa),
    b0: hexOf(b0),
    sw: hexOf(sw),
    fw: hexOf(fw),
    dg: hexOf(dg),
    scheme: darkCard ? "dark" : "light"
  };
}
const ARROW = '<svg class="arw" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ARR_SM = '<svg class="ar" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const NE = '<svg class="ar ne" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3.2 8.8 8.6 3.4M4.4 3.2h4.4v4.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CHECK = '<svg class="chk" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path pathLength="1" d="M6.5 12.6l3.7 3.7 7.4-8.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TICK = (cls, box, d) => `<svg class="${cls}" viewBox="0 0 ${box} ${box}" aria-hidden="true" focusable="false"><path pathLength="1" d="${d}" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CHEV = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON = {
  address: '<path d="M8 14.3s-4.7-4.4-4.7-7.8a4.7 4.7 0 0 1 9.4 0c0 3.4-4.7 7.8-4.7 7.8z"/><circle cx="8" cy="6.5" r="1.7"/>',
  phone: '<path d="M4.3 2.3h2l1.1 2.7-1.5 1a7.6 7.6 0 0 0 4.1 4.1l1-1.5 2.7 1.1v2a1.4 1.4 0 0 1-1.5 1.4A11.4 11.4 0 0 1 2.9 3.8a1.4 1.4 0 0 1 1.4-1.5z"/>',
  email: '<rect x="2.2" y="3.6" width="11.6" height="8.8" rx="1.3"/><path d="M2.7 4.5 8 8.7l5.3-4.2"/>',
  hours: '<circle cx="8" cy="8" r="5.9"/><path d="M8 4.8V8l2.3 1.5"/>'
};
const iconSvg = (key) => `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">${ICON[key] || ""}</svg>`;
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
const ST = (s) => `:is(.fm[data-look="${s}"],.fm:not([data-look])[data-form-state="${s}"])`;
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,120px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--ground);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--danger);border-bottom-color:var(--surface)}
.cols{position:relative;display:grid;grid-template-columns:minmax(0,40fr) minmax(0,54fr);column-gap:6%;align-items:start;
  border:0 solid var(--base);border-left-color:var(--text);border-right-color:var(--subtle);border-bottom-color:var(--rule)}
.colL,.colR{min-inline-size:0}
.colR{border:0 solid var(--highlight)}
.mirror .cols{grid-template-columns:minmax(0,54fr) minmax(0,40fr)}
.mirror .colL{order:2}
.mirror .colR{order:1}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none;font-size:1px;line-height:1px}
.snap,.snap *{transition:none!important}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}


.eyebrow{margin:0;font:500 12px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.heading{margin:12px 0 0;font:400 clamp(36px,3.4cqi,52px)/1.06 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.head>.heading:first-child{margin-top:0}
.heading .w{display:inline-block}
.intro{margin:16px 0 0;max-inline-size:38ch;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.infoblk{margin-top:36px}

.ilist{position:relative;padding-left:40px}
.info{position:relative;margin:0;padding:0}
.irow{position:relative;display:grid;grid-template-columns:88px minmax(0,1fr);column-gap:16px;padding:calc(16px * var(--k-d)) 0}
.irule{position:absolute;left:-30px;right:0;top:0;block-size:1px;background:var(--k-ln);transform-origin:left center;transform:scaleX(var(--u,1))}
.iend{position:relative;display:block;left:auto;margin-left:-30px}
.rail{position:absolute;left:10px;top:0;bottom:0;inline-size:1px;background:var(--k-ln);pointer-events:none}
.rfill{position:absolute;left:0;top:0;inline-size:1px;block-size:100%;background:var(--k-ac);transform-origin:center top;
  transform:translateY(calc(var(--ft,0) * 1px)) scaleY(var(--fs,1))}
.inode{position:absolute;left:-40px;top:calc(16px * var(--k-d) + 1.75px);inline-size:21px;block-size:21px;box-sizing:border-box;
  border:1px solid var(--k-l2);border-radius:50%;background:var(--k-pg);color:var(--k-mu);pointer-events:none}
.inode svg{position:absolute;left:50%;top:50%;inline-size:12px;block-size:12px;margin:-6px 0 0 -6px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.inode .lit{position:absolute;inset:-1px;border-radius:50%;background:var(--k-ac);color:var(--k-oa);opacity:var(--on,1);transform:scale(calc(.72 + .28 * var(--on,1)))}
.ilab{margin:0;padding-top:4px;font:500 11px/1.5 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.ival{margin:0;min-inline-size:0;font:400 17px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.addr{display:block;white-space:pre-line}
.hl{display:block}
.vlink{display:inline-block;color:var(--k-tx);text-decoration:none;max-inline-size:100%;
  background:linear-gradient(var(--k-tx),var(--k-tx)) 0 100%/0% 1px no-repeat;transition:background-size .2s ${LINE_EASE}}
.tlink{display:inline-flex;align-items:center;gap:6px;margin-top:6px;max-inline-size:100%;font:500 14px/1.45 ${BODY};color:var(--k-tx);text-decoration:none;
  background:linear-gradient(var(--k-tx),var(--k-tx)) 0 100%/0% 1px no-repeat,linear-gradient(var(--k-l2),var(--k-l2)) 0 100%/100% 1px no-repeat;transition:background-size .2s ${LINE_EASE};
  
  padding-block:2px;margin-top:4px;margin-bottom:-2px;background-origin:content-box;background-clip:content-box}
.tl{overflow-wrap:anywhere}
.ar{flex:none;inline-size:12px;block-size:12px;transition:transform .2s ${RISE_EASE}}
.note{margin:20px 0 0;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.ctab{margin-top:28px}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:44px;padding:9px 22px;border:1px solid var(--k-tx);border-radius:999px;
  color:var(--k-tx);background:transparent;text-decoration:none;font:500 15px/1.3 ${BODY};text-align:center;overflow-wrap:anywhere;max-inline-size:100%;
  transition:background-color .2s ease,color .2s ease,border-color .2s ease}
.cta .ar{inline-size:14px;block-size:14px}
.cta.solid{background:var(--k-ac);border-color:var(--k-ac);color:var(--k-oa)}
@media (hover:hover){
  a.vlink:hover,a.tlink:hover{background-size:100% 1px,100% 1px}
  a.tlink:hover .ar:not(.ne){transform:translateX(3px)}
  a.tlink:hover .ne{transform:translate(2px,-2px)}
  a.cta:hover{background:var(--k-tx);color:var(--k-pg)}
  a.cta.solid:hover{background:var(--k-sw);border-color:var(--k-sw);color:var(--k-oa)}
  a.cta:hover .ar{transform:translateX(3px)}
}
.root a:focus-visible,.root .send:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}


.card{position:relative;isolation:isolate;background:transparent;border:1px solid var(--k-ln);border-radius:var(--k-r);padding:clamp(24px,3cqi,44px)}

.cfill{position:absolute;inset:0;z-index:-1;border-radius:max(0px,calc(var(--k-r) - 1px));overflow:hidden;pointer-events:none}
.cfill>span{position:absolute;inset:0;background:var(--k-sf);transform:translateY(calc((var(--cf,1) - 1) * 100%))}
.cfill>span>span{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:linear-gradient(90deg,transparent,var(--k-ac) 16%,var(--k-ac) 84%,transparent);opacity:var(--sl,0)}
.frame{position:absolute;left:-1px;top:-1px;overflow:visible;pointer-events:none}
.frame path{fill:none;stroke:var(--k-ac);stroke-width:1;stroke-linecap:butt}
.lite .cfill>span>span{display:none}
.fm{position:relative;margin:0}
.fm[hidden]{display:none!important}
.grp{margin:0;padding:0;border:0;min-inline-size:0}
.lg{display:flex;align-items:center;gap:8px;inline-size:100%;margin:0 0 20px;padding:0;float:none}
.gn{flex:none;font:500 11px/1.3 ${MONO};color:var(--k-ea)}
.gt{min-inline-size:0;font:500 11px/1.3 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.gdot{position:relative;flex:none;margin-left:auto;inline-size:14px;block-size:14px;border:1.5px solid var(--k-l2);border-radius:50%;box-sizing:border-box;
  transition:background-color .24s ease,border-color .24s ease}
.gdot svg{position:absolute;left:-1.5px;top:-1.5px;inline-size:14px;block-size:14px;stroke:var(--k-oa)}
.gdot path,.cbox path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .24s ${LINE_EASE}}
.gdot.on{background:var(--k-ac);border-color:var(--k-ac)}
.gdot.on path{stroke-dashoffset:0}
.gsep{block-size:1px;margin:calc(36px * var(--k-d)) 0;background:var(--k-ln);transform-origin:left center;transform:scaleX(var(--u,1))}
.g1{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(28px * var(--k-d)) 24px}
.f{position:relative;min-inline-size:0}
.fl{display:block;font:500 13px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;transition:color .16s ease}
.req{margin-left:3px;color:var(--k-ea)}
.cw{position:relative;margin-top:8px}
.ctl{display:block;inline-size:100%;block-size:44px;margin:0;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;
  font:400 17px/1.4 ${BODY};color:var(--k-tx);caret-color:var(--k-ac);-webkit-appearance:none;appearance:none;text-overflow:ellipsis}
.root .ctl:focus-visible,.root .ctl:focus{outline:none}

.ctl{transition:box-shadow .2s ease}
.ctl:focus{box-shadow:inset 0 0 0 9999px var(--k-fw)}
.ctl::placeholder{color:var(--k-mu);opacity:1}
.ctl:-webkit-autofill{-webkit-box-shadow:0 0 0 40px var(--k-sf) inset;box-shadow:0 0 0 40px var(--k-sf) inset;-webkit-text-fill-color:var(--k-tx)}
.sel{padding-right:28px;cursor:pointer}
.sel.ph{color:var(--k-mu)}
.sel option{color:var(--k-tx);background-color:var(--k-sf)}
.chev{position:absolute;right:2px;top:50%;inline-size:12px;block-size:12px;margin-top:-6px;color:var(--k-mu);pointer-events:none;transition:transform .2s ${RISE_EASE}}
.f:focus-within .chev{transform:rotate(180deg)}
.ta{block-size:auto;min-block-size:calc(4lh + 20px);max-block-size:calc(10lh + 20px);padding:10px 0;line-height:1.5;resize:none;overflow-y:auto;text-overflow:clip}
.narrow .ta{min-block-size:calc(5lh + 20px)}
@supports (field-sizing:content){.ta{field-sizing:content}}
.uline,.ufocus,.uerr{position:absolute;left:0;right:0;bottom:0;pointer-events:none;transform-origin:left center}
.uline{block-size:1px;background:var(--k-l2);transition:background-color .2s ease;transform:scaleX(var(--u,1))}

.f.has,.f:focus-within,.f.bad{--u:1!important}
.f.has .uline{background:var(--k-tx)}
.ufocus,.uerr{block-size:2px;transform:scaleX(0);transition:transform .2s ${LINE_EASE}}
.ufocus{background:var(--k-ac)}
.uerr{background:var(--k-dg);transition-duration:.16s}
.f:focus-within .ufocus{transform:scaleX(1);transition-duration:.26s}
.f:focus-within .fl{color:var(--k-ea)}
.f.bad .uerr{transform:scaleX(1);transition-duration:.24s}
.f.bad .fl,.f.bad:focus-within .fl{color:var(--k-dg)}
.count{display:block;margin-top:6px;text-align:right;font:500 11px/1.3 ${MONO};color:var(--k-mu)}
.count.near{color:var(--k-ea)}
.cons{display:flex;align-items:flex-start;flex-wrap:wrap;gap:6px 12px;margin-top:20px}
.cbx{position:relative;flex:none;inline-size:18px;block-size:18px;margin-top:2px}
.cin{position:absolute;left:-4px;top:-4px;inline-size:26px;block-size:26px;margin:0;opacity:0;cursor:pointer}
.cbox{position:absolute;inset:0;border:1.5px solid var(--k-l2);border-radius:3px;box-sizing:border-box;pointer-events:none;transition:background-color .18s ease,border-color .18s ease}
.cbox svg{position:absolute;left:-1.5px;top:-1.5px;inline-size:18px;block-size:18px;stroke:var(--k-oa)}
.cbox path{transition-duration:.18s}
.cin:checked+.cbox{background:var(--k-ac);border-color:var(--k-ac)}
.cin:checked+.cbox path{stroke-dashoffset:0}
.root .cin:focus-visible{outline:none}
.cin:focus-visible+.cbox{outline:2px solid var(--k-ac);outline-offset:3px}
.cl{flex:1 1 200px;min-inline-size:0;font:400 15px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;cursor:pointer}
.cons .tlink{margin-top:-2px;flex-basis:100%;margin-left:30px}


.subm{margin-top:calc(36px * var(--k-d))}
.prog{position:relative;block-size:2px;background:var(--k-ln);overflow:hidden;transform-origin:left center;transform:scaleX(var(--u,1))}
.pfill{position:absolute;inset:0;background:var(--k-ac);transform:scaleX(0);transform-origin:left center;transition:transform .32s ${RISE_EASE}}
.pgap{position:absolute;top:0;bottom:0;left:0;inline-size:18%;background:var(--k-pg);transform:translateX(-110%)}
.srow{display:flex;align-items:center;flex-wrap:wrap;gap:12px 20px;margin-top:20px}
.bbox{flex:none;display:flex}
.send{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:12px;block-size:52px;min-inline-size:52px;padding:0 28px;margin:0;
  border:0;border-radius:var(--k-r);background:var(--k-b0);color:var(--k-oa);font:500 16px/1.25 ${BODY};cursor:pointer;overflow:hidden;white-space:nowrap;
  transition:background-color .24s ease,width .28s ${RISE_EASE},padding .28s ${RISE_EASE},border-radius .28s ${RISE_EASE},transform .12s ease}
.send.ready{background:var(--k-ac)}
.send:active{transform:scale(.98)}
.send:disabled{cursor:progress}
.sweep{position:absolute;inset:0;background:var(--k-sw);clip-path:inset(0 100% 0 0);transition:clip-path .22s ${LINE_EASE};pointer-events:none}
@media (hover:hover){
  .chapter:not(.lite) .send:not(:disabled):hover .sweep{clip-path:inset(0)}
  .send:not(:disabled):hover .arw{transform:translateX(4px)}
}
.bwin{position:relative;display:inline-grid;overflow:hidden;padding:2px 0}
.lab,.lab-old{grid-area:1/1;display:block}
.lab,.bic{position:relative;transition:transform .28s ${RISE_EASE}}
.bic{display:inline-flex;align-items:center;justify-content:center;inline-size:16px;block-size:16px;flex:none}
.arw{inline-size:16px;block-size:16px;transition:transform .2s ${RISE_EASE}}
.ready .arw{translate:3px 0}
.dots{display:none;gap:3px;align-items:center}
.dots i{display:block;inline-size:4px;block-size:4px;border-radius:50%;background:currentColor}
.chk{position:absolute;left:50%;top:50%;inline-size:24px;block-size:24px;margin:-12px 0 0 -12px;color:var(--k-oa);pointer-events:none}
.chk path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .36s ${LINE_EASE} .24s}
.send.done{padding:0;border-radius:26px}
.send.done .lab,.send.done .bic{transform:translateY(-170%)}
.send.done .chk path{stroke-dashoffset:0}
.send.undo .lab,.send.undo .bic,.send.undo .chk path{transition:none}
.rnote{margin:0;font:400 13px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;min-inline-size:0}
.stx{position:relative;margin:14px 0 0;padding-left:22px;min-block-size:1.45em;font:500 15px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.stx::before,.stx::after{content:"";position:absolute;display:none;box-sizing:border-box}
.stx::before{left:0;top:calc(.725em - 8px);inline-size:16px;block-size:16px;border-radius:50%;font:700 11px/13px ${BODY};text-align:center}
.stx:empty::before,.stx:empty::after{display:none!important}
${ST("sending")} .lab{color:inherit}
${ST("sending")} .arw{display:none}
${ST("sending")} .dots{display:inline-flex}
${ST("sending")} .dots i{animation:fr-hop .72s ease-in-out infinite}
${ST("sending")} .dots i:nth-child(2){animation-delay:.12s}
${ST("sending")} .dots i:nth-child(3){animation-delay:.24s}
${ST("sending")} .pgap{animation:fr-gap 1.1s linear infinite}
${ST("sending")} .uline{background:var(--k-l2)}
${ST("sending")} .ctl,${ST("sending")} .cl{color:var(--k-mu)}
${ST("sent")} .stx::before{display:block;background:var(--k-ac)}
${ST("sent")} .stx::after{display:block;left:5px;top:calc(.725em - 4px);inline-size:7px;block-size:4px;border-left:2px solid var(--k-oa);border-bottom:2px solid var(--k-oa);transform:rotate(-45deg)}
${ST("failed")} .stx{color:var(--k-dg)}
${ST("failed")} .stx::before{display:block;content:"!";border:1.5px solid var(--k-dg);color:var(--k-dg)}
${ST("preview")} .stx::before{display:block;content:"i";border:1.5px dashed var(--k-mu);color:var(--k-mu);font-family:${DISPLAY};font-style:italic}
@keyframes fr-hop{0%,60%,100%{transform:none}30%{transform:translateY(-4px)}}
@keyframes fr-gap{from{transform:translateX(-110%)}to{transform:translateX(560%)}}


.dlc{display:block}
.dlb{padding:calc(20px * var(--k-d)) 0}
.dlb+.dlb{border-top:1px solid var(--k-ln)}
.dlb:first-child{padding-top:0}
.dlb .ilab{display:block;padding:0;margin:0 0 10px}
.big{display:inline-block;max-inline-size:100%;font:400 clamp(24px,2.4cqi,34px)/1.2 ${DISPLAY};color:var(--k-tx);text-decoration:underline;text-decoration-color:var(--k-ac);
  text-decoration-thickness:2px;text-underline-offset:.2em;overflow-wrap:anywhere}
.dlb .ival{font-size:17px}
.dlc .ctab{margin-top:calc(24px * var(--k-d))}


.narrow.chapter{padding-inline:20px}
.narrow .cols,.mirror.narrow .cols{grid-template-columns:minmax(0,1fr);row-gap:calc(48px * var(--k-d))}
.narrow .heading{font-size:32px}
.narrow .intro{font-size:16px}
.narrow .irow{grid-template-columns:minmax(0,1fr);row-gap:4px}
.narrow .ilab{padding-top:0}
.narrow .ilist{padding-left:34px}
.narrow .irule{left:-24px}
.narrow .iend{left:auto;margin-left:-24px}
.narrow .inode{left:-34px;top:calc(16px * var(--k-d) - 2.25px)}
.narrow .ival{font-size:16px}
.narrow .cta{display:flex;inline-size:100%}
.narrow .card{padding:20px}
.narrow .g1{grid-template-columns:minmax(0,1fr)}
.narrow .srow{flex-direction:column;align-items:stretch;gap:10px}
.narrow .bbox{inline-size:100%}
.narrow .send{inline-size:100%}
.narrow .big{font-size:24px}


.head.pending .rz{clip-path:inset(0 0 100% 0)}

@media print{
  .rfill,.cfill>span,.irule,.uline,.gsep,.prog,.inode .lit{transform:none!important;opacity:1!important}
  .cfill>span>span{opacity:0!important}
  .frame path{stroke-dasharray:none!important}
}
`;
const filledText = (value) => String(value ?? "").trim().length > 0;
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
let uid = 0;
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 24);
  const hostW = host.getBoundingClientRect().width || window.innerWidth;
  const narrow = hostW < 720;
  const mirror = motion.mirror === true && !narrow;
  const counterOn = motion.counter !== false;
  const showPhone = motion.showPhone !== false, showTopic = motion.showTopic !== false, showConsent = motion.showConsent === true;
  const formApi = ctx.form && typeof ctx.form.attach === "function" ? ctx.form : null;
  const realDownload = formApi?.mode === "download";
  const id = `fr${++uid}`;
  const val = (path) => String(readAt(config, path) ?? "");
  const filled = (path) => filledText(readAt(config, path));
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.classList.toggle("narrow", narrow);
  chapter.classList.toggle("mirror", mirror);
  chapter.classList.toggle("still", still);
  chapter.classList.toggle("lite", lite);
  const vars = {
    "--k-pg": plan.pg,
    "--k-sf": plan.sf,
    "--k-tx": plan.tx,
    "--k-mu": plan.mu,
    "--k-ln": plan.ln,
    "--k-l2": plan.l2,
    "--k-ac": plan.ac,
    "--k-ea": plan.ea,
    "--k-oa": plan.oa,
    "--k-b0": plan.b0,
    "--k-sw": plan.sw,
    "--k-fw": plan.fw,
    "--k-dg": plan.dg,
    "--k-r": `${radius}px`,
    "--k-d": String(density)
  };
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  root.append(chapter);
  const wrap = make("div", "wrap"), cols = make("div", "cols"), colL = make("div", "colL"), colR = make("div", "colR");
  colR.dataset.actBlock = "form";
  cols.append(colL, colR);
  wrap.append(cols);
  chapter.append(wrap);
  const rz = (el) => {
    el.classList.add("rz");
    return el;
  };
  const dressCard = (card) => {
    const fill = make("span", "cfill");
    fill.setAttribute("aria-hidden", "true");
    const sheet = make("span"), edge = make("span");
    sheet.append(edge);
    fill.append(sheet);
    const svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("class", "frame");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const paths = [0, 1].map(() => {
      const p = document.createElementNS(SVGNS, "path");
      svg.append(p);
      return p;
    });
    card.append(fill, svg);
    return { card, fill, svg, paths, g: null, dash: null };
  };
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
  colL.append(head);
  const infoBlk = make("div", "infoblk");
  infoBlk.dataset.actBlock = "info";
  const dl = make("dl", "info");
  const ilist = make("div", "ilist");
  const rail = make("span", "rail");
  rail.setAttribute("aria-hidden", "true");
  const rfill = make("span", "rfill");
  rail.append(rfill);
  const rowList = [];
  const linkOn = (textPath, linkPath) => filled(textPath) && Boolean(ctx.href(linkPath));
  const tlink = (textPath, linkPath, icon) => {
    const href = ctx.href(linkPath);
    const el = make("a", "tlink");
    el.href = href;
    el.append(ctx.text("span", "tl", textPath));
    el.insertAdjacentHTML("beforeend", icon);
    return el;
  };
  const vlink = (textPath, linkPath, auto, cls = "vlink") => {
    const href = ctx.href(linkPath) || auto;
    const el = make(href ? "a" : "span", cls);
    if (href) el.href = href;
    if (textPath === "info.email") for (const piece of val(textPath).split(/(?<=@)|(?=\.)/)) {
      if (el.firstChild) el.append(make("wbr"));
      el.append(piece);
    }
    else el.textContent = val(textPath);
    return ctx.mark(el, textPath);
  };
  const telOf = () => {
    const digits = val("info.phone").replace(/[^\d+]/g, "");
    return digits ? `tel:${digits}` : "";
  };
  const mailOf = () => {
    const mail = val("info.email").trim();
    return /^[^\s<>"']+@[^\s<>"']+$/.test(mail) ? `mailto:${mail}` : "";
  };
  const hourKeys = [0, 1, 2].filter((k) => filled(`info.hours.${k}`));
  const addRow = (key, fill) => {
    const row = make("div", "irow");
    const rule = make("span", "irule");
    rule.setAttribute("aria-hidden", "true");
    const node = make("span", "inode");
    node.setAttribute("aria-hidden", "true");
    node.innerHTML = `${iconSvg(key)}<span class="lit">${iconSvg(key)}</span>`;
    const dt = ctx.text("dt", "ilab", `info.labels.${key}`);
    const dd = make("dd", "ival");
    fill(dd);
    row.append(rule, node, dt, dd);
    rowList.push({ key, row, rule, node });
  };
  if (filled("info.address")) addRow("address", (dd) => {
    dd.append(ctx.text("span", "addr", "info.address"));
    if (linkOn("info.mapText", "info.mapLink")) dd.append(tlink("info.mapText", "info.mapLink", NE));
  });
  if (filled("info.phone")) addRow("phone", (dd) => dd.append(vlink("info.phone", "info.phoneLink", telOf())));
  if (filled("info.email")) addRow("email", (dd) => dd.append(vlink("info.email", "info.emailLink", mailOf())));
  if (hourKeys.length) addRow("hours", (dd) => {
    for (const k of hourKeys) dd.append(ctx.text("span", "hl", `info.hours.${k}`));
    if (linkOn("info.hoursText", "info.hoursLink")) dd.append(tlink("info.hoursText", "info.hoursLink", ARR_SM));
  });
  const endRule = make("span", "irule iend");
  endRule.setAttribute("aria-hidden", "true");
  let noteEl = null;
  if (filled("info.note")) noteEl = ctx.text("p", "note", "info.note");
  const makeCta = (solid) => {
    if (!linkOn("cta.text", "cta.link")) return null;
    const href = ctx.href("cta.link");
    const el = make("a", solid ? "cta solid" : "cta");
    el.href = href;
    el.append(ctx.text("span", "ct", "cta.text"));
    el.insertAdjacentHTML("beforeend", ARR_SM);
    const box = make("div", "ctab");
    box.append(el);
    return box;
  };
  const ctaBox = makeCta(false);
  let liveRows = rowList;
  const fillInfo = (download) => {
    liveRows = rowList.filter((r) => !download || r.key === "address");
    dl.replaceChildren(...liveRows.map((r) => r.row));
    ilist.replaceChildren(...liveRows.length ? [rail, dl, endRule] : []);
    infoBlk.replaceChildren(...[liveRows.length ? ilist : null, noteEl, download ? null : ctaBox].filter(Boolean));
  };
  fillInfo(false);
  colL.append(infoBlk);
  const fm = make("form", "fm card");
  fm.setAttribute("aria-labelledby", heading.id);
  fm.style.colorScheme = plan.scheme;
  const topicKeys = [0, 1, 2, 3, 4].filter((k) => filled(`form.topics.${k}`));
  const defs = [
    { name: "name", type: "text", req: true, max: 100, auto: "name", group: 0 },
    { name: "email", type: "email", req: true, max: 254, auto: "email", group: 0 },
    showPhone && { name: "phone", type: "tel", req: false, max: 40, auto: "tel", group: 0 },
    showTopic && topicKeys.length && { name: "topic", type: "select", req: false, group: 0 },
    { name: "message", type: "textarea", req: true, max: 4e3, group: 1 }
  ].filter(Boolean);
  const ctrls = [];
  const lines = [];
  const groups = [["01", "form.groups.you"], ["02", "form.groups.question"]].map(([num, path], g) => {
    const fs = make("fieldset", "grp");
    const lg = make("legend", "lg");
    const n = make("span", "gn", num);
    n.setAttribute("aria-hidden", "true");
    const dot = make("span", "gdot");
    dot.setAttribute("aria-hidden", "true");
    dot.innerHTML = TICK("", 14, "M4.1 7.3l2 2 3.9-4.3");
    lg.append(n, ctx.text("span", "gt", path), dot);
    fs.append(lg);
    return { fs, dot, g, reqs: [] };
  });
  const g1 = make("div", "g1");
  groups[0].fs.append(g1);
  let countEl = null, ta = null;
  for (const d of defs) {
    const f = make("div", "f");
    f.dataset.name = d.name;
    const cid = `${id}-${d.name}`;
    const lab2 = make("label", "fl");
    lab2.htmlFor = cid;
    lab2.append(ctx.text("span", "flt", `form.labels.${d.name}`));
    if (d.req) {
      const s = make("span", "req", "*");
      s.setAttribute("aria-hidden", "true");
      lab2.append(s);
    }
    let el;
    if (d.type === "textarea") {
      el = make("textarea", "ctl ta");
      el.rows = narrow ? 5 : 4;
      ta = el;
    } else if (d.type === "select") {
      el = make("select", "ctl sel ph");
      const option = (text, value) => {
        const o = make("option");
        o.label = text;
        o.value = value;
        return o;
      };
      el.append(option(val("form.topicHint").trim() || "—", ""));
      for (const k of topicKeys) {
        const text = val(`form.topics.${k}`).trim();
        el.append(option(text, text));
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
    if (d.type !== "select" && filled(`form.hints.${d.name}`)) el.placeholder = val(`form.hints.${d.name}`);
    const cw = make("div", "cw");
    const uline = make("span", "uline"), ufocus = make("span", "ufocus"), uerr = make("span", "uerr");
    for (const u of [uline, ufocus, uerr]) u.setAttribute("aria-hidden", "true");
    cw.append(el);
    if (d.type === "select") cw.insertAdjacentHTML("beforeend", CHEV);
    cw.append(uline, ufocus, uerr);
    f.append(lab2, cw);
    if (d.type === "textarea" && counterOn) {
      countEl = make("span", "count");
      countEl.setAttribute("aria-hidden", "true");
      f.append(countEl);
    }
    const c = { ...d, f, el, touched: false, ok: false };
    ctrls.push(c);
    if (d.req) groups[d.group].reqs.push(c);
    (d.group === 0 ? g1 : groups[1].fs).append(f);
    lines.push({ el: f, line: uline });
  }
  let consentEl = null;
  if (showConsent) {
    const row = make("div", "cons");
    const box = make("span", "cbx");
    const cin = make("input", "cin");
    cin.type = "checkbox";
    cin.id = `${id}-consent`;
    cin.name = "consent";
    const cbox = make("span", "cbox");
    cbox.setAttribute("aria-hidden", "true");
    cbox.innerHTML = TICK("", 18, "M4.6 9.4l3 3 5.9-6.5");
    box.append(cin, cbox);
    const cl = make("label", "cl");
    cl.htmlFor = cin.id;
    cl.append(ctx.text("span", "", "form.labels.consent"));
    row.append(box, cl);
    if (filled("form.consentLinkText")) row.append(tlink("form.consentLinkText", "form.consentLink", NE));
    groups[1].fs.append(row);
    consentEl = row;
  }
  const sep = make("div", "gsep");
  sep.setAttribute("aria-hidden", "true");
  fm.append(groups[0].fs, sep, groups[1].fs);
  lines.push({ el: sep, line: sep });
  const subm = make("div", "subm");
  const prog = make("div", "prog");
  prog.setAttribute("aria-hidden", "true");
  const pfill = make("span", "pfill"), pgap = make("span", "pgap");
  prog.append(pfill, pgap);
  const srow = make("div", "srow"), bbox = make("div", "bbox");
  const btn = make("button", "send");
  btn.type = "submit";
  const sweep = make("span", "sweep");
  sweep.setAttribute("aria-hidden", "true");
  const bwin = make("span", "bwin");
  const lab = make("span", "lab");
  bwin.append(lab);
  const bic = make("span", "bic");
  bic.setAttribute("aria-hidden", "true");
  bic.innerHTML = ARROW + '<span class="dots"><i></i><i></i><i></i></span>';
  btn.append(sweep, bwin, bic);
  btn.insertAdjacentHTML("beforeend", CHECK);
  bbox.append(btn);
  srow.append(bbox);
  if (filled("form.requiredNote")) srow.append(ctx.text("p", "rnote", "form.requiredNote"));
  const stx = make("p", "stx");
  stx.dataset.formStatus = "";
  stx.setAttribute("role", "status");
  stx.setAttribute("aria-live", "polite");
  subm.append(prog, srow, stx);
  fm.append(subm);
  lines.push({ el: prog, line: prog });
  colR.append(fm);
  const fmDress = dressCard(fm);
  let dlDress = null, layerReady = false;
  const setLabel = (key, animated) => {
    if (lab.dataset.key === key) return;
    const path = `form.${key}`;
    const text = val(path).trim() || (key === "sending" ? "…" : val("form.submit"));
    if (animated && !still && lab.dataset.key) {
      const old = make("span", "lab-old", lab.textContent);
      old.setAttribute("aria-hidden", "true");
      bwin.append(old);
      animate(old, [{ transform: "none" }, { transform: "translateY(-130%)" }], SWAP_MS, 0, { fill: "forwards", done: () => old.remove() });
      animate(lab, [{ transform: "translateY(130%)" }, { transform: "none" }], SWAP_MS, 0);
    }
    if (key === "sending" && lab.dataset.key) bbox.style.width = `${bbox.offsetWidth}px`;
    else if (key === "submit" && !btn.classList.contains("done") && !beatTimer && !beatEnd) bbox.style.width = "";
    lab.textContent = text;
    lab.dataset.key = key;
    ctx.mark(lab, path);
  };
  let dlCard = null, dlOn = false, hidByLook = false;
  const buildDl = () => {
    const card = make("div", "dlc card");
    const block = (key, fill) => {
      const b = make("div", `dlb dl-${key}`);
      b.append(ctx.text("span", "ilab", `info.labels.${key}`));
      fill(b);
      card.append(b);
    };
    if (filled("info.email")) block("email", (b) => b.append(vlink("info.email", "info.emailLink", mailOf(), "big")));
    if (filled("info.phone")) block("phone", (b) => b.append(vlink("info.phone", "info.phoneLink", telOf(), "big")));
    if (hourKeys.length) block("hours", (b) => {
      const v = make("div", "ival");
      for (const k of hourKeys) v.append(ctx.text("span", "hl", `info.hours.${k}`));
      if (linkOn("info.hoursText", "info.hoursLink")) v.append(tlink("info.hoursText", "info.hoursLink", ARR_SM));
      b.append(v);
    });
    const cta = makeCta(true);
    if (cta) card.append(cta);
    card.style.colorScheme = plan.scheme;
    dlDress = dressCard(card);
    return card;
  };
  function setDownload(on) {
    if (on === dlOn) return;
    dlOn = on;
    chapter.classList.toggle("dl", on);
    if (on) root.dataset.mode = "download";
    else delete root.dataset.mode;
    fillInfo(on);
    if (on) {
      dlCard = dlCard || buildDl();
      colR.append(dlCard);
    } else dlCard?.remove();
    syncTpl();
    if (layerReady) {
      measure();
      update();
    }
  }
  const tplBox = make("div", "tpl");
  tplBox.setAttribute("aria-hidden", "true");
  chapter.append(tplBox);
  const tplSpans = /* @__PURE__ */ new Map();
  const DYN = ["form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote"];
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
  const reqs = ctrls.filter((c) => c.req);
  const qualifies = (c) => {
    const v = String(c.el.value || "").trim();
    if (!v) return false;
    if (c.type === "email" && !c.touched) return false;
    return c.el.checkValidity();
  };
  const autoGrow = !(typeof CSS !== "undefined" && CSS.supports?.("field-sizing", "content"));
  function grow() {
    if (!ta || !autoGrow) return;
    ta.style.height = "auto";
    const lh = parseFloat(getComputedStyle(ta).lineHeight) || 25;
    ta.style.height = `${Math.min(ta.scrollHeight + 2, lh * 10 + 22)}px`;
  }
  function evaluate() {
    let ok = 0;
    for (const c of reqs) {
      c.ok = qualifies(c);
      if (c.ok) ok++;
    }
    const p = reqs.length ? ok / reqs.length : 0;
    pfill.style.transform = `scaleX(${p})`;
    btn.classList.toggle("ready", reqs.length > 0 && ok === reqs.length);
    for (const g of groups) g.dot.classList.toggle("on", g.reqs.length > 0 && g.reqs.every((c) => c.ok));
    for (const c of ctrls) {
      if (c.type === "select") {
        c.el.classList.toggle("ph", !c.el.value);
        c.f.classList.toggle("has", Boolean(c.el.value));
      } else c.f.classList.toggle("has", String(c.el.value || "").trim().length > 0);
    }
    if (countEl && ta) {
      const n = ta.value.length;
      countEl.textContent = `${n} / ${ta.maxLength > 0 ? ta.maxLength : 4e3}`;
      countEl.classList.toggle("near", ta.maxLength > 0 && n >= ta.maxLength * 0.9);
    }
  }
  const ctrlOf = (target) => ctrls.find((c) => c.el === target) || null;
  scope.listen(fm, "input", (event) => {
    if (event.target === ta) grow();
    evaluate();
  });
  scope.listen(fm, "change", (event) => {
    const c = ctrlOf(event.target);
    if (c?.type === "email") c.touched = true;
    evaluate();
  });
  scope.listen(fm, "focusout", (event) => {
    const c = ctrlOf(event.target);
    if (c?.type === "email" && String(c.el.value).trim()) {
      c.touched = true;
      evaluate();
    }
  });
  scope.listen(fm, "reset", () => scope.later(() => {
    for (const c of ctrls) c.touched = false;
    if (ta && autoGrow) ta.style.height = "";
    evaluate();
  }, 0));
  let look = null, savedText = "", sampled = false, beatW = 0, beatTimer = null, beatEnd = null;
  const viewOf = () => look || fm.dataset.formState || "idle";
  function markStatus() {
    const text = stx.textContent.trim();
    const path = !text ? null : text === val("form.sent").trim() ? "form.sent" : text === val("form.failed").trim() ? "form.failed" : text === val("form.demoNote").trim() ? "form.demoNote" : null;
    if (path) stx.dataset.field = path;
    else stx.removeAttribute("data-field");
  }
  const riseStatus = () => {
    if (stx.textContent.trim()) rise(stx, 0, ".6em", STATUS_MS);
  };
  const markBad = (fields) => {
    for (const c of ctrls) c.f.classList.toggle("bad", Boolean(fields && typeof fields === "object" && fields[c.name]));
  };
  function stopBeat() {
    beatTimer?.();
    beatTimer = null;
    beatEnd?.();
    beatEnd = null;
    btn.classList.remove("done", "undo");
    btn.style.width = "";
    bbox.style.width = "";
  }
  function sentBeat() {
    if (still) return;
    stopBeat();
    beatW = btn.offsetWidth;
    bbox.style.width = `${bbox.offsetWidth}px`;
    btn.style.width = `${beatW}px`;
    void btn.offsetWidth;
    btn.classList.add("done");
    btn.style.width = "52px";
    beatTimer = scope.later(() => {
      beatTimer = null;
      btn.classList.add("undo");
      btn.classList.remove("done");
      btn.style.width = `${beatW}px`;
      animate(lab, [{ transform: "translateY(170%)" }, { transform: "none" }], SHRINK_MS, 0);
      animate(bic, [{ transform: "translateY(170%)" }, { transform: "none" }], SHRINK_MS, 30);
      beatEnd = scope.later(() => {
        beatEnd = null;
        btn.classList.remove("undo");
        btn.style.width = "";
        bbox.style.width = "";
      }, SHRINK_MS + 40);
    }, CHECK_AT + CHECK_MS + HOLD_MS);
  }
  const shake = () => animate(btn, [
    { transform: "none" },
    { transform: "translateX(-4px)" },
    { transform: "translateX(4px)" },
    { transform: "translateX(-4px)" },
    { transform: "translateX(4px)" },
    { transform: "none" }
  ], SHAKE_MS, 0, { easing: "ease-in-out", fill: "none" });
  function onState(state, detail = {}) {
    if (look) clearLook();
    if (state === "download") {
      setDownload(true);
      return;
    }
    setLabel(state === "sending" ? "sending" : "submit", state === "sending" || state === "idle");
    if (state === "sent") {
      for (const c of ctrls) c.touched = false;
      if (ta && autoGrow) ta.style.height = "";
      evaluate();
      sentBeat();
      riseStatus();
      markBad(null);
    } else if (state === "failed") {
      markBad(detail.fields);
      shake();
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
      fm.dataset.formState = "preview";
      stx.textContent = val("form.demoNote").trim();
      onState("preview", { reason: "preview" });
    };
    const onInput = () => {
      if (!["preview", "sent", "failed"].includes(fm.dataset.formState)) return;
      fm.dataset.formState = "idle";
      stx.textContent = "";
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
  function clearLook() {
    if (sampled) {
      sampled = false;
      for (const c of ctrls) {
        if (c.type === "select") c.el.selectedIndex = 0;
        else c.el.value = "";
        c.touched = false;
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
      delete fm.dataset.look;
      stx.textContent = savedText;
      stopBeat();
    }
    setLabel(fm.dataset.formState === "sending" ? "sending" : "submit", false);
    evaluate();
    markStatus();
    syncTpl();
  }
  function applyLook(key) {
    clearLook();
    if (!key || key === "idle") return;
    snap();
    if (key === "filled") {
      sampled = true;
      for (const c of ctrls) {
        if (c.type === "select") c.el.selectedIndex = c.el.options.length > 1 ? 1 : 0;
        else if (SAMPLE[c.name]) {
          c.el.value = SAMPLE[c.name];
          c.touched = true;
        }
      }
      grow();
    } else if (key === "download") {
      setDownload(true);
      if (!fm.hidden) {
        fm.hidden = true;
        hidByLook = true;
      }
    } else {
      look = key;
      fm.dataset.look = key;
      savedText = stx.textContent;
      stx.textContent = key === "sent" ? val("form.sent") : key === "failed" ? val("form.failed") : key === "preview" ? val("form.demoNote").trim() : "";
      if (key === "sending") setLabel("sending", false);
      if (key === "sent" && !still) {
        bbox.style.width = `${bbox.offsetWidth}px`;
        btn.style.width = "52px";
        btn.classList.add("done");
      }
    }
    evaluate();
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
    let lines2 = 0;
    for (const w of words) {
      const i = line(w);
      lines2 = Math.max(lines2, i + 1);
      rise(w, t + i * RISE_STEP);
    }
    t += Math.max(1, lines2) * RISE_STEP;
    if (introEl) rise(introEl, t);
  }
  const headEntry = { state: "done", rewound: false };
  function playEntry(instant) {
    headEntry.state = "done";
    headEntry.rewound = false;
    head.classList.remove("pending");
    if (instant || still) return;
    playHead(0);
  }
  function prime() {
    if (still) return;
    const r = head.getBoundingClientRect();
    if (r.top >= window.innerHeight) {
      headEntry.state = "pending";
      head.classList.add("pending");
    } else if (r.bottom > 0) playEntry(false);
  }
  function triggers(instant) {
    if (headEntry.state !== "pending") return;
    const vh = window.innerHeight, r = head.getBoundingClientRect();
    if (r.bottom <= 0 && !headEntry.rewound) {
      playEntry(true);
      return;
    }
    const seen = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    if (seen >= 0.2 * Math.min(r.height, vh)) playEntry(instant);
  }
  function settleAll() {
    if (headEntry.state === "pending") playEntry(true);
    finishAll();
  }
  ctx.replayOnReturn?.(() => {
    if (still) return;
    finishAll();
    headEntry.state = "pending";
    headEntry.rewound = true;
    head.classList.add("pending");
  });
  const geo = { ok: false, rail: null, card: null };
  const memo = /* @__PURE__ */ new WeakMap();
  const put = (el, key, value, digits = 1e3) => {
    const v = Math.round(value * digits) / digits;
    let m = memo.get(el);
    if (!m) {
      m = {};
      memo.set(el, m);
    }
    if (m[key] === v) return;
    m[key] = v;
    el.style.setProperty(`--${key}`, String(v));
  };
  const currentDress = () => {
    const d = dlOn ? dlDress : fmDress;
    return d && d.card.isConnected && !d.card.hidden ? d : null;
  };
  function shapeFrame(d, W, H) {
    const r = clamp(radius, 0, Math.min(W, H) / 2), rr = Math.max(0, r - 0.5);
    const x0 = 0.5, y0 = 0.5, x1 = W - 0.5, y1 = H - 0.5, cx = W / 2;
    const f = (n) => Math.round(n * 100) / 100;
    const half = (side2) => {
      const x = side2 ? x1 : x0, xr = side2 ? x1 - rr : x0 + rr, sweep2 = side2 ? 1 : 0;
      return `M${f(cx)} ${f(y0)}H${f(xr)}` + (rr ? `A${f(rr)} ${f(rr)} 0 0 ${sweep2} ${f(x)} ${f(y0 + rr)}` : "") + `V${f(y1 - rr)}` + (rr ? `A${f(rr)} ${f(rr)} 0 0 ${sweep2} ${f(xr)} ${f(y1)}` : "") + `H${f(cx)}`;
    };
    d.svg.setAttribute("width", String(f(W)));
    d.svg.setAttribute("height", String(f(H)));
    d.svg.setAttribute("viewBox", `0 0 ${f(W)} ${f(H)}`);
    d.paths[0].setAttribute("d", half(false));
    d.paths[1].setAttribute("d", half(true));
    const hA = Math.max(0, cx - x0 - rr), q = Math.PI * rr / 2, side = Math.max(0, y1 - y0 - 2 * rr);
    d.g = { H, hA, q, side, total: 2 * hA + 2 * q + side, a: Math.min(CARD_TOP, H / 4) };
  }
  const arcAt = (g, S) => {
    if (S <= 0) return 0;
    if (S < g.a) return (g.hA + g.q) * (S / g.a);
    if (S < g.H) return g.hA + g.q + g.side * ((S - g.a) / Math.max(1, g.H - g.a));
    return Math.min(g.total, g.hA + g.q + g.side + (g.q + g.hA) * clamp((S - g.H) / CARD_TAIL));
  };
  function measure() {
    geo.ok = false;
    const c = chapter.getBoundingClientRect().top;
    if (liveRows.length && ilist.isConnected) {
      const lr = ilist.getBoundingClientRect();
      geo.rail = { top: lr.top - c, h: lr.height, rows: liveRows.map((r) => {
        const rr = r.row.getBoundingClientRect(), nr = r.node.getBoundingClientRect();
        return { r, top: rr.top - lr.top, ny: nr.top + nr.height / 2 - lr.top };
      }) };
    } else geo.rail = null;
    const d = currentDress();
    if (d) {
      const br = d.card.getBoundingClientRect();
      shapeFrame(d, br.width, br.height);
      d.dash = null;
      const own = d === fmDress ? lines.filter((item) => item.el.isConnected) : [];
      geo.card = { d, top: br.top - c, h: br.height, lines: own.map((item) => {
        const lr = item.line.getBoundingClientRect(), er = item.el.getBoundingClientRect();
        return { el: item.el, y: lr.bottom - br.top, col: er.left - br.left > br.width * 0.4 ? 1 : 0 };
      }) };
    } else geo.card = null;
    geo.ok = true;
  }
  let applied = null;
  function update() {
    if (still || !scope.alive || !geo.ok) return;
    const vh = window.innerHeight || 1, sy = window.scrollY;
    const c = chapter.getBoundingClientRect().top;
    const room = Math.max(0, document.documentElement.scrollHeight - vh - sy);
    applied = { sy, c, vh };
    if (geo.rail) {
      const R0 = geo.rail, rt = c + R0.top, RH = R0.h;
      const line = Math.max(RAIL_LINE * vh, rt + RH + RAIL_TAIL - room);
      const R = line - rt;
      const exitLine = Math.min(RAIL_EXIT * vh, rt + sy - 1);
      const X = exitLine - rt;
      const bot = clamp(R, 0, RH), top = clamp(X, 0, bot);
      put(rfill, "ft", top, 10);
      put(rfill, "fs", RH > 0 ? (bot - top) / RH : 1);
      for (const row of R0.rows) {
        const on = inOutSine(clamp((R - row.ny + NODE_BAND / 2) / NODE_BAND)) * (1 - inOutSine(clamp((X - row.ny + NODE_BAND / 2) / NODE_BAND)));
        put(row.r.node, "on", on);
        put(row.r.rule, "u", outCubic(clamp((R - row.top) / Math.max(24, row.ny - row.top + 40))));
      }
      put(endRule, "u", outCubic(clamp((R - RH) / RAIL_TAIL)));
    }
    if (geo.card) {
      const K = geo.card, d = K.d, ct = c + K.top, H = K.h;
      const line = Math.max(CARD_LINE * vh, ct + H + CARD_TAIL - room);
      const S = clamp(line - ct, 0, H + CARD_TAIL);
      put(d.fill, "cf", H > 0 ? clamp(S / H) : 1);
      if (!lite) put(d.fill, "sl", 0.9 * clamp(S / 24) * clamp((H + CARD_TAIL - S) / CARD_TAIL));
      if (!lite && d.g) {
        const a = Math.round(arcAt(d.g, S) * 10) / 10;
        if (d.dash !== a) {
          d.dash = a;
          const dash = a >= d.g.total - 0.05 ? "" : `${a} ${Math.ceil(d.g.total + 2)}`;
          for (const p of d.paths) p.style.strokeDasharray = dash;
        }
      }
      for (const item of K.lines) put(item.el, "u", outCubic(clamp((S - item.y - item.col * USTAG) / ULEN)));
    }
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
      update();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        triggers(true);
        finishAll();
      } else if (busy() && now - lastFrame > STALL) finishAll();
      const c = chapter.getBoundingClientRect().top;
      if (!applied || applied.sy !== y || Math.abs(applied.c - c) > 0.5 || applied.vh !== window.innerHeight) update();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
  }
  const relayout = () => {
    const y = window.scrollY;
    grow();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    measure();
    update();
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
      if (chapter.clientWidth === lastW) {
        measure();
        update();
        return;
      }
      lastW = chapter.clientWidth;
      if (widthNow() < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  setLabel("submit", false);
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
  markStatus();
  syncTpl();
  snap();
  prime();
  measure();
  layerReady = true;
  update();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const cardDoneAt = () => {
    const d = currentDress();
    return d ? docTop(d.card) + d.card.offsetHeight + CARD_TAIL + 2 - CARD_LINE * window.innerHeight : 0;
  };
  const railDoneAt = () => liveRows.length && ilist.isConnected ? docTop(ilist) + ilist.offsetHeight + RAIL_TAIL + 2 - RAIL_LINE * window.innerHeight : 0;
  const railLeaveAt = () => liveRows.length && ilist.isConnected ? docTop(ilist) + (geo.rail?.rows[0]?.ny ?? 0) - NODE_BAND / 2 - RAIL_EXIT * window.innerHeight - 2 : Infinity;
  function posFor(key) {
    const vh = window.innerHeight;
    let y;
    if (key === "head") y = docTop(head) - 0.2 * vh;
    else if (key === "info") {
      y = docTop(infoBlk) - 0.25 * vh;
      if (!still) y = Math.max(y, Math.min(railDoneAt(), railLeaveAt()));
    } else {
      const top = docTop(colR), h = colR.offsetHeight;
      y = top + Math.min(h, vh) / 2 - 0.5 * vh;
      if (["filled", "sent", "failed"].includes(key) && !dlOn) y = Math.max(y, docTop(subm) + subm.offsetHeight - 0.86 * vh);
      if (!still && !(key === "download" && narrow)) y = Math.max(y, cardDoneAt(), Math.min(railDoneAt(), railLeaveAt()));
      if (key === "download" && narrow) y = top - 0.3 * vh;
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
    const y = posFor(key);
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  const reveal = (path) => {
    const key = String(path || "");
    settleAll();
    const map = { "form.sent": "sent", "form.failed": "failed", "form.sending": "sending", "form.demoNote": "preview" };
    applyLook(map[key] || null);
    let y;
    if (map[key]) y = posFor("sent");
    else if (/^form\./.test(key)) y = posFor("form");
    else if (/^(info|cta)\./.test(key)) y = posFor("info");
    else y = posFor("head");
    y = Math.min(maxScroll(), Math.max(0, y));
    window.scrollTo({ top: y, behavior: "instant" });
    prevY = eventY = window.scrollY;
    lastEventAt = performance.now();
    update();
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
  setup,
  timeline
};
