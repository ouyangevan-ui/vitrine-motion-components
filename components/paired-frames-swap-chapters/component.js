/*! paired-frames-swap-chapters · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var PairedFramesSwapChapters = (() => {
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

  // components/paired-frames-swap-chapters/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/paired-frames-swap-chapters/src/runtime/scope.js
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

  // components/paired-frames-swap-chapters/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/paired-frames-swap-chapters/src/runtime/media.js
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

  // components/paired-frames-swap-chapters/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/paired-frames-swap-chapters/src/runtime/form.js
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

  // components/paired-frames-swap-chapters/src/runtime/element.js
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

  // components/paired-frames-swap-chapters/src/runtime/ease.js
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

  // components/paired-frames-swap-chapters/src/runtime/scroll-progress.js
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

  // components/paired-frames-swap-chapters/src/tones.js
  var parseHex = (value) => {
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  };
  var lin = (v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  var lum = (c) => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  var contrast = (a, b) => {
    const x = lum(a), y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  var mix = (a, b, t) => a.map((v, i) => Math.round(v * t + b[i] * (1 - t)));
  var hex = (c) => "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
  var MUTED = { from: 0.62, min: 4.6 };
  var SOFT = { from: 0.8, min: 7 };
  var ACCENT_MIN = 4.5;
  var shade = (T, S, { from, min }) => {
    for (let t = from; t < 1; t += 0.02) {
      const c = mix(T, S, t);
      if (contrast(c, S) >= min) return c;
    }
    return T;
  };
  var paletteOf = (motion) => motion?.palette === "brand" ? "brand" : "theme";
  function resolveColors(style = {}, palette = "theme") {
    const brand = palette === "brand";
    const P = parseHex(style.paper), I = parseHex(style.ink), B = parseHex(style.brand), A = parseHex(style.accent);
    const S = brand ? B : P;
    const stageVar = brand ? "var(--brand,#f1f0ec)" : "var(--paper,#f1f0ec)";
    if (!S || !I || brand && !P) {
      const tc2 = "var(--ink,#151517)";
      const cm = (n) => `color-mix(in srgb,${tc2} ${n}%,${stageVar})`;
      return { st: stageVar, tc: tc2, mu: cm(62), so: cm(80), ln: cm(14), dt: cm(24), ac: "var(--accent,#3b5bdb)", from: { text: "ink", accent: "raw" } };
    }
    let T = I, text = "ink";
    if (brand) {
      const options = [["ink", I], ["paper", P]].sort((x, y) => contrast(y[1], S) - contrast(x[1], S));
      [text, T] = options[0];
      if (contrast(T, S) < 4.5) {
        const ends = [["black", [0, 0, 0]], ["white", [255, 255, 255]]].sort((x, y) => contrast(y[1], S) - contrast(x[1], S));
        if (contrast(ends[0][1], S) > contrast(T, S)) [text, T] = ends[0];
      }
    }
    let ac = "var(--accent,#3b5bdb)", accent = "raw";
    if (A && contrast(A, S) < ACCENT_MIN) {
      let c = T;
      for (let t = 0.1; t <= 1.0001; t += 0.05) {
        const m = mix(T, A, t);
        if (contrast(m, S) >= ACCENT_MIN) {
          c = m;
          break;
        }
      }
      ac = hex(c);
      accent = "mixed";
    }
    const tc = text === "ink" ? "var(--ink,#151517)" : text === "paper" ? "var(--paper,#f1f0ec)" : hex(T);
    return {
      st: stageVar,
      tc,
      mu: hex(shade(T, S, MUTED)),
      so: hex(shade(T, S, SOFT)),
      ln: hex(mix(T, S, 0.14)),
      dt: hex(mix(T, S, 0.24)),
      ac,
      from: { text, accent }
    };
  }

  // components/paired-frames-swap-chapters/src/effect.js
  var ITEMS = 3;
  var NARROW = 720;
  var SHORT = 520;
  var DOCK = 0.35;
  var HOLD_LAST = 0.1;
  var REACH = 0.05;
  var LEAD = 0.05;
  var BETWEEN = 0.12;
  var LITE_MS = 28;
  var TIP = 0.8;
  var TIP_N = 0.86;
  var RULE = 0.14;
  var NODE_PX = 36;
  var PAN = 0.06;
  var ZOOM = 1.14;
  var ZOOM_SMALL = 0.1;
  var ZOOM_LEAVE = 0.2;
  var LAG = 0.1;
  var CAP_HANDOFF = 0.06;
  var num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  var viewH = () => document.documentElement.clientHeight || window.innerHeight;
  var maxScroll = () => Math.max(0, (document.scrollingElement || document.documentElement).scrollHeight - viewH());
  var px = (n) => `${n.toFixed(1)}px`;
  var headSeq = 0;
  var fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var mixBox = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t) });
  var swapOf = (motion) => clamp(num(motion?.swap, 0.35), 0.2, 0.6);
  var glideOf = (motion) => clamp(num(motion?.glideMs, 80), 0, 200);
  var ACT_FOCUS = { enter: 0.95, dock: 0.95, chapters: 0.5, leave: 0.05 };
  var PREVIEWS = [
    {
      id: "docked",
      act: "dock",
      at: 0.95,
      label: "",
      note: ""
    },
    {
      id: "second",
      act: "chapters",
      at: 0.5,
      label: "",
      note: ""
    }
  ];
  var SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
  var css = `
:host{--fd:${SANS};--fb:${SANS}}
.pf{position:relative;overflow-x:clip;padding-block:var(--pt,112px) var(--pb,90px);background:var(--st,#f1f0ec);color:var(--tc,#151517);
  font-family:var(--fb);font-weight:400;
  border:0 solid;border-color:var(--brand,#f1f0ec) var(--paper,#f1f0ec) var(--ink,#151517) var(--accent,#3b5bdb);outline:0 solid var(--frame,#dcdad3)}
.intro{position:relative;z-index:3;margin:0;inline-size:var(--iw,518px)}
.kicker{margin:0 0 14px;font-size:var(--ks,12px);line-height:1.3;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--mu,#696868);overflow-wrap:anywhere}
.heading{margin:0;font-family:var(--fd);font-weight:500;font-size:var(--hs,46px);line-height:1.08;letter-spacing:-.02em;text-wrap:balance;overflow-wrap:anywhere}
.stage{position:relative;display:flex;align-items:flex-start}
.rail{position:sticky;z-index:2;inset-block-start:var(--rt,112px);flex:none;margin-inline-start:var(--gx,86px);inline-size:var(--rw,518px);block-size:var(--rh,676px)}
.band-bg{display:none}
.group{position:absolute;inset-block-start:var(--gy,166px);inset-inline-start:var(--gl,0px);inline-size:var(--bw,374px);block-size:var(--bh,468px)}
.frame{position:absolute;inset-block-start:0;inset-inline-start:0;inline-size:var(--bw,374px);block-size:var(--bh,468px);transform-origin:0 0;
  background:var(--frame,#dcdad3);box-shadow:0 0 0 10px var(--st,#f1f0ec);will-change:transform,opacity}

.frame>img,.frame>video{transform:translate3d(0,var(--py,0px),0) scale(var(--pz,1));will-change:transform}
.f0{z-index:1}.f1{z-index:2}.f2{z-index:3}
.meta{position:absolute;z-index:4;inset-block-start:var(--my,648px);inset-inline-start:var(--gl,0px);inline-size:var(--mw,432px);
  display:flex;align-items:center;gap:16px;min-block-size:20px}
.caps{display:grid;flex:1 1 auto;min-inline-size:0}
.caps>.cap{grid-area:1/1}
.cap{margin:0;font-size:var(--cs,14px);line-height:1.4;letter-spacing:.01em;color:var(--mu,#696868);overflow-wrap:anywhere}
.dots{display:flex;flex:none;gap:7px;margin-inline-start:auto}
.dot{position:relative;inline-size:7px;block-size:7px;border-radius:50%;background:var(--dt,#c8c7c4)}
.dot::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--ac,#3b5bdb);opacity:var(--on,0)}
.text{position:relative;flex:none;margin-inline-start:var(--tx,115px);inline-size:var(--tw,605px);padding-block:var(--tpt,0px) var(--tpb,0px)}
.chapter+.chapter{margin-block-start:var(--cg,108px)}
.chapter.c3{margin-block-start:calc(var(--cg,108px) + var(--c3x,0px))}
.num{margin:0 0 12px;font-size:14px;line-height:1.3;font-weight:600;letter-spacing:.08em;color:var(--ac,#3b5bdb);font-variant-numeric:tabular-nums}
.title{margin:0;font-family:var(--fd);font-weight:500;font-size:var(--ts,37px);line-height:1.1;letter-spacing:-.015em;overflow-wrap:anywhere}
.lede{margin:14px 0 0;max-inline-size:34em;font-size:var(--ls,19px);line-height:1.5;overflow-wrap:anywhere}
.points{list-style:none;margin:22px 0 0;padding:0}
.point{position:relative;padding-block:12px 13px;border-block-start:1px solid transparent}

.point::before,.point::after{content:"";position:absolute;inset-inline:0;inset-block-start:-1px;block-size:1px;transform-origin:0 50%;transform:scaleX(var(--r,1));pointer-events:none}
.point::before{background:var(--ln,#d4d3d0)}
.point::after{background:var(--ac,#3b5bdb);opacity:var(--rt,0)}

.thread{position:absolute;inset-block-start:var(--thy,0px);inset-inline-start:var(--thx,-32px);inline-size:0;block-size:var(--thh,0px);pointer-events:none}
.thread::before{content:"";position:absolute;inset-block:0;inset-inline-start:-.5px;inline-size:1px;background:var(--ln,#d4d3d0)}
.thread-ink{position:absolute;inset-block:0;inset-inline-start:-1px;inline-size:2px;background:var(--ac,#3b5bdb);transform-origin:50% 0;transform:scaleY(var(--th,1));will-change:transform}
.node{position:absolute;inset-block-start:var(--ny,0px);inset-inline-start:-6px;inline-size:12px;block-size:12px;margin-block-start:-6px;border-radius:50%;
  background:var(--st,#f1f0ec);box-shadow:inset 0 0 0 1.5px var(--ln,#d4d3d0)}
.node::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--ac,#3b5bdb);transform:scale(var(--n,1));opacity:var(--n,1)}
.is-narrow .thread{display:none}
.band-bar{display:none}
.pname{margin:0;font-size:var(--ns,16px);line-height:1.35;font-weight:600;overflow-wrap:anywhere}
.ptext{margin:3px 0 0;font-size:var(--ps,16px);line-height:1.5;color:var(--so,#414141);overflow-wrap:anywhere}
.is-moving .intro{will-change:transform,opacity}

.is-narrow .intro{margin-inline:var(--gx,20px);margin-block-end:var(--ig,16px);inline-size:auto}
.is-narrow .stage{flex-direction:column;align-items:stretch}
.is-narrow .rail{inset-block-start:0;margin-inline-start:0;inline-size:auto}
.is-narrow .band-bg{display:block;position:absolute;inset:0;background:var(--st,#f1f0ec);border-block-end:1px solid var(--ln,#d4d3d0)}
.is-narrow .band-bar{display:block;position:absolute;inset-inline:0;inset-block-end:-1px;block-size:3px;background:var(--ac,#3b5bdb);transform-origin:0 50%;transform:scaleX(var(--bp,1));will-change:transform}
.is-narrow .text{margin-inline:var(--gx,20px);inline-size:auto}
.is-narrow .lede{max-inline-size:none}

.is-still .intro{margin-inline-start:var(--gx,86px)}
.srows{margin-block-start:var(--sg,72px)}
.srow{display:grid;grid-template-columns:var(--sw,374px) var(--tw,605px);column-gap:var(--sc,288px);align-items:start;padding-inline-start:var(--gx,86px)}
.srow+.srow{margin-block-start:var(--cg,96px)}
.sfig{margin:0;min-inline-size:0}
.spic{inline-size:100%;aspect-ratio:4/5;background:var(--frame,#dcdad3)}
.sfig .cap{margin-block-start:12px}
.stext{min-inline-size:0}
.is-narrow .srow{grid-template-columns:minmax(0,1fr);row-gap:22px;padding-inline:var(--gx,20px)}
.is-narrow .sfig{inline-size:min(100%,var(--sw,300px))}
`;
  var typeVars = (W, narrow) => narrow ? { "--hs": clamp(0.075 * W, 24, 34), "--ts": clamp(0.065 * W, 22, 28), "--ls": "16px", "--ns": "15px", "--ps": "15px", "--cs": "13px", "--ks": "12px" } : { "--hs": clamp(0.032 * W, 28, 46), "--ts": clamp(0.026 * W, 24, 38), "--ls": px(clamp(0.0132 * W, 17, 19)), "--ns": "16px", "--ps": "16px", "--cs": "14px", "--ks": "12px" };
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, slot } = context;
    const glide = glideOf(motion), swapLen = swapOf(motion);
    const str = (path) => String(readAt(config, path) ?? "").trim();
    const has = (path) => Boolean(str(path));
    const still = reduced || viewH() < SHORT;
    const fontName = (value) => String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
    const roles = [["--fd", config.font?.display, "display"], ["--fb", config.font?.body, "body"]];
    for (const [prop, value, role] of roles) {
      const name = fontName(value);
      host.style.setProperty(prop, name ? `"${name}", var(--site-font-${role}, ${SANS})` : `var(--site-font-${role}, ${SANS})`);
    }
    scope.add(() => {
      for (const [prop] of roles) host.style.removeProperty(prop);
      delete host.dataset.mode;
      delete host.dataset.act;
      delete host.dataset.current;
      delete host.dataset.palette;
      delete host.dataset.ink;
      delete host.dataset.accent;
    });
    root.classList.toggle("is-reduced", Boolean(reduced));
    const section = make("section", "pf");
    const palette = paletteOf(motion);
    const tones = resolveColors(config.style, palette);
    for (const key of ["st", "tc", "mu", "so", "ln", "dt", "ac"]) section.style.setProperty(`--${key}`, tones[key]);
    root.classList.toggle("is-brand", palette === "brand");
    host.dataset.palette = palette;
    host.dataset.ink = tones.from.text;
    host.dataset.accent = tones.from.accent;
    const intro = make("header", "intro");
    intro.dataset.actBlock = "enter";
    if (has("kicker")) intro.append(text("p", "kicker", "kicker"));
    if (has("heading")) {
      const head = text("h2", "heading", "heading");
      head.id = `pfsc-heading-${++headSeq}`;
      section.setAttribute("aria-labelledby", head.id);
      intro.append(head);
    }
    const chapterText = (k, className) => {
      const base = `chapters.${k}`;
      const el = make("article", className);
      const number = make("p", "num", String(k + 1).padStart(2, "0"));
      number.setAttribute("aria-hidden", "true");
      el.append(number);
      const title = has(`${base}.title`) ? text("h3", "title", `${base}.title`) : null;
      if (title) el.append(title);
      if (has(`${base}.intro`)) el.append(text("p", "lede", `${base}.intro`));
      const list = make("ul", "points");
      for (let n = 1; n <= 3; n++) {
        if (!has(`${base}.p${n}`)) continue;
        const li = make("li", "point");
        li.append(text("h4", "pname", `${base}.p${n}`));
        if (has(`${base}.t${n}`)) li.append(text("p", "ptext", `${base}.t${n}`));
        list.append(li);
      }
      if (list.childElementCount) el.append(list);
      return { el, title: title || number };
    };
    const captionOf = (k) => has(`chapters.${k}.caption`) ? text("p", "cap", `chapters.${k}.caption`) : null;
    if (still) {
      root.classList.add("is-still");
      host.dataset.mode = "still";
      const rowsBox = make("div", "srows");
      const rows2 = Array.from({ length: ITEMS }, (_, k) => {
        const row = make("div", `srow srow-${k + 1}`);
        const fig = make("figure", "sfig");
        fig.append(slot(`chapters.${k}.media`, { className: "spic" }));
        const cap = captionOf(k);
        if (cap) {
          const holder = make("figcaption", "caps");
          holder.append(cap);
          fig.append(holder);
        }
        const words2 = chapterText(k, "stext");
        row.append(fig, words2.el);
        rowsBox.append(row);
        return { row, fig };
      });
      rows2[0].fig.dataset.actBlock = "dock";
      rows2[1].row.dataset.actBlock = "chapters";
      rows2[ITEMS - 1].row.dataset.actBlock = "leave";
      section.append(intro, rowsBox);
      root.append(section);
      const place = () => {
        const W2 = root.clientWidth || 1, V2 = viewH(), narrow2 = W2 < NARROW;
        root.classList.toggle("is-narrow", narrow2);
        const set2 = (name, value) => section.style.setProperty(name, typeof value === "number" ? px(value) : value);
        const gx = narrow2 ? Math.max(16, 0.05 * W2) : 0.06 * W2;
        set2("--gx", gx);
        set2("--pt", Math.max(48, (narrow2 ? 0.08 : 0.12) * V2));
        set2("--pb", Math.max(48, 0.1 * V2));
        set2("--iw", narrow2 ? W2 - 2 * gx : 0.42 * W2);
        for (const [name, value] of Object.entries(typeVars(W2, narrow2))) set2(name, value);
        set2("--sw", narrow2 ? Math.min(W2 - 2 * gx, 320) : 0.26 * W2);
        set2("--tw", narrow2 ? "minmax(0,1fr)" : px(0.42 * W2));
        set2("--sc", 0.18 * W2);
        set2("--sg", clamp(0.08 * V2, 40, 96));
        set2("--cg", clamp(0.1 * V2, 56, 120));
      };
      place();
      const sizes2 = new ResizeObserver(() => place());
      sizes2.observe(root);
      scope.observe(sizes2);
      if (!reduced) scope.listen(window, "resize", () => {
        if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
      });
      const blocks = { enter: intro, dock: rows2[0].fig, chapters: rows2[1].row, leave: rows2[ITEMS - 1].row };
      const previewNode = { docked: rows2[0].fig, second: rows2[1].row };
      const topOf = (node) => node.getBoundingClientRect().top + window.scrollY;
      const blockTop = (node) => Math.max(0, topOf(node) - viewH() * 0.1);
      return {
        refresh: place,
        reveal(path) {
          const m = /^chapters\.(\d+)\./.exec(path);
          const node = m && rows2[+m[1]] ? rows2[+m[1]].row : intro;
          window.scrollTo({ top: Math.min(blockTop(node), maxScroll()), behavior: "instant" });
        },
        locate(id) {
          const node = previewNode[id] || blocks[id];
          return node ? Math.min(blockTop(node), maxScroll()) : null;
        },
        setQuality(quality) {
          if (quality !== "static" && host.reduced === true) host.reduced = null;
        }
      };
    }
    const stage = make("div", "stage");
    const rail = make("div", "rail");
    const bandBg = make("div", "band-bg");
    bandBg.setAttribute("aria-hidden", "true");
    const group = make("div", "group");
    group.dataset.actBlock = "dock";
    const frames = Array.from({ length: ITEMS }, (_, k) => {
      const el = slot(`chapters.${k}.media`, { className: `frame f${k}` });
      group.append(el);
      return { k, el };
    });
    const meta = make("div", "meta");
    const capsBox = make("div", "caps");
    const caps = [];
    for (let k = 0; k < ITEMS; k++) {
      const cap = captionOf(k);
      if (cap) {
        capsBox.append(cap);
        caps.push({ k, el: cap });
      }
    }
    const dotsBox = make("div", "dots");
    dotsBox.setAttribute("aria-hidden", "true");
    const dots = Array.from({ length: ITEMS }, () => {
      const dot = make("span", "dot");
      dotsBox.append(dot);
      return dot;
    });
    meta.append(capsBox, dotsBox);
    rail.append(bandBg, group, meta);
    const words = make("div", "text");
    const chapters = Array.from({ length: ITEMS }, (_, k) => {
      const made = chapterText(k, `chapter c${k + 1}`);
      words.append(made.el);
      return { k, ...made, top: 0, height: 0 };
    });
    chapters[1].el.dataset.actBlock = "chapters";
    const thread = make("div", "thread");
    thread.setAttribute("aria-hidden", "true");
    const threadInk = make("div", "thread-ink");
    const nodes = chapters.map(() => make("span", "node"));
    thread.append(threadInk, ...nodes);
    words.append(thread);
    const bandBar = make("div", "band-bar");
    bandBg.append(bandBar);
    const rows = chapters.flatMap((ch) => [...ch.el.querySelectorAll(".point")]).map((el) => ({ el, y: 0 }));
    rail.dataset.actBlock = "leave";
    stage.append(rail, words);
    section.append(stage);
    root.append(section);
    const written = /* @__PURE__ */ new Map();
    const put = (node, prop, value) => {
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
    const set = (name, value) => section.style.setProperty(name, typeof value === "number" ? px(value) : value);
    let W = 0, V = 0, narrow = false, lite = false;
    let G = null;
    let A = { enter: [0, 0.65], dock: [0.65, 1], chapters: [1, 2], leave: [2, 3] };
    const wideGeometry = () => {
      const gx = 0.06 * W, capGap = 14, capRow = 28, gapIG = clamp(0.04 * V, 22, 40);
      const vars = {
        "--gx": gx,
        "--rw": 0.36 * W,
        "--iw": 0.36 * W,
        "--gl": 0,
        "--tx": 0.08 * W,
        "--tw": 0.42 * W,
        "--cg": clamp(0.12 * V, 64, 120),
        ...typeVars(W, false)
      };
      for (const [name, value] of Object.entries(vars)) set(name, value);
      const introH = intro.offsetHeight;
      let bw = 0.26 * W;
      const maxH = V - 0.1 * V - introH - gapIG - capGap - capRow;
      if (1.25 * bw > maxH) bw = Math.max(120, maxH / 1.25);
      const bh = 1.25 * bw, sw = bw * (0.09 / 0.26), gy = introH + gapIG;
      const R = gy + bh + capGap + capRow, T = clamp((V - R) / 2, 0.05 * V, 0.14 * V), pt = Math.max(T, 56);
      const big = { x: 0, y: 0, w: bw };
      const small = { x: bw * (1 + 0.04 / 0.26) - sw, y: bw * (0.035 / 0.26), w: sw };
      const ew = 0.6 * bw;
      const exit = { x: 0.2 * bw - ew / 2, y: bh / 2 + 0.25 * bw - 1.25 * ew / 2, w: ew };
      const side = { x: bw + 0.022 * W, y: 0.32 * bh, w: 0.46 * bw };
      Object.assign(vars, { "--rt": T, "--pt": pt, "--pb": Math.max(56, 0.1 * V), "--rh": R, "--gy": gy, "--bw": bw, "--bh": bh, "--my": gy + bh + capGap, "--mw": bw * (1 + 0.04 / 0.26) });
      return { T, R, f0: 0.6, bw, bh, big, small, exit, enter: [big, side], riseBy: 0.22 * V, vars };
    };
    const narrowGeometry = () => {
      const gx = Math.max(16, 0.05 * W), Bh = 0.34 * V, padY = 12, capGap = 8, capRow = 22;
      let bh = Bh - padY - capGap - capRow - 10, bw = 0.8 * bh;
      if (bw > 0.5 * W) {
        bw = 0.5 * W;
        bh = 1.25 * bw;
      }
      const sw = 0.48 * bw;
      const big = { x: 0, y: 0, w: bw };
      const small = { x: bw + 12, y: 0, w: sw };
      const ew = 0.6 * bw;
      const exit = { x: 0.26 * bw - ew / 2, y: bh / 2 + 0.1 * bw - 1.25 * ew / 2, w: ew };
      const side = { x: bw + 12, y: 0.22 * bh, w: Math.min(0.6 * bw, (bh - 0.22 * bh) / 1.25) };
      const vars = {
        "--gx": gx,
        "--pt": Math.max(40, 0.06 * V),
        "--pb": Math.max(48, 0.1 * V),
        "--rt": 0,
        "--rw": "auto",
        "--rh": Bh,
        "--ig": 16,
        "--gy": padY,
        "--gl": gx,
        "--bw": bw,
        "--bh": bh,
        "--my": padY + bh + capGap,
        "--mw": W - 2 * gx,
        "--iw": "auto",
        "--tx": gx,
        "--tw": "auto",
        "--cg": clamp(0.1 * V, 56, 96),
        ...typeVars(W, true)
      };
      return { T: 0, R: Bh, f0: Bh / V + 0.42, bw, bh, big, small, exit, enter: [big, side], riseBy: 0.15 * V, vars };
    };
    const measure = () => {
      W = root.clientWidth || 1;
      V = viewH();
      narrow = W < NARROW;
      root.classList.toggle("is-narrow", narrow);
      host.dataset.mode = narrow ? "narrow" : "wide";
      if (narrow && intro.parentNode !== section) section.insertBefore(intro, stage);
      if (!narrow && intro.parentNode !== rail) rail.insertBefore(intro, group);
      const g = narrow ? narrowGeometry() : wideGeometry();
      for (const [name, value] of Object.entries(g.vars)) set(name, value);
      set("--tpt", 0);
      set("--tpb", 0);
      set("--c3x", 0);
      const top0 = section.getBoundingClientRect().top;
      const rel = (el) => el.getBoundingClientRect().top - top0;
      g.unborn = { x: g.small.x + g.small.w / 2, y: g.small.y + 1.25 * g.small.w / 2, w: 0 };
      const yRail = rel(stage);
      const sStick = 1 + (yRail - g.T) / V, dockStart = sStick - DOCK;
      const swapAt = (k) => 1 - g.f0 + rel(chapters[k].title) / V;
      const padTop = Math.max(0, (sStick + LEAD - swapAt(1)) * V);
      set("--tpt", padTop);
      set("--c3x", Math.max(0, (swapAt(1) + swapLen + BETWEEN - swapAt(2)) * V));
      for (const ch of chapters) {
        ch.top = rel(ch.el);
        ch.height = ch.el.offsetHeight;
      }
      const swaps = [1, 2].map((k) => {
        const a = swapAt(k);
        return [a, a + swapLen];
      });
      const lastBottom = rel(words) + words.offsetHeight;
      const pb = parseFloat(g.vars["--pb"]) || 0;
      const reach = swaps[1][1] + REACH + 1 - (g.T + g.R + pb) / V;
      const sU = Math.max(swaps[1][1] + HOLD_LAST, 1 + (lastBottom - g.T - g.R) / V, reach);
      set("--tpb", Math.max(0, g.T + g.R + V * (sU - 1) - lastBottom));
      const end = Math.max(sU + 0.3, 1 + section.offsetHeight / V);
      A = { enter: [0, dockStart], dock: [dockStart, sStick], chapters: [sStick, sU], leave: [sU, end] };
      const ga = rel(group) / V + 0.05;
      const rise = [0, 1].map((k) => {
        const r1 = Math.min(ga + 0.5 + 0.06 * k, sStick);
        return [Math.min(ga + 0.06 * k, r1 - 0.25), r1];
      });
      const ir = 1 - 0.92 + rel(intro) / V;
      const top1 = section.getBoundingClientRect().top;
      const at = (el) => el.getBoundingClientRect().top - top1;
      const wordsTop = at(words);
      const numY = chapters.map((ch) => {
        const r = ch.el.querySelector(".num").getBoundingClientRect();
        return r.top - top1 + r.height / 2;
      });
      const lineEnd = at(chapters[ITEMS - 1].el) + chapters[ITEMS - 1].el.offsetHeight;
      for (const row of rows) row.y = at(row.el);
      set("--thx", -clamp(0.025 * W - 4, 14, 34));
      set("--thy", numY[0] - wordsTop);
      set("--thh", Math.max(0, lineEnd - numY[0]));
      nodes.forEach((node, k) => node.style.setProperty("--ny", px(numY[k] - numY[0])));
      const pan = [[rise[0][0], swaps[0][1]], [rise[1][0], swaps[1][1]], [swaps[0][0], sU + (g.T + g.R) / V]];
      const traceEnd = 1 + (lineEnd - (narrow ? TIP_N : TIP) * V) / V;
      const close = [Math.max(swaps[1][1], Math.min(traceEnd, sU) - 0.08), sU + Math.min(0.5, (g.T + g.R) / V)];
      G = {
        ...g,
        swaps,
        sStick,
        dockStart,
        introRise: [ir, ir + 0.3],
        lift: 0.04 * V,
        rise,
        trace: { y0: numY[0], y1: lineEnd, nodes: numY },
        pan,
        close,
        lag: narrow ? 0 : Math.max(0, Math.min(LAG * V, pb - 16))
      };
      written.clear();
    };
    const actAt = (x) => x < A.enter[1] ? "enter" : x < A.dock[1] ? "dock" : x < A.chapters[1] ? "chapters" : "leave";
    const rankState = (rho) => {
      const { big, small, exit, unborn } = G;
      if (lite) {
        if (rho >= 2 || rho <= -1) return { b: big, o: 0 };
        if (rho >= 1) return { b: small, o: segment(2 - rho, 0.5, 1) };
        if (rho >= 0) {
          const v = 1 - rho;
          return v < 0.5 ? { b: small, o: 1 - segment(v, 0, 0.5) } : { b: big, o: segment(v, 0.5, 1) };
        }
        return { b: big, o: 1 };
      }
      if (rho >= 2) return { b: unborn, o: 0 };
      if (rho <= -1) return { b: exit, o: 0 };
      if (rho >= 1) return { b: mixBox(unborn, small, outCubic(segment(2 - rho, 0.3, 1))), o: 1 };
      if (rho >= 0) return { b: mixBox(small, big, inOutCubic(1 - rho)), o: 1 };
      return { b: mixBox(big, exit, inOutCubic(-rho)), o: 1 - segment(-rho, 0.1, 0.8) };
    };
    const paint = (frame, { b, o }) => {
      const off = b.w < 0.5 || o < 4e-3;
      put(frame.el, "visibility", off ? "hidden" : "");
      put(frame.el, "opacity", fix(o));
      if (off) return false;
      put(frame.el, "transform", `translate3d(${px(b.x)},${px(b.y)},0) scale(${(b.w / G.bw).toFixed(4)})`);
      return true;
    };
    let sCap = Infinity;
    const passAt = (y) => 1 + (y - (narrow ? TIP_N : TIP) * V) / V;
    const traceLayer = (s2) => {
      const T = G.trace;
      const t0 = passAt(T.y0), t1 = Math.max(t0 + 1e-3, Math.min(passAt(T.y1), sCap));
      const th = segment(s2, t0, t1);
      put(threadInk, "--th", fix(th));
      if (narrow) put(bandBar, "--bp", fix(segment(s2, t0, Math.max(t0 + 1e-3, Math.min(A.leave[0], sCap)))));
      const tip = T.y0 + th * (T.y1 - T.y0);
      nodes.forEach((node, k) => put(node, "--n", fix(clamp((tip - T.nodes[k]) / NODE_PX))));
      for (const row of rows) {
        let a = passAt(row.y), b = a + RULE;
        if (b > sCap) {
          b = sCap;
          a = b - RULE;
        }
        const r = segment(s2, a, b);
        put(row.el, "--r", fix(r));
        put(row.el, "--rt", fix(1 - segment(r, 0.7, 1)));
      }
    };
    const leaveOf = (s2) => segment(s2, G.close[0], G.close[1]);
    const innerOf = (k, rho, s2) => {
      const u = segment(s2, G.pan[k][0], G.pan[k][1]);
      const push = leaveOf(s2);
      return { py: px(G.bh * PAN * (1 - 2 * u)), pz: (ZOOM + ZOOM_SMALL * (1 - clamp(1 - Math.abs(rho))) + ZOOM_LEAVE * push).toFixed(4) };
    };
    let lastAct = "", current = -1;
    const render = (s2) => {
      const act = actAt(s2);
      if (act !== lastAct) {
        host.dataset.act = act;
        lastAct = act;
      }
      root.classList.toggle("is-moving", s2 > 0 && s2 < A.dock[1]);
      const e = outCubic(segment(s2, G.introRise[0], G.introRise[1]));
      put(intro, "opacity", fix(e));
      put(intro, "transform", e >= 0.9999 ? "none" : `translate3d(0,${px(G.lift * (1 - e))},0)`);
      const d = inOutCubic(segment(s2, A.dock[0], A.dock[1]));
      const c = segment(s2, G.swaps[0][0], G.swaps[0][1]) + segment(s2, G.swaps[1][0], G.swaps[1][1]);
      for (const frame of frames) {
        const rho = frame.k - c;
        let state = rankState(rho);
        if (frame.k < 2 && s2 < A.dock[1]) {
          const p = segment(s2, G.rise[frame.k][0], G.rise[frame.k][1]);
          const at = frame.k === 0 ? G.enter[0] : mixBox(G.enter[1], state.b, d);
          state = { b: { ...at, y: at.y + G.riseBy * (1 - outCubic(p)) }, o: segment(p, 0, 0.35) };
        }
        if (paint(frame, state)) {
          const p = lite ? { py: "0px", pz: "1" } : innerOf(frame.k, rho, s2);
          put(frame.el, "--py", p.py);
          put(frame.el, "--pz", p.pz);
        }
      }
      const lag = lite ? 0 : G.lag * leaveOf(s2);
      const shift = lag > 0.05 ? `translate3d(0,${px(lag)},0)` : "none";
      put(group, "transform", shift);
      put(meta, "transform", shift);
      traceLayer(s2);
      const p0 = segment(s2, G.rise[0][0], G.rise[0][1]);
      put(meta, "opacity", fix(Math.max(segment(p0, 0.35, 0.75), segment(s2, A.dock[1] - 0.22, A.dock[1]))));
      for (const cap of caps) put(cap.el, "opacity", fix(clamp((0.5 - Math.abs(cap.k - c)) / CAP_HANDOFF)));
      dots.forEach((dot, k) => put(dot, "--on", fix(clamp(1 - Math.abs(k - c)))));
      if (narrow) put(bandBg, "opacity", fix(d));
      const now = clamp(Math.round(c), 0, ITEMS - 1);
      if (now !== current) {
        current = now;
        host.dataset.current = String(now);
      }
      if (s2 >= A.dock[1] && s2 <= A.leave[0]) sample();
    };
    const JUMP = 0.3;
    const read = () => {
      const top = section.getBoundingClientRect().top, unit = Math.max(1, V);
      sCap = (V - top + maxScroll() - window.scrollY) / unit;
      return clamp((V - top) / unit, 0, A.leave[1] + 0.1);
    };
    let s = 0, target = 0, chase = null, primed = false, visible = true, lastTick = 0;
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
      if (!primed || glide <= 0 || Math.abs(target - s) > JUMP) {
        halt();
        primed = true;
        s = target;
        render(s);
        return;
      }
      if (chase) return;
      lastTick = 0;
      chase = scope.loop((time, delta) => {
        const dt = lastTick ? Math.max(0, time - lastTick) : delta;
        lastTick = time;
        s = approach(s, target, dt, glide);
        if (Math.abs(s - target) < 5e-4) {
          s = target;
          halt();
        }
        render(s);
      });
    };
    let sampled = false;
    const setLite = (on) => {
      lite = on;
      root.classList.toggle("is-lite", on);
      written.clear();
      if (primed) render(s);
    };
    function sample() {
      if (sampled || lite) return;
      sampled = true;
      let sum = 0, frameCount = 0, began = 0;
      const stop = scope.loop((time, delta) => {
        if (!began) {
          began = time;
          return;
        }
        sum += delta;
        frameCount++;
        if (time - began > 1500) {
          stop();
          if (frameCount && sum / frameCount > LITE_MS) setLite(true);
        }
      });
    }
    measure();
    passProgress(scope, section, onScroll, { smooth: 0 });
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const was = visible;
        visible = entry.isIntersecting;
        if (visible && !was) snap();
      }
    }, { rootMargin: "25% 0px" });
    seen.observe(section);
    scope.observe(seen);
    const relayout = () => {
      const y = window.scrollY;
      measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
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
    const scrollFor = (at) => section.getBoundingClientRect().top + window.scrollY - V + at * V;
    const inAct = (name, at) => A[name][0] + at * (A[name][1] - A[name][0]);
    const holdS = (k) => {
      const ch = chapters[k], mid = narrow ? (G.R + V) / 2 : V / 2;
      const want = 1 + (ch.top + ch.height / 2 - mid) / V;
      const lo = k === 0 ? A.dock[1] + 0.02 : G.swaps[k - 1][1] + 0.03;
      const hi = k === ITEMS - 1 ? A.chapters[1] - 0.02 : G.swaps[k][0] - 0.03;
      return clamp(want, lo, Math.max(lo, hi));
    };
    const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
    const locate = (id) => {
      check();
      let at;
      if (id === "second" || id === "chapters") at = holdS(1);
      else {
        const [name, where] = PREVIEW[id] || [id, ACT_FOCUS[id]];
        if (!A[name] || where === void 0) return null;
        at = inAct(name, where);
      }
      return Math.min(Math.max(0, scrollFor(at)), maxScroll());
    };
    const goTo = (at) => {
      window.scrollTo({ top: Math.min(Math.max(0, scrollFor(at)), maxScroll()), behavior: "instant" });
      snap();
    };
    return {
      refresh() {
        known = `${root.clientWidth}x${viewH()}`;
        relayout();
      },
      reveal(path) {
        const m = /^chapters\.(\d+)\./.exec(path);
        if (m && +m[1] < ITEMS) return goTo(holdS(+m[1]));
        goTo(inAct("enter", ACT_FOCUS.enter));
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

  // components/paired-frames-swap-chapters/src/index.js
  var defaults = {
    "kicker": "How we work",
    "heading": "Three stages, one team that stays with you",
    "chapters": [
      {
        "title": "Research",
        "intro": "We start by watching how people actually use what you have, before anyone draws a screen.",
        "p1": "Interviews",
        "t1": "Short sessions with the people who use the product every day.",
        "p2": "Analytics review",
        "t2": "Where people get stuck, measured over weeks, not guessed.",
        "p3": "Opportunity map",
        "t3": "One page that ranks what to fix first.",
        "caption": "Field visit, week two",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22%23eae6de%22%20%2F%3E%3Crect%20x%3D%22168%22%20y%3D%22180%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f2c14e%22%20transform%3D%22rotate(-4%20288%20300)%22%2F%3E%3Crect%20x%3D%22168%22%20y%3D%22480%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f0a6a0%22%20transform%3D%22rotate(1%20288%20600)%22%2F%3E%3Crect%20x%3D%22168%22%20y%3D%22780%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23a9d2b0%22%20transform%3D%22rotate(-3%20288%20900)%22%2F%3E%3Crect%20x%3D%22168%22%20y%3D%221080%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%239fc3e6%22%20transform%3D%22rotate(2%20288%201200)%22%2F%3E%3Crect%20x%3D%22468%22%20y%3D%22180%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f0a6a0%22%20transform%3D%22rotate(3%20588%20300)%22%2F%3E%3Crect%20x%3D%22468%22%20y%3D%22480%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23a9d2b0%22%20transform%3D%22rotate(-1%20588%20600)%22%2F%3E%3Crect%20x%3D%22468%22%20y%3D%22780%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%239fc3e6%22%20transform%3D%22rotate(4%20588%20900)%22%2F%3E%3Crect%20x%3D%22468%22%20y%3D%221080%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f2c14e%22%20transform%3D%22rotate(0%20588%201200)%22%2F%3E%3Crect%20x%3D%22768%22%20y%3D%22180%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23a9d2b0%22%20transform%3D%22rotate(1%20888%20300)%22%2F%3E%3Crect%20x%3D%22768%22%20y%3D%22480%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%239fc3e6%22%20transform%3D%22rotate(-3%20888%20600)%22%2F%3E%3Crect%20x%3D%22768%22%20y%3D%22780%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f2c14e%22%20transform%3D%22rotate(2%20888%20900)%22%2F%3E%3Crect%20x%3D%22768%22%20y%3D%221080%22%20width%3D%22240%22%20height%3D%22240%22%20fill%3D%22%23f0a6a0%22%20transform%3D%22rotate(-2%20888%201200)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "title": "Design",
        "intro": "We sketch fast, test early and only polish what survives a real user.",
        "p1": "Prototypes",
        "t1": "Clickable drafts in days, tested with five people at a time.",
        "p2": "Design system",
        "t2": "Shared parts so every new screen starts consistent.",
        "p3": "Content",
        "t3": "Words written alongside the layout, not poured in at the end.",
        "caption": "Usability test, round three",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Crect%20x%3D%22168%22%20y%3D%22270%22%20width%3D%22864%22%20height%3D%22960%22%20fill%3D%22%23fffdf6%22%20rx%3D%2224%22%2F%3E%3Cline%20x1%3D%22600%22%20y1%3D%22270%22%20x2%3D%22600%22%20y2%3D%221230%22%20stroke%3D%22%238fb0c9%22%20stroke-width%3D%227.2%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Ccircle%20cx%3D%22384%22%20cy%3D%22600%22%20r%3D%22120%22%20fill%3D%22none%22%20stroke%3D%22%23223142%22%20stroke-width%3D%229.6%22%2F%3E%3Crect%20x%3D%22264%22%20y%3D%22870%22%20width%3D%22240%22%20height%3D%22180%22%20fill%3D%22none%22%20stroke%3D%22%23223142%22%20stroke-width%3D%229.6%22%2F%3E%3Cpath%20d%3D%22M%20696%20930%20L%20840%20540%20L%20960%20930%20Z%22%20fill%3D%22none%22%20stroke%3D%22%23e2703a%22%20stroke-width%3D%2212%22%2F%3E%3Cline%20x1%3D%22744%22%20y1%3D%221290%22%20x2%3D%221080%22%20y2%3D%22840%22%20stroke%3D%22%23e0b13a%22%20stroke-width%3D%2236%22%20stroke-linecap%3D%22round%22%20%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "title": "Delivery",
        "intro": "We stay through launch and the months after, working inside your team.",
        "p1": "Build support",
        "t1": "Designers pairing with developers until the details match.",
        "p2": "Launch",
        "t2": "Staged releases with a way back if something breaks.",
        "p3": "Measure",
        "t3": "Checking the numbers we promised at the start.",
        "caption": "Launch day",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Crect%20x%3D%22240%22%20y%3D%22450%22%20width%3D%22720%22%20height%3D%22570%22%20fill%3D%22%23223142%22%20rx%3D%2224%22%2F%3E%3Crect%20x%3D%22276%22%20y%3D%22495%22%20width%3D%22648%22%20height%3D%22480%22%20fill%3D%22%23f6f9fc%22%20%2F%3E%3Crect%20x%3D%22168%22%20y%3D%221020%22%20width%3D%22864%22%20height%3D%2260%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%22360%22%20y%3D%22600%22%20width%3D%2248%22%20height%3D%2260%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%22444%22%20y%3D%22615%22%20width%3D%22360%22%20height%3D%2230%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%22360%22%20y%3D%22705%22%20width%3D%2248%22%20height%3D%2260%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%22444%22%20y%3D%22720%22%20width%3D%22360%22%20height%3D%2230%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Crect%20x%3D%22360%22%20y%3D%22810%22%20width%3D%2248%22%20height%3D%2260%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Crect%20x%3D%22444%22%20y%3D%22825%22%20width%3D%22360%22%20height%3D%2230%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      }
    ],
    "style": {
      "paper": "#f1f0ec",
      "ink": "#151517",
      "frame": "#dcdad3",
      "accent": "#3b5bdb",
      "brand": "#f1f0ec"
    },
    "motion": {
      "glideMs": 80,
      "swap": 0.35,
      "palette": "theme"
    },
    "font": {
      "display": "",
      "body": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-paired-frames-swap-chapters",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 24 }, { "path": "heading", "maxLength": 60 }, { "path": "chapters.0.title", "maxLength": 30, "required": true }, { "path": "chapters.0.intro", "maxLength": 220 }, { "path": "chapters.0.p1", "maxLength": 28 }, { "path": "chapters.0.t1", "maxLength": 120 }, { "path": "chapters.0.p2", "maxLength": 28 }, { "path": "chapters.0.t2", "maxLength": 120 }, { "path": "chapters.0.p3", "maxLength": 28 }, { "path": "chapters.0.t3", "maxLength": 120 }, { "path": "chapters.0.caption", "maxLength": 48 }, { "path": "chapters.1.title", "maxLength": 30, "required": true }, { "path": "chapters.1.intro", "maxLength": 220 }, { "path": "chapters.1.p1", "maxLength": 28 }, { "path": "chapters.1.t1", "maxLength": 120 }, { "path": "chapters.1.p2", "maxLength": 28 }, { "path": "chapters.1.t2", "maxLength": 120 }, { "path": "chapters.1.p3", "maxLength": 28 }, { "path": "chapters.1.t3", "maxLength": 120 }, { "path": "chapters.1.caption", "maxLength": 48 }, { "path": "chapters.2.title", "maxLength": 30, "required": true }, { "path": "chapters.2.intro", "maxLength": 220 }, { "path": "chapters.2.p1", "maxLength": 28 }, { "path": "chapters.2.t1", "maxLength": 120 }, { "path": "chapters.2.p2", "maxLength": 28 }, { "path": "chapters.2.t2", "maxLength": 120 }, { "path": "chapters.2.p3", "maxLength": 28 }, { "path": "chapters.2.t3", "maxLength": 120 }, { "path": "chapters.2.caption", "maxLength": 48 }],
    links: [],
    slots: [{ "path": "chapters.0.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "chapters.1.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "chapters.2.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }, { "path": "motion.swap", "type": "range", "min": 0.2, "max": 0.6 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
