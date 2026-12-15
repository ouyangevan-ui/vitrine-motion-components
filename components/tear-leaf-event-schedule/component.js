/*! tear-leaf-event-schedule · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TearLeafEventSchedule = (() => {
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

  // components/tear-leaf-event-schedule/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/tear-leaf-event-schedule/src/runtime/scope.js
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

  // components/tear-leaf-event-schedule/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/tear-leaf-event-schedule/src/runtime/media.js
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

  // components/tear-leaf-event-schedule/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/tear-leaf-event-schedule/src/runtime/form.js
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

  // components/tear-leaf-event-schedule/src/runtime/element.js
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

  // components/tear-leaf-event-schedule/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/tear-leaf-event-schedule/src/effect.js
  var TYPES = 5;
  var MAX_EVENTS = 24;
  var SPANS = [["head", 0, 0.38], ["schedule", 0.38, 4.49], ["foot", 4.49, 4.7]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = {
    "schedule-in": ["schedule", 0.04],
    filtered: ["schedule", 0.08],
    "row-hover": ["schedule", 0.12],
    sold: ["schedule", 0.3],
    past: ["schedule", 0.62],
    "no-match": ["schedule", 0.16],
    rest: ["schedule", 0.2],
    tba: ["schedule", 0.5]
  };
  var RISE_MS = 420;
  var RISE_PX = 12;
  var TK_GAP = 70;
  var TK_GAP_N = 50;
  var TK_SPREAD = 500;
  var DOTS_AT = 120;
  var DOT_FILL = 160;
  var DOT_OUT = 140;
  var DOT_STEP = 55;
  var DOT_SPREAD = 800;
  var STAMP = 220;
  var DRAW = 200;
  var FOLD_MS = 280;
  var CARD_MS = 260;
  var COUNT_MS = 200;
  var IN_STEP = 70;
  var HEAD_MS = 480;
  var IN_PX = 14;
  var LITE_MS = 400;
  var LITE_PX = 12;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var ARRIVE_MS = 1500;
  var SHOW_AT = { head: 0.2, bar: 0.2, tk: 0.15, past: 0.15, foot: 0.2 };
  var TEAR = { wide: [0.8, 0.44], narrow: [0.84, 0.5] };
  var STUB = [0.92, 0.62];
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var LINE_EASE = "cubic-bezier(.3,.8,.3,1)";
  var STAMP_EASE = "cubic-bezier(.2,.9,.3,1.3)";
  var sm = (x) => x * x * (3 - 2 * x);
  var DEF = {
    paper: "#f3eee5",
    ink: "#2a211c",
    muted: "#6a5c51",
    card: "#fbf8f2",
    pad: "#fffdf8",
    tint: "#ece3d6",
    accentSoft: "#f3dccd",
    line: "#e1d7c9",
    line2: "#b2a493",
    accent: "#a5502b",
    onAccent: "#fffdf8",
    type1: "#c4703f",
    type2: "#2f5a48",
    type3: "#3e5878",
    type4: "#c79a35",
    type5: "#7d4f6e",
    typeSoft2: "#dbe7df",
    base: "#f6f2ec",
    text: "#221c18",
    subtle: "#62574e",
    rule: "#ddd3c6",
    highlight: "#8f4a2a",
    surface: "#fffdf9"
  };
  var rgbOf = (value) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const hex = m[1].length === 3 ? m[1].replace(/./g, (ch) => ch + ch) : m[1];
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  var luminance = (rgb) => {
    const [r, g, b] = rgb.map((v) => {
      const x = v / 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  var contrast = (a, b) => {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  var mixRgb = (a, b, p) => a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
  var hexOf = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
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
  var room = (bg, fg, min) => lift(bg, fg, min);
  var liftAll = (colour, bgs, min) => {
    let x = colour;
    for (let i = 0; i < 3; i++) for (const bg of bgs) x = lift(x, bg, min);
    return x;
  };
  var hueTurn = (rgb, deg) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    h = (h + deg + 360) % 360;
    const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
    const [a, bb, c3] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
    return [a, bb, c3].map((v) => (v + m) * 255);
  };
  var deriveTypes = (acc, pg, tx) => [acc, mixRgb(hueTurn(acc, 150), tx, 0.5), hueTurn(acc, -150), mixRgb(hueTurn(acc, 40), pg, 0.9), hueTurn(acc, -60)];
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, cd, pd, ti, as, ln, l2, acc, oa0, ty, s2;
    const darkSet = () => {
      cd = mixRgb(tx, pg, 0.06);
      pd = mixRgb(WHITE, cd, 0.03);
    };
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const light = luminance(pg) > 0.4;
      acc = get("highlight");
      if (light) {
        cd = mixRgb(WHITE, pg, 0.5);
        pd = mixRgb(WHITE, cd, 0.4);
      } else darkSet();
      ti = mixRgb(acc, pg, 0.12);
      as = mixRgb(acc, pg, 0.2);
      ln = mixRgb(tx, pg, 0.14);
      l2 = mixRgb(tx, pg, 0.36);
      mu = mixRgb(tx, pg, 0.6);
      oa0 = best(acc, [tx, pg]);
      ty = deriveTypes(acc, pg, tx);
      s2 = mixRgb(ty[1], pg, light ? 0.16 : 0.22);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      cd = get("card");
      pd = get("pad");
      ti = get("tint");
      as = get("accentSoft");
      ln = get("line");
      l2 = get("line2");
      mu = get("muted");
      acc = get("accent");
      oa0 = get("onAccent");
      ty = [1, 2, 3, 4, 5].map((n) => get(`type${n}`));
      s2 = get("typeSoft2");
      let close = 0;
      for (let i = 0; i < 5; i++) if (ty.some((t, j) => j !== i && dist(t, ty[i]) < 24)) close++;
      const dark = luminance(pg) < 0.18;
      if (dark) {
        darkSet();
        ti = mixRgb(acc, pg, 0.12);
        as = mixRgb(acc, pg, 0.2);
      }
      if (close >= 3) {
        const seed = contrast(ty[0], cd) >= 1.4 ? ty[0] : lift(ty[0], cd, 2);
        ty = deriveTypes(seed, pg, tx);
        s2 = mixRgb(ty[1], pg, dark ? 0.22 : 0.16);
      }
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.14);
      if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.36);
    }
    if (luminance(pg) < 0.18 && contrast(pd, pg) < 1.18) pd = mixRgb(WHITE, pd, 0.06);
    if (contrast(acc, cd) < 1.6) acc = lift(acc, cd, 2.4);
    cd = room(cd, tx, 7);
    pd = room(pd, tx, 7);
    ti = room(ti, tx, 7);
    as = room(as, tx, 7);
    s2 = room(s2, tx, 7);
    mu = liftAll(mu, [pg, cd, pd, ln], 4.5);
    const bf = lift(best(tx, [pg, cd]), tx, 4.5);
    const oa = best(acc, [oa0, tx, pg]);
    const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
    const ib = mixRgb(ac, tx, 0.18);
    const ibf = lift(best(ib, [bf, pg, cd]), ib, 4.5);
    const hb = mixRgb(tx, ac, 0.12);
    const hf = lift(best(hb, [oa, tx, pg]), hb, 4.5);
    const out = { pg, tx, mu, cd, pd, ti, as, ln, l2, ac, oa, bf, ib, ibf, hb, hf, s2 };
    ty.forEach((t, i) => {
      out[`t${i + 1}`] = t;
      out[`f${i + 1}`] = lift(best(t, [tx, bf, WHITE]), t, 4.5);
      out[`g${i + 1}`] = lift(best(t, [tx, pg, oa]), t, 4.5);
    });
    out.gn = lift(best(tx, [pg, oa]), tx, 4.5);
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var TYPE_CSS = [1, 2, 3, 4, 5].map((n) => `.ty${n}{--tc:var(--k-t${n});--tf:var(--k-f${n});--tg:var(--k-g${n})}`).join("");
  var zig = (w) => {
    const pts = [];
    for (let x = 0; x <= w; x += 1.5) pts.push(`${x}px ${x / 1.5 % 2 ? 0 : 3}px`);
    return `polygon(${pts.join(",")},100% 3px,100% 100%,0 100%)`;
  };
  var NOTCH = (a, b) => `radial-gradient(circle var(--nr) at ${a},#0000 calc(100% - .5px),#000 100%),radial-gradient(circle var(--nr) at ${b},#0000 calc(100% - .5px),#000 100%)`;
  var MASK = (a, b) => `-webkit-mask-image:${NOTCH(a, b)};-webkit-mask-composite:source-in;mask-image:${NOTCH(a, b)};mask-composite:intersect`;
  var HOLES = "radial-gradient(circle 2.5px at 18px 50%,var(--k-cd) 2px,#0000 2.6px),radial-gradient(circle 2.5px at calc(100% - 18px) 50%,var(--k-cd) 2px,#0000 2.6px)";
  var ZIGB = "linear-gradient(#000 0 0) top/100% calc(100% - 1.5px) no-repeat,conic-gradient(from -45deg at 50% 100%,#000 90deg,#0000 0) bottom/3px 1.5px repeat-x";
  var SLITV = "linear-gradient(#000 0 0) center/calc(100% - 3px) 100% no-repeat,conic-gradient(from 45deg at 0 50%,#000 90deg,#0000 0) left/1.5px 3px repeat-y,conic-gradient(from 225deg at 100% 50%,#000 90deg,#0000 0) right/1.5px 3px repeat-y";
  var SLITH = "linear-gradient(#000 0 0) center/100% calc(100% - 3px) no-repeat,conic-gradient(from 135deg at 50% 0,#000 90deg,#0000 0) top/3px 1.5px repeat-x,conic-gradient(from -45deg at 50% 100%,#000 90deg,#0000 0) bottom/3px 1.5px repeat-x";
  var M = (v) => `-webkit-mask:${v};mask:${v}`;
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};overflow-x:clip;
  --k-bk:color-mix(in srgb,var(--k-ln) 30%,var(--k-cd));
  padding:calc(clamp(64px,8cqi,120px) * var(--k-d)) clamp(16px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--card)}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1120px;margin:0 auto;border:0 solid var(--pad);border-left-color:var(--tint);border-right-color:var(--accent-soft);border-bottom-color:var(--line)}
.head{max-inline-size:720px;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--on-accent);border-bottom-color:var(--type1)}
.eb{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;color:var(--k-tx)}
.ebt{display:block;min-inline-size:0;text-transform:uppercase;overflow-wrap:anywhere}
.ico{flex:none;inline-size:10px;block-size:10px;border:1px solid var(--k-tx);background:linear-gradient(var(--k-ac) 0 3px,var(--k-pd) 3px)}
.heading{margin:0;font:400 clamp(36px,4cqi,58px)/1.05 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:16px 0 0;max-inline-size:580px;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .heading{font-size:32px;line-height:1.08}
.narrow .intro{font-size:15.5px}
.sched{position:relative;margin-top:calc(44px * var(--k-d));border:0 solid var(--type2);border-left-color:var(--type3);border-right-color:var(--type4);border-bottom-color:var(--type5)}

.fbar{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;min-block-size:40px;margin-bottom:14px}
.fl{font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.chips{display:flex;flex-wrap:wrap;gap:2px 22px}
.chip{position:relative;display:inline-flex;align-items:center;gap:8px;min-block-size:36px;max-inline-size:100%;padding:0 4px;margin:0;border:0;background:transparent;
  color:var(--k-tx);font:500 15px/1.2 ${BODY};cursor:pointer;text-align:left;transition:transform 90ms}
.sw{flex:none;inline-size:8px;block-size:8px;border-radius:1.5px;background:var(--tc,var(--k-l2));transition:background-color 200ms,box-shadow 200ms}
.sw.all{background:conic-gradient(var(--k-t1) 0 25%,var(--k-t2) 0 50%,var(--k-t3) 0 75%,var(--k-t4) 0)}
.cnw{position:relative;display:inline-flex;align-items:flex-start;gap:6px;min-inline-size:0}
.cn{min-inline-size:0;overflow-wrap:anywhere}
.cc{font:500 11px/1 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-mu);position:relative;top:-.2em;white-space:nowrap}
.ul{position:absolute;left:0;right:0;bottom:-7px;block-size:2px;background:var(--k-tx);transform:scaleX(0);transform-origin:100% 50%;transition:transform 140ms cubic-bezier(.4,0,.6,1)}
.chip[aria-checked="true"] .ul{transform:none;transform-origin:0 50%;transition:transform 220ms ${LINE_EASE} 100ms}
.legend{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;font:500 11px/1.3 ${MONO};color:var(--k-mu);
  outline:0 solid var(--type-soft2);caret-color:var(--surface)}
.lgi{display:inline-flex;align-items:center;gap:6px;min-inline-size:0}
.lgi>span{overflow-wrap:anywhere}
.lci{flex:none;inline-size:10px;block-size:12px;border:1px solid var(--k-tx);background:linear-gradient(var(--k-t1) 0 3px,var(--k-pd) 3px)}
.ldot{flex:none;inline-size:7px;block-size:7px;border-radius:50%;background:var(--k-ac)}
.ldot.o{background:transparent;box-shadow:inset 0 0 0 1.5px var(--k-l2)}
.srule{block-size:1px;margin-top:40px;background:var(--k-ln)}
.months{border:0 solid var(--base);border-left-color:var(--text);border-right-color:var(--subtle);border-bottom-color:var(--rule);outline:0 solid var(--highlight)}

.fold{display:grid;grid-template-rows:1fr;transition:grid-template-rows ${FOLD_MS}ms cubic-bezier(.45,0,.2,1)}
.fold>.fin{min-block-size:0;min-inline-size:0;overflow:hidden;clip-path:inset(-24px -24px -24px -24px);transition:clip-path ${FOLD_MS}ms cubic-bezier(.45,0,.2,1)}
.fold.free>.fin{overflow:visible}
.fold.shut{grid-template-rows:0fr}
.fold.shut>.fin{clip-path:inset(0 0 100% 0)}
.cfold{transition-duration:${CARD_MS}ms}
.cfold>.fin{transition-duration:${CARD_MS}ms}

.month{padding-top:calc(56px * var(--k-d))}
.month.m1{padding-top:40px}
.mop{display:grid;grid-template-columns:232px minmax(0,1fr);column-gap:40px;align-items:start;margin:0 0 28px}
.mtx{min-inline-size:0;padding-top:18px}
.moh{margin:0;font:400 clamp(44px,4.6cqi,68px)/1.02 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.mon{display:inline-block;max-inline-size:100%}
.moc{margin:12px 0 0;font:500 13px/1.3 ${MONO};color:var(--k-mu)}
.moc.nocount{display:none}
.mol{display:block;block-size:1px;margin-top:16px;background:var(--k-l2);transform-origin:0 50%}
.mos{display:flex;flex-wrap:wrap;gap:6px 18px;margin:14px 0 0;padding:0;list-style:none;font:500 11px/1.3 ${MONO}}
.msi{display:inline-flex;align-items:center;gap:6px;min-inline-size:0;color:var(--k-tx);transition:color 200ms}
.msn{overflow-wrap:anywhere}
.msc{color:var(--k-mu);font-variant-numeric:tabular-nums}
.msi.off{color:var(--k-mu)}
.msi.off .sw{background:transparent;box-shadow:inset 0 0 0 1.5px var(--k-l2)}

.bcw{position:relative;inline-size:232px;block-size:266px}
.bcal{position:absolute;left:0;top:0;inline-size:232px;block-size:260px;perspective:1200px;perspective-origin:50% 0}
.be{position:absolute;block-size:14px;border:1px solid var(--k-l2);border-top:0;border-radius:0 0 4px 4px;background:var(--k-pd)}
.be1{left:3px;right:3px;bottom:-2px;z-index:0}
.be2{left:6px;right:6px;bottom:-4px;z-index:-1}
.be3{left:9px;right:9px;bottom:-6px;z-index:-2}
.bbar{position:absolute;left:0;right:0;top:0;block-size:18px;z-index:6;border-radius:var(--k-r8) var(--k-r8) 0 0;background:var(--k-ac)}
.bbar::before,.bbar::after{content:"";position:absolute;top:50%;inline-size:8px;block-size:8px;margin-top:-4px;border-radius:50%;background:var(--k-pg);box-shadow:inset 0 0 0 1px var(--k-l2)}
.bbar::before{left:36px}
.bbar::after{right:36px}
.bperf{position:absolute;left:0;right:0;top:18px;block-size:1px;z-index:5;background:repeating-linear-gradient(90deg,var(--k-l2) 0 3px,#0000 3px 6px)}
.bcal.tear .bperf{background:repeating-linear-gradient(90deg,var(--k-tx) 0 3px,#0000 3px 6px)}
.bpg,.bleaf{position:absolute;left:0;right:0;top:18px;padding:12px 10px;background:var(--k-pd);border:1px solid var(--k-l2);border-top:0;border-radius:0 0 4px 4px;overflow:hidden}
.bpg{bottom:0;z-index:1}
.bleaf{block-size:242px;z-index:4;clip-path:var(--bz);transform-origin:4% 0;backface-visibility:hidden;will-change:transform;pointer-events:none}
.bsh{position:absolute;left:1px;right:1px;top:19px;block-size:72px;z-index:2;opacity:0;pointer-events:none;
  background:linear-gradient(color-mix(in srgb,var(--k-tx) 16%,#0000),#0000)}
.brag{position:absolute;left:1px;right:1px;top:19px;block-size:5px;z-index:3;background:var(--k-l2);${M(ZIGB)}}
.brag>i{position:absolute;left:0;right:0;top:0;block-size:4px;background:var(--k-pd);${M(ZIGB)}}
.bflap{position:absolute;top:0;right:0;z-index:3;inline-size:70px;block-size:70px;transform-origin:100% 0;transform:scale(0);
  background:linear-gradient(45deg,var(--k-bk) calc(50% - 1px),var(--k-l2) calc(50% - 1px) calc(50% + .4px),#0000 calc(50% + .4px))}
.bshade{position:absolute;inset:0;z-index:2;opacity:0;background:linear-gradient(color-mix(in srgb,var(--k-tx) 6%,#0000),color-mix(in srgb,var(--k-tx) 30%,#0000))}
.bph{display:flex;align-items:baseline;justify-content:space-between;gap:8px}
.bmo{font:500 13px/1.2 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-tx)}
.byr{font:500 12px/1.2 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-mu)}
.bwk{display:grid;grid-template-columns:repeat(7,1fr);margin-top:10px;font:500 10px/1 ${MONO};text-transform:uppercase;text-align:center;color:var(--k-mu)}
.bgr{display:grid;grid-template-columns:repeat(7,1fr);grid-auto-rows:28px;margin-top:7px}
.bx{position:relative;display:flex;justify-content:center;font:500 11px/1 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-mu)}
.bx>b{position:relative;z-index:1;display:flex;margin-top:1px;align-items:center;justify-content:center;inline-size:22px;block-size:22px;border-radius:50%;font-weight:500;
  transition:background-color 200ms,color 200ms,box-shadow 200ms}
.bx.ev>b{background:var(--tc);color:var(--tg)}
.bx.sp>b{background:var(--sp)}
.bx.many>b::after{content:"";position:absolute;right:-1px;top:-1px;inline-size:4px;block-size:4px;border-radius:50%;background:var(--k-tx);box-shadow:0 0 0 1px var(--k-pd)}
.bx.ev.off>b{background:transparent;box-shadow:inset 0 0 0 1.5px var(--k-l2);color:var(--k-mu)}
.bb{position:absolute;left:0;right:0;bottom:0;block-size:3px;z-index:0;background:var(--tc);transition:background-color 200ms}
.bb.a{left:50%;border-radius:2px 0 0 2px}
.bb.z{right:50%;border-radius:0 2px 2px 0}
.bb.a.z{border-radius:2px}
.bb.l1{bottom:4px}
.bb.off{background:var(--k-l2)}
.bpq{display:flex;align-items:center;justify-content:center}
.bq{font:400 72px/1 ${DISPLAY};color:var(--k-mu)}
.bcov{position:absolute;left:16px;right:16px;top:50%;block-size:121px;margin-top:-60px;background:repeating-linear-gradient(var(--k-ln) 0 1px,#0000 1px 30px)}
.bico{position:absolute;left:50%;top:50%;inline-size:30px;block-size:30px;margin:-15px 0 0 -15px;border:1.5px solid var(--k-tx);background:linear-gradient(var(--k-ac) 0 8px,var(--k-pd) 8px)}
.bico::after{content:"";position:absolute;left:5px;right:5px;bottom:5px;block-size:8px;background:repeating-linear-gradient(90deg,var(--k-l2) 0 3px,#0000 3px 6px)}
.lite .bflap,.lite .bshade{display:none}
.evs{margin:0;padding:0;list-style:none}

.tk{--cw:76px;--chh:92px;--bh:14px;--nr:7px;position:relative;z-index:0;display:grid;grid-template-columns:98px minmax(0,1fr) 14px 14px 236px;
  min-block-size:132px;margin:0 0 14px;padding:20px 22px;transition:transform 90ms}
.tk.nostub{grid-template-columns:98px minmax(0,1fr)}
.bgL{grid-column:1/4;grid-row:1;z-index:-1;margin:-20px 0 -20px -22px;background:var(--k-cd);border:1px solid var(--k-ln);border-right:0;border-radius:var(--k-r10) 0 0 var(--k-r10);
  pointer-events:none;${MASK("100% 0", "100% 100%")}}
.tk.nostub .bgL{grid-column:1/-1;margin:-20px -22px;border:1px solid var(--k-ln);border-radius:var(--k-r10);-webkit-mask-image:none;mask-image:none}

.side{grid-column:4/-1;grid-row:1;position:relative;z-index:2;margin:-20px -22px -20px 0;pointer-events:none;transform-origin:0 100%;transform:rotate(1.2deg)}
.sidein{position:relative;block-size:100%;display:flex;align-items:center;padding:20px 22px 20px 24px;transform-origin:0 50%;transition:transform 180ms ${LINE_EASE}}
.bgR{position:absolute;inset:0;z-index:-1;background:var(--k-cd);border:1px solid var(--k-ln);border-left:0;border-radius:0 var(--k-r10) var(--k-r10) 0;${MASK("0 0", "0 100%")}}
.lite .side{transform:none}

.tr{position:relative;z-index:3;grid-column:3/5;grid-row:1;justify-self:center;inline-size:10px;margin:-20px 0;pointer-events:none}
.dash{position:absolute;left:4.25px;top:8px;bottom:8px;inline-size:1.5px;clip-path:inset(41% 0 0 0);
  background:repeating-linear-gradient(to bottom,var(--k-l2) 0 6px,#0000 6px 11px) 0 0/100% 11px}
.slit{position:absolute;left:50%;top:0;bottom:0;inline-size:7px;margin-left:-3.5px;background:var(--k-l2);clip-path:inset(0 0 58% 0);${M(SLITV)}}
.slit>i{position:absolute;left:1px;right:1px;top:0;bottom:0;background:var(--k-pg);${M(SLITV)}}
.tr::before,.tr::after{content:"";position:absolute;z-index:1;left:50%;top:0;inline-size:calc(var(--nr) * 2);block-size:calc(var(--nr) * 2);margin:calc(var(--nr) * -1) 0 0 calc(var(--nr) * -1);
  border-radius:50%;background:var(--k-pg);box-shadow:inset 0 0 0 1px var(--k-ln);clip-path:inset(50% 0 0 0)}
.tr::after{top:auto;bottom:0;margin:0 0 calc(var(--nr) * -1) calc(var(--nr) * -1);clip-path:inset(0 0 50% 0)}
.calw{grid-column:1;grid-row:1;align-self:start;display:flex;flex-direction:column;gap:14px;inline-size:var(--cw)}
.cal{position:relative;z-index:0;inline-size:var(--cw);block-size:var(--chh)}
.bind{position:absolute;left:0;right:0;top:0;block-size:var(--bh);border-radius:3px 3px 0 0;background:${HOLES},var(--tc,var(--k-tx))}
.tyn,.tyz{--tc:var(--k-tx);--tf:var(--k-bf);--tg:var(--k-gn)}
.pg{position:absolute;left:0;right:0;top:var(--bh);bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;
  background:var(--k-pd);border:1px solid var(--k-l2);border-top:0;border-radius:0 0 3px 3px;overflow:hidden}
.e1,.e2,.e3{position:absolute;block-size:8px;bottom:-3px;left:2px;right:2px;border:1px solid var(--k-l2);border-top:0;border-radius:0 0 3px 3px;background:var(--k-pd);z-index:-1}
.e2{bottom:-6px;left:4px;right:4px;z-index:-2}
.e3{bottom:-9px;left:6px;right:6px;z-index:-3}
.perf{position:absolute;left:0;right:0;top:var(--bh);block-size:1px;background:repeating-linear-gradient(90deg,var(--k-l2) 0 1.5px,#0000 1.5px 3px);z-index:3}
.rag{position:absolute;left:1px;right:1px;top:calc(var(--bh) + 1px);block-size:2px;background:var(--k-ln);clip-path:polygon(0 0,100% 0,100% 100%,0 100%);z-index:1;
  -webkit-mask-image:repeating-linear-gradient(90deg,#000 0 1.5px,#0000 1.5px 3px);mask-image:repeating-linear-gradient(90deg,#000 0 1.5px,#0000 1.5px 3px)}
.wk{font:500 10.5px/1 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu)}
.dd{font:400 40px/1 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-tx)}
.dd.q{color:var(--k-mu)}
.mo{font:500 11px/1 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:var(--k-tx)}
.curl{position:absolute;right:0;bottom:0;z-index:5;inline-size:14px;block-size:14px;clip-path:polygon(100% 0,100% 100%,0 100%);
  background:linear-gradient(135deg,#0000 calc(50% - .5px),var(--k-l2) calc(50% - .5px) calc(50% + .5px),var(--k-ln) calc(50% + .5px));
  transform:scale(0);transform-origin:100% 100%;transition:transform 180ms ${LINE_EASE}}
.dend{margin:0;font:500 11px/1.2 ${MONO};color:var(--k-mu);white-space:nowrap}
.bd{grid-column:2;grid-row:1;min-inline-size:0;padding-right:24px}
.tk.nostub .bd{padding-right:0}
.ttags{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-block-size:22px;margin-bottom:4px}
.ttag{display:inline-flex;align-items:center;gap:6px;font:500 10.5px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.tkn{flex:none;display:inline-flex;align-items:center;justify-content:center;min-inline-size:15px;block-size:15px;padding:0 4px;border-radius:2px;background:var(--tc);color:var(--tf);font:500 9.5px/1 ${MONO};letter-spacing:0}
.tt{margin:0;font:400 24px/1.2 ${DISPLAY};color:var(--k-tx)}
.tl{color:inherit;text-decoration:none}
a.tl::after{content:"";position:absolute;inset:0;z-index:1}
.tn{overflow-wrap:anywhere;background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size 180ms ${LINE_EASE}}
.tk.hov .tn{background-size:100% 1px;transition-duration:220ms}
.when{margin:8px 0 0;font:400 15px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.host{margin:4px 0 0;font:400 14.5px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.tx{margin:8px 0 0;max-inline-size:640px;font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.stub{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:14px;min-inline-size:0;inline-size:100%}
.tk.hov .sidein{transform:translateX(6px) rotate(.6deg);transition-duration:240ms}
.tk.hov{--nr:8px}
.tk.hov .curl{transform:none;transition-duration:200ms}
.pst{display:flex;flex-direction:column;align-items:flex-start;gap:10px;min-inline-size:0;max-inline-size:100%}
.price{margin:0;max-inline-size:100%;font:400 28px/1.1 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-tx);overflow-wrap:anywhere}
.spots{display:flex;flex-direction:column;gap:6px}
.dots{display:grid;grid-template-columns:repeat(8,7px);gap:4px}
.dt{position:relative;inline-size:7px;block-size:7px;border-radius:50%;border:1.5px solid var(--k-l2)}
.dt b{position:absolute;inset:-1.5px;border-radius:50%;background:var(--k-ac);transform:scale(0)}
.dt.on{border-color:var(--k-ac)}
.dt.on b{transform:none}
.sl{margin:0;font:500 12px/1.3 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-tx);overflow-wrap:anywhere}
.lvw{position:relative;display:inline-block;text-align:right}
.lvc{position:absolute;right:0;top:0}
.sg{display:inline-flex;align-items:center;gap:6px;min-block-size:24px;max-inline-size:100%;padding:3px 9px;border-radius:3px;font:500 10.5px/1.2 ${MONO};letter-spacing:.08em;
  text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.s-few{background:var(--k-as)}
.s-few::before{content:"";flex:none;inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-ac)}
.s-wait{background:var(--k-cd);box-shadow:inset 0 0 0 1.5px var(--k-tx)}
.s-sold{background:var(--k-tx);color:var(--k-bf);transform:rotate(-2deg)}
.s-free{background:var(--k-s2)}
.s-past{background:var(--k-ln);color:var(--k-mu)}
.s-other{background:var(--k-ti)}
.legend .sg{min-block-size:20px;padding:2px 7px;font-size:10px}
.bk{position:relative;z-index:2;display:inline-flex;align-items:center;gap:8px;min-block-size:40px;max-inline-size:100%;padding:4px 18px;border:1.5px solid var(--k-tx);border-radius:var(--k-r20);
  background:var(--k-tx);color:var(--k-bf);font:600 14px/1.2 ${BODY};text-decoration:none;pointer-events:auto;transition:background-color 160ms,color 160ms,border-color 160ms,transform 90ms}
.bt{overflow-wrap:anywhere}
.bk.ol{background:var(--k-cd);color:var(--k-tx)}
.hv .bk:hover,.bk:focus-visible{background:var(--k-ib);border-color:var(--k-ib);color:var(--k-ibf)}
.hv .bk.ol:hover,.bk.ol:focus-visible{background:var(--k-tx);border-color:var(--k-tx);color:var(--k-bf)}
.bk svg,.ecta svg,.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform 160ms}
.hv .bk:not(.ol):hover svg,.bk:not(.ol):focus-visible svg{transform:translateX(4px)}

.tk.pk{--cw:56px;--chh:64px;--bh:10px;grid-template-columns:78px minmax(0,1fr) auto;min-block-size:88px;margin:0;padding:16px 0;border-top:1px solid var(--k-ln)}
.pl>li:last-child .tk.pk{border-bottom:1px solid var(--k-ln)}
.tk.pk.nostub{grid-template-columns:78px minmax(0,1fr)}
.pk .bind{background:${HOLES.replaceAll("--k-cd", "--k-pg")},var(--k-l2)}
.pk .pg{gap:1px}
.pk .wk{font-size:9px}
.pk .dd{font-size:28px;color:var(--k-mu)}
.pk .mo{font-size:9px}
.pk .mo{color:var(--k-mu)}
.pk .tt{font-size:20px;color:var(--k-mu)}
.pk .when{color:var(--k-mu)}
.pk .stub{grid-column:3;grid-row:1;inline-size:auto;padding-left:24px;gap:10px}
.pk .price{font-size:20px;color:var(--k-mu)}
.pk .sl{color:var(--k-mu)}
.pk .bk{min-block-size:0;padding:2px 0;border:0;border-radius:0;background:none;color:var(--k-tx);text-decoration:underline 1px;text-underline-offset:4px}
.hv .pk .bk:hover,.pk .bk:focus-visible{background:none;color:var(--k-tx);text-decoration-thickness:2px}

.gb{display:block;block-size:10px;margin-top:12px;border-radius:2px;background:var(--k-ln)}
.gb.w1{inline-size:60%;block-size:16px;margin-top:6px}.gb.w2{inline-size:40%}.gb.w3{inline-size:75%}

.past{padding-top:calc(56px * var(--k-d))}
.prule{display:block;block-size:1px;background:var(--k-ln)}
.mh{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin:28px 0 14px;font-weight:400}
.mn{font:400 24px/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.mc{font:500 13px/1.3 ${MONO};color:var(--k-mu)}
.cw{position:relative;display:inline-block;overflow:hidden;block-size:1.3em;vertical-align:bottom;font-variant-numeric:tabular-nums}
.cw>span{display:block;white-space:nowrap}
.cw>span.old{position:absolute;left:0;top:0}
.nmc{margin:-6px 0 14px;font:400 18px/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}

.ecard{position:relative;display:flex;align-items:center;gap:32px;min-block-size:180px;margin-top:40px;padding:28px 32px;border:1px solid var(--k-ln);border-radius:var(--k-r10);background:var(--k-cd)}
.ecard .cal{--cw:76px;--chh:92px;--bh:14px}
.ecard .calw{inline-size:76px;flex:none}
.etx{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:16px;min-inline-size:0}
.et{margin:0;max-inline-size:560px;font:400 24px/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.ew{display:block;min-inline-size:0}
.ew.off{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%)}
.ew.off>.et{inline-size:400px}
.ecta,.cta{position:relative;display:inline-flex;align-items:center;gap:8px;text-decoration:none;overflow-wrap:anywhere;transition:background-color .16s,color .16s,transform 90ms}
.ecta{min-block-size:40px;padding:6px 18px;border:1.5px solid var(--k-tx);border-radius:var(--k-r20);color:var(--k-tx);font:600 14px/1.2 ${BODY}}
.hv .ecta:hover,.ecta:focus-visible{background:var(--k-tx);color:var(--k-bf)}

.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:calc(56px * var(--k-d));padding-top:28px;border-top:1px solid var(--k-ln)}
.foot.bare{padding-top:0;min-block-size:2px}
.foot.nonote{justify-content:flex-end}
.fnote{flex:0 1 600px;min-inline-size:0;margin:0;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cta{gap:10px;min-block-size:48px;padding:8px 24px;border-radius:var(--k-r24);background:var(--k-ac);color:var(--k-oa);font:600 15px/1.2 ${BODY}}
.hv .cta:hover,.cta:focus-visible{background:var(--k-hb);color:var(--k-hf)}
.hv .cta:hover svg,.cta:focus-visible svg{transform:translateX(4px)}
${TYPE_CSS}

.narrow .fbar{display:block}
.narrow .fl{display:block;margin-bottom:4px}
.narrow .chips{gap:0 18px}
.narrow .chip{font-size:14px}
.narrow .month{padding-top:40px}
.narrow .mop{grid-template-columns:136px minmax(0,1fr);column-gap:16px;margin-bottom:22px}
.narrow .mtx{padding-top:10px}
.narrow .moh{font-size:28px;line-height:1.08}
.narrow .moc{margin-top:8px;font-size:12px}
.narrow .mol{margin-top:12px}
.narrow .mos{gap:4px 12px;margin-top:10px}
.narrow .bcw{inline-size:136px;block-size:162px}
.narrow .bcal{inline-size:136px;block-size:156px}
.narrow .be{block-size:10px}
.narrow .bbar{block-size:12px}
.narrow .bbar::before,.narrow .bbar::after{inline-size:6px;block-size:6px;margin-top:-3px}
.narrow .bbar::before{left:21px}
.narrow .bbar::after{right:21px}
.narrow .bperf{top:12px}
.narrow .bpg,.narrow .bleaf{top:12px;padding:10px;display:flex;flex-direction:column}
.narrow .bleaf{block-size:144px}
.narrow .brag,.narrow .bsh{top:13px}
.narrow .bsh{block-size:44px}
.narrow .bflap{inline-size:36px;block-size:36px}
.narrow .bq{font-size:48px}
.narrow .bcov{left:12px;right:12px;block-size:121px}
.narrow .bico{inline-size:24px;block-size:24px;margin:-12px 0 0 -12px;background:linear-gradient(var(--k-ac) 0 6px,var(--k-pd) 6px)}
.narrow .bico::after{left:4px;right:4px;bottom:4px;block-size:6px}
.bnm{display:block;font:400 30px/1 ${DISPLAY};color:var(--k-tx)}
.bny{display:block;margin-top:4px;font:500 10.5px/1.2 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-mu)}
.bds{display:grid;grid-template-columns:repeat(5,16px);gap:5px 6px;margin-top:auto}
.bds>.bx{display:block}
.bds>.bx>b{inline-size:16px;block-size:16px;font-size:9.5px}
.bmore{display:flex;align-items:center;justify-content:center;font:500 9.5px/1 ${MONO};color:var(--k-mu)}
.narrow .tk{--cw:56px;--chh:68px;--bh:10px;grid-template-columns:60px minmax(0,1fr);grid-template-rows:auto 10px 10px auto;min-block-size:0;padding:16px}
.narrow .tk.nostub{grid-template-rows:auto}
.narrow .calw{grid-column:1;grid-row:1;gap:12px}
.narrow .bd{grid-column:2;grid-row:1;padding:0 0 0 4px}
.narrow .bgL{grid-column:1/-1;grid-row:1/3;margin:-16px -16px 0 -16px;border:1px solid var(--k-ln);border-bottom:0;border-radius:var(--k-r10) var(--k-r10) 0 0;${MASK("0 100%", "100% 100%")}}
.narrow .tk.nostub .bgL{grid-row:1;margin:-16px;border:1px solid var(--k-ln);border-radius:var(--k-r10);-webkit-mask-image:none;mask-image:none}
.narrow .side{grid-column:1/-1;grid-row:3/5;margin:0 -16px -16px;transform-origin:100% 0;transform:rotate(-.7deg)}
.narrow .sidein{padding:16px;transform-origin:50% 0}
.narrow .bgR{border:1px solid var(--k-ln);border-top:0;border-radius:0 0 var(--k-r10) var(--k-r10);${MASK("0 0", "100% 0")}}
.narrow.lite .side{transform:none}
.narrow .tr{grid-column:1/-1;grid-row:2/4;justify-self:stretch;align-self:center;inline-size:auto;block-size:10px;margin:0 -16px}
.narrow .dash{left:8px;right:8px;top:4.25px;bottom:auto;inline-size:auto;block-size:1.5px;clip-path:inset(0 0 0 41%);
  background:repeating-linear-gradient(90deg,var(--k-l2) 0 6px,#0000 6px 11px) 0 0/11px 100%}
.narrow .slit{left:0;right:0;top:50%;bottom:auto;inline-size:auto;block-size:7px;margin:-3.5px 0 0;clip-path:inset(0 58% 0 0);${M(SLITH)}}
.narrow .slit>i{left:0;right:0;top:1px;bottom:1px;${M(SLITH)}}
.narrow .tr::before{left:0;top:50%;margin:calc(var(--nr) * -1) 0 0 calc(var(--nr) * -1);clip-path:inset(0 0 0 50%)}
.narrow .tr::after{left:auto;right:0;top:50%;bottom:auto;margin:calc(var(--nr) * -1) calc(var(--nr) * -1) 0 0;clip-path:inset(0 50% 0 0)}
.narrow .stub{flex-direction:row;align-items:center;gap:12px}
.narrow .pst{flex:1 1 auto;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px 14px}
.narrow .bk{flex:none;margin:0 0 0 auto;padding:4px 14px;font-size:13.5px;white-space:nowrap}
.narrow .dd{font-size:28px}
.narrow .wk,.narrow .mo{font-size:9.5px}
.narrow .tt{font-size:20px}
.narrow .when{font-size:14px}
.narrow .host{font-size:13.5px}
.narrow .tx{font-size:14px}
.narrow .price{font-size:22px}
.narrow .dots{grid-template-columns:repeat(8,6px)}
.narrow .dt{inline-size:6px;block-size:6px}
.narrow .tk:active .sidein{transform:translateY(3px)}
.narrow .tk.pk{--cw:44px;--chh:52px;grid-template-columns:52px minmax(0,1fr);grid-template-rows:auto auto;padding:14px 0}
.narrow .tk.pk.nostub{grid-template-rows:auto}
.narrow .pk .dd{font-size:20px}
.narrow .pk .wk,.narrow .pk .mo{font-size:8px}
.narrow .pk .tt{font-size:17px}
.narrow .pk .stub{grid-column:2;grid-row:2;padding:10px 0 0 4px;flex-wrap:wrap}
.narrow .pk .bk{margin:0}
.narrow .ecard{flex-direction:column;align-items:stretch;gap:20px;padding:22px 18px}
.narrow .ecta{justify-content:center;inline-size:100%}
.narrow .et{font-size:21px}
.narrow .foot{display:block}
.narrow .cta{display:flex;justify-content:center;inline-size:100%;margin-top:18px}
.chip:active,.bk:active,.ecta:active,.cta:active{transform:scale(.97)}
.nohv .tk:not(.pk):active{transform:scale(.98)}
.narrow .tk:active{transform:none}

.still .tk.dim{--tc:var(--k-l2)}
.still .tk.dim .tt,.still .tk.dim .when,.still .tk.dim .price{color:var(--k-mu)}
.still .tk.dim .bk:not(.ol){background:var(--k-cd);color:var(--k-tx)}
.still .tk.dim.pk .bk{background:none}
.still .tk.lit::before{content:"";position:absolute;left:0;top:10px;bottom:10px;inline-size:3px;border-radius:2px;background:var(--tc,var(--k-tx))}
.still .tk.hov .sidein{transform:none}
.still .bk svg,.still .cta svg{transform:none!important}
.still *{transition:none!important}
.still .fold.shut *{font-size:0!important}

.head.pend .ein{opacity:0}
.bar.pend>*{opacity:0}
.tk.pend{opacity:0}
.past.pend{opacity:0}
.foot.pend{opacity:0}
.pendl{opacity:0}

@media print{
  .bleaf,.bsh{display:none!important}
  .mon,.mol{transform:none!important}
  .brag{clip-path:none!important}
  .bcal.tear .bperf{background:repeating-linear-gradient(90deg,var(--k-l2) 0 3px,#0000 3px 6px)!important}
  .side{transform:rotate(1.2deg)!important}
  .dash{clip-path:inset(41% 0 0 0)!important}
  .slit{clip-path:inset(0 0 58% 0)!important}
  .narrow .side{transform:rotate(-.7deg)!important}
  .narrow .dash{clip-path:inset(0 0 0 41%)!important}
  .narrow .slit{clip-path:inset(0 58% 0 0)!important}
  .lite .side{transform:none!important}
  .tk.pend,.head.pend .ein,.bar.pend>*,.past.pend,.foot.pend,.pendl{opacity:1!important}
}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var trim = (value) => String(value ?? "").trim();
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var LANGS = { en: "en-GB", fr: "fr-FR", de: "de-DE", es: "es-ES", it: "it-IT", nl: "nl-NL", pt: "pt-PT", ja: "ja-JP", zh: "zh-CN" };
  var EN_MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  var TIME_RE = /(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?/i;
  function minutesOf(value) {
    const m = TIME_RE.exec(String(value ?? ""));
    if (!m) return null;
    let h = Number(m[1]);
    const mi = m[2] ? Number(m[2]) : 0, ap = String(m[3] || "").toLowerCase().replace(/\./g, "");
    if (ap === "pm" && h < 12) h += 12;
    if (ap === "am" && h === 12) h = 0;
    if (h > 24 || mi > 59) return null;
    return h * 60 + mi;
  }
  var daysIn = (y, m) => y ? new Date(Date.UTC(y, m, 0)).getUTCDate() : [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  function monthTable(locale) {
    const list = EN_MONTHS.map((full, i) => ({ m: i + 1, names: /* @__PURE__ */ new Set([full, full.slice(0, 3), ...full === "september" ? ["sept"] : []]) }));
    if (!/^en/.test(locale)) {
      try {
        for (const opt of [{ month: "long" }, { month: "short" }]) {
          const f = new Intl.DateTimeFormat(locale, { ...opt, timeZone: "UTC" });
          list.forEach((x) => {
            const n = f.format(Date.UTC(2001, x.m - 1, 1)).toLowerCase().replace(/\./g, "").trim();
            if (n && !/\d/.test(n)) x.names.add(n);
          });
        }
      } catch {
      }
    }
    return list;
  }
  function readDate(raw, months, order = "dmy") {
    const s = trim(raw).replace(/^sample\s*:?\s*/i, "");
    if (!s) return null;
    const ok = (y, m2, d, wd = "") => m2 >= 1 && m2 <= 12 && d >= 1 && d <= daysIn(y, m2) ? { y: y || null, m: m2, d, wd } : null;
    const words = s.split(/[^\p{L}]+/u).filter(Boolean);
    const monthOf = (t) => {
      const w = t.toLowerCase();
      const hit = months.find((x) => x.names.has(w));
      return hit ? hit.m : null;
    };
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?!\d)/.exec(s);
    if (m) return ok(+m[1], +m[2], +m[3]);
    m = /(?:(\d{4})\s*年\s*)?(\d{1,2})\s*月\s*(\d{1,2})\s*日?/.exec(s);
    if (m) return ok(m[1] ? +m[1] : null, +m[2], +m[3]);
    const mw = words.find((w) => monthOf(w));
    if (mw) {
      const nums = s.replace(/(\d)(st|nd|rd|th)\b/gi, "$1").match(/\d+/g) || [];
      let y = null, d = null;
      for (const t of nums) {
        if (t.length === 4) {
          if (y === null) y = +t;
        } else if (d === null && t.length <= 2) d = +t;
      }
      if (d === null) return null;
      const wd = words.find((w) => w !== mw && !/^(st|nd|rd|th|of|de|der|el|la|le)$/i.test(w)) || "";
      return ok(y, monthOf(mw), d, wd);
    }
    m = /(?:^|[^\d])(\d{1,2})[/.\-](\d{1,2})(?:[/.\-](\d{2,4}))?(?!\d)/.exec(s);
    if (m) {
      const a = +m[1], b = +m[2];
      const [d, mo] = order === "mdy" ? [b, a] : [a, b];
      const y = m[3] ? m[3].length === 2 ? 2e3 + +m[3] : m[3].length === 4 ? +m[3] : null : null;
      return ok(y, mo, d, words[0] || "");
    }
    return null;
  }
  var isoDate = (raw) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trim(raw));
    if (!m) return null;
    const y = +m[1], mo = +m[2], d = +m[3];
    return mo >= 1 && mo <= 12 && d >= 1 && d <= daysIn(y, mo) ? { y, m: mo, d, wd: "" } : null;
  };
  var intOf = (value) => {
    const m = /\d+/.exec(String(value ?? ""));
    return m ? Number(m[0]) : null;
  };
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 10, 0, 24);
    const filterOn = motion.filter !== false, dotsOn = motion.dots !== false;
    const docLang = (() => {
      try {
        return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
      } catch {
        return "en";
      }
    })();
    const setLocale = LANGS[motion.lang] || "en-GB";
    const locale = motion.lang && motion.lang !== "en" && LANGS[motion.lang] ? setLocale : docLang.split("-")[0].toLowerCase() === "en" ? setLocale : docLang;
    const order = motion.dateOrder === "mdy" ? "mdy" : "dmy";
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `tl${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const moving = !still;
    const pageLang = (() => {
      try {
        return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
      } catch {
        return "en";
      }
    })();
    const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
    const noun = trim(config.countNoun), one = trim(config.countOne);
    const tplOf = (n) => plural.select(n) === "one" ? one || noun : noun || one;
    const fillN = (tpl, n) => (tpl.includes("{n}") ? tpl.replace(/\{n\}/g, numFmt.format(n)) : `${numFmt.format(n)} ${tpl}`).trim();
    const countStr = (n) => fillN(tplOf(n), n);
    const countWords = (n) => noun || one ? countStr(n) : "";
    const ofStr = (m, n) => {
      const t = trim(config.countOf);
      return t ? t.replace(/\{n\}/g, numFmt.format(m)).replace(/\{count\}/g, countStr(n)).trim() : `${numFmt.format(m)} / ${countStr(n)}`;
    };
    const lab = (key) => trim(config[key]).toLowerCase();
    const W = { few: lab("fewLabel"), wait: lab("waitlistLabel"), sold: lab("soldLabel"), free: lab("freeLabel"), past: lab("pastLabel") };
    const statusOf = (value) => {
      const s = trim(value).toLowerCase();
      if (!s) return "";
      for (const key of ["past", "few", "wait", "sold", "free"]) if (W[key] && s === W[key]) return key;
      return "other";
    };
    const typeNames = Array.from({ length: TYPES }, (_, n) => trim(config.types?.[n]?.name));
    const types = typeNames.map((name, n) => ({ n, name })).filter((x) => x.name);
    const typeOf = (value) => {
      const s = trim(value);
      if (/^[1-5]$/.test(s)) return Number(s) - 1;
      const hit = types.find((x) => x.name.toLowerCase() === s.toLowerCase());
      return s && hit ? hit.n : null;
    };
    const months = monthTable(locale);
    const fmt = (opt) => {
      try {
        return new Intl.DateTimeFormat(locale, { ...opt, timeZone: "UTC" });
      } catch {
        return new Intl.DateTimeFormat("en-GB", { ...opt, timeZone: "UTC" });
      }
    };
    const F = { wk: fmt({ weekday: "short" }), wn: fmt({ weekday: "narrow" }), mo: fmt({ month: "short" }), my: fmt({ month: "long", year: "numeric" }), ml: fmt({ month: "long" }), dm: fmt({ day: "numeric", month: "short" }) };
    const clean = (s) => s.replace(/\.$/, "");
    const weekStart = (() => {
      try {
        const L = new Intl.Locale(locale);
        const w = (typeof L.getWeekInfo === "function" ? L.getWeekInfo() : L.weekInfo) || null;
        const f = Number(w?.firstDay);
        return f >= 1 && f <= 7 ? f : 1;
      } catch {
        return 1;
      }
    })();
    const list = (Array.isArray(config.events) ? config.events : []).slice(0, MAX_EVENTS);
    const recs = list.map((e, k) => {
      const ev = e || {}, st = statusOf(ev.status), leftN = filled(ev.left) ? intOf(ev.left) : null, totalN = filled(ev.total) ? intOf(ev.total) : null;
      const past = st === "past";
      return {
        k,
        e: ev,
        base: `events.${k}`,
        p: isoDate(ev.dateIso) || readDate(ev.date, months, order),
        min: minutesOf(ev.time),
        type: typeOf(ev.type),
        st,
        past,
        leftN,
        totalN,
        autoSold: !past && !st && filled(ev.left) && leftN === 0,
        open: true
      };
    });
    const firstYear = recs.find((r) => r.p?.y)?.p.y ?? null, noYear = firstYear === null;
    let prev = null;
    for (const r of recs) {
      const p = r.p;
      if (!p) continue;
      if (p.y) r.y = p.y;
      else if (prev) r.y = prev.y + (prev.m > p.m ? 1 : 0);
      else r.y = firstYear ?? 1;
      if (r.y) prev = { y: r.y, m: p.m };
      r.m = p.m;
      r.d = p.d;
      r.wk = !noYear ? clean(F.wk.format(Date.UTC(r.y, p.m - 1, p.d))) : p.wd;
      r.mo = clean(F.mo.format(Date.UTC(2001, p.m - 1, 1)));
      r.key = (r.y || 0) * 1e4 + p.m * 100 + p.d;
      const pe = readDate(r.e.dateEnd, months, order);
      if (pe) {
        const y = pe.y || (!noYear ? r.y + (pe.m < p.m ? 1 : 0) : 2001);
        r.endTxt = clean(F.dm.format(Date.UTC(y, pe.m - 1, pe.d)));
        const ey = pe.y && !noYear ? pe.y : r.y + (pe.m < p.m ? 1 : 0);
        const endKey = ey * 1e4 + pe.m * 100 + pe.d;
        if (endKey > r.key) r.endKey = endKey;
      }
    }
    for (const r of recs) r.kind = r.past ? "past" : r.p ? "up" : "tba";
    const byTime = (a, b) => (a.min ?? Infinity) - (b.min ?? Infinity) || a.k - b.k;
    const ups = recs.filter((r) => r.kind === "up").sort((a, b) => a.key - b.key || byTime(a, b));
    const tbas = recs.filter((r) => r.kind === "tba");
    const pasts = recs.filter((r) => r.kind === "past").sort((a, b) => !a.p - !b.p || (a.p && b.p ? b.key - a.key || byTime(a, b) : a.k - b.k));
    const monthGroups = [];
    for (const r of ups) {
      const ym = `${r.y || 0}-${r.m}`;
      let g = monthGroups[monthGroups.length - 1];
      if (!g || g.ym !== ym) {
        g = { ym, y: r.y, m: r.m, recs: [] };
        monthGroups.push(g);
      }
      g.recs.push(r);
    }
    const upcoming = [...ups, ...tbas];
    const normT = (q) => String(q ?? "").toLowerCase().replace(/[\u2018\u2019\u02bc]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, " ").trim();
    const sampleSet = new Set((Array.isArray(ctx.sampleTitles) ? ctx.sampleTitles : []).map(normT));
    const isSample = (e) => /^\s*sample\b/i.test(String(e?.date ?? "")) || /^\s*sample\b/i.test(String(e?.title ?? "")) || sampleSet.has(normT(e?.title));
    const countsOn = motion.showCounts !== false && recs.length > 0 && recs.every((r) => !isSample(r.e)) && Boolean(noun || one);
    const headTxt = (text) => countsOn ? text : "";
    const filterUi = filterOn && types.length >= 2;
    const options = [];
    if (filterUi) {
      if (filled(config.allLabel)) options.push({ key: "all", name: trim(config.allLabel), path: "allLabel", n: null });
      for (const x of types) options.push({ key: x.n, name: x.name, path: `types.${x.n}.name`, n: x.n });
    }
    const startKey = options.length ? options[0].key : "all";
    let filter = startKey, forced = null;
    const inF = (r) => filter === "all" || r.type === filter;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["nohv", !hoverable]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    for (const cap of [8, 10, 20, 24]) chapter.style.setProperty(`--k-r${cap}`, `${Math.min(radius, cap)}px`);
    chapter.style.setProperty("--bz", zig(narrow ? 136 : 232));
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const typeColour = (r) => r.type !== null ? plan[`t${r.type + 1}`] : plan.tx;
    const tyCls = (r) => r.type !== null ? `ty${r.type + 1}` : "tyn";
    const numOn = (cols) => {
      let pick = plan.tx, val = -1;
      for (const c of [plan.tx, plan.pg, plan.oa]) {
        const v = Math.min(...cols.map((x) => contrast(rgbOf(c), rgbOf(x))));
        if (v > val) {
          val = v;
          pick = c;
        }
      }
      return pick;
    };
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const headIn = [];
    if (filled(config.eyebrow)) {
      const eb = make("p", "eb");
      const ico = hidden(make("i", "ico ein"));
      const ebt = ctx.text("span", "ebt ein", "eyebrow");
      eb.append(ico, ebt);
      head.append(eb);
      headIn.push(ico, ebt);
    }
    const heading = ctx.text("h2", "heading ein", "heading");
    heading.id = `${id}-h`;
    head.append(heading);
    headIn.push(heading);
    if (filled(config.intro)) {
      const intro = ctx.text("p", "intro ein", "intro");
      head.append(intro);
      headIn.push(intro);
    }
    const sched = make("div", "sched");
    sched.dataset.actBlock = "schedule";
    const bar = make("div", "bar");
    sched.append(bar);
    const chips = [];
    if (filterUi) {
      const fbar = make("div", "fbar");
      let labelId = null;
      if (filled(config.filterLabel)) {
        const fl = ctx.text("span", "fl", "filterLabel");
        fl.id = labelId = `${id}-fl`;
        fbar.append(fl);
      }
      const group = make("div", "chips");
      group.setAttribute("role", "radiogroup");
      group.setAttribute("aria-labelledby", labelId || `${id}-h`);
      for (const o of options) {
        const n = o.key === "all" ? upcoming.length : upcoming.filter((r) => r.type === o.n).length;
        const btn = make("button", "chip");
        btn.type = "button";
        btn.setAttribute("role", "radio");
        const words = countsOn ? countWords(n) : "";
        btn.setAttribute("aria-label", words ? `${o.name}, ${words}` : o.name);
        const cnw = make("span", "cnw");
        cnw.append(ctx.text("span", "cn", o.path), ...words ? [hidden(make("span", "cc", words))] : [], hidden(make("i", "ul")));
        btn.append(hidden(make("i", `sw${o.key === "all" ? " all" : ` ty${o.n + 1}`}`)), cnw);
        group.append(btn);
        chips.push({ o, btn });
      }
      fbar.append(group);
      bar.append(fbar);
    }
    const legend = make("div", "legend");
    const stash = hidden(make("span", "stash"));
    const toStash = (path) => stash.append(ctx.text("span", "", path));
    {
      const add = (...nodes) => {
        const it = make("span", "lgi");
        it.append(...nodes);
        legend.append(it);
      };
      const countNodes = (tpl, n, cls) => {
        const t = tpl.includes("{n}") ? tpl : `{n} ${tpl}`, out = [];
        t.split("{n}").forEach((part, i) => {
          if (i) out.push(document.createTextNode(`${numFmt.format(n)} `));
          if (part.trim()) out.push(make("span", cls, part.trim()));
        });
        return out;
      };
      if (countsOn) add(...countNodes(tplOf(upcoming.length), upcoming.length, "lgn"));
      if (one) add(hidden(make("i", "lci")), ...countNodes(one, 1, "lgo"));
      for (const key of ["countNoun", "countOne", "countOf"]) if (filled(config[key])) toStash(key);
      const usedSt = /* @__PURE__ */ new Set();
      for (const r of recs) {
        if (r.st && r.st !== "other") usedSt.add(r.st);
        if (r.autoSold) usedSt.add("sold");
      }
      const spotsUsed = recs.some((r) => !r.past && filled(r.e.left));
      if (filled(config.spotsLabel)) {
        if (spotsUsed) add(hidden(make("i", "ldot")), hidden(make("i", "ldot o")), ctx.text("span", "lgs", "spotsLabel"));
        else toStash("spotsLabel");
      }
      for (const [key, cls, st] of [["fewLabel", "s-few", "few"], ["waitlistLabel", "s-wait", "wait"], ["soldLabel", "s-sold", "sold"], ["freeLabel", "s-free", "free"], ["pastLabel", "s-past", "past"]]) {
        if (!filled(config[key])) continue;
        if (usedSt.has(st)) add(ctx.text("span", `sg ${cls}`, key));
        else toStash(key);
      }
    }
    for (const r of recs) if (filled(r.e.dateIso)) toStash(`${r.base}.dateIso`);
    chapter.append(stash);
    bar.append(legend, hidden(make("div", "srule")));
    const live = make("div", "sr-only");
    live.setAttribute("aria-live", "polite");
    sched.append(live);
    const links = [];
    const hoverTk = [];
    const addLink = (a, path) => {
      const href = ctx.href(path);
      links.push({ a, href });
      return a;
    };
    const foldOf = (cls, tag = "div") => {
      const f = make(tag, `fold ${cls} free`);
      const fin = make("div", "fin");
      f.append(fin);
      return { f, fin };
    };
    function calendar(r, kind) {
      const calw = hidden(make("div", "calw"));
      const cal = make("div", "cal");
      cal.append(make("i", "e1"), make("i", "e2"));
      if (r?.endTxt && kind !== "blank") cal.append(make("i", "e3"));
      const pg = make("div", "pg");
      if (kind === "tba" || kind === "pastq") pg.append(make("span", "dd q", "?"));
      else if (kind === "blank") pg.append(make("span", "dd q", "—"));
      else {
        if (r.wk) pg.append(make("span", "wk", r.wk));
        pg.append(make("span", "dd", String(r.d)), make("span", "mo", r.mo));
      }
      cal.append(pg, make("i", "bind"), make("i", "perf"), make("i", "rag"));
      if (kind === "up" || kind === "tba") cal.append(make("i", "curl"));
      calw.append(cal);
      if (r?.endTxt && kind !== "blank") calw.append(make("p", "dend", `→ ${r.endTxt}`));
      return { calw, cal };
    }
    function buildTicket(r) {
      const past = r.kind === "past", e = r.e, base = r.base;
      const { f: li, fin } = foldOf("efold", "li");
      const tk = make("article", `tk${past ? " pk" : ""} ${r.type !== null ? `ty${r.type + 1}` : "tyn"}`);
      fin.append(tk);
      const tagKind = r.st || (r.autoSold ? "sold" : "");
      const stubOn = filled(e.price) || filled(e.left) || Boolean(tagKind) || filled(e.cta?.text);
      if (!stubOn) tk.classList.add("nostub");
      if (!past) {
        tk.append(hidden(make("i", "bgL")));
        if (stubOn) {
          const tr = hidden(make("i", "tr")), dash = make("i", "dash"), slit = make("i", "slit");
          slit.append(make("i"));
          tr.append(dash, slit);
          tk.append(tr);
          Object.assign(r, { tr, dash, slit });
        }
      }
      const c = calendar(r, r.kind === "past" && !r.p ? "pastq" : r.kind);
      tk.append(c.calw);
      r.cal = c.cal;
      const bd = make("div", "bd");
      const typeShown = filled(e.type) && !(/^\s*\d+\s*$/.test(String(e.type)) && !(r.type !== null && typeNames[r.type]));
      if (filled(e.type) && !typeShown) toStash(`${base}.type`);
      if (typeShown) {
        const tags = make("div", "ttags");
        const tg = make("span", "ttag");
        tg.append(ctx.text("span", "tkn", `${base}.type`));
        const name = r.type !== null ? typeNames[r.type] : "";
        if (name && name.toLowerCase() !== trim(e.type).toLowerCase()) tg.append(document.createTextNode(name));
        tags.append(tg);
        bd.append(tags);
      }
      const h4 = make("h4", "tt");
      const a = addLink(make("a", "tl"), `${base}.link`);
      a.append(ctx.text("span", "tn", `${base}.title`));
      a.setAttribute("aria-label", [trim(e.title), trim(e.date)].filter(Boolean).join(", "));
      h4.append(a);
      bd.append(h4);
      const parts = [];
      if (filled(e.date)) {
        const ds = make("span", "dw");
        ds.append(ctx.text("span", "dt0", `${base}.date`));
        if (filled(e.dateEnd)) ds.append(document.createTextNode(" – "), ctx.text("span", "dt1", `${base}.dateEnd`));
        parts.push(ds);
      }
      if (filled(e.time)) parts.push(ctx.text("span", "tm", `${base}.time`));
      if (filled(e.place)) parts.push(ctx.text("span", "pl0", `${base}.place`));
      if (parts.length) {
        const when = make("p", "when");
        parts.forEach((p, i) => {
          if (i) when.append(document.createTextNode(" · "));
          when.append(p);
        });
        bd.append(when);
      }
      if (filled(e.host)) bd.append(ctx.text("p", "host", `${base}.host`));
      if (filled(e.text)) bd.append(ctx.text("p", "tx", `${base}.text`));
      tk.append(bd);
      r.dots = [];
      if (stubOn) {
        const stub = make("div", "stub"), pst = make("div", "pst");
        if (filled(e.price)) pst.append(ctx.text("p", "price", `${base}.price`));
        if (filled(e.left)) {
          const spots = make("div", "spots");
          const total = r.totalN, left = r.leftN;
          r.hasDots = dotsOn && !past && left !== null && total !== null && total >= 1 && total <= 16;
          if (r.hasDots) {
            const dots = hidden(make("div", "dots"));
            const lit = Math.min(left, total);
            for (let i = 0; i < total; i++) {
              const dt = make("i", `dt${i < lit ? " on" : ""}`);
              const b = make("b");
              dt.append(b);
              dots.append(dt);
              r.dots.push({ dt, b, on: i < lit });
            }
            spots.append(dots);
          }
          const sl = make("p", "sl");
          const lvw = make("span", "lvw");
          r.lv = ctx.text("span", "lv", `${base}.left`);
          r.lvc = hidden(make("span", "lvc"));
          if (filled(e.total)) lvw.style.minInlineSize = `${Math.max(trim(e.left).length, trim(e.total).length)}ch`;
          lvw.append(r.lv, r.lvc);
          sl.append(lvw);
          if (filled(e.total)) sl.append(document.createTextNode(" / "), ctx.text("span", "tv", `${base}.total`));
          if (filled(config.spotsLabel)) sl.append(document.createTextNode(` ${trim(config.spotsLabel)}`));
          spots.append(sl);
          pst.append(spots);
        }
        if (tagKind) {
          const stat = make("div", "stat");
          if (r.st) r.tag = ctx.text("span", `sg s-${r.st}`, `${base}.status`);
          else {
            r.tag = hidden(make("span", "sg s-sold", trim(config.soldLabel)));
            r.tag.dataset.fieldCopy = "soldLabel";
            stat.append(make("span", "sr-only", trim(config.soldLabel)));
          }
          stat.append(r.tag);
          pst.append(stat);
        }
        stub.append(pst);
        if (filled(e.cta?.text)) {
          const ol = !past && (r.st === "wait" || r.st === "sold" || r.autoSold);
          const bk = addLink(make("a", `bk${ol ? " ol" : ""}`), `${base}.cta.link`);
          bk.append(ctx.text("span", "bt", `${base}.cta.text`));
          if (!past) bk.insertAdjacentHTML("beforeend", ARROW);
          bk.setAttribute("aria-label", `${trim(e.cta.text)}: ${trim(e.title)}`);
          stub.append(bk);
        }
        if (past) tk.append(stub);
        else {
          const side = make("div", "side"), sidein = make("div", "sidein");
          sidein.append(hidden(make("i", "bgR")), stub);
          side.append(sidein);
          tk.append(side);
          r.side = side;
        }
      }
      r.li = li;
      r.tk = tk;
      r.v = -1;
      hoverTk.push(r);
      return li;
    }
    const monthShort = (m) => clean(F.mo.format(Date.UTC(2001, m - 1, 1)));
    const wkHead = Array.from({ length: 7 }, (_, i) => clean(F.wn.format(Date.UTC(2001, 0, (weekStart - 1 + i) % 7 + 1))));
    function fillPage(pg, sec) {
      sec.discs = [];
      sec.bars = [];
      if (sec.kind === "tba") {
        pg.classList.add("bpq");
        pg.append(make("span", "bq", "?"));
        return;
      }
      const g = sec.g, days = daysIn(g.y, g.m);
      const byDay = /* @__PURE__ */ new Map();
      for (const r of g.recs) {
        const at = byDay.get(r.d) || [];
        at.push(r);
        byDay.set(r.d, at);
      }
      const disc = (d) => {
        const rs = byDay.get(d), cell = make("span", "bx"), b = make("b", "", String(d));
        if (rs) {
          cell.classList.add("ev", tyCls(rs[0]));
          const c1 = typeColour(rs[0]), c2 = rs[1] ? typeColour(rs[1]) : c1;
          if (c2 !== c1) {
            cell.classList.add("sp");
            cell.style.setProperty("--sp", `linear-gradient(135deg,${c1} 50%,${c2} 50%)`);
            cell.style.setProperty("--tg", numOn([c1, c2]));
          }
          if (rs.length >= 3) cell.classList.add("many");
          sec.discs.push({ el: cell, recs: rs });
        }
        cell.append(b);
        return cell;
      };
      const yr = !noYear && g.y ? String(g.y) : "";
      if (narrow) {
        pg.append(make("span", "bnm", monthShort(g.m)));
        if (yr) pg.append(make("span", "bny", yr));
        const row = make("div", "bds"), list2 = [...byDay.keys()].sort((a, b) => a - b);
        const show = list2.length > 10 ? list2.slice(0, 9) : list2;
        for (const d of show) row.append(disc(d));
        if (list2.length > 10) row.append(make("span", "bmore", `+${list2.length - 9}`));
        pg.append(row);
        return;
      }
      const ph = make("div", "bph");
      ph.append(make("span", "bmo", monthShort(g.m)));
      if (yr) ph.append(make("span", "byr", yr));
      const wk = make("div", "bwk");
      for (const w of wkHead) wk.append(make("span", "", w));
      const grid = make("div", "bgr");
      const dow = new Date(Date.UTC(g.y || 2001, g.m - 1, 1)).getUTCDay() || 7;
      const off = (dow - weekStart + 7) % 7;
      for (let i = 0; i < off; i++) grid.append(make("span", "bx"));
      const mStart = (g.y || 0) * 1e4 + g.m * 100 + 1, mEnd = mStart + days - 1;
      const spans = [];
      for (const r of ups) if (r.endKey && r.key <= mEnd && r.endKey >= mStart) spans.push({ r, from: r.key < mStart ? 1 : r.d, to: r.endKey > mEnd ? days : r.endKey % 100 });
      spans.forEach((s, i) => {
        let lane = 0;
        while (spans.slice(0, i).some((o) => o.lane === lane && o.from <= s.to && s.from <= o.to)) lane++;
        s.lane = Math.min(lane, 1);
      });
      for (let d = 1; d <= days; d++) {
        const cell = disc(d);
        for (const s of spans) {
          if (d < s.from || d > s.to) continue;
          const bb = make("i", `bb ${tyCls(s.r)}${d === s.from && s.r.key >= mStart ? " a" : ""}${d === s.to && s.r.endKey <= mEnd ? " z" : ""}${s.lane ? " l1" : ""}`);
          cell.append(bb);
          sec.bars.push({ el: bb, r: s.r });
        }
        grid.append(cell);
      }
      pg.append(ph, wk, grid);
    }
    function buildBig(sec) {
      const wrapEl = hidden(make("div", "bcw"));
      const bcal = make("div", "bcal");
      const page = make("div", "bpg");
      fillPage(page, sec);
      const rag = make("i", "brag");
      rag.append(make("i"));
      const sh = make("i", "bsh");
      bcal.append(make("i", "be be1"), make("i", "be be2"), make("i", "be be3"), page, sh, rag, make("i", "bperf"), make("i", "bbar"));
      wrapEl.append(bcal);
      return { wrap: wrapEl, bcal, page, rag, sh, leaf: null, flap: null, shade: null, q: -1, tearing: false, held: false, rel: 0, a: 0.8, b: 0.44 };
    }
    const monthsBox = make("div", "months");
    sched.append(monthsBox);
    const secs = [];
    const headCount = (sec) => {
      const n = sec.recs.length, m = sec.recs.filter(wantTk).length;
      return filter === "all" && !forced ? countStr(n) : ofStr(m, n);
    };
    function section(kind, g) {
      const { f, fin } = foldOf(kind === "past" ? "pfold" : kind === "tba" ? "tfold" : "mfold");
      const el = make("section", kind === "past" ? "past" : `month${kind === "tba" ? " tba" : ""}`);
      const hid = `${id}-${kind}-${g ? g.ym : kind}`;
      el.setAttribute("aria-labelledby", hid);
      const rs = kind === "up" ? g.recs : kind === "tba" ? tbas : pasts;
      const sec = { kind, g, fold: f, el, recs: rs, open: true, key: kind === "up" ? `m:${g.ym}` : kind, discs: [], bars: [], subs: [] };
      if (kind === "past") {
        el.append(hidden(make("i", "prule")));
        const h3 = make("h3", "mh");
        h3.id = hid;
        const mn = ctx.text("span", "mn", "pastHeading");
        const mc = make("span", "mc"), cw = make("span", "cw");
        cw.append(make("span", "", ""));
        mc.append(cw);
        h3.append(mn, mc);
        el.append(h3);
        Object.assign(sec, { mn, cw });
      } else {
        const mop = make("div", "mop");
        const big = buildBig(sec);
        const mtx = make("div", "mtx");
        const h3 = make("h3", "moh");
        h3.id = hid;
        const mn = kind === "up" ? make("span", "mon", g.y && !noYear ? F.my.format(Date.UTC(g.y, g.m - 1, 1)) : F.ml.format(Date.UTC(2001, g.m - 1, 1))) : ctx.text("span", "mon", "tbaHeading");
        h3.append(mn);
        const mc = make("p", "moc"), cw = make("span", "cw");
        cw.append(make("span", "", ""));
        mc.append(cw);
        if (!countsOn) mc.classList.add("nocount");
        const line = hidden(make("i", "mol"));
        mtx.append(h3, mc, line);
        const counts = /* @__PURE__ */ new Map();
        for (const r of rs) if (r.type !== null && typeNames[r.type]) counts.set(r.type, (counts.get(r.type) || 0) + 1);
        if (counts.size) {
          const ul = make("ul", "mos");
          for (const [n, k] of [...counts].sort((x, y) => x[0] - y[0])) {
            const it = make("li", `msi ty${n + 1}`);
            it.append(hidden(make("i", "sw")), make("span", "msn", typeNames[n]));
            if (countsOn) it.append(make("span", "msc", countWords(k)));
            ul.append(it);
            sec.subs.push({ el: it, n });
          }
          mtx.append(ul);
        }
        mop.append(big.wrap, mtx);
        el.append(mop);
        Object.assign(big, { sec, mn, line });
        Object.assign(sec, { mop, mn, cw, line, big });
      }
      const ol = make("ol", `evs${kind === "past" ? " pl" : ""}`);
      for (const r of rs) {
        r.sec = null;
        ol.append(buildTicket(r));
      }
      el.append(ol);
      fin.append(el);
      sec.ol = ol;
      for (const r of rs) r.sec = sec;
      secs.push(sec);
      return sec;
    }
    monthGroups.forEach((g, i) => {
      const s = section("up", g);
      if (!i) s.el.classList.add("m1");
      monthsBox.append(s.fold);
    });
    const { f: cardFold, fin: cardFin } = foldOf("cfold");
    const card = make("div", "ecard");
    const cardCal = calendar(null, "blank");
    cardCal.calw.classList.add("tyz");
    card.append(cardCal.calw);
    const etx = make("div", "etx");
    const restEl = make("div", "ew"), noMatchEl = make("div", "ew");
    restEl.append(ctx.text("p", "et", "restText"));
    noMatchEl.append(ctx.text("p", "et", "noMatchText"));
    etx.append(restEl, noMatchEl);
    if (filled(config.emptyCta?.text)) {
      const btn = addLink(make("a", "ecta"), "emptyCta.link");
      btn.append(ctx.text("span", "bt", "emptyCta.text"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      etx.append(btn);
    }
    card.append(etx);
    cardFin.append(card);
    let cardOpen = true;
    monthsBox.append(cardFold);
    const tbaSec = section("tba", null);
    if (!monthGroups.length) tbaSec.el.classList.add("m1");
    const ghost = { kind: "ghost", ghost: true, open: true, type: null };
    {
      const { f: li, fin } = foldOf("efold", "li");
      const tk = make("article", "tk tyn nostub");
      hidden(tk);
      tk.append(make("i", "bgL"));
      const c = calendar(null, "tba");
      tk.append(c.calw);
      const bd = make("div", "bd");
      bd.append(make("i", "gb w1"), make("i", "gb w2"), make("i", "gb w3"));
      tk.append(bd);
      fin.append(tk);
      ghost.li = li;
      ghost.tk = tk;
      ghost.sec = tbaSec;
      tbaSec.ol.append(li);
      tbaSec.recs = [...tbaSec.recs];
    }
    monthsBox.append(tbaSec.fold);
    const pastSec = section("past", null);
    monthsBox.append(pastSec.fold);
    if (still) monthsBox.append(cardFold);
    const allTk = [...ups, ...tbas, ...pasts, ghost];
    const bigs = secs.filter((s) => s.big).map((s) => s.big);
    const tearTks = [...ups, ...tbas].filter((r) => r.side);
    const foot = make("footer", "foot");
    foot.dataset.actBlock = "foot";
    if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
    if (filled(config.cta?.text)) {
      const btn = addLink(make("a", "cta"), "cta.link");
      btn.append(ctx.text("span", "bt", "cta.text"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      foot.append(btn);
    }
    if (!foot.childElementCount) foot.classList.add("bare");
    else if (!filled(config.footnote)) foot.classList.add("nonote");
    wrap.append(head, sched, foot);
    function fillLeaf(c) {
      if (!c.leaf) return;
      const i = bigs.indexOf(c);
      let src = null;
      for (let j = i - 1; j >= 0; j--) if (bigs[j].sec.kind === "up" && bigs[j].sec.open) {
        src = bigs[j];
        break;
      }
      c.leaf.replaceChildren();
      c.leaf.classList.toggle("cover", !src);
      c.leaf.dataset.src = src ? src.sec.key : "cover";
      if (src) for (const ch of src.page.childNodes) c.leaf.append(ch.cloneNode(true));
      else c.leaf.append(make("i", "bcov"), make("i", "bico"));
      c.leaf.append(c.shade, c.flap);
    }
    function attachLeaf(c) {
      if (c.leaf || !moving) return;
      c.leaf = make("div", "bleaf");
      c.flap = make("i", "bflap");
      c.shade = make("i", "bshade");
      c.bcal.insertBefore(c.leaf, c.bcal.querySelector(".bperf"));
      c.q = -1;
      fillLeaf(c);
    }
    const running = /* @__PURE__ */ new Set(), jobs = /* @__PURE__ */ new Set(), counters = [];
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0 || jobs.size > 0 || counters.length > 0;
    function startLoop() {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop((time) => {
        lastFrame = performance.now();
        tickCounters(lastFrame);
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    }
    function animate(el, frames, duration, delay = 0, easing = EASE, fill = "backwards", tag = "") {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill });
      anim.id = tag;
      running.add(anim);
      scope.animation(anim);
      const end = () => {
        running.delete(anim);
        anim.removeEventListener("finish", end);
        anim.removeEventListener("cancel", end);
      };
      anim.addEventListener("finish", end);
      anim.addEventListener("cancel", end);
      startLoop();
      return anim;
    }
    function soon(fn, ms) {
      const job = { fn, off: null };
      job.off = scope.later(() => {
        jobs.delete(job);
        fn(false);
      }, ms);
      jobs.add(job);
      startLoop();
      return job;
    }
    const cancelJob = (job) => {
      if (job && jobs.has(job)) {
        job.off();
        jobs.delete(job);
      }
    };
    const rise = (el, delay, ms = HEAD_MS, px = IN_PX) => animate(el, [
      { opacity: 0, transform: `translateY(${px}px)` },
      { opacity: 1, offset: 0.4 },
      { opacity: 1, transform: "none" }
    ], ms, delay, EASE);
    const liteIn = (el, delay = 0) => animate(el, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, delay, EASE);
    function dotsPlay(r, at) {
      let end = at;
      if (r.dots.length) {
        const total = r.dots.length, lit = r.dots.filter((d) => d.on).length, booked = total - lit;
        const step = booked > 1 ? Math.min(DOT_STEP, DOT_SPREAD / (booked - 1)) : 0;
        r.dots.forEach((d, i) => {
          if (d.on) {
            animate(d.b, [{ transform: "scale(.4)" }, { transform: "none" }], DOT_FILL, at, EASE, "backwards", "dot");
            return;
          }
          const q = total - 1 - i, hold = DOT_FILL + q * step, dur = hold + DOT_OUT;
          animate(d.b, [{ transform: "scale(.4)" }, { transform: "none", offset: DOT_FILL / dur }, { transform: "none", offset: hold / dur }, { transform: "scale(0)" }], dur, at, "linear", "backwards", "dot");
          animate(d.dt, [{ borderColor: plan.ac }, { borderColor: plan.ac, offset: hold / dur }, { borderColor: plan.l2 }], dur, at, "linear");
        });
        end = at + DOT_FILL + Math.max(0, booked - 1) * step + DOT_OUT;
        if (booked > 0 && r.lv && r.totalN !== null) {
          r.lv.style.opacity = "0";
          r.lvc.textContent = String(r.totalN);
          counters.push({ r, t0: performance.now() + at + DOT_FILL, step, booked, total: r.totalN });
        }
      }
      if (r.tag && (r.st === "sold" || r.autoSold)) {
        animate(r.tag, [
          { opacity: 0, transform: "scale(1.18) rotate(-6deg)" },
          { opacity: 1, offset: 0.4 },
          { opacity: 1, transform: "rotate(-2deg)" }
        ], STAMP, end, STAMP_EASE);
      } else if (r.tag && r.st === "wait") {
        animate(r.tag, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], DRAW, end, EASE);
      }
    }
    function endCounter(c) {
      c.r.lv.style.opacity = "";
      c.r.lvc.textContent = "";
    }
    function tickCounters(now) {
      for (let i = counters.length - 1; i >= 0; i--) {
        const c = counters[i];
        const passed = now < c.t0 ? 0 : Math.min(c.booked, 1 + Math.floor((now - c.t0) / Math.max(1, c.step)));
        if (passed >= c.booked && now >= c.t0 + (c.booked - 1) * c.step + DOT_OUT) {
          endCounter(c);
          counters.splice(i, 1);
          continue;
        }
        c.r.lvc.textContent = String(c.total - passed);
      }
    }
    function wantTk(r) {
      if (r.ghost) return forced === "tba" && !tbas.length;
      if (r.kind === "past") return inF(r);
      if (forced === "rest" || forced === "nomatch") return false;
      return inF(r);
    }
    const optionOf = (key) => options.find((o) => o.key === key) || null;
    const say = (text) => {
      live.textContent = text;
    };
    function announce() {
      const o = optionOf(filter), m = upcoming.filter(inF).length;
      const nm = o ? o.name : trim(config.allLabel);
      say(nm ? `${nm}: ${countStr(m)}` : countStr(m));
    }
    function syncLinks() {
      for (const { a, href } of links) {
        const off = a.closest(".fold.shut, .ew.off");
        if (href && !off) a.setAttribute("href", href);
        else a.removeAttribute("href");
      }
    }
    function fold(el, open, instant) {
      el.classList.toggle("shut", !open);
      el.classList.remove("free");
      if (!open) {
        el.setAttribute("aria-hidden", "true");
        el.inert = true;
        return;
      }
      el.removeAttribute("aria-hidden");
      el.inert = false;
      if (instant) el.classList.add("free");
      else scope.later(() => {
        if (!el.classList.contains("shut")) el.classList.add("free");
      }, FOLD_MS + 40);
    }
    function setCount(cw, text, instant) {
      while (cw.children.length > 1) cw.firstElementChild.remove();
      const cur = cw.firstElementChild;
      if (cur && cur.textContent === text) return;
      const nu = make("span", "", text);
      if (instant || still || lite || !cur || !cur.textContent) {
        cw.replaceChildren(nu);
        return;
      }
      cur.classList.add("old");
      cw.append(nu);
      const out = animate(cur, [{ transform: "none" }, { transform: "translateY(-100%)" }], COUNT_MS, 0, EASE, "forwards");
      animate(nu, [{ transform: "translateY(100%)" }, { transform: "none" }], COUNT_MS, 0, EASE);
      const drop = () => cur.remove();
      if (out) {
        out.addEventListener("finish", drop);
        out.addEventListener("cancel", drop);
      } else drop();
    }
    function setSentence(kind) {
      for (const [el, on] of [[restEl, kind === "rest"], [noMatchEl, kind === "nomatch"]]) {
        el.classList.toggle("off", !on);
        if (on) {
          el.removeAttribute("aria-hidden");
          el.inert = false;
        } else {
          el.setAttribute("aria-hidden", "true");
          el.inert = true;
        }
      }
    }
    function paintDiscs() {
      const all = filter === "all";
      for (const sec of secs) {
        for (const d of sec.discs) d.el.classList.toggle("off", !all && !d.recs.some(inF));
        for (const b of sec.bars) b.el.classList.toggle("off", !all && !inF(b.r));
        for (const s of sec.subs) s.el.classList.toggle("off", !all && filter !== s.n);
      }
    }
    let cardJob = null;
    function quick(fn) {
      chapter.classList.add("now");
      fn();
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 50);
    }
    function apply(instant) {
      let leaving = false;
      for (const r of allTk) {
        const want2 = wantTk(r);
        if (want2 === r.open) continue;
        r.open = want2;
        fold(r.li, want2, instant);
        if (!want2) leaving = true;
      }
      for (const sec of secs) {
        const n = sec.recs.filter(wantTk).length + (sec.kind === "tba" && wantTk(ghost) ? 1 : 0);
        const open = n > 0;
        if (open !== sec.open) {
          sec.open = open;
          fold(sec.fold, open, instant);
        }
        setCount(sec.cw, headTxt(sec.kind === "tba" && !tbas.length ? countStr(0) : headCount(sec)), instant);
      }
      const kind = forced === "rest" || !forced && !upcoming.length ? "rest" : "nomatch";
      const want = forced === "rest" || forced === "nomatch" || !upcoming.some(inF);
      cancelJob(cardJob);
      cardJob = null;
      if (want) {
        setSentence(kind);
        if (!cardOpen) {
          cardOpen = true;
          const go = (now) => {
            fold(cardFold, true, now);
            syncLinks();
          };
          if (instant || !leaving) go(instant);
          else cardJob = soon(go, FOLD_MS);
        }
      } else if (cardOpen) {
        cardOpen = false;
        fold(cardFold, false, instant);
      }
      syncLinks();
      paintDiscs();
      for (const c of bigs) fillLeaf(c);
      if (geo.ok) {
        kick(true);
        if (!instant) scope.later(() => kick(true), FOLD_MS + 60);
      }
    }
    function paintChips() {
      for (const { o, btn } of chips) {
        const on = o.key === filter;
        btn.setAttribute("aria-checked", String(on));
        btn.tabIndex = on ? 0 : -1;
      }
    }
    function paintStill() {
      for (const r of [...ups, ...tbas, ...pasts]) {
        const on = inF(r);
        r.tk.classList.toggle("dim", filter !== "all" && !on);
        r.tk.classList.toggle("lit", filter !== "all" && on);
      }
      for (const sec of secs) {
        setCount(sec.cw, headTxt(sec.kind === "tba" && !tbas.length ? countStr(0) : filter === "all" ? countStr(sec.recs.length) : ofStr(sec.recs.filter(inF).length, sec.recs.length)), true);
        const none = filter !== "all" && sec.recs.length && !sec.recs.some(inF);
        const old = sec.el.querySelector(":scope > .nmc");
        if (none && !old && filled(config.noMatchText)) {
          const c = hidden(make("p", "nmc", trim(config.noMatchText)));
          c.dataset.fieldCopy = "noMatchText";
          sec.el.insertBefore(c, sec.ol);
        } else if (!none && old) old.remove();
      }
      paintDiscs();
    }
    function setFilter(key, { speak = false } = {}) {
      if (key === filter) {
        if (speak) announce();
        return;
      }
      filter = key;
      paintChips();
      if (still) paintStill();
      else apply(false);
      if (speak) announce();
    }
    function hover(r, on) {
      if (!r.tk || r.tk.classList.contains("hov") === on) return;
      r.tk.classList.toggle("hov", on);
      if (on && !still && !lite && r.dash) {
        const frames = narrow ? [{ backgroundPosition: "0 0" }, { backgroundPosition: "11px 0" }] : [{ backgroundPosition: "0 0" }, { backgroundPosition: "0 11px" }];
        animate(r.dash, frames, 380, 0, "linear", "none");
      }
    }
    for (const { o, btn } of chips) {
      scope.listen(btn, "click", () => setFilter(o.key, { speak: true }));
      scope.listen(btn, "keydown", (event) => {
        const i = chips.findIndex((c) => c.btn === btn);
        let j = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") j = Math.min(chips.length - 1, i + 1);
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") j = Math.max(0, i - 1);
        else if (event.key === "Home") j = 0;
        else if (event.key === "End") j = chips.length - 1;
        if (j === null) return;
        event.preventDefault();
        if (j === i) return;
        chips[j].btn.focus();
        setFilter(chips[j].o.key, { speak: true });
      });
    }
    if (hoverable) {
      for (const r of hoverTk) {
        scope.listen(r.tk, "pointerenter", (event) => {
          if (event.pointerType !== "touch") hover(r, true);
        });
        scope.listen(r.tk, "pointerleave", () => {
          if (!r.tk.contains(root.activeElement)) hover(r, false);
        });
        scope.listen(r.tk, "focusin", () => hover(r, true));
        scope.listen(r.tk, "focusout", (event) => {
          if (!r.tk.contains(event.relatedTarget)) hover(r, false);
        });
      }
    }
    function playHead(instant) {
      if (instant || still) return;
      if (lite) {
        liteIn(head);
        return;
      }
      headIn.forEach((el, i) => rise(el, i * IN_STEP));
    }
    function playBar(instant) {
      if (instant || still) return;
      if (lite) {
        liteIn(bar);
        return;
      }
      const fbar = bar.querySelector(".fbar");
      if (fbar) {
        const fl = fbar.querySelector(".fl");
        if (fl) rise(fl, 200, 420, 10);
        chips.forEach((c, i) => rise(c.btn, 240 + i * 40, 420, 10));
        const sel = chips.find((c) => c.o.key === filter);
        if (sel) animate(sel.btn.querySelector(".ul"), [{ transform: "scaleX(0)" }, { transform: "none" }], 420, 360 + chips.length * 40, LINE_EASE);
      }
      rise(legend, 320, 420, 10);
      animate(bar.querySelector(".srule"), [{ transform: "scaleX(0)", transformOrigin: "0 50%" }, { transform: "none", transformOrigin: "0 50%" }], 600, 380, LINE_EASE);
    }
    function playRise(r, instant, delay = 0) {
      if (instant || still) return;
      if (lite) {
        liteIn(r.tk, delay);
        return;
      }
      animate(r.tk, [{ opacity: 0, transform: `translateY(${RISE_PX}px)` }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: "none" }], RISE_MS, delay, EASE);
    }
    function playPast(instant) {
      if (instant || still) return;
      if (lite) {
        liteIn(pastSec.el);
        return;
      }
      rise(pastSec.el, 0, RISE_MS, RISE_PX);
    }
    function playFoot(instant) {
      if (instant || still) return;
      if (lite) {
        liteIn(foot);
        return;
      }
      rise(foot, 0);
    }
    const pendCls = lite ? "pendl" : "pend";
    const entries = [
      { key: "head", el: head, pend: head, show: SHOW_AT.head, play: playHead },
      { key: "bar", el: bar, pend: bar, show: SHOW_AT.bar, play: playBar },
      ...[...ups, ...tbas].map((r) => ({ key: `tk:${r.k}`, el: r.tk, pend: r.tk, show: SHOW_AT.tk, tk: r, play: (i, d) => playRise(r, i, d) })),
      ...pasts.length ? [{ key: "past", el: pastSec.el, pend: pastSec.el, show: SHOW_AT.past, play: playPast }] : [],
      { key: "foot", el: foot, pend: foot, show: SHOW_AT.foot, play: playFoot }
    ];
    for (const entry of entries) {
      entry.state = memo.has(entry.key) ? "done" : "idle";
      entry.rel = 0;
      entry.h = 0;
    }
    function begin(entry, instant, delay = 0) {
      entry.state = "done";
      memo.add(entry.key);
      entry.pend.classList.remove(pendCls);
      entry.play(instant, delay);
    }
    const geo = { ok: false, vh: window.innerHeight || 900, docTop: 0, sh: 0, ctMin: 0 };
    function measure() {
      if (still) return;
      const y = window.scrollY, vh = window.innerHeight || 900;
      const cr = chapter.getBoundingClientRect();
      geo.vh = vh;
      geo.docTop = cr.top + y;
      geo.sh = document.documentElement.scrollHeight;
      geo.ctMin = geo.docTop - Math.max(0, geo.sh - vh);
      const [a0, b0] = narrow ? TEAR.narrow : TEAR.wide;
      const span = (rel, a, b) => {
        const tMin = (geo.ctMin + rel) / vh;
        return tMin > b ? [tMin + (a - b), tMin] : [a, b];
      };
      for (const c of bigs) {
        c.rel = c.page.getBoundingClientRect().top - cr.top;
        c.h = c.bcal.offsetHeight + 6;
        [c.a, c.b] = span(c.rel, a0, b0);
      }
      for (const r of tearTks) {
        r.rel = r.tk.getBoundingClientRect().top - cr.top;
        r.trL = narrow ? r.tr.offsetWidth : r.tr.offsetHeight;
        r.hgt = r.tk.offsetHeight;
        [r.a, r.b] = span(r.rel, STUB[0], STUB[1]);
      }
      for (const e of entries) {
        const er = e.el.getBoundingClientRect();
        e.rel = er.top - cr.top;
        e.h = er.height;
      }
      geo.ok = true;
    }
    let pin = null;
    function paintBig(c, q) {
      if (c.q >= 0 && Math.abs(q - c.q) < 4e-4) return;
      c.q = q;
      const L = c.leaf;
      const p1 = clamp(q / 0.12), p2 = clamp((q - 0.12) / 0.38), p3 = clamp((q - 0.5) / 0.5);
      const e2 = sm(p2), e3 = sm(p3);
      const zA = narrow ? 3 : 5, zB = narrow ? -3 : -6, up = narrow ? -22 : -34, c2 = narrow ? 20 : 40, c3 = narrow ? 36 : 70;
      let ty = 4 * sm(p1), rz = zA * e2, rx = 0, curl = c2 * e2;
      if (p3 > 0) {
        ty = 4 + (up - 4) * e3;
        rz = zA + (zB - zA) * e3;
        rx = -96 * e3;
        curl = c2 + (c3 - c2) * e3;
      }
      const gone = q >= 1;
      if (lite) {
        L.style.transform = `translateY(${ty.toFixed(2)}px) rotate(${rz.toFixed(3)}deg)`;
        L.style.clipPath = gone ? "inset(50%)" : p3 > 0 ? `inset(0 0 ${(p3 * 100).toFixed(2)}% 0)` : "";
      } else {
        L.style.transform = `translateY(${ty.toFixed(2)}px) rotateZ(${rz.toFixed(3)}deg) rotateX(${rx.toFixed(2)}deg)`;
        L.style.clipPath = gone ? "inset(50%)" : "";
        const d = curl / Math.SQRT2, mask = curl > 0.4 ? `linear-gradient(225deg,#0000 ${d.toFixed(2)}px,#000 ${(d + 0.6).toFixed(2)}px)` : "";
        L.style.webkitMaskImage = mask;
        L.style.maskImage = mask;
        c.flap.style.transform = `scale(${(curl / c3).toFixed(4)})`;
        c.shade.style.opacity = (0.55 * e3).toFixed(3);
      }
      c.sh.style.opacity = gone ? "0" : (Math.min(1, q / 0.12) * (1 - e3) * 0.9).toFixed(3);
      c.rag.style.clipPath = q < 0.12 ? "inset(0 0 0 100%)" : q < 0.5 ? `inset(0 0 0 ${((1 - p2) * 100).toFixed(2)}%)` : "";
      const tearing = q > 0.04 && q < 1;
      if (tearing !== c.tearing) {
        c.tearing = tearing;
        c.bcal.classList.toggle("tear", tearing);
      }
      c.mn.style.transform = q < 0.5 ? `translateX(${((narrow ? 12 : 24) * (1 - sm(q / 0.5))).toFixed(2)}px)` : "";
      c.line.style.transform = q < 0.6 ? `scaleX(${sm(q / 0.6).toFixed(4)})` : "";
    }
    function paintStub(r, v) {
      if (r.v >= 0 && Math.abs(v - r.v) < 4e-4) return;
      r.v = v;
      const H = r.trL || 1, Lp = v * 0.42 * H;
      if (narrow) {
        r.dash.style.clipPath = `inset(0 0 0 ${Math.max(0, Lp - 8).toFixed(1)}px)`;
        r.slit.style.clipPath = `inset(0 ${(H - Lp).toFixed(1)}px 0 0)`;
        if (!lite) r.side.style.transform = `rotate(${(-0.7 * v).toFixed(4)}deg)`;
      } else {
        r.dash.style.clipPath = `inset(${Math.max(0, Lp - 8).toFixed(1)}px 0 0 0)`;
        r.slit.style.clipPath = `inset(0 0 ${(H - Lp).toFixed(1)}px 0)`;
        if (!lite) r.side.style.transform = `rotate(${(1.2 * v).toFixed(4)}deg)`;
      }
    }
    function update(instant = false) {
      if (still || !geo.ok) return;
      const ct = chapter.getBoundingClientRect().top, vh = geo.vh;
      if (pin && !pin.arrived && (Math.abs(window.scrollY - pin.y) < 2 || performance.now() - pin.t0 > ARRIVE_MS)) pin.arrived = true;
      const release = (top, h) => pin?.arrived && (top > vh || top + h < 0);
      for (const c of bigs) {
        if (!c.leaf) continue;
        const top = ct + c.rel;
        let q = clamp((c.a - top / vh) / (c.a - c.b));
        if (c.held) {
          if (release(top - 20, c.h)) c.held = false;
          else q = 1;
        }
        paintBig(c, q);
      }
      for (const r of tearTks) {
        const top = ct + r.rel;
        let v = clamp((r.a - top / vh) / (r.a - r.b));
        if (r.held) {
          if (release(top, r.hgt)) r.held = false;
          else v = 1;
        }
        paintStub(r, v);
        if (v >= 1 && r.dotsWait && r.open) {
          r.dotsWait = false;
          memo.add(`dots:${r.k}`);
          if (!instant && !lite) dotsPlay(r, DOTS_AT);
        }
      }
      triggers(ct, instant);
    }
    function triggers(ct, instant) {
      const vh = geo.vh, batch = [];
      for (const e of entries) {
        if (e.state !== "pending") continue;
        if (e.tk && !e.tk.open) continue;
        const top = ct + e.rel, h = e.h;
        if (top + h <= 0) begin(e, true);
        else if (vh - top >= e.show * Math.min(h || 1, vh)) {
          if (e.tk) batch.push(e);
          else begin(e, instant);
        }
      }
      const gap0 = narrow ? TK_GAP_N : TK_GAP, gap = batch.length > 1 ? Math.min(gap0, TK_SPREAD / (batch.length - 1)) : 0;
      batch.forEach((e, i) => begin(e, instant, i * gap));
    }
    let rafOff = null, needMeasure = false;
    function kick(remeasure = false) {
      if (still) return;
      if (remeasure) needMeasure = true;
      if (rafOff) return;
      rafOff = scope.frame(() => {
        rafOff = null;
        lastFrame = performance.now();
        if (needMeasure) {
          needMeasure = false;
          measure();
        }
        update(false);
      });
    }
    function finishAll() {
      for (const job of [...jobs]) {
        job.off();
        jobs.delete(job);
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
      while (counters.length) endCounter(counters.pop());
      for (const sec of secs) while (sec.cw.children.length > 1) sec.cw.firstElementChild.remove();
      quick(() => {
        for (const el of chapter.querySelectorAll(".fold:not(.shut)")) el.classList.add("free");
      });
      syncLinks();
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") begin(entry, true);
      for (const r of tearTks) if (r.dotsWait) {
        r.dotsWait = false;
        memo.add(`dots:${r.k}`);
      }
      finishAll();
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * (window.innerHeight || 900);
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (still) return;
      if (jump) {
        finishAll();
        update(true);
      } else kick();
    }, { passive: true, capture: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (!still) {
        if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
          prevY = eventY = y;
          finishAll();
          update(true);
        } else if (busy() && now - lastFrame > STALL) {
          finishAll();
          update(true);
        } else if (geo.ok) {
          const top = chapter.getBoundingClientRect().top + y;
          if (Math.abs(top - geo.docTop) > 1 || Math.abs((window.innerHeight || 900) - geo.vh) > 1 || Math.abs(document.documentElement.scrollHeight - geo.sh) > 1) {
            measure();
            update(false);
          }
        }
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      if (!still) {
        measure();
        update(false);
      }
    };
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
    scope.listen(window, "resize", () => {
      if (narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      let lastW = chapter.clientWidth;
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          if (narrowNow() !== narrow) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
        }
        kick(true);
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    let stillKey = null;
    function resetBase() {
      paintChips();
      if (still) {
        forced = null;
        for (const el of chapter.querySelectorAll(".fold")) {
          el.classList.remove("shut");
          el.classList.add("free");
          el.removeAttribute("aria-hidden");
          el.inert = false;
        }
        for (const r of allTk) r.open = true;
        fold(ghost.li, false, true);
        ghost.open = false;
        if (!tbas.length) fold(ghost.sec.fold, stillKey === "tba", true);
        if (!pasts.length) fold(pastSec.fold, stillKey === "past", true);
        const cardWanted = !upcoming.length || stillKey === "rest" || stillKey === "nomatch" || !upcoming.some(inF);
        fold(cardFold, cardWanted, true);
        restEl.classList.remove("off");
        noMatchEl.classList.remove("off");
        for (const el of [restEl, noMatchEl]) {
          el.removeAttribute("aria-hidden");
          el.inert = false;
        }
        paintStill();
        syncLinks();
        return;
      }
      quick(() => apply(true));
    }
    resetBase();
    function prime() {
      if (still) {
        for (const entry of entries) {
          entry.state = "done";
          memo.add(entry.key);
        }
        return;
      }
      for (const c of bigs) attachLeaf(c);
      measure();
      const ct = chapter.getBoundingClientRect().top, vh = geo.vh;
      for (const entry of entries) {
        if (entry.state === "done") continue;
        const top = ct + entry.rel;
        if (top >= vh) {
          entry.state = "pending";
          entry.pend.classList.add(pendCls);
        } else if (entry.tk) begin(entry, true);
        else if (top + entry.h > 0) begin(entry, false);
        else begin(entry, true);
      }
      for (const r of tearTks) {
        const below = ct + r.rel >= vh, key = `dots:${r.k}`;
        r.dotsWait = below && !memo.has(key) && !lite && (r.dots.length > 0 || r.tag && (r.st === "sold" || r.autoSold || r.st === "wait"));
        if (!below) memo.add(key);
      }
      update(true);
    }
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function pinAt(y) {
      if (still) return;
      measure();
      const ct = geo.docTop - y, vh = geo.vh;
      pin = { y, t0: performance.now(), arrived: Math.abs(window.scrollY - y) < 2 };
      for (const c of bigs) c.held = ct + c.rel < vh;
      for (const r of tearTks) r.held = ct + r.rel < vh;
      update(true);
    }
    function resetState({ key = startKey, force = null, hoverR = null } = {}) {
      settleAll();
      for (const r of hoverTk) r.tk.classList.remove("hov");
      filter = key === "all" || optionOf(key) ? key : startKey;
      if (!still) forced = force;
      else stillKey = force;
      resetBase();
      if (hoverR && hoverR.open) quick(() => hoverR.tk.classList.add("hov"));
    }
    const firstOpen = () => [...ups, ...tbas].find((r) => r.open) || null;
    const soldR = () => [...ups, ...tbas].find((r) => r.st === "sold" || r.autoSold) || null;
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(chapter);
      else if (key === "foot") y = docTop(foot) - 0.45 * vh;
      else if (key === "schedule-in") {
        const s = secs.find((x) => x.kind === "up" && x.open);
        y = s ? docTop(s.mop) - 0.1 * vh : docTop(sched) - 0.08 * vh;
      } else if (key === "sold") {
        const r = soldR();
        y = r ? docTop(r.tk) + r.tk.offsetHeight / 2 - vh / 2 : docTop(sched) - 0.08 * vh;
      } else if (key === "past") y = pasts.length ? docTop(pastSec.el) - 0.15 * vh : docTop(sched) - 0.08 * vh;
      else if (key === "tba") y = docTop(tbaSec.el) - 0.12 * vh;
      else if ((key === "rest" || key === "no-match") && still) y = docTop(card) - 0.3 * vh;
      else y = docTop(sched) - 0.08 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.min(maxScroll(), y);
    }
    const emptyType = () => options.find((o) => o.key !== "all" && !upcoming.some((r) => r.type === o.n)) || null;
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      if (key === "filtered") resetState({ key: optionOf(2) ? 2 : startKey });
      else if (key === "row-hover") {
        resetState();
        resetState({ hoverR: firstOpen() });
      } else if (key === "sold") resetState({ key: optionOf("all") ? "all" : startKey });
      else if (key === "rest") resetState(!upcoming.length ? {} : { force: "rest" });
      else if (key === "no-match") {
        const o = emptyType();
        resetState(o ? { key: o.key } : { force: "nomatch" });
      } else if (key === "tba") resetState(tbas.length ? {} : { force: "tba" });
      else resetState();
      const y = posFor(key);
      pinAt(y);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const scrollToY = (y) => {
      if (y === null) return;
      pinAt(y);
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      if (pin) {
        pin.y = window.scrollY;
        pin.arrived = true;
      }
    };
    const reveal = (path) => {
      const key = String(path || "");
      const em = /^events\.(\d+)(?:\.(.+))?$/.exec(key);
      const tm = /^types\.(\d+)\./.exec(key);
      const vh = window.innerHeight;
      if (em && recs[Number(em[1])]) {
        const r = recs[Number(em[1])];
        const k2 = inF(r) ? filter : optionOf("all") ? "all" : r.type !== null && optionOf(r.type) ? r.type : startKey;
        resetState({ key: k2 });
        if (r.open) resetState({ key: k2, hoverR: r });
        scrollToY(Math.min(maxScroll(), Math.max(0, docTop(r.tk) + r.tk.offsetHeight / 2 - vh / 2)));
      } else if (tm) {
        const n = Number(tm[1]);
        resetState({ key: optionOf(n) ? n : startKey });
        scrollToY(posFor("filtered"));
      } else if (key === "restText") scrollToY(locate("rest"));
      else if (/^(noMatchText|emptyCta)(\.|$)/.test(key)) scrollToY(locate("no-match"));
      else if (key === "tbaHeading") scrollToY(locate("tba"));
      else if (key === "pastHeading" || key === "pastLabel") scrollToY(locate("past"));
      else if (/^(countNoun|countOne|countOf|spotsLabel|fewLabel|waitlistLabel|soldLabel|freeLabel)$/.test(key)) {
        resetState();
        scrollToY(Math.min(maxScroll(), Math.max(0, docTop(legend) - 0.3 * vh)));
      } else if (/^(footnote|cta)(\.|$)/.test(key)) scrollToY(locate("foot"));
      else if (/^(filterLabel|allLabel)$/.test(key)) scrollToY(locate("schedule"));
      else scrollToY(locate("head"));
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/tear-leaf-event-schedule/src/index.js
  var defaults = {
    "eyebrow": "Workshops & events",
    "heading": "What's on at the studio",
    "intro": "One-off workshops, short courses, suppers and talks, listed month by month. Pick a type below to see just those, then book straight from the ticket.",
    "filterLabel": "Show",
    "allLabel": "All",
    "types": [
      {
        "name": "Workshops"
      },
      {
        "name": "Courses"
      },
      {
        "name": "Talks"
      },
      {
        "name": "Supper club"
      },
      {
        "name": ""
      }
    ],
    "countNoun": "{n} events",
    "countOne": "{n} event",
    "countOf": "{n} of {count}",
    "spotsLabel": "spots left",
    "fewLabel": "Few left",
    "waitlistLabel": "Waitlist",
    "soldLabel": "Sold out",
    "freeLabel": "Free",
    "pastLabel": "Past",
    "events": [
      {
        "date": "Sample: Sat 14 Nov 2026",
        "dateEnd": "",
        "time": "10:00–13:00",
        "title": "Wheel Throwing Taster",
        "type": "1",
        "place": "Studio 1",
        "host": "with Tom Avery",
        "text": "Three hours on the wheel. Keep your two best pots and we'll fire and glaze them for you.",
        "price": "£65",
        "left": "2",
        "total": "8",
        "status": "Few left",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Tue 17 Nov 2026",
        "dateEnd": "Sample: Tue 22 Dec 2026",
        "time": "18:30–21:00",
        "title": "Six-Week Handbuilding Course",
        "type": "2",
        "place": "Studio 2",
        "host": "with Ana Reyes",
        "text": "Pinch, coil and slab over six evenings, ending with a finished set of bowls.",
        "price": "£290",
        "left": "0",
        "total": "10",
        "status": "Waitlist",
        "link": "#",
        "cta": {
          "text": "Join waitlist",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Wed 25 Nov 2026",
        "dateEnd": "",
        "time": "19:00–20:30",
        "title": "In Conversation: Living with Handmade Things",
        "type": "3",
        "place": "The Long Room",
        "host": "with Clara Moss and Daniel Hart",
        "text": "A maker and a writer on why the objects we use every day are worth slowing down for.",
        "price": "Free",
        "left": "26",
        "total": "40",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Reserve a seat",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Sat 28 Nov 2026",
        "dateEnd": "",
        "time": "11:00–15:00",
        "title": "Wreath Making with Foraged Greens",
        "type": "1",
        "place": "Garden Room",
        "host": "with Lena Shaw",
        "text": "Build a full winter wreath on a moss base. Mulled apple juice and offcuts to take home.",
        "price": "£58",
        "left": "6",
        "total": "12",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Fri 4 Dec 2026",
        "dateEnd": "",
        "time": "19:00–22:30",
        "title": "Winter Supper: Fire & Clay",
        "type": "4",
        "place": "The Long Room",
        "host": "",
        "text": "Four courses cooked over the open fire, served on plates made in the studio.",
        "price": "£72",
        "left": "0",
        "total": "24",
        "status": "Sold out",
        "link": "#",
        "cta": {
          "text": "Notify me",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Sat 12 Dec 2026",
        "dateEnd": "",
        "time": "10:00–16:00",
        "title": "Make Your Own Dinner Plates",
        "type": "1",
        "place": "Studio 1",
        "host": "with Tom Avery",
        "text": "A full day throwing and trimming a pair of plates, ready to collect in January.",
        "price": "£120",
        "left": "5",
        "total": "8",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Thu 17 Dec 2026",
        "dateEnd": "",
        "time": "18:30–20:30",
        "title": "Sourdough Basics Evening",
        "type": "1",
        "place": "The Kitchen",
        "host": "with Priya Nair",
        "text": "Mix, shape and bake your first loaf, and leave with a jar of our starter.",
        "price": "£55",
        "left": "3",
        "total": "10",
        "status": "Few left",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Sat 9 Jan 2027",
        "dateEnd": "",
        "time": "10:00–13:00",
        "title": "New Year Taster: Wheel & Handbuilding",
        "type": "1",
        "place": "Studio 1",
        "host": "",
        "text": "Try both ways of working in one morning, then decide which course suits you.",
        "price": "£65",
        "left": "8",
        "total": "8",
        "status": "New",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Tue 12 Jan 2027",
        "dateEnd": "Sample: Tue 26 Jan 2027",
        "time": "18:30–21:00",
        "title": "Three-Week Glazing Course",
        "type": "2",
        "place": "Studio 2",
        "host": "with Ana Reyes",
        "text": "Dipping, layering and wax resist on pots you bring or pots from our shelf.",
        "price": "£180",
        "left": "7",
        "total": "10",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Thu 21 Jan 2027",
        "dateEnd": "",
        "time": "19:00–20:15",
        "title": "Talk: The Potter's Year",
        "type": "3",
        "place": "The Long Room",
        "host": "with Clara Moss",
        "text": "A slideshow and chat about how a small studio plans its making around the seasons.",
        "price": "£8",
        "left": "18",
        "total": "40",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book tickets",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Sat 7 Nov 2026",
        "dateEnd": "",
        "time": "10:00–13:00",
        "title": "Open Studio Morning",
        "type": "1",
        "place": "Whole studio",
        "host": "",
        "text": "Wheels, kilns and the kitchen were open for anyone to wander through.",
        "price": "Free",
        "left": "",
        "total": "",
        "status": "Past",
        "link": "#",
        "cta": {
          "text": "See photos",
          "link": "#"
        },
        "dateIso": ""
      },
      {
        "date": "Sample: Wed 4 Nov 2026",
        "dateEnd": "",
        "time": "19:00–20:30",
        "title": "In Conversation: Clay & Climate",
        "type": "3",
        "place": "The Long Room",
        "host": "with Daniel Hart",
        "text": "How studios can cut kiln energy without giving up on the work.",
        "price": "£8",
        "left": "",
        "total": "",
        "status": "Past",
        "link": "#",
        "cta": {
          "text": "Listen back",
          "link": "#"
        },
        "dateIso": ""
      }
    ],
    "tbaHeading": "Dates to be confirmed",
    "pastHeading": "Past events",
    "restText": "Nothing on the calendar right now.",
    "noMatchText": "Nothing of this kind coming up. Try another type.",
    "emptyCta": {
      "text": "Ask about private sessions",
      "link": "#"
    },
    "footnote": "",
    "cta": {
      "text": "Plan a private event",
      "link": "#"
    },
    "style": {
      "paper": "#f3eee5",
      "ink": "#2a211c",
      "muted": "#6a5c51",
      "card": "#fbf8f2",
      "pad": "#fffdf8",
      "tint": "#ece3d6",
      "accentSoft": "#f3dccd",
      "line": "#e1d7c9",
      "line2": "#b2a493",
      "accent": "#a5502b",
      "onAccent": "#fffdf8",
      "type1": "#c4703f",
      "type2": "#2f5a48",
      "type3": "#3e5878",
      "type4": "#c79a35",
      "type5": "#7d4f6e",
      "typeSoft2": "#dbe7df",
      "base": "#f6f2ec",
      "text": "#221c18",
      "subtle": "#62574e",
      "rule": "#ddd3c6",
      "highlight": "#8f4a2a",
      "surface": "#fffdf9"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 10,
      "filter": true,
      "dots": true,
      "lang": "en",
      "dateOrder": "dmy",
      "showCounts": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = { "sampleTitles": ["Wheel Throwing Taster", "Six-Week Handbuilding Course", "In Conversation: Living with Handmade Things", "Wreath Making with Foraged Greens", "Winter Supper: Fire & Clay", "Make Your Own Dinner Plates", "Sourdough Basics Evening", "New Year Taster: Wheel & Handbuilding", "Three-Week Glazing Course", "Talk: The Potter's Year", "Open Studio Morning", "In Conversation: Clay & Climate", "Kids' Clay Club", "Date Night on the Wheel", "Talk: Glazes from the Garden", "Christmas Ornament Workshop", "Winter Supper: Roots & Smoke", "Pasta by Hand", "Table Centrepiece Workshop", "Four-Week Surface Decoration Course", "In Conversation: Making a Living from Craft", "One-Day Throwing Intensive", "Burns Night Supper", "Wheel Throwing Taster"] };
  var { tagName, mount } = defineElement({
    tag: "vt-tear-leaf-event-schedule",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "filterLabel", "maxLength": 16 }, { "path": "allLabel", "maxLength": 14 }, { "path": "types.0.name", "maxLength": 20 }, { "path": "types.1.name", "maxLength": 20 }, { "path": "types.2.name", "maxLength": 20 }, { "path": "types.3.name", "maxLength": 20 }, { "path": "types.4.name", "maxLength": 20 }, { "path": "countNoun", "maxLength": 24 }, { "path": "countOne", "maxLength": 24 }, { "path": "spotsLabel", "maxLength": 20 }, { "path": "fewLabel", "maxLength": 16 }, { "path": "waitlistLabel", "maxLength": 16 }, { "path": "soldLabel", "maxLength": 16 }, { "path": "freeLabel", "maxLength": 12 }, { "path": "pastLabel", "maxLength": 12 }, { "path": "events.0.date", "maxLength": 24 }, { "path": "events.0.dateEnd", "maxLength": 24 }, { "path": "events.0.time", "maxLength": 24 }, { "path": "events.0.title", "maxLength": 64, "required": true }, { "path": "events.0.type", "maxLength": 24 }, { "path": "events.0.place", "maxLength": 40 }, { "path": "events.0.host", "maxLength": 48 }, { "path": "events.0.text", "maxLength": 160 }, { "path": "events.0.price", "maxLength": 20 }, { "path": "events.0.left", "maxLength": 6 }, { "path": "events.0.total", "maxLength": 6 }, { "path": "events.0.status", "maxLength": 20 }, { "path": "events.0.cta.text", "maxLength": 20 }, { "path": "events.0.dateIso", "maxLength": 10 }, { "path": "events.1.date", "maxLength": 24 }, { "path": "events.1.dateEnd", "maxLength": 24 }, { "path": "events.1.time", "maxLength": 24 }, { "path": "events.1.title", "maxLength": 64, "required": true }, { "path": "events.1.type", "maxLength": 24 }, { "path": "events.1.place", "maxLength": 40 }, { "path": "events.1.host", "maxLength": 48 }, { "path": "events.1.text", "maxLength": 160 }, { "path": "events.1.price", "maxLength": 20 }, { "path": "events.1.left", "maxLength": 6 }, { "path": "events.1.total", "maxLength": 6 }, { "path": "events.1.status", "maxLength": 20 }, { "path": "events.1.cta.text", "maxLength": 20 }, { "path": "events.1.dateIso", "maxLength": 10 }, { "path": "events.2.date", "maxLength": 24 }, { "path": "events.2.dateEnd", "maxLength": 24 }, { "path": "events.2.time", "maxLength": 24 }, { "path": "events.2.title", "maxLength": 64, "required": true }, { "path": "events.2.type", "maxLength": 24 }, { "path": "events.2.place", "maxLength": 40 }, { "path": "events.2.host", "maxLength": 48 }, { "path": "events.2.text", "maxLength": 160 }, { "path": "events.2.price", "maxLength": 20 }, { "path": "events.2.left", "maxLength": 6 }, { "path": "events.2.total", "maxLength": 6 }, { "path": "events.2.status", "maxLength": 20 }, { "path": "events.2.cta.text", "maxLength": 20 }, { "path": "events.2.dateIso", "maxLength": 10 }, { "path": "events.3.date", "maxLength": 24 }, { "path": "events.3.dateEnd", "maxLength": 24 }, { "path": "events.3.time", "maxLength": 24 }, { "path": "events.3.title", "maxLength": 64, "required": true }, { "path": "events.3.type", "maxLength": 24 }, { "path": "events.3.place", "maxLength": 40 }, { "path": "events.3.host", "maxLength": 48 }, { "path": "events.3.text", "maxLength": 160 }, { "path": "events.3.price", "maxLength": 20 }, { "path": "events.3.left", "maxLength": 6 }, { "path": "events.3.total", "maxLength": 6 }, { "path": "events.3.status", "maxLength": 20 }, { "path": "events.3.cta.text", "maxLength": 20 }, { "path": "events.3.dateIso", "maxLength": 10 }, { "path": "events.4.date", "maxLength": 24 }, { "path": "events.4.dateEnd", "maxLength": 24 }, { "path": "events.4.time", "maxLength": 24 }, { "path": "events.4.title", "maxLength": 64, "required": true }, { "path": "events.4.type", "maxLength": 24 }, { "path": "events.4.place", "maxLength": 40 }, { "path": "events.4.host", "maxLength": 48 }, { "path": "events.4.text", "maxLength": 160 }, { "path": "events.4.price", "maxLength": 20 }, { "path": "events.4.left", "maxLength": 6 }, { "path": "events.4.total", "maxLength": 6 }, { "path": "events.4.status", "maxLength": 20 }, { "path": "events.4.cta.text", "maxLength": 20 }, { "path": "events.4.dateIso", "maxLength": 10 }, { "path": "events.5.date", "maxLength": 24 }, { "path": "events.5.dateEnd", "maxLength": 24 }, { "path": "events.5.time", "maxLength": 24 }, { "path": "events.5.title", "maxLength": 64, "required": true }, { "path": "events.5.type", "maxLength": 24 }, { "path": "events.5.place", "maxLength": 40 }, { "path": "events.5.host", "maxLength": 48 }, { "path": "events.5.text", "maxLength": 160 }, { "path": "events.5.price", "maxLength": 20 }, { "path": "events.5.left", "maxLength": 6 }, { "path": "events.5.total", "maxLength": 6 }, { "path": "events.5.status", "maxLength": 20 }, { "path": "events.5.cta.text", "maxLength": 20 }, { "path": "events.5.dateIso", "maxLength": 10 }, { "path": "events.6.date", "maxLength": 24 }, { "path": "events.6.dateEnd", "maxLength": 24 }, { "path": "events.6.time", "maxLength": 24 }, { "path": "events.6.title", "maxLength": 64, "required": true }, { "path": "events.6.type", "maxLength": 24 }, { "path": "events.6.place", "maxLength": 40 }, { "path": "events.6.host", "maxLength": 48 }, { "path": "events.6.text", "maxLength": 160 }, { "path": "events.6.price", "maxLength": 20 }, { "path": "events.6.left", "maxLength": 6 }, { "path": "events.6.total", "maxLength": 6 }, { "path": "events.6.status", "maxLength": 20 }, { "path": "events.6.cta.text", "maxLength": 20 }, { "path": "events.6.dateIso", "maxLength": 10 }, { "path": "events.7.date", "maxLength": 24 }, { "path": "events.7.dateEnd", "maxLength": 24 }, { "path": "events.7.time", "maxLength": 24 }, { "path": "events.7.title", "maxLength": 64, "required": true }, { "path": "events.7.type", "maxLength": 24 }, { "path": "events.7.place", "maxLength": 40 }, { "path": "events.7.host", "maxLength": 48 }, { "path": "events.7.text", "maxLength": 160 }, { "path": "events.7.price", "maxLength": 20 }, { "path": "events.7.left", "maxLength": 6 }, { "path": "events.7.total", "maxLength": 6 }, { "path": "events.7.status", "maxLength": 20 }, { "path": "events.7.cta.text", "maxLength": 20 }, { "path": "events.7.dateIso", "maxLength": 10 }, { "path": "events.8.date", "maxLength": 24 }, { "path": "events.8.dateEnd", "maxLength": 24 }, { "path": "events.8.time", "maxLength": 24 }, { "path": "events.8.title", "maxLength": 64, "required": true }, { "path": "events.8.type", "maxLength": 24 }, { "path": "events.8.place", "maxLength": 40 }, { "path": "events.8.host", "maxLength": 48 }, { "path": "events.8.text", "maxLength": 160 }, { "path": "events.8.price", "maxLength": 20 }, { "path": "events.8.left", "maxLength": 6 }, { "path": "events.8.total", "maxLength": 6 }, { "path": "events.8.status", "maxLength": 20 }, { "path": "events.8.cta.text", "maxLength": 20 }, { "path": "events.8.dateIso", "maxLength": 10 }, { "path": "events.9.date", "maxLength": 24 }, { "path": "events.9.dateEnd", "maxLength": 24 }, { "path": "events.9.time", "maxLength": 24 }, { "path": "events.9.title", "maxLength": 64, "required": true }, { "path": "events.9.type", "maxLength": 24 }, { "path": "events.9.place", "maxLength": 40 }, { "path": "events.9.host", "maxLength": 48 }, { "path": "events.9.text", "maxLength": 160 }, { "path": "events.9.price", "maxLength": 20 }, { "path": "events.9.left", "maxLength": 6 }, { "path": "events.9.total", "maxLength": 6 }, { "path": "events.9.status", "maxLength": 20 }, { "path": "events.9.cta.text", "maxLength": 20 }, { "path": "events.9.dateIso", "maxLength": 10 }, { "path": "events.10.date", "maxLength": 24 }, { "path": "events.10.dateEnd", "maxLength": 24 }, { "path": "events.10.time", "maxLength": 24 }, { "path": "events.10.title", "maxLength": 64, "required": true }, { "path": "events.10.type", "maxLength": 24 }, { "path": "events.10.place", "maxLength": 40 }, { "path": "events.10.host", "maxLength": 48 }, { "path": "events.10.text", "maxLength": 160 }, { "path": "events.10.price", "maxLength": 20 }, { "path": "events.10.left", "maxLength": 6 }, { "path": "events.10.total", "maxLength": 6 }, { "path": "events.10.status", "maxLength": 20 }, { "path": "events.10.cta.text", "maxLength": 20 }, { "path": "events.10.dateIso", "maxLength": 10 }, { "path": "events.11.date", "maxLength": 24 }, { "path": "events.11.dateEnd", "maxLength": 24 }, { "path": "events.11.time", "maxLength": 24 }, { "path": "events.11.title", "maxLength": 64, "required": true }, { "path": "events.11.type", "maxLength": 24 }, { "path": "events.11.place", "maxLength": 40 }, { "path": "events.11.host", "maxLength": 48 }, { "path": "events.11.text", "maxLength": 160 }, { "path": "events.11.price", "maxLength": 20 }, { "path": "events.11.left", "maxLength": 6 }, { "path": "events.11.total", "maxLength": 6 }, { "path": "events.11.status", "maxLength": 20 }, { "path": "events.11.cta.text", "maxLength": 20 }, { "path": "events.11.dateIso", "maxLength": 10 }, { "path": "tbaHeading", "maxLength": 40 }, { "path": "pastHeading", "maxLength": 40 }, { "path": "restText", "maxLength": 90 }, { "path": "noMatchText", "maxLength": 80 }, { "path": "emptyCta.text", "maxLength": 32 }, { "path": "footnote", "maxLength": 180 }, { "path": "cta.text", "maxLength": 28 }, { "path": "countOf", "maxLength": 32 }],
    links: [{ "path": "events.0.link", "maxLength": 300 }, { "path": "events.0.cta.link", "maxLength": 300 }, { "path": "events.1.link", "maxLength": 300 }, { "path": "events.1.cta.link", "maxLength": 300 }, { "path": "events.2.link", "maxLength": 300 }, { "path": "events.2.cta.link", "maxLength": 300 }, { "path": "events.3.link", "maxLength": 300 }, { "path": "events.3.cta.link", "maxLength": 300 }, { "path": "events.4.link", "maxLength": 300 }, { "path": "events.4.cta.link", "maxLength": 300 }, { "path": "events.5.link", "maxLength": 300 }, { "path": "events.5.cta.link", "maxLength": 300 }, { "path": "events.6.link", "maxLength": 300 }, { "path": "events.6.cta.link", "maxLength": 300 }, { "path": "events.7.link", "maxLength": 300 }, { "path": "events.7.cta.link", "maxLength": 300 }, { "path": "events.8.link", "maxLength": 300 }, { "path": "events.8.cta.link", "maxLength": 300 }, { "path": "events.9.link", "maxLength": 300 }, { "path": "events.9.cta.link", "maxLength": 300 }, { "path": "events.10.link", "maxLength": 300 }, { "path": "events.10.cta.link", "maxLength": 300 }, { "path": "events.11.link", "maxLength": 300 }, { "path": "events.11.cta.link", "maxLength": 300 }, { "path": "emptyCta.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
