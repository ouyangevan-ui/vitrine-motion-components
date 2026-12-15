/*! unfolding-week-visit-rows · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var UnfoldingWeekVisitRows = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // components/unfolding-week-visit-rows/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/unfolding-week-visit-rows/src/runtime/scope.js
  function createScope() {
    const undo = /* @__PURE__ */ new Set();
    let alive = true;
    const add = (fn) => {
      if (!alive) {
        fn();
        return () => {
        };
      }
      undo.add(fn);
      return () => {
        if (undo.delete(fn)) fn();
      };
    };
    return {
      get alive() {
        return alive;
      },
      add,
      listen(target, type, handler, options) {
        target.addEventListener(type, handler, options);
        return add(() => target.removeEventListener(type, handler, options));
      },
      later(fn, ms) {
        let cancel = () => {
        };
        const id = setTimeout(() => {
          cancel();
          if (alive) fn();
        }, ms);
        const off = add(() => clearTimeout(id));
        cancel = off;
        return off;
      },
      frame(fn) {
        let cancel = () => {
        };
        const id = requestAnimationFrame((time) => {
          cancel();
          if (alive) fn(time);
        });
        const off = add(() => cancelAnimationFrame(id));
        cancel = off;
        return off;
      },
      loop(fn) {
        let id = 0, last = 0, running = true;
        const tick = (time) => {
          if (!running) return;
          const delta = last ? Math.min(time - last, 100) : 16;
          last = time;
          id = requestAnimationFrame(tick);
          fn(time, delta);
        };
        id = requestAnimationFrame(tick);
        return add(() => {
          running = false;
          cancelAnimationFrame(id);
        });
      },
      observe(observer) {
        return add(() => observer.disconnect());
      },
      animation(anim) {
        return add(() => anim.cancel());
      },
      dispose() {
        if (!alive) return;
        alive = false;
        const pending = [...undo].reverse();
        undo.clear();
        for (const fn of pending) {
          try {
            fn();
          } catch {
          }
        }
      }
    };
  }

  // components/unfolding-week-visit-rows/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/unfolding-week-visit-rows/src/runtime/media.js
  var percent = (entry, axis) => {
    const point = entry?.focalPoint;
    if (point && Number.isFinite(point[axis])) return Math.min(100, Math.max(0, point[axis] * 100));
    const raw = entry?.[axis === "x" ? "focalX" : "focalY"];
    return Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : 50;
  };
  var fitOf = (entry, slot) => {
    const wanted = entry?.fitMode;
    if (wanted === "contain" || wanted === "cover") return wanted;
    return slot?.fit === "contain" ? "contain" : "cover";
  };
  var assetRatioOf = (entry, slot) => {
    if (!slot?.resize || entry?.geometryMode !== "asset") return null;
    const width = Number(entry.assetWidth), height = Number(entry.assetHeight);
    return width > 0 && height > 0 ? [width, height] : null;
  };
  function buildSlot(scope, entry, path, { className = "", label = "", still = false, slot = null } = {}) {
    const box = document.createElement("div");
    box.className = className ? `slot ${className}` : "slot";
    box.dataset.mediaPath = path;
    box.dataset.slot = path;
    const ratio = assetRatioOf(entry, slot);
    if (ratio) {
      box.classList.add("follows-asset");
      box.style.setProperty("--asset-ratio", `${ratio[0]} / ${ratio[1]}`);
    }
    const video = entry?.type === "video";
    const node = document.createElement(video ? "video" : "img");
    let address = typeof entry?.src === "string" ? entry.src : "";
    if (typeof Blob === "function" && entry?.file instanceof Blob) {
      const local = URL.createObjectURL(entry.file);
      address = local;
      scope.add(() => URL.revokeObjectURL(local));
    }
    node.style.objectFit = fitOf(entry, slot);
    node.style.objectPosition = `${percent(entry, "x")}% ${percent(entry, "y")}%`;
    if (video) {
      node.muted = true;
      node.defaultMuted = true;
      node.loop = true;
      node.playsInline = true;
      node.preload = "auto";
      if (typeof entry?.alt === "string" && entry.alt) node.setAttribute("aria-label", entry.alt);
      if (address) node.src = address;
      if (!still && address) node.play()?.catch(() => {
      });
      scope.add(() => {
        node.pause();
        node.removeAttribute("src");
        node.load();
      });
    } else {
      node.alt = typeof entry?.alt === "string" ? entry.alt : "";
      node.decoding = "async";
      node.draggable = false;
      if (address) node.src = address;
      scope.add(() => node.removeAttribute("src"));
    }
    box.append(node);
    return box;
  }

  // components/unfolding-week-visit-rows/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/unfolding-week-visit-rows/src/runtime/form.js
  function demoForm(onSubmit = null) {
    return {
      attach(form, messages = {}) {
        const status = form.querySelector("[data-form-status]") || form.parentNode?.querySelector?.("[data-form-status]") || form.getRootNode().querySelector?.("[data-form-status]");
        const set = (state, text, detail = {}) => {
          form.dataset.formState = state;
          if (status && text !== void 0) status.textContent = text;
          form.dispatchEvent(new CustomEvent("vitrine-form", { detail: { state, ...detail } }));
        };
        const onSubmitEvent = async (event) => {
          event.preventDefault();
          if (form.dataset.formState === "sending") return;
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }
          set("sending", "");
          try {
            if (typeof onSubmit === "function") await onSubmit(new FormData(form));
            else await new Promise((resolve) => setTimeout(resolve, 1100));
            set("sent", messages.sent || "Thanks, sent.");
          } catch {
            set("failed", messages.failed || "Something went wrong. Please try again.");
          }
        };
        const onInput = () => {
          if (["sent", "failed"].includes(form.dataset.formState)) set("idle", "");
        };
        form.addEventListener("submit", onSubmitEvent);
        form.addEventListener("input", onInput);
        form.addEventListener("change", onInput);
        form.dataset.formState = "idle";
        return () => {
          form.removeEventListener("submit", onSubmitEvent);
          form.removeEventListener("input", onInput);
          form.removeEventListener("change", onInput);
          delete form.dataset.formState;
        };
      }
    };
  }

  // components/unfolding-week-visit-rows/src/runtime/element.js
  var copy = (value) => structuredClone(value);
  var isPlain = (value) => value !== null && typeof value === "object" && !Array.isArray(value) && !(typeof Blob === "function" && value instanceof Blob);
  var readPath = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  function fillFrom(base, given) {
    if (given === void 0 || given === null) return copy(base);
    if (Array.isArray(base)) {
      if (!Array.isArray(given)) return copy(base);
      if (!base.length) return copy(given);
      return given.map((item, index) => fillFrom(base[Math.min(index, base.length - 1)], item));
    }
    if (isPlain(base)) {
      if (!isPlain(given)) return copy(base);
      const merged = {};
      for (const key of Object.keys(base)) merged[key] = fillFrom(base[key], given[key]);
      for (const key of Object.keys(given)) if (!(key in base)) merged[key] = copy(given[key]);
      return merged;
    }
    if (typeof base === "string") return typeof given === "string" ? given : String(given);
    if (typeof base === "number") {
      const number = Number(given);
      return Number.isFinite(number) ? number : base;
    }
    if (typeof base === "boolean") return Boolean(given);
    return copy(given);
  }
  var kebab = (name) => name.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
  var SHELL_CSS = `
:host{display:block;position:relative;inline-size:100%;
  font-family:var(--font-family,system-ui,-apple-system,"Segoe UI",sans-serif);
  color:var(--ink,#16181c);line-height:1.4;-webkit-text-size-adjust:100%;text-size-adjust:100%}
:host([hidden]){display:none}
.root,.root *,.root *::before,.root *::after{box-sizing:border-box}
.root{position:relative;inline-size:100%}
.slot{position:relative;overflow:hidden}
.slot>img,.slot>video{display:block;inline-size:100%;block-size:100%}
.slot.follows-asset{aspect-ratio:var(--asset-ratio)}
.root :focus-visible{outline:2px solid currentColor;outline-offset:3px}
.sr-only{position:absolute;inline-size:1px;block-size:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
  function defineElement(spec) {
    const { tag, defaults: defaults2, fields = [], slots = [], links = [], motions = [], css: css2 = "", setup: setup2 } = spec;
    const ranges = { ...spec.ranges || {} };
    for (const item of motions) if (item.type === "range" && item.path?.startsWith("motion.")) ranges[item.path.slice(7)] = [item.min, item.max];
    function normalise(given) {
      const config = fillFrom(defaults2, given);
      for (const field of fields) {
        const holderPath = field.path.split(".");
        const last = holderPath.pop();
        const holder = holderPath.length ? readPath(config, holderPath.join(".")) : config;
        if (!holder || typeof holder[last] !== "string") continue;
        const letters = Array.from(holder[last]);
        if (letters.length > field.maxLength) holder[last] = letters.slice(0, field.maxLength).join("");
      }
      if (isPlain(config.motion)) {
        for (const [name, [low, high]] of Object.entries(ranges)) {
          if (typeof config.motion[name] === "number") config.motion[name] = Math.min(high, Math.max(low, config.motion[name]));
        }
      }
      return config;
    }
    class Part extends HTMLElement {
      #config = null;
      #forced = null;
      #scope = null;
      #api = null;
      formApi = null;
      constructor() {
        super();
        this.attachShadow({ mode: "open" });
      }
      set config(value) {
        this.#config = normalise(value);
        if (this.isConnected) this.restart();
      }
      get config() {
        return copy(this.#config);
      }
      set reduced(value) {
        const next = value === null || value === void 0 ? null : Boolean(value);
        if (next === this.#forced) return;
        this.#forced = next;
        if (this.#scope) this.restart();
      }
      get reduced() {
        return this.#forced;
      }
      connectedCallback() {
        if (!this.#config) this.#config = normalise(void 0);
        this.start();
      }
      disconnectedCallback() {
        this.stop();
      }
      start() {
        if (this.#scope || !this.#config) return;
        const scope = this.#scope = createScope();
        const config = this.#config;
        const reduced = isReduced(this.#forced);
        const sheet = document.createElement("style");
        sheet.textContent = SHELL_CSS + css2;
        const root = document.createElement("div");
        root.className = "root";
        this.shadowRoot.replaceChildren(sheet, root);
        this.toggleAttribute("data-reduced", reduced);
        const painted = [];
        if (isPlain(config.style)) {
          for (const [name, value] of Object.entries(config.style)) {
            if (typeof value !== "string" && typeof value !== "number") continue;
            const variable = "--" + kebab(name);
            this.style.setProperty(variable, String(value));
            painted.push(variable);
          }
        }
        scope.add(() => {
          for (const variable of painted) this.style.removeProperty(variable);
        });
        const make = (name, className, text2) => {
          const node = document.createElement(name);
          if (className) node.className = className;
          if (text2 !== void 0) node.textContent = text2;
          return node;
        };
        const mark = (node, path) => {
          node.dataset.field = path;
          return node;
        };
        const text = (name, className, path) => mark(make(name, className, String(readPath(config, path) ?? "")), path);
        const href = (path) => {
          const field = links.find((item) => item.path === path);
          return safeHref(readPath(config, path), field?.maxLength ?? 2048);
        };
        this.#api = setup2({
          host: this,
          root,
          config,
          scope,
          reduced,
          motion: isPlain(config.motion) ? config.motion : {},
          make,
          text,
          mark,
          href,
          form: this.formApi || demoForm(),
          editing: false,
          replayOnReturn: () => () => {
          },
          ratio: (path) => {
            const pair = assetRatioOf(readPath(config, path), slots.find((item) => item.path === path));
            return pair ? pair[0] / pair[1] : null;
          },
          slot: (path, options = {}) => {
            const declared = slots.find((item) => item.path === path) || null;
            return buildSlot(scope, readPath(config, path), path, { still: reduced, slot: declared, ...options });
          }
        }) || {};
        if (this.#forced === null) watchReduced(scope, () => this.restart());
      }
      stop() {
        if (!this.#scope) return;
        this.#scope.dispose();
        this.#scope = null;
        this.#api = null;
        this.shadowRoot.replaceChildren();
      }
      restart() {
        this.stop();
        if (this.isConnected) this.start();
      }
      refresh() {
        this.#api?.refresh?.();
      }
    }
    if (!customElements.get(tag)) customElements.define(tag, Part);
    function mount2(container, { config, reducedMotion = null, onSubmit = null } = {}) {
      let content = normalise(config);
      let forced = reducedMotion;
      const build = () => {
        const element = document.createElement(tag);
        element.formApi = demoForm(onSubmit);
        element.reduced = forced;
        element.config = content;
        return element;
      };
      let current = build();
      container.append(current);
      return {
        get element() {
          return current;
        },
        getConfig() {
          return copy(content);
        },
        update(next) {
          content = normalise(next);
          const element = build();
          current.replaceWith(element);
          current = element;
          return this;
        },
        refresh() {
          current?.refresh();
        },
        setReducedMotion(value) {
          forced = value ?? null;
          current.reduced = forced;
        },
        destroy() {
          current?.remove();
          current = null;
        }
      };
    }
    return { tagName: tag, defaults: copy(defaults2), mount: mount2 };
  }

  // components/unfolding-week-visit-rows/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/unfolding-week-visit-rows/src/effect.js
  var DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var pageLang = () => {
    const l = typeof document !== "undefined" && document.documentElement.lang || "en";
    try {
      return Intl.getCanonicalLocales(l)[0] || "en";
    } catch {
      return "en";
    }
  };
  var isEn = (lang) => /^en(-|$)/i.test(lang);
  var dayName = (d, lang = pageLang()) => isEn(lang) ? DAY_NAMES[d] : new Intl.DateTimeFormat(lang, { weekday: "short" }).format(new Date(2e3, 0, 3 + d));
  var MAX_ITEMS = 6;
  var MAX_SVC = 3;
  var SPANS = [["head", 0, 0.3], ["ledger", 0.3, 1.05], ["foot", 1.05, 1.25]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { rows: ["ledger", 0.45], week: ["ledger", 0.55], "closed-day": ["ledger", 0.55] };
  var PREVIEW_STATE = { rows: { day: 2, open: false }, week: { day: 2, open: true }, "closed-day": { day: 0, open: true } };
  var WIPE_MS = 420;
  var WIPE_STEP = 80;
  var ROW_STEP = 110;
  var LINE_MS = 560;
  var NIB_FADE = 160;
  var LAB_MS = 240;
  var VAL_LAG = 60;
  var LEDGER_AFTER_HEAD = 160;
  var TICK_MS = 160;
  var TICK_STEP = 25;
  var OPEN_MS = 360;
  var TROW_MS = 300;
  var TROW_STEP = 35;
  var DAYC_MS = 240;
  var BADGE_MS = 200;
  var CLOSE_MS = 240;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var DAY_TICK = 5 * 60 * 1e3;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var DEF = {
    paper: "#23211f",
    ink: "#f1ebe0",
    muted: "#b4ab9c",
    line: "#4a4540",
    line2: "#6c655c",
    accent: "#d9a35b",
    tint: "#3a3127",
    base: "#faf8f4",
    text: "#1a1c21",
    subtle: "#5d616b",
    rule: "#dcd8d0",
    highlight: "#a4572a"
  };
  var rgbOf = (value) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const hex = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  var luminance = (rgb) => {
    const [r, g, b] = rgb.map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  var contrast = (a, b) => {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  var mixRgb = (a, b, p) => a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
  var hexOf = (rgb) => "#" + rgb.map((v) => clamp(v, 0, 255).toString(16).padStart(2, "0")).join("");
  var WHITE = [255, 255, 255];
  var BLACK = [0, 0, 0];
  var away = (bg) => contrast(WHITE, bg) >= contrast(BLACK, bg) ? WHITE : BLACK;
  var best = (bg, list) => list.reduce((a, b) => contrast(b, bg) > contrast(a, bg) ? b : a);
  var lift = (colour, bg, min) => {
    if (contrast(colour, bg) >= min) return colour;
    const end = away(bg);
    if (contrast(end, bg) < min) return end;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (contrast(mixRgb(end, colour, mid), bg) >= min) hi = mid;
      else lo = mid;
    }
    return mixRgb(end, colour, hi);
  };
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, l2, ac, tn;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      ac = lift(get("highlight"), pg, 3);
      const dark = luminance(pg) < 0.18;
      tn = mixRgb(ac, pg, dark ? 0.2 : 0.14);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.4) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.16);
      l2 = mixRgb(tx, pg, 0.32);
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
      ac = lift(get("accent"), pg, 3);
      const tint = get("tint");
      tn = within(tint, pg, 1.04, 1.8) && sameSide(tint, pg, tx) ? tint : mixRgb(ac, pg, luminance(pg) < 0.18 ? 0.2 : 0.14);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line"), line2 = get("line2");
      ln = within(line, pg, 1.08, 2.4) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.16);
      l2 = within(line2, pg, 1.4, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.32);
    }
    for (let p = 0.9; contrast(tx, tn) < 7 && p > 0; p -= 0.1) tn = mixRgb(tn, pg, p);
    if (contrast(tx, tn) < 7) tn = pg;
    tx = lift(lift(tx, pg, 7), tn, 7);
    mu = lift(mu, pg, 4.5);
    ac = lift(ac, pg, 3);
    let ea = lift(ac, pg, 4.5);
    if (contrast(ea, pg) < 4.5) ea = tx;
    const bf = lift(best(tx, [pg, tn]), tx, 4.5);
    return {
      pg: hexOf(pg),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      l2: hexOf(l2),
      ac: hexOf(ac),
      ea: hexOf(ea),
      tn: hexOf(tn),
      bf: hexOf(bf),
      dark: luminance(pg) < 0.18
    };
  }
  var toMin = (raw) => {
    const m = /^(\d{1,2})(?:[:.h](\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?$/i.exec(String(raw).trim());
    if (!m) return null;
    let h = Number(m[1]);
    const mi = m[2] ? Number(m[2]) : 0;
    if (mi > 59) return null;
    if (m[3]) {
      if (h < 1 || h > 12) return null;
      h = h % 12 + (m[3][0].toLowerCase() === "p" ? 12 : 0);
    }
    if (h > 24 || h === 24 && mi) return null;
    return h * 60 + mi;
  };
  function parseCell(raw) {
    const text = String(raw ?? "").trim();
    if (!text || /^(closed?|off|-|–|—)$/i.test(text)) return { kind: "closed", segs: [], raw: text };
    const segs = [];
    for (const part of text.split(/\s*[,;·|&]\s*|\s+and\s+/i).filter(Boolean)) {
      const m = /^(.+?)\s*(?:-|–|—|to)\s*(.+)$/i.exec(part);
      if (!m) return { kind: "text", segs: [], raw: text };
      const s = toMin(m[1]);
      let e = toMin(m[2]);
      if (s === null || e === null || s >= 1440) return { kind: "text", segs: [], raw: text };
      if (e <= s) e += 1440;
      segs.push([s, e]);
    }
    if (!segs.length) return { kind: "text", segs: [], raw: text };
    return { kind: "open", segs, raw: text };
  }
  var pad = (n) => String(n).padStart(2, "0");
  var wrapMin = (m) => (m % 1440 + 1440) % 1440;
  var apOf = (m) => wrapMin(m) < 720 ? "am" : "pm";
  var hm12 = (m) => {
    const v = wrapMin(m), h = Math.floor(v / 60) % 12 || 12, mi = v % 60;
    return mi ? `${h}:${pad(mi)}` : String(h);
  };
  var hm24 = (m, end = false) => {
    if (end && m === 1440) return "24:00";
    const v = wrapMin(m);
    return `${Math.floor(v / 60)}:${pad(v % 60)}`;
  };
  var intlTime = (m, lang) => {
    const v = wrapMin(m), mi = v % 60;
    const twelve = new Intl.DateTimeFormat(lang, { hour: "numeric" }).resolvedOptions().hour12 === true;
    return new Intl.DateTimeFormat(lang, { hour: "numeric", ...mi ? { minute: "2-digit" } : {}, ...twelve ? { hour12: true } : {} }).format(new Date(2e3, 0, 1, Math.floor(v / 60), mi));
  };
  var rangeParts = ([s, e], clock, lang = pageLang()) => {
    if (clock === "24h") return [hm24(s), hm24(e, true)];
    if (!isEn(lang)) return [intlTime(s, lang), intlTime(e, lang)];
    return apOf(s) === apOf(e) && e - s < 720 ? [hm12(s), `${hm12(e)} ${apOf(e)}`] : [`${hm12(s)} ${apOf(s)}`, `${hm12(e)} ${apOf(e)}`];
  };
  var fmtCell = (cell, clock) => cell.segs.map((seg) => rangeParts(seg, clock).join(" – ")).join(", ");
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;overflow-x:clip;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(80px,10cqi,140px) * var(--k-d)) clamp(20px,6cqi,96px);
  --vfs:calc(clamp(28px,3.4cqi,54px) * var(--k-sc));
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.chapter.narrow{padding-inline:20px;--vfs:calc(clamp(24px,7cqi,30px) * var(--k-sc))}
.wrap{position:relative;max-inline-size:1240px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--tint);border-bottom-color:var(--base)}
.sr-only{position:absolute;inline-size:1px;block-size:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.meas{position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;white-space:pre;font:400 var(--vfs)/1 ${DISPLAY};letter-spacing:-.01em}
.g{display:grid;grid-template-columns:22% minmax(0,1fr);column-gap:0}
.lr .g{grid-template-columns:22% minmax(0,1fr) minmax(0,16%)}
.narrow .g{grid-template-columns:minmax(0,1fr)}

.head{align-items:baseline;margin-bottom:calc(56px * var(--k-d))}
.eyebrow{grid-column:1;grid-row:1;margin:0;padding-right:16px;font:500 12px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.heading{grid-column:2;grid-row:1;margin:0;min-inline-size:0;font:400 calc(clamp(44px,5.6cqi,88px) * var(--hf,1))/1 ${DISPLAY};letter-spacing:-.015em;color:var(--k-tx);overflow-wrap:anywhere}
.heading.one{white-space:nowrap}
.intro{grid-column:2;grid-row:2;margin:20px 0 0;max-inline-size:46ch;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.lr .eyebrow{grid-column:3;text-align:end;padding:0 0 0 16px}
.narrow .eyebrow,.narrow .heading,.narrow .intro{grid-column:1;grid-row:auto}
.narrow .eyebrow{margin-bottom:14px;padding:0}
.narrow .heading{font-size:clamp(34px,9cqi,40px);line-height:1.05}
.narrow .intro{margin-top:16px;font-size:16px}

.ledger{position:relative;margin:0;padding:0;border:0 solid var(--text);border-left-color:var(--subtle);border-right-color:var(--rule);border-bottom-color:var(--highlight)}
.row{position:relative;margin:0;padding:calc(28px * var(--k-d)) 0}
.rule{position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%;pointer-events:none}
.rule.end{top:auto;bottom:0}
.hl{position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-ac);transform:scaleX(0);transform-origin:0 50%;pointer-events:none;
  transition:transform .24s cubic-bezier(.4,0,.6,1)}
.nib{position:absolute;left:0;top:-.5px;inline-size:6px;block-size:2px;background:var(--k-ac);visibility:hidden;pointer-events:none}
.lab{grid-column:1;grid-row:1;margin:0;padding:calc(var(--vfs) * .34) 16px 0 0;min-inline-size:0;font:500 11px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;
  color:var(--k-mu);overflow-wrap:anywhere;transition:color .2s}
.lr .lab{grid-column:3;text-align:end;padding-inline:16px 0}
.val{grid-column:2;grid-row:1;margin:0;min-inline-size:0}
.narrow .row{padding:calc(22px * var(--k-d)) 0}
.narrow .lab,.narrow .val{grid-column:1;grid-row:auto}
.narrow .lab{padding:0 0 6px}
.vb{display:block;font:400 calc(var(--vfs) * var(--fit,1))/1.12 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere}
.narrow .vb{line-height:1.18}
.v{color:inherit;text-decoration:none}
.vt{white-space:pre-line}
.arw{display:inline-block;position:relative;inline-size:.6em;block-size:.62em;vertical-align:baseline;overflow:hidden;margin-left:.06em}
.ai{position:absolute;left:.04em;bottom:-.02em;font:400 .5em/1 ${BODY};color:var(--k-ac);transform:translateX(-110%)}
.sub{margin:8px 0 0;font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.row.on .hl{transform:scaleX(1);transition:transform .38s cubic-bezier(.2,.7,.2,1)}
.row.on .lab{color:var(--k-tx)}
.row.on .ai{transform:none;transition:transform .22s cubic-bezier(.2,.7,.2,1)}
.row .ai.out{transform:translateX(110%);transition:transform .22s cubic-bezier(.4,0,.6,1)}

.hrow{cursor:pointer}
.hl1{display:flex;align-items:flex-start;justify-content:space-between;gap:24px}
.hl1>.vb{flex:1 1 auto;min-inline-size:0}

.tg{flex:none;display:inline-flex;align-items:center;gap:12px;margin:calc(var(--vfs) * .56 - 13px) 0 -1px;padding:3px 0;appearance:none;background:none;border:0;
  font:500 14px/1.4 ${BODY};color:var(--k-tx);cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:2px}
.ticks{display:inline-flex;align-items:flex-end;gap:4px;block-size:18px}
.tk{display:block;inline-size:3px;block-size:14px;background:var(--k-l2);transform-origin:50% 100%}
.tk.off{block-size:5px}
.tk.now{block-size:18px;background:var(--k-ac)}
.open .tk{transform:scaleY(var(--dot))}
.tw{display:inline-grid;overflow:hidden;padding-bottom:4px;margin-bottom:-4px}
.tw>span{grid-area:1/1;white-space:nowrap;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:var(--k-tx);
  transition:transform .18s cubic-bezier(.2,.7,.2,1),text-decoration-color .2s}
.tw>.tc{transform:translateY(calc(100% + 6px))}
.open .tw>.to{transform:translateY(calc(-100% - 6px))}
.open .tw>.tc{transform:none}
.row.on .tw>span{text-decoration-color:var(--k-ac)}
.narrow .hrow .lab{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:10px}
.narrow .tg{margin:-1px 0;font-size:13px;letter-spacing:0;text-transform:none}
.today{margin:10px 0 0;display:flex;flex-wrap:wrap;align-items:baseline;column-gap:12px;row-gap:2px}
.tt{font:500 11px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea)}
.th{font:500 16px/1.4 ${BODY};color:var(--k-tx);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.th.shut{color:var(--k-mu)}
.wk{block-size:0;overflow:hidden;cursor:auto}
.open .wk{block-size:auto}
.wki{padding-top:24px}
.tb{display:block;max-inline-size:760px;margin:0;border-collapse:collapse}
.tb thead,.tb tbody{display:block}
.tb tr{position:relative;display:grid;grid-template-columns:var(--dcol,112px) repeat(var(--n,2),minmax(0,1fr));align-items:center;min-block-size:calc(48px * var(--k-d))}
.tb th,.tb td{display:block;margin:0;padding:6px 12px 6px 0;text-align:start;font-weight:inherit;min-inline-size:0}
.tb .hd{min-block-size:0}
.tb .hd th{padding:0 12px 10px 0;font:500 11px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.rl{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%;pointer-events:none}
.rk{position:absolute;left:0;top:20%;block-size:60%;inline-size:3px;background:var(--k-l2);transform-origin:50% 100%;pointer-events:none}
.rk.off{display:none}
tr.now .rk{background:var(--k-ac)}
.dn{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:6px;padding-left:17px!important;font:500 16px/1.2 ${BODY};color:var(--k-mu)}
tr.now .dn{color:var(--k-tx)}
.bdg{display:inline-block;font:500 10px/1.2 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea)}
.tb td{font:400 16px/1.35 ${BODY};color:var(--k-tx);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.n3 .tb td{font-size:15px}
.tb td.no{color:var(--k-mu)}
.tb td.all{grid-column:2/-1;color:var(--k-mu)}
.ts{white-space:nowrap}
.narrow .tb td{font-size:15px}
.narrow .tb tr{--dcol:64px}
.nb .tb tr{grid-template-columns:minmax(0,1fr);padding:10px 0 12px}
.nb .tb .dn{padding-bottom:4px}
.nb .tb td{display:flex;gap:10px;padding:2px 0 2px 17px}
.nb .tb td.all{grid-column:auto}
.sn{flex:none;inline-size:64px;font:500 14px/1.35 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.hnote{margin:14px 0 0;max-inline-size:62ch;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}

.foot{margin-top:calc(40px * var(--k-d));align-items:start}
.fnote{grid-column:1;grid-row:1;margin:0;padding-right:16px;font:400 13px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.lr .fnote{grid-column:3;text-align:end;padding:0 0 0 16px}
.btns{grid-column:2;grid-row:1;display:flex;flex-wrap:wrap;gap:12px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:52px;max-inline-size:100%;padding:8px 26px;box-sizing:border-box;
  border-radius:var(--k-r);font:500 15px/1.25 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.b1{background:var(--k-tx);color:var(--k-bf)}
a.b1:hover{background:var(--k-tn);color:var(--k-tx);box-shadow:inset 0 0 0 1px var(--k-tx)}
.b2{color:var(--k-tx);box-shadow:inset 0 0 0 1px var(--k-tx)}
a.b2:hover{background:var(--k-tn)}
.ar{flex:none;transition:transform .2s}
a.btn:hover .ar{transform:translateX(3px)}
.narrow .btns{grid-column:1;flex-direction:column;gap:10px}
.narrow .btn{inline-size:100%}
.narrow .fnote{grid-column:1;grid-row:2;margin-top:16px;padding:0}
.chapter a:focus-visible,.chapter button:focus-visible{outline:2px solid var(--k-ac);outline-offset:4px}

.pending .wp{clip-path:inset(-.3em 100% -.3em -.2em)}
.pending .rule{transform:scaleX(0)}
.still *,.still *::before,.still *::after{transition:none!important}
.still .tw{overflow:visible}
.still .tw>span{transform:none!important}
`;
  var filled = (value) => String(value ?? "").trim().length > 0;
  var KINDS = ["map", "phone", "email", "link", "text"];
  var HOURS_AT = { first: 0, second: 1, third: 2, last: Infinity };
  var uid = 0;
  var played = /* @__PURE__ */ new WeakMap();
  function kindOf(item, k) {
    const given = String(item?.kind ?? "").trim().toLowerCase();
    if (KINDS.includes(given)) return given;
    const value = String(item?.value ?? "").trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "email";
    const digits = value.replace(/\D/g, "");
    if (digits.length >= 7 && digits.length >= value.replace(/[\s()+.-]/g, "").length * 0.8) return "phone";
    if (k === 0) return "map";
    if (filled(item?.link)) return "link";
    return "text";
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 2, 0, 24);
    const vscale = clamp(Number(motion.scale) || 1, 0.8, 1.2);
    const hostW = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = hostW < 720;
    const labelRight = motion.labelSide === "right" && !narrow;
    const clock = motion.clock === "24h" ? "24h" : "12h";
    const order = motion.weekStart === "sun" ? [6, 0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6];
    const hoursOn = motion.hours !== false;
    const todayCfg = DAYS.includes(motion.today) ? DAYS.indexOf(motion.today) : null;
    const items = (Array.isArray(config.items) ? config.items : []).slice(0, MAX_ITEMS);
    const svcs = (Array.isArray(config.services) ? config.services : []).slice(0, MAX_SVC);
    const nSvc = Math.max(1, svcs.length);
    const blocks3 = narrow && svcs.length >= 3;
    const holder = host.parentNode;
    const seen = holder && played.get(holder) || {};
    if (holder) played.set(holder, seen);
    const id = `uw${++uid}`;
    let override = null;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("lr", labelRight);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("n3", svcs.length >= 3);
    chapter.classList.toggle("nb", blocks3);
    const vars = {
      "--k-pg": plan.pg,
      "--k-tx": plan.tx,
      "--k-mu": plan.mu,
      "--k-ln": plan.ln,
      "--k-l2": plan.l2,
      "--k-ac": plan.ac,
      "--k-ea": plan.ea,
      "--k-tn": plan.tn,
      "--k-bf": plan.bf,
      "--k-d": String(density),
      "--k-r": `${radius}px`,
      "--k-sc": String(vscale)
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const head = make("header", "head g");
    head.dataset.actBlock = "head";
    const headWipes = [];
    if (filled(config.eyebrow)) {
      const e = ctx.text("p", "eyebrow wp", "eyebrow");
      head.append(e);
      headWipes.push(e);
    }
    const heading = ctx.text("h2", "heading wp", "heading");
    heading.id = `${id}-h`;
    head.append(heading);
    headWipes.push(heading);
    if (filled(config.intro)) {
      const p = ctx.text("p", "intro wp", "intro");
      head.append(p);
      headWipes.push(p);
    }
    wrap.append(head);
    const ledger = make("dl", "ledger");
    ledger.dataset.actBlock = "ledger";
    const meas = make("span", "meas");
    meas.setAttribute("aria-hidden", "true");
    const rows = [];
    const addRow = (cls) => {
      const el = make("div", `row g ${cls || ""}`.trim());
      const rule = make("span", "rule");
      rule.setAttribute("aria-hidden", "true");
      const hl = make("span", "hl");
      hl.setAttribute("aria-hidden", "true");
      const nib = make("span", "nib");
      nib.setAttribute("aria-hidden", "true");
      el.append(rule, hl, nib);
      ledger.append(el);
      const R = { el, rule, nib };
      rows.push(R);
      return R;
    };
    const breakable = (node, text, soft) => {
      if (!soft) {
        node.textContent = text;
        return node;
      }
      for (const part of text.split(/(?<=[@/])|(?=\.)/)) {
        if (node.lastChild) node.append(make("wbr"));
        node.append(document.createTextNode(part));
      }
      return node;
    };
    items.forEach((item, k) => {
      const at = `items.${k}`;
      const kind = kindOf(item, k);
      const R = addRow();
      const dt = make("dt", "lab wp");
      dt.append(ctx.text("span", "lt", `${at}.label`));
      const dd = make("dd", "val wp");
      const vb = make("div", "vb");
      const value = String(item?.value ?? "");
      let href = filled(item?.link) ? ctx.href(`${at}.link`) : "";
      if (!href && kind === "phone") {
        const digits = value.replace(/[^\d+]/g, "");
        if (digits.replace(/\D/g, "").length >= 3) href = `tel:${digits}`;
      }
      if (!href && kind === "email") {
        const mail = value.trim();
        if (/^[^\s<>"'@]+@[^\s<>"'@]+\.[^\s<>"'@]+$/.test(mail)) href = `mailto:${mail}`;
      }
      if (kind === "text") href = "";
      const a = make(href ? "a" : "span", "v");
      if (href) {
        a.setAttribute("href", href);
        if (/^https?:/i.test(href)) {
          a.target = "_blank";
          a.rel = "noopener";
        }
      }
      const vt = ctx.mark(breakable(make("span", "vt"), value, /[@/.]/.test(value) && !/\n/.test(value)), `${at}.value`);
      a.append(vt);
      if (href) {
        const arw = make("span", "arw");
        arw.setAttribute("aria-hidden", "true");
        arw.append(make("span", "ai", kind === "phone" || kind === "email" ? "→" : "↗"));
        a.append(arw);
        R.ai = arw.firstChild;
      }
      vb.append(a);
      dd.append(vb);
      if (filled(item?.sub)) dd.append(ctx.text("p", "sub", `${at}.sub`));
      R.el.append(dt, dd);
      Object.assign(R, { lab: dt, val: dd, vb, text: value, avail: () => dd.clientWidth - (href ? 0.66 : 0) * (parseFloat(getComputedStyle(vb).fontSize) || 40) });
    });
    let H = null;
    const markedNames = /* @__PURE__ */ new Set();
    if (hoursOn) {
      const cells = svcs.map((s) => DAYS.map((d) => parseCell(s?.hours?.[d])));
      const dayOpen = (d) => cells.some((c) => c[d].kind !== "closed");
      const R = { el: make("div", "row g hrow"), rule: make("span", "rule"), nib: make("span", "nib") };
      const hl = make("span", "hl");
      for (const el of [R.rule, hl, R.nib]) el.setAttribute("aria-hidden", "true");
      R.el.append(R.rule, hl, R.nib);
      R.hours = true;
      const dt = make("dt", "lab wp");
      dt.append(ctx.text("span", "lt", "labels.hours"));
      const dd = make("dd", "val wp");
      const hl1 = make("div", "hl1");
      const vb = make("div", "vb");
      vb.append(ctx.text("span", "vt", "hoursSummary"));
      hl1.append(vb);
      const tg = make("button", "tg");
      tg.type = "button";
      tg.setAttribute("aria-expanded", "false");
      tg.setAttribute("aria-controls", `${id}-wk`);
      {
        const say = [config.toggleOpen, config.toggleClose, config.labels?.hours, config.hoursSummary].map((t) => String(t ?? "").trim()).find(Boolean);
        if (say) tg.setAttribute("aria-label", say);
      }
      const ticks = make("span", "ticks");
      ticks.setAttribute("aria-hidden", "true");
      const tickEls = order.map((d) => {
        const t = make("span", "tk");
        t.dataset.d = String(d);
        ticks.append(t);
        return t;
      });
      const tw = make("span", "tw");
      const toEl = ctx.text("span", "to", "toggleOpen"), tcEl = ctx.text("span", "tc", "toggleClose");
      tw.append(toEl, tcEl);
      tg.append(ticks, tw);
      if (narrow) dt.append(tg);
      else hl1.append(tg);
      dd.append(hl1);
      const today = make("p", "today");
      const tt = ctx.text("span", "tt", "todayText");
      const th = make("span", "th");
      today.append(tt, th);
      dd.append(today);
      const wk = make("div", "wk");
      wk.id = `${id}-wk`;
      const wki = make("div", "wki");
      const table = make("table", "tb");
      table.setAttribute("role", "table");
      table.style.setProperty("--n", String(nSvc));
      const cap = make("caption", "sr-only", String(config.labels?.hours ?? ""));
      table.append(cap);
      const showHead = !(svcs.length === 1 && !filled(svcs[0]?.name));
      const thead = make("thead");
      thead.setAttribute("role", "rowgroup");
      const htr = make("tr", blocks3 ? "hd sr-only" : "hd");
      htr.setAttribute("role", "row");
      const hth0 = make("td");
      hth0.setAttribute("role", "cell");
      htr.append(hth0);
      const headCells = svcs.map((s, k) => {
        const c = make("th");
        c.setAttribute("scope", "col");
        c.setAttribute("role", "columnheader");
        const span = blocks3 ? make("span", "", String(s?.name ?? "")) : ctx.text("span", "c", `services.${k}.name`);
        c.append(span);
        htr.append(c);
        return c;
      });
      const hrl = make("span", "rl");
      hrl.setAttribute("aria-hidden", "true");
      htr.append(hrl);
      if (showHead) {
        thead.append(htr);
        table.append(thead);
      }
      const tbody = make("tbody");
      tbody.setAttribute("role", "rowgroup");
      let closedMarked = false;
      const trows = order.map((d, i) => {
        const tr = make("tr");
        tr.setAttribute("role", "row");
        const rk = make("span", dayOpen(d) ? "rk" : "rk off");
        rk.setAttribute("aria-hidden", "true");
        const rl = make("span", "rl");
        rl.setAttribute("aria-hidden", "true");
        const dn = make("th", "dn");
        dn.setAttribute("scope", "row");
        dn.setAttribute("role", "rowheader");
        dn.append(make("span", "dnt", dayName(d)));
        tr.append(dn);
        if (!dayOpen(d)) {
          const td = make("td", "all");
          td.setAttribute("role", "cell");
          const span = make("span", "c", String(config.closedText ?? ""));
          if (!closedMarked) {
            ctx.mark(span, "closedText");
            closedMarked = true;
          } else {
            span.dataset.fieldCopy = "closedText";
          }
          td.append(span);
          tr.append(td);
        } else {
          cells.forEach((c, k) => {
            const cell = c[d];
            const td = make("td", cell.kind === "closed" ? "no" : "");
            td.setAttribute("role", "cell");
            if (blocks3) {
              const sn = make("span", "sn", String(svcs[k]?.name ?? ""));
              if (!markedNames.has(k)) {
                ctx.mark(sn, `services.${k}.name`);
                markedNames.add(k);
              } else {
                sn.dataset.fieldCopy = `services.${k}.name`;
                sn.setAttribute("aria-hidden", "true");
              }
              td.append(sn);
            }
            const span = ctx.mark(make("span", "c"), `services.${k}.hours.${DAYS[d]}`);
            if (cell.kind === "open") {
              cell.segs.forEach((seg, j) => {
                if (j) span.append(document.createTextNode(", "));
                const [a, b] = rangeParts(seg, clock);
                span.append(make("span", "ts", a), document.createTextNode(" – "), make("span", "ts", b));
              });
            } else span.textContent = cell.kind === "closed" ? "—" : cell.raw;
            td.append(span);
            tr.append(td);
          });
        }
        tr.append(rk, rl);
        tbody.append(tr);
        return { tr, d, rk, rl, dn };
      });
      table.append(tbody);
      wki.append(table);
      if (filled(config.hoursNote)) wki.append(ctx.text("p", "hnote", "hoursNote"));
      wk.append(wki);
      dd.append(wk);
      const badge = make("span", "bdg", String(config.todayText ?? ""));
      badge.dataset.fieldCopy = "todayText";
      badge.setAttribute("aria-hidden", "true");
      R.el.append(dt, dd);
      Object.assign(R, {
        lab: dt,
        val: dd,
        vb,
        text: String(config.hoursSummary ?? ""),
        avail: () => narrow ? dd.clientWidth : hl1.clientWidth - tg.offsetWidth - 24
      });
      H = { R, cells, dayOpen, tg, tickEls, tw, toEl, tcEl, wk, wki, table, htr: showHead ? htr : null, hrl, trows, badge, tt, th, open: false, day: -1 };
      const at = Math.min(HOURS_AT[motion.hoursAt] ?? 1, rows.length);
      const ref = rows[at]?.el || null;
      ledger.insertBefore(R.el, ref);
      rows.splice(at, 0, R);
    }
    const endRule = make("span", "rule end");
    endRule.setAttribute("aria-hidden", "true");
    if (rows.length) rows[rows.length - 1].el.append(endRule);
    wrap.append(ledger, meas);
    const foot = make("div", "foot g");
    foot.dataset.actBlock = "foot";
    if (filled(config.footNote)) foot.append(ctx.text("p", "fnote", "footNote"));
    const btns = make("div", "btns wp");
    for (const [key, cls] of [["cta1", "b1"], ["cta2", "b2"]]) {
      if (!filled(config[key]?.text)) continue;
      const href = ctx.href(`${key}.link`);
      const b = make(href ? "a" : "span", `btn ${cls}`);
      if (href) {
        b.setAttribute("href", href);
        if (/^https?:/i.test(href)) {
          b.target = "_blank";
          b.rel = "noopener";
        }
      }
      b.append(ctx.text("span", "bt", `${key}.text`));
      const ar = make("span", "ar", "→");
      ar.setAttribute("aria-hidden", "true");
      b.append(ar);
      btns.append(b);
    }
    if (btns.childElementCount) foot.append(btns);
    wrap.append(foot);
    const tpl = make("span", "tpl");
    tpl.setAttribute("aria-hidden", "true");
    const paths = [
      "eyebrow",
      "heading",
      "intro",
      "labels.hours",
      "hoursSummary",
      "todayText",
      "closedText",
      "toggleOpen",
      "toggleClose",
      "hoursNote",
      "footNote",
      "cta1.text",
      "cta2.text",
      ...items.flatMap((_, k) => ["label", "value", "sub", "kind"].map((p) => `items.${k}.${p}`)),
      ...svcs.flatMap((_, k) => [`services.${k}.name`, ...DAYS.map((d) => `services.${k}.hours.${d}`)])
    ];
    for (const path of paths) if (!chapter.querySelector(`[data-field="${path}"]`)) tpl.append(ctx.text("span", "", path));
    chapter.append(tpl);
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0;
    const startLoop = () => {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        lastFrame = performance.now();
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    };
    scope.add(() => {
      for (const anim of [...running]) anim.cancel();
      running.clear();
    });
    const animate = (el, frames, duration, delay = 0, { easing = EASE, fill = "backwards", done } = {}) => {
      if (!el) return null;
      const anim = el.animate(frames, { duration, delay, easing, fill });
      running.add(anim);
      startLoop();
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        running.delete(anim);
        done?.(anim);
      };
      anim.onfinish = end;
      anim.oncancel = end;
      return anim;
    };
    function finishAll() {
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
    }
    const CLIP0 = "inset(-.3em 100% -.3em -.2em)", CLIP1 = "inset(-.3em -.2em -.3em -.2em)";
    const wipe = (el, ms, delay, easing = EASE) => animate(el, [{ clipPath: CLIP0 }, { clipPath: CLIP1 }], ms, delay, { easing });
    function playHead(t0) {
      headWipes.forEach((el, i) => wipe(el, WIPE_MS, t0 + i * WIPE_STEP));
    }
    function playLedger(t0) {
      rows.forEach((R, i) => {
        const base = t0 + i * ROW_STEP;
        const W = R.el.clientWidth || 1;
        animate(R.rule, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], LINE_MS, base);
        if (R === rows[rows.length - 1]) animate(endRule, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], LINE_MS, base + 80);
        if (lite) return;
        const end = LINE_MS / (LINE_MS + NIB_FADE);
        animate(R.nib, [
          { transform: "translateX(0)", backgroundColor: plan.ac, visibility: "visible", offset: 0, easing: EASE },
          { transform: `translateX(${Math.max(0, W - 6)}px)`, backgroundColor: plan.ac, visibility: "visible", offset: end },
          { transform: `translateX(${Math.max(0, W - 6)}px)`, backgroundColor: plan.ln, visibility: "visible", offset: 1 }
        ], LINE_MS + NIB_FADE, base, { easing: "linear", fill: "none" });
        const rowBox = R.el.getBoundingClientRect();
        const valBox = R.val.getBoundingClientRect();
        wipe(R.lab, LAB_MS, base + (narrow ? 0 : Math.round(LINE_MS * 0.1)));
        const a = clamp((valBox.left - rowBox.left) / W, 0, 0.99), b = clamp((valBox.right - rowBox.left) / W, a + 0.01, 1);
        animate(R.val, [{ clipPath: CLIP0, offset: 0 }, { clipPath: CLIP0, offset: a }, { clipPath: CLIP1, offset: b }, { clipPath: CLIP1, offset: 1 }], LINE_MS, base + VAL_LAG);
      });
    }
    function playFoot(t0) {
      if (!lite && btns.isConnected) wipe(btns, WIPE_MS, t0);
    }
    const entries = [
      { key: "head", el: head, play: playHead },
      { key: "ledger", el: ledger, play: playLedger },
      { key: "foot", el: foot, play: playFoot }
    ].map((e) => ({ ...e, state: "done" }));
    function playEntry(entry, instant, t0 = 0) {
      entry.state = "done";
      seen[entry.key] = true;
      entry.el.classList.remove("pending");
      if (instant || still) return;
      entry.play(t0);
    }
    function playBatch(list, instant) {
      let t = 0;
      for (const entry of list) {
        playEntry(entry, instant, t);
        if (entry.key === "head") t += LEDGER_AFTER_HEAD;
        else if (entry.key === "ledger") t += Math.max(0, rows.length - 1) * ROW_STEP + 200;
      }
    }
    function prime() {
      if (still) return;
      const vh = window.innerHeight, now = [];
      for (const entry of entries) {
        if (seen[entry.key]) continue;
        const r = entry.el.getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          entry.el.classList.add("pending");
        } else if (r.bottom > 0) now.push(entry);
        else seen[entry.key] = true;
      }
      playBatch(now, false);
    }
    function triggers(instant) {
      const vh = window.innerHeight, now = [];
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.bottom <= 0) playEntry(entry, true);
        else if (vh - r.top >= Math.min(0.15 * vh, 0.5 * r.height)) now.push(entry);
      }
      playBatch(now, instant);
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") playEntry(entry, true);
      finishAll();
    }
    const liveDay = () => ((/* @__PURE__ */ new Date()).getDay() + 6) % 7;
    function setToday() {
      if (!H) return;
      const day = override ?? todayCfg ?? liveDay();
      if (day === H.day) return;
      H.day = day;
      H.tickEls.forEach((t) => {
        const d = Number(t.dataset.d);
        t.classList.toggle("now", d === day);
        t.classList.toggle("off", d !== day && !H.dayOpen(d));
        const h = d === day ? 18 : H.dayOpen(d) ? 14 : 5;
        t.style.setProperty("--dot", String(3 / h));
      });
      for (const T of H.trows) {
        const on = T.d === day;
        T.tr.classList.toggle("now", on);
        if (on) {
          T.tr.setAttribute("aria-current", "date");
          T.dn.append(H.badge);
        } else T.tr.removeAttribute("aria-current");
      }
      const open = H.cells.map((c) => c[day]).filter((c) => c.kind !== "closed");
      const text = open.length ? open.map((c) => c.kind === "open" ? fmtCell(c, clock) : c.raw).join(" · ") : String(config.closedText ?? "");
      H.th.textContent = text;
      H.th.classList.toggle("shut", !open.length);
    }
    function setOpen(next, { instant = false } = {}) {
      if (!H) return;
      if (H.open === next && !instant) return;
      H.open = next;
      H.R.el.classList.toggle("open", next);
      H.tg.setAttribute("aria-expanded", String(next));
      H.wk.inert = !next;
      if (next) H.wk.setAttribute("aria-hidden", "false");
      else H.wk.setAttribute("aria-hidden", "true");
      if (still) {
        H.tw.append(next ? H.tcEl : H.toEl);
        tpl.append(next ? H.toEl : H.tcEl);
      }
      for (const anim of [...running]) {
        const el = anim.effect?.target;
        if (el && (H.wk.contains(el) || H.tg.contains(el))) {
          try {
            anim.finish();
          } catch {
            anim.cancel();
          }
        }
      }
      if (instant || still) return;
      const ticksInOrder = H.tickEls.filter((t) => !t.classList.contains("now"));
      const nowTick = H.tickEls.find((t) => t.classList.contains("now"));
      if (next) {
        const full = H.wki.offsetHeight;
        animate(H.wk, [{ blockSize: "0px" }, { blockSize: `${full}px` }], OPEN_MS, 0);
        ticksInOrder.forEach((t, i) => animate(t, [{ transform: "scaleY(1)" }, { transform: `scaleY(${t.style.getPropertyValue("--dot")})` }], TICK_MS, i * TICK_STEP));
        if (nowTick) animate(nowTick, [{ transform: "scaleY(1)" }, { transform: `scaleY(${nowTick.style.getPropertyValue("--dot")})` }], TICK_MS, ticksInOrder.length * TICK_STEP);
        const t0 = 60;
        if (H.htr) {
          wipe(H.htr, TROW_MS, t0);
          animate(H.hrl, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], TROW_MS, t0);
        }
        let last = t0;
        H.trows.forEach((T2, j) => {
          const at = t0 + (j + 1) * TROW_STEP;
          last = at;
          wipe(T2.tr, TROW_MS, at, "cubic-bezier(.3,.6,.2,1)");
          animate(T2.rl, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], TROW_MS, at);
          if (T2.d !== H.day) animate(T2.rk, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], 240, at + 80);
        });
        const T = H.trows.find((x) => x.d === H.day);
        if (T) {
          const beat = last + TROW_MS - 40;
          const h = T.rk.offsetHeight || 28;
          animate(T.rk, [{ transform: "scaleY(0)" }, { transform: `scaleY(${(h + 2) / h})`, offset: 0.7 }, { transform: "scaleY(1)" }], 320, beat, { easing: "cubic-bezier(.3,.7,.3,1)" });
          animate(T.dn, [{ color: plan.mu }, { color: plan.tx }], DAYC_MS, beat, { easing: "ease-out" });
          animate(H.badge, [{ clipPath: "inset(-2px 100% -2px 0)" }, { clipPath: "inset(-2px -2px -2px 0)" }], BADGE_MS, beat + 60);
        }
      } else {
        const full = H.wk.offsetHeight || H.wki.offsetHeight;
        animate(H.wk, [{ blockSize: `${full}px` }, { blockSize: "0px" }], CLOSE_MS, 0, { easing: "cubic-bezier(.4,0,.2,1)" });
        H.tickEls.forEach((t, i) => animate(t, [{ transform: `scaleY(${t.style.getPropertyValue("--dot")})` }, { transform: "scaleY(1)" }], 140, i * 14));
      }
    }
    if (H) {
      scope.listen(H.R.el, "click", (e) => {
        if (e.target.closest?.("a") || H.wk.contains(e.target)) return;
        setOpen(!H.open);
        if (e.target !== H.tg && !H.tg.contains(e.target)) H.tg.focus({ preventScroll: true });
      });
    }
    const setOn = (R, on) => {
      if (R.el.classList.contains("on") === on) return;
      R.el.classList.toggle("on", on);
      if (!R.ai) return;
      if (on) R.ai.classList.remove("out");
      else if (!still) {
        R.ai.classList.add("out");
        scope.later(() => {
          if (!R.el.classList.contains("on")) {
            R.ai.style.transition = "none";
            R.ai.classList.remove("out");
            void R.ai.offsetWidth;
            R.ai.style.transition = "";
          }
        }, 260);
      }
    };
    for (const R of rows) {
      scope.listen(R.el, "pointerenter", (e) => {
        if (e.pointerType === "mouse") setOn(R, true);
      });
      scope.listen(R.el, "pointerleave", (e) => {
        if (e.pointerType === "mouse" && !R.el.contains(R.el.getRootNode().activeElement)) setOn(R, false);
      });
      scope.listen(R.el, "focusin", (e) => {
        try {
          if (e.target.matches(":focus-visible")) setOn(R, true);
        } catch {
          setOn(R, true);
        }
      });
      scope.listen(R.el, "focusout", () => {
        if (!R.el.matches(":hover")) setOn(R, false);
      });
    }
    let lastW = -1;
    function layout() {
      lastW = chapter.clientWidth;
      if (!narrow) {
        heading.style.setProperty("--hf", "1");
        heading.classList.add("one");
        const over = heading.scrollWidth / Math.max(1, heading.clientWidth);
        if (over > 1.001) {
          const f = 1 / over;
          if (f >= 0.7) heading.style.setProperty("--hf", String(Math.floor(f * 1e3) / 1e3));
          else {
            heading.style.setProperty("--hf", "0.7");
            heading.classList.remove("one");
          }
        }
      }
      for (const R of rows) {
        R.el.style.setProperty("--fit", "1");
        const tokens = String(R.text || "").split(/\s+/).filter(Boolean);
        let longest = 0;
        for (const token of tokens) {
          meas.textContent = token;
          longest = Math.max(longest, meas.getBoundingClientRect().width);
        }
        const avail = R.avail();
        const f = longest > avail && avail > 0 ? clamp(avail / longest, 0.7, 1) : 1;
        if (f < 1) R.el.style.setProperty("--fit", String(Math.floor(f * 1e3) / 1e3));
      }
      meas.textContent = "";
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    if (!still) {
      scope.listen(window, "scroll", () => {
        const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
        prevY = eventY = y;
        lastEventAt = performance.now();
        if (jump) {
          triggers(true);
          finishAll();
        } else triggers(false);
      }, { passive: true });
      const poll = () => {
        const now = performance.now(), y = window.scrollY;
        if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
          prevY = eventY = y;
          triggers(true);
          finishAll();
        } else if (busy() && now - lastFrame > STALL) finishAll();
        scope.later(poll, POLL);
      };
      scope.later(poll, POLL);
    }
    const schedule = () => scope.later(() => {
      if (document.visibilityState !== "hidden") setToday();
      schedule();
    }, DAY_TICK);
    schedule();
    scope.listen(document, "visibilitychange", () => {
      if (document.visibilityState === "visible") setToday();
    });
    const relayout = () => {
      const y = window.scrollY;
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
    };
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    const modeChanged = () => widthNow() < 720 !== narrow;
    scope.listen(window, "resize", () => {
      if (modeChanged()) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth === lastW) return;
        if (modeChanged()) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        relayout();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    const defaultOpen = () => still || motion.hoursOpen === true;
    setToday();
    setOpen(defaultOpen(), { instant: true });
    layout();
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(head) - 0.22 * vh;
      else if (key === "foot") y = docTop(foot) + foot.offsetHeight / 2 - 0.55 * vh;
      else if (PREVIEW_POINTS[key] && H) y = docTop(H.R.el) - 0.14 * vh;
      else y = docTop(ledger) - 0.16 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      settleAll();
      const st = PREVIEW_STATE[key];
      override = st ? st.day : null;
      H && (H.day = -1);
      setToday();
      setOpen(st ? st.open || still : defaultOpen(), { instant: true });
      for (const R of rows) setOn(R, false);
      const y = posFor(key);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      settleAll();
      override = null;
      if (H) H.day = -1;
      setToday();
      const vh = window.innerHeight;
      let y;
      const m = /^items\.(\d+)/.exec(key);
      const itemRow = m ? rows.filter((R) => !R.hours)[Number(m[1])] : null;
      if (itemRow) {
        setOpen(defaultOpen(), { instant: true });
        y = docTop(itemRow.el) + itemRow.el.offsetHeight / 2 - 0.5 * vh;
      } else if (H && /^(services|hoursNote|hoursSummary|closedText|todayText|toggle|labels\.hours)/.test(key)) {
        setOpen(/^(hoursSummary|labels\.hours|toggleOpen)$/.test(key) ? defaultOpen() : true, { instant: true });
        y = docTop(H.R.el) + Math.min(H.R.el.offsetHeight, vh) / 2 - 0.5 * vh;
      } else if (/^(cta|footNote)/.test(key)) {
        setOpen(defaultOpen(), { instant: true });
        y = posFor("foot");
      } else {
        setOpen(defaultOpen(), { instant: true });
        y = posFor("head");
      }
      y = Math.min(maxScroll(), Math.max(0, y));
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      return true;
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/unfolding-week-visit-rows/src/index.js
  var defaults = {
    "eyebrow": "Visit",
    "heading": "Find the table",
    "intro": "A neighborhood kitchen on Marlow Street. Walk-ins welcome at the bar; the dining room is by reservation.",
    "labels": {
      "hours": "Hours"
    },
    "hoursSummary": "Lunch & dinner, Tuesday to Sunday",
    "todayText": "Today",
    "closedText": "Closed",
    "toggleOpen": "See the week",
    "toggleClose": "Hide the week",
    "hoursNote": "The kitchen closes thirty minutes before the doors. Holiday hours are posted a week ahead.",
    "footNote": "Step-free entrance on Marlow Street.",
    "cta1": {
      "text": "Book a table",
      "link": "#"
    },
    "cta2": {
      "text": "Get directions",
      "link": "#"
    },
    "items": [
      {
        "label": "Address",
        "value": "212 Marlow Street\nFennick Yard, Seattle, WA 98121",
        "sub": "Two blocks from Fennick Station",
        "kind": "map",
        "link": "#"
      },
      {
        "label": "Phone",
        "value": "(206) 555-0193",
        "sub": "",
        "kind": "phone",
        "link": ""
      },
      {
        "label": "Email",
        "value": "tables@marlowstreetkitchen.example",
        "sub": "",
        "kind": "email",
        "link": ""
      },
      {
        "label": "Private dining",
        "value": "The back room seats eighteen",
        "sub": "Write to events@marlowstreetkitchen.example",
        "kind": "link",
        "link": "#"
      }
    ],
    "services": [
      {
        "name": "Lunch",
        "hours": {
          "mon": "closed",
          "tue": "11:30-14:30",
          "wed": "11:30-14:30",
          "thu": "11:30-14:30",
          "fri": "11:30-14:30",
          "sat": "11:00-15:00",
          "sun": "11:00-15:00"
        }
      },
      {
        "name": "Dinner",
        "hours": {
          "mon": "closed",
          "tue": "17:30-22:00",
          "wed": "17:30-22:00",
          "thu": "17:30-22:00",
          "fri": "17:30-23:00",
          "sat": "17:30-23:00",
          "sun": "17:00-21:00"
        }
      }
    ],
    "style": {
      "paper": "#23211f",
      "ink": "#f1ebe0",
      "muted": "#b4ab9c",
      "line": "#4a4540",
      "line2": "#6c655c",
      "accent": "#d9a35b",
      "tint": "#3a3127",
      "base": "#faf8f4",
      "text": "#1a1c21",
      "subtle": "#5d616b",
      "rule": "#dcd8d0",
      "highlight": "#a4572a"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 2,
      "labelSide": "left",
      "hours": true,
      "hoursAt": "second",
      "hoursOpen": false,
      "clock": "12h",
      "weekStart": "mon",
      "today": "auto",
      "scale": 1
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-unfolding-week-visit-rows",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 40, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "labels.hours", "maxLength": 16 }, { "path": "hoursSummary", "maxLength": 48, "required": true }, { "path": "todayText", "maxLength": 10 }, { "path": "closedText", "maxLength": 16 }, { "path": "toggleOpen", "maxLength": 20 }, { "path": "toggleClose", "maxLength": 20 }, { "path": "hoursNote", "maxLength": 160 }, { "path": "footNote", "maxLength": 140 }, { "path": "cta1.text", "maxLength": 24 }, { "path": "cta2.text", "maxLength": 24 }, { "path": "items.0.label", "maxLength": 16, "required": true }, { "path": "items.0.value", "maxLength": 120, "required": true }, { "path": "items.0.sub", "maxLength": 80 }, { "path": "items.0.kind", "maxLength": 8 }, { "path": "items.1.label", "maxLength": 16, "required": true }, { "path": "items.1.value", "maxLength": 120, "required": true }, { "path": "items.1.sub", "maxLength": 80 }, { "path": "items.1.kind", "maxLength": 8 }, { "path": "items.2.label", "maxLength": 16, "required": true }, { "path": "items.2.value", "maxLength": 120, "required": true }, { "path": "items.2.sub", "maxLength": 80 }, { "path": "items.2.kind", "maxLength": 8 }, { "path": "items.3.label", "maxLength": 16, "required": true }, { "path": "items.3.value", "maxLength": 120, "required": true }, { "path": "items.3.sub", "maxLength": 80 }, { "path": "items.3.kind", "maxLength": 8 }, { "path": "services.0.name", "maxLength": 14 }, { "path": "services.0.hours.mon", "maxLength": 24 }, { "path": "services.0.hours.tue", "maxLength": 24 }, { "path": "services.0.hours.wed", "maxLength": 24 }, { "path": "services.0.hours.thu", "maxLength": 24 }, { "path": "services.0.hours.fri", "maxLength": 24 }, { "path": "services.0.hours.sat", "maxLength": 24 }, { "path": "services.0.hours.sun", "maxLength": 24 }, { "path": "services.1.name", "maxLength": 14 }, { "path": "services.1.hours.mon", "maxLength": 24 }, { "path": "services.1.hours.tue", "maxLength": 24 }, { "path": "services.1.hours.wed", "maxLength": 24 }, { "path": "services.1.hours.thu", "maxLength": 24 }, { "path": "services.1.hours.fri", "maxLength": 24 }, { "path": "services.1.hours.sat", "maxLength": 24 }, { "path": "services.1.hours.sun", "maxLength": 24 }],
    links: [{ "path": "items.0.link", "maxLength": 600 }, { "path": "items.1.link", "maxLength": 600 }, { "path": "items.2.link", "maxLength": 600 }, { "path": "items.3.link", "maxLength": 600 }, { "path": "cta1.link", "maxLength": 600 }, { "path": "cta2.link", "maxLength": 600 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }, { "path": "motion.scale", "type": "range", "min": 0.8, "max": 1.2 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
