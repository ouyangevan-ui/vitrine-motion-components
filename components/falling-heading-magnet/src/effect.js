import { whenInView } from "./runtime/in-view.js";
import { passProgress } from "./runtime/scroll-progress.js";
import { tween } from "./runtime/tween.js";
import { toWords, joinWords } from "./runtime/words.js";
import { clamp, segment, linear, outCubic, outBack, outBounce } from "./runtime/ease.js";
const PATH = "media.0";
const WEIGHT = 800;
const LAND = outBounce(3, 0.32);
const STRAIGHT = 0.7;
const HEADROOM = 30;
const POP = outBack(1.8);
const POP_SPAN = 0.5;
const POP_EARLY = 0.45;
const REACH = 1.7;
const INNER = 0.3;
const STIFF = 180, DAMP = 12;
const STEP = 1 / 120;
const SLACK = 12;
const MARGIN = 2;
const safeLink = (value) => /^(#|\/(?!\/)|https?:\/\/|mailto:|tel:)/i.test(value.trim()) ? value.trim() : "#";
const glyphs = (text) => typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(text), (part) => part.segment) : Array.from(text);
const scatter = (index, salt) => {
  let mixed = Math.imul(index + 1, 374761393) + Math.imul(salt, 668265263);
  mixed = Math.imul(mixed ^ mixed >>> 13, 1274126177);
  return ((mixed ^ mixed >>> 16) >>> 0) / 4294967296;
};
const css = `
.root{container-type:inline-size}
.outro{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);position:relative;padding:clamp(48px,calc(9*var(--u)),130px) var(--gutter) 0;overflow:hidden;background:var(--ground,#111317);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.outro{--u:1cqw}}
.kicker{margin:0 0 clamp(14px,calc(2*var(--u)),28px);font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;overflow-wrap:anywhere}
.heading{margin:0;font-size:clamp(48px,calc(13*var(--u)),240px);font-weight:800;line-height:1;letter-spacing:-.02em;overflow-wrap:anywhere}
.line{display:block}
.line-b{color:var(--accent,#f2b84b)}
.word,.ch{display:inline-block}
.word{max-inline-size:100%}
.heading.is-live .ch{will-change:transform}
.row{display:flex;align-items:center;justify-content:space-between;gap:clamp(20px,calc(4*var(--u)),60px);padding-block:clamp(24px,calc(4*var(--u)),56px) clamp(28px,calc(5*var(--u)),72px)}
.note{margin:0;max-inline-size:30em;font-size:clamp(15px,calc(1.25*var(--u)),20px);line-height:1.5;overflow-wrap:anywhere}
.orb{flex:none;display:block;margin-inline-start:auto;inline-size:clamp(112px,calc(12*var(--u)),190px);aspect-ratio:1;border-radius:50%;color:var(--ink,#14161a);text-decoration:none}
.orb:focus-visible{outline-color:var(--text,#f5f4f0)}
.face{display:grid;place-items:center;inline-size:100%;block-size:100%;padding:12%;border-radius:50%;background:var(--accent,#f2b84b);text-align:center}
.label{display:block;font-size:clamp(13px,calc(1.05*var(--u)),16px);font-weight:600;line-height:1.25;overflow-wrap:anywhere}
.band{position:relative;margin-inline:calc(var(--gutter)*-1);block-size:clamp(90px,calc(22*var(--u)),340px);overflow:hidden}
.slot.mark-pic{position:absolute;inset:0}
.slot.mark-pic>*{position:relative;inset-block-start:-${SLACK}%;block-size:${100 + 2 * SLACK}%}
.slot.mark-pic.is-picked{z-index:1}
.cover{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%}
@media (max-width:760px){.row{flex-direction:column;align-items:flex-start}.orb{margin-inline-start:0}}
@container (max-width:760px){.row{flex-direction:column;align-items:flex-start}.orb{margin-inline-start:0}}
`;
function buildLine({ make, mark }, sentence, className, pieces, path) {
  const words = toWords(sentence), line = make("span", className), group = make("span");
  group.setAttribute("aria-hidden", "true");
  for (const word of words) {
    const unit = make("span", "word");
    for (const sign of glyphs(word.text)) {
      const node = make("span", "ch", sign);
      unit.append(node);
      pieces.push({ node });
    }
    group.append(unit);
    if (word.gap) group.append(" ");
  }
  line.append(make("span", "sr-only", joinWords(words)), mark(group, path));
  return line;
}
function setup(context) {
  const { host, root, config, scope, reduced, motion, make, text, mark, slot } = context;
  const outro = make("section", "outro"), heading = make("h2", "heading"), row = make("div", "row"), band = make("div", "band");
  const pieces = [];
  if (config.kicker) outro.append(text("p", "kicker", "kicker"));
  ["headingA", "headingB"].forEach((path, index) => {
    if (!config[path]) return;
    const className = index ? "line line-b" : "line";
    heading.append(reduced ? text("span", className, path) : buildLine(context, config[path], className, pieces, path));
  });
  if (heading.childElementCount) outro.append(heading);
  const note = config.note ? text("p", "note", "note") : null;
  let orb = null, face = null, label = null;
  if (config.button) {
    orb = make("a", "orb");
    face = make("span", "face");
    label = text("span", "label", "button");
    orb.href = safeLink(config.buttonLink);
    face.append(label);
    orb.append(face);
  }
  if (note) row.append(note);
  if (orb) row.append(orb);
  if (row.childElementCount) outro.append(row);
  const picture = slot(PATH, { className: "mark-pic" }), cover = make("canvas", "cover");
  cover.setAttribute("aria-hidden", "true");
  mark(cover, "wordmark");
  band.append(picture, cover);
  if (config.wordmark) band.append(make("p", "sr-only", config.wordmark));
  outro.append(band);
  root.append(outro);
  const pen = cover.getContext?.("2d") || null, word = config.wordmark.trim();
  let drawnWide = 0;
  function drawMark() {
    const width = band.clientWidth;
    if (!pen || !width) return;
    drawnWide = width;
    const family = getComputedStyle(host).fontFamily || "sans-serif", trial = 200;
    pen.font = `${WEIGHT} ${trial}px ${family}`;
    const ink = pen.measureText(word);
    const wide = ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight, tall = ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent;
    if (!(word && wide > 0 && tall > 0)) {
      band.style.removeProperty("block-size");
      cover.style.display = "none";
      return;
    }
    const fit = Math.min(width * 0.97 / wide, clamp(width * 0.34, 110, 460) / tall);
    const height = Math.ceil(tall * fit) + 2 * MARGIN, ratio = Math.min(window.devicePixelRatio || 1, 2);
    band.style.blockSize = `${height}px`;
    cover.style.display = "";
    cover.width = Math.round(width * ratio);
    cover.height = Math.round(height * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.fillStyle = getComputedStyle(outro).backgroundColor;
    pen.fillRect(0, 0, width, height);
    pen.globalCompositeOperation = "destination-out";
    pen.font = `${WEIGHT} ${trial * fit}px ${family}`;
    pen.textAlign = "left";
    pen.textBaseline = "alphabetic";
    pen.fillStyle = "#000";
    pen.fillText(word, (width - wide * fit) / 2 + ink.actualBoundingBoxLeft * fit, MARGIN + ink.actualBoundingBoxAscent * fit);
    pen.globalCompositeOperation = "source-over";
  }
  drawMark();
  const bandWatch = new ResizeObserver(() => {
    if (band.clientWidth !== drawnWide) drawMark();
  });
  bandWatch.observe(band);
  scope.observe(bandWatch);
  if (document.fonts) scope.listen(document.fonts, "loadingdone", drawMark);
  if (reduced) return { refresh: drawMark };
  const media = picture.firstElementChild, shift = SLACK * 100 / (100 + 2 * SLACK);
  passProgress(scope, band, (progress) => {
    media.style.transform = `translate3d(0,${((progress - 0.5) * 2 * shift).toFixed(3)}%,0)`;
  });
  pieces.forEach((piece, index) => {
    piece.wait = Math.max(0, (index + (scatter(index, 1) - 0.5) * 0.8) * motion.stagger);
    piece.span = motion.fall * (0.85 + 0.3 * scatter(index, 2));
    piece.tilt = (index % 2 ? 1 : -1) * (18 + 28 * scatter(index, 3));
    piece.drop = 0;
    piece.landed = false;
  });
  const landing = pieces.reduce((latest, piece) => Math.max(latest, piece.wait + piece.span), 0);
  const popAt = Math.max(0, landing - POP_EARLY), total = Math.max(landing, popAt + POP_SPAN);
  const measure = () => {
    for (const piece of pieces) piece.drop = piece.node.offsetTop + piece.node.offsetHeight * 1.3 + HEADROOM;
  };
  function render(seconds) {
    for (const piece of pieces) {
      const gone = clamp((seconds - piece.wait) / piece.span);
      if (gone >= 1) {
        if (!piece.landed) {
          piece.landed = true;
          piece.node.style.transform = "";
        }
        continue;
      }
      piece.landed = false;
      const lift = piece.drop * (1 - LAND(gone)), turn = piece.tilt * (1 - outCubic(clamp(gone / STRAIGHT)));
      piece.node.style.transform = `translate3d(0,${(-lift).toFixed(1)}px,0) rotate(${turn.toFixed(2)}deg)`;
    }
    const grown = segment(seconds, popAt, popAt + POP_SPAN);
    if (face) face.style.transform = grown >= 1 ? "" : `scale(${Math.max(0, POP(grown)).toFixed(4)})`;
    if (note) note.style.opacity = grown >= 1 ? "" : outCubic(grown).toFixed(3);
  }
  const state = (value) => {
    host.dataset.state = value;
    heading.classList.toggle("is-live", value !== "done");
  };
  scope.add(() => {
    delete host.dataset.state;
    delete host.dataset.length;
  });
  host.dataset.length = total.toFixed(2);
  let run = null;
  const finish = () => {
    if (run) run.finish();
    else {
      run = { finish() {
      } };
      render(total);
      state("done");
    }
  };
  const start = () => {
    if (run) return;
    state("running");
    run = tween(scope, { from: 0, to: total, duration: total * 1e3, ease: linear, update: render, done: () => state("done") });
  };
  measure();
  render(0);
  state("waiting");
  whenInView(scope, heading.childElementCount ? heading : outro, { amount: 0.3, enter: start });
  const sizeWatch = new ResizeObserver(() => {
    measure();
    if (host.dataset.state === "waiting") render(0);
  });
  sizeWatch.observe(outro);
  scope.observe(sizeWatch);
  if (orb) scope.listen(orb, "focus", finish);
  if (orb && motion.pull > 0) {
    const fine = window.matchMedia("(hover:hover) and (pointer:fine)");
    const spring = { x: 0, y: 0, vx: 0, vy: 0, wantX: 0, wantY: 0 };
    let stopLoop = null;
    const tick = (_, delta) => {
      for (let left = delta / 1e3; left > 0; left -= STEP) {
        const dt = Math.min(left, STEP);
        spring.vx += (STIFF * (spring.wantX - spring.x) - DAMP * spring.vx) * dt;
        spring.vy += (STIFF * (spring.wantY - spring.y) - DAMP * spring.vy) * dt;
        spring.x += spring.vx * dt;
        spring.y += spring.vy * dt;
      }
      const settled = Math.abs(spring.wantX - spring.x) < 0.05 && Math.abs(spring.wantY - spring.y) < 0.05 && Math.abs(spring.vx) < 1 && Math.abs(spring.vy) < 1;
      if (settled) {
        Object.assign(spring, { x: spring.wantX, y: spring.wantY, vx: 0, vy: 0 });
        stopLoop?.();
        stopLoop = null;
      }
      const home = settled && spring.x === 0 && spring.y === 0;
      orb.style.transform = home ? "" : `translate3d(${spring.x.toFixed(2)}px,${spring.y.toFixed(2)}px,0)`;
      label.style.transform = home ? "" : `translate3d(${(spring.x * INNER).toFixed(2)}px,${(spring.y * INNER).toFixed(2)}px,0)`;
    };
    const aim = (x, y) => {
      if (x === spring.wantX && y === spring.wantY) return;
      spring.wantX = x;
      spring.wantY = y;
      stopLoop ??= scope.loop(tick);
    };
    scope.listen(outro, "pointermove", (event) => {
      if (event.pointerType === "touch" || !fine.matches) return;
      const box = orb.getBoundingClientRect(), radius = box.width / 2;
      const dx = event.clientX - (box.left + radius - spring.x), dy = event.clientY - (box.top + radius - spring.y);
      if (Math.hypot(dx, dy) < radius * REACH) aim(dx * motion.pull, dy * motion.pull);
      else aim(0, 0);
    });
    scope.listen(outro, "pointerleave", () => aim(0, 0));
  }
  return {
    refresh() {
      measure();
      drawMark();
    },
    reveal() {
      finish();
      band.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  };
}
export {
  PATH,
  css,
  setup
};
