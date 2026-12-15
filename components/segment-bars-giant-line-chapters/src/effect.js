import { pinProgress } from "./runtime/scroll-progress.js";
import { clamp } from "./runtime/ease.js";
const PATHS = ["media.0", "media.1", "media.2", "media.3"];
const NARROW = 700;
const LEAD = 0.05;
const css = `
.track,.flat{--pad:clamp(16px,4vw,56px);--u:1vw;color:var(--text,#f3f1ea)}
.track{position:relative;block-size:calc((1 + var(--len,5.2))*100vh)}
.track.is-short{block-size:100vh}
.stage{position:sticky;inset-block-start:0;block-size:100vh;overflow:hidden;overflow:clip;background:var(--ground,#121417);container-type:inline-size}
@supports (height:100svh){
.track{block-size:calc((1 + var(--len,5.2))*100svh)}
.track.is-short,.stage{block-size:100svh}
}
@supports (width:1cqw){.stage{--u:1cqw}}
.pane{position:absolute;inset:0;overflow:hidden;overflow:clip}
.pane.is-off{visibility:hidden}
.pane::after{content:"";position:absolute;inset:0;background:var(--ground,#121417);opacity:.55;pointer-events:none}
.pane::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;z-index:1;inline-size:2px;background:var(--accent,#f0a95b);pointer-events:none}
.pane.is-in::before{opacity:0}
.pane .slot{position:absolute;inset:0}
.pane .slot.is-picked{z-index:1}
.top{position:absolute;inset:0 0 auto;display:grid;gap:clamp(10px,1.8vh,18px);padding:clamp(16px,3.4vh,34px) var(--pad) 0;pointer-events:none}
.label{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.1em;overflow-wrap:anywhere}
.bars{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:clamp(6px,calc(.8*var(--u)),12px);margin:0;padding:0;list-style:none}
.seg{display:grid;gap:.7em;min-inline-size:0;font-size:clamp(11px,calc(.9*var(--u)),13px)}
.rail{display:block;block-size:2px;background:var(--line,#4a4f58)}
.rail i{display:block;block-size:100%;background:var(--accent,#f0a95b);transform:scaleX(0);transform-origin:0 50%}
.who{display:flex;gap:.7em;min-inline-size:0;margin:0;opacity:.5;transition:opacity .3s}
.seg.is-on .who{opacity:1}
.seg.is-on .no{color:var(--accent,#f0a95b)}
.no{font-variant-numeric:tabular-nums}
.name{min-inline-size:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tape{position:absolute;inset-inline-start:0;inset-block-start:calc(52% - .5em);display:flex;gap:calc(46*var(--u));font-size:min(calc(11*var(--u)),30vh);font-weight:800;line-height:1;letter-spacing:-.03em;white-space:nowrap;pointer-events:none}
.is-slim .tape{font-size:min(calc(19*var(--u)),22vh)}
.run{position:relative;flex:none;margin:0}
.tag{position:absolute;inset-block-end:calc(100% + 14px);inset-inline-start:.04em;padding:.4em .9em;border:1px solid currentColor;border-radius:99em;font-size:clamp(12px,calc(1*var(--u)),15px);font-weight:500;line-height:1.2;letter-spacing:.04em}
.big{display:block}
.notes{position:absolute;inset:auto auto clamp(18px,4.5vh,48px) var(--pad);display:grid;inline-size:min(30em,calc(100% - 2*var(--pad)));pointer-events:none}
.note{grid-area:1/1;align-self:end;margin:0;font-size:clamp(14px,calc(1.15*var(--u)),17px);line-height:1.6;overflow-wrap:anywhere;opacity:0;transition:opacity .3s}
.note.is-on{opacity:1}
.flat{display:grid;gap:clamp(28px,5vw,64px);padding:clamp(40px,7vw,96px) var(--pad);background:var(--ground,#121417)}
.part{display:grid;gap:12px}
.flat .slot{aspect-ratio:16/9;border-radius:6px}
.flat .who,.flat .note{opacity:1}
.flat .who{font-size:13px}
.flat .no{color:var(--accent,#f0a95b)}
.flat .big{margin:0;font-size:clamp(28px,6vw,72px);font-weight:800;line-height:1.12;letter-spacing:-.02em;overflow-wrap:anywhere}
.flat .note{grid-area:auto;align-self:auto;max-inline-size:40em}
`;
const two = (number) => String(number).padStart(2, "0");
function setup({ root, config, scope, reduced, motion, make, text, slot }) {
  const given = (Array.isArray(config.chapters) ? config.chapters : []).slice(0, PATHS.length).map((entry, index) => ({ name: entry?.name || "", line: entry?.line || "", text: entry?.text || "", path: PATHS[index], key: `chapters.${index}`, lineKey: `chapters.${index}.line` }));
  const chapters = given.filter((entry) => entry.line.trim());
  if (!chapters.length) chapters.push({ ...given[0], path: PATHS[0], key: "chapters.0", line: given[0]?.name || "…", lineKey: given[0]?.name ? "chapters.0.name" : "" });
  const label = config.label ? text("p", "label", "label") : null;
  const named = (className, entry) => text("span", className, `${entry.key}.name`);
  const lineOf = (entry, name = "span") => entry.lineKey ? text(name, "big", entry.lineKey) : make(name, "big", entry.line);
  const whoOf = (entry, index) => {
    const who = make("p", "who");
    who.append(make("span", "no", two(index + 1)));
    if (entry.name) who.append(named("name", entry));
    return who;
  };
  if (reduced) {
    const flat = make("section", "flat");
    if (label) flat.append(label);
    chapters.forEach((entry, index) => {
      const part = make("article", "part");
      part.append(slot(entry.path), whoOf(entry, index), lineOf(entry, "p"));
      if (entry.text) part.append(text("p", "note", `${entry.key}.text`));
      flat.append(part);
    });
    root.append(flat);
    return {};
  }
  const track = make("section", "track"), stage = make("div", "stage"), top = make("div", "top"), bars = make("ol", "bars"), tape = make("div", "tape"), notes = make("div", "notes");
  const parts = chapters.map((entry, index) => {
    const pane = make("div", "pane"), picture = slot(entry.path), run = make("p", "run"), seg = make("li", "seg"), rail = make("span", "rail"), fill = make("i");
    pane.append(picture);
    if (entry.name) run.append(named("tag", entry));
    run.append(lineOf(entry));
    rail.append(fill);
    seg.append(rail, whoOf(entry, index));
    const note = entry.text ? text("p", "note", `${entry.key}.text`) : null;
    stage.append(pane);
    tape.append(run);
    bars.append(seg);
    if (note) notes.append(note);
    return { pane, picture, run, seg, fill, note, path: entry.path, edge: -1 };
  });
  if (label) top.append(label);
  top.append(bars);
  stage.append(top, tape, notes);
  track.append(stage);
  track.style.setProperty("--len", String(motion.length * parts.length));
  root.append(track);
  let geo = null, progress = 0, current = -1;
  const lay = () => {
    const wide = stage.clientWidth;
    if (!wide) return;
    track.classList.toggle("is-slim", wide < NARROW);
    tape.style.transform = "none";
    const origin = tape.getBoundingClientRect().left, pad = parseFloat(getComputedStyle(top).paddingLeft) || 0;
    const starts = parts.map((part) => part.run.getBoundingClientRect().left - origin), last = parts[parts.length - 1].run.getBoundingClientRect().width;
    const travel = starts[starts.length - 1] + Math.max(0, last - (wide - 2 * pad));
    const bounds = starts.map((start, index) => index ? Math.max(0, start - (wide / 2 - pad)) : 0);
    bounds.push(travel);
    geo = { wide, pad, starts, travel, bounds };
    for (const part of parts) part.edge = -1;
    track.classList.toggle("is-short", travel < 1);
  };
  const render = () => {
    if (!geo) return;
    const offset = geo.travel * progress, lead = geo.wide * LEAD;
    tape.style.transform = `translateX(${(geo.pad - offset).toFixed(2)}px)`;
    let now = 0;
    parts.forEach((part, index) => {
      const edge = index ? clamp(geo.pad + geo.starts[index] - offset - lead, 0, geo.wide) : 0;
      if (edge !== part.edge) {
        part.edge = edge;
        part.pane.style.transform = `translateX(${edge.toFixed(2)}px)`;
        part.picture.style.transform = `translateX(${(-edge * motion.shift).toFixed(2)}px)`;
        part.pane.classList.toggle("is-off", edge >= geo.wide);
        part.pane.classList.toggle("is-in", edge <= 0);
      }
      const from = geo.bounds[index], span = geo.bounds[index + 1] - from;
      if (offset >= from) now = index;
      part.fill.style.transform = `scaleX(${(span > 0 ? clamp((offset - from) / span) : offset >= from ? 1 : 0).toFixed(4)})`;
    });
    if (now === current) return;
    current = now;
    parts.forEach((part, index) => {
      part.seg.classList.toggle("is-on", index === now);
      part.note?.classList.toggle("is-on", index === now);
    });
  };
  lay();
  const pin = pinProgress(scope, track, (value) => {
    progress = value;
    render();
  }, { stage });
  let known = `${stage.clientWidth}×${stage.clientHeight}`, queued = false;
  const sizes = new ResizeObserver(() => {
    if (queued) return;
    queued = true;
    scope.frame(() => {
      queued = false;
      const now = `${stage.clientWidth}×${stage.clientHeight}`;
      if (now === known) return;
      known = now;
      lay();
      pin.refresh();
      render();
    });
  });
  sizes.observe(stage);
  scope.observe(sizes);
  return {
    refresh() {
      known = `${stage.clientWidth}×${stage.clientHeight}`;
      lay();
      pin.refresh();
      render();
    },
    reveal(path) {
      const index = parts.findIndex((part) => part.path === path);
      if (index < 0 || !geo) return;
      const want = index ? geo.starts[index] + Math.max(0, geo.pad - geo.wide * LEAD) + 1 : 0, share = geo.travel > 0 ? clamp(want / geo.travel) : 0;
      window.scrollTo({ top: Math.ceil(track.getBoundingClientRect().top + window.scrollY + (track.offsetHeight - stage.offsetHeight) * share), behavior: "instant" });
      pin.refresh();
    }
  };
}
export {
  PATHS,
  css,
  setup
};
