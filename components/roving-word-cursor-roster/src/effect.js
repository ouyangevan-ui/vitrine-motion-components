import { passProgress } from "./runtime/scroll-progress.js";
import { clamp, lerp, segment, inOutQuad, approach } from "./runtime/ease.js";
const NARROW = 720;
const SHORT = 520;
const MAX_NAMES = 60;
const DEFAULT_NAMES = 30;
const REST = 0.3;
const TEXT_FLIP = [0.42, 0.58];
const LITE_MS = 28;
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const viewH = () => document.documentElement.clientHeight || window.innerHeight;
const px = (n) => `${n.toFixed(2)}px`;
const pad = (n) => String(n).padStart(2, "0");
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const SEP = "[,，、]";
const PIECE = new RegExp(`[^,，、]+${SEP}*|${SEP}+`, "gu");
const TAIL = new RegExp(`(?:${SEP}|\\s)+$`, "u");
function namesOf(value) {
  const text = String(value ?? "").replace(/\s+/g, " ").trim();
  const out = [];
  let pre = "";
  for (const match of text.matchAll(PIECE)) {
    const raw = match[0], shown = raw.trim();
    if (!shown.replace(TAIL, "")) {
      if (out.length) out[out.length - 1].text += shown;
      else pre += shown;
      continue;
    }
    out.push({ text: pre + shown, lead: /^\s/.test(raw) });
    pre = "";
  }
  return out.slice(0, MAX_NAMES);
}
function timeline(motion = {}, count = DEFAULT_NAMES) {
  const names = clamp(Math.round(num(count, DEFAULT_NAMES)), 1, MAX_NAMES);
  const lengths = [
    ["enter", 1],
    ["dusk", clamp(num(motion.dusk, 0.4), 0.2, 1.5)],
    ["roll", clamp(num(motion.perName, 0.11), 0.04, 0.3) * names],
    ["dawn", clamp(num(motion.dawn, 0.4), 0.2, 1.5)],
    ["leave", 1]
  ];
  let at = 0;
  return lengths.map(([id, length]) => {
    const act = { id, start: at, end: at + length };
    at += length;
    return act;
  });
}
const ACT_FOCUS = { enter: 0.95, dusk: 0.95, roll: 0.5, dawn: 0.95, leave: 0.05 };
const PREVIEWS = [
  { id: "first-lit", act: "enter", at: 0.95, label: "" },
  { id: "dark", act: "dusk", at: 0.95, label: "" },
  { id: "mid-roll", act: "roll", at: 0.5, label: "" },
  { id: "last-lit", act: "dawn", at: 0.95, label: "" }
];
const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Microsoft YaHei",sans-serif';
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace';
const css = `
:host{--fb:${SANS};--fm:${MONO}}

.track{position:relative;block-size:calc(var(--span,5.1)*100vh);block-size:calc(var(--span,5.1)*100svh);
  background:var(--paper,#f3f2ee);color:var(--ink,#111214)}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;isolation:isolate;
  background:var(--paper,#f3f2ee);color:var(--ink,#111214)}
.sky{position:absolute;inset:0;background:var(--night,#0c0d0f);color:var(--light,#f5f4f0);opacity:0;pointer-events:none}
.is-moving .sky{will-change:opacity}
.kicker-box{position:absolute;z-index:2;inset-inline-start:var(--g,43px);inset-block-start:var(--g,43px);max-inline-size:calc(100% - 2 * var(--g,43px))}
.kicker{margin:0;font-family:var(--fm);font-weight:500;font-size:10px;line-height:1.3;letter-spacing:.16em;text-transform:uppercase;overflow-wrap:anywhere}
.roster-outer{position:absolute;z-index:1;inset-inline-start:var(--rx,43px);inset-block-start:var(--ry,126px);inline-size:var(--rw,1354px)}
.roster{margin:0;min-block-size:1.12em;font-family:var(--fb);font-weight:300;font-size:var(--fs,48px);line-height:1.12;letter-spacing:-.012em;
  text-align:start;overflow-wrap:anywhere;font-kerning:normal;font-synthesis:none}
.nm{opacity:${REST}}
.nm.keep{white-space:nowrap}
.is-moving .roster.is-sliding{will-change:transform}
.corner-set{position:absolute;z-index:2;inset-inline-end:var(--g,43px);inset-block-end:var(--g,43px);display:flex;align-items:flex-end;gap:var(--cg,18px)}
.meta{display:flex;flex-direction:column;align-items:flex-end;gap:6px;text-align:end;max-inline-size:var(--mw,280px);min-inline-size:0}
.count{margin:0;font-family:var(--fm);font-weight:500;font-size:11px;line-height:1.3;letter-spacing:.08em;font-variant-numeric:tabular-nums;white-space:nowrap}
.caption{margin:0;font-family:var(--fb);font-weight:400;font-size:10px;line-height:1.4;letter-spacing:.02em;overflow-wrap:anywhere}
.corner{position:relative;flex:none;inline-size:var(--iw,173px);aspect-ratio:3/4}
.rim{position:absolute;inset:0;border:1px solid currentColor;opacity:.28;pointer-events:none}
.pic{position:absolute;inset:0}
.is-moving .pic>img,.is-moving .pic>video{clip-path:inset(100% 0 0 0)}

.is-still .track{block-size:auto}
.is-still .stage{position:relative;block-size:auto;overflow:visible;isolation:auto;
  padding:clamp(56px,8vw,120px) var(--rx,43px) clamp(56px,8vw,120px)}
.is-still .kicker-box{position:relative;inset:auto;max-inline-size:none;margin-block-end:clamp(24px,3.5vw,52px)}
.is-still .roster-outer{position:relative;inset:auto;inline-size:auto}
.is-still .nm{opacity:1}
.is-still .corner-set{position:relative;inset:auto;justify-content:flex-end;margin-block-start:clamp(40px,6vw,96px)}
`;
const rgbOf = (value) => {
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, mark, slot } = context;
  const pic = slot("corner.media", { className: "pic" });
  const glide = clamp(num(motion.glideMs, 80), 0, 200);
  const reach = clamp(num(motion.span, 1.4), 0.6, 4);
  const dim = clamp(num(motion.dim, 0.16), 0.06, 0.4);
  const str = (path) => String(readAt(config, path) ?? "").trim();
  const list = namesOf(config.roster), n = list.length;
  const acts = timeline(motion, n), act = Object.fromEntries(acts.map((a) => [a.id, a]));
  const still = reduced || viewH() < SHORT;
  const inAct = (id, at) => act[id].start + at * (act[id].end - act[id].start);
  const fontName = (value) => String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
  const roles = [["--fb", config.font?.body, "body", SANS], ["--fm", config.font?.mono, "mono", MONO]];
  for (const [prop, value, role, stack] of roles) {
    const name = fontName(value);
    host.style.setProperty(prop, name ? `"${name}", var(--site-font-${role}, ${stack})` : `var(--site-font-${role}, ${stack})`);
  }
  scope.add(() => {
    for (const [prop] of roles) host.style.removeProperty(prop);
    delete host.dataset.mode;
    delete host.dataset.act;
    delete host.dataset.names;
  });
  host.dataset.names = String(n);
  const joined = list.map((item, i) => (i && item.lead ? " " : "") + item.text).join("");
  const sr = make("p", "sr-only", joined);
  const frame = mark(make("p", "roster"), "roster");
  frame.setAttribute("aria-hidden", "true");
  frame.dataset.actBlock = "enter";
  const names = list.map((item, i) => {
    if (i && item.lead) frame.append(" ");
    const el = make("span", "nm", item.text);
    frame.append(el);
    return { el, top: 0 };
  });
  const wrap = make("div", "roster-wrap");
  wrap.dataset.actBlock = "dusk";
  wrap.append(frame);
  const outer = make("div", "roster-outer");
  outer.append(wrap);
  let kickerBox = null;
  if (str("kicker")) {
    kickerBox = make("div", "kicker-box");
    kickerBox.dataset.actBlock = "dawn";
    kickerBox.append(text("p", "kicker", "kicker"));
  } else outer.dataset.actBlock = "dawn";
  const media = pic.querySelector("img,video");
  const corner = make("div", "corner");
  corner.dataset.actBlock = "leave";
  corner.append(make("span", "rim"), pic);
  const count = make("p", "count");
  count.dataset.actBlock = "roll";
  count.setAttribute("aria-hidden", "true");
  const caption = str("cornerCaption") ? text("p", "caption", "cornerCaption") : null;
  const meta = make("div", "meta");
  meta.append(count);
  if (caption) meta.append(caption);
  const cornerSet = make("div", "corner-set");
  cornerSet.append(meta, corner);
  const track = make("section", "track"), stage = make("div", "stage"), sky = make("div", "sky");
  stage.append(sky);
  if (kickerBox) stage.append(kickerBox);
  stage.append(outer, cornerSet);
  track.append(sr, stage);
  root.append(track);
  let W = 0, H = 0, V = 0, narrow = false, fs = 48, lineH = 54, g = 43, ry = 126, iw = 173;
  const sizeUp = () => {
    W = stage.clientWidth || root.clientWidth || 1;
    narrow = root.clientWidth < NARROW;
    root.classList.toggle("is-narrow", narrow);
    g = Math.max(16, 0.03 * W);
    fs = narrow ? Math.max(20, 0.062 * W) : Math.min(0.034 * W, 52);
    lineH = fs * 1.12;
    const rw = (narrow ? 0.9 : 0.94) * W;
    iw = (narrow ? 0.26 : 0.12) * W;
    const cg = Math.max(12, 0.012 * W);
    stage.style.setProperty("--g", px(g));
    stage.style.setProperty("--fs", px(fs));
    stage.style.setProperty("--rw", px(rw));
    stage.style.setProperty("--rx", px((W - rw) / 2));
    stage.style.setProperty("--iw", px(iw));
    stage.style.setProperty("--cg", px(cg));
    stage.style.setProperty("--mw", px(Math.max(80, narrow ? W - 2 * g - iw - cg : 0.24 * W)));
    for (const name of names) name.el.classList.add("keep");
    for (const name of names) if (name.el.getBoundingClientRect().width > rw + 0.5) name.el.classList.remove("keep");
  };
  if (still) {
    root.classList.add("is-still");
    host.dataset.mode = "still";
    count.textContent = pad(n);
    const place = () => sizeUp();
    place();
    const sizes2 = new ResizeObserver(() => place());
    sizes2.observe(root);
    scope.observe(sizes2);
    if (!reduced) scope.listen(window, "resize", () => {
      if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
    });
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
      if (scope.alive) place();
    });
    const blockOf = (id) => root.querySelector(`[data-act-block="${id}"]`);
    const actOf = Object.fromEntries(PREVIEWS.map((p) => [p.id, p.act]));
    const blockTop = (node) => Math.max(0, node.getBoundingClientRect().top + window.scrollY - viewH() * 0.1);
    return {
      refresh: place,
      reveal(path) {
        const node = path === "corner.media" ? corner : path === "cornerCaption" ? caption || corner : path === "kicker" ? kickerBox || frame : frame;
        window.scrollTo({ top: Math.max(0, node.getBoundingClientRect().top + window.scrollY - Math.max(0, (viewH() - node.offsetHeight) / 2)), behavior: "instant" });
      },
      locate(id) {
        const node = blockOf(actOf[id] || id);
        return node ? blockTop(node) : null;
      },
      setQuality(quality) {
        if (quality !== "static" && host.reduced === true) host.reduced = null;
      }
    };
  }
  root.classList.add("is-moving");
  track.style.setProperty("--span", String(act.leave.start));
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
  const alpha = (v) => v >= 0.999 ? "1" : v <= 1e-3 ? "0" : v.toFixed(3);
  const inkRgb = rgbOf(config.style?.ink), lightRgb = rgbOf(config.style?.light);
  const textColor = (t) => {
    if (t <= 1e-3) return "";
    if (t >= 0.999) return "var(--light,#f5f4f0)";
    if (!inkRgb || !lightRgb) return t < 0.5 ? "" : "var(--light,#f5f4f0)";
    return `rgb(${inkRgb.map((v, i) => Math.round(lerp(v, lightRgb[i], t))).join(",")})`;
  };
  let lite = false, overflow = false, winTop = 0, winBottom = 0, anchor = 0, maxShift = 0, shift = 0;
  const measure = () => {
    H = stage.clientHeight || viewH();
    V = viewH();
    sizeUp();
    host.dataset.mode = narrow ? "narrow" : "pinned";
    ry = 0.14 * H;
    stage.style.setProperty("--ry", px(ry));
    write(frame, "transform", "none");
    const base = frame.getBoundingClientRect().top;
    for (const name of names) name.top = (name.el.getClientRects()[0]?.top ?? base) - base;
    const cornerTop = H - g - iw * 4 / 3;
    winTop = ry;
    winBottom = cornerTop - 1.25 * lineH;
    overflow = n > 0 && ry + frame.offsetHeight > winBottom + 1;
    anchor = (winTop + winBottom) / 2 - lineH / 2;
    maxShift = overflow ? Math.max(0, ry + names[n - 1].top - anchor) : 0;
    frame.classList.toggle("is-sliding", overflow);
    written.clear();
  };
  const actAt = (x) => (acts.find((a) => x < a.end - 4e-3) || acts[acts.length - 1]).id;
  let shownAct = "", shownIndex = -1;
  const render = (s2) => {
    const id = actAt(s2);
    if (id !== shownAct) {
      shownAct = id;
      host.dataset.act = id;
    }
    const eD = inOutQuad(segment(s2, act.dusk.start, act.dusk.end));
    const eW = inOutQuad(segment(s2, act.dawn.start, act.dawn.end));
    const k = eD * (1 - eW);
    write(sky, "opacity", alpha(k));
    write(stage, "color", textColor(inOutQuad(segment(k, TEXT_FLIP[0], TEXT_FLIP[1]))));
    const floor = lerp(lerp(REST, dim, eD), REST, eW);
    const pr = segment(s2, act.roll.start, act.roll.end);
    const p = Math.max(0, n - 1) * pr, at = lite ? Math.round(p) : p;
    if (overflow) {
      const i0 = Math.floor(p), i1 = Math.min(n - 1, i0 + 1);
      const top = lerp(names[i0].top, names[i1].top, p - i0);
      shift = clamp(ry + top - anchor, 0, maxShift);
      write(frame, "transform", shift > 0.01 ? `translate3d(0,${px(-shift)},0)` : "none");
    } else shift = 0;
    for (let i = 0; i < n; i++) {
      const d = Math.abs(i - at);
      let o = lite ? d < 0.5 ? 1 : floor : Math.max(floor, 1 - d / reach);
      if (overflow) {
        const y = ry + names[i].top - shift;
        o *= Math.min(clamp(1 - (winTop - y) / lineH), clamp(1 - (y + lineH - winBottom) / lineH));
      }
      write(names[i].el, "opacity", alpha(o));
    }
    const index = n ? Math.min(n, Math.round(p) + 1) : 0;
    if (index !== shownIndex) {
      shownIndex = index;
      count.textContent = `${pad(index)} / ${pad(n)}`;
    }
    if (media) {
      if (lite) {
        write(media, "clipPath", "none");
        write(media, "opacity", alpha(pr));
      } else {
        write(media, "clipPath", pr >= 1 ? "none" : `inset(${(100 * (1 - pr)).toFixed(2)}% 0 0 0)`);
        write(media, "opacity", "1");
      }
    }
  };
  const read = () => clamp((V - track.getBoundingClientRect().top) / Math.max(1, H), 0, act.leave.end + 0.1);
  let s = 0, target = 0, chasing = null, primed = false, visible = true;
  const snap = () => {
    chasing?.();
    chasing = null;
    target = read();
    s = target;
    primed = true;
    render(s);
  };
  const onScroll = () => {
    target = read();
    if (!visible) {
      chasing?.();
      chasing = null;
      s = target;
      return;
    }
    if (!primed || glide <= 0 || Math.abs(target - s) > 1.2) {
      chasing?.();
      chasing = null;
      primed = true;
      s = target;
      render(s);
      sample();
      return;
    }
    if (chasing) return;
    chasing = scope.loop((_, delta) => {
      s = approach(s, target, delta, glide);
      if (Math.abs(s - target) < 5e-4) {
        s = target;
        chasing?.();
        chasing = null;
      }
      render(s);
    });
    sample();
  };
  let sampled = false;
  const setLite = (on) => {
    lite = on;
    root.classList.toggle("is-lite", on);
    written.clear();
    if (primed) render(s);
  };
  const sample = () => {
    if (sampled || s < act.dusk.start || s > act.leave.start) return;
    sampled = true;
    let sum = 0, frames = 0, began = 0;
    const stop = scope.loop((time, delta) => {
      if (!began) {
        began = time;
        return;
      }
      sum += delta;
      frames++;
      if (time - began > 1500) {
        stop();
        if (frames && sum / frames > LITE_MS) setLite(true);
      }
    });
  };
  measure();
  passProgress(scope, track, onScroll, { smooth: 0 });
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const was = visible;
      visible = entry.isIntersecting;
      if (visible && !was) snap();
    }
  }, { rootMargin: "25% 0px" });
  seen.observe(track);
  scope.observe(seen);
  const relayout = () => {
    measure();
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
  snap();
  const scrollFor = (at) => track.getBoundingClientRect().top + window.scrollY - V + at * H;
  const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
  const locate = (id) => {
    const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
    if (!act[name] || at === void 0) return null;
    return Math.max(0, scrollFor(inAct(name, at)));
  };
  const goTo = (at) => {
    window.scrollTo({ top: Math.max(0, scrollFor(at)), behavior: "instant" });
    snap();
  };
  return {
    refresh() {
      known = `${root.clientWidth}x${viewH()}`;
      relayout();
    },
    reveal(path) {
      if (path === "corner.media" || path === "cornerCaption") goTo(inAct("roll", 0.95));
      else if (path === "kicker") goTo(inAct("enter", ACT_FOCUS.enter));
      else goTo(inAct("roll", 0.5));
    },
    locate,
    setQuality(quality) {
      if (quality === "static") {
        host.reduced = true;
        return;
      }
      setLite(quality === "simplified");
    }
  };
}
export {
  ACT_FOCUS,
  DEFAULT_NAMES,
  MAX_NAMES,
  PREVIEWS,
  css,
  namesOf,
  setup,
  timeline
};
