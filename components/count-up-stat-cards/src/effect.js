import { whenInView } from "./runtime/in-view.js";
import { toWords, joinWords } from "./runtime/words.js";
import { clamp } from "./runtime/ease.js";
const RISE = "cubic-bezier(.2,.7,.2,1)";
const CARD_MS = 800, WORD_MS = 700, WORD_STEP = 60;
const ease = (p) => 1 - (1 - p) ** 4;
const css = `
.block{--u:1vw;container-type:inline-size;background:var(--ground,#f6f4f0);color:var(--ink,#17171a)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(48px,calc(7*var(--u)),112px) clamp(18px,calc(4*var(--u)),64px)}
.label{margin:0 0 clamp(8px,calc(1*var(--u)),14px);font-size:clamp(12px,calc(1*var(--u)),15px);letter-spacing:.06em;color:var(--muted,#6b6b70);overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:22em;font-size:clamp(28px,calc(3.4*var(--u)),56px);font-weight:500;line-height:1.12;letter-spacing:-.02em;text-wrap:balance;overflow-wrap:anywhere}
.heading .w{display:inline-block;max-inline-size:100%}
.heading.wait .w{opacity:0}
.cards{--lanes:4;display:grid;grid-template-columns:repeat(var(--lanes),minmax(0,1fr));gap:clamp(12px,calc(1.4*var(--u)),22px);
  margin:clamp(28px,calc(3.4*var(--u)),52px) 0 0;padding:0;list-style:none}
.card{position:relative;isolation:isolate;display:flex;flex-direction:column;min-inline-size:0;min-block-size:clamp(220px,calc(21*var(--u)),320px);
  padding:clamp(20px,calc(2.2*var(--u)),34px);border-radius:22px;background:var(--card,#fff);box-shadow:0 1px 2px rgb(0 0 0/.04),0 12px 32px -18px rgb(0 0 0/.18);overflow:hidden;overflow:clip}
.card.wait{opacity:0;transform:translateY(28px)}
.card>.slot.pic{position:absolute;inset:0;z-index:-2}
.veil{position:absolute;inset:0;z-index:-1;background:var(--veil,#fbe3d1);opacity:var(--veil-a,.6);pointer-events:none}
.figure{display:flex;align-items:flex-start;margin:0;font-size:calc(clamp(40px,calc(4.6*var(--u)),76px)*var(--fit,1));font-weight:400;line-height:1.1;
  letter-spacing:-.02em;font-variant-numeric:tabular-nums lining-nums;white-space:nowrap}
.figure>span{display:inline-block;block-size:1.1em}
.figure.wrap{flex-wrap:wrap;white-space:normal}
.figure.wrap>span{block-size:auto;max-inline-size:100%;overflow-wrap:anywhere}
.cols{display:inline-flex;align-items:flex-start}
.dg{display:inline-block;block-size:1.1em;overflow:hidden}
.reel{display:flex;flex-direction:column}
.reel>i{display:block;block-size:1.1em;font-style:normal;text-align:center}
.foot{margin-block-start:auto;padding-block-start:clamp(20px,calc(2.4*var(--u)),40px)}
.rule{display:block;block-size:1px;margin-block-end:clamp(12px,calc(1.2*var(--u)),18px);background:var(--line,#e4e1db)}
.title{margin:0;font-size:clamp(14px,calc(1.05*var(--u)),16px);font-weight:600;line-height:1.35;overflow-wrap:anywhere}
.text{margin:6px 0 0;font-size:clamp(13px,calc(.95*var(--u)),15px);line-height:1.5;color:var(--muted,#6b6b70);overflow-wrap:anywhere}
`;
function parse(raw) {
  const text = String(raw ?? "").trim();
  if (!/^(\d{1,3}(,\d{3})+|\d+)(\.\d+)?$/.test(text)) return null;
  return { text, target: Number(text.replace(/,/g, "")), grouped: text.includes(","), decimals: text.includes(".") ? text.split(".")[1].length : 0 };
}
const format = (value, { grouped, decimals }) => {
  const [whole, part] = value.toFixed(decimals).split(".");
  const int = grouped ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : whole;
  return part ? `${int}.${part}` : int;
};
function setup({ root, config, scope, reduced, motion, make, text, mark, slot }) {
  const count = clamp(Math.round(Number(motion.count) || 4), 1, 4);
  const feature = Math.min(count, clamp(Math.round(Number(motion.feature) || 4), 1, 4)) - 1;
  const duration = clamp(Number(motion.duration) || 1.6, 0.6, 3) * 1e3, from = clamp(Number(motion.from) || 0, 0, 0.9);
  const stagger = clamp(Number(motion.stagger ?? 0.12), 0, 0.4) * 1e3;
  const items = Array.isArray(config.items) ? config.items : [];
  const block = make("section", "block"), inner = make("div", "inner");
  if (config.label) inner.append(text("p", "label", "label"));
  let heading = null, words = [];
  if (config.heading) {
    if (reduced) heading = text("h2", "heading", "heading");
    else {
      heading = make("h2", "heading wait");
      const parts = toWords(config.heading), group = make("span");
      group.setAttribute("aria-hidden", "true");
      for (const part of parts) {
        const word = make("span", "w", part.text);
        words.push(word);
        group.append(word);
        if (part.gap) group.append(" ");
      }
      heading.append(make("span", "sr-only", joinWords(parts)), mark(group, "heading"));
    }
    inner.append(heading);
  }
  const list = make("ul", "cards"), cards = [];
  for (let k = 0; k < count; k++) {
    const item = items[k] || {}, base = `items.${k}`;
    const card = make("li", `card c${k + 1}${reduced ? "" : " wait"}`);
    if (k === feature) {
      card.classList.add("feature");
      const veil = make("i", "veil");
      veil.setAttribute("aria-hidden", "true");
      card.append(slot("media.0", { className: "pic" }), veil);
    }
    const figure = make("p", "figure"), entry = { card, figure, index: k };
    if (item.prefix) figure.append(text("span", "pre", `${base}.prefix`));
    const number = reduced ? null : parse(item.value);
    if (number) {
      const holder = mark(make("span", "num"), `${base}.value`), cols = make("span", "cols");
      cols.setAttribute("aria-hidden", "true");
      const parts = [...number.text].map((sign) => {
        if (!/\d/.test(sign)) {
          const node2 = make("span", "sep", sign);
          cols.append(node2);
          return { node: node2, digit: false };
        }
        const node = make("span", "dg"), reel = make("span", "reel");
        for (let d = 0; d <= 9; d++) reel.append(make("i", "", String(d)));
        node.append(reel);
        cols.append(node);
        return { node, reel, digit: true };
      });
      holder.append(make("span", "sr-only", number.text), cols);
      figure.append(holder);
      entry.number = number;
      entry.parts = parts;
    } else if (item.value) figure.append(text("span", "num", `${base}.value`));
    if (item.suffix) {
      entry.suffix = text("span", "suf", `${base}.suffix`);
      figure.append(entry.suffix);
    }
    card.append(figure);
    const foot = make("div", "foot"), rule = make("i", "rule");
    rule.setAttribute("aria-hidden", "true");
    foot.append(rule);
    if (item.title) foot.append(text("h3", "title", `${base}.title`));
    if (item.text) foot.append(text("p", "text", `${base}.text`));
    card.append(foot);
    list.append(card);
    cards.push(entry);
  }
  inner.append(list);
  block.append(inner);
  root.append(block);
  block.style.setProperty("--veil-a", String(clamp(Number(motion.veil ?? 0.6), 0, 0.9)));
  let width = -1;
  const arrange = () => {
    const W = inner.getBoundingClientRect().width;
    if (Math.abs(W - width) < 0.5) return;
    width = W;
    list.style.setProperty("--lanes", String(Math.min(count, W >= 900 ? 4 : W >= 560 ? 2 : 1)));
    for (const entry of cards) {
      entry.figure.style.removeProperty("--fit");
      entry.figure.classList.remove("wrap");
      const room = entry.figure.clientWidth, need = entry.figure.scrollWidth;
      if (need > room + 0.5) entry.figure.style.setProperty("--fit", Math.max(0.15, Math.floor(room / need * 1e3) / 1e3).toFixed(3));
      if (entry.figure.scrollWidth > entry.figure.clientWidth + 0.5) entry.figure.classList.add("wrap");
      if (entry.parts) entry.parts.forEach((part) => {
        part.width = part.node.getBoundingClientRect().width;
      });
    }
  };
  arrange();
  const drawn = /* @__PURE__ */ new Map();
  const put = (node, prop, value) => {
    const key = `${prop}`;
    if (!drawn.has(node)) drawn.set(node, {});
    const seen = drawn.get(node);
    if (seen[key] !== value) {
      seen[key] = value;
      node.style[prop] = value;
    }
  };
  const show = (entry, value) => {
    if (!entry.parts) return;
    const now = format(value, entry.number), final = entry.number.text, empty = final.length - now.length;
    let shift = 0;
    entry.parts.forEach((part, i) => {
      if (i < empty) {
        shift += part.width || 0;
        put(part.node, "opacity", "0");
        return;
      }
      put(part.node, "opacity", "1");
      if (part.digit) put(part.reel, "transform", `translateY(${-Number(now[i - empty]) * 10}%)`);
    });
    const move = shift > 0.01 ? `translateX(${(-shift).toFixed(2)}px)` : "none";
    entry.parts.forEach((part, i) => {
      if (i >= empty) put(part.node, "transform", move);
    });
    if (entry.suffix) put(entry.suffix, "transform", move);
  };
  if (reduced) {
    const sizes2 = new ResizeObserver(() => scope.frame(arrange));
    sizes2.observe(inner);
    scope.observe(sizes2);
    return { refresh: () => {
      width = -1;
      arrange();
    } };
  }
  for (const entry of cards) show(entry, entry.number ? entry.number.target * from : 0);
  const running = /* @__PURE__ */ new Set();
  let stopLoop = null, lastStart = -Infinity;
  const tick = () => {
    const now = performance.now();
    for (const entry of running) {
      const p = clamp((now - entry.began) / duration);
      show(entry, entry.number.target * (from + (1 - from) * ease(p)));
      if (p >= 1) running.delete(entry);
    }
    if (!running.size) {
      stopLoop?.();
      stopLoop = null;
    }
  };
  const begin = (entry) => {
    if (entry.done) return;
    entry.done = true;
    entry.card.classList.remove("wait");
    scope.animation(entry.card.animate([{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }], { duration: CARD_MS, easing: RISE, fill: "backwards" }));
    if (!entry.number) return;
    entry.began = performance.now();
    running.add(entry);
    if (!stopLoop) stopLoop = scope.loop(tick);
  };
  const pending = /* @__PURE__ */ new Set();
  let flushing = false;
  const flush = () => {
    flushing = false;
    const now = performance.now();
    for (const entry of [...pending].sort((a, b) => a.index - b.index)) {
      const at = Math.max(now, lastStart + stagger);
      lastStart = at;
      if (at - now < 1) begin(entry);
      else entry.timer = scope.later(() => begin(entry), at - now);
    }
    pending.clear();
  };
  const queue = (entry) => {
    if (entry.queued) return;
    entry.queued = true;
    pending.add(entry);
    if (!flushing) {
      flushing = true;
      scope.frame(flush);
    }
  };
  for (const entry of cards) {
    whenInView(scope, entry.card, { amount: 0.45, enter: () => queue(entry) });
    whenInView(scope, entry.card, { amount: 0.01, margin: "0px 0px -20% 0px", enter: () => queue(entry) });
  }
  let said = false;
  const say = (instant = false) => {
    if (said || !heading) return;
    said = true;
    heading.classList.remove("wait");
    if (instant) return;
    words.forEach((word, k) => scope.animation(word.animate([{ opacity: 0, transform: "translateY(.45em)" }, { opacity: 1, transform: "none" }], { duration: WORD_MS, delay: k * WORD_STEP, easing: RISE, fill: "backwards" })));
  };
  if (heading) {
    whenInView(scope, heading, { amount: 0.5, enter: () => say() });
    whenInView(scope, heading, { amount: 0.01, margin: "0px 0px -25% 0px", enter: () => say() });
  }
  const finish = () => {
    say(true);
    pending.clear();
    for (const entry of cards) {
      entry.timer?.();
      entry.done = entry.queued = true;
      entry.card.classList.remove("wait");
      if (entry.number) show(entry, entry.number.target);
    }
    for (const anim of root.getRootNode().getAnimations?.() || []) anim.finish();
    running.clear();
    stopLoop?.();
    stopLoop = null;
  };
  const sizes = new ResizeObserver(() => scope.frame(() => {
    const before = width;
    arrange();
    if (before !== width) {
      for (const entry of cards) if (entry.number) show(entry, entry.done && !running.has(entry) ? entry.number.target : entry.number.target * from);
    }
  }));
  sizes.observe(inner);
  scope.observe(sizes);
  return {
    refresh: () => {
      width = -1;
      arrange();
    },
    reveal() {
      finish();
      const target = cards[feature]?.card;
      target?.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  };
}
export {
  css,
  setup
};
