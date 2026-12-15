const ACT_FOCUS = { enter: 0.5 };
const PREVIEW_POINTS = { settled: ["enter", 0.6] };
const SPANS = [["enter", 0, 1.56]];
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const CRUMBS = 2;
const CRUMB_MS = 360, CRUMB_STEP = 60, CRUMB_PX = 6;
const TITLE_AT = 0, WIPE_MS = 620, WIPE_STEP = 140, NARROW_STEP = 100, SLIDE_PX = 12, LITE_MS = 700;
const LEDE_AT = 360, LEDE_MS = 620, LEDE_PX = 8, CTA_AT = 800, CTA_MS = 380, CTA_PX = 8;
const SQ_MS = 340, RULE_AT = 200, RULE_MS = 900, LABEL_AT = 240, META_AT = 660, FOOT_MS = 380, FOOT_PX = 6;
const IMG_AT = 300, IMG_MS = 700, IMG_ZOOM_MS = 900;
const TEXT_SPAN = 0.3, TITLE_SPAN = 0.4;
const REST = 0.25, LEAVE = 0.12, PAD = 0.06;
const INK_END = 0.05, INK_MIN = 0.12, INK_LAG = 0.45;
const RUN_TO = 0.92;
const LAND = 0.78;
const FINISH_MS = 450;
const POLL = 150, FONT_WAIT = 400, NEAR = 4e-3;
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const ARROW = '<svg class="ar" viewBox="0 0 14 10" aria-hidden="true" focusable="false"><path d="M0 5h12.2M8.4 1.2 12.2 5 8.4 8.8" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>';
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const filled = (value) => String(value ?? "").trim().length > 0;
const isSpace = (g) => /^\s+$/.test(g);
const seg = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
const outCubic = (t) => 1 - (1 - t) ** 3;
const outQuart = (t) => 1 - (1 - t) ** 4;
const inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const px = (v) => `${Math.round(v * 100) / 100}px`;
const f4 = (v) => (Math.round(v * 1e4) / 1e4).toString();
const DEF = { band: "#252a28", ink: "#f1eee7", muted: "#b3b7b0", accent: "#e2ab4f", line2: "#59605b", base: "#1e2220", highlight: "#d9a24c" };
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
const apart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const ink = get("ink"), base = get("base");
  let bd, tx, ac, ea;
  if (palette === "theme") {
    if (luminance(base) <= luminance(ink)) {
      bd = mixRgb(BLACK, base, 0.08);
      tx = lift(ink, bd, 7);
    } else {
      bd = ink;
      tx = lift(base, bd, 7);
    }
    const hl = get("highlight");
    ac = lift(hl, bd, 3);
    const pushed = lift(hl, bd, 4.5);
    ea = contrast(pushed, bd) >= 4.5 ? pushed : tx;
  } else {
    bd = get("band");
    tx = contrast(ink, bd) >= 7 ? ink : lift(best(bd, [ink, base]), bd, 7);
    const accent = get("accent");
    ac = lift(accent, bd, 3);
    ea = lift(accent, bd, 4.5);
  }
  const muted = get("muted"), line = get("line2");
  let mu = contrast(muted, bd) >= 4.5 && sameSide(muted, bd, tx) && contrast(muted, bd) < contrast(tx, bd) ? muted : mixRgb(tx, bd, 0.68);
  mu = lift(mu, bd, 4.5);
  const rl = within(line, bd, 1.3, 3.2) && sameSide(line, bd, tx) ? line : mixRgb(tx, bd, 0.26);
  let rk = apart(ea, tx) >= 60 ? ea : ac;
  if (apart(rk, tx) < 60) rk = mu;
  return { bd: hexOf(bd), tx: hexOf(tx), mu: hexOf(mu), ac: hexOf(ac), ea: hexOf(ea), rl: hexOf(rl), rk: hexOf(rk) };
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Helvetica Neue", "Segoe UI", system-ui, -apple-system, Arial, "PingFang SC", "Microsoft YaHei", sans-serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
const css = `
.root{container-type:inline-size}
.chapter{position:relative;box-sizing:border-box;inline-size:100%;display:flex;flex-direction:column;
  min-block-size:var(--k-H,504px);padding:92px var(--k-px,80px) 0;
  background:var(--k-bd);color:var(--k-tx);font-family:${BODY};
  border:0 solid var(--band);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--accent)}
.chapter>*{margin:0}
.crumbs{flex:none;max-inline-size:100%}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;row-gap:4px;
  font:500 11px/1.5 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu)}
.cr{display:inline-flex;align-items:center;min-inline-size:0}
.cr+.cr::before{content:"/" / "";flex:none;color:var(--k-rl);margin-inline:10px;letter-spacing:0}
.cr a,.cr>span{color:var(--k-mu);text-decoration:none;border-radius:2px;overflow-wrap:anywhere}

.cr a{padding-block:4px;margin-block:-4px}
.cr a:hover{color:var(--k-tx);text-decoration:underline;text-underline-offset:3px}
.cr .cur{color:var(--k-tx)}
.cols{flex:none;display:grid;grid-template-columns:54fr 40fr;column-gap:6%;align-items:start;margin-top:var(--k-gap,40px);margin-bottom:40px;
  border:0 solid var(--line2);border-left-color:var(--base);border-right-color:var(--highlight)}
.left{min-inline-size:0;padding-top:var(--k-pl,0px)}
.right{min-inline-size:0;padding-top:var(--k-pr,0px);display:flex;flex-direction:column;align-items:flex-start}
.right>*{margin:0}
.title{position:relative;margin:0;font-family:${DISPLAY};font-weight:300;font-size:80px;line-height:1.02;letter-spacing:-.015em;color:var(--k-tx)}
.tv{display:block;text-wrap:balance;overflow-wrap:anywhere}
.li{display:block;inline-size:max-content;max-inline-size:none;white-space:nowrap}
.sq{display:inline-block;inline-size:.16em;block-size:.16em;margin-left:.16em;background:var(--k-ac);vertical-align:baseline;transform-origin:50% 100%}
.sq.off{inline-size:0;margin:0;background:none}
.bl{display:inline-block;inline-size:0;block-size:0;vertical-align:baseline}

.ink{position:absolute;left:0;top:0;display:block;inline-size:100%;color:var(--k-rk);visibility:hidden;pointer-events:none}
.fig{inline-size:62%;margin:0 0 24px}
.fig.empty:not(.drop){block-size:0;margin:0;overflow:clip}
.pic{inline-size:100%;aspect-ratio:var(--k-ar,4 / 3);overflow:hidden}
.pic img,.pic video{display:block;inline-size:100%;block-size:100%;transform-origin:50% 50%}
.pic.empty img{object-fit:fill}
.drop .pic{box-shadow:inset 0 0 0 1px var(--k-rl)}
.lede{max-inline-size:min(40ch,100%);font:400 17px/1.55 ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.ctaw{margin-top:20px}
.ctaw.first{margin-top:0}
.cta{box-sizing:border-box;display:inline-flex;align-items:center;gap:10px;min-block-size:42px;padding:0 20px;border:1px solid var(--k-tx);border-radius:999px;
  font:500 14px/1.2 ${BODY};color:var(--k-tx);text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s,border-color .2s}
.cta .ar{flex:none;inline-size:14px;block-size:10px;transition:transform .2s}
a.cta:hover{background:var(--k-ea);border-color:var(--k-ea);color:var(--k-bd)}
a.cta:hover .ar{transform:translateX(3px)}
a:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.foot{position:relative;flex:none;margin-top:auto;box-sizing:border-box;block-size:64px;padding-top:15px;display:flex;justify-content:space-between;align-items:flex-start;gap:24px}
.rule{position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-rl);transform-origin:0 50%}

.prog{position:absolute;left:0;right:0;top:-.5px;block-size:2px;background:var(--k-ac);transform-origin:0 50%;visibility:hidden;pointer-events:none}
.run{position:absolute;left:-3.5px;top:-3px;inline-size:7px;block-size:7px;background:var(--k-ac);visibility:hidden;pointer-events:none}
.label{min-inline-size:0;font:500 11px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.meta{min-inline-size:0;margin-left:auto;font:400 11px/1.4 ${MONO};letter-spacing:.04em;color:var(--k-mu);text-align:right;overflow-wrap:anywhere}
.narrow.chapter{padding:76px 20px 32px}
.narrow .cols{display:flex;flex-direction:column;margin-top:32px}
.narrow.nocrumbs .cols{margin-top:0}
.narrow .left,.narrow .right{padding-top:0}
.narrow .right{margin-top:22px}
.narrow .right.bare{margin-top:0}
.narrow .lede{max-inline-size:none;font-size:16px}
.narrow .ctaw{margin-top:18px}
.narrow .fig{order:3;inline-size:100%;margin:24px 0 0}
.narrow .right>.fig:first-child{margin-top:0}
.narrow .pic{aspect-ratio:var(--k-arn,3 / 2)}
.narrow .foot{block-size:auto;flex-direction:column;gap:6px;padding-top:14px}
.narrow .meta{margin-left:0;text-align:left}
.short.chapter{min-block-size:0}

.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
@media print{.cr,.tv,.li,.sq,.lede,.ctaw,.rule,.label,.meta,.pic,.pic img,.pic video{transform:none!important;opacity:1!important;clip-path:none!important}.ink,.prog,.run{display:none!important}}
`;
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
  const heightK = clamp(Number(motion.height) || 0.56, 0.45, 0.6);
  const squareOn = motion.square !== false;
  const media = config.image;
  const hasImg = Boolean(media && (typeof media.src === "string" && media.src.trim() || typeof Blob === "function" && media.file instanceof Blob));
  const titleText = String(config.title ?? "");
  const ledeText = String(config.lede ?? "");
  const wantReplay = replays.has(keyOf(host));
  replays.delete(keyOf(host));
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  const vars = { "--k-bd": plan.bd, "--k-tx": plan.tx, "--k-mu": plan.mu, "--k-ac": plan.ac, "--k-ea": plan.ea, "--k-rl": plan.rl, "--k-rk": plan.rk };
  for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
  chapter.classList.toggle("still", still);
  chapter.classList.toggle("lite", lite);
  chapter.classList.toggle("short", short);
  const widthNow = () => chapter.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
  root.append(chapter);
  chapter.classList.toggle("narrow", widthNow() < 720);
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
    chapter.append(nav);
  } else chapter.classList.add("nocrumbs");
  const cols = make("div", "cols");
  cols.dataset.actBlock = "enter";
  const left = make("div", "left"), right = make("div", "right");
  cols.append(left, right);
  chapter.append(cols);
  const h1 = make(motion.headingLevel === "h2" ? "h2" : "h1", "title");
  const tv = ctx.mark(make("span", "tv"), "title");
  const sq = make("i", squareOn ? "sq" : "sq off");
  sq.setAttribute("aria-hidden", "true");
  const ink = make("span", "ink");
  ink.setAttribute("aria-hidden", "true");
  ink.setAttribute("data-field-copy", "title");
  h1.append(tv, ink);
  left.append(h1);
  const fig = make("figure", hasImg ? "fig" : "fig empty");
  const pic = ctx.slot("image", { className: "pic" });
  const img = pic.querySelector("img,video");
  let ratio = typeof ctx.ratio === "function" ? ctx.ratio("image") : null;
  if (ratio) {
    ratio = clamp(ratio, 1, 3.2);
    pic.style.aspectRatio = String(ratio);
  }
  if (!hasImg) {
    pic.classList.add("empty");
    fig.setAttribute("aria-hidden", "true");
    if (img && img.localName === "img") {
      img.src = BLANK;
      img.alt = "";
    }
  }
  fig.append(pic);
  right.append(fig);
  let lede = null;
  if (filled(ledeText)) {
    lede = ctx.text("p", "lede", "lede");
    right.append(lede);
  }
  let ctaw = null;
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    ctaw = make("div", lede ? "ctaw" : "ctaw first");
    const a = make(href ? "a" : "span", "cta");
    if (href) a.setAttribute("href", href);
    a.append(ctx.text("span", "", "cta.text"));
    a.insertAdjacentHTML("beforeend", ARROW);
    ctaw.append(a);
    right.append(ctaw);
  }
  if (!lede && !ctaw && !hasImg) right.classList.add("bare");
  const foot = make("div", "foot");
  const rule = make("span", "rule"), prog = make("span", "prog"), run = make("i", "run");
  for (const el of [rule, prog, run]) el.setAttribute("aria-hidden", "true");
  foot.append(rule, prog, run);
  let label = null, meta = null;
  if (filled(config.label)) {
    label = ctx.text("p", "label", "label");
    foot.append(label);
  }
  if (filled(config.meta)) {
    meta = ctx.text("p", "meta", "meta");
    foot.append(meta);
  }
  chapter.append(foot);
  const range = document.createRange();
  let titleLines = [];
  function measureTitle(fs) {
    tv.replaceChildren(document.createTextNode(titleText), sq);
    const node = tv.firstChild, lines = [];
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
    ink.replaceChildren();
    titleLines = lines.map(({ start, end }) => {
      const text = titleText.slice(start, end);
      const el = make("span", "li", text);
      tv.append(el);
      const copy = make("span", "li", text);
      ink.append(copy);
      return { el, copy, tw: 0, w: 0, top: 0 };
    });
    if (titleLines.length) titleLines[titleLines.length - 1].el.append(sq);
    else tv.append(sq);
  }
  function fitTitle() {
    const W = widthNow(), narrow = W < 720;
    let fs = narrow ? Math.min(0.11 * W, 44) : Math.min(0.056 * W, 84);
    const minFs = narrow ? Math.max(24, 0.075 * W) : Math.max(28, 0.038 * W);
    const maxLines = narrow ? 4 : 3;
    h1.style.fontSize = `${fs}px`;
    if (!titleText.trim()) {
      buildTitle([]);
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
      const widest = Math.max(0, ...titleLines.map((l) => l.el.getBoundingClientRect().width));
      if (!avail || widest <= avail + 0.5) break;
      fs = fs * Math.max(0.88, avail / widest * 0.995);
      h1.style.fontSize = `${fs}px`;
      buildTitle(measureTitle(fs));
    }
  }
  function align() {
    const W = widthNow(), vh = window.innerHeight, narrow = W < 720;
    const m = clamp(0.055 * W, 20, 96), padX = Math.max(m, (W - 1280) / 2);
    const H = short ? 0 : narrow ? 0.5 * vh : clamp(heightK * vh, 420, 640);
    chapter.style.setProperty("--k-px", `${Math.round(padX * 10) / 10}px`);
    chapter.style.setProperty("--k-H", `${Math.round(H)}px`);
    chapter.style.setProperty("--k-arn", ratio ? String(ratio) : "3 / 2");
    for (const key of ["--k-pl", "--k-pr"]) chapter.style.setProperty(key, "0px");
    const minGap = crumbEls.length ? 36 : 0;
    chapter.style.setProperty("--k-gap", `${minGap}px`);
    if (narrow) return;
    const hold = [sq, ctaw].filter(Boolean).map((el) => [el, el.style.transform]);
    for (const [el] of hold) el.style.transform = "";
    const chTop = chapter.getBoundingClientRect().top, cTop = cols.getBoundingClientRect().top;
    const tb = sq.getBoundingClientRect().bottom - cTop;
    let anchor = null;
    if (lede) {
      const bl = make("i", "bl");
      bl.setAttribute("aria-hidden", "true");
      lede.append(bl);
      anchor = bl.getBoundingClientRect().bottom - cTop;
      bl.remove();
    } else if (ctaw) anchor = ctaw.getBoundingClientRect().bottom - cTop;
    else if (hasImg) anchor = fig.getBoundingClientRect().bottom - cTop;
    for (const [el, value] of hold) el.style.transform = value;
    const diff = anchor === null ? 0 : tb - anchor;
    const pl = Math.max(0, -diff), pr = Math.max(0, diff);
    const extra = Math.max(0, 0.66 * H - (cTop - chTop + pl + tb));
    chapter.style.setProperty("--k-pl", `${Math.round(pl * 10) / 10}px`);
    chapter.style.setProperty("--k-pr", `${Math.round(pr * 10) / 10}px`);
    chapter.style.setProperty("--k-gap", `${Math.round((minGap + extra) * 10) / 10}px`);
  }
  const geo = { H: 0, narrow: false, crumbOff: 0, titleOff: 0, titleH: 0, ledeOff: 0, ctaOff: 0, footOff: 0, figOff: 0, ruleW: 1 };
  const offIn = (el) => {
    let y = 0;
    for (let at = el; at && at !== chapter; at = at.offsetParent) y += at.offsetTop;
    return y;
  };
  function measureGeo() {
    geo.H = chapter.offsetHeight;
    geo.narrow = chapter.classList.contains("narrow");
    geo.crumbOff = crumbEls.length ? offIn(crumbEls[0]) : 0;
    geo.titleOff = offIn(h1);
    geo.titleH = h1.offsetHeight;
    geo.ledeOff = lede ? offIn(lede) : 0;
    geo.ctaOff = ctaw ? offIn(ctaw) : 0;
    geo.footOff = offIn(foot);
    geo.figOff = offIn(fig);
    geo.ruleW = Math.max(1, foot.clientWidth);
    for (const line of titleLines) {
      const node = line.el.firstChild;
      line.tw = 0;
      line.top = line.el.offsetTop;
      if (node && node.nodeType === 3) {
        const end = node.data.replace(/\s+$/, "").length;
        if (end) {
          range.setStart(node, 0);
          range.setEnd(node, end);
          line.tw = range.getBoundingClientRect().width;
        }
      }
      line.w = line.copy.offsetWidth;
    }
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
  const rise = (el, v, dy) => {
    if (!el) return;
    const u = outCubic(v);
    put(el, "transform", v >= 1 ? "" : `translateY(${px(dy * (1 - u))})`);
    put(el, "opacity", v >= 1 ? "" : seg(v, 0, 0.7).toFixed(3));
  };
  const wipeClip = (u, top, right2, bottom, leftPad, L) => {
    const R = u >= 1 ? `-${right2}em` : `calc(${(100 * (1 - u)).toFixed(3)}% - ${f4(right2 * u)}em)`;
    const Lv = L !== void 0 ? px(L) : u >= 1 ? `-${leftPad}em` : `${f4(-leftPad * u)}em`;
    return `inset(-${top}em ${R} -${bottom}em ${Lv})`;
  };
  function paint(p, x, inks) {
    crumbEls.forEach((el, i) => rise(el, p ? p.crumbs[i] ?? 1 : 1, CRUMB_PX));
    const n = titleLines.length;
    if (lite) {
      const v = p ? p.title : 1, u = inOutCubic(v);
      put(tv, "clipPath", v >= 1 ? "" : wipeClip(u, 1, 1, 0.4, 0.3));
      put(tv, "transform", v >= 1 ? "" : `translateX(${px(-SLIDE_PX * (1 - u))})`);
      const k = inOutCubic(inks.length ? inks[inks.length - 1] : 0);
      put(ink, "visibility", k > 0 ? "visible" : "");
      put(ink, "opacity", k > 0 && k < 1 ? k.toFixed(3) : "");
    } else {
      titleLines.forEach((line, i) => {
        const v = p ? p.lines[i] ?? 1 : 1, u = inOutCubic(v);
        const k = inOutCubic(inks[i] ?? 0);
        const edge = k * line.tw;
        put(line.el, "clipPath", v >= 1 && k <= 0 ? "" : wipeClip(u, 1, 1, 0.4, 0.3, k > 0 ? edge : void 0));
        put(line.el, "transform", v >= 1 ? "" : `translateX(${px(-SLIDE_PX * (1 - u))})`);
        if (k > 0) {
          put(line.copy, "visibility", "visible");
          put(line.copy, "clipPath", k >= 1 ? "inset(-1em -1em -.4em -.3em)" : `inset(-1em ${px(line.w - edge)} -.4em -.3em)`);
        } else {
          put(line.copy, "visibility", "");
          put(line.copy, "clipPath", "");
        }
      });
    }
    if (squareOn) {
      const v = p ? p.sq : 1;
      let tr = "";
      if (v < 1) {
        if (lite) tr = `translateY(${f4(-0.7 * (1 - v * v * v))}em)`;
        else if (v < 0.58) {
          const a = v / 0.58, a2 = a * a, a4 = a2 * a2;
          tr = `translateY(${f4(-0.7 * (1 - a2))}em) scale(${f4(1 + 0.2 * a4)},${f4(1 - 0.3 * a4)})`;
        } else {
          const e = outCubic((v - 0.58) / 0.42);
          tr = `scale(${f4(1.2 - 0.2 * e)},${f4(0.7 + 0.3 * e)})`;
        }
      }
      put(sq, "transform", tr);
    }
    if (lede) {
      const v = p ? p.lede : 1, u = inOutCubic(v);
      put(lede, "clipPath", v >= 1 ? "" : wipeClip(u, 0.4, 0.6, 0.4, 0.2));
      put(lede, "transform", v >= 1 ? "" : `translateX(${px(-LEDE_PX * (1 - u))})`);
    }
    rise(ctaw, p ? p.cta : 1, CTA_PX);
    const r = p ? outQuart(p.rule) : 1;
    put(rule, "transform", r >= 1 ? "" : `scaleX(${f4(r)})`);
    rise(label, p ? p.label : 1, FOOT_PX);
    rise(meta, p ? p.meta : 1, FOOT_PX);
    if (hasImg) {
      const v = p ? p.fig : 1, u = inOutCubic(v), z = p ? outCubic(p.zoom) : 1;
      put(pic, "clipPath", v >= 1 ? "" : `inset(${(100 * (1 - u)).toFixed(3)}% 0 0 0)`);
      put(img, "transform", z >= 1 ? "" : `scale(${f4(1.08 - 0.08 * z)})`);
    }
    const g = seg(x, 0, RUN_TO);
    put(prog, "visibility", g > 0 ? "visible" : "");
    put(prog, "transform", g > 0 ? `scaleX(${f4(g)})` : "");
    put(run, "visibility", g > 0 ? "visible" : "");
    put(run, "transform", g > 0 ? `translateX(${px(g * geo.ruleW)})` : "");
  }
  let decided = false, entryOn = false, replayT0 = 0, replayY = 0, held = null, finishT0 = 0, finishFrom = null;
  const startY = window.scrollY;
  const blend = (a, b, f) => {
    const out = {};
    for (const key of Object.keys(a)) out[key] = Array.isArray(a[key]) ? a[key].map((v, i) => f(v, Array.isArray(b?.[key]) ? b[key][i] ?? 0 : 0)) : f(a[key], b ? b[key] ?? 0 : 0);
    return out;
  };
  const values = (o) => Object.values(o).flat();
  const titleParts = (q) => {
    const n = titleLines.length, step = n > 1 ? Math.min(0.14, 0.3 / (n - 1)) : 0, d = LAND - step * (n - 1);
    return { lines: titleLines.map((_, i) => seg(q, i * step, i * step + d)), title: seg(q, 0, LAND), sq: seg(q, LAND - 0.02, 1) };
  };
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
    const lift2 = x > 0 ? restTop - top : 0;
    const ends = titleLines.map((line) => Math.max(restTop + geo.titleOff + line.top - INK_END * vh, INK_MIN * vh));
    const inks = lite ? ends.length ? [seg(lift2, 0, ends[ends.length - 1])] : [] : ends.map((b, i) => seg(lift2, i ? Math.min(b - 1, ends[i - 1] * INK_LAG) : 0, b));
    let p = null;
    if (replayT0) {
      const t = (performance.now() - replayT0) / speed;
      const n = titleLines.length, step = geo.narrow ? NARROW_STEP : WIPE_STEP;
      const landAt = lite ? TITLE_AT + LITE_MS : TITLE_AT + Math.max(0, n - 1) * step + WIPE_MS;
      const end = Math.max(landAt + SQ_MS, LEDE_AT + LEDE_MS, CTA_AT + CTA_MS, RULE_AT + RULE_MS, META_AT + FOOT_MS, hasImg ? IMG_AT + IMG_ZOOM_MS : 0);
      if (t >= end) replayT0 = 0;
      else {
        p = {
          crumbs: crumbEls.map((_, i) => seg(t, i * CRUMB_STEP, i * CRUMB_STEP + CRUMB_MS)),
          lines: titleLines.map((_, i) => seg(t, TITLE_AT + i * step, TITLE_AT + i * step + WIPE_MS)),
          title: seg(t, TITLE_AT, TITLE_AT + LITE_MS),
          sq: seg(t, landAt, landAt + SQ_MS),
          lede: seg(t, LEDE_AT, LEDE_AT + LEDE_MS),
          cta: seg(t, CTA_AT, CTA_AT + CTA_MS),
          rule: seg(t, RULE_AT, RULE_AT + RULE_MS),
          label: seg(t, LABEL_AT, LABEL_AT + FOOT_MS),
          meta: seg(t, META_AT, META_AT + FOOT_MS),
          fig: seg(t, IMG_AT, IMG_AT + IMG_MS),
          zoom: seg(t, IMG_AT, IMG_AT + IMG_ZOOM_MS)
        };
      }
    } else if (entryOn) {
      const part = (off, sp) => {
        const start = vh - off, end = Math.max(vh - off - sp, restTop, topAtMax);
        if (start - end < 1) return 1;
        const v = clamp((start - top) / (start - end), 0, 1);
        return v > 1 - NEAR ? 1 : v;
      };
      const q = part(geo.titleOff + 0.5 * geo.titleH, TITLE_SPAN * vh);
      const c = crumbEls.length ? part(geo.crumbOff, TEXT_SPAN * vh) : 1;
      const f = part(geo.footOff, TEXT_SPAN * vh);
      const l = lede ? part(geo.ledeOff, TEXT_SPAN * vh) : 1;
      const b = ctaw ? part(geo.ctaOff, TEXT_SPAN * vh) : 1;
      const m = hasImg ? part(geo.figOff, TEXT_SPAN * vh) : 1;
      const raw = {
        crumbs: crumbEls.map((_, i) => seg(c, i * 0.15, i * 0.15 + 0.85)),
        ...titleParts(q),
        lede: l,
        cta: b,
        rule: seg(f, 0, 0.75),
        label: seg(f, 0.05, 0.45),
        meta: seg(f, 0.55, 1),
        fig: m,
        zoom: m
      };
      let cur = blend(raw, held, Math.max);
      if (finishT0) {
        const e = outCubic(Math.min(1, (performance.now() - finishT0) / FINISH_MS));
        cur = blend(cur, finishFrom, (v, from) => Math.max(v, from + (1 - from) * e));
      }
      if (Math.min(1, ...values(cur)) >= 1) {
        entryOn = false;
        held = null;
        finishT0 = 0;
        finishFrom = null;
      } else {
        held = cur;
        p = cur;
      }
    }
    return { p, x, inks };
  }
  let queued = false;
  function update() {
    if (still || !scope.alive) return;
    const { p, x, inks } = progress();
    paint(p, x, inks);
    if (replayT0 || finishT0) queue();
  }
  function queue() {
    if (queued || still) return;
    queued = true;
    scope.frame(() => {
      queued = false;
      update();
    });
  }
  function decide() {
    if (decided) return;
    decided = true;
    entryOn = true;
  }
  let lastW = -1, lastVh = -1;
  function relayout(force = false) {
    const y = window.scrollY, w = widthNow(), vh = window.innerHeight;
    if (!force && w === lastW && vh === lastVh) return;
    lastW = w;
    lastVh = vh;
    chapter.classList.toggle("narrow", w < 720);
    fitTitle();
    align();
    measureGeo();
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
    if (typeof ctx.replayOnReturn === "function") ctx.replayOnReturn(() => {
      held = null;
      finishT0 = 0;
      finishFrom = null;
      replayT0 = 0;
      decided = true;
      entryOn = true;
      queue();
    });
    let seenY = window.scrollY;
    const moved = () => {
      const y = window.scrollY;
      if (Math.abs(y - seenY) <= 0.5) return;
      const back = y < seenY;
      seenY = y;
      if (!decided && Math.abs(y - startY) > 0.5) decide();
      if (back && entryOn && held && !finishT0 && Math.max(0, ...values(held)) > 0) {
        finishT0 = performance.now();
        finishFrom = held;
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
      else measureGeo();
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
  if (hasImg && img && img.localName === "img" && !img.complete) scope.listen(img, "load", () => {
    if (scope.alive) relayout(true);
  });
  let dropOpen = false, picked = false;
  const openDrop = () => {
    if (!hasImg && !dropOpen) {
      fig.classList.add("drop");
      dropOpen = true;
      relayout(true);
    }
  };
  const closeDrop = () => {
    if (dropOpen) {
      fig.classList.remove("drop");
      dropOpen = false;
      relayout(true);
    }
  };
  if (!hasImg && typeof MutationObserver === "function") {
    const mo = new MutationObserver(() => {
      const now = pic.classList.contains("is-picked");
      if (picked && !now) closeDrop();
      picked = now;
    });
    mo.observe(pic, { attributes: true, attributeFilter: ["class"] });
    scope.add(() => mo.disconnect());
  }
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
    closeDrop();
    return posFor();
  }
  function reveal(path) {
    replayT0 = 0;
    if (/^image/.test(String(path || ""))) openDrop();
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
