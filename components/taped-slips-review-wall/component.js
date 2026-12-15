/*! taped-slips-review-wall · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TapedSlipsReviewWall = (() => {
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

  // components/taped-slips-review-wall/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/taped-slips-review-wall/src/runtime/scope.js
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

  // components/taped-slips-review-wall/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/taped-slips-review-wall/src/runtime/media.js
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

  // components/taped-slips-review-wall/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/taped-slips-review-wall/src/runtime/form.js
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

  // components/taped-slips-review-wall/src/runtime/element.js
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

  // components/taped-slips-review-wall/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
  var inOutSine = (t) => 0.5 - Math.cos(Math.PI * t) / 2;

  // components/taped-slips-review-wall/src/effect.js
  var MAX_REVIEWS = 24;
  var MAX_TOPICS = 8;
  var A11Y_KEYS = ["rated", "filter", "countOne", "count", "showing"];
  var SPANS = [["summary", 0.142, 0.489], ["wall", 0.489, 1.814], ["foot", 1.814, 2.076]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { "all-set": ["wall", 0.3], landing: ["wall", 0.05], "slip-hover": ["wall", 0.1], filtered: ["wall", 0.15], turned: ["wall", 0.2] };
  var TIMED_MS = 900;
  var TIMED_STEP = 220;
  var FILL_MS = 1100;
  var FILL_AT = 220;
  var TEXT_MS = 520;
  var TEXT_STEP = 70;
  var FOOT_MS = 460;
  var FOOT_STEP = 80;
  var FLIP_MS = 320;
  var FLIP_STEP = 28;
  var FLIP_MAX = 8;
  var FLIP_HOLD = 90;
  var PEEL_MS = 200;
  var SLIDE_MS = 400;
  var SLIDE_STEP = 25;
  var REROLL_MS = 360;
  var NUDGE_MS = 300;
  var POLL = 150;
  var STALL = 100;
  var SHOW_AT = 0.2;
  var GAP = 28;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var SLIDE_EASE = "cubic-bezier(.25,.8,.25,1)";
  var PEEL_EASE = "cubic-bezier(.4,0,.7,.4)";
  var FLIP_BEZ = [0.45, 0, 0.2, 1];
  var FLIP_EASE = `cubic-bezier(${FLIP_BEZ.join(",")})`;
  var TILTS = [-1.6, 1.1, -0.6, 1.8, -1.2, 0.5];
  var ROW_TILTS = [-0.45, 0.3, -0.2, 0.5];
  var outBack = (t) => {
    const c1 = 3.3, c3 = c1 + 1, u = t - 1;
    return 1 + c3 * u * u * u + c1 * u * u;
  };
  function timeAt(bez, y) {
    const [x1, y1, x2, y2] = bez, at = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
    for (let i = 0; i <= 200; i++) {
      const t = i / 200;
      if (at(y1, y2, t) >= y) return at(x1, x2, t);
    }
    return 1;
  }
  var FLIP_HALF = timeAt(FLIP_BEZ, 0.5);
  var DEF = {
    wall: "#1f4434",
    onWall: "#f7efdc",
    onWallMuted: "#c9d3c2",
    slip1: "#fbf5e6",
    slip2: "#f6dfa6",
    slip3: "#f3cdbd",
    ink: "#2a2620",
    muted: "#5e564a",
    line: "#d9cdb4",
    replyBg: "#efe6d0",
    tape1: "#e9b949",
    tape2: "#9cc9b4",
    star: "#d4552b",
    starOff: "#d8ccb4",
    accent: "#f08a3c",
    onAccent: "#2a2620",
    base: "#f7f4ee",
    text: "#1d1b17",
    subtle: "#6b665c",
    rule: "#d9d3c7",
    highlight: "#c2410c",
    surface: "#ffffff"
  };
  var COLOUR_KEYS = Object.keys(DEF);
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
  var hexOf = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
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
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var crowd = (list) => Math.max(...list.map((a) => list.filter((b) => dist(a, b) < 28).length));
  var toHsl = ([r, g, b]) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  };
  var fromHsl = ([h, s, l]) => {
    h = (h % 360 + 360) % 360 / 360;
    if (!s) return [l, l, l].map((v) => v * 255);
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = (t) => {
      t = (t + 1) % 1;
      return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
    };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => v * 255);
  };
  var rot = (rgb, deg, sat = 1) => {
    const [h, s, l] = toHsl(rgb);
    return fromHsl([h + deg, clamp(s * sat, 0, 1), l]);
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const base = get("base"), text = get("text");
    let wl, ow, owm, slips, ink0, mu0, ln0, rb, tapes, st, off, ac, oa0;
    if (palette === "theme") {
      const light = luminance(base) > luminance(text);
      ac = get("highlight");
      wl = light ? mixRgb(ac, text, 0.45) : mixRgb(ac, base, 0.18);
      if (contrast(wl, base) < 1.25) wl = mixRgb(light ? text : WHITE, wl, 0.3);
      ow = lift(best(wl, [base, text]), wl, 7);
      owm = mixRgb(ow, wl, 0.7);
      const s1 = light ? mixRgb(WHITE, base, 0.4) : mixRgb(WHITE, base, 0.88);
      slips = [s1, mixRgb(ac, s1, 0.22), mixRgb(rot(ac, 40), s1, 0.22)];
      ink0 = best(s1, [text, base]);
      mu0 = mixRgb(ink0, s1, 0.4);
      ln0 = mixRgb(ink0, s1, 0.18);
      rb = mixRgb(ink0, s1, 0.06);
      tapes = [mixRgb(ac, s1, 0.6), mixRgb(rot(ac, 150, 0.7), s1, 0.6)];
      st = ac;
      off = mixRgb(ink0, s1, 0.18);
      oa0 = [ink0, s1];
    } else {
      wl = get("wall");
      slips = ["slip1", "slip2", "slip3"].map(get);
      st = get("star");
      if (crowd(slips) >= 2) {
        const seed = slips[0];
        const s1 = mixRgb(WHITE, seed, 0.78);
        slips = [s1, mixRgb(WHITE, seed, 0.9), mixRgb(st, s1, 0.16)];
      }
      ow = get("onWall");
      owm = get("onWallMuted");
      ink0 = get("ink");
      mu0 = get("muted");
      ln0 = get("line");
      rb = get("replyBg");
      tapes = ["tape1", "tape2"].map(get);
      off = get("starOff");
      ac = get("accent");
      oa0 = [get("onAccent"), ink0, slips[0]];
    }
    for (const s of slips) if (contrast(wl, s) < 3) wl = lift(wl, s, 3);
    ow = contrast(ow, wl) >= 7 ? ow : lift(best(wl, [ow, base, text, slips[0]]), wl, 7);
    owm = contrast(owm, wl) >= 4.5 && sameSide(owm, wl, ow) && contrast(owm, wl) < contrast(ow, wl) ? owm : lift(mixRgb(ow, wl, 0.72), wl, 4.5);
    const inks = slips.map((s) => contrast(ink0, s) >= 7 ? ink0 : lift(best(s, [ink0, text, base, ow]), s, 7));
    const mutes = slips.map((s, i) => contrast(mu0, s) >= 4.5 && sameSide(mu0, s, inks[i]) ? mu0 : lift(mixRgb(inks[i], s, 0.62), s, 4.5));
    const ln = within(ln0, slips[0], 1.08, 2.6) && sameSide(ln0, slips[0], inks[0]) ? ln0 : mixRgb(inks[0], slips[0], 0.18);
    if (!sameSide(rb, inks[0], slips[0]) || contrast(rb, slips[0]) > 1.6) rb = mixRgb(inks[0], slips[0], 0.06);
    const ri = contrast(ink0, rb) >= 7 ? ink0 : lift(best(rb, [ink0, text, base]), rb, 7);
    const rm = contrast(mu0, rb) >= 4.5 && sameSide(mu0, rb, ri) ? mu0 : lift(mixRgb(ri, rb, 0.62), rb, 4.5);
    tapes = tapes.map((t) => Math.min(...slips.map((s) => dist(s, t))) < 28 ? mixRgb(inks[0], t, 0.28) : t);
    for (const s of slips) if (contrast(st, s) < 2) st = lift(st, s, 2);
    if (Math.min(...slips.map((s) => dist(s, off))) < 18) off = mixRgb(inks[0], slips[0], 0.2);
    const bst = contrast(st, wl) >= 1.6 ? st : lift(st, wl, 2);
    const boff = contrast(off, wl) >= 1.6 && dist(off, bst) >= 28 ? off : mixRgb(ow, wl, 0.35);
    if (contrast(ac, wl) < 2) ac = lift(ac, wl, 2.2);
    const oa = lift(best(ac, [...oa0, ow, wl]), ac, 4.5);
    const out = { wl, ow, owm, ln, rb, ri, rm, st, off, bst, boff, ac, oa };
    slips.forEach((s, i) => {
      out[`s${i + 1}`] = s;
      out[`i${i + 1}`] = inks[i];
      out[`m${i + 1}`] = mutes[i];
      out[`c${i + 1}`] = mixRgb(s, inks[i], 0.86);
      const back = mixRgb(inks[i], s, 0.07);
      out[`b${i + 1}`] = back;
      out[`bm${i + 1}`] = contrast(mutes[i], back) >= 4.5 ? mutes[i] : lift(mutes[i], back, 4.5);
    });
    tapes.forEach((t, i) => {
      out[`t${i + 1}`] = t;
      out[`n${i + 1}`] = lift(best(t, [inks[0], slips[0]]), t, 4.5);
      out[`re${i + 1}`] = contrast(t, wl) < 1.6 ? slips[0] : mixRgb(inks[0], t, 0.15);
      out[`rh${i + 1}`] = mixRgb(WHITE, t, 0.35);
    });
    const core = mixRgb(inks[1], slips[1], 0.22);
    out.rc = core;
    out.rk = mixRgb(inks[1], core, 0.45);
    out.sh = mixRgb(BLACK, wl, 0.6);
    return Object.fromEntries(Object.entries(out).map(([key, value]) => [key, hexOf(value)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", "Cascadia Mono", Consolas, monospace))';
  var RAW = COLOUR_KEYS.map((key) => "--" + key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()));
  var rawCss = () => {
    let out = "", i = 0;
    for (let n = 0; n < RAW.length; n += 4, i++) {
      const [a, b, c, d] = RAW.slice(n, n + 4);
      out += `.raw i:nth-child(${i + 1}){border-top-color:var(${a})${b ? `;border-right-color:var(${b})` : ""}${c ? `;border-bottom-color:var(${c})` : ""}${d ? `;border-left-color:var(${d})` : ""}}
`;
    }
    return out;
  };
  var RAW_COUNT = Math.ceil(RAW.length / 4);
  var TEAR = "polygon(0 0,calc(100% - 2px) 0,100% 12%,calc(100% - 6px) 26%,calc(100% - 1px) 41%,calc(100% - 8px) 55%,calc(100% - 2px) 68%,calc(100% - 5px) 82%,100% 92%,calc(100% - 3px) 100%,0 100%,4px 83.3%,0 66.7%,4px 50%,0 33.3%,4px 16.7%)";
  var css = `
.root{container-type:inline-size}
.root :focus-visible{outline:2px solid var(--k-ow);outline-offset:3px}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;overflow-x:clip;background-color:var(--k-wl);color:var(--k-ow);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px)}
.chapter.narrow{padding-inline:16px}
.raw{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;pointer-events:none}
.raw i{display:block;inline-size:0;block-size:0;border:0 solid}
${rawCss()}
.sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.wrap{max-inline-size:1240px;margin:0 auto}
.nw{overflow:hidden;padding:.14em .1em .2em;margin:-.14em -.1em -.2em}
.top{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);column-gap:24px;align-items:end}
.top.solo{grid-template-columns:minmax(0,1fr)}
.narrow .top{display:block}
.eyebrow{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-owm);overflow-wrap:anywhere}
.heading{margin:0;font:400 clamp(40px,5cqi,72px)/1.02 ${DISPLAY};letter-spacing:-.01em;color:var(--k-ow);overflow-wrap:anywhere;text-wrap:balance}
.narrow .heading{font-size:36px;line-height:1.05}
.intro{margin:16px 0 0;max-inline-size:520px;font:400 18px/1.55 ${BODY};color:var(--k-owm);overflow-wrap:anywhere}
.narrow .intro{font-size:16px}
.score{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:12px 18px;min-inline-size:0}
.narrow .score{justify-content:flex-start;margin-top:24px;gap:14px}
.sn{margin:0;font:400 clamp(72px,8cqi,128px)/.9 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-ow);white-space:nowrap}
.narrow .sn{font-size:64px}

.sn.long{max-inline-size:100%;font-size:clamp(44px,4.6cqi,72px);line-height:1;white-space:normal;overflow-wrap:anywhere;text-align:right}
.narrow .sn.long{font-size:44px;text-align:left}
.side{display:flex;flex-direction:column;gap:8px;min-inline-size:0}
.big{position:relative;inline-size:146px;block-size:26px}
.narrow .big{inline-size:116px;block-size:20px}
.big .row{position:absolute;inset:0;display:flex;gap:4px}
.big .bs{flex:none;inline-size:26px;block-size:26px}
.narrow .big .bs{inline-size:20px;block-size:20px}
.big svg{display:block;inline-size:100%;block-size:100%}
.big .off path{fill:var(--k-boff)}
.big .band{clip-path:inset(0 var(--cut) 0 0)}
.big .band path{fill:var(--k-bst)}
.sno{margin:0;max-inline-size:220px;font:400 15px/1.4 ${BODY};color:var(--k-owm);overflow-wrap:anywhere}
.narrow .sno{font-size:14px}
.chips{position:relative;margin-top:calc(36px * var(--k-d))}
.cg{display:flex;flex-wrap:wrap;gap:10px 10px;padding:8px 0 4px}
.narrow .chips>.nw{margin:-.14em -16px -.2em;padding:.14em 0 .2em}
.narrow .cg{flex-wrap:nowrap;overflow-x:auto;scroll-snap-type:x proximity;scroll-padding-inline:16px;padding:8px 40px 6px 16px;scrollbar-width:none}
.narrow .cg::-webkit-scrollbar{display:none}
.narrow .chips::after{content:"";position:absolute;right:-16px;top:0;bottom:0;inline-size:24px;pointer-events:none;background-image:linear-gradient(90deg,transparent,var(--k-wl))}
.chip{position:relative;flex:none;display:inline-flex;align-items:center;block-size:36px;box-sizing:border-box;margin:0;padding:0 16px;
  border:1.5px solid var(--k-ow);border-radius:999px;background-color:transparent;color:var(--k-ow);font:500 13px/1 ${MONO};text-align:left;cursor:pointer;
  scroll-snap-align:start;-webkit-tap-highlight-color:transparent;transition:color .2s,border-color .2s}
.chip[aria-checked="true"]{background-color:var(--k-ac);border-color:var(--k-ac);color:var(--k-oa)}
.chip .cv{position:absolute;inset:-1px;border-radius:inherit;background-color:var(--k-wl);clip-path:inset(0 0 0 100%);pointer-events:none}
.chip .cn,.chip .cc{position:relative}
.chip .cn{white-space:nowrap}
.chip .cc{display:inline-block;margin:-8px 0 0 6px;font:500 11px/1 ${MONO};color:var(--k-owm);white-space:nowrap}
.chip[aria-checked="true"] .cc{color:var(--k-oa)}
.hv .chip[aria-checked="false"]:hover{border-color:var(--k-ac)}
.wallbox{position:relative;margin-top:calc(48px * var(--k-d))}
.nochips .wallbox{margin-top:calc(64px * var(--k-d))}
.slips{position:relative;list-style:none;margin:0;padding:0}
.it{position:absolute;left:0;top:0;margin:0;padding:0;z-index:1}
.it.off{block-size:0;overflow:hidden;clip-path:inset(50%);margin:0;z-index:0;pointer-events:none}
.it.peel{z-index:0;pointer-events:none}
.hv .it.set:hover,.it.set:focus-within,.it.lift{z-index:3}

.shd{position:absolute;inset:0;transform-origin:50% 0;transform:translateY(10px) rotate(var(--rot));opacity:.705;pointer-events:none}
.narrow .shd{transform:translateY(8px) rotate(var(--rot))}
.shd i{position:absolute;inset:26px 14px 14px;border-radius:var(--k-r);background-color:var(--k-sh);box-shadow:0 0 24px 4px var(--k-sh);opacity:.78;
  transition:transform .42s cubic-bezier(.2,.8,.2,1),opacity .42s cubic-bezier(.2,.8,.2,1)}
.slip{position:relative;display:block;transform-origin:50% 0;transform:rotate(var(--rot))}
.card{position:relative;display:block;transform-origin:50% 0;transition:transform .42s cubic-bezier(.2,.8,.2,1)}
.card:focus{outline:none}
.face{position:relative;border-radius:var(--k-r);background-color:var(--ps);color:var(--pi);box-shadow:0 1px 0 var(--pc)}
.back{display:none;position:absolute;inset:0;box-sizing:border-box;border-radius:var(--k-r);background-color:var(--pb);color:var(--pbm);overflow:hidden;
  transform:rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden}
.it.flip .card{transform-style:preserve-3d;transition:none}
.it.flip .face{backface-visibility:hidden;-webkit-backface-visibility:hidden}
.it.flip .back{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px}
.it.faceoff .face{clip-path:inset(50%)}
.it.turned .card{transform:perspective(1100px) rotateY(180deg)}
.narrow .it.turned .card{transform:perspective(800px) rotateY(180deg)}
.bn{font:400 64px/1 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--pbm)}
.btp{max-inline-size:80%;font:500 11px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;text-align:center;color:var(--pbm);overflow-wrap:anywhere}
.br{position:absolute;left:50%;top:0;inline-size:36px;block-size:10px;margin-left:-18px;background-color:color-mix(in srgb,var(--rt) 45%,var(--pb))}

.hv .it.set:hover .card,.it.set:focus-within .card,.it.lift .card{transform:perspective(900px) rotate(calc(var(--rot) * -1)) rotateX(7deg);transition-duration:.36s}
.hv .it.set:hover .shd i,.it.set:focus-within .shd i,.it.lift .shd i{transform:translateY(10px);opacity:1;transition-duration:.36s}
.still .card,.still .shd i{transition:none}
.still.hv .it.set:hover .card,.still .it.set:focus-within .card,.still .it.lift .card{transform:rotate(calc(var(--rot) * -1))}
.still.hv .it.set:hover .shd i,.still .it.set:focus-within .shd i,.still .it.lift .shd i{transform:none;opacity:.78}
.sb{padding:28px 26px 24px}
.narrow .sb{padding:22px 20px 20px}
.r1{display:flex;align-items:center;gap:10px;min-block-size:16px}
.stars{display:flex;align-items:center;gap:3px;flex:none}
.st{position:relative;flex:none;inline-size:16px;block-size:16px}
.st svg{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%}
.st .off path{fill:var(--k-off)}
.st .on path{fill:var(--k-st)}
.num{flex:none;font:500 11px/1 ${MONO};font-variant-numeric:tabular-nums;color:var(--pm)}
.numbox{inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%)}
.src{margin-left:auto;min-inline-size:0;display:flex;align-items:center;gap:6px;font:500 11px/1.3 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--pm);text-align:right;overflow-wrap:anywhere}
.src::before{content:"";flex:none;inline-size:4px;block-size:4px;border-radius:50%;background-color:var(--pm)}
.ttl{margin:12px 0 0;font:400 22px/1.15 ${DISPLAY};color:var(--pi);overflow-wrap:anywhere;hyphens:auto}
.narrow .ttl{font-size:20px}
.qt{margin:10px 0 0;font:400 16.5px/1.55 ${BODY};color:var(--pi);overflow-wrap:anywhere;hyphens:auto;white-space:pre-line}
.narrow .qt{font-size:15.5px}
.who{display:flex;align-items:center;gap:10px;margin-top:18px;padding-top:14px;border-top:1px solid var(--k-ln)}
.stamp{flex:none;display:grid;place-items:center;inline-size:34px;block-size:34px;box-sizing:border-box;border:1.5px solid var(--pi);border-radius:50%;
  font:500 12px/1 ${MONO};letter-spacing:.02em;text-transform:uppercase;color:var(--pi)}
.wn{display:flex;flex-direction:column;gap:3px;min-inline-size:0;flex:1}
.nm{font:600 15px/1.25 ${BODY};color:var(--pi);overflow-wrap:anywhere}
.dt{font:500 12px/1.25 ${MONO};color:var(--pm);overflow-wrap:anywhere}
.tag{flex:none;max-inline-size:45%;box-sizing:border-box;padding:4px 8px;border:1px solid var(--k-ln);border-radius:999px;
  font:500 10.5px/1.1 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--pm);overflow-wrap:anywhere}
.reply{position:relative}
.tear{block-size:20px;margin:0 14px;background-image:linear-gradient(90deg,var(--k-ln) 50%,transparent 50%);background-size:8px 1px;background-repeat:repeat-x;background-position:0 50%}
.rb{padding:16px 26px 18px;border-radius:0 0 var(--k-r) var(--k-r);background-color:var(--k-rb);color:var(--k-ri)}
.narrow .rb{padding:14px 20px 16px}
.rl{display:block;font:500 11px/1.35 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-rm);overflow-wrap:anywhere}
.rt{margin:6px 0 0;font:italic 400 14.5px/1.5 ${BODY};color:var(--k-ri);overflow-wrap:anywhere}
.rlbox{block-size:0;overflow:hidden;clip-path:inset(50%)}

.it.off *,.more.shut *,.rlbox *,.numbox *{font-size:0!important;line-height:0!important}

.tapes{position:absolute;left:0;top:0;inline-size:100%;block-size:0;z-index:5;pointer-events:none}
.tr{position:absolute;left:0;top:0;block-size:26px;transform-origin:0 13px}
.narrow .tr{block-size:22px;transform-origin:0 11px}
.tw{position:absolute;left:0;top:0;block-size:100%;overflow:hidden}
.tin{position:absolute;left:0;top:0;block-size:100%;background-color:var(--rt);clip-path:${TEAR};
  background-image:linear-gradient(180deg,rgb(255 255 255 / .16),rgb(255 255 255 / 0) 45%,rgb(0 0 0 / .06))}
.tin .hl{position:absolute;left:8px;right:12px;top:5px;block-size:2px;background-color:color-mix(in srgb,#ffffff 30%,var(--rt))}
.narrow .tin .hl{top:4px}
.no{position:absolute;top:50%;font:500 11px/1 ${MONO};letter-spacing:.12em;color:var(--rn);transform:translate(-50%,-50%) rotate(-2deg);white-space:nowrap}
.no.mute{color:var(--k-m1)}
.roll{position:absolute;opacity:0;pointer-events:none}
.roll svg{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%;overflow:visible}
.rsh{position:absolute;inset:12% -6% -12% 12%;border-radius:50%;background-image:radial-gradient(closest-side,rgb(0 0 0 / .28),rgb(0 0 0 / .2) 55%,rgb(0 0 0 / 0))}
.rg{fill:var(--rt);stroke:var(--re);stroke-width:var(--rew);vector-effect:non-scaling-stroke}
.rw{fill:none;stroke:var(--re);stroke-width:1;vector-effect:non-scaling-stroke;opacity:.35}
.rc{fill:var(--k-rc)}
.rhl{fill:none;stroke:var(--rh);stroke-width:2;stroke-linecap:round;vector-effect:non-scaling-stroke}
.rtab{fill:var(--rt);stroke:var(--re);stroke-width:var(--rew);vector-effect:non-scaling-stroke;stroke-linejoin:round}
.rtk{fill:none;stroke:var(--k-rk);stroke-width:1.6;stroke-linecap:round;vector-effect:non-scaling-stroke}
.rm{transform-origin:50% 50%}
.tr.near .tw,.tr.near .tin,.tr.near .roll,.tr.near .rm,.it.near .slip,.it.near .shd{will-change:transform}
.more{display:flex;justify-content:center;margin-top:calc(40px * var(--k-d))}
.more.shut{block-size:0;margin:0;overflow:hidden;clip-path:inset(50%)}
.morebtn{display:inline-flex;align-items:center;justify-content:center;block-size:44px;max-inline-size:100%;box-sizing:border-box;padding:0 22px;
  border:1.5px solid var(--k-ow);border-radius:999px;background-color:transparent;color:var(--k-ow);font:500 13px/1.2 ${MONO};cursor:pointer;overflow-wrap:anywhere}
.hv .morebtn:hover{border-color:var(--k-ac)}
.narrow .morebtn{inline-size:100%}
.foot{display:flex;align-items:center;justify-content:space-between;gap:24px 40px;flex-wrap:wrap;margin-top:calc(88px * var(--k-d));min-block-size:24px}
.narrow .foot{flex-direction:column;align-items:stretch;gap:24px;margin-top:calc(64px * var(--k-d))}
.fn{margin:0;max-inline-size:620px;font:400 clamp(22px,2cqi,30px)/1.25 ${DISPLAY};color:var(--k-ow);overflow-wrap:anywhere}
.narrow .fn{font-size:22px}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.btns .nw{padding:4px 4px 8px;margin:-4px -4px -8px}
.narrow .btns{flex-direction:column;align-items:stretch}
.cta,.cta2{display:inline-flex;align-items:center;justify-content:center;gap:10px;block-size:52px;max-inline-size:100%;box-sizing:border-box;padding:0 26px;border-radius:999px;
  font:600 15px/1.2 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transition:transform .16s cubic-bezier(.2,.8,.2,1)}
.narrow .cta,.narrow .cta2{inline-size:100%}
.cta{background-color:var(--k-ac);color:var(--k-oa)}
.cta2{border:1.5px solid var(--k-ow);background-color:transparent;color:var(--k-ow)}
.ic{flex:none;inline-size:12px;block-size:12px;overflow:visible;transition:transform .2s cubic-bezier(.2,.8,.2,1)}
.ic path{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.hv a.cta:hover,a.cta:focus-visible{transform:translateY(-2px)}
.hv a.cta:hover .ic,a.cta:focus-visible .ic{transform:rotate(-12deg)}
.hv a.cta2:hover .ic,a.cta2:focus-visible .ic{transform:translateX(3px)}
a.cta:active,a.cta2:active{transform:translateY(1px);transition-duration:.06s}
.still .cta,.still .cta2,.still .ic,.still .chip{transition-duration:.06s}
.pend .rz{transform:translateY(14px)}
.still *,.still *::before,.still *::after{animation:none!important}
`;
  var filled = (value) => String(value ?? "").trim().length > 0;
  var trim = (value) => String(value ?? "").trim();
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var STAR = "M12 1.6l3.15 6.4 7.05 1.03-5.1 4.97 1.2 7.02L12 17.7l-6.3 3.32 1.2-7.02-5.1-4.97 7.05-1.03z";
  var starSvg = (cls, style = "") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"${style ? ` style="${style}"` : ""}><path d="${STAR}"/></svg>`;
  var PENCIL = '<svg class="ic" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 10l.6-2.6L8.4 1.6l2 2-5.8 5.8z M7.3 2.7l2 2"/></svg>';
  var ARROW = '<svg class="ic" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M1.5 6h8.5 M6.8 2.6 10.2 6 6.8 9.4"/></svg>';
  var ROLL_BODY = '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path class="rg" fill-rule="evenodd" d="M.5 50A49.5 49.5 0 1 0 99.5 50A49.5 49.5 0 1 0 .5 50ZM20 50A30 30 0 1 0 80 50A30 30 0 1 0 20 50Z"/><circle class="rw" cx="50" cy="50" r="43"/><circle class="rw" cx="50" cy="50" r="36.5"/><path class="rc" fill-rule="evenodd" d="M20 50A30 30 0 1 0 80 50A30 30 0 1 0 20 50ZM29 50A21 21 0 1 0 71 50A21 21 0 1 0 29 50Z"/><path class="rhl" d="M10.53 35.64A42 42 0 0 1 42.71 8.64"/></svg>';
  var ROLL_MARK = '<svg class="rm" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path class="rtab" d="M94.86 29.08L103 21.5L108 29L98.42 39.71Z"/><path class="rtk" d="M50 22V28M69.05 61L74.25 64M30.95 61L25.75 64"/></svg>';
  var ratingOf = (value) => {
    const m = /^\s*(\d(?:[.,]\d+)?)\s*$/.exec(String(value ?? ""));
    if (!m) return null;
    const v = Number(m[1].replace(",", "."));
    return v >= 0 && v <= 5 ? v : null;
  };
  var initials = (name) => trim(name).split(/\s+/).filter((w) => /^[\p{L}\p{N}]/u.test(w)).slice(0, 2).map((w) => [...w][0]).join("");
  var chars = (value) => [...trim(value)].length;
  function shares(list, n) {
    const w = list.map((it) => clamp(Math.sqrt(it.len), 6, 22));
    const sum = w.reduce((a, b) => a + b, 0);
    const raw = w.map((v) => v / sum);
    const [lo, hi] = n === 3 ? [0.27, 0.41] : [0.4, 0.6];
    const cut = raw.map((s) => clamp(s, lo, hi));
    const free = cut.map((s, i) => s === raw[i]);
    const spare = 1 - cut.reduce((a, b) => a + b, 0);
    const pool = cut.reduce((a, s, i) => a + (free[i] ? s : 0), 0);
    const out = cut.map((s, i) => free[i] && pool > 0 ? clamp(s + spare * s / pool, lo, hi) : s);
    const total = out.reduce((a, b) => a + b, 0);
    return out.map((s) => s / total);
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 4, 0, 16);
    const tiltOn = motion.tilt !== false, filterOn = motion.filter !== false, numberOn = motion.starsNumber !== false;
    const two = motion.columns === "two";
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const initialWide = Math.round(clamp(Number(motion.initial) || 9, 6, 24));
    const initialN = narrow ? Math.max(1, Math.round(initialWide * 2 / 3)) : initialWide;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `tsr${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const pageLang = (() => {
      try {
        return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
      } catch {
        return "en";
      }
    })();
    const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
    const twoDigit = new Intl.NumberFormat(pageLang, { minimumIntegerDigits: 2, useGrouping: false });
    const T = (key) => trim(config.a11y?.[key]);
    const fillT = (t, vals) => t.replace(/{(n|total)}/g, (m, k) => k in vals ? typeof vals[k] === "number" ? numFmt.format(vals[k]) : String(vals[k]) : m);
    const ratedStr = (v) => fillT(T("rated"), { n: v });
    const countStr = (n) => fillT(plural.select(n) === "one" && T("countOne") || T("count") || T("countOne"), { n }) || numFmt.format(n);
    const countWords = (n) => fillT(plural.select(n) === "one" && T("countOne") || T("count") || T("countOne"), { n });
    const TH = narrow ? 22 : 26, D = narrow ? 46 : 68, PERSP = narrow ? 800 : 1100;
    const FLOAT_Y = narrow ? 8 : 14, FLOAT_R = narrow ? 1 : 1.6, FLOAT_S = narrow ? 0.03 : 0.05, SH_Y0 = narrow ? 8 : 10, SH_YK = narrow ? 14 : 22;
    const WIN_TOP = narrow ? 0.92 : 0.95, WIN_LEN = narrow ? 0.34 : 0.42;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${narrow ? Math.round(radius * 0.75) : radius}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    const raw = hidden(make("div", "raw"));
    for (let i = 0; i < RAW_COUNT; i++) raw.append(make("i"));
    chapter.append(raw);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const windowed = (tag, cls, path) => {
      const w = make("div", "nw");
      const el = ctx.text(tag, `${cls} rz`, path);
      w.append(el);
      return { w, el };
    };
    const summary = make("header", "summary");
    summary.dataset.actBlock = "summary";
    const top = make("div", "top");
    const left = make("div", "left");
    const headRise = [];
    if (filled(config.eyebrow)) {
      const p = windowed("p", "eyebrow", "eyebrow");
      left.append(p.w);
      headRise.push(p.el);
    }
    const hd = windowed("h2", "heading", "heading");
    hd.el.id = `${id}-h`;
    left.append(hd.w);
    headRise.push(hd.el);
    if (filled(config.intro)) {
      const p = windowed("p", "intro", "intro");
      left.append(p.w);
      headRise.push(p.el);
    }
    top.append(left);
    const scoreValue = ratingOf(config.score);
    const big = { el: null, offs: [], ons: [], cut: 0, width: 0, px: 0, size: 0, gap: 4, lock: false, anim: null, last: NaN, hop: [] };
    if (filled(config.score)) {
      const box = make("div", "score");
      const n = windowed("p", "sn", "score");
      if (chars(config.score) > 4) n.el.classList.add("long");
      box.append(n.w);
      headRise.push(n.el);
      const side = make("div", "side");
      if (scoreValue !== null) {
        const size = narrow ? 20 : 26, gap = 4;
        big.width = 5 * size + 4 * gap;
        const full = Math.floor(scoreValue), part = scoreValue - full;
        const px = Math.min(big.width, full * (size + gap) + part * size);
        big.cut = Math.max(0, big.width - px);
        big.px = px;
        big.size = size;
        big.gap = gap;
        big.el = make("div", "big");
        big.el.setAttribute("role", "img");
        if (ratedStr(scoreValue)) big.el.setAttribute("aria-label", ratedStr(scoreValue));
        big.el.style.setProperty("--cut", `${big.cut.toFixed(1)}px`);
        const offRow = hidden(make("div", "row off")), onRow = hidden(make("div", "row band"));
        for (let i = 0; i < 5; i++) {
          const a = make("span", "bs");
          a.innerHTML = starSvg("");
          offRow.append(a);
          big.offs.push(a);
          const b = make("span", "bs");
          b.innerHTML = starSvg("");
          onRow.append(b);
          big.ons.push(b);
        }
        big.band = onRow;
        big.el.append(offRow, onRow);
        side.append(big.el);
      }
      if (filled(config.scoreNote)) side.append(ctx.text("p", "sno", "scoreNote"));
      if (side.childElementCount) box.append(side);
      top.append(box);
    } else top.classList.add("solo");
    summary.append(top);
    const reviews = (Array.isArray(config.reviews) ? config.reviews : []).slice(0, MAX_REVIEWS);
    const topics = [];
    const keyOf = (value) => trim(value).toLowerCase();
    reviews.forEach((r, k) => {
      const key = keyOf(r?.topic);
      if (!key) return;
      const found = topics.find((t) => t.key === key);
      if (found) found.count++;
      else topics.push({ key, name: trim(r.topic), k, count: 1 });
    });
    const chipTopics = topics.slice(0, MAX_TOPICS);
    const normQ = (q) => String(q ?? "").toLowerCase().replace(/[\u2018\u2019\u02bc]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, " ").trim();
    const sampleSet = new Set((Array.isArray(ctx.sampleQuotes) ? ctx.sampleQuotes : []).map(normQ));
    const isSample = (q) => /^\s*sample\b/i.test(String(q ?? "")) || sampleSet.has(normQ(q));
    const countsOn = motion.showCounts !== false && reviews.length > 0 && reviews.every((r) => !isSample(r?.quote)) && Boolean(countWords(2) || countWords(1));
    const filterUi = filterOn && topics.length >= 2;
    chapter.classList.toggle("nochips", !filterUi);
    const wallbox = make("div", "wallbox");
    wallbox.dataset.actBlock = "wall";
    const ul = make("ul", "slips");
    ul.setAttribute("aria-labelledby", `${id}-h`);
    const tapesEl = hidden(make("div", "tapes"));
    let replyLabelMarked = false;
    const items = reviews.map((r, k) => {
      const base = `reviews.${k}`;
      const tilt = tiltOn ? narrow ? clamp(TILTS[k % TILTS.length] / 2, -0.9, 0.9) : TILTS[k % TILTS.length] : 0;
      const n = k % 3 + 1;
      const li = make("li", "it set");
      li.style.setProperty("--rot", `${tilt}deg`);
      for (const [v, key] of [["--ps", "s"], ["--pi", "i"], ["--pm", "m"], ["--pc", "c"], ["--pb", "b"], ["--pbm", "bm"]]) li.style.setProperty(v, `var(--k-${key}${n})`);
      const shd = hidden(make("span", "shd"));
      shd.append(make("i"));
      const slip = make("div", "slip");
      const card = make("article", "card");
      card.tabIndex = -1;
      const face = make("div", "face");
      const sb = make("div", "sb");
      const r1 = make("div", "r1");
      const value = ratingOf(r?.stars);
      const lit = [];
      if (value !== null && value > 0) {
        const row = make("span", "stars");
        row.setAttribute("role", "img");
        if (ratedStr(value)) row.setAttribute("aria-label", ratedStr(value));
        for (let i = 0; i < 5; i++) {
          const f = clamp(value - i, 0, 1);
          const s = make("span", f > 0 ? "st lit" : "st");
          s.innerHTML = starSvg("off") + (f > 0 ? starSvg("on", f < 1 ? `clip-path:inset(0 ${((1 - f) * 100).toFixed(1)}% 0 0)` : "") : "");
          row.append(s);
          if (f > 0) lit.push({ i, on: s.lastElementChild, c: {} });
        }
        r1.append(row);
      }
      if (filled(r?.stars)) {
        const num = ctx.text("span", "num", `${base}.stars`);
        if (value !== null && value > 0) hidden(num);
        if (numberOn) r1.append(num);
        else {
          const box = hidden(make("span", "numbox"));
          box.append(num);
          r1.append(box);
        }
      }
      if (filled(r?.source)) r1.append(ctx.text("span", "src", `${base}.source`));
      sb.append(r1);
      if (filled(r?.title)) sb.append(ctx.text("h3", "ttl", `${base}.title`));
      sb.append(ctx.text("p", "qt", `${base}.quote`));
      const who = make("div", "who");
      const stamp = hidden(make("span", "stamp", initials(r?.name)));
      const wn = make("div", "wn");
      wn.append(ctx.text("span", "nm", `${base}.name`));
      if (filled(r?.date)) wn.append(ctx.text("span", "dt", `${base}.date`));
      who.append(stamp, wn);
      if (filled(r?.topic)) who.append(ctx.text("span", "tag", `${base}.topic`));
      sb.append(who);
      face.append(sb);
      let tear = null;
      if (filled(r?.reply)) {
        const reply = make("div", "reply");
        tear = hidden(make("div", "tear"));
        const rb = make("div", "rb");
        const label = make("span", "rl", trim(config.replyLabel) ? String(config.replyLabel) : "");
        if (!replyLabelMarked) {
          ctx.mark(label, "replyLabel");
          replyLabelMarked = true;
        } else {
          label.dataset.fieldCopy = "replyLabel";
          hidden(label);
          rb.append(make("span", "sr-only", String(config.replyLabel ?? "")));
        }
        if (filled(config.replyLabel)) rb.append(label);
        rb.append(ctx.text("p", "rt", `${base}.reply`));
        reply.append(tear, rb);
        face.append(reply);
      }
      const back = hidden(make("div", "back"));
      back.append(make("span", "br"), make("span", "bn", twoDigit.format(k + 1)));
      if (filled(r?.topic)) {
        const tp = make("span", "btp", trim(r.topic));
        tp.dataset.fieldCopy = `${base}.topic`;
        back.append(tp);
      }
      card.append(face, back);
      slip.append(card);
      li.append(shd, slip);
      ul.append(li);
      const len = chars(r?.quote) + 0.6 * chars(r?.title) + 0.8 * chars(r?.reply);
      return {
        k,
        li,
        shd,
        slip,
        card,
        face,
        lit,
        tear,
        tilt,
        sign: k % 2 ? -1 : 1,
        len,
        key: keyOf(r?.topic),
        shown: true,
        x: 0,
        y: 0,
        w: 0,
        h: 0,
        row: null,
        c: {},
        hold: null,
        holdAnim: null,
        lastS: NaN,
        set: true,
        near: false
      };
    });
    if (!replyLabelMarked && items[0] && filled(config.replyLabel)) {
      const box = hidden(make("div", "rlbox"));
      box.append(ctx.text("span", "rl", "replyLabel"));
      items[0].face.append(box);
    }
    wallbox.append(ul, tapesEl);
    const more = hidden(make("div", "more shut"));
    const moreBtn = make("button", "morebtn");
    moreBtn.type = "button";
    moreBtn.disabled = true;
    moreBtn.append(ctx.text("span", "ml", "moreLabel"));
    more.append(moreBtn);
    wallbox.append(more);
    let chipsEl = null;
    const options = [];
    if (filterUi) {
      chipsEl = make("div", "chips");
      const w = make("div", "nw");
      const cg = make("div", "cg rz");
      cg.setAttribute("role", "radiogroup");
      if (T("filter")) cg.setAttribute("aria-label", T("filter"));
      const list = [{ key: "all", name: trim(config.filterAll), count: items.length, k: -1 }, ...chipTopics];
      for (const o of list) {
        const btn = make("button", "chip");
        btn.type = "button";
        btn.setAttribute("role", "radio");
        btn.setAttribute("aria-checked", "false");
        const cv = hidden(make("span", "cv"));
        btn.append(cv);
        const words = countsOn ? countWords(o.count) : "";
        if (o.key === "all") {
          btn.append(ctx.text("span", "cn", "filterAll"));
          if (words) btn.append(make("span", "sr-only", `, ${words}`));
        } else {
          const cn = hidden(make("span", "cn", o.name));
          cn.dataset.fieldCopy = `reviews.${o.k}.topic`;
          btn.append(cn, make("span", "sr-only", words ? `${o.name}, ${words}` : o.name));
        }
        const cc = words ? hidden(make("span", "cc", words)) : null;
        if (cc) btn.append(cc);
        o.el = btn;
        o.cv = cv;
        o.cc = cc;
        cg.append(btn);
        options.push(o);
      }
      w.append(cg);
      chipsEl.append(w);
      summary.append(chipsEl);
      headRise.push(cg);
    }
    const live = make("div", "sr-only");
    live.setAttribute("aria-live", "polite");
    summary.append(live);
    const stash = (path) => {
      const box = hidden(make("span", "stash"));
      box.append(ctx.text("span", "", path));
      return box;
    };
    for (const key of A11Y_KEYS) if (T(key)) chapter.append(stash(`a11y.${key}`));
    const say = (textValue) => {
      live.textContent = textValue;
    };
    const foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    const footRise = [];
    if (filled(config.footnote)) {
      const p = windowed("p", "fn", "footnote");
      foot.append(p.w);
      footRise.push(p.el);
    }
    const ctas = [["writeCta", "cta", PENCIL], ["allCta", "cta2", ARROW]].filter(([key]) => filled(config[key]?.text));
    if (ctas.length) {
      const btns = make("div", "btns");
      for (const [key, cls, icon] of ctas) {
        const href = ctx.href(`${key}.link`);
        const w = make("div", "nw");
        const a = make(href ? "a" : "span", `${cls} rz`);
        if (href) a.href = href;
        a.append(ctx.text("span", "bt", `${key}.text`));
        a.insertAdjacentHTML("beforeend", icon);
        w.append(a);
        btns.append(w);
        footRise.push(a);
      }
      foot.append(btns);
    }
    wrap.append(summary, wallbox, foot);
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0;
    function startLoop() {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        lastFrame = performance.now();
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    }
    function animate(el, frames, duration, delay = 0, easing = EASE, fill = "backwards") {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill });
      running.add(anim);
      scope.animation(anim);
      const end = () => running.delete(anim);
      anim.onfinish = end;
      anim.oncancel = end;
      startLoop();
      return anim;
    }
    const deferred = /* @__PURE__ */ new Set();
    function later(fn, ms) {
      const job = { fn };
      deferred.add(job);
      job.off = scope.later(() => {
        if (deferred.delete(job)) fn(false);
      }, ms);
      return job;
    }
    const rise = (el, at, px = 14, ms = TEXT_MS) => animate(el, [{ transform: `translateY(${px}px)` }, { transform: "none" }], ms, at, EASE);
    const cancelOn = (it) => {
      for (const el of [it.li, it.card, it.shd]) for (const a of el.getAnimations()) a.cancel();
    };
    const setT = (el, cache, key, value) => {
      if (cache[key] !== value) {
        cache[key] = value;
        el.style.transform = value;
      }
    };
    const setO = (el, cache, key, value) => {
      if (cache[key] !== value) {
        cache[key] = value;
        el.style.opacity = value;
      }
    };
    let rows = [], ulH = 0, W = 0;
    const doneK = /* @__PURE__ */ new Set();
    function makeRow(tn, list, x0, L, theta) {
      const el = make("div", "tr");
      el.style.width = `${L.toFixed(1)}px`;
      el.style.setProperty("--rt", `var(--k-t${tn})`);
      el.style.setProperty("--rn", `var(--k-n${tn})`);
      el.style.setProperty("--re", `var(--k-re${tn})`);
      el.style.setProperty("--rh", `var(--k-rh${tn})`);
      el.style.setProperty("--rew", contrast(rgbOf(plan[`t${tn}`]), rgbOf(plan.wl)) < 1.6 ? "1.5" : "1");
      const tw = make("div", "tw"), tin = make("div", "tin");
      tw.style.width = tin.style.width = `${L.toFixed(1)}px`;
      tin.append(make("i", "hl"));
      const nums = /* @__PURE__ */ new Map();
      for (const it of list) {
        const b = make("b", "no", twoDigit.format(it.k + 1));
        b.style.left = `${(it.x + it.w / 2 - x0).toFixed(1)}px`;
        tin.append(b);
        nums.set(it.k, b);
      }
      tw.append(tin);
      el.append(tw);
      let roll = null, rm = null;
      if (!still) {
        roll = make("div", "roll");
        Object.assign(roll.style, { width: `${D}px`, height: `${D}px`, left: `${-D / 2}px`, top: `${TH / 2 - D / 2}px` });
        roll.append(make("span", "rsh"));
        roll.insertAdjacentHTML("beforeend", ROLL_BODY + ROLL_MARK);
        rm = roll.lastElementChild;
        el.append(roll);
      }
      tapesEl.append(el);
      return { el, tw, tin, roll, rm, nums, c: {}, lastQ: NaN, v: L, lock: false, vlock: false, anim: null, wait: false, dirty: true, near: false, fresh: true };
    }
    function layout() {
      W = ul.clientWidth;
      const side = Math.max(0, (chapter.clientWidth - W) / 2);
      const n = narrow ? 1 : W >= 1040 && !two ? 3 : 2;
      const avail = W - (n - 1) * GAP;
      const ext = narrow ? Math.max(0, side - 6) : clamp(side - 8, 0, 36);
      const shown = items.filter((it) => it.shown);
      const chunks = [];
      for (let i = 0; i < shown.length; i += n) chunks.push(shown.slice(i, i + n));
      const few = items.length < n;
      for (const list of chunks) {
        const ws = narrow ? [Math.max(0, W - 8)] : list.length < n ? list.map(() => avail / n) : shares(list, n).map((s) => s * avail);
        const used = ws.reduce((a, b) => a + b, 0) + (list.length - 1) * GAP;
        let x = narrow ? (W - ws[0]) / 2 : few ? (W - used) / 2 : 0;
        list.forEach((it, i) => {
          it.w = ws[i];
          it.x = x;
          x += ws[i] + GAP;
        });
      }
      for (const it of shown) {
        const w = `${it.w.toFixed(1)}px`;
        if (it.li.style.width !== w) it.li.style.width = w;
      }
      for (const it of shown) it.h = it.li.offsetHeight;
      const gap = (narrow ? 60 : 76) * density;
      const old = new Map(rows.map((r) => [r.sig, r]));
      const next = [];
      let bottom = 0;
      chunks.forEach((list, r) => {
        const theta = tiltOn ? ROW_TILTS[r % ROW_TILTS.length] * (narrow ? 0.5 : 1) : 0;
        const tan = Math.tan(theta * Math.PI / 180);
        const x0 = -ext;
        const last = list[list.length - 1];
        const x1 = narrow ? W + ext : Math.min(last.x + last.w + 44, W + ext);
        const L = x1 - x0;
        const topY = (r === 0 ? 0 : bottom + gap) - Math.min(0, L * tan);
        let b = topY;
        for (const it of list) {
          it.y = topY + TH / 2 + (it.x + it.w / 2 - x0) * tan;
          b = Math.max(b, it.y + it.h);
        }
        const tn = r % 2 + 1;
        const sig = [r, tn, Math.round(topY), Math.round(L), theta, ...list.map((it) => `${it.k}:${Math.round(it.x)}:${Math.round(it.w)}`)].join("|");
        let row = old.get(sig);
        if (row) {
          old.delete(sig);
          row.fresh = false;
        } else {
          row = makeRow(tn, list, x0, L, theta);
          row.el.style.transform = `translate(${x0.toFixed(1)}px,${topY.toFixed(1)}px) rotate(${theta}deg)`;
          row.lock = list.some((it) => doneK.has(it.k));
        }
        Object.assign(row, { i: r, list, top: topY, bottom: b, x0, x1, L, theta, tn, sig });
        for (const it of list) {
          it.row = row;
          it.li.style.setProperty("--rt", `var(--k-t${tn})`);
        }
        next.push(row);
        bottom = b;
      });
      rows = next;
      for (const it of shown) {
        const t = `translate(${it.x.toFixed(1)}px,${it.y.toFixed(1)}px)`;
        if (it.li.style.transform !== t) it.li.style.transform = t;
      }
      ulH = Math.round(bottom);
      ul.style.height = `${ulH}px`;
      return [...old.values()];
    }
    let vh = window.innerHeight || 900, maxS = 0, ulTop = 0, chapTop = 0, chapH = 0, scoreTop = 0;
    const blocks = [{ key: "summary", el: summary, rise: headRise, step: TEXT_STEP, ms: TEXT_MS }, { key: "foot", el: foot, rise: footRise, step: FOOT_STEP, ms: FOOT_MS }];
    const qRaw = (row, y) => (WIN_TOP * vh - (row.doc - y)) / (WIN_LEN * vh);
    function measureDoc() {
      vh = window.innerHeight || 900;
      const y = window.scrollY;
      ulTop = ul.getBoundingClientRect().top + y;
      const cr = chapter.getBoundingClientRect();
      chapTop = cr.top + y;
      chapH = cr.height;
      if (big.el) scoreTop = big.el.getBoundingClientRect().top + y;
      for (const b of blocks) {
        const r = b.el.getBoundingClientRect();
        b.top = r.top + y;
        b.h = r.height;
      }
      maxS = Math.max(0, document.documentElement.scrollHeight - vh);
      for (const row of rows) {
        row.doc = ulTop + row.top;
        row.docB = ulTop + row.bottom;
        row.qEnd = qRaw(row, maxS);
        row.dirty = true;
      }
    }
    function qScroll(row, y) {
      let q = qRaw(row, y);
      if (row.qEnd < 1) q = row.qEnd > 0.02 ? q / row.qEnd : 1;
      return clamp(q, 0, 1);
    }
    const inView = (row, y) => row.doc < y + vh && row.docB > y;
    function slipS(it, row, rollX) {
      if (lite) return 1;
      if (it.hold !== null) return it.hold;
      const lead = Math.min(140, Math.max(0, it.x - row.x0));
      return clamp((rollX - (it.x - lead)) / (0.55 * it.w + lead));
    }
    function paintSlip(it, S, force) {
      const s3 = Math.round(S * 1e3) / 1e3;
      if (!force && s3 === it.lastS) return;
      it.lastS = s3;
      const k = 1 - outCubic(s3);
      const r = it.tilt + (it.tilt || it.sign) * FLOAT_R * k;
      let sc = 1 + FLOAT_S * k;
      if (s3 > 0.86 && s3 < 0.94) sc *= 1 - 0.018 * Math.sin(Math.PI * (s3 - 0.86) / 0.08);
      setT(it.slip, it.c, "s", `translateY(${(-FLOAT_Y * k).toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${sc.toFixed(4)})`);
      setT(it.shd, it.c, "h", `translateY(${(SH_Y0 + SH_YK * k).toFixed(2)}px) rotate(${r.toFixed(3)}deg) scale(${(1 + 0.06 * k).toFixed(4)})`);
      setO(it.shd, it.c, "ho", Math.min(1, (0.55 + 0.25 * k) / 0.78).toFixed(3));
      for (const st of it.lit) {
        const L = clamp((s3 - (0.58 + 0.07 * st.i)) / 0.1);
        setT(st.on, st.c, "t", L >= 1 ? "none" : `scale(${(0.6 + 0.4 * outBack(L)).toFixed(3)})`);
        setO(st.on, st.c, "o", L >= 1 ? "1" : L.toFixed(3));
      }
      const set = s3 >= 0.999;
      if (set !== it.set) {
        it.set = set;
        it.li.classList.toggle("set", set);
      }
    }
    function paintRow(row, q) {
      const qq = Math.round(q * 1e3) / 1e3;
      const force = row.dirty;
      if (!force && qq === row.lastQ) return;
      row.lastQ = qq;
      row.dirty = false;
      const L = row.L, c = row.c;
      let v, x, yb, deg, sc = 1, op = 1;
      if (qq <= 0.85) {
        const a = inOutSine(qq / 0.85);
        v = a * L;
        x = v;
        deg = v / (Math.PI * D) * 360;
        yb = -1.5 * Math.abs(Math.sin(deg * Math.PI / 180));
      } else {
        const t = (qq - 0.85) / 0.15;
        v = L;
        x = L + 30 * t;
        deg = L / (Math.PI * D) * 360 + 120 * t;
        yb = -(40 * t - 28 * t * t);
        sc = 1 - 0.38 * t;
        op = 1 - t;
      }
      row.v = v;
      setT(row.tw, c, "tw", `translateX(${(v - L).toFixed(1)}px)`);
      setT(row.tin, c, "tin", `translateX(${(L - v).toFixed(1)}px)`);
      if (row.roll) {
        setT(row.roll, c, "r", `translate(${x.toFixed(1)}px,${yb.toFixed(2)}px) scale(${sc.toFixed(3)})`);
        setO(row.roll, c, "o", op.toFixed(3));
        setT(row.rm, c, "m", `rotate(${(deg % 360).toFixed(1)}deg)`);
      }
      const rollX = row.x0 + x;
      for (const it of row.list) paintSlip(it, slipS(it, row, rollX), force);
    }
    function paintBig(now, y) {
      if (!big.band || lite || still) return false;
      let p, active = false;
      if (pose || big.lock) p = 1;
      else if (big.anim) {
        const t = clamp((now - big.anim.t0) / FILL_MS);
        p = inOutCubic(t);
        if (t >= 1) {
          big.anim = null;
          big.lock = true;
        } else active = true;
      } else {
        const H = (0.85 * vh - (scoreTop - y)) / (0.4 * vh);
        p = inOutCubic(clamp((H - 0.1) / 0.75));
      }
      p = Math.round(p * 1e3) / 1e3;
      if (p === big.last) return active;
      big.last = p;
      const px = big.px * p;
      big.band.style.clipPath = `inset(0 ${(big.width - px).toFixed(1)}px 0 0)`;
      for (let i = 0; i < 5; i++) {
        const centre = i * (big.size + big.gap) + big.size / 2;
        const pass = centre + big.size / 2 <= big.px + 0.5 ? clamp((px - (centre - big.size / 2)) / big.size) : 0;
        const dy = (-3 * Math.sin(Math.PI * pass)).toFixed(2);
        if (big.hop[i] !== dy) {
          big.hop[i] = dy;
          big.offs[i].style.transform = big.ons[i].style.transform = `translateY(${dy}px)`;
        }
      }
      return active;
    }
    function beginBlock(b, instant) {
      b.state = "done";
      memo.add(b.key);
      b.el.classList.remove("pend");
      if (instant || still) return;
      b.rise.forEach((el, i) => rise(el, i * b.step, 14, b.ms));
    }
    function triggers(y) {
      for (const b of blocks) {
        if (b.state !== "pending") continue;
        if (b.top + b.h <= y) beginBlock(b, true);
        else if (y + vh - b.top >= SHOW_AT * Math.min(Math.max(b.h, 1), vh)) beginBlock(b, false);
      }
    }
    let raf = 0, paintedY = NaN, pose = null;
    function paint() {
      raf = 0;
      if (!scope.alive || still) return;
      const now = performance.now();
      lastFrame = now;
      const y = window.scrollY;
      paintedY = y;
      if (pose) {
        if (Math.abs(y - pose.y) < 2) pose.reached = true;
        else if (pose.reached && Math.abs(y - pose.y) > 0.25 * vh) clearPose(true);
      }
      let again = false;
      for (const row of rows) {
        const near = row.docB > y - vh && row.doc < y + 2 * vh;
        if (near !== row.near) {
          row.near = near;
          row.el.classList.toggle("near", near);
        }
        for (const it of row.list) {
          if (it.near !== near) {
            it.near = near;
            it.li.classList.toggle("near", near);
          }
          if (it.holdAnim) {
            const a = it.holdAnim, t = clamp((now - a.t0) / a.ms);
            it.hold = a.from + (a.to - a.from) * t;
            if (t >= 1) it.holdAnim = null;
            else again = true;
            row.dirty = true;
          }
        }
        if (row.vlock && !inView(row, y)) row.vlock = false;
        let q;
        if (pose) q = pose.q(row);
        else if (row.wait) q = 0;
        else if (row.anim) {
          const a = row.anim, t = clamp((now - a.t0) / a.ms);
          q = a.from + (a.to - a.from) * t;
          if (t >= 1) {
            row.anim = null;
            if (a.lockAfter) row.lock = true;
          } else again = true;
        } else if (row.lock || row.vlock) q = 1;
        else q = qScroll(row, y);
        paintRow(row, q);
      }
      if (paintBig(now, y)) again = true;
      triggers(y);
      if (again) schedule();
    }
    const schedule = () => {
      if (!raf && scope.alive && !still) raf = requestAnimationFrame(paint);
    };
    scope.add(() => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    });
    const markDirty = () => {
      for (const row of rows) row.dirty = true;
      big.last = NaN;
    };
    const timedActive = () => rows.some((r) => r.anim) || items.some((it) => it.holdAnim) || Boolean(big.anim);
    function lockView(y) {
      for (const row of rows) if (inView(row, y)) row.vlock = true;
    }
    function finishTimed() {
      for (const row of rows) {
        if (row.anim) {
          if (row.anim.lockAfter) row.lock = true;
          row.anim = null;
        }
      }
      for (const it of items) if (it.holdAnim) {
        it.hold = it.holdAnim.to;
        it.holdAnim = null;
      }
      if (big.anim) {
        big.anim = null;
        big.lock = true;
      }
    }
    function finishAll() {
      let guard = 0;
      while (deferred.size && guard++ < 8) for (const job of [...deferred]) {
        deferred.delete(job);
        job.off();
        job.fn(true);
      }
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
      finishTimed();
      markDirty();
      schedule();
    }
    const muteNo = (it, on) => {
      const b = it.row?.nums.get(it.k);
      if (b) b.classList.toggle("mute", on);
    };
    function clearFlip(it) {
      const had = it.li.classList.contains("flip") || it.li.classList.contains("turned");
      for (const a of it.card.getAnimations()) a.cancel();
      if (!had) return;
      it.card.style.transition = "none";
      it.li.classList.remove("flip", "faceoff", "turned", "peel");
      void getComputedStyle(it.card).transform;
      it.card.style.transition = "";
    }
    function hideNow(it) {
      cancelOn(it);
      clearFlip(it);
      it.li.classList.remove("peel", "lift");
      it.li.classList.add("off");
      it.li.inert = true;
      it.li.setAttribute("aria-hidden", "true");
      it.hold = null;
      it.holdAnim = null;
      it.c = {};
      it.lastS = NaN;
      for (const st of it.lit) st.c = {};
    }
    function showNow(it) {
      cancelOn(it);
      it.li.classList.remove("off", "peel");
      it.li.inert = false;
      it.li.removeAttribute("aria-hidden");
      it.c = {};
      it.lastS = NaN;
      for (const st of it.lit) st.c = {};
    }
    const flipFrom = (deg) => `perspective(${PERSP}px) rotateY(${deg}deg)`;
    function flipOut(it, delay) {
      it.li.classList.add("flip");
      animate(it.card, [{ transform: flipFrom(0) }, { transform: flipFrom(180) }], FLIP_MS, delay, FLIP_EASE, "both");
      later(() => {
        it.li.classList.add("faceoff");
        muteNo(it, true);
      }, delay + FLIP_MS * FLIP_HALF);
    }
    function peelOut(it) {
      it.li.classList.add("peel");
      animate(it.card, [{ transform: flipFrom(180), opacity: 1 }, { transform: `perspective(${PERSP}px) translateY(-20px) rotate(6deg) scale(.92) rotateY(180deg)`, opacity: 0 }], PEEL_MS, 0, PEEL_EASE, "forwards");
      animate(it.shd, [{ opacity: it.c.ho || "0.705" }, { opacity: 0 }], PEEL_MS, 0, "linear", "forwards");
      later(() => hideNow(it), PEEL_MS);
    }
    function flipBack(it, delay, instant) {
      if (instant) {
        clearFlip(it);
        return;
      }
      animate(it.card, [{ transform: flipFrom(180) }, { transform: flipFrom(0) }], FLIP_MS, delay, FLIP_EASE, "backwards");
      it.li.classList.remove("turned");
      later(() => it.li.classList.remove("faceoff"), delay + FLIP_MS * FLIP_HALF);
      later(() => clearFlip(it), delay + FLIP_MS + 20);
    }
    function retract(r) {
      if (r.roll) r.roll.style.opacity = "0";
      animate(r.tw, [{ transform: `translateX(${(r.v - r.L).toFixed(1)}px)` }, { transform: `translateX(${(-r.L).toFixed(1)}px)` }], PEEL_MS, 0, EASE, "forwards");
      animate(r.tin, [{ transform: `translateX(${(r.L - r.v).toFixed(1)}px)` }, { transform: `translateX(${r.L.toFixed(1)}px)` }], PEEL_MS, 0, EASE, "forwards");
      later(() => r.el.remove(), PEEL_MS);
    }
    let filter = "all", limit = initialN, needRelayout = false;
    const inFilter = (it) => filter === "all" || it.key === filter;
    const wanted = () => {
      const set = /* @__PURE__ */ new Set();
      let n = 0;
      for (const it of items) if (inFilter(it)) {
        if (n < limit) set.add(it);
        n++;
      }
      return { set, total: n };
    };
    function updateMore(total) {
      const open = total > limit;
      more.classList.toggle("shut", !open);
      if (open) more.removeAttribute("aria-hidden");
      else more.setAttribute("aria-hidden", "true");
      moreBtn.disabled = !open;
    }
    function updateChips(pulse, key = filter) {
      for (const o of options) {
        const on = o.key === key;
        const was = o.el.getAttribute("aria-checked") === "true";
        o.el.setAttribute("aria-checked", String(on));
        o.el.tabIndex = on ? 0 : -1;
        if (pulse && on && !was && !still) {
          animate(o.cv, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }], 200, 0, EASE);
          if (o.cc) animate(o.cc, [{ transform: "none" }, { transform: "translateY(-3px) scale(1.15)", offset: 0.5 }, { transform: "none" }], 240, 120, EASE, "none");
        }
      }
    }
    function apply(animated, flipIn = false) {
      finishAll();
      const { set, total } = wanted();
      const leaving = items.filter((it) => it.shown && !set.has(it));
      const entering = items.filter((it) => !it.shown && set.has(it));
      updateMore(total);
      const moving = animated && !still && !lite && (leaving.length > 0 || entering.length > 0);
      if (!moving) {
        for (const it of leaving) {
          it.shown = false;
          hideNow(it);
        }
        for (const it of entering) {
          it.shown = true;
          showNow(it);
        }
        for (const r of layout()) r.el.remove();
        measureDoc();
        markDirty();
        schedule();
        return { total, entering };
      }
      const y = window.scrollY;
      const seen = (it) => {
        const t = ulTop + it.y;
        return t + it.h > y && t < y + vh;
      };
      const flipping = leaving.filter(seen).sort((a, b) => a.y - b.y || a.x - b.x);
      flipping.forEach((it, i) => flipOut(it, Math.min(i, FLIP_MAX) * FLIP_STEP));
      const hold = flipping.length ? FLIP_MS + Math.min(flipping.length - 1, FLIP_MAX) * FLIP_STEP + FLIP_HOLD : 0;
      const job = { leaving, entering, flipping, flipIn };
      if (hold) later((instant) => phaseB(job, instant), hold);
      else phaseB(job, false);
      return { total, entering };
    }
    function phaseB({ leaving, entering, flipping, flipIn }, instant) {
      const before = new Map(items.filter((it) => it.shown && !leaving.includes(it)).map((it) => [it, [it.x, it.y]]));
      for (const it of leaving) {
        it.shown = false;
        if (instant || !flipping.includes(it)) hideNow(it);
        else peelOut(it);
      }
      for (const it of entering) {
        it.shown = true;
        showNow(it);
      }
      const oldH = ulH;
      const dropped = layout();
      measureDoc();
      const fresh = rows.filter((r) => r.fresh);
      if (instant) {
        for (const r of dropped) r.el.remove();
        settleRows(fresh, true);
        for (const it of entering) clearFlip(it);
        markDirty();
        schedule();
        return;
      }
      for (const r of dropped) retract(r);
      if (Math.abs(oldH - ulH) > 1) animate(ul, [{ height: `${oldH}px` }, { height: `${ulH}px` }], SLIDE_MS, 0, SLIDE_EASE);
      let si = 0;
      for (const it of [...before.keys()].sort((a, b) => a.y - b.y || a.x - b.x)) {
        const [ox, oy] = before.get(it);
        if (Math.abs(ox - it.x) < 0.5 && Math.abs(oy - it.y) < 0.5) continue;
        animate(it.li, [{ transform: `translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px)` }, { transform: it.li.style.transform }], SLIDE_MS, si++ * SLIDE_STEP, SLIDE_EASE);
      }
      const now = performance.now();
      for (const r of fresh) {
        r.wait = true;
        for (const it of r.list) {
          const from = entering.includes(it) ? 0 : it.hold ?? (Number.isFinite(it.lastS) ? it.lastS : 1);
          it.hold = from;
          it.holdAnim = from > 0 ? { from, to: 0, t0: now, ms: PEEL_MS } : null;
        }
        r.dirty = true;
      }
      if (flipIn) for (const it of entering) {
        it.li.classList.add("flip", "faceoff", "turned");
      }
      const slideEnd = SLIDE_MS + Math.max(0, si - 1) * SLIDE_STEP;
      later((inst) => phaseC({ fresh, entering, flipIn }, inst), Math.max(slideEnd, PEEL_MS) + 20);
      lastFrame = now;
      schedule();
    }
    function settleRows(list, instant) {
      const y = window.scrollY, now = performance.now();
      for (const r of list) {
        r.wait = false;
        r.fresh = false;
        for (const it of r.list) {
          it.hold = null;
          it.holdAnim = null;
        }
        if (!rows.includes(r)) continue;
        const target = r.lock ? 1 : qScroll(r, y);
        if (!instant && !pose && inView(r, y) && target > 0) r.anim = { from: 0, to: target, t0: now, ms: REROLL_MS, lockAfter: false };
        r.dirty = true;
      }
    }
    function phaseC({ fresh, entering, flipIn }, instant) {
      measureDoc();
      settleRows(fresh, instant);
      if (flipIn) entering.slice().sort((a, b) => a.y - b.y || a.x - b.x).forEach((it, i) => flipBack(it, Math.min(i, FLIP_MAX) * FLIP_STEP, instant));
      later(() => {
        if (needRelayout) {
          needRelayout = false;
          relayout();
        }
      }, instant ? 0 : FLIP_MS + FLIP_MAX * FLIP_STEP + 40);
      lastFrame = performance.now();
      markDirty();
      schedule();
    }
    function setFilter(key, { speak = false, animated = false } = {}) {
      const next = key === "all" || options.some((o) => o.key === key) ? key : "all";
      const changed = next !== filter;
      clearPose(false);
      filter = next;
      limit = initialN;
      updateChips(animated && changed);
      const { total } = apply(animated, true);
      if (speak) {
        const o = options.find((x) => x.key === filter);
        const nm = o ? o.name : trim(config.filterAll);
        say(nm ? `${nm}: ${countStr(total)}` : countStr(total));
      }
    }
    let turnedOn = false;
    function showTurned(key) {
      turnedOn = true;
      updateChips(false, key);
      for (const it of items) if (it.shown && it.key !== key) {
        it.li.classList.add("flip", "faceoff", "turned");
        muteNo(it, true);
      }
    }
    function clearTurned() {
      if (!turnedOn) return;
      turnedOn = false;
      for (const it of items) {
        clearFlip(it);
        muteNo(it, false);
      }
      updateChips(false);
    }
    function setPose(y, q) {
      pose = { y, q, reached: Math.abs(window.scrollY - y) < 2 };
      markDirty();
    }
    function clearPose(lock) {
      if (!pose) return;
      pose = null;
      for (const it of items) it.li.classList.remove("lift");
      clearTurned();
      if (lock) lockView(window.scrollY);
      markDirty();
    }
    function landingQ() {
      const row = rows[0];
      if (!row) return 0.42;
      const it = row.list[1] || row.list[0];
      const lead = Math.min(140, Math.max(0, it.x - row.x0));
      const rollX = it.x - lead + 0.77 * (0.55 * it.w + lead);
      const a = clamp((rollX - row.x0) / row.L);
      return 0.85 * Math.acos(1 - 2 * a) / Math.PI;
    }
    for (const o of options) scope.listen(o.el, "click", () => {
      if (o.key !== filter || turnedOn) setFilter(o.key, { speak: true, animated: true });
    });
    if (chipsEl) {
      scope.listen(chipsEl, "keydown", (event) => {
        const i = options.findIndex((o2) => o2.el === event.target);
        if (i < 0) return;
        const steps = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        let to = null;
        if (event.key in steps) to = (i + steps[event.key] + options.length) % options.length;
        else if (event.key === "Home") to = 0;
        else if (event.key === "End") to = options.length - 1;
        if (to === null) return;
        event.preventDefault();
        const o = options[to];
        o.el.focus();
        o.el.scrollIntoView?.({ block: "nearest", inline: "nearest" });
        if (o.key !== filter || turnedOn) setFilter(o.key, { speak: true, animated: true });
      });
    }
    scope.listen(moreBtn, "click", () => {
      clearPose(false);
      limit += initialN;
      const { total, entering } = apply(true, false);
      say(fillT(T("showing"), { n: Math.min(total, limit), total }) || `${numFmt.format(Math.min(total, limit))} / ${numFmt.format(total)}`);
      if (more.classList.contains("shut") && entering[0]) entering[0].card.focus({ preventScroll: true });
    });
    let lastEventAt = performance.now(), ticks = 0;
    scope.listen(window, "scroll", () => {
      lastEventAt = performance.now();
      schedule();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (!still && y !== paintedY && now - lastEventAt > 120 && y + vh > chapTop - vh && y < chapTop + chapH + vh) schedule();
      if ((busy() || timedActive()) && now - lastFrame > STALL) finishAll();
      if (++ticks % 4 === 0 && !deferred.size) {
        const topNow = chapter.getBoundingClientRect().top + window.scrollY;
        if (Math.abs(topNow - chapTop) > 1 || Math.abs(Math.max(0, document.documentElement.scrollHeight - window.innerHeight) - maxS) > 1 || window.innerHeight !== vh) {
          measureDoc();
          markDirty();
          schedule();
        }
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
    let lastW = -1;
    function relayout() {
      if (deferred.size) {
        needRelayout = true;
        return;
      }
      const y = window.scrollY;
      for (const r of layout()) r.el.remove();
      measureDoc();
      markDirty();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      schedule();
    }
    scope.listen(window, "resize", () => {
      if (narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      let queued = false;
      const watch = new ResizeObserver((entries) => {
        const widthChanged = chapter.clientWidth !== lastW;
        if (widthChanged) {
          lastW = chapter.clientWidth;
          if (narrowNow() !== narrow) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
        }
        if (!widthChanged && entries.every((e) => e.target === chapter)) return;
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          if (scope.alive) relayout();
        });
      });
      watch.observe(chapter);
      for (const it of items) watch.observe(it.card);
      scope.observe(watch);
    }
    lastW = chapter.clientWidth;
    updateChips(false);
    {
      const { set, total } = wanted();
      for (const it of items) {
        it.shown = set.has(it);
        if (!it.shown) hideNow(it);
      }
      updateMore(total);
    }
    layout();
    measureDoc();
    {
      const y = window.scrollY, now = performance.now();
      for (const b of blocks) b.state = memo.has(b.key) ? "done" : "idle";
      if (still) {
        for (const b of blocks) {
          b.state = "done";
          memo.add(b.key);
        }
      } else {
        for (const b of blocks) {
          if (b.state === "done") continue;
          if (b.top >= y + vh) {
            b.state = "pending";
            b.el.classList.add("pend");
          } else if (b.top + b.h > y) beginBlock(b, false);
          else {
            b.state = "done";
            memo.add(b.key);
          }
        }
        const replay = !memo.has("rows");
        let n = 0;
        for (const row of rows) {
          if (!inView(row, y) || qScroll(row, y) <= 0) continue;
          for (const it of row.list) doneK.add(it.k);
          if (replay) {
            row.anim = { from: 0, to: 1, t0: now + TIMED_STEP * n++, ms: TIMED_MS, lockAfter: true };
            row.lock = false;
          } else row.lock = true;
        }
        if (n) memo.add("rows");
        if (big.band && !lite && scoreTop < y + vh && scoreTop + big.size > y && (0.85 * vh - (scoreTop - y)) / (0.4 * vh) > 0.1) {
          if (!memo.has("big")) {
            big.anim = { t0: now + FILL_AT };
            memo.add("big");
          } else big.lock = true;
        }
        lastFrame = now;
        paint();
      }
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const firstShown = () => items.find((it) => it.shown) || null;
    function posFor(key) {
      const h = window.innerHeight;
      let y;
      if (key === "summary") y = docTop(chapter);
      else if (key === "foot") y = docTop(foot) - 0.45 * h;
      else y = docTop(wallbox) - 0.14 * h;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - h));
      return Math.min(maxScroll(), y);
    }
    function resetState() {
      clearPose(false);
      for (const it of items) it.li.classList.remove("lift");
      if (filter !== "all" || limit !== initialN) {
        filter = "all";
        limit = initialN;
        updateChips(false);
        apply(false);
      }
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      finishAll();
      resetState();
      if (key === "filtered" && options[1]) setFilter(options[1].key);
      measureDoc();
      const y = posFor(key);
      if (key === "turned" && options[1]) showTurned(options[1].key);
      if (preview) {
        const lq = key === "landing" ? landingQ() : 1;
        setPose(y, (row) => row.i === 0 ? lq : 1);
        if (key === "slip-hover") firstShown()?.li.classList.add("lift");
      } else lockView(y);
      for (const b of blocks) if (b.state === "pending") beginBlock(b, true);
      big.anim = null;
      big.lock = true;
      lastEventAt = performance.now();
      markDirty();
      schedule();
      return y;
    }
    const scrollToY = (y) => {
      if (y === null) return;
      window.scrollTo({ top: y, behavior: "instant" });
      lastEventAt = performance.now();
      schedule();
    };
    const nudge = (it) => {
      if (still) return;
      const lifted = `perspective(900px) rotate(${(-it.tilt).toFixed(2)}deg) rotateX(7deg)`;
      animate(it.card, [{ transform: "none" }, { transform: lifted, offset: 0.5 }, { transform: "none" }], NUDGE_MS, 0, EASE, "none");
    };
    const reveal = (path) => {
      const p = String(path || "");
      const im = /^reviews\.(\d+)(?:\.(\w+))?/.exec(p);
      if (im && items[Number(im[1])]) {
        const it = items[Number(im[1])];
        locate("wall");
        const rank = items.filter((x) => x.k <= it.k).length;
        if (rank > limit) {
          limit = Math.ceil(rank / initialN) * initialN;
          apply(false);
        }
        measureDoc();
        const y = Math.min(maxScroll(), Math.max(0, ulTop + it.y - 0.25 * window.innerHeight));
        lockView(y);
        scrollToY(y);
        scope.later(() => {
          nudge(it);
          if (im[2] === "reply" && it.tear && !still) animate(it.tear, [{ opacity: 1 }, { opacity: 0.2, offset: 0.5 }, { opacity: 1 }], 420, 0, EASE, "none");
        }, 40);
        return;
      }
      if (/^(score|scoreNote)$/.test(p)) {
        scrollToY(locate("summary"));
        if (!still && !lite && big.band) {
          big.lock = false;
          big.anim = { t0: performance.now() + 40 };
          lastFrame = performance.now();
          schedule();
        }
        return;
      }
      if (/^(eyebrow|heading|intro|filterAll)$/.test(p)) {
        scrollToY(locate("summary"));
        return;
      }
      if (p === "moreLabel") {
        locate("wall");
        const y = Math.min(maxScroll(), Math.max(0, docTop(more) - 0.6 * window.innerHeight));
        lockView(y);
        scrollToY(y);
        return;
      }
      if (p === "replyLabel") {
        locate("wall");
        const it = items.find((x) => x.tear && x.shown) || firstShown();
        if (it) {
          const y = Math.min(maxScroll(), Math.max(0, ulTop + it.y - 0.25 * window.innerHeight));
          lockView(y);
          scrollToY(y);
        }
        return;
      }
      if (/^(footnote|writeCta|allCta)/.test(p)) {
        scrollToY(locate("foot"));
        return;
      }
      scrollToY(locate("summary"));
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/taped-slips-review-wall/src/index.js
  var defaults = {
    "eyebrow": "Kind words from the counter",
    "heading": "What the neighbours say",
    "intro": "We read every review, usually with flour on our hands. Here are a few that made our week.",
    "score": "",
    "scoreNote": "",
    "filterAll": "All",
    "replyLabel": "Reply from the bakehouse",
    "moreLabel": "Show more reviews",
    "reviews": [
      {
        "stars": "5",
        "title": "Worth the early alarm",
        "quote": "The cardamom buns sell out by nine and now I understand why. Soft, sticky, not too sweet. I've been back three Saturdays in a row.",
        "name": "Priya N.",
        "date": "October 2026",
        "source": "via Google",
        "topic": "Pastries",
        "reply": ""
      },
      {
        "stars": "5",
        "title": "",
        "quote": "Best flat white on this side of the river, and they remember how you take it after the second visit.",
        "name": "Tom A.",
        "date": "September 2026",
        "source": "via Google",
        "topic": "Coffee",
        "reply": ""
      },
      {
        "stars": "5",
        "title": "Saved my sister's birthday",
        "quote": "I called at 4pm in a panic and they still had a lemon tart for me by six, with a little handwritten card. Lovely people.",
        "name": "Marisol G.",
        "date": "September 2026",
        "source": "via Google",
        "topic": "Service",
        "reply": "Happy birthday to your sister! Thank you for letting us be part of it."
      },
      {
        "stars": "5",
        "title": "Proper sourdough",
        "quote": "Crackly crust, open crumb, keeps for days. I buy the seeded loaf every Friday and slice half for the freezer.",
        "name": "Dev K.",
        "date": "August 2026",
        "source": "via Google",
        "topic": "Bread",
        "reply": ""
      },
      {
        "stars": "4",
        "title": "",
        "quote": "Queue can be long on weekends, but it moves fast and the staff are cheerful about it. Get the almond croissant.",
        "name": "Hannah L.",
        "date": "August 2026",
        "source": "via Google",
        "topic": "Pastries",
        "reply": ""
      },
      {
        "stars": "5",
        "title": "A corner I'd miss",
        "quote": "Dog-friendly bench outside, water bowl, and they always save a broken biscuit for him. We walk past on purpose.",
        "name": "Owen & Biscuit",
        "date": "July 2026",
        "source": "via Google",
        "topic": "Service",
        "reply": ""
      },
      {
        "stars": "5",
        "title": "The oat latte",
        "quote": "Not watery, not too foamy. Somehow better than the place by my office that charges two dollars more.",
        "name": "Jun W.",
        "date": "July 2026",
        "source": "via Google",
        "topic": "Coffee",
        "reply": ""
      }
    ],
    "footnote": "Had something good here? A line or two on Google helps a small bakery more than you'd think.",
    "writeCta": {
      "text": "Write a review",
      "link": "#"
    },
    "allCta": {
      "text": "More reviews",
      "link": "#"
    },
    "a11y": {
      "rated": "Rated {n} out of 5",
      "filter": "Filter reviews by topic",
      "countOne": "{n} review",
      "count": "{n} reviews",
      "showing": "Showing {n} of {total} reviews"
    },
    "style": {
      "wall": "#1f4434",
      "onWall": "#f7efdc",
      "onWallMuted": "#c9d3c2",
      "slip1": "#fbf5e6",
      "slip2": "#f6dfa6",
      "slip3": "#f3cdbd",
      "ink": "#2a2620",
      "muted": "#5e564a",
      "line": "#d9cdb4",
      "replyBg": "#efe6d0",
      "tape1": "#e9b949",
      "tape2": "#9cc9b4",
      "star": "#d4552b",
      "starOff": "#d8ccb4",
      "accent": "#f08a3c",
      "onAccent": "#2a2620",
      "base": "#f7f4ee",
      "text": "#1d1b17",
      "subtle": "#6b665c",
      "rule": "#d9d3c7",
      "highlight": "#c2410c",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 4,
      "tilt": true,
      "filter": true,
      "initial": 9,
      "columns": "auto",
      "starsNumber": true,
      "showCounts": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = { "sampleQuotes": ["The cardamom buns sell out by nine and now I understand why. Soft, sticky, not too sweet. I've been back three Saturdays in a row.", "Best flat white on this side of the river, and they remember how you take it after the second visit.", "I called at 4pm in a panic and they still had a lemon tart for me by six, with a little handwritten card. Lovely people.", "Crackly crust, open crumb, keeps for days. I buy the seeded loaf every Friday and slice half for the freezer.", "Queue can be long on weekends, but it moves fast and the staff are cheerful about it. Get the almond croissant.", "Dog-friendly bench outside, water bowl, and they always save a broken biscuit for him. We walk past on purpose.", "Not watery, not too foamy. Somehow better than the place by my office that charges two dollars more.", "Ordered a carrot cake for a work leaving do. Gone in ten minutes, two people asked where it was from.", "Lovely rye, a bit dense for my kids but I'm happy to finish it myself.", "Cortado and a morning bun on the bench outside. Small things, done well.", "They let my toddler watch the dough being shaped through the window. Ten minutes of total silence. Thank you.", "The pastries are worth it but it adds up fast for a family of five. Still my Sunday treat.", "Chocolate and raspberry, tall as a hat, and they wrote the name exactly right on the first try.", "Decaf that actually tastes like coffee. Rare, and much appreciated after four pm.", "The country loaf cracks when you cut it. My neighbour heard it through the wall, I swear.", "Forgot my wallet and they said pay next time. I came back the same afternoon with a thank-you card.", "Two batons of chocolate, layers that shatter, and still warm at half seven.", "Lovely little wedding cake for twenty. Took a couple of emails to settle the design but it was spot on.", "Twenty minutes each way for the cinnamon knots. I call it exercise.", "They grind beans for my home machine and ask how I brew so they get it right. Small detail, big difference.", "Their almond and orange cake is the first one my daughter has asked for twice.", "Seeded rye, thin slices, butter. That's the whole review.", "New to the area and after a week they knew my name and my order. Made the move feel easier.", "Hot cross buns in March and I will not apologise for buying a dozen."] };
  var { tagName, mount } = defineElement({
    tag: "vt-taped-slips-review-wall",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 180 }, { "path": "score", "maxLength": 8 }, { "path": "scoreNote", "maxLength": 60 }, { "path": "filterAll", "maxLength": 14, "required": true }, { "path": "replyLabel", "maxLength": 36, "required": true }, { "path": "moreLabel", "maxLength": 28, "required": true }, { "path": "reviews.0.stars", "maxLength": 3 }, { "path": "reviews.0.title", "maxLength": 48 }, { "path": "reviews.0.quote", "maxLength": 420, "required": true }, { "path": "reviews.0.name", "maxLength": 32, "required": true }, { "path": "reviews.0.date", "maxLength": 24 }, { "path": "reviews.0.source", "maxLength": 24 }, { "path": "reviews.0.topic", "maxLength": 18 }, { "path": "reviews.0.reply", "maxLength": 240 }, { "path": "reviews.1.stars", "maxLength": 3 }, { "path": "reviews.1.title", "maxLength": 48 }, { "path": "reviews.1.quote", "maxLength": 420, "required": true }, { "path": "reviews.1.name", "maxLength": 32, "required": true }, { "path": "reviews.1.date", "maxLength": 24 }, { "path": "reviews.1.source", "maxLength": 24 }, { "path": "reviews.1.topic", "maxLength": 18 }, { "path": "reviews.1.reply", "maxLength": 240 }, { "path": "reviews.2.stars", "maxLength": 3 }, { "path": "reviews.2.title", "maxLength": 48 }, { "path": "reviews.2.quote", "maxLength": 420, "required": true }, { "path": "reviews.2.name", "maxLength": 32, "required": true }, { "path": "reviews.2.date", "maxLength": 24 }, { "path": "reviews.2.source", "maxLength": 24 }, { "path": "reviews.2.topic", "maxLength": 18 }, { "path": "reviews.2.reply", "maxLength": 240 }, { "path": "reviews.3.stars", "maxLength": 3 }, { "path": "reviews.3.title", "maxLength": 48 }, { "path": "reviews.3.quote", "maxLength": 420, "required": true }, { "path": "reviews.3.name", "maxLength": 32, "required": true }, { "path": "reviews.3.date", "maxLength": 24 }, { "path": "reviews.3.source", "maxLength": 24 }, { "path": "reviews.3.topic", "maxLength": 18 }, { "path": "reviews.3.reply", "maxLength": 240 }, { "path": "reviews.4.stars", "maxLength": 3 }, { "path": "reviews.4.title", "maxLength": 48 }, { "path": "reviews.4.quote", "maxLength": 420, "required": true }, { "path": "reviews.4.name", "maxLength": 32, "required": true }, { "path": "reviews.4.date", "maxLength": 24 }, { "path": "reviews.4.source", "maxLength": 24 }, { "path": "reviews.4.topic", "maxLength": 18 }, { "path": "reviews.4.reply", "maxLength": 240 }, { "path": "reviews.5.stars", "maxLength": 3 }, { "path": "reviews.5.title", "maxLength": 48 }, { "path": "reviews.5.quote", "maxLength": 420, "required": true }, { "path": "reviews.5.name", "maxLength": 32, "required": true }, { "path": "reviews.5.date", "maxLength": 24 }, { "path": "reviews.5.source", "maxLength": 24 }, { "path": "reviews.5.topic", "maxLength": 18 }, { "path": "reviews.5.reply", "maxLength": 240 }, { "path": "reviews.6.stars", "maxLength": 3 }, { "path": "reviews.6.title", "maxLength": 48 }, { "path": "reviews.6.quote", "maxLength": 420, "required": true }, { "path": "reviews.6.name", "maxLength": 32, "required": true }, { "path": "reviews.6.date", "maxLength": 24 }, { "path": "reviews.6.source", "maxLength": 24 }, { "path": "reviews.6.topic", "maxLength": 18 }, { "path": "reviews.6.reply", "maxLength": 240 }, { "path": "footnote", "maxLength": 120 }, { "path": "writeCta.text", "maxLength": 26 }, { "path": "allCta.text", "maxLength": 26 }, { "path": "a11y.rated", "maxLength": 40 }, { "path": "a11y.filter", "maxLength": 40 }, { "path": "a11y.countOne", "maxLength": 28 }, { "path": "a11y.count", "maxLength": 28 }, { "path": "a11y.showing", "maxLength": 60 }],
    links: [{ "path": "writeCta.link", "maxLength": 300 }, { "path": "allCta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 16 }, { "path": "motion.initial", "type": "range", "min": 6, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
