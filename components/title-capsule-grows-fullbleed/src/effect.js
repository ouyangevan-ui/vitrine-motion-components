import { pinProgress, passProgress } from "./runtime/scroll-progress.js";
import { clamp, segment, inOutCubic, outCubic } from "./runtime/ease.js";
import { toWords, joinWords } from "./runtime/words.js";
const PATH = "media.0";
const LOW = 480;
const GROW = [0.08, 0.62];
const TITLE = [0.08, 0.4];
const VEIL = [0.55, 0.72];
const COPY = [0.62, 0.9], LINE = 0.14, STEP = 0.05;
const SHOWN = 0.63;
const ROOM = 1.02;
const LIFT = 0.06;
const SWELL = 1.06;
const css = `
.root{container-type:inline-size}
.track{position:relative;block-size:calc((1 + var(--length,2.4))*100vh);block-size:calc((1 + var(--length,2.4))*100svh)}
.stage{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),58px);--air:clamp(20px,5vh,48px);--round:clamp(12px,calc(1.4*var(--u)),22px);
  position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;background:var(--ground,#efeee9);color:var(--ink,#141414)}
@supports (width:1cqw){.stage{--u:1cqw}}
.lead{position:absolute;inset:var(--air) var(--gutter) auto;z-index:0;margin:0;text-align:center;font-size:clamp(16px,calc(2.2*var(--u)),34px);font-weight:700;line-height:1.15;letter-spacing:.01em;overflow-wrap:anywhere}
.title{position:absolute;inset:0;z-index:1;display:grid;place-items:center;padding:0 var(--gutter);pointer-events:none}
.heading{margin:0;max-inline-size:100%;text-align:center;font-size:calc(clamp(40px,calc(8.4*var(--u)),132px)*var(--shrink,1));font-weight:800;line-height:.95;letter-spacing:-.015em;overflow-wrap:anywhere;pointer-events:auto}
.row{display:block}
.seat{display:inline-block;inline-size:calc(.74em*2.2);block-size:.74em;margin-inline:.18em;vertical-align:baseline;border-radius:999px}
.pill{position:absolute;left:var(--pl,0px);top:var(--pt,0px);z-index:2;inline-size:var(--pw,100%);block-size:var(--ph,100%);border-radius:9999px;overflow:hidden;overflow:clip;
  transform-origin:50% 50%;will-change:transform}
.pill>.slot.pic{position:absolute;left:var(--sl,0px);top:var(--st,0px);inline-size:var(--sw,100%);block-size:var(--sh,100%);transform-origin:var(--so,50% 50%);will-change:transform}
.pill .slot.is-picked{outline:none}
.veil{position:absolute;inset:0;background:var(--veil,#000);opacity:0;pointer-events:none}
.copy{position:absolute;inset:0;z-index:3;display:grid;place-items:center;padding:var(--air) var(--gutter);pointer-events:none}
.say{margin:0;max-inline-size:30em;text-align:center;font-size:clamp(17px,calc(1.7*var(--u)),26px);font-weight:600;line-height:1.35;color:var(--copy-ink,#fff);overflow-wrap:anywhere}
.flow{display:block}
.cl{display:block;overflow:hidden;overflow:clip;padding-block-end:.16em;margin-block-end:-.16em;opacity:0}
.cl>span{display:block;transform:translateY(110%)}
.cl.is-long{white-space:normal}
.w{display:inline-block;max-inline-size:100%}
.stage:has(.slot.is-picked)::after{content:"";position:absolute;inset:0;z-index:5;box-shadow:inset 0 0 0 3px #1f6feb;pointer-events:none}

.track.is-plain{block-size:auto}
.is-plain .stage{position:relative;block-size:auto;display:flex;flex-direction:column;align-items:center;gap:clamp(20px,4vh,40px);padding:clamp(56px,11vh,112px) var(--gutter);overflow:visible}
.is-plain :is(.lead,.title,.copy){position:relative;inset:auto;padding:0}
.is-plain .title{display:block;inline-size:100%}
.is-plain .heading{font-size:clamp(36px,calc(7*var(--u)),104px)}
.is-plain .seat{display:none}
.is-plain .pill{position:relative;left:auto;top:auto;inline-size:min(100%,1120px);block-size:auto;aspect-ratio:16/9;border-radius:var(--round);transform:none;will-change:auto}
.is-plain .pill>.slot.pic{left:0;top:0;inline-size:100%;block-size:100%;transform-origin:50% 50%;will-change:auto}
.is-plain .veil{display:none}
.is-plain .copy{display:block;inline-size:100%}
.is-plain .say{margin-inline:auto;color:var(--ink,#141414);pointer-events:auto}
.is-plain .cl{opacity:1}
.is-plain .cl>span{transform:none}
.is-still .pill>.slot.pic{transform:none}
`;
function build({ config, motion, make, text, mark, slot }) {
  const stage = make("div", "stage");
  const lead = config.lead ? text("p", "lead", "lead") : null;
  const title = make("div", "title"), heading = make("h2", "heading"), seat = make("i", "seat");
  seat.setAttribute("aria-hidden", "true");
  const rows = [];
  if (config.title1) rows.push(make("span", "row"));
  if (config.title2) rows.push(make("span", "row"));
  if (!rows.length) rows.push(make("span", "row"));
  let at = 0;
  if (config.title1) rows[at++].append(text("span", "t1", "title1"));
  if (config.title2) rows[at].append(text("span", "t2", "title2"));
  if (motion.spot === "start2" && config.title2) rows[rows.length - 1].prepend(seat);
  else rows[0].append(seat);
  heading.append(...rows);
  title.append(heading);
  const pill = make("div", "pill"), picture = slot(PATH, { className: "pic" }), veil = make("i", "veil");
  veil.setAttribute("aria-hidden", "true");
  pill.append(picture, veil);
  let copy = null, say = null, flow = null;
  const words = [];
  if (config.copy) {
    copy = make("div", "copy");
    say = make("p", "say");
    const pieces = toWords(config.copy);
    flow = mark(make("span", "flow"), "copy");
    flow.setAttribute("aria-hidden", "true");
    for (const piece of pieces) words.push({ node: make("span", "w", piece.text), gap: piece.gap });
    say.append(make("span", "sr-only", joinWords(pieces)), flow);
    copy.append(say);
  }
  stage.append(...[lead, title].filter(Boolean), pill, ...copy ? [copy] : []);
  return { stage, lead, title, heading, seat, pill, picture, veil, copy, say, flow, words };
}
function arrange(parts, make) {
  const { flow, words } = parts;
  if (!flow) return [];
  flow.replaceChildren();
  for (const word of words) {
    flow.append(word.node);
    if (word.gap) flow.append(" ");
  }
  const groups = [];
  let top = null;
  for (const word of words) {
    const here = word.node.offsetTop;
    if (top === null || Math.abs(here - top) > word.node.offsetHeight / 2) {
      groups.push([]);
      top = here;
    }
    groups[groups.length - 1].push(word);
  }
  const span = flow.clientWidth || 1;
  flow.replaceChildren();
  return groups.map((group) => {
    const box = make("span", "cl"), inner = make("span");
    group.forEach((word, index) => {
      inner.append(word.node);
      if (word.gap && index < group.length - 1) inner.append(" ");
    });
    box.append(inner);
    flow.append(box);
    box.classList.toggle("is-long", inner.scrollWidth > span + 1);
    return { box, inner, shown: "" };
  });
}
function setup(context) {
  const { host, root, scope, reduced, motion, make } = context;
  const track = make("section", "track");
  const parts = build(context);
  const { stage, title, heading, seat, pill, picture, veil } = parts;
  track.append(stage);
  track.style.setProperty("--length", String(motion.length));
  root.append(track);
  scope.add(() => {
    delete host.dataset.mode;
  });
  if (reduced) {
    track.classList.add("is-plain", "is-still");
    host.dataset.mode = "still";
    const lay = () => arrange(parts, make);
    lay();
    const sizes2 = new ResizeObserver(() => scope.frame(lay));
    sizes2.observe(root);
    scope.observe(sizes2);
    return { refresh: lay };
  }
  let plain = false, pinned = 0, lines = [];
  const size = { w: 1, h: 1, S: 1, pw: 1, ph: 1, dx: 0, dy: 0, iw: 1, ih: 1, f: 1, fx: 0, fy: 0 };
  const media = picture.querySelector("img,video"), entry = context.config.media?.[0], whole = entry?.fitMode === "contain";
  const focus = (axis) => {
    const point = entry?.focalPoint, raw = entry?.[axis === "x" ? "focalX" : "focalY"];
    if (point && Number.isFinite(point[axis])) return clamp(point[axis]);
    return Number.isFinite(raw) ? clamp(raw / 100) : 0.5;
  };
  const shown = { pill: "", pic: "", title: "", titleAlpha: "", veil: "" };
  const write = (node, key, prop, value) => {
    if (shown[key] !== value) {
      node.style[prop] = value;
      shown[key] = value;
    }
  };
  const measure = () => {
    for (const key of Object.keys(shown)) shown[key] = "";
    for (const node of [pill, picture, title, veil]) {
      node.style.transform = "";
      node.style.opacity = "";
    }
    track.classList.remove("is-plain");
    stage.style.removeProperty("--shrink");
    size.w = stage.clientWidth;
    size.h = stage.clientHeight;
    let shrink = 1;
    for (let round = 0; round < 10 && heading.offsetHeight > size.h * 0.55 && shrink > 0.5; round++) {
      shrink = Math.max(0.5, shrink * Math.min(0.94, Math.sqrt(size.h * 0.55 / heading.offsetHeight)));
      stage.style.setProperty("--shrink", shrink.toFixed(3));
    }
    lines = arrange(parts, make);
    const copyTall = parts.say ? parts.say.offsetHeight : 0;
    plain = window.innerHeight < LOW || heading.offsetHeight > size.h * 0.6 || copyTall > size.h * 0.82;
    track.classList.toggle("is-plain", plain);
    host.dataset.mode = plain ? "plain" : "pinned";
    if (plain) {
      lines = arrange(parts, make);
      return;
    }
    const box = stage.getBoundingClientRect(), spot = seat.getBoundingClientRect();
    const w0 = Math.max(4, spot.width), h0 = Math.max(2, spot.height);
    size.S = Math.max(size.h / h0, size.w / Math.max(1, w0 - h0)) * ROOM;
    const pw = size.pw = w0 * size.S, ph = size.ph = h0 * size.S;
    const set = (name, value) => pill.style.setProperty(name, `${value.toFixed(2)}px`);
    set("--pw", pw);
    set("--ph", ph);
    set("--pl", (size.w - pw) / 2);
    set("--pt", (size.h - ph) / 2);
    size.dx = spot.left - box.left + w0 / 2 - size.w / 2;
    size.dy = spot.top - box.top + h0 / 2 - size.h / 2;
    const known2 = media?.naturalWidth && media.naturalHeight ? media.naturalWidth / media.naturalHeight : media?.videoWidth && media.videoHeight ? media.videoWidth / media.videoHeight : 16 / 9;
    const fit = whole ? Math.min(pw / known2, ph) : Math.max(pw / known2, ph);
    size.iw = fit * known2;
    size.ih = fit;
    size.f = whole ? Math.min(size.w / size.iw, size.h / size.ih) : Math.max(size.w / size.iw, size.h / size.ih);
    size.fx = whole ? 0 : (0.5 - focus("x")) * (size.f * size.iw - size.w) / size.f;
    size.fy = whole ? 0 : (0.5 - focus("y")) * (size.f * size.ih - size.h) / size.f;
    const left = (pw - size.iw) / 2 + size.fx, top = (ph - size.ih) / 2 + size.fy;
    const put = (name, value) => picture.style.setProperty(name, `${value.toFixed(2)}px`);
    put("--sw", size.iw);
    put("--sh", size.ih);
    put("--sl", left);
    put("--st", top);
    picture.style.setProperty("--so", `${(pw / 2 - left).toFixed(2)}px ${(ph / 2 - top).toFixed(2)}px`);
  };
  const render = () => {
    if (plain) {
      const view = window.innerHeight, frame = pill.getBoundingClientRect(), passed = clamp((view - frame.top) / ((view + frame.height) / 2));
      write(picture, "pic", "transform", `scale(${(SWELL - (SWELL - 1) * passed).toFixed(4)})`);
      return;
    }
    const p = pinned, S = size.S;
    const grow = inOutCubic(segment(p, GROW[0], GROW[1]));
    const s = Math.pow(S, grow - 1), weight = S > 1 ? (s - 1 / S) / (1 - 1 / S) : 1;
    const ox = size.dx * (1 - weight), oy = size.dy * (1 - weight);
    write(pill, "pill", "transform", `translate(${ox.toFixed(2)}px,${oy.toFixed(2)}px) scale(${s.toFixed(5)})`);
    const need = Math.max(
      Math.min(s * size.pw * 1.02, size.w + 2 * Math.abs(ox)) / Math.max(1, size.iw - 2 * Math.abs(size.fx)),
      Math.min(s * size.ph * 1.02, size.h + 2 * Math.abs(oy)) / Math.max(1, size.ih - 2 * Math.abs(size.fy))
    );
    const m = whole ? size.f * Math.sqrt(s) : Math.max(need, size.f * Math.sqrt(s));
    write(picture, "pic", "transform", `scale(${(m / s).toFixed(5)})`);
    const away = outCubic(segment(p, TITLE[0], TITLE[1]));
    write(title, "title", "transform", `translate(0,${(-LIFT * size.h * away).toFixed(2)}px)`);
    write(title, "titleAlpha", "opacity", (1 - away).toFixed(3));
    write(veil, "veil", "opacity", (motion.veil * segment(p, VEIL[0], VEIL[1])).toFixed(3));
    const step = lines.length > 1 ? Math.min(STEP, (COPY[1] - COPY[0] - LINE) / (lines.length - 1)) : 0;
    lines.forEach((line, index) => {
      const begin = COPY[0] + index * step, q = outCubic(segment(p, begin, begin + LINE));
      const value = q.toFixed(3);
      if (line.shown === value) return;
      line.shown = value;
      line.box.style.opacity = value;
      line.inner.style.transform = `translateY(${((1 - q) * 110).toFixed(1)}%)`;
    });
  };
  measure();
  const pin = pinProgress(scope, track, (value) => {
    pinned = value;
    if (!plain) render();
  }, { stage });
  const pass = passProgress(scope, track, () => {
    if (plain) render();
  });
  const relayout = () => {
    measure();
    pin.refresh();
    pass.refresh();
    render();
  };
  render();
  const sizeOf = () => `${root.clientWidth}x${window.innerHeight}`;
  let known = sizeOf();
  const check = () => {
    if (sizeOf() === known) return;
    known = sizeOf();
    relayout();
  };
  const sizes = new ResizeObserver(() => scope.frame(check));
  sizes.observe(root);
  scope.observe(sizes);
  scope.listen(window, "resize", check);
  const sized = () => {
    if (scope.alive) relayout();
  };
  if (media?.localName === "video") scope.listen(media, "loadedmetadata", sized);
  else if (media && (!media.complete || !media.naturalWidth)) scope.listen(media, "load", sized);
  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  return {
    refresh() {
      known = sizeOf();
      relayout();
    },
    reveal() {
      if (plain) {
        pill.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
        pass.refresh();
        render();
        return;
      }
      window.scrollTo({ top: track.getBoundingClientRect().top + window.scrollY + (track.offsetHeight - stage.offsetHeight) * SHOWN, behavior: "instant" });
      pin.refresh();
    }
  };
}
export {
  css,
  setup
};
