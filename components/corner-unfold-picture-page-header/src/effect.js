const ACT_FOCUS = { enter: 0.5 };
const PREVIEW_POINTS = { settled: ["enter", 0.6] };
const SPANS = [["enter", 0, 1.56]];
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const CRUMBS = 2;
const SLIDE_PX = 40, RISE = 30, RISE_NARROW = 24, TEXT_SPAN = 0.3, BOARD_SPAN = 0.25, BOARD_PAD = 0.06;
const REST = 0.25, LEAVE = 0.12;
const ZOOM_X = 0.18, LAG_X = 0.12;
const SPREAD = [0.5, 0.3, 0.16];
const GATHER = [36, 28, 18, 8], GATHER_NARROW = [18, 14, 9, 4], CRUMB_GATHER = 64;
const FOLD_K = 0.46, FOLD_MAX = 220;
const REPLAY_MS = 1300, POLL = 150, FONT_WAIT = 400, NEAR = 4e-3;
const RINGS = [0.3, 0.55, 0.8];
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const seg = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
const outCubic = (t) => 1 - (1 - t) ** 3;
const inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const outBack = (t) => {
  const c = 1.45;
  return t <= 0 ? 0 : t >= 1 ? 1 : 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2;
};
const filled = (value) => String(value ?? "").trim().length > 0;
const isSpace = (g) => /^\s+$/.test(g);
const px = (v) => `${Math.round(v * 100) / 100}px`;
const DEF = { base: "#f4e4d8", swatch: "#f0b9a4", card: "#fffcf8", ink: "#1d191c", muted: "#5a5055", accent: "#c94a31", swatch2: "#c9c3ef", ground: "#f6f1ec" };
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
const pushUntil = (colour, target, test) => {
  if (test(colour)) return colour;
  if (!test(target)) return null;
  let lo = 0, hi = 1;
  for (let i = 0; i < 14; i++) {
    const mid = (lo + hi) / 2;
    if (test(mixRgb(target, colour, mid))) hi = mid;
    else lo = mid;
  }
  return mixRgb(target, colour, hi);
};
const sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
const chroma = (rgb) => Math.max(...rgb) - Math.min(...rgb);
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const ink = get("ink"), muted = get("muted"), accent = get("accent"), s2f = get("swatch2"), ground = get("ground");
  let bs, cd = get("card"), sw, s2;
  if (palette === "theme") {
    bs = chroma(ground) >= 20 && luminance(ground) > 0.45 ? ground : mixRgb(accent, ground, 0.08);
    if (contrast(cd, ground) < 1.03) cd = mixRgb(luminance(ground) > 0.4 ? WHITE : BLACK, ground, 0.04);
  } else bs = get("base");
  if (contrast(cd, bs) < 1.08) {
    const up = pushUntil(cd, WHITE, (c) => contrast(c, bs) >= 1.08 && luminance(c) > luminance(bs));
    if (up) cd = up;
    else bs = pushUntil(bs, luminance(bs) > 0.4 ? mixRgb(accent, BLACK, 0.7) : BLACK, (c) => contrast(c, cd) >= 1.08) || bs;
  }
  if (palette === "theme") {
    sw = mixRgb(accent, cd, 0.32);
    s2 = mixRgb(accent, cd, 0.16);
  } else {
    sw = get("swatch");
    s2 = contrast(s2f, cd) > 2.4 ? pushUntil(s2f, cd, (c) => contrast(c, cd) <= 2.4) || s2f : s2f;
  }
  const tx = contrast(ink, cd) >= 7 ? ink : lift(best(cd, [ink, ground]), cd, 7);
  if (contrast(sw, bs) < 1.3) sw = pushUntil(sw, cd, (c) => contrast(c, bs) >= 1.3) || pushUntil(sw, tx, (c) => contrast(c, bs) >= 1.3) || sw;
  if (contrast(s2, sw) < 1.1) s2 = pushUntil(s2, cd, (c) => contrast(c, sw) >= 1.12) || pushUntil(s2, tx, (c) => contrast(c, sw) >= 1.12) || s2;
  let mu = contrast(muted, cd) >= 4.5 && sameSide(muted, cd, tx) && contrast(muted, cd) < contrast(tx, cd) ? muted : mixRgb(tx, cd, 0.6);
  mu = lift(mu, cd, 4.5);
  const ac = accent;
  const ht = lift(best(ac, [cd, tx]), ac, 4.5);
  const dt = contrast(ac, s2) >= 1.6 && contrast(ac, sw) >= 1.6 ? ac : tx;
  const fs = mixRgb(tx, cd, 0.16);
  return { bs: hexOf(bs), cd: hexOf(cd), tx: hexOf(tx), mu: hexOf(mu), ac: hexOf(ac), ht: hexOf(ht), sw: hexOf(sw), s2: hexOf(s2), dt: hexOf(dt), fs: hexOf(fs) };
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Arial Narrow", "Roboto Condensed", "Helvetica Neue", "Segoe UI", system-ui, Arial, "PingFang SC", "Microsoft YaHei", sans-serif))';
const SERIF = 'var(--chapter-font-serif, var(--site-font-serif, Georgia, "Times New Roman", "Songti SC", "SimSun", serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
const css = `
.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;white-space:nowrap;font-size:0;line-height:0}
.chapter{position:relative;box-sizing:border-box;inline-size:100%;padding:76px 16px 16px;overflow-x:clip;
  background:var(--k-bs);color:var(--k-tx);font-family:${SERIF};
  border:0 solid var(--base);border-bottom-color:var(--card);border-left-color:var(--ink)}
.chapter>*{margin:0}
.boards{display:grid;grid-template-columns:58fr 42fr;column-gap:16px;align-items:stretch;min-block-size:var(--k-bh,412px);
  border:0 solid var(--muted);border-bottom-color:var(--accent);border-left-color:var(--swatch)}
.mirror .boards{grid-template-columns:42fr 58fr}
.mirror .card{order:2}
.card{position:relative;box-sizing:border-box;min-inline-size:0;display:flex;flex-direction:column;padding:var(--k-pad,48px);
  background:var(--k-cd);border-radius:var(--k-r,2px);border:0 solid var(--swatch2);border-bottom-color:var(--ground)}
.crumbs{flex:none;max-inline-size:100%}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;row-gap:4px;
  font:500 11px/1.5 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu)}
.cr{display:inline-flex;align-items:center;min-inline-size:0}
.cr+.cr::before{content:"/" / "";flex:none;margin-inline:10px;color:var(--k-mu);letter-spacing:0}
.cr a,.cr>span{color:var(--k-mu);text-decoration:none;overflow-wrap:anywhere;border-radius:2px}
.cr a{padding-block:4px;margin-block:-4px}
.cr a:hover{color:var(--k-tx);text-decoration:underline;text-underline-offset:3px}
.cr .cur{color:var(--k-tx)}
.stack{margin-top:auto;padding-top:32px;display:flex;flex-direction:column;align-items:flex-start;min-inline-size:0}
.stack>*{margin:0}
.stack>.title{margin-top:10px}
.stack>.lede{margin-top:18px}
.stack>.ctaw{margin-top:24px}
.stack>:first-child{margin-top:0}
.label{font:italic 400 17px/1.4 ${SERIF};color:var(--k-mu);overflow-wrap:anywhere}
.title{inline-size:100%;font-family:${DISPLAY};font-weight:700;font-stretch:condensed;font-size:72px;line-height:.95;letter-spacing:-.01em;
  text-transform:uppercase;color:var(--k-tx)}
.nocaps .title{text-transform:none}
.tv{display:block;text-wrap:balance;overflow-wrap:anywhere}
.li{display:block;inline-size:max-content;max-inline-size:none;white-space:nowrap}
.lede{max-inline-size:min(44ch,100%);font:400 18px/1.5 ${SERIF};color:var(--k-tx);overflow-wrap:break-word}
.cta{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-block-size:44px;padding:0 22px;border-radius:999px;
  background:var(--k-tx);color:var(--k-cd);font:500 12px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;text-decoration:none;
  overflow-wrap:anywhere;text-align:center;transition:background-color .2s,color .2s}
a.cta:hover{background:var(--k-ac);color:var(--k-ht)}
a:focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.board{position:relative;min-inline-size:0;overflow:hidden;background:var(--k-sw);border-radius:var(--k-r,2px)}
.rings{position:absolute;inset:0;pointer-events:none}
.ring{position:absolute;inset:0}
.disc{position:absolute;border-radius:50%;background:var(--k-sw)}
.ring.alt .disc{background:var(--k-s2)}
.dot{position:absolute;top:13px;right:13px;inline-size:10px;block-size:10px;border-radius:50%;background:var(--k-dt)}
.tl .dot{right:auto;left:13px}
.board .pic{position:absolute;inset:0;z-index:1;overflow:clip}
.board .pic.fitbox{inset:auto}
.pic img,.pic video{display:block;inline-size:100%;block-size:100%;transform-origin:0 0}
.pic.empty img{object-fit:fill}
.fold{position:absolute;left:14px;bottom:14px;inline-size:22px;block-size:22px;z-index:2;pointer-events:none}
.fold i{position:absolute;left:0;bottom:0;background:var(--k-tx)}
.fh{inline-size:22px;block-size:1px;transform-origin:0 50%}
.fv{inline-size:1px;block-size:22px;transform-origin:50% 100%}
.tl .fold{left:auto;right:14px}
.tl .fold i{left:auto;right:0}
.tl .fh{transform-origin:100% 50%}
.flap{position:absolute;left:0;bottom:0;inline-size:var(--k-fold,180px);block-size:var(--k-fold,180px);z-index:3;pointer-events:none;
  transform:scale(0);transform-origin:0 100%;filter:drop-shadow(3px 2px 5px rgba(0,0,0,.26))}
.tl .flap{left:auto;right:0;transform-origin:100% 100%;filter:drop-shadow(-3px 2px 5px rgba(0,0,0,.26))}
.leaf{position:absolute;inset:0;clip-path:polygon(0 0,100% 0,100% 100%);background:linear-gradient(to top right,var(--k-fs) 50%,var(--k-cd) 100%)}
.tl .leaf{clip-path:polygon(100% 0,0 0,0 100%);background:linear-gradient(to top left,var(--k-fs) 50%,var(--k-cd) 100%)}
.leaf i{position:absolute;top:14px;right:14px;background:var(--k-tx)}
.leaf .lh{inline-size:22px;block-size:1px}
.leaf .lv{inline-size:1px;block-size:22px}
.tl .leaf i{right:auto;left:14px}
.lite .flap{display:none}
.narrow.chapter{padding:68px 12px 12px}
.narrow .boards{display:flex;flex-direction:column;gap:12px;min-block-size:0}
.narrow .card{order:0;padding:24px}
.narrow .board{order:1;flex:none;block-size:var(--k-nbh,240px)}
.narrow .stack{margin-top:24px;padding-top:0}
.narrow.nocrumbs .stack{margin-top:0}
.narrow .lede{font-size:16px}
.narrow .ctaw{align-self:stretch}
.narrow .cta{display:flex;inline-size:100%;min-block-size:48px}
@media print{.board,.pic,.ring,.rings,.disc,.dot,.fold i,.pic img,.pic video,.cr,.label,.li,.lede,.ctaw{transform:none!important;clip-path:none!important;opacity:1!important}.flap{display:none!important}}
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
  const caps = motion.caps !== false;
  const tl = motion.corner === "top-left";
  const mirror = motion.mirror === true;
  const radiusRaw = Number(motion.radius);
  const radius = clamp(Number.isFinite(radiusRaw) && motion.radius !== "" && motion.radius !== null && motion.radius !== void 0 ? radiusRaw : 2, 0, 40);
  const media = config.image;
  const hasImg = Boolean(media && (typeof media.src === "string" && media.src.trim() || typeof Blob === "function" && media.file instanceof Blob));
  const titleText = String(config.title ?? "");
  const wantReplay = replays.has(keyOf(host));
  replays.delete(keyOf(host));
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
  chapter.classList.toggle("lite", lite);
  chapter.classList.toggle("tl", tl);
  chapter.classList.toggle("mirror", mirror);
  chapter.classList.toggle("nocaps", !caps);
  const widthNow = () => chapter.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
  root.append(chapter);
  chapter.classList.toggle("narrow", widthNow() < 720);
  const boards = make("div", "boards");
  boards.dataset.actBlock = "enter";
  const card = make("div", "card"), board = make("div", "board");
  boards.append(card, board);
  chapter.append(boards);
  const crumbEls = [];
  let nav = null;
  const crumbs = (Array.isArray(config.crumbs) ? config.crumbs : []).slice(0, CRUMBS).map((c, k) => ({ c, k })).filter(({ c }) => c && typeof c === "object" && filled(c.text));
  if (crumbs.length) {
    nav = make("nav", "crumbs");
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
    card.append(nav);
  } else chapter.classList.add("nocrumbs");
  const stack = make("div", "stack");
  card.append(stack);
  let label = null, lede = null, ctaw = null;
  if (filled(config.label)) {
    label = ctx.text("p", "label", "label");
    stack.append(label);
  }
  const h1 = make(motion.headingLevel === "h2" ? "h2" : "h1", "title");
  const tv = ctx.mark(make("span", "tv"), "title");
  h1.append(tv);
  stack.append(h1);
  if (filled(config.lede)) {
    lede = ctx.text("p", "lede", "lede");
    stack.append(lede);
  }
  if (filled(config.cta?.text)) {
    const href = ctx.href("cta.link");
    ctaw = make("div", "ctaw");
    const a = make(href ? "a" : "span", "cta");
    if (href) a.setAttribute("href", href);
    a.append(ctx.text("span", "", "cta.text"));
    ctaw.append(a);
    stack.append(ctaw);
  }
  let rings = null, dot = null;
  const ringEls = [];
  if (!hasImg) {
    rings = make("div", "rings");
    rings.setAttribute("aria-hidden", "true");
    for (let i = RINGS.length - 1; i >= 0; i--) {
      const ring = make("div", i % 2 === 0 ? "ring alt" : "ring"), disc = make("i", "disc");
      ring.append(disc);
      rings.append(ring);
      ringEls[i] = { ring, disc, k: RINGS[i] };
    }
    dot = make("i", "dot");
    rings.append(dot);
    board.append(rings);
  }
  const pic = ctx.slot("image", { className: "pic" });
  const img = pic.querySelector("img,video");
  let ratio = typeof ctx.ratio === "function" ? ctx.ratio("image") : null;
  if (ratio) ratio = clamp(ratio, 0.6, 3.2);
  if (!hasImg) {
    pic.classList.add("empty");
    if (img && img.localName === "img") {
      img.src = BLANK;
      img.alt = "";
    }
  }
  const fold = make("span", "fold"), fh = make("i", "fh"), fv = make("i", "fv");
  fold.setAttribute("aria-hidden", "true");
  fold.append(fh, fv);
  const flap = make("span", "flap"), leaf = make("span", "leaf");
  flap.setAttribute("aria-hidden", "true");
  leaf.append(make("i", "lh"), make("i", "lv"));
  flap.append(leaf);
  board.append(pic, fold, flap);
  const range = document.createRange();
  let titleLines = [];
  function measureTitle(fs) {
    tv.replaceChildren(document.createTextNode(titleText));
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
    titleLines = lines.map(({ start, end }) => {
      const el = make("span", "li", titleText.slice(start, end));
      tv.append(el);
      return el;
    });
  }
  function fitTitle(W, narrow) {
    let fs = narrow ? Math.min(0.1 * W, 40) : Math.min(0.05 * W, 72);
    const minFs = narrow ? Math.max(22, 0.06 * W) : Math.max(26, 0.032 * W);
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
      const widest = Math.max(0, ...titleLines.map((l) => l.getBoundingClientRect().width));
      if (!avail || widest <= avail + 0.5) break;
      fs = fs * Math.max(0.88, avail / widest * 0.995);
      h1.style.fontSize = `${fs}px`;
      buildTitle(measureTitle(fs));
    }
  }
  function placeBoard() {
    const bw = board.clientWidth, bh = board.clientHeight;
    if (!bw || !bh) return;
    const D = Math.hypot(bw, bh);
    for (const { disc, k } of ringEls) {
      const rr = k * D;
      Object.assign(disc.style, { width: `${2 * rr}px`, height: `${2 * rr}px`, top: `${-rr}px`, left: `${(tl ? 0 : bw) - rr}px` });
    }
    chapter.style.setProperty("--k-fold", `${Math.round(Math.min(FOLD_MAX, FOLD_K * Math.min(bw, bh)))}px`);
    if (!(ratio && hasImg)) {
      pic.classList.remove("fitbox");
      for (const key of ["left", "top", "width", "height"]) pic.style[key] = "";
      return;
    }
    const narrow = chapter.classList.contains("narrow");
    const m = narrow ? 0 : clamp(Math.min(bw, bh) * 0.07, 16, 36);
    const aw = Math.max(1, bw - 2 * m), ah = Math.max(1, bh - 2 * m);
    let w, h;
    if (aw / ah > ratio) {
      h = ah;
      w = ah * ratio;
    } else {
      w = aw;
      h = aw / ratio;
    }
    pic.classList.add("fitbox");
    Object.assign(pic.style, { left: `${(bw - w) / 2}px`, top: `${(bh - h) / 2}px`, width: `${w}px`, height: `${h}px` });
  }
  function layout() {
    const W = widthNow(), vh = window.innerHeight, narrow = W < 720;
    chapter.classList.toggle("narrow", narrow);
    chapter.style.setProperty("--k-r", `${Math.round(radius * clamp(W / 1440, 0.5, 1) * 10) / 10}px`);
    chapter.style.setProperty("--k-pad", `${Math.round(clamp(0.034 * W, 28, 56) * 10) / 10}px`);
    const H = short ? 0 : clamp(heightK * vh, 420, 640);
    chapter.style.setProperty("--k-bh", narrow || short ? "0px" : `${Math.round(Math.max(0, H - 92))}px`);
    if (narrow) {
      const bw = Math.max(1, W - 24);
      let bh = Math.min(0.3 * vh, 240);
      if (ratio && hasImg) bh = clamp(bw / ratio, 120, 1.25 * bw);
      chapter.style.setProperty("--k-nbh", `${Math.round(bh * 10) / 10}px`);
    }
    fitTitle(W, narrow);
    placeBoard();
    measure();
  }
  const geo = { H: 0, narrow: false, text: [], board: { off: 0, h: 0, w: 0 }, pw: 0, ph: 0, F: 0, crumbG: 0 };
  function measure() {
    const narrow = chapter.classList.contains("narrow");
    const cardTop = card.offsetTop;
    const g = narrow ? GATHER_NARROW : GATHER;
    const text = [];
    for (const el of crumbEls) text.push({ el, g: "crumb" });
    if (label) text.push({ el: label, g: g[0] });
    for (const el of titleLines) text.push({ el, g: g[1] });
    if (lede) text.push({ el: lede, g: g[2] });
    if (ctaw) text.push({ el: ctaw, g: g[3] });
    for (const part of text) {
      part.off = cardTop + part.el.offsetTop;
      part.h = part.el.offsetHeight;
    }
    const free = nav ? Math.max(0, stack.offsetTop + (narrow ? 0 : 32) - (nav.offsetTop + nav.offsetHeight)) : 0;
    geo.crumbG = Math.min(narrow ? 20 : CRUMB_GATHER, free * 0.8);
    for (const part of text) if (part.g === "crumb") part.g = geo.crumbG;
    geo.H = chapter.offsetHeight;
    geo.narrow = narrow;
    geo.text = text;
    geo.board = { off: board.offsetTop, h: board.offsetHeight, w: board.offsetWidth };
    geo.pw = pic.offsetWidth;
    geo.ph = pic.offsetHeight;
    geo.F = Math.round(Math.min(FOLD_MAX, FOLD_K * Math.min(geo.board.w, geo.board.h)));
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
  function paint(p, x) {
    const narrow = geo.narrow, rise = narrow ? RISE_NARROW : RISE;
    geo.text.forEach((part, i) => {
      const u = p ? outCubic(p.text[i] ?? 1) : 1;
      const dy = rise * (1 - u) + part.g * inOutCubic(x);
      put(part.el, "transform", Math.abs(dy) < 0.05 ? "" : `translateY(${px(dy)})`);
    });
    const pb = p ? p.board : 1;
    const bw = geo.board.w, bh = geo.board.h;
    const at = tl ? "0% 0%" : "100% 0%";
    const u1 = outCubic(seg(pb, 0, 0.45));
    const f = lite ? 0 : x * geo.F;
    let boardClip = "", boardMove = "";
    if (f > 0.3) boardClip = tl ? `polygon(0 0,100% 0,100% calc(100% - ${px(f)}),calc(100% - ${px(f)}) 100%,0 100%)` : `polygon(0 0,100% 0,100% 100%,${px(f)} 100%,0 calc(100% - ${px(f)}))`;
    else if (!lite && u1 < 1) {
      const k = (1 - u1) * 100;
      boardClip = mirror ? `inset(0 ${k.toFixed(2)}% 0 0)` : `inset(0 0 0 ${k.toFixed(2)}%)`;
      boardMove = `translateX(${px((1 - u1) * SLIDE_PX * (mirror ? -1 : 1))})`;
    }
    put(board, "clipPath", boardClip);
    put(board, "transform", boardMove);
    put(flap, "transform", f > 0.3 ? `scale(${(f / Math.max(1, geo.F)).toFixed(4)})` : "");
    const u2 = inOutCubic(seg(pb, 0.12, 0.85));
    if (hasImg) {
      if (lite) put(pic, "opacity", u2 >= 1 ? "" : u2.toFixed(3));
      else put(pic, "clipPath", u2 >= 1 ? "" : `circle(${(u2 * 145).toFixed(2)}% at ${at})`);
      const pw = geo.pw, ph = geo.ph;
      let tr = "";
      if (x > 0) {
        const s = 1 + ZOOM_X * x, ox = pw / 2, oy = ph;
        tr = `translate(${px(ox * (1 - s))},${px(oy * (1 - s) + LAG_X * x * ph)}) scale(${s.toFixed(4)})`;
      } else if (u2 < 1) {
        const s = 1 + 0.1 * (1 - u2), ox = tl ? 0 : pw;
        tr = `translate(${px(ox * (1 - s))},0px) scale(${s.toFixed(4)})`;
      }
      put(img, "transform", tr);
    } else if (rings) {
      if (lite) put(rings, "opacity", u2 >= 1 ? "" : u2.toFixed(3));
      ringEls.forEach(({ ring, disc }, i) => {
        if (!lite) {
          const ui = inOutCubic(seg(pb, 0.12 + i * 0.06, 0.8 + i * 0.06));
          put(ring, "clipPath", ui >= 1 ? "" : `circle(${(ui * 145).toFixed(2)}% at ${at})`);
        }
        put(disc, "transform", x > 0 ? `scale(${(1 + SPREAD[i] * x).toFixed(4)})` : "");
      });
      const pop = lite ? 1 : outBack(seg(pb, 0.3, 0.75));
      const drift = x * 0.1 * Math.min(bw, bh);
      let dt = "";
      if (x > 0) dt = `translate(${px(tl ? drift : -drift)},${px(drift)})`;
      if (Math.abs(pop - 1) > 5e-4) dt += `${dt ? " " : ""}scale(${Math.max(0, pop).toFixed(4)})`;
      put(dot, "transform", dt);
    }
    const a = outCubic(seg(pb, 0.82, 0.96)), b = outCubic(seg(pb, 0.86, 1));
    put(fh, "transform", a >= 1 ? "" : `scaleX(${a.toFixed(4)})`);
    put(fv, "transform", b >= 1 ? "" : `scaleY(${b.toFixed(4)})`);
  }
  let decided = false, entryOn = false, replayT0 = 0, replayY = 0;
  const startY = window.scrollY;
  function progress() {
    const vh = window.innerHeight, top = chapter.getBoundingClientRect().top, y = window.scrollY;
    const maxY = Math.max(0, document.documentElement.scrollHeight - vh);
    const topAtMax = top - (maxY - y);
    const H = geo.H || chapter.offsetHeight;
    const doneTop = Math.max(0, Math.min(vh - H - BOARD_PAD * vh, REST * vh));
    const restTop = clamp(top + y, 0, doneTop);
    const span = Math.max(1, restTop + H - LEAVE * vh);
    let x = clamp((restTop - top - 1) / span, 0, 1);
    if (x < NEAR) x = 0;
    let p = null;
    if (replayT0) {
      const t = (performance.now() - replayT0) / (REPLAY_MS * speed);
      if (t >= 1) replayT0 = 0;
      else p = { text: geo.text.map((_, i) => seg(t, 0.09 + i * 0.054, 0.46 + i * 0.054)), board: t };
    } else if (entryOn) {
      const part = (off, sp) => {
        const start = vh - off, end = Math.max(vh - off - sp, restTop, topAtMax);
        if (start - end < 1) return 1;
        const v = clamp((start - top) / (start - end), 0, 1);
        return v > 1 - NEAR ? 1 : v;
      };
      p = { text: geo.text.map((t) => part(t.off, TEXT_SPAN * vh)), board: part(geo.board.off, geo.board.h + BOARD_SPAN * vh) };
      if (p.board >= 1 && p.text.every((v) => v >= 1)) p = null;
    }
    return { p, x };
  }
  let queued = false;
  function update() {
    if (still || !scope.alive) return;
    const { p, x } = progress();
    paint(p, x);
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
    layout();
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
      if (!decided && Math.abs(y - startY) > 0.5) decide();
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
      else {
        placeBoard();
        measure();
      }
    });
    watch.observe(chapter);
    watch.observe(board);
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
    const doneTop = Math.max(0, Math.min(vh - H - BOARD_PAD * vh, REST * vh));
    return clamp(docTop - clamp(docTop, 0, doneTop), 0, maxScroll());
  }
  function locate(idv) {
    const key = String(idv);
    const act = PREVIEW_POINTS[key] ? PREVIEW_POINTS[key][0] : key;
    if (!SPANS.some((s) => s[0] === act)) return null;
    replayT0 = 0;
    return posFor();
  }
  function reveal() {
    replayT0 = 0;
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
