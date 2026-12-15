import { clamp, outCubic } from "./runtime/ease.js";
import { toWords } from "./runtime/words.js";
const PATH = "media.0";
const LINES = 3;
const NARROW = 720;
const BEGIN = 0.95;
const FINISH = 0.3;
const LETTERS = 0.8;
const FLAP_FROM = 0.5;
const FADE = 0.15;
const DROP = 0.55;
const GROW = 1.3;
const FLAP_TILT = 0.8;
const FLAP_DROP = 8;
const glyphs = (text) => typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(text), (part) => part.segment) : Array.from(text);
const css = `
.stage{--u:1vw;container-type:inline-size;position:relative;padding-block:clamp(48px,8vw,120px);overflow:hidden;overflow:clip;background:var(--ground,#f4f1ea);color:var(--text,#15171a)}
@supports (width:1cqw){.stage{--u:1cqw}}
.inner{padding-inline:clamp(18px,calc(4*var(--u)),56px)}
.kicker{margin:0 0 clamp(14px,calc(2*var(--u)),28px);font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;color:var(--accent,#c8472d);overflow-wrap:anywhere}
.title{margin:0;font-size:clamp(40px,calc(11*var(--u)),170px);font-weight:800;line-height:1.04;letter-spacing:-.02em}
.line{display:block;perspective:5.5em;perspective-origin:12% 60%}
.word{display:inline-block;max-inline-size:100%;transform-style:preserve-3d}
.ch{display:inline-block;transform-origin:50% 100%}
.rule{block-size:2px;margin-block-start:clamp(18px,calc(2.4*var(--u)),36px);background:var(--accent,#c8472d);transform-origin:0 50%}
.lower{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,38%);align-items:start;gap:clamp(20px,calc(4*var(--u)),64px);margin-block-start:clamp(22px,calc(3.4*var(--u)),56px)}
.note{margin:0;max-inline-size:34em;font-size:clamp(15px,calc(1.3*var(--u)),20px);line-height:1.55;overflow-wrap:anywhere}
.flap{grid-column:2;perspective:1200px;perspective-origin:50% 100%}
.slot.pic{aspect-ratio:3/2;border-radius:6px;transform-origin:50% 100%}
.is-narrow .lower{grid-template-columns:minmax(0,1fr)}
.is-narrow .flap{grid-column:1}

.slot.pic.follows-asset{aspect-ratio:var(--asset-ratio);inline-size:min(100%,calc(100% * 1.25 * var(--asset-ratio)));margin-inline-start:auto}
.is-narrow .slot.pic.follows-asset{margin-inline-start:0}
`;
function setup({ root, config, scope, reduced, motion, make, text, mark, slot }) {
  const stage = make("section", "stage"), inner = make("div", "inner");
  if (config.kicker) inner.append(text("p", "kicker", "kicker"));
  const lines = (Array.isArray(config.lines) ? config.lines : []).slice(0, LINES).map((words, index) => ({ words: String(words ?? "").trim(), path: `lines.${index}` })).filter((entry) => entry.words);
  const title = make("h2", "title"), letters = [];
  if (lines.length) {
    title.append(make("span", "sr-only", lines.map((entry) => entry.words).join(" ")));
    for (const entry of lines) {
      const line = mark(make("span", "line"), entry.path);
      line.setAttribute("aria-hidden", "true");
      for (const word of toWords(entry.words)) {
        const box = make("span", "word");
        for (const sign of glyphs(word.text)) {
          const node = make("span", "ch", sign);
          box.append(node);
          letters.push({ node, at: -1 });
        }
        line.append(box);
        if (word.gap) line.append(" ");
      }
      title.append(line);
    }
    inner.append(title);
  }
  const rule = make("div", "rule"), lower = make("div", "lower"), flap = make("div", "flap"), pic = slot(PATH, { className: "pic" });
  rule.setAttribute("aria-hidden", "true");
  if (config.note) lower.append(text("p", "note", "note"));
  flap.append(pic);
  lower.append(flap);
  inner.append(rule, lower);
  stage.append(inner);
  root.append(stage);
  const fit = () => stage.classList.toggle("is-narrow", root.clientWidth < NARROW);
  fit();
  let queued = false, onFrame = fit;
  const request = () => {
    if (queued) return;
    queued = true;
    scope.frame(() => {
      queued = false;
      onFrame();
    });
  };
  const sizes = new ResizeObserver(request);
  sizes.observe(root);
  scope.observe(sizes);
  if (reduced) return { refresh: fit };
  const count = letters.length, step = count ? LETTERS / (count - 1 + motion.tail) : 0, span = motion.tail * step;
  let flapAt = -1;
  const draw = (progress) => {
    for (let index = 0; index < count; index++) {
      const item = letters[index], local2 = clamp((progress - index * step) / span);
      if (local2 === item.at) continue;
      item.at = local2;
      const style = item.node.style;
      if (local2 >= 1) {
        style.transform = "";
        style.opacity = "";
        continue;
      }
      const rest2 = 1 - outCubic(local2);
      style.opacity = clamp(local2 / FADE).toFixed(3);
      style.transform = `translateY(${(rest2 * DROP).toFixed(3)}em) rotateX(${(-rest2 * motion.tilt).toFixed(2)}deg) scale(${(1 + rest2 * (GROW - 1)).toFixed(4)})`;
    }
    rule.style.transform = progress >= 1 ? "" : `scaleX(${progress.toFixed(4)})`;
    const local = clamp((progress - FLAP_FROM) / (1 - FLAP_FROM));
    if (local === flapAt) return;
    flapAt = local;
    if (local >= 1) {
      pic.style.transform = "";
      pic.style.opacity = "";
      return;
    }
    const rest = 1 - outCubic(local);
    pic.style.opacity = clamp(local / FADE).toFixed(3);
    pic.style.transform = `translateY(${(rest * FLAP_DROP).toFixed(2)}%) rotateX(${(-rest * motion.tilt * FLAP_TILT).toFixed(2)}deg)`;
  };
  const anchor = count ? title : stage;
  const read = () => {
    const tall = window.innerHeight, top = anchor.getBoundingClientRect().top, bottom = stage.getBoundingClientRect().bottom;
    const from = tall * BEGIN, to = Math.max(tall * FINISH, tall - (bottom - top));
    return from - to < 1 ? top <= to ? 1 : 0 : clamp((from - top) / (from - to));
  };
  let goal = 0, shown = 0, stopLoop = null;
  const chase = () => {
    stopLoop ??= scope.loop((_, delta) => {
      const reach = delta / (motion.duration * 1e3), gap = goal - shown;
      shown = Math.abs(gap) <= reach ? goal : shown + Math.sign(gap) * reach;
      draw(shown);
      if (shown === goal) {
        stopLoop();
        stopLoop = null;
      }
    });
  };
  onFrame = () => {
    fit();
    goal = read();
    if (goal !== shown) chase();
  };
  draw(0);
  onFrame();
  scope.listen(window, "scroll", request, { passive: true });
  scope.listen(window, "resize", request);
  return {
    refresh: request,
    reveal() {
      pic.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      goal = shown = read();
      draw(shown);
    }
  };
}
export {
  LINES,
  PATH,
  css,
  setup
};
