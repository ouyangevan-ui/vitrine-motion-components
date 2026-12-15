import { whenInView } from "./runtime/in-view.js";
import { animate } from "./runtime/tween.js";
const PINS = 4;
const WIDE = 820;
const GAP = 18;
const POP = 0.45, RING = 0.9;
const LEAD = 0.25, LEAD_T = 0.2;
const OPEN = 0.4, OPEN_T = 0.3;
const TYPE = 0.7;
const BOUNCE = "cubic-bezier(.34,1.56,.64,1)", GLIDE = "cubic-bezier(.22,1,.36,1)";
const MONO = 'ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono","Courier New",monospace';
const css = `
.block{--u:1vw;container-type:inline-size;background:var(--ground,#f2f1ed);color:var(--ink,#151515)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(48px,calc(7*var(--u)),112px) clamp(20px,calc(4*var(--u)),64px)}
.head{margin-block-end:clamp(20px,calc(3*var(--u)),44px)}
.heading{margin:0;font-size:clamp(26px,calc(3.4*var(--u)),52px);font-weight:650;line-height:1.1;letter-spacing:-.015em;overflow-wrap:anywhere;text-wrap:balance}
.text{margin:12px 0 0;max-inline-size:34em;font-size:clamp(15px,calc(1.25*var(--u)),18px);line-height:1.6;overflow-wrap:anywhere}
.frame{position:relative;margin-inline:auto}
.frame.follows{inline-size:min(100%,calc(var(--ratio) * 80vh))}
.frame>.slot{inline-size:100%;border-radius:clamp(8px,calc(1*var(--u)),16px)}
.frame>.slot:not(.follows-asset){aspect-ratio:16/9}
.spot{--d:clamp(26px,calc(2.4*var(--u)),38px);position:absolute;inline-size:0;block-size:0;z-index:2}
.pin{position:absolute;left:calc(var(--d) / -2);top:calc(var(--d) / -2);inline-size:var(--d);block-size:var(--d);padding:0;border:0;border-radius:50%;
  background:var(--pin,#fff);color:var(--accent,#ff6b3d);box-shadow:0 2px 10px rgba(0,0,0,.28);cursor:pointer;transition:scale .2s ease}
.pin:focus-visible{outline:2px solid var(--accent,#ff6b3d);outline-offset:3px}
.pin::before,.pin::after{content:"";position:absolute;left:50%;top:50%;background:currentColor;border-radius:1px;transform:translate(-50%,-50%)}
.pin::before{inline-size:46%;block-size:2px}
.pin::after{inline-size:2px;block-size:46%}

.spot.active .pin{scale:1.15}
.ring{position:absolute;inset:0;border:2px solid var(--accent,#ff6b3d);border-radius:50%;opacity:0;pointer-events:none}
.lead{position:absolute;top:-1px;left:calc(var(--d) / 2);inline-size:${GAP}px;block-size:2px;background:var(--accent,#ff6b3d);transform-origin:0 50%}
.spot.left .lead{left:auto;right:calc(var(--d) / 2);transform-origin:100% 50%}
.tag{position:absolute;z-index:1;inline-size:max-content;max-inline-size:16em;border-radius:6px;overflow:hidden;overflow:clip;pointer-events:none;
  font-family:${MONO};font-size:clamp(11px,calc(.9*var(--u)),13px);line-height:1.45;color:var(--chip-ink,#fff);transition:opacity .25s ease}
.paper{display:block;background:var(--chip,#141414)}
.words{display:block;padding:.6em .8em}
.tag::after{content:"";position:absolute;inset:0;border:2px solid var(--accent,#ff6b3d);border-radius:inherit;opacity:0;transition:opacity .25s ease}
.tag.active::after{opacity:1}
.has-active .tag:not(.active){opacity:.4}
.tt{display:block;font-weight:700;letter-spacing:.04em;overflow-wrap:anywhere}
.tx{display:block;margin-block-start:.15em;overflow-wrap:anywhere}
.ch{opacity:0}
.ch.on,.done .ch{opacity:1}
.wait .pin{transform:scale(0)}
.wait .lead{transform:scaleX(0)}
.wait .paper{transform:translateX(-100%)}
.wait .words{transform:translateX(100%)}
.wait .tag.left .paper{transform:translateX(100%)}
.wait .tag.left .words{transform:translateX(-100%)}
.legend{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}
.legend[hidden]{display:none}
.legend li{display:flex;gap:12px;align-items:flex-start}
.legend li::before{content:attr(data-no);flex:0 0 auto;inline-size:30px;block-size:30px;border-radius:50%;display:grid;place-items:center;
  background:var(--pin,#fff);color:var(--accent,#ff6b3d);font:700 12px/1 ${MONO};box-shadow:0 1px 6px rgba(0,0,0,.2)}
.compact .tag{position:relative;flex:1 1 auto;max-inline-size:none;inline-size:auto}
.compact .lead{display:none}
.compact .pin::before{display:none}
.compact .pin::after{content:attr(data-no);inline-size:auto;block-size:auto;background:none;font:700 11px/1 ${MONO}}
`;
const two = (value) => String(value).padStart(2, "0");
function setup({ host, root, config, scope, reduced, motion, make, text, mark, slot, ratio }) {
  const block = make("section", "block"), inner = make("div", "inner");
  if (config.heading || config.text) {
    const head = make("div", "head");
    if (config.heading) head.append(text("h2", "heading", "heading"));
    if (config.text) head.append(text("p", "text", "text"));
    inner.append(head);
  }
  const frame = make("div", "frame"), picture = slot("media.0");
  const follow = ratio("media.0");
  if (follow) {
    frame.classList.add("follows");
    frame.style.setProperty("--ratio", String(follow));
  }
  frame.append(picture);
  const legend = make("ol", "legend");
  legend.hidden = true;
  const count = Math.round(Math.min(PINS, Math.max(2, Number(motion.count) || PINS)));
  const stagger = Math.min(1, Math.max(0.1, Number(motion.stagger) || 0.35));
  const entries = [];
  for (let index = 0; index < count; index++) {
    const item = config.pins?.[index] || {};
    const x = Math.min(96, Math.max(4, Number(motion[`p${index + 1}x`]) || 50)), y = Math.min(96, Math.max(4, Number(motion[`p${index + 1}y`]) || 50));
    const no = two(index + 1);
    const spot = make("div", `spot s${index + 1}`), pin = make("button", `pin p${index + 1}`), ring = make("i", "ring"), lead = make("i", "lead");
    pin.type = "button";
    pin.dataset.no = no;
    pin.setAttribute("aria-label", String(item.title || no));
    pin.append(ring);
    spot.append(pin, lead);
    Object.assign(spot.style, { left: `${x}%`, top: `${y}%` });
    const tag = make("div", `tag t${index + 1}`), paper = make("span", "paper"), words = make("span", "words"), chars = [];
    const spell = (name, className, path, value) => {
      const box = mark(make(name, className), path);
      box.setAttribute("aria-hidden", "true");
      for (const sign of Array.from(value)) {
        if (/\s/.test(sign)) {
          box.append(sign);
          continue;
        }
        const node = make("span", "ch", sign);
        box.append(node);
        chars.push(node);
      }
      words.append(box);
    };
    if (item.title) spell("b", "tt", `pins.${index}.title`, String(item.title));
    if (item.text) spell("span", "tx", `pins.${index}.text`, String(item.text));
    words.prepend(make("span", "sr-only", [item.title, item.text].filter(Boolean).join(". ")));
    paper.append(words);
    tag.append(paper);
    const li = make("li");
    li.dataset.no = no;
    legend.append(li);
    frame.append(spot, tag);
    entries.push({ index, x, y, spot, pin, ring, lead, tag, paper, words, chars, li, shown: 0, anims: [], start: 0.15 + index * stagger });
  }
  inner.append(frame, legend);
  block.append(inner);
  root.append(block);
  let compact = null;
  const lay = () => {
    const W = frame.clientWidth, H = picture.clientHeight;
    if (!W || !H) return;
    const narrow = W < WIDE;
    if (narrow !== compact) {
      compact = narrow;
      block.classList.toggle("compact", narrow);
      legend.hidden = !narrow;
      for (const entry of entries) (narrow ? entry.li : frame).append(entry.tag);
    }
    for (const entry of entries) {
      const left = !narrow && entry.x > 60;
      entry.spot.classList.toggle("left", left);
      entry.tag.classList.toggle("left", left);
      if (narrow) {
        entry.tag.style.left = "";
        entry.tag.style.top = "";
        continue;
      }
      const d = entry.pin.offsetWidth, w = entry.tag.offsetWidth, h = entry.tag.offsetHeight;
      const px = entry.x / 100 * W, py = entry.y / 100 * H;
      const x = left ? px - d / 2 - GAP - w : px + d / 2 + GAP;
      const y = Math.min(Math.max(6, py - h / 2), Math.max(6, H - h - 6));
      entry.tag.style.left = `${x.toFixed(1)}px`;
      entry.tag.style.top = `${y.toFixed(1)}px`;
    }
  };
  lay();
  let known = "", queued = false;
  const sizes = new ResizeObserver(() => {
    if (queued) return;
    queued = true;
    scope.frame(() => {
      queued = false;
      const now = `${frame.clientWidth}×${picture.clientHeight}`;
      if (now === known) return;
      known = now;
      lay();
    });
  });
  sizes.observe(frame);
  scope.observe(sizes);
  const refresh = () => {
    known = `${frame.clientWidth}×${picture.clientHeight}`;
    lay();
  };
  let pinned = null, hovered = null, started = false, finished = false;
  const state = (value) => {
    host.dataset.state = value;
  };
  scope.add(() => {
    delete host.dataset.state;
  });
  const show = () => {
    const active = hovered ?? pinned;
    block.classList.toggle("has-active", active !== null);
    for (const entry of entries) {
      const on = entry.index === active;
      entry.tag.classList.toggle("active", on);
      entry.spot.classList.toggle("active", on);
      entry.pin.setAttribute("aria-pressed", String(entry.index === pinned));
      if (on) complete(entry);
    }
  };
  for (const entry of entries) {
    const enter = () => {
      hovered = entry.index;
      show();
    };
    const leave = () => {
      if (hovered === entry.index) {
        hovered = null;
        show();
      }
    };
    scope.listen(entry.pin, "pointerenter", enter);
    scope.listen(entry.pin, "pointerleave", leave);
    scope.listen(entry.pin, "focus", enter);
    scope.listen(entry.pin, "blur", leave);
    scope.listen(entry.li, "pointerenter", enter);
    scope.listen(entry.li, "pointerleave", leave);
    scope.listen(entry.pin, "click", () => {
      pinned = pinned === entry.index ? null : entry.index;
      show();
    });
  }
  scope.listen(block, "keydown", (event) => {
    if (event.key === "Escape" && pinned !== null) {
      pinned = null;
      show();
    }
  });
  function complete(entry) {
    if (!started && !reduced) begin();
    for (const anim of entry.anims) anim.cancel();
    entry.anims = [];
    for (let k = entry.shown; k < entry.chars.length; k++) entry.chars[k].classList.add("on");
    entry.shown = entry.chars.length;
  }
  if (reduced) {
    block.classList.add("done");
    return { refresh };
  }
  block.classList.add("wait");
  state("waiting");
  const type = Math.min(80, Math.max(8, Number(motion.type) || 24));
  let clock = 0, stopLoop = null;
  function begin() {
    if (started) return;
    started = true;
    state("running");
    const play = (node, frames, at, length, easing) => {
      const anim = animate(scope, node, frames, { duration: length * 1e3, delay: at * 1e3, easing });
      anim.finished.then(() => anim.cancel(), () => {
      });
      return anim;
    };
    for (const entry of entries) {
      const s = entry.start, left = entry.tag.classList.contains("left"), out = left ? "100%" : "-100%", back = left ? "-100%" : "100%";
      entry.anims = [
        play(entry.pin, [{ transform: "scale(0)" }, { transform: "scale(1)" }], s, POP, BOUNCE),
        play(entry.ring, [{ opacity: 0.75, transform: "scale(1)" }, { opacity: 0, transform: "scale(2.4)" }], s, RING, GLIDE),
        play(entry.lead, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], s + LEAD, LEAD_T, GLIDE),
        play(entry.paper, [{ transform: `translateX(${out})` }, { transform: "translateX(0)" }], s + OPEN, OPEN_T, GLIDE),
        play(entry.words, [{ transform: `translateX(${back})` }, { transform: "translateX(0)" }], s + OPEN, OPEN_T, GLIDE)
      ];
    }
    block.classList.remove("wait");
    clock = performance.now();
    stopLoop = scope.loop((now) => {
      let left = 0;
      for (const entry of entries) {
        const due = Math.min(entry.chars.length, Math.max(0, Math.floor((now - clock - (entry.start + TYPE) * 1e3) / type) + 1));
        for (; entry.shown < due; entry.shown++) entry.chars[entry.shown].classList.add("on");
        left += entry.chars.length - entry.shown;
      }
      if (left === 0) {
        stopLoop?.();
        stopLoop = null;
        finished = true;
        state("done");
      }
    });
  }
  whenInView(scope, frame, { amount: 0.35, enter: begin });
  whenInView(scope, frame, { amount: 0.01, margin: "0px 0px -50% 0px", enter: begin });
  return {
    refresh,
    reveal() {
      for (const entry of entries) complete(entry);
      stopLoop?.();
      stopLoop = null;
      if (!finished) {
        finished = true;
        state("done");
      }
      frame.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  };
}
export {
  PINS,
  css,
  setup
};
