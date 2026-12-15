import { clamp } from "./runtime/ease.js";
const MIN_PHASES = 2, MAX_PHASES = 5, DEFAULT_PHASES = 3;
const MIN_TAGS = 1, MAX_TAGS = 6, DEFAULT_TAGS = 4;
const SLOT_KEYS = ["photo1", "photo2", "photo3"];
const SPANS = [["head", 0, 0.784], ["phases", 0.784, 4.274], ["close", 4.274, 6.371]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.45, phases: 0.5, close: 0.6 };
const PREVIEW_POINTS = { head: ["head", 1], phase: ["phases", 0.35], "close-hover": ["close", 0.5], opening: ["phases", 0.24] };
const PUSH_MS = 820, ZOOM_MS = 1100, GROUP_STEP = 140, NUM_AT = 200, NUM_MS = 700, DOT_MS = 220;
const HEAD_MS = 520, HEAD_STEP = 100, CHIP_MS = 300, CHIP_STEP = 60, CHIP_DOT = 180, META_LINE = 500;
const TB_MS = 420, TB_STEP = 80, CELL_MS = 260, CELL_STEP = 50, SQ_MS = 200, DASH_MS = 300;
const PANEL_MS = 700, QM_MS = 360, QT_MS = 480, OPENING_AT = 400;
const READ = 0.35, DRIFT = 28, STICK_TOP = 120;
const JUMP = 0.3, POLL = 150, STALL = 100;
const EASE = "cubic-bezier(.2,.7,.2,1)";
const DEF = {
  paper: "#f5f4ee",
  ink: "#1c1e19",
  muted: "#575b50",
  line: "#d8d7cb",
  line2: "#a9ab9c",
  accent: "#c2d63a",
  accentInk: "#46530f",
  panel: "#dbe87a",
  onPanel: "#1c1e19",
  ph: "#e9e7dc",
  phLine: "#8d907f",
  base: "#fbfaf7",
  text: "#1b1c1a",
  subtle: "#5d5f58",
  rule: "#dddcd5",
  highlight: "#5a7d1e",
  surface: "#efeee8"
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
const lift = (colour, bg, min, end = away(bg)) => {
  if (contrast(colour, bg) >= min) return colour;
  if (contrast(end, bg) < min) return end;
  let lo = 0, hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (contrast(mixRgb(end, colour, mid), bg) >= min) hi = mid;
    else lo = mid;
  }
  return mixRgb(end, colour, hi);
};
const isDark = (rgb) => luminance(rgb) < 0.18;
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const within = (a, b, lo, hi) => {
  const c = contrast(a, b);
  return c >= lo && c <= hi;
};
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, l2, ac, ea, pn, ph, pl;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const subtle = get("subtle");
    mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
    const rule = get("rule");
    ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
    l2 = mixRgb(tx, pg, 0.35);
    ac = get("highlight");
    ea = lift(ac, pg, 4.5);
    if (contrast(ea, pg) < 4.5) ea = tx;
    pn = mixRgb(ac, pg, isDark(pg) ? 0.3 : 0.4);
    if (contrast(pn, pg) < 1.25) pn = lift(pn, pg, 1.25, isDark(pg) ? WHITE : BLACK);
    const surface = get("surface");
    ph = within(surface, pg, 1.03, 1.6) ? surface : mixRgb(tx, pg, 0.05);
    pl = mu;
  } else {
    pg = get("paper");
    const ink = get("ink"), base = get("base"), text = get("text");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
    const muted = get("muted");
    mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
    const line = get("line"), line2 = get("line2");
    ln = within(line, pg, 1.08, 2.6) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
    l2 = within(line2, pg, 1.4, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.35);
    ac = get("accent");
    ea = get("accentInk");
    if (contrast(ea, pg) < 4.5) {
      ea = lift(ea, pg, 4.5);
      if (contrast(ea, pg) < 4.5) ea = tx;
    }
    pn = get("panel");
    if (contrast(pn, pg) < 1.15) {
      pn = mixRgb(lift(ac, pg, 1.6), pg, 0.4);
      if (contrast(pn, pg) < 1.15) pn = lift(pn, pg, 1.25, isDark(pg) ? WHITE : BLACK);
    }
    const p0 = get("ph");
    ph = within(p0, pg, 1.02, 1.6) ? p0 : mixRgb(tx, pg, 0.05);
    pl = get("phLine");
  }
  tx = lift(tx, pg, 7);
  mu = lift(mu, pg, 4.5);
  if (contrast(ac, pg) < 1.6) ac = lift(ac, pg, 1.6);
  let tk = ln;
  if (contrast(ac, tk) < 1.4) tk = contrast(ac, l2) >= 1.4 ? l2 : lift(l2, ac, 1.4);
  const op = lift(best(pn, [get(palette === "theme" ? "text" : "onPanel"), tx, pg]), pn, 4.5);
  const np = contrast(tx, pn) >= 4.5 ? tx : op;
  pl = lift(pl, ph, 3);
  const bf = lift(best(tx, [pg, pn]), tx, 4.5);
  const hb = contrast(bf, ea) >= 4.5 ? ea : tx;
  const out = { pg, tx, mu, ln, l2, ac, tk, ea, pn, op, np, ph, pl, bf, hb };
  for (const key of Object.keys(out)) out[key] = hexOf(out[key]);
  return out;
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Helvetica Neue", "Segoe UI", Arial, system-ui, sans-serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, Georgia, "Iowan Old Style", "Palatino Linotype", serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
const HOV = (sel, body) => `.chapter .pg.hov ${sel},.chapter a.pg:focus-visible ${sel}{${body}}@media (hover:hover){.chapter a.pg:hover ${sel}{${body}}}`;
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:max(112px,calc(clamp(112px,10cqi,150px) * var(--k-d))) clamp(20px,6cqi,96px) calc(clamp(112px,10cqi,150px) * var(--k-d));
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.chapter.narrow{padding:96px 20px calc(96px * var(--k-d))}
.wrap{max-inline-size:1240px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--accent-ink);border-bottom-color:var(--panel)}
.pre{opacity:0}
.head{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;border:0 solid var(--on-panel);border-left-color:var(--ph);border-right-color:var(--ph-line);border-bottom-color:var(--base)}
.hl{grid-column:1/9;grid-row:1;min-inline-size:0}
.nometa .hl,.nometa .tags{grid-column:1/-1}
.eyebrow{margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.title{margin:0;font:500 clamp(44px,5.4cqi,84px)/1 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:break-word;text-wrap:balance}
.summary{margin:24px 0 0;max-inline-size:40ch;font:400 clamp(18px,1.5cqi,22px)/1.45 ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.tags{grid-column:1/9;grid-row:2;display:flex;flex-wrap:wrap;gap:8px;margin:28px 0 0;padding:0;list-style:none;min-inline-size:0}
.tag{display:inline-flex;align-items:center;gap:6px;min-block-size:30px;max-inline-size:100%;padding:5px 14px;box-sizing:border-box;border:1px solid var(--k-tx);border-radius:999px;
  font:500 11.5px/1.25 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.tdot{flex:none;inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-ac)}
.pop0{transform:scale(0)}
.meta{grid-column:10/13;grid-row:1;align-self:end;position:relative;margin:0;min-inline-size:0}
.meta::after{content:"";display:block;block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.mr{position:relative;display:flex;justify-content:space-between;align-items:flex-start;gap:16px;min-block-size:56px;padding:12px 0;box-sizing:border-box}
.mr::before{content:"";position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.undrawn .mr::before,.undrawn::after{transform:scaleX(0)}
.ml{margin:0;flex:none;max-inline-size:45%;font:500 11.5px/1.5 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.mv{margin:0;min-inline-size:0;font:500 16px/1.35 ${BODY};color:var(--k-tx);text-align:right;overflow-wrap:break-word}
.narrow .head{display:block}
.narrow .title{font-size:36px;line-height:1.05;overflow-wrap:anywhere}
.narrow .summary{font-size:17px}
.narrow .meta{margin-top:32px}
.phases{margin-top:calc(120px * var(--k-d));border:0 solid var(--text);border-left-color:var(--subtle);border-right-color:var(--rule);border-bottom-color:var(--highlight)}
.prule{block-size:1px;background:var(--k-ln)}
.ph{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start;margin-top:calc(80px * var(--k-d));margin-bottom:calc(80px * var(--k-d))}
.ph:last-child{margin-bottom:0}
.tb{grid-column:1/5;grid-row:1;min-inline-size:0}
.gr{grid-column:6/13;grid-row:1;min-inline-size:0}
.mirror .tb{grid-column:9/13}
.mirror .gr{grid-column:1/8}
.mid .tb{grid-column:1/6}
.mid .gr{grid-column:6/13}
.mid.mirror .tb{grid-column:8/13}
.mid.mirror .gr{grid-column:1/8}
.tb.stk{position:sticky;top:${STICK_TOP}px}
.narrow .ph{display:block;margin-top:calc(48px * var(--k-d));margin-bottom:calc(48px * var(--k-d))}
.narrow .ph:last-child{margin-bottom:0}
.narrow .gr{margin-top:28px}
.pnum{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);font-variant-numeric:tabular-nums}
.meter{display:flex;gap:4px;margin-top:3px}
.cell{flex:1 1 0;min-inline-size:0;display:flex;flex-direction:column;gap:8px;margin:0;padding:9px 0;border:0;background:none;cursor:pointer;text-align:left;
  font:500 10.5px/14px ${MONO};letter-spacing:.06em;color:var(--k-mu);font-variant-numeric:tabular-nums;transition:color .2s}
.cell.on{color:var(--k-tx)}
.cn{display:block}
.trk{position:relative;display:block;block-size:4px;border-radius:2px;background:var(--k-tk);overflow:hidden;transform-origin:0 50%}
.fill{position:absolute;inset:0;background:var(--k-ac);transform-origin:0 50%;transform:scaleX(0)}
.trk0{transform:scaleX(0)}
.pname{display:flex;align-items:center;gap:10px;margin:19px 0 0;font:500 13px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.sq{flex:none;inline-size:8px;block-size:8px;background:var(--k-ac)}
.phd{margin:12px 0 0;font:500 clamp(28px,2.6cqi,40px)/1.1 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word;text-wrap:balance}
.ptx{margin:18px 0 0;font:400 17px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.pnote{display:flex;align-items:center;gap:10px;margin:20px 0 0;font:400 12px/1.5 ${MONO};color:var(--k-mu);overflow-wrap:anywhere}
.dash{flex:none;inline-size:20px;block-size:1px;background:var(--k-l2);transform-origin:0 50%}
.narrow .phd{font-size:26px}
.narrow .ptx{font-size:16px}
.grp{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;align-items:start}
.fr{position:relative;margin:0;min-inline-size:0;aspect-ratio:var(--ar,4/3);max-block-size:82vh;border-radius:var(--k-r);overflow:clip;background:var(--k-ph)}
.fr>.slot{position:absolute;inset:0;border-radius:inherit}
.fr .slot>img{transform-origin:50% 50%}
.fr.shut{clip-path:inset(0 100% 0 0 round var(--k-r))}
.mirror .fr.shut{clip-path:inset(0 0 0 100% round var(--k-r))}
.fr.shut>.slot{transform:scale(1.06)}
.fr.gone{position:absolute;left:0;top:0;inline-size:0;block-size:0;max-block-size:none;aspect-ratio:auto;overflow:clip;pointer-events:none}
.fr.drop{background:var(--k-ph);box-shadow:inset 0 0 0 1px var(--k-l2)}
.grp>.fr{grid-column:auto}
.x1 .q1,.a3 .q1,.a2 .q1,.b3 .q3,.n1 .q1,.n2 .q1,.n3 .q1,.n2 .q2{grid-column:1/-1}
.a3 .q3,.b3 .q2,.b2 .q2{margin-top:64px}
.a2 .q2{inline-size:60%;justify-self:end}
.c3,.c2{grid-template-columns:minmax(0,3fr) minmax(0,2fr)}
.c3 .q1{grid-row:1/3;align-self:end}
.c3 .q2,.c3 .q3{grid-column:2}
.c2 .q2{align-self:end}
.n2 .q2{inline-size:72%;justify-self:end}
.n3 .q3{margin-top:24px}
.narrow .grp{gap:12px}
.ph0{position:absolute;inset:0;container-type:size;background:var(--k-ph) repeating-linear-gradient(45deg,var(--k-pl) 0 1px,transparent 1px 14px);pointer-events:none}
.ph0s{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible}
.ph0s text{font:500 46cqh/1 ${DISPLAY};fill:none;stroke:var(--k-pl);stroke-width:1.5;stroke-dasharray:2400;stroke-dashoffset:0}
.ph0s.undrawn text{stroke-dashoffset:2400}
.ph0c{position:absolute;top:20px;right:20px;inline-size:28px;block-size:28px;border-radius:50%;background:var(--k-ac)}
.cap{margin:12px 0 0;font:400 11.5px/1.5 ${MONO};color:var(--k-mu);overflow-wrap:anywhere}
.close{margin-top:calc(160px * var(--k-d));border:0 solid var(--surface)}
.close.noq{margin-top:calc(120px * var(--k-d))}
.qp{position:relative;margin:0;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));column-gap:24px;padding:clamp(40px,6cqi,88px);border-radius:calc(var(--k-r) * 3);background:var(--k-pn);color:var(--k-op)}
.qp.shut{clip-path:inset(0 50% 0 50% round calc(var(--k-r) * 3))}
.qm{grid-column:1/3;display:block;font:500 96px/.8 ${DISPLAY};color:var(--k-op);transform-origin:0 0}
.qb{grid-column:3/11;margin:0;min-inline-size:0}
.qt{margin:0;font:400 clamp(24px,2.4cqi,36px)/1.3 ${DISPLAY};color:var(--k-op);overflow-wrap:break-word}
.qby{display:block;margin-top:28px;font:500 12px/1.5 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-op);overflow-wrap:anywhere}
.narrow .qp{display:block;padding:28px}
.narrow .qm{font-size:64px;margin-bottom:8px}
.narrow .qt{font-size:21px}
.pager{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid var(--k-tx)}
.qp+.pager{margin-top:calc(72px * var(--k-d))}
.pager.one{grid-template-columns:minmax(0,1fr)}
.pg{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:16px;min-inline-size:0;min-block-size:clamp(140px,14cqi,200px);padding:28px 24px;box-sizing:border-box;color:var(--k-tx);text-decoration:none}
.pg.next{align-items:flex-end;text-align:right}
.pg+.pg{border-left:1px solid var(--k-ln)}
.pgbg{position:absolute;inset:0;background:var(--k-pn);clip-path:inset(0 100% 0 0);transition:clip-path .38s ${EASE};pointer-events:none}
.next .pgbg{clip-path:inset(0 0 0 100%)}
.plabel{position:relative;font:500 12px/1.4 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu);transition:color .15s;overflow-wrap:anywhere}
.pgn{position:relative;display:flex;align-items:baseline;gap:14px;max-inline-size:100%;font:500 clamp(24px,2.6cqi,40px)/1.1 ${DISPLAY};color:var(--k-tx);transition:transform .38s ${EASE},color .15s}
.pnt{min-inline-size:0;overflow-wrap:break-word}
.parr{flex:none;display:inline-block;transition:transform .38s ${EASE}}
${HOV(".pgbg", "clip-path:inset(0 0 0 0)")}
${HOV(".plabel", "color:var(--k-op)")}
${HOV(".pgn", "color:var(--k-np)")}
${HOV(".prev .pgn", "transform:translateX(-6px)")}
${HOV(".next .pgn", "transform:translateX(6px)")}
${HOV(".prev .parr", "transform:translateX(-6px)")}
${HOV(".next .parr", "transform:translateX(6px)")}
.narrow .pager{grid-template-columns:minmax(0,1fr)}
.narrow .pg+.pg{border-left:0;border-top:1px solid var(--k-ln)}
.narrow .pgn{font-size:26px}
.contact{display:flex;flex-direction:column;align-items:center;text-align:center}
.qp+.contact,.pager+.contact{margin-top:calc(72px * var(--k-d))}
.lead{margin:0 0 20px;max-inline-size:30ch;font:400 clamp(22px,2cqi,30px)/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:52px;max-inline-size:100%;padding:8px 28px;box-sizing:border-box;border-radius:999px;
  background:var(--k-tx);color:var(--k-bf);font:500 15px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .16s}
.btn svg{flex:none;inline-size:14px;block-size:14px;transition:transform .16s}
@media (hover:hover){a.btn:hover{background:var(--k-hb)}a.btn:hover svg{transform:translateX(4px)}a.all:hover{text-decoration-thickness:2px}}
a.btn:focus-visible{background:var(--k-hb)}
.all{margin-top:16px;font:500 14px/1.4 ${BODY};color:var(--k-tx);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;transition:text-decoration-thickness .16s;overflow-wrap:anywhere}
.lead+.all{margin-top:0}
.narrow .btn{align-self:stretch}
.chapter :is(a,button):focus-visible{outline:2px solid var(--k-ea);outline-offset:3px}
.park{position:absolute;top:0;left:-9999px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.still *{transition:none!important}
`;
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const filled = (value) => String(value ?? "").trim().length > 0;
const pad2 = (n) => String(n).padStart(2, "0");
const hasMedia = (entry) => typeof entry?.src === "string" && entry.src.trim().length > 0 || typeof Blob === "function" && entry?.file instanceof Blob;
const artUrl = (name) => new URL(`./media/${name}.svg`, import.meta.url).href;
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const WIDE_RATIOS = { x1: ["4/3"], a2: ["3/2", "4/3"], b2: ["4/5", "4/5"], c2: ["4/5", "1/1"], a3: ["3/2", "4/5", "4/5"], b3: ["4/5", "4/5", "16/9"], c3: ["4/5", "1/1", "1/1"] };
const layoutOf = (count, k, narrow) => {
  if (narrow) return `n${count}`;
  if (count === 1) return "x1";
  return `${"abc"[k % 3]}${count}`;
};
const ratiosOf = (lay, k) => {
  if (lay[0] === "n") {
    const first = k % 3 === 2 ? "4/5" : "4/3";
    return lay === "n1" ? [first] : lay === "n2" ? [first, "4/3"] : [first, "4/5", "4/5"];
  }
  return WIDE_RATIOS[lay];
};
function modeOf(width) {
  if (width < 760) return "n";
  const content = Math.min(1240, width - 2 * clamp(width * 0.06, 20, 96));
  return content >= 1e3 ? "w" : "m";
}
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 4, 0, 24);
  const mirror = motion.mirror === true;
  const stickyOn = motion.sticky !== false;
  const driftOn = motion.drift !== false;
  const pagerOn = motion.pager !== false;
  const h1 = motion.headingLevel !== "h2";
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `pm${++uid}`;
  const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
  const mode = modeOf(widthNow());
  const narrow = mode === "n", wide = mode === "w";
  const phases = (Array.isArray(config.phases) ? config.phases : []).slice(0, MAX_PHASES).map((p, k) => ({ p, k })).filter(({ p }) => p && typeof p === "object" && (filled(p.name) || filled(p.heading) || filled(p.text)));
  const n = phases.length;
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  for (const [cls, on] of [["narrow", narrow], ["wide", wide], ["mid", mode === "m"], ["still", still], ["lite", lite], ["mirror", mirror]]) chapter.classList.toggle(cls, on);
  const vars = {
    "--k-pg": plan.pg,
    "--k-tx": plan.tx,
    "--k-mu": plan.mu,
    "--k-ln": plan.ln,
    "--k-l2": plan.l2,
    "--k-ac": plan.ac,
    "--k-tk": plan.tk,
    "--k-ea": plan.ea,
    "--k-pn": plan.pn,
    "--k-op": plan.op,
    "--k-np": plan.np,
    "--k-ph": plan.ph,
    "--k-pl": plan.pl,
    "--k-bf": plan.bf,
    "--k-hb": plan.hb,
    "--k-d": String(density),
    "--k-r": `${radius}px`
  };
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  if (filled(config.title)) chapter.setAttribute("aria-labelledby", `${id}-t`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const park = make("div", "park");
  park.setAttribute("aria-hidden", "true");
  chapter.append(park);
  const parkText = (path) => {
    if (filled(readPath(config, path))) park.append(ctx.text("span", "", path));
  };
  const say = (key) => String(config.a11y?.[key] ?? "").trim();
  const fillIn = (tpl, vars2) => Object.entries(vars2).reduce((s, [k, v]) => s.split(`{${k}}`).join(String(v)), tpl);
  for (const key of ["phases", "goTo", "photo", "pager"]) parkText(`a11y.${key}`);
  const running = /* @__PURE__ */ new Set();
  let lastFrame = performance.now(), stopLoop = null;
  const startLoop = () => {
    lastFrame = performance.now();
    if (stopLoop) return;
    stopLoop = scope.loop(() => {
      lastFrame = performance.now();
      if (!running.size) {
        stopLoop?.();
        stopLoop = null;
      }
    });
  };
  scope.add(() => {
    for (const a of [...running]) a.cancel();
    running.clear();
  });
  function anim(u, el, frames, duration, delay = 0, easing = EASE, extra = {}) {
    const a = el.animate(frames, { duration, delay, easing, fill: "backwards", ...extra });
    running.add(a);
    u.anims.add(a);
    const end = () => {
      running.delete(a);
      u.anims.delete(a);
      if (!u.anims.size && u.state === "run") done(u);
    };
    a.addEventListener("finish", end);
    a.addEventListener("cancel", end);
    startLoop();
    return a;
  }
  const rise = (px) => [{ opacity: 0, transform: `translateY(${px}px)` }, { opacity: 1, transform: "none" }];
  const units = [];
  const unit = (key, el, opts) => {
    const u = { key, el, need: opts.need ?? 0.2, group: opts.group || null, pend: opts.pend, clear: opts.clear, build: opts.build, state: "idle", anims: /* @__PURE__ */ new Set() };
    units.push(u);
    return u;
  };
  const liteUnit = (key, el, need) => unit(key, el, { need, pend() {
    el.classList.add("pre");
  }, clear() {
    el.classList.remove("pre");
  }, build(u, at) {
    anim(u, el, rise(12), TB_MS, at);
  } });
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  wrap.append(head);
  const hl = make("div", "hl");
  head.append(hl);
  const riseParts = [];
  if (filled(config.eyebrow)) {
    const e = ctx.text("p", "eyebrow", "eyebrow");
    hl.append(e);
    riseParts.push(e);
  }
  const title = ctx.text(h1 ? "h1" : "h2", "title", "title");
  title.id = `${id}-t`;
  hl.append(title);
  riseParts.push(title);
  if (filled(config.summary)) {
    const s = ctx.text("p", "summary", "summary");
    hl.append(s);
    riseParts.push(s);
  }
  const metaRows = [0, 1].filter((i) => filled(config.meta?.[i]?.value));
  let dl = null;
  const metaText = [];
  if (metaRows.length) {
    dl = make("dl", "meta");
    for (const i of metaRows) {
      const row = make("div", "mr");
      const dt = filled(config.meta[i].label) ? ctx.text("dt", "ml", `meta.${i}.label`) : make("dt", "ml");
      const dd = ctx.text("dd", "mv", `meta.${i}.value`);
      row.append(dt, dd);
      dl.append(row);
      metaText.push(dt, dd);
    }
    head.append(dl);
  } else head.classList.add("nometa");
  for (const i of [0, 1]) if (!metaRows.includes(i)) parkText(`meta.${i}.label`);
  const tagList = (Array.isArray(config.tags) ? config.tags : []).slice(0, MAX_TAGS).map((t, k) => ({ t, k })).filter(({ t }) => filled(t?.text));
  const chips = [];
  if (tagList.length) {
    const ul = make("ul", "tags");
    for (const { k } of tagList) {
      const li = make("li", "tag");
      const dot = make("span", "tdot");
      dot.setAttribute("aria-hidden", "true");
      li.append(dot, ctx.text("span", "", `tags.${k}.text`));
      ul.append(li);
      chips.push({ li, dot });
    }
    head.append(ul);
  }
  if (lite) liteUnit("head", head, 0);
  else unit("head", head, {
    need: 0,
    pend() {
      for (const p of [...riseParts, ...metaText]) p.classList.add("pre");
      for (const c of chips) {
        c.li.classList.add("pre");
        c.dot.classList.add("pop0");
      }
      dl?.classList.add("undrawn");
    },
    clear() {
      for (const p of [...riseParts, ...metaText]) p.classList.remove("pre");
      for (const c of chips) {
        c.li.classList.remove("pre");
        c.dot.classList.remove("pop0");
      }
      dl?.classList.remove("undrawn");
    },
    build(u, at) {
      riseParts.forEach((p, i) => anim(u, p, rise(16), HEAD_MS, at + i * HEAD_STEP));
      const chipAt = at + riseParts.length * HEAD_STEP;
      chips.forEach((c, i) => {
        anim(u, c.li, [{ opacity: 0, transform: "translateX(-8px)" }, { opacity: 1, transform: "none" }], CHIP_MS, chipAt + i * CHIP_STEP);
        anim(u, c.dot, [{ transform: "scale(0)" }, { transform: "scale(1.25)", offset: 0.7 }, { transform: "none" }], CHIP_DOT, chipAt + i * CHIP_STEP + CHIP_MS, "ease-out");
      });
      if (dl) {
        const rows2 = [...dl.children];
        rows2.forEach((row, i) => {
          anim(u, row, [{ transform: "scaleX(0)" }, { transform: "none" }], META_LINE, at + 120 + i * 140, EASE, { pseudoElement: "::before" });
          for (const t of row.children) anim(u, t, rise(10), TB_MS, at + 320 + i * 140);
        });
        anim(u, dl, [{ transform: "scaleX(0)" }, { transform: "none" }], META_LINE, at + 120 + rows2.length * 140, EASE, { pseudoElement: "::after" });
      }
    }
  });
  const phaseBox = make("div", "phases");
  phaseBox.dataset.actBlock = "phases";
  wrap.append(phaseBox);
  const rows = [];
  const phaseTag = h1 ? "h2" : "h3";
  phases.forEach(({ p, k }, i) => {
    const rule = make("div", "prule");
    rule.setAttribute("aria-hidden", "true");
    phaseBox.append(rule);
    const sec = make("section", "ph");
    sec.setAttribute("aria-labelledby", `${id}-h${i}`);
    phaseBox.append(sec);
    const tb = make("div", "tb");
    sec.append(tb);
    const pnum = make("p", "pnum");
    if (filled(config.phaseWord)) {
      const word = ctx.text("span", "", "phaseWord");
      if (i > 0) {
        word.removeAttribute("data-field");
        word.dataset.fieldCopy = "phaseWord";
        word.setAttribute("aria-hidden", "true");
      }
      pnum.append(word, document.createTextNode(" "));
    }
    pnum.append(document.createTextNode(`${pad2(i + 1)} / ${pad2(n)}`));
    tb.append(pnum);
    const nav = make("nav", "meter");
    if (say("phases")) nav.setAttribute("aria-label", say("phases"));
    const cells = [];
    for (let j = 0; j < n; j++) {
      const b = make("button", "cell");
      b.type = "button";
      b.id = `${id}-b${i}-${j}`;
      b.setAttribute("aria-label", say("goTo") ? fillIn(say("goTo"), { n: j + 1, total: n }) : `${j + 1} / ${n}`);
      b.setAttribute("aria-labelledby", [b.id, filled(phases[j].p.name) ? `${id}-n${j}` : "", filled(phases[j].p.heading) ? `${id}-h${j}` : ""].filter(Boolean).join(" "));
      if (j === i) b.setAttribute("aria-current", "step");
      const cn = make("span", "cn", pad2(j + 1));
      cn.setAttribute("aria-hidden", "true");
      const trk = make("span", "trk");
      trk.setAttribute("aria-hidden", "true");
      const fill = make("span", "fill");
      trk.append(fill);
      b.append(cn, trk);
      scope.listen(b, "click", () => jumpTo(j));
      nav.append(b);
      cells.push({ b, cn, trk, fill, f: -1 });
    }
    tb.append(nav);
    const pname = make("p", "pname");
    const sq = make("span", "sq");
    sq.setAttribute("aria-hidden", "true");
    pname.append(sq);
    if (filled(p.name)) {
      const s = ctx.text("span", "", `phases.${k}.name`);
      s.id = `${id}-n${i}`;
      pname.append(s);
    }
    tb.append(pname);
    const hd = ctx.text(phaseTag, "phd", `phases.${k}.heading`);
    hd.id = `${id}-h${i}`;
    tb.append(hd);
    const parts = [hd];
    if (filled(p.text)) {
      const t = ctx.text("p", "ptx", `phases.${k}.text`);
      tb.append(t);
      parts.push(t);
    }
    let dash = null;
    if (filled(p.note)) {
      const note = make("p", "pnote");
      dash = make("span", "dash");
      dash.setAttribute("aria-hidden", "true");
      note.append(dash, ctx.text("span", "", `phases.${k}.note`));
      tb.append(note);
      parts.push(note);
    }
    const gr = make("div", "gr");
    sec.append(gr);
    const grp = make("div", "grp");
    gr.append(grp);
    const frames = SLOT_KEYS.map((key, s) => {
      const path = `phases.${k}.${key}`;
      const entry = p[key];
      const on = s === 0 || hasMedia(entry);
      const fr = make("figure", "fr");
      const box = ctx.slot(path, {});
      const img = box.querySelector("img,video");
      if (img?.localName === "img") {
        const src = typeof entry?.src === "string" ? entry.src.trim() : "";
        if (!hasMedia(entry)) {
          img.src = BLANK;
          img.alt = "";
        } else if (/^media\/[\w-]+\.svg$/.test(src)) img.src = new URL(`./${src}`, import.meta.url).href;
      }
      fr.append(box);
      let ph0 = null;
      if (s === 0 && !hasMedia(entry)) {
        ph0 = make("div", "ph0");
        ph0.setAttribute("aria-hidden", "true");
        ph0.innerHTML = `<svg class="ph0s" aria-hidden="true"><text x="9%" y="86%">${pad2(i + 1)}</text></svg><span class="ph0c"></span>`;
        box.append(ph0);
      }
      grp.append(fr);
      return { s, path, entry, on, open: false, fr, box, img, ph0, ratio: hasMedia(entry) ? ctx.ratio(path) : null };
    });
    let cap = null;
    if (filled(p.caption)) {
      cap = ctx.text("p", "cap", `phases.${k}.caption`);
      gr.append(cap);
    }
    const row = { i, k, p, sec, tb, gr, grp, cells, pnum, parts, sq, dash, frames, cap, top: 0, h: 0, reached: null, cover: 1 };
    rows.push(row);
    arrange(row);
    if (lite) liteUnit(`t${k}`, tb, 0.2);
    else unit(`t${k}`, sec, {
      need: 0.2,
      pend() {
        for (const el of [pnum, ...parts]) el.classList.add("pre");
        for (const c of cells) {
          c.trk.classList.add("trk0");
          c.cn.classList.add("pre");
        }
        sq.classList.add("pop0");
        dash?.classList.add("trk0");
      },
      clear() {
        for (const el of [pnum, ...parts]) el.classList.remove("pre");
        for (const c of cells) {
          c.trk.classList.remove("trk0");
          c.cn.classList.remove("pre");
        }
        sq.classList.remove("pop0");
        dash?.classList.remove("trk0");
      },
      build(u, at) {
        anim(u, pnum, rise(12), TB_MS, at);
        cells.forEach((c, j) => {
          anim(u, c.trk, [{ transform: "scaleX(0)" }, { transform: "none" }], CELL_MS, at + 60 + j * CELL_STEP);
          anim(u, c.cn, [{ opacity: 0 }, { opacity: 1 }], CELL_MS, at + 60 + j * CELL_STEP, "linear");
        });
        anim(u, sq, [{ transform: "scale(0)" }, { transform: "scale(1.3)", offset: 0.7 }, { transform: "none" }], SQ_MS, at + 200, "ease-out");
        parts.forEach((el, j) => anim(u, el, rise(12), TB_MS, at + 260 + j * TB_STEP));
        if (dash) anim(u, dash, [{ transform: "scaleX(0)" }, { transform: "none" }], DASH_MS, at + 260 + (parts.length - 1) * TB_STEP + 120);
      }
    });
    const group = { nextAt: 0 };
    const shown = frames.filter((f) => f.on);
    shown.forEach((f, order) => {
      const last = order === shown.length - 1;
      if (lite) {
        const u = liteUnit(`f${k}-${f.s}`, f.fr, 0.2);
        if (last && cap) {
          const pend2 = u.pend, clear = u.clear;
          u.pend = () => {
            pend2();
            cap.classList.add("pre");
          };
          u.clear = () => {
            clear();
            cap.classList.remove("pre");
          };
          const build = u.build;
          u.build = (uu, at) => {
            build(uu, at);
            anim(uu, cap, rise(12), TB_MS, at);
          };
        }
        return;
      }
      const svgEl = f.ph0?.querySelector(".ph0s"), dot = f.ph0?.querySelector(".ph0c");
      unit(`f${k}-${f.s}`, f.fr, {
        need: 0.2,
        group,
        pend() {
          f.fr.classList.add("shut");
          svgEl?.classList.add("undrawn");
          dot?.classList.add("pop0");
          if (last) cap?.classList.add("pre");
        },
        clear() {
          f.fr.classList.remove("shut");
          svgEl?.classList.remove("undrawn");
          dot?.classList.remove("pop0");
          if (last) cap?.classList.remove("pre");
        },
        build(u, at) {
          const r = `round ${radius}px`;
          const from = mirror && !narrow ? `inset(0 0 0 100% ${r})` : `inset(0 100% 0 0 ${r})`;
          anim(u, f.fr, [{ clipPath: from }, { clipPath: `inset(0 0 0 0 ${r})` }], PUSH_MS, at);
          anim(u, f.box, [{ transform: "scale(1.06)" }, { transform: "none" }], ZOOM_MS, at);
          if (svgEl) anim(u, svgEl.firstElementChild, [{ strokeDashoffset: 2400 }, { strokeDashoffset: 0 }], NUM_MS, at + NUM_AT, "cubic-bezier(.3,.6,.15,1)");
          if (dot) anim(u, dot, [{ transform: "scale(0)" }, { transform: "scale(1.2)", offset: 0.7 }, { transform: "none" }], DOT_MS, at + 520, "ease-out");
          if (last && cap) anim(u, cap, rise(12), TB_MS, at + 480);
        }
      });
    });
  });
  function arrange(row) {
    const live = row.frames.filter((f) => f.on || f.open);
    const lay = layoutOf(live.length, row.i, narrow);
    const ratios = ratiosOf(lay, row.i);
    row.grp.className = `grp ${lay}`;
    for (const f of row.frames) {
      const at = live.indexOf(f);
      f.fr.className = at < 0 ? "fr gone" : `fr q${at + 1}${f.open && !f.on ? " drop" : ""}`;
      if (at < 0) {
        f.fr.setAttribute("aria-hidden", "true");
        f.fr.style.removeProperty("--ar");
        continue;
      }
      f.fr.removeAttribute("aria-hidden");
      let ar = ratios[at];
      if (f.ratio) ar = String(clamp(f.ratio, 0.6, 3.2));
      f.fr.style.setProperty("--ar", ar);
      if (f.img?.localName === "img" && hasMedia(f.entry) && !filled(f.entry?.alt)) {
        const name = filled(row.p.caption) ? String(row.p.caption) : String(row.p.heading ?? "");
        f.img.alt = say("photo") ? fillIn(say("photo"), { name, n: at + 1, total: live.length }) : name;
      }
      if (f.ph0) f.box.setAttribute("aria-hidden", "true");
    }
  }
  const close = make("div", "close");
  close.dataset.actBlock = "close";
  wrap.append(close);
  const quoteOn = filled(config.result?.quote);
  if (!quoteOn) {
    close.classList.add("noq");
    parkText("result.quote");
    parkText("result.by");
  }
  let qp = null;
  if (quoteOn) {
    qp = make("figure", "qp");
    const qm = make("span", "qm", "“");
    qm.setAttribute("aria-hidden", "true");
    const bq = make("blockquote", "qb");
    const qt = ctx.text("p", "qt", "result.quote");
    bq.append(qt);
    qp.append(qm, bq);
    let qby = null;
    if (filled(config.result?.by)) {
      qby = ctx.text("figcaption", "qby", "result.by");
      bq.after(qby);
      qby.style.gridColumn = "3/11";
    }
    close.append(qp);
    if (lite) liteUnit("quote", qp, 0.25);
    else unit("quote", qp, {
      need: 0.25,
      pend() {
        qp.classList.add("shut");
        qm.classList.add("pop0");
        qt.classList.add("pre");
        qby?.classList.add("pre");
      },
      clear() {
        qp.classList.remove("shut");
        qm.classList.remove("pop0");
        qt.classList.remove("pre");
        qby?.classList.remove("pre");
      },
      build(u, at) {
        const R = `round ${radius * 3}px`;
        anim(u, qp, [{ clipPath: `inset(0 50% 0 50% ${R})` }, { clipPath: `inset(0 0 0 0 ${R})` }], PANEL_MS, at);
        anim(u, qm, [{ transform: "scale(.6)" }, { transform: "none" }], QM_MS, at + 240);
        anim(u, qt, rise(12), QT_MS, at + 300);
        if (qby) anim(u, qby, rise(12), TB_MS, at + 560);
      }
    });
  }
  const pagerCells = [];
  const sides = pagerOn ? ["prev", "next"].filter((key) => filled(config[key]?.name)) : [];
  if (!pagerOn || sides.length < 2) {
    for (const key of ["prev", "next"]) if (!sides.includes(key)) {
      parkText(`${key}.label`);
      parkText(`${key}.name`);
    }
  }
  let pager = null;
  if (sides.length) {
    pager = make("nav", sides.length === 1 ? "pager one" : "pager");
    if (say("pager")) pager.setAttribute("aria-label", say("pager"));
    for (const key of sides) {
      const href = ctx.href(`${key}.link`);
      const a = make(href ? "a" : "div", `pg ${key}`);
      if (href) a.setAttribute("href", href);
      const bg = make("span", "pgbg");
      bg.setAttribute("aria-hidden", "true");
      a.append(bg);
      if (filled(config[key]?.label)) a.append(ctx.text("span", "plabel", `${key}.label`));
      else a.append(make("span", "plabel"));
      const name = make("span", "pgn");
      const arr = make("span", "parr", key === "prev" ? "←" : "→");
      arr.setAttribute("aria-hidden", "true");
      const t = ctx.text("span", "pnt", `${key}.name`);
      if (key === "prev") name.append(arr, t);
      else name.append(t, arr);
      a.append(name);
      pager.append(a);
      pagerCells.push(a);
    }
    close.append(pager);
    if (lite) liteUnit("pager", pager, 0.2);
    else unit("pager", pager, {
      need: 0.2,
      pend() {
        for (const a of pagerCells) a.classList.add("pre");
      },
      clear() {
        for (const a of pagerCells) a.classList.remove("pre");
      },
      build(u, at) {
        pagerCells.forEach((a, j) => anim(u, a, rise(12), TB_MS, at + j * 100));
      }
    });
  }
  const contactParts = [];
  if (filled(config.contact?.lead) || filled(config.contact?.text) || filled(config.all?.text)) {
    const box = make("div", "contact");
    if (filled(config.contact?.lead)) {
      const l = ctx.text("p", "lead", "contact.lead");
      box.append(l);
      contactParts.push(l);
    }
    if (filled(config.contact?.text)) {
      const href = ctx.href("contact.link");
      const a = make(href ? "a" : "span", "btn");
      if (href) a.setAttribute("href", href);
      a.append(ctx.text("span", "", "contact.text"));
      a.insertAdjacentHTML("beforeend", ARROW);
      box.append(a);
      contactParts.push(a);
    }
    if (filled(config.all?.text)) {
      const href = ctx.href("all.link");
      const a = ctx.text(href ? "a" : "span", "all", "all.text");
      if (href) a.setAttribute("href", href);
      box.append(a);
      contactParts.push(a);
    }
    close.append(box);
    if (lite) liteUnit("contact", box, 0.2);
    else unit("contact", box, {
      need: 0.2,
      pend() {
        for (const el of contactParts) el.classList.add("pre");
      },
      clear() {
        for (const el of contactParts) el.classList.remove("pre");
      },
      build(u, at) {
        contactParts.forEach((el, j) => anim(u, el, rise(12), TB_MS, at + j * TB_STEP));
      }
    });
  }
  for (const u of units) if (memo.has(u.key)) u.state = "done";
  function pend(u) {
    if (u.state !== "idle" || still) return;
    u.state = "wait";
    u.pend();
  }
  function play(u, delay = 0) {
    if (u.state === "idle") pend(u);
    if (u.state !== "wait") return;
    u.state = "run";
    memo.add(u.key);
    u.clear();
    u.build(u, delay);
    if (!u.anims.size) done(u);
  }
  function done(u) {
    if (u.state === "done") return;
    u.state = "done";
    memo.add(u.key);
    for (const a of [...u.anims]) {
      running.delete(a);
      try {
        a.finish();
      } catch {
        a.cancel();
      }
    }
    u.anims.clear();
    u.clear();
  }
  const exposure = (el) => {
    const r = el.getBoundingClientRect(), vh = window.innerHeight;
    if (!(r.height > 0)) return 0;
    return (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / Math.min(r.height, vh);
  };
  function scan(instant) {
    const vh = window.innerHeight, now = performance.now();
    for (const u of units) {
      if (u.state === "done" || u.state === "frozen") continue;
      const r = u.el.getBoundingClientRect();
      if (r.bottom <= 0 || instant && r.top < vh) {
        if (u.state === "run" || u.state === "wait" || u.state === "idle") {
          if (u.state === "idle") u.state = "wait";
          done(u);
        }
        continue;
      }
      if (u.state === "run") continue;
      if (r.top >= vh) {
        pend(u);
        continue;
      }
      if (exposure(u.el) >= u.need || u.need === 0) {
        let delay = 0;
        if (u.group) {
          delay = Math.max(0, u.group.nextAt - now);
          u.group.nextAt = now + delay + GROUP_STEP;
        }
        play(u, delay);
      } else pend(u);
    }
  }
  function finishAll() {
    for (const u of units) if (u.state === "run") done(u);
  }
  function paintRows() {
    const vh = window.innerHeight, line = READ * vh;
    const f = rows.map((row) => {
      if (still) return 0;
      const r = row.sec.getBoundingClientRect();
      return { f: clamp((line - r.top) / Math.max(1, r.height), 0, 1), reached: r.top <= line };
    });
    rows.forEach((row) => {
      const own = still ? null : f[row.i];
      row.cells.forEach((c, j) => {
        const value = still ? j <= row.i ? 1 : 0 : j < row.i ? 1 : j > row.i ? 0 : own.f;
        if (Math.abs(value - c.f) > 5e-4) {
          c.f = value;
          c.fill.style.transform = `scaleX(${value.toFixed(4)})`;
        }
      });
      const reached = still || own.reached;
      if (reached !== row.reached) {
        row.reached = reached;
        row.cells[row.i].b.classList.toggle("on", reached);
      }
      if (driftLive) {
        const g = row.grp.getBoundingClientRect();
        const t = clamp((vh - g.top) / (vh + g.height), 0, 1);
        const dy = DRIFT - 2 * DRIFT * t;
        for (const fm of row.frames) {
          if (!fm.on || fm.fr.classList.contains("q1") || !fm.img) continue;
          fm.img.style.transform = `translateY(${dy.toFixed(2)}px) scale(${fm.cover.toFixed(4)})`;
        }
      }
    });
  }
  const driftLive = driftOn && !narrow && !still && !lite;
  function measure() {
    const vh = window.innerHeight;
    for (const row of rows) {
      row.tb.classList.remove("stk");
      if (wide && stickyOn && !still && vh >= 620 && row.tb.offsetHeight < vh - 160) row.tb.classList.add("stk");
      for (const fm of row.frames) {
        fm.cover = 1;
        if (!driftLive || !fm.img) continue;
        const h = fm.fr.offsetHeight;
        if (fm.on && !fm.fr.classList.contains("q1") && h > 0) fm.cover = 1 + (2 * DRIFT + 2) / h;
        else fm.img.style.removeProperty("transform");
      }
    }
  }
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function jumpTo(j) {
    const row = rows[j];
    if (!row) return;
    const y = clamp(docTop(row.sec) - (STICK_TOP + 24), 0, maxScroll());
    window.scrollTo({ top: y, behavior: still ? "instant" : "smooth" });
  }
  const openingUnit = units.find((u) => u.key === `f${phases[0]?.k}-0`) || null;
  let frozenY = 0;
  function freeze() {
    const u = openingUnit;
    if (!u || still || lite) return;
    for (const a of [...u.anims]) {
      running.delete(a);
      a.cancel();
    }
    u.anims.clear();
    u.state = "run";
    u.clear();
    u.build(u, 0);
    for (const a of u.anims) {
      running.delete(a);
      a.pause();
      a.currentTime = OPENING_AT;
    }
    u.state = "frozen";
  }
  function unfreeze() {
    if (openingUnit?.state === "frozen") {
      openingUnit.state = "run";
      done(openingUnit);
    }
  }
  const openSlot = (row, fm) => {
    if (fm.on || fm.open) return;
    fm.open = true;
    arrange(row);
    measure();
    paintRows();
  };
  const closeSlot = (row, fm) => {
    if (!fm.open) return;
    fm.open = false;
    arrange(row);
    measure();
    paintRows();
  };
  const closeAllSlots = () => {
    for (const row of rows) for (const fm of row.frames) closeSlot(row, fm);
  };
  if (typeof MutationObserver === "function") {
    for (const row of rows) for (const fm of row.frames) {
      if (fm.on) continue;
      let picked = false;
      const mo = new MutationObserver(() => {
        const now = fm.box.classList.contains("is-picked");
        if (now && !picked) openSlot(row, fm);
        if (picked && !now) closeSlot(row, fm);
        picked = now;
      });
      mo.observe(fm.box, { attributes: true, attributeFilter: ["class"] });
      scope.observe(mo);
    }
  }
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  function update(force) {
    const vh = window.innerHeight, y = window.scrollY;
    const instant = force || Math.abs(y - prevY) > JUMP * vh;
    prevY = y;
    if (openingUnit?.state === "frozen" && Math.abs(y - frozenY) > 4) unfreeze();
    if (!still) scan(instant);
    paintRows();
  }
  scope.listen(window, "scroll", () => {
    eventY = window.scrollY;
    lastEventAt = performance.now();
    update(false);
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
      eventY = y;
      lastEventAt = now;
      update(true);
    } else if (running.size && now - lastFrame > STALL) finishAll();
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  let lastW = -1, lastVh = -1;
  function relayout() {
    const y = window.scrollY;
    lastW = chapter.clientWidth;
    lastVh = window.innerHeight;
    measure();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    paintRows();
  }
  const modeChanged = () => modeOf(widthNow()) !== mode;
  scope.listen(window, "resize", () => {
    if (modeChanged()) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  });
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      if (chapter.clientWidth !== lastW && modeChanged()) {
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
  lastW = chapter.clientWidth;
  measure();
  if (!still) {
    const vh = window.innerHeight;
    for (const u of units) {
      if (u.state === "done") continue;
      const r = u.el.getBoundingClientRect();
      if (r.bottom <= 0) {
        u.state = "wait";
        done(u);
      } else if (r.top < vh) play(u, 0);
      else pend(u);
    }
  }
  paintRows();
  function settle(except) {
    for (const el of pagerCells) el.classList.remove("hov");
    closeAllSlots();
    for (const u of units) if (u !== except) {
      if (u.state === "frozen") {
        u.state = "run";
      }
      if (u.state !== "done") {
        if (u.state === "idle") u.state = "wait";
        done(u);
      }
    }
  }
  function posFor(key) {
    const vh = window.innerHeight, bottom = docTop(chapter) + chapter.offsetHeight, first = rows[0];
    let y;
    if (key === "head") y = docTop(head) - 0.2 * vh;
    else if (key === "phases") y = first ? docTop(first.sec) - 0.25 * vh : docTop(phaseBox) - 0.3 * vh;
    else if (key === "phase") y = first ? docTop(first.sec) + 0.5 * first.sec.offsetHeight - READ * vh : docTop(phaseBox);
    else if (key === "opening") {
      const fr = first?.frames[0].fr;
      y = fr ? docTop(fr) + Math.min(fr.offsetHeight, vh) * 0.5 - 0.5 * vh : docTop(phaseBox);
    } else if (key === "close") y = docTop(close) - 0.3 * vh;
    else y = docTop(pager || close) - 0.45 * vh;
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    const opening = key === "opening" && openingUnit && !still && !lite;
    settle(opening ? openingUnit : null);
    measure();
    if (opening) freeze();
    if (key === "close-hover") {
      const nx = pagerCells.find((a) => a.classList.contains("next")) || pagerCells[0];
      nx?.classList.add("hov");
    }
    const y = posFor(key);
    prevY = eventY = frozenY = y;
    lastEventAt = performance.now();
    return y;
  }
  function go(y) {
    y = clamp(y, 0, maxScroll());
    window.scrollTo({ top: y, behavior: "instant" });
    prevY = eventY = frozenY = window.scrollY;
    lastEventAt = performance.now();
    paintRows();
  }
  function reveal(path) {
    const key = String(path || "");
    const vh = window.innerHeight;
    settle(null);
    measure();
    const m = /^phases\.(\d+)(?:\.(\w+))?/.exec(key);
    if (m) {
      const row = rows.find((r) => r.k === Number(m[1])) || rows[0];
      if (!row) {
        go(posFor("phases"));
        return;
      }
      const fm = row.frames.find((f) => f.path === key);
      if (fm) {
        openSlot(row, fm);
        go(docTop(fm.fr) + Math.min(fm.fr.offsetHeight, vh) / 2 - vh / 2);
      } else go(docTop(row.sec) + 0.5 * row.sec.offsetHeight - READ * vh);
    } else if (key === "phaseWord" || key === "a11y.phases" || key === "a11y.goTo" || key === "a11y.photo") go(posFor("phase"));
    else if (key === "a11y.pager") go(posFor("close"));
    else if (/^result\./.test(key)) go(qp ? docTop(qp) + qp.offsetHeight / 2 - vh / 2 : posFor("close"));
    else if (/^(prev|next)\./.test(key)) {
      const cell = pagerCells.find((a) => a.classList.contains(key.split(".")[0]));
      cell?.classList.add("hov");
      go(posFor("close-hover"));
    } else if (/^(contact|all)\./.test(key)) {
      const c = close.querySelector(".contact") || close;
      go(docTop(c) + c.offsetHeight / 2 - vh / 2);
    } else go(posFor("head"));
  }
  return { reveal, refresh() {
    relayout();
  }, locate };
}
function readPath(object, path) {
  return path.split(".").reduce((value, key) => value?.[key], object);
}
export {
  ACT_FOCUS,
  DEF,
  DEFAULT_PHASES,
  DEFAULT_TAGS,
  MAX_PHASES,
  MAX_TAGS,
  MIN_PHASES,
  MIN_TAGS,
  PREVIEW_POINTS,
  SLOT_KEYS,
  artUrl,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  modeOf,
  setup,
  timeline
};
