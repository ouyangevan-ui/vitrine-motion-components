import { passProgress } from "./runtime/scroll-progress.js";
import { clamp, segment, outCubic, inOutSine } from "./runtime/ease.js";
const COUNT = 6;
const NARROW = 720;
const SHORT = 520;
const HAND = 0.4;
const FRAME = 0.2;
const RISE = 0.25;
const STAGGER = 0.12;
const SPOTS = [[0.06, 0.16], [0.44, 0.1], [0.72, 0.24], [0.18, 0.44], [0.56, 0.5], [0.3, 0.74]];
const SPOTS_BY = {
  1: [[0.4, 0.3]],
  2: [[0.12, 0.18], [0.58, 0.42]],
  3: [[0.1, 0.16], [0.62, 0.1], [0.34, 0.5]],
  4: [[0.08, 0.18], [0.5, 0.1], [0.24, 0.54], [0.68, 0.44]],
  5: [[0.06, 0.16], [0.44, 0.1], [0.72, 0.26], [0.2, 0.5], [0.56, 0.6]],
  6: SPOTS
};
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const viewH = () => document.documentElement.clientHeight || window.innerHeight;
const px = (n) => `${n.toFixed(1)}px`;
const fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const smooth = (u) => u * u * (3 - 2 * u);
const radiusOf = (motion) => clamp(num(motion?.radius, 110), 60, 220);
const darkOf = (motion) => clamp(num(motion?.dark, 0.94), 0.6, 1);
const followOf = (motion) => clamp(num(motion?.follow, 0.18), 0.05, 1);
function timeline() {
  const h = 1.5;
  return [
    { id: "enter", start: 0, end: 1 },
    { id: "browse", start: 1, end: h - HAND },
    { id: "handoff", start: h - HAND, end: h },
    { id: "leave", start: h, end: h + 1 }
  ];
}
const ACT_FOCUS = { enter: 0.95, browse: 0.5, handoff: 0.9, leave: 0.05 };
const PREVIEWS = [
  { id: "names-in", act: "enter", at: 0.95, label: "" },
  { id: "browse", act: "browse", at: 0.5, label: "" },
  { id: "fading-out", act: "handoff", at: 0.9, label: "" }
];
const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace';
const DEFAULT_RGB = { ground: [11, 12, 14], light: [242, 241, 238], after: [201, 200, 196], ink: [20, 21, 24] };
const css = `
:host{--fb:${SANS};--fm:${MONO}}
.stage{position:relative;overflow:hidden;overflow:clip;background:var(--ground,#0b0c0e);color:var(--light,#f2f1ee);font-family:var(--fb)}
.tint{position:absolute;inset:0;background:var(--after,#c9c8c4);opacity:0;pointer-events:none;will-change:opacity}
.inner{position:relative;block-size:var(--H,150vh)}
.head{position:absolute;inset-inline-start:0;inset-block-start:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:.4em .9em;max-inline-size:min(46%,420px);margin:0;
  font-family:var(--fm);font-weight:500;font-size:var(--ms,10px);line-height:1.3;letter-spacing:.14em;text-transform:uppercase}
.kicker{margin:0;overflow-wrap:anywhere}
.count{color:color-mix(in srgb,currentColor 62%,transparent)}
.items{position:absolute;inset:0;margin:0;padding:0;list-style:none}
.cell{position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:var(--fw,288px)}
.proj{display:block;color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
div.proj{cursor:default}
.root .proj:focus-visible{outline:1px solid currentColor;outline-offset:8px}
.frame{position:relative;aspect-ratio:4/3;overflow:hidden;background:var(--ink,#141518)}
.frame>.slot{position:absolute;inset:0}
.frame:has(>.slot.is-picked)::after{content:"";position:absolute;inset:0;z-index:2;outline:3px solid #1f6feb;outline-offset:-3px;pointer-events:none}
.beam{position:absolute;inset-inline-start:0;inset-block-start:0;z-index:1;inline-size:300%;block-size:300%;pointer-events:none;will-change:transform}
.hole,.plug{position:absolute;inset:0;pointer-events:none}
.hole{background:var(--hole-g,none);transform:scale(.7);transition:transform .3s cubic-bezier(.3,.7,.2,1)}
.plug{background:var(--plug-g,none);opacity:1;transition:opacity .3s ease}
.cell.is-lit .hole{transform:scale(var(--ls,1));transition-duration:.25s}
.cell.is-lit .plug{opacity:0;transition-duration:.25s}
.cell.is-slow .hole,.cell.is-slow .plug{transition-duration:.65s}
.line{display:block;block-size:1px;background:color-mix(in srgb,currentColor 25%,transparent);transform-origin:0 50%;transition:background-color .3s ease}
.cell.is-lit .line{background:color-mix(in srgb,currentColor 60%,transparent)}
.cap{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-block-start:9px}
.name{flex:1 1 auto;min-inline-size:0;font-family:var(--fb);font-weight:700;font-size:var(--ns,14px);line-height:1.15;letter-spacing:.03em;text-transform:uppercase;overflow-wrap:anywhere}
.meta{display:flex;flex-direction:column;flex:0 1 auto;max-inline-size:52%;font-family:var(--fm);font-weight:500;font-size:var(--ms,10px);line-height:1.35;
  color:color-mix(in srgb,currentColor 62%,transparent);overflow-wrap:anywhere}
.is-moving .cap,.is-moving .line,.is-moving .head{will-change:transform,opacity}

.is-still .inner{block-size:auto;padding:var(--pad,64px) var(--pad,64px) calc(var(--pad,64px) + var(--band,32px))}
.is-still .head{position:static;max-inline-size:none;margin:0 0 clamp(28px,4vw,56px)}
.is-still .items{position:static;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(36px,5vw,72px) clamp(20px,4vw,64px);max-inline-size:1180px}
.is-still.is-one .items{grid-template-columns:minmax(0,1fr)}
.is-still .cell{position:static;inline-size:auto}
.band{position:absolute;inset-inline:0;inset-block-end:0;block-size:var(--band,32px);background:var(--after,#c9c8c4)}
.is-reduced *,.is-reduced *::before,.is-instant *,.is-instant *::before{transition:none!important}
`;
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, slot, href } = context;
  const str = (path) => String(readAt(config, path) ?? "").trim();
  const has = (path) => Boolean(str(path));
  const still = reduced || viewH() < SHORT;
  const RADIUS = radiusOf(motion), DARK = darkOf(motion), FOLLOW = followOf(motion);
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
    delete host.dataset.lit;
  });
  root.classList.toggle("is-reduced", Boolean(reduced));
  const stage = make("section", "stage");
  const tint = make("div", "tint");
  tint.setAttribute("aria-hidden", "true");
  const inner = make("div", "inner");
  inner.dataset.actBlock = "leave";
  const head = make("div", "head");
  head.dataset.actBlock = "enter";
  if (has("kicker")) {
    const kick = text("p", "kicker", "kicker");
    kick.id = "sfs-kicker";
    stage.setAttribute("aria-labelledby", "sfs-kicker");
    head.append(kick);
  }
  const listed = Math.min(COUNT, Array.isArray(config.projects) ? config.projects.length : COUNT);
  const KS = Array.from({ length: listed }, (_, k) => k).filter((k) => has(`projects.${k}.name`));
  if (motion.count === true && KS.length) head.append(make("span", "count", `(${String(KS.length).padStart(2, "0")})`));
  const list = make("ul", "items");
  list.dataset.actBlock = "browse";
  const cells = KS.map((k) => {
    const base = `projects.${k}`;
    const li = make("li", `cell cell-${k + 1}`);
    const link = href(`${base}.link`);
    const el = make(link ? "a" : "div", `proj proj-${k + 1}`);
    if (link) el.setAttribute("href", link);
    else {
      el.tabIndex = 0;
      el.setAttribute("role", "group");
      el.setAttribute("aria-label", str(`${base}.name`));
    }
    const frame = make("div", "frame");
    const pic = slot(`${base}.media`, { className: "pic" });
    frame.append(pic);
    let beam = null, hole = null, plug = null;
    if (!still) {
      beam = make("div", "beam");
      beam.setAttribute("aria-hidden", "true");
      hole = make("div", "hole");
      plug = make("div", "plug");
      hole.append(plug);
      beam.append(hole);
      frame.append(beam);
    }
    const line = make("span", "line");
    line.setAttribute("aria-hidden", "true");
    const cap = make("div", "cap");
    const name = has(`${base}.name`) ? text("span", "name", `${base}.name`) : null;
    const year = has(`${base}.year`) ? text("span", "year", `${base}.year`) : null;
    const client = has(`${base}.client`) ? text("span", "client", `${base}.client`) : null;
    if (name) cap.append(name);
    if (year || client) {
      const meta = make("span", "meta");
      for (const node of [year, client]) if (node) meta.append(node);
      cap.append(meta);
    }
    el.append(frame, line, cap);
    li.append(el);
    list.append(li);
    return { k, li, el, frame, pic, beam, hole, plug, line, cap, x: 0, top: 0, h: 0, a: 0, b: 0, cx: 0, cy: 0, tx: 0, ty: 0, darkAt: -1e9 };
  });
  const cellOf = (k) => cells.find((c) => c.k === k);
  const last = cells.at(-1);
  if (last) last.li.dataset.actBlock = "handoff";
  inner.append(head, list);
  stage.append(tint, inner);
  root.append(stage);
  const sizes = (W2, narrow2) => {
    stage.style.setProperty("--ns", px(narrow2 ? 15 : clamp(W2 * 14 / 1440, 13, 18)));
    stage.style.setProperty("--ms", px(narrow2 ? 10 : clamp(W2 * 10 / 1440, 10, 12)));
  };
  const topOf = (node) => node.getBoundingClientRect().top + window.scrollY;
  if (still) {
    root.classList.add("is-still");
    host.dataset.mode = "still";
    const band2 = make("div", "band");
    band2.setAttribute("aria-hidden", "true");
    stage.append(band2);
    const place = () => {
      const W2 = root.clientWidth || 1;
      root.classList.toggle("is-one", W2 < 560);
      sizes(W2, W2 < NARROW);
      stage.style.setProperty("--pad", px(Math.max(20, 0.06 * W2)));
      stage.style.setProperty("--band", px(clamp(0.03 * W2, 20, 40)));
    };
    place();
    const watch2 = new ResizeObserver(() => place());
    watch2.observe(root);
    scope.observe(watch2);
    if (!reduced) scope.listen(window, "resize", () => {
      if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
    });
    const blocks = { enter: head, browse: list, handoff: last ? last.li : inner, leave: inner };
    const actOf = Object.fromEntries(PREVIEWS.map((p) => [p.id, p.act]));
    const blockTop = (node) => Math.max(0, topOf(node) - viewH() * 0.1);
    return {
      refresh: place,
      reveal(path) {
        const m = /^projects\.(\d+)\./.exec(path);
        const node = m && cellOf(+m[1]) ? cellOf(+m[1]).li : head;
        window.scrollTo({ top: Math.max(0, topOf(node) - Math.max(16, (viewH() - node.offsetHeight) / 2)), behavior: "instant" });
      },
      locate(id) {
        const node = blocks[actOf[id] || id];
        return node ? blockTop(node) : null;
      },
      setQuality(quality) {
        if (quality !== "static" && host.reduced === true) host.reduced = null;
      }
    };
  }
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
  const probe = make("span");
  probe.style.display = "none";
  root.append(probe);
  const rgbOf = (name) => {
    const value = str(`style.${name}`);
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value);
    if (m) {
      const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
      return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    }
    probe.style.color = value;
    const got = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(getComputedStyle(probe).color);
    return got ? got.slice(1, 4).map(Number) : DEFAULT_RGB[name];
  };
  const C = { ground: rgbOf("ground"), light: rgbOf("light"), after: rgbOf("after"), ink: rgbOf("ink") };
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const STEPS = 20;
  const unsmooth = (y) => 0.5 - Math.sin(Math.asin(clamp(1 - 2 * y, -1, 1)) / 3);
  const PROFILE = [[0, 0]];
  for (let i = 0; i <= STEPS; i++) {
    const a = DARK >= 1 ? i / STEPS : 1 - Math.pow(1 - DARK, i / STEPS);
    PROFILE.push([0.25 + 0.75 * unsmooth(a / DARK), a]);
  }
  const gradients = (rgb) => {
    const c = rgb.join(" ");
    const stop = (alpha, f) => `rgb(${c} / ${clamp(alpha).toFixed(4)}) ${(f * RADIUS).toFixed(2)}px`;
    const hole = PROFILE.map(([f, a]) => stop(a, f));
    const plugs = PROFILE.map(([f, a]) => stop(a >= DARK ? 0 : DARK >= 1 ? 1 : 1 - (1 - DARK) / (1 - a), f));
    return [`radial-gradient(circle at 50% 50%, ${hole.join(", ")})`, `radial-gradient(circle at 50% 50%, ${plugs.join(", ")})`];
  };
  const noHover = typeof matchMedia === "function" && matchMedia("(hover: none)").matches;
  let W = 0, V = viewH(), narrow = false, band = false, lite = false, H = 0, fw = 0, fh = 0, riseEnd = 1;
  const headRise = { a: 0, b: RISE };
  const placeBeam = (c) => {
    if (c.beam) c.beam.style.transform = `translate3d(${px(c.cx - 1.5 * fw)},${px(c.cy - 1.5 * fh)},0)`;
  };
  const measure = () => {
    W = root.clientWidth || 1;
    V = viewH();
    narrow = W < NARROW;
    band = narrow || noHover;
    root.classList.toggle("is-narrow", narrow);
    root.classList.toggle("is-wide", !narrow);
    host.dataset.mode = narrow ? "narrow" : "wide";
    sizes(W, narrow);
    fw = (narrow ? 0.7 : FRAME) * W;
    fh = fw * 0.75;
    stage.style.setProperty("--fw", px(fw));
    const hx = (narrow ? 0.04 : 0.03) * W, hy = narrow ? Math.max(28, 0.07 * W) : 0.03 * W;
    head.style.left = px(hx);
    head.style.top = px(hy);
    const headH = head.offsetHeight, headW = head.offsetWidth;
    const hs = cells.map((c) => c.li.offsetHeight);
    if (narrow) {
      const step = Math.max(40, 0.12 * W);
      let y = hy + headH + Math.max(36, 0.1 * W);
      cells.forEach((c, k) => {
        c.x = (k % 2 ? 0.22 : 0.04) * W;
        c.top = y;
        y += hs[k] + step;
      });
      H = Math.ceil(y - step + Math.max(48, 0.14 * W));
    } else {
      const spots = SPOTS_BY[cells.length] || SPOTS;
      const gap = 28, pad = Math.max(40, 0.04 * W), xs = spots.map(([x]) => x * W), ys = spots.map(([, y]) => y);
      let need = 1.5 * V;
      for (let i = 0; i < cells.length; i++) {
        need = Math.max(need, (hs[i] + pad) / (1 - ys[i]));
        if (xs[i] < hx + headW + gap && xs[i] + fw > hx) need = Math.max(need, (hy + headH + gap) / ys[i]);
        for (let j = 0; j < cells.length; j++) if (ys[j] > ys[i] && Math.abs(xs[i] - xs[j]) < fw + gap) need = Math.max(need, (hs[i] + gap) / (ys[j] - ys[i]));
      }
      H = Math.ceil(need);
      cells.forEach((c, k) => {
        c.x = xs[k];
        c.top = ys[k] * H;
      });
    }
    inner.style.setProperty("--H", px(H));
    cells.forEach((c, k) => {
      c.h = hs[k];
      c.li.style.left = px(c.x);
      c.li.style.top = px(c.top);
    });
    headRise.a = hy / V - 0.02;
    headRise.b = headRise.a + RISE;
    let prev = headRise.a;
    for (const c of [...cells].sort((p, q) => p.top - q.top || p.x - q.x)) {
      c.a = Math.max((c.top + c.cap.offsetTop) / V - 0.02, prev + STAGGER);
      c.b = c.a + RISE;
      prev = c.a;
    }
    const A = actsNow(), look = A.handoff[0] + ACT_FOCUS.handoff * (A.handoff[1] - A.handoff[0]) - 0.01;
    for (const c of cells) if (c.a < look - 0.08 && c.b > look) c.b = look;
    riseEnd = cells.length ? Math.max(...cells.map((c) => c.b)) : headRise.b;
    for (const c of cells) {
      if (lit?.k === c.k && lit.mode !== "pointer") {
        c.tx = fw / 2;
        c.ty = fh / 2;
      }
      if (!lit || lit.k !== c.k) {
        c.cx = c.tx = fw / 2;
        c.cy = c.ty = fh / 2;
      }
      placeBeam(c);
    }
    written.clear();
    tone = -1;
  };
  function actsNow() {
    const h = H / V;
    const e1 = Math.min(1, h);
    const h0 = Math.max(e1 + 0.05, h - HAND), h1 = Math.max(h0 + 0.1, h);
    return { enter: [0, e1], browse: [e1, h0], handoff: [h0, h1], leave: [h1, h1 + 1] };
  }
  let lit = null, pointer = null, keyboard = false, stopLoop = null;
  const tick = (_, delta) => {
    let moving = false;
    const k = lite ? 1 : 1 - Math.pow(1 - FOLLOW, delta / 16.667);
    for (const c of cells) {
      const dx = c.tx - c.cx, dy = c.ty - c.cy;
      if (!dx && !dy) continue;
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        c.cx = c.tx;
        c.cy = c.ty;
      } else {
        c.cx += dx * k;
        c.cy += dy * k;
        moving = true;
      }
      placeBeam(c);
    }
    if (!moving) {
      stopLoop?.();
      stopLoop = null;
    }
  };
  const wake = () => {
    if (!stopLoop) stopLoop = scope.loop(tick);
  };
  const darken = (c) => {
    if (c.li.classList.contains("is-lit")) {
      c.li.classList.remove("is-lit");
      c.darkAt = performance.now();
    }
  };
  const setLit = (k, mode = "", { instant = false, at = null } = {}) => {
    if (instant) root.classList.add("is-instant");
    if (lit && lit.k !== k) darken(cellOf(lit.k));
    if (k < 0 || !cellOf(k)) {
      if (lit && cellOf(lit.k)) darken(cellOf(lit.k));
      lit = null;
      host.dataset.lit = "-1";
    } else {
      const c = cellOf(k);
      const centred = mode !== "pointer" || !at;
      c.tx = centred ? fw / 2 : at.x;
      c.ty = centred ? fh / 2 : at.y;
      if (instant || !c.li.classList.contains("is-lit") && performance.now() - c.darkAt > 320) {
        c.cx = c.tx;
        c.cy = c.ty;
        placeBeam(c);
      }
      c.li.style.setProperty("--ls", mode === "focus" || mode === "reveal" ? "1.6" : "1");
      c.li.classList.toggle("is-slow", mode === "band");
      c.li.classList.add("is-lit");
      lit = { k, mode };
      host.dataset.lit = String(k);
      wake();
    }
    if (instant) {
      void stage.offsetWidth;
      scope.frame(() => scope.frame(() => root.classList.remove("is-instant")));
    }
  };
  const refocus = () => {
    const c = cells.find((item) => item.el.matches(":focus-visible"));
    if (c) setLit(c.k, "focus");
  };
  cells.forEach((c) => {
    const local = (event) => {
      const r = c.frame.getBoundingClientRect();
      return { x: clamp(event.clientX - r.left, 0, fw), y: clamp(event.clientY - r.top, 0, fh) };
    };
    const onPointer = (event) => {
      if (band || event.pointerType === "touch") return;
      pointer = { x: event.clientX, y: event.clientY };
      const at = local(event);
      if (lit?.k === c.k && lit.mode === "pointer") {
        c.tx = at.x;
        c.ty = at.y;
        wake();
      } else setLit(c.k, "pointer", { at });
    };
    scope.listen(c.frame, "pointerenter", onPointer);
    scope.listen(c.frame, "pointermove", onPointer);
    scope.listen(c.frame, "pointerleave", (event) => {
      if (event.pointerType === "touch") return;
      pointer = null;
      if (lit?.k === c.k && lit.mode === "pointer") {
        setLit(-1);
        refocus();
      }
    });
    scope.listen(c.el, "focus", () => {
      if (keyboard || c.el.matches(":focus-visible")) setLit(c.k, "focus");
    });
    scope.listen(c.el, "blur", () => {
      if (lit?.k === c.k && lit.mode === "focus") setLit(-1);
    });
  });
  scope.listen(window, "keydown", () => {
    keyboard = true;
  }, true);
  scope.listen(window, "pointerdown", () => {
    keyboard = false;
  }, true);
  const picked = new MutationObserver(() => {
    if (lit?.mode === "reveal" && !cellOf(lit.k)?.pic.classList.contains("is-picked")) setLit(-1);
  });
  for (const c of cells) picked.observe(c.pic, { attributes: true, attributeFilter: ["class"] });
  scope.observe(picked);
  let s = 0, lastAct = "", tone = -1, toneStep = -1;
  const paintTone = (t) => {
    if (t === tone) return;
    tone = t;
    write(tint, "opacity", fix(t));
    const ink = mix(C.light, C.ink, smooth(segment(t, 0.35, 0.75)));
    write(stage, "color", `rgb(${ink.join(", ")})`);
    const step = Math.round(t * 48);
    if (step !== toneStep) {
      toneStep = step;
      const [holeG, plugG] = gradients(mix(C.ground, C.after, step / 48));
      stage.style.setProperty("--hole-g", holeG);
      stage.style.setProperty("--plug-g", plugG);
    }
  };
  const bandCheck = (box) => {
    if (lit && (lit.mode === "focus" || lit.mode === "reveal")) return;
    let best = -1, dist = Infinity;
    for (const c of cells) {
      const cy = box.top + c.top + fh / 2;
      if (cy < 0.35 * V || cy > 0.65 * V) continue;
      const d = Math.abs(cy - 0.5 * V);
      if (d < dist) {
        dist = d;
        best = c.k;
      }
    }
    const now = lit?.mode === "band" ? lit.k : -1;
    if (best === now) return;
    if (best >= 0) setLit(best, "band");
    else if (now >= 0) setLit(-1);
  };
  const retarget = (box) => {
    const c = cellOf(lit.k);
    const lx = pointer.x - (box.left + c.x), ly = pointer.y - (box.top + c.top);
    if (lx < 0 || ly < 0 || lx > fw || ly > fh) {
      setLit(-1);
      return;
    }
    c.tx = lx;
    c.ty = ly;
    wake();
  };
  const render = () => {
    V = viewH();
    const box = stage.getBoundingClientRect();
    s = (V - box.top) / V;
    const A = actsNow();
    const act = s < A.enter[1] ? "enter" : s < A.browse[1] ? "browse" : s < A.handoff[1] ? "handoff" : "leave";
    if (act !== lastAct) {
      host.dataset.act = act;
      lastAct = act;
    }
    root.classList.toggle("is-moving", s > headRise.a - 0.2 && s < riseEnd + 0.2);
    if (s > 0 && s < A.enter[1]) sample();
    const hp = outCubic(segment(s, headRise.a, headRise.b));
    write(head, "opacity", fix(hp));
    write(head, "transform", hp >= 1 ? "none" : `translate3d(0,${px(14 * (1 - hp))},0)`);
    for (const c of cells) {
      const p = outCubic(segment(s, c.a, c.b));
      write(c.cap, "opacity", fix(p));
      write(c.cap, "transform", p >= 1 ? "none" : `translate3d(0,${px(14 * (1 - p))},0)`);
      const q = lite ? 1 : inOutSine(segment(s, c.a, c.b));
      write(c.line, "transform", q >= 1 ? "none" : `scaleX(${q.toFixed(4)})`);
    }
    paintTone(segment(s, A.handoff[0], A.handoff[1]));
    if (band) bandCheck(box);
    else if (lit?.mode === "pointer" && pointer) retarget(box);
  };
  let sampled = false;
  const setLite = (on) => {
    lite = on;
    root.classList.toggle("is-lite", on);
    written.clear();
    render();
  };
  function sample() {
    if (sampled || lite) return;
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
        if (frames && sum / frames > 28) setLite(true);
      }
    });
  }
  measure();
  const progress = passProgress(scope, stage, render, { smooth: 0 });
  const relayout = () => {
    measure();
    render();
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
  const watch = new ResizeObserver(check);
  watch.observe(root);
  scope.observe(watch);
  scope.listen(window, "resize", check);
  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  render();
  const scrollFor = (at) => stage.getBoundingClientRect().top + window.scrollY - V + at * V;
  const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
  const position = (id) => {
    V = viewH();
    const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
    const span = actsNow()[name];
    if (!Array.isArray(span) || at === void 0) return null;
    return Math.max(0, scrollFor(span[0] + at * (span[1] - span[0])));
  };
  const locate = (id) => {
    if (lit) setLit(-1, "", { instant: true });
    return position(id);
  };
  const goTo = (top) => {
    window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    render();
    progress.refresh();
  };
  const cellView = (k) => {
    const want = position("browse"), c = cellOf(k), top = stage.getBoundingClientRect().top + window.scrollY + c.top, m = 0.06 * V;
    const low = top + c.h + m - V, high = top - m;
    return low <= high ? clamp(want, low, high) : high;
  };
  return {
    refresh() {
      known = `${root.clientWidth}x${viewH()}`;
      relayout();
    },
    reveal(path) {
      const m = /^projects\.(\d+)\.(\w+)/.exec(path);
      if (m && cellOf(+m[1])) {
        const k = +m[1];
        goTo(cellView(k));
        if (m[2] === "media") setLit(k, "reveal", { instant: true });
        else if (lit) setLit(-1, "", { instant: true });
        return;
      }
      if (lit) setLit(-1, "", { instant: true });
      goTo(position("names-in"));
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
  COUNT,
  PREVIEWS,
  SPOTS,
  SPOTS_BY,
  css,
  darkOf,
  followOf,
  radiusOf,
  setup,
  timeline
};
