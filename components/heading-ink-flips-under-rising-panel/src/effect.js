import { passProgress } from "./runtime/scroll-progress.js";
import { clamp } from "./runtime/ease.js";
const NARROW = 760;
const css = `
.root{container-type:inline-size}
.track{--u:1vw;position:relative}
@supports (width:1cqw){.track{--u:1cqw}}
.track{--gutter:clamp(18px,calc(4*var(--u)),60px);--pad:max(40px,calc(var(--hold,.12)*100vh))}
.hero{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;min-block-size:420px;overflow:hidden;overflow:clip;background:#222}
.hero>.slot.pic{position:absolute;inset:0;transform-origin:50% 60%}
.fade{position:absolute;inset:auto 0 0;block-size:55%;background:linear-gradient(to top,rgb(0 0 0/.45),rgb(0 0 0/0));pointer-events:none}
.shade{position:absolute;inset:0;background:var(--shade,#000);opacity:0;pointer-events:none}
.title{margin:0;max-inline-size:min(12em,100%);font-size:clamp(40px,calc(6.2*var(--u)),100px);font-weight:300;line-height:1.02;letter-spacing:-.015em;overflow-wrap:anywhere}
.hero>.light{position:absolute;left:var(--gutter);bottom:clamp(48px,12vh,140px);z-index:1;max-inline-size:min(12em,calc(100% - 2*var(--gutter)));color:var(--light,#fff)}
.panel{position:relative;z-index:1;min-block-size:100vh;min-block-size:100svh;padding:var(--pad) var(--gutter) clamp(56px,10vh,120px);background:var(--panel,#f3f1ec);color:var(--ink,#161616);overflow:hidden;overflow:clip}
.line{position:absolute;inset:0 0 auto;block-size:2px;background:var(--line,#b8915a);pointer-events:none}
.ink{color:var(--ink,#161616)}
.grid{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(28px,calc(5*var(--u)),96px);align-items:start;margin-block-start:clamp(24px,4vh,44px)}
.is-narrow .grid{grid-template-columns:minmax(0,1fr)}
.col{min-inline-size:0}
.sub{margin:0;font-size:clamp(20px,calc(2*var(--u)),30px);font-weight:400;line-height:1.25;overflow-wrap:anywhere}
.text{margin:clamp(14px,2vh,22px) 0 0;max-inline-size:34em;font-size:clamp(15px,calc(1.15*var(--u)),18px);line-height:1.65;overflow-wrap:anywhere}
.side{margin:0;min-inline-size:0}
.side>.slot{inline-size:100%;border-radius:2px}
.side>.slot:not(.follows-asset){aspect-ratio:4/5}
.side.follows>.slot{inline-size:min(100%,calc(100% * 1.25 * var(--r)));margin-inline:auto}
.note{margin:10px 0 0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.04em;overflow-wrap:anywhere}

.is-still .hero{position:relative}
.is-still .grid{margin-block-start:0}
`;
function setup({ root, config, scope, reduced, motion, make, text, mark, slot, ratio }) {
  const track = make("section", "track"), hero = make("div", "hero"), panel = make("div", "panel");
  track.style.setProperty("--hold", String(motion.hold ?? 0.12));
  const picture = slot("media.0", { className: "pic" }), fade = make("i", "fade"), shade = make("i", "shade");
  fade.setAttribute("aria-hidden", "true");
  shade.setAttribute("aria-hidden", "true");
  hero.append(picture, fade, shade);
  const light = config.heading ? text("h2", "title light", "heading") : null;
  if (light) hero.append(light);
  let ink = null;
  if (light && !reduced) {
    ink = mark(make("p", "title ink", String(config.heading)), "heading");
    ink.setAttribute("aria-hidden", "true");
    panel.append(ink);
  }
  if (motion.line !== false) {
    const line = make("i", "line");
    line.setAttribute("aria-hidden", "true");
    panel.append(line);
  }
  const grid = make("div", "grid"), col = make("div", "col"), side = make("figure", "side");
  if (config.sub) col.append(text("p", "sub", "sub"));
  if (config.text) col.append(text("p", "text", "text"));
  const shape = ratio("media.1");
  if (shape) {
    side.classList.add("follows");
    side.style.setProperty("--r", shape.toFixed(4));
  }
  side.append(slot("media.1"));
  if (config.note) side.append(text("figcaption", "note", "note"));
  grid.append(col, side);
  panel.append(grid);
  track.append(hero, panel);
  root.append(track);
  const layout = () => track.classList.toggle("is-narrow", root.clientWidth < NARROW);
  layout();
  if (reduced) {
    track.classList.add("is-still");
    const sizes2 = new ResizeObserver(() => scope.frame(layout));
    sizes2.observe(root);
    scope.observe(sizes2);
    return { refresh: layout };
  }
  const shown = { ink: "", shade: "", pic: "" };
  const write = (node, key, prop, value) => {
    if (node && shown[key] !== value) {
      node.style[prop] = value;
      shown[key] = value;
    }
  };
  const render = () => {
    const view = window.innerHeight, top = panel.getBoundingClientRect().top;
    if (ink && light) {
      const lift = Math.min(0, light.getBoundingClientRect().top - (top + ink.offsetTop));
      write(ink, "ink", "transform", lift < -0.05 ? `translate(0,${lift.toFixed(2)}px)` : "none");
    }
    const covered = clamp((view - top) / view);
    write(shade, "shade", "opacity", (covered * motion.shade).toFixed(3));
    write(picture, "pic", "transform", covered > 0 ? `scale(${(1 + covered * (motion.zoom - 1)).toFixed(4)})` : "none");
  };
  const pass = passProgress(scope, track, render);
  render();
  const refresh = () => {
    layout();
    pass.refresh();
    for (const key of Object.keys(shown)) shown[key] = "";
    render();
  };
  const sizes = new ResizeObserver(() => scope.frame(refresh));
  sizes.observe(root);
  scope.observe(sizes);
  scope.listen(window, "resize", () => scope.frame(refresh));
  return {
    refresh,
    reveal(path) {
      if (path === "media.0") window.scrollTo({ top: track.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
      else side.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      pass.refresh();
      render();
    }
  };
}
export {
  css,
  setup
};
