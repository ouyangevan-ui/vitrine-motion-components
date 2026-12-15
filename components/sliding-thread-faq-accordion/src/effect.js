import { clamp } from "./runtime/ease.js";
const MIN_ITEMS = 1;
const MAX_ITEMS = 10;
const DEFAULT_ITEMS = 6;
const SPANS = [["head", 0, 0.5], ["list", 0.5, 1.08], ["leave", 1.08, 1.83]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.6, list: 0.45, leave: 0.5 };
const PREVIEW_POINTS = { list: ["list", 1], third: ["list", 0.8], "all-open": ["list", 0.6] };
const OPEN_MS = 360, SHRINK_MS = 240, LINE_MS = 320, LINE_STEP = 45, LINE_CAP = 8;
const ASIDE_MS = 480, ASIDE_PX = 12, ASIDE_STEP = 70, LITE_MS = 480, LITE_PX = 12;
const JUMP = 0.3, POLL = 150, STALL = 100, TAIL = 80;
const EASE = "cubic-bezier(.2,.7,.2,1)";
const LINE_WIDE = 0.62, LINE_NARROW = 0.66, ARRIVE_WIDE = 0.36, ARRIVE_NARROW = 0.3, DRIFT = 34;
const smooth = (t) => t * t * (3 - 2 * t);
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t) => ((ax * t + bx) * t + cx) * t, sy = (t) => ((ay * t + by) * t + cy) * t;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 22; i++) {
      t = (lo + hi) / 2;
      if (sx(t) < x) lo = t;
      else hi = t;
    }
    return sy(t);
  };
}
const easeJs = bezier(0.2, 0.7, 0.2, 1);
const DEF = {
  paper: "#f6f1e8",
  ink: "#23283b",
  muted: "#5c6072",
  line: "#d9d2c5",
  line2: "#b9b1a2",
  accent: "#b0502a",
  surface: "#ede6d8",
  base: "#faf8f4",
  text: "#1a1c21",
  subtle: "#5d616b",
  rule: "#dcd8d0",
  highlight: "#2c6e8a"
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
  let pg, tx, mu, ln, l2, ac, sf;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    ac = lift(get("highlight"), pg, 3);
    const surface = get("surface");
    sf = within(surface, pg, 1.02, 1.6) ? surface : mixRgb(tx, pg, 0.05);
    const subtle = get("subtle");
    mu = contrast(subtle, pg) >= 4.5 && contrast(subtle, sf) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
    const rule = get("rule");
    ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.16);
    l2 = mixRgb(tx, pg, 0.32);
  } else {
    pg = get("paper");
    const ink = get("ink"), base = get("base"), text = get("text");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
    ac = lift(get("accent"), pg, 3);
    const surface = get("surface");
    sf = within(surface, pg, 1.03, 1.6) && sameSide(surface, pg, tx) ? surface : mixRgb(tx, pg, 0.06);
    const muted = get("muted");
    mu = contrast(muted, pg) >= 4.5 && contrast(muted, sf) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
    const line = get("line"), line2 = get("line2");
    ln = within(line, pg, 1.1, 2.2) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.16);
    l2 = within(line2, pg, 1.4, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.32);
  }
  tx = lift2(tx, pg, sf, 7);
  mu = lift2(mu, pg, sf, 4.5);
  ac = lift2(ac, pg, sf, 3);
  const ea = contrast(ac, pg) >= 4.5 ? ac : palette === "theme" ? tx : lift(ac, pg, 4.5);
  const xc = lift(best(ac, [tx, pg]), ac, 4.5);
  const hq = lift(mixRgb(ac, tx, 0.3), pg, 7);
  const bf = lift(best(tx, [pg, sf]), tx, 4.5);
  return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ln: hexOf(ln), l2: hexOf(l2), ac: hexOf(ac), ea: hexOf(ea), sf: hexOf(sf), xc: hexOf(xc), hq: hexOf(hq), bf: hexOf(bf) };
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
const css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};overflow-x:clip;
  padding:calc(clamp(72px,9cqi,120px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--surface);border-bottom-color:var(--base)}
.cols{display:grid;grid-template-columns:minmax(0,34fr) minmax(0,60fr);column-gap:6%;align-items:start;
  border:0 solid var(--text);border-left-color:var(--subtle);border-right-color:var(--rule);border-bottom-color:var(--highlight)}
