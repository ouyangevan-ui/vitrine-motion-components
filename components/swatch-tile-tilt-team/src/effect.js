const ACT_FOCUS = { head: 0.5, grid: 0.5, foot: 0.5 };
const PREVIEW_POINTS = { grid: ["grid", 0.6], "card-hover": ["grid", 0.6], opening: ["grid", 0.3] };
const SPANS = [["head", 0, 0.32], ["grid", 0.32, 1.02], ["foot", 1.02, 1.22]];
function timeline() {
  return SPANS.map(([id, start, end]) => ({ id, start, end }));
}
const DEFAULT_PEOPLE = 4;
const MAX_PEOPLE = 8;
const STEP = 80, STEP_NARROW = 70, MAX_STAGGER = 560;
const OPEN_MS = 620, CARD_PX = 18, INI_AT = 120, INI_MS = 520, MARK_AT = 160, MARK_MS = 560, PHOTO_MS = 800;
const TEXT_AT = 220, TEXT_MS = 380, TEXT_STEP = 60, TEXT_PX = 10, LINE_GAP = 100, LINE_MS = 460, LITE_MS = 600, REDRAW_MS = 360;
const OPENING_AT = 400;
const JUMP = 0.3, POLL = 150, STALL = 100, VISIBLE = 0.2, FONT_WAIT = 400;
const OPEN_EASE = "cubic-bezier(.2,.7,.2,1)", POP_EASE = "cubic-bezier(.3,1.35,.5,1)", LINE_EASE = "cubic-bezier(.45,0,.2,1)";
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const filled = (value) => String(value ?? "").trim().length > 0;
const num = (value, fallback) => value === "" || value === null || value === void 0 || !Number.isFinite(Number(value)) ? fallback : Number(value);
const DEF = {
  paper: "#f5f1e8",
  ink: "#1a1c23",
  muted: "#555866",
  line: "#d9d3c6",
  line2: "#a5a39b",
  accent: "#2a45c4",
  sw0: "#2a45c4",
  sw1: "#ec6a4b",
  sw2: "#f0b43c",
  sw3: "#86b39b",
  sw4: "#b6a2ec",
  on0: "#f5f1e8",
  on1: "#1a1c23",
  on2: "#1a1c23",
  on3: "#1a1c23",
  on4: "#1a1c23",
  base: "#f7f4ee",
  text: "#1a1c21",
  subtle: "#5d616b",
  rule: "#dcd8d0",
  highlight: "#b4532a",
  surface: "#ffffff"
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
const hexOf = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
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
const rotHue = (rgb, deg) => {
  const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return rgb.slice();
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = ((h / 6 + deg / 360) % 1 + 1) % 1;
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t) => {
    t = (t + 1) % 1;
    return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
  };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => Math.round(v * 255));
};
const family = (a, light, dark) => {
  const b = rotHue(a, 32);
  return [a, mixRgb(a, light, 0.45), mixRgb(a, dark, 0.55), b, mixRgb(b, light, 0.45)];
};
function colourPlan(style = {}, palette = "brand") {
  const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
  const isDefault = (key) => hexOf(get(key)) === DEF[key];
  const theme = palette === "theme";
  let bg, tx, mu, ln, l2, ac, sw;
  if (theme) {
    bg = get("base");
    tx = lift(best(bg, [get("text"), get("ink")]), bg, 7);
    const sub = get("subtle");
    mu = contrast(sub, bg) >= 4.5 && sameSide(sub, bg, tx) && contrast(sub, bg) < contrast(tx, bg) ? sub : lift(mixRgb(tx, bg, 0.68), bg, 4.5);
    const rule2 = get("rule");
    ln = contrast(rule2, bg) >= 1.05 && contrast(rule2, bg) <= 2.4 && sameSide(rule2, bg, tx) ? rule2 : mixRgb(tx, bg, 0.14);
    l2 = mixRgb(tx, bg, 0.36);
    ac = get("highlight");
    const fam = family(ac, get("surface"), tx);
    sw = [0, 1, 2, 3, 4].map((k) => isDefault(`sw${k}`) ? fam[k] : get(`sw${k}`));
  } else {
    bg = get("paper");
    const ink = get("ink");
    tx = contrast(ink, bg) >= 7 ? ink : lift(best(bg, [ink, get("text"), get("base")]), bg, 7);
    const m0 = get("muted");
    mu = contrast(m0, bg) >= 4.5 && sameSide(m0, bg, tx) ? m0 : lift(mixRgb(tx, bg, 0.68), bg, 4.5);
    const l0 = get("line");
    ln = contrast(l0, bg) >= 1.05 && contrast(l0, bg) <= 2.4 && sameSide(l0, bg, tx) ? l0 : mixRgb(tx, bg, 0.14);
    const l20 = get("line2");
    l2 = contrast(l20, bg) >= 1.6 && sameSide(l20, bg, tx) ? l20 : mixRgb(tx, bg, 0.36);
    ac = get("accent");
    sw = [0, 1, 2, 3, 4].map((k) => get(`sw${k}`));
  }
  if (new Set(sw.map(hexOf)).size === 1) {
    let c = sw[0];
    if (contrast(c, bg) < 1.3) c = lift(c, bg, 1.3);
    sw = family(c, WHITE, BLACK);
  }
  if (contrast(l2, bg) < 1.6) l2 = lift(l2, bg, 1.6);
  const bd = [];
  sw = sw.map((c) => {
    let out = c;
    if (contrast(out, bg) < 1.1) out = lift(out, bg, 1.3);
    bd.push(contrast(out, bg) < 1.3 ? hexOf(l2) : "transparent");
    return out;
  });
  const label = lift(ac, bg, 4.5), rule = lift(ac, bg, 3);
  const ht = lift(best(tx, [bg, get(theme ? "surface" : "paper")]), tx, 4.5);
  const on = sw.map((c, k) => {
    const own = get(`on${k}`);
    return !theme && contrast(own, c) >= 3 ? own : lift(best(c, [tx, bg]), c, 3);
  });
  const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) >= 90;
  const mk = sw.map((c, k) => {
    const m = sw[(k + 2) % 5];
    return contrast(m, c) >= 1.25 || far(m, c) ? m : mixRgb(on[k], c, 0.35);
  });
  return {
    bg: hexOf(bg),
    tx: hexOf(tx),
    mu: hexOf(mu),
    ln: hexOf(ln),
    l2: hexOf(l2),
    ac: hexOf(label),
    al: hexOf(rule),
    ht: hexOf(ht),
    sw: sw.map(hexOf),
    on: on.map(hexOf),
    mk: mk.map(hexOf),
    bd
  };
}
const DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Songti SC", "SimSun", serif))';
const BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
const MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
const hover = (sel, body, pre = "") => `${pre}.card.hov ${sel},${pre}.card:focus-within ${sel}{${body}}
@media (hover:hover) and (pointer:fine){${pre}.card:hover ${sel}{${body}}}`;
const MARKS = [
  '<path d="M100 0V100A100 100 0 0 1 0 0Z" fill="currentColor"/>',
  '<path d="M0 74A50 50 0 0 1 100 74Z" fill="currentColor"/>',
  '<circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="20"/>',
  '<path d="M14 32H60M40 68H86" fill="none" stroke="currentColor" stroke-width="19" stroke-linecap="round"/>'
];
const css = `
.chapter{position:relative;box-sizing:border-box;inline-size:100%;padding:var(--k-pad,128px) var(--k-m,96px);overflow-x:clip;
  background:var(--k-bg);color:var(--k-tx);font-family:${BODY};
  border:0 solid var(--paper);border-right-color:var(--ink);border-bottom-color:var(--muted);border-left-color:var(--line)}
.chapter *{box-sizing:border-box}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--line2);border-right-color:var(--accent);border-bottom-color:var(--sw0);border-left-color:var(--sw1)}
.head{display:flex;justify-content:space-between;align-items:flex-end;column-gap:40px;
  border:0 solid var(--sw2);border-right-color:var(--sw3);border-bottom-color:var(--sw4);border-left-color:var(--on0)}
.hl{flex:0 1 52%;min-inline-size:0;border:0 solid var(--on1);border-right-color:var(--on2);border-bottom-color:var(--on3);border-left-color:var(--on4)}
.eyebrow{margin:0 0 12px;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ac);overflow-wrap:anywhere}
.heading{margin:0;font-family:${DISPLAY};font-weight:400;font-size:var(--k-hs,54px);line-height:1.06;letter-spacing:-.01em;color:var(--k-tx);
  text-wrap:balance;overflow-wrap:anywhere;border:0 solid var(--highlight);border-right-color:var(--surface)}
.intro{flex:0 1 min(400px,34%);min-inline-size:0;margin:0;font:400 16px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.grid{list-style:none;margin:var(--k-hg,64px) 0 0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;
  column-gap:var(--k-cg,32px);row-gap:var(--k-rg,56px);
  border:0 solid var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle);border-left-color:var(--rule)}
.card{--tilt:-2deg;position:relative;flex:0 0 var(--cw,276px);min-inline-size:0;display:flex;flex-direction:column}
.card.even{--tilt:2deg}
.notilt .card,.lite .card{--tilt:0deg}
.tile{position:relative;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.sw{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:var(--k-r,18px);background:var(--sw);
  box-shadow:inset 0 0 0 1px var(--bd,transparent);container-type:inline-size;isolation:isolate}
.sw .pic{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;z-index:1;isolation:isolate}
.pic img,.pic video{display:block;inline-size:100%;block-size:100%;transition:transform .6s cubic-bezier(.2,.7,.2,1)}
.pic.empty img{object-fit:fill}
.tone{position:absolute;inset:0;background:var(--sw);mix-blend-mode:color;opacity:.85;pointer-events:none;transition:opacity .36s ease}
.ini{position:absolute;left:7cqi;bottom:7cqi;z-index:2;pointer-events:none;font-family:${DISPLAY};font-weight:400;font-size:36cqi;line-height:1;
  letter-spacing:-.02em;text-transform:uppercase;color:var(--on);white-space:nowrap}
.inii{display:block}
.mkw{position:absolute;z-index:2;inline-size:42cqi;block-size:42cqi;pointer-events:none;color:var(--mk);transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.mk{display:block;inline-size:100%;block-size:100%;overflow:visible}
.m0{top:0;right:0}
.m1{top:3cqi;right:-7cqi}
.m2{top:-8cqi;right:-8cqi}
.m3{top:5cqi;right:-5cqi}
.txt{min-inline-size:0;padding-top:18px}
.txt>*{margin:0}
.name{font-family:${DISPLAY};font-weight:400;font-size:22px;line-height:1.2;color:var(--k-tx);overflow-wrap:anywhere}
.uline{display:block;block-size:1.5px;inline-size:var(--uw,60px);max-inline-size:100%;margin-top:6px;background:var(--k-al);transform-origin:0 50%}
.role{margin-top:10px!important;font:500 11.5px/1.45 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.bio{margin-top:10px!important;font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.lkw{margin-top:14px!important;max-inline-size:100%}
.plink{display:inline-flex;align-items:baseline;gap:5px;max-inline-size:100%;padding-bottom:2px;font:500 14px/1.4 ${BODY};color:var(--k-tx);text-decoration:none;
  border-bottom:1px solid var(--k-l2);overflow-wrap:anywhere;transition:border-color .16s}
.plink .arr{display:inline-block;flex:none;transition:transform .16s}
a.plink:hover,a.plink:focus-visible{border-bottom-color:var(--k-al)}
a.plink:hover .arr,a.plink:focus-visible .arr{transform:translate(2px,-2px)}
a:focus-visible{outline:2px solid var(--k-tx);outline-offset:3px;border-radius:2px}
${hover(".tile", "transform:translateY(-6px) rotate(var(--tilt))")}
${hover(".mkw", "transform:rotate(90deg)")}
${hover(".mkw.m2", "transform:translate(6cqi,-6cqi)")}
${hover(".tone", "opacity:0")}
${hover(".pic:not(.empty) img", "transform:scale(1.04)", ".natural ")}
.still .tile,.still .mkw,.still .pic img{transition:none!important;transform:none!important}
.still .tone{transition:none}
.still a.plink .arr{transform:none!important}
.foot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:20px 32px;margin-top:var(--k-hg,64px)}
.footnote{flex:1 1 280px;min-inline-size:0;margin:0;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.ctaw{flex:none;max-inline-size:100%;margin:0 0 0 auto}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:46px;max-inline-size:100%;padding:8px 24px;
  border:1.5px solid var(--k-tx);border-radius:var(--k-rb,18px);color:var(--k-tx);background:transparent;font:500 15px/1.25 ${BODY};
  text-decoration:none;text-align:center;overflow-wrap:anywhere;transition:background-color .16s,color .16s}
a.cta:hover{background:var(--k-tx);color:var(--k-ht)}
.still a.cta{transition:none}
.duo .card{flex-direction:row;align-items:flex-end;column-gap:28px}
.duo .tile{flex:0 0 42%}
.duo .txt{flex:1 1 0;padding-top:0}
.narrow .head{display:block}
.narrow .hl{max-inline-size:none}
.narrow .intro{margin-top:14px;font-size:15px}
.narrow .grid{flex-direction:column;flex-wrap:nowrap;row-gap:var(--k-rg,28px)}
.narrow .card{flex:none;inline-size:100%;flex-direction:row;align-items:flex-start;column-gap:16px}
.narrow .tile{flex:0 0 104px}
.narrow .txt{flex:1 1 0;padding-top:0}
.narrow .name{font-size:19px}
.narrow .bio{font-size:14px}
.narrow .foot{flex-direction:column;align-items:stretch}
.narrow .footnote{flex:none}
.narrow .ctaw{margin:0}
.narrow .cta{display:flex;inline-size:100%}
.pre .card{transform:translateY(${CARD_PX}px)}
.pre .sw{clip-path:inset(100% 0 0 0)}
.pre .txt>:not(.uline){opacity:0;transform:translateY(${TEXT_PX}px)}
.pre .uline{transform:scaleX(0)}
.pre .mk{transform:rotate(-90deg) scale(.6)}
.lite.pre .card,.lite.pre .txt>:not(.uline),.lite.pre .uline,.lite.pre .mk{opacity:1;transform:none}
.lite.pre .sw{clip-path:none}
.lite.pre .grid{opacity:0;transform:translateY(24px)}
`;
const segmenter = typeof Intl === "object" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
const graphemes = (s) => segmenter ? [...segmenter.segment(s)].map((x) => x.segment) : Array.from(s);
const CJK = /[぀-ヿ㐀-鿿豈-﫿가-힯]/;
const TITLES = /^(dr|mr|mrs|ms|mx|prof|sir|dame)\.?$/i;
function initialsOf(name) {
  const s = String(name ?? "").trim();
  if (!s) return "";
  const first = graphemes(s)[0];
  if (CJK.test(first)) return first;
  let words = s.split(/\s+/).filter(Boolean);
  if (words.length > 1) words = words.filter((w, i) => !(i < words.length - 1 && TITLES.test(w)));
  return words.slice(0, 2).map((w) => graphemes(w)[0]).join("");
}
const ratioOf = (entry) => {
  const w = Number(entry?.assetWidth), h = Number(entry?.assetHeight);
  return entry?.geometryMode === "asset" && w > 0 && h > 0 ? clamp(w / h, 0.5, 3.2) : null;
};
const played = /* @__PURE__ */ new WeakSet();
const keyOf = (host) => host.parentNode || host;
function forgetPlayed(host) {
  played.delete(host);
  if (host.parentNode) played.delete(host.parentNode);
}
function setup(ctx) {
  const { host, root, config, scope, make } = ctx;
  const motion = ctx.motion || {};
  const quality = ctx.quality || null;
  const still = Boolean(ctx.reduced) || quality === "static";
  const lite = !still && quality === "simplified";
  const palette = motion.palette === "theme" ? "theme" : "brand";
  const density = clamp(num(motion.density, 1), 0.6, 1.4);
  const radius = clamp(num(motion.radius, 18), 0, 40);
  const unified = motion.tone === "unified";
  const marks = motion.marks !== false;
  const tilt = motion.tilt !== false;
  const people = (Array.isArray(config.people) ? config.people : []).slice(0, MAX_PEOPLE).map((p, k) => ({ p: p && typeof p === "object" ? p : {}, k }));
  const plan = colourPlan(config.style, palette);
  const chapter = make("section", "chapter");
  chapter.dataset.palette = palette;
  for (const key of ["bg", "tx", "mu", "ln", "l2", "ac", "al", "ht"]) chapter.style.setProperty(`--k-${key}`, plan[key]);
  chapter.classList.toggle("still", still);
  chapter.classList.toggle("lite", lite);
  chapter.classList.toggle("notilt", !tilt);
  chapter.classList.toggle(unified ? "unified" : "natural", true);
  const widthNow = () => chapter.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
  root.append(chapter);
  const wrap = make("div", "wrap");
  chapter.append(wrap);
  const head = make("div", "head");
  head.dataset.actBlock = "head";
  const hl = make("div", "hl");
  if (filled(config.eyebrow)) hl.append(ctx.text("p", "eyebrow", "eyebrow"));
  hl.append(ctx.text("h2", "heading", "heading"));
  head.append(hl);
  if (filled(config.intro)) head.append(ctx.text("p", "intro", "intro"));
  wrap.append(head);
  const grid = make("ul", "grid");
  grid.dataset.actBlock = "grid";
  grid.setAttribute("role", "list");
  wrap.append(grid);
  const cards = people.map(({ p, k }, i) => {
    const at = `people.${k}`;
    const li = make("li", i % 2 ? "card even" : "card");
    li.style.setProperty("--sw", plan.sw[k % 5]);
    li.style.setProperty("--on", plan.on[k % 5]);
    li.style.setProperty("--mk", plan.mk[k % 5]);
    li.style.setProperty("--bd", plan.bd[k % 5]);
    const tile = make("div", "tile"), sw = make("div", "sw");
    tile.append(sw);
    const media = p.photo;
    const hasImg = Boolean(media && (typeof media.src === "string" && media.src.trim() || typeof Blob === "function" && media.file instanceof Blob));
    const pic = ctx.slot(`${at}.photo`, { className: "pic" });
    const img = pic.querySelector("img,video");
    if (!hasImg) {
      pic.classList.add("empty");
      if (img && img.localName === "img") {
        img.src = BLANK;
        img.alt = "";
      }
    } else if (img && img.localName === "img" && !filled(media.alt)) img.alt = String(p.name ?? "").trim() || "Photo";
    sw.append(pic);
    let tone = null, inii = null, mk = null;
    if (hasImg && unified) {
      tone = make("i", "tone");
      tone.setAttribute("aria-hidden", "true");
      pic.append(tone);
    }
    if (!hasImg) {
      const ini = make("span", "ini");
      ini.setAttribute("aria-hidden", "true");
      inii = make("span", "inii", initialsOf(p.name));
      ini.append(inii);
      sw.append(ini);
      if (marks) {
        const mkw = make("span", `mkw m${k % 4}`);
        mkw.setAttribute("aria-hidden", "true");
        mkw.innerHTML = `<svg class="mk" viewBox="0 0 100 100" focusable="false">${MARKS[k % 4]}</svg>`;
        mk = mkw.firstChild;
        sw.append(mkw);
      }
    }
    const txt = make("div", "txt");
    const h3 = make("h3", "name");
    const nm = ctx.text("span", "nm", `${at}.name`);
    h3.append(nm);
    const uline = make("i", "uline");
    uline.setAttribute("aria-hidden", "true");
    txt.append(h3, uline);
    const rise = [h3];
    if (filled(p.role)) {
      const el = ctx.text("p", "role", `${at}.role`);
      txt.append(el);
      rise.push(el);
    }
    if (filled(p.bio)) {
      const el = ctx.text("p", "bio", `${at}.bio`);
      txt.append(el);
      rise.push(el);
    }
    if (filled(p.link?.text)) {
      const href = ctx.href(`${at}.link.link`);
      const lkw = make("p", "lkw");
      const a = make(href ? "a" : "span", "plink");
      if (href) a.setAttribute("href", href);
      const arr = make("span", "arr", "↗");
      arr.setAttribute("aria-hidden", "true");
      a.append(ctx.text("span", "lt", `${at}.link.text`), arr);
      lkw.append(a);
      txt.append(lkw);
      rise.push(lkw);
    }
    li.append(tile, txt);
    grid.append(li);
    return { li, k, i, sw, pic, img: hasImg ? img : null, tone, inii, mk, txt, nm, uline, rise, ratio: hasImg ? ratioOf(media) : null };
  });
  let foot = null;
  const ctaOn = filled(config.cta?.text);
  if (filled(config.footnote) || ctaOn) {
    foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    if (filled(config.footnote)) foot.append(ctx.text("p", "footnote", "footnote"));
    if (ctaOn) {
      const href = ctx.href("cta.link");
      const ctaw = make("p", "ctaw");
      const a = make(href ? "a" : "span", "cta");
      if (href) a.setAttribute("href", href);
      const arr = make("span", "arr", "→");
      arr.setAttribute("aria-hidden", "true");
      a.append(ctx.text("span", "", "cta.text"), arr);
      ctaw.append(a);
      foot.append(ctaw);
    }
    wrap.append(foot);
  } else if (cards.length) cards[cards.length - 1].txt.dataset.actBlock = "foot";
  const footBlock = foot || (cards.length ? cards[cards.length - 1].txt : head);
  const range = document.createRange();
  let tileR = radius, narrowNow = false;
  function measure() {
    for (const c of cards) {
      const node = c.nm.firstChild;
      let w = 0;
      if (node && node.textContent.trim()) {
        range.selectNodeContents(c.nm);
        const rect = range.getClientRects()[0];
        w = rect ? rect.width : 0;
      }
      c.uline.style.setProperty("--uw", `${Math.round(Math.min(w, c.txt.clientWidth || w) * 10) / 10}px`);
      if (c.ratio) {
        const bw = c.sw.clientWidth, bh = c.sw.clientHeight;
        if (!bw || !bh) continue;
        const m = clamp(bw * 0.08, 6, 24), aw = Math.max(1, bw - 2 * m), ah = Math.max(1, bh - 2 * m);
        let w2, h2;
        if (aw / ah > c.ratio) {
          h2 = ah;
          w2 = ah * c.ratio;
        } else {
          w2 = aw;
          h2 = aw / c.ratio;
        }
        Object.assign(c.pic.style, {
          left: `${(bw - w2) / 2}px`,
          top: `${(bh - h2) / 2}px`,
          width: `${w2}px`,
          height: `${h2}px`,
          borderRadius: `${Math.max(0, tileR * 0.5)}px`,
          overflow: "hidden"
        });
      }
    }
  }
  function layout() {
    const W = widthNow(), narrow = W < 720, n = cards.length;
    narrowNow = narrow;
    const m = narrow ? 20 : clamp(0.06 * W, 20, 96);
    const cw = Math.min(1200, W - 2 * m);
    const set = (k, v) => chapter.style.setProperty(k, v);
    set("--k-m", `${Math.round(m * 10) / 10}px`);
    set("--k-pad", `${Math.round(clamp(0.09 * W, 72, 128) * density)}px`);
    set("--k-hs", `${narrow ? 30 : Math.round(clamp(0.036 * W, 34, 54) * 10) / 10}px`);
    set("--k-hg", `${Math.round((narrow ? 40 : 64) * density)}px`);
    set("--k-cg", `${Math.round(32 * density)}px`);
    set("--k-rg", `${Math.round((narrow ? 28 : 56) * density)}px`);
    set("--k-rb", `${radius}px`);
    const gap = Math.round(32 * density);
    let cardW, duo = false, tileW;
    if (narrow) {
      cardW = cw;
      tileW = 104;
    } else {
      const most = cw >= 1e3 ? 4 : 3;
      if (n === 2 && (cw - gap) / 2 >= 420) {
        duo = true;
        cardW = (cw - gap) / 2;
        tileW = cardW * 0.42;
      } else {
        const rows = Math.max(1, Math.ceil(n / most)), cols = Math.max(1, Math.ceil(n / rows));
        cardW = (cw - (cols - 1) * gap) / cols;
        tileW = cardW;
      }
    }
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("duo", duo);
    grid.style.setProperty("--cw", `${Math.floor(cardW * 10) / 10 - 0.1}px`);
    tileR = Math.round(radius * clamp(tileW / 280, 0.55, 1) * 10) / 10;
    set("--k-r", `${tileR}px`);
    measure();
  }
  let state = still || played.has(keyOf(host)) ? "done" : "wait";
  if (state === "wait") chapter.classList.add("pre");
  const anims = /* @__PURE__ */ new Set();
  let raf = 0, lastFrame = 0, frozenY = 0;
  const tick = () => {
    lastFrame = performance.now();
    raf = state === "run" ? requestAnimationFrame(tick) : 0;
  };
  scope.add(() => {
    if (raf) cancelAnimationFrame(raf);
    for (const a of anims) a.cancel();
    anims.clear();
  });
  const run = (el, frames, ms, at, easing) => {
    if (!el) return null;
    const a = el.animate(frames, { duration: ms, delay: at, easing, fill: "backwards" });
    anims.add(a);
    a.onfinish = () => {
      anims.delete(a);
      if (!anims.size && state === "run") done();
    };
    return a;
  };
  function start() {
    chapter.classList.remove("pre");
    if (lite) {
      run(grid, [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], LITE_MS, 0, OPEN_EASE);
      return;
    }
    const step = narrowNow ? STEP_NARROW : STEP;
    for (const c of cards) {
      const t0 = Math.min(c.i * step, MAX_STAGGER);
      run(c.li, [{ transform: `translateY(${CARD_PX}px)` }, { transform: "none" }], OPEN_MS, t0, OPEN_EASE);
      run(c.sw, [{ clipPath: `inset(100% 0 0 0 round ${tileR}px)` }, { clipPath: `inset(0 0 0 0 round ${tileR}px)` }], OPEN_MS, t0, OPEN_EASE);
      if (c.inii) run(c.inii, [{ transform: `translateY(${Math.round(c.sw.clientHeight * 0.4)}px)` }, { transform: "none" }], INI_MS, t0 + INI_AT, OPEN_EASE);
      if (c.mk) run(c.mk, [{ transform: "rotate(-90deg) scale(.6)" }, { transform: "none" }], MARK_MS, t0 + MARK_AT, POP_EASE);
      if (c.img) run(c.img, [{ transform: "scale(1.08)" }, { transform: "none" }], PHOTO_MS, t0, OPEN_EASE);
      c.rise.forEach((el, j) => run(el, [{ opacity: 0, transform: `translateY(${TEXT_PX}px)` }, { opacity: 1, transform: "none" }], TEXT_MS, t0 + TEXT_AT + j * TEXT_STEP, OPEN_EASE));
      run(c.uline, [{ transform: "scaleX(0)" }, { transform: "none" }], LINE_MS, t0 + TEXT_AT + TEXT_MS + LINE_GAP, LINE_EASE);
    }
  }
  function play() {
    if (state !== "wait") return;
    state = "run";
    start();
    if (!anims.size) {
      done();
      return;
    }
    tick();
  }
  function done() {
    state = "done";
    played.add(keyOf(host));
    chapter.classList.remove("pre");
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    if (deferred) relayout(true);
  }
  function finishAll() {
    for (const a of [...anims]) {
      try {
        a.finish();
      } catch {
        a.cancel();
      }
    }
    anims.clear();
    done();
  }
  function settle() {
    if (state === "run" || state === "frozen") finishAll();
    else if (state === "wait") done();
  }
  function freeze() {
    if (state === "run" || state === "frozen") {
      for (const a of [...anims]) a.cancel();
      anims.clear();
    }
    if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
    state = "frozen";
    start();
    for (const a of anims) {
      a.pause();
      a.currentTime = OPENING_AT;
    }
    if (!polling) {
      polling = true;
      scope.later(poll, POLL);
    }
  }
  const visibleEnough = () => {
    const r = grid.getBoundingClientRect(), vh = window.innerHeight;
    const seen = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    return r.height > 0 && seen >= VISIBLE * Math.min(r.height, vh);
  };
  let ready = false;
  function check(jump) {
    if (state === "done" || state === "frozen") return;
    if (jump) {
      settle();
      return;
    }
    if (state === "wait" && ready && visibleEnough()) play();
  }
  function redraw(c) {
    if (still || state !== "done" || c.redrawing) return;
    c.redrawing = c.uline.animate([
      { transform: "translateX(0) scaleX(1)", easing: "cubic-bezier(.5,0,.75,0)" },
      { transform: "translateX(100%) scaleX(0)", offset: 0.5 },
      { transform: "translateX(0) scaleX(0)", offset: 0.5, easing: "cubic-bezier(.2,.7,.2,1)" },
      { transform: "none" }
    ], { duration: REDRAW_MS });
    const end = () => {
      c.redrawing = null;
    };
    c.redrawing.onfinish = end;
    c.redrawing.oncancel = end;
  }
  const clearHover = () => {
    for (const c of cards) c.li.classList.remove("hov");
  };
  for (const c of cards) {
    scope.listen(c.li, "pointerenter", (e) => {
      if (e.pointerType === "mouse" || e.pointerType === "pen") redraw(c);
    });
    scope.listen(c.li, "pointerleave", () => c.li.classList.remove("hov"));
    scope.listen(c.li, "focusin", (e) => {
      if (!c.li.contains(e.relatedTarget)) redraw(c);
    });
  }
  scope.add(() => {
    for (const c of cards) c.redrawing?.cancel();
  });
  let lastW = -1, lastVh = -1, deferred = false;
  function relayout(force = false) {
    const y = window.scrollY, w = widthNow(), vh = window.innerHeight;
    if (!force && w === lastW && vh === lastVh) return;
    if (state === "run" && w === lastW && vh === lastVh) {
      deferred = true;
      return;
    }
    lastW = w;
    lastVh = vh;
    deferred = false;
    if (state === "run") finishAll();
    layout();
    if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
  }
  relayout(true);
  let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), driftAt = 0, polling = false;
  scope.listen(window, "scroll", () => {
    const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
    prevY = eventY = y;
    lastEventAt = performance.now();
    if (state === "frozen") {
      if (Math.abs(y - frozenY) > 4) finishAll();
      return;
    }
    check(jump);
  }, { passive: true });
  function poll() {
    polling = false;
    if (state === "done") return;
    const now = performance.now(), y = window.scrollY;
    if (state === "frozen") {
      if (Math.abs(y - frozenY) > 4 && now - lastEventAt > 200) finishAll();
    } else {
      const off = Math.abs(y - eventY) > 0.5;
      if (!off) driftAt = 0;
      else if (!driftAt) driftAt = now;
      if (off && now - driftAt >= 200 && now - lastEventAt > 200) {
        prevY = eventY = y;
        lastEventAt = now;
        driftAt = 0;
        settle();
      } else if (state === "run" && now - lastFrame > STALL) finishAll();
      else check(false);
    }
    if (state !== "done") {
      polling = true;
      scope.later(poll, POLL);
    }
  }
  if (state !== "done") {
    polling = true;
    scope.later(poll, POLL);
  }
  scope.listen(window, "resize", () => relayout());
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
    if (!scope.alive) return;
    relayout(true);
    ready = true;
    if (state === "wait") {
      const r = grid.getBoundingClientRect();
      if (r.bottom <= 0) done();
      else if (r.top < window.innerHeight) play();
    }
  });
  fontsReady.then(() => {
    if (scope.alive && ready) relayout(true);
  });
  const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
  const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  function posFor(key) {
    const vh = window.innerHeight, top = docTop(chapter), bottom = top + chapter.offsetHeight;
    let y;
    if (key === "head") y = top;
    else if (key === "foot") y = Math.max(top, docTop(footBlock) + footBlock.offsetHeight - vh + Math.min(0.16 * vh, 140));
    else y = Math.max(top, docTop(grid) - 0.12 * vh);
    if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
    return clamp(y, 0, maxScroll());
  }
  function locate(idv) {
    const key = String(idv);
    const act = PREVIEW_POINTS[key] ? PREVIEW_POINTS[key][0] : key;
    if (!SPANS.some((s) => s[0] === act)) return null;
    clearHover();
    if (key === "opening" && !still && !lite && cards.length) freeze();
    else settle();
    if (key === "card-hover" && cards.length) cards[0].li.classList.add("hov");
    const y = posFor(key);
    prevY = eventY = frozenY = y;
    lastEventAt = performance.now();
    return y;
  }
  function reveal(path) {
    const p = String(path ?? "");
    clearHover();
    settle();
    const vh = window.innerHeight, m = /^people\.(\d+)(\.|$)/.exec(p);
    let y = null;
    if (m) {
      const c = cards.find((item) => item.k === Number(m[1]));
      if (c) {
        c.li.classList.add("hov");
        y = clamp(docTop(c.li) + c.li.offsetHeight / 2 - vh / 2, 0, maxScroll());
      }
    } else if (/^(cta|footnote)(\.|$)/.test(p)) y = posFor("foot");
    else if (/^(eyebrow|heading|intro)$/.test(p)) y = posFor("head");
    if (y === null) y = posFor("grid");
    window.scrollTo({ top: y, behavior: "instant" });
    prevY = eventY = frozenY = window.scrollY;
    lastEventAt = performance.now();
  }
  return { reveal, refresh() {
    relayout(true);
  }, locate };
}
export {
  ACT_FOCUS,
  DEF,
  DEFAULT_PEOPLE,
  MAX_PEOPLE,
  PREVIEW_POINTS,
  colourPlan,
  contrast,
  css,
  forgetPlayed,
  initialsOf,
  setup,
  timeline
};
