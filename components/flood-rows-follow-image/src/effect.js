import { approach, clamp } from "./runtime/ease.js";
const COUNT = 5;
const PATHS = Array.from({ length: COUNT }, (_, index) => `media.${index}`);
const FLOATING = "(hover:hover) and (pointer:fine) and (min-width:761px)";
const BESIDE = 28;
const FADE = 250;
const LEAN = 0.018;
const STRAIGHTEN = 90;
const SETTLE = 7;
const two = (number) => String(number).padStart(2, "0");
const rowAt = (config, index) => config.rows?.[index] || { title: "", text: "" };
const css = `
.root{container-type:inline-size}
.board{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);--thumb:clamp(56px,calc(9*var(--u)),96px);position:relative;isolation:isolate;padding-block:clamp(40px,calc(7*var(--u)),110px);overflow:hidden;background:var(--ground,#111317);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.board{--u:1cqw}}
.head{padding:0 var(--gutter) clamp(20px,calc(3*var(--u)),44px)}
.kicker{margin:0 0 .8em;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;color:var(--accent,#f2b84b);overflow-wrap:anywhere}
.heading{margin:0;font-size:clamp(34px,calc(6*var(--u)),104px);font-weight:800;line-height:1.04;letter-spacing:-.02em;overflow-wrap:anywhere}
.list{position:relative;margin:0;padding:0;list-style:none;border-block-end:1px solid var(--line,#3a3d44)}
.item{position:relative;border-block-start:1px solid var(--line,#3a3d44)}
.row{position:relative;isolation:isolate;overflow:hidden}
.row:focus-visible{outline:2px solid var(--ink,#14161a);outline-offset:-6px}
.sheet{display:grid;grid-template-columns:4ch minmax(0,1fr) minmax(0,30ch);align-items:center;gap:clamp(12px,calc(2*var(--u)),36px);min-block-size:calc(var(--thumb) * 1.25 + 24px);padding:clamp(10px,calc(1.1*var(--u)),20px) calc(var(--gutter) + var(--thumb) + 14px) clamp(10px,calc(1.1*var(--u)),20px) var(--gutter)}
.plain{position:relative;z-index:-2}
.no{font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em}
.name{margin:0;font-size:clamp(30px,calc(6.2*var(--u)),112px);font-weight:800;line-height:1.08;letter-spacing:-.02em;overflow-wrap:anywhere;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.note{margin:0;font-size:clamp(13px,calc(1*var(--u)),15px);line-height:1.5;overflow-wrap:anywhere}
.row.is-on .name{transform:translateX(clamp(8px,calc(2*var(--u)),34px))}
.flood,.flood-clip,.lit{position:absolute;inset:0}
.flood,.flood-clip{overflow:hidden;will-change:transform}
.flood{z-index:-1}
.flood-clip{transform:translateY(-100%)}
.lit{background:var(--accent,#f2b84b);color:var(--ink,#14161a);transform:translateY(100%);will-change:transform}
.slot.pic{--wide:var(--thumb);position:absolute;z-index:1;inset-inline-end:var(--gutter);inset-block-start:50%;inline-size:var(--wide);aspect-ratio:4/5;border-radius:6px;transform:translateY(-50%)}
.slot.pic.follows-asset{aspect-ratio:var(--asset-ratio);inline-size:min(var(--wide),calc(var(--wide) * 1.25 * var(--asset-ratio)))}
@media ${FLOATING}{
:host(:not([data-reduced])) .item{position:static}
:host(:not([data-reduced])) .sheet{min-block-size:0;padding-inline-end:var(--gutter)}
:host(:not([data-reduced])) .slot.pic{--wide:clamp(190px,calc(20*var(--u)),330px);inset:0 auto auto 0;z-index:2;opacity:0;transform:none;pointer-events:none;transition:opacity ${FADE}ms linear;will-change:transform,opacity}
:host(:not([data-reduced])) .slot.pic.is-on{z-index:3;opacity:1}
:host(:not([data-reduced])) .slot.pic>*{transform:scale(1.25);transition:transform .6s cubic-bezier(.2,.8,.2,1)}
:host(:not([data-reduced])) .slot.pic.is-on>*{transform:scale(1)}
}
@media (max-width:760px){
.sheet{grid-template-columns:3ch minmax(0,1fr);align-items:baseline}
.note{grid-column:2}
}
@container (max-width:760px){
.sheet{grid-template-columns:3ch minmax(0,1fr);align-items:baseline}
.note{grid-column:2}
}
`;
function setup({ root, config, scope, reduced, motion, make, text, slot }) {
  const board = make("section", "board"), list = make("ul", "list");
  if (config.label || config.heading) {
    const head = make("div", "head");
    if (config.label) head.append(text("p", "kicker", "label"));
    if (config.heading) head.append(text("h2", "heading", "heading"));
    board.append(head);
  }
  const sheet = (index, number, extraClass) => {
    const box = make("div", `sheet ${extraClass}`), note = text("p", "note", `rows.${index}.text`);
    box.append(make("span", "no", two(number)), text("h3", "name", `rows.${index}.title`), note);
    return { box, note };
  };
  const rows = [];
  PATHS.forEach((path, index) => {
    const entry = rowAt(config, index);
    if (!entry.title && !entry.text) return;
    const line = make("li", "item"), row = make("div", `row row-${index + 1}`), pic = slot(path, { className: "pic" });
    const plain = sheet(index, rows.length + 1, "plain");
    row.append(plain.box);
    line.append(row, pic);
    list.append(line);
    rows.push({ path, index, entry, order: rows.length, line, row, pic, note: plain.note, from: 0, to: 0, wantFrom: 0, wantTo: 0, hover: false, focus: false, shown: false, on: false });
  });
  board.append(list);
  root.append(board);
  if (reduced || !rows.length) return {};
  for (const item of rows) {
    const flood = make("div", "flood"), clip = make("div", "flood-clip"), lit = sheet(item.index, item.order + 1, "lit").box;
    flood.setAttribute("aria-hidden", "true");
    clip.append(lit);
    flood.append(clip);
    item.row.append(flood);
    item.row.tabIndex = 0;
    Object.assign(item, { flood, clip, lit });
  }
  const drawFlood = (item) => {
    item.flood.style.transform = `translateY(${(item.from * 100).toFixed(3)}%)`;
    item.clip.style.transform = `translateY(${((item.to - 1 - item.from) * 100).toFixed(3)}%)`;
    item.lit.style.transform = `translateY(${((1 - item.to) * 100).toFixed(3)}%)`;
  };
  const floating = window.matchMedia(FLOATING);
  const spot = { x: 0, y: 0, lean: 0, wantX: 0, wantY: 0, clientX: 0, clientY: 0, anchored: -1, goneAt: -Infinity };
  let active = -1, stopLoop = null;
  const aim = () => {
    const pic = rows[Math.max(0, active)].pic, wide = pic.offsetWidth, tall = pic.offsetHeight;
    const roomX = Math.max(0, list.clientWidth - wide), roomY = Math.max(0, list.clientHeight - tall);
    if (spot.anchored > -1) {
      const held = rows[spot.anchored];
      spot.wantX = held.note.offsetLeft - BESIDE - wide;
      spot.wantY = held.row.offsetTop + held.row.offsetHeight / 2 - tall / 2;
    } else {
      const box = list.getBoundingClientRect(), x = spot.clientX - box.left, right = x + BESIDE;
      spot.wantX = right + wide <= list.clientWidth ? right : x - BESIDE - wide;
      spot.wantY = spot.clientY - box.top - tall / 2;
    }
    spot.wantX = clamp(spot.wantX, 0, roomX);
    spot.wantY = clamp(spot.wantY, 0, roomY);
  };
  const put = () => {
    const place = `translate3d(${spot.x.toFixed(1)}px,${spot.y.toFixed(1)}px,0) rotate(${spot.lean.toFixed(2)}deg)`;
    for (const item of rows) item.pic.style.transform = place;
  };
  const jump = () => {
    aim();
    spot.x = spot.wantX;
    spot.y = spot.wantY;
    spot.lean = 0;
    put();
  };
  const floodHalf = motion.flood * 1e3 / SETTLE, followHalf = motion.follow * 1e3 / SETTLE;
  const tick = (_, delta) => {
    let busy = false;
    for (const item of rows) {
      if (item.from === item.wantFrom && item.to === item.wantTo) continue;
      item.from = approach(item.from, item.wantFrom, delta, floodHalf);
      item.to = approach(item.to, item.wantTo, delta, floodHalf);
      if (Math.abs(item.from - item.wantFrom) < 1e-3) item.from = item.wantFrom;
      if (Math.abs(item.to - item.wantTo) < 1e-3) item.to = item.wantTo;
      drawFlood(item);
      busy = true;
    }
    if (active > -1 && floating.matches) {
      aim();
      const before = spot.x;
      spot.x = approach(spot.x, spot.wantX, delta, followHalf);
      spot.y = approach(spot.y, spot.wantY, delta, followHalf);
      const sideways = (spot.x - before) / Math.max(delta, 1) * 1e3;
      spot.lean = approach(spot.lean, clamp(sideways * LEAN, -motion.tilt, motion.tilt), delta, STRAIGHTEN);
      const settled = Math.abs(spot.x - spot.wantX) < 0.3 && Math.abs(spot.y - spot.wantY) < 0.3 && Math.abs(spot.lean) < 0.05;
      if (settled) {
        spot.x = spot.wantX;
        spot.y = spot.wantY;
        spot.lean = 0;
      } else busy = true;
      put();
    }
    if (!busy) {
      stopLoop?.();
      stopLoop = null;
    }
  };
  const wake = () => {
    stopLoop ??= scope.loop(tick);
  };
  const light = (order) => {
    if (order === active) return;
    if (active > -1) rows[active].pic.classList.remove("is-on");
    active = order;
    if (order < 0) {
      spot.goneAt = performance.now();
      return;
    }
    rows[order].pic.classList.add("is-on");
    if (floating.matches && performance.now() - spot.goneAt > FADE) jump();
    spot.goneAt = Infinity;
    wake();
  };
  const choose = () => {
    const named = rows.find((item) => item.shown), pointed = rows.find((item) => item.hover);
    const held = named || pointed || rows.find((item) => item.focus);
    spot.anchored = held && (named || !pointed) ? held.order : -1;
    light(held ? held.order : -1);
    if (held) wake();
  };
  const sync = (item, side) => {
    const want = item.hover || item.focus || item.shown;
    if (want === item.on) return;
    item.on = want;
    if (want) {
      if (item.to - item.from < 2e-3) item.from = item.to = side;
      item.wantFrom = 0;
      item.wantTo = 1;
    } else item.wantFrom = item.wantTo = side;
    item.row.classList.toggle("is-on", want);
    wake();
  };
  const dismiss = (keep) => {
    for (const item of rows) if (item.shown && item !== keep) {
      item.shown = false;
      sync(item, 1);
    }
  };
  const point = (event) => {
    spot.clientX = event.clientX;
    spot.clientY = event.clientY;
  };
  const halfOf = (item, event) => {
    const box = item.row.getBoundingClientRect();
    return event.clientY < box.top + box.height / 2 ? 0 : 1;
  };
  const orderOf = (node) => rows.findIndex((item) => item.row === node);
  let tapped = false;
  for (const item of rows) {
    scope.listen(item.line, "pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      point(event);
      item.hover = true;
      sync(item, halfOf(item, event));
      choose();
    });
    scope.listen(item.line, "pointerleave", (event) => {
      if (!item.hover) return;
      item.hover = false;
      sync(item, halfOf(item, event));
      choose();
    });
    scope.listen(item.row, "pointerdown", (event) => {
      tapped = event.pointerType === "touch";
    });
    scope.listen(item.row, "focus", (event) => {
      if (!tapped && !item.row.matches(":focus-visible")) return;
      item.focus = true;
      dismiss();
      sync(item, orderOf(event.relatedTarget) > item.order ? 1 : 0);
      choose();
    });
    scope.listen(item.row, "blur", (event) => {
      if (!item.focus) return;
      const next = orderOf(event.relatedTarget);
      item.focus = false;
      sync(item, next > -1 && next < item.order ? 0 : 1);
      choose();
    });
  }
  scope.listen(list, "pointermove", (event) => {
    if (event.pointerType === "touch") return;
    point(event);
    if (rows.some((item) => item.shown)) {
      dismiss();
      choose();
    }
    if (active > -1) wake();
  });
  scope.listen(window, "scroll", () => {
    if (active > -1 && spot.anchored < 0) wake();
  }, { passive: true });
  const sizes = new ResizeObserver(() => {
    if (active > -1) wake();
  });
  sizes.observe(list);
  scope.observe(sizes);
  scope.listen(floating, "change", () => {
    if (!floating.matches) {
      for (const item of rows) item.pic.style.transform = "";
      return;
    }
    if (active > -1) {
      jump();
      wake();
    }
  });
  return {
    refresh() {
      if (active > -1) wake();
    },
    reveal(path) {
      const item = rows.find((entry) => entry.path === path);
      if (!item) return;
      item.row.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      dismiss(item);
      item.shown = true;
      sync(item, 0);
      choose();
      if (floating.matches) jump();
    }
  };
}
export {
  COUNT,
  PATHS,
  css,
  setup
};
