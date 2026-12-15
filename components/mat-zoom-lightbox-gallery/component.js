/*! mat-zoom-lightbox-gallery · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var MatZoomLightboxGallery = (() => {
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

  // components/mat-zoom-lightbox-gallery/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/mat-zoom-lightbox-gallery/src/runtime/scope.js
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

  // components/mat-zoom-lightbox-gallery/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/mat-zoom-lightbox-gallery/src/runtime/media.js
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

  // components/mat-zoom-lightbox-gallery/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/mat-zoom-lightbox-gallery/src/runtime/form.js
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

  // components/mat-zoom-lightbox-gallery/src/runtime/element.js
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

  // components/mat-zoom-lightbox-gallery/src/effect.js
  var PREVIEW_POINTS = { grid: ["grid", 0.6], "cell-hover": ["grid", 0.5], filtered: ["filter", 0.5], lightbox: ["lightbox", 0.5], opening: ["grid", 0.3] };
  var SPANS = [["head", 0, 0.24], ["filter", 0.24, 0.36], ["grid", 0.36, 1.82], ["foot", 1.82, 2.07]];
  var MAX_ITEMS = 24;
  var STEP = 50;
  var STEP_NARROW = 40;
  var MAX_STAGGER = 600;
  var MAX_STAGGER_NARROW = 500;
  var RISE_MS = 520;
  var RISE_PX = 24;
  var PIC_AT = 80;
  var PIC_MS = 640;
  var ART_AT = 160;
  var ART_MS = 480;
  var CAP_AT = 200;
  var CAP_MS = 360;
  var CAP_PX = 8;
  var LITE_MS = 600;
  var FLY_MS = 460;
  var VEIL_MS = 260;
  var INFO_AT = 220;
  var INFO_MS = 300;
  var BACK_MS = 380;
  var FADE_MS = 220;
  var LITE_OPEN = 300;
  var SW_OUT = 220;
  var SW_IN = 320;
  var TXT_OUT = 160;
  var MOVE_MS = 480;
  var OUT_MS = 220;
  var IN_MS = 320;
  var IN_STEP = 30;
  var BAR_MS = 320;
  var OPENING_AT = 350;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var VISIBLE = 0.15;
  var FONT_WAIT = 400;
  var SWIPE = 48;
  var DROP = 96;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var FLY = "cubic-bezier(.2,.75,.2,1)";
  var OUT_EASE = "cubic-bezier(.4,0,.7,.2)";
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var ALL = "\0all";
  var clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  var filled = (value) => String(value ?? "").trim().length > 0;
  var fillIn = (tpl, n, total) => String(tpl ?? "").trim().replace(/{n}/g, String(n)).replace(/{total}/g, String(total));
  var said = (config, key) => String(config.a11y?.[key] ?? "").trim();
  var num = (value, fallback) => value === "" || value === null || value === void 0 || !Number.isFinite(Number(value)) ? fallback : Number(value);
  var px = (v) => `${Math.round(v * 10) / 10}px`;
  var hasImg = (entry) => Boolean(entry && (typeof entry.src === "string" && entry.src.trim() || typeof Blob === "function" && entry.file instanceof Blob));
  var PKG = new URL("../", __vtScriptUrl).href;
  var isRealImg = (entry) => {
    if (!hasImg(entry)) return false;
    if (typeof Blob === "function" && entry.file instanceof Blob) return true;
    const src = String(entry.src).trim();
    if (/^(data|blob):/i.test(src)) return true;
    try {
      return !new URL(src, globalThis.document?.baseURI || PKG).href.startsWith(PKG);
    } catch {
      return true;
    }
  };
  var DEF = {
    paper: "#f4ecdf",
    ink: "#1f2b57",
    muted: "#4b5373",
    line: "#d6cab4",
    accent: "#d3492f",
    accentInk: "#b23a22",
    mat: "#e6d9c2",
    matHover: "#dacfbc",
    veil: "#f4ecdf",
    ph0: "#c9d6ee",
    ph1: "#f0c3ad",
    ph2: "#c7d4bf",
    ph3: "#f1dc9f",
    phA: "#2a3a78",
    phB: "#d3492f",
    base: "#f7f4ee",
    text: "#1a1c21",
    subtle: "#5d616b",
    rule: "#dcd8d0",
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
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const isDefault = (key) => hexOf(get(key)) === DEF[key];
    const theme = palette === "theme";
    let bg, tx, mu0, ln0, ac, mt, vl, ph, pa, pb;
    if (theme) {
      bg = get("base");
      tx = lift(best(bg, [get("text"), get("ink")]), bg, 7);
      mu0 = get("subtle");
      ln0 = get("rule");
      ac = get("highlight");
      mt = isDefault("mat") ? get("surface") : get("mat");
      vl = !isDefault("veil") && hexOf(get("veil")) !== hexOf(get("paper")) ? get("veil") : bg;
    } else {
      bg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, bg) >= 7 ? ink : lift(best(bg, [ink, get("text"), get("base")]), bg, 7);
      mu0 = get("muted");
      ln0 = get("line");
      ac = get("accent");
      mt = get("mat");
      vl = get("veil");
    }
    let mb = "transparent";
    if (contrast(mt, bg) < 1.08) mt = mixRgb(tx, bg, 0.06);
    if (contrast(mt, bg) < 1.12) mb = null;
    const ln = contrast(ln0, bg) >= 1.05 && contrast(ln0, bg) <= 2.4 && sameSide(ln0, bg, tx) ? ln0 : mixRgb(tx, bg, 0.14);
    if (mb === null) mb = hexOf(ln);
    const mh0 = get("matHover");
    const mh = contrast(mh0, mt) >= 1.02 && contrast(mh0, mt) <= 1.6 && sameSide(mh0, mt, tx) ? mh0 : mixRgb(tx, mt, 0.06);
    const muOk = (c) => contrast(c, bg) >= 4.5 && contrast(c, mt) >= 4.5 && sameSide(c, bg, tx) && contrast(c, bg) < contrast(tx, bg);
    const mu = muOk(mu0) ? mu0 : lift(lift(lift(mixRgb(tx, bg, 0.62), bg, 4.5), mt, 4.5), bg, 4.5);
    const ai0 = get("accentInk");
    const ai = (!theme || !isDefault("accentInk")) && contrast(ai0, bg) >= 4.5 && sameSide(ai0, bg, tx) ? ai0 : lift(ac, bg, 4.5);
    const al = lift(ac, bg, 3);
    if (theme) {
      const h2 = rotHue(ac, 40);
      const auto = { ph0: mixRgb(ac, bg, 0.22), ph1: mixRgb(h2, bg, 0.22), ph2: mixRgb(rotHue(ac, -30), bg, 0.2), ph3: mixRgb(tx, mt, 0.08), phA: mixRgb(ac, tx, 0.65), phB: h2 };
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
      ph = [c, mixRgb(c, bg, 0.5), rotHue(c, 35), mixRgb(rotHue(c, -35), bg, 0.6)];
    }
    const pas = ph.map((c) => contrast(pa, c) >= 1.8 ? pa : lift(pa, c, 2.2));
    const pbs = ph.map((c, k) => {
      let b = contrast(pb, c) >= 1.25 || far(pb, c) ? pb : lift(rotHue(pb, 40), c, 1.6);
      if (hexOf(b) === hexOf(pas[k])) b = lift(rotHue(b, 40), c, 1.4);
      return b;
    });
    const pps = ph.map((c) => contrast(bg, c) >= 1.12 ? bg : lift(bg, c, 1.3));
    const vt = contrast(tx, vl) >= 7 ? tx : lift(best(vl, [tx, bg, get("text")]), vl, 7);
    const vm = contrast(mu, vl) >= 4.5 && sameSide(mu, vl, vt) ? mu : lift(mixRgb(vt, vl, 0.62), vl, 4.5);
    const va = lift(ac, vl, 3);
    const bi = lift(tx, mt, 4.5);
    const ht = lift(best(tx, [bg, vl, mt]), tx, 4.5);
    return {
      bg: hexOf(bg),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      ai: hexOf(ai),
      al: hexOf(al),
      mt: hexOf(mt),
      mh: hexOf(mh),
      mb,
      vl: hexOf(vl),
      vt: hexOf(vt),
      vm: hexOf(vm),
      va: hexOf(va),
      bi: hexOf(bi),
      ht: hexOf(ht),
      ph: ph.map(hexOf),
      pa: pas.map(hexOf),
      pb: pbs.map(hexOf),
      pp: pps.map(hexOf)
    };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Songti SC", "SimSun", serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var VIEW = ["0 12.5 100 75", "12.5 0 75 100", "0 0 100 100"];
  var ART_RATIO = [4 / 3, 3 / 4, 1];
  var WAVE = (y) => `M0 ${y}q12.5-4 25 0t25 0t25 0t25 0V100H0z`;
  var ART = [
    `<path class="a" d="M30 82V46a20 20 0 0 1 40 0v36z"/><rect class="lt" x="30" y="66" width="40" height="16"/><path class="b" d="M39 66a11 11 0 0 1 22 0z"/><rect class="g" x="30" y="65.4" width="40" height="1.4"/><rect class="a" x="24" y="82" width="52" height="4.5" rx="1"/>`,
    `<circle class="p" cx="50" cy="50" r="27"/><circle class="rg" cx="50" cy="50" r="19"/><rect class="a" x="15" y="34" width="4" height="40" rx="2"/><path class="a" d="M13 26h8v10a4 4 0 0 1-8 0z"/><path class="a" d="M81 26c4 2 5 10 5 18v30a2.5 2.5 0 0 1-5 0z"/><circle class="b" cx="57" cy="45" r="6.5"/>`,
    `<rect class="a" x="44" y="38" width="48" height="46" rx="5"/><rect class="lt2" x="0" y="80" width="100" height="20"/><path class="b" d="M16 44a15 15 0 0 1 30 0z"/><rect class="a" x="30" y="44" width="2" height="30"/><rect class="a" x="22.5" y="73" width="17" height="4.5" rx="2.2"/>`,
    `<path class="b" d="M35 56a15 15 0 0 1 30 0z"/><path class="a o1" d="${WAVE(56)}"/><path class="a o2" d="${WAVE(68)}"/><path class="a" d="${WAVE(80)}"/>`
  ];
  var artSvg = (k, cls = "art") => `<svg class="${cls}" viewBox="${VIEW[k % 3]}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect class="g" x="-10" y="-10" width="120" height="120"/><g class="sh">${ART[k % 4]}</g></svg>`;
  var ICON = {
    plus: '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 2.5v11M2.5 8h11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M19 12H5.5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13.5M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  var hover = (sel, body) => `.cell.hov ${sel},.open:focus-visible ${sel}{${body}}
@media (hover:hover) and (pointer:fine){.cell:hover ${sel}{${body}}}`;
  var css = `
.chapter{position:relative;box-sizing:border-box;inline-size:100%;padding:var(--k-pad,128px) var(--k-m,96px);overflow-x:clip;
  background:var(--k-bg);color:var(--k-tx);font-family:${BODY};
  border:0 solid var(--paper);border-right-color:var(--ink);border-bottom-color:var(--muted);border-left-color:var(--line)}
.chapter *{box-sizing:border-box}
.wrap{position:relative;max-inline-size:1200px;margin:0 auto;transition:opacity .26s;
  border:0 solid var(--accent);border-right-color:var(--accent-ink);border-bottom-color:var(--mat);border-left-color:var(--mat-hover)}
.lbopen .wrap{opacity:.5}
.still .wrap{transition:none}
.head{display:flex;justify-content:space-between;align-items:flex-end;column-gap:40px;
  border:0 solid var(--veil);border-right-color:var(--ph0);border-bottom-color:var(--ph1);border-left-color:var(--ph2)}
.hl{flex:0 1 55%;min-inline-size:0;border:0 solid var(--ph3);border-right-color:var(--ph-a);border-bottom-color:var(--ph-b);border-left-color:var(--base)}
.eyebrow{margin:0 0 12px;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ai);overflow-wrap:anywhere}
.heading{margin:0;font-family:${DISPLAY};font-weight:400;font-size:var(--k-hs,54px);line-height:1.06;letter-spacing:-.01em;color:var(--k-tx);
  text-wrap:balance;overflow-wrap:anywhere;border:0 solid var(--text);border-right-color:var(--subtle)}
.intro{flex:0 1 min(380px,32%);min-inline-size:0;margin:0;font:400 16px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.filter{position:relative;display:flex;align-items:baseline;column-gap:28px;margin-top:32px;border-bottom:1px solid var(--k-ln)}
.flabel{flex:none;margin:0;padding-bottom:12px;font-family:${DISPLAY};font-style:italic;font-weight:400;font-size:15px;line-height:1.3;color:var(--k-mu)}
.fscroll{position:relative;flex:1 1 auto;min-inline-size:0}
.fbtns{position:relative;display:flex;align-items:stretch;column-gap:28px;inline-size:max-content;max-inline-size:none;padding-top:4px}
.fb{appearance:none;display:inline-flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:3px;margin:0;padding:0 0 12px;border:0;background:none;
  font:500 15px/1.3 ${BODY};color:var(--k-mu);white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:color .2s}
.fb[aria-pressed="true"]{color:var(--k-tx)}
.fbn{font:500 11px/1.25 ${MONO};letter-spacing:.02em;color:var(--k-mu)}
.fb:focus{outline:none}
.fb:focus-visible{outline:2px solid var(--k-tx);outline-offset:3px;border-radius:2px}
.fbar{position:absolute;left:0;bottom:0;inline-size:100px;block-size:2px;background:var(--k-al);transform-origin:0 50%;pointer-events:none;
  transition:transform ${BAR_MS}ms ${EASE}}
.snap .fbar,.still .fbar{transition:none}
.narrow .fscroll{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain}
.narrow .fscroll::-webkit-scrollbar{display:none}
.filter.ovf::after{content:"";position:absolute;right:0;top:0;bottom:1px;inline-size:28px;pointer-events:none;background:linear-gradient(90deg,transparent,var(--k-bg))}
.grid{position:relative;list-style:none;margin:var(--k-fg,40px) 0 0;padding:0;block-size:var(--gh,auto);
  border:0 solid var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.grid.moving{transition:block-size ${MOVE_MS}ms ${EASE}}
.cell{position:absolute;left:0;top:0;inline-size:var(--cw,380px);margin:0}
.cell.out{opacity:0;clip-path:inset(50%);pointer-events:none}
.open{appearance:none;display:block;inline-size:100%;margin:0;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;
  cursor:zoom-in;-webkit-tap-highlight-color:transparent;border-radius:var(--k-r,4px)}
.open:focus{outline:none}
.open:focus-visible{outline:2px solid var(--k-tx);outline-offset:4px}
.rise{display:block}
.mat{position:relative;display:block;inline-size:100%;aspect-ratio:var(--k-cr,1);background:var(--k-mt);border-radius:var(--k-r,4px);
  box-shadow:inset 0 0 0 1px var(--k-mb,transparent);transition:transform .22s ${EASE},background-color .22s}
.frame{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;overflow:hidden;border-radius:var(--k-rf,2px);isolation:isolate}
.frame img,.frame video{display:block;inline-size:100%;block-size:100%;transition:transform .22s ${EASE}}
.frame .art{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;pointer-events:none;transition:transform .22s ${EASE}}
.away .frame{opacity:0}
.art .g{fill:var(--ph)}.art .a{fill:var(--pa)}.art .b{fill:var(--pb)}.art .p{fill:var(--pp)}
.art .rg{fill:none;stroke:var(--pa);stroke-width:1.2;stroke-opacity:.45}
.art .lt{fill:var(--ph);fill-opacity:.3}.art .lt2{fill:var(--pa);fill-opacity:.16}.art .o1{fill-opacity:.42}.art .o2{fill-opacity:.7}
.plus{position:absolute;right:10px;bottom:10px;z-index:2;display:grid;place-items:center;inline-size:32px;block-size:32px;border-radius:50%;
  background:var(--k-tx);color:var(--k-ht);opacity:0;transform:scale(.6);pointer-events:none;transition:opacity .22s,transform .22s cubic-bezier(.3,1.3,.5,1)}
.plus svg{inline-size:14px;block-size:14px}
.cap{display:block;margin-top:12px;font-family:${DISPLAY};font-style:italic;font-weight:400;font-size:15px;line-height:1.4;color:var(--k-mu);overflow-wrap:anywhere}
${hover(".mat", "transform:translateY(-4px);background-color:var(--k-mh)")}
${hover(".frame img,.frame video,.frame .art", "transform:scale(1.03)")}
${hover(".plus", "opacity:1;transform:none")}
.still .mat,.still .plus,.still .frame img,.still .frame .art{transition:none!important}
.still .cell .mat{transform:none!important}
.still .cell .frame img,.still .cell .frame video,.still .cell .frame .art{transform:none!important}
.still .cell .plus{opacity:0!important}
.foot{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:20px 32px;margin-top:var(--k-ft,56px)}
.footnote{flex:1 1 280px;min-inline-size:0;margin:0;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.ctaw{flex:none;max-inline-size:100%;margin:0 0 0 auto}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:46px;max-inline-size:100%;padding:8px 24px;
  border:1.5px solid var(--k-tx);border-radius:var(--k-rb,23px);color:var(--k-tx);background:transparent;font:500 15px/1.25 ${BODY};
  text-decoration:none;text-align:center;overflow-wrap:anywhere;transition:background-color .16s,color .16s}
a.cta:hover{background:var(--k-tx);color:var(--k-ht)}
a:focus-visible{outline:2px solid var(--k-tx);outline-offset:3px;border-radius:2px}
.still a.cta{transition:none}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.sr-only{position:absolute;inline-size:1px;block-size:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
.narrow .head{display:block}
.narrow .intro{margin-top:14px;font-size:15px}
.narrow .cap{margin-top:10px;font-size:13px}
.narrow .plus{right:8px;bottom:8px;inline-size:28px;block-size:28px}
.narrow .foot{flex-direction:column;align-items:stretch}
.narrow .footnote{flex:none}
.narrow .ctaw{margin:0}
.narrow .cta{display:flex;inline-size:100%}
.pre .rise{opacity:0;transform:translateY(${RISE_PX}px)}
.pre .frame{clip-path:inset(8% round var(--k-rf,2px))}
.pre .frame img,.pre .frame video,.pre .frame .art{transform:scale(1.06)}
.pre .art .sh{transform:translateY(8px)}
.pre .cap{opacity:0;transform:translateY(${CAP_PX}px)}
.lite.pre .rise,.lite.pre .cap{opacity:1;transform:none}
.lite.pre .frame{clip-path:none}
.lite.pre .frame img,.lite.pre .frame video,.lite.pre .frame .art,.lite.pre .art .sh{transform:none}
.lite.pre .grid{opacity:0;transform:translateY(24px)}
.lb{position:fixed;inset:0;z-index:2147483000;font-family:${BODY};color:var(--k-vt);-webkit-tap-highlight-color:transparent}
.lbv{position:absolute;inset:0;background:var(--k-vl);opacity:.96;cursor:zoom-out}
.big{position:fixed;left:0;top:0;overflow:hidden;border-radius:var(--k-r,4px);background:var(--ph,var(--k-mt));transform-origin:0 0;
  touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
.big.drag{cursor:grabbing}
.big img,.big video,.big .art{display:block;position:absolute;left:0;top:0;inline-size:100%;block-size:100%;object-fit:cover;pointer-events:none}
.info{position:fixed;left:0;right:0;top:0;padding:0 24px;text-align:center;pointer-events:none}
.info>*{pointer-events:auto}
.lcap{margin:0 auto;max-inline-size:min(760px,100%);font-family:${DISPLAY};font-style:italic;font-weight:400;font-size:18px;line-height:1.4;color:var(--k-vt);overflow-wrap:anywhere}
.lrow{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:8px;pointer-events:none}
.lmeta{display:inline-flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.5em;min-inline-size:0;margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.06em;color:var(--k-vm);pointer-events:auto}
.ltag{overflow-wrap:anywhere}
.lmeta .sep{display:inline-block}
.cnt{display:inline-flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:3px;max-inline-size:100%}
.cnt>span{inline-size:5px;block-size:5px;border-radius:9px;background:var(--k-vm)}
.cnt>.current{inline-size:14px;background:var(--k-va)}
.llink{margin:12px 0 0}
.lk{display:inline-flex;align-items:baseline;gap:6px;padding-bottom:2px;font:500 14px/1.4 ${BODY};color:var(--k-vt);text-decoration:none;border-bottom:1px solid var(--k-va);overflow-wrap:anywhere}
.lk .arr{display:inline-block;transition:transform .16s}
a.lk:hover .arr,a.lk:focus-visible .arr{transform:translateX(3px)}
.lbtn{appearance:none;display:grid;place-items:center;inline-size:52px;block-size:52px;margin:0;padding:0;border:0;border-radius:50%;
  background:var(--k-mt);color:var(--k-bi);box-shadow:inset 0 0 0 1px var(--k-mb,transparent);cursor:pointer;pointer-events:auto;transition:background-color .2s}
.lbtn:hover{background:var(--k-mh)}
.lbtn:focus{outline:none}
.lbtn:focus-visible{outline:2px solid var(--k-vt);outline-offset:3px}
.lbtn svg{inline-size:22px;block-size:22px}
.lclose{position:fixed;top:32px;right:32px;inline-size:44px;block-size:44px}
.lclose svg{inline-size:18px;block-size:18px}
.lb:not(.nar) .lprev,.lb:not(.nar) .lnext{position:fixed;top:calc(50% - 26px)}
.lb:not(.nar) .lprev{left:32px}
.lb:not(.nar) .lnext{right:32px}
.lb.nar .lclose{top:16px;right:16px}
.lb.nar .lrow{margin-top:12px}
.lb.nar .lbtn:not(.lclose){inline-size:48px;block-size:48px}
.lb.nar .lcap{font-size:16px}
.solo .lprev,.solo .lnext{display:none}
`;
  var ratioOfAsset = (entry) => {
    const w = Number(entry?.assetWidth), h = Number(entry?.assetHeight);
    return entry?.geometryMode === "asset" && w > 0 && h > 0 ? clamp(w / h, 0.4, 3.2) : null;
  };
  var posOf = (el) => {
    const m = /(-?[\d.]+)%\s+(-?[\d.]+)%/.exec(el?.style?.objectPosition || "");
    return m ? [clamp(Number(m[1]) / 100, 0, 1), clamp(Number(m[2]) / 100, 0, 1)] : [0.5, 0.5];
  };
  var played = /* @__PURE__ */ new WeakSet();
  var keyOf = (host) => host.parentNode || host;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(num(motion.density, 1), 0.6, 1.4);
    const radius = clamp(num(motion.radius, 4), 0, 24);
    const cellKind = ["square", "portrait", "landscape"].includes(motion.cell) ? motion.cell : "square";
    const cellRatio = { square: 1, portrait: 4 / 5, landscape: 4 / 3 }[cellKind];
    const fillMode = motion.fit === "fill";
    const filterOn = motion.filter !== false;
    const captionsOn = motion.captions !== false;
    const items = (Array.isArray(config.items) ? config.items : []).slice(0, MAX_ITEMS).map((it, k) => ({ it: it && typeof it === "object" ? it : {}, k }));
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    for (const key of ["bg", "tx", "mu", "ln", "ai", "al", "mt", "mh", "mb", "vl", "vt", "vm", "va", "bi", "ht"]) chapter.style.setProperty(`--k-${key}`, plan[key]);
    chapter.style.setProperty("--k-cr", String(cellRatio));
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    const widthNow = () => chapter.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
    root.append(chapter);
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
    const head = make("div", "head");
    head.dataset.actBlock = "head";
    const hl = make("div", "hl");
    if (filled(config.eyebrow)) hl.append(ctx.text("p", "eyebrow", "eyebrow"));
    hl.append(ctx.text("h2", "heading", "heading"));
    head.append(hl);
    if (filled(config.intro)) head.append(ctx.text("p", "intro", "intro"));
    wrap.append(head);
    const tags = [];
    for (const { it, k } of items) {
      const name = String(it.tag ?? "").trim();
      if (!name) continue;
      let entry = tags.find((x) => x.name === name);
      if (!entry) tags.push(entry = { name, first: k, real: 0 });
      if (isRealImg(it.image)) entry.real++;
    }
    const showFilter = filterOn && tags.length >= 2;
    const countsOn = motion.showCounts !== false;
    const pageLang = (() => {
      try {
        return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
      } catch {
        return "en";
      }
    })();
    const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
    const countLabel = (n) => {
      if (!countsOn || !(n > 0)) return "";
      const other = String(config.counts?.other ?? "").trim(), one = String(config.counts?.one ?? "").trim();
      const t = plural.select(n) === "one" && one || other || one;
      if (!t) return "";
      return t.includes("{n}") ? t.replace(/{n}/g, numFmt.format(n)) : `${numFmt.format(n)} ${t}`;
    };
    for (const key of ["other", "one"]) keep(`counts.${key}`);
    const allText = String(config.filterAll ?? "").trim();
    let filterBlock = hl, fbar = null, fscroll = null;
    const fbuttons = [];
    if (showFilter) {
      const bar = make("div", "filter");
      bar.dataset.actBlock = "filter";
      if (filled(config.filterLabel)) bar.append(ctx.text("p", "flabel", "filterLabel"));
      fscroll = make("div", "fscroll");
      const row = make("div", "fbtns");
      row.setAttribute("role", "group");
      if (filled(config.filterLabel)) row.setAttribute("aria-label", String(config.filterLabel).trim());
      const button = (name, label, real, path) => {
        const b = make("button", "fb");
        b.type = "button";
        b.setAttribute("aria-pressed", String(name === ALL));
        const t = path ? ctx.text("span", "fbt", path) : make("span", "fbt", label);
        if (path) home.set(path, t);
        b.append(t);
        const words = countLabel(real);
        if (words) {
          const n = make("span", "fbn", words);
          n.setAttribute("aria-hidden", "true");
          b.append(n);
        }
        b.setAttribute("aria-label", words ? `${label}, ${words}` : label);
        row.append(b);
        fbuttons.push({ b, t, name, label });
      };
      button(ALL, allText, items.filter(({ it }) => isRealImg(it.image)).length, filled(config.filterAll) ? "filterAll" : "");
      for (const tag of tags) button(tag.name, tag.name, tag.real, `items.${tag.first}.tag`);
      fbar = make("i", "fbar");
      fbar.setAttribute("aria-hidden", "true");
      row.append(fbar);
      fscroll.append(row);
      bar.append(fscroll);
      wrap.append(bar);
      filterBlock = bar;
    } else {
      hl.dataset.actBlock = "filter";
      keep("filterLabel");
      keep("filterAll");
    }
    const live = make("p", "sr-only");
    live.setAttribute("aria-live", "polite");
    wrap.append(live);
    const grid = make("ul", "grid");
    grid.dataset.actBlock = "grid";
    grid.setAttribute("role", "list");
    grid.style.setProperty("--k-fg", "0px");
    wrap.append(grid);
    const cells = items.map(({ it, k }, i) => {
      const at = `items.${k}`;
      const li = make("li", "cell");
      li.style.setProperty("--ph", plan.ph[k % 4]);
      li.style.setProperty("--pa", plan.pa[k % 4]);
      li.style.setProperty("--pb", plan.pb[k % 4]);
      li.style.setProperty("--pp", plan.pp[k % 4]);
      const btn = make("button", "open");
      btn.type = "button";
      const rise = make("span", "rise"), mat = make("span", "mat");
      const media = it.image;
      const hasImg2 = Boolean(media && (typeof media.src === "string" && media.src.trim() || typeof Blob === "function" && media.file instanceof Blob));
      const frame = ctx.slot(`${at}.image`, { className: "frame" });
      const img = frame.querySelector("img,video");
      let art = null;
      if (!hasImg2) {
        frame.classList.add("empty");
        if (img && img.localName === "img") {
          img.src = BLANK;
          img.alt = "";
        }
        frame.insertAdjacentHTML("beforeend", artSvg(k));
        art = frame.lastElementChild;
      } else if (img && img.localName === "img" && !filled(media.alt)) img.alt = String(it.caption ?? "").trim();
      const plus = make("span", "plus");
      plus.setAttribute("aria-hidden", "true");
      plus.innerHTML = ICON.plus;
      mat.append(frame, plus);
      rise.append(mat);
      btn.append(rise);
      let cap = null;
      if (captionsOn && filled(it.caption)) {
        cap = ctx.text("span", "cap", `${at}.caption`);
        btn.append(cap);
        home.set(`${at}.caption`, cap);
      }
      li.append(btn);
      grid.append(li);
      const asset = hasImg2 ? ratioOfAsset(media) : null;
      return {
        li,
        btn,
        rise,
        mat,
        frame,
        img: hasImg2 ? img : null,
        art,
        cap,
        k,
        i,
        it,
        at,
        tag: String(it.tag ?? "").trim(),
        hasImg: hasImg2,
        asset,
        ratio: hasImg2 ? asset || null : ART_RATIO[k % 3],
        match: true
      };
    });
    for (const { k } of items) {
      keep(`items.${k}.caption`);
      keep(`items.${k}.tag`);
      keep(`items.${k}.link.text`);
    }
    for (const key of ["open", "photo", "prev", "next", "close"]) keep(`a11y.${key}`);
    chapter.append(tpl);
    let foot = null;
    const ctaOn = filled(config.cta?.text);
    if (filled(config.footnote) || ctaOn) {
      foot = make("div", "foot");
      foot.dataset.actBlock = "foot";
      if (filled(config.footnote)) foot.append(ctx.text("p", "footnote", "footnote"));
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
      wrap.append(foot);
    } else wrap.dataset.actBlock = "foot";
    const footBlock = foot || grid;
    let current = ALL, lb = null;
    const matching = () => cells.filter((c) => c.match);
    const ordered = () => still ? [...cells.filter((c) => c.match), ...cells.filter((c) => !c.match)] : cells.filter((c) => c.match);
    function labelCells() {
      const list = matching(), n = list.length;
      for (const c of cells) {
        const p = list.indexOf(c), cap = String(c.it.caption ?? "").trim();
        const position = (p >= 0 ? p : c.i) + 1;
        const label = fillIn(config.a11y?.open, position, p >= 0 ? n : cells.length);
        const named = label && cap ? `${label}: ${cap}` : label || cap || String(position);
        c.btn.setAttribute("aria-label", named);
      }
    }
    let narrowNow = false, cellW = 0, matH = 0;
    function rowsFor(m, W, narrow, sub) {
      if (!m) return { rows: [], c: 1 };
      let c;
      if (narrow) c = 2;
      else if (W < 1e3) c = 3;
      else if (sub && m <= 4) return { rows: [m], c: Math.max(3, m) };
      else if (sub && m === 5) c = 3;
      else c = m === 6 || m === 9 ? 3 : 4;
      const r = Math.ceil(m / c), base = Math.floor(m / r), extra = m % r;
      return { rows: Array.from({ length: r }, (_, i) => base + (i < extra ? 1 : 0)), c };
    }
    function placeFrame(c) {
      if (!cellW) return;
      const mw = cellW, mh = matH;
      let x = 0, y = 0, w = mw, h = mh, r = radius;
      if (!fillMode || c.asset) {
        const ratio = c.ratio || cellRatio;
        const pad = Math.max(10, 0.08 * mw), aw = Math.max(1, mw - 2 * pad), ah = Math.max(1, mh - 2 * pad);
        if (aw / ah > ratio) {
          h = ah;
          w = ah * ratio;
        } else {
          w = aw;
          h = aw / ratio;
        }
        x = (mw - w) / 2;
        y = (mh - h) / 2;
        r = Math.max(0, radius * 0.6);
      }
      Object.assign(c.frame.style, { left: px(x), top: px(y), width: px(w), height: px(h) });
      c.frame.style.setProperty("--k-rf", px(r));
    }
    function layout(bar = true) {
      const Wc = widthNow(), narrow = Wc < 720;
      narrowNow = narrow;
      const m = narrow ? 16 : clamp(0.06 * Wc, 20, 96);
      const W = Math.max(1, Math.min(1200, Wc - 2 * m));
      const set = (k, v) => chapter.style.setProperty(k, v);
      set("--k-m", px(m));
      set("--k-pad", `${Math.round(clamp(0.09 * Wc, 72, 128) * density)}px`);
      set("--k-hs", narrow ? "30px" : px(clamp(0.036 * Wc, 34, 54)));
      set("--k-ft", `${Math.round((narrow ? 44 : 56) * density)}px`);
      set("--k-r", `${radius}px`);
      set("--k-rb", `${Math.max(radius, 0)}px`);
      grid.style.setProperty("--k-fg", `${Math.round((showFilter ? 40 : 48) * density * (narrow ? 0.75 : 1))}px`);
      chapter.classList.toggle("narrow", narrow);
      const gx = narrow ? 14 : Math.round(28 * density), gy = narrow ? 24 : Math.round(36 * density);
      const list = ordered();
      const { rows, c } = rowsFor(list.length, W, narrow, current !== ALL && !still);
      cellW = Math.max(1, Math.floor((W - (c - 1) * gx) / c * 10) / 10 - 0.1);
      matH = cellW / cellRatio;
      grid.style.setProperty("--cw", px(cellW));
      for (const cell of cells) placeFrame(cell);
      const heights = list.map((cell) => cell.li.offsetHeight);
      let y = 0, idx = 0;
      for (const len of rows) {
        const rowW = len * cellW + (len - 1) * gx, x0 = (W - rowW) / 2;
        let rh = 0;
        for (let j = 0; j < len; j++, idx++) {
          const cell = list[idx];
          cell.li.style.left = px(x0 + j * (cellW + gx));
          cell.li.style.top = px(y);
          rh = Math.max(rh, heights[idx]);
        }
        y += rh + gy;
      }
      grid.style.setProperty("--gh", px(rows.length ? y - gy : 0));
      if (fscroll) chapter.querySelector(".filter")?.classList.toggle("ovf", narrow && fscroll.scrollWidth > fscroll.clientWidth + 1);
      if (bar) moveBar(true);
    }
    function moveBar(snap) {
      if (!fbar) return;
      const on = fbuttons.find((x) => x.name === current) || fbuttons[0];
      const row = fbar.parentNode.getBoundingClientRect(), r = on.b.getBoundingClientRect();
      if (snap) {
        chapter.classList.add("snap");
      }
      fbar.style.transform = `translateX(${px(r.left - row.left)}) scaleX(${Math.max(0.01, r.width / 100).toFixed(4)})`;
      if (snap) {
        void fbar.offsetWidth;
        chapter.classList.remove("snap");
      }
    }
    for (const c of cells) {
      if (!c.img || c.asset) continue;
      const read = () => {
        const w = c.img.naturalWidth || c.img.videoWidth, h = c.img.naturalHeight || c.img.videoHeight;
        if (w > 0 && h > 0) {
          c.ratio = clamp(w / h, 0.25, 4);
          placeFrame(c);
          if (lb && lb.list[lb.index] === c) placeBig(false);
        }
      };
      if ((c.img.naturalWidth || 0) > 0) read();
      scope.listen(c.img, c.img.localName === "video" ? "loadedmetadata" : "load", read);
    }
    let state = still || played.has(keyOf(host)) ? "done" : "wait";
    if (state === "wait") chapter.classList.add("pre");
    const anims = /* @__PURE__ */ new Set();
    let raf = 0, lastFrame = 0, frozenY = 0;
    const tick = () => {
      lastFrame = performance.now();
      raf = state === "run" ? requestAnimationFrame(tick) : 0;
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
        if (!anims.size && state === "run") done();
      };
      return a;
    };
    function start() {
      chapter.classList.remove("pre");
      if (lite) {
        run(grid, [{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
        return;
      }
      const step2 = narrowNow ? STEP_NARROW : STEP, most = narrowNow ? MAX_STAGGER_NARROW : MAX_STAGGER;
      ordered().forEach((c, i) => {
        const t0 = Math.min(i * step2, most), r = c.frame.style.getPropertyValue("--k-rf") || "0px";
        run(c.rise, [{ opacity: 0, transform: `translateY(${RISE_PX}px)` }, { opacity: 1, transform: "none" }], RISE_MS, t0, EASE);
        run(c.frame, [{ clipPath: `inset(8% round ${r})` }, { clipPath: `inset(0% round ${r})` }], PIC_MS, t0 + PIC_AT, EASE);
        run(c.img || c.art, [{ transform: "scale(1.06)" }, { transform: "none" }], PIC_MS, t0 + PIC_AT, EASE);
        if (c.art) run(c.art.querySelector(".sh"), [{ transform: "translateY(8px)" }, { transform: "none" }], ART_MS, t0 + ART_AT, EASE);
        if (c.cap) run(c.cap, [{ opacity: 0, transform: `translateY(${CAP_PX}px)` }, { opacity: 1, transform: "none" }], CAP_MS, t0 + CAP_AT, EASE);
      });
    }
    function play() {
      if (state !== "wait") return;
      state = "run";
      start();
      if (!anims.size) {
        done();
        return;
      }
      tick();
    }
    function done() {
      state = "done";
      played.add(keyOf(host));
      chapter.classList.remove("pre");
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (deferred) relayout(true);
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
      done();
    }
    function settle() {
      if (state === "run" || state === "frozen") finishAll();
      else if (state === "wait") done();
    }
    function freeze() {
      if (state === "run" || state === "frozen") {
        for (const a of [...anims]) a.cancel();
        anims.clear();
      }
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      state = "frozen";
      start();
      for (const a of anims) {
        a.pause();
        a.currentTime = OPENING_AT;
      }
      if (!polling) {
        polling = true;
        scope.later(poll, POLL);
      }
    }
    const visibleEnough = () => {
      const r = grid.getBoundingClientRect(), vh = window.innerHeight;
      const seen = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      return r.height > 0 && seen >= VISIBLE * Math.min(r.height, vh);
    };
    let ready = false;
    function check(jump) {
      if (state === "done" || state === "frozen") return;
      if (jump) {
        settle();
        return;
      }
      if (state === "wait" && ready && visibleEnough()) play();
    }
    const fanims = /* @__PURE__ */ new Set();
    let movingTimer = null;
    const finishFilter = () => {
      for (const a of [...fanims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      fanims.clear();
    };
    scope.add(() => {
      for (const a of fanims) a.cancel();
      fanims.clear();
    });
    function announce(el, text) {
      el.textContent = "";
      scope.later(() => {
        el.textContent = text;
      }, 60);
    }
    function applyFilter(name, how = {}) {
      if (!showFilter || name === current) return;
      if (!fbuttons.some((x) => x.name === name)) return;
      const quick = still || lite || how.instant || state !== "done";
      if (state === "run" || state === "frozen") finishAll();
      finishFilter();
      clearHover();
      const before = /* @__PURE__ */ new Map();
      if (!quick) {
        for (const c of cells) if (!c.li.classList.contains("out")) before.set(c, c.li.getBoundingClientRect());
      }
      current = name;
      for (const x of fbuttons) x.b.setAttribute("aria-pressed", String(x.name === name));
      for (const c of cells) c.match = name === ALL || c.tag === name;
      const leaving = [], coming = [];
      for (const c of cells) {
        const hide = !still && !c.match, was = c.li.classList.contains("out");
        if (hide && !was) leaving.push(c);
        if (!hide && was) coming.push(c);
        c.li.inert = hide;
        if (hide) c.li.setAttribute("aria-hidden", "true");
        else c.li.removeAttribute("aria-hidden");
        if (!hide) c.li.classList.remove("out");
        if (hide && quick) c.li.classList.add("out");
      }
      if (!quick) {
        grid.classList.add("moving");
        movingTimer?.();
        movingTimer = scope.later(() => {
          grid.classList.remove("moving");
          movingTimer = null;
        }, MOVE_MS + 60);
      }
      const y0 = window.scrollY;
      layout(false);
      if (Math.abs(window.scrollY - y0) > 0.5) window.scrollTo({ top: y0, behavior: "instant" });
      labelCells();
      moveBar(quick);
      if (!quick) {
        const add = (el, frames, opts, after) => {
          const a = el.animate(frames, opts);
          fanims.add(a);
          a.onfinish = () => {
            fanims.delete(a);
            after?.();
          };
          a.oncancel = () => fanims.delete(a);
          return a;
        };
        for (const c of leaving) add(
          c.li,
          [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.92)" }],
          { duration: OUT_MS, easing: OUT_EASE, fill: "forwards" },
          () => {
            c.li.classList.add("out");
            for (const a of c.li.getAnimations()) a.cancel();
          }
        );
        for (const [c, r0] of before) {
          if (!c.match) continue;
          const r1 = c.li.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top - r1.top;
          if (Math.abs(dx) + Math.abs(dy) < 0.5) continue;
          add(c.li, [{ transform: `translate(${px(dx)},${px(dy)})` }, { transform: "none" }], { duration: MOVE_MS, easing: EASE });
        }
        coming.forEach((c, j) => add(c.li, [{ opacity: 0, transform: "scale(.92)" }, { opacity: 1, transform: "none" }], { duration: IN_MS, delay: OUT_MS * 0.5 + j * IN_STEP, easing: EASE, fill: "backwards" }));
      }
      const m = matching().length, label = (fbuttons.find((x) => x.name === name) || {}).label || allText;
      if (how.say !== false) announce(live, label ? `${label}, ${m}` : String(m));
    }
    for (const x of fbuttons) scope.listen(x.b, "click", () => applyFilter(x.name));
    const clearHover = () => {
      for (const c of cells) c.li.classList.remove("hov");
    };
    for (const c of cells) scope.listen(c.li, "pointerleave", () => c.li.classList.remove("hov"));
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
    const lbAnims = /* @__PURE__ */ new Set();
    const lbRun = (el, frames, opts) => {
      const a = el.animate(frames, opts);
      lbAnims.add(a);
      const off = () => lbAnims.delete(a);
      a.addEventListener("finish", off);
      a.addEventListener("cancel", off);
      return a;
    };
    const finishLb = () => {
      for (const a of [...lbAnims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      lbAnims.clear();
    };
    const hurry = () => {
      finishLb();
      if (lb?.pending) {
        const p = lb.pending;
        lb.pending = null;
        p();
        finishLb();
      }
    };
    const lbButton = (cls, icon, label) => {
      const b = make("button", `lbtn ${cls}`);
      b.type = "button";
      if (label) b.setAttribute("aria-label", label);
      b.innerHTML = icon;
      return b;
    };
    function buildLightbox(list) {
      const el = make("div", "lb");
      el.dataset.actBlock = "lightbox";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "true");
      if (filled(config.heading)) el.setAttribute("aria-label", String(config.heading).trim());
      for (const key of ["tx", "mu", "mt", "mh", "mb", "vl", "vt", "vm", "va", "bi"]) el.style.setProperty(`--k-${key}`, plan[key]);
      el.style.setProperty("--k-r", `${radius}px`);
      const veil = make("div", "lbv");
      const big = make("div", "big");
      const info = make("div", "info");
      const cap = make("p", "lcap");
      const rowEl = make("div", "lrow");
      const prev = lbButton("lprev", ICON.prev, said(config, "prev"));
      const next = lbButton("lnext", ICON.next, said(config, "next"));
      const meta = make("p", "lmeta");
      const tagEl = make("span", "ltag"), sep = make("span", "sep", "·"), cnt = make("span", "cnt");
      sep.setAttribute("aria-hidden", "true");
      cnt.setAttribute("aria-hidden", "true");
      const dots = list.map(() => make("span"));
      cnt.append(...dots);
      meta.append(tagEl, sep, cnt);
      rowEl.append(prev, meta, next);
      const linkP = make("p", "llink");
      info.append(cap, rowEl, linkP);
      const close = lbButton("lclose", ICON.close, said(config, "close"));
      const say = make("p", "sr-only");
      say.setAttribute("aria-live", "polite");
      el.append(veil, big, info, close, say);
      el.classList.toggle("solo", list.length < 2);
      root.append(el);
      lb = { el, veil, big, info, cap, rowEl, prev, next, meta, tagEl, sep, dots, linkP, link: null, close, say, list, index: 0, rect: null, y: window.scrollY, drag: null, cell: null, pre: [] };
      lb.offs = [
        [veil, "click", () => closeLb()],
        [close, "click", () => closeLb()],
        [prev, "click", () => step(-1)],
        [next, "click", () => step(1)],
        [big, "pointerdown", dragStart],
        [big, "pointermove", dragMove],
        [big, "pointerup", dragEnd],
        [big, "pointercancel", dragEnd]
      ].map(([el2, type, fn]) => scope.listen(el2, type, fn));
      scope.later(lbPoll, POLL);
      wrap.inert = true;
      wrap.setAttribute("aria-hidden", "true");
      chapter.classList.add("lbopen");
    }
    function bigRectFor(ratio) {
      const vw = html.clientWidth || window.innerWidth, vh = window.innerHeight, nar = vw < 720;
      lb.el.classList.toggle("nar", nar);
      let w, h, x, y;
      if (nar) {
        const top = 76, room = Math.max(120, Math.min(vh * 0.62, vh - top - 176));
        w = vw - 32;
        h = w / ratio;
        if (h > room) {
          h = room;
          w = h * ratio;
        }
        x = (vw - w) / 2;
        y = top + (room - h) / 2;
      } else {
        const bw = Math.max(120, vw - 224), bh = Math.max(120, vh - 64 - 132);
        if (bw / bh > ratio) {
          h = bh;
          w = bh * ratio;
        } else {
          w = bw;
          h = bw / ratio;
        }
        x = (vw - w) / 2;
        y = 64 + (bh - h) / 2;
      }
      return { x, y, w, h };
    }
    function placeBig(withContent = true) {
      const c = lb.list[lb.index];
      const ratio = c.ratio || (c.img && c.img.naturalWidth ? c.img.naturalWidth / c.img.naturalHeight : cellRatio);
      const r = bigRectFor(ratio);
      lb.rect = r;
      Object.assign(lb.big.style, { left: px(r.x), top: px(r.y), width: px(r.w), height: px(r.h) });
      for (const key of ["--ph", "--pa", "--pb", "--pp"]) lb.big.style.setProperty(key, c.li.style.getPropertyValue(key));
      if (withContent) {
        lb.big.replaceChildren();
        if (c.img && c.img.localName === "video") {
          const v = document.createElement("video");
          v.muted = true;
          v.loop = true;
          v.playsInline = true;
          v.src = c.img.currentSrc || c.img.src;
          if (!still) v.play()?.catch(() => {
          });
          if (c.img.getAttribute("aria-label")) v.setAttribute("aria-label", c.img.getAttribute("aria-label"));
          lb.big.append(v);
        } else if (c.img) {
          const im = document.createElement("img");
          im.src = c.img.currentSrc || c.img.src;
          im.alt = c.img.alt || String(c.it.caption ?? "").trim();
          im.draggable = false;
          im.decoding = "async";
          lb.big.append(im);
        } else lb.big.insertAdjacentHTML("beforeend", artSvg(c.k));
        lb.pre = [-1, 1].map((d) => lb.list[(lb.index + d + lb.list.length) % lb.list.length]).filter((x) => x.img && x.img.localName === "img").map((x) => {
          const im = new Image();
          im.src = x.img.currentSrc || x.img.src;
          return im;
        });
      }
      const top = r.y + r.h + (lb.el.classList.contains("nar") ? 16 : 18);
      lb.info.style.top = px(top);
    }
    function fillInfo() {
      releaseAll();
      const c = lb.list[lb.index], it = c.it;
      const cap = String(it.caption ?? "").trim();
      lb.cap.textContent = cap;
      lb.cap.hidden = !cap;
      if (cap) claim(`${c.at}.caption`, lb.cap);
      lb.tagEl.textContent = c.tag;
      lb.tagEl.hidden = !c.tag;
      lb.sep.hidden = !c.tag;
      if (c.tag) claim(`${c.at}.tag`, lb.tagEl);
      lb.dots.forEach((dot, index) => dot.classList.toggle("current", index === lb.index));
      lb.linkP.replaceChildren();
      lb.link = null;
      if (filled(it.link?.text)) {
        const href = ctx.href(`${c.at}.link.link`);
        const a = make(href ? "a" : "span", "lk");
        if (href) a.setAttribute("href", href);
        const t = make("span", "lt", String(it.link.text));
        claim(`${c.at}.link.text`, t);
        const arr = make("span", "arr", "→");
        arr.setAttribute("aria-hidden", "true");
        a.append(t, arr);
        lb.linkP.append(a);
        if (href) lb.link = a;
      }
      lb.linkP.hidden = !lb.linkP.firstChild;
      for (const x of cells) x.li.classList.toggle("away", x === c);
      lb.cell = c;
    }
    const textParts = () => [lb.cap, lb.meta, lb.linkP].filter((el) => !el.hidden);
    const sayPhoto = () => {
      const cap = String(lb.list[lb.index].it.caption ?? "").trim();
      const head2 = fillIn(config.a11y?.photo, lb.index + 1, lb.list.length) || String(lb.index + 1);
      announce(lb.say, cap ? `${head2}: ${cap}` : head2);
    };
    function thumbPose(c) {
      const f = c.frame.getBoundingClientRect(), b = lb.rect;
      if (!(f.width > 0 && f.height > 0)) return null;
      const s = Math.max(f.width / b.w, f.height / b.h), [fx, fy] = c.img ? posOf(c.img) : [0.5, 0.5];
      const sw = b.w * s, sh = b.h * s, ox = (f.width - sw) * fx, oy = (f.height - sh) * fy;
      const r0 = parseFloat(c.frame.style.getPropertyValue("--k-rf")) || 0;
      const clip = `inset(${px(-oy / s)} ${px((sw + ox - f.width) / s)} ${px((sh + oy - f.height) / s)} ${px(-ox / s)} round ${px(r0 / s)})`;
      return { transform: `translate(${px(f.left + ox - b.x)},${px(f.top + oy - b.y)}) scale(${s.toFixed(5)})`, clip, f };
    }
    function openAt(index, how = {}) {
      if (!cells.length) return;
      let list = matching();
      if (!list.length) list = cells.slice();
      const n = list.length;
      index = (index % n + n) % n;
      if (lb) {
        hurry();
        lb.index = index;
        placeBig();
        fillInfo();
        return;
      }
      clearHover();
      settle();
      finishFilter();
      lockScroll();
      buildLightbox(list);
      lb.index = index;
      if (Number.isFinite(how.y)) lb.y = how.y;
      placeBig();
      fillInfo();
      const c = list[index], instant = still || how.instant;
      if (!instant) {
        lb.big.style.willChange = "transform";
        const pose = lite ? null : thumbPose(c);
        if (pose) {
          lbRun(lb.big, [{ transform: pose.transform, clipPath: pose.clip }, { transform: "none", clipPath: `inset(0px 0px 0px 0px round ${radius}px)` }], { duration: FLY_MS, easing: FLY });
        } else {
          lb.big.style.transformOrigin = "50% 50%";
          lbRun(lb.big, [{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: LITE_OPEN, easing: EASE }).addEventListener("finish", () => {
            if (lb) lb.big.style.transformOrigin = "";
          });
        }
        lbRun(lb.veil, [{ opacity: 0 }, { opacity: 0.96 }], { duration: VEIL_MS, easing: "ease-out" });
        [...textParts(), lb.prev, lb.next, lb.close].forEach((el, j) => lbRun(
          el,
          [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
          { duration: INFO_MS, delay: INFO_AT + j * 20, easing: EASE, fill: "backwards" }
        ));
      }
      if (how.focus !== false) lb.close.focus({ preventScroll: true });
      if (how.say !== false) sayPhoto();
    }
    function lbPoll() {
      if (!lb) return;
      if (Math.abs(window.scrollY - lb.y) > 4) {
        closeLb({ instant: true, focus: false });
        return;
      }
      scope.later(lbPoll, POLL);
    }
    function killLightbox() {
      if (!lb) return;
      for (const a of [...lbAnims]) a.cancel();
      lbAnims.clear();
      releaseAll();
      for (const off of lb.offs || []) off();
      lb.el.remove();
      lb = null;
      wrap.inert = false;
      wrap.removeAttribute("aria-hidden");
      chapter.classList.remove("lbopen");
      for (const c of cells) c.li.classList.remove("away");
      unlockScroll();
    }
    scope.add(killLightbox);
    function closeLb(how = {}) {
      if (!lb || lb.closing) return;
      hurry();
      const L = lb, c = L.list[L.index];
      const finish = () => {
        if (lb !== L) return;
        killLightbox();
        if (how.focus !== false && c.btn.isConnected) {
          const r = c.btn.getBoundingClientRect(), inView = r.bottom > 0 && r.top < window.innerHeight && !c.li.classList.contains("out");
          c.btn.focus({ preventScroll: inView });
        }
      };
      if (still || how.instant) {
        finish();
        return;
      }
      L.closing = true;
      const tr = L.big.style.translate, fade = parseFloat(getComputedStyle(L.veil).opacity);
      L.big.style.translate = "";
      L.veil.style.opacity = "";
      if (tr) {
        const [x = "0px", y = "0px"] = tr.split(" ");
        lbRun(L.big, [{ translate: `${x} ${y}` }, { translate: "0px 0px" }], { duration: BACK_MS, easing: FLY, fill: "forwards" });
      }
      const hidden = c.li.classList.contains("out");
      const pose = hidden || lite ? null : thumbPose(c);
      const seen = pose && pose.f.bottom > 0 && pose.f.top < window.innerHeight;
      let a;
      if (seen) {
        a = lbRun(L.big, [{ transform: "none", clipPath: `inset(0px 0px 0px 0px round ${radius}px)` }, { transform: pose.transform, clipPath: pose.clip }], { duration: BACK_MS, easing: FLY, fill: "forwards" });
        lbRun(L.veil, [{ opacity: Number.isFinite(fade) ? fade : 0.96 }, { opacity: 0 }], { duration: BACK_MS, easing: "ease-in", fill: "forwards" });
      } else {
        L.big.style.transformOrigin = "50% 50%";
        a = lbRun(L.big, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.96)" }], { duration: FADE_MS, easing: "ease-in", fill: "forwards" });
        lbRun(L.veil, [{ opacity: Number.isFinite(fade) ? fade : 0.96 }, { opacity: 0 }], { duration: FADE_MS, easing: "ease-in", fill: "forwards" });
      }
      for (const el of [...textParts(), L.prev, L.next, L.close]) lbRun(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: "ease-in", fill: "forwards" });
      a.addEventListener("finish", finish);
      a.addEventListener("cancel", finish);
    }
    function step(dir) {
      if (!lb || lb.closing || lb.list.length < 2) return;
      hurry();
      const L = lb, n = L.list.length;
      const nextIndex = (L.index + dir + n) % n;
      if (still) {
        L.big.style.translate = "";
        L.index = nextIndex;
        placeBig();
        fillInfo();
        sayPhoto();
        return;
      }
      const parts = textParts();
      const out = lbRun(L.big, [{ transform: "none", opacity: 1 }, { transform: `translateX(${-dir * 8}%)`, opacity: 0 }], { duration: SW_OUT, easing: OUT_EASE, fill: "forwards" });
      for (const el of parts) lbRun(el, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-8px)" }], { duration: TXT_OUT, easing: OUT_EASE, fill: "forwards" });
      L.index = nextIndex;
      const swap = () => {
        if (lb !== L) return;
        L.big.style.translate = "";
        for (const a of L.big.getAnimations()) a.cancel();
        for (const el of parts) for (const a of el.getAnimations()) a.cancel();
        placeBig();
        fillInfo();
        lbRun(L.big, [{ transform: `translateX(${dir * 8}%)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: SW_IN, easing: EASE });
        for (const el of textParts()) lbRun(el, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: SW_IN, easing: EASE });
        sayPhoto();
      };
      L.pending = swap;
      out.addEventListener("finish", () => {
        if (L.pending === swap) {
          L.pending = null;
          swap();
        }
      }, { once: true });
    }
    function dragStart(e) {
      if (!lb || lb.closing || e.pointerType === "mouse" && e.button !== 0) return;
      lb.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), axis: "", dx: 0, dy: 0 };
      try {
        lb.big.setPointerCapture(e.pointerId);
      } catch {
      }
    }
    function dragMove(e) {
      const d = lb?.drag;
      if (!d || d.id !== e.pointerId) return;
      d.dx = e.clientX - d.x;
      d.dy = e.clientY - d.y;
      if (!d.axis && Math.hypot(d.dx, d.dy) > 8) d.axis = Math.abs(d.dx) >= Math.abs(d.dy) ? "x" : lb.el.classList.contains("nar") && d.dy > 0 ? "y" : "none";
      if (still || !d.axis || d.axis === "none") return;
      lb.big.classList.add("drag");
      if (d.axis === "x") lb.big.style.translate = `${px(d.dx * 0.5)} 0px`;
      else {
        const dy = Math.max(0, d.dy);
        lb.big.style.translate = `0px ${px(dy * 0.5)}`;
        lb.veil.style.opacity = String(0.96 * (1 - Math.min(dy / 320, 0.55)));
      }
    }
    function dragEnd(e) {
      const d = lb?.drag;
      if (!d || d.id !== e.pointerId) return;
      lb.drag = null;
      lb.big.classList.remove("drag");
      const dt = Math.max(1, performance.now() - d.t), fling = Math.abs(d.dx) / dt > 0.5 && Math.abs(d.dx) > 20;
      const back = () => {
        if (!lb) return;
        const tr = lb.big.style.translate;
        lb.big.style.translate = "";
        lb.veil.style.opacity = "";
        if (tr && !still) {
          const [x = "0px", y = "0px"] = tr.split(" ");
          lbRun(lb.big, [{ translate: `${x} ${y}` }, { translate: "0px 0px" }], { duration: 220, easing: EASE });
        }
      };
      if (d.axis === "x" && (Math.abs(d.dx) > SWIPE || fling)) step(d.dx < 0 ? 1 : -1);
      else if (d.axis === "y" && d.dy > DROP) closeLb();
      else back();
    }
    scope.listen(window, "keydown", (e) => {
      if (!lb || e.defaultPrevented) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeLb();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      } else if (e.key === "Tab") {
        e.preventDefault();
        const order = [lb.prev, lb.next, lb.link, lb.close].filter((el) => el && el.isConnected && el.getClientRects().length);
        const at = order.indexOf(root.getRootNode().activeElement);
        const next = order[(at + (e.shiftKey ? -1 : 1) + order.length) % order.length] || lb.close;
        next.focus({ preventScroll: true });
      }
    });
    for (const c of cells) scope.listen(c.btn, "click", () => {
      if (lb || c.li.classList.contains("out")) return;
      let list = matching(), i = list.indexOf(c);
      if (i < 0) {
        applyFilter(ALL, { instant: true, say: false });
        list = matching();
        i = list.indexOf(c);
      }
      openAt(i);
    });
    let lastW = -1, lastVh = -1, deferred = false;
    function relayout(force = false) {
      const y = window.scrollY, w = widthNow(), vh = window.innerHeight;
      if (!force && w === lastW && vh === lastVh) return;
      if (state === "run" && w === lastW && vh === lastVh) {
        deferred = true;
        return;
      }
      lastW = w;
      lastVh = vh;
      deferred = false;
      if (state === "run") finishAll();
      finishFilter();
      layout();
      if (lb && !lb.closing) {
        finishLb();
        placeBig(false);
      }
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    }
    labelCells();
    relayout(true);
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), driftAt = 0, polling = false;
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (lb && Math.abs(y - lb.y) > 4) closeLb({ instant: true, focus: false });
      if (state === "frozen") {
        if (Math.abs(y - frozenY) > 4) finishAll();
        return;
      }
      check(jump);
    }, { passive: true });
    function poll() {
      polling = false;
      if (state === "done") return;
      const now = performance.now(), y = window.scrollY;
      if (state === "frozen") {
        if (Math.abs(y - frozenY) > 4 && now - lastEventAt > 200) finishAll();
      } else {
        const off = Math.abs(y - eventY) > 0.5;
        if (!off) driftAt = 0;
        else if (!driftAt) driftAt = now;
        if (off && now - driftAt >= 200 && now - lastEventAt > 200) {
          prevY = eventY = y;
          lastEventAt = now;
          driftAt = 0;
          settle();
        } else if (state === "run" && now - lastFrame > STALL) finishAll();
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
        const r = grid.getBoundingClientRect();
        if (r.bottom <= 0) done();
        else if (r.top < window.innerHeight) play();
      }
    });
    fontsReady.then(() => {
      if (scope.alive && ready) relayout(true);
    });
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, html.scrollHeight - window.innerHeight);
    function posFor(key) {
      const vh = window.innerHeight, top = docTop(chapter), bottom = top + chapter.offsetHeight;
      let y;
      if (key === "head") y = top;
      else if (key === "foot") y = Math.max(top, docTop(footBlock) + footBlock.offsetHeight - vh + Math.min(0.16 * vh, 140));
      else if (key === "filter" || key === "filtered") y = Math.max(top, docTop(filterBlock) - 0.18 * vh);
      else y = Math.max(top, docTop(grid) - 0.12 * vh);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
      return clamp(y, 0, maxScroll());
    }
    function reset(keepFilter = false) {
      if (lb) closeLb({ instant: true, focus: false });
      clearHover();
      if (!keepFilter && current !== ALL) applyFilter(ALL, { instant: true, say: false });
    }
    function locate(idv) {
      const key = String(idv);
      const act = PREVIEW_POINTS[key] ? PREVIEW_POINTS[key][0] : key;
      if (!SPANS.some((s) => s[0] === act) && act !== "lightbox") return null;
      reset(key === "filtered");
      if (key === "opening" && !still && !lite && cells.length) freeze();
      else settle();
      if (key === "filtered" && fbuttons.length > 1) applyFilter(fbuttons[1].name, { instant: true, say: false });
      if (key === "cell-hover" && cells.length) matching()[0]?.li.classList.add("hov");
      const y = posFor(act === "lightbox" ? "grid" : key);
      prevY = eventY = frozenY = y;
      lastEventAt = performance.now();
      if (act === "lightbox" && cells.length) openAt(0, { instant: true, focus: false, say: false, y });
      return y;
    }
    function reveal(path) {
      const p = String(path ?? "");
      const m = /^items\.(\d+)(\.|$)/.exec(p);
      const c = m ? cells.find((item) => item.k === Number(m[1])) : null;
      if (c && /^items\.\d+\.link(\.|$)/.test(p)) {
        reset();
        settle();
        const y2 = posFor("grid");
        window.scrollTo({ top: y2, behavior: "instant" });
        prevY = eventY = frozenY = window.scrollY;
        lastEventAt = performance.now();
        openAt(cells.indexOf(c), { instant: true, focus: false, say: false, y: window.scrollY });
        return;
      }
      reset();
      settle();
      const vh = window.innerHeight;
      let y = null;
      if (c) {
        c.li.classList.add("hov");
        y = clamp(docTop(c.li) + c.li.offsetHeight / 2 - vh / 2, 0, maxScroll());
      } else if (/^(cta|footnote)(\.|$)/.test(p)) y = posFor("foot");
      else if (/^(eyebrow|heading|intro)$/.test(p)) y = posFor("head");
      else if (/^filter/.test(p)) y = posFor("filter");
      if (y === null) y = posFor("grid");
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = frozenY = window.scrollY;
      lastEventAt = performance.now();
    }
    return { reveal, refresh() {
      relayout(true);
    }, locate };
  }
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);

  // components/mat-zoom-lightbox-gallery/src/index.js
  var defaults = {
    "eyebrow": "Gallery",
    "heading": "A look around the inn",
    "intro": "Twelve rooms, one dining room and a walled garden that runs down to the marsh. Tap any photo to see it larger.",
    "filterLabel": "Filter",
    "filterAll": "All",
    "items": [
      {
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        },
        "caption": "Room 4, with the morning light",
        "tag": "Rooms",
        "link": {
          "text": "See the rooms",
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
        "caption": "Crab on toast, the lunch favourite",
        "tag": "Food",
        "link": {
          "text": "View the menu",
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
        "caption": "The walled garden in June",
        "tag": "Garden",
        "link": {
          "text": "",
          "link": ""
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
        "caption": "Window seat in the attic suite",
        "tag": "Rooms",
        "link": {
          "text": "",
          "link": ""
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
        "caption": "Breakfast is served until eleven",
        "tag": "Food",
        "link": {
          "text": "",
          "link": ""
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
        "caption": "The path down to the marsh",
        "tag": "Garden",
        "link": {
          "text": "",
          "link": ""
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
        "caption": "Linen, oak and a very deep bath",
        "tag": "Rooms",
        "link": {
          "text": "",
          "link": ""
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
        "caption": "The bar after dark",
        "tag": "Food",
        "link": {
          "text": "",
          "link": ""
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
        "caption": "Fig tree by the kitchen door",
        "tag": "Garden",
        "link": {
          "text": "",
          "link": ""
        }
      }
    ],
    "footnote": "More photos on our Instagram.",
    "cta": {
      "text": "Book a stay",
      "link": "#"
    },
    "style": {
      "paper": "#f4ecdf",
      "ink": "#1f2b57",
      "muted": "#4b5373",
      "line": "#d6cab4",
      "accent": "#d3492f",
      "accentInk": "#b23a22",
      "mat": "#e6d9c2",
      "matHover": "#dacfbc",
      "veil": "#f4ecdf",
      "ph0": "#c9d6ee",
      "ph1": "#f0c3ad",
      "ph2": "#c7d4bf",
      "ph3": "#f1dc9f",
      "phA": "#2a3a78",
      "phB": "#d3492f",
      "base": "#f7f4ee",
      "text": "#1a1c21",
      "subtle": "#5d616b",
      "rule": "#dcd8d0",
      "highlight": "#b4532a",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 4,
      "cell": "square",
      "fit": "mat",
      "filter": true,
      "captions": true,
      "showCounts": true
    },
    "counts": {
      "other": "{n} photos",
      "one": "{n} photo"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    },
    "a11y": {
      "open": "Open photo {n} of {total}",
      "photo": "Photo {n} of {total}",
      "prev": "Previous photo",
      "next": "Next photo",
      "close": "Close"
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-mat-zoom-lightbox-gallery",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 28 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "intro", "maxLength": 180 }, { "path": "filterLabel", "maxLength": 16 }, { "path": "filterAll", "maxLength": 16, "required": true }, { "path": "items.0.caption", "maxLength": 80 }, { "path": "items.0.tag", "maxLength": 20 }, { "path": "items.0.link.text", "maxLength": 24 }, { "path": "items.1.caption", "maxLength": 80 }, { "path": "items.1.tag", "maxLength": 20 }, { "path": "items.1.link.text", "maxLength": 24 }, { "path": "items.2.caption", "maxLength": 80 }, { "path": "items.2.tag", "maxLength": 20 }, { "path": "items.2.link.text", "maxLength": 24 }, { "path": "items.3.caption", "maxLength": 80 }, { "path": "items.3.tag", "maxLength": 20 }, { "path": "items.3.link.text", "maxLength": 24 }, { "path": "items.4.caption", "maxLength": 80 }, { "path": "items.4.tag", "maxLength": 20 }, { "path": "items.4.link.text", "maxLength": 24 }, { "path": "items.5.caption", "maxLength": 80 }, { "path": "items.5.tag", "maxLength": 20 }, { "path": "items.5.link.text", "maxLength": 24 }, { "path": "items.6.caption", "maxLength": 80 }, { "path": "items.6.tag", "maxLength": 20 }, { "path": "items.6.link.text", "maxLength": 24 }, { "path": "items.7.caption", "maxLength": 80 }, { "path": "items.7.tag", "maxLength": 20 }, { "path": "items.7.link.text", "maxLength": 24 }, { "path": "items.8.caption", "maxLength": 80 }, { "path": "items.8.tag", "maxLength": 20 }, { "path": "items.8.link.text", "maxLength": 24 }, { "path": "counts.other", "maxLength": 24 }, { "path": "counts.one", "maxLength": 24 }, { "path": "footnote", "maxLength": 110 }, { "path": "cta.text", "maxLength": 26 }, { "path": "a11y.open", "maxLength": 48 }, { "path": "a11y.photo", "maxLength": 48 }, { "path": "a11y.prev", "maxLength": 32 }, { "path": "a11y.next", "maxLength": 32 }, { "path": "a11y.close", "maxLength": 24 }],
    links: [{ "path": "items.0.link.link", "maxLength": 600 }, { "path": "items.1.link.link", "maxLength": 600 }, { "path": "items.2.link.link", "maxLength": 600 }, { "path": "items.3.link.link", "maxLength": 600 }, { "path": "items.4.link.link", "maxLength": 600 }, { "path": "items.5.link.link", "maxLength": 600 }, { "path": "items.6.link.link", "maxLength": 600 }, { "path": "items.7.link.link", "maxLength": 600 }, { "path": "items.8.link.link", "maxLength": 600 }, { "path": "cta.link", "maxLength": 600 }],
    slots: [{ "path": "items.0.image", "width": 1600, "height": 1200, "fit": "cover", "resize": true }, { "path": "items.1.image", "width": 1600, "height": 1200, "fit": "cover", "resize": true }, { "path": "items.2.image", "width": 1600, "height": 1200, "fit": "cover", "resize": true }, { "path": "items.3.image", "width": 1600, "height": 1200, "fit": "cover", "resize": true }, { "path": "items.4.image", "width": 1600, "height": 1200, "fit": "cover", "resize": true }, { "path": "items.5.image", "width": 1600, "height": 1200, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
