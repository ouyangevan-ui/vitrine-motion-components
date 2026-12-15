import { whenInView } from "./runtime/in-view.js";
import { tween } from "./runtime/tween.js";
import { segment, linear, outCubic, outExpo, inOutCubic } from "./runtime/ease.js";
const PATH = "media.0";
const BURSTS = [[0, 0.3, 0, 38], [0.36, 0.66, 38, 79], [0.72, 1, 79, 100]];
const BEAT = 0.12;
const SLAT_WAIT = 0.14, SLAT_GAP = 0.06;
const PICTURE_SPAN = 1.6;
const LINE_AT = 0.45, LINE_GAP = 0.1, LINE_SPAN = 0.9;
const CAPTION_AT = 0.75, CAPTION_SPAN = 0.7;
const CELLS = 11;
const css = `
.root{container-type:inline-size}
.scene{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);position:relative;display:flex;flex-direction:column;gap:clamp(40px,calc(10*var(--u)),160px);
  min-block-size:100vh;min-block-size:100svh;padding:clamp(18px,calc(3*var(--u)),40px) var(--gutter) clamp(24px,5vh,60px);overflow:hidden;
  background:var(--shutter,#14161a);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.scene{--u:1cqw}}
.backdrop,.backdrop .slot,.shade,.blind,.front,.front-face{position:absolute;inset:0}
.backdrop{will-change:transform}
.shade{background:linear-gradient(0deg,rgb(0 0 0/.74),rgb(0 0 0/.1) 56%,rgb(0 0 0/.3))}
.kicker{position:relative;z-index:4;margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;overflow-wrap:anywhere}
.words{position:relative;z-index:1;margin-block-start:auto}
.title{margin:0;font-size:clamp(34px,calc(7.6*var(--u)),132px);font-weight:800;line-height:1.04;letter-spacing:-.02em}
.line{display:block;overflow:hidden;padding-block:.08em .22em;margin-block:-.08em -.22em}
.line-b{color:var(--accent,#f2b84b)}
.rise{display:block;overflow-wrap:anywhere;will-change:transform}
.caption{margin:clamp(14px,calc(2*var(--u)),26px) 0 0;max-inline-size:44ch;font-size:clamp(15px,calc(1.2*var(--u)),19px);line-height:1.5;overflow-wrap:anywhere}
.blind{z-index:2;display:flex;padding-inline-end:1px}
.slat{flex:1 1 0;margin-inline-end:-1px;background:var(--accent,#f2b84b);will-change:transform}
.front{z-index:3;overflow:hidden;will-change:transform}
.front-face{background:var(--shutter,#14161a);will-change:transform}
.counter{position:absolute;inset-inline-start:var(--gutter);display:flex;
  inset-block-start:calc(min(100%,100vh) - 1em - clamp(22px,5vh,64px));inset-block-start:calc(min(100%,100svh) - 1em - clamp(22px,5vh,64px));
  font-size:clamp(88px,calc(27*var(--u)),400px);font-weight:800;line-height:1;letter-spacing:-.03em}
.reel{display:block;block-size:1em;inline-size:.62em;overflow:hidden}
.strip{display:block;will-change:transform}
.strip b{display:block;block-size:1em;font-weight:inherit;text-align:center}
.meter{position:absolute;inset-inline:0;inset-block-start:calc(min(100%,100vh) - 4px);inset-block-start:calc(min(100%,100svh) - 4px);block-size:4px;background:var(--accent,#f2b84b);transform-origin:0 50%}
.scene.is-open .blind,.scene.is-open .front{visibility:hidden}
`;
function buildWords({ make, text, config }) {
  const words = make("div", "words"), title = make("h2", "title"), lines = [];
  ["titleA", "titleB"].forEach((path, index) => {
    if (!config[path]) return;
    const line = make("span", index ? "line line-b" : "line"), rise = text("span", "rise", path);
    line.append(rise);
    title.append(line);
    lines.push(rise);
  });
  const caption = config.caption ? text("p", "caption", "caption") : null;
  if (lines.length) words.append(title);
  if (caption) words.append(caption);
  return { words, lines, caption };
}
function countAt(u) {
  let value = 0;
  for (const [start, end, from, to] of BURSTS) {
    if (u < start) break;
    value = from + (to - from) * outCubic(Math.min(1, (u - start) / (end - start)));
  }
  return value;
}
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, slot } = context;
  const scene = make("section", "scene"), backdrop = make("div", "backdrop");
  const { words, lines, caption } = buildWords(context);
  backdrop.append(slot(PATH));
  scene.append(backdrop, make("div", "shade"));
  if (config.kicker) scene.append(text("p", "kicker", "kicker"));
  scene.append(words);
  root.append(scene);
  if (reduced) return {};
  const blind = make("div", "blind"), front = make("div", "front"), face = make("div", "front-face");
  const slats = Array.from({ length: Math.round(motion.slats) }, () => make("span", "slat"));
  const counter = make("div", "counter"), meter = make("i", "meter");
  const strips = [0, 1, 2].map(() => {
    const reel = make("span", "reel"), strip = make("span", "strip");
    for (let cell = 0; cell < CELLS; cell++) strip.append(make("b", "", String(cell % 10)));
    reel.append(strip);
    counter.append(reel);
    return strip;
  });
  blind.setAttribute("aria-hidden", "true");
  front.setAttribute("aria-hidden", "true");
  blind.append(...slats);
  face.append(counter, meter);
  front.append(face);
  scene.append(blind, front);
  const count = motion.count, lift = motion.lift, liftAt = count + BEAT;
  const total = liftAt + lift * Math.max(1 + SLAT_WAIT + SLAT_GAP * (slats.length - 1), PICTURE_SPAN, LINE_AT + LINE_GAP * Math.max(0, lines.length - 1) + LINE_SPAN, CAPTION_AT + CAPTION_SPAN);
  const roll = (strip, position) => {
    strip.style.transform = `translateY(${(-position * 100 / CELLS).toFixed(3)}%)`;
  };
  function render(seconds) {
    const value = countAt(Math.min(1, seconds / count));
    const ones = value % 10, tens = Math.floor(value / 10) % 10, hundreds = Math.floor(value / 100);
    roll(strips[2], ones);
    roll(strips[1], tens + Math.max(0, ones - 9));
    roll(strips[0], hundreds + Math.max(0, value % 100 - 99));
    meter.style.transform = `scaleX(${(value / 100).toFixed(4)})`;
    const since = (seconds - liftAt) / lift;
    const up = segment(since, 0, 1, inOutCubic) * 100;
    front.style.transform = `translateY(${(-up).toFixed(3)}%)`;
    face.style.transform = `translateY(${up.toFixed(3)}%)`;
    slats.forEach((slat, index) => {
      const start2 = SLAT_WAIT + SLAT_GAP * index;
      slat.style.transform = `translateY(${(-101 * segment(since, start2, start2 + 1, inOutCubic)).toFixed(3)}%)`;
    });
    backdrop.style.transform = `scale(${(1.12 - 0.12 * segment(since, 0, PICTURE_SPAN, outCubic)).toFixed(4)})`;
    lines.forEach((line, index) => {
      const start2 = LINE_AT + LINE_GAP * index;
      line.style.transform = `translateY(${(112 * (1 - segment(since, start2, start2 + LINE_SPAN, outExpo))).toFixed(2)}%)`;
    });
    if (caption) {
      const shown = segment(since, CAPTION_AT, CAPTION_AT + CAPTION_SPAN, outCubic);
      caption.style.opacity = shown.toFixed(3);
      caption.style.transform = `translateY(${(20 * (1 - shown)).toFixed(1)}px)`;
    }
  }
  const mark = (state) => {
    host.dataset.state = state;
    scene.classList.toggle("is-open", state === "open");
  };
  scope.add(() => {
    delete host.dataset.state;
  });
  let run = null;
  const finish = () => {
    render(total);
    mark("open");
  };
  const start = () => {
    if (run) return;
    mark("running");
    run = tween(scope, { from: 0, to: total, duration: total * 1e3, ease: linear, update: render, done: () => mark("open") });
  };
  render(0);
  mark("waiting");
  whenInView(scope, scene, { amount: 0.34, enter: start });
  whenInView(scope, scene, { amount: 0.01, margin: "0px 0px -50% 0px", enter: start });
  return {
    reveal() {
      if (run) run.finish();
      else {
        run = { finish() {
        } };
        finish();
      }
      scene.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  };
}
export {
  PATH,
  css,
  setup
};
