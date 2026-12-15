import { whenInView } from "./runtime/in-view.js";
import { approach, clamp } from "./runtime/ease.js";
const COUNT = 6;
const SLOTS = Array.from({ length: COUNT }, (_, index) => `media.${index}`);
const THREE = 960, TWO = 560;
const DROP = 0.35;
const NEAR = 14;
const TUCK = 12;
const POP = 250;
const SETTLE = 7;
const BAND = "-42% 0px -42% 0px";
const css = `
.board{--u:1vw;--g:clamp(14px,calc(1.8*var(--u)),28px);container-type:inline-size;position:relative;overflow:hidden;overflow:clip;
  background:var(--ground,#e9e7e2);color:var(--text,#171717)}
@supports (width:1cqw){.board{--u:1cqw}}
.inner{padding:clamp(44px,calc(7*var(--u)),110px) clamp(18px,calc(4*var(--u)),56px) calc(clamp(44px,calc(7*var(--u)),110px) + var(--tail,0px))}
.head{display:flex;align-items:baseline;justify-content:space-between;gap:var(--g);margin-block-end:clamp(22px,calc(3.2*var(--u)),48px)}
.heading{flex:1 1 0;min-inline-size:0;margin:0;font-size:clamp(28px,calc(4*var(--u)),60px);font-weight:700;line-height:1.08;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.label{flex:0 0 auto;max-inline-size:min(32ch,38%);margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;text-align:end;overflow-wrap:anywhere}
.grid{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(30px,calc(4.4*var(--u)),72px) var(--g);align-items:start;margin:0;padding:0;list-style:none}
.lanes-2 .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.lanes-3 .grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.lanes-2 .cell:nth-child(2n),.lanes-3 .cell:nth-child(3n+2){transform:translateY(var(--drop,0px))}
.cell{min-inline-size:0}
.card{position:relative;border-radius:4px}
.card:focus-visible{outline:2px solid var(--text,#171717);outline-offset:6px}
.frame{position:relative;isolation:isolate;aspect-ratio:5/4;overflow:hidden;overflow:clip;border-radius:4px;background:var(--frame,#cfccc4)}
.frame.follows{aspect-ratio:var(--r);inline-size:min(100%,calc(100% * 1.25 * var(--r)));margin-inline:auto}
.slot.pic{position:absolute;inset:0;transform:scale(1.05);transition:transform var(--rt,.5s) cubic-bezier(.45,0,.25,1)}
.tone,.flip{position:absolute;inset:0;pointer-events:none}
.tone{z-index:1;background:#808080;mix-blend-mode:saturation;transition:opacity calc(var(--rt,.5s)*.6) cubic-bezier(.45,0,.25,1)}
.flip{z-index:2;background:#fff;mix-blend-mode:difference;transition:opacity calc(var(--rt,.5s)*.65) cubic-bezier(.45,0,.25,1) calc(var(--rt,.5s)*.35)}
.card.is-lit .slot.pic{transform:none;transition:transform var(--dt,.8s) cubic-bezier(.16,1,.3,1)}
.card.is-lit .flip{opacity:0;transition:opacity calc(var(--dt,.8s)*.45) cubic-bezier(.16,1,.3,1)}
.card.is-lit .tone{opacity:0;transition:opacity calc(var(--dt,.8s)*.7) cubic-bezier(.16,1,.3,1) calc(var(--dt,.8s)*.3)}
.card.is-now :is(.slot.pic,.tone,.flip){transition:none}
.name{margin:12px 0 0;font-size:clamp(15px,calc(1.3*var(--u)),20px);font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.meta{margin:.3em 0 0;font-size:clamp(12px,calc(.95*var(--u)),14px);line-height:1.4;color:var(--muted,#6b6862);overflow-wrap:anywhere}
.badge{position:absolute;z-index:3;inset:0 auto auto 0;pointer-events:none}
.badge-face{display:inline-flex;align-items:center;gap:.5em;padding:.55em .95em;border-radius:999px;background:var(--badge,#171717);color:var(--badge-text,#e9e7e2);
  font-size:12px;font-weight:600;line-height:1.2;letter-spacing:.06em;white-space:nowrap;opacity:0;transform:scale(.6);transform-origin:0 100%;
  transition:transform ${POP}ms cubic-bezier(.3,.8,.3,1),opacity ${POP - 50}ms linear}
.badge-face::after{content:"\\2197";font-size:1.15em;line-height:1}
.to-left .badge-face{transform-origin:100% 100%}
.to-below .badge-face{transform-origin:0 0}
.to-left.to-below .badge-face{transform-origin:100% 0}
.badge.is-on .badge-face{opacity:1;transform:none}
.badge-text{opacity:0;transition:opacity .12s linear}
.badge.is-on .badge-text{opacity:1;transition-delay:.08s}

.is-still .slot.pic{transform:none;transition:none}
.is-still .cell:nth-child(n){transform:none}
.chip{position:absolute;z-index:1;inset:10px 10px auto auto;max-inline-size:calc(100% - 20px);padding:.35em .8em;border-radius:999px;background:var(--badge,#171717);color:var(--badge-text,#e9e7e2);
  font-size:12px;font-weight:600;letter-spacing:.06em;overflow-wrap:anywhere}
`;
function setup({ root, config, scope, reduced, motion, make, text, slot, ratio }) {
  const board = make("section", "board"), inner = make("div", "inner"), grid = make("ul", "grid");
  const word = String(config.badge ?? "").trim();
  if (config.heading || config.label) {
    const head = make("div", "head");
    if (config.heading) head.append(text("h2", "heading", "heading"));
    if (config.label) head.append(text("p", "label", "label"));
    inner.append(head);
  }
  const cards = [];
  SLOTS.forEach((path, index) => {
    const entry = config.cards?.[index];
    if (!entry?.name) return;
    const cell = make("li", "cell"), card = make("div", `card card-${index + 1}`), frame = make("div", "frame");
    const shape = ratio(path);
    if (shape) {
      frame.classList.add("follows");
      frame.style.setProperty("--r", shape.toFixed(4));
    }
    frame.append(slot(path, { className: "pic" }));
    if (!reduced) {
      const tone = make("span", "tone");
      tone.setAttribute("aria-hidden", "true");
      frame.append(tone);
      if (motion.invert !== false) {
        const flip = make("span", "flip");
        flip.setAttribute("aria-hidden", "true");
        frame.append(flip);
      }
    }
    card.append(frame, text("h3", "name", `cards.${index}.name`));
    if (entry.meta) card.append(text("p", "meta", `cards.${index}.meta`));
    cell.append(card);
    grid.append(cell);
    cards.push({ path, cell, card, frame, hover: false, focus: false, band: false });
  });
  inner.append(grid);
  board.append(inner);
  root.append(board);
  const layout = () => {
    const width = root.clientWidth, lanes = width >= THREE ? 3 : width >= TWO ? 2 : 1;
    board.classList.toggle("lanes-2", lanes === 2);
    board.classList.toggle("lanes-3", lanes === 3);
    const tall = lanes > 1 && !reduced && cards.length ? Math.max(...cards.map((item) => item.cell.offsetHeight)) : 0;
    board.style.setProperty("--drop", `${Math.round(tall * DROP)}px`);
    const bottom = cards.reduce((most, item) => Math.max(most, item.cell.getBoundingClientRect().bottom), -Infinity);
    board.style.setProperty("--tail", `${cards.length ? Math.max(0, Math.ceil(bottom - grid.getBoundingClientRect().bottom)) : 0}px`);
  };
  let queued = false;
  const sizes = new ResizeObserver(() => {
    if (queued) return;
    queued = true;
    scope.frame(() => {
      queued = false;
      layout();
    });
  });
  sizes.observe(root);
  scope.observe(sizes);
  if (reduced || !cards.length) {
    board.classList.add("is-still");
    if (word) for (const item of cards) item.frame.append(text("span", "chip", "badge"));
    layout();
    return { refresh: layout };
  }
  board.style.setProperty("--dt", `${motion.develop}s`);
  board.style.setProperty("--rt", `${motion.restore}s`);
  for (const item of cards) item.card.tabIndex = 0;
  layout();
  const badge = word ? make("div", "badge") : null;
  if (badge) {
    const face = make("span", "badge-face");
    face.append(text("span", "badge-text", "badge"));
    badge.setAttribute("aria-hidden", "true");
    badge.append(face);
    board.append(badge);
  }
  const spot = { x: 0, y: 0, wantX: 0, wantY: 0, cx: 0, cy: 0, mode: null, host: null, goneAt: -Infinity };
  const half = motion.follow * 1e3 / SETTLE;
  let stopLoop = null;
  const aim = () => {
    const w = badge.offsetWidth, h = badge.offsetHeight, area = board.getBoundingClientRect(), zoom = area.width / board.offsetWidth || 1;
    if (spot.mode === "park") {
      const box = spot.host.frame.getBoundingClientRect();
      spot.wantX = (box.right - area.left) / zoom - w - TUCK;
      spot.wantY = (box.top - area.top) / zoom + TUCK;
    } else {
      const x = (spot.cx - area.left) / zoom, y = (spot.cy - area.top) / zoom;
      const right = x + NEAR + w <= board.clientWidth, up = y - NEAR - h >= 0;
      spot.wantX = right ? x + NEAR : x - NEAR - w;
      spot.wantY = up ? y - NEAR - h : y + NEAR;
      badge.classList.toggle("to-left", !right);
      badge.classList.toggle("to-below", !up);
    }
    spot.wantX = clamp(spot.wantX, 0, Math.max(0, board.clientWidth - w));
    spot.wantY = clamp(spot.wantY, 0, Math.max(0, board.clientHeight - h));
  };
  const put = () => {
    badge.style.transform = `translate(${spot.x.toFixed(1)}px,${spot.y.toFixed(1)}px)`;
  };
  const tick = (_, delta) => {
    aim();
    spot.x = approach(spot.x, spot.wantX, delta, half);
    spot.y = approach(spot.y, spot.wantY, delta, half);
    const settled = Math.abs(spot.x - spot.wantX) < 0.3 && Math.abs(spot.y - spot.wantY) < 0.3;
    if (settled) {
      spot.x = spot.wantX;
      spot.y = spot.wantY;
    }
    put();
    if (settled) {
      stopLoop?.();
      stopLoop = null;
    }
  };
  const wake = () => {
    if (badge && spot.mode) stopLoop ??= scope.loop(tick);
  };
  const label = (mode, item) => {
    if (!badge) return;
    const was = spot.mode;
    spot.mode = mode;
    spot.host = item;
    if (!mode) {
      if (was) {
        badge.classList.remove("is-on");
        spot.goneAt = performance.now();
      }
      return;
    }
    if (!was) {
      if (performance.now() - spot.goneAt > POP) {
        aim();
        spot.x = spot.wantX;
        spot.y = spot.wantY;
        put();
      }
      badge.classList.add("is-on");
    }
    wake();
  };
  let pin = null, tapped = false;
  const sync = () => {
    for (const item of cards) item.card.classList.toggle("is-lit", item === pin || item.hover || item.focus || item.band);
    const hovered = cards.find((item) => item.hover), focused = cards.find((item) => item.focus);
    label(hovered ? "follow" : focused ? "park" : null, hovered || focused || null);
  };
  const unpin = () => {
    if (!pin) return;
    pin.card.classList.remove("is-now");
    pin = null;
  };
  const point = (event) => {
    spot.cx = event.clientX;
    spot.cy = event.clientY;
  };
  for (const item of cards) {
    scope.listen(item.card, "pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      item.hover = true;
      point(event);
      sync();
    });
    scope.listen(item.card, "pointerleave", () => {
      if (!item.hover) return;
      item.hover = false;
      sync();
    });
    scope.listen(item.card, "pointerdown", (event) => {
      tapped = event.pointerType === "touch";
    });
    scope.listen(item.card, "focus", () => {
      if (!tapped && !item.card.matches(":focus-visible")) return;
      item.focus = true;
      unpin();
      sync();
    });
    scope.listen(item.card, "blur", () => {
      if (!item.focus) return;
      item.focus = false;
      sync();
    });
  }
  scope.listen(grid, "pointermove", (event) => {
    if (event.pointerType === "touch") return;
    point(event);
    if (pin) {
      unpin();
      sync();
    }
    wake();
  });
  scope.listen(window, "scroll", () => {
    if (spot.mode) wake();
  }, { passive: true });
  const band = motion.band === "always" || motion.band === "touch" && matchMedia("(hover: none)").matches;
  if (band) {
    for (const item of cards) {
      whenInView(scope, item.frame, {
        amount: 0.01,
        once: false,
        margin: BAND,
        enter: () => {
          item.band = true;
          sync();
        },
        leave: () => {
          item.band = false;
          sync();
        }
      });
    }
  }
  return {
    refresh: layout,
    reveal(path) {
      const item = cards.find((entry) => entry.path === path);
      if (!item) return;
      unpin();
      pin = item;
      item.card.classList.add("is-now");
      sync();
      item.frame.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  };
}
export {
  COUNT,
  SLOTS,
  css,
  setup
};
