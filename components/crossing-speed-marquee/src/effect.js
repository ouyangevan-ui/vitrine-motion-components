import { scrollVelocity, passProgress } from "./runtime/scroll-progress.js";
import { whenInView } from "./runtime/in-view.js";
import { approach, clamp, outCubic } from "./runtime/ease.js";
const PATHS = ["media.0", "media.1"];
const TOP_SCROLL = 2400;
const TURN = 220;
const NUDGE = 40;
const CLOSED = 0.3;
const OPEN_BY = 0.55;
const OVERHANG = 1.12;
const css = `
.root{container-type:inline-size}
.cross,.plain{--u:1vw;background:var(--ground,#111317)}
@supports (width:1cqw){.cross,.plain{--u:1cqw}}
.cross{position:relative;overflow:hidden}
.band{font-size:clamp(40px,calc(9*var(--u)),150px);font-weight:800;line-height:1;letter-spacing:-.02em;white-space:nowrap}
.cross .band{position:absolute;inset-inline-start:-6%;inline-size:112%;inset-block-start:50%;padding-block:.14em .16em;overflow:hidden;will-change:transform}
.band-top{z-index:1;background:var(--accent,#f2b84b);color:var(--ink,#14161a)}
.band-under{background:var(--ground,#111317);color:transparent;-webkit-text-stroke:1.5px var(--line,#f5f4f0)}
.lane{display:inline-flex;will-change:transform}
.unit,.pair{display:inline-flex;align-items:center;flex:none}
.word{flex:none}
.dot{flex:none;inline-size:.2em;block-size:.2em;margin-inline:.3em;border-radius:50%;background:currentColor}
.band-under .dot{background:var(--line,#f5f4f0)}
.slot.chip{flex:none;inline-size:1.3em;block-size:.62em;margin-inline:.22em;border-radius:999px}
.plain{display:grid}
.plain .band{padding:.2em clamp(18px,calc(4*var(--u)),56px);white-space:normal}
.plain .unit{flex-wrap:wrap;row-gap:.12em}
.plain .pair,.plain .word{flex:0 1 auto;min-inline-size:0}
.plain .word{overflow-wrap:anywhere}
@media (max-width:760px){.band{font-size:calc(15*var(--u))}}
@container (max-width:760px){.band{font-size:calc(15*var(--u))}}
`;
const wordsOf = (config) => ["wordA", "wordB", "wordC", "wordD"].filter((path) => config[path] && config[path].trim()).map((path) => ({ path, text: config[path] }));
function buildUnit({ make, text, slot }, words, withPictures, plain = false) {
  const unit = make("span", "unit");
  const list = withPictures ? words : [...words].reverse();
  list.forEach((word, index) => {
    const pair = make("span", "pair");
    pair.append(text("span", "word", word.path));
    if (withPictures && index % 2) pair.append(slot(PATHS[(index - 1) / 2 % PATHS.length], { className: "chip" }));
    else if (!(plain && index === list.length - 1)) pair.append(make("i", "dot"));
    unit.append(pair);
  });
  if (withPictures) for (let index = Math.floor(list.length / 2); index < PATHS.length; index++) unit.append(slot(PATHS[index], { className: "chip" }));
  return unit;
}
function still(context) {
  const { root, config, make } = context, block = make("section", "plain"), words = wordsOf(config);
  const top = make("div", "band band-top"), under = make("div", "band band-under");
  top.append(buildUnit(context, words, true, true));
  under.append(buildUnit(context, words, false, true));
  under.setAttribute("aria-hidden", "true");
  block.append(top, under);
  root.append(block);
  return {};
}
function moving(context) {
  const { root, config, scope, motion, make, slot } = context;
  const cross = make("section", "cross"), words = wordsOf(config);
  const lanes = [true, false].map((isTop) => {
    const band = make("div", isTop ? "band band-top" : "band band-under"), lane = make("div", "lane");
    lane.setAttribute("aria-hidden", "true");
    lane.append(buildUnit(context, words, isTop));
    band.append(lane);
    return { band, lane, isTop, heading: isTop ? 1 : -1, offset: 0, unit: 0 };
  });
  cross.append(make("p", "sr-only", words.map((word) => word.text).join(", ")), lanes[1].band, lanes[0].band);
  root.append(cross);
  function arrange() {
    const wide = cross.clientWidth;
    if (!wide) return;
    const bandTall = lanes[0].band.offsetHeight;
    cross.style.blockSize = `${Math.ceil(bandTall + wide * OVERHANG * Math.tan(motion.tilt * Math.PI / 180) + Math.max(32, wide * 0.05))}px`;
    for (const item of lanes) {
      item.unit = item.lane.firstElementChild.getBoundingClientRect().width;
      const need = item.unit > 0 ? Math.ceil(wide * OVERHANG / item.unit) + 1 : 1;
      while (item.lane.childElementCount < need) item.lane.append(buildUnit(context, words, item.isTop));
      while (item.lane.childElementCount > need) item.lane.lastElementChild.remove();
    }
  }
  let scrolling = 0, direction = 1, pace = motion.speed, stopLoop = null, held = false, heldAt = 0;
  scrollVelocity(scope, (value) => {
    scrolling = value;
    if (Math.abs(value) > NUDGE) direction = value < 0 ? -1 : 1;
    if (held && Math.abs(window.scrollY - heldAt) > 4) held = false;
  });
  const place = (item) => {
    item.lane.style.transform = `translate3d(${(-item.offset).toFixed(2)}px,0,0)`;
  };
  const flow = (_, delta) => {
    if (held) return;
    const wanted = direction * (motion.speed + Math.min(TOP_SCROLL, Math.abs(scrolling)) * motion.boost);
    pace = approach(pace, wanted, delta, TURN);
    for (const item of lanes) {
      if (!item.unit) continue;
      item.offset = ((item.offset + item.heading * pace * delta / 1e3) % item.unit + item.unit) % item.unit;
      place(item);
    }
  };
  whenInView(scope, cross, {
    amount: 0.01,
    once: false,
    enter: () => {
      stopLoop ??= scope.loop(flow);
    },
    leave: () => {
      stopLoop?.();
      stopLoop = null;
    }
  });
  const open = (progress) => {
    const angle = motion.tilt * (CLOSED + (1 - CLOSED) * outCubic(clamp(progress / OPEN_BY)));
    lanes[0].band.style.transform = `translateY(-50%) rotate(${(-angle).toFixed(3)}deg)`;
    lanes[1].band.style.transform = `translateY(-50%) rotate(${angle.toFixed(3)}deg)`;
  };
  arrange();
  const pass = passProgress(scope, cross, open);
  let known = cross.clientWidth;
  const sizeWatch = new ResizeObserver(() => {
    if (cross.clientWidth === known) return;
    known = cross.clientWidth;
    arrange();
    pass.refresh();
  });
  sizeWatch.observe(cross);
  scope.observe(sizeWatch);
  return {
    refresh() {
      arrange();
      pass.refresh();
    },
    reveal(path) {
      const top = lanes[0], chip = top.lane.querySelector(`[data-media-path="${path}"]`);
      cross.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      pass.refresh();
      if (!chip || !top.unit) return;
      const middle = chip.offsetLeft + chip.offsetWidth / 2 - top.band.clientWidth / 2;
      top.offset = middle > 0 ? middle % top.unit : 0;
      place(top);
      held = true;
      heldAt = window.scrollY;
      pace = 0;
    }
  };
}
const setup = (context) => context.reduced ? still(context) : moving(context);
export {
  PATHS,
  css,
  setup
};
