/*! labelled-works-turnover-viewer · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var LabelledWorksTurnoverViewer = (() => {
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

  // components/labelled-works-turnover-viewer/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/labelled-works-turnover-viewer/src/runtime/scope.js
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

  // components/labelled-works-turnover-viewer/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/labelled-works-turnover-viewer/src/runtime/media.js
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

  // components/labelled-works-turnover-viewer/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/labelled-works-turnover-viewer/src/runtime/form.js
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

  // components/labelled-works-turnover-viewer/src/runtime/element.js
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

  // components/labelled-works-turnover-viewer/src/effect.js
  var MAX_ITEMS = 16;
  var PREVIEW_POINTS = { works: ["works", 0.6], hover: ["works", 0.5], viewer: ["works", 0.5], turning: ["works", 0.55], opening: ["works", 0.3] };
  var SPANS = [["head", 0, 0.5], ["works", 0.5, 1.58], ["foot", 1.58, 2.02]];
  var STEP = 70;
  var MAX_STAGGER = 600;
  var NARROW_STEP = 70;
  var NARROW_MAX = 210;
  var DROP_MS = 720;
  var DROP_PX = 10;
  var ART_AT = 140;
  var ART_MS = 580;
  var TXT_AT = 300;
  var TXT_MS = 340;
  var TXT_PX = 6;
  var LITE_MS = 600;
  var OPEN_MS = 680;
  var VEIL_IN = 300;
  var INFO_AT = 320;
  var INFO_MS = 320;
  var INFO_STEP = 50;
  var LIFT_Z = 60;
  var FLIP_MS = 620;
  var TXT_OUT = 160;
  var TXT_IN_AT = 240;
  var TXT_IN = 260;
  var HURRY = 200;
  var DRAG_DONE = 380;
  var SPRING = 320;
  var CLOSE_MS = 520;
  var VEIL_OUT = 260;
  var LITE_OPEN = 300;
  var XFADE = 200;
  var FADE_MS = 220;
  var OPENING_AT = 350;
  var TURN_AT = 0.35;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var VISIBLE = 0.12;
  var FONT_WAIT = 400;
  var SWIPE = 48;
  var FLING = 0.5;
  var AXIS = 10;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var OPEN_EASE = "cubic-bezier(.3,.7,.2,1)";
  var FLIP_EASE = "cubic-bezier(.45,.05,.2,1)";
  var SPRING_EASE = "cubic-bezier(.3,1.3,.4,1)";
  var OUT_EASE = "cubic-bezier(.4,0,.7,.2)";
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  var filled = (value) => String(value ?? "").trim().length > 0;
  var str = (value) => String(value ?? "").trim();
  var num = (value, fallback) => value === "" || value === null || value === void 0 || !Number.isFinite(Number(value)) ? fallback : Number(value);
  var px = (v) => `${Math.round(v * 10) / 10}px`;
  var pad2 = (n) => String(n).padStart(2, "0");
  var DEF = {
    paper: "#141a1b",
    ink: "#ede6d8",
    muted: "#a59e91",
    line: "#363f40",
    accent: "#e2683d",
    accentInk: "#e2683d",
    onAccent: "#141a1b",
    veil: "#0f1415",
    shade: "#000000",
    ph0: "#2d6f74",
    ph1: "#c4512f",
    ph2: "#b98a3e",
    ph3: "#d8c9ad",
    phA: "#1a1714",
    phB: "#efe4cc",
    base: "#f6f3ee",
    text: "#1d1f22",
    subtle: "#5c5f66",
    rule: "#dbd6cd",
    highlight: "#b4532a",
    surface: "#ffffff"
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
  var hexOf = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
  var WHITE = [255, 255, 255];
  var BLACK = [0, 0, 0];
  var away = (bg) => contrast(WHITE, bg) >= contrast(BLACK, bg) ? WHITE : BLACK;
  var best = (bg, list) => list.filter(Boolean).reduce((a, b) => contrast(b, bg) > contrast(a, bg) ? b : a);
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
  var far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) >= 90;
  var rotHue = (rgb, deg) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    if (!d) return rgb.slice();
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    let h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = ((h / 6 + deg / 360) % 1 + 1) % 1;
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = (t) => {
      t = (t + 1) % 1;
      return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
    };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => Math.round(v * 255));
  };
  var rgba = (rgb, a) => `rgba(${rgb.join(",")},${a})`;
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const isDefault = (key) => hexOf(get(key)) === DEF[key];
    const theme = palette === "theme";
    const bg = theme ? get("base") : get("paper");
    const light = contrast(BLACK, bg) > contrast(WHITE, bg);
    const tx0 = theme ? get("text") : get("ink");
    const tx = contrast(tx0, bg) >= 7 ? tx0 : lift(best(bg, [tx0, get("text"), get("ink"), get("base")]), bg, 7);
    const mu0 = theme ? get("subtle") : get("muted");
    const muOk = (c) => contrast(c, bg) >= 4.5 && sameSide(c, bg, tx) && contrast(c, bg) < contrast(tx, bg);
    const mu = muOk(mu0) ? mu0 : lift(mixRgb(tx, bg, 0.4), bg, 4.5);
    const ln0 = theme ? get("rule") : get("line");
    const ln = contrast(ln0, bg) >= 1.08 && contrast(ln0, bg) <= 2.6 && sameSide(ln0, bg, tx) ? ln0 : mixRgb(tx, bg, 0.16);
    const label = mixRgb(ln, bg, 0.4);
    const ac = theme ? get("highlight") : get("accent");
    const al = lift(ac, bg, 3);
    const ai0 = theme ? null : get("accentInk");
    const ai = ai0 && contrast(ai0, bg) >= 4.5 && sameSide(ai0, bg, tx) ? ai0 : lift(ac, bg, 4.5);
    const oa = lift(best(al, [theme ? null : get("onAccent"), bg, tx]), al, 4.5);
    const ah = mixRgb(away(oa), al, 0.14);
    let vl;
    if (!theme) vl = get("veil");
    else if (!isDefault("veil") && hexOf(get("veil")) !== hexOf(get("paper"))) vl = get("veil");
    else vl = light ? mixRgb(WHITE, bg, 0.45) : mixRgb(BLACK, bg, 0.3);
    const vt = contrast(tx, vl) >= 7 ? tx : lift(best(vl, [tx, bg, get("text"), get("ink")]), vl, 7);
    const vm = contrast(mu, vl) >= 4.5 && sameSide(mu, vl, vt) ? mu : lift(mixRgb(vt, vl, 0.4), vl, 4.5);
    const vln = contrast(ln, vl) >= 1.15 && sameSide(ln, vl, vt) ? ln : mixRgb(vt, vl, 0.18);
    const va = lift(al, vl, 3);
    const vo = lift(best(va, [oa, vl, vt]), va, 4.5);
    const vh = mixRgb(away(vo), va, 0.14);
    const shRgb = theme ? light ? tx : BLACK : get("shade");
    const shA = light ? 0.24 : 0.55;
    let ph, pa, pb;
    if (theme) {
      const auto = {
        ph0: mixRgb(al, bg, 0.65),
        ph1: rotHue(al, 35),
        ph2: mixRgb(rotHue(al, -40), bg, 0.7),
        ph3: mixRgb(tx, bg, 0.12),
        phA: mixRgb(tx, al, 0.85),
        phB: light ? bg : mixRgb(tx, bg, 0.9)
      };
      const pick = (key) => isDefault(key) ? auto[key] : get(key);
      ph = ["ph0", "ph1", "ph2", "ph3"].map(pick);
      pa = pick("phA");
      pb = pick("phB");
    } else {
      ph = ["ph0", "ph1", "ph2", "ph3"].map(get);
      pa = get("phA");
      pb = get("phB");
    }
    if (new Set(ph.map(hexOf)).size === 1) {
      let c = ph[0];
      if (contrast(c, bg) < 1.15) c = lift(c, bg, 1.3);
      ph = [c, mixRgb(c, away(c), 0.62), rotHue(c, 35), mixRgb(rotHue(c, -35), bg, 0.6)];
    }
    if (hexOf(pa) === hexOf(pb)) pb = lift(rotHue(pb, 40), pa, 3);
    return {
      bg: hexOf(bg),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      label: hexOf(label),
      labelMuted: hexOf(lift(mu, label, 4.5)),
      al: hexOf(al),
      ai: hexOf(ai),
      oa: hexOf(oa),
      ah: hexOf(ah),
      vl: hexOf(vl),
      vt: hexOf(vt),
      vm: hexOf(vm),
      vln: hexOf(vln),
      va: hexOf(va),
      vo: hexOf(vo),
      vh: hexOf(vh),
      sh: rgba(shRgb, shA),
      sh2: rgba(shRgb, Math.round(shA * 0.85 * 100) / 100),
      gr: light ? "0.28" : "0.55",
      light,
      ph: ph.map(hexOf),
      pa: hexOf(pa),
      pb: hexOf(pb)
    };
  }
  var FRINGE = Array.from({ length: 14 }, (_, i) => `M${17.5 + i * 3} 78v${i % 2 ? 7 : 8.5}`).join("");
  var ART = [
    { vb: "0 0 80 100", r: 0.8, g: 0, body: `<ellipse class="ca o2" cx="40" cy="89" rx="24" ry="3.4"/><g class="m"><path class="cb" d="M30 18h20v7c0 2 10 5 14 14 5 10 5 25 0 36-4 9-11 13-24 13s-20-4-24-13c-5-11-5-26 0-36 4-9 14-12 14-14z"/><rect class="ca" x="29" y="16" width="22" height="3" rx="1.2"/><path class="ca" d="M21 39c7-7 31-7 38 0 1 3 0 5-1 7l-3 7-3-6-3 9-4-8-4 10-4-9-4 8-3-7-3 6-3-6c-2-3-4-7-3-11z"/></g>` },
    { vb: "0 0 120 90", r: 4 / 3, g: 2, body: `<ellipse class="ca o2" cx="60" cy="84" rx="44" ry="2.6"/><g class="m"><rect class="ca" x="13" y="10" width="94" height="68" rx="1.5"/><rect class="cb" x="16" y="13" width="88" height="35" rx="3"/><rect class="c1" x="16" y="50" width="88" height="25" rx="3"/><rect class="ca" x="16" y="47.6" width="88" height="1.6"/></g>` },
    { vb: "0 0 100 100", r: 1, g: 1, body: `<ellipse class="ca o2" cx="50" cy="88" rx="26" ry="3.2"/><g class="m"><path class="cb" d="M50 16c19 0 32 13 32 32 0 20-12 34-32 34S17 69 18 50c1-20 13-34 32-34z"/><rect class="ca o3" x="19" y="49" width="62" height="1"/><rect class="cb" x="41" y="80" width="18" height="4.5" rx="1"/></g>` },
    { vb: "0 0 80 100", r: 0.8, g: 3, body: `<ellipse class="ca o2" cx="40" cy="90" rx="28" ry="3"/><g class="m"><path class="ca" d="M18 50l-5 38h4.5l6-38zM62 50l5 38h-4.5l-6-38zM29 50l-2 34h3.2l2.4-34zM51 50l2 34h-3.2l-2.4-34z"/><rect class="ca" x="13" y="34" width="54" height="17" rx="1.5"/><path class="sb" d="M15 36l13 13M23 36l13 13M31 36l13 13M39 36l13 13M47 36l13 13M55 36l10 10M15 44l5 5M28 36l-13 13M36 36l-13 13M44 36l-13 13M52 36l-13 13M60 36l-13 13M65 39l-10 10M65 47l-2 2"/></g>` },
    { vb: "0 0 75 100", r: 0.75, g: 0, body: `<g class="m"><rect class="cb" x="16" y="16" width="43" height="62"/><rect class="c1" x="25" y="16" width="5" height="62"/><rect class="ca" x="30" y="16" width="3" height="62"/><rect class="c1" x="41" y="16" width="10" height="62"/><rect class="ca" x="51" y="16" width="2.4" height="62"/><rect class="c3" x="36" y="16" width="2" height="62"/><path class="sb" d="${FRINGE}"/><rect class="ca" x="10" y="13.5" width="55" height="2.6" rx="1.3"/></g>` },
    { vb: "0 0 75 100", r: 0.75, g: "b", body: `<rect class="sa o2" x="9" y="9" width="57" height="82" fill="none"/><g class="m"><path class="c0" d="M17 74V42a20.5 20.5 0 0 1 41 0v32z"/><path class="c1" d="M27 60a10.5 10.5 0 0 1 21 0z"/><path class="sb o6" d="M17 63.5h41M17 66.5h41M17 69.5h41M17 72.5h41"/></g><rect class="ca" x="45" y="82" width="13" height="1"/>` },
    { vb: "0 0 120 90", r: 4 / 3, g: 2, body: `<ellipse class="ca o2" cx="60" cy="81" rx="40" ry="2.6"/><g class="m"><path class="cb" d="M22 56h76c0 14-17 22-38 22s-38-8-38-22z"/><path class="ca" d="M33 42h54c0 11-12 16-27 16s-27-5-27-16z"/><path class="c1" d="M44 30h32c0 8-7 12-16 12s-16-4-16-12z"/><rect class="c3" x="22" y="55" width="76" height="1.6" rx=".8"/><rect class="cb" x="33" y="41" width="54" height="1.4" rx=".7"/><rect class="cb" x="44" y="29.2" width="32" height="1.2" rx=".6"/></g>` },
    { vb: "0 0 100 100", r: 1, g: "b", body: `<g class="m"><path class="st" stroke-width="8.5" d="M59.9 20.8A29 29 0 1 1 21 48"/><path class="st" stroke-width="4.2" d="M21 48A29 29 0 0 1 40.1 20.8"/></g><rect class="c1" x="71" y="74" width="9" height="9"/>` }
  ];
  var ART_RATIO = ART.map((a) => a.r);
  var artSvg = (k, cls = "art") => {
    const a = ART[k % 8];
    return `<svg class="${cls}" viewBox="${a.vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect class="g" x="-20" y="-20" width="160" height="140"/>${a.body}</svg>`;
  };
  function artColours(plan, k) {
    const set = Math.floor(k / 8), a = ART[k % 8];
    const P = (i) => rgbOf(plan.ph[(i + set) % 4]);
    const pb0 = rgbOf(plan.pb), pa0 = rgbOf(plan.pa);
    const G = a.g === "b" ? pb0 : P(a.g);
    const vars = { "--g": hexOf(G) };
    for (let i = 0; i < 4; i++) {
      const c = P(i);
      vars[`--p${i}`] = hexOf(contrast(c, G) >= 1.25 || far(c, G) ? c : lift(c, G, 1.5));
    }
    vars["--pa"] = hexOf(contrast(pa0, G) >= 1.8 ? pa0 : lift(pa0, G, 2.4));
    vars["--pb"] = hexOf(a.g === "b" || contrast(pb0, G) >= 1.3 || far(pb0, G) ? pb0 : lift(pb0, G, 1.6));
    return vars;
  }
  var GRAIN = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .09 0"/></filter><rect width="200" height="200" filter="url(#n)"/></svg>');
  var GRAIN_DARK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .1 0"/></filter><rect width="200" height="200" filter="url(#n)"/></svg>');
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Songti SC", "SimSun", serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var ICON = {
    close: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5.5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13.5M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  var HOV = (sel) => `.work.hov ${sel},.work:has(.open:focus-visible) ${sel}`;
  var css = `
.chapter{position:relative;box-sizing:border-box;inline-size:100%;padding:var(--k-pad,144px) var(--k-m,104px);overflow-x:clip;
  background:var(--k-bg);color:var(--k-tx);font-family:${BODY};
  border:0 solid var(--paper);border-right-color:var(--ink);border-bottom-color:var(--muted);border-left-color:var(--line)}
.chapter *{box-sizing:border-box}
.grain{position:absolute;inset:0;z-index:0;pointer-events:none;background-image:url("${GRAIN}");background-size:200px 200px;opacity:var(--k-gr,.55)}
.light .grain{background-image:url("${GRAIN_DARK}")}
.wrap{position:relative;z-index:1;max-inline-size:1240px;margin:0 auto;transition:opacity .26s;
  border:0 solid var(--accent);border-right-color:var(--accent-ink);border-bottom-color:var(--on-accent);border-left-color:var(--veil)}
.vopen .wrap{opacity:.5}
.still .wrap{transition:none}
.head{border:0 solid var(--shade);border-right-color:var(--ph0);border-bottom-color:var(--ph1);border-left-color:var(--ph2)}
.top{display:flex;justify-content:space-between;align-items:baseline;gap:8px 20px;flex-wrap:wrap;
  border:0 solid var(--ph3);border-right-color:var(--ph-a);border-left-color:var(--ph-b)}
.eyebrow{min-inline-size:0;margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-ai);overflow-wrap:anywhere}
.count{margin:0 0 0 auto;max-inline-size:100%;font:500 12px/1.4 ${MONO};color:var(--k-mu);overflow-wrap:anywhere}
.heading{margin:40px 0 0;max-inline-size:70%;font-family:${DISPLAY};font-weight:400;font-size:var(--k-hs,72px);line-height:1.04;letter-spacing:-.01em;
  color:var(--k-tx);text-wrap:balance;overflow-wrap:anywhere;border:0 solid var(--base);border-right-color:var(--text);border-left-color:var(--subtle)}
.heading em{font-style:italic}
.intro{margin:22px 0 0;max-inline-size:520px;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.wall{position:relative;list-style:none;margin:var(--k-hw,72px) 0 0;padding:0;block-size:var(--wh,auto);
  border:0 solid var(--rule);border-right-color:var(--highlight);border-left-color:var(--surface)}
.work{position:absolute;left:0;top:0;margin:0;inline-size:var(--iw,240px)}
.hang{display:block}
.open{appearance:none;display:block;inline-size:var(--iw,240px);block-size:var(--ih,300px);margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;
  cursor:zoom-in;-webkit-tap-highlight-color:transparent}
.open:focus:not(:focus-visible){outline:none}
.open:focus-visible{outline:2px solid var(--k-al);outline-offset:6px}
.pic{position:relative;display:block;inline-size:100%;block-size:100%;transition:transform .26s ${SPRING_EASE}}
.shd,.shd2{position:absolute;inset:0;border-radius:var(--k-r,0px);pointer-events:none}
.shd{box-shadow:0 18px 32px -22px var(--k-sh)}
.shd2{box-shadow:0 30px 44px -26px var(--k-sh2);opacity:0;transition:opacity .26s ${EASE}}
.frame{position:absolute;inset:0;overflow:hidden;border-radius:var(--k-r,0px);background:var(--g,var(--k-ln))}
.frame img,.frame video{display:block;inline-size:100%;block-size:100%;object-fit:cover;transition:transform .26s ${EASE}}
.frame .art{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;pointer-events:none;transition:transform .26s ${EASE}}
.art .g{fill:var(--g)}.art .c0{fill:var(--p0)}.art .c1{fill:var(--p1)}.art .c3{fill:var(--p3)}.art .ca{fill:var(--pa)}.art .cb{fill:var(--pb)}
.art .st{fill:none;stroke:var(--pa);stroke-linecap:round}.art .sb{fill:none;stroke:var(--pb);stroke-width:1.1}.art .sa{stroke:var(--pa);stroke-width:.8}
.art .o2{opacity:.22}.art .o3{opacity:.3}.art .o6{opacity:.6}
.art .m{transform-box:view-box;transform-origin:50% 56%}
.away .frame,.away .shd,.away .shd2{opacity:0}
.away .pic::after{content:"";position:absolute;inset:0;background:var(--k-ln);border-radius:var(--k-r,0px)}
.tag{position:relative;margin-top:18px;inline-size:var(--lw,240px);margin-left:var(--lx,0px);padding:14px;
  background:var(--k-label);border-radius:3px 14px 14px 3px}
.r1{display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px 14px}
.nmw{flex:1 1 8rem;min-inline-size:0;display:flex;align-items:baseline;gap:10px}
.no{flex:none;display:grid;place-items:center;min-inline-size:24px;block-size:24px;border-radius:50%;
  font:500 11px/1 ${MONO};color:var(--k-tx);background:var(--k-bg)}
.nm{display:block;min-inline-size:0;margin:0;font:400 20px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;cursor:zoom-in}
.side{display:flex;flex-direction:column;align-items:flex-end;gap:6px;max-inline-size:100%}
.pr{max-inline-size:100%;font:500 13px/1.85 ${MONO};color:var(--k-tx);overflow-wrap:anywhere}
.r2{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:6px 14px;margin-top:8px}
.dt{flex:1 1 8rem;min-inline-size:0;margin:0;font:400 12px/1.5 ${MONO};letter-spacing:.02em;color:var(--k-labelMuted);overflow-wrap:anywhere}
.lk{display:inline-flex;align-items:center;gap:6px;max-inline-size:100%;min-block-size:28px;padding:4px 9px;
  border-radius:3px 12px 12px 3px;background:var(--k-bg);color:var(--k-tx);font:500 13px/1.35 ${BODY};text-decoration:none;overflow-wrap:anywhere}
a.lk:focus-visible,a.cta:focus-visible{outline:2px solid var(--k-al);outline-offset:3px}
.nt{margin:10px 0 0;font:italic 400 15px/1.45 ${DISPLAY};color:var(--k-labelMuted);overflow-wrap:anywhere}
${HOV(".pic")}{transform:translateY(-4px)}
${HOV(".shd2")}{opacity:1}
${HOV(".frame img")},${HOV(".frame video")},${HOV(".frame .art")}{transform:scale(1.02)}
${HOV(".no")},.work:has(.open:active,.nm:active) .no{background:var(--k-al);color:var(--k-oa)}
.work .open:active .pic,.work:has(.nm:active) .pic{transform:scale(.97)}
.still .pic,.still .shd2,.still .frame img,.still .frame video,.still .frame .art{transition:none!important}
.still .work .pic,.still .work .frame img,.still .work .frame video,.still .work .frame .art{transform:none!important}
.still .work .shd2{opacity:0!important}
.foot{margin:var(--k-ft,104px) auto 0;max-inline-size:640px;text-align:center}
.closing{margin:0;font-family:${DISPLAY};font-style:italic;font-weight:400;font-size:var(--k-cs,34px);line-height:1.25;color:var(--k-tx);overflow-wrap:anywhere}
.ctaw{margin:28px 0 0}
.closing+.ctaw{margin-top:28px}.foot>.ctaw:first-child{margin-top:0}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:48px;max-inline-size:100%;padding:10px 22px;
  border-radius:5px 24px 24px 5px;color:var(--k-oa);background:var(--k-al);font:500 15px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere}
.cta::before,.vbtn::before{content:"";flex:none;inline-size:7px;block-size:7px;border-radius:50%;background:currentColor}
.footnote{margin:22px 0 0;font:400 12px/1.5 ${MONO};color:var(--k-mu);overflow-wrap:anywhere}
.foot>.footnote:first-child{margin-top:0}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.keep{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
.sro{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.narrow .heading{max-inline-size:none}
.narrow .intro{font-size:15px}
.narrow .nt{font-size:13px}
.narrow .cta{display:flex;inline-size:100%}
.pend .hang{transform:translateY(-${DROP_PX}px)}
.pend .frame{clip-path:inset(0 0 100% 0)}
.pend .shd{opacity:0}
.pend .art .m{transform:scale(.94)}
.pend .tag{opacity:0;transform:translateY(${TXT_PX}px)}
.pendw .wall{opacity:0;transform:translateY(24px)}
.vw{position:fixed;inset:0;z-index:2147483000;font-family:${BODY};color:var(--k-vt);-webkit-tap-highlight-color:transparent}
.vv{position:absolute;inset:0;background:var(--k-vl);opacity:.97}
.vs{position:absolute;inset:0;overflow:hidden}
.stack .vs{overflow-y:auto;overscroll-behavior:contain;padding:64px 16px 40px}
.stage{position:fixed;left:0;top:0;perspective:1800px;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab}
.stack .stage{position:relative;inline-size:100%}
.stage.drag{cursor:grabbing}
.card{position:absolute;inset:0;transform-style:preserve-3d;transform-origin:50% 50%}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;pointer-events:none}
.face.fb{transform:rotateY(180deg)}
.fp{position:absolute;overflow:hidden;border-radius:var(--k-r,0px);background:var(--g,var(--k-vln));box-shadow:0 34px 64px -34px var(--k-sh);pointer-events:auto}
.fp img,.fp video,.fp .art{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;object-fit:cover;pointer-events:none}
.xf{position:absolute;z-index:2;pointer-events:none}
.info{position:fixed;display:flex;flex-direction:column;justify-content:safe center;overflow-y:auto;overscroll-behavior:contain;padding:6px}
.info>*{flex:none}
.stack .info{position:static;display:block;margin-top:22px}
.vno{display:flex;align-items:center;flex-wrap:wrap;gap:5px;margin:0;min-inline-size:0;padding:3px}
.vno span{inline-size:7px;block-size:7px;border-radius:50%;background:var(--k-vm)}
.vno .current{inline-size:16px;block-size:10px;border-radius:3px 8px 8px 3px;background:var(--k-va)}
.stack .vno{justify-content:center}
.vname{margin:18px 0 0;font:400 var(--k-vn,40px)/1.1 ${DISPLAY};color:var(--k-vt);overflow-wrap:anywhere;outline:none}
.vname:focus-visible{outline:2px solid var(--k-va);outline-offset:3px}
.stack .vname{margin-top:0;font-size:26px}
.vdt{margin:12px 0 0;font:400 13px/1.5 ${MONO};color:var(--k-vm);overflow-wrap:anywhere}
.vnt{margin:20px 0 0;font:italic 400 18px/1.5 ${DISPLAY};color:var(--k-vt);overflow-wrap:anywhere}
.stack .vnt{font-size:16px}
.vbuy{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin-top:24px}
.vpr{max-inline-size:100%;font:500 15px/1.4 ${MONO};color:var(--k-vt);overflow-wrap:anywhere}
.vbtn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-block-size:48px;max-inline-size:100%;padding:10px 20px;border-radius:5px 24px 24px 5px;
  background:var(--k-va);color:var(--k-vo);font:500 15px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere}
.lk>span,.cta>span,.vbtn>span{min-inline-size:0}
.arr{flex:none}
a.vbtn:focus-visible{outline:2px solid var(--k-vt);outline-offset:3px}
.stack .vbtn{display:flex;inline-size:100%}
.vnav{position:fixed;display:flex;align-items:center;gap:12px}
.stack .vnav{position:static;justify-content:space-between;margin-top:16px}
.rb{appearance:none;flex:none;display:grid;place-items:center;inline-size:48px;block-size:48px;margin:0;padding:0;border:0;border-radius:50%;
  background:var(--k-vt);color:var(--k-vl);cursor:pointer}
.vprev{border-radius:50% 8px 8px 50%}
.vnext{border-radius:8px 50% 50% 8px}
.rb,a.lk,a.cta,a.vbtn{transition:transform .23s ${SPRING_EASE}}
.rb:is(:hover,:active),a.vbtn:is(:hover,:active){background:var(--k-vh);color:var(--k-vo)}
a.lk:is(:hover,:active),a.cta:is(:hover,:active){background:var(--k-ah);color:var(--k-oa)}
.chapter:not(.still) :is(.rb,a.lk,a.cta,a.vbtn):hover{transform:translateY(-2px) rotate(-2deg)}
.chapter:not(.still) :is(.rb,a.lk,a.cta,a.vbtn):active{transform:scale(.94)}
.rb:focus{outline:none}
.rb:focus-visible{outline:2px solid var(--k-va);outline-offset:3px}
.rb svg{inline-size:20px;block-size:20px}
.rb path{stroke-width:2}
.vclose{position:fixed;top:28px;right:28px;inline-size:44px;block-size:44px}
.vclose svg{inline-size:16px;block-size:16px}
.stack .vclose{top:12px;right:12px}
.solo .vprev,.solo .vnext{visibility:hidden}
`;
  var ratioOfAsset = (entry) => {
    const w = Number(entry?.assetWidth), h = Number(entry?.assetHeight);
    return entry?.geometryMode === "asset" && w > 0 && h > 0 ? w / h : null;
  };
  var fitIn = (bw, bh, r) => {
    let w = bw, h = bw / r;
    if (h > bh) {
      h = bh;
      w = bh * r;
    }
    return { x: (bw - w) / 2, y: (bh - h) / 2, w, h };
  };
  function packRows(ratios, W, h0, g, maxN) {
    const n = ratios.length;
    if (!n) return [];
    if (n < 2) return [[0]];
    const fillH = (a, b) => {
      let s = 0;
      for (let i = a; i < b; i++) s += ratios[i];
      return (W - (b - a - 1) * g) / s;
    };
    const cost = (a, b, last) => {
      const d = fillH(a, b) / h0;
      if (last && d >= 1) return 0.04;
      return (d - 1) ** 2 * (d > 1.25 || d < 0.78 ? 6 : 1);
    };
    const best2 = Array(n + 1).fill(Infinity), from = Array(n + 1).fill(-1);
    best2[0] = 0;
    for (let b = 2; b <= n; b++) for (let len = 2; len <= Math.min(maxN, b); len++) {
      const a = b - len;
      if (!Number.isFinite(best2[a])) continue;
      const c = best2[a] + cost(a, b, b === n) + 0.03;
      if (c < best2[b]) {
        best2[b] = c;
        from[b] = a;
      }
    }
    if (!Number.isFinite(best2[n])) return [Array.from({ length: n }, (_, i) => i)];
    const rows = [];
    for (let b = n; b > 0; b = from[b]) rows.unshift(Array.from({ length: b - from[b] }, (_, i) => from[b] + i));
    return rows;
  }
  var played = /* @__PURE__ */ new WeakSet();
  var keyOf = (host) => host.parentNode || host;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(num(motion.density, 1), 0.7, 1.3);
    const rowHeight = clamp(num(motion.rowHeight, 1), 0.8, 1.3);
    const radius = clamp(num(motion.radius, 0), 0, 12);
    const notesOn = still || motion.notes !== false;
    const grainOn = motion.grain !== false;
    const listed = (Array.isArray(config.works) ? config.works : []).slice(0, MAX_ITEMS).map((it, k) => ({ it: it && typeof it === "object" ? it : {}, k }));
    let items = listed.filter(({ it }) => filled(it.name));
    if (!items.length && listed.length) items = listed.slice(0, 1);
    const N = items.length;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    for (const key of ["bg", "tx", "mu", "ln", "label", "labelMuted", "al", "ai", "oa", "ah", "vl", "vt", "vm", "vln", "va", "vo", "vh", "sh", "sh2", "gr"]) chapter.style.setProperty(`--k-${key}`, plan[key]);
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("light", plan.light);
    chapter.setAttribute("aria-labelledby", "lw-heading");
    root.append(chapter);
    if (grainOn) {
      const gr = make("div", "grain");
      gr.setAttribute("aria-hidden", "true");
      chapter.append(gr);
    }
    const A11Y = ["view", "link", "prev", "next", "close", "status"];
    const spoken = (key, vars = {}) => Object.entries(vars).reduce((s, [k, v]) => s.split(`{${k}}`).join(v), str(config.a11y?.[key])).replace(/\{\s*[\p{L}_][\p{L}\p{N}_]*\s*\}/gu, "").replace(/\s+([:：,，.])/gu, "$1").replace(/([:：,，])(?=[:：,，])/gu, "").replace(/\s{2,}/g, " ").replace(/^[\s:：,，·–—-]+|[\s:：,，·–—-]+$/gu, "").trim();
    for (const key of A11Y) if (filled(config.a11y?.[key])) {
      const keep2 = ctx.text("span", "keep", `a11y.${key}`);
      keep2.setAttribute("aria-hidden", "true");
      chapter.append(keep2);
    }
    const widthNow = () => chapter.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const tpl = make("div", "tpl");
    tpl.setAttribute("aria-hidden", "true");
    const home = /* @__PURE__ */ new Map();
    const keep = (path) => {
      if (home.has(path) || !filled(readAt(config, path))) return;
      const s = ctx.text("span", "", path);
      tpl.append(s);
      home.set(path, s);
    };
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const top = make("div", "top");
    if (filled(config.eyebrow)) top.append(ctx.text("p", "eyebrow", "eyebrow"));
    let oneOnly = N === 1;
    try {
      oneOnly = new Intl.PluralRules(String(host.closest?.("[lang]")?.getAttribute("lang") || document.documentElement.lang || "en")).select(N) === "one";
    } catch {
    }
    if (motion.count === true && filled(config.countLabel) && !oneOnly && N > 0) {
      const count = make("p", "count");
      count.append(make("span", "cn", pad2(N)), document.createTextNode(" "), ctx.text("span", "", "countLabel"));
      top.append(count);
    } else keep("countLabel");
    head.append(top);
    const h2 = ctx.mark(make("h2", "heading"), "heading");
    h2.id = "lw-heading";
    const htext = String(config.heading ?? ""), pattern = /\*([^*\n]+)\*/g;
    let last = 0, match;
    while (match = pattern.exec(htext)) {
      if (match.index > last) h2.append(document.createTextNode(htext.slice(last, match.index)));
      h2.append(make("em", "", match[1]));
      last = pattern.lastIndex;
    }
    if (last < htext.length) h2.append(document.createTextNode(htext.slice(last)));
    head.append(h2);
    if (filled(config.intro)) head.append(ctx.text("p", "intro", "intro"));
    wrap.append(head);
    const wall = make("ul", "wall");
    wall.dataset.actBlock = "works";
    wall.setAttribute("role", "list");
    wrap.append(wall);
    const cells = items.map(({ it, k }, i) => {
      const at = `works.${k}`;
      const name = str(it.name), details = str(it.details), price = str(it.price), note = str(it.note), linkText = str(it.link?.text);
      const li = make("li", "work");
      const vars = artColours(plan, k);
      for (const [key, value] of Object.entries(vars)) li.style.setProperty(key, value);
      const hang = make("div", "hang");
      const btn = make("button", "open");
      btn.type = "button";
      const whole = [name || String(i + 1), details.replace(/\s*·\s*/g, ", "), price].filter(Boolean).join(", ");
      btn.setAttribute("aria-label", filled(config.a11y?.view) ? spoken("view", { name: whole, n: String(i + 1), total: String(N) }) || whole : whole);
      const pic = make("span", "pic"), shd = make("span", "shd"), shd2 = make("span", "shd2");
      const media = it.image;
      const hasImg = Boolean(media && (typeof media.src === "string" && media.src.trim() || typeof Blob === "function" && media.file instanceof Blob));
      const frame = ctx.slot(`${at}.image`, { className: "frame" });
      const img = frame.querySelector("img,video");
      let art = null;
      if (!hasImg) {
        frame.classList.add("empty");
        if (img && img.localName === "img") {
          img.src = BLANK;
          img.alt = "";
        }
        frame.insertAdjacentHTML("beforeend", artSvg(k));
        art = frame.lastElementChild;
      } else if (img && img.localName === "img" && !filled(media.alt)) img.alt = [name, details].filter(Boolean).join(", ");
      pic.append(shd, shd2, frame);
      btn.append(pic);
      hang.append(btn);
      const tag = make("div", "tag");
      const txt = make("div", "txt");
      const r1 = make("div", "r1"), nmw = make("div", "nmw");
      const no = make("span", "no", pad2(i + 1));
      no.setAttribute("aria-hidden", "true");
      const nm = ctx.text("span", "nm", `${at}.name`);
      nmw.append(no, nm);
      r1.append(nmw);
      home.set(`${at}.name`, nm);
      const side = make("div", "side");
      if (price) {
        const pr = ctx.text("span", "pr", `${at}.price`);
        side.append(pr);
        home.set(`${at}.price`, pr);
      }
      let lk = null;
      if (linkText) {
        const href = ctx.href(`${at}.link.link`);
        lk = make(href ? "a" : "span", "lk");
        if (href) {
          lk.setAttribute("href", href);
          const label = spoken("link", { link: linkText, name, n: String(i + 1), total: String(N) });
          if (label) lk.setAttribute("aria-label", label);
        }
        const lt = ctx.text("span", "", `${at}.link.text`);
        const arr = make("span", "arr", "↗");
        arr.setAttribute("aria-hidden", "true");
        lk.append(lt, arr);
        home.set(`${at}.link.text`, lt);
      }
      if (lk && !details) side.append(lk);
      if (side.firstChild) r1.append(side);
      txt.append(r1);
      if (details) {
        const r2 = make("div", "r2");
        const dt = ctx.text("p", "dt", `${at}.details`);
        home.set(`${at}.details`, dt);
        r2.append(dt);
        if (lk) r2.append(lk);
        txt.append(r2);
      }
      if (note && notesOn) {
        const nt = ctx.text("p", "nt", `${at}.note`);
        txt.append(nt);
        home.set(`${at}.note`, nt);
      }
      tag.append(txt);
      li.append(hang, tag);
      wall.append(li);
      const asset = hasImg ? ratioOfAsset(media) : null;
      const artR = ART_RATIO[k % 8];
      return {
        li,
        hang,
        btn,
        pic,
        shd,
        frame,
        img: hasImg ? img : null,
        art,
        tag,
        nm,
        k,
        i,
        it,
        at,
        name,
        details,
        price,
        note,
        linkText,
        hasImg,
        vars,
        ratio: hasImg ? asset ? clamp(asset, 0.6, 1.8) : 1 : artR,
        bigRatio: hasImg ? asset ? clamp(asset, 0.25, 4) : 1 : artR,
        pending: false
      };
    });
    for (const { k } of items) keep(`works.${k}.note`);
    chapter.append(tpl);
    let foot = null;
    const ctaOn = filled(config.cta?.text);
    if (filled(config.closing) || ctaOn || filled(config.footnote)) {
      foot = make("div", "foot");
      foot.dataset.actBlock = "foot";
      if (filled(config.closing)) foot.append(ctx.text("p", "closing", "closing"));
      if (ctaOn) {
        const href = ctx.href("cta.link");
        const ctaw = make("p", "ctaw");
        const a = make(href ? "a" : "span", "cta");
        if (href) a.setAttribute("href", href);
        const arr = make("span", "arr", "→");
        arr.setAttribute("aria-hidden", "true");
        a.append(ctx.text("span", "", "cta.text"), arr);
        ctaw.append(a);
        foot.append(ctaw);
      }
      if (filled(config.footnote)) foot.append(ctx.text("p", "footnote", "footnote"));
      wrap.append(foot);
    } else if (cells.length) cells[cells.length - 1].tag.dataset.actBlock = "foot";
    else wrap.dataset.actBlock = "foot";
    const footBlock = foot || (cells.length ? cells[cells.length - 1].tag : wall);
    let narrowNow = false;
    function layout() {
      const Wc = widthNow(), narrow = Wc < 720;
      narrowNow = narrow;
      const m = narrow ? 16 : clamp(0.065 * Wc, 20, 104);
      const W = Math.max(1, Math.min(1240, Wc - 2 * m));
      const set = (k, v) => chapter.style.setProperty(k, v);
      set("--k-m", px(m));
      set("--k-pad", `${Math.round(clamp(0.1 * Wc, 80, 144) * density)}px`);
      set("--k-hs", narrow ? "34px" : px(clamp(0.046 * Wc, 40, 72)));
      set("--k-hw", `${Math.round((narrow ? 48 : 72) * density)}px`);
      set("--k-ft", `${Math.round((narrow ? 72 : 104) * density)}px`);
      set("--k-cs", narrow ? "22px" : px(clamp(0.024 * Wc, 24, 34)));
      chapter.classList.toggle("narrow", narrow);
      const place = [];
      if (narrow) {
        cells.forEach((c, i) => {
          const w = c.ratio >= 1.15 ? W : c.ratio >= 0.9 ? 0.82 * W : 0.7 * W;
          const right = i % 2 === 1 && w < W - 0.5;
          const lw = Math.min(W, Math.max(w, 240));
          place.push({ c, x: right ? W - w : 0, w, h: w / c.ratio, lw, lx: right ? w - lw : 0, row: i });
        });
      } else {
        const medium = W < 1e3;
        const h0 = (medium ? clamp(0.3 * Wc, 200, 260) : clamp(0.24 * Wc, 240, 340)) * rowHeight;
        const g = 44 * density;
        const rows = packRows(cells.map((c) => c.ratio), W, h0, g, medium ? 3 : 4);
        rows.forEach((row, ri) => {
          const sum = row.reduce((s, j) => s + cells[j].ratio, 0), fill = (W - (row.length - 1) * g) / sum;
          let h = ri === rows.length - 1 && fill > 1.25 * h0 ? h0 : clamp(fill, 0.78 * h0, 1.25 * h0);
          if (h * sum + (row.length - 1) * g > W + 0.5) h = fill;
          const total = h * sum + (row.length - 1) * g;
          let x = Math.max(0, (W - total) / 2);
          row.forEach((j, q) => {
            const c = cells[j], w = c.ratio * h;
            const room = q < row.length - 1 ? g : Math.max(0, W - (x + w));
            const lw = Math.max(w, Math.min(200, w + room - 12));
            place.push({ c, x, w, h, lw, lx: 0, row: ri });
            x += w + g;
          });
        });
      }
      for (const p of place) {
        const s = p.c.li.style;
        s.left = px(p.x);
        s.setProperty("--iw", px(p.w));
        s.setProperty("--ih", px(p.h));
        s.setProperty("--lw", px(p.lw));
        s.setProperty("--lx", px(p.lx));
      }
      const heights = place.map((p) => p.c.li.offsetHeight);
      const gapY = (narrow ? 56 : 76) * density;
      let y = 0, idx = 0;
      while (idx < place.length) {
        const row = place[idx].row;
        let rh = 0;
        for (; idx < place.length && place[idx].row === row; idx++) {
          place[idx].c.li.style.top = px(y);
          rh = Math.max(rh, heights[idx]);
        }
        y += rh + gapY;
      }
      wall.style.setProperty("--wh", px(place.length ? y - gapY : 0));
      order = [...place].sort((a, b) => a.row - b.row || a.x - b.x).map((p) => p.c);
    }
    let order = cells.slice();
    let state = still || played.has(keyOf(host)) || !cells.length ? "done" : "wait";
    const anims = /* @__PURE__ */ new Set();
    let raf = 0, lastFrame = 0, frozenY = 0;
    if (state === "wait") {
      if (lite) chapter.classList.add("pendw");
      else for (const c of cells) {
        c.pending = true;
        c.li.classList.add("pend");
      }
    }
    const tick = () => {
      lastFrame = performance.now();
      raf = anims.size ? requestAnimationFrame(tick) : 0;
    };
    scope.add(() => {
      if (raf) cancelAnimationFrame(raf);
      for (const a of anims) a.cancel();
      anims.clear();
    });
    const run = (el, frames, ms, at, easing) => {
      if (!el) return null;
      const a = el.animate(frames, { duration: ms, delay: at, easing, fill: "backwards" });
      anims.add(a);
      a.onfinish = () => {
        anims.delete(a);
        maybeDone();
      };
      if (!raf) {
        lastFrame = performance.now();
        raf = requestAnimationFrame(tick);
      }
      return a;
    };
    function hangCell(c, t0) {
      c.pending = false;
      c.li.classList.remove("pend");
      run(c.hang, [{ transform: `translateY(-${DROP_PX}px)` }, { transform: "none" }], DROP_MS, t0, EASE);
      run(c.frame, [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }], DROP_MS, t0, EASE);
      run(c.shd, [{ opacity: 0 }, { opacity: 1 }], DROP_MS, t0, EASE);
      if (c.art) run(c.art.querySelector(".m"), [{ transform: "scale(.94)" }, { transform: "none" }], ART_MS, t0 + ART_AT, EASE);
      run(c.tag, [{ opacity: 0, transform: `translateY(${TXT_PX}px)` }, { opacity: 1, transform: "none" }], TXT_MS, t0 + TXT_AT, EASE);
    }
    function startAll() {
      if (lite) {
        chapter.classList.remove("pendw");
        run(wall, [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
        return;
      }
      order.forEach((c, i) => {
        if (c.pending) hangCell(c, Math.min(i * STEP, MAX_STAGGER));
      });
    }
    const anyPending = () => cells.some((c) => c.pending) || chapter.classList.contains("pendw");
    function maybeDone() {
      if (state === "frozen" || anims.size || anyPending()) return;
      state = "done";
      played.add(keyOf(host));
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }
    function finishAll() {
      for (const a of [...anims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      anims.clear();
      for (const c of cells) {
        c.pending = false;
        c.li.classList.remove("pend");
      }
      chapter.classList.remove("pendw");
      if (state !== "done") {
        state = "run";
        maybeDone();
      }
    }
    function freeze() {
      for (const a of [...anims]) a.cancel();
      anims.clear();
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      state = "frozen";
      if (lite) chapter.classList.add("pendw");
      else for (const c of cells) c.pending = true;
      startAll();
      for (const a of anims) {
        a.pause();
        a.currentTime = OPENING_AT;
      }
      if (!polling) {
        polling = true;
        scope.later(poll, POLL);
      }
    }
    const wallSeen = () => {
      const r = wall.getBoundingClientRect(), vh = window.innerHeight;
      const seen = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      return r.height > 0 && seen >= VISIBLE * Math.min(r.height, vh);
    };
    let ready = false;
    function check(jump) {
      if (state === "done" || state === "frozen") return;
      if (jump) {
        finishAll();
        return;
      }
      if (!ready || !anyPending()) return;
      const vh = window.innerHeight;
      if (narrowNow && !lite) {
        let j = 0;
        for (const c of order) {
          if (!c.pending) continue;
          const r = c.li.getBoundingClientRect();
          if (r.bottom <= 0) {
            c.pending = false;
            c.li.classList.remove("pend");
          } else if (r.top < vh * 0.92) {
            state = "run";
            hangCell(c, Math.min(j++ * NARROW_STEP, NARROW_MAX));
          }
        }
        maybeDone();
      } else if (wallSeen()) {
        state = "run";
        startAll();
        maybeDone();
      }
    }
    const clearHover = () => {
      for (const c of cells) c.li.classList.remove("hov");
    };
    for (const c of cells) {
      const on = (e) => {
        if (e.pointerType === "mouse" || e.pointerType === "pen") c.li.classList.add("hov");
      };
      const off = () => c.li.classList.remove("hov");
      for (const el of [c.btn, c.nm]) {
        scope.listen(el, "pointerenter", on);
        scope.listen(el, "pointerleave", off);
      }
    }
    const html = document.documentElement;
    const lock = { on: false, overflow: "", gutter: "" };
    function lockScroll() {
      if (lock.on) return;
      lock.overflow = html.style.overflow;
      lock.gutter = html.style.scrollbarGutter;
      const bar = window.innerWidth - html.clientWidth;
      html.style.overflow = "hidden";
      if (bar > 0) html.style.scrollbarGutter = "stable";
      lock.on = true;
    }
    function unlockScroll() {
      if (!lock.on) return;
      html.style.overflow = lock.overflow;
      html.style.scrollbarGutter = lock.gutter;
      lock.on = false;
    }
    const claimed = /* @__PURE__ */ new Set();
    function claim(path, el) {
      const h = home.get(path);
      if (h) {
        h.removeAttribute("data-field");
        h.setAttribute("data-field-copy", path);
        if (!h.hasAttribute("aria-hidden")) {
          h.setAttribute("aria-hidden", "true");
          h.dataset.ah = "1";
        }
      }
      el.dataset.field = path;
      claimed.add(path);
    }
    function releaseAll() {
      for (const path of claimed) {
        const h = home.get(path);
        if (!h) continue;
        h.removeAttribute("data-field-copy");
        h.dataset.field = path;
        if (h.dataset.ah) {
          h.removeAttribute("aria-hidden");
          delete h.dataset.ah;
        }
      }
      claimed.clear();
    }
    let V = null;
    const vAnims = /* @__PURE__ */ new Set();
    const vRun = (el, frames, opts) => {
      const a = el.animate(frames, opts);
      vAnims.add(a);
      const off = () => vAnims.delete(a);
      a.addEventListener("finish", off);
      a.addEventListener("cancel", off);
      return a;
    };
    const roundBtn = (cls, icon, label) => {
      const b = make("button", `rb ${cls}`);
      b.type = "button";
      if (label) b.setAttribute("aria-label", label);
      b.innerHTML = icon;
      return b;
    };
    function buildViewer() {
      const el = make("div", "vw");
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      el.setAttribute("aria-labelledby", "lw-vname");
      const veil = make("div", "vv");
      const vs = make("div", "vs");
      const stage = make("div", "stage");
      const card = make("div", "card");
      const faces = [make("div", "face fa"), make("div", "face fb")];
      card.append(...faces);
      stage.append(card);
      const info = make("div", "info");
      const no = make("div", "vno");
      no.setAttribute("aria-hidden", "true");
      const markers = cells.map(() => make("span"));
      no.append(...markers);
      const name = make("h3", "vname");
      name.id = "lw-vname";
      name.tabIndex = -1;
      const dt = make("p", "vdt"), nt = make("p", "vnt");
      const buy = make("div", "vbuy"), pr = make("span", "vpr");
      info.append(no, name, dt, nt, buy);
      const nav = make("div", "vnav");
      const prev = roundBtn("vprev", ICON.prev, spoken("prev")), next = roundBtn("vnext", ICON.next, spoken("next"));
      nav.append(prev, next);
      const close = roundBtn("vclose", ICON.close, spoken("close"));
      const say = make("p", "sro");
      say.setAttribute("aria-live", "polite");
      vs.append(stage, nav, info);
      el.append(veil, vs, close, say);
      el.classList.toggle("solo", cells.length < 2);
      chapter.append(el);
      V = {
        el,
        veil,
        vs,
        stage,
        card,
        faces,
        info,
        no,
        markers,
        name,
        dt,
        nt,
        buy,
        pr,
        btn: null,
        nav,
        prev,
        next,
        close,
        say,
        index: 0,
        turn: 180,
        front: 1,
        y: window.scrollY,
        flip: null,
        queue: null,
        drag: null,
        closing: false,
        paused: 0,
        box: null,
        infoPending: null
      };
      V.offs = [
        [veil, "click", () => closeViewer()],
        [close, "click", () => closeViewer()],
        [prev, "click", () => step(-1)],
        [next, "click", () => step(1)],
        [stage, "pointerdown", dragStart],
        [stage, "pointermove", dragMove],
        [stage, "pointerup", dragEnd],
        [stage, "pointercancel", dragEnd],
        [stage, "click", (e) => {
          if (V && !V.dragged && !e.target.closest(".fp")) closeViewer();
          if (V) V.dragged = false;
        }]
      ].map(([t, type, fn]) => scope.listen(t, type, fn));
      scope.later(viewerPoll, POLL);
      wrap.inert = true;
      wrap.setAttribute("aria-hidden", "true");
      wall.removeAttribute("data-act-block");
      el.dataset.actBlock = "works";
      chapter.classList.add("vopen");
    }
    function layoutViewer() {
      if (!V) return;
      const vw = html.clientWidth || window.innerWidth, vh = window.innerHeight;
      const stack = vw < 960 || vh < 520;
      V.el.classList.toggle("stack", stack);
      let box;
      if (stack) {
        const w = vw - 32, tallest = Math.max(...cells.map((c) => w / c.bigRatio));
        const h = Math.max(140, Math.min(vh * 0.58, tallest));
        Object.assign(V.stage.style, { left: "", top: "", width: "", height: px(h) });
        V.nav.insertBefore(V.no, V.next);
        Object.assign(V.info.style, { left: "", top: "", width: "", height: "" });
        Object.assign(V.nav.style, { left: "", bottom: "" });
        box = { w, h };
      } else {
        const w = Math.max(200, vw - 112 - 64 - 360), h = Math.max(200, vh - 144);
        Object.assign(V.stage.style, { left: "56px", top: "72px", width: px(w), height: px(h) });
        V.info.prepend(V.no);
        const ix = 56 + w + 64;
        Object.assign(V.info.style, { left: px(ix), top: "72px", width: "360px", height: px(Math.max(160, vh - 72 - 144)) });
        Object.assign(V.nav.style, { left: px(ix), bottom: "72px" });
        V.el.style.setProperty("--k-vn", px(clamp(0.026 * vw, 28, 40)));
        box = { w, h };
      }
      V.box = box;
      for (const f of V.faces) placeFace(f);
    }
    function placeFace(face) {
      const fp = face.firstElementChild, c = cells[Number(face.dataset.i)];
      if (!fp || !c || !V.box) return;
      const r = fitIn(V.box.w, V.box.h, c.bigRatio);
      Object.assign(fp.style, { left: px(r.x), top: px(r.y), width: px(r.w), height: px(r.h) });
    }
    function fillFace(face, c) {
      face.replaceChildren();
      face.dataset.i = String(c.i);
      const fp = make("div", "fp");
      for (const [key, value] of Object.entries(c.vars)) fp.style.setProperty(key, value);
      if (c.img && c.img.localName === "video") {
        const v = document.createElement("video");
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.src = c.img.currentSrc || c.img.src;
        if (!still) v.play()?.catch(() => {
        });
        {
          const label = c.img.getAttribute("aria-label") || [c.name, c.details].filter(Boolean).join(", ");
          if (label) v.setAttribute("aria-label", label);
        }
        v.style.objectPosition = c.img.style.objectPosition;
        fp.append(v);
      } else if (c.img) {
        const im = document.createElement("img");
        im.src = c.img.currentSrc || c.img.src;
        im.alt = c.img.alt || [c.name, c.details].filter(Boolean).join(", ");
        im.draggable = false;
        im.decoding = "async";
        im.style.objectPosition = c.img.style.objectPosition;
        fp.append(im);
      } else fp.insertAdjacentHTML("beforeend", artSvg(c.k));
      face.append(fp);
      placeFace(face);
    }
    const setFront = () => {
      V.faces.forEach((f, j) => {
        if (j === V.front) f.removeAttribute("aria-hidden");
        else f.setAttribute("aria-hidden", "true");
      });
    };
    const rest = () => {
      V.card.style.transform = `rotateY(${V.turn}deg)`;
    };
    function fillInfo() {
      releaseAll();
      const c = cells[V.index], n = cells.length;
      V.markers.forEach((marker, index) => marker.classList.toggle("current", index === V.index));
      V.name.textContent = c.name;
      claim(`${c.at}.name`, V.name);
      V.dt.textContent = c.details;
      V.dt.hidden = !c.details;
      if (c.details) claim(`${c.at}.details`, V.dt);
      V.nt.textContent = c.note;
      V.nt.hidden = !c.note;
      if (c.note) claim(`${c.at}.note`, V.nt);
      V.buy.replaceChildren();
      V.btn = null;
      if (c.price) {
        V.pr.textContent = c.price;
        V.buy.append(V.pr);
        claim(`${c.at}.price`, V.pr);
      }
      if (c.linkText) {
        const href = ctx.href(`${c.at}.link.link`);
        const a = make(href ? "a" : "span", "vbtn");
        if (href) {
          a.setAttribute("href", href);
          const label = spoken("link", { link: c.linkText, name: c.name, n: String(V.index + 1), total: String(n) });
          if (label) a.setAttribute("aria-label", label);
        }
        const t = make("span", "", c.linkText);
        claim(`${c.at}.link.text`, t);
        const arr = make("span", "arr", "↗");
        arr.setAttribute("aria-hidden", "true");
        a.append(t, arr);
        V.buy.append(a);
        if (href) V.btn = a;
      }
      V.buy.hidden = !V.buy.firstChild;
      for (const x of cells) x.li.classList.toggle("away", x === c);
    }
    const infoRows = () => [V.name, V.dt, V.nt, V.buy].filter((el) => !el.hidden && el.isConnected);
    const sayWork = () => {
      const c = cells[V.index], what = [c.name, c.details.replace(/\s*·\s*/g, ", ")].filter(Boolean).join(", ");
      const text = filled(config.a11y?.status) ? spoken("status", { n: String(V.index + 1), total: String(cells.length), name: what, link: c.linkText }) || what : what;
      V.say.textContent = "";
      scope.later(() => {
        if (V) V.say.textContent = text;
      }, 60);
    };
    function preload() {
      const n = cells.length;
      V.pre = [-1, 1].map((d) => cells[(V.index + d + n) % n]).filter((x) => x.img && x.img.localName === "img").map((x) => {
        const im = new Image();
        im.src = x.img.currentSrc || x.img.src;
        return im;
      });
    }
    function flightFrames(c, from, to, back) {
      const S = V.stage.getBoundingClientRect(), F = c.frame.getBoundingClientRect();
      if (!(F.width > 0 && F.height > 0 && S.width > 0)) return null;
      const r = fitIn(S.width, S.height, c.bigRatio);
      const sx = F.width / r.w, sy = F.height / r.h;
      const dx = F.left + F.width / 2 - (S.left + S.width / 2), dy = F.top + F.height / 2 - (S.top + S.height / 2);
      const pose = (p, z, ang) => `translate3d(${px(dx * (1 - p))},${px(dy * (1 - p))},${px(z)}) scale(${(sx + (1 - sx) * p).toFixed(4)},${(sy + (1 - sy) * p).toFixed(4)}) rotateY(${ang}deg)`;
      const frames = [{ transform: pose(0, 0, from) }, { offset: 0.5, transform: pose(0.5, LIFT_Z, (from + to) / 2) }, { transform: pose(1, 0, to) }];
      const out = back ? [{ transform: frames[2].transform }, { offset: 0.5, transform: frames[1].transform }, { transform: frames[0].transform }] : frames;
      return { frames: out, seen: F.bottom > 0 && F.top < window.innerHeight };
    }
    function openAt(index, how = {}) {
      if (!cells.length) return;
      const n = cells.length;
      index = (index % n + n) % n;
      if (V) {
        settleViewer();
        V.index = index;
        fillFace(V.faces[V.front], cells[index]);
        fillInfo();
        return;
      }
      clearHover();
      finishAll();
      lockScroll();
      buildViewer();
      if (Number.isFinite(how.y)) V.y = how.y;
      V.index = index;
      layoutViewer();
      const c = cells[index];
      fillFace(V.faces[0], c);
      fillFace(V.faces[1], c);
      V.turn = 180;
      V.front = 1;
      setFront();
      rest();
      fillInfo();
      preload();
      if (!(still || how.instant)) {
        const fl = lite ? null : flightFrames(c, 0, 180, false);
        if (fl) vRun(V.card, fl.frames, { duration: OPEN_MS, easing: OPEN_EASE });
        else vRun(V.card, [{ opacity: 0, transform: `rotateY(180deg) scale(.96)` }, { opacity: 1, transform: "rotateY(180deg)" }], { duration: LITE_OPEN, easing: EASE });
        vRun(V.veil, [{ opacity: 0 }, { opacity: 0.97 }], { duration: VEIL_IN, easing: "ease-out" });
        [...infoRows(), V.nav, V.close].forEach((el, j) => vRun(
          el,
          [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }],
          { duration: INFO_MS, delay: INFO_AT + j * INFO_STEP, easing: EASE, fill: "backwards" }
        ));
      }
      if (how.focus !== false) V.name.focus({ preventScroll: true });
      if (how.say !== false) sayWork();
    }
    function settleViewer() {
      if (!V) return;
      if (V.paused) {
        V.paused = 0;
        rest();
      }
      V.queue = null;
      if (V.infoPending) {
        const p = V.infoPending;
        V.infoPending = null;
        p();
      }
      for (const a of [...vAnims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      vAnims.clear();
      V.flip = null;
      for (const x of V.stage.querySelectorAll(".xf")) x.remove();
    }
    function swapInfo() {
      if (V.infoPending) {
        const p = V.infoPending;
        V.infoPending = null;
        p();
      }
      const L = V;
      if (still) {
        fillInfo();
        sayWork();
        return;
      }
      const outs = infoRows().map((el) => vRun(el, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px)" }], { duration: TXT_OUT, easing: OUT_EASE, fill: "forwards" }));
      const swap = () => {
        if (V !== L) return;
        for (const a of outs) a.cancel();
        fillInfo();
        for (const el of infoRows()) vRun(el, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: TXT_IN, easing: EASE, fill: "backwards" });
        sayWork();
      };
      let cancel = null;
      L.infoPending = () => {
        cancel?.();
        swap();
      };
      cancel = scope.later(() => {
        if (L.infoPending) {
          L.infoPending = null;
          swap();
        }
      }, lite ? 0 : TXT_IN_AT);
    }
    function step(dir, target) {
      if (!V || V.closing || cells.length < 2) return;
      if (V.paused) {
        V.paused = 0;
        rest();
      }
      if (V.flip) {
        if (!V.queue) V.queue = { dir, target };
        const a = V.flip, left = (a.effect.getTiming().duration - (Number(a.currentTime) || 0)) / (a.playbackRate || 1);
        if (left > HURRY) a.updatePlaybackRate(left / HURRY * (a.playbackRate || 1));
        return;
      }
      const n = cells.length;
      const to = Number.isInteger(target) ? (target % n + n) % n : (V.index + dir + n) % n;
      if (to === V.index) return;
      const back = 1 - V.front;
      fillFace(V.faces[back], cells[to]);
      const from = V.turn, end = from + (dir > 0 ? -180 : 180);
      V.turn = end;
      V.front = back;
      V.index = to;
      setFront();
      rest();
      if (still) {
        fillInfo();
        sayWork();
        return;
      }
      if (lite) {
        const old = V.faces[1 - back].firstElementChild?.cloneNode(true);
        if (old) {
          old.classList.add("xf");
          V.stage.append(old);
          vRun(old, [{ opacity: 1 }, { opacity: 0 }], { duration: XFADE, easing: "linear", fill: "forwards" }).addEventListener("finish", () => old.remove());
        }
        swapInfo();
        preload();
        return;
      }
      runFlip([{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${end}deg)` }], FLIP_MS, FLIP_EASE);
      swapInfo();
    }
    function runFlip(frames, ms, easing) {
      const a = vRun(V.card, frames, { duration: ms, easing });
      V.flip = a;
      const L = V;
      a.addEventListener("finish", () => {
        if (V !== L) return;
        V.flip = null;
        preload();
        const q = V.queue;
        V.queue = null;
        if (q) step(q.dir, q.target);
      });
      a.addEventListener("cancel", () => {
        if (V === L && V.flip === a) V.flip = null;
      });
    }
    function dragStart(e) {
      if (!V || V.closing || e.pointerType === "mouse" && e.button !== 0) return;
      V.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, axis: "", dx: 0, ang: 0, dir: 0, lt: performance.now(), lx: e.clientX, v: 0 };
    }
    function dragMove(e) {
      const d = V?.drag;
      if (!d || d.id !== e.pointerId) return;
      d.dx = e.clientX - d.x;
      const dy = e.clientY - d.y, now = performance.now();
      if (now > d.lt) {
        d.v = (e.clientX - d.lx) / (now - d.lt);
        d.lt = now;
        d.lx = e.clientX;
      }
      if (!d.axis) {
        if (Math.abs(d.dx) > Math.abs(dy) + AXIS) {
          d.axis = "x";
          try {
            V.stage.setPointerCapture(e.pointerId);
          } catch {
          }
          settleViewer();
          V.stage.classList.add("drag");
        } else if (Math.abs(dy) > Math.abs(d.dx) + AXIS) d.axis = "y";
      }
      if (d.axis !== "x" || still || lite || cells.length < 2) return;
      const w = V.stage.getBoundingClientRect().width || 1;
      d.ang = clamp(d.dx / w * 180, -180, 180);
      const dir = d.ang < 0 ? 1 : d.ang > 0 ? -1 : 0;
      if (dir && dir !== d.dir) {
        d.dir = dir;
        fillFace(V.faces[1 - V.front], cells[(V.index + dir + cells.length) % cells.length]);
      }
      V.card.style.transform = `rotateY(${V.turn + d.ang}deg)`;
    }
    function dragEnd(e) {
      const d = V?.drag;
      if (!d || d.id !== e.pointerId) return;
      V.drag = null;
      V.stage.classList.remove("drag");
      if (d.axis !== "x") return;
      V.dragged = true;
      scope.later(() => {
        if (V) V.dragged = false;
      }, 0);
      const fast = Math.abs(d.v) > FLING && Math.abs(d.dx) > 20;
      if (still || lite || cells.length < 2) {
        if (Math.abs(d.dx) > SWIPE || fast) step(d.dx < 0 ? 1 : -1);
        return;
      }
      const dir = d.dir || (d.dx < 0 ? 1 : -1);
      if (Math.abs(d.ang) >= 180 * TURN_AT || fast && Math.sign(d.v) === Math.sign(d.dx)) {
        const from = V.turn + d.ang, end = V.turn + (dir > 0 ? -180 : 180);
        V.turn = end;
        V.front = 1 - V.front;
        V.index = (V.index + dir + cells.length) % cells.length;
        setFront();
        rest();
        runFlip([{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${end}deg)` }], DRAG_DONE, EASE);
        swapInfo();
      } else {
        const from = V.turn + d.ang;
        rest();
        if (Math.abs(d.ang) > 0.5) runFlip([{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${V.turn}deg)` }], SPRING, SPRING_EASE);
      }
    }
    function viewerPoll() {
      if (!V) return;
      if (!V.closing && Math.abs(window.scrollY - V.y) > 4) {
        closeViewer({ instant: true, focus: false });
        return;
      }
      scope.later(viewerPoll, POLL);
    }
    function killViewer() {
      if (!V) return;
      for (const a of [...vAnims]) a.cancel();
      vAnims.clear();
      releaseAll();
      for (const off of V.offs || []) off();
      V.el.remove();
      V = null;
      wrap.inert = false;
      wrap.removeAttribute("aria-hidden");
      wall.dataset.actBlock = "works";
      chapter.classList.remove("vopen");
      for (const c of cells) c.li.classList.remove("away");
      unlockScroll();
    }
    scope.add(killViewer);
    function closeViewer(how = {}) {
      if (!V || V.closing) return;
      settleViewer();
      const L = V, c = cells[L.index];
      if (how.focus !== false && !how.instant) {
        const r = c.li.getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) {
          c.btn.scrollIntoView({ block: "nearest" });
          L.y = window.scrollY;
          prevY = eventY = L.y;
          lastEventAt = performance.now();
        }
      }
      const finish = () => {
        if (V !== L) return;
        killViewer();
        if (how.focus !== false && c.btn.isConnected) c.btn.focus({ preventScroll: true });
      };
      if (still || how.instant) {
        finish();
        return;
      }
      L.closing = true;
      chapter.classList.remove("vopen");
      fillFace(L.faces[1 - L.front], c);
      const fl = lite ? null : flightFrames(c, L.turn - 180, L.turn, true);
      let a;
      if (fl && fl.seen) {
        a = vRun(L.card, fl.frames, { duration: CLOSE_MS, easing: OPEN_EASE, fill: "forwards" });
        vRun(L.veil, [{ opacity: 0.97 }, { opacity: 0 }], { duration: VEIL_OUT, easing: "ease-in", fill: "forwards" });
      } else {
        a = vRun(L.card, [{ opacity: 1, transform: `rotateY(${L.turn}deg)` }, { opacity: 0, transform: `rotateY(${L.turn}deg) scale(.96)` }], { duration: FADE_MS, easing: "ease-in", fill: "forwards" });
        vRun(L.veil, [{ opacity: 0.97 }, { opacity: 0 }], { duration: FADE_MS, easing: "ease-in", fill: "forwards" });
      }
      for (const el of [...infoRows(), L.nav, L.close]) vRun(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: "ease-in", fill: "forwards" });
      a.addEventListener("finish", finish);
      a.addEventListener("cancel", finish);
    }
    scope.listen(window, "keydown", (e) => {
      if (!V || e.defaultPrevented) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeViewer();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "Home") {
        e.preventDefault();
        if (V.index !== 0) step(-1, 0);
      } else if (e.key === "End") {
        e.preventDefault();
        if (V.index !== cells.length - 1) step(1, cells.length - 1);
      } else if (e.key === "Tab") {
        e.preventDefault();
        const list = [V.prev, V.next, V.btn, V.close].filter((el) => el && el.isConnected && el.getClientRects().length && getComputedStyle(el).visibility !== "hidden");
        const at = list.indexOf(root.getRootNode().activeElement || root.activeElement);
        const nextEl = list[(at + (e.shiftKey ? -1 : 1) + list.length) % list.length] || V.close;
        nextEl.focus({ preventScroll: true });
      }
    });
    for (const c of cells) {
      scope.listen(c.btn, "click", () => {
        if (!V) openAt(c.i);
      });
      scope.listen(c.nm, "click", () => {
        if (!V) openAt(c.i);
      });
    }
    let lastW = -1, lastVh = -1;
    function relayout(force = false) {
      const y = window.scrollY, w = widthNow(), vh = window.innerHeight;
      if (!force && w === lastW && vh === lastVh) return;
      lastW = w;
      lastVh = vh;
      layout();
      if (V && !V.closing) {
        settleViewer();
        layoutViewer();
      }
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    }
    relayout(true);
    for (const c of cells) {
      if (!c.img || ratioOfAsset(c.it.image)) continue;
      const read = () => {
        const w = c.img.naturalWidth || c.img.videoWidth, h = c.img.naturalHeight || c.img.videoHeight;
        if (!(w > 0 && h > 0)) return;
        const r = clamp(w / h, 0.6, 1.8);
        c.bigRatio = clamp(w / h, 0.25, 4);
        if (Math.abs(r - c.ratio) / c.ratio > 0.03) {
          c.ratio = r;
          relayout(true);
        }
        if (V && V.index === c.i) layoutViewer();
      };
      if ((c.img.naturalWidth || 0) > 0) read();
      scope.listen(c.img, c.img.localName === "video" ? "loadedmetadata" : "load", read);
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), driftAt = 0, polling = false;
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (V && !V.closing && Math.abs(y - V.y) > 4) closeViewer({ instant: true, focus: false });
      if (state === "frozen") {
        if (Math.abs(y - frozenY) > 4) {
          state = "run";
          finishAll();
        }
        return;
      }
      check(jump);
    }, { passive: true });
    function poll() {
      polling = false;
      if (state === "done") return;
      const now = performance.now(), y = window.scrollY;
      if (state === "frozen") {
        if (Math.abs(y - frozenY) > 4 && now - lastEventAt > 200) {
          state = "run";
          finishAll();
        }
      } else {
        const off = Math.abs(y - eventY) > 0.5;
        if (!off) driftAt = 0;
        else if (!driftAt) driftAt = now;
        if (off && now - driftAt >= 200 && now - lastEventAt > 200) {
          prevY = eventY = y;
          lastEventAt = now;
          driftAt = 0;
          finishAll();
        } else if (anims.size && now - lastFrame > STALL) finishAll();
        else check(false);
      }
      if (state !== "done") {
        polling = true;
        scope.later(poll, POLL);
      }
    }
    if (state !== "done") {
      polling = true;
      scope.later(poll, POLL);
    }
    scope.listen(window, "resize", () => relayout());
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (widthNow() !== lastW) relayout();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    const fontsReady = document.fonts?.ready || Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, FONT_WAIT))]).then(() => {
      if (!scope.alive) return;
      relayout(true);
      ready = true;
      if (state === "wait") {
        const r = wall.getBoundingClientRect();
        if (r.bottom <= 0) finishAll();
        else if (r.top < window.innerHeight) {
          if (narrowNow && !lite) check(false);
          else {
            state = "run";
            startAll();
            maybeDone();
          }
        }
      }
    });
    fontsReady.then(() => {
      if (scope.alive && ready) relayout(true);
    });
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, html.scrollHeight - window.innerHeight);
    function posFor(key) {
      const vh = window.innerHeight, topY = docTop(chapter), bottom = topY + chapter.offsetHeight;
      let y;
      if (key === "head") y = topY;
      else if (key === "foot") y = Math.max(topY, docTop(footBlock) + footBlock.offsetHeight - vh + Math.min(0.16 * vh, 140));
      else y = Math.max(topY, docTop(wall) - 0.12 * vh);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
      return clamp(y, 0, maxScroll());
    }
    function reset() {
      if (V) closeViewer({ instant: true, focus: false });
      clearHover();
    }
    function locate(idv) {
      const key = String(idv);
      const act = PREVIEW_POINTS[key] ? PREVIEW_POINTS[key][0] : key;
      if (!SPANS.some((s) => s[0] === act)) return null;
      reset();
      if (key === "opening" && !still && cells.length) freeze();
      else finishAll();
      if (key === "hover" && cells.length) order[0]?.li.classList.add("hov");
      const y = posFor(key);
      prevY = eventY = frozenY = y;
      lastEventAt = performance.now();
      if ((key === "viewer" || key === "turning") && cells.length) {
        openAt(order[0].i, { instant: true, focus: false, say: false, y });
        if (key === "turning" && cells.length > 1 && !still) {
          fillFace(V.faces[1 - V.front], cells[(V.index + 1) % cells.length]);
          V.paused = -180 * TURN_AT;
          V.card.style.transform = `rotateY(${V.turn + V.paused}deg)`;
        }
      }
      return y;
    }
    function reveal(path) {
      const p = String(path ?? "");
      const m = /^works\.(\d+)(\.|$)/.exec(p);
      const c = m ? cells.find((item) => item.k === Number(m[1])) : null;
      reset();
      finishAll();
      const vh = window.innerHeight;
      let y = null;
      if (c) {
        c.li.classList.add("hov");
        y = clamp(docTop(c.li) + c.li.offsetHeight / 2 - vh / 2, 0, maxScroll());
      } else if (/^(cta|closing|footnote)(\.|$)/.test(p)) y = posFor("foot");
      else if (/^(eyebrow|countLabel|heading|intro)$/.test(p)) y = posFor("head");
      if (y === null) y = posFor("works");
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = frozenY = window.scrollY;
      lastEventAt = performance.now();
    }
    return { reveal, refresh() {
      relayout(true);
    }, locate };
  }
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);

  // components/labelled-works-turnover-viewer/src/index.js
  var defaults = {
    "eyebrow": "Works",
    "countLabel": "pieces",
    "heading": "Made *slowly*, in small numbers",
    "intro": "Paintings, pots and furniture from Lantern Yard Studio. Every piece is one of a kind — tap one to see it closer.",
    "works": [
      {
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        },
        "name": "Tidewater Jar",
        "details": "Stoneware, ash glaze · 32 × 24 cm",
        "price": "£420",
        "note": "Wood-ash glaze pooled thick at the shoulder, thin at the foot.",
        "link": {
          "text": "Enquire",
          "link": "#"
        }
      },
      {
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        },
        "name": "Field in October",
        "details": "Oil on linen · 60 × 80 cm",
        "price": "",
        "note": "Painted over a week of low light, from the lane behind the studio.",
        "link": {
          "text": "Enquire",
          "link": "#"
        }
      },
      {
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        },
        "name": "Moon Jar No. 3",
        "details": "Porcelain · 38 × 36 cm",
        "price": "£1,150",
        "note": "Thrown in two halves and joined, so no two are quite round.",
        "link": {
          "text": "Enquire",
          "link": "#"
        }
      },
      {
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        },
        "name": "Low Stool",
        "details": "Ash, woven paper cord · 45 × 38 × 38 cm",
        "price": "£560",
        "note": "Made to order in about six weeks; the seat softens with use.",
        "link": {
          "text": "Order one",
          "link": "#"
        }
      },
      {
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        },
        "name": "Saltings",
        "details": "Linen and wool, handwoven · 120 × 70 cm",
        "price": "£780",
        "note": "Woven on a floor loom in the colours of the marsh in winter.",
        "link": {
          "text": "Enquire",
          "link": "#"
        }
      },
      {
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        },
        "name": "Arch Study II",
        "details": "Linocut, edition of 20 · 40 × 30 cm",
        "price": "£140",
        "note": "Printed by hand on Japanese paper, signed and numbered.",
        "link": {
          "text": "Buy a print",
          "link": "#"
        }
      },
      {
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        },
        "name": "Nesting Bowls",
        "details": "Stoneware, set of three · Ø 22, 17, 12 cm",
        "price": "£210",
        "note": "Glazed inside only, so the clay stays warm to hold.",
        "link": {
          "text": "Enquire",
          "link": "#"
        }
      },
      {
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        },
        "name": "One Breath",
        "details": "Sumi ink on paper · 50 × 50 cm",
        "price": "Sold",
        "note": "A single stroke, made on the third morning of trying.",
        "link": {
          "text": "",
          "link": ""
        }
      }
    ],
    "closing": "Looking for something made to measure?",
    "cta": {
      "text": "Commission a piece",
      "link": "#"
    },
    "footnote": "",
    "a11y": {
      "view": "View {name}",
      "link": "{link} about {name}",
      "prev": "Previous work",
      "next": "Next work",
      "close": "Close",
      "status": "Work {n} of {total}: {name}"
    },
    "style": {
      "paper": "#141a1b",
      "ink": "#ede6d8",
      "muted": "#a59e91",
      "line": "#363f40",
      "accent": "#e2683d",
      "accentInk": "#e2683d",
      "onAccent": "#141a1b",
      "veil": "#0f1415",
      "shade": "#000000",
      "ph0": "#2d6f74",
      "ph1": "#c4512f",
      "ph2": "#b98a3e",
      "ph3": "#d8c9ad",
      "phA": "#1a1714",
      "phB": "#efe4cc",
      "base": "#f6f3ee",
      "text": "#1d1f22",
      "subtle": "#5c5f66",
      "rule": "#dbd6cd",
      "highlight": "#b4532a",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "rowHeight": 1,
      "radius": 0,
      "notes": true,
      "grain": true,
      "count": false
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-labelled-works-turnover-viewer",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "countLabel", "maxLength": 16 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 180 }, { "path": "works.0.name", "maxLength": 40, "required": true }, { "path": "works.0.details", "maxLength": 60 }, { "path": "works.0.price", "maxLength": 16 }, { "path": "works.0.note", "maxLength": 110 }, { "path": "works.0.link.text", "maxLength": 26 }, { "path": "works.1.name", "maxLength": 40, "required": true }, { "path": "works.1.details", "maxLength": 60 }, { "path": "works.1.price", "maxLength": 16 }, { "path": "works.1.note", "maxLength": 110 }, { "path": "works.1.link.text", "maxLength": 26 }, { "path": "works.2.name", "maxLength": 40, "required": true }, { "path": "works.2.details", "maxLength": 60 }, { "path": "works.2.price", "maxLength": 16 }, { "path": "works.2.note", "maxLength": 110 }, { "path": "works.2.link.text", "maxLength": 26 }, { "path": "works.3.name", "maxLength": 40, "required": true }, { "path": "works.3.details", "maxLength": 60 }, { "path": "works.3.price", "maxLength": 16 }, { "path": "works.3.note", "maxLength": 110 }, { "path": "works.3.link.text", "maxLength": 26 }, { "path": "works.4.name", "maxLength": 40, "required": true }, { "path": "works.4.details", "maxLength": 60 }, { "path": "works.4.price", "maxLength": 16 }, { "path": "works.4.note", "maxLength": 110 }, { "path": "works.4.link.text", "maxLength": 26 }, { "path": "works.5.name", "maxLength": 40, "required": true }, { "path": "works.5.details", "maxLength": 60 }, { "path": "works.5.price", "maxLength": 16 }, { "path": "works.5.note", "maxLength": 110 }, { "path": "works.5.link.text", "maxLength": 26 }, { "path": "works.6.name", "maxLength": 40, "required": true }, { "path": "works.6.details", "maxLength": 60 }, { "path": "works.6.price", "maxLength": 16 }, { "path": "works.6.note", "maxLength": 110 }, { "path": "works.6.link.text", "maxLength": 26 }, { "path": "works.7.name", "maxLength": 40, "required": true }, { "path": "works.7.details", "maxLength": 60 }, { "path": "works.7.price", "maxLength": 16 }, { "path": "works.7.note", "maxLength": 110 }, { "path": "works.7.link.text", "maxLength": 26 }, { "path": "closing", "maxLength": 80 }, { "path": "cta.text", "maxLength": 28 }, { "path": "footnote", "maxLength": 100 }, { "path": "a11y.view", "maxLength": 40 }, { "path": "a11y.link", "maxLength": 40 }, { "path": "a11y.prev", "maxLength": 32 }, { "path": "a11y.next", "maxLength": 32 }, { "path": "a11y.close", "maxLength": 32 }, { "path": "a11y.status", "maxLength": 48 }],
    links: [{ "path": "works.0.link.link", "maxLength": 600 }, { "path": "works.1.link.link", "maxLength": 600 }, { "path": "works.2.link.link", "maxLength": 600 }, { "path": "works.3.link.link", "maxLength": 600 }, { "path": "works.4.link.link", "maxLength": 600 }, { "path": "works.5.link.link", "maxLength": 600 }, { "path": "works.6.link.link", "maxLength": 600 }, { "path": "works.7.link.link", "maxLength": 600 }, { "path": "cta.link", "maxLength": 600 }],
    slots: [{ "path": "works.0.image", "width": 1200, "height": 1500, "fit": "cover", "resize": true }, { "path": "works.1.image", "width": 1200, "height": 1500, "fit": "cover", "resize": true }, { "path": "works.2.image", "width": 1200, "height": 1500, "fit": "cover", "resize": true }, { "path": "works.3.image", "width": 1200, "height": 1500, "fit": "cover", "resize": true }, { "path": "works.4.image", "width": 1200, "height": 1500, "fit": "cover", "resize": true }, { "path": "works.5.image", "width": 1200, "height": 1500, "fit": "cover", "resize": true }, { "path": "works.6.image", "width": 1200, "height": 1500, "fit": "cover", "resize": true }, { "path": "works.7.image", "width": 1200, "height": 1500, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.7, "max": 1.3 }, { "path": "motion.rowHeight", "type": "range", "min": 0.8, "max": 1.3 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 12 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
