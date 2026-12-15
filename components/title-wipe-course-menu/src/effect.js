import { clamp } from "./runtime/ease.js";
const SECTIONS = 4;
const MIN_ITEMS = 1;
const MAX_ITEMS = 10;
const DEFAULT_COUNTS = [6, 6, 5, 6];
const SPANS = [["head", 0, 0.59], ["section-1", 0.59, 1.07], ["section-2", 1.07, 1.69], ["section-3", 1.69, 2.3], ["section-4", 2.3, 3.03], ["leave", 3.03, 3.37]];
const spanOf = (id) => SPANS.find((item) => item[0] === id);
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { head: 0.4, "section-1": 0.45, "section-2": 0.45, "section-3": 0.45, "section-4": 0.45, leave: 0.6 };
const PREVIEW_POINTS = { menu: ["section-1", 0.5], "dish-hover": ["section-1", 0.4], "index-stuck": ["section-3", 0.3] };
const WIPE_MS = 760, NIB_FADE = 200, KICK_AT = 120, KICK_MS = 360, KICK_PX = 6, NOTE_AT = 0.7, NOTE_MS = 300;
const DISH_AT = 0.5, DISH_STEP = 50, DISH_SPREAD = 600, NAME_MS = 420, LEAD_AT = 0.6, LEAD_MS = 380, PRICE_MS = 220, PRICE_PX = 4, DESC_MS = 320;
const ORN_MS = 200, ORN_STEP = 60, ORN_LEAD = 180, ORDER_STEP = 220, LITE_MS = 400, LITE_PX = 8;
const JUMP = 0.3, POLL = 150, STALL = 100, STICK = 96, READ_LINE = 0.4, SHOW_AT = 0.2;
const WIPE_EASE = "cubic-bezier(.65,0,.25,1)", EASE = "cubic-bezier(.2,.7,.2,1)", DRAW_EASE = "cubic-bezier(.15,.75,.25,1)";
const HIDE = "inset(-0.3em calc(100% + 0.2em) -0.3em -0.2em)", SHOW = "inset(-0.3em -0.2em -0.3em -0.2em)";
const DEF = {
  paper: "#eef0e8",
  ink: "#23271f",
  muted: "#5b6152",
  line: "#c8ccbc",
  line2: "#9aa08a",
  accent: "#5c6a2e",
  base: "#f7f6f2",
  text: "#1c1d1b",
  subtle: "#5d605a",
  rule: "#dcdad3",
  highlight: "#8a5a2b"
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
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const within = (a, b, lo, hi) => {
  const c = contrast(a, b);
  return c >= lo && c <= hi;
};
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  let pg, tx, mu, ln, l2, acc;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(get("text"), pg, 7);
    const subtle = get("subtle");
    mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
    const rule = get("rule");
    ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.16);
    l2 = mixRgb(tx, pg, 0.38);
    acc = get("highlight");
  } else {
    pg = get("paper");
    const ink = get("ink"), base = get("base"), text = get("text");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
    const muted = get("muted");
    mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
    const line = get("line"), line2 = get("line2");
    ln = within(line, pg, 1.1, 2.4) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.16);
    l2 = within(line2, pg, 1.5, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.38);
    acc = get("accent");
  }
  mu = lift(mu, pg, 4.5);
  const ac = lift(acc, pg, 3);
  const ea = lift(acc, pg, 4.5);
  const bf = lift(best(tx, [pg, palette === "theme" ? get("base") : get("paper")]), tx, 4.5);
  const hb = lift(best(ac, [pg, tx]), ac, 4.5);
  return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ln: hexOf(ln), l2: hexOf(l2), ac: hexOf(ac), ea: hexOf(ea), bf: hexOf(bf), hb: hexOf(hb) };
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
const css = `
.root{container-type:inline-size}
.root :focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};text-align:center;
  padding:calc(clamp(80px,10cqi,136px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.chapter.narrow{padding-inline:20px}
.wrap{max-inline-size:1120px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--base);border-bottom-color:var(--text)}
.head{max-inline-size:720px;margin:0 auto;border:0 solid var(--subtle);border-left-color:var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--rule)}
.eyebrow{margin:0 0 16px;font:500 12px/1.4 ${BODY};letter-spacing:.22em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.wipe{position:relative;inline-size:fit-content;max-inline-size:100%;margin-inline:auto}
.wipe.hw{font-size:clamp(48px,6cqi,92px)}
.wipe.sw{font-size:clamp(44px,5.4cqi,84px)}
.narrow .wipe.hw{font-size:44px}
.narrow .wipe.sw{font-size:40px}
.heading,.stitle{margin:0;padding-block:.04em;font:italic 400 1em/1 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.stitle:focus{outline:none}
.nib{position:absolute;left:0;top:50%;inline-size:1px;block-size:1.1em;margin-top:-.55em;background:var(--k-ac);opacity:0;pointer-events:none}
.still .nib{display:none}
.intro{margin:20px auto 0;max-inline-size:52ch;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .intro{font-size:16px}
.menu{position:relative}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.idx{position:sticky;top:${STICK}px;z-index:3;margin-top:calc(48px * var(--k-d));padding:16px 0;background:var(--k-pg)}
.nostick .idx{position:relative;top:auto}
.idx ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:2px}
.idx li{display:flex;align-items:center;margin:0;padding:0}
.tb{display:inline-flex;align-items:center;gap:8px;margin:0;padding:6px 0;border:0;background:none;cursor:pointer;
  font:500 13px/1.3 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu);transition:color .2s;-webkit-tap-highlight-color:transparent}
.tb:hover{color:var(--k-tx)}
.tb.cur{color:var(--k-tx)}
.dot{flex:none;inline-size:5px;block-size:5px;border-radius:50%;background:var(--k-ac);transform:scale(0);transition:transform .22s ${EASE}}
.tb.cur .dot{transform:none}
.tn{overflow-wrap:anywhere}
.sep{margin:0 18px;color:var(--k-l2);font:500 13px/1 ${BODY}}
.sep.off{visibility:hidden}
.narrow .tb{min-block-size:44px;padding:0}
.narrow .sep{margin:0 12px}
.bl,.pr{position:absolute;left:0;right:0;bottom:0;block-size:1px;pointer-events:none}
.bl{background:var(--k-ln)}
.pr{background:var(--k-ac);transform:scaleX(0);transform-origin:left center}
.sec{position:relative}
.sec.first{margin-top:calc(88px * var(--k-d))}
.orn{display:flex;justify-content:center;align-items:center;gap:10px;block-size:calc(120px * var(--k-d))}
.orn i{display:block;inline-size:3px;block-size:3px;border-radius:50%;background:var(--k-l2)}
.kicker{margin:0 0 14px;font:500 12px/1.4 ${BODY};letter-spacing:.24em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.snote{margin:16px auto 0;max-inline-size:48ch;font:italic 400 17px/1.5 ${DISPLAY};color:var(--k-mu);overflow-wrap:anywhere}
.dw{margin-top:calc(48px * var(--k-d));container-type:inline-size}
.dishes{list-style:none;margin:0 auto;padding:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:80px;text-align:left}
.single .dishes,.narrow .dishes{grid-template-columns:minmax(0,1fr);max-inline-size:620px}
.narrow .dishes{max-inline-size:none}
@container (max-width: 859.98px){.dishes{grid-template-columns:minmax(0,1fr)}}
.dish{margin:0;padding:calc(14px * var(--k-d)) 0;min-inline-size:0}
.l1{display:grid;grid-template-columns:minmax(0,max-content) minmax(16px,1fr) auto;align-items:baseline;column-gap:10px}
.l1.np{grid-template-columns:minmax(0,1fr)}
.nm{min-inline-size:0;font:500 15px/1.4 ${BODY};letter-spacing:.08em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.name{padding-bottom:3px;background:linear-gradient(var(--k-ac),var(--k-ac)) left bottom / 0% 1px no-repeat;transition:background-size .32s ${EASE}}
.tags{position:relative;top:-1px;margin-left:8px;font:500 10.5px/1 ${MONO};letter-spacing:.12em;word-spacing:.45em;text-transform:uppercase;color:var(--k-ea);white-space:nowrap}
.desc .tags{top:0;margin-left:0;font-style:normal}
.lead{position:relative;align-self:baseline;min-inline-size:16px;font:500 15px/1.4 ${BODY}}
.lr{position:absolute;left:0;right:0;top:calc(50% + .6em);block-size:0;border-top:1px solid var(--k-ln);transform-origin:left center;transition:border-color .22s}
.price{font:500 15px/1.4 ${BODY};letter-spacing:.02em;font-variant-numeric:tabular-nums;color:var(--k-tx);white-space:nowrap;text-align:right}
.desc{margin:4px 0 0;max-inline-size:46ch;font:italic 400 16px/1.45 ${DISPLAY};color:var(--k-mu);overflow-wrap:anywhere;transition:color .22s}
.narrow .desc{font-size:15px}
.dsep{margin:0 .5em;color:var(--k-l2);font-style:normal}
.hv .dish:hover .desc,.hv .dish:focus-within .desc,.dish.hov .desc{color:var(--k-tx)}
.hv .dish:hover .name,.hv .dish:focus-within .name,.dish.hov .name{background-size:100% 1px}
.hv .dish:hover .lr,.hv .dish:focus-within .lr,.dish.hov .lr{border-color:var(--k-l2)}
.lite .name{background:none}
.foot{max-inline-size:640px;margin:calc(104px * var(--k-d)) auto 0}
.foot .orn{block-size:auto;margin-bottom:28px}
.legend{margin:0;font:500 11px/1.7 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.fnote{margin:14px auto 0;font:italic 400 16px/1.5 ${DISPLAY};color:var(--k-mu);overflow-wrap:anywhere}
.btns{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:16px 28px;margin-top:32px}
.cta{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:48px;padding:12px 28px;box-sizing:border-box;
  border-radius:var(--k-r);background:var(--k-tx);color:var(--k-bf);font:500 14px/1.2 ${BODY};letter-spacing:.12em;text-transform:uppercase;text-decoration:none;transition:color .26s}
.cta .fill{position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--k-ac);clip-path:inset(0 100% 0 0);transition:clip-path .26s ${EASE};pointer-events:none}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .26s ${EASE}}
a.cta:hover,a.cta:focus-visible{color:var(--k-hb)}
a.cta:hover .fill,a.cta:focus-visible .fill{clip-path:inset(0)}
a.cta:hover svg,a.cta:focus-visible svg{transform:translateX(3px)}
.cta2{display:inline-block;padding:4px 0;font:500 14px/1.2 ${BODY};letter-spacing:.12em;text-transform:uppercase;color:var(--k-tx);text-decoration:none;
  background:linear-gradient(var(--k-ac),var(--k-ac)) left bottom / 100% 1px no-repeat}
a.cta2:hover,a.cta2:focus-visible{animation:twcm-redraw .4s ${EASE}}
@keyframes twcm-redraw{from{background-size:0% 1px}to{background-size:100% 1px}}
.narrow .btns{flex-direction:column;align-items:stretch}
.narrow .cta{inline-size:100%}
.narrow .cta2{align-self:center}
.pend .wt{clip-path:${HIDE}}
.pend .ft{opacity:0}
.pend .lr{transform:scaleX(0)}
.pend .orn i{transform:scale(0)}
.pendl{opacity:0}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
`;
const ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const filled = (value) => String(value ?? "").trim().length > 0;
const played = /* @__PURE__ */ new WeakMap();
function forgetPlayed(holder) {
  if (holder) played.delete(holder);
}
let uid = 0;
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
  const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 32, 0, 32);
  const single = motion.layout === "single";
  const indexOn = motion.index !== false;
  const stickyOn = motion.sticky !== false && !still;
  const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 760;
  const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
  const holder = host.parentNode;
  let memo = holder ? played.get(holder) : null;
  if (!memo) {
    memo = /* @__PURE__ */ new Set();
    if (holder) played.set(holder, memo);
  }
  const id = `tw${++uid}`;
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["single", single], ["hv", hoverable]]) chapter.classList.toggle(cls, on);
  const vars = {
    "--k-pg": plan.pg,
    "--k-tx": plan.tx,
    "--k-mu": plan.mu,
    "--k-ln": plan.ln,
    "--k-l2": plan.l2,
    "--k-ac": plan.ac,
    "--k-ea": plan.ea,
    "--k-bf": plan.bf,
    "--k-hb": plan.hb,
    "--k-d": String(density),
    "--k-r": `${radius}px`
  };
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  chapter.setAttribute("aria-labelledby", `${id}-h`);
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const hidden = (el) => {
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const stash = (path) => {
    const box = hidden(make("span", "stash"));
    box.append(ctx.text("span", "", path));
    return box;
  };
  if (filled(config.a11y?.sections)) chapter.append(stash("a11y.sections"));
  const nibOf = () => hidden(make("span", "nib"));
  const ornament = () => {
    const o = hidden(make("div", "orn"));
    for (let i = 0; i < 3; i++) o.append(make("i"));
    return o;
  };
  const head = make("header", "head");
  head.dataset.actBlock = "head";
  const headPart = { el: head, kicker: null, note: null };
  if (filled(config.eyebrow)) {
    headPart.kicker = ctx.text("p", "eyebrow ft", "eyebrow");
    head.append(headPart.kicker);
  }
  headPart.wipe = make("div", "wipe hw");
  headPart.title = ctx.text("h2", "heading wt", "heading");
  headPart.title.id = `${id}-h`;
  headPart.nib = nibOf();
  headPart.wipe.append(headPart.title, headPart.nib);
  head.append(headPart.wipe);
  if (filled(config.intro)) {
    headPart.note = ctx.text("p", "intro ft", "intro");
    head.append(headPart.note);
  }
  const menu = make("div", "menu");
  const secOk = (k) => {
    const s = config.sections?.[k] || {};
    return filled(s.title) && (Array.isArray(s.items) ? s.items : []).some((d) => filled(d?.name));
  };
  const anySec = Array.from({ length: SECTIONS }, (_, k) => secOk(k)).some(Boolean);
  const secs = [];
  for (let k = 0; k < SECTIONS; k++) {
    const s = config.sections?.[k] || {};
    if (!secOk(k) && (anySec || k > 0)) continue;
    const el = make("section", "sec");
    el.dataset.actBlock = `section-${k + 1}`;
    el.setAttribute("aria-labelledby", `${id}-s${k}`);
    const sec = { k, el, orn: null, kicker: null, note: null, dishes: [] };
    if (!secs.length) el.classList.add("first");
    else {
      sec.orn = ornament();
      el.append(sec.orn);
    }
    sec.head = make("div", "shead");
    if (filled(s.kicker)) {
      sec.kicker = ctx.text("p", "kicker ft", `sections.${k}.kicker`);
      sec.head.append(sec.kicker);
    }
    sec.wipe = make("div", "wipe sw");
    sec.title = ctx.text("h3", "stitle wt", `sections.${k}.title`);
    sec.title.id = `${id}-s${k}`;
    sec.title.tabIndex = -1;
    sec.nib = nibOf();
    sec.wipe.append(sec.title, sec.nib);
    sec.head.append(sec.wipe);
    if (filled(s.note)) {
      sec.note = ctx.text("p", "snote ft", `sections.${k}.note`);
      sec.head.append(sec.note);
    }
    el.append(sec.head);
    const dw = make("div", "dw");
    const list = make("ul", "dishes");
    const items = Array.isArray(s.items) ? s.items.slice(0, MAX_ITEMS) : [];
    items.forEach((item, n) => {
      const base = `sections.${k}.items.${n}`;
      const li = make("li", "dish");
      const l1 = make("div", "l1");
      const nm = make("div", "nm wt");
      const d = { n, li, nm, lr: null, price: null, desc: null };
      nm.append(ctx.text("span", "name", `${base}.name`));
      const hasTags = filled(item?.tags), hasDesc = filled(item?.desc);
      if (hasTags && !narrow) nm.append(ctx.text("span", "tags", `${base}.tags`));
      l1.append(nm);
      if (filled(item?.price)) {
        const lead = hidden(make("span", "lead"));
        lead.textContent = " ";
        d.lr = make("span", "lr");
        lead.append(d.lr);
        d.price = ctx.text("span", "price ft", `${base}.price`);
        l1.append(lead, d.price);
      } else l1.classList.add("np");
      li.append(l1);
      if (hasDesc || hasTags && narrow) {
        d.desc = make("p", "desc ft");
        if (hasTags && narrow) {
          d.desc.append(ctx.text("span", "tags", `${base}.tags`));
          if (hasDesc) {
            const dot = hidden(make("span", "dsep"));
            dot.textContent = "·";
            d.desc.append(dot);
          }
        }
        if (hasDesc) d.desc.append(ctx.text("span", "dt", `${base}.desc`));
        li.append(d.desc);
      }
      list.append(li);
      sec.dishes.push(d);
    });
    dw.append(list);
    el.append(dw);
    secs.push(sec);
  }
  let idx = null, pr = null;
  const navButtons = [];
  if (indexOn && secs.length > 1) {
    idx = make("div", "idx");
    const nav = make("nav");
    if (filled(config.a11y?.sections)) nav.setAttribute("aria-label", String(config.a11y.sections).trim());
    const ul = make("ul");
    secs.forEach((sec, i) => {
      const li = make("li");
      const btn = make("button", "tb");
      btn.type = "button";
      btn.setAttribute("aria-labelledby", sec.title.id);
      const tn = hidden(make("span", "tn", String(config.sections[sec.k].title ?? "")));
      tn.dataset.fieldCopy = `sections.${sec.k}.title`;
      btn.append(hidden(make("span", "dot")), tn);
      li.append(btn);
      if (i < secs.length - 1) {
        const sep = hidden(make("span", "sep"));
        sep.textContent = "·";
        li.append(sep);
      }
      ul.append(li);
      sec.btn = btn;
      sec.li = li;
      navButtons.push(btn);
      scope.listen(btn, "click", () => goTo(sec));
    });
    nav.append(ul);
    idx.append(nav, hidden(make("span", "bl")));
    if (!narrow && !still) {
      pr = hidden(make("span", "pr"));
      idx.append(pr);
    }
    menu.append(idx);
  }
  for (const sec of secs) menu.append(sec.el);
  if (secs[0] && !idx) secs[0].el.classList.add("first");
  const foot = make("footer", "foot");
  foot.dataset.actBlock = "leave";
  foot.append(ornament());
  if (filled(config.legend)) foot.append(ctx.text("p", "legend", "legend"));
  if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
  const btns = make("div", "btns");
  for (const [key, cls] of [["cta", "cta"], ["cta2", "cta2"]]) {
    if (!filled(config[key]?.text)) continue;
    const href = ctx.href(`${key}.link`);
    const el = make(href ? "a" : "span", cls);
    if (href) el.href = href;
    if (cls === "cta") el.append(hidden(make("span", "fill")));
    el.append(ctx.text("span", "bt", `${key}.text`));
    if (cls === "cta") el.insertAdjacentHTML("beforeend", ARROW);
    btns.append(el);
  }
  if (btns.childElementCount) foot.append(btns);
  wrap.append(head, menu, foot);
  const running = /* @__PURE__ */ new Set();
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
  function animate(el, frames, duration, delay = 0, easing = EASE) {
    if (!el || typeof el.animate !== "function") return null;
    const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: "backwards" });
    running.add(anim);
    scope.animation(anim);
    const end = () => running.delete(anim);
    anim.addEventListener("finish", end);
    anim.addEventListener("cancel", end);
    startLoop();
    return anim;
  }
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
  function playTitle(part, at) {
    const fs = parseFloat(getComputedStyle(part.wipe).fontSize) || 60, w = part.wipe.offsetWidth;
    animate(part.title, [{ clipPath: HIDE }, { clipPath: SHOW }], WIPE_MS, at, WIPE_EASE);
    const x0 = -0.2 * fs, x1 = w + 0.2 * fs;
    animate(part.nib, [
      { transform: `translateX(${x0}px)`, opacity: 1, easing: WIPE_EASE },
      { transform: `translateX(${x1}px)`, opacity: 1, offset: WIPE_MS / (WIPE_MS + NIB_FADE), easing: "linear" },
      { transform: `translateX(${x1}px)`, opacity: 0 }
    ], WIPE_MS + NIB_FADE, at, "linear");
    if (part.kicker) animate(part.kicker, [{ opacity: 0, transform: `translateY(${KICK_PX}px)` }, { opacity: 1, transform: "none" }], KICK_MS, at + KICK_AT, EASE);
    if (part.note) animate(part.note, [{ opacity: 0 }, { opacity: 1 }], NOTE_MS, at + WIPE_MS * NOTE_AT, "ease-out");
  }
  function playDish(d, at) {
    animate(d.nm, [{ clipPath: HIDE }, { clipPath: SHOW }], NAME_MS, at, WIPE_EASE);
    if (d.lr) {
      const drawAt = at + NAME_MS * LEAD_AT;
      animate(d.lr, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], LEAD_MS, drawAt, DRAW_EASE);
      animate(d.price, [{ opacity: 0, transform: `translateX(${PRICE_PX}px)` }, { opacity: 1, transform: "none" }], PRICE_MS, drawAt + LEAD_MS, EASE);
    }
    if (d.desc) animate(d.desc, [{ opacity: 0 }, { opacity: 1 }], DESC_MS, at + NAME_MS, "ease-out");
  }
  function playSection(sec, instant, order) {
    if (instant || still) return;
    const base = order * ORDER_STEP;
    if (lite) {
      animate(sec.el, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, base, EASE);
      return;
    }
    let t0 = base;
    if (sec.orn) {
      const dots = [...sec.orn.children];
      [[1, 0], [0, 1], [2, 1]].forEach(([i, step2]) => animate(dots[i], [{ transform: "scale(0)" }, { transform: "none" }], ORN_MS, base + step2 * ORN_STEP, EASE));
      t0 += ORN_LEAD;
    }
    playTitle(sec, t0);
    const n = sec.dishes.length, step = n > 1 ? Math.min(DISH_STEP, DISH_SPREAD / (n - 1)) : 0;
    sec.dishes.forEach((d, i) => playDish(d, t0 + WIPE_MS * DISH_AT + i * step));
  }
  function playHead(instant) {
    if (instant || still) return;
    if (lite) {
      animate(head, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
      return;
    }
    playTitle(headPart, 0);
  }
  const pendClass = lite ? "pendl" : "pend";
  const entries = [{ key: "head", el: head, play: (instant) => playHead(instant) }];
  for (const sec of secs) entries.push({ key: `s${sec.k}`, el: sec.el, play: (instant, order) => playSection(sec, instant, order) });
  for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
  const pendingAny = () => entries.some((entry) => entry.state === "pending");
  function begin(entry, instant, order = 0) {
    entry.state = "done";
    memo.add(entry.key);
    entry.el.classList.remove(pendClass);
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
        entry.el.classList.add(pendClass);
      } else if (r.bottom > 0) begin(entry, false, order++);
      else {
        entry.state = "done";
        memo.add(entry.key);
      }
    }
  }
  function triggers(instant) {
    const vh = window.innerHeight;
    let order = 0;
    for (const entry of entries) {
      if (entry.state !== "pending") continue;
      const r = entry.el.getBoundingClientRect();
      if (r.bottom <= 0) begin(entry, true);
      else if (vh - r.top >= SHOW_AT * Math.min(r.height, vh)) begin(entry, instant, order++);
    }
  }
  function settleEntries() {
    for (const entry of entries) if (entry.state === "pending") begin(entry, true);
  }
  function settleAll() {
    settleEntries();
    finishAll();
  }
  let current = null, sticky = false;
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const barH = () => idx ? idx.offsetHeight : 0;
  function track(force = false) {
    if (!secs.length) return;
    const line = window.innerHeight * READ_LINE;
    let next = secs[0];
    for (const sec of secs) {
      if (sec.head.getBoundingClientRect().top <= line) next = sec;
      else break;
    }
    if (next !== current || force) {
      current = next;
      for (const sec of secs) {
        if (!sec.btn) continue;
        const on = sec === current;
        sec.btn.classList.toggle("cur", on);
        if (on) sec.btn.setAttribute("aria-current", "true");
        else sec.btn.removeAttribute("aria-current");
      }
    }
    if (pr) {
      const a = docTop(secs[0].head), b = docTop(foot);
      const readAt = window.scrollY + window.innerHeight * READ_LINE;
      const p = b > a ? clamp((readAt - a) / (b - a), 0, 1) : 0;
      pr.style.transform = `scaleX(${p.toFixed(4)})`;
    }
  }
  const gapAbove = () => sticky ? STICK + barH() + 24 : STICK + 24;
  function goTo(sec) {
    const y = Math.min(maxScroll(), Math.max(0, docTop(sec.head) - gapAbove()));
    window.scrollTo({ top: y, behavior: still ? "instant" : "smooth" });
    let done = false;
    const land = () => {
      if (done || !scope.alive) return;
      done = true;
      off();
      sec.title.focus({ preventScroll: true });
    };
    const off = scope.listen(window, "scrollend", land);
    scope.later(land, still || Math.abs(window.scrollY - y) < 2 ? 0 : 1e3);
  }
  function markSeps() {
    if (!idx) return;
    secs.forEach((sec, i) => {
      const sep = sec.li.querySelector(".sep");
      if (!sep) return;
      const next = secs[i + 1]?.li;
      sep.classList.toggle("off", Boolean(next) && next.offsetTop > sec.li.offsetTop + 2);
    });
  }
  function layout() {
    sticky = Boolean(idx) && !narrow && stickyOn && window.innerHeight >= 520 && barH() <= window.innerHeight - STICK - 24;
    chapter.classList.toggle("nostick", !sticky);
    markSeps();
    track(true);
  }
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), queued = false;
  const queueTrack = () => {
    if (queued) return;
    queued = true;
    scope.frame(() => {
      queued = false;
      track();
    });
  };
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
    queueTrack();
  }, { passive: true });
  const poll = () => {
    const now = performance.now(), y = window.scrollY;
    if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
      prevY = eventY = y;
      if (!still) {
        triggers(true);
        finishAll();
      }
      track();
    } else if (busy() && now - lastFrame > STALL) finishAll();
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
    scope.observe(watch);
  }
  if (document.fonts?.ready) document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  lastW = chapter.clientWidth;
  layout();
  prime();
  const secOf = (k) => secs.find((sec) => sec.k === k) || null;
  const clearHover = () => {
    for (const sec of secs) for (const d of sec.dishes) d.li.classList.remove("hov");
  };
  function posFor(key) {
    const vh = window.innerHeight;
    const sm = /^section-(\d)$/.exec(key);
    let y;
    if (key === "head") y = docTop(chapter);
    else if (sm) y = docTop(secOf(Number(sm[1]) - 1).head) - (sticky ? STICK + barH() + 24 : 0.12 * vh);
    else if (key === "menu") y = docTop(headPart.wipe) - 0.08 * vh;
    else if (key === "dish-hover") {
      const d = secs[0]?.dishes[0];
      y = d ? docTop(d.li) - 0.4 * vh : docTop(secs[0].head);
    } else if (key === "index-stuck") y = docTop(secOf(2).head) - 0.25 * vh;
    else if (key === "leave") y = docTop(foot) - 0.3 * vh;
    else y = docTop(chapter);
    y = Math.max(0, y);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
    return Math.min(maxScroll(), y);
  }
  function locate(idv) {
    const key = String(idv);
    const preview = PREVIEW_POINTS[key];
    const act = preview ? preview[0] : key;
    if (!spanOf(act)) return null;
    const sm = /^section-(\d)$/.exec(act);
    if (sm && !secOf(Number(sm[1]) - 1)) return null;
    settleAll();
    clearHover();
    if (key === "dish-hover") secs[0]?.dishes[0]?.li.classList.add("hov");
    const y = posFor(key);
    prevY = eventY = y;
    lastEventAt = performance.now();
    return y;
  }
  const reveal = (path) => {
    const key = String(path || "");
    let y = null;
    const im = /^sections\.(\d+)\.items\.(\d+)/.exec(key);
    const sm = /^sections\.(\d+)\./.exec(key);
    if (im && secOf(Number(im[1]))) {
      const sec = secOf(Number(im[1])), d = sec.dishes[Number(im[2])];
      settleAll();
      clearHover();
      if (d) {
        d.li.classList.add("hov");
        const vh = window.innerHeight;
        y = Math.min(maxScroll(), Math.max(0, docTop(d.li) + d.li.offsetHeight / 2 - vh / 2));
      } else y = locate(`section-${sec.k + 1}`);
    } else if (sm && secOf(Number(sm[1]))) y = locate(`section-${Number(sm[1]) + 1}`);
    else if (/^(legend|footnote|cta|cta2)(\.|$)/.test(key)) y = locate("leave");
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
  MAX_ITEMS,
  MIN_ITEMS,
  PREVIEW_POINTS,
  SECTIONS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  setup,
  timeline
};
