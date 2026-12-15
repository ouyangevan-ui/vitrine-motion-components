import { whenInView } from "./runtime/in-view.js";
import { toWords } from "./runtime/words.js";
import { clamp } from "./runtime/ease.js";
const RISE = "cubic-bezier(.2,.7,.2,1)";
const RULE = 0.9, PICTURE = 0.9;
const ALIGNS = ["end", "start", "center", "split"];
const css = `
.block{--u:1vw;--lh:.95;container-type:inline-size;background:var(--ground,#efece6);color:var(--ink,#151515)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(48px,calc(7*var(--u)),120px) clamp(18px,calc(4*var(--u)),64px)}
.top{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:clamp(20px,calc(4*var(--u)),64px);align-items:start}
.intro{min-inline-size:0}
.label{margin:0 0 clamp(10px,calc(1.2*var(--u)),18px);color:var(--accent,#b5452f);font-size:clamp(12px,calc(1*var(--u)),15px);font-weight:600;letter-spacing:.12em;overflow-wrap:anywhere}
.text{margin:0;max-inline-size:34em;font-size:clamp(14px,calc(1.15*var(--u)),18px);line-height:1.55;overflow-wrap:anywhere}
.slot.pic{inline-size:clamp(160px,calc(22*var(--u)),340px)}
.slot.pic:not(.follows-asset){aspect-ratio:4/5}
.rule{display:block;block-size:1px;margin:clamp(28px,calc(4*var(--u)),64px) 0 clamp(18px,calc(2.4*var(--u)),36px);background:var(--accent,#b5452f);transform-origin:0 50%}
.heading{margin:0;font-size:clamp(36px,calc(7.2*var(--u)),140px);font-weight:800;line-height:var(--lh);letter-spacing:-.01em;text-align:end;overflow-wrap:anywhere}
.heading.start{text-align:start}
.heading.center{text-align:center}
.heading.split{text-align:justify;text-align-last:justify}
.line{display:block}
.w{display:inline-block;max-inline-size:100%;vertical-align:top;text-wrap:wrap}
.ch{position:relative;display:inline-block;vertical-align:top}
.ghost{visibility:hidden}
.cut{position:absolute;inset-inline:0;top:calc(var(--lh)*1em*var(--k)/var(--n));block-size:calc(var(--lh)*1em/var(--n));overflow:hidden;user-select:none;pointer-events:none}
.cut.first{top:-.18em;block-size:calc(var(--lh)*1em/var(--n) + .18em)}
.cut.last{block-size:calc(var(--lh)*1em/var(--n) + .22em)}
.cut>i{position:absolute;inset-inline:0;top:calc(var(--lh)*-1em*var(--k)/var(--n));font-style:normal}
.cut.first>i{top:.18em}
.whole .ghost{visibility:visible}
.whole .cut{visibility:hidden}
.wait .cut>i{transform:translateY(130%)}
.wait.above .cut>i{transform:translateY(-130%)}
.wait .rule{transform:scaleX(0)}
.wait .label,.wait .text{opacity:0}
.wait .slot.pic>img,.wait .slot.pic>video{transform:translateY(101%) scale(1.15)}
@container (max-width:640px){.top{grid-template-columns:minmax(0,1fr)}.slot.pic{inline-size:min(50%,280px)}}
`;
const noise = (a, b) => {
  const value = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return value - Math.floor(value);
};
const ranks = (scores) => {
  const order = scores.map((score, index) => [score, index]).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  const out = new Array(scores.length), last = Math.max(1, scores.length - 1);
  order.forEach(([, index], k) => {
    out[index] = k / last;
  });
  return out;
};
function setup({ host, root, config, scope, reduced, motion, make, text, mark, slot }) {
  const bands = clamp(Math.round(Number(motion.bands) || 3), 2, 4);
  const spread = clamp(Number(motion.spread ?? 0.7), 0.2, 1.5), piece = clamp(Number(motion.piece) || 0.5, 0.25, 1.2), stagger = clamp(Number(motion.stagger ?? 0.16), 0, 0.5);
  const above = motion.from === "above", align = ALIGNS.includes(motion.align) ? motion.align : "end";
  const lines = Array.isArray(config.lines) ? config.lines.slice(0, 4) : [];
  const block = make("section", reduced ? "block" : `block wait${above ? " above" : ""}`), inner = make("div", "inner");
  const top = make("div", "top"), intro = make("div", "intro");
  const label = config.label ? text("p", "label", "label") : null, desc = config.text ? text("p", "text", "text") : null;
  if (label) intro.append(label);
  if (desc) intro.append(desc);
  const picture = slot("media.0", { className: "pic" });
  top.append(intro, picture);
  const rule = make("i", "rule");
  rule.setAttribute("aria-hidden", "true");
  const heading = make("h2", `heading ${align}`), rows = [], shown = [];
  heading.style.setProperty("--n", String(bands));
  lines.forEach((value, index) => {
    if (!value) return;
    shown.push(value);
    const line = mark(make("span", "line"), `lines.${index}`), pieces = [];
    line.setAttribute("aria-hidden", "true");
    let letters = 0;
    for (const part of toWords(value)) {
      const word = make("span", "w");
      if (reduced) word.textContent = part.text;
      else for (const sign of Array.from(part.text)) {
        const letter = make("span", "ch");
        letter.append(make("span", "ghost", sign));
        for (let k = 0; k < bands; k++) {
          const cut = make("span", `cut${k === 0 ? " first" : ""}${k === bands - 1 ? " last" : ""}`), copy = make("i", "", sign);
          cut.style.setProperty("--k", String(k));
          cut.append(copy);
          letter.append(cut);
          pieces.push({ node: copy, letter: letters, band: k });
        }
        letters++;
        word.append(letter);
      }
      line.append(word);
      if (part.gap) line.append(" ");
    }
    heading.append(line);
    rows.push({ pieces, letters, index: rows.length });
  });
  heading.prepend(make("span", "sr-only", shown.join(" ")));
  inner.append(top, rule, heading);
  block.append(inner);
  root.append(block);
  if (reduced) return { refresh() {
  } };
  let total = Math.max(RULE, 0.1 + PICTURE, 0.85);
  for (const row of rows) {
    const scores = row.pieces.map((item) => 0.75 * noise(item.letter + 1, item.band + 1 + row.index * 7) + 0.25 * (item.letter / Math.max(1, row.letters - 1)));
    ranks(scores).forEach((rank, n) => {
      row.pieces[n].delay = row.index * stagger + rank * spread;
    });
    for (const item of row.pieces) total = Math.max(total, item.delay + piece);
  }
  let phase = "waiting";
  const state = (value) => {
    host.dataset.state = value;
  };
  scope.add(() => {
    delete host.dataset.state;
  });
  const anims = [], timers = [];
  const run = (node, keyframes, { delay, duration, easing = RISE }) => {
    const anim = node.animate(keyframes, { delay: delay * 1e3, duration: duration * 1e3, easing, fill: "backwards" });
    anims.push(anim);
    scope.animation(anim);
  };
  const settle = () => {
    block.classList.remove("wait");
    block.classList.add("whole");
    phase = "done";
    state("done");
  };
  const finish = () => {
    if (phase === "done") return;
    timers.forEach((off) => off());
    anims.forEach((anim) => anim.cancel());
    settle();
  };
  const play = () => {
    if (phase !== "waiting") return;
    phase = "running";
    state("running");
    block.classList.remove("wait");
    const lift = [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }];
    run(rule, [{ transform: "scaleX(0)" }, { transform: "none" }], { delay: 0, duration: RULE });
    const media = picture.querySelector("img,video");
    if (media) run(media, [{ transform: "translateY(101%) scale(1.15)" }, { transform: "none" }], { delay: 0.1, duration: PICTURE });
    if (label) run(label, lift, { delay: 0.15, duration: 0.6 });
    if (desc) run(desc, lift, { delay: 0.25, duration: 0.6 });
    const from = above ? "translateY(-130%)" : "translateY(130%)";
    for (const row of rows) for (const item of row.pieces) run(item.node, [{ transform: from }, { transform: "none" }], { delay: item.delay, duration: piece });
    timers.push(scope.later(settle, total * 1e3));
  };
  state("waiting");
  const target = rows.length ? heading : block;
  whenInView(scope, target, { amount: 0.4, enter: play });
  whenInView(scope, target, { amount: 0.01, margin: "0px 0px -15% 0px", enter: play });
  return {
    refresh() {
    },
    reveal() {
      finish();
      picture.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  };
}
export {
  css,
  setup
};
