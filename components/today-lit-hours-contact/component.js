/*! today-lit-hours-contact · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TodayLitHoursContact = (() => {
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

  // components/today-lit-hours-contact/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/today-lit-hours-contact/src/runtime/scope.js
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

  // components/today-lit-hours-contact/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/today-lit-hours-contact/src/runtime/media.js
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

  // components/today-lit-hours-contact/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/today-lit-hours-contact/src/runtime/form.js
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

  // components/today-lit-hours-contact/src/runtime/element.js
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

  // components/today-lit-hours-contact/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/today-lit-hours-contact/src/effect.js
  var MAX_LOCS = 3;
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
  var SPANS = [["head", 0, 0.75], ["info", 0.75, 1.35], ["hours", 1.35, 2.15]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { card: ["hours", 0.5], closed: ["hours", 0.5], "map-open": ["hours", 0.6] };
  var PREVIEW_TIME = { card: [2, 750], closed: [0, 750], "map-open": [2, 750] };
  var RISE_MS = 360;
  var RISE_STEP = 70;
  var RULE_MS = 420;
  var RULE_STEP = 60;
  var MAP_MS = 560;
  var ROW_STEP = 40;
  var SEG_MS = 360;
  var LIT_AT = 640;
  var LIT_MS = 560;
  var DAYC_MS = 240;
  var BADGE_MS = 280;
  var BADGE_LAG = 200;
  var SEGC_MS = 300;
  var NEEDLE_MS = 260;
  var NEEDLE_LAG = 120;
  var PULSE_MS = 1100;
  var PULSE_LAG = 420;
  var OUT_MS = 180;
  var IN_MS = 240;
  var IN_STEP = 30;
  var IN_AT = 110;
  var HEIGHT_MS = 240;
  var SLIDE_MS = 400;
  var OPEN_MS = 420;
  var CLOSE_MS = 320;
  var SCRIM_MS = 240;
  var AUTO_CLOSE = 120;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var TICK = 6e4;
  var RISE_EASE = "cubic-bezier(.2,.7,.2,1)";
  var LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var DEF = {
    paper: "#f5efe3",
    ink: "#1e3328",
    muted: "#56635b",
    line: "#d8cfbd",
    line2: "#b3a993",
    accent: "#a83d26",
    surface: "#ece4d4",
    tint: "#ecdacc",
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
  var lift2 = (colour, a, b, min) => lift(lift(colour, a, min), b, min);
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, l2, ac, tn, sf;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      ac = lift(get("highlight"), pg, 3);
      const dark = luminance(pg) < 0.18;
      tn = mixRgb(ac, pg, dark ? 0.18 : 0.12);
      for (let p = dark ? 0.16 : 0.1; contrast(tx, tn) < 7 && p > 0.03; p -= 0.02) tn = mixRgb(ac, pg, p);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && contrast(subtle, tn) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.4) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
      l2 = mixRgb(tx, pg, 0.28);
      const surface = get("surface");
      sf = within(surface, pg, 1.02, 1.45) ? surface : mixRgb(tx, pg, 0.05);
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
      ac = lift(get("accent"), pg, 3);
      const tint = get("tint");
      tn = within(tint, pg, 1.04, 1.6) && sameSide(tint, pg, tx) ? tint : mixRgb(ac, pg, 0.12);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && contrast(muted, tn) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line"), line2 = get("line2"), surface = get("surface");
      ln = within(line, pg, 1.08, 2.2) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
      l2 = within(line2, pg, 1.5, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.28);
      sf = within(surface, pg, 1.02, 1.45) && sameSide(surface, pg, tx) ? surface : mixRgb(tx, pg, 0.05);
    }
    if (contrast(tn, pg) < 1.04) tn = mixRgb(tx, pg, 0.08);
    tx = lift2(tx, pg, tn, 7);
    mu = lift2(mu, pg, tn, 4.5);
    ac = lift2(ac, pg, tn, 3);
    let ea = lift(ac, pg, 4.5);
    if (contrast(ea, pg) < 4.5) ea = tx;
    const oa = lift(best(ac, [pg, tx]), ac, 4.5);
    const bb = tx, bf = lift(best(bb, [pg, tn]), bb, 4.5);
    const sg = mixRgb(tx, pg, 0.55), sh = mixRgb(tx, pg, 0.78), ah = mixRgb(tx, ac, 0.28);
    const s2 = mixRgb(tx, sf, 0.06);
    const darkFirst = luminance(tx) < luminance(pg);
    const sc = darkFirst ? tx : mixRgb(BLACK, pg, 0.45);
    return {
      pg: hexOf(pg),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      l2: hexOf(l2),
      ac: hexOf(ac),
      ea: hexOf(ea),
      oa: hexOf(oa),
      tn: hexOf(tn),
      sf: hexOf(sf),
      s2: hexOf(s2),
      bb: hexOf(bb),
      bf: hexOf(bf),
      sg: hexOf(sg),
      sh: hexOf(sh),
      ah: hexOf(ah),
      sc: hexOf(sc),
      lt: hexOf(darkFirst ? pg : tx),
      dk: hexOf(darkFirst ? tx : pg)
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
  function parseDay(raw) {
    const text = String(raw ?? "").trim();
    if (!text || /^(closed?|off|-|–|—)$/i.test(text)) return { kind: "closed", segs: [] };
    const segs = [];
    for (const part of text.split(/\s*[,;·|&]\s*|\s+and\s+/i).filter(Boolean)) {
      const m = /^(.+?)\s*(?:-|–|—|to)\s*(.+)$/i.exec(part);
      if (!m) return { kind: "text", segs: [] };
      const s = toMin(m[1]);
      let e = toMin(m[2]);
      if (s === null || e === null || s >= 1440) return { kind: "text", segs: [] };
      if (e <= s) e += 1440;
      segs.push([s, e]);
    }
    if (!segs.length) return { kind: "text", segs: [] };
    segs.sort((a, b) => a[0] - b[0]);
    return { kind: "open", segs };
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
  var fmtTime = (m, clock, lang = pageLang()) => clock === "24h" ? hm24(m, true) : !isEn(lang) ? intlTime(m, lang) : `${hm12(m)} ${apOf(m)}`;
  var fmtRange = ([s, e], clock, lang = pageLang()) => {
    if (clock === "24h") return `${hm24(s)} – ${hm24(e, true)}`;
    if (!isEn(lang)) return `${intlTime(s, lang)} – ${intlTime(e, lang)}`;
    return apOf(s) === apOf(e) && e - s < 720 ? `${hm12(s)} – ${hm12(e)} ${apOf(e)}` : `${hm12(s)} ${apOf(s)} – ${hm12(e)} ${apOf(e)}`;
  };
  function statusOf(days, d, m) {
    if (!days[d] || days[d].kind === "text") return null;
    const prev = days[(d + 6) % 7];
    if (prev.kind === "open") {
      for (const [, e] of prev.segs) if (e > 1440 && m + 1440 < e) return { key: "open", time: e - 1440 };
    }
    if (days[d].kind === "open") {
      for (const [s, e] of days[d].segs) if (m >= s && m < e) return { key: "open", time: e };
      for (const [s] of days[d].segs) if (s > m) return { key: "later", time: s };
    }
    for (let i = 1; i <= 7; i++) {
      const dd = (d + i) % 7;
      if (days[dd].kind === "open") return { key: "next", day: dd, time: days[dd].segs[0][0] };
    }
    return null;
  }
  function nowIn(tz) {
    const date = /* @__PURE__ */ new Date();
    const zone = String(tz ?? "").trim();
    if (zone) {
      try {
        const parts = new Intl.DateTimeFormat("en-US", { timeZone: zone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
        const get = (type) => parts.find((p) => p.type === type)?.value || "";
        const day = DAYS.indexOf(get("weekday").toLowerCase().slice(0, 3));
        const min = Number(get("hour")) % 24 * 60 + Number(get("minute"));
        if (day >= 0 && Number.isFinite(min)) return { day, min };
      } catch {
      }
    }
    return { day: (date.getDay() + 6) % 7, min: date.getHours() * 60 + date.getMinutes() };
  }
  var parseHM = (raw) => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(String(raw ?? "").trim());
    if (!m || +m[1] > 23 || +m[2] > 59) return null;
    return +m[1] * 60 + +m[2];
  };
  var seedOf = (s) => {
    let h = 2166136261;
    for (const c of String(s || "map")) {
      h ^= c.codePointAt(0);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  };
  var rng = (a) => () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  var f1 = (n) => Math.round(n * 10) / 10;
  function mapSvg(name) {
    const r = rng(seedOf(name));
    const W = 160, H = 100, out = [];
    out.push(`<rect class="bg" x="-20" y="-20" width="${W + 40}" height="${H + 40}"/>`);
    const top = r() < 0.5, a = 8 + r() * 16, b = 14 + r() * 22, w1 = 9 + r() * 5;
    const y = (v) => f1(top ? v : H - v);
    out.push(`<path class="water" d="M-10 ${y(a)} C${f1(40 + r() * 20)} ${y(a + 18)} ${f1(90 + r() * 20)} ${y(b - 14)} ${W + 10} ${y(b)} L${W + 10} ${y(b + w1)} C${f1(100)} ${y(b - 14 + w1)} ${f1(50)} ${y(a + 18 + w1)} -10 ${y(a + w1)} Z"/>`);
    const px = r() < 0.5 ? 10 + r() * 14 : 112 + r() * 14, py = top ? 58 + r() * 14 : 14 + r() * 12;
    out.push(`<rect class="park" x="${f1(px)}" y="${f1(py)}" width="${f1(26 + r() * 10)}" height="${f1(16 + r() * 6)}" rx="5"/>`);
    for (let i = 0; i < 5; i++) {
      const x0 = 8 + r() * 144, y0 = 8 + r() * 84, len = 18 + r() * 22, ang = (r() < 0.5 ? 0 : Math.PI / 2) + (r() - 0.5) * 0.2;
      out.push(`<line class="mn" x1="${f1(x0)}" y1="${f1(y0)}" x2="${f1(x0 + Math.cos(ang) * len)}" y2="${f1(y0 + Math.sin(ang) * len)}"/>`);
    }
    const widths = ["w3", "w2", "w1"];
    for (let i = 0; i < 3; i++) {
      const yy = 16 + i * 34 + (r() - 0.5) * 12, tilt = (r() - 0.5) * 12;
      out.push(`<line class="st ${widths[(i + 1) % 3]}" x1="-10" y1="${f1(yy - tilt)}" x2="${W + 10}" y2="${f1(yy + tilt)}"/>`);
    }
    for (let i = 0; i < 3; i++) {
      const xx = 28 + i * 52 + (r() - 0.5) * 16, tilt = (r() - 0.5) * 10;
      out.push(`<line class="st ${widths[i % 3]}" x1="${f1(xx - tilt)}" y1="-10" x2="${f1(xx + tilt)}" y2="${H + 10}"/>`);
    }
    for (let i = 0; i < 2; i++) {
      const x0 = (i ? 90 : -10) + r() * 30, slope = (i ? -1 : 1) * (0.55 + r() * 0.35);
      out.push(`<line class="st ${i ? "w2" : "w3"}" x1="${f1(x0)}" y1="-10" x2="${f1(x0 + (H + 20) / slope)}" y2="${H + 10}"/>`);
    }
    return `<svg class="draw" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${out.join("")}</svg>`;
  }
  var PIN = '<svg class="pin" viewBox="0 0 28 36" aria-hidden="true" focusable="false"><path class="pb" d="M14 35C14 35 3 22.5 3 13.8a11 11 0 1 1 22 0C25 22.5 14 35 14 35Z"/><circle class="pc" cx="14" cy="13.8" r="4.3"/></svg>';
  var ZOOM = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12.7 12.7 17 17M8.5 6v5M6 8.5h5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  var CLOSE = '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 5l10 10M15 5 5 15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var ARROW = '<svg class="ar" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,120px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--tint);border-bottom-color:var(--surface)}
