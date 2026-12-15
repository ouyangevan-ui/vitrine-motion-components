/*! framed-steps-accordion-pin · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var FramedStepsAccordionPin = (() => {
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

  // components/framed-steps-accordion-pin/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/framed-steps-accordion-pin/src/runtime/scope.js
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

  // components/framed-steps-accordion-pin/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/framed-steps-accordion-pin/src/runtime/media.js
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

  // components/framed-steps-accordion-pin/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/framed-steps-accordion-pin/src/runtime/form.js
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

  // components/framed-steps-accordion-pin/src/runtime/element.js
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

  // components/framed-steps-accordion-pin/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease) {
    if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
    let t = clamp((value - inLow) / (inHigh - inLow));
    if (ease) t = ease(t);
    return lerp(outLow, outHigh, t);
  }
  var segment = (progress, start, end, ease) => remap(progress, start, end, 0, 1, ease);
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/framed-steps-accordion-pin/src/runtime/scroll-progress.js
  function follow(scope, element, read, apply, smooth) {
    let target = 0, shown = -1, queued = false, stopLoop = null, stopped = false;
    const emit = (value) => {
      if (value === shown) return;
      shown = value;
      apply(value);
    };
    const chase = () => {
      if (stopLoop) return;
      stopLoop = scope.loop((_, delta) => {
        const next = approach(shown < 0 ? target : shown, target, delta, smooth);
        if (Math.abs(next - target) < 5e-4) {
          emit(target);
          stopLoop?.();
          stopLoop = null;
        } else emit(next);
      });
    };
    const measure = () => {
      queued = false;
      if (stopped) return;
      target = read();
      if (smooth > 0 && shown >= 0) chase();
      else emit(target);
    };
    const request = () => {
      if (queued || stopped) return;
      queued = true;
      scope.frame(measure);
    };
    const offScroll = scope.listen(window, "scroll", request, { passive: true });
    const offResize = scope.listen(window, "resize", request);
    const sizeWatch = new ResizeObserver(request);
    sizeWatch.observe(element);
    const offSize = scope.observe(sizeWatch);
    measure();
    return {
      get value() {
        return shown < 0 ? target : shown;
      },
      refresh() {
        target = read();
        shown = -1;
        emit(target);
      },
      stop() {
        stopped = true;
        offScroll();
        offResize();
        offSize();
        stopLoop?.();
        stopLoop = null;
      }
    };
  }
  function passProgress(scope, element, apply, { smooth = 0 } = {}) {
    const read = () => {
      const box = element.getBoundingClientRect();
      return clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
    };
    return follow(scope, element, read, apply, smooth);
  }

  // components/framed-steps-accordion-pin/src/effect.js
  var STEPS = 3;
  var NARROW = 720;
  var SHORT = 520;
  var TURN = 0.3;
  var ZOOM = 0.06;
  var HOLD = 0.06;
  var PIN_MAX = 3;
  var PER_MIN = 0.6;
  var PER_MAX = PIN_MAX / STEPS;
  var PER_DEFAULT = 0.8;
  var RISE = 40;
  var LIFT = 24;
  var TEXT_GAP = 8;
  var LITE_MS = 28;
  var SPOTS = [[0.26, 0.34], [0.72, 0.26], [0.36, 0.7]];
  var DRAG = [[0.3, 0.26], [-0.34, 0.3], [0.36, -0.24]];
  var END = SPOTS.map(([x, y], k) => [x + DRAG[k][0], y + DRAG[k][1]]);
  var BENDS = [null, [0.88, 0.6], [0.16, 0.52]];
  var TOOL_OF = [2, 0, 4];
  var MOCKS = [
    [
      [0.1, 0.12, 0.8, 0.5, "card"],
      [0.16, 0.2, 0.36, 0.06, "ink"],
      [0.16, 0.33, 0.62, 0.035, "line"],
      [0.16, 0.41, 0.56, 0.035, "line"],
      [0.16, 0.49, 0.44, 0.035, "line"],
      [0.1, 0.7, 0.8, 0.16, "card"],
      [0.15, 0.765, 0.4, 0.035, "line"],
      [0.8, 0.735, 0.06, 0, "dot"]
    ],
    [
      [0.05, 0.14, 0.14, 0.03, "line"],
      [0.05, 0.21, 0.1, 0.03, "line"],
      [0.05, 0.28, 0.12, 0.03, "line"],
      [0.26, 0.08, 0.48, 0.84, "card"],
      [0.3, 0.13, 0.4, 0.44, "tint"],
      [0.3, 0.63, 0.3, 0.055, "ink"],
      [0.3, 0.72, 0.36, 0.035, "line"],
      [0.3, 0.79, 0.24, 0.035, "line"],
      [0.63, 0.77, 0.05, 0, "dot"],
      [0.81, 0.14, 0.14, 0.03, "line"],
      [0.81, 0.21, 0.1, 0.03, "line"]
    ],
    [
      [0.07, 0.26, 0.27, 0.43, "tint"],
      [0.39, 0.14, 0.22, 0.67, "soft"],
      [0.66, 0.36, 0.27, 0.23, "tint"],
      [0.07, 0.75, 0.16, 0.03, "line"],
      [0.39, 0.87, 0.12, 0.03, "line"],
      [0.66, 0.65, 0.18, 0.03, "line"]
    ]
  ];
  var num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  var viewH = () => document.documentElement.clientHeight || window.innerHeight;
  var maxScroll = () => Math.max(0, (document.scrollingElement || document.documentElement).scrollHeight - viewH());
  var px = (n) => `${n.toFixed(1)}px`;
  var fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var rgbOf = (value) => {
    const s = String(value ?? "").trim();
    let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(s);
    if (m) {
      const h = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
      return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    }
    m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(s);
    return m ? [m[1], m[2], m[3]].map(Number) : null;
  };
  var lumOf = (rgb) => rgb.reduce((sum, c, i) => {
    const v = c / 255;
    return sum + [0.2126, 0.7152, 0.0722][i] * (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  }, 0);
  var contrast = (a, b) => {
    const x = lumOf(a), y = lumOf(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  var readable = (bg, want, others) => {
    const B = rgbOf(bg), W = rgbOf(want);
    if (!B || !W) return null;
    let top = contrast(W, B), pick = null;
    if (top >= 7) return null;
    for (const other of others) {
      const O = rgbOf(other);
      if (O && contrast(O, B) >= 7) return other;
    }
    for (const other of others) {
      const O = rgbOf(other);
      if (O && contrast(O, B) > top + 0.5) {
        top = contrast(O, B);
        pick = other;
      }
    }
    return pick;
  };
  function timeline(motion = {}) {
    const per = clamp(num(motion.perStep, PER_DEFAULT), PER_MIN, PER_MAX);
    const parts = [["enter", 1], ["steps", Math.min(PIN_MAX, per * STEPS)], ["leave", 1]];
    const out = [];
    let at = 0;
    for (const [id, length] of parts) {
      out.push({ id, start: at, end: at + length });
      at += length;
    }
    return out;
  }
  var ACT_FOCUS = { enter: 0.95, steps: 0.5, leave: 0.05 };
  var PREVIEWS = [
    { id: "ready", act: "enter", at: 0.95, label: "" },
    { id: "step-2", act: "steps", at: 0.5, label: "" },
    { id: "step-3", act: "steps", at: 0.85, label: "" }
  ];
  var middleOf = (k) => (k + 0.5) / STEPS;
  var SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
  var MONO = 'ui-monospace,"SFMono-Regular","Cascadia Mono",Menlo,Consolas,"Liberation Mono",monospace';
  var TOOLS = [
    ["M5 3.2l8.6 5.2-3.9 1-2 4.2z"],
    ["M3.5 4.5h11v9h-11z", "M6 2.5v2M12 13.5v2M1.5 7h2M14.5 11h2"],
    ["M4 4.5h10M9 4.5v9.5M6.6 14h4.8"],
    ["M3.5 4.5h11v9h-11z", "M3.5 11.6l3.4-3.3 2.9 2.8 2-1.9 2.7 2.6", "M11.6 6.6h.1"],
    ["M9 11.2V3.4M6 6.3l3-3 3 3", "M4 9.4v5.1h10V9.4"]
  ];
  var STEP_ICONS = [
    ["M3.5 4.5h11v7.5h-6l-3 2.6v-2.6h-2z", "M6.4 7.4h5.2M6.4 9.4h3.2"],
    ["M2.5 5.5h13M2.5 12.5h13", "M5.4 5.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0", "M9.9 12.5a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0"],
    ["M2.8 8.6l12.4-5.4-4.6 12.2-2.4-5z", "M8.2 10.4l7-7.2"]
  ];
  var css = `
:host{--fb:${SANS};--fm:${MONO}}
.root{--fg:var(--on-ground,var(--light,#f3f3f1));--pfg:var(--on-panel,var(--light,#f3f3f1));
  --soft:color-mix(in srgb,var(--fg) 50%,var(--ground,#050506));--hair:color-mix(in srgb,var(--fg) 10%,var(--ground,#050506));
  --note:color-mix(in srgb,var(--pfg) 60%,var(--panel,#141416));--edge:color-mix(in srgb,var(--pfg) 10%,var(--panel,#141416));
  --dim:color-mix(in srgb,var(--pfg) 42%,var(--panel,#141416));
  font-family:var(--fb);font-weight:400;color:var(--fg)}
.track{position:relative;block-size:calc(var(--span,4.3)*100vh);block-size:calc(var(--span,4.3)*100svh);background:var(--ground,#050506)}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;isolation:isolate;
  background:var(--ground,#050506);color:var(--fg)}

.frame-box{position:absolute;inset-inline-start:var(--fx,58px);inset-block-start:var(--fy,202px);inline-size:var(--fw,720px);block-size:var(--fh,495px);will-change:transform,opacity}
.frame{position:absolute;inset:0;border-radius:18px;background:var(--panel,#141416);border:1px solid var(--edge);overflow:hidden;overflow:clip}
.dots,.tools{pointer-events:none}
.frame::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:linear-gradient(180deg,color-mix(in srgb,var(--pfg) 5%,transparent),transparent 18%)}
.dots{position:absolute;inset-block-start:calc(var(--gut,43px)/2 - 3px);inset-inline-end:var(--gut,43px);display:flex;gap:6px}
.dot{inline-size:6px;block-size:6px;border-radius:50%;background:var(--dim)}
.tools{position:absolute;inset-inline-start:0;inline-size:var(--gut,43px);inset-block-start:var(--gut,43px);display:flex;flex-direction:column;align-items:center;gap:var(--tg,14px)}
.tool{position:relative;display:grid;place-items:center;inline-size:calc(var(--ts,18px) + 10px);block-size:calc(var(--ts,18px) + 10px);color:var(--dim)}
.tool-on{position:absolute;inset:0;border-radius:7px;background:var(--edge);opacity:0}
.tool-icon{position:relative;inline-size:var(--ts,18px);block-size:var(--ts,18px);fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.tool-lit{position:absolute;inset:5px;inline-size:var(--ts,18px);block-size:var(--ts,18px);fill:none;stroke:var(--pfg);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;opacity:0}
.screen{position:absolute;inset:var(--gut,43px);border-radius:8px;overflow:hidden;overflow:clip;background:var(--hair)}
.shot{position:absolute;inset:0;border-radius:8px}
.shot>img,.shot>video{will-change:transform}
.pointer{position:absolute;z-index:3;inset-inline-start:0;inset-block-start:0;inline-size:0;block-size:0;pointer-events:none;will-change:transform}
.cursor{position:absolute;inset-inline-start:-5px;inset-block-start:-5px;inline-size:10px;block-size:10px;border-radius:50%;
  border:2px solid var(--accent,#ff6a1a);background:var(--ink,#111111);box-shadow:0 0 0 1px color-mix(in srgb,var(--ink,#111111) 40%,transparent)}
.ring{position:absolute;inset-inline-start:-10px;inset-block-start:-10px;inline-size:20px;block-size:20px;border-radius:50%;border:1.5px solid var(--accent,#ff6a1a);opacity:0}

.col{position:absolute;inset-inline-start:var(--cx,864px);inline-size:var(--cw,490px);inset-block:0;display:flex;flex-direction:column;justify-content:center}
.col-in{transform-origin:0 50%}
.rise{will-change:transform,opacity}
.kicker{margin:0 0 var(--g1,18px);font-family:var(--fm);font-size:10px;line-height:1.4;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--soft);overflow-wrap:anywhere}
.title{margin:0;font-size:var(--hs,42px);line-height:1.06;font-weight:600;letter-spacing:-.025em;overflow-wrap:anywhere}
.line{display:block}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin-block-start:var(--g2,26px)}
.btn{display:inline-flex;align-items:center;gap:8px;min-block-size:40px;padding:9px 20px;border-radius:999px;font-size:13px;line-height:1.3;font-weight:600;
  text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s ease}
.btn-2{background:var(--panel,#141416);color:var(--pfg);box-shadow:inset 0 0 0 1px var(--edge)}
.btn-1{background:var(--accent,#ff6a1a);color:var(--ink,#111111)}
a.btn-2:hover{background:var(--edge)}
a.btn-1:hover{background:color-mix(in srgb,var(--accent,#ff6a1a) 86%,var(--fg))}
.root .btn:focus-visible{outline:2px solid var(--fg);outline-offset:3px}
.go{flex:none;inline-size:12px;block-size:12px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s cubic-bezier(.3,.7,.2,1)}
a.btn-1:hover .go,a.btn-1:focus-visible .go{transform:translateX(2px)}
.steps-box{margin-block-start:var(--g3,34px)}
.steps{list-style:none;margin:0;padding:0;display:grid;gap:var(--sg,10px)}
.steps>li{margin:0;padding:0}
.step{position:relative;display:block;inline-size:100%;margin:0;padding:var(--sp,16px) 20px;border:1px solid var(--edge);border-radius:10px;
  background:var(--panel,#141416);color:var(--pfg);font:inherit;text-align:start;-webkit-tap-highlight-color:transparent}
button.step{cursor:pointer;will-change:opacity}
button.step:hover{border-color:color-mix(in srgb,var(--pfg) 22%,var(--panel,#141416))}
.root .step:focus-visible{outline:2px solid var(--fg);outline-offset:3px}
.body{display:block}
button.step .body{will-change:transform}
.head{display:flex;align-items:center;gap:12px}
.icon{flex:none;inline-size:18px;block-size:18px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.name{flex:1 1 auto;min-inline-size:0;font-size:14px;line-height:1.35;font-weight:600;overflow-wrap:anywhere}
.num{flex:none;font-family:var(--fm);font-size:10px;line-height:1;font-weight:500;letter-spacing:.08em;color:var(--dim)}
.text{display:block;margin:${TEXT_GAP}px 0 0;padding-inline-start:30px;font-size:13px;line-height:1.5;color:var(--note);overflow-wrap:anywhere}
.bar{position:absolute;inset-inline-start:-1px;inset-block:11px;inline-size:2px;border-radius:2px;background:var(--hair);overflow:hidden;overflow:clip;pointer-events:none}
.fill{position:absolute;inset:0;background:var(--accent,#ff6a1a);transform-origin:50% 0;transform:scaleY(0)}
button.step .fill{will-change:transform}

.is-narrow .col{inset-block:var(--cy,300px) auto;display:block}
.is-narrow .col-in{transform-origin:50% 0}
.is-narrow .btn{min-block-size:36px;padding:8px 16px}

.still{display:grid;grid-template-columns:var(--fw,720px) var(--cw,490px);column-gap:var(--gx,86px);align-items:start;
  padding-block:var(--pad,90px);padding-inline-start:var(--fx,58px);background:var(--ground,#050506);color:var(--fg)}
.still .frame-box,.still .rise{will-change:auto}
.still .frame-box{position:relative;inset:auto}
.still .col{position:static;display:block;inline-size:auto}
.still .step{cursor:default}
.still .fill{transform:none}
.s-pic{inline-size:min(240px,calc(100% - 30px));aspect-ratio:16/10;margin:12px 0 0 30px;border-radius:6px;background:var(--hair)}
.is-narrow .still{grid-template-columns:minmax(0,1fr);row-gap:var(--g3,30px);padding-inline:var(--fx,20px)}
.is-narrow .still .frame-box{inline-size:100%}
.is-reduced .btn,.is-reduced .go{transition:none}

.sel{position:absolute;z-index:2;inset:0;pointer-events:none;opacity:0;will-change:opacity}
.sel-fill,.sel-x,.sel-y,.sel-h{position:absolute;inset-inline-start:0;inset-block-start:0;transform-origin:0 0;will-change:transform}
.sel-fill{inline-size:100%;block-size:100%;background:color-mix(in srgb,var(--accent,#ff6a1a) 14%,transparent)}
.sel-x{inline-size:100%;block-size:1.5px;margin-block-start:-.75px;background:var(--accent,#ff6a1a)}
.sel-y{inline-size:1.5px;block-size:100%;margin-inline-start:-.75px;background:var(--accent,#ff6a1a)}
.sel-h{inline-size:7px;block-size:7px;margin:-3.5px 0 0 -3.5px;border:1.5px solid var(--accent,#ff6a1a);background:var(--panel,#141416);box-sizing:border-box}

.is-empty>img,.is-empty>video{visibility:hidden}
.mock{position:absolute;inset:0;overflow:hidden;background:color-mix(in srgb,var(--pfg) 5%,var(--panel,#141416))}
.shot .mock{will-change:transform}
.mk{position:absolute;display:block}
.mk-card{background:color-mix(in srgb,var(--pfg) 8%,var(--panel,#141416));box-shadow:inset 0 0 0 1px var(--edge);border-radius:6px}
.mk-line{background:color-mix(in srgb,var(--pfg) 20%,var(--panel,#141416));border-radius:99px}
.mk-ink{background:color-mix(in srgb,var(--pfg) 62%,var(--panel,#141416));border-radius:99px}
.mk-tint{background:linear-gradient(135deg,color-mix(in srgb,var(--accent,#ff6a1a) 78%,var(--panel,#141416)),color-mix(in srgb,var(--accent,#ff6a1a) 22%,var(--panel,#141416)));border-radius:5px}
.mk-soft{background:linear-gradient(160deg,color-mix(in srgb,var(--pfg) 30%,var(--panel,#141416)),color-mix(in srgb,var(--pfg) 9%,var(--panel,#141416)));border-radius:5px}
.mk-dot{aspect-ratio:1;border-radius:50%;background:var(--accent,#ff6a1a)}
`;
  var NS = "http://www.w3.org/2000/svg";
  function glyph(paths, className) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 18 18");
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    for (const d of paths) {
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", d);
      svg.append(path);
    }
    return svg;
  }
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, mark, slot, href } = context;
    const glide = clamp(num(motion.glideMs, 80), 0, 200);
    const str = (path) => String(readAt(config, path) ?? "").trim();
    const has = (path) => Boolean(str(path));
    const acts = timeline(motion), act = Object.fromEntries(acts.map((a) => [a.id, a]));
    const still = reduced || viewH() < SHORT;
    const fontOf = (value, site, stack) => {
      const name = String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
      return name ? `"${name}", var(${site}, ${stack})` : `var(${site}, ${stack})`;
    };
    host.style.setProperty("--fb", fontOf(config.font?.body, "--site-font-body", SANS));
    host.style.setProperty("--fm", fontOf(config.font?.mono, "--site-font-mono", MONO));
    scope.add(() => {
      for (const name of ["--fb", "--fm"]) host.style.removeProperty(name);
      delete host.dataset.mode;
      delete host.dataset.act;
      delete host.dataset.current;
    });
    root.classList.toggle("is-reduced", Boolean(reduced));
    const tone = { ground: "#050506", light: "#f3f3f1", panel: "#141416", ink: "#111111", ...config.style || {} };
    const onGround = readable(tone.ground, tone.light, [tone.panel, tone.ink]);
    const onPanel = readable(tone.panel, tone.light, [tone.ink, tone.ground]);
    if (onGround) root.style.setProperty("--on-ground", onGround);
    if (onPanel) root.style.setProperty("--on-panel", onPanel);
    const emptyAt = (k) => {
      const entry = readAt(config, `steps.${k}.media`);
      const file = typeof Blob === "function" && entry?.file instanceof Blob;
      return !(file || typeof entry?.src === "string" && entry.src.trim());
    };
    const mockOf = (k) => {
      const mock = make("span", `mock mock-${k + 1}`);
      mock.setAttribute("aria-hidden", "true");
      for (const [x, y, w, h, kind] of MOCKS[k]) {
        const bit = make("span", `mk mk-${kind}`);
        bit.style.cssText = `left:${(x * 100).toFixed(1)}%;top:${(y * 100).toFixed(1)}%;width:${(w * 100).toFixed(1)}%${kind === "dot" ? "" : `;height:${(h * 100).toFixed(1)}%`}`;
        mock.append(bit);
      }
      return mock;
    };
    const pictureOf = (k, className) => {
      const box = slot(`steps.${k}.media`, { className });
      let mock = null;
      if (emptyAt(k)) {
        box.classList.add("is-empty");
        mock = mockOf(k);
        box.prepend(mock);
      }
      return { box, mock };
    };
    const frameOf = () => {
      const box = make("div", "frame-box"), frame2 = make("div", "frame"), dots = make("div", "dots"), tools = make("div", "tools"), screen = make("div", "screen");
      for (let i = 0; i < 3; i++) dots.append(make("span", "dot"));
      const lit = TOOLS.map((paths) => {
        const tool = make("span", "tool"), on = make("span", "tool-on"), lamp = glyph(paths, "tool-lit");
        tool.append(on, glyph(paths, "tool-icon"), lamp);
        tools.append(tool);
        return { on, lamp };
      });
      const pointer = make("span", "pointer"), ring = make("span", "ring");
      pointer.append(ring, make("span", "cursor"));
      const sel = {
        box: make("span", "sel"),
        fill: make("span", "sel-fill"),
        edges: [0, 1, 2, 3].map((i) => make("span", i < 2 ? "sel-x" : "sel-y")),
        handles: [0, 1, 2, 3].map(() => make("span", "sel-h"))
      };
      sel.box.append(sel.fill, ...sel.edges, ...sel.handles);
      for (const node of [dots, tools, pointer, sel.box]) node.setAttribute("aria-hidden", "true");
      frame2.append(dots, tools, screen);
      box.append(frame2);
      return { box, screen, pointer, ring, lit, sel };
    };
    const headOf = () => {
      const kicker2 = has("kicker") ? text("p", "kicker rise", "kicker") : null;
      const titleBox2 = make("div", "title-box rise");
      const title = mark(make("h2", "title"), "heading");
      title.id = "fsa-heading";
      const lines = str("heading").split("/").map((line) => line.trim()).filter(Boolean);
      lines.forEach((line, i) => {
        if (i) title.append(" ");
        title.append(make("span", "line", line));
      });
      titleBox2.append(title);
      const btns2 = make("div", "btns rise");
      const button = (key, className, arrow) => {
        if (!has(`${key}.label`)) return null;
        const link = href(`${key}.link`);
        const el = make(link ? "a" : "span", `btn ${className}`);
        if (link) el.setAttribute("href", link);
        el.append(text("span", "btn-label", `${key}.label`));
        if (arrow) el.append(glyph(["M3 9h11M10 4.8 14.2 9 10 13.2"], "go"));
        btns2.append(el);
        return el;
      };
      const second = button("secondary", "btn-2", false), first = button("primary", "btn-1", true);
      return { kicker: kicker2, titleBox: titleBox2, btns: btns2, links: [second, first].filter((el) => el?.localName === "a") };
    };
    const stepParts = (k, node) => {
      const base = `steps.${k}`;
      const bar = make("span", "bar"), fill = make("span", "fill");
      bar.setAttribute("aria-hidden", "true");
      bar.append(fill);
      const body = make("span", "body"), head = make("span", "head");
      const number = make("span", "num", String(k + 1).padStart(2, "0"));
      number.setAttribute("aria-hidden", "true");
      head.append(glyph(STEP_ICONS[k], "icon"), text("span", "name", `${base}.title`), number);
      body.append(head);
      const note = has(`${base}.text`) ? text("span", "text", `${base}.text`) : null;
      if (note) body.append(note);
      node.append(bar, body);
      return { k, node, bar, fill, body, note };
    };
    const set = (target2, name, value) => target2.style.setProperty(name, value);
    if (still) {
      root.classList.add("is-still");
      host.dataset.mode = "still";
      const wrap = make("section", "still");
      wrap.setAttribute("aria-labelledby", "fsa-heading");
      const frame2 = frameOf();
      frame2.screen.append(pictureOf(0, "shot").box, frame2.pointer);
      frame2.lit[TOOL_OF[0]].on.style.opacity = "1";
      frame2.lit[TOOL_OF[0]].lamp.style.opacity = "1";
      const col2 = make("div", "col");
      const { kicker: kicker2, titleBox: titleBox2, btns: btns2 } = headOf();
      const stepsBox2 = make("div", "steps-box"), list2 = make("ol", "steps");
      list2.setAttribute("aria-labelledby", "fsa-heading");
      const items = Array.from({ length: STEPS }, (_, k) => {
        const li = make("li"), node = make("div", `step step-${k + 1}`);
        const parts = stepParts(k, node);
        parts.body.append(pictureOf(k, "s-pic").box);
        li.append(node);
        list2.append(li);
        return li;
      });
      stepsBox2.append(list2);
      col2.append(...[kicker2, titleBox2, btns2, stepsBox2].filter(Boolean));
      wrap.append(frame2.box, col2);
      root.append(wrap);
      titleBox2.dataset.actBlock = "enter";
      stepsBox2.dataset.actBlock = "steps";
      items[STEPS - 1].dataset.actBlock = "leave";
      const place = () => {
        const W2 = root.clientWidth || 1, V2 = viewH(), narrow2 = W2 < NARROW;
        root.classList.toggle("is-narrow", narrow2);
        const fw = narrow2 ? 0.9 * W2 : 0.5 * W2, fh = fw * 11 / 16, gut = Math.max(0.06 * fw, narrow2 ? 24 : 28);
        set(wrap, "--fw", px(fw));
        set(wrap, "--fh", px(fh));
        set(wrap, "--fx", px(narrow2 ? 0.05 * W2 : 0.04 * W2));
        set(wrap, "--cw", px(narrow2 ? 0.9 * W2 : 0.34 * W2));
        set(wrap, "--gx", px(0.06 * W2));
        set(wrap, "--gut", px(gut));
        set(wrap, "--ts", px(clamp(gut - 12, 12, 18)));
        set(wrap, "--tg", px(Math.min(14, Math.max(4, (fh - 2 * gut - 5 * (clamp(gut - 12, 12, 18) + 10)) / 4))));
        set(wrap, "--hs", px(narrow2 ? clamp(0.068 * W2, 22, 32) : Math.max(20, Math.min(0.03 * W2, 42))));
        const unit = clamp(0.026 * V2, 12, 26);
        set(wrap, "--g1", px(unit * 0.8));
        set(wrap, "--g2", px(unit * 1.2));
        set(wrap, "--g3", px(unit * 1.5));
        set(wrap, "--pad", px(clamp(0.1 * V2, 48, 120)));
        const spot = SPOTS[0], sw = frame2.screen.clientWidth || fw - 2 * gut, sh = frame2.screen.clientHeight || fh - 2 * gut;
        frame2.pointer.style.transform = `translate3d(${px(spot[0] * sw)},${px(spot[1] * sh)},0)`;
      };
      place();
      const sizes2 = new ResizeObserver(() => place());
      sizes2.observe(root);
      scope.observe(sizes2);
      if (!reduced) scope.listen(window, "resize", () => {
        if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
      });
      const blockOf = { enter: titleBox2, steps: stepsBox2, leave: items[STEPS - 1] };
      const previewNode = { ready: titleBox2, "step-2": items[1], "step-3": items[2] };
      const topOf = (node) => node.getBoundingClientRect().top + window.scrollY;
      const blockTop = (node) => Math.min(Math.max(0, topOf(node) - viewH() * 0.1), maxScroll());
      return {
        refresh: place,
        reveal(path) {
          const m = /^steps\.(\d+)\./.exec(path);
          const k = m ? +m[1] : -1;
          const node = k === 0 && path.endsWith(".media") ? frame2.box : k >= 0 && items[k] ? items[k] : titleBox2;
          window.scrollTo({ top: blockTop(node), behavior: "instant" });
        },
        locate(id) {
          const node = previewNode[id] || blockOf[id];
          return node ? blockTop(node) : null;
        },
        setQuality(quality) {
          if (quality !== "static" && host.reduced === true) host.reduced = null;
        }
      };
    }
    const track = make("section", "track"), stage = make("div", "stage");
    track.setAttribute("aria-labelledby", "fsa-heading");
    const frame = frameOf();
    const shots = Array.from({ length: STEPS }, (_, k) => {
      const { box, mock } = pictureOf(k, "shot");
      frame.screen.append(box);
      return { box, img: mock || box.querySelector("img,video") };
    });
    frame.screen.append(frame.sel.box, frame.pointer);
    const col = make("div", "col"), colIn = make("div", "col-in");
    const { kicker, titleBox, btns, links } = headOf();
    const stepsBox = make("div", "steps-box rise"), list = make("ol", "steps");
    list.setAttribute("aria-labelledby", "fsa-heading");
    const steps = Array.from({ length: STEPS }, (_, k) => {
      const li = make("li"), node = make("button", `step step-${k + 1}`);
      node.type = "button";
      const parts = stepParts(k, node);
      li.append(node);
      list.append(li);
      return { ...parts, shift: 0 };
    });
    stepsBox.append(list);
    colIn.append(...[kicker, titleBox, btns, stepsBox].filter(Boolean));
    col.append(colIn);
    stage.append(frame.box, col);
    track.append(stage);
    root.append(track);
    frame.box.dataset.actBlock = "steps";
    titleBox.dataset.actBlock = "enter";
    stepsBox.dataset.actBlock = "leave";
    track.style.setProperty("--span", String(act.leave.start));
    const written = /* @__PURE__ */ new Map();
    const put = (node, prop, value) => {
      if (!node) return;
      let store = written.get(node);
      if (!store) {
        store = {};
        written.set(node, store);
      }
      if (store[prop] === value) return;
      store[prop] = value;
      if (prop.startsWith("--")) node.style.setProperty(prop, value);
      else node.style[prop] = value;
    };
    let W = 0, H = 0, V = 0, SW = 1, SH = 1, narrow = false, lite = false;
    const measure = () => {
      const keep = window.scrollY;
      W = stage.clientWidth || root.clientWidth || 1;
      H = stage.clientHeight || viewH();
      V = viewH();
      narrow = root.clientWidth < NARROW;
      root.classList.toggle("is-narrow", narrow);
      host.dataset.mode = narrow ? "narrow" : "pinned";
      colIn.style.transform = "";
      set(stage, "--hs", px(narrow ? clamp(0.068 * W, 22, 32) : Math.max(20, Math.min(0.03 * W, 42, 0.047 * H))));
      const unit = narrow ? clamp(0.02 * H, 9, 18) : clamp(0.026 * H, 11, 26);
      set(stage, "--g1", px(unit * 0.8));
      set(stage, "--g2", px(unit * 1.2));
      set(stage, "--g3", px(unit * 1.5));
      set(stage, "--sp", px(narrow ? 12 : clamp(0.018 * H, 12, 17)));
      set(stage, "--sg", px(narrow ? 7 : clamp(0.011 * H, 7, 10)));
      set(stage, "--cw", px(narrow ? 0.9 * W : 0.34 * W));
      set(stage, "--cx", px(narrow ? 0.05 * W : 0.6 * W));
      const colH = Math.max(1, colIn.offsetHeight);
      let fw, fh, fx, fy, sc;
      if (!narrow) {
        fw = 0.5 * W;
        fh = fw * 11 / 16;
        if (fh > 0.86 * H) {
          fh = 0.86 * H;
          fw = fh * 16 / 11;
        }
        fx = 0.04 * W;
        fy = (H - fh) / 2;
        sc = clamp((H - 2 * Math.max(20, 0.05 * H)) / colH, 0.62, 1);
      } else {
        const pad = Math.max(14, 0.03 * H), gap = Math.max(14, 0.022 * H);
        fw = 0.9 * W;
        fh = fw * 11 / 16;
        const spare = H - 2 * pad - gap - colH;
        if (spare < fh) {
          fh = Math.max(0.56 * W * 11 / 16, spare);
          fw = fh * 16 / 11;
        }
        fx = (W - fw) / 2;
        fy = pad;
        const cy = pad + fh + gap;
        set(stage, "--cy", px(cy));
        sc = clamp((H - pad - cy) / colH, 0.62, 1);
      }
      set(stage, "--fw", px(fw));
      set(stage, "--fh", px(fh));
      set(stage, "--fx", px(fx));
      set(stage, "--fy", px(fy));
      const gut = Math.max(0.06 * fw, narrow ? 24 : 28), ts = clamp(gut - 12, 12, 18);
      set(stage, "--gut", px(gut));
      set(stage, "--ts", px(ts));
      set(stage, "--tg", px(Math.min(14, Math.max(4, (fh - 2 * gut - 5 * (ts + 10)) / 4))));
      colIn.style.transform = sc < 0.999 ? `scale(${sc.toFixed(4)})` : "";
      SW = Math.max(1, frame.screen.clientWidth || fw - 2 * gut);
      SH = Math.max(1, frame.screen.clientHeight || fh - 2 * gut);
      for (const step of steps) step.shift = step.note ? (step.note.offsetHeight + TEXT_GAP) / 2 : 0;
      written.clear();
      if (Math.abs(window.scrollY - keep) > 0.5) window.scrollTo({ top: keep, behavior: "instant" });
    };
    const within = (x, id) => segment(x, act[id].start, act[id].end);
    const actAt = (x) => {
      for (const a of acts) if (x < a.end - 4e-3) return a.id;
      return acts[acts.length - 1].id;
    };
    const reach = (k, q) => k <= 0 ? 1 : k >= STEPS ? 0 : inOutCubic(segment(q - k, 0, TURN));
    const openOf = (k, q) => reach(k, q) - reach(k + 1, q);
    const rise = (node, t, dist) => {
      put(node, "transform", t >= 0.9999 ? "none" : `translate3d(0,${px(dist * (1 - t))},0)`);
      put(node, "opacity", fix(t));
    };
    const dragOf = (k, q) => {
      const t = segment(q - k, k === 0 ? 0.06 : TURN + 0.04, 0.94);
      return t * t * (3 - 2 * t);
    };
    const spotAt = (q) => {
      let [x, y] = SPOTS[0];
      for (let k = 0; k < STEPS; k++) {
        if (k > 0) {
          const raw = segment(q - k, 0.02, TURN);
          if (raw <= 0) break;
          const t = lite ? raw >= 0.5 ? 1 : 0 : inOutCubic(raw), u = 1 - t;
          const a = END[k - 1], b = SPOTS[k], c = BENDS[k];
          x = u * u * a[0] + 2 * u * t * c[0] + t * t * b[0];
          y = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1];
          if (raw < 1) break;
        }
        const d = dragOf(k, q);
        if (d <= 0) break;
        x = SPOTS[k][0] + DRAG[k][0] * d;
        y = SPOTS[k][1] + DRAG[k][1] * d;
        if (d < 1) break;
      }
      return [x * SW, y * SH];
    };
    const drawSel = (q) => {
      const sel = frame.sel, k = Math.min(STEPS - 1, Math.max(0, Math.floor(q)));
      let at = -1, d = 0, o = 0;
      const now = dragOf(k, q);
      if (now > 0) {
        at = k;
        d = now;
        o = 1;
      } else if (k > 0) {
        at = k - 1;
        d = 1;
        o = 1 - segment(q - k, 0, TURN * 0.6);
      }
      put(sel.box, "opacity", at < 0 ? "0" : fix(o));
      if (at < 0 || o <= 1e-3) return;
      const [sx, sy] = SPOTS[at], ex = sx + DRAG[at][0] * d, ey = sy + DRAG[at][1] * d;
      const x0 = Math.min(sx, ex) * SW, x1 = Math.max(sx, ex) * SW, y0 = Math.min(sy, ey) * SH, y1 = Math.max(sy, ey) * SH;
      const fx = Math.max(5e-4, (x1 - x0) / SW).toFixed(4), fy = Math.max(5e-4, (y1 - y0) / SH).toFixed(4);
      put(sel.fill, "transform", `translate3d(${px(x0)},${px(y0)},0) scale(${fx},${fy})`);
      put(sel.edges[0], "transform", `translate3d(${px(x0)},${px(y0)},0) scaleX(${fx})`);
      put(sel.edges[1], "transform", `translate3d(${px(x0)},${px(y1)},0) scaleX(${fx})`);
      put(sel.edges[2], "transform", `translate3d(${px(x0)},${px(y0)},0) scaleY(${fy})`);
      put(sel.edges[3], "transform", `translate3d(${px(x1)},${px(y0)},0) scaleY(${fy})`);
      [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].forEach(([hx, hy], i) => put(sel.handles[i], "transform", `translate3d(${px(hx)},${px(hy)},0)`));
    };
    let current = -1, lastQ = 0;
    const render = (s2) => {
      host.dataset.act = actAt(s2);
      const e = (a, b) => outCubic(segment(s2, a, b));
      rise(frame.box, e(0.2, 0.85), RISE);
      rise(kicker, e(0.32, 0.8), LIFT);
      rise(titleBox, e(0.38, 0.86), LIFT);
      rise(btns, e(0.46, 0.9), LIFT);
      rise(stepsBox, e(0.52, 0.92), LIFT);
      const q = within(s2, "steps") * STEPS;
      lastQ = q;
      for (let k = 0; k < STEPS; k++) {
        const { box, img } = shots[k], r = reach(k, q), next = reach(k + 1, q);
        const clip = (1 - r) * 100;
        put(box, "clipPath", clip <= 0.01 ? "none" : `inset(${clip.toFixed(2)}% 0 0 0)`);
        put(box, "visibility", r <= 5e-4 || next >= 0.9995 ? "hidden" : "visible");
        let z = 1;
        if (!lite) z = (k === 0 ? 1 + ZOOM * (1 - e(0.2, 0.95)) : 1 + ZOOM * (1 - r)) + HOLD * (1 - segment(q - k, 0, 1));
        put(img, "transform", z <= 1.0001 ? "none" : `scale(${z.toFixed(4)})`);
      }
      const [x, y] = spotAt(q);
      put(frame.pointer, "transform", `translate3d(${px(x)},${px(y)},0)`);
      drawSel(q);
      const at = q < 1 ? 0 : Math.min(STEPS - 1, Math.floor(q));
      const ripple = at === 0 ? segment(s2, 0.8, 1) : segment(q - at, TURN, TURN + 0.14);
      put(frame.ring, "opacity", ripple > 0 && ripple < 1 ? fix(0.75 * (1 - ripple)) : "0");
      put(frame.ring, "transform", ripple > 0 && ripple < 1 ? `scale(${(1 + 1.6 * ripple).toFixed(3)})` : "none");
      let best = 0, top = -1;
      for (const step of steps) {
        const { k } = step, o = openOf(k, q);
        if (o > top) {
          top = o;
          best = k;
        }
        put(step.node, "opacity", fix(0.55 + 0.45 * o));
        const shift = step.shift * (1 - o);
        put(step.body, "transform", shift < 0.05 ? "none" : `translate3d(0,${px(shift)},0)`);
        if (step.note) put(step.note, "clipPath", o >= 0.999 ? "none" : `inset(0 0 ${((1 - o) * 100).toFixed(2)}% 0)`);
        put(step.bar, "opacity", fix(o));
        const line = segment(q - k, 0, 1);
        put(step.fill, "transform", line >= 0.9999 ? "none" : `scaleY(${line.toFixed(4)})`);
        const tool = frame.lit[TOOL_OF[k]];
        put(tool.on, "opacity", fix(o));
        put(tool.lamp, "opacity", fix(o));
      }
      if (best !== current) {
        steps[current]?.node.removeAttribute("aria-current");
        steps[best].node.setAttribute("aria-current", "step");
        current = best;
        host.dataset.current = String(best);
      }
    };
    const read = () => clamp((V - track.getBoundingClientRect().top) / Math.max(1, H), 0, act.leave.end + 0.1);
    let s = 0, target = 0, chase = null, primed = false, visible = true;
    const halt = () => {
      chase?.();
      chase = null;
    };
    const snap = () => {
      halt();
      target = read();
      s = target;
      primed = true;
      render(s);
    };
    const onScroll = () => {
      target = read();
      if (!visible) {
        halt();
        s = target;
        return;
      }
      if (!primed || glide <= 0 || Math.abs(target - s) > 1.2) {
        halt();
        primed = true;
        s = target;
        render(s);
        sample();
        return;
      }
      if (chase) return;
      chase = scope.loop((_, delta) => {
        s = approach(s, target, delta, glide);
        if (Math.abs(s - target) < 5e-4) {
          s = target;
          halt();
        }
        render(s);
      });
      sample();
    };
    let sampled = false;
    const setLite = (on) => {
      lite = on;
      root.classList.toggle("is-lite", on);
      written.clear();
      if (primed) render(s);
    };
    const sample = () => {
      if (sampled || s < act.steps.start || s > act.leave.start) return;
      sampled = true;
      let sum = 0, frames = 0, began = 0;
      const stop = scope.loop((time, delta) => {
        if (!began) {
          began = time;
          return;
        }
        sum += delta;
        frames++;
        if (time - began > 1500) {
          stop();
          if (frames && sum / frames > LITE_MS) setLite(true);
        }
      });
    };
    measure();
    passProgress(scope, track, onScroll, { smooth: 0 });
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const was = visible;
        visible = entry.isIntersecting;
        if (visible && !was) snap();
      }
    }, { rootMargin: "25% 0px" });
    seen.observe(track);
    scope.observe(seen);
    const relayout = () => {
      measure();
      snap();
    };
    let known = `${root.clientWidth}x${viewH()}`;
    const check = () => {
      const now = `${root.clientWidth}x${viewH()}`;
      if (now === known) return;
      known = now;
      if (viewH() < SHORT) {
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
    snap();
    const scrollFor = (at) => track.getBoundingClientRect().top + window.scrollY - V + at * H;
    const inAct = (name, at) => act[name].start + at * (act[name].end - act[name].start);
    const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
    const locate = (id) => {
      const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
      if (!act[name] || at === void 0) return null;
      return Math.min(Math.max(0, scrollFor(inAct(name, at))), maxScroll());
    };
    const goTo = (at, smooth = false) => {
      window.scrollTo({ top: Math.min(Math.max(0, scrollFor(at)), maxScroll()), behavior: smooth ? "smooth" : "instant" });
      if (!smooth) snap();
    };
    const middleS = (k) => inAct("steps", middleOf(k));
    const readyS = inAct("enter", ACT_FOCUS.enter);
    const inside = (el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.top >= 0 && r.bottom <= viewH() && r.left >= 0 && r.right <= root.clientWidth + 1;
    };
    const settled = () => s >= inAct("enter", 0.9) - 1e-3 && s <= act.leave.start + 1e-3;
    for (const step of steps) {
      scope.listen(step.node, "click", () => goTo(middleS(step.k), true));
      scope.listen(step.node, "focus", () => scope.frame(() => {
        if (!settled() || !inside(step.node)) goTo(middleS(step.k));
      }));
    }
    for (const link of links) scope.listen(link, "focus", () => scope.frame(() => {
      if (!settled() || !inside(link)) goTo(readyS);
    }));
    scope.listen(list, "keydown", (event) => {
      const at = steps.findIndex(({ node }) => node === root.getRootNode().activeElement);
      if (at < 0) return;
      const next = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: STEPS - 1 }[event.key];
      if (next === void 0) return;
      event.preventDefault();
      steps[clamp(next, 0, STEPS - 1)].node.focus();
    });
    return {
      refresh() {
        known = `${root.clientWidth}x${viewH()}`;
        relayout();
      },
      reveal(path) {
        const m = /^steps\.(\d+)\./.exec(path);
        goTo(m && +m[1] < STEPS ? middleS(+m[1]) : readyS);
      },
      locate,
      setQuality(quality) {
        if (quality === "static") {
          host.reduced = true;
          return;
        }
        setLite(quality === "simplified");
      }
    };
  }

  // components/framed-steps-accordion-pin/src/index.js
  var defaults = {
    "kicker": "How it works",
    "heading": "Describe it. / Adjust it. / Send it anywhere.",
    "secondary": {
      "label": "Watch the demo",
      "link": "#"
    },
    "primary": {
      "label": "Start free",
      "link": "#"
    },
    "steps": [
      {
        "title": "Describe it",
        "text": "Write what you need in a sentence: a launch post, a shelf card, a menu. Paperkite drafts it with your brand kit.",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221000%22%20viewBox%3D%220%200%201600%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22360%22%20r%3D%22160%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20660%20C%20352%20520%2C%20672%20580%2C%20960%20640%20S%201408%20540%2C%201600%20600%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20800%20C%20480%20700%2C%20960%20900%2C%201600%20760%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20800%201000%20C%20832%20920%2C%20927.9999999999999%20860%2C%20992%20820%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "title": "Adjust it",
        "text": "Swap the headline, move the logo, change a colour. Every layer stays editable, no design skills needed.",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221000%22%20viewBox%3D%220%200%201600%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22880.0000000000001%22%20cy%3D%22360%22%20r%3D%22160%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20660%20C%20352%20520%2C%20672%20580%2C%20960%20640%20S%201408%20540%2C%201600%20600%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20800%20C%20480%20700%2C%20960%20900%2C%201600%20760%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20800%201000%20C%20832%20920%2C%20927.9999999999999%20860%2C%20992%20820%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "title": "Send it anywhere",
        "text": "Resize for every channel in one click, then export or send it straight to review.",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221000%22%20viewBox%3D%220%200%201600%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22360%22%20r%3D%22160%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20660%20C%20352%20520%2C%20672%20580%2C%20960%20640%20S%201408%20540%2C%201600%20600%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20800%20C%20480%20700%2C%20960%20900%2C%201600%20760%20L%201600%201000%20L%200%201000%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20800%201000%20C%20832%20920%2C%20927.9999999999999%20860%2C%20992%20820%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2225%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      }
    ],
    "style": {
      "ground": "#050506",
      "light": "#f3f3f1",
      "panel": "#141416",
      "accent": "#ff6a1a",
      "ink": "#111111"
    },
    "motion": {
      "perStep": 0.8,
      "glideMs": 80
    },
    "font": {
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-framed-steps-accordion-pin",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 20 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "secondary.label", "maxLength": 18 }, { "path": "primary.label", "maxLength": 18 }, { "path": "steps.0.title", "maxLength": 24, "required": true }, { "path": "steps.0.text", "maxLength": 160 }, { "path": "steps.1.title", "maxLength": 24, "required": true }, { "path": "steps.1.text", "maxLength": 160 }, { "path": "steps.2.title", "maxLength": 24, "required": true }, { "path": "steps.2.text", "maxLength": 160 }],
    links: [{ "path": "secondary.link", "maxLength": 300 }, { "path": "primary.link", "maxLength": 300 }],
    slots: [{ "path": "steps.0.media", "width": 1600, "height": 1e3, "fit": "cover", "resize": false }, { "path": "steps.1.media", "width": 1600, "height": 1e3, "fit": "cover", "resize": false }, { "path": "steps.2.media", "width": 1600, "height": 1e3, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.perStep", "type": "range", "min": 0.6, "max": 1 }, { "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
