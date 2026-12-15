/*! marker-margin-legal-text · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var MarkerMarginLegalText = (() => {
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

  // components/marker-margin-legal-text/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/marker-margin-legal-text/src/runtime/scope.js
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

  // components/marker-margin-legal-text/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/marker-margin-legal-text/src/runtime/media.js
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

  // components/marker-margin-legal-text/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/marker-margin-legal-text/src/runtime/form.js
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

  // components/marker-margin-legal-text/src/runtime/element.js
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

  // components/marker-margin-legal-text/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/marker-margin-legal-text/src/effect.js
  var MAX_CLAUSES = 12;
  var MAX_SUMMARY = 4;
  var SPANS = [["head", 0, 0.95], ["body", 0.95, 4.08], ["leave", 4.08, 4.51]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { middle: ["body", 0.45], top: ["head", 0.5], end: ["leave", 0.65] };
  var WIPE_MS = 520;
  var WIPE_STEP = 80;
  var STAMP_AT = 380;
  var STAMP_IN = 240;
  var STAMP_BACK = 120;
  var SUM_AT = 200;
  var SUM_MS = 480;
  var CHIP_AT = 400;
  var CHIP_MS = 220;
  var CHIP_STEP = 25;
  var CHIP_CAP = 12;
  var BLOOM_UP = 180;
  var BLOOM_BACK = 140;
  var DOT_MS = 160;
  var SHAKE_MS = 200;
  var INVIEW_AT = 320;
  var RING_IN = 520;
  var RING_HOLD = 900;
  var RING_OUT = 380;
  var RING_STILL = 1200;
  var ARRIVE_CAP = 1600;
  var TRIGGER = 0.88;
  var STICK = 96;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var P0 = 0.74;
  var P1 = 0.44;
  var PN0 = 0.8;
  var PN1 = 0.48;
  var N0 = 0.88;
  var N1 = 0.7;
  var S0 = 0.9;
  var S1 = 0.62;
  var H0 = 0.2;
  var HLEN = 0.6;
  var QA = 0.55;
  var RAMP = 0.06;
  var VEL = 1 / (1 - RAMP);
  var TAN = Math.tan(2.5 * Math.PI / 180);
  var WIPE_EASE = "cubic-bezier(.2,.7,.2,1)";
  var MARK_EASE = "cubic-bezier(.3,.6,.2,1)";
  var OUT_EASE = "cubic-bezier(.4,0,.2,1)";
  var DOT_EASE = "cubic-bezier(.2,.8,.3,1)";
  var pad2 = (n) => String(n).padStart(2, "0");
  var NUMBERING = { "01": (n) => pad2(n), "1.": (n) => `${n}.`, "§ 1": (n) => `§ ${n}`, none: () => "" };
  var RING_PTS = [[30, 5], [52, 1], [84, 1], [94, 10], [101, 18], [100, 44], [92, 53], [82, 61], [22, 62], [9, 54], [0, 47], [0, 18], [8, 10], [14, 4], [30, 2], [52, 3]];
  var ringPath = (w, h) => {
    const p = RING_PTS.map(([x, y]) => `${+(x * w / 100).toFixed(1)} ${+(y * h / 62).toFixed(1)}`);
    return `M${p[0]}C${p.slice(1, 4).join(" ")}C${p.slice(4, 7).join(" ")}C${p.slice(7, 10).join(" ")}C${p.slice(10, 13).join(" ")}C${p.slice(13, 16).join(" ")}`;
  };
  var SIGN_D = "M2 12C22 4 36 15 58 10S96 3 118 9 158 15 178 8 206 5 218 7";
  var BAND_D = "M4 4Q100 0 196 2L199 16 194 22 199 38 193 46 198 63 192 71 197 97Q100 100 3 98L6 84 1 77 5 60 0 52 6 36 1 27Z";
  var BLOB_D = "M48.5 7.9L50.2 2.9L51.9 1.5L53.6 0.8L55.4 0.4L57.1 0.2L58.8 0.1L60.5 0L62.3 0L64 0L65.7 0L67.4 0L69.2 0.1L70.9 0.3L72.6 0.7L74.3 1.4L76.1 2.6L77.8 5.5L79.5 2L81.3 0.9L83 0.4L84.7 0.1L86.4 0L88.2 0L89.9 0L91.6 0.3L93.2 1.2L94.8 2.6L96.1 4.6L97 7.1L97.3 10.2L96.4 13.7L98.1 15.3L98.9 17.8L99.3 20.8L99.6 23.9L99.8 27L99.9 30.1L99.9 33.2L100 36.4L100 39.5L100 42.6L100 45.7L100 48.8L100 51.9L100 55L99.9 58.1L99.8 61.2L99.7 64.3L99.5 67.4L99.1 70.5L98.6 73.6L97.7 76.7L97.3 79.8L98.9 82.8L99.1 85.8L98.9 88.7L98.2 91.6L97.2 94.1L95.9 96.2L94.5 97.9L92.9 99.1L91.2 99.8L89.5 99.9L87.8 99.8L86.1 99.6L84.3 99.1L82.6 98.3L80.9 96.3L79.2 95.8L77.4 97.7L75.7 98.7L74 99.3L72.3 99.6L70.5 99.8L68.8 99.9L67.1 100L65.3 100L63.6 100L61.9 100L60.2 100L58.4 99.9L56.7 99.8L55 99.6L53.3 99.2L51.5 98.6L49.8 97.6L48.1 95.6L46.4 97.5L44.6 99L42.9 99.6L41.2 99.8L39.5 100L37.7 100L36 100L34.3 100L32.6 100L30.8 99.8L29.1 99.5L27.4 98.9L25.7 97.1L23.9 95.5L22.2 97.4L20.5 98.4L18.7 99.1L17 99.5L15.3 99.7L13.6 99.9L11.8 100L10.1 100L8.4 99.7L6.7 98.9L5.2 97.5L3.8 95.8L2.6 93.6L1.6 91L0.9 88.2L0.6 85.2L0.7 82.2L1.1 79.2L1.9 76.1L3.5 73L1.6 69.9L0.8 66.8L0.4 63.6L0.2 60.5L0.1 57.4L0 54.3L0 51.2L0 48.1L0 45L0 41.9L0 38.8L0.1 35.7L0.3 32.6L0.6 29.5L1.1 26.4L2.2 23.3L2.1 20.2L1.2 17.2L0.9 14.3L1.2 11.3L1.8 8.5L2.8 6L4.1 3.8L5.5 2.1L7.1 0.9L8.8 0.2L10.5 0L12.2 0L13.9 0.1L15.7 0.3L17.4 0.6L19.1 1.2L20.8 2.1L22.6 3.9L24.3 3L26 1.3L27.7 0.6L29.5 0.3L31.2 0.1L32.9 0L34.7 0L36.4 0L38.1 0L39.8 0L41.6 0.2L43.3 0.4L45 0.9L46.7 1.8Z";
  var DOTS = [
    { l: "-9px", t: "24%", s: 3, dx: -9, dy: 0 },
    { l: "33%", t: "-12px", s: 2, dx: 0, dy: -7 },
    { l: "calc(100% + 8px)", t: "-8px", s: 4, dx: 9, dy: -9 },
    { l: "calc(100% + 12px)", t: "61%", s: 2.5, dx: 12, dy: 0 },
    { l: "71%", t: "calc(100% + 10px)", s: 3, dx: 0, dy: 11 },
    { l: "-6px", t: "calc(100% + 6px)", s: 2, dx: -6, dy: 6 }
  ];
  var glide = (x) => x <= 0 ? 0 : x >= 1 ? 1 : x < RAMP ? VEL * x * x / (2 * RAMP) : x > 1 - RAMP ? 1 - VEL * (1 - x) ** 2 / (2 * RAMP) : VEL * (x - RAMP / 2);
  var range = (a, b, reach) => reach > b ? [reach + (a - b), reach] : [a, b];
  var prog = (t, [a, b]) => clamp((a - t) / (a - b), 0, 1);
  var DEF = {
    paper: "#f7f1e6",
    ink: "#2b211c",
    muted: "#6b5c52",
    line: "#ddd1bd",
    accent: "#b0391d",
    accentInk: "#fff4e3",
    band: "#a8371a",
    bandInk: "#fff4e3",
    stamp: "#ffe4a8",
    marker: "#f2cf63",
    note: "#f8e6a0",
    aside: "#efe4cf",
    base: "#f8f6f1",
    text: "#1b1d1c",
    subtle: "#5b5f5c",
    rule: "#dcd8cf",
    highlight: "#2f6b4f"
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
  var liftAll = (colour, bgs, min) => {
    let c = colour;
    for (let i = 0; i < 3; i++) for (const bg of bgs) c = lift(c, bg, min);
    return c;
  };
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, ac, ai, bd, bi, st, mk, nt, as;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
      const hl = get("highlight");
      bd = contrast(hl, pg) >= 1.25 ? hl : mixRgb(tx, pg, 0.85);
      bi = away(bd);
      st = bi;
      ac = lift(hl, pg, 3);
      ai = away(ac);
      let p = luminance(pg) > 0.4 ? 0.3 : 0.38;
      mk = mixRgb(ac, pg, p);
      for (let n = 0; n < 10 && contrast(tx, mk) < 7; n++) {
        p *= 0.8;
        mk = mixRgb(ac, pg, p);
      }
      nt = mixRgb(ac, pg, 0.14);
      as = mixRgb(tx, pg, 0.05);
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line");
      ln = within(line, pg, 1.08, 2.4) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
      ac = lift(get("accent"), pg, 3);
      const a0 = get("accentInk");
      ai = contrast(a0, ac) >= 4.5 ? a0 : best(ac, [a0, pg, tx, WHITE, BLACK]);
      const b0 = get("band");
      bd = contrast(b0, pg) >= 1.25 ? b0 : mixRgb(tx, pg, 0.85);
      const bi0 = get("bandInk");
      bi = contrast(bi0, bd) >= 4.5 ? bi0 : best(bd, [bi0, pg, ink, base, text]);
      const s0 = get("stamp");
      st = contrast(s0, bd) >= 4.5 ? s0 : bi;
      const m0 = get("marker");
      mk = within(m0, pg, 1.25, 3) && contrast(tx, m0) >= 7 ? m0 : null;
      if (!mk) {
        let p = luminance(pg) > 0.4 ? 0.3 : 0.38;
        mk = mixRgb(ac, pg, p);
        for (let n = 0; n < 10 && contrast(tx, mk) < 7; n++) {
          p *= 0.8;
          mk = mixRgb(ac, pg, p);
        }
      }
      const n0 = get("note");
      nt = within(n0, pg, 1.02, 1.9) && sameSide(n0, pg, mk) || within(n0, pg, 1.02, 1.9) && contrast(tx, n0) >= 7 ? n0 : mixRgb(mk, pg, 0.5);
      const s1 = get("aside");
      as = within(s1, pg, 1.02, 1.7) && contrast(tx, s1) >= 7 ? s1 : mixRgb(tx, pg, 0.05);
    }
    tx = liftAll(tx, [pg, nt, as, mk], 7);
    mu = liftAll(mu, [pg, as], 4.5);
    ac = liftAll(ac, [pg, nt], 3);
    ai = lift(ai, ac, 4.5);
    bi = lift(bi, bd, 4.5);
    st = lift(st, bd, 4.5);
    const bf = lift(best(tx, [pg, as]), tx, 4.5);
    const sf = contrast(ac, mk) >= 3 ? ac : tx;
    return {
      pg: hexOf(pg),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      ac: hexOf(ac),
      ai: hexOf(ai),
      bd: hexOf(bd),
      bi: hexOf(bi),
      st: hexOf(st),
      mk: hexOf(mk),
      nt: hexOf(nt),
      as: hexOf(as),
      bf: hexOf(bf),
      sf: hexOf(sf),
      wt: hexOf(mixRgb(mk, ac, 0.78)),
      bl: hexOf(mixRgb(st, bd, 0.26))
    };
  }
  var SERIF = '"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Times New Roman",serif';
  var DISPLAY = `var(--chapter-font-display, var(--site-font-display, ${SERIF}))`;
  var BODY = `var(--chapter-font-body, var(--site-font-body, ${SERIF}))`;
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};--m:clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line);caret-color:var(--highlight)}
.wrap{box-sizing:border-box;padding-inline:var(--m)}
.in{max-inline-size:1160px}
.g{display:grid;grid-template-columns:var(--cols)}
.w{--cols:208px 32px minmax(0,600px) 40px 280px;--x3:240px;--bn:clamp(120px,11.4cqi,168px);--tfs:clamp(26px,2.1cqi,32px)}
.m{--cols:152px 32px minmax(0,1fr);--x3:184px;--bn:120px;--tfs:clamp(26px,2.1cqi,32px)}
.n{--m:20px;--cols:minmax(0,1fr);--x3:0px;--bn:clamp(80px,24cqi,104px);--tfs:24px}
.w .c1,.m .c1{grid-column:1/2}
.w .c3,.m .c3,.m .c35,.m .c36{grid-column:3/4}
.w .c35{grid-column:3/5}
.w .c36{grid-column:3/6}
.w .c5{grid-column:5/6}
.n .g>*{grid-column:1/-1}
.pend{clip-path:inset(0 100% 0 0)}
.head{border:0 solid var(--accent);border-left-color:var(--accent-ink);border-right-color:var(--band);border-bottom-color:var(--band-ink)}
.band{background:var(--k-bd);color:var(--k-bi);padding-block:calc(clamp(64px,8cqi,120px) * var(--k-d)) calc((clamp(104px,10cqi,152px) + 8px) * var(--k-d))}
.nosum .band{padding-bottom:calc(clamp(64px,7cqi,104px) * var(--k-d))}
.n .band{padding-block:calc(56px * var(--k-d)) calc(112px * var(--k-d))}
.n.nosum .band{padding-bottom:calc(56px * var(--k-d))}
.w .hg>*,.m .hg>*{grid-row:1}
.eyebrow{margin:calc(clamp(44px,5cqi,76px) * .2) 0 0;padding-inline-end:12px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-bi);overflow-wrap:anywhere}
.n .eyebrow{margin:0 0 14px;padding:0}
.hm,.sp{min-inline-size:0}
.heading{margin:0;font:400 clamp(44px,5cqi,76px)/1.02 ${DISPLAY};letter-spacing:-.01em;color:var(--k-bi);overflow-wrap:anywhere;text-wrap:balance;outline-offset:6px}
.n .heading{font-size:clamp(34px,9cqi,44px);line-height:1.05}
.intro{margin:20px 0 0;max-inline-size:56ch;font:400 20px/1.55 ${BODY};color:var(--k-bi);overflow-wrap:break-word}
.n .intro{font-size:17px}
.note{position:relative;margin:16px 0 0;max-inline-size:60ch;padding-inline-start:22px;font:400 14px/1.5 ${BODY};color:var(--k-bi);overflow-wrap:break-word}
.note::before{content:"";position:absolute;left:0;top:calc(.75em - 5px);inline-size:10px;block-size:10px;box-sizing:border-box;border:1.5px solid var(--k-st)}
.dline{margin:18px 0 0;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px;color:var(--k-bi)}
.dline .sl{color:var(--k-bi)}
.dline .sd{font-size:18px;color:var(--k-bi)}
.dsep{font:400 18px/1.2 ${DISPLAY};color:var(--k-bi)}
.sp{padding-top:4px}
.stw{--rot:-4deg;position:relative;box-sizing:border-box;inline-size:224px;max-inline-size:100%}
.m .stw,.n .stw{inline-size:fit-content;min-inline-size:180px;max-inline-size:min(260px,100%);margin:24px 0 8px 8px}
.n .stw{--rot:-3deg}
.stamp{position:relative;box-sizing:border-box;inline-size:100%;padding:14px 18px;border:2px solid var(--k-st);border-radius:calc(var(--k-r) * .5);
  background:var(--k-bd);box-shadow:0 0 0 4px var(--k-bd),0 0 0 5px var(--k-st);color:var(--k-st);transform:rotate(var(--rot))}
.stamp.pend{clip-path:circle(0 at 50% 50%)}
.inkb{position:absolute;inset:-14px;transform:rotate(var(--rot));pointer-events:none}
.inkb svg{display:block;inline-size:100%;block-size:100%;overflow:visible}
.inkb path{fill:var(--k-bl)}
.dots{position:absolute;inset:0;transform:rotate(var(--rot));pointer-events:none}
.dots i{position:absolute;border-radius:50%;background:var(--k-st)}
.inkb.pend,.dots.pend{clip-path:circle(0 at 50% 50%)}
.srow+.srow{margin-top:10px;padding-top:10px;border-top:1px dashed var(--k-st)}
.sl{display:block;font:500 11px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-st);overflow-wrap:anywhere}
.sd{display:block;margin-top:2px;font:400 22px/1.2 ${DISPLAY};color:var(--k-st);overflow-wrap:anywhere}
.sl+.sd{margin-top:8px}
.dline .sl,.dline .sd{display:inline;margin:0}
.sumw{position:relative;margin-top:-72px}
.n .sumw{margin-top:-48px}
.sum{box-sizing:border-box;min-inline-size:0;padding:32px 36px;background:var(--k-nt);border-radius:var(--k-r);box-shadow:0 22px 36px -28px var(--k-tx)}
.sum.pend{clip-path:inset(0 -40px 100% -40px)}
.n .sum{padding:22px}
.stt{margin:0 0 20px;font:italic 400 24px/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.sol{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(var(--sc),minmax(0,1fr));gap:24px 32px}
.sol li{min-inline-size:0}
.sn{display:block;font:400 34px/1 ${DISPLAY};color:var(--k-ac)}
.sx{margin:10px 0 0;font:400 17px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.n .sol{grid-template-columns:minmax(0,1fr);gap:16px}
.n .sol li{display:grid;grid-template-columns:32px minmax(0,1fr);align-items:baseline}
.n .sn{font-size:28px}
.n .sx{margin:0}
.chw{margin-top:calc(44px * var(--k-d))}
.nosum .chw{margin-top:calc(48px * var(--k-d))}
.chips{min-inline-size:0}
.ctt{margin:0 0 12px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.cul{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px 10px}
.cul li{min-inline-size:0;max-inline-size:100%}
.chip{display:inline-flex;align-items:baseline;gap:6px;box-sizing:border-box;min-block-size:36px;max-inline-size:340px;padding:7px 14px;border:1px solid var(--k-mu);border-radius:999px;
  background-color:transparent;color:var(--k-tx);text-decoration:none;transition:background-color .16s}
.n .chip{max-inline-size:100%}
.chip:hover{background-color:var(--k-mk)}
.cn{flex:none;font:500 12px/1.4 ${MONO};color:var(--k-mu)}
.cx{min-inline-size:0;font:500 15px/1.35 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.cline{margin-top:calc(56px * var(--k-d));block-size:1px;background:var(--k-ln)}
.bodyw{border:0 solid var(--stamp);border-left-color:var(--marker);border-right-color:var(--note);border-bottom-color:var(--aside)}
.cl{position:relative;padding-top:calc(64px * var(--k-d))}
.cl:first-child{padding-top:calc(56px * var(--k-d))}
.cl+.cl{margin-top:calc(40px * var(--k-d))}
.cl+.cl::before{content:"";position:absolute;top:0;left:var(--x3);right:0;block-size:1px;background:var(--k-ln)}
.m .cl>*{grid-column:3/4}
.w .cl>.ch{grid-column:3/4;grid-row:1}
.w .cl>.mg{grid-column:5/6;grid-row:1/3;align-self:start}
.w .cl>.cb{grid-column:3/4;grid-row:2}
.w .cl>.big{grid-column:1/2;grid-row:1/3}
.m .cl>.big{grid-column:1/2;grid-row:1/4}
.big{position:relative;align-self:start;inline-size:max-content;margin:calc(var(--tfs) * .34 - .2em) 0 16px;font:400 var(--bn)/1 ${DISPLAY};white-space:nowrap;
  font-variant-numeric:lining-nums tabular-nums;letter-spacing:-.02em;pointer-events:none;user-select:none}
.n .cl>.big{margin:0 0 6px -2px}
.bp{position:relative;display:block}
.bb{position:absolute;inset:14% -10px 10% -10px;transform:rotate(-2.5deg)}
.bb svg{display:block;inline-size:100%;block-size:100%;overflow:visible}
.bb path{fill:var(--k-mk)}
.bs{position:relative;display:block;color:var(--k-sf)}
.bw{position:absolute;left:0;top:14%;bottom:10%;inline-size:5px;background:var(--k-wt);transform:scaleX(0)}
.bo{position:absolute;inset:0;color:var(--k-ac);-webkit-text-fill-color:transparent;-webkit-text-stroke:1.6px var(--k-ac)}
.n .bo{-webkit-text-stroke-width:1.4px}
.ch{position:relative;margin:0;font:500 var(--tfs)/1.22 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;scroll-margin-top:${STICK}px;outline-offset:6px}
.sr-only{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.tw{min-inline-size:0}
.tt{background-image:linear-gradient(var(--k-mk),var(--k-mk));background-repeat:no-repeat;background-position:0 88%;background-size:100% 42%;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.ring{position:absolute;left:-12px;top:-12px;inline-size:calc(100% + 24px);block-size:calc(100% + 24px);overflow:visible;pointer-events:none}
.ring path,.sign path{fill:none;stroke:var(--k-ac);stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1}
.ring path{stroke-width:3;stroke-dashoffset:1}
.ringed .ring path{stroke-dashoffset:0}
.mg{min-inline-size:0;overflow:hidden}
.w .mg{padding-top:4px}
.m .mg,.n .mg{margin-top:16px}
.mg.empty{block-size:0;margin:0;padding:0;clip-path:inset(50%)}
.as{box-sizing:border-box;padding:16px 18px;background:var(--k-as);border-left:3px solid var(--k-ac);border-radius:calc(var(--k-r) * .6)}
.al{display:block;margin:0 0 6px;font:500 11px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.ap{margin:0;font:italic 400 16px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.cb{min-inline-size:0;max-inline-size:680px;margin-top:18px;font:400 18px/1.75 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.n .cb{font-size:17px;line-height:1.7}
.cb>*{margin:0}
.cb>*+*{margin-top:.9em}
.cb>.sub+.sub{margin-top:.35em}
.cb ul{padding:0;list-style:none}
.cb li{position:relative;padding-inline-start:1.3em}
.cb li+li{margin-top:.35em}
.cb li::before{content:"";position:absolute;left:.15em;top:calc(1lh / 2 - 2.5px);inline-size:5px;block-size:5px;background:var(--k-mu)}
.cb .sub{position:relative;padding-inline-start:2.1em}
.cb .lbl{position:absolute;left:0;top:0;color:var(--k-mu)}
.cb strong{font-weight:600;color:var(--k-tx)}
.cb a{color:var(--k-tx);text-decoration:underline;text-decoration-color:var(--k-ac);text-decoration-thickness:1.5px;text-underline-offset:.18em;overflow-wrap:anywhere}
.cb a:hover{text-decoration-thickness:2.5px}
.mk{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.endw{border:0 solid var(--base);border-left-color:var(--text);border-right-color:var(--subtle);border-bottom-color:var(--rule)}
.end{margin-top:calc(72px * var(--k-d));padding-top:48px;padding-bottom:calc(clamp(80px,9cqi,128px) * var(--k-d));border-top:1px solid var(--k-ln)}
.ec{min-inline-size:0}
.ctext{margin:0;font:italic 400 clamp(28px,2.6cqi,40px)/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.sign{display:block;margin-top:6px;inline-size:220px;block-size:18px;overflow:visible}
.sign path{stroke-width:2;stroke-dashoffset:0}
.n .sign{inline-size:160px}
.cnote{margin:14px 0 0;max-inline-size:60ch;font:400 16px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.cta{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-block-size:48px;max-inline-size:100%;margin-top:24px;padding:8px 24px;border-radius:calc(var(--k-r) * .6);
  background-color:var(--k-ac);color:var(--k-ai);font:600 16px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
a.cta:hover{background-color:var(--k-tx);color:var(--k-bf)}
.n .cta{display:flex;inline-size:100%;text-align:center}
.bt{display:flex;align-items:center;min-block-size:48px;align-self:end;min-inline-size:0}
.m .bt,.n .bt{margin-top:20px;min-block-size:0}
.back{font:500 15px/1.4 ${BODY};color:var(--k-tx);text-decoration:underline;text-decoration-color:var(--k-ac);text-decoration-thickness:1.5px;text-underline-offset:.22em;overflow-wrap:anywhere}
.chapter :is(a,button,[tabindex]):focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.band :is(a,[tabindex]):focus-visible{outline-color:var(--k-bi)}
.shut{position:absolute;top:8px;left:var(--m);inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.still *{transition:none!important}
@media print{
  .pend,.bp,.as,.inkb,.dots{clip-path:none!important}
  .hg,.sumw,.big{translate:none!important}
  .as{transform:none!important}
  .bw{display:none!important}
  .tt{background-size:100% 42%!important}
  .sign path{stroke-dashoffset:0!important}
}
`;
  var filled = (value) => String(value ?? "").trim().length > 0;
  var SUB = /^(\((?:[a-z]|[ivx]{1,4}|\d{1,2})\))\s/;
  var INLINE = /\*\*([^*\n]+?)\*\*|\[([^\]\n]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s<>()]*[^\s<>().,;:!?'"])|([A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})/g;
  var played = /* @__PURE__ */ new WeakMap();
  var outCubic = (t) => 1 - (1 - t) ** 3;
  function modeOf(width) {
    if (width < 720) return "n";
    const content = Math.min(1160, width - 2 * clamp(width * 0.06, 20, 96));
    return content >= 1040 ? "w" : "m";
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const editing = Boolean(ctx.editing);
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 10, 0, 24);
    const numKey = NUMBERING[motion.numbering] ? motion.numbering : "01";
    const num = NUMBERING[numKey];
    const chipsOn = motion.chips !== false;
    const dateMode = motion.dates === "line" ? "line" : "stamp";
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const aria = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const clauses = (Array.isArray(config.clauses) ? config.clauses : []).slice(0, MAX_CLAUSES).map((c, k) => ({ c, k })).filter(({ c }) => c && typeof c === "object" && (filled(c.title) || filled(c.body) || filled(c.plain)));
    const summary = (Array.isArray(config.summary) ? config.summary : []).slice(0, MAX_SUMMARY).map((s, k) => ({ s, k })).filter(({ s }) => s && filled(s.text));
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    const mode = modeOf(widthNow());
    const wide = mode === "w", narrow = mode === "n";
    const layerOn = !still && !lite;
    const paraOn = layerOn && !narrow;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.classList.add(mode);
    chapter.id = "legal-top";
    chapter.dataset.palette = palette;
    chapter.classList.toggle("nosum", !summary.length);
    chapter.classList.toggle("still", still);
    const vars = {
      "--k-pg": plan.pg,
      "--k-tx": plan.tx,
      "--k-mu": plan.mu,
      "--k-ln": plan.ln,
      "--k-ac": plan.ac,
      "--k-ai": plan.ai,
      "--k-bd": plan.bd,
      "--k-bi": plan.bi,
      "--k-st": plan.st,
      "--k-mk": plan.mk,
      "--k-nt": plan.nt,
      "--k-as": plan.as,
      "--k-bf": plan.bf,
      "--k-sf": plan.sf,
      "--k-wt": plan.wt,
      "--k-bl": plan.bl,
      "--k-d": String(density),
      "--k-r": `${radius}px`
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    root.append(chapter);
    const shut = aria(make("div", "shut"));
    chapter.append(shut);
    const wrapIn = (parent, cls, grid = true) => {
      const w = make("div", `wrap ${cls}`);
      const inn = make("div", grid ? "in g" : "in");
      w.append(inn);
      parent.append(w);
      return inn;
    };
    const head = make("div", "head");
    head.dataset.actBlock = "head";
    chapter.append(head);
    const bandEl = make("header", "band wrap");
    head.append(bandEl);
    const hg = make("div", "in g hg");
    bandEl.append(hg);
    const wipes = [];
    let h2 = null, stampEl = null, stw = null, blob = null, dotsEl = null, sumEl = null, sumW = null;
    const dots = [];
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", "legal-heading");
    if (filled(config.eyebrow)) {
      const p = ctx.text("p", "eyebrow c1", "eyebrow");
      hg.append(p);
      wipes.push(p);
    }
    const hm = make("div", "hm c35");
    hg.append(hm);
    h2 = ctx.text("h2", "heading", "heading");
    h2.id = "legal-heading";
    h2.tabIndex = -1;
    hm.append(h2);
    wipes.push(h2);
    const rows = ["updated", "effective"].filter((key) => filled(config[key]?.label) || filled(config[key]?.date));
    if (rows.length && dateMode === "stamp") {
      stw = make("div", "stw");
      blob = aria(make("div", "inkb"));
      blob.innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false"><path d="${BLOB_D}"/></svg>`;
      dotsEl = aria(make("div", "dots"));
      for (const d of DOTS) {
        const i = make("i", "");
        i.style.cssText = `left:${d.l};top:${d.t};inline-size:${d.s}px;block-size:${d.s}px;margin:${-d.s / 2}px 0 0 ${-d.s / 2}px`;
        dotsEl.append(i);
        dots.push({ el: i, dx: d.dx, dy: d.dy });
      }
      stampEl = make("div", "stamp");
      for (const key of rows) {
        const row = make("p", "srow");
        row.style.margin = "0";
        if (filled(config[key]?.label)) row.append(ctx.text("span", "sl", `${key}.label`));
        if (filled(config[key]?.date)) row.append(ctx.text("span", "sd", `${key}.date`));
        stampEl.append(row);
      }
      stw.append(blob, dotsEl, stampEl);
    }
    if (stw && mode === "m") hm.append(stw);
    if (rows.length && dateMode === "line") {
      const line = make("p", "dline");
      rows.forEach((key, n) => {
        if (n) line.append(aria(make("span", "dsep", "·")));
        if (filled(config[key]?.label)) line.append(ctx.text("span", "sl", `${key}.label`));
        if (filled(config[key]?.date)) line.append(ctx.text("span", "sd", `${key}.date`));
      });
      hm.append(line);
      wipes.push(line);
    }
    if (filled(config.intro)) {
      const p = ctx.text("p", "intro", "intro");
      hm.append(p);
      wipes.push(p);
    }
    if (stw && narrow) hm.append(stw);
    if (filled(config.note)) {
      const p = ctx.text("p", "note", "note");
      hm.append(p);
      wipes.push(p);
    }
    if (stw && wide) {
      const sp = make("div", "sp c5");
      sp.append(stw);
      hg.append(sp);
    }
    if (summary.length) {
      const inn = wrapIn(head, "sumw");
      sumW = inn.parentNode;
      sumEl = make("div", "sum c36");
      if (filled(config.summaryTitle)) sumEl.append(ctx.text("p", "stt", "summaryTitle"));
      const ol = make("ol", "sol");
      ol.style.setProperty("--sc", String(summary.length === 4 ? 2 : summary.length));
      summary.forEach(({ k }, n) => {
        const li = make("li", "");
        li.append(aria(make("span", "sn", String(n + 1))));
        li.append(ctx.text("p", "sx", `summary.${k}.text`));
        ol.append(li);
      });
      sumEl.append(ol);
      inn.append(sumEl);
    } else if (filled(config.summaryTitle)) shut.append(ctx.text("span", "", "summaryTitle"));
    const chipEls = [];
    const navLabel = filled(config.tocTitle) ? String(config.tocTitle) : "";
    const clauseId = (i) => `legal-clause-${i + 1}`;
    if (chipsOn && clauses.length) {
      const inn = wrapIn(head, "chw");
      const nav = make("nav", "chips c36");
      if (navLabel) nav.setAttribute("aria-label", navLabel);
      if (filled(config.tocTitle)) {
        const p = ctx.text("p", "ctt", "tocTitle");
        nav.append(p);
        chipEls.push(p);
      }
      const ul = make("ul", "cul");
      clauses.forEach(({ c, k }, i) => {
        const li = make("li", "");
        const a = make("a", "chip");
        a.setAttribute("href", `#${clauseId(i)}`);
        const n = num(i + 1), title = String(c.title ?? "").trim();
        a.setAttribute("aria-label", [n, title].filter(Boolean).join(" ") || `Section ${i + 1}`);
        if (n) a.append(aria(make("span", "cn", n)));
        const t = aria(make("span", "cx", String(c.title ?? "")));
        t.dataset.fieldCopy = `clauses.${k}.title`;
        a.append(t);
        li.append(a);
        ul.append(li);
        scope.listen(a, "click", (e) => {
          e.preventDefault();
          go(i);
        });
        chipEls.push(li);
      });
      nav.append(ul);
      inn.append(nav);
      const cline = aria(make("div", "cline"));
      cline.style.gridColumn = "1/-1";
      inn.append(cline);
    } else if (filled(config.tocTitle)) shut.append(ctx.text("span", "", "tocTitle"));
    const body = wrapIn(chapter, "bodyw", false);
    body.parentNode.dataset.actBlock = "body";
    const textNode = (s) => document.createTextNode(s);
    const hidden = (s) => aria(make("span", "mk", s));
    const linkEl = (label, href) => {
      const ok = safeHref(href, 2048);
      const a = make(ok ? "a" : "span", "", label);
      if (ok) a.setAttribute("href", ok);
      return a;
    };
    function inline(el, text) {
      let at = 0;
      for (const m of text.matchAll(INLINE)) {
        if (m.index > at) el.append(textNode(text.slice(at, m.index)));
        if (m[1] !== void 0) el.append(hidden("**"), make("strong", "", m[1]), hidden("**"));
        else if (m[2] !== void 0) el.append(hidden("["), linkEl(m[2], m[3]), hidden(`](${m[3]})`));
        else if (m[4]) el.append(linkEl(m[4], m[4]));
        else el.append(linkEl(m[5], `mailto:${m[5]}`));
        at = m.index + m[0].length;
      }
      if (at < text.length) el.append(textNode(text.slice(at)));
    }
    function buildBody(el, raw) {
      raw.split(/(\n[ \t]*\n\s*)/).forEach((chunk, n) => {
        if (n % 2 || !chunk.trim()) {
          if (chunk) el.append(textNode(chunk));
          return;
        }
        const groups = [];
        for (const row of chunk.split("\n")) {
          const kind = /^- /.test(row) ? "li" : SUB.test(row) ? "sub" : "p";
          const last = groups[groups.length - 1];
          if (last && last.kind === kind) last.rows.push(row);
          else groups.push({ kind, rows: [row] });
        }
        groups.forEach((g, gi) => {
          if (gi) el.append(textNode("\n"));
          if (g.kind === "li") {
            const ul = make("ul", "");
            g.rows.forEach((row, ri) => {
              if (ri) ul.append(textNode("\n"));
              const li = make("li", "");
              li.append(hidden("- "));
              inline(li, row.slice(2));
              ul.append(li);
            });
            el.append(ul);
          } else if (g.kind === "sub") {
            g.rows.forEach((row, ri) => {
              if (ri) el.append(textNode("\n"));
              const lbl = SUB.exec(row)[1];
              const p = make("p", "sub");
              p.append(make("span", "lbl", lbl));
              inline(p, row.slice(lbl.length));
              el.append(p);
            });
          } else {
            const p = make("p", "");
            inline(p, g.rows.join("\n"));
            el.append(p);
          }
        });
      });
    }
    const items = [];
    const labelShown = filled(config.plainLabel);
    let labelPrimary = false;
    clauses.forEach(({ c, k }, i) => {
      const cl = make("section", "cl g");
      cl.id = clauseId(i);
      const n = num(i + 1);
      let big = null, bp = null, bw = null, ring = null;
      if (n) {
        big = aria(make("span", "big"));
        bp = make("span", "bp");
        const bb = make("span", "bb");
        bb.innerHTML = `<svg viewBox="0 0 200 100" preserveAspectRatio="none" focusable="false"><path d="${BAND_D}"/></svg>`;
        bw = make("span", "bw");
        bp.append(bb, make("span", "bs", n), bw);
        big.append(bp, make("span", "bo", n));
        big.insertAdjacentHTML("beforeend", `<svg class="ring" viewBox="0 0 100 62" focusable="false"><path pathLength="1" d="${ringPath(100, 62)}"/></svg>`);
        ring = big.lastElementChild.querySelector("path");
        cl.append(big);
      }
      const h3 = make("h3", "ch");
      h3.tabIndex = -1;
      if (n) h3.append(make("span", "sr-only", n), textNode(" "));
      const tw = make("span", "tw");
      const tt = ctx.text("span", "tt", `clauses.${k}.title`);
      tw.append(tt);
      h3.append(tw);
      cl.append(h3);
      const mg = make("div", "mg");
      const as = make("aside", "as");
      if (labelShown) as.setAttribute("aria-label", String(config.plainLabel));
      const hasPlain = filled(c.plain);
      if (hasPlain && labelShown) {
        const lab = labelPrimary ? aria(make("span", "al", String(config.plainLabel))) : ctx.text("span", "al", "plainLabel");
        if (labelPrimary) lab.dataset.fieldCopy = "plainLabel";
        labelPrimary = true;
        as.append(lab);
      }
      as.append(ctx.text("p", "ap", `clauses.${k}.plain`));
      mg.append(as);
      if (!hasPlain) {
        mg.classList.add("empty");
        aria(mg);
      }
      cl.append(mg);
      if (filled(c.body)) {
        const b = ctx.mark(make("div", "cb"), `clauses.${k}.body`);
        cl.append(b);
        buildBody(b, String(c.body));
      }
      body.append(cl);
      items.push({
        k,
        i,
        cl,
        h3,
        tt,
        big,
        bp,
        bw,
        ring,
        as: hasPlain ? as : null,
        ty: 0,
        by: 0,
        top: 0,
        bot: 0,
        W: 0,
        pr: [P0, P1],
        nr: [N0, N1],
        lp: -1,
        lq: -1,
        ln: -1,
        lv: NaN
      });
    });
    if (labelShown && !labelPrimary) shut.append(ctx.text("span", "", "plainLabel"));
    const endW = make("div", "wrap endw");
    endW.dataset.actBlock = "leave";
    chapter.append(endW);
    const end = make("div", "in g end");
    endW.append(end);
    const ec = make("div", "ec c3");
    end.append(ec);
    let sign = null, ctext = null;
    if (filled(config.contact?.text)) {
      ctext = ctx.text("p", "ctext", "contact.text");
      ec.append(ctext);
      ec.insertAdjacentHTML("beforeend", `<svg class="sign" viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="${SIGN_D}"/></svg>`);
      sign = ec.lastElementChild.querySelector("path");
    }
    if (filled(config.contact?.note)) ec.append(ctx.text("p", "cnote", "contact.note"));
    if (filled(config.contact?.cta?.text)) {
      const href = ctx.href("contact.cta.link");
      const a = make(href ? "a" : "span", "cta");
      if (href) a.setAttribute("href", href);
      a.append(ctx.text("span", "", "contact.cta.text"));
      ec.append(a);
    }
    if (filled(config.backTop?.text)) {
      const bt = make("div", "bt c5");
      const href = ctx.href("backTop.link");
      const a = make(href ? "a" : "span", "back");
      if (href) {
        a.setAttribute("href", href);
        scope.listen(a, "click", (e) => {
          if (!href.startsWith("#")) return;
          const idv = href.slice(1);
          if (idv && idv !== "top" && idv !== chapter.id && document.getElementById(idv)) return;
          e.preventDefault();
          h2.focus({ preventScroll: true });
          window.scrollTo({ top: clamp(docTop(chapter), 0, maxScroll()), behavior: still ? "instant" : "smooth" });
        });
      }
      a.append(ctx.text("span", "", "backTop.text"));
      bt.append(a);
      (wide ? end : ec).append(bt);
    }
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null;
    const startLoop = () => {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        lastFrame = performance.now();
        if (!running.size) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    };
    scope.add(() => {
      for (const a of [...running]) a.cancel();
      running.clear();
    });
    function anim(el, frames, duration, delay = 0, easing = WIPE_EASE) {
      const a = el.animate(frames, { duration, delay, easing, fill: "backwards" });
      running.add(a);
      const end2 = () => running.delete(a);
      a.onfinish = end2;
      a.oncancel = end2;
      startLoop();
      return a;
    }
    function finishAll() {
      for (const a of [...running]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      running.clear();
    }
    const rotOf = () => stw && getComputedStyle(stw).getPropertyValue("--rot").trim() || "-4deg";
    function bloom(delay) {
      if (!stampEl || still || lite) return;
      const rot = rotOf(), on = "circle(150% at 50% 50%)";
      anim(blob, [
        { transform: `rotate(${rot}) scale(.86)`, clipPath: "circle(0% at 50% 50%)" },
        { transform: `rotate(${rot}) scale(.86)`, clipPath: on, offset: 2e-3, easing: "cubic-bezier(.2,.7,.3,1)" },
        { transform: `rotate(${rot}) scale(1.04)`, clipPath: on, offset: BLOOM_UP / (BLOOM_UP + BLOOM_BACK), easing: "ease-in-out" },
        { transform: `rotate(${rot}) scale(1)`, clipPath: on }
      ], BLOOM_UP + BLOOM_BACK, delay, "linear");
      dots.forEach((d, n) => anim(d.el, [{ transform: `translate(${-d.dx}px,${-d.dy}px) scale(0)` }, { transform: "none" }], DOT_MS, delay + n % 3 * 14, DOT_EASE));
      anim(hg, [{ transform: "none" }, { transform: "translateY(2px)", offset: 60 / SHAKE_MS }, { transform: "translateY(-1px)", offset: 130 / SHAKE_MS }, { transform: "none" }], SHAKE_MS, delay, "linear");
    }
    let enter = still || memo.has("head") ? "done" : "idle";
    const enterEls = () => [...wipes, ...stampEl ? [stampEl, blob, dotsEl] : [], ...sumEl ? [sumEl] : [], ...chipEls];
    function pendHead() {
      if (enter !== "idle") return;
      enter = "pend";
      for (const el of enterEls()) el.classList.add("pend");
    }
    function doneHead() {
      if (enter === "done") return;
      enter = "done";
      memo.add("head");
      for (const el of enterEls()) el.classList.remove("pend");
    }
    function wipeHeading(el, delay) {
      const w = el.offsetWidth, h = el.offsetHeight, lh = parseFloat(getComputedStyle(el).lineHeight) || h;
      const lines = clamp(Math.round(h / lh), 1, 4);
      if (lines < 2) {
        anim(el, [{ clipPath: "inset(-.3em 100% -.3em -.3em)" }, { clipPath: "inset(-.3em -.3em -.3em -.3em)" }], WIPE_MS, delay);
        return;
      }
      const total = WIPE_MS + (lines - 1) * WIPE_STEP, steps = 14, pad = 10, frames = [];
      for (let s = 0; s <= steps; s++) {
        const t = s / steps * total, pts = [`${-pad}px ${-pad}px`];
        for (let i = 0; i < lines; i++) {
          const x = -pad + outCubic(clamp((t - i * WIPE_STEP) / WIPE_MS)) * (w + 2 * pad);
          const y0 = i === 0 ? -pad : i * h / lines, y1 = i === lines - 1 ? h + pad : (i + 1) * h / lines;
          pts.push(`${x.toFixed(1)}px ${y0.toFixed(1)}px`, `${x.toFixed(1)}px ${y1.toFixed(1)}px`);
        }
        pts.push(`${-pad}px ${h + pad}px`);
        frames.push({ clipPath: `polygon(${pts.join(",")})` });
      }
      anim(el, frames, total, delay, "linear");
    }
    function playHead() {
      if (enter !== "pend") return;
      enter = "run";
      memo.add("head");
      let hAt = 0;
      wipes.forEach((el, n) => {
        const at = n * WIPE_STEP;
        el.classList.remove("pend");
        if (el === h2) {
          hAt = at;
          wipeHeading(el, at);
        } else anim(el, [{ clipPath: "inset(-.3em 100% -.3em -.3em)" }, { clipPath: "inset(-.3em -.3em -.3em -.3em)" }], WIPE_MS, at);
      });
      if (stampEl) {
        for (const el of [stampEl, blob, dotsEl]) el.classList.remove("pend");
        const rot = rotOf();
        const frames = lite ? [{ transform: `rotate(${rot})`, clipPath: "circle(0% at 50% 50%)" }, { transform: `rotate(${rot})`, clipPath: "circle(80% at 50% 50%)" }] : [
          { transform: "scale(1.35) rotate(-10deg)", clipPath: "circle(0% at 50% 50%)", easing: "ease-in" },
          { transform: `scale(.97) rotate(${rot})`, clipPath: "circle(80% at 50% 50%)", offset: STAMP_IN / (STAMP_IN + STAMP_BACK), easing: "ease-out" },
          { transform: `scale(1) rotate(${rot})`, clipPath: "circle(80% at 50% 50%)" }
        ];
        anim(stampEl, frames, lite ? STAMP_IN : STAMP_IN + STAMP_BACK, hAt + STAMP_AT, "linear");
        if (lite) for (const el of [blob, dotsEl]) anim(el, [{ clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(150% at 50% 50%)" }], 1, hAt + STAMP_AT + STAMP_IN, "linear");
        else bloom(hAt + STAMP_AT + STAMP_IN);
      }
      if (sumEl) {
        sumEl.classList.remove("pend");
        anim(sumEl, [{ clipPath: "inset(0 -40px 100% -40px)" }, { clipPath: "inset(0 -40px -60px -40px)" }], SUM_MS, hAt + SUM_AT);
      }
      chipEls.forEach((el, n) => {
        el.classList.remove("pend");
        anim(el, [{ clipPath: "inset(-4px 100% -4px -4px)" }, { clipPath: "inset(-4px -4px -4px -4px)" }], CHIP_MS, CHIP_AT + Math.min(n, CHIP_CAP - 1) * CHIP_STEP);
      });
      scope.later(() => {
        if (enter === "run") doneHead();
      }, Math.max(CHIP_AT + CHIP_CAP * CHIP_STEP + CHIP_MS, STAMP_AT + STAMP_IN + BLOOM_UP + BLOOM_BACK + 240) + 60);
    }
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    let vh = window.innerHeight, headH = 0, endY = 0, endBot = 0, sr = [S0, S1], amp = 0, hgY = 0, sumY = 0, lastS = -1, lastTop = NaN, lastSH = -1;
    const LAYER = narrow ? [16, 8] : [28, 12];
    function measure() {
      vh = window.innerHeight;
      lastSH = document.documentElement.scrollHeight;
      const cr = chapter.getBoundingClientRect(), docC = cr.top + window.scrollY, maxS = maxScroll();
      headH = head.offsetHeight;
      const bigs = items.filter((e) => e.big);
      if (bigs.length) {
        for (const e of bigs) e.big.style.fontSize = "";
        const col = wide ? 208 : mode === "m" ? 152 : Math.max(120, bigs[0].cl.clientWidth);
        const fs = parseFloat(getComputedStyle(bigs[0].big).fontSize) || 160;
        let widest = 0;
        for (const e of bigs) widest = Math.max(widest, e.bp.offsetWidth);
        if (widest > col - 2) {
          const size = Math.max(72, Math.floor(fs * (col - 2) / widest));
          for (const e of bigs) e.big.style.fontSize = `${size}px`;
        }
      }
      for (const e of items) {
        e.top = e.cl.offsetTop;
        e.bot = e.top + e.cl.offsetHeight;
        e.ty = e.top + e.h3.offsetTop;
        e.by = e.big ? e.top + e.big.offsetTop : e.ty;
        e.W = e.bp ? e.bp.offsetWidth : 0;
        if (e.ring) {
          const w = e.W + 24, h = e.bp.offsetHeight + 24;
          e.ring.ownerSVGElement.setAttribute("viewBox", `0 0 ${w} ${h}`);
          e.ring.setAttribute("d", ringPath(w, h));
        }
        const reachT = (docC + e.ty - maxS) / vh, reachB = (docC + e.by - maxS) / vh;
        e.pr = narrow ? range(PN0, PN1, reachB) : range(P0, P1, reachT);
        e.qr = range(P0, P1, reachT);
        e.nr = range(N0, N1, reachT);
        e.lp = e.lq = e.ln = -1;
        e.lv = NaN;
      }
      if (ctext) {
        endY = ctext.getBoundingClientRect().top - cr.top;
        endBot = endW.getBoundingClientRect().bottom - cr.top;
        sr = range(S0, S1, (docC + endY - maxS) / vh);
        lastS = -1;
      }
      amp = 0;
      if (layerOn) {
        if (sumW) {
          const gap = sumW.getBoundingClientRect().top - sumY - (hg.getBoundingClientRect().bottom - hgY);
          amp = clamp((gap - 40) / (LAYER[0] + LAYER[1]), 0, 1);
        } else amp = 1;
      }
      lastTop = NaN;
    }
    let armed = false;
    const mountY = window.scrollY;
    function arm(top) {
      if (armed) return;
      armed = true;
      if (enter === "wait") {
        if (top >= vh) {
          enter = "idle";
          pendHead();
        } else enter = "soft";
      }
    }
    const pins = /* @__PURE__ */ new Set();
    let signPin = false;
    function paint(e, p, q, n, v) {
      if (e.big && Math.abs(p - e.lp) > 4e-4) {
        e.lp = p;
        const W = e.W;
        e.bp.style.clipPath = p >= 1 ? "" : `inset(-40% ${((1 - p) * (W + 28) - 14).toFixed(2)}px -40% -14px)`;
        if (!layerOn || p <= 0 || p >= 1) e.bw.style.transform = "";
        else {
          const xf = -14 + p * (W + 28);
          e.bw.style.transform = `translate(${(xf - 5).toFixed(2)}px,${(-(xf - 2.5 - W / 2) * TAN).toFixed(2)}px) rotate(-2.5deg)`;
        }
      }
      if (Math.abs(q - e.lq) > 4e-4) {
        e.lq = q;
        e.tt.style.backgroundSize = q >= 1 ? "" : `${(q * 100).toFixed(2)}% 42%`;
      }
      if (e.as && Math.abs(n - e.ln) > 4e-4) {
        e.ln = n;
        if (n >= 1) {
          e.as.style.clipPath = "";
          e.as.style.transform = "";
        } else if (wide) {
          e.as.style.clipPath = `inset(0 0 0 ${((1 - n) * 100).toFixed(2)}%)`;
          e.as.style.transform = `translateX(${((1 - n) * 28).toFixed(2)}px)`;
        } else e.as.style.clipPath = `inset(0 0 ${((1 - n) * 100).toFixed(2)}% 0)`;
      }
      if (e.big && !(Math.abs(v - e.lv) < 0.05)) {
        e.lv = v;
        e.big.style.translate = v ? `0 ${v.toFixed(2)}px` : "";
      }
    }
    function apply(top) {
      lastTop = top;
      if (still) return;
      if (layerOn) {
        const h = clamp((H0 - top / vh) / HLEN, 0, 1) * amp;
        const a = h * LAYER[0], b = -h * LAYER[1];
        if (Math.abs(a - hgY) > 0.05) {
          hgY = a;
          hg.style.translate = a ? `0 ${a.toFixed(2)}px` : "";
        }
        if (sumW && Math.abs(b - sumY) > 0.05) {
          sumY = b;
          sumW.style.translate = b ? `0 ${b.toFixed(2)}px` : "";
        }
      }
      for (const e of items) {
        const tT = (top + e.ty) / vh;
        if (pins.has(e) && (top + e.bot < 0 || top + e.top > vh)) pins.delete(e);
        let p, q, n;
        if (pins.has(e) || !armed && top + e.top >= vh) {
          p = 1;
          q = 1;
          n = 1;
        } else {
          p = glide(prog(narrow ? (top + e.by) / vh : tT, e.pr));
          q = e.big ? clamp((p - QA) / (1 - QA), 0, 1) : glide(prog(tT, e.qr));
          n = prog(tT, e.nr);
        }
        paint(e, p, q, n, paraOn ? clamp((0.5 - tT) * 56, -28, 28) : 0);
      }
      if (sign) {
        if (signPin && (top + endY > vh || top + endBot < 0)) signPin = false;
        const s = signPin || !armed && top + endY >= vh ? 1 : prog((top + endY) / vh, sr);
        if (Math.abs(s - lastS) > 4e-4) {
          lastS = s;
          sign.style.strokeDashoffset = s >= 1 ? "" : (1 - s).toFixed(4);
        }
      }
    }
    function heads(top, instant) {
      if (enter !== "pend" && enter !== "soft") return;
      const b = top + headH;
      if (enter === "soft") {
        if (top < TRIGGER * vh && b > 0) {
          enter = "done";
          memo.add("head");
          if (!instant) bloom(0);
        }
        return;
      }
      if (instant && (b < 0 || top < vh)) doneHead();
      else if (top < TRIGGER * vh && b > 0) playHead();
      else if (b <= 0) doneHead();
    }
    function update(instant) {
      const top = chapter.getBoundingClientRect().top;
      prevTop = top;
      vh = window.innerHeight;
      heads(top, instant);
      apply(top);
      if (instant) finishAll();
    }
    let ringAnim = null, pending = null, arriveTimer = null, gliding = false, stillY = null;
    scope.add(() => {
      ringAnim?.cancel();
    });
    function circle(e) {
      ringAnim?.cancel();
      ringAnim = null;
      for (const x of items) x.big?.classList.remove("ringed");
      if (!e.ring) return;
      if (still) {
        e.big.classList.add("ringed");
        scope.later(() => e.big.classList.remove("ringed"), RING_STILL);
        return;
      }
      const total = RING_IN + RING_HOLD + RING_OUT;
      ringAnim = e.ring.animate([
        { strokeDashoffset: 1, easing: MARK_EASE },
        { strokeDashoffset: 0, offset: RING_IN / total },
        { strokeDashoffset: 0, offset: (RING_IN + RING_HOLD) / total, easing: OUT_EASE },
        { strokeDashoffset: -1 }
      ], { duration: total });
      ringAnim.onfinish = () => {
        ringAnim = null;
      };
    }
    function arrive() {
      if (!pending) return;
      const e = pending;
      pending = null;
      gliding = false;
      stillY = null;
      arriveTimer?.();
      arriveTimer = null;
      lastEventAt = performance.now();
      e.h3.focus({ preventScroll: true });
      update(false);
      circle(e);
    }
    function go(i) {
      const e = items[i];
      if (!e) return;
      measure();
      const y = clamp(docTop(e.h3) - STICK, 0, maxScroll());
      pending = e;
      if (still || Math.abs(window.scrollY - y) < 2) {
        window.scrollTo({ top: y, behavior: "instant" });
        update(true);
        arrive();
        return;
      }
      gliding = true;
      stillY = null;
      window.scrollTo({ top: y, behavior: "smooth" });
      arriveTimer?.();
      arriveTimer = scope.later(arrive, ARRIVE_CAP);
    }
    scope.listen(window, "scrollend", () => {
      if (pending) arrive();
    });
    let lastEventAt = performance.now(), queued = 0, prevTop = NaN;
    const onFrame = () => {
      queued = 0;
      const top = chapter.getBoundingClientRect().top;
      const jump = !gliding && Number.isFinite(prevTop) && Math.abs(top - prevTop) > JUMP * vh;
      prevTop = top;
      vh = window.innerHeight;
      arm(top);
      heads(top, jump);
      apply(top);
      if (jump) finishAll();
    };
    scope.listen(document, "scroll", () => {
      lastEventAt = performance.now();
      if (!queued) {
        queued = 1;
        scope.frame(onFrame);
      }
    }, { passive: true, capture: true });
    const poll = () => {
      const now = performance.now();
      if (document.documentElement.scrollHeight !== lastSH) {
        measure();
        update(false);
      } else {
        const top = chapter.getBoundingClientRect().top;
        if (Math.abs(top - lastTop) > 0.5 && now - lastEventAt > 200) {
          prevTop = top;
          lastEventAt = now;
          vh = window.innerHeight;
          if (Math.abs(window.scrollY - mountY) > 0.5) arm(top);
          update(true);
        } else if (running.size && now - lastFrame > STALL) finishAll();
      }
      const y = window.scrollY;
      if (pending) {
        if (stillY !== null && Math.abs(stillY - y) < 0.5 && now - lastEventAt > POLL) arrive();
        else stillY = y;
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    let lastW = -1;
    function relayout(instant = false) {
      const y = window.scrollY;
      lastW = chapter.clientWidth;
      measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      update(instant);
    }
    const modeChanged = () => modeOf(widthNow()) !== mode;
    scope.listen(window, "resize", () => {
      if (modeChanged()) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout(true);
    });
    if (typeof ResizeObserver === "function") {
      let lastH = -1;
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          if (modeChanged()) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
          relayout();
        } else if (chapter.offsetHeight !== lastH) {
          measure();
          update(false);
        }
        lastH = chapter.offsetHeight;
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    lastW = chapter.clientWidth;
    measure();
    if (enter === "idle") {
      const t = chapter.getBoundingClientRect().top, b = t + headH;
      if (b <= 0) {
        enter = "done";
        memo.add("head");
      } else if (t < vh) {
        enter = "done";
        memo.add("head");
        bloom(INVIEW_AT);
      } else enter = editing ? "soft" : "wait";
    }
    prevTop = chapter.getBoundingClientRect().top;
    update(false);
    function settle() {
      pending = null;
      gliding = false;
      stillY = null;
      arriveTimer?.();
      arriveTimer = null;
      ringAnim?.cancel();
      ringAnim = null;
      for (const x of items) x.big?.classList.remove("ringed");
      if (enter === "soft" || enter === "wait") {
        enter = "done";
        memo.add("head");
      }
      doneHead();
      finishAll();
    }
    function posFor(key) {
      const bottom = docTop(chapter) + chapter.offsetHeight;
      const first = items[0]?.cl || body;
      let y;
      if (key === "head" || key === "top") y = docTop(chapter);
      else if (key === "body") y = docTop(first) - 0.25 * vh;
      else if (key === "middle") {
        const e = items[Math.min(3, items.length - 1)];
        y = docTop(e?.h3 || first) - 0.36 * vh;
      } else y = docTop(endW) - 0.45 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
      return Math.min(maxScroll(), y);
    }
    function pinAt(y) {
      const top = docTop(chapter) - y;
      pins.clear();
      for (const e of items) if (top + e.top < vh) pins.add(e);
      signPin = Boolean(sign) && top + endY < vh;
      apply(top);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      settle();
      measure();
      const y = posFor(key);
      pinAt(y);
      lastEventAt = performance.now();
      return y;
    }
    function reveal(path) {
      const key = String(path || "");
      let y;
      const m = /^clauses\.(\d+)/.exec(key);
      if (m || /^plainLabel/.test(key)) {
        settle();
        measure();
        const e = m && items.find((x) => x.k === Number(m[1])) || items[0];
        y = clamp((e ? docTop(e.h3) : docTop(body)) - STICK, 0, maxScroll());
        pinAt(y);
      } else if (/^(contact|backTop)/.test(key)) y = locate("leave");
      else y = locate("head");
      y = clamp(y, 0, maxScroll());
      window.scrollTo({ top: y, behavior: "instant" });
      lastEventAt = performance.now();
      prevTop = chapter.getBoundingClientRect().top;
      update(true);
    }
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/marker-margin-legal-text/src/index.js
  var defaults = {
    "eyebrow": "Legal",
    "heading": "Privacy policy",
    "updated": {
      "label": "Last updated",
      "date": "2 November 2026"
    },
    "effective": {
      "label": "In effect from",
      "date": "1 December 2026"
    },
    "intro": "How we look after the details you share with us when you book a room, ask a question or stay at Larkspur House.",
    "note": "Sample text for a small business website. Replace it with your own policy and have a professional check it before you publish.",
    "summaryTitle": "The short version",
    "summary": [
      {
        "text": "We ask only for what we need to hold your room and make your breakfast."
      },
      {
        "text": "We never sell or rent your details to anyone."
      },
      {
        "text": "Write to us and we will show you, correct or delete what we hold."
      }
    ],
    "tocTitle": "Jump to",
    "plainLabel": "In plain words",
    "clauses": [
      {
        "title": "Who we are",
        "body": 'Larkspur House is a six-room bed and breakfast at 14 Quarry Lane, run by Nell and Tomas Ashby. When this policy says "we" or "us", it means the two of us and the small team who help us look after guests.\n\nIt covers the details you give us through this website, by email or phone, and while you stay with us.',
        "plain": "A small guesthouse, two owners, one policy for all of it."
      },
      {
        "title": "What we ask for",
        "body": "When you book a room or send us a question, we ask for:\n\n- Your name, email address and phone number\n- Your dates, the room you choose and how many of you are coming\n- Anything you choose to tell us, such as a late arrival, a breakfast preference or an allergy\n\n**Payments.** Your card details go straight to our payment provider. We only see the last four digits and whether the payment went through.",
        "plain": "Just enough to hold your room and cook you breakfast."
      },
      {
        "title": "Why we need it",
        "body": "We use your details to confirm your booking, get your room ready, tell you about anything that affects your stay and reply when you write to us. If you mention an allergy, we use it only to plan your breakfast and share it only with whoever is cooking that morning.\n\nWe send a booking confirmation and a short note a few days before you arrive. Our seasonal newsletter only goes to guests who tick the box to ask for it, and every issue has a one-click unsubscribe link.",
        "plain": "To look after your stay, not to sell you things."
      },
      {
        "title": "Who else sees it",
        "body": "We share your details only with the services that help us run the house, and only what each one needs:\n\n(a) our booking system, which keeps your reservation;\n(b) our payment provider, which handles your card;\n(c) our email service, which sends confirmations and, if you asked for it, the newsletter.\n\nWe never sell or rent your information. We will share it with someone else only if the law requires us to.",
        "plain": "Three services that keep the house running. Nobody buys your data."
      },
      {
        "title": "Cookies",
        "body": "**Cookies we need.** Our booking page uses a few small files to remember your dates while you book.\n\n**Counting visits.** If you say yes on the cookie banner, we also count how many people look at each page. You can change your answer at any time from the Cookie settings link at the foot of every page.",
        "plain": ""
      },
      {
        "title": "How long we keep it",
        "body": "We keep booking and payment records for six years, because our accountant and the tax office ask us to. Messages and newsletter details are deleted once we no longer need them, or straight away if you ask.",
        "plain": "Bookings: six years, for the accounts. Everything else: as short as we can."
      },
      {
        "title": "Your rights",
        "body": "You can ask us for a copy of what we hold about you, ask us to correct it or delete it, or ask us to stop emailing you. Write to hello@larkspurhouse.example and we will answer within 30 days.\n\nIf you are not happy with our answer, you can also complain to the data protection authority where you live.",
        "plain": "Ask, and we'll show it, fix it or delete it."
      },
      {
        "title": "If this policy changes",
        "body": "If we change this policy, we will put the new version on this page and change the dates at the top. If a change affects how we use your details, we will also email guests who have an upcoming booking.",
        "plain": ""
      }
    ],
    "contact": {
      "text": "Questions about your details?",
      "note": "Nell looks after privacy at Larkspur House and usually replies within two days.",
      "cta": {
        "text": "hello@larkspurhouse.example",
        "link": "mailto:hello@larkspurhouse.example"
      }
    },
    "backTop": {
      "text": "Back to top ↑",
      "link": "#legal-top"
    },
    "style": {
      "paper": "#f7f1e6",
      "ink": "#2b211c",
      "muted": "#6b5c52",
      "line": "#ddd1bd",
      "accent": "#b0391d",
      "accentInk": "#fff4e3",
      "band": "#a8371a",
      "bandInk": "#fff4e3",
      "stamp": "#ffe4a8",
      "marker": "#f2cf63",
      "note": "#f8e6a0",
      "aside": "#efe4cf",
      "base": "#f8f6f1",
      "text": "#1b1d1c",
      "subtle": "#5b5f5c",
      "rule": "#dcd8cf",
      "highlight": "#2f6b4f"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 10,
      "numbering": "01",
      "chips": true,
      "dates": "stamp"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-marker-margin-legal-text",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "updated.label", "maxLength": 20 }, { "path": "updated.date", "maxLength": 32 }, { "path": "effective.label", "maxLength": 20 }, { "path": "effective.date", "maxLength": 32 }, { "path": "intro", "maxLength": 240 }, { "path": "note", "maxLength": 160 }, { "path": "summaryTitle", "maxLength": 24 }, { "path": "summary.0.text", "maxLength": 120 }, { "path": "summary.1.text", "maxLength": 120 }, { "path": "summary.2.text", "maxLength": 120 }, { "path": "tocTitle", "maxLength": 24 }, { "path": "plainLabel", "maxLength": 24 }, { "path": "clauses.0.title", "maxLength": 70, "required": true }, { "path": "clauses.0.body", "maxLength": 3e3, "required": true }, { "path": "clauses.0.plain", "maxLength": 160 }, { "path": "clauses.1.title", "maxLength": 70, "required": true }, { "path": "clauses.1.body", "maxLength": 3e3, "required": true }, { "path": "clauses.1.plain", "maxLength": 160 }, { "path": "clauses.2.title", "maxLength": 70, "required": true }, { "path": "clauses.2.body", "maxLength": 3e3, "required": true }, { "path": "clauses.2.plain", "maxLength": 160 }, { "path": "clauses.3.title", "maxLength": 70, "required": true }, { "path": "clauses.3.body", "maxLength": 3e3, "required": true }, { "path": "clauses.3.plain", "maxLength": 160 }, { "path": "clauses.4.title", "maxLength": 70, "required": true }, { "path": "clauses.4.body", "maxLength": 3e3, "required": true }, { "path": "clauses.4.plain", "maxLength": 160 }, { "path": "clauses.5.title", "maxLength": 70, "required": true }, { "path": "clauses.5.body", "maxLength": 3e3, "required": true }, { "path": "clauses.5.plain", "maxLength": 160 }, { "path": "clauses.6.title", "maxLength": 70, "required": true }, { "path": "clauses.6.body", "maxLength": 3e3, "required": true }, { "path": "clauses.6.plain", "maxLength": 160 }, { "path": "clauses.7.title", "maxLength": 70, "required": true }, { "path": "clauses.7.body", "maxLength": 3e3, "required": true }, { "path": "clauses.7.plain", "maxLength": 160 }, { "path": "contact.text", "maxLength": 48 }, { "path": "contact.note", "maxLength": 140 }, { "path": "contact.cta.text", "maxLength": 40 }, { "path": "backTop.text", "maxLength": 20 }],
    links: [{ "path": "contact.cta.link", "maxLength": 600 }, { "path": "backTop.link", "maxLength": 600 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