.cols{position:relative;display:grid;grid-template-columns:minmax(0,46fr) minmax(0,48fr);column-gap:6%;align-items:start;
  border:0 solid var(--base);border-left-color:var(--text);border-right-color:var(--subtle);border-bottom-color:var(--rule)}
.colR{min-inline-size:0;border:0 solid var(--highlight)}
.colL{min-inline-size:0}
.mirror .cols{grid-template-columns:minmax(0,48fr) minmax(0,46fr)}
.mirror .colL{order:2}
.mirror .colR{order:1}
.cols.moving{overflow:clip;overflow-clip-margin:24px}
.sr-only{position:absolute;inline-size:1px;block-size:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.win{display:block}
.win.wi{display:inline-block;vertical-align:top}
.pending .win,.lifting .win{overflow:clip;overflow-clip-margin:.1em}
.rz{display:block}
.wi>.rz{display:inline-block}
.pending .rz{transform:translateY(.8em)}
.eyebrow{margin:0 0 12px;font:500 12px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.heading{margin:0;font:400 clamp(36px,3.6cqi,54px)/1.05 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:16px 0 0;max-inline-size:40ch;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.shead{max-inline-size:46%;margin-bottom:calc(56px * var(--k-d))}
.group+.group{margin-top:calc(72px * var(--k-d));padding-top:calc(48px * var(--k-d));border-top:1px solid var(--k-ln)}
.gname{margin:0 0 calc(28px * var(--k-d));font:400 28px/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.tabs{position:relative;display:flex;flex-wrap:wrap;gap:0 28px;border-bottom:1px solid var(--k-ln);margin-bottom:40px}
.tab{appearance:none;background:none;border:0;margin:0;padding:12px 0;font:500 15px/1.3 ${BODY};color:var(--k-mu);cursor:pointer;
  text-align:start;overflow-wrap:anywhere;-webkit-tap-highlight-color:transparent;transition:color .18s}
.tab:hover,.tab[aria-selected="true"]{color:var(--k-tx)}
.bar{position:absolute;left:0;top:0;inline-size:100px;block-size:2px;background:var(--k-ac);transform-origin:0 0;pointer-events:none;
  transition:transform .32s cubic-bezier(.2,.8,.2,1)}
.stack{position:relative}
.pane.off,.pane.leaving{position:absolute;left:0;right:0;top:0;pointer-events:none}

.pane.off{clip-path:inset(0 0 100% 0);opacity:0}
.info{margin:36px 0 0;padding:0}
.irow{position:relative;display:grid;grid-template-columns:120px minmax(0,1fr);gap:0 16px;margin:0;padding:calc(18px * var(--k-d)) 0}
.rule{position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.rule.end{top:auto;bottom:0}
.pending .rule{transform:scaleX(0)}
.lab{margin:0;padding-top:.62em;min-inline-size:0;font:500 11px/1.3 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.val{margin:0;min-inline-size:0;font:400 clamp(20px,1.8cqi,26px)/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.val.small{font:400 16px/1.55 ${BODY}}
.addr{white-space:pre-line}
.ulk{color:inherit;text-decoration:none;background:linear-gradient(var(--k-ac),var(--k-ac)) 0 100% / 0% 1px no-repeat;transition:background-size .2s ease-out}
a.ulk:hover{background-size:100% 1px}
.mlink{display:inline-block;margin-top:4px;padding-top:4px;font:500 14px/1.4 ${BODY};color:var(--k-tx);text-decoration:none;overflow-wrap:anywhere;
  background:linear-gradient(var(--k-ac),var(--k-ac)) 0 100% / 0% 1px no-repeat,linear-gradient(var(--k-l2),var(--k-l2)) 0 100% / 100% 1px no-repeat;
  transition:background-size .2s ease-out;padding-bottom:1px}
a.mlink:hover{background-size:100% 1px,100% 1px}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:48px;max-inline-size:100%;padding:8px 24px;box-sizing:border-box;
  border-radius:999px;font:500 15px/1.25 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.b1{background:var(--k-bb);color:var(--k-bf)}
a.b1:hover{background:var(--k-ac);color:var(--k-oa)}
.b2{color:var(--k-tx);box-shadow:inset 0 0 0 1px var(--k-tx)}
a.b2:hover{background:var(--k-tx);color:var(--k-bf)}
.btns .win>.btn{display:inline-flex}
.btn .ar{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
a.btn:hover .ar{transform:translateX(3px)}
.tab:focus-visible,.mapb:focus-visible,a:focus-visible,.pclose:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.card{position:relative;background:var(--k-pg);border:1px solid var(--k-l2);border-radius:var(--k-r);padding:28px}
.mapb{appearance:none;position:relative;display:block;inline-size:100%;margin:0;padding:0;border:0;background:var(--k-sf);color:inherit;font:inherit;
  border-radius:var(--k-r2);overflow:hidden;isolation:isolate;cursor:zoom-in;-webkit-tap-highlight-color:transparent}
.pending .mapb{clip-path:inset(0 0 100% 0)}
.mapin{position:relative;transition:transform .4s cubic-bezier(.2,.7,.2,1)}
.mapb .slot{inline-size:100%;aspect-ratio:16/10}
.mapb .slot img{inline-size:100%;block-size:100%}
.mapb.blank .slot{z-index:2}
.draw{position:absolute;inset:0;inline-size:100%;block-size:100%;pointer-events:none}
.draw .bg{fill:var(--k-sf)}
.draw .water{fill:var(--k-s2)}
.draw .park{fill:var(--k-s2)}
.draw line{fill:none;stroke-linecap:round;vector-effect:non-scaling-stroke}
.draw .mn{stroke:var(--k-ln);stroke-width:1.2px}
.draw .st{stroke:var(--k-l2)}
.draw .w1{stroke-width:1.6px}
.draw .w2{stroke-width:2.6px}
.draw .w3{stroke-width:4px}
.pin{position:absolute;left:calc(50% - 14px);top:calc(50% - 35px);inline-size:28px;block-size:36px;pointer-events:none}
.pin .pb{fill:var(--k-ac)}
.pin .pc{fill:var(--k-pg)}
.tag{position:absolute;left:calc(50% + 18px);top:calc(50% - 36px);max-inline-size:calc(50% - 40px);box-sizing:border-box;padding:5px 9px;
  background:var(--k-pg);border:1px solid var(--k-l2);border-radius:6px;font:400 15px/1.2 ${DISPLAY};color:var(--k-tx);text-align:start;
  overflow-wrap:anywhere;pointer-events:none}
.photo .tag{left:12px;top:auto;bottom:12px;max-inline-size:calc(100% - 76px)}
.tone{position:absolute;inset:0;pointer-events:none}
.tone.t1{background:var(--k-lt);mix-blend-mode:multiply}
.tone.t2{background:var(--k-dk);mix-blend-mode:lighten}
.toned .slot img{filter:grayscale(1) contrast(1.06)}
.zoomi{position:absolute;right:10px;bottom:10px;display:grid;place-items:center;inline-size:34px;block-size:34px;border-radius:50%;
  background:var(--k-pg);color:var(--k-tx);pointer-events:none}
.zoomi svg{inline-size:18px;block-size:18px}
@media (hover:hover){.mapb:hover .mapin{transform:scale(1.02)}}
.status{position:relative;display:flex;align-items:center;gap:10px;margin-top:22px;min-block-size:21px;font:500 15px/1.4 ${BODY};color:var(--k-tx)}
.status.none{visibility:hidden}
.colL .status{margin-top:20px}
.dot{position:relative;flex:none;inline-size:10px;block-size:10px;border-radius:50%;background:var(--k-ac)}
.status.shut .dot{background:transparent;box-shadow:inset 0 0 0 1.5px var(--k-mu)}
.ring{position:absolute;inset:0;box-sizing:border-box;border-radius:50%;border:1.5px solid var(--k-ac);visibility:hidden}
.pending .dot{transform:scale(0)}
.stx{min-inline-size:0;overflow-wrap:anywhere}
.hrs{position:relative;margin-top:14px}
.lit{position:absolute;left:-10px;right:-10px;top:0;block-size:44px;border-radius:8px;background:var(--k-tn);transform-origin:0 50%;pointer-events:none}
.pending .lit{transform:scaleX(0)}
.tbl{position:relative;inline-size:100%;border-collapse:collapse;table-layout:fixed}
.tbl tr{border-bottom:1px solid var(--k-ln)}
.dn{padding:0;block-size:calc(44px * var(--k-d));text-align:start;vertical-align:middle;font:500 15px/1.4 ${BODY};color:var(--k-mu)}
.today .dn{color:var(--k-tx)}
.pending .today .dn .rz{color:var(--k-mu)}
.bd{padding:0 10px 0 0;vertical-align:middle}
.bwin{display:inline-block;vertical-align:middle}
.badge{display:inline-flex;align-items:center;block-size:18px;padding:0 6px;box-sizing:border-box;background:var(--k-ac);color:var(--k-oa);
  font:500 10px/1 ${MONO};letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
.pending .badge{clip-path:inset(0 100% 0 0)}
.tm{padding:calc(11px * var(--k-d)) 12px calc(11px * var(--k-d)) 0;vertical-align:middle;font:400 15px/1.4 ${BODY};font-variant-numeric:tabular-nums;color:var(--k-tx);overflow-wrap:anywhere}
.tm.cl{color:var(--k-mu)}
.br{padding:0;vertical-align:middle}
.track{position:relative;block-size:6px;border-radius:3px;background:var(--k-ln)}
.seg{position:absolute;top:0;bottom:0;border-radius:3px;background:var(--k-sg);transform-origin:0 50%;transition:background-color .2s}
.today .seg{background:var(--k-ac)}
.pending .seg{transform:scaleX(0)}
.pending .today .seg{background:var(--k-sg)}
@media (hover:hover){.tbl tr:hover .seg{background:var(--k-sh)}.tbl tr.today:hover .seg{background:var(--k-ah)}}
.needle{position:absolute;top:-4px;inline-size:2px;block-size:14px;margin-left:-1px;background:var(--k-tx);pointer-events:none}
.needle::before{content:"";position:absolute;left:-2px;top:-4px;inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-tx)}
.pending .needle{clip-path:inset(0 0 100% 0)}
.hnote{margin:14px 0 0;font:400 13px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.still *,.snap *{transition:none!important}
.narrow.chapter{padding-inline:20px}
.narrow .cols{grid-template-columns:minmax(0,1fr);row-gap:calc(40px * var(--k-d))}
.narrow .colL,.narrow .colR{order:0}
.narrow .heading{font-size:32px;line-height:1.08}
.narrow .intro{font-size:16px}
.narrow .shead{max-inline-size:none;margin-bottom:calc(40px * var(--k-d))}
.narrow .info{margin-top:28px}
.narrow .irow{grid-template-columns:minmax(0,1fr);gap:6px 0}
.narrow .lab{padding-top:0}
.narrow .val{font-size:20px}
.narrow .val.small{font-size:16px}
.narrow .btns{flex-direction:column;align-items:stretch}
.narrow .btns .win{display:block}
.narrow .btns .win>.btn{display:flex;inline-size:100%}
.narrow .card{padding:20px}
.narrow .tabs{gap:0 20px;margin-bottom:28px}
.narrow .gname{font-size:24px}
.narrow .ss{display:block}
.narrow .sep{display:none}
.ov{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;font-family:${BODY}}
.scrim{position:absolute;inset:0;background:var(--k-sc);opacity:.55}
.panel{position:relative;inline-size:var(--pw);transform-origin:0 0;border-radius:var(--k-r);overflow:hidden;box-shadow:0 18px 60px rgba(0,0,0,.18)}
.pmap{position:relative;aspect-ratio:var(--pr);background:var(--k-sf);overflow:hidden}
.pmap>img{position:absolute;inset:0;inline-size:100%;block-size:100%}
.pmap .tag{font-size:17px}
.pbar{display:flex;align-items:center;gap:12px 20px;padding:16px 20px;background:var(--k-pg);color:var(--k-tx)}
.pt{flex:1 1 auto;min-inline-size:0}
.pname{margin:0;font:400 20px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.paddr{margin:4px 0 0;font:400 15px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.pbar .btn{flex:none}
.pclose{appearance:none;position:absolute;top:12px;right:12px;display:grid;place-items:center;inline-size:40px;block-size:40px;margin:0;padding:0;border:0;
  border-radius:50%;background:var(--k-pg);color:var(--k-tx);cursor:pointer}
.pclose svg{inline-size:18px;block-size:18px}
.ov.thin .pbar{flex-direction:column;align-items:stretch}
.ov.thin .pbar .btn{display:flex}
`;
  var filled = (value) => String(value ?? "").trim().length > 0;
  var uid = 0;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 18, 0, 32);
    const hostW = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = hostW < 720;
    const mirror = motion.mirror === true && !narrow;
    const clock = motion.clock === "24h" ? "24h" : "12h";
    const weekSun = motion.weekStart === "sun";
    const bars = motion.bars !== false && hostW >= 520;
    const barStart = clamp(Math.round(Number(motion.barStart ?? 6)), 0, 12), barEnd = clamp(Math.round(Number(motion.barEnd ?? 24)), 14, 24);
    const mapTone = motion.mapTone === true;
    const todayCfg = DAYS.includes(motion.today) ? DAYS.indexOf(motion.today) : null;
    const nowCfg = parseHM(motion.now);
    const locsIn = (Array.isArray(config.locations) ? config.locations : []).slice(0, MAX_LOCS);
    const multi = locsIn.length > 1;
    const tabs = multi && motion.locations !== "stack" && !still;
    const stacked = multi && !tabs;
    const id = `tl${++uid}`;
    let override = null;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("mirror", mirror);
    const vars = {
      "--k-pg": plan.pg,
      "--k-tx": plan.tx,
      "--k-mu": plan.mu,
      "--k-ln": plan.ln,
      "--k-l2": plan.l2,
      "--k-ac": plan.ac,
      "--k-ea": plan.ea,
      "--k-oa": plan.oa,
      "--k-tn": plan.tn,
      "--k-sf": plan.sf,
      "--k-s2": plan.s2,
      "--k-bb": plan.bb,
      "--k-bf": plan.bf,
      "--k-sg": plan.sg,
      "--k-sh": plan.sh,
      "--k-ah": plan.ah,
      "--k-sc": plan.sc,
      "--k-lt": plan.lt,
      "--k-dk": plan.dk,
      "--k-d": String(density),
      "--k-r": `${radius}px`,
      "--k-r2": `${Math.max(0, radius - 6)}px`
    };
    const paint = (el) => {
      for (const [key, value] of Object.entries(vars)) el.style.setProperty(key, value);
    };
    paint(chapter);
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const win = (inner, inline = false) => {
      const w = make(inline ? "span" : "div", inline ? "win wi" : "win");
      w.append(inner);
      inner.classList.add("rz");
      return w;
    };
    const txt = (tag, cls, path, primary) => primary ? ctx.text(tag, cls, path) : make(tag, cls, String(readAt(config, path) ?? ""));
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const headRisers = [];
    if (filled(config.eyebrow)) {
      const e = ctx.text("p", "eyebrow", "eyebrow");
      head.append(win(e));
      headRisers.push(e);
    }
    const heading = make("h2", "heading");
    ctx.mark(heading, "heading");
    heading.id = `${id}-h`;
    const words = [];
    for (const token of String(config.heading ?? "").split(/(\s+)/)) {
      if (!token) continue;
      if (/^\s+$/.test(token)) {
        heading.append(document.createTextNode(" "));
        continue;
      }
      const w = make("span", "w", token);
      heading.append(win(w, true));
      words.push(w);
    }
    head.append(heading);
    let introEl = null;
    if (filled(config.intro)) {
      introEl = ctx.text("p", "intro", "intro");
      head.append(win(introEl));
    }
    const tplKeys = ["open", "later", "next"];
    const A11Y_KEYS = ["hours", "mapOpen", "map", "mapClose"];
    const a11y = (key) => String(config.a11y?.[key] ?? "").trim();
    const mapName = (loc) => a11y("map").replace(/\{name\}/g, String(loc?.name ?? "").trim()).replace(/^[\s:：,，·–—-]+|[\s:：,，·–—-]+$/gu, "").trim();
    function buildLoc(loc, k) {
      const at = `locations.${k}`;
      const primary = k === 0;
      const L = { k, loc, at, days: DAYS.map((d) => parseDay(loc?.hours?.[d])), tz: String(loc?.tz ?? "").trim(), day: -1, min: 0, statusKey: null, rows: [], risers: [], rules: [] };
      const lp = make("div", "pane lp");
      L.lp = lp;
      const dl = make("dl", "info");
      const row = (labPath, labPrimary, valueNodes, small = false) => {
        const div = make("div", "irow");
        const rule = make("span", "rule");
        rule.setAttribute("aria-hidden", "true");
        const dt = make("dt", "lab win");
        const lab = txt("span", "rz", labPath, labPrimary);
        dt.append(lab);
        const dd = make("dd", small ? "val small win" : "val win");
        const inner = make("div", "rz");
        inner.append(...valueNodes);
        dd.append(inner);
        div.append(rule, dt, dd);
        dl.append(div);
        L.rules.push(rule);
        L.risers.push(lab, inner);
      };
      if (filled(loc?.address)) {
        const nodes = [ctx.text("span", "addr", `${at}.address`)];
        if (filled(loc?.mapText)) {
          const href = ctx.href(`${at}.mapLink`);
          const a = make(href ? "a" : "span", "mlink");
          if (href) {
            a.setAttribute("href", href);
            if (/^https?:/i.test(href)) {
              a.target = "_blank";
              a.rel = "noopener";
            }
          }
          a.append(ctx.text("span", "mlt", `${at}.mapText`));
          nodes.push(make("br"), a);
        }
        row("labels.address", primary, nodes);
      }
      if (filled(loc?.phone)) {
        const digits = String(loc.phone).replace(/[^\d+]/g, "");
        const a = make(digits.length >= 3 ? "a" : "span", "ulk");
        if (digits.length >= 3) a.setAttribute("href", `tel:${digits}`);
        a.append(ctx.text("span", "pht", `${at}.phone`));
        row("labels.phone", primary, [a]);
      }
      if (filled(loc?.email)) {
        const mail = String(loc.email).trim();
        const ok = /^[^\s<>"'@]+@[^\s<>"'@]+\.[^\s<>"'@]+$/.test(mail);
        const a = make(ok ? "a" : "span", "ulk");
        if (ok) a.setAttribute("href", `mailto:${mail}`);
        a.append(ctx.text("span", "emt", `${at}.email`));
        row("labels.email", primary, [a]);
      }
      if (filled(loc?.extra?.label) || filled(loc?.extra?.value)) {
        row(`${at}.extra.label`, true, filled(loc?.extra?.value) ? [ctx.text("span", "exv", `${at}.extra.value`)] : [], true);
      }
      if (dl.childElementCount) {
        const end = make("span", "rule end");
        end.setAttribute("aria-hidden", "true");
        dl.lastElementChild.append(end);
        L.rules.push(end);
        lp.append(dl);
      }
      const btns = make("div", "btns");
      for (const [key, cls] of [["cta1", "b1"], ["cta2", "b2"]]) {
        if (!filled(loc?.[key]?.text)) continue;
        const href = ctx.href(`${at}.${key}.link`);
        const b = make(href ? "a" : "span", `btn ${cls}`);
        if (href) b.setAttribute("href", href);
        b.append(ctx.text("span", "btt", `${at}.${key}.text`));
        if (key === "cta1") b.insertAdjacentHTML("beforeend", ARROW);
        btns.append(win(b, true));
        L.risers.push(b);
      }
      if (btns.childElementCount) lp.append(btns);
      const card = make("div", "pane card");
      L.card = card;
      const mapb = make("button", "mapb");
      mapb.type = "button";
      {
        const nm = a11y("mapOpen") || mapName(loc);
        if (nm) mapb.setAttribute("aria-label", nm);
      }
      const mapin = make("div", "mapin");
      const slotPath = `${at}.map`;
      const entry = loc?.map;
      const box = ctx.slot(slotPath, { className: "mslot" });
      const img = box.querySelector("img,video");
      const hasMedia = typeof entry?.src === "string" && entry.src.trim().length > 0 || typeof Blob === "function" && entry?.file instanceof Blob;
      let ratio = typeof ctx.ratio === "function" ? ctx.ratio(slotPath) : null;
      if (!ratio && entry?.geometryMode === "asset" && Number(entry.assetWidth) > 0 && Number(entry.assetHeight) > 0) ratio = Number(entry.assetWidth) / Number(entry.assetHeight);
      if (ratio) {
        box.classList.add("follows-asset");
        box.style.aspectRatio = String(clamp(ratio, 0.8, 3.2));
      }
      if (img && img.localName === "img") {
        if (!hasMedia) {
          img.src = BLANK;
          img.alt = "";
        } else if (!(typeof entry?.alt === "string" && entry.alt)) img.alt = mapName(loc);
      }
      mapin.append(box);
      L.hasMedia = hasMedia;
      if (!hasMedia) {
        mapb.classList.add("blank");
        mapin.insertAdjacentHTML("beforeend", mapSvg(loc?.name) + PIN);
      } else {
        mapb.classList.add("photo");
        if (mapTone) {
          mapb.classList.add("toned");
          mapin.append(make("span", "tone t1"), make("span", "tone t2"));
        }
      }
      const namePrimary = !multi;
      const tag = txt("span", "tag", `${at}.name`, namePrimary);
      if (!namePrimary) {
        tag.dataset.fieldCopy = `${at}.name`;
        tag.setAttribute("aria-hidden", "true");
      }
      mapin.append(tag);
      const zoom = make("span", "zoomi");
      zoom.innerHTML = ZOOM;
      mapb.append(mapin, zoom);
      card.append(mapb);
      L.mapb = mapb;
      L.mapin = mapin;
      L.box = box;
      const status = make("div", "status");
      status.setAttribute("role", "status");
      const dot = make("span", "dot");
      dot.setAttribute("aria-hidden", "true");
      const ring = make("span", "ring");
      dot.append(ring);
      const stx = make("span", "stx");
      status.append(dot, win(stx, true));
      L.status = status;
      L.stx = stx;
      L.dot = dot;
      L.ring = ring;
      if (narrow) lp.prepend(status);
      else card.append(status);
      const hrs = make("div", "hrs");
      const lit = make("span", "lit");
      lit.setAttribute("aria-hidden", "true");
      const table = make("table", "tbl");
      const cap = a11y("hours") ? make("caption", "sr-only", a11y("hours")) : null;
      const cg = make("colgroup");
      const cols = [make("col"), make("col"), make("col")];
      if (bars) cols.push(make("col"));
      cg.append(...cols);
      const tbody = make("tbody");
      table.append(...[cap, cg, tbody].filter(Boolean));
      L.cols = cols;
      const order = weekSun ? [6, 0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5, 6];
      for (const d of order) {
        const tr = make("tr");
        const th = make("th", "dn");
        th.setAttribute("scope", "row");
        const dn = make("span", "", dayName(d));
        th.append(win(dn, true));
        const bd = make("td", "bd");
        const day = L.days[d];
        const tm = make("td", day.kind === "closed" ? "tm cl" : "tm");
        const tv = make("div", "tv");
        ctx.mark(tv, `${at}.hours.${DAYS[d]}`);
        if (day.kind === "closed") tv.textContent = String(config.closedText ?? "");
        else if (day.kind === "text") tv.textContent = String(loc?.hours?.[DAYS[d]] ?? "");
        else day.segs.forEach((seg, i) => {
          if (i) {
            const sep = make("span", "sep", " · ");
            sep.setAttribute("aria-hidden", "true");
            tv.append(sep);
          }
          tv.append(make("span", "ss", fmtRange(seg, clock)));
        });
        tm.append(win(tv));
        tr.append(th, bd, tm);
        const R = { d, tr, dn, bd, tv, segs: [], track: null };
        if (bars) {
          const br = make("td", "br");
          br.setAttribute("aria-hidden", "true");
          if (day.kind !== "text") {
            const track = make("div", "track");
            const span = (barEnd - barStart) * 60, lo = barStart * 60, hi = barEnd * 60;
            for (const [s, e] of day.segs) {
              const s1 = Math.max(s, lo), e1 = e > 1440 ? hi : Math.min(e, hi);
              if (e1 <= s1) continue;
              const seg = make("span", "seg");
              seg.style.left = `${(s1 - lo) / span * 100}%`;
              seg.style.width = `${(e1 - s1) / span * 100}%`;
              track.append(seg);
              R.segs.push(seg);
            }
            br.append(track);
            R.track = track;
          }
          tr.append(br);
        }
        tbody.append(tr);
        L.rows.push(R);
        L.risers.push(dn, tv);
      }
      hrs.append(lit, table);
      card.append(hrs);
      L.lit = lit;
      L.hrs = hrs;
      L.table = table;
      if (filled(loc?.hoursNote)) {
        const n = ctx.text("p", "hnote", `${at}.hoursNote`);
        card.append(win(n));
        L.note = n;
        L.risers.push(n);
      }
      const badge = txt("span", "badge", "todayText", primary);
      const bwin = make("span", "bwin");
      bwin.append(badge);
      L.badge = badge;
      L.bwin = bwin;
      if (bars) {
        const needle = make("span", "needle");
        L.needle = needle;
      }
      const tpl = make("div", "tpl");
      tpl.setAttribute("aria-hidden", "true");
      if (filled(L.tz)) tpl.append(ctx.text("span", "", `${at}.tz`));
      if (primary) {
        tpl.append(ctx.text("span", "", "closedText"));
        for (const key of A11Y_KEYS) if (a11y(key)) tpl.append(ctx.text("span", "", `a11y.${key}`));
        L.tplSpans = {};
        for (const key of tplKeys) {
          const s = ctx.text("span", "", `status.${key}`);
          tpl.append(s);
          L.tplSpans[key] = s;
        }
      }
      card.append(tpl);
      L.primary = primary;
      return L;
    }
    let tabBar = null, bar = null;
    const tabEls = [];
    const groups = [];
    let colsMain = null, stackL = null, stackR = null;
    if (stacked) {
      const shead = make("div", "shead");
      shead.append(head);
      wrap.append(shead);
    }
    if (tabs) {
      tabBar = make("div", "tabs");
      tabBar.setAttribute("role", "tablist");
      if (filled(config.heading)) tabBar.setAttribute("aria-labelledby", `${id}-h`);
      bar = make("span", "bar");
      bar.setAttribute("aria-hidden", "true");
      tabBar.append(bar);
      wrap.append(tabBar);
    }
    const locs = locsIn.map(buildLoc);
    if (tabs || !stacked) {
      colsMain = make("div", "cols");
      const colL = make("div", "colL"), colR = make("div", "colR");
      colL.append(head);
      colsMain.append(colL, colR);
      wrap.append(colsMain);
      if (tabs) {
        stackL = make("div", "stack sl");
        stackR = make("div", "stack sr");
        stackL.dataset.actBlock = "info";
        stackR.dataset.actBlock = "hours";
        colL.append(stackL);
        colR.append(stackR);
        locs.forEach((L, k) => {
          stackL.append(L.lp);
          stackR.append(L.card);
          const tab = make("button", "tab");
          tab.type = "button";
          tab.id = `${id}-t${k}`;
          tab.setAttribute("role", "tab");
          tab.setAttribute("aria-controls", `${id}-l${k} ${id}-r${k}`);
          tab.append(ctx.text("span", "tl", `locations.${k}.name`));
          tabBar.append(tab);
          tabEls.push(tab);
          for (const [el, side] of [[L.lp, "l"], [L.card, "r"]]) {
            el.id = `${id}-${side}${k}`;
            el.setAttribute("role", "tabpanel");
            el.setAttribute("aria-labelledby", tab.id);
          }
          scope.listen(tab, "click", () => select(k, "anim"));
        });
      } else if (locs[0]) {
        colL.append(locs[0].lp);
        colR.append(locs[0].card);
        locs[0].lp.dataset.actBlock = "info";
        locs[0].card.dataset.actBlock = "hours";
      }
      groups.push({ el: colsMain, locs: tabs ? null : locs.slice(0, 1), head: true });
    } else {
      locs.forEach((L, k) => {
        const g = make("section", "group");
        const gname = ctx.text("h3", "gname", `locations.${k}.name`);
        gname.id = `${id}-g${k}`;
        g.setAttribute("aria-labelledby", gname.id);
        const cols = make("div", "cols");
        const colL = make("div", "colL"), colR = make("div", "colR");
        colL.append(L.lp);
        colR.append(L.card);
        cols.append(colL, colR);
        g.append(win(gname), cols);
        L.gname = gname;
        wrap.append(g);
        if (k === 0) {
          L.lp.dataset.actBlock = "info";
          L.card.dataset.actBlock = "hours";
        }
        groups.push({ el: g, locs: [L], head: false });
      });
      groups.unshift({ el: head.parentNode, locs: [], head: true });
    }
    const running = /* @__PURE__ */ new Map();
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0;
    const syncLift = () => {
      let any = false;
      for (const v of running.values()) if (v) {
        any = true;
        break;
      }
      chapter.classList.toggle("lifting", any);
    };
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
      for (const anim of [...running.keys()]) anim.cancel();
      running.clear();
    });
    const animate = (el, frames, duration, delay = 0, { easing = RISE_EASE, fill = "backwards", lift: clip = false, iterations = 1, done } = {}) => {
      if (!el) return null;
      const anim = el.animate(frames, { duration, delay, easing, fill, iterations });
      running.set(anim, clip);
      if (clip) chapter.classList.add("lifting");
      startLoop();
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        running.delete(anim);
        syncLift();
        done?.(anim);
      };
      anim.onfinish = end;
      anim.oncancel = end;
      return anim;
    };
    const rise = (el, delay, ms = RISE_MS) => animate(el, [{ transform: "translateY(.8em)" }, { transform: "none" }], ms, delay, { lift: true });
    function finishAll() {
      for (const anim of [...running.keys()]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
      chapter.classList.remove("lifting");
    }
    const snap = () => {
      chapter.classList.add("snap");
      void chapter.offsetHeight;
      scope.later(() => chapter.classList.remove("snap"), 0);
    };
    const rowOf = (L, d) => L.rows.find((R) => R.d === d) || null;
    const pctOf = (min) => {
      const p = (min - barStart * 60) / ((barEnd - barStart) * 60) * 100;
      return p >= 0 && p <= 100 ? p : null;
    };
    function placeLit(L) {
      const R = rowOf(L, L.day);
      if (!R) return;
      const top = R.tr.getBoundingClientRect().top - L.hrs.getBoundingClientRect().top;
      L.lit.style.translate = `0 ${Math.round(top * 10) / 10}px`;
      L.lit.style.height = `${R.tr.offsetHeight}px`;
    }
    function setStatus(L) {
      const st = statusOf(L.days, L.day, L.min);
      let text = "";
      if (st) {
        text = String(config.status?.[st.key] ?? "").replace(/\{time\}/g, fmtTime(st.time, clock)).replace(/\{day\}/g, st.day !== void 0 ? dayName(st.day) : "").trim();
      }
      const shown = Boolean(st && text);
      L.statusKey = shown ? st.key : null;
      if (L.stx.textContent !== text) L.stx.textContent = text;
      L.status.classList.toggle("none", !shown);
      L.status.classList.toggle("shut", shown && st.key !== "open");
      if (L.primary) {
        for (const key of tplKeys) {
          if (shown && key === st.key) L.tplSpans[key].removeAttribute("data-field");
          else L.tplSpans[key].dataset.field = `status.${key}`;
        }
        if (shown) L.stx.dataset.field = `status.${st.key}`;
        else L.stx.removeAttribute("data-field");
      }
    }
    function setToday(L) {
      const live = nowIn(L.tz);
      const day = override ? override.day : todayCfg ?? live.day;
      const min = override ? override.min : nowCfg ?? live.min;
      const prev = L.day;
      L.day = day;
      L.min = min;
      for (const R2 of L.rows) {
        const on = R2.d === day;
        R2.tr.classList.toggle("today", on);
        if (on) R2.tr.setAttribute("aria-current", "date");
        else R2.tr.removeAttribute("aria-current");
      }
      const R = rowOf(L, day);
      if (R && L.bwin.parentNode !== R.bd) R.bd.append(L.bwin);
      if (L.needle) {
        const p = pctOf(min);
        if (R?.track && p !== null) {
          if (L.needle.parentNode !== R.track) R.track.append(L.needle);
          L.needle.style.left = `${p}%`;
        } else L.needle.remove();
      }
      placeLit(L);
      setStatus(L);
      return prev;
    }
    function litBeat(L, at) {
      if (still) return;
      const R = rowOf(L, L.day);
      if (!R) return;
      animate(L.lit, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], LIT_MS, at);
      animate(R.dn, [{ color: plan.mu }, { color: plan.tx }], DAYC_MS, at, { easing: "ease-out" });
      animate(L.badge, [{ transform: "translateX(-8px)", clipPath: "inset(0 100% 0 0)" }, { transform: "none", clipPath: "inset(0 0 0 0)" }], BADGE_MS, at + BADGE_LAG);
      for (const seg of R.segs) animate(seg, [{ backgroundColor: plan.sg }, { backgroundColor: plan.ac }], SEGC_MS, at, { easing: "ease-out" });
      if (L.needle?.isConnected) {
        animate(L.needle, [
          { transform: "translateY(-8px)", clipPath: "inset(-8px -4px 100% -4px)" },
          { transform: "translateY(-8px)", clipPath: "inset(-8px -4px -2px -4px)", offset: 0.04 },
          { transform: "translateY(2px)", clipPath: "inset(-8px -4px -2px -4px)", offset: 0.72 },
          { transform: "none", clipPath: "inset(-8px -4px -2px -4px)" }
        ], NEEDLE_MS, at + NEEDLE_LAG, { easing: "cubic-bezier(.3,.7,.3,1)" });
      }
      pulse(L, at + PULSE_LAG);
    }
    function pulse(L, at) {
      if (still || lite || L.statusKey !== "open") return;
      animate(
        L.ring,
        [{ visibility: "visible", transform: "scale(1)", borderColor: plan.ac }, { visibility: "visible", transform: "scale(2.4)", borderColor: plan.pg }],
        PULSE_MS,
        at,
        { easing: "cubic-bezier(.2,.6,.3,1)", fill: "none", iterations: 2 }
      );
    }
    function playHead(delay = 0) {
      let t = delay;
      for (const el of headRisers) {
        rise(el, t);
        t += RISE_STEP;
      }
      const tops = [...new Set(words.map((w) => Math.round(w.parentNode.offsetTop)))].sort((a, b) => a - b);
      for (const w of words) rise(w, t + tops.indexOf(Math.round(w.parentNode.offsetTop)) * RISE_STEP);
      t += Math.max(1, tops.length) * RISE_STEP;
      if (introEl) rise(introEl, t);
    }
    function playLoc(L, delay = 0) {
      const base = delay + 220;
      if (narrow) rise(L.stx, delay + 160);
      L.rules.forEach((rule, i) => animate(rule, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], RULE_MS, base + i * RULE_STEP, { easing: LINE_EASE }));
      const leftRisers = L.risers.filter((el) => L.lp.contains(el) && el !== L.stx);
      let lastLeft = base;
      leftRisers.forEach((el) => {
        const rowEl = el.closest(".irow");
        const i = rowEl ? [...rowEl.parentNode.children].indexOf(rowEl) : L.rules.length;
        const at = base + i * RULE_STEP + 60 + (el.closest(".btns") ? 40 : 0);
        lastLeft = Math.max(lastLeft, at);
        rise(el, at);
      });
      animate(L.mapb, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], MAP_MS, delay, { easing: LINE_EASE });
      animate(L.dot, [{ transform: "scale(0)" }, { transform: "none" }], 260, delay + 140);
      if (!narrow) rise(L.stx, delay + 140);
      L.rows.forEach((R, i) => {
        const at = delay + 180 + i * ROW_STEP;
        rise(R.dn, at);
        rise(R.tv, at);
        for (const seg of R.segs) animate(seg, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], SEG_MS, at + 40, { easing: LINE_EASE });
      });
      if (L.note) rise(L.note, delay + 180 + 7 * ROW_STEP);
      if (L.gname) rise(L.gname, Math.max(0, delay - 80));
      litBeat(L, delay + LIT_AT);
    }
    const entries = groups.map((g) => ({ g, state: "done" }));
    const currentLocs = (g) => g.locs === null ? [locs[cur]].filter(Boolean) : g.locs;
    function playEntry(entry, instant) {
      entry.state = "done";
      entry.g.el.classList.remove("pending");
      if (instant || still) return;
      if (entry.g.head) playHead(0);
      for (const L of currentLocs(entry.g)) playLoc(L, entry.g.head && !stacked ? 60 : 0);
    }
    function prime() {
      if (still) return;
      const vh = window.innerHeight;
      for (const entry of entries) {
        const r = entry.g.el.getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          entry.g.el.classList.add("pending");
        } else if (r.bottom > 0) playEntry(entry, false);
      }
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const r = entry.g.el.getBoundingClientRect();
        if (r.bottom <= 0) playEntry(entry, true);
        else if (vh - r.top >= 0.2 * Math.min(r.height, vh)) playEntry(entry, instant);
      }
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") playEntry(entry, true);
      finishAll();
    }
    let cur = 0;
    function setTabState(k) {
      tabEls.forEach((tab, i) => {
        tab.setAttribute("aria-selected", String(i === k));
        tab.tabIndex = i === k ? 0 : -1;
      });
      locs.forEach((L, i) => {
        for (const el of [L.lp, L.card]) {
          const on = i === k;
          el.classList.remove("leaving");
          el.classList.toggle("off", !on);
          el.toggleAttribute("inert", !on);
          if (on) el.removeAttribute("aria-hidden");
          else el.setAttribute("aria-hidden", "true");
        }
      });
    }
    function placeBar() {
      const tab = tabEls[cur];
      if (!bar || !tab) return;
      const y = tab.offsetTop + tab.offsetHeight - 1;
      bar.style.transform = `translate(${tab.offsetLeft}px, ${y}px) scaleX(${Math.max(0.01, tab.offsetWidth / 100)})`;
    }
    function select(k, how = "anim") {
      if (!tabs || !locs[k] || k === cur) return;
      for (const entry of entries) if (entry.state === "pending") playEntry(entry, true);
      finishAll();
      closeMap(true);
      const from = locs[cur], to = locs[k];
      const h0 = colsMain.offsetHeight;
      cur = k;
      setTabState(k);
      setToday(to);
      if (how === "instant" || still) {
        placeBar();
        snap();
        return;
      }
      placeBar();
      for (const el of [from.lp, from.card]) {
        el.classList.remove("off");
        el.classList.add("leaving");
        animate(el, [{ transform: "none", clipPath: "inset(0 0 0 0)" }, { transform: "translateY(-10px)", clipPath: "inset(0 0 100% 0)" }], OUT_MS, 0, {
          easing: "ease-in",
          fill: "forwards",
          done: (anim) => {
            if (locs[cur] !== from) {
              el.classList.remove("leaving");
              el.classList.add("off");
            }
            anim.cancel();
          }
        });
      }
      placeLit(to);
      const h1 = colsMain.offsetHeight;
      if (Math.abs(h1 - h0) > 0.5) {
        colsMain.classList.add("moving");
        animate(colsMain, [{ height: `${h0}px` }, { height: `${h1}px` }], HEIGHT_MS, 0, { fill: "none", done: () => colsMain.classList.remove("moving") });
      }
      const left = to.risers.filter((el) => to.lp.contains(el)), right = to.risers.filter((el) => to.card.contains(el));
      left.forEach((el, i) => rise(el, IN_AT + i * IN_STEP, IN_MS));
      to.rules.forEach((rule, i) => animate(rule, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], RULE_MS, IN_AT + i * IN_STEP * 2, { easing: LINE_EASE }));
      animate(to.mapb, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], 420, IN_AT, { easing: LINE_EASE });
      if (!narrow) rise(to.stx, IN_AT + 60, IN_MS);
      right.forEach((el, i) => rise(el, IN_AT + 80 + Math.floor(i / 2) * IN_STEP, IN_MS));
      litBeat(to, IN_AT + 300);
    }
    if (tabBar) {
      scope.listen(tabBar, "keydown", (e) => {
        const n = tabEls.length;
        const keys = { ArrowRight: (cur + 1) % n, ArrowDown: (cur + 1) % n, ArrowLeft: (cur - 1 + n) % n, ArrowUp: (cur - 1 + n) % n, Home: 0, End: n - 1 };
        if (!(e.key in keys)) return;
        e.preventDefault();
        select(keys[e.key], "anim");
        tabEls[cur].focus();
      });
    }
    let ov = null;
    function closeMap(instant = false) {
      if (!ov) return;
      const o = ov;
      ov = null;
      o.stopScroll?.();
      const back = () => {
        o.el.remove();
        if (o.focus && o.L.mapb.isConnected) o.L.mapb.focus({ preventScroll: true });
      };
      if (instant || still || lite || !o.L.mapb.isConnected) {
        back();
        return;
      }
      const to = o.panel.querySelector(".pmap").getBoundingClientRect(), from = o.L.mapb.getBoundingClientRect();
      const s = from.width / Math.max(1, to.width);
      o.el.style.pointerEvents = "none";
      o.bar.animate([{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100% 0)" }], { duration: 140, easing: "ease-in", fill: "forwards" });
      o.scrim.animate([{ opacity: 0.55 }, { opacity: 0 }], { duration: CLOSE_MS, easing: "ease-out", fill: "forwards" });
      const anim = o.panel.animate([{ transform: "none" }, { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${s})` }], { duration: CLOSE_MS, easing: RISE_EASE, fill: "forwards" });
      anim.onfinish = back;
      anim.oncancel = back;
    }
    function openMap(L, { instant = false, focus = true, anchor = null } = {}) {
      if (ov) closeMap(true);
      const vw = window.innerWidth, vh = window.innerHeight;
      const from = L.mapb.getBoundingClientRect();
      const r = from.width > 0 && from.height > 0 ? from.width / from.height : 1.6;
      const thin = vw < 720;
      const el = make("div", "ov");
      el.classList.toggle("thin", thin);
      paint(el);
      if (still) el.classList.add("still");
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      {
        const nm = mapName(L.loc);
        if (nm) el.setAttribute("aria-label", nm);
      }
      const scrim = make("div", "scrim");
      const panel = make("div", "panel");
      const pmap = make("div", "pmap");
      const shown = L.box.querySelector("img");
      if (L.hasMedia && shown) {
        const pic = shown.cloneNode(false);
        pic.removeAttribute("data-sequence-slot");
        pmap.append(pic);
        if (L.mapb.classList.contains("toned")) {
          pmap.classList.add("toned");
          pmap.append(make("span", "tone t1"), make("span", "tone t2"));
          pic.style.filter = "grayscale(1) contrast(1.06)";
        }
      } else {
        for (const node of L.mapin.querySelectorAll(".draw,.pin")) pmap.append(node.cloneNode(true));
      }
      const tagCopy = L.mapin.querySelector(".tag").cloneNode(true);
      tagCopy.removeAttribute("data-field");
      tagCopy.removeAttribute("data-field-copy");
      tagCopy.setAttribute("aria-hidden", "true");
      if (L.hasMedia) pmap.classList.add("photo");
      pmap.append(tagCopy);
      const close = make("button", "pclose");
      close.type = "button";
      if (a11y("mapClose")) close.setAttribute("aria-label", a11y("mapClose"));
      close.innerHTML = CLOSE;
      const pbar = make("div", "pbar");
      const pt = make("div", "pt");
      pt.append(make("p", "pname", String(L.loc?.name ?? "")));
      const addr = String(L.loc?.address ?? "").split(/\n+/).map((s2) => s2.trim()).filter(Boolean).join(", ");
      if (addr) pt.append(make("p", "paddr", addr));
      pbar.append(pt);
      if (filled(L.loc?.mapText)) {
        const href = ctx.href(`${L.at}.mapLink`);
        const b = make(href ? "a" : "span", "btn b1");
        if (href) {
          b.setAttribute("href", href);
          if (/^https?:/i.test(href)) {
            b.target = "_blank";
            b.rel = "noopener";
          }
        }
        b.append(make("span", "", String(L.loc.mapText)));
        pbar.append(b);
      }
      panel.append(pmap, pbar, close);
      el.append(scrim, panel);
      let pw = thin ? vw - 32 : Math.min(960, vw * 0.9);
      el.style.setProperty("--pw", `${pw}px`);
      el.style.setProperty("--pr", String(r));
      (root.getRootNode() || root).append(el);
      const barH = pbar.offsetHeight;
      if (pw / r + barH > vh * 0.9) {
        pw = Math.max(200, (vh * 0.9 - barH) * r);
        el.style.setProperty("--pw", `${pw}px`);
      }
      const o = { el, panel, scrim, bar: pbar, L, focus, anchor: anchor ?? window.scrollY };
      ov = o;
      scope.listen(scrim, "click", () => closeMap());
      scope.listen(close, "click", () => closeMap());
      scope.listen(el, "keydown", (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          closeMap();
          return;
        }
        if (e.key !== "Tab") return;
        const list = [...el.querySelectorAll("a[href],button")];
        if (!list.length) return;
        const active = (root.getRootNode() || document).activeElement;
        const i = list.indexOf(active);
        e.preventDefault();
        list[(i + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
      });
      const onScroll = () => {
        if (ov === o && Math.abs(window.scrollY - o.anchor) > AUTO_CLOSE) closeMap();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      o.stopScroll = () => window.removeEventListener("scroll", onScroll);
      scope.add(() => {
        o.stopScroll();
        o.el.remove();
      });
      if (focus) close.focus({ preventScroll: true });
      if (instant || still || lite) return;
      const to = pmap.getBoundingClientRect();
      const s = from.width / Math.max(1, to.width);
      scrim.animate([{ opacity: 0 }, { opacity: 0.55 }], { duration: SCRIM_MS, easing: "ease-out" });
      panel.animate([{ transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${s})` }, { transform: "none" }], { duration: OPEN_MS, easing: RISE_EASE });
      pbar.animate([{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 240, delay: OPEN_MS - 140, easing: RISE_EASE, fill: "backwards" });
    }
    for (const L of locs) scope.listen(L.mapb, "click", () => openMap(L));
    let lastW = -1;
    function layout() {
      const W = chapter.clientWidth || window.innerWidth;
      lastW = W;
      for (const L of locs) {
        const tw = L.table.clientWidth || L.card.clientWidth || 300;
        const badgeW = Math.ceil(L.badge.offsetWidth || 48) + 10;
        const dayW = narrow ? 52 : 64;
        L.cols[0].style.width = `${dayW}px`;
        L.cols[1].style.width = `${badgeW}px`;
        if (bars) L.cols[3].style.width = `${Math.round(Math.max(120, tw * 0.3))}px`;
        placeLit(L);
      }
      placeBar();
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
    function tick() {
      if (document.visibilityState === "hidden") return;
      for (const L of locs) {
        const prev = L.day, prevKey = L.statusKey;
        const oldRow = rowOf(L, prev);
        const oldTop = oldRow ? oldRow.tr.getBoundingClientRect().top : 0;
        setToday(L);
        if (still || prev === L.day || !oldRow) {
          if (prevKey !== L.statusKey) pulse(L, 0);
          continue;
        }
        const R = rowOf(L, L.day);
        const dy = oldTop - R.tr.getBoundingClientRect().top;
        const t = L.lit.style.translate;
        animate(L.lit, [{ translate: `0 ${parseFloat(t.split(" ")[1] || "0") + dy}px` }, { translate: t }], SLIDE_MS, 0, { easing: RISE_EASE });
        if (L.needle?.isConnected) animate(L.needle, [{ transform: "translateY(-8px)" }, { transform: "translateY(2px)", offset: 0.72 }, { transform: "none" }], NEEDLE_MS, SLIDE_MS - 100);
      }
    }
    const schedule = () => scope.later(() => {
      tick();
      schedule();
    }, TICK - Date.now() % TICK + 40);
    schedule();
    scope.listen(document, "visibilitychange", () => {
      if (document.visibilityState === "visible") tick();
    });
    const relayout = () => {
      const y = window.scrollY;
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
    };
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    const modeChanged = () => {
      const w = widthNow();
      return w < 720 !== narrow || (motion.bars !== false && w >= 520) !== bars;
    };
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
      if (scope.alive) {
        relayout();
        snap();
      }
    });
    if (tabs) setTabState(0);
    for (const L of locs) setToday(L);
    layout();
    for (const L of locs) placeLit(L);
    snap();
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const first = () => (tabs ? locs[cur] : locs[0]) || null;
    function applyOverride(next) {
      override = next;
      for (const L of locs) setToday(L);
    }
    function posFor(key) {
      const vh = window.innerHeight, L = first();
      let y;
      if (key === "head" || !L) y = docTop(head) - 0.2 * vh;
      else if (key === "info") y = docTop(tabs ? stackL : L.lp) - 0.25 * vh;
      else {
        const c = tabs ? stackR : L.card;
        y = docTop(c) + Math.min(c.offsetHeight, vh) / 2 - 0.5 * vh;
      }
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
      closeMap(true);
      if (tabs) select(0, "instant");
      const t = PREVIEW_TIME[key];
      applyOverride(t ? { day: t[0], min: t[1] } : null);
      const y = posFor(key);
      if (key === "map-open" && first()) openMap(first(), { instant: true, focus: false, anchor: y });
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      settleAll();
      closeMap(true);
      applyOverride(null);
      let y;
      const m = /^locations\.(\d+)\.?(.*)$/.exec(key);
      const L = m ? locs[Number(m[1])] : null;
      if (L) {
        if (tabs) select(L.k, "instant");
        const vh = window.innerHeight, sub = m[2];
        if (/^map/.test(sub)) y = docTop(L.mapb) - 0.22 * vh;
        else if (/^(hours|hoursNote|tz)/.test(sub)) y = docTop(L.card) + Math.min(L.card.offsetHeight, vh) / 2 - 0.5 * vh;
        else if (/^name/.test(sub) && !tabs && !stacked) y = docTop(L.mapb) - 0.22 * vh;
        else y = docTop(L.lp) - 0.25 * vh;
      } else if (/^(status|closedText|todayText)/.test(key)) y = posFor("hours");
      else if (/^labels/.test(key)) y = posFor("info");
      else y = posFor("head");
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
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);

  // components/today-lit-hours-contact/src/index.js
  var defaults = {
    "eyebrow": "Visit",
    "heading": "Come find us",
    "intro": "Bread from seven, coffee all morning, and a small supper menu three nights a week.",
    "labels": {
      "address": "Address",
      "phone": "Phone",
      "email": "Email"
    },
    "closedText": "Closed",
    "todayText": "Today",
    "status": {
      "open": "Open now · until {time}",
      "later": "Closed now · opens {time}",
      "next": "Closed now · opens {day} {time}"
    },
    "a11y": {
      "hours": "Opening hours",
      "mapOpen": "Enlarge map",
      "map": "Map of {name}",
      "mapClose": "Close map"
    },
    "locations": [
      {
        "name": "Linden Row",
        "address": "48 Linden Row\nHollis Quarter\nPortland, OR 97214",
        "mapText": "Open in Maps ↗",
        "mapLink": "#",
        "phone": "(503) 555-0148",
        "email": "hello@secondrise.example",
        "extra": {
          "label": "Getting here",
          "value": "Two minutes from Linden Station. Bike racks out front; street parking is free after 6 pm."
        },
        "tz": "America/Los_Angeles",
        "hours": {
          "mon": "closed",
          "tue": "7:00-15:00",
          "wed": "7:00-15:00",
          "thu": "7:00-15:00, 18:00-22:00",
          "fri": "7:00-15:00, 18:00-22:00",
          "sat": "8:00-15:00, 18:00-22:00",
          "sun": "8:00-14:00"
        },
        "hoursNote": "Supper is by reservation, Thursday to Saturday. Holiday hours are posted a week ahead.",
        "cta1": {
          "text": "Reserve supper",
          "link": "#"
        },
        "cta2": {
          "text": "Get directions",
          "link": "#"
        },
        "map": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        }
      }
    ],
    "style": {
      "paper": "#f5efe3",
      "ink": "#1e3328",
      "muted": "#56635b",
      "line": "#d8cfbd",
      "line2": "#b3a993",
      "accent": "#a83d26",
      "surface": "#ece4d4",
      "tint": "#ecdacc",
      "base": "#faf8f4",
      "text": "#1a1c21",
      "subtle": "#5d616b",
      "rule": "#dcd8d0",
      "highlight": "#a4572a"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 18,
      "mirror": false,
      "locations": "tabs",
      "clock": "12h",
      "weekStart": "mon",
      "bars": true,
      "barStart": 6,
      "barEnd": 24,
      "mapTone": false,
      "today": "auto",
      "now": ""
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-today-lit-hours-contact",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "intro", "maxLength": 180 }, { "path": "labels.address", "maxLength": 16 }, { "path": "labels.phone", "maxLength": 16 }, { "path": "labels.email", "maxLength": 16 }, { "path": "closedText", "maxLength": 16 }, { "path": "todayText", "maxLength": 10 }, { "path": "status.open", "maxLength": 48 }, { "path": "status.later", "maxLength": 48 }, { "path": "status.next", "maxLength": 48 }, { "path": "locations.0.name", "maxLength": 32, "required": true }, { "path": "locations.0.address", "maxLength": 120, "required": true }, { "path": "locations.0.mapText", "maxLength": 24 }, { "path": "locations.0.phone", "maxLength": 24 }, { "path": "locations.0.email", "maxLength": 48 }, { "path": "locations.0.extra.label", "maxLength": 20 }, { "path": "locations.0.extra.value", "maxLength": 140 }, { "path": "locations.0.tz", "maxLength": 40 }, { "path": "locations.0.hours.mon", "maxLength": 40 }, { "path": "locations.0.hours.tue", "maxLength": 40 }, { "path": "locations.0.hours.wed", "maxLength": 40 }, { "path": "locations.0.hours.thu", "maxLength": 40 }, { "path": "locations.0.hours.fri", "maxLength": 40 }, { "path": "locations.0.hours.sat", "maxLength": 40 }, { "path": "locations.0.hours.sun", "maxLength": 40 }, { "path": "locations.0.hoursNote", "maxLength": 120 }, { "path": "locations.0.cta1.text", "maxLength": 26 }, { "path": "locations.0.cta2.text", "maxLength": 26 }, { "path": "a11y.hours", "maxLength": 32 }, { "path": "a11y.mapOpen", "maxLength": 32 }, { "path": "a11y.map", "maxLength": 48 }, { "path": "a11y.mapClose", "maxLength": 32 }],
    links: [{ "path": "locations.0.mapLink", "maxLength": 600 }, { "path": "locations.0.cta1.link", "maxLength": 600 }, { "path": "locations.0.cta2.link", "maxLength": 600 }],
    slots: [{ "path": "locations.0.map", "width": 1600, "height": 1e3, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 32 }, { "path": "motion.barStart", "type": "range", "min": 0, "max": 12 }, { "path": "motion.barEnd", "type": "range", "min": 14, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
