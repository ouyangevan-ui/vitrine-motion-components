import { passProgress } from "./runtime/scroll-progress.js";
import { clamp, segment, outCubic } from "./runtime/ease.js";
import { ringGeometry, ballSizes, simulatePile, poseAt, pileTop } from "./pile.js";
const NARROW = 720;
const SHORT = 520;
const MAX_STATS = 7;
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const viewH = () => document.documentElement.clientHeight || window.innerHeight;
const px = (n) => `${n.toFixed(1)}px`;
const fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const NS = "http://www.w3.org/2000/svg";
function timeline(motion = {}) {
  const lengths = [["enter", 1], ["close", clamp(num(motion.close, 1), 0.5, 2)], ["drop", clamp(num(motion.hold, 1.2), 0.6, 2.4)], ["leave", 1]];
  let at = 0;
  return lengths.map(([id, length]) => {
    const act = { id, start: at, end: at + length };
    at += length;
    return act;
  });
}
const ACT_FOCUS = { enter: 0.95, close: 0.95, drop: 0.6, leave: 0.05 };
const PREVIEWS = [
  { id: "title-set", act: "enter", at: 0.95, label: "" },
  { id: "ring-closed", act: "close", at: 0.95, label: "" },
  { id: "settled", act: "drop", at: 0.6, label: "" }
];
const RISE = [[0.42, 0.78], [0.5, 0.84], [0.56, 0.9]];
const CLOSE_RUN = 0.85;
const PILE_BACK = [0.5, 0.85];
const LITE_FALL = 0.5, LITE_LIFT = 20;
const SERIF = '"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Times New Roman","Noto Serif SC","Songti SC",serif';
const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
const css = `
:host{--fd:${SERIF};--fb:${SANS}}
.track{position:relative;block-size:calc(var(--span,3.2)*100vh);block-size:calc(var(--span,3.2)*100svh);background:var(--ground,#14171b)}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;isolation:isolate;
  background:var(--ground,#14171b);color:var(--line,#e3ded5)}
.ring-outer{position:absolute;z-index:1;inset-inline-start:var(--rx,306px);inset-block-start:var(--ry,36px);inline-size:var(--rs,828px);block-size:var(--rs,828px)}
.ring-box,.pile{position:absolute;inset:0}
.ring-box{pointer-events:none}
.half{position:absolute;inset:0;will-change:transform}
.half svg{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible}
.arc{fill:none;stroke:var(--line,#e3ded5);stroke-opacity:.45;stroke-width:1px;vector-effect:non-scaling-stroke}
.pile{will-change:opacity}
.ball{position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:var(--d,150px);block-size:var(--d,150px);border-radius:50%;
  display:grid;place-items:center;text-align:center;will-change:transform}
.c1{background:var(--ball1,#2b3038)}
.c2{background:var(--ball2,#8a8e95)}
.c3{background:var(--ball3,#f0ece5)}
.c4{background:var(--ball4,#c7b597)}
.txt-light{color:var(--light,#f6f3ee)}
.txt-ink{color:var(--ink,#16181c)}
.ball-text{display:flex;flex-direction:column;align-items:center;gap:var(--bg,7px);max-inline-size:100%}
.value{margin:0;font-family:var(--fd);font-weight:400;font-size:var(--vf,48px);line-height:1;letter-spacing:-.02em;white-space:nowrap;
  font-variant-numeric:lining-nums}
.label{margin:0;inline-size:var(--lw,108px);font-family:var(--fb);font-weight:500;font-size:var(--lf,11px);line-height:1.25;letter-spacing:.01em;
  overflow-wrap:normal}
.photo{background:var(--ball2,#8a8e95);overflow:hidden;overflow:clip}
.photo>.slot{position:absolute;inset:0;border-radius:50%}
.head{position:absolute;z-index:2;inset-inline-start:var(--hx,0px);inset-block-start:var(--hy,0px);inline-size:max-content;max-inline-size:var(--tw,540px);
  text-align:center}
.title{margin:0;font-family:var(--fd);font-weight:300;font-size:var(--tsz,86px);line-height:1.04;letter-spacing:-.015em;color:var(--line,#e3ded5);
  overflow-wrap:anywhere;text-wrap:balance}
.ln{display:block;will-change:transform,opacity}
.head.split .l1{margin-block-end:var(--sg,48px)}
.cut{display:block;block-size:0;overflow:hidden;font-size:0;line-height:0}
.sub{margin:var(--g,14px) 0 0;font-family:var(--fb);font-weight:400;font-size:13px;line-height:1.45;letter-spacing:.02em;
  color:color-mix(in srgb,var(--line,#e3ded5) 70%,var(--ground,#14171b));text-wrap:balance;overflow-wrap:anywhere;will-change:transform,opacity}
.head.split .sub{position:absolute;margin:0;inset-block-start:var(--st,0px);inset-inline-start:var(--sx,0px);inline-size:max-content;max-inline-size:var(--tw,540px)}

.is-still .track{block-size:auto}
.is-still .stage{position:relative;block-size:var(--sh,900px)}
.is-still .half,.is-still .ball,.is-still .ln,.is-still .sub,.is-still .pile{will-change:auto}
`;
const svgEl = (name, attrs = {}) => {
  const el = document.createElementNS(NS, name);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  return el;
};
const luminance = (value) => {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
  if (!m) return null;
  const hex = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, mark, slot } = context;
  const gap = clamp(num(motion.gap, 0.16), 0.06, 0.4);
  const tilt = motion.tilt !== false;
  const acts = timeline(motion), act = Object.fromEntries(acts.map((a) => [a.id, a]));
  const still = reduced || viewH() < SHORT;
  const str = (path) => String(readAt(config, path) ?? "");
  const has = (path) => Boolean(str(path).trim());
  const fontName = (value) => String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
  const roles = [["--fd", config.font?.display, "serif", SERIF], ["--fb", config.font?.body, "body", SANS]];
  for (const [prop, value, role, stack] of roles) {
    const name = fontName(value);
    host.style.setProperty(prop, name ? `"${name}", var(--site-font-${role}, ${stack})` : `var(--site-font-${role}, ${stack})`);
  }
  scope.add(() => {
    for (const [prop] of roles) host.style.removeProperty(prop);
    delete host.dataset.mode;
    delete host.dataset.act;
    delete host.dataset.pile;
  });
  const track = make("div", "track"), stage = make("div", "stage");
  const head = make("div", "head");
  head.dataset.actBlock = "enter";
  const rawTitle = str("title");
  let lines = [];
  if (rawTitle.trim()) {
    const title = mark(make("h2", "title"), "title");
    const cut = rawTitle.indexOf("/");
    const before = cut < 0 ? rawTitle : rawTitle.slice(0, cut), after = cut < 0 ? "" : rawTitle.slice(cut + 1);
    if (cut < 0 || !before.trim() || !after.trim()) {
      const l1 = make("span", "ln l1", rawTitle);
      title.append(l1);
      lines = [l1];
    } else {
      const tail = before.match(/\s*$/)[0], lead = after.match(/^\s*/)[0];
      const l1 = make("span", "ln l1", before.slice(0, before.length - tail.length));
      const sep = make("span", "cut", `${tail}/${lead}`);
      sep.setAttribute("aria-hidden", "true");
      const l2 = make("span", "ln l2", after.slice(lead.length));
      title.append(l1, sep, l2);
      lines = [l1, l2];
    }
    head.append(title);
  }
  const sub = has("sub") ? text("p", "sub", "sub") : null;
  if (sub) head.append(sub);
  const split = lines.length === 2 && Boolean(sub);
  head.classList.toggle("split", split);
  const rising = split ? [lines[0], sub, lines[1]] : [...lines, ...sub ? [sub] : []];
  const ringOuter = make("div", "ring-outer"), ringBox = make("div", "ring-box");
  ringOuter.dataset.actBlock = "leave";
  ringBox.dataset.actBlock = "close";
  ringBox.setAttribute("aria-hidden", "true");
  const halves = ["l", "r"].map((side) => {
    const half = make("div", `half half-${side}`), svg = svgEl("svg", { focusable: "false" }), arc = svgEl("path", { class: "arc", d: "M0 0" });
    svg.append(arc);
    half.append(svg);
    ringBox.append(half);
    return { side, half, svg, arc };
  });
  const pile = make("div", "pile");
  pile.dataset.actBlock = "drop";
  const stats = (Array.isArray(config.stats) ? config.stats : []).slice(0, MAX_STATS);
  const lightL = luminance(config.style?.light), inkL = luminance(config.style?.ink);
  const toneOn = (bg) => {
    const b = luminance(bg);
    if (b === null || lightL === null || inkL === null) return "txt-ink";
    return contrast(lightL, b) >= contrast(inkL, b) ? "txt-light" : "txt-ink";
  };
  const shown = stats.map((_, k) => k).filter((k) => has(`stats.${k}.value`));
  const balls = shown.map((k, i) => {
    const tint = i % 4 + 1;
    const el = make("div", `ball stat c${tint} ${toneOn(config.style?.[`ball${tint}`])}`), inner = make("div", "ball-text");
    const value = text("p", "value", `stats.${k}.value`);
    const label = has(`stats.${k}.label`) ? text("p", "label", `stats.${k}.label`) : null;
    if (value) inner.append(value);
    if (label) inner.append(label);
    el.append(inner);
    return { el, inner, value, label };
  });
  const photoEl = make("div", "ball photo");
  photoEl.append(slot("photo.media", { className: "photo-slot" }));
  const all = [...balls, { el: photoEl, inner: null, value: null, label: null }];
  pile.append(...all.map((b) => b.el));
  ringOuter.append(ringBox, pile);
  stage.append(ringOuter, head);
  track.append(stage);
  root.append(track);
  const written = /* @__PURE__ */ new Map();
  const write = (node, prop, value) => {
    let store = written.get(node);
    if (!store) {
      store = {};
      written.set(node, store);
    }
    if (store[prop] === value) return;
    store[prop] = value;
    if (prop.startsWith("--")) node.style.setProperty(prop, value);
    else node.style[prop] = value;
  };
  const set = (name, value) => stage.style.setProperty(name, value);
  let W = 0, H = 0, V = 0, narrow = false, lite = false, geo = { R: 1, cx: 0, cy: 0, shift: 0 }, sim = null, diam = [];
  const placeHead = () => {
    const { R, cx, cy } = geo;
    if (!head.childElementCount) return 0;
    const base = narrow ? Math.max(30, 0.09 * W) : Math.min(0.06 * W, 88);
    set("--tw", px(Math.max(120, Math.min((narrow ? 1.1 : 1.3) * R, W - 32))));
    const limit = cy + (narrow ? -0.12 : 0.02) * R, ceiling = cy - 0.92 * R;
    let size = base, top = 0, h = 0;
    for (let i = 0; i < 14; i++) {
      set("--tsz", px(size));
      const g = clamp(0.16 * size, 8, 16);
      set("--g", px(g));
      if (split) {
        const subH = sub.offsetHeight, above = g + 0.04 * size, below = Math.max(2, g - 0.12 * size);
        set("--sg", px(subH + above + below));
        set("--st", px(lines[0].offsetTop + lines[0].offsetHeight + above));
      }
      h = head.offsetHeight;
      const lead = lines.length ? size * 1.04 : h;
      top = narrow ? cy - 0.5 * R - h / 2 : 0.3 * H - lead / 2;
      top = Math.max(top, ceiling);
      if (top + h <= limit || size <= 0.55 * base) break;
      size *= 0.92;
    }
    if (top + h > limit) top = Math.max(ceiling, limit - h);
    const w = head.offsetWidth;
    set("--hx", px(cx - w / 2));
    set("--hy", px(top));
    if (split) set("--sx", px((w - sub.offsetWidth) / 2));
    return top + h;
  };
  const fitBall = (b, d) => {
    b.el.style.setProperty("--d", px(d));
    if (!b.inner) return;
    const gapPx = clamp(0.045 * d, 3, 9), room = 0.84 * d;
    b.el.style.setProperty("--lw", px((narrow ? 0.8 : 0.72) * d));
    b.el.style.setProperty("--bg", px(gapPx));
    let vf = 0.32 * d;
    if (b.value) {
      b.value.style.setProperty("--vf", px(vf));
      const wide = b.value.scrollWidth;
      if (wide > 0.72 * d) {
        vf = Math.max(0.14 * d, vf * 0.72 * d / wide);
        b.value.style.setProperty("--vf", px(vf));
      }
    }
    if (b.label) {
      const min = narrow ? 7 : 8.5, rows = narrow ? 3 : 2, above = b.value ? b.value.offsetHeight + gapPx : 0;
      let lf = narrow ? 9.5 : 11, over = false;
      b.label.style.overflowWrap = "normal";
      for (let i = 0; i < 12; i++) {
        b.label.style.setProperty("--lf", px(lf));
        const h = b.label.offsetHeight;
        over = b.label.scrollWidth > b.label.clientWidth + 0.5;
        const tall = h > lf * 1.25 * rows + 1 || above + h > room;
        if (!over && !tall || lf <= min) break;
        lf = Math.max(min, lf - 0.5);
      }
      if (over) b.label.style.overflowWrap = "anywhere";
    }
    const total = b.inner.offsetHeight;
    if (b.value && total > room) {
      vf = Math.max(0.14 * d, vf - (total - room));
      b.value.style.setProperty("--vf", px(vf));
    }
  };
  const measure = () => {
    W = stage.clientWidth || root.clientWidth || 1;
    V = viewH();
    narrow = root.clientWidth < NARROW;
    if (still) set("--sh", px(narrow ? Math.round(0.92 * W + 96) : Math.max(560, Math.min(V, 1e3))));
    H = stage.clientHeight || V;
    root.classList.toggle("is-narrow", narrow);
    host.dataset.mode = still ? "still" : narrow ? "narrow" : "pinned";
    geo = ringGeometry(W, H, narrow, still);
    const { R, cx, cy } = geo;
    set("--rx", px(cx - R));
    set("--ry", px(cy - R));
    set("--rs", px(2 * R));
    const box = `0 0 ${(2 * R).toFixed(1)} ${(2 * R).toFixed(1)}`, f = (n) => n.toFixed(1);
    for (const h of halves) {
      h.svg.setAttribute("viewBox", box);
      h.arc.setAttribute("d", `M${f(R)} 0A${f(R)} ${f(R)} 0 0 ${h.side === "l" ? 0 : 1} ${f(R)} ${f(2 * R)}`);
    }
    for (const node of [...lines, ...sub ? [sub] : []]) node.style.transform = "";
    written.clear();
    const bottom = placeHead();
    let scale = 1;
    for (let tries = 0; tries < 7; tries++) {
      diam = ballSizes(R, balls.length, { narrow, photo: true, scale });
      sim = simulatePile({ R, diameters: diam, gap, H, tilt });
      if (!bottom || pileTop(sim) + cy - R >= bottom + 12) break;
      scale *= 0.93;
    }
    all.forEach((b, k) => fitBall(b, diam[k]));
  };
  let state = "idle", playing = null;
  const pose = [];
  const paintBalls = (poses, lift = null) => {
    all.forEach((b, k) => {
      const p = poses[k], r = diam[k] / 2;
      write(b.el, "visibility", p.shown ? "" : "hidden");
      if (!p.shown) return;
      const y = p.y - r - (lift ? lift[k].dy : 0);
      write(b.el, "transform", `translate3d(${px(p.x - r)},${px(y)},0)` + (Math.abs(p.deg) >= 0.05 ? ` rotate(${p.deg.toFixed(2)}deg)` : ""));
      write(b.el, "opacity", lift ? fix(lift[k].o) : "");
    });
  };
  const setState = (next) => {
    state = next;
    host.dataset.pile = next;
  };
  const stopPlay = () => {
    playing?.();
    playing = null;
  };
  const settleNow = () => {
    stopPlay();
    setState("settled");
    paintBalls(poseAt(sim, Infinity, pose));
  };
  const hideNow = () => {
    stopPlay();
    setState("idle");
    write(pile, "opacity", "0");
    write(pile, "visibility", "hidden");
  };
  const startDrop = () => {
    stopPlay();
    setState("dropping");
    const began = performance.now();
    const finalPose = poseAt(sim, Infinity, []);
    const liteEnd = (all.length - 1) * gap * 0.5 + LITE_FALL;
    const tick = () => {
      const t = (performance.now() - began) / 1e3;
      if (lite) {
        const lift = all.map((_, k) => {
          const e = outCubic(clamp((t - k * gap * 0.5) / LITE_FALL));
          return { dy: LITE_LIFT * (1 - e), o: e };
        });
        paintBalls(finalPose.map((p, k) => ({ ...p, shown: lift[k].o > 0 })), lift);
        if (t >= liteEnd) settleNow();
        return;
      }
      paintBalls(poseAt(sim, t, pose));
      if (t >= sim.end + (sim.blend ? 0.3 : 0)) settleNow();
    };
    tick();
    if (state === "dropping") playing = scope.loop(tick);
  };
  if (still) {
    root.classList.add("is-still");
    const place = () => {
      measure();
      written.clear();
      setState("settled");
      paintBalls(poseAt(sim, Infinity, pose));
    };
    place();
    const sizes2 = new ResizeObserver(() => place());
    sizes2.observe(root);
    scope.observe(sizes2);
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
      if (scope.alive) place();
    });
    if (document.fonts) scope.listen(document.fonts, "loadingdone", () => place());
    if (!reduced) scope.listen(window, "resize", () => {
      if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
    });
    const topOf = () => stage.getBoundingClientRect().top + window.scrollY;
    const blockTop = (name) => {
      const over = Math.max(0, stage.offsetHeight - viewH());
      return Math.max(0, topOf() + (name === "enter" ? 0 : name === "close" ? over / 2 : over));
    };
    const actOf = Object.fromEntries(PREVIEWS.map((p) => [p.id, p.act]));
    return {
      refresh: place,
      reveal(path) {
        window.scrollTo({ top: blockTop(path === "title" || path === "sub" ? "enter" : "drop"), behavior: "instant" });
      },
      locate(id) {
        const name = actOf[id] || id;
        return act[name] ? blockTop(name) : null;
      },
      setQuality(quality) {
        if (quality !== "static" && host.reduced === true) host.reduced = null;
      }
    };
  }
  track.style.setProperty("--span", String(act.leave.start));
  const actAt = (x) => (acts.find((a) => x < a.end - 4e-3) || acts.at(-1)).id;
  let visible = true, lastS = null;
  const render = (s2) => {
    const actId = actAt(s2);
    if (host.dataset.act !== actId) host.dataset.act = actId;
    const pE = segment(s2, act.enter.start, act.enter.end);
    rising.forEach((node, i) => {
      const [a, b] = RISE[Math.min(i, RISE.length - 1)], e = outCubic(segment(pE, a, b));
      write(node, "opacity", fix(e));
      write(node, "transform", e >= 1 ? "none" : `translate3d(0,${px(16 * (1 - e))},0)`);
    });
    const pC = segment(s2, act.close.start, act.close.end), off = geo.shift * (1 - outCubic(segment(pC, 0, CLOSE_RUN)));
    write(halves[0].half, "transform", off > 0.05 ? `translate3d(${px(-off)},0,0)` : "none");
    write(halves[1].half, "transform", off > 0.05 ? `translate3d(${px(off)},0,0)` : "none");
    if (s2 < act.close.start) {
      if (state !== "idle") hideNow();
    } else if (state === "idle" && s2 >= act.drop.start) {
      const crossed = lastS !== null && lastS < act.drop.start && s2 - lastS < 1;
      if (crossed && visible) startDrop();
      else settleNow();
    }
    const alpha = state === "idle" ? 0 : s2 >= act.drop.start ? 1 : segment(pC, PILE_BACK[0], PILE_BACK[1]);
    write(pile, "opacity", fix(alpha));
    write(pile, "visibility", alpha <= 0 ? "hidden" : "");
    lastS = s2;
  };
  const read = () => clamp((V - track.getBoundingClientRect().top) / Math.max(1, H), 0, act.leave.end + 0.1);
  let s = 0;
  const snap = () => {
    s = read();
    render(s);
  };
  const onScroll = () => {
    s = read();
    if (!visible) {
      if (state === "dropping") settleNow();
      return;
    }
    render(s);
    sample();
  };
  let sampled = false;
  const setLite = (on) => {
    lite = on;
    root.classList.toggle("is-lite", on);
    if (on && state === "dropping") settleNow();
  };
  const sample = () => {
    if (sampled || s < act.close.start || s > act.leave.start) return;
    sampled = true;
    let sum = 0, count = 0, began = 0;
    const stop = scope.loop((time, delta) => {
      if (!began) {
        began = time;
        return;
      }
      sum += delta;
      count++;
      if (time - began > 1500) {
        stop();
        if (count && sum / count > 28) setLite(true);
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
      else if (!visible && was && state === "dropping") settleNow();
    }
  }, { rootMargin: "25% 0px" });
  seen.observe(track);
  scope.observe(seen);
  const relayout = () => {
    const was = state;
    stopPlay();
    measure();
    if (was === "idle") hideNow();
    else settleNow();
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
  if (document.fonts) scope.listen(document.fonts, "loadingdone", () => relayout());
  hideNow();
  snap();
  const scrollFor = (at) => track.getBoundingClientRect().top + window.scrollY - V + at * H;
  const within = (name, at) => act[name].start + at * (act[name].end - act[name].start);
  const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
  const arrange = (name) => {
    if (name === "drop" || name === "leave") settleNow();
    else hideNow();
  };
  const locate = (id) => {
    const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
    if (!act[name] || at === void 0) return null;
    arrange(name);
    scope.frame(() => onScroll());
    return Math.max(0, scrollFor(within(name, at)));
  };
  const goTo = (name, at) => {
    arrange(name);
    window.scrollTo({ top: Math.max(0, scrollFor(within(name, at))), behavior: "instant" });
    snap();
  };
  return {
    refresh() {
      known = `${root.clientWidth}x${viewH()}`;
      relayout();
    },
    reveal(path) {
      if (path === "title" || path === "sub") return goTo("enter", ACT_FOCUS.enter);
      goTo("drop", ACT_FOCUS.drop);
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
  MAX_STATS,
  PREVIEWS,
  css,
  setup,
  timeline
};
