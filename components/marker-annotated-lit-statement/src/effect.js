import { passProgress } from "./runtime/scroll-progress.js";
import { clamp } from "./runtime/ease.js";
import { toWords } from "./runtime/words.js";
const SVG = "http://www.w3.org/2000/svg";
const PARTS = ["before", "mark1", "between", "mark2", "after"];
const START = 0.88;
const UNDER = 6;
const SWOOSH = { view: "0 0 100 12", paths: ["M1 6.5C18 3.5 36 8 55 5.5S86 3.8 99 6.8", "M5 9.6C28 7.6 58 10.6 95 8.6"] };
const LOOP = { view: "0 0 100 60", paths: ["M14 36C6 18 30 5 56 6S97 18 94 36 64 59 40 56 3 47 10 30 26 12 44 9"] };
const css = `
.block{--u:1vw;container-type:inline-size;overflow:hidden;overflow:clip;background:var(--ground,#0e0e0e);color:var(--ink,#f3f1ec)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(56px,calc(9*var(--u)),140px) clamp(20px,calc(4*var(--u)),64px)}
.para{position:relative;max-inline-size:20em;margin:0 auto;font-size:clamp(22px,calc(2.6*var(--u)),44px);font-weight:700;line-height:1.25;letter-spacing:-.01em;text-align:center;overflow-wrap:anywhere}
.marks{position:absolute;inset:0;pointer-events:none}
.mk{position:absolute;display:block;overflow:hidden;overflow:clip}
.mk[hidden]{display:none}
.mk>i{display:block;inline-size:100%;block-size:100%;overflow:hidden;overflow:clip;transform:translateX(-100%)}
.mk svg{display:block;inline-size:100%;block-size:100%;overflow:visible;transform:translateX(100%)}
.drawn .mk>i,.drawn .mk svg{transform:none}
.mk path{fill:none;stroke:var(--mark,#d23a2c);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.mk path+path{stroke-width:1.5}
.slot.pic{inline-size:min(100%,880px);margin:clamp(40px,calc(6*var(--u)),96px) auto 0}
.slot.pic:not(.follows-asset){aspect-ratio:16/9}
.slot.pic.follows-asset{inline-size:min(100%,880px,calc(var(--asset-ratio) * 70vh))}
.slot.pic>img,.slot.pic>video{
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);
  -webkit-mask-composite:source-in;
  mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);
  mask-composite:intersect}
`;
function setup({ root, config, scope, reduced, motion, make, mark, slot }) {
  const block = make("section", "block"), inner = make("div", "inner");
  const para = make("p", "para"), words = [], groups = [], spoken = [];
  for (const path of PARTS) {
    const value = String(config[path] ?? "").trim();
    if (!value) continue;
    const key = path.startsWith("mark");
    const seg = mark(make("span", key ? "seg key" : "seg"), path);
    seg.setAttribute("aria-hidden", "true");
    const first = words.length;
    for (const word of toWords(value)) {
      const node = make("span", "w", word.text);
      seg.append(node);
      if (word.gap) seg.append(" ");
      words.push({ node, key, shown: "" });
    }
    if (words.length === first) continue;
    if (para.childNodes.length) para.append(" ");
    para.append(seg);
    spoken.push(value);
    if (key) groups.push({ path, seg, first, last: words.length - 1, parts: [], total: 0 });
  }
  para.prepend(make("span", "sr-only", spoken.join(" ")));
  const marks = make("span", "marks");
  marks.setAttribute("aria-hidden", "true");
  const stroke = (shape, className) => {
    const box = make("span", `mk ${className}`), slide = make("i");
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", shape.view);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("focusable", "false");
    for (const d of shape.paths) {
      const path = document.createElementNS(SVG, "path");
      path.setAttribute("d", d);
      svg.append(path);
    }
    slide.append(svg);
    box.append(slide);
    marks.append(box);
    return { box, slide, svg, len: 0, t: -1 };
  };
  for (const group of groups) group.pool = group.path === "mark1" ? Array.from({ length: UNDER }, (_, index) => stroke(SWOOSH, `under u${index + 1}`)) : [stroke(LOOP, "ring")];
  para.append(marks);
  const picture = slot("media.0", { className: "pic" }), media = picture.querySelector("img,video");
  inner.append(para, picture);
  block.append(inner);
  root.append(block);
  let height = 0;
  const lay = () => {
    const box = para.getBoundingClientRect();
    if (!box.width) return;
    const scale = box.width / para.offsetWidth || 1, size = parseFloat(getComputedStyle(para).fontSize);
    height = box.height;
    for (const group of groups) {
      const range = document.createRange();
      range.selectNodeContents(group.seg);
      const lines = [];
      for (const rect of range.getClientRects()) {
        if (rect.width < 1 || rect.height < 1) continue;
        const line = lines.find((item) => Math.abs(item.top - rect.top) < size * 0.3 * scale);
        if (line) {
          line.left = Math.min(line.left, rect.left);
          line.right = Math.max(line.right, rect.right);
          line.bottom = Math.max(line.bottom, rect.bottom);
        } else lines.push({ top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right });
      }
      const at = (value, origin) => (value - origin) / scale;
      const place = (part, left, top, width, tall) => {
        Object.assign(part.box.style, { left: `${left.toFixed(1)}px`, top: `${top.toFixed(1)}px`, width: `${width.toFixed(1)}px`, height: `${tall.toFixed(1)}px` });
        part.box.hidden = false;
      };
      if (group.path === "mark1") {
        group.parts = [];
        group.pool.forEach((part, index) => {
          const line = lines[index];
          if (!line) {
            part.box.hidden = true;
            return;
          }
          const pad = size * 0.08, width = at(line.right, line.left) + 2 * pad;
          place(part, at(line.left, box.left) - pad, at(line.bottom, box.top) - size * 0.12, width, size * 0.34);
          part.len = width;
          group.parts.push(part);
        });
      } else {
        const [part] = group.pool;
        if (!lines.length) {
          part.box.hidden = true;
          group.parts = [];
          continue;
        }
        const left = Math.min(...lines.map((line) => line.left)), right = Math.max(...lines.map((line) => line.right));
        const top = Math.min(...lines.map((line) => line.top)), bottom = Math.max(...lines.map((line) => line.bottom));
        const wide = at(right, left), tall = at(bottom, top), padX = wide * 0.22 + size * 0.15, padY = tall * 0.3 + size * 0.06;
        const outer = block.getBoundingClientRect(), floor = at(outer.left, box.left) + 4, ceiling = at(outer.right, box.left) - 4;
        const from = Math.max(floor, at(left, box.left) - padX), to = Math.min(ceiling, at(right, box.left) + padX);
        place(part, from, at(top, box.top) - padY, to - from, tall + 2 * padY);
        part.len = 1;
        group.parts = [part];
      }
      group.total = group.parts.reduce((sum, part) => sum + part.len, 0);
    }
  };
  let paint = () => {
  };
  const sizes = new ResizeObserver(() => scope.frame(() => {
    lay();
    paint();
  }));
  sizes.observe(para);
  scope.observe(sizes);
  lay();
  if (reduced) {
    block.classList.add("drawn");
    return { refresh: lay };
  }
  const dim = clamp(motion.dim, 0.08, 0.6), fade = Math.max(1, Math.round(motion.fade)), span = Math.max(0.25, motion.span);
  const count = words.length, total = count + fade;
  let q = 0, shownPic = "";
  const wipe = (part, t) => {
    if (part.t === t) return;
    part.t = t;
    part.slide.style.transform = `translateX(${((t - 1) * 100).toFixed(2)}%)`;
    part.svg.style.transform = `translateX(${((1 - t) * 100).toFixed(2)}%)`;
  };
  const render = () => {
    const front = q * total;
    for (let index = 0; index < count; index++) {
      const word = words[index];
      if (word.key) continue;
      const value = (dim + (1 - dim) * clamp((front - index) / fade)).toFixed(3);
      if (word.shown !== value) {
        word.shown = value;
        word.node.style.opacity = value;
      }
    }
    for (const group of groups) {
      let reach = clamp((front - group.first) / (group.last - group.first + fade)) * group.total;
      for (const part of group.parts) {
        wipe(part, Math.round(clamp(reach / part.len) * 1e3) / 1e3);
        reach -= part.len;
      }
    }
    const light = clamp((q - 0.5) / 0.5), picValue = (0.3 + 0.7 * light).toFixed(3);
    if (picValue !== shownPic) {
      shownPic = picValue;
      picture.style.opacity = picValue;
      if (media) media.style.transform = `scale(${(1.06 - 0.06 * light).toFixed(4)})`;
    }
  };
  paint = render;
  const tracker = passProgress(scope, para, (value) => {
    const view = window.innerHeight, top = view - value * (view + height);
    const room = Math.max(0, document.documentElement.scrollHeight - view - window.scrollY);
    const lowest = para.getBoundingClientRect().top - room;
    const begin = START * view, end = Math.min(begin - 40, Math.max(begin - span * view, lowest + 1));
    q = clamp((begin - top) / (begin - end));
    render();
  }, { smooth: Math.max(0, motion.smooth) });
  return {
    refresh() {
      lay();
      tracker.refresh();
    },
    reveal() {
      picture.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      tracker.refresh();
    }
  };
}
export {
  css,
  setup
};
