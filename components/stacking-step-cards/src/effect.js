import { passProgress } from "./runtime/scroll-progress.js";
import { clamp } from "./runtime/ease.js";
const COUNT = 4;
const PATHS = Array.from({ length: COUNT }, (_, index) => `media.${index}`);
const DEEPER = 0.3;
const two = (number) => String(number).padStart(2, "0");
const stepAt = (config, index) => config.steps?.[index] || { title: "", text: "" };
const css = `
.root{container-type:inline-size}
.deck{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);--tab:52px;--tall:680px;--edge:clamp(14px,calc(2*var(--u)),28px);position:relative;padding:clamp(48px,calc(9*var(--u)),130px) var(--gutter) clamp(40px,calc(7*var(--u)),100px);background:var(--ground,#111317);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.deck{--u:1cqw}}
.head{padding-block-end:clamp(28px,calc(5*var(--u)),72px)}
.kicker{margin:0 0 .8em;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;color:var(--accent,#f2b84b);overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:16em;font-size:clamp(34px,calc(6*var(--u)),104px);font-weight:800;line-height:1.06;letter-spacing:-.02em;overflow-wrap:anywhere}
.pile{position:relative;margin:0;padding:0;list-style:none}
.card{position:relative;display:flex;flex-direction:column;border-radius:clamp(12px,calc(1.6*var(--u)),22px);overflow:hidden}
.deck:not(.is-still) .card{position:sticky;inset-block-start:calc(var(--top,20px) + var(--i,0)*var(--tab));
  block-size:max(320px,min(var(--tall),calc(100vh - var(--top,20px) - (var(--n,4) - 1)*var(--tab) - 28px)));
  block-size:max(320px,min(var(--tall),calc(100svh - var(--top,20px) - (var(--n,4) - 1)*var(--tab) - 28px)));
  margin-block-end:calc(var(--gap,10)*1vh + (var(--n,4) - 1 - var(--i,0))*var(--tab));
  margin-block-end:calc(var(--gap,10)*1svh + (var(--n,4) - 1 - var(--i,0))*var(--tab));
  transform-origin:50% 0;will-change:transform}
.deck:not(.is-still) .pile::after{content:"";display:block;block-size:18vh;block-size:18svh}
.tone-0{background:var(--paper,#ece9e1);color:var(--ink,#14161a)}
.tone-1{background:var(--accent,#f2b84b);color:var(--ink,#14161a)}
.tone-2{background:var(--slate,#2a2e36);color:var(--text,#f5f4f0)}
.tone-3{background:var(--tint,#c5d3cc);color:var(--ink,#14161a)}
.tab{flex:none;display:flex;align-items:center;gap:.9em;block-size:var(--tab);padding-inline:var(--edge);font-size:clamp(17px,calc(1.9*var(--u)),26px);font-weight:700;line-height:1.3}
.no{flex:none}
.name{flex:1 1 auto;min-inline-size:0;margin:0;font:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.words{display:flex;flex-direction:column;justify-content:space-between;gap:16px;min-inline-size:0;min-block-size:0;padding-block-start:clamp(4px,calc(1*var(--u)),16px)}
.of{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em}
.body{flex:1 1 auto;min-block-size:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);grid-template-rows:minmax(0,1fr);gap:clamp(16px,calc(2.4*var(--u)),40px);padding:10px var(--edge) var(--edge)}
.text{margin:0;max-inline-size:22em;font-size:clamp(18px,calc(2.1*var(--u)),34px);font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.slot.pic{min-block-size:0;border-radius:clamp(8px,calc(1*var(--u)),14px)}
.shade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}
.is-still .card{margin-block-end:clamp(14px,calc(2*var(--u)),24px)}
.is-still .body{grid-template-rows:auto}
.is-still .slot.pic{aspect-ratio:6/5}
@media (max-width:760px){
.deck{--tab:44px;--tall:600px}
.body{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
.is-still .body{grid-template-rows:auto auto}
}
@container (max-width:760px){
.deck{--tab:44px;--tall:600px}
.body{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
.is-still .body{grid-template-rows:auto auto}
}
`;
function setup({ root, config, scope, reduced, motion, make, text, slot }) {
  const deck = make("section", reduced ? "deck is-still" : "deck"), pile = make("ol", "pile");
  if (config.label || config.heading) {
    const head = make("div", "head");
    if (config.label) head.append(text("p", "kicker", "label"));
    if (config.heading) head.append(text("h2", "heading", "heading"));
    deck.append(head);
  }
  const steps = PATHS.map((path, index) => ({ path, index, title: stepAt(config, index).title, text: stepAt(config, index).text })).filter((step) => step.title || step.text);
  const cards = steps.map((step, order) => {
    const box = make("li", `card tone-${order % 4}`), tab = make("div", "tab"), body = make("div", "body"), words = make("div", "words");
    box.style.setProperty("--i", String(order));
    tab.append(make("span", "no", two(order + 1)), text("h3", "name", `steps.${step.index}.title`));
    words.append(text("p", "text", `steps.${step.index}.text`), make("p", "of", `${two(order + 1)} / ${two(steps.length)}`));
    body.append(words, slot(step.path, { className: "pic" }));
    box.append(tab, body);
    pile.append(box);
    return { path: step.path, box, shade: null, rest: 0, scale: 1, dark: 0 };
  });
  deck.style.setProperty("--n", String(Math.max(1, cards.length)));
  deck.style.setProperty("--top", `${motion.offset}px`);
  deck.style.setProperty("--gap", String(motion.gap * 100));
  deck.append(pile);
  root.append(deck);
  if (reduced || !cards.length) return {};
  for (const card of cards) {
    card.shade = make("i", "shade");
    card.box.append(card.shade);
  }
  const measure = () => {
    for (const card of cards) card.rest = parseFloat(getComputedStyle(card.box).top) || 0;
  };
  const update = () => {
    const tall = window.innerHeight;
    const arrived = cards.map((card, order) => order ? clamp((tall - card.box.getBoundingClientRect().top) / Math.max(1, tall - card.rest)) : 0);
    let above = 0;
    for (let order = cards.length - 1; order >= 0; order--) {
      const card = cards[order];
      const scale = 1 - motion.shrink * above, dark = motion.dim * (Math.min(above, 1) + DEEPER * Math.max(0, above - 1));
      if (scale !== card.scale) {
        card.scale = scale;
        card.box.style.transform = scale === 1 ? "" : `scale(${scale.toFixed(4)})`;
      }
      if (dark !== card.dark) {
        card.dark = dark;
        card.shade.style.opacity = dark.toFixed(3);
      }
      above += arrived[order];
    }
  };
  measure();
  passProgress(scope, deck, update);
  const sizes = new ResizeObserver(() => {
    measure();
    update();
  });
  sizes.observe(deck);
  scope.observe(sizes);
  return {
    refresh() {
      measure();
      update();
    },
    reveal(path) {
      const order = cards.findIndex((card) => card.path === path);
      if (order < 0) return;
      let natural = pile.getBoundingClientRect().top + window.scrollY;
      for (const card of cards.slice(0, order)) natural += card.box.offsetHeight + parseFloat(getComputedStyle(card.box).marginBottom);
      window.scrollTo({ top: natural - cards[order].rest, behavior: "instant" });
      update();
    }
  };
}
export {
  COUNT,
  PATHS,
  css,
  setup
};
