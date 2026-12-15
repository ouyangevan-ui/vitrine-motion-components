import { clamp } from "./runtime/ease.js";
import { readPath } from "./runtime/element.js";
import { applyPalette } from "./palette.js";
import { typeset } from "./typeset.js";
import { driveScroll } from "./motion.js";
function setup(ctx) {
  const { root, config, motion, make, text, mark, scope, host } = ctx;
  const folio = make("section", "folio");
  const upper = make("div", "upper");
  const scroller = make("div", "index-scroll");
  const track = make("div", "index-track");
  const rails = make("div", "rails");
  const rule = make("div", "rule");
  const here = make("div", "here");
  const spread = make("div", "spread");
  const identity = make("div", "identity");
  const lead = make("div", "lead");
  const headline = make("h2", "headline");
  const notes = make("div", "notes");
  const band = ctx.slot("photo", { className: "band" });
  const media = band.firstElementChild;
  band.classList.toggle("empty-photo", !media.hasAttribute("src"));
  const fullImage = media.style.objectFit === "contain";
  media.classList.toggle("contained", fullImage);
  const originalFocus = media.style.objectPosition;
  const figure = motion.lead === "figure" && Boolean(config.figure.value.trim());
  const lang = host.closest("[lang]")?.lang || document.documentElement.lang || void 0;
  let numbers;
  try {
    numbers = new Intl.NumberFormat(lang, { minimumIntegerDigits: 2, useGrouping: false });
  } catch {
    numbers = new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2, useGrouping: false });
  }
  applyPalette(folio, config.style, motion.palette === "theme");
  folio.style.setProperty("--band", motion.bandHeight);
  folio.style.setProperty("--upper-fr", 1 - motion.bandHeight + "fr");
  folio.style.setProperty("--band-fr", motion.bandHeight + "fr");
  folio.style.setProperty("--density", motion.density);
  folio.style.setProperty("--travel", Math.max(44, motion.parallax) + "px");
  folio.classList.toggle("mirror", Boolean(motion.mirror));
  for (const [role, value] of Object.entries(config.font)) {
    if (value) folio.style.setProperty("--folio-" + role, value);
  }
  const optional = (parent, name2, cls, path) => {
    if (!String(readPath(config, path) ?? "").trim()) return null;
    const node = text(name2, cls, path);
    parent.append(node);
    return node;
  };
  const makeLink = (cls, path) => {
    const href = ctx.href(path);
    const node = make(href ? "a" : "span", cls);
    if (href) node.setAttribute("href", href);
    return node;
  };
  const entries = config.index.slice(0, 7).map((item, i) => ({ item, i })).filter(({ item }) => item.label.trim());
  const current = clamp(Math.round(motion.current), 1, Math.max(1, entries.length));
  const items = [];
  if (entries.length) {
    const nav = make("nav");
    const list = make("ol", "index-list");
    const navName = text("span", "spoken-field", "a11y.indexName");
    nav.setAttribute("aria-label", config.a11y.indexName);
    navName.setAttribute("aria-hidden", "true");
    for (const [position, { i }] of entries.entries()) {
      const li = make("li");
      const entry = makeLink("index-entry", "index." + i + ".href");
      const numeral = make("span", "index-numeral", numbers.format(position + 1));
      const word = text("span", "index-word", "index." + i + ".label");
      word.textContent = Array.from(word.textContent).slice(0, 18).join("");
      if (position + 1 === current) entry.setAttribute("aria-current", "true");
      entry.append(numeral, word);
      li.append(entry);
      list.append(li);
      items.push(li);
    }
    nav.append(navName, list);
    track.append(nav);
  }
  rails.setAttribute("aria-hidden", "true");
  rails.append(rule);
  if (items.length) rails.append(here);
  track.append(rails);
  scroller.append(track);
  const chapter = config.chapter.no.trim() || numbers.format(current);
  const number = make("div", "number");
  const prefix = text("span", "spoken-field", "a11y.chapterPrefix");
  const spokenNumber = make("span", "sr-only", " " + chapter);
  const windowEl = make("span", "number-window");
  windowEl.setAttribute("aria-hidden", "true");
  const literal = make("span", "literal", chapter);
  if (config.chapter.no.trim()) mark(literal, "chapter.no");
  const reels = [];
  if (/^[0-9]{1,3}$/.test(chapter)) {
    for (const digit of chapter) {
      const mask = make("span", "digit-mask");
      const strip = make("span", "digit-strip");
      for (let n = 0; n <= 9; n++) strip.append(make("span", "digit", String(n)));
      mask.append(strip);
      mask.hidden = true;
      windowEl.append(mask);
      reels.push({ mask, strip, value: Number(digit) });
    }
  }
  windowEl.append(literal);
  number.append(prefix, spokenNumber, windowEl);
  identity.append(number);
  let name = null, hairline = null, diamond = null;
  if (config.chapter.name.trim()) {
    const block = make("div", "name-block");
    name = optional(block, "p", "name", "chapter.name");
    const ornament = make("div", "ornament");
    ornament.setAttribute("aria-hidden", "true");
    hairline = make("span", "hairline");
    diamond = make("span", "diamond");
    ornament.append(hairline, diamond);
    block.append(ornament);
    identity.append(block);
  }
  lead.dataset.actBlock = "enter";
  headline.dataset.actBlock = "read";
  let intro, figureValue = null, unit = null, caption = null;
  if (figure) {
    lead.classList.add("with-figure");
    const block = make("div", "figure-block");
    intro = optional(block, "p", "intro figure-intro", "figure.lead");
    const fact = make("p", "figure");
    const row = make("span", "figure-row");
    const mask = make("span", "figure-mask");
    figureValue = text("span", "figure-value", "figure.value");
    mask.append(figureValue);
    row.append(mask);
    if (config.figure.unit.trim()) row.append(" ");
    unit = optional(row, "span", "unit", "figure.unit");
    fact.append(row, " ");
    caption = optional(fact, "span", "caption", "figure.label");
    block.append(fact);
    lead.append(block);
  } else {
    intro = optional(lead, "p", "intro", "leadIn");
  }
  const arms = [];
  for (const key of ["line", "lineItalic"]) {
    if (key === "lineItalic" && !config[key].trim()) continue;
    const node = text("span", key === "line" ? "head-field" : "head-field italic", key);
    if (arms.length) headline.append(" ");
    headline.append(node);
    arms.push({ node, value: config[key] });
  }
  lead.append(headline);
  const dormant = make("div", "inactive-fields");
  dormant.setAttribute("aria-hidden", "true");
  dormant.inert = true;
  for (const path of figure ? ["leadIn"] : ["figure.lead", "figure.value", "figure.unit", "figure.label"]) {
    optional(dormant, "span", "", path);
  }
  if (dormant.childElementCount) lead.append(dormant);
  optional(notes, "p", "lede", "lede");
  if (config.link.label.trim()) {
    const jump = makeLink("jump", "link.href");
    const arrow = make("span", "arrow", "→");
    arrow.setAttribute("aria-hidden", "true");
    jump.append(text("span", "jump-label", "link.label"), arrow);
    notes.append(jump);
  }
  spread.append(identity, lead);
  if (notes.children.length) spread.append(notes);
  upper.append(scroller, spread);
  band.dataset.actBlock = "leave";
  folio.append(upper, band);
  root.append(folio);
  const view = {
    folio,
    upper,
    track,
    scroller,
    spread,
    items,
    rule,
    here,
    current,
    number,
    literal,
    reels,
    name,
    diamond,
    hairline,
    intro,
    headline,
    lead,
    figureValue,
    unit,
    caption,
    notes,
    band,
    media,
    fullImage,
    rows: []
  };
  const motionDriver = driveScroll(ctx, view);
  let lastNavLayout;
  const edgeHint = () => scroller.classList.toggle("more", scroller.scrollWidth - scroller.clientWidth - scroller.scrollLeft > 2);
  scope.listen(scroller, "scroll", edgeHint, { passive: true });
  function measure() {
    if (!scope.alive) return;
    const width = folio.clientWidth;
    if (!width) return;
    const narrow = width < 720;
    const focus = narrow && config.photo.focusNarrow || config.photo.focalPoint || (Number.isFinite(config.photo.focalX) || Number.isFinite(config.photo.focalY) ? null : config.photo.focus);
    media.style.objectPosition = focus && Number.isFinite(focus.x) && Number.isFinite(focus.y) ? clamp(focus.x) * 100 + "% " + clamp(focus.y) * 100 + "%" : originalFocus;
    spread.style.removeProperty("margin-top");
    view.rows = typeset({ number, identity, headline, arms, figureValue, upper, narrow, make });
    if (!narrow && window.innerHeight >= 600) {
      const extra = upper.offsetHeight - parseFloat(getComputedStyle(upper).minHeight);
      if (extra > 1) {
        const gap = parseFloat(getComputedStyle(spread).marginTop);
        spread.style.marginTop = Math.max(14, gap - extra) + "px";
      }
    }
    const first = items[0], active = items[current - 1];
    view.firstX = first?.offsetLeft || 0;
    view.firstWidth = first?.offsetWidth || 0;
    view.activeX = active?.offsetLeft || 0;
    view.activeWidth = active?.offsetWidth || 0;
    here.style.setProperty("--rest-x", view.activeX + "px");
    here.style.setProperty("--rest-width", view.activeWidth);
    here.style.bottom = ctx.reduced && narrow && active ? active.parentElement.getBoundingClientRect().bottom - active.getBoundingClientRect().bottom + "px" : "";
    const navLayout = [width, view.activeX, view.activeWidth].join("/");
    if (active && narrow && !ctx.reduced && navLayout !== lastNavLayout) {
      const right = view.activeX + view.activeWidth;
      scroller.scrollLeft = Math.max(0, right - scroller.clientWidth + 28);
    }
    lastNavLayout = navLayout;
    edgeHint();
    motionDriver.refresh();
  }
  measure();
  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    scope.frame(() => {
      pending = false;
      measure();
    });
  };
  const observer = new ResizeObserver(schedule);
  observer.observe(host);
  scope.observe(observer);
  scope.listen(window, "resize", schedule, { passive: true });
  document.fonts?.ready.then(() => {
    if (scope.alive) schedule();
  });
  if (document.fonts) scope.listen(document.fonts, "loadingdone", schedule);
  return { refresh: measure, ...motionDriver.api };
}
export {
  setup
};
