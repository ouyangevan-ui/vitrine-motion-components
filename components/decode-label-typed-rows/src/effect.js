import { whenInView } from "./runtime/in-view.js";
const MAX = 3;
const NARROW = 760;
const LAYERS = 6;
const LABEL_AT = 0.1, TYPE_AT = 0.25;
const UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ", LOWER = "abcdefghjkmnpqrstuvwxyz", DIGITS = "0123456789", BLOCKS = "▖▗▘▝▚▞▙▛▜▟";
const OUT = "cubic-bezier(.16,1,.3,1)";
const SHAPES = [
  (x) => `polygon(${x(0)} 0,${x(100)} 0,${x(100)} calc(100% - var(--cut)*100%),${x(64)} calc(100% - var(--cut)*100%),${x(56)} 100%,${x(0)} 100%)`,
  (x) => `polygon(${x(0)} calc(var(--cut)*100%),${x(36)} calc(var(--cut)*100%),${x(44)} 0,${x(100)} 0,${x(100)} 100%,${x(0)} 100%)`,
  (x) => `polygon(${x.inset} 0,${x(100)} 0,${x(100)} 100%,${x(0)} 100%,${x(0)} 64%,${x.inset} 56%)`
];
const shapeOf = (k, flip) => {
  const x = (v) => `${flip ? 100 - v : v}%`;
  x.inset = flip ? "calc(100% - var(--cut)*50%)" : "calc(var(--cut)*50%)";
  return SHAPES[k % SHAPES.length](x);
};
const css = `
.wrap{--u:1vw;container-type:inline-size;background:var(--ground,#f1efe9);color:var(--ink,#17181a)}
@supports (width:1cqw){.wrap{--u:1cqw}}
.inner{--pad:clamp(16px,calc(4*var(--u)),72px);padding:clamp(56px,calc(8*var(--u)),128px) var(--pad)}
.head{display:grid;gap:clamp(12px,calc(1.4*var(--u)),20px);margin-block-end:clamp(48px,calc(8*var(--u)),128px)}
.mono{font-family:var(--mono-family,ui-monospace,"SFMono-Regular",Menlo,Consolas,"Liberation Mono",monospace)}
.label{margin:0;font-size:clamp(12px,calc(.9*var(--u)),14px);letter-spacing:.08em;line-height:1.4;overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:18ch;font-size:clamp(30px,calc(4.6*var(--u)),72px);font-weight:400;line-height:1.1;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.rows{display:grid;gap:clamp(64px,calc(9*var(--u)),160px)}
.row{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);grid-template-areas:"copy media";column-gap:8%;align-items:center}
.row.flip{grid-template-columns:minmax(0,7fr) minmax(0,4fr);grid-template-areas:"media copy"}
.media{grid-area:media;container-type:inline-size;display:flex;justify-content:flex-end}
.row.flip .media{justify-content:flex-start}
.frame{inline-size:100%;opacity:0;transform:translateY(40px);transition:opacity .9s ${OUT},transform .9s ${OUT}}
@supports (width:1cqw){.frame{inline-size:min(100cqw,calc(75cqw * var(--r,1.3333)))}}
.slot.pic{inline-size:100%;aspect-ratio:var(--r,1.3333);clip-path:var(--shape);--cut:var(--step,.12)}
.slot.pic>img,.slot.pic>video{transform:scale(1.08);transition:transform 1.4s ${OUT}}
.copy{grid-area:copy;display:grid;justify-items:start;gap:clamp(14px,calc(1.4*var(--u)),22px);max-inline-size:36ch}
.tag{display:flex;align-items:center;gap:.8em;margin:0;font-size:clamp(12px,calc(.9*var(--u)),14px);letter-spacing:.08em;line-height:1.4}
.tag>i{flex:none;inline-size:6px;block-size:6px;background:var(--accent,#7a7f87)}
.code{opacity:0;overflow-wrap:anywhere}
.cell{position:relative;display:inline-block;white-space:pre}
.cell>.real{opacity:0}
.cell>.noise{position:absolute;inset:0;display:block;color:var(--accent,#7a7f87);pointer-events:none}
.cell>.noise>b{position:absolute;inset:0;font-weight:inherit;text-align:center;opacity:0}
.cell>.noise>b.is-on{opacity:1}
.cell.ok>.real{opacity:1}
.cell.ok>.noise{opacity:0}
.text{margin:0;font-size:clamp(15px,calc(1.1*var(--u)),18px);line-height:1.6;overflow-wrap:anywhere}
.typed>span{opacity:0}
.typed>span.on{opacity:1}
.typed>span.new{opacity:.35}
.button{position:relative;isolation:isolate;display:inline-block;padding:.75em 1.5em .75em 1.2em;color:var(--ground,#f1efe9);font-size:clamp(12px,calc(.85*var(--u)),14px);letter-spacing:.08em;line-height:1.2;
  text-decoration:none;overflow-wrap:anywhere;opacity:0;transform:translateY(10px);transition:opacity .5s ${OUT},transform .5s ${OUT}}
.button::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--ink,#17181a);clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%)}
.button:focus-visible{outline:2px solid var(--accent,#7a7f87);outline-offset:3px;opacity:1;transform:none}
.row.is-play .frame{opacity:1;transform:none}
.row.is-play .slot.pic>img,.row.is-play .slot.pic>video{transform:none}
.row.is-play .code{opacity:1}
.row.is-done .button,.row.is-told .button{opacity:1;transform:none}
.slim .row,.slim .row.flip{grid-template-columns:minmax(0,1fr);grid-template-areas:"media" "copy";row-gap:clamp(20px,5vw,32px)}
.slim .media{justify-content:center}
.slim .copy{max-inline-size:none}
.snap,.snap *{transition:none!important}

.is-still .frame,.is-still .code,.is-still .button{opacity:1;transform:none}
.is-still .slot.pic>img,.is-still .slot.pic>video{transform:none}
`;
const seeded = (seed) => () => {
  seed = seed + 1831565813 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const poolOf = (sign) => {
  if (/[A-Z]/.test(sign)) return UPPER;
  if (/[a-z]/.test(sign)) return LOWER;
  if (/[0-9]/.test(sign)) return DIGITS;
  if (/[\s\p{P}\p{S}]/u.test(sign)) return "";
  return BLOCKS;
};
function setup({ root, scope, reduced, motion, config, make, text, mark, slot, ratio }) {
  const count = Math.round(Math.min(MAX, Math.max(2, motion.count)));
  const wrap = make("div", "wrap" + (reduced ? " is-still" : "")), inner = make("div", "inner");
  wrap.style.setProperty("--step", String(motion.cut));
  if (config.label || config.heading) {
    const head = make("header", "head");
    if (config.label) head.append(text("p", "label mono", "label"));
    if (config.heading) head.append(text("h2", "heading", "heading"));
    inner.append(head);
  }
  const list = make("div", "rows");
  const rows = Array.from({ length: count }, (_, k) => {
    const item = config.rows?.[k] || {}, rand = seeded(4021 + k * 977);
    const row = make("article", `row r${k + 1}` + (k % 2 ? " flip" : ""));
    const media = make("div", "media"), frame = make("div", "frame"), pic = slot(`media.${k}`, { className: "pic" });
    const shape = ratio(`media.${k}`);
    if (shape) row.style.setProperty("--r", shape.toFixed(4));
    pic.style.setProperty("--shape", shapeOf(k, k % 2 === 1));
    frame.append(pic);
    media.append(frame);
    const copy = make("div", "copy");
    const entry = { row, frame, cells: [], chars: [], typed: -1, flick: -1, done: reduced, start: 0 };
    if (item.tag) {
      const tag = make("p", "tag mono"), dot = make("i");
      dot.setAttribute("aria-hidden", "true");
      if (reduced) tag.append(dot, text("span", "code", `rows.${k}.tag`));
      else {
        const code = mark(make("span", "code"), `rows.${k}.tag`);
        code.setAttribute("aria-hidden", "true");
        for (const sign of Array.from(item.tag)) {
          const cell = make("span", "cell"), real = make("span", "real", sign), pool = poolOf(sign);
          cell.append(real);
          const layers = [];
          if (pool) {
            const noise = make("span", "noise");
            for (let i = 0; i < LAYERS; i++) {
              const glyph = make("b", "", pool[Math.floor(rand() * pool.length)]);
              noise.append(glyph);
              layers.push(glyph);
            }
            cell.append(noise);
          } else cell.classList.add("ok");
          code.append(cell);
          entry.cells.push({ cell, layers, phase: Math.floor(rand() * LAYERS), shown: -1 });
        }
        tag.append(dot, make("span", "sr-only", item.tag), code);
      }
      copy.append(tag);
    }
    if (item.text) {
      if (reduced) copy.append(text("p", "text", `rows.${k}.text`));
      else {
        const para = make("p", "text"), typed = mark(make("span", "typed"), `rows.${k}.text`);
        typed.setAttribute("aria-hidden", "true");
        for (const sign of Array.from(item.text)) {
          const one = make("span", "", sign);
          typed.append(one);
          entry.chars.push(one);
        }
        para.append(make("span", "sr-only", item.text), typed);
        copy.append(para);
      }
    }
    if (item.button) {
      const link = text("a", `button mono b${k + 1}`, `rows.${k}.button`);
      link.href = typeof item.link === "string" && item.link ? item.link : "#";
      copy.append(link);
    }
    row.append(copy, media);
    list.append(row);
    return entry;
  });
  inner.append(list);
  wrap.append(inner);
  root.append(wrap);
  const fit = () => wrap.classList.toggle("slim", wrap.clientWidth < NARROW);
  fit();
  const watch = new ResizeObserver(() => scope.frame(fit));
  watch.observe(wrap);
  scope.observe(watch);
  if (reduced) return { refresh: fit };
  const decode = motion.decode, speed = motion.speed, flick = motion.flick / 1e3;
  const labelEnd = (entry) => entry.cells.length ? LABEL_AT + decode : 0;
  const typeEnd = (entry) => TYPE_AT + entry.chars.length / speed;
  const draw = (entry, t) => {
    const n = entry.cells.length, step = Math.floor(Math.max(0, t - LABEL_AT) / flick);
    entry.cells.forEach((one, i) => {
      if (!one.layers.length) return;
      const locked = t >= LABEL_AT + decode * (i + 1) / n;
      one.cell.classList.toggle("ok", locked);
      const show = locked ? -1 : (step + one.phase) % LAYERS;
      if (show !== one.shown) {
        one.layers[one.shown]?.classList.remove("is-on");
        one.layers[show]?.classList.add("is-on");
        one.shown = show;
      }
    });
    if (t >= labelEnd(entry)) entry.row.classList.add("is-told");
    const typed = Math.min(entry.chars.length, Math.max(0, Math.floor((t - TYPE_AT) * speed + 1e-6)));
    if (typed !== entry.typed) {
      const from = Math.max(0, Math.min(typed, entry.typed) - 1), to = Math.max(typed, entry.typed);
      for (let i = from; i < to; i++) {
        entry.chars[i].classList.toggle("on", i < typed - 1 || i === typed - 1 && typed === entry.chars.length);
        entry.chars[i].classList.toggle("new", i === typed - 1 && typed < entry.chars.length);
      }
      entry.typed = typed;
    }
  };
  const finish = (entry) => {
    entry.done = true;
    entry.row.classList.add("is-play", "is-told", "is-done");
    draw(entry, Math.max(labelEnd(entry), typeEnd(entry)) + 1);
  };
  let stop = null;
  const tick = () => {
    const now = performance.now() / 1e3;
    let busy = false;
    for (const entry of rows) {
      if (!entry.start || entry.done) continue;
      const t = now - entry.start;
      if (t >= Math.max(labelEnd(entry), typeEnd(entry))) finish(entry);
      else {
        draw(entry, t);
        busy = true;
      }
    }
    if (!busy && stop) {
      stop();
      stop = null;
    }
  };
  const play = (entry) => {
    if (entry.start || entry.done) return;
    entry.start = performance.now() / 1e3;
    entry.row.classList.add("is-play");
    draw(entry, 0);
    if (!stop) stop = scope.loop(tick);
  };
  for (const entry of rows) {
    const copy = entry.row.querySelector(".copy");
    whenInView(scope, copy, { amount: 0.35, enter: () => play(entry) });
    whenInView(scope, entry.row, { amount: 0.01, margin: "0px 0px -50% 0px", enter: () => play(entry) });
    scope.listen(entry.row, "focusin", () => play(entry));
  }
  return {
    refresh: fit,
    reveal(path) {
      const entry = rows[Number(String(path).split(".")[1])];
      if (!entry) return;
      wrap.classList.add("snap");
      finish(entry);
      void wrap.offsetWidth;
      wrap.classList.remove("snap");
      entry.frame.scrollIntoView({ block: "center", behavior: "instant" });
    }
  };
}
export {
  MAX,
  css,
  setup
};
