import { pinProgress } from "./runtime/scroll-progress.js";
import { segment, clamp, inOutCubic, outBack } from "./runtime/ease.js";
import { toWords, joinWords } from "./runtime/words.js";
const PATHS = ["media.0", "media.1"];
const FILL = [0.03, 0.54];
const POP = 0.07;
const WASH = [0.58, 0.72];
const STAMP = [0.72, 0.92];
const NOTE = [0.92, 0.97];
const SHOWN = 0.56;
const FOLLOW = 80;
const pop = outBack(1.9);
const css = `
.track{position:relative;block-size:calc(var(--screens,3.6)*100vh);block-size:calc(var(--screens,3.6)*100svh)}
.root{container-type:inline-size}
.stage,.plain{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);background:var(--paper,#f3f2ee);color:var(--ink,#16181c)}
@supports (width:1cqw){.stage,.plain{--u:1cqw}}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden}
.label,.note{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;overflow-wrap:anywhere}
.stage .label{position:absolute;inset-block-start:clamp(18px,calc(3*var(--u)),40px);inset-inline:var(--gutter)}
.hold{position:absolute;inset:0;display:grid;place-items:center;padding:clamp(64px,11vh,120px) var(--gutter)}
.hold-say{padding-block-start:max(clamp(64px,11vh,120px),var(--clear-top,0px))}
.hold-punch{padding-block-end:max(clamp(64px,11vh,120px),var(--clear-bottom,0px))}
.say{margin:0;inline-size:100%;font-size:calc(var(--shrink,1)*clamp(28px,calc(5.6*var(--u)),104px));font-weight:800;line-height:1.12;letter-spacing:-.01em;text-align:center}
.w{position:relative;display:inline-block;max-inline-size:100%;overflow-wrap:anywhere;color:transparent;-webkit-text-stroke:1px var(--ink,#16181c);-webkit-text-stroke-width:max(1px,.014em)}
.ink{position:absolute;inset:0;color:var(--ink,#16181c);opacity:0;will-change:opacity}
.slot.pill{display:inline-block;inline-size:1.7em;block-size:.74em;margin-inline:.12em;border-radius:999px;vertical-align:-.04em;background:var(--ink,#16181c);will-change:transform}
.wash{position:absolute;inset:-14% 0;background:var(--accent,#f2b84b);transform:translateY(100%);will-change:transform}
.punch{margin:0;inline-size:100%;font-size:calc(var(--shrink,1)*clamp(44px,calc(12*var(--u)),220px));font-weight:800;line-height:1.02;letter-spacing:-.02em;text-align:center}
.pw{display:inline-block;max-inline-size:100%;overflow-wrap:anywhere;opacity:0;will-change:transform,opacity}
.stage .note{position:absolute;inset-inline:var(--gutter);inset-block-end:clamp(18px,calc(3*var(--u)),36px);text-align:center;opacity:0}
.plain{padding:clamp(18px,calc(3*var(--u)),40px) var(--gutter) 0}
.plain .say{margin-block:clamp(40px,calc(9*var(--u)),120px);color:var(--ink,#16181c)}
.band{margin-inline:calc(var(--gutter)*-1);padding:clamp(40px,calc(9*var(--u)),120px) var(--gutter) clamp(22px,calc(4*var(--u)),48px);background:var(--accent,#f2b84b)}
.band .note{margin-block-start:clamp(24px,calc(5*var(--u)),60px);text-align:center}
`;
function spell(make, holder, sentence, className, onWord) {
  const words = toWords(sentence);
  const group = make("span");
  group.setAttribute("aria-hidden", "true");
  for (const word of words) {
    const node = make("span", className, word.text);
    onWord(node, word);
    group.append(node);
    if (word.gap) group.append(" ");
  }
  holder.append(make("span", "sr-only", joinWords(words)), group);
  return group;
}
function still({ root, config, make, text, slot }) {
  const block = make("section", "plain"), say = make("p", "say"), band = make("div", "band");
  say.append(text("span", "", "phraseA"), slot(PATHS[0], { className: "pill" }), text("span", "", "phraseB"), slot(PATHS[1], { className: "pill" }), text("span", "", "phraseC"));
  if (config.label) block.append(text("p", "label", "label"));
  band.append(text("p", "punch", "punch"));
  if (config.note) band.append(text("p", "note", "note"));
  block.append(say, band);
  root.append(block);
  return {};
}
function moving({ root, config, scope, motion, make, text, mark, slot }) {
  const track = make("section", "track"), stage = make("div", "stage");
  const sayHold = make("div", "hold hold-say"), say = make("div", "say"), wash = make("div", "wash");
  const punchHold = make("div", "hold hold-punch"), punch = make("p", "punch");
  const note = config.note ? text("p", "note", "note") : null;
  track.style.setProperty("--screens", String(1 + motion.length));
  const fills = [], pills = [];
  ["phraseA", "phraseB", "phraseC"].forEach((path, index) => {
    const group = mark(spell(make, say, config[path], "w", (node, word) => {
      const ink = make("span", "ink", word.text);
      node.append(ink);
      fills.push(ink);
    }), path);
    if (index < PATHS.length) {
      const pill = slot(PATHS[index], { className: "pill" });
      group.append(pill);
      pills.push({ node: pill, after: fills.length });
    }
  });
  const stamps = [];
  mark(spell(make, punch, config.punch, "pw", (node) => stamps.push(node)), "punch");
  sayHold.append(say);
  punchHold.append(punch);
  const label = config.label ? text("p", "label", "label") : null;
  if (label) stage.append(label);
  stage.append(sayHold, wash, punchHold);
  if (note) stage.append(note);
  track.append(stage);
  root.append(track);
  const squeeze = (node, hold) => {
    const style = getComputedStyle(hold), room = hold.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    let shrink = 1;
    node.style.setProperty("--shrink", "1");
    for (let round = 0; round < 16 && shrink > 0.3 && node.offsetHeight > room; round++) {
      shrink *= 0.92;
      node.style.setProperty("--shrink", shrink.toFixed(3));
    }
  };
  const refit = () => {
    stage.style.setProperty("--clear-top", label ? `${Math.ceil(label.offsetTop + label.offsetHeight + 16)}px` : "0px");
    stage.style.setProperty("--clear-bottom", note ? `${Math.ceil(stage.clientHeight - note.offsetTop + 16)}px` : "0px");
    squeeze(say, sayHold);
    squeeze(punch, punchHold);
  };
  const slice = (FILL[1] - FILL[0]) / (fills.length + 1);
  const beat = (STAMP[1] - STAMP[0]) / Math.max(1, stamps.length);
  const fall = Math.min(0.04, beat * 0.7);
  function render(progress) {
    fills.forEach((ink, index) => {
      const start = FILL[0] + index * slice;
      ink.style.opacity = segment(progress, start, start + slice * 2).toFixed(3);
    });
    for (const { node, after } of pills) {
      const out = segment(progress, FILL[0] + after * slice, FILL[0] + after * slice + POP);
      node.style.transform = `scale(${Math.max(0, pop(out)).toFixed(4)}) rotate(${(-18 * (1 - out)).toFixed(2)}deg)`;
    }
    const risen = segment(progress, WASH[0], WASH[1], inOutCubic);
    wash.style.transform = `translateY(${(100 * (1 - risen)).toFixed(3)}%) skewY(${(-5 * (1 - risen)).toFixed(3)}deg)`;
    stamps.forEach((node, index) => {
      const start = STAMP[0] + index * beat;
      const drop = segment(progress, start, start + fall), hit = drop ** 3;
      const recoil = Math.sin(Math.PI * segment(progress, start + fall, start + fall + beat * 0.5));
      const scale = (motion.zoom + (1 - motion.zoom) * hit) * (1 - 0.06 * recoil);
      const lean = (index % 2 ? 1 : -1) * motion.tilt * (1 - hit);
      node.style.opacity = clamp(drop * 2.5).toFixed(3);
      node.style.transform = `scale(${scale.toFixed(4)}) rotate(${lean.toFixed(2)}deg)`;
    });
    if (note) note.style.opacity = segment(progress, NOTE[0], NOTE[1]).toFixed(3);
  }
  refit();
  const pin = pinProgress(scope, track, render, { smooth: FOLLOW, stage });
  let known = `${stage.clientWidth}x${stage.clientHeight}`;
  const sizeWatch = new ResizeObserver(() => {
    const now = `${stage.clientWidth}x${stage.clientHeight}`;
    if (now === known) return;
    known = now;
    refit();
  });
  sizeWatch.observe(stage);
  scope.observe(sizeWatch);
  return {
    refresh() {
      refit();
      render(pin.value);
    },
    reveal() {
      const box = track.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + box.top + SHOWN * (box.height - stage.offsetHeight), behavior: "instant" });
      pin.refresh();
    }
  };
}
const setup = (context) => context.reduced ? still(context) : moving(context);
export {
  PATHS,
  css,
  setup
};
