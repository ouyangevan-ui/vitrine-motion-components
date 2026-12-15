import { pinProgress } from "./runtime/scroll-progress.js";
import { whenInView } from "./runtime/in-view.js";
import { tween } from "./runtime/tween.js";
import { segment, linear, inOutSine, outExpo } from "./runtime/ease.js";
const COUNT = 4;
const PATHS = Array.from({ length: COUNT }, (_, index) => `media.${index}`);
const HOLD = 0.2;
const TAIL = 0.3;
const SHOW = 0.55;
const NEAR = 0.4;
const LAG = 14;
const DRIFT = 26;
const STAGGER = 0.09;
const CELLS = 11;
const FOLLOW = 80;
const NARROW = 760;
const ASIDE = [8, 24, 12, 28], DROP = [15, 11, 19, 13];
const two = (number) => String(number).padStart(2, "0");
const itemAt = (config, index) => config.items?.[index] || { value: "", label: "" };
const shownItems = (config) => PATHS.map((path, index) => ({ path, index, value: itemAt(config, index).value, label: itemAt(config, index).label })).filter((item) => item.value || item.label);
const css = `
.track{position:relative;block-size:calc(var(--screens,1)*100vh);block-size:calc(var(--screens,1)*100svh)}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;background:var(--ground,#111317)}
.root{container-type:inline-size}
.panel,.tile{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px)}
@supports (width:1cqw){.panel,.tile{--u:1cqw}}
.panel{position:absolute;inset:0;overflow:hidden}
.panel:not(.is-off){will-change:transform}
.panel.is-off{visibility:hidden}
.tone-0{background:var(--ground,#111317);color:var(--text,#f5f4f0)}
.tone-1{background:var(--accent,#f2b84b);color:var(--ink,#14161a)}
.tone-2{background:var(--paper,#ece9e1);color:var(--ink,#14161a)}
.tone-3{background:var(--ground,#111317);color:var(--accent,#f2b84b)}
.bar{display:flex;justify-content:space-between;gap:20px;margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em}
.panel .bar{position:absolute;z-index:2;inset-inline:var(--gutter);inset-block-start:clamp(18px,calc(3*var(--u)),40px)}
.kicker{min-inline-size:0;overflow-wrap:anywhere}
.page{margin-inline-start:auto;white-space:nowrap}
.slot.shot{inline-size:var(--wide);aspect-ratio:4/5;border-radius:clamp(4px,calc(.6*var(--u)),10px)}
.slot.shot.follows-asset{aspect-ratio:var(--asset-ratio);inline-size:min(var(--wide),calc(var(--wide) * 1.25 * var(--asset-ratio)))}
.panel .shot{position:absolute;inset-inline-end:calc(var(--aside,8)*1%);inset-block-start:calc(var(--drop,14)*1%);--wide:clamp(150px,calc(22*var(--u)),380px);will-change:transform}
.panel .sum{position:absolute;z-index:1;inset-inline:var(--gutter);inset-block-end:clamp(18px,4.5vh,52px);will-change:transform}
.what{margin:0 0 .5em;max-inline-size:26em;font-size:clamp(16px,calc(1.9*var(--u)),30px);font-weight:600;line-height:1.25;overflow-wrap:anywhere}
.figure{margin:0;font-weight:800;line-height:1}
.panel .figure{display:inline-flex;align-items:flex-end;font-size:clamp(96px,30vw,480px);white-space:nowrap}
.reel{display:block;block-size:1em;inline-size:var(--digit,.62em);overflow:hidden}
.strip,.strip b,.mark{display:block}
.strip b,.mark{block-size:1em;font-weight:inherit}
.strip b{text-align:center}
.mark{white-space:pre}
.gauge{position:absolute;visibility:hidden;font-size:100px;font-weight:800;line-height:1;white-space:nowrap}
.plain{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.tile{display:flex;flex-direction:column;gap:clamp(14px,calc(2*var(--u)),28px);min-inline-size:0;padding:clamp(18px,calc(3*var(--u)),40px) var(--gutter) clamp(22px,calc(3.4*var(--u)),48px)}
.tile .shot{align-self:flex-end;--wide:clamp(110px,calc(14*var(--u)),220px)}
.tile .sum{margin-block-start:auto}
.tile .figure{font-size:clamp(56px,calc(11*var(--u)),190px);overflow-wrap:anywhere}
@media (max-width:760px){.panel .shot{inset-inline-end:6%;inset-block-start:10%;--wide:50%}}
@media (max-width:640px){.plain{grid-template-columns:minmax(0,1fr)}.tile .figure{font-size:clamp(56px,calc(24*var(--u)),190px)}}
@container (max-width:760px){.panel .shot{inset-inline-end:6%;inset-block-start:10%;--wide:50%}}
@container (max-width:640px){.plain{grid-template-columns:minmax(0,1fr)}.tile .figure{font-size:clamp(56px,calc(24*var(--u)),190px)}}
`;
function buildPanel({ make, text, mark, slot, config }, item, order, total, rolling) {
  const box = make("article", `${rolling ? "panel" : "tile"} tone-${order % 4}`);
  const bar = make("p", "bar"), sum = make("div", "sum"), what = make("p", "what"), figure = make("p", "figure");
  const shot = slot(item.path, { className: "shot" }), reels = [];
  if (config.label) bar.append(text("span", "kicker", "label"));
  bar.append(make("span", "page", `${two(order + 1)} / ${two(total)}`));
  shot.style.setProperty("--aside", String(ASIDE[order % ASIDE.length]));
  shot.style.setProperty("--drop", String(DROP[order % DROP.length]));
  if (rolling) {
    figure.setAttribute("aria-hidden", "true");
    for (const sign of Array.from(item.value)) {
      if (!/[0-9]/.test(sign)) {
        figure.append(make("span", "mark", sign));
        continue;
      }
      const reel = make("span", "reel"), strip = make("span", "strip");
      for (let cell = 0; cell < CELLS; cell++) strip.append(make("b", "", String(cell % 10)));
      reel.append(strip);
      figure.append(reel);
      reels.push({ strip, digit: Number(sign), laps: reels.length + 1 });
    }
    what.append(make("span", "sr-only", `${item.value} `));
  } else figure.textContent = item.value;
  mark(figure, `items.${item.index}.value`);
  if (item.label) what.append(text("span", "", `items.${item.index}.label`));
  sum.append(what, figure);
  box.append(bar, shot, sum);
  return { path: item.path, box, sum, shot, figure, reels, off: null, run: null, rolled: false };
}
function still(context) {
  const { root, config, make } = context, items = shownItems(config), grid = make("section", "plain");
  items.forEach((item, order) => grid.append(buildPanel(context, item, order, items.length, false).box));
  root.append(grid);
  return {};
}
function moving(context) {
  const { root, config, scope, motion, make } = context, items = shownItems(config);
  const track = make("section", "track"), stage = make("div", "stage");
  const panels = items.map((item, order) => buildPanel(context, item, order, items.length, true));
  const steps = panels.length > 1 ? panels.length - 1 + TAIL : 0;
  track.style.setProperty("--screens", String(1 + steps * motion.length));
  const gauge = make("span", "gauge", "0");
  gauge.setAttribute("aria-hidden", "true");
  stage.append(...panels.map((panel) => panel.box), gauge);
  track.append(stage);
  root.append(track);
  function arrange() {
    const wide = stage.clientWidth, tall = stage.clientHeight;
    const cap = Math.min(wide * (wide < NARROW ? 0.5 : 0.36), tall * 0.56, 680);
    const digit = gauge.getBoundingClientRect().width / 100;
    if (digit > 0.3) stage.style.setProperty("--digit", `${(digit * 1.04).toFixed(4)}em`);
    for (const panel of panels) {
      panel.figure.style.fontSize = "100px";
      const natural = panel.figure.getBoundingClientRect().width;
      const fitted = natural > 0 ? panel.sum.clientWidth * 100 / natural : cap;
      panel.figure.style.fontSize = `${(Math.floor(Math.max(32, Math.min(cap, fitted)) * 10) / 10).toFixed(1)}px`;
    }
  }
  const place = (panel, time) => {
    panel.reels.forEach((reel, nth) => {
      const turned = (reel.laps * 10 + reel.digit) * segment(time, nth * STAGGER, nth * STAGGER + 1, outExpo);
      reel.strip.style.transform = `translateY(${(-(turned % 10) * 100 / CELLS).toFixed(3)}%)`;
    });
  };
  const state = (panel, value) => {
    panel.box.dataset.roll = value;
  };
  const play = (panel) => {
    if (panel.run || panel.rolled) return;
    const span = 1 + STAGGER * Math.max(0, panel.reels.length - 1);
    state(panel, "run");
    panel.run = tween(scope, {
      from: 0,
      to: span,
      duration: span * motion.roll * 1e3,
      ease: linear,
      update: (time) => place(panel, time),
      done: () => {
        panel.run = null;
        panel.rolled = true;
        state(panel, "done");
      }
    });
  };
  const rewind = (panel) => {
    if (!panel.run && !panel.rolled) return;
    panel.run?.cancel();
    panel.run = null;
    panel.rolled = false;
    place(panel, 0);
    state(panel, "wait");
  };
  const slide = new Array(panels.length + 1).fill(0);
  let present = false, close = false;
  const judge = () => {
    panels.forEach((panel, index) => {
      const entered = slide[index], covered = slide[index + 1];
      if (!present || entered <= 0 || covered >= 1) rewind(panel);
      else if (close && entered >= SHOW && covered <= 1 - SHOW) play(panel);
    });
  };
  function render(progress) {
    const at = progress * steps;
    panels.forEach((_, index) => {
      slide[index] = index ? segment(at - (index - 1), HOLD, 1, inOutSine) : 1;
    });
    panels.forEach((panel, index) => {
      const entered = slide[index], covered = slide[index + 1], off = entered <= 0 || covered >= 1;
      if (off !== panel.off) {
        panel.off = off;
        panel.box.classList.toggle("is-off", off);
      }
      if (off) return;
      panel.box.style.transform = `translate3d(${((1 - entered - motion.recede * covered) * 100).toFixed(3)}%,0,0)`;
      panel.sum.style.transform = `translate3d(${((1 - entered) * LAG).toFixed(3)}%,0,0)`;
      panel.shot.style.transform = `translate3d(0,${((1 - entered - covered) * DRIFT).toFixed(3)}%,0)`;
    });
    judge();
  }
  for (const panel of panels) {
    place(panel, 0);
    state(panel, "wait");
  }
  arrange();
  const pin = pinProgress(scope, track, render, { smooth: FOLLOW, stage });
  whenInView(scope, stage, { amount: 0.01, once: false, enter: () => {
    present = true;
    judge();
  }, leave: () => {
    present = false;
    close = false;
    judge();
  } });
  whenInView(scope, stage, { amount: NEAR, once: false, enter: () => {
    present = true;
    close = true;
    judge();
  }, leave: () => {
    close = false;
  } });
  let known = `${stage.clientWidth}x${stage.clientHeight}`;
  const sizeWatch = new ResizeObserver(() => {
    const now = `${stage.clientWidth}x${stage.clientHeight}`;
    if (now === known) return;
    known = now;
    arrange();
  });
  sizeWatch.observe(stage);
  scope.observe(sizeWatch);
  return {
    refresh: arrange,
    reveal(path) {
      const order = panels.findIndex((panel) => panel.path === path);
      if (order < 0) return;
      const box = track.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + box.top + (steps ? order / steps : 0) * (box.height - stage.offsetHeight), behavior: "instant" });
      pin.refresh();
    }
  };
}
const setup = (context) => context.reduced ? still(context) : moving(context);
export {
  COUNT,
  PATHS,
  css,
  setup
};
