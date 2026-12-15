import { clamp } from "./runtime/ease.js";
const COUNT = 9;
const NARROW = 720;
const SHORT = 520;
const ROW_TYPES = ["A", "B", "C", "D"];
const ROW = { A: { n: 2, w: 0.49, r: 4 / 3 }, B: { n: 3, w: 0.32, r: 4 / 5 }, C: { n: 1, w: 1, r: 16 / 9 }, D: { n: 1, w: 0.49, r: 4 / 3 } };
const COLS = [26, 14, 16, 18, 16, 10];
const COL_GAP = 16;
const OUT_MS = 250, IN_MS = 450, SLIDE_MS = 500, GONE_MS = 300, BACK_MS = 400, BACK_DELAY = 150, CLOSE_MS = 260, LITE_MS = 300;
const EASE_OUT = "cubic-bezier(.2,.7,.2,1)", EASE_IN = "cubic-bezier(.5,0,.75,.4)";
const KEEP = /* @__PURE__ */ new WeakMap();
const num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
const viewH = () => document.documentElement.clientHeight || window.innerHeight;
const px = (n) => `${n.toFixed(1)}px`;
const readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
const staggerOf = (motion) => clamp(num(motion?.stagger, 25), 0, 80);
const viewOf = (motion) => motion?.view === "list" ? "list" : "grid";
const openOf = (motion) => motion?.filtersOpen === true;
const REF = [["enter", 0, 1], ["browse", 1, 4.0233], ["leave", 4.0233, 5.0233]];
function timeline() {
  return REF.map(([id, start, end]) => ({ id, start, end }));
}
const ACT_FOCUS = { enter: 0.95, browse: 0.3, leave: 0.05 };
const PREVIEWS = [
  { id: "grid", act: "browse", at: 0.17, label: "" },
  { id: "list", act: "browse", at: 0.3, label: "" }
];
const LOOK = { grid: "grid", list: "list" };
const DISPLAY = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
const BODY = DISPLAY;
const css = `
:host{--fd:${DISPLAY};--fb:${BODY}}
.outer{position:relative}
.sec{position:relative;background:var(--ground,#ffffff);color:var(--ink,#141414);font-family:var(--fb);
  padding:var(--pt,72px) var(--mx,14px) var(--pb,72px);overflow-x:clip}
.head{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;column-gap:32px;padding-block-end:var(--hp,36px);
  border-block-end:1px solid transparent}
.hline,.crule,.rl,.lrule{position:absolute;inset-inline:0;block-size:1px;background:var(--line,#e3e3df);transform-origin:0 50%;pointer-events:none}
.hline,.lrule{inset-block-end:-1px}
.title{margin:0;min-inline-size:0;font-family:var(--fd);font-weight:500;font-size:var(--hs,48px);line-height:1.04;letter-spacing:-.025em;overflow-wrap:anywhere}
.count{display:inline-block;margin-inline-start:.35em;white-space:nowrap;font-family:var(--fb);font-weight:400;font-size:max(11px,.3em);line-height:1;letter-spacing:0;
  vertical-align:top;position:relative;top:.55em}
.ftoggle{appearance:none;margin:0;padding:0;border:0;background:none;font-family:var(--fd);font-weight:500;font-size:var(--hs,48px);line-height:1.04;
  letter-spacing:-.025em;color:var(--dim,#9a9a96);cursor:pointer;text-align:end;overflow-wrap:anywhere;max-inline-size:min(40vw,9em);transition:color .25s ease}
.ftoggle:hover,.ftoggle[aria-expanded="true"]{color:var(--ink,#141414)}
.cats{grid-column:1/-1;display:none;flex-wrap:wrap;align-items:baseline;gap:2px var(--cg,26px);margin:var(--cm,18px) 0 0;padding:0}
.cats.is-shown{display:flex}
.cat{appearance:none;margin:0;padding:0;border:0;background:none;font-family:var(--fd);font-weight:500;font-size:var(--cs,28px);line-height:1.1;
  letter-spacing:-.015em;color:var(--dim,#9a9a96);cursor:pointer;text-align:start;transition:color .25s ease}
.cat:hover,.cat[aria-pressed="true"]{color:var(--ink,#141414)}
.mask{display:block;overflow:clip;padding-block:.08em .14em}
.lift{display:block;transform:translateY(112%);transition:transform .22s ${EASE_IN}}
.cats.is-open .lift{transform:none;transition:transform .4s ${EASE_OUT} calc(var(--i,0) * 50ms)}
.cn{overflow-wrap:anywhere}
.cc{display:inline-block;margin-inline-start:.3em;white-space:nowrap;font-family:var(--fb);font-weight:400;font-size:max(10px,.42em);line-height:1;letter-spacing:0;
  vertical-align:top;position:relative;top:.35em}
.body{position:relative;display:flex;flex-direction:column;padding-block-start:var(--hp,36px)}
.views{position:relative}
.view.is-off{display:none}
.grid{position:relative;margin:0;padding:0;list-style:none}
.gi{position:absolute;left:0;top:0;inline-size:300px}
.gi.is-gone,.item.is-gone{display:none}
.card{display:block;color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
.card>.slot{inline-size:100%;aspect-ratio:var(--ar,1.3333);background:color-mix(in srgb,var(--ink,#141414) 7%,var(--ground,#ffffff))}
.card>.slot>img{transition:transform .8s ${EASE_OUT}}
a.card:hover>.slot>img,a.card:focus-visible>.slot>img{transform:scale(1.035)}
.root .card:focus-visible{outline:2px solid var(--ink,#141414);outline-offset:4px}
.cap{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:16px;margin-block-start:10px;font-size:13px;line-height:1.35}
.crule{inset-block-end:-12px}
.meta{display:flex;flex-wrap:wrap;column-gap:14px;min-inline-size:0}
.nm{font-weight:500;min-inline-size:0;overflow-wrap:anywhere}
.ty,.yr{min-inline-size:0;color:var(--dim,#9a9a96);overflow-wrap:anywhere}
.open{color:var(--dim,#9a9a96);white-space:nowrap;transition:color .25s ease}
.open::after,.popen::after{content:"\\2009\\2197"}
a.card:hover .open,a.card:focus-visible .open{color:var(--ink,#141414)}
.list{position:relative}
.lhead,.row{display:grid;grid-template-columns:${COLS.map((n) => n + "fr").join(" ")};column-gap:${COL_GAP}px;align-items:center}
.lhead{position:relative;min-block-size:var(--rh,40px);font-size:12px;line-height:1.3;color:var(--dim,#9a9a96);border-block-end:1px solid transparent}
.lh{min-inline-size:0;overflow-wrap:anywhere}
.sep{display:none}
.lbody{position:relative;margin:0;padding:0;list-style:none}
.item{position:relative}
.row{position:relative;inline-size:100%;min-block-size:var(--rh,40px);margin:0;padding:6px 0;border:0;border-block-end:1px solid transparent;
  background:none;font:inherit;font-size:13px;line-height:1.3;text-align:start;color:var(--ink,#141414);text-decoration:none;isolation:isolate;
  -webkit-tap-highlight-color:transparent;transition:color .25s ease}
a.row,button.row{cursor:pointer}
.fill{position:absolute;inset:0 0 -1px;z-index:-1;background:var(--accent,#b5452a);transform:scaleY(0);transform-origin:50% 100%;
  transition:transform .25s cubic-bezier(.3,.7,.2,1)}
.rl{inset-block-end:-1px;z-index:-2}

.row.is-cur>.fill{transform:scaleY(.1)}
.lbody.is-hover .row.is-cur:not(:hover):not(.is-on)>.fill{transform:scaleY(0)}
.row:hover,.row:focus-visible,.row.is-on{color:var(--ground,#ffffff)}
.row:hover>.fill,.row:focus-visible>.fill,.row.is-on>.fill{transform:none}
.root .row:focus-visible{outline:2px solid var(--ink,#141414);outline-offset:-2px}
.c{min-inline-size:0;overflow-wrap:anywhere}
.c1,.h1{grid-column:1}.c2,.h2{grid-column:2}.c3,.h3{grid-column:3}.c4,.h4{grid-column:5}.c5,.h5{grid-column:6}
.c1{font-weight:500}
.peek{position:absolute;left:var(--px,0px);top:0;z-index:3;inline-size:var(--pw,200px);aspect-ratio:4/5;overflow:hidden;pointer-events:none;opacity:0;
  background:color-mix(in srgb,var(--ink,#141414) 7%,var(--ground,#ffffff));transition:opacity .2s ease,transform .3s cubic-bezier(.3,.7,.2,1)}
.peek.no-move,.peek.is-follow{transition:opacity .2s ease}
.peek.is-on{opacity:1}
.peek>img{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%;opacity:0;transition:opacity .3s ease}
.peek>img.is-on{opacity:1}
.switch-wrap{position:sticky;inset-block-end:24px;z-index:6;align-self:center;display:flex;margin-block-start:var(--sg,48px)}
.switch{position:relative;display:inline-flex;padding:4px;border-radius:999px;background:var(--ink,#141414);
  box-shadow:0 10px 30px -10px color-mix(in srgb,var(--ink,#141414) 55%,transparent)}
.knob{position:absolute;top:4px;bottom:4px;left:0;inline-size:0;border-radius:999px;background:color-mix(in srgb,var(--ground,#ffffff) 17%,var(--ink,#141414));
  transition:transform .3s ${EASE_OUT},inline-size .3s ${EASE_OUT}}
.opt{position:relative;appearance:none;margin:0;border:0;border-radius:999px;padding:9px 16px;min-inline-size:3em;background:none;font-family:var(--fb);
  font-weight:500;font-size:13px;line-height:1.2;white-space:nowrap;color:color-mix(in srgb,var(--ground,#ffffff) 50%,var(--ink,#141414));cursor:pointer;
  transition:color .25s ease}
.opt[aria-checked="true"]{color:var(--ground,#ffffff)}
.root .opt:focus-visible{outline:2px solid var(--ground,#ffffff);outline-offset:-3px}

.is-narrow .head{column-gap:16px}
.is-narrow .lhead,.is-narrow .row{grid-template-columns:minmax(0,1fr) auto}
.is-narrow .h2,.is-narrow .h3,.is-narrow .h4{display:none}
.is-narrow .h5,.is-narrow .c5{grid-column:2}
.panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s ${EASE_OUT}}
.panel.is-open{grid-template-rows:1fr}
.pin{min-block-size:0;overflow:hidden}
.pfig{position:relative;inline-size:min(64%,280px);aspect-ratio:4/5;margin:14px 0 10px;overflow:hidden;
  background:color-mix(in srgb,var(--ink,#141414) 7%,var(--ground,#ffffff))}
.pimg{position:absolute;inset:0}
.pimg>img{display:block;inline-size:100%;block-size:100%}
.popen{position:absolute;left:10px;bottom:10px;padding:7px 12px;border-radius:999px;background:var(--ground,#ffffff);color:var(--ink,#141414);
  font-size:12px;font-weight:500;line-height:1.2;text-decoration:none}
.root .popen:focus-visible{outline:2px solid var(--ground,#ffffff);outline-offset:2px}
.pmeta{display:flex;flex-wrap:wrap;column-gap:12px;padding-block-end:16px;font-size:12px;line-height:1.4;color:var(--dim,#9a9a96)}
.pmeta>span{min-inline-size:0;overflow-wrap:anywhere}


.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
.is-still .switch-wrap{position:static;order:-1;margin:0 0 var(--sg,48px)}
.is-still,.is-still *,.is-still *::before,.is-still *::after{transition:none!important}
`;
function setup(context, sampleNames = []) {
  const { host, root, config, scope, reduced, motion, make, slot, href } = context;
  const str = (path) => String(readAt(config, path) ?? "");
  const has = (path) => Boolean(str(path).trim());
  const still = reduced || viewH() < SHORT;
  const STAGGER = staggerOf(motion), DEFAULT_VIEW = viewOf(motion), DEFAULT_OPEN = openOf(motion);
  const kept = KEEP.get(host);
  KEEP.delete(host);
  const narrow = (root.clientWidth || host.clientWidth || window.innerWidth) < NARROW;
  const listed = Array.isArray(config.projects) ? config.projects.length : COUNT;
  const KS = Array.from({ length: Math.min(COUNT, listed) }, (_, k) => k).filter((k) => has(`projects.${k}.name`));
  const pageLang = (() => {
    try {
      return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
    } catch {
      return "en";
    }
  })();
  const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
  const countLabel = (n) => {
    const other = str("counts.other").trim(), one = str("counts.one").trim();
    const t = plural.select(n) === "one" && one || other || one;
    return t ? t.replace(/\{n\}/g, numFmt.format(n)) : "";
  };
  const normName = (v) => String(v ?? "").normalize("NFKC").replace(/\s+/g, " ").trim().toLowerCase();
  const sampleSet = new Set((Array.isArray(sampleNames) ? sampleNames : []).map(normName));
  const isSample = (v) => /^\s*sample\b/i.test(String(v ?? "")) || sampleSet.has(normName(v));
  const countsOn = motion?.showCounts !== false && KS.length > 0 && KS.every((k) => !isSample(str(`projects.${k}.name`)));
  const fontName = (value) => String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
  const roles = [["--fd", config.font?.display, "display", DISPLAY], ["--fb", config.font?.body, "body", BODY]];
  for (const [prop, value, role, stack] of roles) {
    const name = fontName(value);
    host.style.setProperty(prop, name ? `"${name}", var(--site-font-${role}, ${stack})` : `var(--site-font-${role}, ${stack})`);
  }
  scope.add(() => {
    for (const [prop] of roles) host.style.removeProperty(prop);
    for (const key of ["mode", "act", "view", "filter", "open", "quality", "picked"]) delete host.dataset[key];
  });
  root.classList.toggle("is-still", still);
  root.classList.toggle("is-narrow", narrow);
  const asMain = (el, path, keep = false) => {
    if (!el) return;
    el.setAttribute("data-field", path);
    el.removeAttribute("data-field-copy");
    if (!keep) el.removeAttribute("aria-hidden");
  };
  const asCopy = (el, path) => {
    if (!el) return;
    el.removeAttribute("data-field");
    el.setAttribute("data-field-copy", path);
    el.setAttribute("aria-hidden", "true");
  };
  const textEl = (tag, className, path) => make(tag, className, str(path));
  const cats = [];
  const catOf = {};
  for (const k of KS) catOf[k] = (() => {
    const label = str(`projects.${k}.type`).trim();
    if (!label) return null;
    const key = label.toLowerCase();
    let cat = cats.find((c) => c.key === key);
    if (!cat) {
      cat = { key, label, ks: [] };
      cats.push(cat);
    }
    cat.ks.push(k);
    return key;
  })();
  const outer = make("div", "outer");
  outer.dataset.actBlock = "leave";
  const sec = make("section", "sec");
  const head = make("header", "head");
  head.dataset.actBlock = "enter";
  const title = make("h2", "title");
  if (has("heading")) {
    const ht = textEl("span", "ht", "heading");
    asMain(ht, "heading");
    ht.id = "pif-heading";
    sec.setAttribute("aria-labelledby", "pif-heading");
    title.append(ht);
  }
  const total = countsOn ? countLabel(KS.length) : "";
  if (total) title.append(make("span", "count", total));
  head.append(title);
  const hline = make("span", "hline");
  hline.setAttribute("aria-hidden", "true");
  head.append(hline);
  for (const key of ["other", "one"]) if (has(`counts.${key}`)) {
    const keep = textEl("span", "stash", `counts.${key}`);
    asMain(keep, `counts.${key}`);
    keep.setAttribute("aria-hidden", "true");
    head.append(keep);
  }
  const catRow = make("div", "cats");
  catRow.id = "cats";
  let ftoggle = null;
  if (has("labels.filters")) {
    ftoggle = textEl("button", "ftoggle", "labels.filters");
    asMain(ftoggle, "labels.filters");
    ftoggle.type = "button";
    ftoggle.setAttribute("aria-controls", "cats");
    ftoggle.id = "pif-filters";
    catRow.setAttribute("role", "group");
    catRow.setAttribute("aria-labelledby", "pif-filters");
    head.append(ftoggle);
  }
  const catBtns = [{ key: null, ks: KS }, ...cats].map((cat, i) => {
    const button = make("button", "cat");
    button.type = "button";
    button.style.setProperty("--i", String(i));
    const mask = make("span", "mask"), lift = make("span", "lift");
    if (cat.key === null) {
      if (has("labels.all")) {
        const cn = textEl("span", "cn", "labels.all");
        asMain(cn, "labels.all");
        lift.append(cn);
      }
    } else lift.append(make("span", "cn", cat.label));
    const n = countsOn ? countLabel(cat.ks.length) : "";
    if (n) lift.append(make("span", "cc", n));
    mask.append(lift);
    button.append(mask);
    catRow.append(button);
    return { key: cat.key, button };
  });
  head.append(catRow);
  const body = make("div", "body");
  const views = make("div", "views");
  views.dataset.actBlock = "browse";
  const gridEl = make("ul", "view grid");
  if (has("labels.grid")) gridEl.setAttribute("aria-label", str("labels.grid").trim());
  const listEl = make("div", "view list");
  if (has("labels.list")) listEl.setAttribute("aria-label", str("labels.list").trim());
  const remoteOf = (entry) => entry && entry.type === "image" && typeof entry.src === "string" && entry.src && !/^(?:data|blob):/i.test(entry.src) && !(typeof Blob === "function" && entry.file instanceof Blob) ? entry.src : "";
  const deferredSlot = (path) => {
    const entry = readAt(config, path);
    const remote = remoteOf(entry);
    if (remote) entry.src = "";
    const box = slot(path, { className: "pic" });
    const img = box.querySelector("img");
    if (remote) {
      entry.src = remote;
      if (img) scope.later(() => {
        if (!img.getAttribute("src")) img.src = remote;
      }, 60);
    }
    return { box, img, src: remote || img?.getAttribute("src") || "" };
  };
  const copyOf = (p) => {
    const img = make("img");
    img.alt = "";
    img.decoding = "async";
    img.draggable = false;
    if (p.img) {
      img.style.objectFit = p.img.style.objectFit;
      img.style.objectPosition = p.img.style.objectPosition;
    }
    scope.add(() => img.removeAttribute("src"));
    return img;
  };
  const fillCopy = (p, img) => {
    if (img && !img.getAttribute("src") && p.src) img.src = p.src;
  };
  const lhead = make("div", "lhead");
  if (has("labels.cols")) {
    asMain(lhead, "labels.cols");
    const parts = str("labels.cols").split("/");
    const cells = [...parts.slice(0, 4), parts.slice(4).join("/")].slice(0, parts.length);
    cells.forEach((part, i) => {
      if (i) {
        const sep = make("span", "sep", "/");
        sep.setAttribute("aria-hidden", "true");
        lhead.append(sep);
      }
      const cell = make("span", `lh h${i + 1}`, part);
      if (narrow && i > 0 && i < 4) cell.setAttribute("aria-hidden", "true");
      lhead.append(cell);
    });
  }
  const lbody = make("ul", "lbody");
  const peek = narrow ? null : make("div", "peek");
  if (peek) peek.setAttribute("aria-hidden", "true");
  const projects = KS.map((k) => {
    const base = `projects.${k}`;
    const link = href(`${base}.link`);
    const media = deferredSlot(`${base}.media`);
    const p = { k, link, img: media.img, src: media.src, g: {}, l: {} };
    const gi = make("li", "gi");
    gi.dataset.k = String(k);
    const card = make(link ? "a" : "div", "card");
    if (link) card.setAttribute("href", link);
    const cap = make("span", "cap"), meta = make("span", "meta");
    if (has(`${base}.name`)) meta.append(p.g.name = textEl("span", "nm", `${base}.name`));
    if (has(`${base}.type`)) meta.append(p.g.type = textEl("span", "ty", `${base}.type`));
    if (has(`${base}.year`)) meta.append(p.g.year = textEl("span", "yr", `${base}.year`));
    cap.append(meta);
    if (link && has("labels.open")) {
      p.g.open = textEl("span", "open", "labels.open");
      p.g.open.setAttribute("aria-hidden", "true");
      cap.append(p.g.open);
    }
    p.crule = make("span", "crule");
    p.crule.setAttribute("aria-hidden", "true");
    cap.append(p.crule);
    p.box = media.box;
    p.cap = cap;
    card.append(media.box, cap);
    gi.append(card);
    gridEl.append(gi);
    p.gi = gi;
    p.card = card;
    const li = make("li", "item");
    li.dataset.k = String(k);
    const cell = (path, className) => has(path) ? textEl("span", `c ${className}`, path) : null;
    if (!narrow) {
      const row = make(link ? "a" : "div", "row");
      if (link) row.setAttribute("href", link);
      const fill = make("span", "fill");
      fill.setAttribute("aria-hidden", "true");
      p.l.name = cell(`${base}.name`, "c1");
      p.l.type = cell(`${base}.type`, "c2");
      p.l.use = cell(`${base}.use`, "c3");
      p.l.place = cell(`${base}.place`, "c4");
      p.l.year = cell(`${base}.year`, "c5");
      row.append(fill, ...[p.l.name, p.l.type, p.l.use, p.l.place, p.l.year].filter(Boolean));
      p.cells = [p.l.name, p.l.type, p.l.use, p.l.place, p.l.year].filter(Boolean);
      li.append(row);
      p.row = row;
      p.peekImg = copyOf(p);
      peek.append(p.peekImg);
    } else {
      const row = make("button", "row");
      row.type = "button";
      row.setAttribute("aria-expanded", "false");
      row.setAttribute("aria-controls", `panel-${k}`);
      const fill = make("span", "fill");
      fill.setAttribute("aria-hidden", "true");
      p.l.name = cell(`${base}.name`, "c1");
      p.l.year = cell(`${base}.year`, "c5");
      row.append(fill, ...[p.l.name, p.l.year].filter(Boolean));
      p.cells = [p.l.name, p.l.year].filter(Boolean);
      const panel = make("div", "panel");
      panel.id = `panel-${k}`;
      panel.setAttribute("aria-hidden", "true");
      panel.inert = true;
      const pin = make("div", "pin"), fig = make("div", "pfig"), pimg = make("div", "pimg");
      pimg.setAttribute("aria-hidden", "true");
      p.panelImg = copyOf(p);
      pimg.append(p.panelImg);
      fig.append(pimg);
      if (link) {
        const a = make("a", "popen");
        a.setAttribute("href", link);
        a.setAttribute("aria-label", `${str("labels.open").trim()} ${str(`${base}.name`).trim()}`.trim());
        if (has("labels.open")) {
          p.l.open = textEl("span", "", "labels.open");
          a.append(p.l.open);
        }
        fig.append(a);
      }
      const pmeta = make("div", "pmeta");
      p.l.type = has(`${base}.type`) ? textEl("span", "", `${base}.type`) : null;
      p.l.use = has(`${base}.use`) ? textEl("span", "", `${base}.use`) : null;
      p.l.place = has(`${base}.place`) ? textEl("span", "", `${base}.place`) : null;
      pmeta.append(...[p.l.type, p.l.use, p.l.place].filter(Boolean));
      pin.append(fig, pmeta);
      panel.append(pin);
      li.append(row, panel);
      p.row = row;
      p.panel = panel;
    }
    p.rl = make("span", "rl");
    p.rl.setAttribute("aria-hidden", "true");
    p.row.append(p.rl);
    lbody.append(li);
    p.li = li;
    return p;
  });
  const byK = new Map(projects.map((p) => [p.k, p]));
  const lrule = make("span", "lrule");
  lrule.setAttribute("aria-hidden", "true");
  if (lhead.childElementCount) {
    lhead.append(lrule);
    listEl.append(lhead);
  }
  listEl.append(lbody);
  if (peek) listEl.append(peek);
  views.append(gridEl, listEl);
  const wrap = make("div", "switch-wrap");
  const group = make("div", "switch");
  group.setAttribute("role", "radiogroup");
  if (has("a11y.view")) {
    group.setAttribute("aria-label", str("a11y.view").trim());
    const keep = textEl("span", "stash", "a11y.view");
    asMain(keep, "a11y.view");
    keep.setAttribute("aria-hidden", "true");
    group.append(keep);
  }
  const knob = make("span", "knob");
  knob.setAttribute("aria-hidden", "true");
  group.append(knob);
  const options = ["grid", "list"].map((name) => {
    const path = `labels.${name}`;
    const button = textEl("button", "opt", path);
    if (has(path)) asMain(button, path);
    button.type = "button";
    button.setAttribute("role", "radio");
    button.dataset.view = name;
    group.append(button);
    return { name, button };
  });
  wrap.append(group);
  body.append(views, wrap);
  sec.append(head, body);
  outer.append(sec);
  root.append(outer);
  scope.listen(root, "click", (event) => {
    const a = event.target.closest?.("a");
    if (a && a.getAttribute("href") === "#") event.preventDefault();
  });
  let view = kept?.view === "list" || kept?.view === "grid" ? kept.view : DEFAULT_VIEW;
  let shown = view;
  let filter = kept && cats.some((c) => c.key === kept.filter) ? kept.filter : null;
  let open = kept ? Boolean(kept.open) : DEFAULT_OPEN;
  let lite = false, picked = -1, before = null, peekK = -1, switching = null, closeTimer = null;
  const expanded = /* @__PURE__ */ new Set();
  const visible = (k) => filter === null || catOf[k] === filter;
  const shownKs = () => projects.filter((p) => visible(p.k)).map((p) => p.k);
  const anims = /* @__PURE__ */ new Map();
  const run = (el, frames, options2) => {
    anims.get(el)?.cancel();
    const anim = el.animate(frames, options2);
    anims.set(el, anim);
    anim.addEventListener("finish", () => {
      if (anims.get(el) === anim && options2.fill !== "forwards") anims.delete(el);
    });
    return anim;
  };
  const stopAnim = (el) => {
    const anim = anims.get(el);
    if (anim) {
      anim.cancel();
      anims.delete(el);
    }
  };
  scope.add(() => {
    for (const anim of anims.values()) anim.cancel();
    anims.clear();
  });
  let W = 0, V = viewH(), Wc = 0, rowGap = 54, peekH = 270, hsPx = 48;
  let A = { enter: [0, 1], browse: [1, 2], leave: [2, 3] };
  const set = (name, value) => sec.style.setProperty(name, typeof value === "number" ? px(value) : value);
  const layoutGrid = () => {
    const ks = shownKs(), place = [];
    if (narrow) ks.forEach((k, i) => {
      place.push({ k, x: 0, w: Wc, r: 4 / 3, row: i });
      byK.get(k).col = 0;
    });
    else {
      let i = 0, row = 0, d = 0;
      while (i < ks.length) {
        const type = ROW_TYPES[row % ROW_TYPES.length], spec = ROW[type], n = Math.min(spec.n, ks.length - i), w = spec.w * Wc;
        const gap = spec.n > 1 ? (Wc - spec.n * w) / (spec.n - 1) : 0;
        for (let j = 0; j < n; j++) {
          place.push({ k: ks[i + j], x: type === "D" ? d % 2 === 0 ? Wc - w : 0 : j * (w + gap), w, r: spec.r, row });
          byK.get(ks[i + j]).col = j;
        }
        if (type === "D") d++;
        i += n;
        row++;
      }
    }
    for (const it of place) {
      const gi = byK.get(it.k).gi;
      gi.style.width = px(it.w);
      gi.style.setProperty("--ar", it.r.toFixed(4));
    }
    const heights = place.map((it) => byK.get(it.k).gi.offsetHeight);
    const rowTop = [], rowH = [];
    place.forEach((it, i) => {
      rowH[it.row] = Math.max(rowH[it.row] || 0, heights[i]);
    });
    let y = 0;
    rowH.forEach((h, r) => {
      rowTop[r] = y;
      y += h + rowGap;
    });
    for (const it of place) {
      const gi = byK.get(it.k).gi;
      gi.style.left = px(it.x);
      gi.style.top = px(rowTop[it.row]);
    }
    gridEl.style.height = px(Math.max(0, y - (rowH.length ? rowGap : 0)));
  };
  const computeActs = () => {
    const H = outer.offsetHeight;
    const b1 = Math.max(1.3, H / V);
    A = { enter: [0, 1], browse: [1, b1], leave: [b1, Math.max(b1 + 0.3, 1 + H / V)] };
  };
  const measure = () => {
    W = root.clientWidth || 1;
    V = viewH();
    host.dataset.mode = still ? "still" : narrow ? "narrow" : "wide";
    const mx = narrow ? Math.max(16, 0.04 * W) : Math.max(14, 0.01 * W);
    set("--mx", mx);
    set("--pt", Math.max(40, 0.08 * V));
    set("--pb", Math.max(40, 0.08 * V));
    const hs = narrow ? clamp(0.08 * W, 26, 34) : clamp(0.034 * W, 24, 48);
    set("--hs", hs);
    hsPx = hs;
    set("--cs", narrow ? clamp(0.052 * W, 17, 21) : clamp(0.6 * hs, 17, 30));
    set("--cg", narrow ? 16 : clamp(0.55 * hs, 16, 28));
    set("--hp", narrow ? Math.max(24, 0.03 * V) : Math.max(28, 0.04 * V));
    set("--rh", Math.max(narrow ? 48 : 34, 0.045 * V));
    set("--sg", Math.max(32, 0.05 * V));
    Wc = Math.max(1, W - 2 * mx);
    rowGap = narrow ? Math.max(28, 0.035 * V) : Math.max(36, 0.06 * V);
    if (peek) {
      const fr = (Wc - (COLS.length - 1) * COL_GAP) / COLS.reduce((a, b) => a + b, 0);
      const gapLeft = (COLS[0] + COLS[1] + COLS[2]) * fr + 3 * COL_GAP, gapW = COLS[3] * fr;
      const pw = Math.max(48, Math.min(0.15 * W, gapW + 2 * COL_GAP - 8));
      peekH = pw * 5 / 4;
      set("--pw", pw);
      set("--px", gapLeft + gapW / 2 - pw / 2);
    }
    if (shown === "grid") layoutGrid();
    syncKnob(true);
    computeActs();
    queuePaint();
  };
  const markFields = () => {
    const inGrid = shown === "grid";
    for (const p of projects) {
      const base = `projects.${p.k}`;
      for (const f of ["name", "type", "year"]) {
        if (inGrid) {
          asMain(p.g[f], `${base}.${f}`);
          asCopy(p.l[f], `${base}.${f}`);
        } else {
          asMain(p.l[f], `${base}.${f}`);
          asCopy(p.g[f], `${base}.${f}`);
        }
      }
      asMain(p.l.use, `${base}.use`);
      asMain(p.l.place, `${base}.place`);
      if (p.l.open) asCopy(p.l.open, "labels.open");
    }
    const opens = projects.filter((p) => p.g.open);
    const main = opens.find((p) => visible(p.k)) || opens[0];
    for (const p of opens) p === main ? asMain(p.g.open, "labels.open", true) : asCopy(p.g.open, "labels.open");
  };
  const applyGone = () => {
    for (const p of projects) {
      const off = !visible(p.k);
      p.gi.classList.toggle("is-gone", off);
      p.li.classList.toggle("is-gone", off);
      p.li.style.position = p.li.style.top = p.li.style.left = p.li.style.right = "";
    }
  };
  const display = (name) => {
    shown = name;
    for (const [n, el] of [["grid", gridEl], ["list", listEl]]) {
      const on = n === name;
      stopAnim(el);
      el.classList.toggle("is-off", !on);
      if (on) el.removeAttribute("aria-hidden");
      else el.setAttribute("aria-hidden", "true");
      el.inert = !on;
    }
    hidePeek();
    markFields();
    if (host.dataset.view !== view) host.dataset.view = view;
  };
  const syncKnob = (slide = false) => {
    const on = options.find((o) => o.name === view)?.button;
    if (!on) return;
    if (!slide) knob.style.transition = "none";
    knob.style.transform = `translateX(${on.offsetLeft}px)`;
    knob.style.inlineSize = `${on.offsetWidth}px`;
    if (!slide) {
      void knob.offsetWidth;
      knob.style.transition = "";
    }
  };
  const syncRadios = (slide = false) => {
    for (const { name, button } of options) {
      const on = name === view;
      button.setAttribute("aria-checked", on ? "true" : "false");
      button.tabIndex = on ? 0 : -1;
    }
    syncKnob(slide);
    if (host.dataset.view !== view) host.dataset.view = view;
  };
  const absTop = (node) => node.getBoundingClientRect().top + window.scrollY;
  const reach = (y) => Math.max(0, Math.min(y, document.documentElement.scrollHeight - viewH()));
  const stuckTop = () => viewH() - 24 - wrap.offsetHeight;
  const keepCapsule = (c0, stuck, y0) => {
    const natural = absTop(body) + body.offsetHeight - wrap.offsetHeight;
    const target = stuck && natural - y0 >= stuckTop() - 1 ? y0 : reach(natural - c0);
    if (Math.abs(window.scrollY - target) > 0.5) window.scrollTo({ top: target, behavior: "instant" });
  };
  let watching = null;
  const watchFrames = (ms) => {
    if (lite || still) return;
    const until = performance.now() + ms;
    if (watching) {
      watching.until = Math.max(watching.until, until);
      return;
    }
    const gaps = [];
    watching = { until, stop: null };
    watching.stop = scope.loop((now, delta) => {
      if (delta < 120) gaps.push(delta);
      if (now < watching.until) return;
      const stop = watching.stop;
      watching = null;
      stop();
      if (gaps.length >= 15 && gaps.reduce((a, b) => a + b, 0) / gaps.length > 30) setLite(true);
    });
  };
  const setLite = (on) => {
    lite = on;
    host.dataset.quality = still ? "static" : on ? "simplified" : "full";
    syncLayer();
  };
  const itemsOf = (name) => name === "grid" ? shownKs().map((k) => byK.get(k).gi) : shownKs().map((k) => byK.get(k).li);
  const enterItems = (name) => {
    if (lite) {
      run(name === "grid" ? gridEl : listEl, [{ opacity: 0 }, { opacity: 1 }], { duration: LITE_MS, easing: "ease-out" });
      return;
    }
    const step = name === "grid" ? 2 * STAGGER : STAGGER;
    itemsOf(name).forEach((el, i) => run(
      el,
      [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
      { duration: IN_MS, delay: i * step, easing: EASE_OUT, fill: "backwards" }
    ));
  };
  const land = (next, c0, stuck, y0, quick) => {
    for (const p of projects) {
      stopAnim(p.gi);
      stopAnim(p.li);
    }
    display(next);
    measure();
    keepCapsule(c0, stuck, y0);
    if (!quick) enterItems(next);
    showAct();
  };
  const finishSwitch = () => {
    const s = switching;
    if (!s) return;
    switching = null;
    s.cancel();
    land(s.next, s.c0, s.stuck, s.y0, true);
  };
  const setView = (next, { instant = false } = {}) => {
    finishSwitch();
    if (next === view && next === shown && !instant) return;
    view = next;
    syncRadios(!instant && !still);
    if (instant || still) {
      for (const p of projects) {
        stopAnim(p.gi);
        stopAnim(p.li);
      }
      display(next);
      measure();
      return;
    }
    if (next === shown) return;
    const c0 = wrap.getBoundingClientRect().top, y0 = window.scrollY, stuck = Math.abs(c0 - stuckTop()) < 2;
    hidePeek();
    watchFrames(OUT_MS + IN_MS + COUNT * 2 * STAGGER);
    run(
      shown === "grid" ? gridEl : listEl,
      [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(12px)" }],
      { duration: OUT_MS, easing: EASE_IN, fill: "forwards" }
    );
    const cancel = scope.later(() => {
      const s = switching;
      switching = null;
      if (s) land(s.next, s.c0, s.stuck, s.y0, false);
    }, OUT_MS);
    switching = { next, c0, stuck, y0, cancel };
  };
  const syncCats = () => {
    for (const { key, button } of catBtns) button.setAttribute("aria-pressed", key === filter ? "true" : "false");
    host.dataset.filter = filter ?? "";
  };
  const setFilter = (next, { instant = false } = {}) => {
    if (next === filter && !instant) return;
    const was = new Set(shownKs());
    filter = next;
    syncCats();
    const now = new Set(shownKs());
    if (instant || still || lite || switching) {
      for (const p of projects) {
        stopAnim(p.gi);
        stopAnim(p.li);
      }
      applyGone();
      markFields();
      measure();
      return;
    }
    hidePeek();
    const grid = shown === "grid";
    const elOf = (k) => grid ? byK.get(k).gi : byK.get(k).li;
    const rects = /* @__PURE__ */ new Map(), alpha = /* @__PURE__ */ new Map();
    for (const p of projects) {
      const el = elOf(p.k);
      if (el.classList.contains("is-gone")) continue;
      rects.set(p.k, el.getBoundingClientRect());
      alpha.set(p.k, Number(getComputedStyle(el).opacity));
    }
    const base = (grid ? gridEl : lbody).getBoundingClientRect();
    for (const p of projects) {
      stopAnim(p.gi);
      stopAnim(p.li);
    }
    for (const p of projects) (grid ? p.li : p.gi).classList.toggle("is-gone", !visible(p.k));
    const leaving = [...rects.keys()].filter((k) => !now.has(k));
    for (const k of leaving) {
      const el = elOf(k);
      if (!grid) {
        el.style.position = "absolute";
        el.style.left = "0";
        el.style.right = "0";
        el.style.top = px(rects.get(k).top - base.top);
      }
    }
    for (const k of now) {
      const el = elOf(k);
      el.classList.remove("is-gone");
      if (!grid) el.style.position = el.style.top = el.style.left = el.style.right = "";
    }
    markFields();
    measure();
    watchFrames(SLIDE_MS + 100);
    for (const k of now) {
      const el = elOf(k), b = rects.get(k);
      if (!b || !was.has(k)) {
        el.style.transformOrigin = "50% 50%";
        run(el, [{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: BACK_MS, delay: BACK_DELAY, easing: EASE_OUT, fill: "backwards" });
        continue;
      }
      const a = el.getBoundingClientRect();
      const dx = grid ? b.left - a.left : 0, dy = b.top - a.top, s = grid && a.width > 0 ? b.width / a.width : 1;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(s - 1) < 2e-3) continue;
      el.style.transformOrigin = "0 0";
      run(el, [{ transform: `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${s.toFixed(4)})` }, { transform: "none" }], { duration: SLIDE_MS, easing: EASE_OUT });
    }
    for (const k of leaving) {
      const el = elOf(k);
      el.style.transformOrigin = "50% 50%";
      const anim = run(el, [{ opacity: alpha.get(k) ?? 1, transform: "none" }, { opacity: 0, transform: "scale(.96)" }], { duration: GONE_MS, easing: "ease-out", fill: "forwards" });
      anim.addEventListener("finish", () => {
        if (anims.get(el) !== anim) return;
        anims.delete(el);
        if (!visible(k)) {
          el.classList.add("is-gone");
          el.style.position = el.style.top = el.style.left = el.style.right = "";
        }
        anim.cancel();
      });
    }
  };
  const syncOpen = () => {
    ftoggle?.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) catRow.removeAttribute("aria-hidden");
    else catRow.setAttribute("aria-hidden", "true");
    catRow.inert = !open;
    host.dataset.open = open ? "1" : "0";
  };
  const setOpen = (next, { instant = false } = {}) => {
    closeTimer?.();
    closeTimer = null;
    open = next;
    syncOpen();
    if (instant || still) {
      catRow.classList.toggle("is-shown", open);
      catRow.classList.toggle("is-open", open);
      computeActs();
      return;
    }
    if (open) {
      catRow.classList.add("is-shown");
      void catRow.offsetWidth;
      catRow.classList.add("is-open");
    } else {
      catRow.classList.remove("is-open");
      closeTimer = scope.later(() => {
        closeTimer = null;
        if (!open) {
          catRow.classList.remove("is-shown");
          computeActs();
        }
      }, CLOSE_MS);
      if (filter !== null) setFilter(null);
    }
    computeActs();
  };
  const showPeek = (k) => {
    if (!peek || shown !== "list" || switching) return;
    const p = byK.get(k);
    if (p.li.classList.contains("is-gone")) return;
    for (const q of projects) fillCopy(q, q.peekImg);
    const lr = listEl.getBoundingClientRect(), r = p.row.getBoundingClientRect(), sr = sec.getBoundingClientRect();
    const centre = r.top - lr.top + r.height / 2;
    const top = lhead.childElementCount ? lhead.offsetHeight : 0;
    const bottom = sr.bottom - lr.top - Math.max(16, 0.4 * parseFloat(getComputedStyle(sec).paddingBlockEnd || "0")) - peekH;
    const y = clamp(centre - peekH / 2, top, Math.max(top, bottom));
    const first = peekK < 0;
    peek.classList.remove("is-follow");
    if (first) peek.classList.add("no-move");
    peek.style.transform = `translateY(${y.toFixed(1)}px)`;
    for (const q of projects) q.peekImg.classList.toggle("is-on", q.k === k);
    peek.classList.add("is-on");
    if (first) {
      void peek.offsetWidth;
      peek.classList.remove("no-move");
    }
    peekK = k;
  };
  function hidePeek() {
    if (!peek) return;
    peek.classList.remove("is-on");
    peekK = -1;
  }
  const releasePeek = () => {
    hidePeek();
    queuePaint();
  };
  const kOf = (node) => Number(node?.closest?.(".item")?.dataset.k ?? -1);
  if (peek) {
    for (const p of projects) {
      scope.listen(p.row, "pointerenter", () => {
        hovering = true;
        lbody.classList.add("is-hover");
        showPeek(p.k);
      });
      scope.listen(p.row, "focus", () => {
        held = true;
        showPeek(p.k);
      });
    }
    scope.listen(lbody, "pointerleave", () => {
      hovering = false;
      lbody.classList.remove("is-hover");
      const k = kOf(host.shadowRoot.activeElement);
      if (k >= 0 && lbody.contains(host.shadowRoot.activeElement)) showPeek(k);
      else releasePeek();
    });
    scope.listen(lbody, "focusout", (event) => {
      if (lbody.contains(event.relatedTarget)) return;
      held = false;
      const hovered = lbody.querySelector(".row:hover");
      if (hovered) showPeek(kOf(hovered));
      else releasePeek();
    });
  }
  const setExpanded = (k, on) => {
    const p = byK.get(k);
    if (!p.panel) return;
    if (on) {
      expanded.add(k);
      fillCopy(p, p.panelImg);
    } else expanded.delete(k);
    p.row.setAttribute("aria-expanded", on ? "true" : "false");
    p.row.classList.toggle("is-on", on);
    p.panel.classList.toggle("is-open", on);
    if (on) p.panel.removeAttribute("aria-hidden");
    else p.panel.setAttribute("aria-hidden", "true");
    p.panel.inert = !on;
  };
  const collapseAll = () => {
    for (const k of [...expanded]) setExpanded(k, false);
  };
  if (narrow) for (const p of projects) scope.listen(p.row, "click", () => setExpanded(p.k, !expanded.has(p.k)));
  for (const { name, button } of options) scope.listen(button, "click", () => setView(name));
  scope.listen(group, "keydown", (event) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const jump = event.key === "Home" ? 0 : event.key === "End" ? options.length - 1 : null;
    if (!step && jump === null) return;
    event.preventDefault();
    const at = options.findIndex((o) => o.name === view);
    const next = options[jump ?? (at + step + options.length) % options.length];
    setView(next.name);
    next.button.focus();
  });
  if (ftoggle) scope.listen(ftoggle, "click", () => setOpen(!open));
  for (const { key, button } of catBtns) scope.listen(button, "click", () => setFilter(key === filter ? null : key));
  const sNow = () => (V - outer.getBoundingClientRect().top) / V;
  const actAt = (s) => s <= A.enter[1] + 1e-3 ? "enter" : s <= A.browse[1] + 1e-3 ? "browse" : "leave";
  let queued = false;
  const showAct = () => {
    const name = actAt(sNow());
    if (host.dataset.act !== name) host.dataset.act = name;
  };
  const tick = () => {
    queued = false;
    showAct();
    paint();
  };
  function queuePaint() {
    if (!queued && scope.alive) {
      queued = true;
      scope.frame(tick);
    }
  }
  scope.listen(window, "scroll", queuePaint, { passive: true });
  const canLayer = typeof CSS !== "undefined" && typeof CSS.supports === "function" && CSS.supports("scale", "1") && CSS.supports("translate", "1px 1px") && CSS.supports("clip-path", "inset(1% 1% 1% 1%)");
  let layerOn = false, hovering = false, held = false, curK = -1;
  const smooth = (v) => {
    const t = clamp(v, 0, 1);
    return t * t * (3 - 2 * t);
  };
  const last = /* @__PURE__ */ new WeakMap();
  const put = (el, prop, value) => {
    if (!el) return;
    let memo = last.get(el);
    if (!memo) {
      memo = {};
      last.set(el, memo);
    }
    if (memo[prop] === value) return;
    memo[prop] = value;
    el.style[prop] = value;
  };
  const focusOf = (img) => {
    const m = /^\s*(-?[\d.]+)%\s+(-?[\d.]+)%/.exec(img?.style.objectPosition || "");
    return m ? [clamp(Number(m[1]) / 100, 0, 1), clamp(Number(m[2]) / 100, 0, 1)] : [0.5, 0.5];
  };
  const setCur = (k) => {
    if (k === curK) return;
    if (curK >= 0) byK.get(curK)?.row?.classList.remove("is-cur");
    curK = k;
    if (k >= 0) byK.get(k)?.row?.classList.add("is-cur");
  };
  const clearLayer = () => {
    for (const el of [title, ftoggle, hline, lrule]) for (const prop of ["translate", "scale"]) put(el, prop, "");
    for (const p of projects) {
      if (p.img) {
        put(p.img, "clipPath", "");
        put(p.img, "scale", "");
        put(p.img, "translate", "");
      }
      put(p.crule, "scale", "");
      put(p.rl, "scale", "");
      for (const c of p.cells || []) put(c, "translate", "");
    }
    setCur(-1);
    if (peek && peek.classList.contains("is-follow")) hidePeek();
    peek?.classList.remove("is-follow");
  };
  function syncLayer() {
    const on = canLayer && !still && !lite;
    if (on === layerOn) {
      if (on) queuePaint();
      return;
    }
    layerOn = on;
    if (on) {
      for (const p of projects) if (p.img) {
        const [fx, fy] = focusOf(p.img);
        p.img.style.transformOrigin = `${(fx * 100).toFixed(1)}% ${(fy * 100).toFixed(1)}%`;
      }
      queuePaint();
    } else clearLayer();
  }
  scope.add(() => {
    for (const p of projects) if (p.img) {
      for (const prop of ["clipPath", "scale", "translate", "transformOrigin"]) p.img.style[prop] = "";
    }
  });
  function paint() {
    if (!layerOn) return;
    const Vh = viewH(), y = window.scrollY;
    const o = outer.getBoundingClientRect();
    if (o.bottom < -0.5 * Vh || o.top > 1.5 * Vh) return;
    const room = Math.max(0, document.documentElement.scrollHeight - Vh - y);
    const hr = head.getBoundingClientRect();
    const inGrid = shown === "grid";
    const items = inGrid ? shownKs().map((k) => byK.get(k)) : shownKs().map((k) => byK.get(k)).filter((p) => p.row);
    const boxes = items.map((p) => inGrid ? p.box.getBoundingClientRect() : p.row.getBoundingClientRect());
    const caps = inGrid ? items.map((p) => p.cap.getBoundingClientRect()) : null;
    const lr = !inGrid ? listEl.getBoundingClientRect() : null;
    const lh = !inGrid && lhead.childElementCount ? lhead.getBoundingClientRect() : null;
    const sr = !inGrid && peek ? sec.getBoundingClientRect() : null;
    const padEnd = sr ? parseFloat(getComputedStyle(sec).paddingBlockEnd || "0") : 0;
    const prog = (top, span, delay = 0) => {
      const p = (Vh - top) / span - delay, pMax = (Vh - (top - room)) / span - delay;
      return smooth(pMax < 1 && pMax > 0 ? p / pMax : p);
    };
    const h1 = prog(hr.top, 0.42 * Vh), h2 = prog(hr.top, 0.5 * Vh, 0.16);
    put(title, "translate", h1 > 0.999 ? "" : `0 ${((1 - h1) * 0.55 * hsPx).toFixed(1)}px`);
    put(ftoggle, "translate", h1 > 0.999 ? "" : `${((1 - h1) * 0.6 * hsPx).toFixed(1)}px 0`);
    put(hline, "scale", h2 > 0.999 ? "" : `${h2.toFixed(4)} 1`);
    if (inGrid) {
      items.forEach((p, i) => {
        const r = boxes[i], h = Math.max(1, r.height);
        const span = clamp(0.9 * h, 0.42 * Vh, 0.8 * Vh), delay = narrow ? 0 : (p.col || 0) * 0.07;
        let e = prog(r.top, span, delay), x = smooth((0.32 * Vh - r.bottom) / (0.32 * Vh));
        if (p.k === picked) {
          e = 1;
          x = 0;
        }
        const c = prog(caps[i].bottom, 0.42 * Vh, 0.1 + delay);
        put(p.crule, "scale", c > 0.999 ? "" : `${c.toFixed(4)} 1`);
        const img = p.img;
        if (!img) return;
        if (e > 0.999 && x < 1e-3) {
          put(img, "clipPath", "");
          put(img, "scale", "");
          put(img, "translate", "");
          return;
        }
        const k = 1 + 0.2 * (1 - e) + 0.07 * x;
        const ty = -0.075 * (1 - e) + 0.03 * x;
        const a = 0.12 * (1 - e) + 0.035 * x, b = 0.085 * (1 - e) + 0.025 * x;
        const [fx, fy] = focusOf(img);
        const top = fy + (a - ty - fy) / k, bottom = fy + (1 - a - ty - fy) / k;
        const left = fx + (b - fx) / k, right = fx + (1 - b - fx) / k;
        const pc = (v) => (Math.max(0, v) * 100).toFixed(2);
        put(img, "clipPath", `inset(${pc(top)}% ${pc(1 - right)}% ${pc(1 - bottom)}% ${pc(left)}%)`);
        put(img, "scale", k.toFixed(4));
        put(img, "translate", `0 ${(ty * h).toFixed(1)}px`);
      });
      setCur(-1);
      return;
    }
    if (lh) {
      const l = prog(lh.top, 0.36 * Vh, 0.02);
      put(lrule, "scale", l > 0.999 ? "" : `${l.toFixed(4)} 1`);
    }
    items.forEach((p, i) => {
      const r = boxes[i];
      const l = prog(r.top, 0.34 * Vh, 0.03);
      put(p.rl, "scale", l > 0.999 ? "" : `${l.toFixed(4)} 1`);
      p.cells.forEach((cell, j) => {
        const v = prog(r.top, 0.28 * Vh, 0.03 + 0.04 * j);
        put(cell, "translate", v > 0.999 ? "" : `${(-(1 - v) * (18 + 10 * j)).toFixed(1)}px 0`);
      });
    });
    if (!items.length) {
      setCur(-1);
      return;
    }
    const first = boxes[0].top, lastB = boxes[boxes.length - 1].bottom, L = 0.56 * Vh;
    const maxY = y + room;
    const sa = Math.max(0, y + first - L), sb = Math.min(maxY, y + lastB - L);
    const u = sb - sa > 1 ? (y - sa) / (sb - sa) : y >= sb ? 1 : 0;
    const pos = first + clamp(u, 0, 1) * (lastB - first);
    let cur = -1;
    if (u >= -0.04 && u <= 1.04) {
      const at = boxes.findIndex((b) => pos >= b.top && pos <= b.bottom);
      cur = items[at >= 0 ? at : u < 0.5 ? 0 : items.length - 1].k;
    }
    setCur(cur);
    if (!peek || hovering || held || switching) return;
    if (cur < 0) {
      if (peek.classList.contains("is-follow")) {
        peek.classList.remove("is-on");
        peekK = -1;
      }
      return;
    }
    if (!peek.classList.contains("is-follow")) {
      for (const q of projects) fillCopy(q, q.peekImg);
      peek.classList.add("is-follow");
    }
    const topLim = lh ? lh.height : 0;
    const bottomLim = sr.bottom - lr.top - Math.max(16, 0.4 * padEnd) - peekH;
    const yy = clamp(pos - lr.top - peekH / 2, topLim, Math.max(topLim, bottomLim));
    const tf = `translateY(${yy.toFixed(1)}px)`;
    if (peek.style.transform !== tf) peek.style.transform = tf;
    if (peekK !== cur) {
      for (const q of projects) q.peekImg.classList.toggle("is-on", q.k === cur);
      peekK = cur;
    }
    peek.classList.add("is-on");
  }
  const unpick = () => {
    const was = before;
    picked = -1;
    before = null;
    host.dataset.picked = "-1";
    if (!was) return;
    if (was.filter !== filter) setFilter(was.filter, { instant: true });
    if (was.view !== view) setView(was.view, { instant: true });
  };
  const pickWatch = new MutationObserver(() => {
    if (picked >= 0 && !byK.get(picked).card.querySelector("[data-media-path]")?.classList.contains("is-picked")) unpick();
  });
  for (const p of projects) {
    const box = p.card.querySelector("[data-media-path]");
    if (box) pickWatch.observe(box, { attributes: true, attributeFilter: ["class"] });
  }
  scope.observe(pickWatch);
  const pickNone = () => {
    picked = -1;
    before = null;
    host.dataset.picked = "-1";
    for (const node of root.querySelectorAll(".is-picked")) node.classList.remove("is-picked");
  };
  host.dataset.picked = "-1";
  setLite(false);
  applyGone();
  syncCats();
  syncOpen();
  catRow.classList.toggle("is-shown", open);
  catRow.classList.toggle("is-open", open);
  display(view);
  syncRadios();
  measure();
  showAct();
  syncLayer();
  const relayout = () => {
    const y = window.scrollY;
    measure();
    if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
    showAct();
  };
  let known = `${root.clientWidth}x${viewH()}`;
  const check = () => {
    const now = `${root.clientWidth}x${viewH()}`;
    if (now === known) return;
    known = now;
    if (root.clientWidth < NARROW !== narrow || !reduced && viewH() < SHORT !== still) {
      KEEP.set(host, { view, filter, open });
      scope.later(() => host.restart?.(), 0);
      return;
    }
    relayout();
  };
  const sizes = new ResizeObserver(check);
  sizes.observe(root);
  scope.observe(sizes);
  scope.listen(window, "resize", check);
  if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
    if (scope.alive) relayout();
  });
  const scrollFor = (s) => absTop(outer) - V + s * V;
  const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
  const locate = (id) => {
    check();
    const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
    if (!Array.isArray(A[name]) || at === void 0) return null;
    pickNone();
    collapseAll();
    setOpen(DEFAULT_OPEN, { instant: true });
    setFilter(null, { instant: true });
    setView(LOOK[id] || DEFAULT_VIEW, { instant: true });
    const span = A[name];
    return reach(scrollFor(span[0] + at * (span[1] - span[0])));
  };
  const bring = (node) => {
    const r = node.getBoundingClientRect(), y = r.top + window.scrollY;
    const room = viewH() - (still ? 0 : wrap.offsetHeight + 32);
    window.scrollTo({ top: reach(r.height < room ? y + r.height / 2 - room / 2 : y - 16), behavior: "instant" });
    showAct();
  };
  return {
    refresh() {
      known = `${root.clientWidth}x${viewH()}`;
      relayout();
    },
    reveal(path) {
      finishSwitch();
      const m = /^projects\.(\d+)\.(\w+)$/.exec(String(path));
      if (!m) {
        if (path === "labels.all") setOpen(true, { instant: true });
        if (path === "labels.cols") {
          setView("list", { instant: true });
          bring(listEl);
          return;
        }
        if (path === "labels.open") {
          setView("grid", { instant: true });
          const p = projects.find((q) => q.g.open && visible(q.k));
          if (p) {
            bring(p.gi);
            return;
          }
        }
        const to = path === "labels.grid" || path === "labels.list" ? A.browse[0] + ACT_FOCUS.browse * (A.browse[1] - A.browse[0]) : A.enter[0] + ACT_FOCUS.enter * (A.enter[1] - A.enter[0]);
        window.scrollTo({ top: reach(scrollFor(to)), behavior: "instant" });
        showAct();
        return;
      }
      const k = clamp(Number(m[1]), 0, COUNT - 1), field = m[2];
      if (!byK.has(k)) {
        window.scrollTo({ top: reach(scrollFor(A.browse[0])), behavior: "instant" });
        showAct();
        return;
      }
      if (field === "media") {
        if (picked < 0) before = { view, filter };
        picked = k;
        host.dataset.picked = String(k);
        setFilter(null, { instant: true });
        setView("grid", { instant: true });
        bring(byK.get(k).gi);
        return;
      }
      if (!visible(k)) setFilter(null, { instant: true });
      if (field === "use" || field === "place") setView("list", { instant: true });
      if (shown === "list") {
        if (narrow) setExpanded(k, true);
        bring(byK.get(k).li);
      } else bring(byK.get(k).gi);
    },
    locate,
    setQuality(quality) {
      if (quality === "static") {
        host.reduced = true;
        return;
      }
      if (host.reduced === true) {
        host.reduced = null;
        return;
      }
      setLite(quality === "simplified");
    }
  };
}
export {
  ACT_FOCUS,
  COUNT,
  PREVIEWS,
  css,
  openOf,
  setup,
  staggerOf,
  timeline,
  viewOf
};
