import { whenInView } from "./runtime/in-view.js";
const COUNT = 6;
const MIN_CARD = 260;
const PEEK = 1.15;
const DRAG_START = 6;
const RUBBER = 0.35;
const FLING = 0.18;
const FLING_CAP = 3e3;
const BUMP = 16, BUMP_MS = 360;
const OUT = "cubic-bezier(.16,1,.3,1)";
const NS = "http://www.w3.org/2000/svg";
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const easeOut = (p) => 1 - Math.pow(1 - p, 4);
const easeInOut = (p) => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
const pad2 = (n) => String(n).padStart(2, "0");
const css = `
.wrap{--u:1vw;--pad:max(clamp(20px,calc(8*var(--u)),160px),calc(50*var(--u) - 680px));--gap:clamp(12px,calc(1.4*var(--u)),22px);
  container-type:inline-size;background:var(--ground,#f3f2ef);color:var(--ink,#1b1d21)}
@supports (width:1cqw){.wrap{--u:1cqw}}
.inner{padding-block:clamp(64px,calc(9*var(--u)),140px)}
.head{display:grid;justify-items:start;gap:clamp(10px,calc(1.2*var(--u)),18px);padding-inline:var(--pad);margin-block-end:clamp(32px,calc(4.2*var(--u)),64px)}
.label{margin:0;font-size:clamp(12px,calc(.9*var(--u)),14px);letter-spacing:.12em;text-transform:uppercase;line-height:1.4;overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:20ch;font-size:clamp(30px,calc(4.2*var(--u)),64px);font-weight:500;line-height:1.08;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.rail{position:relative;overflow:hidden;overflow:clip;touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none}
.rail.is-held{cursor:grabbing}
.rail:focus-visible{outline:2px solid var(--accent,#1b1d21);outline-offset:-2px}
.track{display:flex;align-items:stretch;gap:var(--gap);padding-inline-start:var(--pad);padding-block:3px}
.card{flex:none;display:flex;inline-size:var(--cw,320px);min-inline-size:0}
.sheet{flex:1 1 auto;display:flex;flex-direction:column;gap:clamp(20px,calc(2*var(--u)),32px);min-inline-size:0;margin:0;padding:clamp(20px,calc(2*var(--u)),32px);
  background:var(--paper,#fff);border:1px solid var(--line,#d6d4ce);border-radius:clamp(14px,calc(1.3*var(--u)),22px)}
.top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;min-inline-size:0}
.mark{flex:none;inline-size:clamp(28px,calc(2.4*var(--u)),38px);block-size:auto;fill:var(--accent,#1b1d21)}
.tag{min-inline-size:0;padding:.38em .9em;border:1px solid var(--line,#d6d4ce);border-radius:999px;font-size:clamp(11px,calc(.8*var(--u)),13px);letter-spacing:.04em;line-height:1.3;text-align:center;overflow-wrap:anywhere}
.quote{margin:0;font-size:clamp(16px,calc(1.2*var(--u)),20px);line-height:1.5;overflow-wrap:anywhere}
.who{display:flex;align-items:center;gap:14px;min-inline-size:0;margin-block-start:auto}
.slot.face{flex:none;inline-size:clamp(40px,calc(3.4*var(--u)),52px);aspect-ratio:1;border-radius:50%}
.names{display:grid;gap:2px;min-inline-size:0}
.name{margin:0;font-size:clamp(14px,calc(1*var(--u)),16px);font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.role{margin:0;font-size:clamp(13px,calc(.9*var(--u)),14px);line-height:1.35;color:color-mix(in srgb,var(--ink,#1b1d21) 62%,var(--paper,#fff));overflow-wrap:anywhere}
.bar{display:flex;align-items:center;gap:clamp(12px,calc(1.6*var(--u)),28px);padding-inline:var(--pad);margin-block-start:clamp(24px,calc(3*var(--u)),44px)}
.line{position:relative;flex:1 1 auto;min-inline-size:48px;block-size:3px;background:linear-gradient(var(--line,#d6d4ce),var(--line,#d6d4ce)) center/100% 1px no-repeat;transform-origin:0 50%}
.thumb{position:absolute;inset-block:0;inset-inline-start:0;inline-size:var(--tw,30%);border-radius:3px;background:var(--accent,#1b1d21)}
.count{flex:none;margin:0;font-size:clamp(13px,calc(.9*var(--u)),15px);font-variant-numeric:tabular-nums;letter-spacing:.06em;line-height:1.2;white-space:nowrap}
.nav{flex:none;display:flex;gap:10px}
.arrow{--b:clamp(48px,calc(3.6*var(--u)),56px);display:grid;place-items:center;inline-size:var(--b);block-size:var(--b);padding:0;
  border:1px solid var(--line,#d6d4ce);border-radius:50%;background:var(--paper,#fff);color:var(--ink,#1b1d21);cursor:pointer;transition:opacity .3s,border-color .2s}
.arrow:hover{border-color:var(--ink,#1b1d21)}
.arrow[aria-disabled="true"]{opacity:.38;cursor:default}
.arrow:focus-visible{outline:2px solid var(--accent,#1b1d21);outline-offset:3px}
.arrow>svg{inline-size:40%;block-size:40%;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.prev>svg{transform:scaleX(-1)}
.is-whole .bar{display:none}
.is-whole .rail{cursor:auto}

.head>*{opacity:0;transform:translateY(20px);transition:opacity .8s ${OUT},transform .8s ${OUT}}
.head>.heading{transition-delay:.08s}
.sheet{opacity:0;transform:translateY(36px);transition:opacity .7s ${OUT},transform .7s ${OUT};transition-delay:var(--wait,0s)}
.line{transform:scaleX(0);transition:transform .9s ${OUT} .25s}
.count,.nav{opacity:0;transition:opacity .5s ${OUT} .55s}
.is-in .head>*,.is-in .sheet{opacity:1;transform:none}
.is-in .line{transform:none}
.is-in .count,.is-in .nav{opacity:1}
.snap,.snap *{transition:none!important}

.is-still .head>*,.is-still .sheet{opacity:1;transform:none}
.is-still .rail{overflow:visible;cursor:auto;touch-action:auto;-webkit-user-select:auto;user-select:auto}
.is-still .track{display:grid;grid-template-columns:minmax(0,1fr);padding-inline:var(--pad)}
.is-still .card{inline-size:auto}
@container (min-width:640px){.is-still .track{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (min-width:1000px){.is-still .track{grid-template-columns:repeat(3,minmax(0,1fr))}}
`;
const icon = (box, path, className) => {
  const svg = document.createElementNS(NS, "svg"), line = document.createElementNS(NS, "path");
  svg.setAttribute("viewBox", box);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  if (className) svg.setAttribute("class", className);
  line.setAttribute("d", path);
  svg.append(line);
  return svg;
};
const QUOTE = "M2 30V18C2 9.6 6.6 3.6 14.6 1.6l1.4 4C11.8 7 9.6 10 9.4 14H16v16H2Zm22 0V18c0-8.4 4.6-14.4 12.6-16.4l1.4 4C33.8 7 31.6 10 31.4 14H38v16H24Z";
const ARROW = "M5 12h14M13 6l6 6-6 6";
function setup({ root, scope, reduced, motion, config, make, text, slot }) {
  const count = Math.round(clamp(motion.count, 2, Math.min(COUNT, config.cards?.length || COUNT)));
  const wrap = make("div", "wrap" + (reduced ? " is-still" : "")), inner = make("div", "inner");
  if (config.label || config.heading) {
    const head = make("header", "head");
    if (config.label) head.append(text("p", "label", "label"));
    if (config.heading) head.append(text("h2", "heading", "heading"));
    inner.append(head);
  }
  const rail = make("div", "rail"), track = make("div", "track");
  rail.setAttribute("role", "region");
  rail.setAttribute("aria-roledescription", "carousel");
  rail.setAttribute("aria-label", "Quotes");
  const cards = Array.from({ length: count }, (_, k) => {
    const item = config.cards?.[k] || {};
    const card = make("article", `card c${k + 1}`), sheet = make("figure", "sheet");
    card.setAttribute("aria-label", `Quote ${k + 1} of ${count}`);
    sheet.style.setProperty("--wait", (0.12 + k * motion.stagger).toFixed(3) + "s");
    const top = make("div", "top");
    top.append(icon("0 0 40 32", QUOTE, "mark"));
    if (item.tag) top.append(text("span", "tag", `cards.${k}.tag`));
    sheet.append(top);
    if (item.quote) sheet.append(text("blockquote", "quote", `cards.${k}.quote`));
    const who = make("figcaption", "who");
    who.append(slot(`cards.${k}.avatar`, { className: "face" }));
    if (item.name || item.role) {
      const names = make("div", "names");
      if (item.name) names.append(text("p", "name", `cards.${k}.name`));
      if (item.role) names.append(text("p", "role", `cards.${k}.role`));
      who.append(names);
    }
    sheet.append(who);
    card.append(sheet);
    track.append(card);
    return { card, shown: 1 };
  });
  rail.append(track);
  inner.append(rail);
  wrap.append(inner);
  root.append(wrap);
  if (reduced) return {};
  const bar = make("div", "bar"), line = make("div", "line"), thumb = make("i", "thumb");
  line.setAttribute("aria-hidden", "true");
  line.append(thumb);
  const pager = make("p", "count"), now = document.createTextNode("01"), total = document.createTextNode("01");
  pager.setAttribute("aria-live", "polite");
  pager.append(now, document.createTextNode(" / "), total);
  const nav = make("div", "nav");
  const button = (name, words) => {
    const node = make("button", `arrow ${name}`);
    node.type = "button";
    node.setAttribute("aria-label", words);
    node.append(icon("0 0 24 24", ARROW));
    return node;
  };
  const prev = button("prev", "Previous"), next = button("next", "Next");
  nav.append(prev, next);
  bar.append(line, pager, nav);
  inner.append(bar);
  let view = 0, cardWidth = 0, step = 0, far = 0, stops = [0], whole = true, lineWidth = 0, thumbWidth = 0, measuredFor = "";
  let at = 0, offset = 0, shift = 0, tween = null, bump = null, grip = null, dragged = false, played = false, stopLoop = null;
  const draw = () => {
    const shown = offset + shift;
    track.style.transform = `translateX(${(-shown).toFixed(2)}px)`;
    const p = far > 0 ? clamp(shown / far, 0, 1) : 0;
    thumb.style.transform = `translateX(${((lineWidth - thumbWidth) * p).toFixed(2)}px)`;
    const dim = clamp(motion.dim, 0, 0.8);
    cards.forEach((entry, k) => {
      const left = k * step - shown, right = left + cardWidth;
      const inside = clamp((Math.min(right, view) - Math.max(left, 0)) / cardWidth, 0, 1);
      const value = 1 - dim * (1 - inside);
      if (Math.abs(value - entry.shown) > 1e-3) {
        entry.card.style.opacity = value.toFixed(3);
        entry.shown = value;
      }
    });
  };
  const label = () => {
    now.nodeValue = pad2(at + 1);
    prev.setAttribute("aria-disabled", String(at === 0));
    next.setAttribute("aria-disabled", String(at === stops.length - 1));
  };
  const measure = (force) => {
    const key = `${wrap.clientWidth}|${line.clientWidth}`;
    if (!force && key === measuredFor) return;
    const style = getComputedStyle(track);
    const pad = parseFloat(style.paddingInlineStart) || 0, gap = parseFloat(style.columnGap) || 0;
    view = Math.max(1, wrap.clientWidth - 2 * pad);
    const fit = Math.floor((view + gap) / (MIN_CARD + gap));
    const lanes = fit >= 2 ? Math.min(Math.round(motion.lanes), fit) : PEEK;
    track.style.setProperty("--cw", Math.max(1, (view + gap) / lanes - gap).toFixed(3) + "px");
    const first = cards[0].card.getBoundingClientRect(), second = cards[1].card.getBoundingClientRect(), last = cards[count - 1].card.getBoundingClientRect();
    cardWidth = Math.max(1, first.width);
    step = second.left - first.left;
    far = Math.max(0, last.right - first.left - view);
    const many = far > 0.5 ? Math.ceil(far / step - 0.01) + 1 : 1;
    stops = Array.from({ length: many }, (_, i) => i === many - 1 ? far : i * step);
    whole = many === 1;
    wrap.classList.toggle("is-whole", whole);
    if (whole) rail.removeAttribute("tabindex");
    else rail.tabIndex = 0;
    lineWidth = line.clientWidth;
    thumbWidth = whole ? lineWidth : lineWidth * view / (far + view);
    thumb.style.setProperty("--tw", thumbWidth.toFixed(2) + "px");
    total.nodeValue = pad2(many);
    at = Math.min(at, many - 1);
    tween = null;
    bump = null;
    shift = 0;
    if (!grip?.moving) offset = stops[at];
    label();
    draw();
    measuredFor = `${wrap.clientWidth}|${line.clientWidth}`;
  };
  const tick = () => {
    const time = performance.now();
    let busy = false;
    if (tween) {
      const p = Math.min(1, (time - tween.start) / tween.span);
      offset = tween.from + (tween.to - tween.from) * easeOut(p);
      if (p >= 1) tween = null;
      else busy = true;
    }
    shift = 0;
    if (bump) {
      const p = Math.min(1, (time - bump.start) / BUMP_MS);
      const reach = p < 0.3 ? 1 - Math.pow(1 - p / 0.3, 3) : 1 - easeInOut((p - 0.3) / 0.7);
      shift = bump.side * BUMP * reach;
      if (p >= 1) {
        bump = null;
        shift = 0;
      } else busy = true;
    }
    draw();
    if (!busy && stopLoop) {
      stopLoop();
      stopLoop = null;
    }
  };
  const run = () => {
    if (!stopLoop) stopLoop = scope.loop(tick);
  };
  const to = (index, { instant = false } = {}) => {
    at = clamp(index, 0, stops.length - 1);
    label();
    if (instant) {
      tween = null;
      bump = null;
      shift = 0;
      offset = stops[at];
      draw();
      return;
    }
    tween = { from: offset, to: stops[at], start: performance.now(), span: clamp(motion.duration, 0.25, 1.2) * 1e3 };
    run();
  };
  const kick = (side) => {
    bump = { side, start: performance.now() };
    run();
  };
  const go = (delta) => {
    if (whole) return;
    const want = at + delta;
    if (want < 0 || want > stops.length - 1) kick(delta > 0 ? 1 : -1);
    else to(want);
  };
  const play = () => {
    if (played) return;
    played = true;
    wrap.classList.add("is-in");
  };
  whenInView(scope, wrap, { amount: 0.2, enter: play });
  whenInView(scope, wrap, { amount: 0.01, margin: "0px 0px -50% 0px", enter: play });
  scope.listen(wrap, "focusin", play);
  scope.listen(prev, "click", () => go(-1));
  scope.listen(next, "click", () => go(1));
  scope.listen(rail, "keydown", (event) => {
    if (whole || event.altKey || event.ctrlKey || event.metaKey) return;
    const last = stops.length - 1;
    if (event.key === "ArrowRight") go(1);
    else if (event.key === "ArrowLeft") go(-1);
    else if (event.key === "Home") {
      if (at === 0) kick(-1);
      else to(0);
    } else if (event.key === "End") {
      if (at === last) kick(1);
      else to(last);
    } else return;
    event.preventDefault();
  });
  scope.listen(rail, "pointerdown", (event) => {
    if (whole || event.pointerType === "mouse" && event.button !== 0) return;
    grip = { id: event.pointerId, x: event.clientX, y: event.clientY, from: offset, moving: false, trail: [] };
  });
  scope.listen(rail, "pointermove", (event) => {
    if (!grip || event.pointerId !== grip.id) return;
    if (!grip.moving) {
      const dx = Math.abs(event.clientX - grip.x), dy = Math.abs(event.clientY - grip.y);
      if (dy > DRAG_START && dy >= dx) {
        grip = null;
        return;
      }
      if (dx < DRAG_START || dx <= dy) return;
      grip.moving = true;
      grip.x = event.clientX;
      tween = null;
      bump = null;
      shift = 0;
      grip.from = offset;
      rail.classList.add("is-held");
      try {
        rail.setPointerCapture(event.pointerId);
      } catch {
      }
    }
    const raw = grip.from - (event.clientX - grip.x);
    offset = raw < 0 ? raw * RUBBER : raw > far ? far + (raw - far) * RUBBER : raw;
    const time = performance.now();
    grip.trail.push([time, event.clientX]);
    while (grip.trail.length > 2 && time - grip.trail[0][0] > 100) grip.trail.shift();
    draw();
  });
  const release = (event) => {
    if (!grip || event.pointerId !== grip.id) return;
    const held = grip;
    grip = null;
    rail.classList.remove("is-held");
    if (!held.moving) return;
    dragged = true;
    scope.later(() => {
      dragged = false;
    }, 60);
    const time = performance.now(), first = held.trail[0], last = held.trail.at(-1);
    let speed = 0;
    if (first && last && last !== first && time - last[0] < 100) speed = clamp((last[1] - first[1]) / Math.max(1, last[0] - first[0]) * 1e3, -FLING_CAP, FLING_CAP);
    const aim = offset - speed * FLING;
    let best = 0;
    stops.forEach((value, i) => {
      if (Math.abs(value - aim) < Math.abs(stops[best] - aim)) best = i;
    });
    to(best);
  };
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) scope.listen(rail, type, release);
  scope.listen(rail, "click", (event) => {
    if (dragged) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
  measure(true);
  const watch = new ResizeObserver(() => scope.frame(() => measure(false)));
  watch.observe(wrap);
  watch.observe(line);
  scope.observe(watch);
  return {
    refresh: () => measure(true),
    reveal(path) {
      const k = Number(String(path).split(".")[1]);
      if (!(k >= 0 && k < count)) return;
      wrap.classList.add("snap");
      play();
      void wrap.offsetWidth;
      wrap.classList.remove("snap");
      const left = k * step, fits = (value) => left >= value - 0.5 && left + cardWidth <= value + view + 0.5;
      let best = at;
      if (!fits(stops[at])) stops.forEach((value, i) => {
        if (fits(value) && (!fits(stops[best]) || Math.abs(i - at) < Math.abs(best - at))) best = i;
      });
      to(best, { instant: true });
      rail.scrollIntoView({ block: "center", behavior: "instant" });
    }
  };
}
export {
  COUNT,
  css,
  setup
};
