import { whenInView } from "./runtime/in-view.js";
import { clamp, lerp, outCubic, outQuad } from "./runtime/ease.js";
const NARROW = 760;
const START = 0.1;
const FADE = 0.3;
const HOLD = 0.4;
const WAIT = 1.5;
const SHOW = 1.2, ZOOM = 1.6;
const css = `
.stage{position:relative;overflow:hidden;overflow:clip;block-size:100vh;min-block-size:480px;background:var(--ground,#f2f1ee);color:var(--text,#141414);container-type:inline-size}
@supports (height:100svh){.stage{block-size:100svh}}
.slot.pic{position:absolute;inset:0;opacity:0}
.veil{position:absolute;inset:0;background:var(--ground,#f2f1ee);pointer-events:none}
.mark{position:absolute;inset:0 auto auto 0;margin:0;font-size:var(--size,200px);font-weight:500;line-height:1;letter-spacing:0;white-space:nowrap}
.glyph{position:absolute;inset:0 auto auto 0;display:inline-block}
.label,.text{position:absolute;margin:0;overflow-wrap:anywhere}
.label{color:var(--accent,#5a6b7d);font-size:clamp(12px,1vw,15px);font-weight:600;letter-spacing:.12em;line-height:1.5}
.text{font-size:clamp(14px,1.2vw,18px);line-height:1.6}
@supports (width:1cqw){.label{font-size:clamp(12px,1cqw,15px)}.text{font-size:clamp(14px,1.2cqw,18px)}}
`;
const px = (value) => `${value.toFixed(1)}px`;
function setup({ host, root, config, scope, reduced, motion, make, text, mark, slot }) {
  const stage = make("section", "stage"), picture = slot("media.0", { className: "pic" }), veil = make("div", "veil");
  const title = make("h2", "mark"), row = make("span", "glyphs"), letters = Array.from(config.mark || "").filter((letter) => letter.trim());
  const glyphs = letters.map((letter) => make("span", "glyph", letter));
  row.setAttribute("aria-hidden", "true");
  row.append(...glyphs);
  mark(row, "mark");
  title.append(make("span", "sr-only", config.mark || ""), row);
  const label = config.label ? text("p", "label", "label") : null, note = config.text ? text("p", "text", "text") : null;
  const lines = [label, note].filter(Boolean);
  stage.append(picture, veil, title, ...lines);
  root.append(stage);
  veil.style.opacity = String(clamp(motion.veil, 0, 0.8));
  let geo = null;
  const spread = motion.spread, origin = clamp(motion.origin, 0, 1);
  const lay = () => {
    const W = stage.clientWidth, H = stage.clientHeight;
    if (!W || !H) return;
    const slim = W < NARROW, edge = Math.max(16, 0.015 * W), room = W - 2 * edge, count = glyphs.length;
    const base = slim ? 0.24 * W : Math.min(0.15 * W, 0.26 * H);
    const measure = (size2) => {
      title.style.setProperty("--size", px(size2));
      return glyphs.map((node) => node.getBoundingClientRect().width || node.offsetWidth);
    };
    let size = base, widths = measure(size);
    const need = widths.reduce((sum, width) => sum + width, 0) + Math.max(0, count - 1) * 0.15 * size;
    if (need > room) {
      size = Math.floor(base * room / need);
      widths = measure(size);
    }
    const total2 = widths.reduce((sum, width) => sum + width, 0), gap = count > 1 ? (room - total2) / (count - 1) : 0;
    let x = count > 1 ? edge : (W - total2) / 2;
    const ends = widths.map((width) => {
      const at = x;
      x += width + gap;
      return at;
    });
    const widest = Math.max(1, ...widths), centre = lerp(-0.6 * widest, W + 0.6 * widest, origin);
    const starts = widths.map((width) => centre - width / 2);
    const far = Math.max(1, ...ends.map((end, index) => Math.abs(end - starts[index])));
    const times = ends.map((end, index) => spread * (0.55 + 0.45 * Math.sqrt(Math.abs(end - starts[index]) / far)));
    title.style.top = px(H / 2 - size / 2);
    if (label) Object.assign(label.style, { left: px(edge), top: px(Math.max(edge, 0.05 * H)), maxWidth: px(slim ? room : Math.min(0.4 * W, 420)) });
    if (note) Object.assign(note.style, { left: px(slim ? edge : 0.56 * W), bottom: px(Math.max(edge, 0.06 * H)), maxWidth: px(slim ? room : Math.min(W - 0.56 * W - edge, 460)) });
    geo = { starts, ends, times };
    was.clear();
  };
  const settleAt = START + spread, revealAt = settleAt + HOLD, total = revealAt + ZOOM;
  const was = /* @__PURE__ */ new Map();
  const put = (node, name, value) => {
    const old = was.get(node) || {};
    if (old[name] === value) return;
    old[name] = value;
    was.set(node, old);
    node.style[name] = value;
  };
  function render(t) {
    if (!geo) return;
    glyphs.forEach((node, index) => {
      const u = outCubic(clamp((t - START) / geo.times[index]));
      put(node, "transform", `translateX(${px(lerp(geo.starts[index], geo.ends[index], u))})`);
      put(node, "opacity", clamp((t - START) / FADE).toFixed(3));
    });
    const since = t - revealAt;
    put(picture, "opacity", outQuad(clamp(since / SHOW)).toFixed(3));
    put(picture, "transform", `scale(${(1.05 - 0.05 * outCubic(clamp(since / ZOOM))).toFixed(4)})`);
    lines.forEach((line, index) => {
      const rise = outCubic(clamp((since - 0.3 - 0.12 * index) / 0.6));
      put(line, "opacity", rise.toFixed(3));
      put(line, "transform", `translateY(${(14 * (1 - rise)).toFixed(1)}px)`);
    });
  }
  const watchSize = (after) => {
    let known = "", queued = false;
    const sizes = new ResizeObserver(() => {
      if (queued) return;
      queued = true;
      scope.frame(() => {
        queued = false;
        const now = `${stage.clientWidth}×${stage.clientHeight}`;
        if (now === known) return;
        known = now;
        lay();
        after();
      });
    });
    sizes.observe(stage);
    scope.observe(sizes);
    return () => {
      known = `${stage.clientWidth}×${stage.clientHeight}`;
    };
  };
  if (reduced) {
    lay();
    render(total);
    const remember2 = watchSize(() => render(total));
    remember2();
    return { refresh() {
      lay();
      render(total);
      remember2();
    } };
  }
  const media = picture.querySelector("img,video");
  const ready = () => !media || (media.localName === "img" ? media.complete && media.naturalWidth > 0 : media.readyState >= 2);
  let clock = 0, waited = 0, stop = null;
  const state = (value) => {
    host.dataset.state = value;
  };
  scope.add(() => {
    delete host.dataset.state;
  });
  const finish = () => {
    stop?.();
    stop = null;
    clock = total;
    render(total);
    state("done");
  };
  const start = () => {
    if (stop || clock >= total) return;
    state("running");
    stop = scope.loop((_, delta) => {
      const step = delta / 1e3;
      if (clock < revealAt && clock + step >= revealAt && !ready() && waited < WAIT) {
        waited += step;
        clock = revealAt - 1e-4;
      } else clock = Math.min(total, clock + step);
      render(clock);
      if (clock >= total) finish();
    });
  };
  lay();
  render(0);
  state("waiting");
  const remember = watchSize(() => render(clock));
  remember();
  whenInView(scope, stage, { amount: 0.34, enter: start });
  return {
    refresh() {
      lay();
      render(clock);
      remember();
    },
    reveal() {
      finish();
      stage.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  };
}
export {
  css,
  setup
};
