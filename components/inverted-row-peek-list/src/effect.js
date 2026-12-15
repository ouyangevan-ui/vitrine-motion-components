import { clamp, outQuad, outCubic, segment } from "./runtime/ease.js";
const COUNT = 8;
const PEEK_ROW = 2;
const NARROW = 720;
const SHORT = 520;
const BAND = [0.92, 0.72];
const EASE = "cubic-bezier(.16,1,.3,1)";
const BACK = "cubic-bezier(.4,0,.2,1)";
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const viewH = () => document.documentElement.clientHeight || window.innerHeight;
const px = (n) => `${n.toFixed(1)}px`;
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const peekOf = (motion) => clamp(num(motion?.peekMs, 400), 200, 800);
const H_REF = 1.2473;
const REF = [["enter", 0, 1], ["browse", 1, H_REF], ["leave", H_REF, 1 + H_REF]];
function timeline() {
  return REF.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { enter: 0.95, browse: 0.3, leave: 0.05 };
const PREVIEWS = [
  { id: "list", act: "browse", at: 0.3, label: "" },
  { id: "peek", act: "browse", at: 0.3, label: "" }
];
const SERIF = '"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Times New Roman","Songti SC","STSong","SimSun",serif';
const SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
const css = `
:host{--fs:${SERIF};--fb:${SANS}}
.sec{position:relative;overflow-x:clip;background:var(--ground,#1236c4);color:var(--light,#f7f7f2);font-family:var(--fb);padding:var(--py,72px) var(--mx,22px)}
.wrap{position:relative}
.head{display:flex;align-items:baseline;justify-content:space-between;gap:24px;margin:0 0 var(--hg,27px);font-family:var(--fb);font-weight:500;
  font-size:12px;line-height:1.3;letter-spacing:.12em;text-transform:uppercase;color:var(--light,#f7f7f2)}
.heading{margin:0;min-inline-size:0;font:inherit;letter-spacing:inherit;text-transform:inherit;overflow-wrap:anywhere}
.count{flex:none;font-variant-numeric:tabular-nums;letter-spacing:.06em}
.list{position:relative;list-style:none;margin:0;padding:0}
.item{position:relative;margin:0;padding:0}
.row{position:relative;display:block;block-size:var(--rh,117px);color:var(--light,#f7f7f2);text-decoration:none;overflow:clip;-webkit-tap-highlight-color:transparent}
a.row{cursor:pointer}
.root .row:focus-visible{outline:2px solid var(--ground,#1236c4);outline-offset:-7px}
.fill{position:absolute;inset:0 calc(var(--mx,22px) * -1);background:var(--light,#f7f7f2);transform:scaleY(0);transform-origin:50% 100%;pointer-events:none;transition:transform 250ms ${BACK}}
.line{position:absolute;inset-inline:0;top:0;block-size:1px;background:var(--light,#f7f7f2);opacity:.3;transform-origin:50% 50%;pointer-events:none}
.line.bot{top:auto;bottom:0}
.meta{display:contents}
.type,.year{position:absolute;bottom:var(--sb,21px);margin:0;font-family:var(--fb);font-weight:400;font-size:12px;line-height:1.3;letter-spacing:.08em;
  text-transform:uppercase;white-space:nowrap;color:var(--light,#f7f7f2);transition:color 250ms ease}
.type{left:0}
.year{right:0;font-variant-numeric:tabular-nums}
.mid{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.nm{position:relative;flex:none;transition:transform 250ms ${BACK}}
.name{display:block;font-family:var(--fs);font-weight:400;font-size:var(--ns,86px);line-height:1;letter-spacing:-.015em;white-space:nowrap;
  color:var(--light,#f7f7f2);transition:color 250ms ease}
.peek{position:absolute;left:calc(100% + var(--gap,17px));top:50%;inline-size:var(--pw,125px);block-size:var(--ph,94px);margin-block-start:calc(var(--ph,94px) / -2);
  border-radius:2px;clip-path:inset(0 50% 0 50%);transition:clip-path 250ms ${BACK}}
.is-on .fill{transform:none;transition:transform 300ms ${EASE}}
.is-on .name,.is-on .type,.is-on .year{color:var(--ground,#1236c4);transition:color 200ms ease}
.is-on .nm{transform:translateX(calc(var(--shift,71px) * -1));transition:transform var(--pk,400ms) ${EASE}}
.is-on .peek{clip-path:inset(0 0% 0 0%);transition:clip-path var(--pk,400ms) ${EASE}}

.is-narrow .row{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;align-content:center;column-gap:16px;row-gap:8px;
  block-size:auto;min-block-size:var(--rh,110px);padding-block:14px}
.is-narrow .mid,.is-narrow .nm{display:contents}
.is-narrow .name{grid-column:1;grid-row:1;align-self:end;white-space:normal;overflow-wrap:anywhere;line-height:1.04;text-wrap:balance}
.is-narrow .meta{display:flex;grid-column:1;grid-row:2;flex-wrap:wrap;align-items:baseline;column-gap:14px;row-gap:2px;min-inline-size:0}
.is-narrow .type,.is-narrow .year{position:static;white-space:normal;overflow-wrap:anywhere}
.is-narrow .peek,.is-narrow .is-on .peek{position:relative;left:auto;top:auto;margin:0;grid-column:2;grid-row:1 / span 2;align-self:center;
  inline-size:var(--tw,86px);block-size:var(--th,64px);clip-path:none;transition:none}

.is-still *,.is-still *::before,.is-still *::after,.no-tr *,.no-tr *::before,.no-tr *::after{transition:none!important}

.is-lite .fill{transform:none;opacity:0;transition:none}
.is-lite .is-on .fill{opacity:1}
.is-lite .peek,.is-lite .nm,.is-lite .name,.is-lite .type,.is-lite .year,.is-lite .is-on .peek,.is-lite .is-on .nm,
.is-lite .is-on .name,.is-lite .is-on .type,.is-lite .is-on .year{transition:none}
`;
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, href, slot } = context;
  const str = (path) => String(readAt(config, path) ?? "");
  const has = (path) => Boolean(str(path).trim());
  const still = reduced || viewH() < SHORT;
  const PEEK = peekOf(motion), RISE = motion.rise !== false;
  const fontName = (value) => String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
  const roles = [["--fs", config.font?.serif, "serif", SERIF], ["--fb", config.font?.body, "body", SANS]];
  for (const [prop, value, role, stack] of roles) {
    const name = fontName(value);
    host.style.setProperty(prop, name ? `"${name}", var(--site-font-${role}, ${stack})` : `var(--site-font-${role}, ${stack})`);
  }
  scope.add(() => {
    for (const [prop] of roles) host.style.removeProperty(prop);
    for (const key of ["mode", "act", "active", "pinned", "quality", "forced"]) delete host.dataset[key];
  });
  root.classList.toggle("is-still", still);
  root.style.setProperty("--pk", `${PEEK}ms`);
  const sec = make("section", "sec");
  const secName = str("heading").trim();
  if (secName) sec.setAttribute("aria-label", secName);
  const wrap = make("div", "wrap");
  wrap.dataset.actBlock = "leave";
  const given = Array.isArray(config.items) ? config.items.slice(0, COUNT) : [];
  if (has("heading")) {
    const head = make("div", "head");
    head.append(text("h2", "heading", "heading"));
    const named = given.filter((it) => String(it?.name ?? "").trim()).length;
    if (motion.count === true && named > 0) head.append(make("span", "count", `(${String(named).padStart(2, "0")})`));
    wrap.append(head);
  }
  const list = make("ul", "list");
  list.setAttribute("role", "list");
  list.dataset.actBlock = "browse";
  const hidden = (node) => {
    node.setAttribute("aria-hidden", "true");
    return node;
  };
  const rows = given.map((_, k) => {
    const base = `items.${k}`;
    const li = make("li", "item");
    if (k === 0) li.dataset.actBlock = "enter";
    const link = href(`${base}.link`);
    const row = make(link ? "a" : "div", "row");
    if (link) row.setAttribute("href", link);
    else row.tabIndex = 0;
    row.dataset.k = String(k);
    const fill = hidden(make("span", "fill"));
    const line = hidden(make("span", "line"));
    row.append(line);
    const bot = k === given.length - 1 ? hidden(make("span", "line bot")) : null;
    if (bot) row.append(bot);
    const meta = make("div", "meta");
    const type = has(`${base}.type`) ? text("span", "type", `${base}.type`) : null;
    const year = has(`${base}.year`) ? text("span", "year", `${base}.year`) : null;
    if (type) meta.append(type);
    if (year) meta.append(year);
    const mid = make("div", "mid");
    const nm = make("div", "nm");
    const name = text("span", "name", `${base}.name`);
    const peek = slot(`${base}.media`, { className: "peek" });
    nm.append(name, peek);
    mid.append(nm);
    row.append(meta, mid);
    li.append(fill, row);
    list.append(li);
    return { k, li, row, fill, line, bot, type, year, name, nm, peek, y: 0, h: 0 };
  });
  wrap.append(list);
  sec.append(wrap);
  root.append(sec);
  scope.listen(root, "click", (event) => {
    const a = event.target.closest?.("a");
    if (a && a.getAttribute("href") === "#") event.preventDefault();
  });
  const written = /* @__PURE__ */ new Map();
  const write = (node, prop, value) => {
    if (!node) return;
    let store = written.get(node);
    if (!store) {
      store = {};
      written.set(node, store);
    }
    if (store[prop] === value) return;
    store[prop] = value;
    node.style[prop] = value;
  };
  const set = (name, value) => root.style.setProperty(name, typeof value === "number" ? px(value) : value);
  let active = -1, hoverK = -1, focusK = -1, lastBy = "", soft = -1, pinned = -1, lite = false;
  const setActive = (k, how = "animate") => {
    const next = rows[k] ? k : -1;
    if (next === active) return;
    if (how !== "animate") root.classList.add("no-tr");
    if (active >= 0) rows[active].li.classList.remove("is-on");
    active = next;
    if (next >= 0) rows[next].li.classList.add("is-on");
    if (how !== "animate") {
      void root.offsetHeight;
      root.classList.remove("no-tr");
    }
    host.dataset.active = String(next);
  };
  const pick = () => {
    if (pinned >= 0) return pinned;
    if (lastBy === "hover" && hoverK >= 0) return hoverK;
    if (lastBy === "focus" && focusK >= 0) return focusK;
    if (hoverK >= 0) return hoverK;
    if (focusK >= 0) return focusK;
    return soft;
  };
  const sync = () => setActive(pick(), still || lite ? "instant" : "animate");
  host.dataset.active = "-1";
  host.dataset.pinned = "-1";
  rows.forEach((it, k) => {
    scope.listen(it.row, "pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      hoverK = k;
      lastBy = "hover";
      soft = -1;
      sync();
    });
    scope.listen(it.row, "pointerleave", () => {
      if (hoverK === k) {
        hoverK = -1;
        sync();
      }
    });
  });
  scope.listen(list, "focusin", (event) => {
    const row = event.target.closest?.(".row");
    if (!row) return;
    let keyboard = true;
    try {
      keyboard = row.matches(":focus-visible");
    } catch {
    }
    if (!keyboard) return;
    focusK = Number(row.dataset.k);
    lastBy = "focus";
    soft = -1;
    sync();
  });
  scope.listen(list, "focusout", (event) => {
    const row = event.target.closest?.(".row");
    if (row && focusK === Number(row.dataset.k)) {
      focusK = -1;
      sync();
    }
  });
  const pickWatch = new MutationObserver(() => {
    if (pinned >= 0 && !rows[pinned]?.peek.classList.contains("is-picked")) {
      pinned = -1;
      host.dataset.pinned = "-1";
      sync();
    }
  });
  for (const it of rows) pickWatch.observe(it.peek, { attributes: true, attributeFilter: ["class"] });
  scope.observe(pickWatch);
  const pickNone = () => {
    pinned = -1;
    host.dataset.pinned = "-1";
    for (const node of root.querySelectorAll(".is-picked")) node.classList.remove("is-picked");
  };
  const setLite = (on) => {
    lite = on;
    root.classList.toggle("is-lite", on);
    host.dataset.quality = still ? "static" : on ? "simplified" : "full";
  };
  host.dataset.quality = still ? "static" : "full";
  let V = viewH(), W = 0, narrow = false, rh = 117, listH = 0;
  let A = { enter: [0, 1], browse: [1, 1.25], leave: [1.25, 2.25] };
  const computeActs = () => {
    const h = sec.offsetHeight / V;
    const B = Math.max(h, 1.05);
    A = { enter: [0, 1], browse: [1, B], leave: [B, Math.max(1 + h, B + 0.1)] };
  };
  let forced = null;
  const force = (y) => {
    if (still || !RISE) return;
    forced = { y, until: performance.now() + 1500, seen: false };
  };
  const paintRow = (it, p, lineNode = it.line) => {
    write(lineNode, "transform", p >= 1 ? "" : `scaleX(${outQuad(segment(p, 0, 0.85)).toFixed(4)})`);
    if (lineNode !== it.line) return;
    const e = outCubic(segment(p, 0.1, 1));
    write(it.name, "transform", p >= 1 ? "" : `translate3d(0,${((1 - e) * 0.4 * (it.h || rh)).toFixed(1)}px,0)`);
    const o = p >= 1 ? "" : segment(p, 0.4, 1).toFixed(3);
    write(it.type, "opacity", o);
    write(it.year, "opacity", o);
  };
  const sAt = (top) => (V - top) / V;
  const actAt = (s) => s <= A.enter[1] + 1e-3 ? "enter" : s <= A.browse[1] + 1e-3 ? "browse" : "leave";
  const update = () => {
    V = viewH();
    const box = sec.getBoundingClientRect();
    if (forced) {
      if (!forced.seen) {
        if (Math.abs(window.scrollY - forced.y) <= 2) forced.seen = true;
        else if (performance.now() > forced.until) forced = null;
      } else if (box.bottom <= 0 || box.top >= V) forced = null;
    }
    const full = still || !RISE || Boolean(forced);
    const top = list.getBoundingClientRect().top, band = (BAND[0] - BAND[1]) * V;
    for (const it of rows) paintRow(it, full ? 1 : clamp((BAND[0] * V - (top + it.y)) / band));
    const last = rows.at(-1);
    if (last?.bot) paintRow(last, full ? 1 : clamp((BAND[0] * V - (top + listH)) / band), last.bot);
    const value = forced ? forced.seen ? "held" : "pending" : "scroll";
    if (host.dataset.forced !== value) host.dataset.forced = value;
    const name = actAt(sAt(box.top));
    if (host.dataset.act !== name) host.dataset.act = name;
  };
  const measure = () => {
    W = root.clientWidth || 1;
    V = viewH();
    narrow = W < NARROW;
    root.classList.toggle("is-narrow", narrow);
    host.dataset.mode = still ? "still" : narrow ? "narrow" : "wide";
    const mx = narrow ? Math.max(16, 0.04 * W) : Math.max(12, 0.015 * W);
    rh = Math.max(0.13 * V, 96);
    const gap = 0.012 * W, ph = 0.8 * rh, pw = ph * 4 / 3;
    set("--mx", mx);
    set("--py", Math.max(40, 0.08 * V));
    set("--hg", narrow ? 20 : Math.max(20, 0.03 * V));
    set("--rh", rh);
    set("--sb", 0.18 * rh);
    set("--gap", gap);
    set("--ph", ph);
    set("--pw", pw);
    set("--shift", (gap + pw) / 2);
    set("--tw", 0.22 * W);
    set("--th", 0.22 * W * 0.75);
    const baseSize = narrow ? 0.1 * W : Math.min(0.06 * W, 96, 0.78 * rh);
    set("--ns", baseSize);
    for (const it of rows) it.name.style.fontSize = "";
    if (!narrow) {
      const inner = W - 2 * mx, pad = Math.max(16, 0.02 * W);
      const sizes2 = rows.map((it) => [it.name.offsetWidth, it.type?.offsetWidth || 0, it.year?.offsetWidth || 0]);
      rows.forEach((it, k) => {
        const [nameW, typeW, yearW] = sizes2[k];
        const room = inner - 2 * (Math.max(typeW, yearW) + pad) - (gap + pw);
        if (nameW > room && nameW > 0) it.name.style.fontSize = px(Math.max(baseSize * 0.3, baseSize * Math.max(room, 0) / nameW));
      });
    }
    for (const it of rows) {
      it.y = it.li.offsetTop;
      it.h = it.row.offsetHeight;
    }
    listH = list.offsetHeight;
    written.clear();
    for (const it of rows) for (const node of [it.line, it.bot, it.name, it.type, it.year]) if (node) {
      node.style.transform = "";
      node.style.opacity = "";
    }
    computeActs();
    update();
  };
  const gaps = [];
  let stopLoop = null, lastScroll = 0;
  const tick = (_, delta) => {
    update();
    if (!still && !lite && delta < 120) {
      gaps.push(delta);
      if (gaps.length > 20) gaps.shift();
      if (gaps.length === 20 && gaps.reduce((a, b) => a + b, 0) / 20 > 34) {
        gaps.length = 0;
        setLite(true);
      }
    }
    if (performance.now() - lastScroll > 200) {
      stopLoop?.();
      stopLoop = null;
      gaps.length = 0;
    }
  };
  scope.listen(window, "scroll", () => {
    lastScroll = performance.now();
    if (!stopLoop) stopLoop = scope.loop(tick);
  }, { passive: true });
  measure();
  const relayout = () => {
    const y = window.scrollY;
    measure();
    if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
    update();
  };
  let known = `${root.clientWidth}x${viewH()}`;
  const check = () => {
    const now = `${root.clientWidth}x${viewH()}`;
    if (now === known) return;
    known = now;
    if (!reduced && viewH() < SHORT !== still) {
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
  const absTop = (node) => node.getBoundingClientRect().top + window.scrollY;
  const reach = (y) => Math.max(0, Math.min(y, document.documentElement.scrollHeight - viewH()));
  const scrollFor = (s) => absTop(sec) - V + s * V;
  const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
  const locate = (id) => {
    check();
    const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
    const span = A[name];
    if (!Array.isArray(span) || at === void 0) return null;
    pickNone();
    hoverK = -1;
    focusK = -1;
    lastBy = "";
    soft = id === "peek" && rows[PEEK_ROW] ? PEEK_ROW : -1;
    setActive(soft, "instant");
    computeActs();
    const y = reach(scrollFor(span[0] + at * (span[1] - span[0])));
    force(y);
    update();
    return y;
  };
  return {
    refresh() {
      known = `${root.clientWidth}x${viewH()}`;
      relayout();
    },
    reveal(path) {
      const m = /^items\.(\d+)\.(\w+)$/.exec(String(path));
      if (!m || !rows.length) {
        const y2 = reach(scrollFor(A.enter[0] + ACT_FOCUS.enter * (A.enter[1] - A.enter[0])));
        force(y2);
        window.scrollTo({ top: y2, behavior: "instant" });
        update();
        return;
      }
      const k = clamp(Number(m[1]), 0, rows.length - 1), it = rows[k];
      if (m[2] === "media") {
        pinned = k;
        host.dataset.pinned = String(k);
        soft = -1;
        setActive(k, "instant");
      }
      const y = reach(absTop(it.li) + it.h / 2 - viewH() / 2);
      force(y);
      window.scrollTo({ top: y, behavior: "instant" });
      update();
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
  COUNT,
  PEEK_ROW,
  PREVIEWS,
  css,
  peekOf,
  setup,
  timeline
};
