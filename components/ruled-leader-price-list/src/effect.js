import { clamp, segment, outCubic, inOutSine } from "./runtime/ease.js";
const MAX_CATS = 6;
const DEFAULT_CATS = 3;
const SLOTS = 12;
const ITEM_KEYS = ["name", "price", "meta", "tag", "desc"];
const SPANS = [["head", 0, 0.75], ["list", 0.75, 2.3], ["leave", 2.3, 2.79]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.85, list: 0.45, leave: 0.4 };
const PREVIEW_POINTS = { list: ["list", 0.2], "row-hover": ["list", 0.2], tabs: ["list", 0.45] };
const IN = 0.94, DONE = 0.74;
const LEAD_END = 0.72;
const LAND_FROM = 0.6, LAND_TO = 0.9;
const RULE_FROM = 0.25;
const PEN = 0.94;
const HEAD_IN = 1, HEAD_DONE = 0.5;
const HR_IN = 0.98, HR_DONE = 0.66;
const ER_IN = 0.8, ER_DONE = 0.45;
const LAND_PX = 9, INTRO_PX = 28, DRIFT = 0.07, DRIFT_PX = 22, FOOT_PX = 20, TRAIL = 56;
const ROW_STEP = 35, COL_STEP = 40, LAST_START = 580;
const TEXT_LEAD = 120, TEXT_MS = 360, TEXT_PX = 8, ASIDE_MS = 420, ASIDE_PX = 10, ASIDE_STEP = 60, RULE_MS = 420;
const OUT_MS = 160, OUT_PX = 6, HEIGHT_MS = 280, LITE_MS = 480, LITE_PX = 12;
const POLL = 150, STALL = 100;
const RISE_EASE = "cubic-bezier(.2,.7,.2,1)", LINE_EASE = "cubic-bezier(.3,.6,.15,1)", SWEEP_EASE = "cubic-bezier(.16,1,.3,1)";
const seg = (t, a, b) => segment(t, a, b);
const bump = (t, lo, hi) => clamp(t / lo) * clamp((1 - t) / hi);
const DEF = {
  paper: "#f7f2e9",
  ink: "#1f2b45",
  muted: "#56607a",
  line: "#cdd3df",
  line2: "#9aa4b8",
  accent: "#2c6e8a",
  tint: "#e4ebf2",
  base: "#faf8f4",
  surface: "#ffffff",
  text: "#1a1c21",
  subtle: "#5d616b",
  rule: "#dcd8d0",
  highlight: "#a4572a"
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
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, l2, ac, tn;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    ac = lift(get("highlight"), pg, 3);
    const sf = get("surface");
    tn = mixRgb(ac, within(sf, pg, 1, 1.25) ? sf : pg, 0.09);
    if (contrast(tn, pg) < 1.04) tn = mixRgb(ac, pg, 0.14);
    const subtle = get("subtle");
    mu = contrast(subtle, pg) >= 4.5 && contrast(subtle, tn) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
    const rule = get("rule");
    ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.16);
    l2 = mixRgb(tx, pg, 0.38);
  } else {
    pg = get("paper");
    const ink = get("ink"), base = get("base"), text = get("text");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
    ac = lift(get("accent"), pg, 3);
    const tint = get("tint");
    tn = within(tint, pg, 1.02, 1.6) && sameSide(tint, pg, tx) ? tint : mixRgb(ac, pg, 0.1);
    if (contrast(tn, pg) < 1.03) tn = mixRgb(tx, pg, 0.07);
    const muted = get("muted");
    mu = contrast(muted, pg) >= 4.5 && contrast(muted, tn) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
    const line = get("line"), line2 = get("line2");
    ln = within(line, pg, 1.1, 2.2) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.16);
    l2 = within(line2, pg, 1.6, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.38);
  }
  tx = lift2(tx, pg, tn, 7);
  mu = lift2(mu, pg, tn, 4.5);
  ac = lift2(ac, pg, tn, 3);
  const ea = lift(ac, pg, 4.5);
  const tg = contrast(ac, tn) >= 4.5 ? ac : tx;
  const bb = tx;
  const bf = lift(best(bb, [pg, tn]), bb, 4.5);
  return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ln: hexOf(ln), l2: hexOf(l2), ac: hexOf(ac), ea: hexOf(ea), tn: hexOf(tn), tg: hexOf(tg), bb: hexOf(bb), bf: hexOf(bf) };
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
const DOTS = (colour) => `radial-gradient(circle, ${colour} 1px, transparent 1.3px) 100% 50% / 6px 2px repeat-x`;
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,120px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--tint);border-bottom-color:var(--base)}
.head{display:flex;align-items:flex-end;justify-content:space-between;gap:20px 48px;
  border:0 solid var(--surface);border-left-color:var(--text);border-right-color:var(--subtle);border-bottom-color:var(--rule)}
