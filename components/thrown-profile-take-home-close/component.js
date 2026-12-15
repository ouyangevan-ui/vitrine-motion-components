/*! thrown-profile-take-home-close · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var ThrownProfileTakeHomeClose = (() => {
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

  // components/thrown-profile-take-home-close/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/thrown-profile-take-home-close/src/runtime/scope.js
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

  // components/thrown-profile-take-home-close/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/thrown-profile-take-home-close/src/runtime/media.js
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

  // components/thrown-profile-take-home-close/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/thrown-profile-take-home-close/src/runtime/form.js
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

  // components/thrown-profile-take-home-close/src/runtime/element.js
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

  // components/thrown-profile-take-home-close/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/thrown-profile-take-home-close/src/effect.js
  var NARROW = 720;
  var MAX = { pictures: 2, pages: 6, social: 4, legal: 3 };
  var SPANS = [["statement", 0.18, 0.72], ["offer", 0.72, 1.16], ["footer", 1.16, 1.64]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { settled: ["statement", 0.5], pulled: ["statement", 0.5], pictures: ["offer", 0.5] };
  var DEF = {
    ground: "#f4f1ea",
    foot: "#e6ddcd",
    glaze: "#e9eee7",
    text: "#1f1e1b",
    muted: "#625d55",
    line: "#d8d1c4",
    line2: "#9c958a",
    accent: "#3e6a5d",
    onAccent: "#f4f1ea",
    base: "#f4f1ea",
    surface: "#e6ddcd",
    highlight: "#3e6a5d"
  };
  var VESSELS = {
    vase: { R: 105, h: 1, r: [0.3, 0.27, 0.23, 0.205, 0.2, 0.225, 0.3, 0.42, 0.55, 0.665, 0.76, 0.835, 0.89, 0.925, 0.94, 0.935, 0.91, 0.865, 0.8, 0.725, 0.645, 0.57, 0.505, 0.47] },
    bowl: { R: 118, h: 0.46, r: [1, 0.995, 0.985, 0.97, 0.95, 0.925, 0.895, 0.86, 0.82, 0.775, 0.725, 0.67, 0.61, 0.545, 0.475, 0.405, 0.345, 0.3, 0.275, 0.32, 0.335, 0.335, 0.335, 0.33] },
    cup: { R: 92, h: 0.6, r: [0.66, 0.64, 0.62, 0.605, 0.595, 0.588, 0.584, 0.581, 0.579, 0.578, 0.577, 0.576, 0.576, 0.576, 0.576, 0.576, 0.576, 0.576, 0.575, 0.573, 0.569, 0.561, 0.546, 0.52] }
  };
  var N = 24;
  var VB_W = 300;
  var VB_H = 345;
  var CX = 150;
  var BASE_Y = 316;
  var WHEEL_RX = 120;
  var WHEEL_RY = 18;
  var WHEEL_LEN = 495;
  var ts = Array.from({ length: N }, (_, i) => i / (N - 1));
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
    for (let i = 0; i < 16; i++) {
      const mid = (lo + hi) / 2;
      if (contrast(mixRgb(end, colour, mid), bg) >= min) hi = mid;
      else lo = mid;
    }
    return mixRgb(end, colour, hi);
  };
  var within = (c, bg, lo, hi) => {
    const k = contrast(c, bg);
    return k >= lo && k <= hi;
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const def = (key) => rgbOf(DEF[key]);
    const theme = palette === "theme";
    const pickOr = (key, bg, min) => {
      if (contrast(get(key), bg) >= min) return get(key);
      if (contrast(def(key), bg) >= min) return def(key);
      return lift(best(bg, [get(key), def(key)]), bg, min);
    };
    let gr, ft, tx, txF, mu, muF, ln, lnF, l2, gl, acRaw, onA;
    if (!theme) {
      gr = get("ground");
      tx = pickOr("text", gr, 7);
      ft = get("foot");
      if (contrast(gr, ft) < 1.06) ft = mixRgb(tx, gr, 0.07);
      txF = pickOr("text", ft, 7);
      mu = pickOr("muted", gr, 4.5);
      muF = pickOr("muted", ft, 4.5);
      ln = within(get("line"), gr, 1.1, 3.2) ? get("line") : mixRgb(tx, gr, 0.16);
      lnF = within(get("line"), ft, 1.1, 3.2) ? get("line") : mixRgb(txF, ft, 0.18);
      l2 = within(get("line2"), gr, 1.4, 5.5) ? get("line2") : mixRgb(tx, gr, 0.4);
      gl = contrast(get("glaze"), gr) <= 1.5 ? get("glaze") : contrast(def("glaze"), gr) <= 1.5 ? def("glaze") : mixRgb(tx, gr, 0.05);
      acRaw = get("accent");
      onA = get("onAccent");
    } else {
      gr = get("base");
      tx = lift(get("text"), gr, 7);
      ft = get("surface");
      if (contrast(gr, ft) < 1.04) ft = mixRgb(tx, gr, 0.06);
      txF = lift(get("text"), ft, 7);
      mu = lift(mixRgb(tx, gr, 0.62), gr, 4.5);
      muF = lift(mixRgb(txF, ft, 0.62), ft, 4.5);
      ln = mixRgb(tx, gr, 0.16);
      lnF = mixRgb(txF, ft, 0.18);
      l2 = mixRgb(tx, gr, 0.4);
      gl = mixRgb(tx, gr, 0.04);
      acRaw = get("highlight");
      onA = gr;
    }
    let ac = lift(acRaw, gr, 4.5), acF = lift(acRaw, ft, 4.5);
    const acT = contrast(ac, gr) >= 4.5 ? ac : tx, acTF = contrast(acF, ft) >= 4.5 ? acF : txF;
    if (contrast(ac, gr) < 3) ac = tx;
    if (contrast(acF, ft) < 3) acF = txF;
    const bt = tx, bx = contrast(gr, bt) >= 4.5 ? gr : lift(best(bt, [gr, WHITE, BLACK]), bt, 4.5);
    const hv = contrast(onA, ac) >= 4.5 ? onA : lift(best(ac, [onA, gr, tx]), ac, 4.5);
    const out = { gr, ft, tx, txF, mu, muF, ln, lnF, l2, gl, ac, acF, acT, acTF, bt, bx, hv };
    const plan = { light: luminance(gr) > 0.35 };
    for (const [key, value] of Object.entries(out)) plan[key] = hexOf(value);
    return plan;
  }
  var PLAN_KEYS = ["gr", "ft", "tx", "txF", "mu", "muF", "ln", "lnF", "l2", "gl", "ac", "acF", "acT", "acTF", "bt", "bx", "hv"];
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var OUT = "cubic-bezier(.22,1,.36,1)";
  var css = `
.chapter{position:relative;display:block;inline-size:100%;box-sizing:border-box;isolation:isolate;overflow:clip;background-color:var(--k-gr);color:var(--k-tx);
  border:0 solid var(--ground);border-right-color:var(--foot);border-bottom-color:var(--accent);border-left-color:var(--text);
  outline:0 solid var(--muted);caret-color:var(--line);text-decoration-color:var(--line2)}
.chapter *,.chapter *::before,.chapter *::after{box-sizing:border-box}
.in{position:relative;max-inline-size:calc(1320px + 2 * var(--k-m,72px));margin-inline:auto;padding-inline:var(--k-m,72px)}
.top{padding-top:var(--k-pt,160px)}
.nofoot .top{padding-bottom:var(--k-fg,140px)}
.main{position:relative;border:0 solid var(--glaze);border-right-color:var(--base);border-bottom-color:var(--surface);border-left-color:var(--highlight);
  outline:0 solid var(--on-accent);min-block-size:var(--k-mh,0px)}
.stmt{position:static}
.eye{margin:0 0 24px;max-inline-size:100%;font:500 13px/1.4 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.mirror .eye{text-align:right}
.head{margin:0;font:400 var(--k-hf,88px)/1.02 ${DISPLAY};letter-spacing:0;color:var(--k-tx)}
.caps .head{text-transform:uppercase}
.p1,.p2{display:block;max-inline-size:100%}
.p1{inline-size:var(--k-w1,62%);text-align:left}
.p2{inline-size:var(--k-w2,64%);margin:.25em 0 0 auto;text-align:right}
.mirror .p1{margin-left:auto;text-align:right}
.mirror .p2{margin-left:0;text-align:left}
.ln{display:block;overflow:hidden;padding:.1em 0;margin:-.1em 0}
.p2 .ln{display:flex;justify-content:flex-end;align-items:flex-start}
.mirror .p2 .ln{justify-content:flex-start}
.li{display:inline-block;max-inline-size:100%;overflow-wrap:anywhere}
.p2 .li{min-inline-size:0}
.msr .w{display:inline}
.msr .spc{display:inline-block;inline-size:1.25em}
.dash{flex:none;display:block;inline-size:.9em;block-size:var(--k-dh,5px);margin:var(--k-dt,.45em) .35em 0 0;background-color:var(--k-tx);transform-origin:100% 50%}
.mirror .dash{margin:var(--k-dt,.45em) 0 0 .35em;transform-origin:0 50%}
.pend-stmt .li{transform:translateY(110%)}
.pend-stmt .dash{transform:scaleX(0)}
.pend-stmt .eye,.pend-off .rise,.pend-ft .rise-f{transform:translateY(100%);clip-path:inset(0 0 100% 0)}
.pend-off .ctas>*{transform:translateY(12px);clip-path:inset(0 0 100% 0)}
.pend-off .otext .li{transform:translateY(110%)}
.pend-off .sep{transform:scaleX(0)}
.pend-ft .bl{transform:scaleX(0)}
.ves{position:absolute;left:var(--k-vx,0px);top:var(--k-vy,0px);inline-size:var(--k-vw,380px);block-size:var(--k-vh,437px);touch-action:pan-x;color:var(--glaze);
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.ves svg{display:block;inline-size:100%;block-size:100%;overflow:visible;color:var(--line2)}
.ves .wh{fill:none;stroke:var(--k-l2);stroke-width:var(--k-s1,1);transform-box:fill-box;transform-origin:50% 50%}
.ves .wd{fill:none;stroke:var(--k-ac);stroke-width:var(--k-s1,1);stroke-dasharray:2 9;transform-box:fill-box;transform-origin:50% 50%}
.ves .gf{fill:var(--k-gl);stroke:none}
.ves .gl{stroke:var(--k-ln);stroke-width:var(--k-s1,1);fill:none}
.ves .ol,.ves .lip{fill:none;stroke:var(--k-tx);stroke-width:var(--k-s15,1.5);stroke-linejoin:round;stroke-linecap:butt;stroke-dasharray:1 0}
.pend-stmt .ves .ol,.pend-stmt .ves .lip{stroke-dasharray:1 1;stroke-dashoffset:1}
.pend-stmt .ves .gg{clip-path:inset(100% 0 0 0)}
.pend-stmt .ves .wh,.pend-stmt .ves .wd{transform:scaleX(0)}
.offer{position:relative;margin-top:var(--k-og,80px);margin-left:var(--k-ox,0px);inline-size:var(--k-ow,520px);max-inline-size:100%}
.otext{margin:0;font:400 17px/1.6 ${BODY};color:var(--k-tx)}
.otext .ln{padding:0;margin:0}
.rows{margin-top:24px}
.otext:first-child + .rows,.rows:first-child{margin-top:0}
.row{display:grid;grid-template-columns:128px minmax(0,1fr);gap:16px;align-items:baseline;padding:12px 0}
.rl{font:500 12px/1.4 ${BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-acT);overflow-wrap:anywhere}
.rt{font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.sep{display:block;block-size:1px;background-color:var(--k-ln);transform-origin:0 50%}
.ctas{display:flex;align-items:center;flex-wrap:wrap;gap:16px 24px;margin-top:28px}
.offer>.ctas:first-child{margin-top:0}
.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;min-block-size:50px;max-inline-size:100%;padding:12px 26px;border-radius:var(--k-r,0px);
  background-color:var(--k-bt);color:var(--k-bx);font:500 14px/1.25 ${BODY};letter-spacing:.14em;text-transform:uppercase;text-decoration:none;text-align:center;
  overflow:hidden;isolation:isolate;transition:color .36s linear;overflow-wrap:anywhere}
.btn .fill{position:absolute;inset:0;z-index:-1;background-color:var(--k-ac);transform:scaleX(0);transform-origin:0 50%;transition:transform .36s ${OUT}}
a.btn:hover,a.btn:focus-visible{color:var(--k-hv)}
a.btn:hover .fill,a.btn:focus-visible .fill{transform:none}
.tl{display:inline-flex;align-items:center;min-block-size:44px;max-inline-size:100%;font:500 15px/1.3 ${BODY};color:var(--k-tx);text-decoration:none;overflow-wrap:anywhere}
.u{background-image:linear-gradient(var(--k-tx),var(--k-tx));background-repeat:no-repeat;background-position:0 100%;background-size:100% 1px;padding-bottom:3px}
a.tl:hover .u{animation:tphc-redraw .4s linear}
@keyframes tphc-redraw{0%{background-position:100% 100%;background-size:100% 1px}50%{background-position:100% 100%;background-size:0 1px}
  50.01%{background-position:0 100%;background-size:0 1px}100%{background-position:0 100%;background-size:100% 1px}}
.pics{display:flex;gap:16px;margin-top:32px}
.offer>.pics:first-child{margin-top:0}
.pic{margin:0;inline-size:200px;min-inline-size:0}
.pic .slot{inline-size:100%;aspect-ratio:4 / 3;border:1px solid var(--k-ln);border-radius:var(--k-r,0px);background-color:var(--k-gl)}
.pic .slot img,.pic .slot video{object-fit:cover}
.pic figcaption{margin-top:8px;font:400 13px/1.4 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.foot{position:relative;background-color:var(--k-ft);color:var(--k-txF);margin-top:var(--k-fg,140px);padding:var(--k-fp,104px) 0 28px}
.cols{display:grid;grid-template-columns:var(--k-fcols,1fr 1.2fr 1fr 1.3fr);gap:32px;align-items:start}
.col{min-inline-size:0;display:flex;flex-direction:column;align-items:flex-start}
.mirror .col{align-items:flex-end;text-align:right}
.ct{margin:0 0 14px;font:500 12px/1.4 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-muF);overflow-wrap:anywhere}
.fl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;align-items:inherit;gap:6px;max-inline-size:100%}
.fl li{max-inline-size:100%}
.pg a,.pg .lx{display:inline-flex;align-items:center;gap:10px;max-inline-size:100%;padding-block:2px;font:400 22px/1.25 ${DISPLAY};color:var(--k-txF);text-decoration:none;transition:color .2s linear;overflow-wrap:anywhere}
.sp{flex:none;inline-size:10px;block-size:10px;overflow:visible;fill:none;stroke:var(--k-acF);stroke-width:1;transition:transform .4s ${OUT}}
.pg a:hover{color:var(--k-acTF)}
.pg a:hover .sp{transform:rotate(180deg)}
.em,.ems{display:inline-block;max-inline-size:100%;padding-block:2px;font:400 22px/1.3 ${DISPLAY};color:var(--k-txF);text-decoration:none;overflow-wrap:anywhere}
.so a,.so .lx{display:inline-block;max-inline-size:100%;padding-block:2px;font:400 16px/1.5 ${BODY};color:var(--k-txF);text-decoration:none;overflow-wrap:anywhere}
.u2{background-image:linear-gradient(var(--k-acF),var(--k-acF));background-repeat:no-repeat;background-position:0 100%;background-size:0 1px;padding-bottom:2px;transition:background-size .22s ease-out}
a:hover .u2{background-size:100% 1px}
.addr{margin:0;max-inline-size:100%;font:400 16px/1.5 ${BODY};color:var(--k-txF);white-space:pre-line;overflow-wrap:anywhere}
.map{display:inline-block;max-inline-size:100%;margin-top:8px;padding-block:2px;font:500 14px/1.4 ${BODY};color:var(--k-acTF);text-decoration:none;overflow-wrap:anywhere}
.col>.map:first-of-type{margin-top:0}
.addr + .map{margin-top:8px}
.hrs{margin:14px 0 0;max-inline-size:100%;font:400 14px/1.5 ${BODY};color:var(--k-muF);overflow-wrap:anywhere}
.col>.hrs:nth-child(2){margin-top:0}
.base{margin-top:var(--k-bg,96px)}
.cols:empty + .base,.base:first-child{margin-top:0}
.bl{display:block;block-size:1px;background-color:var(--k-lnF);transform-origin:0 50%}
.cells{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:baseline;gap:16px 24px;padding-top:18px}
.cells.two{display:flex;justify-content:space-between;flex-wrap:wrap}
.cells.one{display:flex}
.cp,.co{margin:0;font:400 13px/1.5 ${BODY};color:var(--k-muF);overflow-wrap:anywhere}
.co{text-align:center;font-variant-numeric:tabular-nums}
.lg{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px 24px;list-style:none;margin:0;padding:0;justify-self:end}
.lg a,.lg .lx{display:inline-block;padding-block:2px;font:400 13px/1.5 ${BODY};color:var(--k-txF);text-decoration:none;overflow-wrap:anywhere}
.cells.one .lg,.cells.two .lg{justify-content:flex-end}
.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
.chapter a:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.chapter .foot a:focus-visible{outline-color:var(--k-acF)}
.still .btn,.still .btn .fill,.still .sp,.still .pg a,.still .u2{transition:none}
.still a.tl:hover .u{animation:none}
.still .pg a:hover .sp{transform:none}
.narrow .p1,.narrow .p2{inline-size:100%;margin-left:0;text-align:left}
.narrow .p2 .ln{justify-content:flex-start}
.narrow .ves{position:relative;left:auto;top:auto;margin:var(--k-vg,40px) auto 0}
.narrow .offer{margin-left:0;inline-size:100%}
.narrow .row{grid-template-columns:minmax(0,1fr);gap:4px}
.narrow .ctas{flex-direction:column;align-items:stretch;gap:8px}
.narrow .btn{inline-size:100%}
.narrow .tl{justify-content:center;align-self:center}
.narrow .pic{flex:1 1 0}
.narrow .pics.one .pic{flex:0 1 200px}
.narrow .cols{grid-template-columns:minmax(0,1fr)}
.narrow .col{align-items:flex-start;text-align:left}
.narrow .pg a,.narrow .pg .lx,.narrow .so a,.narrow .so .lx,.narrow .em,.narrow .ems,.narrow .map,.narrow .lg a,.narrow .lg .lx{padding-block:6px}
.narrow .fl{gap:0}
.narrow .cells,.narrow .cells.two,.narrow .cells.one{display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.narrow .co{text-align:left}
.narrow .lg{justify-content:flex-start;justify-self:start}
`;
  var SPIRAL = (() => {
    const pts = [];
    for (let i = 0; i <= 36; i++) {
      const a = i / 36 * 3 * Math.PI, r = 0.6 + 4.2 * i / 36;
      pts.push(`${(5 + r * Math.cos(a)).toFixed(2)} ${(5 + r * Math.sin(a)).toFixed(2)}`);
    }
    return `<svg class="sp" viewBox="0 0 10 10" aria-hidden="true"><path d="M${pts.join("L")}"/></svg>`;
  })();
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var filled = (value) => String(value ?? "").trim().length > 0;
  var ARROWS = /[←-⇿➔-➿⟰-⟿⤀-⥿⬀-⯿︎️]/g;
  var spokenText = (value) => String(value ?? "").replace(ARROWS, " ").replace(/\s+/g, " ").replace(/^[\s\p{Pd}\p{Po}«»‹›]+|[\s\p{Pd}\p{Po}«»‹›]+$/gu, "");
  var played = /* @__PURE__ */ new WeakMap();
  var BEZ = (x1, y1, x2, y2) => (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const cx = 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3 - x;
      const d = 3 * x1 * (1 - t) ** 2 + 6 * (x2 - x1) * t * (1 - t) + 3 * (1 - x2) * t * t;
      if (Math.abs(cx) < 1e-5 || !d) break;
      t = clamp(t - cx / d, 0, 1);
    }
    return 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  };
  var BREATH_EASE = BEZ(0.45, 0, 0.55, 1);
  var f2 = (v) => Math.round(v * 100) / 100;
  function catmull(points) {
    let d = "";
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)], p1 = points[i], p2 = points[i + 1], p3 = points[Math.min(points.length - 1, i + 2)];
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += `C${f2(c1x)} ${f2(c1y)} ${f2(c2x)} ${f2(c2y)} ${f2(p2[0])} ${f2(p2[1])}`;
    }
    return d;
  }
  function setup(ctx) {
    const { host, root, config, scope, make, text, href } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 0, 0, 40);
    const caps = motion.caps !== false;
    const pull = clamp(Number.isFinite(Number(motion.pull)) ? Number(motion.pull) : 1, 0, 1.5);
    const wheelOn = motion.wheel !== false && !lite;
    const shape = VESSELS[motion.vessel] || VESSELS.vase;
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < NARROW;
    const narrow = narrowNow();
    const mirror = motion.mirror === true && !narrow;
    const hoverable = typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["caps", caps], ["mirror", mirror]]) chapter.classList.toggle(cls, on);
    for (const key of PLAN_KEYS) chapter.style.setProperty(`--k-${key}`, plan[key]);
    chapter.style.setProperty("--k-r", `${radius}px`);
    root.append(chapter);
    const topIn = make("div", "in top");
    const main = make("div", "main");
    const stmt = make("div", "stmt");
    stmt.dataset.actBlock = "statement";
    let eye = null;
    if (filled(config.eyebrow)) {
      eye = text("p", "eye", "eyebrow");
      stmt.append(eye);
    }
    const head = make("h2", "head");
    const firstText = String(config.heading?.first ?? "").trim(), secondText = String(config.heading?.second ?? "").trim();
    head.setAttribute("aria-label", [firstText, secondText].filter(Boolean).join(" "));
    const p1 = make("span", "p1");
    p1.dataset.field = "heading.first";
    p1.setAttribute("aria-hidden", "true");
    head.append(p1);
    let p2 = null;
    if (secondText) {
      p2 = make("span", "p2");
      p2.dataset.field = "heading.second";
      p2.setAttribute("aria-hidden", "true");
      head.append(p2);
    }
    stmt.append(head);
    const uid = `tphc${Math.random().toString(36).slice(2, 8)}`;
    const ves = make("div", "ves");
    ves.setAttribute("aria-hidden", "true");
    ves.innerHTML = `<svg viewBox="0 0 ${VB_W} ${VB_H}" focusable="false"><defs><clipPath id="${uid}"><path class="cp"/></clipPath></defs><ellipse class="wh" cx="${CX}" cy="${BASE_Y}" rx="${WHEEL_RX}" ry="${WHEEL_RY}"/><ellipse class="wd" cx="${CX}" cy="${BASE_Y}" rx="${WHEEL_RX}" ry="${WHEEL_RY}"/><g class="gg"><path class="gf"/><line class="gl" x1="0" x2="${VB_W}" clip-path="url(#${uid})"/></g><path class="ol" pathLength="1"/><path class="lip" pathLength="1"/></svg>`;
    stmt.append(ves);
    main.append(stmt);
    const svgEl = ves.querySelector("svg");
    const nodes = { cp: ves.querySelector(".cp"), gf: ves.querySelector(".gf"), gl: ves.querySelector(".gl"), ol: ves.querySelector(".ol"), lip: ves.querySelector(".lip"), gg: ves.querySelector(".gg"), wh: ves.querySelector(".wh"), wd: ves.querySelector(".wd") };
    const offer = make("div", "offer");
    offer.dataset.actBlock = "offer";
    let otext = null;
    const offerText = String(config.offer?.text ?? "");
    if (filled(offerText)) {
      otext = make("p", "otext");
      otext.dataset.field = "offer.text";
      offer.append(otext);
    }
    const rowEls = [];
    let sep = null;
    const rowsBox = make("div", "rows");
    for (const key of ["ready", "custom"]) {
      const item = config[key] || {};
      if (!filled(item.label) && !filled(item.text)) continue;
      if (rowEls.length) {
        sep = make("span", "sep");
        sep.setAttribute("aria-hidden", "true");
        rowsBox.append(sep);
      }
      const row = make("p", "row rise");
      row.style.margin = "0";
      row.append(filled(item.label) ? text("span", "rl", `${key}.label`) : make("span", "rl"));
      if (filled(item.text)) row.append(text("span", "rt", `${key}.text`));
      rowsBox.append(row);
      rowEls.push(row);
    }
    if (rowEls.length) offer.append(rowsBox);
    const ctaEls = [];
    if (filled(config.cta?.text) || filled(config.cta2?.text)) {
      const ctas = make("div", "ctas");
      if (filled(config.cta?.text)) {
        const to = href("cta.link"), btn = make(to ? "a" : "span", "btn");
        if (to) btn.href = to;
        const fill = make("span", "fill");
        fill.setAttribute("aria-hidden", "true");
        btn.append(fill, text("span", "bl0", "cta.text"));
        ctas.append(btn);
        ctaEls.push(btn);
      }
      if (filled(config.cta2?.text)) {
        const to = href("cta2.link"), tl = make(to ? "a" : "span", "tl");
        if (to) tl.href = to;
        tl.append(text("span", "u", "cta2.text"));
        ctas.append(tl);
        ctaEls.push(tl);
      }
      offer.append(ctas);
    }
    const picList = (Array.isArray(config.pictures) ? config.pictures : []).slice(0, MAX.pictures).map((item, k) => ({ item, k })).filter(({ item }) => ["image", "video"].includes(item?.media?.type) && filled(item?.media?.src) || item?.media?.file);
    let pics = null;
    const picEls = [];
    const buildPics = (list, preview) => {
      const box = make("div", `pics rise${list.length === 1 ? " one" : ""}`);
      for (const { item, k } of list) {
        const fig = make("figure", "pic");
        let slotBox;
        if (preview) {
          slotBox = make("div", "slot");
          const img = make("img");
          img.alt = String(item.alt ?? "");
          img.src = new URL(item.media.src, __vtScriptUrl).href;
          img.decoding = "async";
          img.style.objectFit = "cover";
          slotBox.append(img);
        } else {
          slotBox = ctx.slot(`pictures.${k}.media`);
          const node = slotBox.querySelector("img,video");
          const alt = String(item.alt ?? "").trim();
          if (node?.localName === "img") node.alt = alt;
          else if (node && alt) node.setAttribute("aria-label", alt);
        }
        fig.append(slotBox);
        if (filled(item.caption)) {
          const cap = make("figcaption", "", String(item.caption));
          if (!preview) cap.dataset.field = `pictures.${k}.caption`;
          fig.append(cap);
        }
        if (!preview && filled(item.alt)) {
          const keep = text("span", "stash", `pictures.${k}.alt`);
          keep.setAttribute("aria-hidden", "true");
          fig.append(keep);
        }
        box.append(fig);
      }
      return box;
    };
    if (picList.length) {
      pics = buildPics(picList, false);
      offer.append(pics);
      picEls.push(pics);
    }
    const hasOffer = offer.childElementCount > 0;
    if (hasOffer) main.append(offer);
    topIn.append(main);
    chapter.append(topIn);
    const footRises = [];
    const linkTo = (path, cls) => {
      const to = href(path);
      const el = make(to ? "a" : "span", to ? cls : `${cls} lx`.trim());
      if (to) el.href = to;
      return el;
    };
    const listOf = (group, maxN) => (Array.isArray(config[group]) ? config[group] : []).slice(0, maxN).map((item, k) => ({ item, k })).filter(({ item }) => filled(item?.text));
    const cols = [];
    const colTitle = (path) => filled(readAt(config, path)) ? text("p", "ct rise-f", path) : null;
    {
      const items = listOf("pages", MAX.pages);
      if (items.length) {
        const col = make("div", "col c-pages"), rises = [];
        const t = colTitle("nav.title");
        if (t) {
          col.append(t);
          rises.push(t);
        }
        const nav = make("nav");
        const navName = filled(config.nav?.title) ? String(config.nav.title).trim() : spokenText(config.a11y?.footerNav);
        if (navName) nav.setAttribute("aria-label", navName);
        const ul = make("ul", "fl pg");
        for (const { k } of items) {
          const li = make("li", "rise-f"), a = linkTo(`pages.${k}.link`, "");
          a.insertAdjacentHTML("afterbegin", SPIRAL);
          a.append(text("span", "", `pages.${k}.text`));
          li.append(a);
          ul.append(li);
          rises.push(li);
        }
        nav.append(ul);
        col.append(nav);
        if (filled(config.a11y?.footerNav)) {
          const keep = text("span", "stash", "a11y.footerNav");
          keep.setAttribute("aria-hidden", "true");
          col.append(keep);
        }
        cols.push({ col, fr: "1fr", rises });
      }
    }
    if (filled(config.email)) {
      const col = make("div", "col c-mail"), rises = [];
      const t = colTitle("mail.title");
      if (t) {
        col.append(t);
        rises.push(t);
      }
      const em = linkTo("emailLink", "em");
      if (em.localName === "span") em.className = "ems";
      em.classList.add("rise-f");
      em.append(text("span", "u2", "email"));
      col.append(em);
      rises.push(em);
      cols.push({ col, fr: "1.2fr", rises });
    }
    {
      const items = listOf("social", MAX.social);
      if (items.length) {
        const col = make("div", "col c-follow"), rises = [];
        const t = colTitle("follow.title");
        if (t) {
          col.append(t);
          rises.push(t);
        }
        const ul = make("ul", "fl so");
        for (const { k } of items) {
          const li = make("li", "rise-f"), a = linkTo(`social.${k}.link`, "");
          a.append(text("span", "u2", `social.${k}.text`));
          li.append(a);
          ul.append(li);
          rises.push(li);
        }
        col.append(ul);
        cols.push({ col, fr: "1fr", rises });
      }
    }
    {
      const hasAddr = filled(config.address), hasMap = filled(config.mapText), hasHrs = filled(config.hoursSummary);
      if (hasAddr || hasMap || hasHrs) {
        const col = make("div", "col c-studio"), rises = [];
        const t = colTitle("studio.title");
        if (t) {
          col.append(t);
          rises.push(t);
        }
        if (hasAddr) {
          const a = text("p", "addr rise-f", "address");
          col.append(a);
          rises.push(a);
        }
        if (hasMap) {
          const map = linkTo("mapLink", "map");
          map.classList.add("rise-f");
          if (map.localName === "a") {
            const words = spokenText(config.mapText);
            const first = String(config.address ?? "").split("\n")[0].trim();
            const suffix = spokenText(String(config.a11y?.mapSuffix ?? "").replace(/\{address\}/g, first));
            if (suffix) map.setAttribute("aria-label", words ? `${words}, ${suffix}` : suffix);
          }
          map.append(text("span", "u2", "mapText"));
          col.append(map);
          rises.push(map);
          if (filled(config.a11y?.mapSuffix)) {
            const keep = text("span", "stash", "a11y.mapSuffix");
            keep.setAttribute("aria-hidden", "true");
            col.append(keep);
          }
        }
        if (hasHrs) {
          const h = text("p", "hrs rise-f", "hoursSummary");
          col.append(h);
          rises.push(h);
        }
        cols.push({ col, fr: "1.3fr", rises });
      }
    }
    if (mirror) cols.reverse();
    const cellEls = [];
    if (filled(config.copyright)) cellEls.push(text("p", "cp rise-f", "copyright"));
    const hasCoords = filled(config.coords);
    if (hasCoords) cellEls.push(text("p", "co rise-f", "coords"));
    const legal = listOf("legal", MAX.legal);
    if (legal.length) {
      const ul = make("ul", "lg rise-f");
      for (const { k } of legal) {
        const li = make("li"), a = linkTo(`legal.${k}.link`, "");
        a.append(text("span", "u2", `legal.${k}.text`));
        li.append(a);
        ul.append(li);
      }
      cellEls.push(ul);
    }
    let foot = null, baseLine = null;
    if (cols.length || cellEls.length) {
      foot = make("footer", "foot");
      foot.dataset.actBlock = "footer";
      const fin = make("div", "in");
      if (cols.length) {
        const grid = make("div", "cols");
        grid.style.setProperty("--k-fcols", cols.map((c) => `minmax(0,${c.fr})`).join(" "));
        for (const c of cols) {
          grid.append(c.col);
          footRises.push(c.rises);
        }
        fin.append(grid);
      }
      if (cellEls.length) {
        const base = make("div", "base");
        baseLine = make("span", "bl");
        baseLine.setAttribute("aria-hidden", "true");
        const cells = make("div", `cells${cellEls.length === 3 ? "" : cellEls.length === 2 ? " two" : " one"}`);
        cells.append(...cellEls);
        base.append(baseLine, cells);
        fin.append(base);
        footRises.push(cellEls);
      }
      foot.append(fin);
      chapter.append(foot);
    } else chapter.classList.add("nofoot");
    const lineSets = { p1: [], p2: [], ot: [] };
    let dash = null;
    function splitInto(el, raw, { lead = false, tail = false } = {}) {
      const words = String(raw).trim().split(/\s+/).filter(Boolean);
      el.textContent = "";
      el.classList.add("msr");
      if (lead) el.append(make("span", "spc"));
      const spans = words.map((w, i) => {
        const s = make("span", "w", w);
        el.append(s);
        if (i < words.length - 1) el.append(document.createTextNode(" "));
        return s;
      });
      if (tail) el.append(make("span", "spc"));
      const lines = [];
      let top = null;
      spans.forEach((s, i) => {
        const y = s.offsetTop;
        if (top === null || Math.abs(y - top) > 2) {
          lines.push([]);
          top = y;
        }
        lines[lines.length - 1].push(words[i]);
      });
      el.textContent = "";
      el.classList.remove("msr");
      const lis = [];
      lines.forEach((ws, i) => {
        const ln = make("span", "ln"), li = make("span", "li", ws.join(" ") + (i < lines.length - 1 ? " " : ""));
        ln.append(li);
        el.append(ln);
        lis.push(li);
      });
      return lis;
    }
    function splitAll() {
      lineSets.p1 = splitInto(p1, firstText);
      if (p2) {
        lineSets.p2 = splitInto(p2, secondText, { lead: !mirror, tail: mirror });
        dash = make("span", "dash");
        dash.setAttribute("aria-hidden", "true");
        const lns = p2.querySelectorAll(".ln");
        if (mirror) lns[lns.length - 1]?.append(dash);
        else lns[0]?.prepend(dash);
      }
      if (otext) lineSets.ot = splitInto(otext, offerText);
    }
    const r0 = shape.r.map((v) => v * shape.R);
    const g = new Float64Array(N), gT = new Float64Array(N);
    let H = VB_H * 0.78 * shape.h, yTop = BASE_Y - H;
    function drawVessel() {
      const L = [], R = [];
      for (let i = 0; i < N; i++) {
        const r = r0[i] * (1 + g[i]), y = yTop + ts[i] * H;
        L.push([CX - r, y]);
        R.push([CX + r, y]);
      }
      const rr = R.slice().reverse();
      const rim = r0[0] * (1 + g[0]), ry = Math.max(2, rim * 0.14);
      const body = `M${f2(L[0][0])} ${f2(L[0][1])}${catmull(L)}L${f2(rr[0][0])} ${f2(rr[0][1])}${catmull(rr)}`;
      const d = `${body}A${f2(rim)} ${f2(ry)} 0 0 0 ${f2(L[0][0])} ${f2(L[0][1])}Z`;
      nodes.ol.setAttribute("d", d);
      nodes.gf.setAttribute("d", d);
      nodes.cp.setAttribute("d", d);
      nodes.lip.setAttribute("d", `M${f2(L[0][0])} ${f2(L[0][1])}A${f2(rim)} ${f2(ry)} 0 0 0 ${f2(R[0][0])} ${f2(R[0][1])}`);
      const gy = f2(yTop + 0.18 * H);
      nodes.gl.setAttribute("y1", gy);
      nodes.gl.setAttribute("y2", gy);
    }
    const bulge = (p, A) => {
      for (let i = 0; i < N; i++) gT[i] = A * Math.exp(-(((ts[i] - p) / 0.11) ** 2));
    };
    drawVessel();
    const px = (n) => `${Math.round(n * 100) / 100}px`;
    let W = 0, C = 0, vesW = 0, vesH = 0;
    function layout() {
      W = chapter.clientWidth || window.innerWidth;
      const m = narrow ? 20 : clamp(0.05 * W, 20, 80);
      C = Math.min(1320, W - 2 * m);
      chapter.style.setProperty("--k-m", px(m));
      chapter.style.setProperty("--k-pt", px(clamp(0.11 * W, 96, 160) * density));
      const hf = narrow ? clamp(0.092 * W, 28, 36) : clamp(0.056 * W, 44, 88);
      chapter.style.setProperty("--k-hf", px(hf));
      chapter.style.setProperty("--k-w1", narrow ? "100%" : px(0.62 * C));
      chapter.style.setProperty("--k-w2", narrow ? "100%" : px(0.64 * C));
      chapter.style.setProperty("--k-og", px(clamp(0.05 * W, 48, 80) * density));
      chapter.style.setProperty("--k-fg", px(clamp(0.1 * W, 96, 160) * density));
      chapter.style.setProperty("--k-fp", px(clamp(0.07 * W, 64, 104) * density));
      chapter.style.setProperty("--k-bg", px(clamp(0.06 * W, 56, 96) * density));
      chapter.style.setProperty("--k-dh", px(Math.max(1, hf * 0.06)));
      vesW = narrow ? Math.min(260, 0.64 * C) : clamp(0.3 * C, 220, 380);
      vesH = vesW * 1.15;
      chapter.style.setProperty("--k-vw", px(vesW));
      chapter.style.setProperty("--k-vh", px(vesH));
      chapter.style.setProperty("--k-vg", px(40 * density));
      const su = VB_W / vesW;
      chapter.style.setProperty("--k-s1", String(f2(su)));
      chapter.style.setProperty("--k-s15", String(f2(1.5 * su)));
      splitAll();
      if (dash) {
        const li = lineSets.p2[mirror ? lineSets.p2.length - 1 : 0];
        const probe = make("span");
        probe.style.cssText = "display:inline-block;inline-size:0;block-size:0";
        li.append(probe);
        const baseline = probe.getBoundingClientRect().top - li.getBoundingClientRect().top;
        probe.remove();
        const ex = 0.46 * hf, th = Math.max(1, hf * 0.06);
        chapter.style.setProperty("--k-dt", px(baseline - ex / 2 - th / 2));
      }
      main.style.removeProperty("--k-mh");
      let offLeft = 0, offW = Math.min(520, C);
      if (!narrow) {
        const anchor = p2 || p1;
        const top = anchor.offsetTop;
        let vx;
        if (p2) {
          vx = mirror ? C - vesW : 0;
          offLeft = mirror ? 0 : C - p2.offsetWidth;
          offW = Math.min(520, p2.offsetWidth);
        } else {
          vx = mirror ? 0 : C - vesW;
          offLeft = mirror ? C - p1.offsetWidth : 0;
          offW = Math.min(520, p1.offsetWidth);
        }
        chapter.style.setProperty("--k-vx", px(vx));
        chapter.style.setProperty("--k-vy", px(top));
        main.style.setProperty("--k-mh", px(top + vesH));
      }
      chapter.style.setProperty("--k-ox", px(offLeft));
      chapter.style.setProperty("--k-ow", px(offW));
    }
    const canPull = !still && pull > 0;
    let active = false, ptrP = 0.5, ptrA = 0, frozen = false, frozenY = null;
    let breath = null;
    let breathState = "idle";
    let breathReady = 0;
    let speed = 1 / 7, offset = 0, loopOff = null, inView = true, lastFrameOdd = false;
    function geomOf(event) {
      const r = ves.getBoundingClientRect(), s = r.width / VB_W;
      const vy0 = r.top + yTop * s, vh = H * s;
      return { r, p: (event.clientY - vy0) / vh, dx: Math.abs(event.clientX - (r.left + r.width / 2)) };
    }
    function engage(p, A) {
      active = true;
      ptrP = p;
      ptrA = A;
      if (breathState === "playing" || breathState === "waiting") breathState = "done";
      if (frozen) {
        frozen = false;
        frozenY = null;
      }
      wake();
    }
    function release() {
      if (!active) return;
      active = false;
      wake();
    }
    if (canPull) {
      scope.listen(chapter, "pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const { r, p, dx } = geomOf(event);
        const zoneHalf = r.width * 0.65, inside = event.clientY >= r.top && event.clientY <= r.bottom && dx <= zoneHalf;
        if (!inside) {
          release();
          return;
        }
        const k = 1 - 0.65 * clamp(dx / zoneHalf, 0, 1);
        engage(p, 0.18 * pull * k);
      }, { passive: true });
      scope.listen(chapter, "pointerleave", (event) => {
        if (event.pointerType !== "touch") release();
      });
      let touchId = null;
      scope.listen(ves, "pointerdown", (event) => {
        if (event.pointerType !== "touch" && hoverable) return;
        touchId = event.pointerId;
        try {
          ves.setPointerCapture(event.pointerId);
        } catch {
        }
        const { r, p, dx } = geomOf(event);
        engage(p, 0.18 * pull * (1 - 0.65 * clamp(dx / (r.width / 2), 0, 1)));
      });
      scope.listen(ves, "pointermove", (event) => {
        if (event.pointerId !== touchId) return;
        const { r, p, dx } = geomOf(event);
        engage(p, 0.18 * pull * (1 - 0.65 * clamp(dx / (r.width / 2), 0, 1)));
      });
      const up = (event) => {
        if (event.pointerId !== touchId) return;
        touchId = null;
        scope.later(release, 160);
      };
      scope.listen(ves, "pointerup", up);
      scope.listen(ves, "pointercancel", up);
    }
    function settled() {
      for (let i = 0; i < N; i++) if (Math.abs(g[i] - gT[i]) > 4e-4) return false;
      return true;
    }
    function step(time, delta) {
      const dt = Math.min(delta, 64);
      if (active) bulge(ptrP, ptrA);
      else if (frozen) bulge(0.55, 0.18 * pull);
      else if (breathState === "playing") {
        const u = (time - breath.at) / 2400;
        if (u >= 1) {
          breathState = "done";
          memo.add("breath");
          bulge(0.5, 0);
        } else bulge(0.15 + 0.7 * BREATH_EASE(clamp(u, 0, 1)), 0.08);
      } else if (breathState === "waiting" && time >= breathReady) {
        breathState = "playing";
        breath = { at: time };
        bulge(0.15, 0.08);
      } else bulge(0.5, 0);
      if (!lite || (lastFrameOdd = !lastFrameOdd)) {
        const base = active || frozen || breathState === "playing" ? 0.14 : 0.06;
        const k = 1 - Math.pow(1 - base, (lite ? 2 * dt : dt) / 16.67);
        if (!settled()) {
          for (let i = 0; i < N; i++) g[i] += (gT[i] - g[i]) * k;
          drawVessel();
        }
      }
      if (wheelOn && wheelTurning) {
        const want = active ? 1 / 2.4 : 1 / 7;
        speed += (want - speed) * (1 - Math.exp(-dt / 150));
        offset = (offset - speed * WHEEL_LEN * dt / 1e3) % 11;
        nodes.wd.style.strokeDashoffset = `${f2(offset)}px`;
      }
      const idle = settled() && !active && breathState !== "playing" && breathState !== "waiting" && (!wheelOn || !wheelTurning);
      if (idle) {
        loopOff?.();
        loopOff = null;
      }
    }
    let wheelTurning = false;
    function wake() {
      if (!still && !loopOff && inView) loopOff = scope.loop(step);
    }
    function startWheel() {
      if (still || !wheelOn) return;
      wheelTurning = true;
      wake();
    }
    function armBreath(delay) {
      if (!canPull || memo.has("breath") || breathState !== "idle") return;
      breathState = "waiting";
      breathReady = performance.now() + delay;
      wake();
    }
    const running = /* @__PURE__ */ new Set();
    const play = (el, frames, ms, delay, easing) => {
      const anim = el.animate(frames, { duration: ms, delay: Math.max(0, delay), easing, fill: "backwards" });
      running.add(anim);
      const done = () => running.delete(anim);
      anim.addEventListener("finish", done);
      anim.addEventListener("cancel", done);
      return anim;
    };
    const finishAll = () => {
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
    };
    scope.add(() => {
      for (const anim of [...running]) anim.cancel();
      running.clear();
    });
    const RISE = [{ transform: "translateY(100%)", clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(0 0 0% 0)" }];
    const LINE = [{ transform: "translateY(110%)" }, { transform: "none" }];
    let wheelTimer = null;
    function playStmt() {
      let t = 0;
      if (eye) {
        play(eye, RISE, 520, 0, OUT);
        t = 80;
      }
      lineSets.p1.forEach((li, i) => play(li, LINE, 820, t + i * 110, OUT));
      let end = t + Math.max(0, lineSets.p1.length - 1) * 110 + 820;
      if (p2) {
        const s2 = t + Math.max(0, lineSets.p1.length - 1) * 110 + 260;
        if (dash) play(dash, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 420, s2, "cubic-bezier(.65,0,.35,1)");
        lineSets.p2.forEach((li, i) => play(li, LINE, 820, s2 + 300 + i * 110, OUT));
        end = s2 + 300 + Math.max(0, lineSets.p2.length - 1) * 110 + 820;
      }
      const half = Math.round(end / 2);
      play(nodes.wh, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 500, half, "cubic-bezier(.65,0,.35,1)");
      play(nodes.wd, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 500, half + 120, "cubic-bezier(.65,0,.35,1)");
      play(nodes.ol, [{ strokeDasharray: "1 1", strokeDashoffset: 1 }, { strokeDasharray: "1 1", strokeDashoffset: 0 }], 1400, half, "cubic-bezier(.65,0,.35,1)");
      play(nodes.lip, [{ strokeDasharray: "1 1", strokeDashoffset: 1 }, { strokeDasharray: "1 1", strokeDashoffset: 0 }], 360, half + 1100, "cubic-bezier(.65,0,.35,1)");
      const glazeAt = Math.min(half + 1300, 2600 - 700);
      for (const el of [nodes.gg]) play(el, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)" }], 700, glazeAt, "cubic-bezier(.45,0,.55,1)");
      wheelTimer = scope.later(() => {
        wheelTimer = null;
        startWheel();
      }, half + 620);
      armBreath(glazeAt + 700 + 200);
    }
    function playOffer() {
      let t = 0;
      lineSets.ot.forEach((li, i) => play(li, LINE, 520, i * 100, OUT));
      if (lineSets.ot.length) t = (lineSets.ot.length - 1) * 100 + 260;
      rowEls.forEach((row, i) => play(row, RISE, 520, t + i * 100, OUT));
      if (sep) play(sep, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 520, t + 80, "cubic-bezier(.65,0,.35,1)");
      if (rowEls.length) t += (rowEls.length - 1) * 100 + 260;
      ctaEls.forEach((el, i) => play(el, [{ transform: "translateY(12px)", clipPath: "inset(0 0 100% 0)" }, { transform: "none", clipPath: "inset(0 0 0% 0)" }], 520, t + i * 90, OUT));
      for (const el of picEls) play(el, RISE, 520, t + 160, OUT);
    }
    function playFoot() {
      footRises.forEach((list, c) => list.forEach((el, r) => play(el, RISE, 460, c * 80 + r * 45, OUT)));
      if (baseLine) play(baseLine, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 800, 120, "cubic-bezier(.65,0,.35,1)");
    }
    const entries = [
      { key: "stmt", el: () => head, cls: "pend-stmt", play: playStmt, need: 0.3 },
      { key: "offer", el: () => hasOffer ? offer : null, cls: "pend-off", play: playOffer, need: 0.2 },
      { key: "foot", el: () => foot, cls: "pend-ft", play: playFoot, need: 0.15 }
    ].filter((e) => e.el());
    for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
    function begin(entry, instant) {
      entry.state = "done";
      memo.add(entry.key);
      chapter.classList.remove(entry.cls);
      if (!instant && !still) entry.play();
      else if (entry.key === "stmt") {
        startWheel();
        if (!instant) armBreath(600);
      }
    }
    function prime() {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state === "done") {
          if (entry.key === "stmt") startWheel();
          continue;
        }
        if (still) {
          entry.state = "done";
          memo.add(entry.key);
          continue;
        }
        const r = entry.el().getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          chapter.classList.add(entry.cls);
        } else {
          entry.state = "done";
          memo.add(entry.key);
          if (entry.key === "stmt") startWheel();
        }
      }
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const r = entry.el().getBoundingClientRect();
        if (r.bottom <= 0) begin(entry, true);
        else if (vh - r.top >= entry.need * Math.min(r.height, vh)) begin(entry, instant);
      }
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") begin(entry, true);
      finishAll();
      if (wheelTimer) {
        wheelTimer();
        wheelTimer = null;
        startWheel();
      }
    }
    if (typeof IntersectionObserver === "function") {
      const io = new IntersectionObserver((list) => {
        for (const entry of list) {
          inView = entry.isIntersecting;
          if (!inView) {
            loopOff?.();
            loopOff = null;
          } else {
            if (entry.intersectionRatio >= 0.5 && breathState === "idle" && !chapter.classList.contains("pend-stmt")) armBreath(500);
            wake();
          }
        }
      }, { threshold: [0, 0.5] });
      io.observe(ves);
      scope.observe(io);
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    const unfreeze = () => {
      frozen = false;
      frozenY = null;
      if (still) {
        bulge(0.5, 0);
        g.set(gT);
        drawVessel();
      } else wake();
    };
    const checkFrozen = (y) => {
      if (frozenY !== null && Math.abs(y - frozenY) > 0.25 * window.innerHeight) unfreeze();
    };
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > 0.3 * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      checkFrozen(y);
      if (!still) {
        if (jump) {
          triggers(true);
          finishAll();
        } else triggers(false);
      }
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        checkFrozen(y);
        if (!still) {
          triggers(true);
          finishAll();
        }
      }
      scope.later(poll, 150);
    };
    scope.later(poll, 150);
    const relayout = () => {
      const y = window.scrollY;
      finishAll();
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
    };
    let lastW = -1;
    scope.listen(window, "resize", () => {
      if (narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth === lastW) return;
        lastW = chapter.clientWidth;
        if (narrowNow() !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        relayout();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive !== false) relayout();
    });
    lastW = chapter.clientWidth;
    layout();
    prime();
    let demoPics = null;
    const examplePics = ctx.examplePictures || [];
    function showDemoPics(on) {
      if (on && !demoPics && !pics && hasOffer && examplePics.length) {
        demoPics = buildPics(examplePics.slice(0, MAX.pictures).map((item, k) => ({ item, k })), true);
        demoPics.classList.add("demo");
        offer.append(demoPics);
      } else if (!on && demoPics) {
        demoPics.remove();
        demoPics = null;
      }
    }
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "offer" || key === "pictures") y = docTop(offer) + offer.offsetHeight / 2 - 0.5 * vh;
      else if (key === "footer" && foot) y = docTop(foot) - 0.3 * vh;
      else {
        const top = docTop(stmt);
        y = top - 0.12 * vh;
        const vb = docTop(ves) + ves.offsetHeight;
        if (vb + 24 > y + vh) y = Math.min(top - 16, vb + 24 - vh);
      }
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.round(Math.min(maxScroll(), y));
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      if (act === "footer" && !foot) return null;
      if (act === "offer" && !hasOffer) return null;
      settleAll();
      showDemoPics(key === "pictures");
      active = false;
      if (key === "pulled") {
        frozen = true;
        bulge(0.55, 0.18 * pull);
        g.set(gT);
        drawVessel();
      } else {
        frozen = false;
        frozenY = null;
        if (breathState === "waiting" || breathState === "playing") {
          breathState = "done";
          memo.add("breath");
        }
        bulge(0.5, 0);
        g.set(gT);
        drawVessel();
      }
      const y = posFor(key);
      if (frozen) frozenY = y;
      prevY = eventY = y;
      lastEventAt = performance.now();
      wake();
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      let y;
      if (/^(offer|ready|custom|cta|pictures)/.test(key) && hasOffer) y = locate("offer");
      else if (/^(heading|eyebrow)/.test(key)) y = locate("statement");
      else if (foot) y = locate("footer");
      else y = locate("statement");
      if (y !== null && y !== void 0) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        if (frozenY !== null) frozenY = window.scrollY;
      }
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/thrown-profile-take-home-close/src/index.js
  var defaults = {
    "eyebrow": "From the studio",
    "heading": {
      "first": "Shaped slowly, by hand",
      "second": "now find one for your table"
    },
    "offer": {
      "text": "Every piece is thrown, trimmed and glazed here, one at a time, so no two are quite alike. A small batch of finished work is ready to ship; for sets and tableware, we'll make them with you."
    },
    "ready": {
      "label": "Ready to ship",
      "text": "Cups, bowls and small vases from the latest firing."
    },
    "custom": {
      "label": "Made to order",
      "text": "Dinner sets, gifts and pieces for your space."
    },
    "cta": {
      "text": "Bring a piece home",
      "link": "#"
    },
    "cta2": {
      "text": "Ask about a commission",
      "link": "#"
    },
    "pictures": [],
    "nav": {
      "title": "Studio"
    },
    "pages": [
      {
        "text": "Shop",
        "link": "#"
      },
      {
        "text": "Commissions",
        "link": "#"
      },
      {
        "text": "Workshops",
        "link": "#"
      },
      {
        "text": "About",
        "link": "#"
      }
    ],
    "mail": {
      "title": "Write"
    },
    "email": "studio@hollowfern.example",
    "emailLink": "mailto:studio@hollowfern.example",
    "follow": {
      "title": "Follow"
    },
    "social": [
      {
        "text": "Instagram",
        "link": "#"
      },
      {
        "text": "Pinterest",
        "link": "#"
      }
    ],
    "studio": {
      "title": "Visit"
    },
    "address": "112 Kiln Street, Unit 4\nAsheville, NC 28801",
    "mapText": "Open in maps",
    "mapLink": "#",
    "hoursSummary": "Open studio Saturdays, 11 am–4 pm",
    "copyright": "© 2026 Hollowfern Clay",
    "coords": "35.5951° N, 82.5515° W",
    "legal": [
      {
        "text": "Shipping & returns",
        "link": "#"
      },
      {
        "text": "Privacy",
        "link": "#"
      }
    ],
    "a11y": {
      "mapSuffix": "{address}",
      "footerNav": "Footer"
    },
    "style": {
      "ground": "#f4f1ea",
      "foot": "#e6ddcd",
      "glaze": "#e9eee7",
      "text": "#1f1e1b",
      "muted": "#625d55",
      "line": "#d8d1c4",
      "line2": "#9c958a",
      "accent": "#3e6a5d",
      "onAccent": "#f4f1ea",
      "base": "#f4f1ea",
      "surface": "#e6ddcd",
      "highlight": "#3e6a5d"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 0,
      "mirror": false,
      "caps": true,
      "vessel": "vase",
      "pull": 1,
      "wheel": true
    },
    "font": {
      "display": "",
      "body": ""
    }
  };
  var extras = { "examplePictures": [{ "media": { "type": "image", "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22600%22%20viewBox%3D%220%200%20800%20600%22%3E%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22%23d9cdb8%22%2F%3E%3Crect%20y%3D%22404%22%20width%3D%22800%22%20height%3D%22196%22%20fill%3D%22%23c7b89f%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22470%22%20rx%3D%22190%22%20ry%3D%2226%22%20fill%3D%22%23b5a487%22%2F%3E%3Cpath%20d%3D%22M290%20214%20C292%20300%20296%20380%20318%20452%20Q400%20478%20482%20452%20C504%20380%20508%20300%20510%20214%20Z%22%20fill%3D%22%238f8a7c%22%2F%3E%3Cpath%20d%3D%22M290%20214%20C292%20300%20296%20380%20318%20452%20Q400%20478%20482%20452%20C504%20380%20508%20300%20510%20214%20Z%22%20fill%3D%22none%22%20stroke%3D%22%234a463e%22%20stroke-width%3D%223%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22214%22%20rx%3D%22110%22%20ry%3D%2220%22%20fill%3D%22%235f5a4f%22%20stroke%3D%22%234a463e%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M293%20262%20C330%20290%20470%20290%20507%20262%20L506%20300%20C470%20330%20330%20330%20294%20300%20Z%22%20fill%3D%22%23a9a493%22%2F%3E%3Cpath%20d%3D%22M510%20270%20C580%20270%20588%20380%20500%20392%22%20fill%3D%22none%22%20stroke%3D%22%234a463e%22%20stroke-width%3D%2214%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E%0A", "fitMode": "source", "focalX": 50, "focalY": 50 }, "alt": "Grey ash-glaze cup on a linen cloth", "caption": "Ash-glaze cup" }, { "media": { "type": "image", "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22600%22%20viewBox%3D%220%200%20800%20600%22%3E%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22%23e4ddd0%22%2F%3E%3Crect%20y%3D%22410%22%20width%3D%22800%22%20height%3D%22190%22%20fill%3D%22%23d2c8b6%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22462%22%20rx%3D%22230%22%20ry%3D%2228%22%20fill%3D%22%23bfb39c%22%2F%3E%3Cpath%20d%3D%22M190%20286%20C200%20380%20300%20446%20360%20452%20L360%20462%20L440%20462%20L440%20452%20C500%20446%20600%20380%20610%20286%20Z%22%20fill%3D%22%239db8a8%22%2F%3E%3Cpath%20d%3D%22M190%20286%20C200%20380%20300%20446%20360%20452%20L360%20462%20L440%20462%20L440%20452%20C500%20446%20600%20380%20610%20286%20Z%22%20fill%3D%22none%22%20stroke%3D%22%233e5a4f%22%20stroke-width%3D%223%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22286%22%20rx%3D%22210%22%20ry%3D%2234%22%20fill%3D%22%23c9dbcf%22%20stroke%3D%22%233e5a4f%22%20stroke-width%3D%223%22%2F%3E%3Cellipse%20cx%3D%22400%22%20cy%3D%22292%22%20rx%3D%22170%22%20ry%3D%2222%22%20fill%3D%22%23b3cbbc%22%2F%3E%3C%2Fsvg%3E%0A", "fitMode": "source", "focalX": 50, "focalY": 50 }, "alt": "Pale green celadon bowl", "caption": "Celadon bowl" }] };
  var { tagName, mount } = defineElement({
    tag: "vt-thrown-profile-take-home-close",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading.first", "maxLength": 40, "required": true }, { "path": "heading.second", "maxLength": 40 }, { "path": "offer.text", "maxLength": 260 }, { "path": "ready.label", "maxLength": 16 }, { "path": "ready.text", "maxLength": 80 }, { "path": "custom.label", "maxLength": 16 }, { "path": "custom.text", "maxLength": 80 }, { "path": "cta.text", "maxLength": 24 }, { "path": "cta2.text", "maxLength": 32 }, { "path": "nav.title", "maxLength": 20 }, { "path": "pages.0.text", "maxLength": 24 }, { "path": "pages.1.text", "maxLength": 24 }, { "path": "pages.2.text", "maxLength": 24 }, { "path": "pages.3.text", "maxLength": 24 }, { "path": "mail.title", "maxLength": 20 }, { "path": "email", "maxLength": 48 }, { "path": "follow.title", "maxLength": 20 }, { "path": "social.0.text", "maxLength": 24 }, { "path": "social.1.text", "maxLength": 24 }, { "path": "studio.title", "maxLength": 20 }, { "path": "address", "maxLength": 120 }, { "path": "mapText", "maxLength": 24 }, { "path": "hoursSummary", "maxLength": 120 }, { "path": "copyright", "maxLength": 60 }, { "path": "coords", "maxLength": 40 }, { "path": "legal.0.text", "maxLength": 24 }, { "path": "legal.1.text", "maxLength": 24 }, { "path": "a11y.mapSuffix", "maxLength": 40 }, { "path": "a11y.footerNav", "maxLength": 24 }],
    links: [{ "path": "cta.link", "maxLength": 300 }, { "path": "cta2.link", "maxLength": 300 }, { "path": "pages.0.link", "maxLength": 300 }, { "path": "pages.1.link", "maxLength": 300 }, { "path": "pages.2.link", "maxLength": 300 }, { "path": "pages.3.link", "maxLength": 300 }, { "path": "emailLink", "maxLength": 300 }, { "path": "social.0.link", "maxLength": 300 }, { "path": "social.1.link", "maxLength": 300 }, { "path": "mapLink", "maxLength": 300 }, { "path": "legal.0.link", "maxLength": 300 }, { "path": "legal.1.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }, { "path": "motion.pull", "type": "range", "min": 0, "max": 1.5 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
