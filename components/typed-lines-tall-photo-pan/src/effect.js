import { clamp, lerp, segment, outCubic, inOutSine, approach } from "./runtime/ease.js";
const LINES = 3;
const NARROW = 720;
const SHORT = 520;
const INTRO_AT = 0.5;
const INTRO_END = 1300;
const ZOOM = 0.06;
const ROWS_AT = 100, ROW_GAP = 110, ROW_SPREAD = 360, ROW_RISE = 760;
const CAPTION_IN = [520, 1150];
const IMAGE_WAIT = 1200;
const RISE_RUN = 0.85;
const LIFT = 0.12;
let SEQ = 0;
const DIM = 0.25, DIM_CAP = 0.8;
const TYPE_AT = [[0.05, 0.35], [0.38, 0.66], [0.69, 0.95]];
const ERASE_AT = [[0, 0.33], [0.33, 0.66], [0.66, 1]];
const PAN_TYPE = 0.7;
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const viewH = () => document.documentElement.clientHeight || window.innerHeight;
const px = (n) => `${n.toFixed(1)}px`;
const fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
function timeline(motion = {}) {
  const type = clamp(num(motion.type, 2.6), 1.6, 4);
  const erase = clamp(num(motion.erase, 1.2), 0, 2);
  const lengths = [["enter", 1], ["rise", 0.9], ["type", type], ["erase", erase], ["leave", 1]];
  let at = 0;
  return lengths.map(([id, length]) => {
    const act = { id, start: at, end: at + length };
    at += length;
    return act;
  });
}
const ACT_FOCUS = { enter: 0.95, rise: 0.9, type: 0.97, erase: 0.2, leave: 0.05 };
const PREVIEWS = [
  { id: "hero", act: "enter", at: 0.95, label: "" },
  { id: "typed", act: "type", at: 0.97, label: "" },
  { id: "erasing", act: "erase", at: 0.2, label: "" }
];
const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
const GROUND = "var(--ground,#0f0f0e)", INK = "var(--ink,#f1f0ec)", VEIL = "var(--veil,#000000)";
const fade = (pct) => `color-mix(in srgb,${GROUND} ${pct}%,transparent)`;
const css = `
:host{--fd:${SANS};--fb:${SANS}}
.track{position:relative;block-size:calc(var(--span,5.7)*100vh);block-size:calc(var(--span,5.7)*100svh);background:${GROUND}}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;isolation:isolate;background:${GROUND};color:${INK}}
.layer{position:absolute;inset:0}

.hero{will-change:transform}
.hero>.slot{position:absolute;inset:0;inline-size:100%;block-size:100%;transform-origin:50% 55%;will-change:transform}
.veil{position:absolute;inset:0;background:${VEIL};pointer-events:none}
.scrim{position:absolute;inset-inline:0;inset-block-start:0;block-size:58%;pointer-events:none;background:linear-gradient(to bottom,${fade(90)},${fade(52)} 30%,${fade(0)})}
.claim{position:absolute;inset-inline-start:var(--cx,58px);inset-block-start:var(--ct,90px);inline-size:var(--cw,605px);min-block-size:1em;font-size:var(--tfs,49px);pointer-events:none}
.title{margin:0;font-family:var(--fd);font-weight:500;font-size:inherit;line-height:1.12;letter-spacing:-.02em;color:${INK};overflow-wrap:anywhere}
.tprobe{display:block}
.ln{display:block;white-space:nowrap;overflow:hidden;overflow:clip;padding-block:.06em .18em;margin-block:-.06em -.18em}
.lt{display:block}
.caption{position:absolute;inset-inline-start:var(--cx,58px);inset-block-end:var(--cb,72px);margin:0;max-inline-size:var(--cw,605px);font:400 12px/1.4 var(--fb);letter-spacing:.12em;text-transform:uppercase;color:color-mix(in srgb,${INK} 70%,transparent);pointer-events:none}

.tall{overflow:hidden;overflow:clip;background:${GROUND};will-change:transform}
.tall>.slot{position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:100%;block-size:var(--th,2160px);will-change:transform}
.fade{position:absolute;inset-inline:0;inset-block-end:0;block-size:24%;pointer-events:none;background:linear-gradient(to top,${fade(92)},${fade(40)} 45%,${fade(0)})}

.hush{position:absolute;inset-inline:-10%;inset-block:-1.6em;pointer-events:none;background:radial-gradient(closest-side,${fade(60)},${fade(30)} 52%,${fade(0)})}
.lines{position:relative}
.say{display:grid;place-items:center;pointer-events:none}
.say-a,.say-b{display:block}
.typebox{position:relative;inline-size:var(--tw,720px);max-inline-size:100%;min-block-size:1em;font-size:var(--lfs,17px)}
.line{margin:0;font-family:var(--fb);font-weight:400;font-size:inherit;line-height:1.7;text-align:center;color:${INK};overflow-wrap:anywhere}
.c.off{visibility:hidden}
.caret{position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:.55em;block-size:1em;background:${INK};pointer-events:none;will-change:transform;animation:tl-blink-a 900ms step-end infinite}
.caret.alt{animation-name:tl-blink-b}
.caret.is-off{visibility:hidden;animation-play-state:paused}
.is-lite .caret,.is-away .caret{animation:none}
@keyframes tl-blink-a{0%{opacity:1}50%{opacity:0}100%{opacity:0}}
@keyframes tl-blink-b{0%{opacity:1}50%{opacity:0}100%{opacity:0}}

.is-mono .slot>img,.is-mono .slot>video{filter:grayscale(1) contrast(1.05)}

.layer:has(>.slot.is-picked)>:is(.veil,.scrim,.fade),.s-block:has(>.slot.is-picked) :is(.veil,.scrim,.hush,.fade),.stage:has(.tall>.slot.is-picked) .hush{visibility:hidden!important}
.is-narrow .caption{font-size:11px}

.is-still .track{block-size:auto}
.is-still .stage{position:relative;block-size:auto;overflow:visible;isolation:auto}
.s-block{position:relative;overflow:hidden;overflow:clip;isolation:isolate;min-block-size:100vh;min-block-size:100svh}
.s-block>.slot{position:absolute;inset:0;inline-size:100%;block-size:100%}
.s-hero{display:flex;flex-direction:column;justify-content:space-between;gap:48px;padding:var(--ct,90px) var(--cx,58px) var(--cb,72px)}
.is-still .claim{position:relative;inset:auto;inline-size:auto;max-inline-size:var(--cw,605px);min-block-size:0}
.is-still .caption{position:relative;inset:auto}
.s-tall{display:grid;place-items:center;padding:48px var(--cx,24px)}
.is-still .say-a{position:relative;inline-size:100%;display:grid;justify-items:center}
`;
const graphemes = (text) => typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(text), (part) => part.segment) : Array.from(text);
const OPENER = /[([{<«‹“‘「『《〈（［｛【〔〖]$/u;
function piecesOf(text) {
  const parts = typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(void 0, { granularity: "word" }).segment(text), (part) => ({ t: part.segment, word: Boolean(part.isWordLike) })) : text.split(/(\s+)/).filter(Boolean).map((t) => ({ t, word: !/^\s+$/.test(t) }));
  const out = [];
  let cur = null, closed = true;
  for (const { t, word } of parts) {
    if (/^\s+$/u.test(t)) {
      if (cur) cur.t += t;
      else {
        cur = { t };
        out.push(cur);
      }
      closed = true;
    } else if (word) {
      if (cur && !closed && OPENER.test(cur.t)) cur.t += t;
      else {
        cur = { t };
        out.push(cur);
      }
      closed = false;
    } else if (cur && !closed) cur.t += t;
    else {
      cur = { t };
      out.push(cur);
      closed = false;
    }
  }
  return out.map((piece) => piece.t);
}
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, slot } = context;
  const glide = clamp(num(motion.glideMs, 80), 0, 200);
  const veil = clamp(num(motion.veil, 0.3), 0, 0.6);
  const mono = motion.mono !== false;
  const withCaret = motion.caret !== false;
  const acts = timeline(motion), act = Object.fromEntries(acts.map((a) => [a.id, a]));
  const str = (path) => String(readAt(config, path) ?? "");
  const has = (path) => Boolean(str(path).trim());
  const still = reduced || viewH() < SHORT;
  const fontOf = (value, role) => {
    const name = String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
    return name ? `"${name}", var(--site-font-${role}, ${SANS})` : `var(--site-font-${role}, ${SANS})`;
  };
  host.style.setProperty("--fd", fontOf(config.font?.display, "display"));
  host.style.setProperty("--fb", fontOf(config.font?.body, "body"));
  scope.add(() => {
    host.style.removeProperty("--fd");
    host.style.removeProperty("--fb");
    for (const key of ["mode", "act", "intro", "quality", "typed", "caret"]) delete host.dataset[key];
  });
  root.classList.toggle("is-mono", mono);
  const track = make("section", "track"), stage = make("div", "stage");
  const deco = (className) => {
    const el = make("div", className);
    el.setAttribute("aria-hidden", "true");
    return el;
  };
  const heroSlot = slot("hero.media"), tallSlot = slot("tall.media");
  const heroVeil = deco("veil"), tallVeil = deco("veil");
  heroVeil.style.opacity = String(veil);
  tallVeil.style.opacity = String(veil);
  const claim = make("div", "claim");
  claim.dataset.actBlock = "enter";
  const titleEl = has("title") ? text(motion.headingLevel === "h2" ? "h2" : "h1", "title", "title") : null;
  if (titleEl) claim.append(titleEl);
  const caption = has("caption") ? text("p", "caption", "caption") : null;
  const named = titleEl || caption;
  if (named) {
    named.id = `tltp-${++SEQ}`;
    track.setAttribute("aria-labelledby", named.id);
  }
  const sayA = make("div", "say-a"), sayB = make("div", "say-b"), typebox = make("div", "typebox");
  sayA.dataset.actBlock = "leave";
  sayB.dataset.actBlock = "erase";
  typebox.dataset.actBlock = "type";
  sayB.append(typebox);
  sayA.append(sayB);
  const lineCount = Math.min(LINES, Array.isArray(config.lines) ? config.lines.length : 0);
  const shownLines = Array.from({ length: lineCount }, (_, k) => k).filter((k) => has(`lines.${k}`));
  if (still) {
    root.classList.add("is-still");
    host.dataset.mode = "still";
    const heroBlock = make("div", "s-block s-hero"), tallBlock = make("div", "s-block s-tall");
    tallBlock.dataset.actBlock = "rise";
    heroBlock.append(heroSlot, heroVeil, deco("scrim"), claim);
    if (caption) heroBlock.append(caption);
    const lines = make("div", "lines");
    for (const k of shownLines) lines.append(text("p", "line", `lines.${k}`));
    typebox.append(lines);
    typebox.prepend(deco("hush"));
    tallBlock.append(tallSlot, tallVeil, deco("fade"), sayA);
    stage.append(heroBlock, tallBlock);
    track.append(stage);
    root.append(track);
    const place = () => {
      const W = root.clientWidth || 1, narrow2 = W < NARROW;
      root.classList.toggle("is-narrow", narrow2);
      const set = (name, value) => root.style.setProperty(name, px(value));
      set("--cx", Math.max(16, (narrow2 ? 0.06 : 0.04) * W));
      set("--ct", clamp(0.1 * viewH(), 48, 110));
      set("--cb", clamp(0.08 * viewH(), 36, 80));
      set("--cw", (narrow2 ? 0.9 : 0.42) * W);
      set("--tfs", narrow2 ? Math.min(0.07 * W, 30) : Math.min(0.034 * W, 50));
      set("--lfs", narrow2 ? 15 : Math.min(0.013 * W, 17));
      set("--tw", narrow2 ? W - 2 * Math.max(16, 0.06 * W) : Math.min(0.8 * W, 760));
    };
    place();
    let known2 = root.clientWidth;
    const sizes2 = new ResizeObserver(() => {
      if (root.clientWidth !== known2) {
        known2 = root.clientWidth;
        place();
      }
    });
    sizes2.observe(root);
    scope.observe(sizes2);
    if (!reduced) scope.listen(window, "resize", () => {
      if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
    });
    const absTop = (node) => node.getBoundingClientRect().top + window.scrollY;
    const floor = () => absTop(track) + track.offsetHeight - viewH();
    const topOf = (node) => Math.max(0, Math.min(absTop(node), floor()));
    const spots = { enter: heroBlock, hero: heroBlock, rise: tallBlock, type: tallBlock, typed: tallBlock, erase: tallBlock, erasing: tallBlock, leave: tallBlock };
    const blockFor = (path) => /^(?:lines\.\d+|tall\.media)$/.test(path) ? tallBlock : heroBlock;
    return {
      refresh() {
        known2 = root.clientWidth;
        place();
      },
      reveal(path) {
        window.scrollTo({ top: topOf(blockFor(String(path))), behavior: "instant" });
      },
      locate(id) {
        return spots[id] ? topOf(spots[id]) : null;
      },
      setQuality(quality) {
        if (quality !== "static" && host.reduced === true) host.reduced = null;
      }
    };
  }
  const hero = make("div", "layer hero"), tall = make("div", "layer tall"), say = make("div", "layer say");
  hero.append(heroSlot, heroVeil, deco("scrim"), claim);
  if (caption) hero.append(caption);
  tall.dataset.actBlock = "rise";
  tall.append(tallSlot, tallVeil, deco("fade"));
  if (shownLines.length) typebox.append(make("p", "sr-only", shownLines.map((k) => str(`lines.${k}`)).join(" ")));
  const hush = deco("hush");
  typebox.append(hush);
  const linesBox = make("div", "lines");
  linesBox.setAttribute("aria-hidden", "true");
  const rows = shownLines.map((k) => {
    const p = make("p", "line");
    p.dataset.field = `lines.${k}`;
    const chars = graphemes(str(`lines.${k}`)).map((glyph) => {
      const c = make("span", "c off", glyph);
      p.append(c);
      return c;
    });
    linesBox.append(p);
    return { k, p, chars, on: chars.map(() => false), from: 0, to: 0, boxes: [] };
  });
  typebox.append(linesBox);
  const caret = withCaret && rows.length ? make("i", "caret is-off") : null;
  if (caret) {
    caret.setAttribute("aria-hidden", "true");
    typebox.append(caret);
  }
  say.append(sayA);
  stage.append(hero, tall, say);
  track.append(stage);
  root.append(track);
  track.style.setProperty("--span", String(act.leave.start));
  host.dataset.quality = "full";
  const written = /* @__PURE__ */ new Map();
  const write = (node, prop, value) => {
    let store = written.get(node);
    if (!store) {
      store = {};
      written.set(node, store);
    }
    if (store[prop] === value) return;
    store[prop] = value;
    node.style[prop] = value;
  };
  let G = null, V = viewH(), narrow = false;
  let s = 0, target = 0, primed = false, visible = false, lite = false;
  let introState = "idle", introMs = 0, heroReady = false;
  let titleRows = [], caretKey = "", caretFlip = false;
  const pieces = titleEl ? piecesOf(str("title")) : [];
  const layoutTitle = () => {
    if (!titleEl) {
      titleRows = [];
      return;
    }
    const probe = make("span", "tprobe"), spans = pieces.map((piece) => make("span", "", piece));
    probe.append(...spans);
    titleEl.replaceChildren(probe);
    const groups = [];
    let top = null;
    const fs = parseFloat(getComputedStyle(claim).fontSize) || 40;
    spans.forEach((span, i) => {
      const box = span.getClientRects()[0];
      const y = box ? box.top : top ?? 0;
      if (top === null || y - top > fs * 0.5) {
        groups.push([]);
        top = y;
      }
      groups.at(-1).push(pieces[i]);
    });
    titleRows = groups.map((group) => {
      const ln = make("span", "ln"), lt = make("span", "lt", group.join(""));
      ln.append(lt);
      return { ln, lt };
    });
    titleEl.replaceChildren(...titleRows.map((row) => row.ln));
  };
  const measure = () => {
    const W = stage.clientWidth || root.clientWidth || 1, H = stage.clientHeight || viewH();
    V = viewH();
    narrow = root.clientWidth < NARROW;
    root.classList.toggle("is-narrow", narrow);
    host.dataset.mode = narrow ? "narrow" : "pinned";
    written.clear();
    const set = (name, value) => root.style.setProperty(name, px(value));
    const cx = Math.max(16, (narrow ? 0.06 : 0.04) * W);
    set("--cx", cx);
    set("--ct", 0.1 * H);
    set("--cb", Math.max(0.08 * H, 40));
    set("--cw", (narrow ? 0.9 : 0.42) * W);
    set("--tfs", narrow ? Math.min(0.07 * W, 30) : Math.min(0.034 * W, 50));
    const lfs = narrow ? 15 : Math.min(0.013 * W, 17);
    set("--lfs", lfs);
    set("--tw", narrow ? W - 2 * cx : Math.min(0.8 * W, 760));
    const TH = Math.max(1.5 * W, 1.6 * H);
    set("--th", TH);
    layoutTitle();
    const base = typebox.getBoundingClientRect();
    for (const row of rows) row.boxes = row.chars.map((c) => {
      const r = c.getBoundingClientRect();
      return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
    });
    G = { W, H, TH, lfs };
    lastT = null;
  };
  let lastT = null;
  const clock = () => introState === "idle" ? -1 : introState === "done" ? INTRO_END : introMs;
  const paintIntro = (t) => {
    if (t === lastT) return;
    lastT = t;
    const done = t >= INTRO_END;
    const z = t < 0 ? 1 : lite || done ? 0 : 1 - outCubic(segment(t, 0, INTRO_END));
    write(heroSlot, "transform", z <= 5e-4 || lite ? "none" : `scale(${(1 + ZOOM * z).toFixed(4)})`);
    const gap = titleRows.length > 1 ? Math.min(ROW_GAP, ROW_SPREAD / (titleRows.length - 1)) : 0;
    titleRows.forEach((row, i) => {
      const from = ROWS_AT + i * gap, e = t < 0 ? 0 : done ? 1 : outCubic(segment(t, from, from + ROW_RISE));
      write(row.lt, "transform", e >= 1 ? "none" : `translate3d(0,${(118 * (1 - e)).toFixed(2)}%,0)`);
    });
    if (caption) write(caption, "opacity", fix(t < 0 ? 0 : done ? 1 : outCubic(segment(t, ...CAPTION_IN))));
  };
  const T = act.type, E = act.erase, tLen = T.end - T.start, eLen = E.end - E.start;
  const panAt = (x) => eLen <= 0 ? segment(x, T.start, T.end) : x < E.start ? PAN_TYPE * segment(x, T.start, T.end) : PAN_TYPE + (1 - PAN_TYPE) * segment(x, E.start, E.end);
  const paintType = (x) => {
    const tp = tLen > 0 ? (x - T.start) / tLen : 0, ep = eLen > 0 ? (x - E.start) / eLen : 0;
    let typedTotal = 0;
    for (const row2 of rows) {
      const n = row2.chars.length;
      const typed = Math.floor(n * segment(tp, ...TYPE_AT[row2.k]));
      const erased = eLen > 0 ? Math.min(typed, Math.floor(n * segment(ep, ...ERASE_AT[row2.k]))) : 0;
      typedTotal += typed - erased;
      if (row2.from === erased && row2.to === typed) continue;
      row2.chars.forEach((c, i2) => {
        const on = i2 >= erased && i2 < typed;
        if (row2.on[i2] !== on) {
          row2.on[i2] = on;
          c.classList.toggle("off", !on);
        }
      });
      row2.from = erased;
      row2.to = typed;
    }
    host.dataset.typed = String(typedTotal);
    if (!caret) return;
    const erasing = eLen > 0 && x >= E.start;
    let row = null, i = 0, before = false;
    if (x < T.start) row = null;
    else if (!erasing) {
      row = rows.find((r) => r.to < r.chars.length) || null;
      if (row) i = row.to;
      else {
        row = rows.at(-1);
        i = row.chars.length;
      }
    } else {
      row = rows.find((r) => r.from < r.chars.length) || null;
      if (row) {
        i = row.from;
        before = true;
      } else {
        row = rows.at(-1);
        i = row.chars.length;
      }
    }
    if (!row || !row.boxes.length) {
      caret.classList.add("is-off");
      caretKey = "";
      host.dataset.caret = "";
      return;
    }
    caret.classList.remove("is-off");
    const fs = G.lfs, cw = 0.55 * fs, b = row.boxes;
    const ref = i < b.length ? b[i] : b[b.length - 1];
    const cx = i < b.length ? before ? ref.x - cw - 0.08 * fs : ref.x : ref.x + ref.w + 0.06 * fs;
    const cy = ref.y + (ref.h - fs) / 2;
    write(caret, "transform", `translate3d(${px(cx)},${px(cy)},0)`);
    const key = `${row.k}:${i}:${before ? "e" : "t"}`;
    if (key !== caretKey) {
      caretKey = key;
      caretFlip = !caretFlip;
      caret.classList.toggle("alt", caretFlip);
      host.dataset.caret = key;
    }
  };
  const actAt = (x) => (acts.find((a) => x <= a.end + 1e-3) || acts.at(-1)).id;
  const render = () => {
    if (!G) return;
    const named2 = actAt(s);
    if (host.dataset.act !== named2) host.dataset.act = named2;
    if (host.dataset.intro !== introState) host.dataset.intro = introState;
    const R = act.rise, r = inOutSine(segment(s, R.start, R.start + RISE_RUN * (R.end - R.start)));
    write(tall, "transform", r >= 1 ? "none" : `translate3d(0,${px((1 - r) * G.H)},0)`);
    write(tall, "visibility", r > 0 ? "" : "hidden");
    write(hero, "transform", r <= 0 ? "none" : `translate3d(0,${px(-LIFT * G.H * r)},0)`);
    write(hero, "visibility", r >= 1 ? "hidden" : "");
    write(heroVeil, "opacity", fix(lerp(veil, Math.min(veil + DIM, DIM_CAP), r)));
    write(hush, "opacity", fix(Math.min(segment(s, T.start, T.start + 0.06 * tLen), eLen > 0 ? 1 - segment(s, E.end - 0.08 * eLen, E.end) : 1)));
    write(tallSlot, "transform", `translate3d(0,${px(-panAt(s) * (G.TH - G.H))},0)`);
    paintType(s);
    paintIntro(clock());
  };
  const read = () => (V - track.getBoundingClientRect().top) / Math.max(1, G?.H || V);
  let stopLoop = null;
  const gapsMs = [];
  const watch = (delta) => {
    if (lite || delta > 120) return;
    gapsMs.push(delta);
    if (gapsMs.length > 45) gapsMs.shift();
    if (gapsMs.length === 45 && gapsMs.reduce((a, b) => a + b, 0) / 45 > 30) {
      gapsMs.length = 0;
      setLite(true);
    }
  };
  const needLoop = () => visible && G && (introState === "running" || Math.abs(target - s) > 4e-4);
  const tick = (_, delta) => {
    if (Math.abs(target - s) > 4e-4) {
      s = glide > 0 ? approach(s, target, delta, glide) : target;
      if (Math.abs(target - s) <= 4e-4) s = target;
      watch(delta);
    } else if (introState === "running") watch(delta);
    if (introState === "running") {
      introMs += delta * (s > act.rise.start + 0.15 ? 2.5 : 1);
      if (introMs >= INTRO_END) {
        introMs = INTRO_END;
        introState = "done";
      }
    }
    render();
    if (!needLoop()) {
      stopLoop?.();
      stopLoop = null;
    }
  };
  const ensureLoop = () => {
    if (!stopLoop && needLoop()) stopLoop = scope.loop(tick);
  };
  const finishIntro = () => {
    introState = "done";
    introMs = INTRO_END;
  };
  const maybeIntro = () => {
    if (introState === "idle" && visible && heroReady && target >= INTRO_AT) {
      if (target > act.rise.end) finishIntro();
      else {
        introState = "running";
        introMs = 0;
      }
    } else if (introState === "running" && (target < 0.02 || target > act.leave.start + 0.5)) finishIntro();
  };
  const snap = () => {
    target = read();
    s = target;
    primed = true;
    maybeIntro();
    render();
    ensureLoop();
  };
  const onScroll = () => {
    if (!G) return;
    target = read();
    if (!visible) {
      if (target > -0.05 && target < act.leave.end + 0.05) {
        visible = true;
        root.classList.remove("is-away");
      } else {
        s = target;
        return;
      }
    }
    maybeIntro();
    if (!primed || glide <= 0 || Math.abs(target - s) > 1.2) {
      s = target;
      primed = true;
      render();
    }
    ensureLoop();
  };
  const setLite = (on) => {
    lite = on;
    root.classList.toggle("is-lite", on);
    host.dataset.quality = on ? "simplified" : "full";
    lastT = null;
    render();
  };
  const heroImg = heroSlot.querySelector("img");
  const ready = () => {
    if (heroReady) return;
    heroReady = true;
    if (scope.alive && G) onScroll();
  };
  if (!heroImg || heroImg.complete || !heroImg.getAttribute("src")) heroReady = true;
  else {
    scope.listen(heroImg, "load", ready);
    scope.listen(heroImg, "error", ready);
    scope.later(ready, IMAGE_WAIT);
  }
  measure();
  render();
  scope.listen(window, "scroll", onScroll, { passive: true });
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting === visible) continue;
      visible = entry.isIntersecting;
      root.classList.toggle("is-away", !visible);
      if (visible) snap();
      else {
        stopLoop?.();
        stopLoop = null;
        if (introState === "running") {
          finishIntro();
          render();
        }
      }
    }
  });
  seen.observe(track);
  scope.observe(seen);
  const relayout = () => {
    const y = window.scrollY;
    measure();
    if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
    for (const row of rows) {
      row.from = -1;
      row.to = -1;
    }
    caretKey = "";
    snap();
  };
  let known = `${root.clientWidth}x${viewH()}`;
  const check = () => {
    const now = `${root.clientWidth}x${viewH()}`;
    if (now === known) return;
    known = now;
    if (viewH() < SHORT) {
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  };
  const sizes = new ResizeObserver(check);
  sizes.observe(root);
  scope.observe(sizes);
  scope.listen(window, "resize", check);
  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  const scrollFor = (at) => track.getBoundingClientRect().top + window.scrollY - V + at * (G?.H || V);
  const within = (name, at) => act[name].start + at * (act[name].end - act[name].start);
  const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
  if (eLen <= 0) PREVIEW.erasing = ["type", ACT_FOCUS.type];
  const goTo = (at) => {
    window.scrollTo({ top: Math.max(0, scrollFor(at)), behavior: "instant" });
    visible = true;
    root.classList.remove("is-away");
    snap();
  };
  const locate = (id) => {
    const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
    if (!act[name] || at === void 0) return null;
    finishIntro();
    render();
    return Math.max(0, scrollFor(within(name, at)));
  };
  const momentFor = (path) => /^(?:lines\.\d+|tall\.media)$/.test(path) ? within(...PREVIEW.typed) : within(...PREVIEW.hero);
  return {
    refresh() {
      known = `${root.clientWidth}x${viewH()}`;
      relayout();
    },
    reveal(path) {
      finishIntro();
      goTo(momentFor(String(path)));
    },
    locate,
    setQuality(quality) {
      if (quality === "static") {
        host.reduced = true;
        return;
      }
      if (host.reduced === true) {
        host.reduced = null;
        return;
      }
      setLite(quality === "simplified");
    }
  };
}
export {
  ACT_FOCUS,
  LINES,
  PREVIEWS,
  css,
  setup,
  timeline
};