.lower{position:relative;border:0 solid var(--highlight)}
.hl{flex:0 1 52%;min-inline-size:0}
.hr{flex:0 1 min(380px,34%);min-inline-size:0;translate:0 calc(var(--hi,0) * 1px)}
.eyebrow{margin:0 0 12px;font:500 12px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.heading{margin:0;font:400 clamp(36px,3.8cqi,56px)/1.05 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:0;font:400 16px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.list{position:relative;margin-top:calc(64px * var(--k-d))}
.hrule{position:absolute;left:0;right:0;block-size:1px;overflow:clip;pointer-events:none}
.list>.hrule{top:calc(-32px * var(--k-d))}
.tabs>.hrule{bottom:-1px}
.lower>.erule{top:calc(100% + 40px * var(--k-d))}
.hrf{position:absolute;inset:0;background:var(--k-ln);transform-origin:0 50%;scale:var(--hr,1) 1}
.hrt{position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(100% - 96px),var(--k-ac));translate:calc((var(--hr,1) - 1) * 100%) 0;opacity:var(--ht,0)}
.cat{position:relative;display:grid;grid-template-columns:28% minmax(0,1fr);align-items:start}
.cat+.cat{margin-top:calc(72px * var(--k-d))}
.aside{min-inline-size:0;padding-inline-end:40px;display:flex;flex-direction:column;align-items:flex-start;translate:0 calc(var(--dy,0) * 1px)}
.no{display:inline-flex;align-items:center;gap:10px;font:500 11px/1.2 ${MONO};letter-spacing:.08em}
.nt{color:color-mix(in srgb,var(--k-ea) calc(var(--g,0) * 100%),var(--k-mu))}
.mr{position:relative;inline-size:44px;block-size:2px;border-radius:1px;background:var(--k-ln);overflow:clip}
.mf{position:absolute;inset:0;background:var(--k-ac);transform-origin:0 50%;scale:var(--m,1) 1}
.cn{margin:10px 0 0;max-inline-size:100%;font:italic 400 clamp(26px,2.4cqi,36px)/1.1 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.cnote{margin:10px 0 0;max-inline-size:100%;font:400 14.5px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.clink{position:relative;display:inline-flex;align-items:center;gap:6px;margin-top:18px;padding-bottom:4px;max-inline-size:100%;
  color:var(--k-tx);font:500 14px/1.3 ${BODY};text-decoration:none;overflow-wrap:anywhere}
.clink .ul{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ac);transform-origin:0 50%}
a.clink:hover .ul{animation:k-redraw .42s ${RISE_EASE}}
@keyframes k-redraw{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.clink svg,.fb svg{flex:none;inline-size:14px;block-size:14px;transition:transform .18s}
a.clink:hover svg,a.fb:hover svg{transform:translateX(3px)}
.clink:focus-visible,.fb:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.vl{position:absolute;top:0;bottom:0;inset-inline-start:28%;inline-size:1px;background:var(--k-ln);transform-origin:50% 0;scale:1 var(--v,1);pointer-events:none}
.vp{position:absolute;top:0;inset-inline-start:28%;inline-size:5px;block-size:5px;margin:-2.5px 0 0 -2px;border-radius:50%;background:var(--k-ac);
  translate:0 calc(var(--vy,0) * 1px);opacity:var(--vo,0);pointer-events:none}
.items{list-style:none;margin:0;padding:0 0 0 40px;display:grid;grid-template-columns:minmax(0,1fr);column-gap:48px;
  inline-size:100%;max-inline-size:760px;box-sizing:border-box}
.items.two{max-inline-size:none;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-flow:column}
.row{position:relative;isolation:isolate;padding:calc(16px * var(--k-d)) 0}
.band{position:absolute;inset:0 -10px;z-index:-1;border-radius:var(--k-br);background-color:transparent;transition:background-color .16s ease-out}
.row.on .band{background-color:var(--k-tn)}
.rl{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%;scale:var(--r,1) 1}
.r1{display:flex;align-items:baseline;gap:0 10px}
.nc{flex:0 1 auto;min-inline-size:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px}
.nm{min-inline-size:0;font:500 17px/1.35 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.sub{display:inline-flex;flex-wrap:wrap;align-items:baseline;gap:4px 8px;min-inline-size:0}
.mt{font:400 14px/1.35 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.tg{display:inline-block;padding:3px 8px;border-radius:var(--k-r);background:var(--k-tn);color:var(--k-tg);
  font:500 10.5px/1.3 ${MONO};letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.ld{position:relative;flex:1 1 0;min-inline-size:24px;block-size:2px;translate:0 -3px}
.ldb{position:absolute;inset:0;background:${DOTS("var(--k-l2)")};clip-path:inset(0 calc((1 - var(--l,1)) * 100%) 0 0)}
.ldo{position:absolute;inset:0;background:${DOTS("var(--k-ac)")};clip-path:inset(0 100% 0 0);transition:clip-path .38s ${SWEEP_EASE}}
.row.on .ldo{clip-path:inset(0 0 0 0)}
.ldw{position:absolute;inset:0;background:${DOTS("var(--k-ac)")};opacity:var(--w,0);
  clip-path:inset(0 calc((1 - var(--l,1)) * 100%) 0 max(0px,calc(var(--l,1) * 100% - ${TRAIL}px)))}
.ldh{position:absolute;inset:0;translate:calc((var(--l,1) - 1) * 100%) 0;opacity:var(--w,0);pointer-events:none}
.ldh::after{content:"";position:absolute;right:-2.5px;top:50%;inline-size:5px;block-size:5px;margin-top:-2.5px;border-radius:50%;background:var(--k-ac)}
.bare .ldb,.bare .ldw,.bare .ldh{display:none}
.pr{flex:0 0 auto;max-inline-size:50%;text-align:right;font:600 17px/1.35 ${BODY};font-variant-numeric:tabular-nums;
  color:color-mix(in srgb,var(--k-mu) calc(var(--p,0) * 100%),var(--k-tx));translate:0 calc(var(--p,0) * -${LAND_PX}px);
  overflow-wrap:anywhere;transition:transform .16s ease-out}
.row.on .pr{transform:translateX(-3px)}
.ds{margin:4px 0 0;max-inline-size:56ch;font:400 14.5px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.mirror .cat{grid-template-columns:minmax(0,1fr) 28%}
.mirror .aside{order:2;padding-inline:40px 0}
.mirror .items{order:1;padding:0 40px 0 0;justify-self:end}
.mirror .vl,.mirror .vp{inset-inline-start:auto;inset-inline-end:28%}
.mirror .vp{margin:-2.5px -2px 0 0}
.tabs{position:relative;display:flex;flex-wrap:wrap;gap:0 28px;border-bottom:1px solid transparent}
.tab{appearance:none;background:none;border:0;margin:0;padding:12px 0;font:500 15px/1.3 ${BODY};color:var(--k-mu);cursor:pointer;
  text-align:start;overflow-wrap:anywhere;-webkit-tap-highlight-color:transparent;transition:color .18s}
.tab:hover,.tab[aria-selected="true"]{color:var(--k-tx)}
.tab:focus-visible{outline:2px solid var(--k-ac);outline-offset:2px;border-radius:4px}
.bar{position:absolute;left:0;top:0;z-index:1;inline-size:100px;block-size:2px;background:var(--k-ac);transform-origin:0 0;pointer-events:none;
  transition:transform .3s cubic-bezier(.2,.8,.2,1)}
.panes{position:relative;margin-top:calc(48px * var(--k-d))}
.panes.moving{overflow:clip;overflow-clip-margin:14px}
.cat.off,.cat.leaving{position:absolute;left:0;right:0;top:0;pointer-events:none}
.cat.off{clip-path:inset(0 0 100% 0)}
.foot{display:flex;align-items:center;justify-content:space-between;gap:16px 32px;margin-top:calc(56px * var(--k-d));translate:0 calc(var(--fy,0) * 1px)}
.fn{margin:0;max-inline-size:640px;font:400 13px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.fb{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:46px;max-inline-size:100%;padding:8px 24px;
  box-sizing:border-box;border-radius:var(--k-r);background:var(--k-bb);color:var(--k-bf);font:500 15px/1.25 ${BODY};text-align:center;
  text-decoration:none;overflow-wrap:anywhere;transition:background-color .18s}
a.fb:hover{background:color-mix(in oklab,var(--k-bb) 85%,var(--k-ac))}
.lite .row.on .ldo{clip-path:inset(0 100% 0 0)}
.lite .row.on .pr,.still .row.on .pr{transform:none}
.still *,.snap *{transition:none!important}
.narrow.chapter{padding-inline:20px}
.narrow .head{flex-direction:column;align-items:stretch;gap:0}
.narrow .heading{font-size:30px;line-height:1.08}
.narrow .hr{flex:none;margin-top:14px}
.narrow .intro{font-size:15px}
.narrow .list{margin-top:calc(44px * var(--k-d))}
.narrow .list>.hrule{top:calc(-22px * var(--k-d))}
.narrow .cat{grid-template-columns:minmax(0,1fr)}
.narrow .cat+.cat{margin-top:calc(52px * var(--k-d))}
.narrow .aside{padding:0;margin-bottom:calc(10px * var(--k-d))}
.narrow .cn{font-size:26px}
.narrow .vl,.narrow .vp{display:none}
.narrow .items{padding:0;max-inline-size:none}
.narrow .nm,.narrow .pr{font-size:16px}
.narrow .sub{flex-basis:100%}
.narrow .ds{font-size:14px}
.narrow .tabs{gap:0 20px}
.narrow .panes{margin-top:calc(32px * var(--k-d))}
.narrow .foot{flex-direction:column;align-items:stretch;margin-top:calc(44px * var(--k-d))}
.narrow .fb{display:flex}
`;
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const filled = (value) => String(value ?? "").trim().length > 0;
let uid = 0;
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 40, 0, 40);
  const leaders = motion.leaders !== false;
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
  const mirror = motion.mirror === true && !narrow;
  const catsIn = (Array.isArray(config.categories) ? config.categories : []).slice(0, MAX_CATS);
  const tabs = motion.layout === "tabs" && !still && catsIn.length > 1;
  const id = `rl${++uid}`;
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  chapter.classList.toggle("narrow", narrow);
  chapter.classList.toggle("still", still);
  chapter.classList.toggle("lite", lite);
  chapter.classList.toggle("mirror", mirror);
  chapter.classList.toggle("bare", !leaders);
  chapter.classList.toggle("tabbed", tabs);
  const vars = {
    "--k-pg": plan.pg,
    "--k-tx": plan.tx,
    "--k-mu": plan.mu,
    "--k-ln": plan.ln,
    "--k-l2": plan.l2,
    "--k-ac": plan.ac,
    "--k-ea": plan.ea,
    "--k-tn": plan.tn,
    "--k-tg": plan.tg,
    "--k-bb": plan.bb,
    "--k-bf": plan.bf,
    "--k-d": String(density),
    "--k-r": `${radius}px`,
    "--k-br": `${radius * 0.15}px`
  };
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  wrap.append(head);
  const hl = make("div", "hl");
  head.append(hl);
  if (filled(config.eyebrow)) hl.append(ctx.text("p", "eyebrow", "eyebrow"));
  const heading = ctx.text("h2", "heading", "heading");
  heading.id = `${id}-h`;
  hl.append(heading);
  let introBox = null;
  if (filled(config.intro)) {
    introBox = make("div", "hr");
    introBox.append(ctx.text("p", "intro", "intro"));
    head.append(introBox);
  }
  const lower = make("div", "lower");
  lower.dataset.actBlock = "leave";
  wrap.append(lower);
  const list = make("div", "list");
  list.dataset.actBlock = "list";
  lower.append(list);
  const hrule = make("span", "hrule");
  hrule.setAttribute("aria-hidden", "true");
  hrule.append(make("span", "hrf"), make("span", "hrt"));
  let tabBar = null, bar = null, panes = list;
  const tabEls = [];
  if (tabs) {
    tabBar = make("div", "tabs");
    tabBar.setAttribute("role", "tablist");
    if (filled(config.heading)) tabBar.setAttribute("aria-labelledby", `${id}-h`);
    bar = make("span", "bar");
    bar.setAttribute("aria-hidden", "true");
    tabBar.append(bar, hrule);
    panes = make("div", "panes");
    list.append(tabBar, panes);
  } else list.append(hrule);
  const syncOn = (row) => row.el.classList.toggle("on", row.hovered || row.focused || row.pinned);
  let pinY = null;
  const allRows = () => cats.flatMap((c) => c.rows);
  function unpin() {
    if (pinY === null) return;
    pinY = null;
    for (const row of allRows()) {
      row.pinned = false;
      syncOn(row);
    }
  }
  function buildRow(it, k, j) {
    const at = `categories.${k}.items.${j}`;
    const el = make("li", "row");
    const band = make("span", "band");
    band.setAttribute("aria-hidden", "true");
    const rc = make("div", "rc"), r1 = make("div", "r1"), nc = make("div", "nc");
    if (filled(it.name)) nc.append(ctx.text("span", "nm", `${at}.name`));
    if (filled(it.meta) || filled(it.tag)) {
      const sub = make("span", "sub");
      if (filled(it.meta)) sub.append(ctx.text("span", "mt", `${at}.meta`));
      if (filled(it.tag)) sub.append(ctx.text("span", "tg", `${at}.tag`));
      nc.append(sub);
    }
    const ld = make("span", "ld");
    ld.setAttribute("aria-hidden", "true");
    const ldb = make("span", "ldb");
    ldb.append(make("span", "ldo"));
    ld.append(ldb, make("span", "ldw"), make("span", "ldh"));
    r1.append(nc, ld);
    if (filled(it.price)) r1.append(ctx.text("span", "pr", `${at}.price`));
    rc.append(r1);
    if (filled(it.desc)) rc.append(ctx.text("p", "ds", `${at}.desc`));
    const rl = make("span", "rl");
    rl.setAttribute("aria-hidden", "true");
    el.append(band, rc, rl);
    const row = { el, rc, rl, ld, k, j, hovered: false, focused: false, pinned: false, anchor: 0, last: {} };
    scope.listen(el, "pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      unpin();
      row.hovered = true;
      syncOn(row);
    });
    scope.listen(el, "pointerleave", (e) => {
      if (e.pointerType === "touch") return;
      row.hovered = false;
      syncOn(row);
    });
    scope.listen(el, "focusin", () => {
      row.focused = true;
      syncOn(row);
    });
    scope.listen(el, "focusout", () => {
      row.focused = false;
      syncOn(row);
    });
    return row;
  }
  function buildCat(cat, k) {
    const el = make("section", "cat");
    const nameId = `${id}-c${k}`;
    const aside = make("div", "aside");
    const no = make("span", "no ap");
    no.setAttribute("aria-hidden", "true");
    const meter = make("span", "mr");
    meter.append(make("span", "mf"));
    no.append(make("span", "nt", String(k + 1).padStart(2, "0")), meter);
    const cn = ctx.text("h3", "cn ap", `categories.${k}.name`);
    cn.id = nameId;
    aside.append(no, cn);
    const parts = [no, cn];
    if (filled(cat?.note)) {
      const p = ctx.text("p", "cnote ap", `categories.${k}.note`);
      aside.append(p);
      parts.push(p);
    }
    if (filled(cat?.cta?.text)) {
      const href = ctx.href(`categories.${k}.cta.link`);
      const a = make(href ? "a" : "span", "clink ap");
      if (href) a.setAttribute("href", href);
      a.append(ctx.text("span", "clt", `categories.${k}.cta.text`));
      a.insertAdjacentHTML("beforeend", ARROW);
      const ul2 = make("span", "ul");
      ul2.setAttribute("aria-hidden", "true");
      a.append(ul2);
      aside.append(a);
      parts.push(a);
    }
    const vl = make("span", "vl");
    vl.setAttribute("aria-hidden", "true");
    const vp = make("span", "vp");
    vp.setAttribute("aria-hidden", "true");
    const ul = make("ul", "items");
    const src = cat?.items && typeof cat.items === "object" ? cat.items : {};
    const rows = [];
    for (let j = 0; j < SLOTS; j++) {
      const it = src[j];
      if (it && typeof it === "object" && (filled(it.name) || filled(it.price))) rows.push(buildRow(it, k, j));
    }
    for (const row of rows) ul.append(row.el);
    el.append(aside, vl, vp, ul);
    el.setAttribute("aria-labelledby", nameId);
    panes.append(el);
    const c = { k, el, cn, parts, vl, ul, rows, perCol: rows.length, off: 0, h: 0, last: {} };
    if (tabs) {
      const tab = make("button", "tab");
      tab.type = "button";
      tab.id = `${id}-t${k}`;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", `${id}-p${k}`);
      tab.append(ctx.text("span", "tl", `categories.${k}.name`));
      tabBar.insertBefore(tab, bar);
      tabEls.push(tab);
      cn.removeAttribute("data-field");
      cn.dataset.fieldCopy = `categories.${k}.name`;
      cn.setAttribute("aria-hidden", "true");
      el.id = `${id}-p${k}`;
      el.setAttribute("role", "tabpanel");
      el.setAttribute("aria-labelledby", tab.id);
      scope.listen(tab, "click", () => select(k, "anim"));
    }
    return c;
  }
  const cats = catsIn.map(buildCat);
  let cur = 0;
  const shownCats = () => tabs ? [cats[cur]].filter(Boolean) : cats;
  const hasNote = filled(config.footnote), hasCta = filled(config.cta?.text);
  let foot = null;
  if (hasNote || hasCta) {
    foot = make("div", "foot");
    foot.append(hasNote ? ctx.text("p", "fn", "footnote") : make("span"));
    if (hasCta) {
      const href = ctx.href("cta.link");
      const fb = make(href ? "a" : "span", "fb");
      if (href) fb.setAttribute("href", href);
      fb.append(ctx.text("span", "fbt", "cta.text"));
      fb.insertAdjacentHTML("beforeend", ARROW);
      foot.append(fb);
    }
    lower.append(foot);
  }
  const erule = make("span", "hrule erule");
  erule.setAttribute("aria-hidden", "true");
  erule.append(make("span", "hrf"), make("span", "hrt"));
  lower.append(erule);
  const running = /* @__PURE__ */ new Set();
  let remeasure = false;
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
  const track = (anim, done) => {
    running.add(anim);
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
  };
  const animate = (el, frames, duration, delay, easing = RISE_EASE, fill = "backwards", done) => track(el.animate(frames, { duration, delay, easing, fill }), done);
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
  function playSwitch(c, delay) {
    if (still) return;
    startLoop();
    if (lite) {
      animate(c.el, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, delay);
      return;
    }
    c.parts.forEach((el, i) => animate(el, [{ opacity: 0, transform: `translateY(${ASIDE_PX}px)` }, { opacity: 1, transform: "none" }], ASIDE_MS, delay + i * ASIDE_STEP));
    const per = Math.max(1, c.perCol || c.rows.length);
    const gap = per > 1 ? Math.min(ROW_STEP, LAST_START / (per - 1)) : 0;
    c.rows.forEach((row, i) => {
      const at = delay + i % per * gap + Math.floor(i / per) * COL_STEP;
      animate(row.rl, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], RULE_MS, at, LINE_EASE);
      animate(row.rc, [{ opacity: 0, transform: `translateY(${TEXT_PX}px)` }, { opacity: 1, transform: "none" }], TEXT_MS, at + TEXT_LEAD);
    });
  }
  function setTabState(k) {
    tabEls.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === k));
      tab.tabIndex = i === k ? 0 : -1;
    });
    cats.forEach((c, i) => {
      const on = i === k;
      c.el.classList.remove("leaving");
      c.el.classList.toggle("off", !on);
      c.el.toggleAttribute("inert", !on);
      if (on) c.el.removeAttribute("aria-hidden");
      else c.el.setAttribute("aria-hidden", "true");
    });
  }
  function placeBar() {
    const tab = tabEls[cur];
    if (!bar || !tab) return;
    const y = tab.offsetTop + tab.offsetHeight - 1;
    bar.style.transform = `translate(${tab.offsetLeft}px, ${y}px) scaleX(${Math.max(0.01, tab.offsetWidth / 100)})`;
  }
  function select(k, how = "anim") {
    if (!tabs || !cats[k] || k === cur) return;
    finishAll();
    unpin();
    const from = cats[cur], to = cats[k];
    const h0 = panes.offsetHeight;
    cur = k;
    setTabState(k);
    placeBar();
    measure();
    update();
    if (how === "instant" || still) {
      snap();
      return;
    }
    from.el.classList.remove("off");
    from.el.classList.add("leaving");
    animate(from.el, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateY(${OUT_PX}px)` }], OUT_MS, 0, "ease-in", "forwards", (anim) => {
      if (cats[cur] !== from) {
        from.el.classList.remove("leaving");
        from.el.classList.add("off");
      }
      anim.cancel();
    });
    const h1 = panes.offsetHeight;
    if (Math.abs(h1 - h0) > 0.5) {
      panes.classList.add("moving");
      animate(panes, [{ height: `${h0}px` }, { height: `${h1}px` }], HEIGHT_MS, 0, RISE_EASE, "none", () => panes.classList.remove("moving"));
    }
    playSwitch(to, OUT_MS);
    remeasure = true;
  }
  if (tabBar) {
    scope.listen(tabBar, "keydown", (e) => {
      const n = tabEls.length;
      const keys = { ArrowRight: (cur + 1) % n, ArrowDown: (cur + 1) % n, ArrowLeft: (cur - 1 + n) % n, ArrowUp: (cur - 1 + n) % n, Home: 0, End: n - 1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      select(keys[e.key], "anim");
      tabEls[cur].focus();
    });
  }
  let lastW = -1;
  function layout() {
    const W = chapter.clientWidth || window.innerWidth;
    lastW = W;
    const r = Math.round(radius * clamp(W / 1024, 0.6, 1) * 10) / 10;
    chapter.style.setProperty("--k-r", `${r}px`);
    chapter.style.setProperty("--k-br", `${Math.round(r * 1.5) / 10}px`);
    const cw = wrap.clientWidth || W;
    for (const c of cats) {
      const n = c.rows.length, two = !narrow && n >= 7 && cw >= 980;
      c.ul.classList.toggle("two", two);
      c.ul.style.gridTemplateRows = two ? `repeat(${Math.ceil(n / 2)}, auto)` : "";
      c.perCol = two ? Math.ceil(n / 2) : n;
    }
    placeBar();
    measure();
  }
  const geo = { head: 0, hrule: 0, erule: 0, foot: 0, footH: 0 };
  const headLast = {}, ruleLast = {}, footLast = {}, endLast = {};
  function measure() {
    const c = chapter.getBoundingClientRect().top;
    geo.head = head.getBoundingClientRect().top - c;
    geo.hrule = hrule.getBoundingClientRect().top - c;
    geo.erule = erule.getBoundingClientRect().top - c;
    if (foot) {
      const r = foot.getBoundingClientRect();
      geo.foot = r.top - c - (footLast.fy || 0);
      geo.footH = r.height;
    }
    for (const cat of cats) {
      const r = cat.el.getBoundingClientRect();
      cat.off = r.top - c;
      cat.h = Math.max(1, r.height);
      for (const row of cat.rows) row.anchor = row.ld.getBoundingClientRect().top - c;
    }
  }
  const put = (target, store, key, value) => {
    const v = Math.round(value * 1e3) / 1e3;
    if (store[key] === v) return;
    store[key] = v;
    target.style.setProperty(`--${key}`, String(v));
  };
  let applied = null;
  function update() {
    if (still || !scope.alive) return;
    const vh = window.innerHeight || 1;
    const sy = window.scrollY;
    const c = chapter.getBoundingClientRect().top;
    const room = Math.max(0, document.documentElement.scrollHeight - vh - sy);
    applied = { sy, c, vh };
    const prog = (v, inF, doneF) => {
      const done = Math.max(doneF * vh, v - room);
      const start = done + (inF - doneF) * vh;
      return clamp((start - v) / (start - done));
    };
    if (introBox && !lite) put(introBox, headLast, "hi", INTRO_PX * (1 - outCubic(prog(c + geo.head, HEAD_IN, HEAD_DONE))));
    const hr = inOutSine(prog(c + geo.hrule, HR_IN, HR_DONE));
    put(hrule, ruleLast, "hr", hr);
    if (!lite) put(hrule, ruleLast, "ht", bump(hr, 0.08, 0.12));
    const er = inOutSine(prog(c + geo.erule, ER_IN, ER_DONE));
    put(erule, endLast, "hr", er);
    if (!lite) put(erule, endLast, "ht", bump(er, 0.08, 0.12));
    for (const cat of shownCats()) {
      const L = cat.last, top = c + cat.off;
      let sum = 0;
      for (const row of cat.rows) {
        const a = prog(c + row.anchor, IN, DONE), R = row.last, el = row.el;
        sum += a;
        put(el, R, "r", outCubic(seg(a, RULE_FROM, 1)));
        if (leaders) {
          const l = inOutSine(seg(a, 0, LEAD_END));
          put(el, R, "l", l);
          if (!lite) put(el, R, "w", bump(l, 0.06, 0.1));
        }
        if (!lite) put(el, R, "p", 1 - outCubic(seg(a, LAND_FROM, LAND_TO)));
      }
      const m = cat.rows.length ? sum / cat.rows.length : 1;
      put(cat.el, L, "m", m);
      if (!lite) put(cat.el, L, "g", bump(m, 0.08, 0.12));
      if (narrow) continue;
      const pen = Math.max(PEN * vh, top + cat.h - room);
      const v = clamp((pen - top) / cat.h);
      put(cat.el, L, "v", v);
      if (lite) continue;
      put(cat.el, L, "vy", v * cat.h);
      put(cat.el, L, "vo", bump(v, 0.03, 0.03));
      const lim = DRIFT_PX * density;
      put(cat.el, L, "dy", clamp((vh / 2 - (top + cat.h / 2)) * DRIFT, -lim, lim));
    }
    if (foot && !lite) {
      const lim = FOOT_PX * density;
      put(foot, footLast, "fy", clamp((vh / 2 - (c + geo.foot + geo.footH / 2)) * DRIFT, -lim, lim));
    }
  }
  const checkPin = (y) => {
    if (pinY !== null && Math.abs(y - pinY) > 40) unpin();
  };
  scope.listen(window, "scroll", () => {
    update();
    checkPin(window.scrollY);
  }, { passive: true });
  if (!still) {
    const poll = () => {
      const c = chapter.getBoundingClientRect().top;
      if (!applied || applied.sy !== window.scrollY || Math.abs(applied.c - c) > 0.5 || applied.vh !== window.innerHeight) update();
      if (busy() && performance.now() - lastFrame > STALL) finishAll();
      if (remeasure && !busy()) {
        remeasure = false;
        measure();
        update();
      }
      checkPin(window.scrollY);
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
  }
  const relayout = () => {
    const y = window.scrollY;
    layout();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    update();
  };
  const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
  scope.listen(window, "resize", () => {
    if (narrowNow() !== narrow) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  });
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      if (chapter.clientWidth === lastW) {
        measure();
        update();
        return;
      }
      if (narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) {
      relayout();
      snap();
    }
  });
  if (tabs) setTabState(0);
  layout();
  update();
  snap();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const firstRow = () => (tabs ? cats[cur]?.rows[0] : allRows()[0]) || null;
  function clearHover() {
    pinY = null;
    for (const row of allRows()) {
      row.hovered = false;
      row.pinned = false;
      row.focused = row.el.matches(":focus-within");
      syncOn(row);
    }
  }
  function pin(row, y) {
    row.pinned = true;
    syncOn(row);
    snap();
    pinY = y;
  }
  function doneY() {
    const vh = window.innerHeight, ct = docTop(chapter);
    let y = Math.max(docTop(list) - 0.16 * vh, ct + geo.hrule - (HR_DONE - 0.01) * vh);
    for (const cat of shownCats()) {
      for (const row of cat.rows) y = Math.max(y, ct + row.anchor - (DONE - 0.01) * vh);
      if (!narrow) y = Math.max(y, ct + cat.off + cat.h - (PEN - 0.01) * vh);
    }
    return y;
  }
  function posFor(key) {
    const vh = window.innerHeight;
    let y;
    if (key === "head") y = docTop(head) - (head.offsetHeight < 0.7 * vh ? 0.22 * vh : 24);
    else if (key === "leave") y = docTop(chapter) + chapter.offsetHeight - 0.85 * vh;
    else if (key === "row-hover" && firstRow()) y = docTop(firstRow().el) - 0.38 * vh;
    else if (key === "tabs" && !tabs && cats[1]) y = docTop(cats[1].el) - 0.2 * vh;
    else if (key === "tabs") y = docTop(list) - 0.16 * vh;
    else y = doneY();
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key] && key !== "list") y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    finishAll();
    clearHover();
    if (tabs) select(key === "tabs" ? 1 : 0, "instant");
    measure();
    const y = posFor(key);
    if (key === "row-hover" && firstRow()) pin(firstRow(), y);
    return y;
  }
  const reveal = (path) => {
    const key = String(path || "");
    let y = null;
    const m = /^categories\.(\d+)(?:\.items\.(\d+))?/.exec(key);
    if (m && cats[Number(m[1])]) {
      const c = cats[Number(m[1])];
      finishAll();
      clearHover();
      if (tabs) select(c.k, "instant");
      const row = m[2] !== void 0 ? c.rows.find((r) => r.j === Number(m[2])) : null;
      y = Math.min(maxScroll(), Math.max(0, row ? docTop(row.el) - 0.4 * window.innerHeight : docTop(c.el) - 0.18 * window.innerHeight));
      if (row) pin(row, y);
    } else if (/^(footnote|cta)/.test(key)) y = locate("leave");
    else y = locate("head");
    if (y !== null) {
      window.scrollTo({ top: y, behavior: "instant" });
      update();
      if (pinY !== null) pinY = window.scrollY;
    }
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  DEFAULT_CATS,
  ITEM_KEYS,
  MAX_CATS,
  PREVIEW_POINTS,
  SLOTS,
  colourPlan,
  contrast,
  css,
  setup,
  timeline
};
