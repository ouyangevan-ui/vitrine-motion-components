import { whenInView } from "./runtime/in-view.js";
const NOTES = 6;
const PATHS = ["media.0", ...Array.from({ length: NOTES }, (_, index) => `media.${index + 1}`)];
const SLIM = 720;
const GAP = 8;
const ENTER = 24;
const SHRINK = 0.96;
const FIRST = 600;
const clamp = (value, low, high, fallback) => Number.isFinite(value) ? Math.min(high, Math.max(low, value)) : fallback;
const css = `
.board{container-type:inline-size;background:var(--shade,#101114);color:var(--text,#17181b)}

.stage{--u:1vw;--edge:clamp(18px,calc(4*var(--u)),56px);position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;column-gap:clamp(24px,calc(4*var(--u)),64px);
  padding:var(--edge);overflow:hidden;overflow:clip;min-block-size:clamp(420px,calc(56.25*var(--u)),100vh);min-block-size:clamp(420px,calc(56.25*var(--u)),100svh)}
@supports (width:1cqw){.stage{--u:1cqw}}
.is-slim .stage{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;align-items:start;row-gap:24px;min-block-size:clamp(480px,calc(130*var(--u)),100vh);min-block-size:clamp(480px,calc(130*var(--u)),100svh)}
.back{position:absolute;inset:0}
.back>.slot.pic{position:absolute;inset:0;inline-size:100%;block-size:100%}
.shade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,0) 40%,var(--shade,#101114));opacity:.78;pointer-events:none}
.is-slim .shade{background:linear-gradient(to bottom,var(--shade,#101114),rgba(0,0,0,0) 34%,rgba(0,0,0,0) 56%,var(--shade,#101114))}
.copy{position:relative;grid-column:1;display:grid;gap:clamp(8px,calc(1*var(--u)),14px);max-inline-size:min(100%,36em);color:var(--light,#f7f6f2)}
.is-slim .copy{grid-row:1}
.label{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);font-weight:600;letter-spacing:.1em;color:var(--accent,#e0573b);overflow-wrap:anywhere}
.heading{margin:0;font-size:clamp(28px,calc(4.4*var(--u)),64px);font-weight:700;line-height:1.06;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.is-slim .heading{font-size:clamp(26px,calc(8*var(--u)),40px)}

.feed{position:relative;grid-column:2;display:grid;justify-items:end;gap:10px;inline-size:clamp(240px,calc(22*var(--u)),320px)}
.is-slim .feed{grid-row:3;grid-column:1;inline-size:auto;justify-items:stretch}
.is-slim .toggle{justify-self:end}
.toggle{display:inline-flex;align-items:center;gap:6px;margin:0;padding:5px 11px;border:1px solid var(--line,#d9d6cf);border-radius:99em;background:var(--card,#f7f6f2);color:var(--text,#17181b);font:inherit;font-size:11px;font-weight:600;letter-spacing:.08em;line-height:1.2;cursor:pointer}
.toggle>[aria-hidden="true"]{display:none}
.toggle::before{content:"";inline-size:6px;block-size:6px;border-radius:50%;background:var(--accent,#e0573b)}
.toggle[data-state="paused"]::before{border-radius:1px;background:currentColor}
.list{position:relative;inline-size:100%;block-size:calc(var(--rows,3)*var(--pitch,72px) - ${GAP}px);margin:0;padding:0;list-style:none}
.note{position:absolute;inset:auto 0 0 0;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;column-gap:12px;min-block-size:var(--card,auto);padding:10px 14px 10px 16px;
  border:1px solid var(--line,#d9d6cf);border-radius:10px;background:var(--card,#f7f6f2);transform-origin:50% 100%;
  transform:translate(var(--x,0px),calc(var(--k,0)*-1*var(--pitch,72px))) scale(var(--s,1));opacity:var(--o,1);
  transition:transform var(--shift,.5s) cubic-bezier(.22,.8,.25,1),opacity var(--shift,.5s) linear}
.note::before{content:"";position:absolute;inset:12px auto 12px -1px;inline-size:3px;border-radius:0 2px 2px 0;background:var(--accent,#e0573b)}
.note.is-snap{transition:none}
.note.is-off,.note.is-off *{pointer-events:none}
.face{position:relative;inline-size:40px;block-size:40px;border-radius:50%;overflow:hidden;overflow:clip}
.face>.slot.avatar{position:absolute;inset:0;inline-size:100%;block-size:100%;border-radius:50%}
.who{display:grid;gap:3px;min-inline-size:0}
.name{margin:0;font-size:13px;font-weight:650;line-height:1.25;overflow-wrap:anywhere}
.line{margin:0;font-size:12px;line-height:1.35;overflow-wrap:anywhere}

.is-still .feed{position:static;inline-size:auto;padding:clamp(18px,4vw,40px) clamp(18px,4vw,56px)}
.is-still .list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:12px;block-size:auto}
.is-still .note{position:relative;inset:auto;transform:none;opacity:1;transition:none}
`;
function setup({ root, config, scope, reduced, motion, make, text, slot }) {
  const every = clamp(Number(motion.every), 1, 6, 2.4), shift = clamp(Number(motion.shift), 0.2, 1.2, 0.5);
  const show = Math.round(clamp(Number(motion.show), 2, 4, 3)), trail = clamp(Number(motion.trail), 0.3, 0.9, 0.7);
  const board = make("section", "board"), stage = make("div", "stage"), back = make("div", "back"), shade = make("i", "shade");
  shade.setAttribute("aria-hidden", "true");
  back.append(slot("media.0", { className: "pic" }));
  stage.append(back, shade);
  if (config.label || config.heading) {
    const copy = make("div", "copy");
    if (config.label) copy.append(text("p", "label", "label"));
    if (config.heading) copy.append(text("h2", "heading", "heading"));
    stage.append(copy);
  }
  const feed = make("div", "feed"), list = make("ul", "list"), notes = [];
  for (let index = 0; index < NOTES; index++) {
    const entry = config.notes?.[index];
    if (!entry?.name) continue;
    const order = notes.length, box = make("li", `note n${order + 1}`), face = make("span", "face"), who = make("div", "who");
    const pic = slot(`media.${index + 1}`, { className: "avatar" });
    face.append(pic);
    who.append(text("p", "name", `notes.${index}.name`));
    if (entry.line) who.append(text("p", "line", `notes.${index}.line`));
    box.append(face, who);
    list.append(box);
    notes.push({ order, box, pic, path: `media.${index + 1}` });
  }
  feed.append(list);
  board.append(stage);
  root.append(board);
  const count = notes.length;
  if (reduced || !count) {
    board.classList.add("is-still");
    if (count) board.append(feed);
    return {};
  }
  const toggle = make("button", "toggle");
  toggle.type = "button";
  const saying = { running: make("span", "", "Pause"), paused: make("span", "", "Play") };
  toggle.append(saying.running, saying.paused);
  feed.append(toggle);
  stage.append(feed);
  board.style.setProperty("--shift", shift + "s");
  let slim = false, rows = Math.min(show, count), head = -1, paused = false, hovering = false, focused = false, visible = false, timer = null;
  const slotOf = (order) => (head - order + count) % count;
  const put = (note, k) => {
    const shown = k < rows, leaving = k === rows && count > rows;
    const level = shown ? rows > 1 ? 1 - trail * k / (rows - 1) : 1 : 0;
    note.box.style.setProperty("--k", String(shown || leaving ? k : 0));
    note.box.style.setProperty("--x", shown || leaving ? "0px" : ENTER + "px");
    note.box.style.setProperty("--o", level.toFixed(3));
    note.box.style.setProperty("--s", leaving ? String(SHRINK) : "1");
    note.box.classList.toggle("is-off", !shown);
  };
  const settle = () => {
    for (const note of notes) {
      note.box.classList.add("is-snap");
      put(note, slotOf(note.order));
    }
    void list.offsetHeight;
    for (const note of notes) if (slotOf(note.order) <= rows) note.box.classList.remove("is-snap");
  };
  const advance = () => {
    head = (head + 1) % count;
    for (const note of notes) {
      const k = slotOf(note.order);
      if (k === 0) {
        note.box.classList.add("is-snap");
        put(note, rows + 1);
        void note.box.offsetHeight;
        note.box.classList.remove("is-snap");
        put(note, 0);
      } else {
        if (k > rows) note.box.classList.add("is-snap");
        put(note, k);
      }
    }
  };
  const measure = () => {
    slim = root.clientWidth < SLIM;
    board.classList.toggle("is-slim", slim);
    rows = Math.min(show, slim ? 2 : 4, count);
    if (head < 0) head = rows - 1;
    list.style.removeProperty("--card");
    let tall = 0;
    for (const note of notes) tall = Math.max(tall, note.box.offsetHeight);
    list.style.setProperty("--card", tall + "px");
    list.style.setProperty("--pitch", tall + GAP + "px");
    list.style.setProperty("--rows", String(rows));
    settle();
  };
  const picked = () => notes.some((note) => note.pic.classList.contains("is-picked"));
  const tick = () => {
    timer = null;
    if (!visible || count <= rows) return;
    if (!paused && !hovering && !focused && !picked()) advance();
    timer = scope.later(tick, every * 1e3);
  };
  whenInView(scope, stage, {
    amount: 0.25,
    once: false,
    enter() {
      visible = true;
      if (!timer) timer = scope.later(tick, FIRST);
    },
    leave() {
      visible = false;
      timer?.();
      timer = null;
    }
  });
  const showState = () => {
    toggle.dataset.state = paused ? "paused" : "running";
    toggle.setAttribute("aria-pressed", String(paused));
    saying.running.setAttribute("aria-hidden", String(paused));
    saying.paused.setAttribute("aria-hidden", String(!paused));
  };
  scope.listen(toggle, "click", () => {
    paused = !paused;
    showState();
  });
  scope.listen(feed, "pointerenter", (event) => {
    if (event.pointerType === "mouse") hovering = true;
  });
  scope.listen(feed, "pointerleave", () => {
    hovering = false;
  });
  scope.listen(feed, "focusin", () => {
    focused = true;
  });
  scope.listen(feed, "focusout", () => {
    focused = false;
  });
  showState();
  measure();
  let width = root.clientWidth;
  const sizes = new ResizeObserver(() => scope.frame(() => {
    if (root.clientWidth === width) return;
    width = root.clientWidth;
    measure();
  }));
  sizes.observe(root);
  scope.observe(sizes);
  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
    if (scope.alive) measure();
  });
  return {
    refresh() {
      width = root.clientWidth;
      measure();
    },
    reveal(path) {
      const note = notes.find((item) => item.path === path);
      if (note) {
        head = note.order;
        settle();
      }
      stage.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    }
  };
}
export {
  NOTES,
  PATHS,
  css,
  setup
};
