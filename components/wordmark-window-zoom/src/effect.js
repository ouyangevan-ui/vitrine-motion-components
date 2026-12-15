import { pinProgress } from "./runtime/scroll-progress.js";
import { whenInView } from "./runtime/in-view.js";
import { animate } from "./runtime/tween.js";
import { segment, outCubic, outExpo } from "./runtime/ease.js";
import { findThroughPoint } from "./pick.js";
const PATHS = ["media.0", "media.1", "media.2"];
const ZOOM_END = 0.56;
const NOTES = [0, 0.1], NOTE_GAP = 0.02;
const SHADE = [0.46, 0.6];
const LINES = [0.56, 0.72], LINE_GAP = 0.06;
const EXTRAS = [0.74, 0.86], EXTRA_GAP = 0.04;
const REVEALED = 0.6;
const TOP = 4e-3;
const FOLLOW = 80;
const MAX_REACH = 900;
const WEIGHT = 800;
const css = `
.track{position:relative;block-size:calc(var(--screens,3)*100vh);block-size:calc(var(--screens,3)*100svh)}
.stage,.plain{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);container-type:inline-size;background:var(--cover,#14161a);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.stage,.plain{--u:1cqw}}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden}
.pictures{position:absolute;inset:0;will-change:transform}
.pictures .slot{position:absolute;inset:0;opacity:0;transition:opacity .2s linear}
.pictures .slot.is-on{opacity:1}
.cover{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%}
.shade{position:absolute;inset:0;opacity:0;background:linear-gradient(0deg,rgb(0 0 0/.76),rgb(0 0 0/.14) 54%,rgb(0 0 0/.32))}
.shade.is-on{opacity:1}
.note{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;overflow-wrap:anywhere}
.stage .note{position:absolute;max-inline-size:44%}
.stage .note-a{inset-block-start:clamp(18px,calc(3*var(--u)),40px);inset-inline-start:var(--gutter)}
.stage .note-b{inset-block-end:clamp(18px,calc(3*var(--u)),36px);inset-inline-end:var(--gutter);display:flex;align-items:center;gap:10px}
.drip{flex:none;display:block;inline-size:1px;block-size:36px;overflow:hidden;background:rgb(255 255 255/.28)}
.drip i{display:block;block-size:100%;background:var(--accent,#f2b84b)}
.copy{display:flex;align-items:flex-end;justify-content:space-between;gap:clamp(20px,calc(4*var(--u)),72px)}
.stage .copy{position:absolute;inset-inline:var(--gutter);inset-block-end:clamp(22px,4.5vh,56px);pointer-events:none}
.stage .copy.is-live{pointer-events:auto}
.headline{flex:1 1 0;margin:0;min-inline-size:0;font-size:calc(clamp(34px,calc(7.6*var(--u)),132px)*var(--shrink,1));font-weight:800;line-height:1.04;letter-spacing:-.02em}
.line{display:block;overflow:hidden;padding-block:.08em .22em;margin-block:-.08em -.22em}
.line-b{color:var(--accent,#f2b84b)}
.rise{display:block;overflow-wrap:anywhere;will-change:transform}
.aside{flex:0 0 auto;inline-size:min(32ch,38%);min-inline-size:0;display:grid;gap:18px;justify-items:start}
.text{margin:0;font-size:clamp(15px,calc(1.2*var(--u)),19px);line-height:1.5;overflow-wrap:anywhere}
.button{display:inline-block;max-inline-size:100%;padding:.85em 1.5em;border-radius:999px;background:var(--accent,#f2b84b);color:var(--cover,#14161a);font-size:clamp(14px,calc(1.05*var(--u)),16px);font-weight:600;text-decoration:none;overflow-wrap:anywhere}
.button:focus-visible{outline-color:var(--text,#f5f4f0)}
.plain{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:clamp(28px,6vw,80px);min-block-size:100vh;min-block-size:100svh;padding:clamp(18px,3vw,40px) var(--gutter) clamp(22px,4.5vh,56px)}
.plain-back,.plain-back .slot{position:absolute;inset:0}
.plain-top,.plain-body{position:relative}
.plain-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.plain-top .note{flex:1;min-inline-size:0}
.thumbs{flex:none;display:flex;gap:10px}
.thumbs .slot{inline-size:clamp(84px,calc(15*var(--u)),210px);aspect-ratio:16/10;border-radius:6px}
.word-plain{margin:0 0 .4em;font-size:clamp(22px,calc(3.4*var(--u)),52px);font-weight:800;line-height:1.1;overflow-wrap:anywhere}
.plain-body .note{margin-block-start:clamp(18px,calc(3*var(--u)),36px)}
@media (max-width:760px){
.copy{flex-direction:column;align-items:flex-start}
.headline{flex:0 1 auto}
.aside{flex:none;inline-size:auto;max-inline-size:36ch}
.stage .note{max-inline-size:72%}
}
@container (max-width:760px){
.copy{flex-direction:column;align-items:flex-start}
.headline{flex:0 1 auto}
.aside{flex:none;inline-size:auto;max-inline-size:36ch}
.stage .note{max-inline-size:72%}
}
`;
const safeLink = (value) => /^(#|\/(?!\/)|https?:\/\/|mailto:|tel:)/i.test(value.trim()) ? value.trim() : "#";
const glyphs = (text) => typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(text), (part) => part.segment) : Array.from(text);
function buildCopy({ make, text, config }) {
  const box = make("div", "copy"), headline = make("p", "headline"), aside = make("div", "aside");
  const lines = [], extras = [];
  ["headlineA", "headlineB"].forEach((path, index) => {
    if (!config[path]) return;
    const line = make("span", index ? "line line-b" : "line"), rise = text("span", "rise", path);
    line.append(rise);
    headline.append(line);
    lines.push(rise);
  });
  if (config.text) extras.push(text("p", "text", "text"));
  if (config.button) {
    const button = text("a", "button", "button");
    button.href = safeLink(config.buttonLink);
    extras.push(button);
  }
  aside.append(...extras);
  if (lines.length) box.append(headline);
  if (extras.length) box.append(aside);
  return { box, lines, extras };
}
function still(context) {
  const { root, config, make, text, slot } = context;
  const block = make("section", "plain"), back = make("div", "plain-back"), top = make("div", "plain-top"), thumbs = make("div", "thumbs"), body = make("div", "plain-body");
  back.append(slot(PATHS[0]), make("div", "shade is-on"));
  thumbs.append(slot(PATHS[1]), slot(PATHS[2]));
  if (config.labelA) top.append(text("p", "note", "labelA"));
  top.append(thumbs);
  body.append(text("h2", "word-plain", "wordmark"), buildCopy(context).box);
  if (config.labelB) body.append(text("p", "note", "labelB"));
  block.append(back, top, body);
  root.append(block);
  return {};
}
function moving(context) {
  const { host, root, config, scope, motion, make, text, mark, slot } = context;
  const track = make("section", "track"), stage = make("div", "stage"), pictures = make("div", "pictures");
  const cover = make("canvas", "cover"), shade = make("div", "shade");
  const frames = PATHS.map((path) => slot(path));
  const copy = buildCopy(context), notes = [];
  track.style.setProperty("--screens", String(1 + motion.length));
  frames[0].classList.add("is-on");
  pictures.append(...frames);
  cover.setAttribute("aria-hidden", "true");
  mark(cover, "wordmark");
  stage.append(pictures, cover, shade, make("h2", "sr-only", config.wordmark));
  if (config.labelA) notes.push(text("p", "note note-a", "labelA"));
  if (config.labelB) {
    const hint = make("p", "note note-b"), drip = make("span", "drip"), drop = make("i");
    drip.setAttribute("aria-hidden", "true");
    drip.append(drop);
    hint.append(text("span", "", "labelB"), drip);
    notes.push(hint);
    animate(scope, drop, [{ transform: "translateY(-100%)" }, { transform: "translateY(100%)" }], { duration: 1700, iterations: Infinity, easing: "cubic-bezier(.65,0,.35,1)" });
  }
  stage.append(...notes, copy.box);
  track.append(stage);
  root.append(track);
  const pen = cover.getContext("2d");
  const word = config.wordmark.trim();
  let plan = null, painted = -1;
  const write = (target) => {
    target.font = plan.font;
    target.textAlign = "left";
    target.textBaseline = "alphabetic";
    target.fillStyle = "#000";
    target.fillText(word, plan.x, plan.y);
  };
  function measure() {
    const width = stage.clientWidth, height = stage.clientHeight;
    plan = null;
    painted = -1;
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    cover.width = Math.round(width * ratio);
    cover.height = Math.round(height * ratio);
    plan = { width, height, ratio, font: "", x: 0, y: 0, origin: null, reach: 1 };
    if (!word) return;
    const family = getComputedStyle(host).fontFamily || "sans-serif", trial = 200;
    pen.font = `${WEIGHT} ${trial}px ${family}`;
    const ink = pen.measureText(word);
    const wide = ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight, tall = ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent;
    if (!(wide > 0 && tall > 0)) return;
    const fit = Math.min(width * 0.9 / wide, height * 0.6 / tall);
    const box = { x: (width - wide * fit) / 2, y: height * 0.47 - tall * fit / 2, width: wide * fit, height: tall * fit };
    plan.font = `${WEIGHT} ${trial * fit}px ${family}`;
    plan.x = box.x + ink.actualBoundingBoxLeft * fit;
    plan.y = box.y + ink.actualBoundingBoxAscent * fit;
    let span = null;
    if (motion.letter >= 1) {
      const parts = glyphs(word), index = Math.min(parts.length, Math.round(motion.letter)) - 1;
      const left = pen.measureText(parts.slice(0, index).join("")).width, right = pen.measureText(parts.slice(0, index + 1).join("")).width;
      span = { from: plan.x + left * fit, to: plan.x + right * fit };
    }
    const found = span && findThroughPoint({ draw: write, box, stage: plan, span }) || findThroughPoint({ draw: write, box, stage: plan });
    if (!found) return;
    plan.origin = { x: found.x, y: found.y };
    plan.reach = Math.min(found.reach, MAX_REACH);
    host.dataset.through = `${Math.round(found.x)},${Math.round(found.y)},${plan.reach.toFixed(1)}`;
  }
  function fitCopy() {
    copy.box.style.removeProperty("--shrink");
    const room = stage.clientHeight * 0.84;
    let shrink = 1;
    for (let round = 0; round < 8 && copy.box.offsetHeight > room && shrink > 0.4; round++) {
      shrink = Math.max(0.4, shrink * Math.min(0.94, Math.sqrt(room / copy.box.offsetHeight)));
      copy.box.style.setProperty("--shrink", shrink.toFixed(3));
    }
  }
  function paint(scale) {
    const { width, height, ratio, origin } = plan;
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.globalCompositeOperation = "source-over";
    pen.fillStyle = "#14161a";
    pen.fillStyle = config.style.cover;
    pen.fillRect(0, 0, width, height);
    pen.globalCompositeOperation = "destination-out";
    pen.setTransform(ratio * scale, 0, 0, ratio * scale, ratio * origin.x * (1 - scale), ratio * origin.y * (1 - scale));
    write(pen);
    painted = scale;
  }
  let showing = 0, locked = false, wanted = -1, visible = false, cancelCut = null;
  const show = (index) => {
    if (index === showing) return;
    frames[showing].classList.remove("is-on");
    frames[index].classList.add("is-on");
    showing = index;
  };
  const rest = () => {
    cancelCut?.();
    cancelCut = null;
  };
  const queue = () => {
    rest();
    if (!visible || locked) return;
    cancelCut = scope.later(() => {
      cancelCut = null;
      if (!document.hidden) show((showing + 1) % frames.length);
      queue();
    }, (showing === 0 ? motion.hold : motion.cut) * 1e3);
  };
  const lock = (yes) => {
    if (yes) {
      locked = true;
      rest();
      show(wanted >= 0 ? wanted : 0);
    } else if (locked) {
      locked = false;
      wanted = -1;
      show(0);
      queue();
    }
  };
  function render(progress) {
    const zoom = segment(progress, 0, ZOOM_END);
    if (plan?.origin && zoom < 1) {
      const scale = plan.reach ** zoom ** 1.7;
      if (scale !== painted) paint(scale);
      cover.style.opacity = "1";
    } else cover.style.opacity = "0";
    pictures.style.transform = `scale(${(1.16 - 0.16 * outCubic(zoom)).toFixed(4)})`;
    shade.style.opacity = segment(progress, SHADE[0], SHADE[1]).toFixed(3);
    notes.forEach((node, index) => {
      const gone = segment(progress, NOTES[0] + index * NOTE_GAP, NOTES[1] + index * NOTE_GAP);
      node.style.opacity = (1 - gone).toFixed(3);
      node.style.transform = `translateY(${(-16 * gone).toFixed(1)}px)`;
    });
    copy.lines.forEach((node, index) => {
      const up = segment(progress, LINES[0] + index * LINE_GAP, LINES[1] + index * LINE_GAP, outExpo);
      node.style.transform = `translateY(${(112 * (1 - up)).toFixed(2)}%)`;
    });
    copy.extras.forEach((node, index) => {
      const shown = segment(progress, EXTRAS[0] + index * EXTRA_GAP, EXTRAS[1] + index * EXTRA_GAP, outCubic);
      node.style.opacity = shown.toFixed(3);
      node.style.transform = `translateY(${(28 * (1 - shown)).toFixed(1)}px)`;
    });
    copy.box.classList.toggle("is-live", progress > EXTRAS[0]);
    lock(progress > TOP);
  }
  measure();
  fitCopy();
  scope.add(() => {
    delete host.dataset.through;
  });
  const pin = pinProgress(scope, track, render, { smooth: FOLLOW, stage });
  const relayout = () => {
    measure();
    fitCopy();
    render(pin.value);
  };
  let known = `${stage.clientWidth}x${stage.clientHeight}`;
  const sizeWatch = new ResizeObserver(() => {
    const now = `${stage.clientWidth}x${stage.clientHeight}`;
    if (now === known) return;
    known = now;
    relayout();
  });
  sizeWatch.observe(stage);
  scope.observe(sizeWatch);
  if (document.fonts) scope.listen(document.fonts, "loadingdone", relayout);
  whenInView(scope, track, { amount: 0.02, once: false, enter: () => {
    visible = true;
    queue();
  }, leave: () => {
    visible = false;
    rest();
  } });
  const jump = (to) => {
    const box = track.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + box.top + to * (box.height - stage.offsetHeight), behavior: "instant" });
    pin.refresh();
  };
  scope.listen(copy.box, "focusin", (event) => {
    if (event.target.matches(":focus-visible") && pin.value < EXTRAS[1] + EXTRA_GAP) jump(1);
  });
  return {
    refresh: relayout,
    reveal(path) {
      wanted = PATHS.indexOf(path);
      jump(REVEALED);
    }
  };
}
function setup(context) {
  const canDraw = !context.reduced && Boolean(document.createElement("canvas").getContext?.("2d"));
  return canDraw ? moving(context) : still(context);
}
export {
  PATHS,
  css,
  setup
};
