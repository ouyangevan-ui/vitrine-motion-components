import { whenInView } from "./runtime/in-view.js";
import { animate } from "./runtime/tween.js";
const PATHS = ["media.0", "media.1", "media.2"];
const LEAD = 0.1;
const STEP = 0.12;
const CARD = 0.9, ZOOM = 1.3, NOTE = 0.6;
const SHRINK = 0.5;
const GLIDE = "cubic-bezier(.22,1,.36,1)";
const DRAW = "cubic-bezier(.65,0,.35,1)";
const CJK = /[⺀-鿿가-힯豈-﫿＀-￯]/;
const css = `
.block{--u:1vw;container-type:inline-size;background:var(--ground,#f4f3ef);color:var(--ink,#141414)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(56px,calc(8*var(--u)),128px) clamp(20px,calc(4*var(--u)),64px)}
.title{margin:0;font-weight:inherit;text-align:center}
.win{display:block;overflow:hidden;overflow:clip}
.win.open{overflow:visible}
.word{display:block;text-wrap:balance;overflow-wrap:anywhere}
.win.up{font-family:Georgia,"Iowan Old Style","Palatino Linotype",Palatino,"Times New Roman","Songti SC",SimSun,serif;font-style:italic;font-weight:400;
  font-size:calc(clamp(36px,calc(10.5*var(--u)),150px)*var(--fit,1));line-height:1.2;letter-spacing:-.01em;color:var(--upper,#3a3833)}
.win.up.plain{font-style:normal}
.win.down{font-size:calc(clamp(28px,calc(7.4*var(--u)),108px)*var(--fit,1));font-weight:800;line-height:1.02;letter-spacing:-.02em;
  padding-block-end:.2em;margin-block-end:-.2em}
.rule{display:block;block-size:1px;background:var(--line,#9c9a92)}
.text{max-inline-size:36em;margin:clamp(18px,calc(2.2*var(--u)),32px) auto 0;font-size:clamp(14px,calc(1.2*var(--u)),17px);line-height:1.6;text-align:center;overflow-wrap:anywhere}
.cards{--lanes:3;display:grid;grid-template-columns:repeat(var(--lanes),minmax(0,440px));justify-content:center;align-items:start;
  gap:clamp(16px,calc(2.4*var(--u)),36px);margin-block-start:clamp(40px,calc(6*var(--u)),96px)}
.card{margin:0;min-inline-size:0}
.card .slot.pic{inline-size:100%}
.card .slot.pic:not(.follows-asset){aspect-ratio:4/5}
.card .slot.pic.follows-asset{inline-size:min(100%,calc(var(--asset-ratio) * 70vh));margin-inline:auto}
.name{margin:clamp(10px,calc(1.2*var(--u)),16px) 0 0;font-size:clamp(14px,calc(1.1*var(--u)),17px);font-weight:700;letter-spacing:.02em;line-height:1.3;overflow-wrap:anywhere}
.note{margin:4px 0 0;font-size:clamp(13px,calc(.95*var(--u)),15px);line-height:1.5;overflow-wrap:anywhere}
`;
function setup({ host, root, config, scope, reduced, motion, make, text, slot }) {
  const block = make("section", "block"), inner = make("div", "inner");
  const title = make("h2", "title"), rule = make("span", "rule");
  const upWin = config.upper ? make("span", "win up") : null, downWin = config.lower ? make("span", "win down") : null;
  const up = upWin ? text("span", "word", "upper") : null, down = downWin ? text("span", "word", "lower") : null;
  if (up) {
    if (CJK.test(config.upper)) upWin.classList.add("plain");
    upWin.append(up);
    title.append(upWin);
  }
  title.append(rule);
  if (down) {
    downWin.append(down);
    title.append(downWin);
  }
  const note = config.text ? text("p", "text", "text") : null;
  inner.append(title);
  if (note) inner.append(note);
  const count = Math.round(Math.min(PATHS.length, Math.max(1, motion.count)));
  const cards = make("div", "cards");
  const deck = PATHS.slice(0, count).map((path, index) => {
    const card = make("figure", `card c${index + 1}`), picture = slot(path, { className: "pic" });
    card.append(picture);
    const item = config.items?.[index] || {};
    if (item.title || item.text) {
      const caption = make("figcaption", "caption");
      if (item.title) caption.append(text("h3", "name", `items.${index}.title`));
      if (item.text) caption.append(text("p", "note", `items.${index}.text`));
      card.append(caption);
    }
    cards.append(card);
    return { card, media: picture.querySelector("img,video"), index, anims: [], launched: false };
  });
  inner.append(cards);
  block.append(inner);
  root.append(block);
  const pen = document.createElement("canvas").getContext("2d");
  const widest = (node) => {
    const style = getComputedStyle(node), spacing = parseFloat(style.letterSpacing) || 0;
    pen.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    let most = 0;
    for (const token of node.textContent.split(/\s+/)) {
      if (!token) continue;
      for (const part of CJK.test(token) ? Array.from(token) : [token]) most = Math.max(most, pen.measureText(part).width + spacing * Array.from(part).length);
    }
    return most;
  };
  let lanes = 1;
  const lay = () => {
    const W = block.clientWidth;
    if (!W) return;
    lanes = W < 720 ? 1 : count;
    cards.style.setProperty("--lanes", String(lanes));
    const room = title.clientWidth * 0.98;
    for (const [win, word] of [[upWin, up], [downWin, down]]) {
      if (!word) continue;
      win.style.setProperty("--fit", "1");
      const most = widest(word);
      if (most > room) win.style.setProperty("--fit", Math.max(SHRINK, Math.floor(room / most * 1e3) / 1e3).toFixed(3));
    }
  };
  lay();
  let known = block.clientWidth, queued = false;
  const sizes = new ResizeObserver(() => {
    if (queued) return;
    queued = true;
    scope.frame(() => {
      queued = false;
      if (block.clientWidth === known) return;
      known = block.clientWidth;
      lay();
    });
  });
  sizes.observe(block);
  scope.observe(sizes);
  const refresh = () => {
    known = block.clientWidth;
    lay();
  };
  const open = () => upWin?.classList.add("open");
  if (reduced) {
    open();
    return { refresh };
  }
  const rise = motion.rise * 1e3, lag = motion.lag * 1e3, line = motion.line * 1e3;
  const hold = (node, frames, duration, easing) => {
    const anim = animate(scope, node, frames, { duration, easing });
    anim.pause();
    return anim;
  };
  const head = [[hold(rule, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], line, DRAW), 0]];
  if (up) head.push([hold(up, [{ transform: "translateY(calc(100% + .25em))" }, { transform: "translateY(0)" }], rise, GLIDE), LEAD * 1e3, open]);
  if (down) head.push([hold(down, [{ transform: "translateY(calc(-100% - .25em))" }, { transform: "translateY(0)" }], rise, GLIDE), LEAD * 1e3 + lag]);
  if (note) head.push([hold(note, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], NOTE * 1e3, GLIDE), LEAD * 1e3 + lag + rise * 0.5]);
  for (const entry of deck) {
    entry.anims.push(hold(entry.card, [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "translateY(0)" }], CARD * 1e3, GLIDE));
    if (entry.media) entry.anims.push(hold(entry.media, [{ transform: "scale(1.08)" }, { transform: "scale(1)" }], ZOOM * 1e3, GLIDE));
  }
  let live = head.length + deck.reduce((sum, entry) => sum + entry.anims.length, 0);
  const state = (value) => {
    host.dataset.state = value;
  };
  scope.add(() => {
    delete host.dataset.state;
  });
  const run = (anim, delay, after) => {
    if (anim.playState === "idle") return;
    anim.effect.updateTiming({ delay: Math.max(0, delay) });
    anim.play();
    anim.finished.then(() => {
      anim.cancel();
      after?.();
      if (--live === 0) state("done");
    }, () => {
    });
  };
  let readyAt = null;
  const launch = (entry) => {
    if (entry.launched || readyAt === null) return;
    entry.launched = true;
    const wait = Math.max(0, readyAt - performance.now()) + entry.index % lanes * STEP * 1e3;
    for (const anim of entry.anims) run(anim, wait);
  };
  const start = () => {
    if (readyAt !== null) return;
    state("running");
    readyAt = performance.now() + LEAD * 1e3 + lag + rise * 0.6;
    for (const [anim, delay, after] of head) run(anim, delay, after);
    for (const entry of deck) if (entry.seen) launch(entry);
  };
  for (const entry of deck) whenInView(scope, entry.card, { amount: 0.15, enter: () => {
    entry.seen = true;
    launch(entry);
  } });
  whenInView(scope, title, { amount: 0.01, margin: "0px 0px -15% 0px", enter: start });
  state("waiting");
  return {
    refresh,
    reveal(path) {
      for (const [anim] of head) anim.cancel();
      for (const entry of deck) {
        entry.launched = true;
        for (const anim of entry.anims) anim.cancel();
      }
      readyAt ??= performance.now();
      open();
      state("done");
      const box = root.querySelector(`[data-media-path="${path}"]`);
      (box?.closest(".card") || box)?.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  };
}
export {
  PATHS,
  css,
  setup
};
