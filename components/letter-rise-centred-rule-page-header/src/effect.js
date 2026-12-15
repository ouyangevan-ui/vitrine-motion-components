const ACT_FOCUS = { enter: 0.5 };
const PREVIEW_POINTS = { settled: ["enter", 0.6] };
const SPANS = [["enter", 0, 1.52]];
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const CRUMBS = 2;
const REST = 0.25, LEAVE = 0.1, PAD = 0.06;
const SPAN = 0.3, RISE = 10;
const LETTER_DUR = 0.58, LETTER_SPREAD = 0.42;
const TRACK = 0.2, TRACK_NARROW = 0.16;
const DRIFT = { crumb: -52, stamp: -40, label: -28, line: -16, lede: 16, cta: 28 };
const SPIN = 180, DIA_GROW = 0.5, RIDER_GAP = 6;
const IRIS_OUT = 0.35, IRIS_IN = 0.3, DOT_GROW = 0.6, PUSH = 0.25;
const REPLAY_MS = 1200, POLL = 150, FONT_WAIT = 400, NEAR = 4e-3;
const REPLAY = { crumb: [0, 0.3, 0.05], stamp: [0.05, 0.55], label: [0.1, 0.4], line: [0.12, 0.85, 0.067], rule: [0.18, 0.58], lede: [0.42, 0.82], cta: [0.6, 0.9] };
const LETTER_OFF = 108;
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const seg = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
const outCubic = (t) => 1 - (1 - t) ** 3;
const outQuart = (t) => 1 - (1 - t) ** 4;
const inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const inOutSine = (t) => (1 - Math.cos(Math.PI * t)) / 2;
const outBack = (t) => {
  const c = 1.6;
  return t <= 0 ? 0 : t >= 1 ? 1 : 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2;
};
const filled = (value) => String(value ?? "").trim().length > 0;
const isSpace = (g) => /^\s+$/.test(g);
const px = (v) => `${Math.round(v * 100) / 100}px`;
const num = (v, d = 4) => String(Math.round(v * 10 ** d) / 10 ** d);
const DEF = { paper: "#f5f0e6", ink: "#23262f", muted: "#5c5a55", accent: "#95532e", rule: "#cbbfa9", base: "#fbfaf7", highlight: "#2e5e7e" };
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
  const ink = get("ink");
  let pg, tx, ac, ea;
  if (palette === "theme") {
    pg = get("base");
    tx = lift(ink, pg, 7);
    const hl = get("highlight");
    ac = lift(hl, pg, 3);
    const pushed = lift(hl, pg, 4.5);
    ea = contrast(pushed, pg) >= 4.5 ? pushed : tx;
  } else {
    pg = get("paper");
    tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("base")]), pg, 7);
    const accent = get("accent");
    ac = lift(accent, pg, 3);
    ea = lift(accent, pg, 4.5);
  }
  const muted = get("muted"), rule = get("rule");
  let mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
  mu = lift(mu, pg, 4.5);
  const rl = within(rule, pg, 1.15, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.22);
  return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ac: hexOf(ac), ea: hexOf(ea), rl: hexOf(rl), bf: hexOf(pg) };
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Songti SC", "SimSun", serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
const css = `
.root{container-type:inline-size}
.chapter{position:relative;box-sizing:border-box;inline-size:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;
  min-block-size:clamp(380px,calc(var(--k-h) * 100svh),600px);padding:92px clamp(20px,4.5cqi,64px) 48px;overflow:hidden;overflow:clip;
  background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--accent)}
.block{box-sizing:border-box;inline-size:100%;max-inline-size:880px;display:flex;flex-direction:column;align-items:center;text-align:center;
  border:0 solid var(--rule);border-left-color:var(--base);border-right-color:var(--highlight)}
.block>*{margin:0}
.crumbs{margin-bottom:28px;max-inline-size:100%}
.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;row-gap:4px;
  font:500 13px/1.5 ${BODY};letter-spacing:.04em;color:var(--k-mu)}
.cr{display:inline-flex;align-items:center;min-inline-size:0}
.cr+.cr::before{content:"";flex:none;inline-size:4px;block-size:4px;border-radius:50%;background:var(--k-rl);margin-inline:10px}
.cr a,.cr>span{color:var(--k-mu);text-decoration:none;border-radius:2px;overflow-wrap:anywhere}
.cr a{padding-block:3.5px;margin-block:-3.5px}
.cr a:hover{color:var(--k-tx);text-decoration:underline;text-underline-offset:3px}
.cr .cur{color:var(--k-tx)}
.stamp{position:relative;inline-size:56px;block-size:56px;flex:none;margin-bottom:18px}
.stamp.gone{display:none}
.pic{position:absolute;inset:0;border-radius:50%;overflow:hidden}
.pic img{display:block;inline-size:100%;block-size:100%}
.pic.empty img{object-fit:fill}
.mark{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible;pointer-events:none}
.ring{fill:none;stroke:var(--k-rl);stroke-width:1;stroke-dasharray:1;stroke-dashoffset:0;transform:rotate(-90deg);transform-origin:28px 28px}
.dot{fill:var(--k-ac);transform-origin:28px 28px}
.label{margin-bottom:12px;max-inline-size:100%;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.title{position:relative;inline-size:100%;margin-bottom:22px;font-family:${DISPLAY};font-weight:400;font-size:min(6.4cqi,92px);line-height:1.04;letter-spacing:-.01em;color:var(--k-tx)}
.tv{display:block;text-wrap:balance;overflow-wrap:anywhere}
.ln{display:block;overflow-x:visible;overflow-y:clip;padding-block:.12em;margin-block:-.12em}
.li{display:inline-block;white-space:nowrap;vertical-align:top}
.ch{display:inline-block}
.sr{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.rule{position:relative;inline-size:var(--k-rw,120px);block-size:7px;flex:none;margin-bottom:22px}
.hl{position:absolute;top:3px;block-size:1px;inline-size:calc(50% - 9px);background:var(--k-rl)}
.hl.l{left:0;transform-origin:100% 50%}
.hl.r{right:0;transform-origin:0 50%}
.dia{position:absolute;left:50%;top:0;inline-size:7px;block-size:7px;margin-left:-3.5px;background:var(--k-ac);transform:rotate(45deg)}
.rd{position:absolute;top:1px;inline-size:5px;block-size:5px;background:var(--k-ac);transform:rotate(45deg) scale(0)}
.rd.l{left:-2.5px}
.rd.r{right:-2.5px}
.lede{margin-bottom:26px;max-inline-size:min(52ch,100%);font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.ctaw{display:flex;justify-content:center}
.cta{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-block-size:44px;padding:0 22px;border:1px solid var(--k-tx);border-radius:999px;
  font:500 15px/1.2 ${BODY};color:var(--k-tx);text-decoration:none;text-align:center;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
a.cta:hover{background:var(--k-tx);color:var(--k-bf)}
a:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.block>:last-child{margin-bottom:0}
.narrow.chapter{justify-content:flex-start;min-block-size:45svh;padding:80px 20px 40px}
.narrow .crumbs ol{font-size:12px}
.narrow .stamp{inline-size:44px;block-size:44px}
.narrow .lede{font-size:16px}
.short.chapter{min-block-size:0}
@media print{.cr,.label,.ln,.li,.ch,.stamp,.pic,.pic img,.hl,.dot,.lede,.ctaw{transform:none!important;clip-path:none!important;opacity:1!important}
  .dia{transform:rotate(45deg)!important}.ring{transform:rotate(-90deg)!important;stroke-dashoffset:0!important}.rd{display:none!important}}
`;
const MARK = '<svg class="mark" viewBox="0 0 56 56" aria-hidden="true" focusable="false"><circle class="ring r1" cx="28" cy="28" r="27.5" pathLength="1"/><circle class="ring r2" cx="28" cy="28" r="17.5" pathLength="1"/><circle class="dot" cx="28" cy="28" r="3"/></svg>';
const segmenter = typeof Intl === "object" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
const graphemes = (s) => segmenter ? [...segmenter.segment(s)].map((x) => x.segment) : Array.from(s);
const replays = /* @__PURE__ */ new WeakSet();
const keyOf = (host) => host.parentNode || host;
function markReplay(holder) {
  if (holder) replays.add(holder);
}
function forgetPlayed(host) {
  replays.delete(host);
  if (host?.parentNode) replays.delete(host.parentNode);
}
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const short = window.innerHeight < 520;
  const still = Boolean(ctx.reduced) || quality === "static" || short;
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const speed = clamp(Number(motion.speed) || 1, 0.6, 1.6);
  const heightK = clamp(Number(motion.height) || 0.52, 0.45, 0.6);
  const markOn = motion.mark !== false;
  const media = config.image;
  const hasImg = Boolean(media && (typeof media.src === "string" && media.src.trim() || typeof Blob === "function" && media.file instanceof Blob));
  const titleText = String(config.title ?? "");
  const ledeText = String(config.lede ?? "");
  const sparse = !hasImg && !markOn && !filled(ledeText);
  const wantReplay = replays.has(keyOf(host));
  replays.delete(keyOf(host));
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  const vars = { "--k-pg": plan.pg, "--k-tx": plan.tx, "--k-mu": plan.mu, "--k-ac": plan.ac, "--k-ea": plan.ea, "--k-rl": plan.rl, "--k-bf": plan.bf, "--k-h": String(heightK) };
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  chapter.classList.toggle("still", still);
  chapter.classList.toggle("lite", lite);
  chapter.classList.toggle("short", short);
  const widthNow = () => chapter.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
  root.append(chapter);
  chapter.classList.toggle("narrow", widthNow() < 720);
  const block = make("div", "block");
  block.dataset.actBlock = "enter";
  chapter.append(block);
  const crumbEls = [];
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
      const el = make(href ? "a" : "span", last ? "cur" : "lk");
      if (href) el.setAttribute("href", href);
      if (last) el.setAttribute("aria-current", "page");
      el.append(ctx.text("span", "", `crumbs.${k}.text`));
      li.append(el);
      ol.append(li);
      crumbEls.push(li);
    });
    block.append(nav);
  }
  const stamp = make("div", "stamp");
  const pic = ctx.slot("image", { className: "pic" });
  const img = pic.querySelector("img,video");
  stamp.append(pic);
  if (!hasImg) {
    pic.classList.add("empty");
    if (img && img.localName === "img") {
      img.src = BLANK;
      img.alt = "";
    }
    stamp.setAttribute("aria-hidden", "true");
    stamp.insertAdjacentHTML("beforeend", MARK);
    if (!markOn) stamp.classList.add("gone");
  }
  block.append(stamp);
  const rings = [...stamp.querySelectorAll(".ring")], dot = stamp.querySelector(".dot");
  let label = null;
  if (filled(config.label)) {
    label = ctx.text("p", "label", "label");
    block.append(label);
  }
  const h1 = make(motion.headingLevel === "h2" ? "h2" : "h1", "title");
  const sr = make("span", "sr", titleText);
  const tv = ctx.mark(make("span", "tv"), "title");
  tv.setAttribute("aria-hidden", "true");
  h1.append(sr, tv);
  block.append(h1);
  const rule = make("div", "rule");
  rule.setAttribute("aria-hidden", "true");
  const hlL = make("span", "hl l"), hlR = make("span", "hl r"), dia = make("i", "dia");
  const rdL = make("i", "rd l"), rdR = make("i", "rd r");
  rule.append(hlL, hlR, rdL, rdR, dia);
  block.append(rule);
  let lede = null;
  if (filled(ledeText)) {
    lede = ctx.text("p", "lede", "lede");
    block.append(lede);
  }
  let ctaw = null;
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    ctaw = make("div", "ctaw");
    const a = make(href ? "a" : "span", "cta");
    if (href) a.setAttribute("href", href);
    a.append(ctx.text("span", "", "cta.text"));
    ctaw.append(a);
    block.append(ctaw);
  }
  const range = document.createRange();
  let titleLines = [];
  function measureTitle(fs) {
    tv.textContent = titleText;
    const node = tv.firstChild, lines = [];
    if (!node) return lines;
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
      const win = make("span", "ln"), inner = make("span", "li"), chs = [];
      let i = 0;
      for (const g of graphemes(titleText.slice(start, end))) {
        if (isSpace(g)) inner.append(document.createTextNode(g));
        else {
          const el = make("span", "ch", g);
          inner.append(el);
          chs.push({ el, i });
        }
        i++;
      }
      win.append(inner);
      tv.append(win);
      return { win, inner, chs };
    });
  }
  let widest = 0;
  function fitTitle() {
    const W = widthNow(), narrow = W < 720;
    let fs = narrow ? Math.min(0.12 * W, 48) : Math.min((sparse ? 0.072 : 0.064) * W, 92);
    const minFs = narrow ? Math.max(24, 0.08 * W) : Math.max(30, 0.042 * W);
    const maxLines = narrow ? 3 : 2;
    h1.style.fontSize = `${fs}px`;
    if (!titleText.trim()) {
      tv.textContent = titleText;
      titleLines = [];
      widest = 0;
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
      widest = Math.max(0, ...titleLines.map((l) => l.inner.getBoundingClientRect().width));
      if (!avail || widest <= avail + 0.5) break;
      fs = fs * Math.max(0.88, avail / widest * 0.995);
      h1.style.fontSize = `${fs}px`;
      buildTitle(measureTitle(fs));
    }
    widest = Math.max(0, ...titleLines.map((l) => l.inner.getBoundingClientRect().width));
    const rw = sparse ? 200 : clamp(0.3 * widest, 56, 160);
    chapter.style.setProperty("--k-rw", `${Math.round(rw)}px`);
  }
  const geo = { H: 0, narrow: false, parts: [], ruleScale: 1, ruleExt: 0 };
  const offIn = (el) => {
    let y = 0;
    for (let at = el; at && at !== chapter; at = at.offsetParent) y += at.offsetTop;
    return y;
  };
  function measure() {
    const narrow = chapter.classList.contains("narrow");
    const cs = getComputedStyle(chapter);
    const contentW = Math.max(1, chapter.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
    const fs = parseFloat(h1.style.fontSize) || 40;
    const parts = [];
    const add = (kind, el, extra = {}) => {
      if (el) parts.push({ kind, el, off: offIn(el), h: el.offsetHeight, ...extra });
    };
    crumbEls.forEach((el, k) => add("crumb", el, { k }));
    if (!stamp.classList.contains("gone")) add("stamp", stamp);
    add("label", label);
    titleLines.forEach((line, li) => {
      const ids = line.chs.map((c2) => c2.i);
      const c = ids.length ? (ids[0] + ids[ids.length - 1]) / 2 : 0;
      const maxD = ids.length ? Math.max(...ids.map((i) => Math.abs(i - c))) : 0;
      const room = Math.max(0, contentW - line.inner.offsetWidth);
      const gap = lite || !maxD ? 0 : Math.min((narrow ? TRACK_NARROW : TRACK) * fs, room / (2 * maxD));
      const far = Math.floor(maxD + 1e-6);
      add("line", line.win, { li, line, c, maxD, gap, steps: line.chs.map(({ i }) => far ? Math.floor(Math.abs(i - c) + 1e-6) / far : 0) });
    });
    add("rule", rule);
    add("lede", lede);
    add("cta", ctaw);
    const half0 = Math.max(1, rule.offsetWidth / 2 - 9);
    const halfMax = Math.max(half0, contentW / 2 - 9 - RIDER_GAP - 3);
    geo.ruleScale = halfMax / half0;
    geo.ruleExt = halfMax - half0;
    geo.H = chapter.offsetHeight;
    geo.narrow = narrow;
    geo.parts = parts;
    written.clear();
    update();
  }
  const written = /* @__PURE__ */ new Map();
  const put = (el, prop, value) => {
    if (!el) return;
    let mine = written.get(el);
    if (!mine) {
      mine = {};
      written.set(el, mine);
    }
    if (mine[prop] === value) return;
    mine[prop] = value;
    el.style[prop] = value;
  };
  const moveY = (el, dy) => put(el, "transform", Math.abs(dy) < 0.05 ? "" : `translateY(${px(dy)})`);
  function paint(pe, x) {
    const e = inOutSine(x), k = geo.narrow ? 0.5 : 1;
    geo.parts.forEach((part, j) => {
      const p = pe ? pe[j] : 1;
      const drift = (DRIFT[part.kind] || 0) * k * e;
      switch (part.kind) {
        case "crumb":
        case "label":
        case "cta": {
          const u = outCubic(p);
          moveY(part.el, RISE * (1 - u) + drift);
          put(part.el, "opacity", u >= 1 ? "" : num(u, 3));
          break;
        }
        case "stamp": {
          moveY(stamp, drift);
          if (hasImg) {
            const u = inOutCubic(seg(p, 0, 0.85));
            if (lite) put(pic, "opacity", u >= 1 ? "" : num(u, 3));
            else put(pic, "clipPath", u >= 1 ? "" : `circle(${num(u * 50, 2)}% at 50% 50%)`);
            const s = (1 + 0.12 * (1 - outCubic(p))) * (1 + PUSH * e);
            put(img, "transform", Math.abs(s - 1) < 5e-4 ? "" : `scale(${num(s)})`);
          } else if (rings.length) {
            const r1 = inOutCubic(seg(p, 0, 0.72)), r2 = inOutCubic(seg(p, 0.14, 0.86));
            put(rings[0], "strokeDashoffset", r1 >= 1 ? "" : num(1 - r1));
            put(rings[1], "strokeDashoffset", r2 >= 1 ? "" : num(1 - r2));
            put(rings[0], "transform", e > 5e-4 ? `rotate(-90deg) scale(${num(1 + IRIS_OUT * e)})` : "");
            put(rings[1], "transform", e > 5e-4 ? `rotate(-90deg) scale(${num(1 - IRIS_IN * e)})` : "");
            const s = outBack(seg(p, 0.66, 1)) * (1 + DOT_GROW * e);
            put(dot, "transform", Math.abs(s - 1) < 5e-4 ? "" : `scale(${num(Math.max(0, s))})`);
          }
          break;
        }
        case "line": {
          moveY(part.el, drift);
          if (lite) {
            const v = outQuart(p);
            put(part.line.inner, "transform", v >= 1 ? "" : `translateY(${num(LETTER_OFF * (1 - v), 2)}%)`);
            break;
          }
          part.line.chs.forEach(({ el, i }, n) => {
            const a = LETTER_SPREAD * part.steps[n];
            const v = outQuart(seg(p, a, a + LETTER_DUR));
            const dx = (i - part.c) * part.gap * e, dy = LETTER_OFF * (1 - v);
            put(el, "transform", Math.abs(dx) < 0.05 && dy < 0.01 ? "" : `translate(${px(dx)},${num(dy, 2)}%)`);
          });
          break;
        }
        case "rule": {
          const u = outCubic(seg(p, 0.12, 0.85)), pop = outBack(seg(p, 0, 0.5));
          const sx = u * (1 + (geo.ruleScale - 1) * e);
          put(hlL, "transform", Math.abs(sx - 1) < 5e-4 ? "" : `scaleX(${num(sx)})`);
          put(hlR, "transform", Math.abs(sx - 1) < 5e-4 ? "" : `scaleX(${num(sx)})`);
          const ds = pop * (1 + DIA_GROW * e), turn = 45 + SPIN * e;
          put(dia, "transform", Math.abs(ds - 1) < 5e-4 && Math.abs(turn - 45) < 0.05 ? "" : `rotate(${num(turn, 2)}deg) scale(${num(Math.max(0, ds))})`);
          const rs = outCubic(seg(x, 0, 0.14)), ext = geo.ruleExt * e;
          put(rdL, "transform", rs <= 0 ? "" : `translateX(${px(-ext)}) rotate(45deg) scale(${num(rs)})`);
          put(rdR, "transform", rs <= 0 ? "" : `translateX(${px(ext)}) rotate(45deg) scale(${num(rs)})`);
          break;
        }
        case "lede": {
          const u = outCubic(p), d = (1 - u) * (part.h + 2);
          moveY(part.el, d + drift);
          put(part.el, "clipPath", d < 0.05 ? "" : `inset(0 0 ${px(d)} 0)`);
          break;
        }
        default:
          break;
      }
    });
  }
  let decided = false, entryOn = false, replayT0 = 0, replayY = 0;
  const startY = window.scrollY;
  const replayAt = (t) => geo.parts.map((part) => {
    const [a, b, step = 0] = REPLAY[part.kind];
    const n = part.kind === "crumb" ? part.k : part.kind === "line" ? part.li : 0;
    return seg(t, a + step * n, b + step * n);
  });
  function progress() {
    const vh = window.innerHeight, top = chapter.getBoundingClientRect().top, y = window.scrollY;
    const maxY = Math.max(0, document.documentElement.scrollHeight - vh);
    const topAtMax = top - (maxY - y);
    const H = geo.H || chapter.offsetHeight;
    const doneTop = Math.max(0, Math.min(vh - H - PAD * vh, REST * vh));
    const restTop = clamp(top + y, 0, doneTop);
    const span = Math.max(1, restTop + H - LEAVE * vh);
    let x = clamp((restTop - top - 1) / span, 0, 1);
    if (x < NEAR) x = 0;
    let pe = null;
    if (replayT0) {
      const t = (performance.now() - replayT0) / (REPLAY_MS * speed);
      if (t >= 1) replayT0 = 0;
      else pe = replayAt(t);
    } else if (entryOn) {
      const sp = SPAN * vh;
      pe = geo.parts.map((part) => {
        const start = vh - part.off, end = Math.max(vh - part.off - sp, restTop, topAtMax);
        if (start - end < 1) return 1;
        const v = clamp((start - top) / (start - end), 0, 1);
        return v > 1 - NEAR ? 1 : v;
      });
      if (pe.every((v) => v >= 1)) pe = null;
    }
    return { pe, x };
  }
  let queued = false;
  function update() {
    if (still || !scope.alive) return;
    const { pe, x } = progress();
    paint(pe, x);
    if (replayT0) queue();
  }
  function queue() {
    if (queued || still) return;
    queued = true;
    scope.frame(() => {
      queued = false;
      update();
    });
  }
  let lastW = -1, lastVh = -1;
  function relayout(force = false) {
    const y = window.scrollY, w = widthNow(), vh = window.innerHeight;
    if (!force && w === lastW && vh === lastVh) return;
    lastW = w;
    lastVh = vh;
    chapter.classList.toggle("narrow", w < 720);
    fitTitle();
    measure();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
  }
  relayout(true);
  if (!still) {
    if (chapter.getBoundingClientRect().top < window.innerHeight - 1) decided = true;
    if (wantReplay) {
      const r = chapter.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        replayT0 = performance.now();
        replayY = window.scrollY;
        decided = true;
        entryOn = false;
      }
    }
    update();
    let seenY = window.scrollY;
    const moved = () => {
      const y = window.scrollY;
      if (Math.abs(y - seenY) <= 0.5) return;
      seenY = y;
      if (!decided && Math.abs(y - startY) > 0.5) {
        decided = true;
        entryOn = true;
      }
      if (replayT0 && Math.abs(y - replayY) > 2) replayT0 = 0;
      queue();
    };
    scope.listen(window, "scroll", moved, { passive: true });
    const poll = () => {
      moved();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
  }
  scope.listen(window, "resize", () => {
    if (window.innerHeight < 520 !== short) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
    queue();
  });
  if (typeof ResizeObserver === "function") {
    const watch = new ResizeObserver(() => {
      if (widthNow() !== lastW) relayout();
      else measure();
    });
    watch.observe(chapter);
    scope.observe(watch);
  }
  const fontsReady = document.fonts?.ready || Promise.resolve();
  Promise.race([fontsReady, new Promise((r) => setTimeout(r, FONT_WAIT))]).then(() => {
    if (scope.alive) relayout(true);
  });
  fontsReady.then(() => {
    if (scope.alive) relayout(true);
  });
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function posFor() {
    const vh = window.innerHeight, docTop = chapter.getBoundingClientRect().top + window.scrollY;
    const H = geo.H || chapter.offsetHeight;
    const doneTop = Math.max(0, Math.min(vh - H - PAD * vh, REST * vh));
    return clamp(docTop - clamp(docTop, 0, doneTop), 0, maxScroll());
  }
  function locate(idv) {
    const key = String(idv);
    const act = PREVIEW_POINTS[key] ? PREVIEW_POINTS[key][0] : key;
    if (!SPANS.some((s) => s[0] === act)) return null;
    replayT0 = 0;
    return posFor();
  }
  function reveal(path) {
    replayT0 = 0;
    if (/^image/.test(String(path || "")) && stamp.classList.contains("gone")) {
      stamp.classList.remove("gone");
      measure();
    }
    window.scrollTo({ top: posFor(), behavior: "instant" });
    update();
  }
  return { reveal, refresh() {
    relayout(true);
    queue();
  }, locate };
}
export {
  ACT_FOCUS,
  CRUMBS,
  PREVIEW_POINTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  markReplay,
  setup,
  timeline
};