.mirror .cols{grid-template-columns:minmax(0,60fr) minmax(0,34fr)}
.mirror .aside{order:2}
.aside{min-inline-size:0}
.eyebrow{margin:0 0 12px;font:500 12px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.heading{margin:0;font:400 clamp(34px,3.4cqi,50px)/1.06 ${DISPLAY};letter-spacing:-.005em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:16px 0 0;max-inline-size:34ch;font:400 16px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.contact{margin-top:36px;padding:22px 24px;border-radius:var(--k-r);background:var(--k-sf);display:flex;flex-direction:column;align-items:flex-start}
.contact>:first-child{margin-top:0}
.ct{margin:0;max-inline-size:100%;font:400 19px/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.cn{margin:10px 0 0;max-inline-size:100%;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cta{margin-top:16px;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:42px;max-inline-size:100%;padding:8px 20px;box-sizing:border-box;
  border:1px solid var(--k-tx);border-radius:999px;color:var(--k-tx);background:transparent;font:500 14px/1.25 ${BODY};text-align:center;text-decoration:none;
  overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
a.cta:hover{background:var(--k-tx);color:var(--k-bf)}
a.cta:hover svg{transform:translateX(3px)}
.cta:focus-visible{outline:2px solid var(--k-ac);outline-offset:4px}
.list{position:relative;min-inline-size:0;padding-inline-start:28px}
.rail{position:absolute;top:0;bottom:0;left:.5px;inline-size:1px;background:var(--k-ln);transform-origin:50% 0;pointer-events:none}
.trace{position:absolute;top:0;bottom:0;left:.5px;inline-size:1px;background:var(--k-tx);transform-origin:50% 0;pointer-events:none}
.thread{position:absolute;top:0;left:0;inline-size:2px;block-size:100px;background:var(--k-ac);transform-origin:0 0;transform:scaleY(0);pointer-events:none}
.bead{position:absolute;top:100%;left:-3.5px;inline-size:9px;block-size:9px;margin-top:-4.5px;border-radius:50%;background:var(--k-ac);box-shadow:0 0 0 3px var(--k-pg);pointer-events:none}
.it{position:relative}
.st{position:absolute;top:calc(22px * var(--k-d) + 12.5px);left:-27px;inline-size:17px;block-size:1px;background:var(--k-tx);transform-origin:0 50%;pointer-events:none}
.qh{margin:0;font:inherit}
.q{appearance:none;background:none;border:0;margin:0;inline-size:100%;box-sizing:border-box;display:grid;grid-template-columns:40px minmax(0,1fr) 30px;align-items:start;
  padding:calc(22px * var(--k-d)) 0;color:inherit;font:inherit;text-align:start;cursor:pointer;border-radius:6px;-webkit-tap-highlight-color:transparent}
.q:focus-visible{outline:2px solid var(--k-ac);outline-offset:4px}
.no{font:500 12px/26px ${MONO};letter-spacing:.06em;color:var(--k-mu);color:color-mix(in srgb,var(--k-ea) calc(var(--g,0) * 100%),var(--k-mu));
  transform:translateX(calc(var(--g,0) * 3px));transition:color .2s}
.qt{min-inline-size:0;padding-inline-end:16px;font:400 20px/1.3 ${DISPLAY};color:var(--k-tx);color:color-mix(in srgb,var(--k-hq) calc(var(--g,0) * 100%),var(--k-tx));
  overflow-wrap:anywhere;transition:color .16s}
.ring{position:relative;inline-size:30px;block-size:30px;margin-top:-2px;box-sizing:border-box;border:1px solid var(--k-l2);border-radius:50%;transition:border-color .16s}
.dot{position:absolute;inset:-1px;border-radius:50%;background:var(--k-ac);transform:scale(0);transition:transform .26s ${EASE}}
.plus{position:absolute;left:50%;top:50%;inline-size:12px;block-size:12px;margin:-6px 0 0 -6px;color:var(--k-tx);transition:transform .26s ${EASE},color .26s}
.plus::before,.plus::after{content:"";position:absolute;background:currentColor;border-radius:1px}
.plus::before{left:0;right:0;top:5.25px;block-size:1.5px}
.plus::after{top:0;bottom:0;left:5.25px;inline-size:1.5px}
.open .dot{transform:scale(1)}
.open .plus{transform:rotate(45deg);color:var(--k-xc)}
.open .no{color:var(--k-ea)}
.open .ring{border-color:var(--k-ac)}
@media (hover:hover){
  .q:hover .qt{color:var(--k-hq)}
  .it:not(.open) .q:hover .ring{border-color:var(--k-tx)}
}
.ans{display:grid;grid-template-rows:0fr;transition:grid-template-rows .24s ${EASE}}
.open .ans{grid-template-rows:1fr;transition-duration:.36s}
.ai{min-block-size:0;overflow:hidden}
.at{padding:0 0 calc(24px * var(--k-d)) 40px;max-inline-size:60ch;font:400 16px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.chapter .at.probe{position:absolute;top:0;left:0;padding:0;max-inline-size:none;visibility:hidden;pointer-events:none}
.pa{display:block}
.pa:empty{display:none}
.pa+.pa{margin-top:.8em}
.ln{display:block;overflow:clip;overflow-clip-margin:.15em}
.lt{display:block}
.rl{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%;pointer-events:none}
.ul{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ac);transform:scaleX(0);transform-origin:100% 50%;transition:transform .22s ${EASE};pointer-events:none}
.open .ul{transform:scaleX(1);transform-origin:0 50%;transition-duration:.32s}
.pending>.ap,.ap.pending,.lite .list.pending{opacity:0}
@media print{.aside,.top,.contact>*,.qh,.ans,.rl,.st,.trace,.bead{transform:none!important}.it{--g:0!important}}
.still *,.snap *{transition:none!important}
.narrow.chapter{padding-inline:20px}
.narrow .cols{grid-template-columns:minmax(0,1fr);row-gap:calc(40px * var(--k-d))}
.narrow .heading{font-size:30px;line-height:1.08}
.narrow .intro{font-size:15px}
.narrow .contact{margin-top:0}
.narrow .cta{display:flex;align-self:stretch}
.narrow .list{padding-inline-start:16px}
.narrow .st{top:calc(22px * var(--k-d) + 11.2px);left:-15px;inline-size:9px}
.narrow .q{grid-template-columns:30px minmax(0,1fr) 26px}
.narrow .no{line-height:23.4px}
.narrow .qt{font-size:18px;padding-inline-end:12px}
.narrow .ring{inline-size:26px;block-size:26px;margin-top:-1.3px}
.narrow .at{font-size:15px;padding-inline-start:30px}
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
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 16, 0, 40);
  const single = motion.single !== false;
  const openFirst = motion.openFirst !== false;
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
  const mirror = motion.mirror === true && !narrow;
  const id = `st${++uid}`;
  const layerOn = !still && !lite;
  const LINE_AT = narrow ? LINE_NARROW : LINE_WIDE, ARRIVE = narrow ? ARRIVE_NARROW : ARRIVE_WIDE;
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  chapter.classList.toggle("narrow", narrow);
  chapter.classList.toggle("still", still);
  chapter.classList.toggle("lite", lite);
  chapter.classList.toggle("mirror", mirror);
  const vars = {
    "--k-pg": plan.pg,
    "--k-tx": plan.tx,
    "--k-mu": plan.mu,
    "--k-ln": plan.ln,
    "--k-l2": plan.l2,
    "--k-ac": plan.ac,
    "--k-ea": plan.ea,
    "--k-sf": plan.sf,
    "--k-xc": plan.xc,
    "--k-hq": plan.hq,
    "--k-bf": plan.bf,
    "--k-d": String(density),
    "--k-r": `${radius}px`
  };
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const cols = make("div", "cols");
  wrap.append(cols);
  const aside = make("div", "aside");
  cols.append(aside);
  const top = make("div", "top");
  top.dataset.actBlock = "head";
  aside.append(top);
  const topParts = [];
  if (filled(config.eyebrow)) topParts.push(ctx.text("p", "eyebrow ap", "eyebrow"));
  const heading = ctx.text("h2", "heading ap", "heading");
  heading.id = `${id}-h`;
  topParts.push(heading);
  if (filled(config.intro)) topParts.push(ctx.text("p", "intro ap", "intro"));
  top.append(...topParts);
  let contact = null;
  const c = config.contact || {};
  if (filled(c.text) || filled(c.note) || filled(c.cta?.text)) {
    contact = make("div", "contact ap");
    contact.dataset.actBlock = "leave";
    if (filled(c.text)) contact.append(ctx.text("p", "ct", "contact.text"));
    if (filled(c.note)) contact.append(ctx.text("p", "cn", "contact.note"));
    if (filled(c.cta?.text)) {
      const href = ctx.href("contact.cta.link");
      const a = make(href ? "a" : "span", "cta");
      if (href) a.setAttribute("href", href);
      a.append(ctx.text("span", "ctt", "contact.cta.text"));
      a.insertAdjacentHTML("beforeend", ARROW);
      contact.append(a);
    }
  } else wrap.dataset.actBlock = "leave";
  const list = make("div", "list");
  list.dataset.actBlock = "list";
  cols.append(list);
  if (contact) {
    if (narrow) cols.append(contact);
    else aside.append(contact);
  }
  const rail = make("span", "rail");
  const trace = make("span", "trace");
  const thread = make("span", "thread");
  const bead = make("span", "bead");
  for (const el of [rail, trace, thread, bead]) el.setAttribute("aria-hidden", "true");
  const qs = make("div", "qs");
  list.append(rail, trace, thread, bead, qs);
  const source = (Array.isArray(config.items) ? config.items : []).slice(0, MAX_ITEMS);
  const items = [];
  source.forEach((entry, k) => {
    if (!entry || typeof entry !== "object" || !filled(entry.q)) return;
    const el = make("div", "it");
    const qh = make("h3", "qh");
    const btn = make("button", "q");
    btn.type = "button";
    btn.id = `${id}-q${k}`;
    btn.setAttribute("aria-controls", `${id}-a${k}`);
    btn.setAttribute("aria-expanded", "false");
    const no = make("span", "no", String(items.length + 1).padStart(2, "0"));
    no.setAttribute("aria-hidden", "true");
    const ring = make("span", "ring");
    ring.setAttribute("aria-hidden", "true");
    ring.append(make("span", "dot"), make("span", "plus"));
    btn.append(no, ctx.text("span", "qt", `items.${k}.q`), ring);
    qh.append(btn);
    const ans = make("div", "ans");
    ans.id = `${id}-a${k}`;
    ans.setAttribute("role", "region");
    ans.setAttribute("aria-labelledby", btn.id);
    const ai = make("div", "ai");
    const at = ctx.mark(make("div", "at"), `items.${k}.a`);
    const raw = String(entry.a ?? "");
    const paras = [];
    raw.split(/(\n[ \t]*\n\s*)/).forEach((part, i) => {
      if (i % 2) {
        at.append(document.createTextNode(part));
        return;
      }
      const pa = make("span", "pa", part);
      at.append(pa);
      paras.push({ el: pa, text: part });
    });
    ai.append(at);
    ans.append(ai);
    const rl = make("span", "rl"), ul = make("span", "ul"), st = make("span", "st");
    for (const mark of [rl, ul, st]) mark.setAttribute("aria-hidden", "true");
    el.append(qh, ans, rl, ul, st);
    qs.append(el);
    const item = { k, i: items.length, el, qh, btn, ans, at, rl, st, paras, open: false, lines: [], anims: /* @__PURE__ */ new Set(), g: null, gv: "" };
    items.push(item);
    scope.listen(btn, "click", () => toggle(item));
  });
  const running = /* @__PURE__ */ new Set();
  let lastFrame = performance.now(), stopLoop = null;
  let tween = null, anchor = null;
  const busy = () => running.size > 0 || tween !== null || anchor !== null;
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
  const startLoop = () => {
    lastFrame = performance.now();
    if (stopLoop) return;
    stopLoop = scope.loop(() => {
      const now = lastFrame = performance.now();
      stepHead(now);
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
  const animate = (el, frames, duration, delay, easing = EASE, owner = null) => {
    const anim = el.animate(frames, { duration, delay, easing, fill: "backwards" });
    running.add(anim);
    owner?.add(anim);
    const end = () => {
      running.delete(anim);
      owner?.delete(anim);
    };
    anim.onfinish = end;
    anim.oncancel = end;
    startLoop();
    return anim;
  };
  const snap = () => {
    chapter.classList.add("snap");
    void chapter.offsetHeight;
    chapter.classList.remove("snap");
  };
  let head = { y: 0, h: 0 };
  let order = [];
  let lastClosed = null;
  let fullLook = still;
  let touched = false, reach = Infinity, shownHead = { y: 0, h: 0 };
  const paintHead = () => {
    const h = layerOn && !touched ? clamp(reach - head.y, 0, head.h) : head.h;
    shownHead = { y: head.y, h };
    thread.style.transform = `translate3d(0,${head.y.toFixed(2)}px,0) scaleY(${Math.max(0, h / 100).toFixed(4)})`;
  };
  function headTarget() {
    if (fullLook && items.length && items.every((it) => it.open)) return { y: 0, h: list.offsetHeight };
    const focus = order.length ? order[order.length - 1] : null;
    if (focus) return { y: focus.el.offsetTop, h: focus.el.offsetHeight };
    return { y: lastClosed ? lastClosed.el.offsetTop : 0, h: 0 };
  }
  const placeHead = () => {
    head = headTarget();
    paintHead();
  };
  function moveHead(duration, delay = 0, from = null) {
    if (still || lite) {
      tween = null;
      placeHead();
      return;
    }
    if (from) {
      head = from;
      paintHead();
    }
    tween = { from: { ...head }, t0: performance.now() + delay, duration };
    startLoop();
  }
  function stepHead(now) {
    if (anchor) {
      const r = anchor.el.getBoundingClientRect().top, shift = r - list.getBoundingClientRect().top - anchor.rel;
      const d = r - anchor.top, room = shift - anchor.done;
      if (Math.abs(d) > 0.5 && Math.abs(room) > 0.5 && Math.sign(d) === Math.sign(room)) {
        const c2 = Math.sign(d) * Math.min(Math.abs(d), Math.abs(room));
        window.scrollBy(0, c2);
        anchor.done += c2;
        prevY = eventY = window.scrollY;
        lastEventAt = now;
      }
    }
    if (!tween) return;
    const p = clamp((now - tween.t0) / tween.duration, 0, 1), e = easeJs(p), goal = headTarget();
    head = { y: tween.from.y + (goal.y - tween.from.y) * e, h: tween.from.h + (goal.h - tween.from.h) * e };
    paintHead();
    if (now - tween.t0 > tween.duration + TAIL) {
      tween = null;
      anchor = null;
      placeHead();
    }
  }
  function finishAll() {
    const had = running.size > 0 || tween !== null || anchor !== null;
    for (const anim of [...running]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
    }
    running.clear();
    if (had) snap();
    if (anchor) stepHead(performance.now());
    tween = null;
    anchor = null;
    placeHead();
  }
  const geo = { L: 0, max: 0, slide: 0, listTop: 0, chapterH: 0 };
  const blocks = narrow ? [{ ref: top, els: [top] }, ...contact ? [{ ref: contact, els: [...contact.children] }] : []] : [];
  let force = null, frameOff = null, lastSeen = "";
  const written = /* @__PURE__ */ new WeakMap();
  const put = (el, value) => {
    if (written.get(el) !== value) {
      written.set(el, value);
      el.style.transform = value;
    }
  };
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function measure() {
    if (!layerOn) return;
    geo.L = list.offsetHeight;
    geo.max = maxScroll();
    geo.slide = narrow ? 18 : clamp(Math.round(chapter.clientWidth * 0.03), 24, 44);
    geo.listTop = list.offsetTop;
    geo.chapterH = chapter.offsetHeight;
    const pad = 22 * density, mid = narrow ? 11.7 : 13;
    for (const it of items) {
      const top2 = it.el.offsetTop;
      it.g = { mid: top2 + pad + mid, bottom: top2 + it.el.offsetHeight, bh: it.btn.offsetHeight };
    }
    for (const blk of blocks) {
      blk.top = blk.ref.offsetTop;
      blk.h = blk.ref.offsetHeight;
    }
  }
  function reachAt(y, docTop2, vh) {
    const L = geo.L;
    let ys = docTop2 - LINE_AT * vh, ye = ys + L;
    if (ye > geo.max) {
      ye = geo.max;
      ys = Math.min(ys, ye - Math.min(L, 0.5 * vh));
    }
    return ye - ys > 1 ? (y - ys) / (ye - ys) * L : L;
  }
  function render() {
    if (!layerOn || !items.length) return;
    const vh = window.innerHeight, y = window.scrollY, r = list.getBoundingClientRect();
    lastSeen = `${y}|${vh}|${r.top.toFixed(1)}|${geo.max}|${geo.L}`;
    let raw = geo.L;
    if (r.top < vh && r.bottom > 0) {
      raw = reachAt(y, r.top + y, vh);
      if (force) {
        if (!force.arrived && Math.abs(y - force.y) < 2) force.arrived = true;
        if (raw >= geo.L - 0.5) force = null;
        else raw = Math.min(geo.L, raw + force.off);
      }
    } else if (force?.arrived) force = null;
    paintLayer(raw, r, vh);
    const D = ARRIVE * vh;
    for (const blk of blocks) {
      const topS = r.top - geo.listTop + blk.top;
      let x = 0;
      if (topS < vh && topS + blk.h > 0 && !force) {
        let ys = topS + y + Math.min(blk.h / 2, 32) - LINE_AT * vh - D, ye = ys + D;
        if (ye > geo.max) {
          ye = geo.max;
          ys = Math.min(ys, ye - 0.5 * D);
        }
        x = (1 - (ye - ys > 1 ? clamp((y - ys) / (ye - ys), 0, 1) : 1)) ** 3 * geo.slide;
      }
      const tx = x > 0.05 ? `translate3d(${x.toFixed(2)}px,0,0)` : "";
      for (const el of blk.els) put(el, tx);
    }
  }
  function paintLayer(raw, r, vh) {
    const L = Math.max(1, geo.L), b = clamp(raw, 0, L), done = b >= L - 0.25;
    reach = b;
    put(trace, done ? "" : `scaleY(${(b / L).toFixed(4)})`);
    put(bead, done ? "" : `translate3d(0,${(b - L).toFixed(2)}px,0)`);
    const D = ARRIVE * vh, X = geo.slide;
    for (const it of items) {
      const g = it.g;
      if (!g) continue;
      const a = clamp(1 - (g.mid - raw) / D, 0, 1), x = (1 - a) ** 3 * X;
      const tx = x > 0.05 ? `translate3d(${x.toFixed(2)}px,0,0)` : "";
      put(it.qh, tx);
      put(it.ans, tx);
      const s = clamp((b - g.mid + 16) / 40, 0, 1);
      put(it.st, s >= 1 ? "" : `scaleX(${smooth(s).toFixed(4)})`);
      const rr = clamp((b - g.mid) / Math.max(1, g.bottom - g.mid), 0, 1);
      put(it.rl, rr >= 1 ? "" : `scaleX(${smooth(rr).toFixed(4)})`);
      const G = Math.max(30, g.bh * 0.75), after = Math.max(1, Math.min(G, g.bottom - g.mid - 2));
      const glow = b <= 0 || done ? 0 : b < g.mid ? clamp(1 - (g.mid - b) / G, 0, 1) : clamp(1 - (b - g.mid) / after, 0, 1);
      const gv = glow.toFixed(3);
      if (it.gv !== gv) {
        it.gv = gv;
        it.el.style.setProperty("--g", gv);
      }
    }
    paintHead();
    if (!narrow) {
      const at = r.top - geo.listTop, H = geo.chapterH;
      const on = at < vh && at + H > 0;
      put(aside, on ? `translate3d(0,${(DRIFT * (2 * clamp((vh - at) / (H + vh), 0, 1) - 1)).toFixed(2)}px,0)` : "");
    }
  }
  const want = () => {
    if (layerOn && !frameOff && scope.alive) frameOff = scope.frame(() => {
      frameOff = null;
      render();
    });
  };
  function settleLayer(y) {
    if (!layerOn || !items.length) return;
    measure();
    const vh = window.innerHeight, raw = reachAt(y, list.getBoundingClientRect().top + window.scrollY, vh);
    force = geo.L - raw > 0.5 ? { off: geo.L - raw, y, arrived: Math.abs(window.scrollY - y) < 2 } : null;
    want();
  }
  let splitW = -1, probe = null;
  function splitAll(force2 = false) {
    if (still || lite || !items.length) return;
    const at0 = items[0].at, cs = getComputedStyle(at0);
    const w = Math.round((at0.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) * 100) / 100;
    if (!(w > 0) || !force2 && w === splitW) return;
    splitW = w;
    if (!probe) {
      probe = make("div", "at probe");
      probe.setAttribute("aria-hidden", "true");
      list.append(probe);
    }
    probe.style.inlineSize = `${w}px`;
    const range = document.createRange();
    const fs = parseFloat(cs.fontSize) || 16;
    const linesOf = (s) => {
      if (!s) return [];
      probe.textContent = s;
      const node = probe.firstChild, lines = [];
      let start = 0, topAt = null;
      for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i);
        if (/s/.test(s[i]) || code >= 56320 && code <= 57343) continue;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getClientRects()[0];
        if (!rect || !rect.height) continue;
        if (topAt === null) topAt = rect.top;
        else if (rect.top > topAt + fs * 0.6) {
          lines.push(s.slice(start, i));
          start = i;
          topAt = rect.top;
        }
      }
      lines.push(s.slice(start));
      return lines;
    };
    for (const it of items) {
      const plan2 = it.paras.map((p) => linesOf(p.text));
      const key = JSON.stringify(plan2);
      if (key === it.planKey) continue;
      it.planKey = key;
      for (const anim of [...it.anims]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      it.lines = [];
      it.paras.forEach((p, n) => {
        p.el.textContent = "";
        for (const line of plan2[n]) {
          const ln = make("span", "ln"), lt = make("span", "lt", line);
          ln.append(lt);
          p.el.append(ln);
          it.lines.push(lt);
        }
      });
    }
    probe.textContent = "";
  }
  function riseLines(it, delay, step) {
    if (still || lite) return;
    it.lines.forEach((lt, i) => animate(lt, [{ transform: "translateY(.9em)" }, { transform: "none" }], LINE_MS, delay + Math.min(i, LINE_CAP - 1) * step, EASE, it.anims));
  }
  function setOpen(it, on) {
    it.open = on;
    it.el.classList.toggle("open", on);
    it.btn.setAttribute("aria-expanded", String(on));
    it.ans.toggleAttribute("inert", !on);
    if (!on) for (const anim of [...it.anims]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
    }
  }
  function toggle(it) {
    if (!it) return;
    if (pendingAny()) settleAll();
    else if (running.size) for (const anim of [...running]) {
      try {
        anim.finish();
      } catch {
        anim.cancel();
      }
    }
    if (!touched) {
      touched = true;
      head = { ...shownHead };
    }
    const anchorTop = it.btn.getBoundingClientRect().top;
    fullLook = false;
    if (!it.open) {
      if (single) {
        for (const other of items) if (other !== it && other.open) {
          setOpen(other, false);
          lastClosed = other;
        }
      }
      setOpen(it, true);
      order = order.filter((x) => x !== it && x.open).concat(it);
      riseLines(it, 0, LINE_STEP);
    } else {
      setOpen(it, false);
      lastClosed = it;
      order = order.filter((x) => x !== it && x.open);
    }
    if (still) {
      placeHead();
      return;
    }
    anchor = anchorTop >= 0 && anchorTop <= window.innerHeight ? { el: it.btn, top: anchorTop, rel: anchorTop - list.getBoundingClientRect().top, done: 0 } : null;
    moveHead(order.length ? OPEN_MS : SHRINK_MS);
  }
  function applyState(open, full = false) {
    finishAll();
    for (const it of items) setOpen(it, open.includes(it));
    order = open.filter((it) => it.open);
    lastClosed = null;
    fullLook = still || full;
    touched = false;
    snap();
    placeHead();
  }
  const defaultOpen = () => still ? [...items] : openFirst && items[0] ? [items[0]] : [];
  scope.listen(qs, "keydown", (e) => {
    const at = items.findIndex((it) => it.btn === e.target);
    if (at < 0) return;
    const n = items.length;
    const keys = { ArrowDown: (at + 1) % n, ArrowUp: (at - 1 + n) % n, Home: 0, End: n - 1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    items[keys[e.key]].btn.focus();
  });
  const entries = [{ trigger: top, play: (instant) => playAside(topParts, 0, instant), state: "done" }];
  if (contact) entries.push({ trigger: contact, play: (instant) => playAside([contact], narrow ? 0 : 3 * ASIDE_STEP, instant), state: "done" });
  if (lite) entries.push({ trigger: list, play: (instant) => playListLite(instant), state: "done" });
  const pendingAny = () => entries.some((entry) => entry.state === "pending");
  function playAside(parts, delay, instant) {
    if (instant || still) return;
    parts.forEach((el, i) => animate(el, [{ opacity: 0, transform: `translateY(${lite ? LITE_PX : ASIDE_PX}px)` }, { opacity: 1, transform: "none" }], lite ? LITE_MS : ASIDE_MS, delay + i * ASIDE_STEP));
  }
  function playListLite(instant) {
    if (!instant) animate(list, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, 0);
    placeHead();
  }
  function begin(entry, instant) {
    entry.state = "done";
    entry.rewound = false;
    entry.trigger.classList.remove("pending");
    snap();
    entry.play(instant);
  }
  function prime() {
    if (still) return;
    const vh = window.innerHeight;
    for (const entry of entries) {
      const r = entry.trigger.getBoundingClientRect();
      if (r.top >= vh) {
        entry.state = "pending";
        entry.trigger.classList.add("pending");
      } else if (r.bottom > 0) begin(entry, false);
    }
  }
  function triggers(instant) {
    const vh = window.innerHeight;
    for (const entry of entries) {
      if (entry.state !== "pending") continue;
      const r = entry.trigger.getBoundingClientRect(), need = 0.2 * Math.min(r.height, vh);
      if (entry.rewound) {
        if (Math.min(r.bottom, vh) - Math.max(r.top, 0) >= need) begin(entry, instant);
        continue;
      }
      if (r.bottom <= 0) begin(entry, true);
      else if (vh - r.top >= need) begin(entry, instant);
    }
  }
  if (!still) ctx.replayOnReturn?.(() => {
    finishAll();
    for (const entry of entries) {
      entry.state = "pending";
      entry.rewound = true;
      entry.trigger.classList.add("pending");
    }
  });
  function settleAll() {
    for (const entry of entries) if (entry.state === "pending") begin(entry, true);
    finishAll();
  }
  let lastW = -1;
  function layout(force2 = false) {
    lastW = chapter.clientWidth;
    splitAll(force2);
    measure();
    if (!tween) placeHead();
    want();
  }
  if (!still) {
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (jump) {
        triggers(true);
        finishAll();
      } else triggers(false);
      want();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        triggers(true);
        finishAll();
      } else if (busy() && now - lastFrame > STALL) finishAll();
      if (layerOn && !frameOff) {
        geo.max = maxScroll();
        if (`${y}|${window.innerHeight}|${list.getBoundingClientRect().top.toFixed(1)}|${geo.max}|${geo.L}` !== lastSeen) want();
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
  }
  scope.listen(list, "transitionend", (e) => {
    if (!tween && e.propertyName === "grid-template-rows") {
      measure();
      placeHead();
      want();
    }
  });
  const relayout = (force2 = false) => {
    const y = window.scrollY;
    layout(force2);
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    if (!still) triggers(false);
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
      if (chapter.clientWidth !== lastW) {
        if (narrowNow() !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        relayout();
      } else {
        measure();
        if (!tween) placeHead();
        want();
      }
    });
    watch.observe(chapter);
    watch.observe(list);
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout(true);
  });
  applyState(defaultOpen());
  layout(true);
  prime();
  render();
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  function posFor(key) {
    const vh = window.innerHeight;
    let y;
    if (key === "head") y = docTop(top) - 0.25 * vh;
    else if (key === "leave") y = contact ? docTop(contact) - 0.3 * vh : docTop(chapter) + chapter.offsetHeight - 0.85 * vh;
    else if (key === "third" && items.length) y = docTop((items[2] || items.at(-1)).el) - 0.32 * vh;
    else if (key === "all-open") y = docTop(list) - 0.12 * vh;
    else {
      const lt = docTop(list);
      y = clamp(lt + list.offsetHeight - LINE_AT * vh, lt - 0.16 * vh, lt - 0.02 * vh);
    }
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key] && key !== "list") y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    settleAll();
    if (still || key === "all-open") applyState([...items], true);
    else if (key === "third" && items.length) applyState([items[2] || items.at(-1)]);
    else applyState(defaultOpen());
    const y = posFor(key);
    settleLayer(y);
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  const reveal = (path) => {
    const key = String(path || "");
    let y = null;
    const m = /^items\.(\d+)/.exec(key);
    const it = m ? items.find((x) => x.k === Number(m[1])) : null;
    if (it) {
      settleAll();
      if (!it.open || single && order.length > 1) applyState(still ? [...items] : single ? [it] : [...order.filter((x) => x !== it), it], still);
      const vh = window.innerHeight;
      y = Math.min(maxScroll(), Math.max(0, docTop(it.el) + Math.min(it.el.offsetHeight, vh * 0.8) / 2 - vh / 2));
      settleLayer(y);
    } else if (/^contact/.test(key)) y = locate("leave");
    else if (/^(eyebrow|heading|intro)/.test(key)) y = locate("head");
    else y = locate("list");
    if (y !== null) {
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
    }
  };
  return { reveal, refresh() {
    relayout();
  }, locate };
}
export {
  ACT_FOCUS,
  DEFAULT_ITEMS,
  MAX_ITEMS,
  MIN_ITEMS,
  PREVIEW_POINTS,
  colourPlan,
  contrast,
  css,
  setup,
  timeline
};
