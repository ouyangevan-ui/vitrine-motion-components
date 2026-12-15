import { clamp } from "./runtime/ease.js";
const GROUPS = 4;
const MIN_ITEMS = 1;
const MAX_ITEMS = 8;
const DEFAULT_COUNTS = [4, 4, 3, 3];
const SPANS = [["head", 0, 0.57], ["group-1", 0.57, 1.1], ["group-2", 1.1, 1.51], ["group-3", 1.51, 1.86], ["group-4", 1.86, 2.21], ["leave", 2.21, 2.46]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.55, "group-1": 0.4, "group-2": 0.4, "group-3": 0.4, "group-4": 0.4, leave: 0.5 };
const PREVIEW_POINTS = { browse: ["group-1", 0.15], searching: ["head", 0.7], "no-results": ["leave", 0.2], "all-open": ["group-1", 0.3] };
const SAMPLE_HIT = "cancel", SAMPLE_MISS = "sauna";
const SWEEP_STEP = 40, SWEEP_CAP = 6, DEBOUNCE = 120, LIVE_WAIT = 400, ITEM_MS = 260, GROUP_MS = 300, OPEN_AT = 400;
const HEAD_MS = 360, HEAD_PX = 10, HEAD_STEP = 70, RISE_MS = 260;
const JUMP = 0.3, POLL = 150, STALL = 100, STICK = 96;
const EASE = "cubic-bezier(.2,.7,.2,1)", SWEEP_EASE = "cubic-bezier(.3,.7,.2,1)";
const EDGE_IN = [0.98, 0.72], GLASS_IN = [0.92, 0.66], RULE_IN = [0.95, 0.6], BAR_IN = [0.98, 0.84], BAR_LIT = [0.84, 0.68], GROW_IN = [0.92, 0.55];
const READ_LINE = 0.35, SLIDE = 0.25;
const smooth = (t) => t * t * (3 - 2 * t);
const DEF = {
  paper: "#f3f1ea",
  ink: "#1e2a2b",
  muted: "#586466",
  line: "#dcd8cd",
  line2: "#b8b4a8",
  field: "#fbfaf6",
  mark: "#dfe9d3",
  accent: "#3c6a5c",
  surface: "#e8e5da",
  base: "#f8f7f3",
  text: "#1b1f22",
  subtle: "#5a6066",
  rule: "#dddad2",
  highlight: "#2f6a8a"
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
const liftAll = (colour, bgs, min) => {
  let c = colour;
  for (let round = 0; round < 2; round++) for (const bg of bgs) c = lift(c, bg, min);
  return c;
};
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const within = (a, b, lo, hi) => {
  const c = contrast(a, b);
  return c >= lo && c <= hi;
};
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, l2, ac, sf, fd, mk;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    ac = lift(get("highlight"), pg, 3);
    const surface = get("surface");
    sf = within(surface, pg, 1.02, 1.6) ? surface : mixRgb(tx, pg, 0.06);
    const subtle = get("subtle");
    mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
    const rule = get("rule");
    ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
    l2 = mixRgb(tx, pg, 0.3);
    fd = null;
    mk = null;
  } else {
    pg = get("paper");
    const ink = get("ink"), base = get("base"), text = get("text");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
    ac = lift(get("accent"), pg, 3);
    const surface = get("surface");
    sf = within(surface, pg, 1.03, 1.6) && sameSide(surface, pg, tx) ? surface : mixRgb(tx, pg, 0.06);
    const muted = get("muted");
    mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
    const line = get("line"), line2 = get("line2");
    ln = within(line, pg, 1.1, 2.2) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
    l2 = within(line2, pg, 1.4, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.3);
    const field = get("field"), mark = get("mark");
    fd = contrast(field, pg) <= 1.3 && !sameSide(field, pg, tx) || contrast(field, pg) < 1.02 ? field : null;
    mk = within(mark, pg, 1.12, 2.2) && sameSide(mark, pg, tx) && contrast(tx, mark) >= 7 ? mark : null;
  }
  const dark = luminance(pg) < 0.18;
  if (!fd) fd = mixRgb(WHITE, pg, dark ? 0.06 : 0.5);
  tx = liftAll(tx, [pg, sf, fd], 7);
  if (!mk) {
    let p = dark ? 0.26 : 0.18;
    mk = mixRgb(ac, pg, p);
    while (p > 0.05 && contrast(tx, mk) < 7) {
      p -= 0.02;
      mk = mixRgb(ac, pg, p);
    }
    if (contrast(mk, pg) < 1.08) mk = mixRgb(tx, pg, 0.1);
  }
  mu = liftAll(mu, [pg, sf, fd], 4.5);
  ac = liftAll(ac, [pg, sf], 3);
  const ea = liftAll(ac, [pg, sf], 4.5);
  const bf = lift(best(tx, [pg, sf]), tx, 4.5);
  const hb = lift(best(ac, [pg, tx]), ac, 4.5);
  return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ln: hexOf(ln), l2: hexOf(l2), ac: hexOf(ac), ea: hexOf(ea), sf: hexOf(sf), fd: hexOf(fd), mk: hexOf(mk), bf: hexOf(bf), hb: hexOf(hb) };
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,120px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--field);border-right-color:var(--mark);border-bottom-color:var(--accent)}
.head{border:0 solid var(--surface);border-left-color:var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle)}
.cols{border:0 solid var(--rule);border-left-color:var(--highlight);border-right-color:var(--rule);border-bottom-color:var(--highlight)}
.vh{position:absolute;left:-9999px;inset-block-start:0;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.eyebrow{margin:0 0 10px;font:500 13px/1.3 ${BODY};letter-spacing:.08em;color:var(--k-ea);overflow-wrap:anywhere}
.hclip{overflow:clip;overflow-clip-margin:.15em}
.heading{margin:0;max-inline-size:18ch;font:400 clamp(36px,3.8cqi,56px)/1.05 ${DISPLAY};letter-spacing:-.005em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:14px 0 0;max-inline-size:52ch;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.search{position:relative;margin:32px 0 0;max-inline-size:560px}
.box{position:relative;display:flex;align-items:center;gap:12px;block-size:56px;padding:0 12px 0 18px}
.edge{position:absolute;inset:0;box-sizing:border-box;border:1px solid var(--k-l2);border-radius:var(--k-r);background:var(--k-fd);pointer-events:none;transition:border-color .16s;
  -webkit-mask-image:linear-gradient(90deg,#000 calc(var(--e,1) * 125% - 25%),transparent calc(var(--e,1) * 125%));mask-image:linear-gradient(90deg,#000 calc(var(--e,1) * 125% - 25%),transparent calc(var(--e,1) * 125%))}
.has .edge,.box:focus-within .edge{-webkit-mask-image:none;mask-image:none}
.box:focus-within .edge{border-color:var(--k-tx);outline:2px solid var(--k-ac);outline-offset:2px}
.glass{position:relative;flex:none;inline-size:18px;block-size:18px;color:var(--k-mu);transform:rotate(calc((1 - var(--gl,1)) * -20deg));opacity:var(--gl,1)}
.has .glass,.box:focus-within .glass{transform:none;opacity:1}
.glass svg{display:block;inline-size:18px;block-size:18px}
.inp{position:relative;flex:1;min-inline-size:0;block-size:100%;margin:0;padding:0;border:0;background:transparent;outline:none;font:400 17px/1.3 ${BODY};color:var(--k-tx);appearance:none;-webkit-appearance:none;border-radius:0}
.iw{position:relative;flex:1;min-inline-size:0;block-size:100%;display:flex;align-items:center}
.ph{position:absolute;inset-inline:0;inset-block-start:50%;transform:translateY(-50%);pointer-events:none;font:400 17px/1.3 ${BODY};color:var(--k-mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.inp:not(:placeholder-shown)+.ph{opacity:0}
.inp::placeholder{color:transparent}
.inp::-webkit-search-cancel-button,.inp::-webkit-search-decoration{-webkit-appearance:none;appearance:none}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.clr{position:relative;flex:none;inline-size:32px;block-size:32px;margin:0;padding:0;border:0;border-radius:50%;background:var(--k-sf);color:var(--k-tx);display:grid;place-items:center;cursor:pointer;
  transform:scale(.4);opacity:0;visibility:hidden;transition:transform .16s ${EASE},opacity .16s,visibility 0s .16s}
.clr svg{inline-size:12px;block-size:12px}
.has .clr{transform:none;opacity:1;visibility:visible;transition:transform .16s ${EASE},opacity .16s,visibility 0s}
.clr:focus-visible{outline:2px solid var(--k-ac);outline-offset:2px}
.res{block-size:20px;margin-top:12px;font:400 14px/20px ${BODY};color:var(--k-mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;clip-path:inset(0 100% 0 0);transition:clip-path .16s ${EASE}}
.res.on{clip-path:inset(0)}
.cols{display:grid;grid-template-columns:minmax(0,22fr) minmax(0,72fr);column-gap:6%;margin-top:clamp(40px,5cqi,64px)}
.nonav .cols{grid-template-columns:minmax(0,1fr)}
.aside{position:relative;min-inline-size:0}
.toc{position:sticky;top:${STICK}px}
.nostick .toc{position:relative;top:auto}
.tl{position:relative;list-style:none;margin:0;padding:0}
.tl li{margin:0;padding:0}
.trk{position:absolute;left:0;top:0;bottom:0;inline-size:1px;background:var(--k-ln);pointer-events:none}
.mark{position:absolute;left:0;top:0;inline-size:2px;block-size:100px;background:var(--k-ac);transform-origin:0 0;transform:scaleY(0);pointer-events:none}
.tb{appearance:none;background:none;border:0;margin:0;inline-size:100%;box-sizing:border-box;min-block-size:40px;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 16px;
  font:500 15px/1.3 ${BODY};color:var(--k-tx);text-align:start;cursor:pointer;border-radius:4px;-webkit-tap-highlight-color:transparent;
  background:linear-gradient(var(--k-sf),var(--k-sf)) no-repeat 0 0/calc(var(--f,0) * 100%) 100%}
.tn{flex:1;min-inline-size:0;overflow-wrap:anywhere;color:var(--k-tx);transition:color .16s}
.tc{flex:none;font:400 13px/1.3 ${BODY};color:var(--k-mu);font-variant-numeric:tabular-nums;white-space:nowrap}
.tb.cur .tn{color:var(--k-ea)}
.tb[aria-disabled="true"]{cursor:default}
.tb[aria-disabled="true"] .tn{color:var(--k-mu)}
.tb:focus-visible{outline:2px solid var(--k-ac);outline-offset:-2px}
@media (hover:hover){ .tb:not([aria-disabled="true"]):hover .tn{color:var(--k-ea)} }
.roll{position:relative;display:inline-block;overflow:clip;vertical-align:top}
.rv{display:inline-block}
.rv.ghost{position:absolute;left:0;top:0}
.main{min-inline-size:0}
.grp{display:grid;grid-template-rows:1fr;transition:grid-template-rows .3s ${EASE}}
.grp.out{grid-template-rows:0fr}
.gin{min-block-size:0;overflow:hidden}
.gc{padding:2px 0 calc(clamp(40px,5cqi,64px) * var(--k-d))}
.gh{display:flex;align-items:baseline;justify-content:space-between;gap:16px}
.gt{margin:0;min-inline-size:0;font:400 26px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;scroll-margin-top:${STICK + 16}px}
.gt:focus{outline:none}
.gt:focus-visible{outline:2px solid var(--k-ac);outline-offset:2px}
.gn{flex:none;font:400 13px/1.3 ${BODY};color:var(--k-mu);font-variant-numeric:tabular-nums}
.grule{display:block;block-size:1px;margin-top:14px;background:var(--k-tx);transform-origin:0 50%;transform:scaleX(var(--r,1))}
.it{display:grid;grid-template-rows:1fr;transition:grid-template-rows .26s ${EASE}}
.it.out{grid-template-rows:0fr}
.itin{position:relative;min-block-size:0;overflow:hidden}

@supports (overflow:clip){ .gin,.itin{overflow:visible clip} }
.qh{margin:0;font:inherit}
.mk{position:absolute;left:-22px;top:calc(20px * var(--k-d) + 4.8px);inline-size:2px;block-size:16px;pointer-events:none;transform-origin:50% 0;transform:scaleY(var(--d,1))}
.mk::before,.mk::after{content:'';position:absolute;inset:0;border-radius:1px}
.mk::before{background:var(--k-l2)}
.mk::after{background:var(--k-ac);opacity:var(--t,1)}
.q{appearance:none;background:none;border:0;margin:0;inline-size:100%;box-sizing:border-box;display:flex;align-items:flex-start;padding:calc(20px * var(--k-d)) 0;
  color:inherit;font:inherit;text-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent}
.q:focus-visible{outline:2px solid var(--k-ac);outline-offset:-2px}
.qt{display:block;flex:1;min-inline-size:0;padding-inline-end:32px;font:400 19px/1.35 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;transition:color .16s}
.ic{position:relative;flex:none;inline-size:16px;block-size:16px;margin-top:5px;color:var(--k-tx);transition:transform .16s}
.ich,.icv{position:absolute;background:currentColor;border-radius:1px}
.ich{left:0;right:0;top:7.25px;block-size:1.5px;transform-origin:0 50%}
.icv{top:0;bottom:0;left:7.25px;inline-size:1.5px;transition:transform .2s ${EASE},opacity .2s}
.open .icv{transform:scaleY(0);opacity:0}
@media (hover:hover){ .q:hover .qt{color:var(--k-ea)} .q:hover .ic{transform:translateX(2px)} }
.ans{display:grid;grid-template-rows:0fr;transition:grid-template-rows .22s ${EASE}}
.open .ans{grid-template-rows:1fr;transition-duration:.3s}
.ai{min-block-size:0;overflow:hidden}
.at{padding:0 48px calc(22px * var(--k-d)) 0;max-inline-size:64ch;font:400 16px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;transform:translateY(-6px);transition:transform .22s ${EASE}}
.open .at{transform:none;transition-duration:.3s}
.pa{display:block}
.pa+.pa{margin-top:.8em}
.rl,.ul{position:absolute;left:0;right:0;bottom:0;block-size:1px;pointer-events:none}
.rl{background:var(--k-ln)}
.ul{background:var(--k-ac);transform:scaleX(0);transform-origin:0 50%;transition:transform .22s ${EASE}}
.open .ul{transform:scaleX(1);transform-origin:100% 50%;transition-duration:.32s}
mark.hit{color:var(--k-tx);background-color:transparent;border-radius:2px;margin:0 -.08em;padding:0 .08em;
  background-image:linear-gradient(var(--k-ac),var(--k-ac)),linear-gradient(var(--k-mk),var(--k-mk));background-repeat:no-repeat;
  background-position:0 100%,0 0;background-size:0% 1.5px,0% 100%;-webkit-box-decoration-break:clone;box-decoration-break:clone;
  transition:background-size .22s ${SWEEP_EASE}}
mark.hit.on{background-size:100% 1.5px,100% 100%}
mark.hit.keep{transition:none}
mark.hit.off{background-position:100% 100%,100% 0;background-size:0% 1.5px,0% 100%;transition:background-size .16s ${EASE}}
.tail{margin-top:calc((clamp(48px,6cqi,72px) - clamp(40px,5cqi,64px)) * var(--k-d))}
.nores{display:grid;grid-template-rows:0fr;transition:grid-template-rows .24s ${EASE}}
.nores.show{grid-template-rows:1fr}
.nrin{min-block-size:0;overflow:hidden;clip-path:inset(0 0 100% 0);transition:clip-path .24s ${EASE}}
.nores.show .nrin{clip-path:inset(0)}
.nrc{padding:4px 4px calc(36px * var(--k-d));transform:scaleY(0);transform-origin:0 0;transition:transform 0s linear .24s}
.nores.show .nrc{transform:none;transition:none}
.ne{margin:0;font:400 22px/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.nn{margin:6px 0 0;max-inline-size:52ch;font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.nb{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;margin-top:16px}
.tbtn{appearance:none;background:none;border:0;margin:0;padding:10px 2px;font:500 15px/1.25 ${BODY};color:var(--k-tx);text-decoration:underline;text-decoration-color:var(--k-l2);text-underline-offset:4px;cursor:pointer;border-radius:4px}
.tbtn:focus-visible{outline:2px solid var(--k-ac);outline-offset:2px}
@media (hover:hover){ .tbtn:hover{text-decoration-color:var(--k-ac)} }
.contact{display:flex;align-items:center;justify-content:space-between;gap:16px 28px;padding:24px 28px;border-radius:calc(var(--k-r) / 2);background:var(--k-sf)}
.cx{min-inline-size:0}
.ct{margin:0;font:400 22px/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.cn{margin:6px 0 0;font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cx>:first-child{margin-top:0}
.btn{display:inline-flex;flex:none;align-items:center;justify-content:center;gap:10px;min-block-size:44px;max-inline-size:100%;padding:8px 22px;box-sizing:border-box;border:0;border-radius:999px;
  background:var(--k-tx);color:var(--k-bf);font:500 15px/1.25 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.btn svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
@media (hover:hover){ a.btn:hover{background:var(--k-ac);color:var(--k-hb)} a.btn:hover svg{transform:translateX(3px)} }
.btn:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.pend .ap{transform:translateY(${HEAD_PX}px)}
.still *,.snap *{transition:none!important}
.narrow.chapter{padding-inline:20px}
.narrow .heading{font-size:32px;line-height:1.08}
.narrow .intro{font-size:16px}
.narrow .search{max-inline-size:none}
.narrow .box{block-size:52px}
.narrow .inp,.narrow .ph{font-size:16px}
.narrow .cols{grid-template-columns:minmax(0,1fr);row-gap:28px;margin-top:24px}
.narrow .toc{position:relative;top:auto}
.narrow .trk,.narrow .mark{display:none}
.narrow .tl{display:flex;flex-wrap:wrap;gap:8px}
.narrow .tb{background-image:none;inline-size:auto;max-inline-size:100%;min-block-size:36px;padding:0 14px;gap:8px;border:1px solid var(--k-l2);border-radius:999px;font-size:14px}
.narrow .tb .tn{flex:0 1 auto}
.narrow .tb.cur{background:var(--k-tx);border-color:var(--k-tx)}
.narrow .tb.cur .tn,.narrow .tb.cur .tc{color:var(--k-bf)}
.narrow .gt{font-size:22px}
.narrow .gc{padding-bottom:calc(40px * var(--k-d))}
.narrow .qt{font-size:17px;padding-inline-end:20px}
.narrow .ic{margin-top:3.5px}
.narrow .mk{left:-12px;top:calc(20px * var(--k-d) + 4.5px);block-size:14px}
.narrow .at{font-size:15px;padding-inline-end:36px}
.narrow .tail{margin-top:calc(8px * var(--k-d))}
.narrow .contact{flex-direction:column;align-items:stretch;padding:22px 20px}
.narrow .btn{display:flex}
.narrow .nb{flex-direction:column;align-items:stretch}
.narrow .nb .btn,.narrow .tbtn{inline-size:100%}
@media (hover:none){ .q:hover .qt{color:var(--k-tx)} }
`;
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const GLASS = '<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="7.6" cy="7.6" r="5.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="m11.8 11.8 4.4 4.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const CROSS = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2 2 8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const filled = (value) => String(value ?? "").trim().length > 0;
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
const QUOTES = { "‘": "'", "’": "'", "‚": "'", "‛": "'", "′": "'", "“": '"', "”": '"', "„": '"', "″": '"' };
function fold(source) {
  const s = String(source ?? "");
  let text = "", i = 0;
  const starts = [], ends = [];
  for (const ch of s) {
    const n = QUOTES[ch] || ch.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    for (let j = 0; j < n.length; j++) {
      starts.push(i);
      ends.push(i + ch.length);
    }
    text += n;
    i += ch.length;
  }
  return { text, starts, ends };
}
const CJK = /[぀-ヿ㐀-鿿豈-﫿가-힯]/;
const normQ = (s) => fold(String(s ?? "").trim()).text.replace(/\s+/g, " ");
function termsOf(query) {
  const raw = String(query ?? "").trim();
  const terms = fold(raw).text.split(/\s+/).filter(Boolean);
  const active = terms.length > 0 && (CJK.test(raw) || terms.join("").length >= 2);
  return { terms, active };
}
function rangesIn(index, terms) {
  const found = [];
  for (const term of terms) {
    let at = index.text.indexOf(term);
    while (at >= 0) {
      found.push([at, at + term.length]);
      at = index.text.indexOf(term, at + 1);
    }
  }
  found.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const merged = [];
  for (const r of found) {
    const last = merged[merged.length - 1];
    if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
    else merged.push([...r]);
  }
  return merged.map(([a, b]) => ({ a: index.starts[a], b: index.ends[b - 1] }));
}
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 28, 0, 32);
  const openFirst = motion.openFirst !== false;
  const stickyOn = motion.sticky !== false && !still;
  const layer = !still;
  const fine = layer && !lite;
  const groupOk = (g) => filled(g?.title) && (Array.isArray(g?.items) ? g.items : []).some((it) => filled(it?.q));
  const anyGroup = (Array.isArray(config.groups) ? config.groups : []).slice(0, GROUPS).some((g) => groupOk(g && typeof g === "object" ? g : {}));
  const shownGroup = (g, k) => groupOk(g) || !anyGroup && k === 0;
  const groupCount = (Array.isArray(config.groups) ? config.groups : []).slice(0, GROUPS).filter((g, k) => shownGroup(g && typeof g === "object" ? g : {}, k)).length;
  const navOn = motion.nav !== false && groupCount > 1;
  const sampleSet = new Set((Array.isArray(ctx.sampleQuestions) ? ctx.sampleQuestions : []).map(normQ));
  const isSample = (q) => /^\s*sample\b/i.test(String(q ?? "")) || sampleSet.has(normQ(q));
  const realItems = (Array.isArray(config.groups) ? config.groups : []).slice(0, GROUPS).flatMap((entry, k) => {
    const g = entry && typeof entry === "object" ? entry : {};
    return shownGroup(g, k) && Array.isArray(g.items) ? g.items.slice(0, MAX_ITEMS).filter((raw) => raw && typeof raw === "object" && (filled(raw.q) || filled(raw.a))) : [];
  });
  const countsOn = motion.showCounts !== false && realItems.length > 0 && realItems.every((raw) => !isSample(raw.q));
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 760;
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `ms${++uid}`;
  let searching = false, noresLink = null, noresHref = "";
  const pageLang = (() => {
    try {
      return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
    } catch {
      return "en";
    }
  })();
  const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
  const one = (n) => plural.select(n) === "one";
  const T = (group, key) => String(config[group]?.[key] ?? "").trim();
  const fill = (t, vals) => t.replace(/{([nghp])}/g, (m, k) => k in vals ? numFmt.format(vals[k]) : m);
  const say = {
    found: (n, g) => fill(one(n) && T("a11y", "foundOne") || one(g) && T("a11y", "foundOneGroup") || T("a11y", "found"), { n, g }) || numFmt.format(n),
    none: T("a11y", "none"),
    all: (n) => fill(T("a11y", "all"), { n }),
    count: (n) => fill(one(n) && T("counts", "one") || T("counts", "other") || T("counts", "one"), { n }),
    of: (h, n) => fill(T("counts", "of"), { h, n }) || `${numFmt.format(h)} / ${numFmt.format(n)}`,
    clear: T("search", "clear"),
    nav: T("a11y", "groups")
  };
  const nounOn = Boolean(T("counts", "other") || T("counts", "one"));
  const navCounts = countsOn && nounOn && !narrow;
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  chapter.classList.toggle("narrow", narrow);
  chapter.classList.toggle("still", still);
  chapter.classList.toggle("lite", lite);
  chapter.classList.toggle("nonav", !navOn);
  const vars = {
    "--k-pg": plan.pg,
    "--k-tx": plan.tx,
    "--k-mu": plan.mu,
    "--k-ln": plan.ln,
    "--k-l2": plan.l2,
    "--k-ac": plan.ac,
    "--k-ea": plan.ea,
    "--k-sf": plan.sf,
    "--k-fd": plan.fd,
    "--k-mk": plan.mk,
    "--k-bf": plan.bf,
    "--k-hb": plan.hb,
    "--k-d": String(density),
    "--k-r": `${radius}px`
  };
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const stash = (path) => {
    const box2 = make("span", "stash");
    box2.setAttribute("aria-hidden", "true");
    box2.append(ctx.text("span", "", path));
    return box2;
  };
  for (const path of ["counts.other", "counts.one", "counts.of", "a11y.groups", "a11y.found", "a11y.foundOne", "a11y.foundOneGroup", "a11y.none", "a11y.all"]) {
    const [g, k] = path.split(".");
    if (T(g, k)) chapter.append(stash(path));
  }
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  wrap.append(head);
  const headParts = [];
  if (filled(config.eyebrow)) {
    const el = ctx.text("p", "eyebrow ap", "eyebrow");
    head.append(el);
    headParts.push(el);
  }
  const hclip = make("div", "hclip");
  const heading = ctx.text("h2", "heading ap", "heading");
  heading.id = `${id}-h`;
  hclip.append(heading);
  head.append(hclip);
  headParts.push(heading);
  if (filled(config.intro)) {
    const el = ctx.text("p", "intro ap", "intro");
    head.append(el);
    headParts.push(el);
  }
  const s = config.search || {};
  const form = make("form", "search");
  form.setAttribute("role", "search");
  form.noValidate = true;
  const label = ctx.text("label", "vh", "search.label");
  label.htmlFor = `${id}-in`;
  const box = make("div", "box");
  const edge = make("span", "edge");
  edge.setAttribute("aria-hidden", "true");
  const glass = make("span", "glass");
  glass.innerHTML = GLASS;
  const input = make("input", "inp");
  const ph = ctx.text("span", "ph", "search.placeholder");
  ph.setAttribute("aria-hidden", "true");
  ph.id = `${id}-ph`;
  const iw = make("span", "iw");
  input.type = "search";
  input.id = `${id}-in`;
  input.placeholder = " ";
  input.setAttribute("aria-describedby", `${id}-ph`);
  input.autocomplete = "off";
  input.spellcheck = false;
  input.setAttribute("enterkeyhint", "search");
  const clr = make("button", "clr");
  clr.type = "button";
  if (say.clear) clr.setAttribute("aria-label", say.clear);
  clr.innerHTML = CROSS;
  clr.disabled = true;
  iw.append(input, ph);
  box.append(edge, glass, iw, clr);
  const res = make("div", "res");
  res.setAttribute("aria-hidden", "true");
  const live = make("div", "vh");
  live.setAttribute("aria-live", "polite");
  live.setAttribute("aria-atomic", "true");
  form.append(label, box, res, live);
  head.append(form);
  const cols = make("div", "cols");
  wrap.append(cols);
  let aside = null, toc = null, tl = null, marker = null;
  if (navOn) {
    aside = make("div", "aside");
    toc = make("nav", "toc");
    if (say.nav) toc.setAttribute("aria-label", say.nav);
    tl = make("ul", "tl");
    const trk = make("span", "trk");
    trk.setAttribute("aria-hidden", "true");
    marker = make("span", "mark");
    marker.setAttribute("aria-hidden", "true");
    tl.append(trk, marker);
    toc.append(tl);
    aside.append(toc);
    cols.append(aside);
  }
  const main = make("div", "main");
  cols.append(main);
  const roll = (el, text, instant) => {
    const cur = el.querySelector(".rv:not(.ghost)");
    if (cur && cur.textContent === text) return;
    if (!cur || instant || still) {
      el.textContent = "";
      el.append(make("span", "rv", text));
      return;
    }
    el.querySelectorAll(".ghost").forEach((g) => g.remove());
    cur.classList.add("ghost");
    cur.setAttribute("aria-hidden", "true");
    const next = make("span", "rv", text);
    el.append(next);
    animate(cur, [{ transform: "none" }, { transform: "translateY(-110%)" }], 160, 0, EASE, null, "forwards").onfinish = () => cur.remove();
    animate(next, [{ transform: "translateY(110%)" }, { transform: "none" }], 160, 0, EASE);
  };
  const groups = [];
  const allItems = [];
  (Array.isArray(config.groups) ? config.groups : []).slice(0, GROUPS).forEach((entry, k) => {
    const g = entry && typeof entry === "object" ? entry : {};
    if (!shownGroup(g, k)) return;
    const grp = make("section", "grp");
    grp.dataset.actBlock = `group-${k + 1}`;
    const gin = make("div", "gin"), gc = make("div", "gc");
    const gh = make("div", "gh");
    const title = ctx.text("h3", "gt", `groups.${k}.title`);
    title.id = `${id}-g${k}`;
    title.tabIndex = -1;
    const gn = countsOn ? make("span", "gn roll") : null;
    if (gn) {
      gn.setAttribute("aria-hidden", "true");
      gh.append(title, gn);
    } else gh.append(title);
    const grule = make("span", "grule");
    grule.setAttribute("aria-hidden", "true");
    const box2 = make("div", "items");
    gc.append(gh, grule, box2);
    gin.append(gc);
    grp.append(gin);
    grp.setAttribute("aria-labelledby", title.id);
    main.append(grp);
    const group = { k, el: grp, title, gn, rule: grule, items: [], in: true, hits: 0, nav: null };
    (Array.isArray(g.items) ? g.items : []).slice(0, MAX_ITEMS).forEach((raw, n) => {
      if (!raw || typeof raw !== "object" || !filled(raw.q) && !filled(raw.a)) return;
      const el = make("div", "it");
      const itin = make("div", "itin");
      const mk = make("span", "mk");
      mk.setAttribute("aria-hidden", "true");
      const qh = make("h4", "qh");
      const btn = make("button", "q");
      btn.type = "button";
      btn.id = `${id}-q${k}-${n}`;
      btn.setAttribute("aria-controls", `${id}-a${k}-${n}`);
      btn.setAttribute("aria-expanded", "false");
      const qText = String(raw.q ?? "");
      const qt = ctx.text("span", "qt", `groups.${k}.items.${n}.q`);
      const ic = make("span", "ic");
      ic.setAttribute("aria-hidden", "true");
      const ich = make("span", "ich"), icv = make("span", "icv");
      ic.append(ich, icv);
      btn.append(qt, ic);
      qh.append(btn);
      const ans = make("div", "ans");
      ans.id = `${id}-a${k}-${n}`;
      ans.setAttribute("role", "region");
      ans.setAttribute("aria-labelledby", btn.id);
      const ai = make("div", "ai");
      const at = ctx.mark(make("div", "at"), `groups.${k}.items.${n}.a`);
      const paras = [];
      String(raw.a ?? "").split(/(\n[ \t]*\n\s*)/).forEach((part, i) => {
        if (i % 2) {
          at.append(document.createTextNode(part));
          return;
        }
        const pa = make("span", "pa", part);
        at.append(pa);
        paras.push({ el: pa, text: part, index: fold(part) });
      });
      ai.append(at);
      ans.append(ai);
      const rl = make("span", "rl"), ul = make("span", "ul");
      rl.setAttribute("aria-hidden", "true");
      ul.setAttribute("aria-hidden", "true");
      itin.append(mk, qh, ans, rl, ul);
      el.append(itin);
      box2.append(el);
      const qIndex = fold(qText);
      const item = {
        group,
        k,
        n,
        el,
        btn,
        ans,
        qt,
        mk,
        qText,
        qIndex,
        ich,
        paras,
        open: false,
        in: true,
        bySearch: false,
        key: "",
        starts: /* @__PURE__ */ new Set(),
        hay: [qIndex.text, ...paras.map((p) => p.index.text)].join("\0")
      };
      group.items.push(item);
      allItems.push(item);
      scope.listen(btn, "click", () => toggle(item));
    });
    if (gn) roll(gn, say.count(group.items.length), true);
    groups.push(group);
  });
  const total = allItems.length;
  if (navOn) {
    for (const group of groups) {
      const li = make("li");
      const tb = make("button", "tb");
      tb.type = "button";
      const tn = make("span", "tn", String(config.groups?.[group.k]?.title ?? ""));
      tn.dataset.fieldCopy = `groups.${group.k}.title`;
      tn.setAttribute("aria-hidden", "true");
      const tc = navCounts ? make("span", "tc roll") : null;
      if (tc) {
        tc.setAttribute("aria-hidden", "true");
        tb.append(tn, tc);
      } else tb.append(tn);
      li.append(tb);
      tl.append(li);
      group.nav = { tb, tc, name: String(config.groups?.[group.k]?.title ?? "") };
      if (tc) roll(tc, say.count(group.items.length), true);
      labelNav(group);
      scope.listen(tb, "click", () => {
        if (tb.getAttribute("aria-disabled") !== "true") goTo(group, true);
      });
    }
  }
  function labelNav(group) {
    if (!group.nav) return;
    const n = searching ? group.hits : group.items.length;
    group.nav.tb.setAttribute("aria-label", countsOn && nounOn ? `${group.nav.name} (${say.count(n)})` : group.nav.name);
  }
  const tail = make("div", "tail");
  main.append(tail);
  const nores = make("div", "nores");
  nores.setAttribute("aria-hidden", "true");
  nores.inert = true;
  const nrin = make("div", "nrin"), nrc = make("div", "nrc");
  nrc.append(ctx.text("p", "ne", "search.empty"));
  if (filled(s.emptyNote)) nrc.append(ctx.text("p", "nn", "search.emptyNote"));
  const nb = make("div", "nb");
  if (filled(s.cta?.text)) {
    const href = ctx.href("search.cta.link");
    const a = make(href ? "a" : "span", "btn");
    if (href) {
      noresLink = a;
      noresHref = href;
    }
    a.append(ctx.text("span", "bt", "search.cta.text"));
    a.insertAdjacentHTML("beforeend", ARROW);
    nb.append(a);
  }
  const clearBtn = ctx.text("button", "tbtn", "search.clear");
  clearBtn.type = "button";
  clearBtn.disabled = true;
  if (say.clear) nb.append(clearBtn);
  nrc.append(nb);
  nrin.append(nrc);
  nores.append(nrin);
  tail.append(nores);
  const c = config.contact || {};
  let contact = null;
  if (filled(c.text) || filled(c.note) || filled(c.cta?.text)) {
    contact = make("div", "contact");
    const cx = make("div", "cx");
    if (filled(c.text)) cx.append(ctx.text("p", "ct", "contact.text"));
    if (filled(c.note)) cx.append(ctx.text("p", "cn", "contact.note"));
    if (cx.childNodes.length) contact.append(cx);
    if (filled(c.cta?.text)) {
      const href = ctx.href("contact.cta.link");
      const a = make(href ? "a" : "span", "btn");
      if (href) a.setAttribute("href", href);
      a.append(ctx.text("span", "bt", "contact.cta.text"));
      a.insertAdjacentHTML("beforeend", ARROW);
      contact.append(a);
    }
    tail.append(contact);
    tail.dataset.actBlock = "leave";
  } else main.dataset.actBlock = "leave";
  const running = /* @__PURE__ */ new Set();
  const timers = /* @__PURE__ */ new Set();
  let lastFrame = performance.now(), stopLoop = null;
  const busy = () => running.size > 0;
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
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
  function animate(el, frames, duration, delay = 0, easing = EASE, owner = null, fill2 = "backwards") {
    const anim = el.animate(frames, { duration, delay, easing, fill: fill2 });
    running.add(anim);
    owner?.add(anim);
    const end = () => {
      running.delete(anim);
      owner?.delete(anim);
    };
    anim.addEventListener("finish", end);
    anim.addEventListener("cancel", end);
    startLoop();
    return anim;
  }
  const later = (fn, ms) => {
    const off = scope.later(() => {
      timers.delete(rec);
      fn();
    }, ms);
    const rec = { fn, off };
    timers.add(rec);
    return rec;
  };
  const snap = () => {
    chapter.classList.add("snap");
    void chapter.offsetHeight;
    chapter.classList.remove("snap");
  };
  function finishAll() {
    const had = running.size > 0 || timers.size > 0;
    for (const rec of [...timers]) {
      rec.off();
      timers.delete(rec);
      rec.fn();
    }
    for (const anim of [...running]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
    }
    running.clear();
    if (had) snap();
  }
  function setOpen(it, on) {
    it.open = on;
    it.el.classList.toggle("open", on);
    it.btn.setAttribute("aria-expanded", String(on));
    it.ans.inert = !on;
  }
  const flourish = (it) => {
    if (!still) animate(it.ich, [{ transform: "scaleX(1)" }, { transform: "scaleX(1.25)", offset: 0.45 }, { transform: "scaleX(1)" }], 260, 0, EASE);
  };
  function toggle(it) {
    if (pendingAny()) settleEntries();
    it.bySearch = false;
    setOpen(it, !it.open);
    if (it.open) flourish(it);
    kick();
  }
  const defaultOpen = () => still ? [...allItems] : openFirst && allItems[0] ? [allItems[0]] : [];
  function applyOpen(list) {
    for (const it of allItems) {
      setOpen(it, list.includes(it));
      it.bySearch = false;
    }
    snap();
  }
  let liveTimer = null, typeTimer = null, plainTimer = null;
  const setLive = (text) => {
    live.textContent = "";
    scope.later(() => {
      live.textContent = text;
    }, 30);
  };
  const queueLive = (text) => {
    liveTimer?.();
    liveTimer = scope.later(() => {
      liveTimer = null;
      setLive(text);
    }, LIVE_WAIT);
  };
  function paintPiece(el, text, ranges, it, instant) {
    el.textContent = "";
    let at = 0;
    const fresh = [];
    for (const r of ranges) {
      if (r.a > at) el.append(document.createTextNode(text.slice(at, r.a)));
      const m = make("mark", "hit", text.slice(r.a, r.b));
      const key = `${el === it.qt ? "q" : "a"}${r.a}`;
      it.nextStarts.add(key);
      if (instant || still || it.starts.has(key)) m.classList.add("on", "keep");
      else fresh.push(m);
      el.append(m);
      at = r.b;
    }
    if (at < text.length) el.append(document.createTextNode(text.slice(at)));
    return fresh;
  }
  function plain(it) {
    if (!it.key) return;
    it.qt.textContent = it.qText;
    for (const p of it.paras) p.el.textContent = p.text;
    it.key = "";
    it.starts = /* @__PURE__ */ new Set();
  }
  function markItem(it, terms, instant) {
    const qr = rangesIn(it.qIndex, terms);
    const pr = it.paras.map((p) => rangesIn(p.index, terms));
    const key = JSON.stringify([qr, pr]);
    const inAnswer = pr.some((list) => list.length > 0);
    const qAll = terms.every((t) => it.qIndex.text.includes(t));
    if (key !== it.key) {
      it.nextStarts = /* @__PURE__ */ new Set();
      const fresh = [...paintPiece(it.qt, it.qText, qr, it, instant), ...it.paras.flatMap((p, i) => paintPiece(p.el, p.text, pr[i], it, instant))];
      it.starts = it.nextStarts;
      it.key = key;
      if (fresh.length) {
        void it.el.offsetWidth;
        fresh.forEach((m, i) => {
          m.style.transitionDelay = lite ? "0ms" : `${Math.min(i, SWEEP_CAP - 1) * SWEEP_STEP}ms`;
          m.classList.add("on");
        });
      }
    }
    return { inAnswer, qAll };
  }
  function setItemIn(it, on, instant) {
    if (it.in === on) return;
    it.in = on;
    it.el.classList.toggle("out", !on);
    if (on) {
      it.el.inert = false;
      it.el.removeAttribute("aria-hidden");
      if (!instant && !still) animate(it.qt, [{ transform: "translateY(6px)" }, { transform: "none" }], RISE_MS, 0, EASE);
    } else if (instant || still) {
      it.el.inert = true;
      it.el.setAttribute("aria-hidden", "true");
    } else later(() => {
      if (!it.in) {
        it.el.inert = true;
        it.el.setAttribute("aria-hidden", "true");
      }
    }, ITEM_MS + 20);
  }
  function setGroupIn(g, on, instant) {
    if (g.in === on) return;
    g.in = on;
    g.el.classList.toggle("out", !on);
    if (g.nav) g.nav.tb.setAttribute("aria-disabled", String(!on));
    if (on) {
      g.el.inert = false;
      g.el.removeAttribute("aria-hidden");
    } else if (instant || still) {
      g.el.inert = true;
      g.el.setAttribute("aria-hidden", "true");
    } else later(() => {
      if (!g.in) {
        g.el.inert = true;
        g.el.setAttribute("aria-hidden", "true");
      }
    }, GROUP_MS + 20);
  }
  function setNores(on, instant) {
    if (nores.classList.contains("show") === on) return;
    nores.classList.toggle("show", on);
    nores.inert = !on;
    clearBtn.disabled = !on;
    if (noresLink) {
      if (on) noresLink.setAttribute("href", noresHref);
      else noresLink.removeAttribute("href");
    }
    if (on) nores.removeAttribute("aria-hidden");
    else nores.setAttribute("aria-hidden", "true");
    if (on && !instant && !still) animate(nrc, [{ transform: "translateY(8px)" }, { transform: "none" }], 240, 0, EASE);
  }
  function apply(raw, instant = false) {
    const { terms, active } = termsOf(raw);
    if (plainTimer) {
      plainTimer();
      plainTimer = null;
      allItems.forEach(plain);
    }
    if (!active) {
      clearFilter(instant, filled(raw));
      return;
    }
    searching = true;
    let hits = 0, hitGroups = 0;
    for (const g of groups) {
      g.hits = 0;
      for (const it of g.items) {
        const ok = terms.every((t) => it.hay.includes(t));
        if (ok) {
          const { inAnswer, qAll } = markItem(it, terms, instant);
          g.hits++;
          if (inAnswer && !qAll && !it.open) {
            setOpen(it, true);
            it.bySearch = true;
          } else if (it.bySearch && qAll) {
            setOpen(it, false);
            it.bySearch = false;
          }
        } else {
          plain(it);
          if (it.bySearch) {
            setOpen(it, false);
            it.bySearch = false;
          }
        }
        setItemIn(it, ok, instant);
      }
      hits += g.hits;
      if (g.hits) hitGroups++;
      setGroupIn(g, g.hits > 0, instant);
      if (g.gn) roll(g.gn, say.of(g.hits, g.items.length), instant);
      if (g.nav?.tc) roll(g.nav.tc, say.count(g.hits), instant);
      labelNav(g);
    }
    const line = hits ? say.found(hits, hitGroups) : say.none;
    res.textContent = line;
    res.classList.add("on");
    setNores(hits === 0, instant);
    if (instant) {
      snap();
      setLive(line);
    } else queueLive(line);
    kick();
    track(true);
  }
  function clearFilter(instant, keepText = false) {
    const was = searching;
    searching = false;
    for (const g of groups) {
      for (const it of g.items) {
        if (it.bySearch) {
          setOpen(it, false);
          it.bySearch = false;
        }
        setItemIn(it, true, instant);
      }
      setGroupIn(g, true, instant);
      if (g.gn) roll(g.gn, say.count(g.items.length), instant);
      if (g.nav?.tc) roll(g.nav.tc, say.count(g.items.length), instant);
      labelNav(g);
    }
    res.classList.remove("on");
    setNores(false, instant);
    const marked = allItems.filter((it) => it.key);
    if (instant || still) marked.forEach(plain);
    else if (marked.length) {
      for (const it of marked) it.el.querySelectorAll("mark.hit").forEach((m) => {
        m.classList.remove("keep");
        m.style.transitionDelay = "0ms";
        m.classList.add("off");
      });
      plainTimer = scope.later(() => {
        plainTimer = null;
        if (!searching) marked.forEach(plain);
      }, 180);
    }
    if (instant) snap();
    if (was && !keepText) {
      if (instant) setLive(say.all(total));
      else queueLive(say.all(total));
    }
    kick();
    track(true);
  }
  function setQuery(text, instant) {
    typeTimer?.();
    typeTimer = null;
    input.value = text;
    form.classList.toggle("has", text.length > 0);
    clr.disabled = !text.length;
    apply(text, instant);
  }
  scope.listen(input, "input", () => {
    const value = input.value;
    form.classList.toggle("has", value.length > 0);
    clr.disabled = !value.length;
    if (pendingAny()) settleEntries();
    typeTimer?.();
    if (!value.trim()) {
      typeTimer = null;
      apply("", false);
      return;
    }
    typeTimer = scope.later(() => {
      typeTimer = null;
      apply(input.value, false);
    }, DEBOUNCE);
  });
  scope.listen(form, "submit", (e) => {
    e.preventDefault();
    firstVisible()?.btn.focus();
  });
  const clearAndFocus = () => {
    setQuery("", false);
    input.focus();
  };
  scope.listen(clr, "click", clearAndFocus);
  scope.listen(clearBtn, "click", clearAndFocus);
  const visible = () => allItems.filter((it) => it.in && it.group.in);
  const firstVisible = () => visible()[0];
  scope.listen(input, "keydown", (e) => {
    if (e.key === "Escape") {
      if (input.value) {
        e.preventDefault();
        setQuery("", false);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      const it = firstVisible();
      if (it) {
        e.preventDefault();
        it.btn.focus();
      }
    }
  });
  scope.listen(main, "keydown", (e) => {
    const list = visible();
    const at = list.findIndex((it) => it.btn === e.target);
    if (at < 0) return;
    if (e.key === "Escape") {
      e.preventDefault();
      input.focus();
      return;
    }
    let next = null;
    if (e.key === "ArrowDown") next = list[Math.min(at + 1, list.length - 1)];
    else if (e.key === "ArrowUp") {
      if (at === 0) {
        e.preventDefault();
        input.focus();
        return;
      }
      next = list[at - 1];
    } else if (e.key === "Home") next = list[0];
    else if (e.key === "End") next = list[list.length - 1];
    else return;
    e.preventDefault();
    next?.btn.focus();
  });
  let current = null, sticky = false;
  function placeMarker() {
    if (!marker || layer) return;
    const btn = current?.nav?.tb;
    if (!btn) {
      marker.style.transform = "translateY(0px) scaleY(0)";
      return;
    }
    const li = btn.parentNode;
    marker.style.transform = `translateY(${li.offsetTop}px) scaleY(${(li.offsetHeight / 100).toFixed(4)})`;
  }
  function setCurrent(next, force) {
    if (next === current && !force) return;
    current = next;
    for (const g of groups) if (g.nav) {
      const on = g === current && g.in;
      g.nav.tb.classList.toggle("cur", on);
      if (on) g.nav.tb.setAttribute("aria-current", "true");
      else g.nav.tb.removeAttribute("aria-current");
    }
    placeMarker();
  }
  function track(force = false) {
    paint(force);
  }
  let geo = null, paintedY = NaN, paintedH = 0, kickUntil = 0, kickOff = null;
  const written = /* @__PURE__ */ new WeakMap();
  const put = (el, name, value) => {
    const text = value.toFixed(3);
    let rec = written.get(el);
    if (!rec) {
      rec = {};
      written.set(el, rec);
    }
    if (rec[name] === text) return;
    rec[name] = text;
    el.style.setProperty(name, text);
  };
  function measure() {
    const c2 = chapter.getBoundingClientRect().top;
    const rel = (el) => el.getBoundingClientRect().top - c2;
    const lineMid = narrow ? 11 : 13;
    geo = {
      box: rel(box) + box.offsetHeight / 2,
      groups: groups.map((g) => ({ g, top: rel(g.title), rule: rel(g.rule), bottom: g.el.getBoundingClientRect().bottom - c2 })),
      items: fine ? allItems.map((it) => ({ it, y: rel(it.qt) + lineMid })) : [],
      nav: marker && !narrow ? groups.map((g) => ({ top: g.nav.tb.parentNode.offsetTop, h: g.nav.tb.parentNode.offsetHeight })) : null
    };
  }
  function paint(force = false) {
    if (!geo) return;
    const vh = window.innerHeight, sy = window.scrollY, room = Math.max(0, maxScroll() - sy);
    const c2 = chapter.getBoundingClientRect().top;
    paintedY = sy;
    paintedH = vh;
    const prog = (y, a2, b2) => {
      const atMax = y - room;
      if (atMax > b2) {
        a2 += atMax - b2;
        b2 = atMax;
      }
      return a2 > b2 ? clamp((a2 - y) / (a2 - b2), 0, 1) : 1;
    };
    const line = READ_LINE * vh, slide = SLIDE * vh;
    const shown = geo.groups.filter((x) => x.g.in);
    let f = 0, next = shown[0]?.g || groups[0] || null;
    shown.forEach((x, i) => {
      if (!i) return;
      const t = smooth(prog(c2 + x.top, line + slide, line));
      f += t;
      if (t >= 0.5) next = x.g;
    });
    setCurrent(next, force);
    if (!layer) return;
    put(edge, "--e", prog(c2 + geo.box, EDGE_IN[0] * vh, EDGE_IN[1] * vh));
    put(glass, "--gl", prog(c2 + geo.box, GLASS_IN[0] * vh, GLASS_IN[1] * vh));
    for (const x of geo.groups) if (x.g.in) put(x.g.rule, "--r", prog(c2 + x.rule, RULE_IN[0] * vh, RULE_IN[1] * vh));
    if (fine) {
      for (const { it, y } of geo.items) {
        if (!it.in || !it.group.in) continue;
        put(it.mk, "--d", prog(c2 + y, BAR_IN[0] * vh, BAR_IN[1] * vh));
        put(it.mk, "--t", prog(c2 + y, BAR_LIT[0] * vh, BAR_LIT[1] * vh));
      }
    }
    if (!geo.nav || !shown.length) return;
    const at = (x) => geo.nav[groups.indexOf(x.g)];
    const i0 = Math.min(Math.floor(f), shown.length - 1), fr = Math.min(1, f - i0);
    const a = at(shown[i0]), b = at(shown[Math.min(i0 + 1, shown.length - 1)]);
    const grow = smooth(prog(c2 + shown[0].top, GROW_IN[0] * vh, GROW_IN[1] * vh));
    const tf = `translateY(${(a.top + (b.top - a.top) * fr).toFixed(1)}px) scaleY(${((a.h + (b.h - a.h) * fr) * grow / 100).toFixed(4)})`;
    if (marker.style.transform !== tf) marker.style.transform = tf;
    if (!fine) return;
    shown.forEach((x, i) => {
      const end = i + 1 < shown.length ? shown[i + 1].top : x.bottom;
      put(x.g.nav.tb, "--f", prog(c2 + x.top, line, line - Math.max(1, end - x.top)));
    });
    for (const x of geo.groups) if (!x.g.in) put(x.g.nav.tb, "--f", 0);
  }
  function kick(ms = 480) {
    kickUntil = performance.now() + ms;
    if (kickOff || !scope.alive) return;
    kickOff = scope.loop(() => {
      measure();
      paint();
      if (performance.now() > kickUntil) {
        kickOff?.();
        kickOff = null;
      }
    });
  }
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const gapAbove = () => sticky ? STICK + 16 : 80;
  function goTo(group, focus) {
    if (pendingAny()) settleEntries();
    const y = Math.min(maxScroll(), Math.max(0, docTop(group.title) - gapAbove()));
    window.scrollTo({ top: y, behavior: still ? "auto" : "smooth" });
    if (!focus) return;
    let done = false;
    const land = () => {
      if (done || !scope.alive) return;
      done = true;
      off();
      group.title.focus({ preventScroll: true });
    };
    const off = scope.listen(window, "scrollend", land);
    scope.later(land, still || Math.abs(window.scrollY - y) < 2 ? 0 : 900);
  }
  const entries = [];
  entries.push({ key: "head", el: head, play: playHead });
  groups.forEach((g) => entries.push({ key: `g${g.k}`, el: g.el, group: g, play: (instant, order) => playGroup(g, instant, order) }));
  for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
  const pendingAny = () => entries.some((entry) => entry.state === "pending");
  function playHead(instant) {
    if (instant || still) return;
    headParts.forEach((el, i) => animate(el, [{ transform: `translateY(${HEAD_PX}px)` }, { transform: "none" }], HEAD_MS, i * HEAD_STEP));
  }
  function playGroup(g, instant, order) {
    if (instant || still) return;
    const first = g.items.find((it) => it.open && !it.bySearch);
    if (first && first === allItems[0] && openFirst && !searching) {
      setOpen(first, false);
      snap();
      later(() => {
        if (!first.open) {
          setOpen(first, true);
          flourish(first);
        }
      }, OPEN_AT);
    }
  }
  function begin(entry, instant, order = 0) {
    entry.state = "done";
    entry.rewound = false;
    memo.add(entry.key);
    entry.el.classList.remove("pend");
    snap();
    entry.play(instant, order);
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
    let order = 0;
    for (const entry of entries) {
      if (entry.state === "done") continue;
      const r = entry.el.getBoundingClientRect();
      if (r.top >= vh) {
        entry.state = "pending";
        entry.el.classList.add("pend");
      } else if (r.bottom > 0) begin(entry, false, entry.group ? order++ : 0);
      else {
        entry.state = "done";
        memo.add(entry.key);
      }
    }
    placeMarker();
  }
  function triggers(instant) {
    const vh = window.innerHeight;
    let order = 0;
    for (const entry of entries) {
      if (entry.state !== "pending") continue;
      const r = entry.el.getBoundingClientRect();
      if (entry.rewound) {
        if (Math.min(r.bottom, vh) - Math.max(r.top, 0) >= 0.12 * Math.min(r.height, vh)) begin(entry, instant);
        continue;
      }
      if (r.bottom <= 0) begin(entry, true);
      else if (vh - r.top >= 0.12 * Math.min(r.height, vh)) begin(entry, instant, entry.group ? order++ : 0);
    }
  }
  function settleEntries() {
    for (const entry of entries) if (entry.state === "pending") begin(entry, true);
  }
  function settleAll() {
    settleEntries();
    finishAll();
  }
  function layout() {
    sticky = navOn && !narrow && stickyOn && toc && toc.offsetHeight <= window.innerHeight - STICK - 24;
    chapter.classList.toggle("nostick", !sticky);
    measure();
    placeMarker();
    track(true);
  }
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
    paint();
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
    const settling = now < kickUntil + 200;
    if (settling) measure();
    if (settling || Math.abs(window.scrollY - paintedY) > 0.5 || window.innerHeight !== paintedH) paint();
    scope.later(poll, POLL);
  };
  scope.later(poll, POLL);
  const relayout = () => {
    const y = window.scrollY;
    layout();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    if (!still) triggers(false);
  };
  const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 760;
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
    if (toc) watch.observe(toc);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  applyOpen(defaultOpen());
  lastW = chapter.clientWidth;
  layout();
  prime();
  ctx.replayOnReturn?.(() => {
    if (still) return;
    const entry = entries.find((e) => e.key === "head");
    if (!entry) return;
    finishAll();
    entry.state = "pending";
    entry.rewound = true;
    memo.delete("head");
    head.classList.add("pend");
  });
  const groupOf = (k) => groups.find((g) => g.k === k) || null;
  const missWord = () => allItems.some((it) => it.hay.includes(SAMPLE_MISS)) ? "xqzvj" : SAMPLE_MISS;
  function posFor(key) {
    const vh = window.innerHeight;
    let y;
    const gm = /^group-(\d)$/.exec(key);
    if (key === "head") y = docTop(chapter);
    else if (gm) y = docTop(groupOf(Number(gm[1]) - 1).el) - 0.18 * vh;
    else if (key === "leave") y = docTop(tail) - 0.3 * vh;
    else if (key === "searching" || key === "no-results") y = docTop(form) - 0.12 * vh;
    else y = docTop(groups[0]?.el || main) - 0.18 * vh;
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    const gm = /^group-(\d)$/.exec(act);
    if (gm && !groupOf(Number(gm[1]) - 1)) return null;
    settleAll();
    if (key === "searching") {
      setQuery(SAMPLE_HIT, true);
    } else if (key === "no-results") {
      setQuery(missWord(), true);
    } else {
      setQuery("", true);
      applyOpen(still || key === "all-open" ? [...allItems] : defaultOpen());
    }
    finishAll();
    const y = posFor(key);
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  const reveal = (path) => {
    const key = String(path || "");
    let y = null;
    const m = /^groups\.(\d+)\.items\.(\d+)/.exec(key);
    const tm = /^groups\.(\d+)\.title/.exec(key);
    if (m) {
      const it = allItems.find((x) => x.k === Number(m[1]) && x.n === Number(m[2]));
      if (it) {
        settleAll();
        setQuery("", true);
        if (!it.open) {
          setOpen(it, true);
          snap();
        }
        const vh = window.innerHeight;
        y = Math.min(maxScroll(), Math.max(0, docTop(it.el) + Math.min(it.el.offsetHeight, vh * 0.8) / 2 - vh / 2));
      } else y = locate("group-1");
    } else if (tm && groupOf(Number(tm[1]))) {
      settleAll();
      setQuery("", true);
      y = Math.min(maxScroll(), Math.max(0, docTop(groupOf(Number(tm[1])).title) - gapAbove()));
    } else if (/^search\.(empty|emptyNote|cta)/.test(key)) y = locate("no-results");
    else if (/^contact/.test(key)) y = locate("leave");
    else y = locate("head");
    if (y !== null) {
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      track(true);
    }
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  DEFAULT_COUNTS,
  GROUPS,
  MAX_ITEMS,
  MIN_ITEMS,
  PREVIEW_POINTS,
  SAMPLE_HIT,
  SAMPLE_MISS,
  colourPlan,
  contrast,
  css,
  fold,
  forgetPlayed,
  normQ,
  setup,
  termsOf,
  timeline
};
