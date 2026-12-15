/*! flap-turn-week-timetable · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var FlapTurnWeekTimetable = (() => {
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

  // components/flap-turn-week-timetable/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/flap-turn-week-timetable/src/runtime/scope.js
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

  // components/flap-turn-week-timetable/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/flap-turn-week-timetable/src/runtime/media.js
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

  // components/flap-turn-week-timetable/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/flap-turn-week-timetable/src/runtime/form.js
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

  // components/flap-turn-week-timetable/src/runtime/element.js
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

  // components/flap-turn-week-timetable/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/flap-turn-week-timetable/src/effect.js
  var DAYS = 7;
  var TYPES = 5;
  var MAX_CLASSES = 32;
  var SPANS = [["head", 0, 0.36], ["week", 0.36, 1.2], ["foot", 1.2, 1.41]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { "week-in": ["week", 0.12], flapping: ["week", 0.14], day: ["week", 0.16], filtered: ["week", 0.2], "row-hover": ["week", 0.24], rest: ["week", 0.28], "no-match": ["week", 0.32] };
  var OUT_MS = 150;
  var IN_MS = 240;
  var DOWN_MS = 180;
  var EDGE_MS = 40;
  var STEP = 45;
  var NSTEP = 40;
  var SPREAD = 320;
  var SEAM_HOLD = 120;
  var HEIGHT_MS = 300;
  var SHRINK_AT = 120;
  var COUNT_MS = 220;
  var WALK_MS = 320;
  var BAR_AT = 60;
  var BAR_MS = 200;
  var BAR_BACK = 120;
  var SEL_MS = 320;
  var SEL_OVER = 2;
  var FLIP_MS = 280;
  var FLIP_AT = 120;
  var LITE_MS = 200;
  var FLAP_SCROLL = 46;
  var FLAP_DAY = 55;
  var DAY_GAP = 22;
  var ROW_GAP = 45;
  var PLATE_AT = -130;
  var PLATE_GAP = 20;
  var PLATE_MAX = 3;
  var ROW_LINE = 0.88;
  var READ_LINE = 0.55;
  var UNPIN = 0.15;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var OUT_EASE = "cubic-bezier(.55,0,.75,.4)";
  var IN_EASE = "cubic-bezier(.2,.9,.3,1.18)";
  var SEL_EASE = "cubic-bezier(.3,.9,.3,1)";
  var FLIP_EASE = "cubic-bezier(.45,0,.2,1)";
  var P = "perspective(1100px) ";
  var WHEEL = Array.from(" ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:.-–");
  var STEP_KF = [
    { transform: "rotateX(0deg)", easing: "cubic-bezier(.5,0,.9,.4)" },
    { transform: "rotateX(-90deg)", offset: 0.55, easing: "cubic-bezier(.1,.6,.4,1)" },
    { transform: "rotateX(-180deg)" }
  ];
  var LAND_KF = [
    { transform: "rotateX(0deg)", easing: "cubic-bezier(.5,0,.9,.4)" },
    { transform: "rotateX(-90deg)", offset: 0.4, easing: "cubic-bezier(.1,.6,.4,1)" },
    { transform: "rotateX(-184deg)", offset: 0.72, easing: "ease-out" },
    { transform: "rotateX(-180deg)" }
  ];
  var DEF = {
    paper: "#f2efe9",
    ink: "#262230",
    muted: "#635c69",
    card: "#fbfaf7",
    cardHover: "#f7f4ef",
    tint: "#e7e1ea",
    line: "#dcd5cd",
    line2: "#a79fa8",
    accent: "#5f4b86",
    onAccent: "#fbfaf7",
    board: "#2e1f2c",
    onBoard: "#fbf3e6",
    type1: "#8a78b8",
    type2: "#cf8462",
    type3: "#6f9a84",
    type4: "#d9b54e",
    type5: "#5f88b0",
    type1Soft: "#ebe5f3",
    type2Soft: "#f5e4da",
    type3Soft: "#e0ebe4",
    type4Soft: "#f5edd2",
    type5Soft: "#dfe8f1",
    base: "#f7f5f0",
    text: "#1d1b20",
    subtle: "#5e5a63",
    rule: "#ddd8cf",
    highlight: "#5f4b86",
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
  var desat = (rgb, p) => {
    const g = (rgb[0] + rgb[1] + rgb[2]) / 3;
    return mixRgb([g, g, g], rgb, p);
  };
  var deriveTypes = (acc, pg) => [acc, hueTurn(acc, 40), desat(hueTurn(acc, -70), 0.3), mixRgb(hueTurn(acc, 95), pg, 0.85), hueTurn(acc, -140)];
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, cd, ch, ti, ln, l2, acc, oa0, ty, so, bd, ob, edge = false;
    const darkSet = () => {
      cd = mixRgb(tx, pg, 0.06);
      ch = mixRgb(cd, pg, 0.5);
      so = ty.map((t) => mixRgb(t, pg, 0.22));
    };
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const light = luminance(pg) > 0.4;
      acc = get("highlight");
      ty = deriveTypes(acc, pg);
      if (light) {
        cd = mixRgb(WHITE, pg, 0.55);
        ch = mixRgb(cd, pg, 0.5);
        so = ty.map((t) => mixRgb(t, pg, 0.16));
      } else darkSet();
      ti = mixRgb(acc, pg, 0.14);
      ln = mixRgb(tx, pg, 0.15);
      l2 = mixRgb(tx, pg, 0.36);
      mu = mixRgb(tx, pg, 0.6);
      oa0 = best(acc, [tx, pg]);
      if (light) bd = mixRgb(tx, acc, 0.88);
      else {
        bd = mixRgb(tx, pg, 0.1);
        edge = true;
      }
      ob = best(bd, [pg, tx]);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      cd = get("card");
      ch = get("cardHover");
      ti = get("tint");
      ln = get("line");
      l2 = get("line2");
      mu = get("muted");
      acc = get("accent");
      if (contrast(acc, pg) < 1.6) acc = lift(acc, pg, 3);
      oa0 = get("onAccent");
      ty = [1, 2, 3, 4, 5].map((n) => get(`type${n}`));
      so = [1, 2, 3, 4, 5].map((n) => get(`type${n}Soft`));
      let close = 0;
      for (let i = 0; i < 5; i++) if (ty.some((t, j) => j !== i && dist(t, ty[i]) < 24)) close++;
      if (close >= 3) {
        const seed = contrast(ty[0], pg) >= 1.4 ? ty[0] : lift(ty[0], pg, 2);
        ty = deriveTypes(seed, pg);
        so = ty.map((t) => mixRgb(t, pg, luminance(pg) > 0.4 ? 0.16 : 0.22));
      }
      if (luminance(pg) < 0.18) {
        darkSet();
        if (contrast(ti, pg) > 2 || contrast(ti, tx) < 7) ti = mixRgb(acc, pg, 0.14);
        edge = true;
      }
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.15);
      if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.36);
      bd = get("board");
      ob = get("onBoard");
      if (!edge && dist(bd, pg) < 28) bd = mixRgb(tx, bd, 0.6);
    }
    cd = room(cd, tx, 7);
    ch = room(ch, tx, 7);
    ti = room(ti, tx, 7);
    so = so.map((s) => room(s, tx, 7));
    mu = liftAll(mu, [pg, cd, ch, ...so], 4.5);
    const bf = lift(best(tx, [pg, cd]), tx, 4.5);
    const oa = best(acc, [oa0, tx, pg]);
    const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
    const hb = mixRgb(tx, ac, 0.12);
    const hf = lift(best(hb, [oa, tx, pg]), hb, 4.5);
    if (contrast(ob, bd) < 7) ob = best(bd, [ob, pg, tx, cd]);
    ob = lift(ob, bd, 7);
    if (contrast(ob, bd) < 7) bd = room(bd, ob, 7);
    const bt = mixRgb(ob, bd, 0.07), bh = mixRgb(ob, bd, 0.14);
    const b2 = mixRgb(ob, bd, 0.06), b3 = mixRgb(ob, bd, 0.115), pk = mixRgb(ob, bd, 0.24);
    const lt = room(mixRgb(tx, cd, 0.035), tx, 7);
    const out = { pg, tx, mu, cd, ch, ti, ln, l2, ac, oa, ad: acc, bf, hb, hf, bd, ob, bt, bh, lt, b2, b3, pk, be: edge ? ln : bd };
    ty.forEach((t, i) => {
      out[`t${i + 1}`] = t;
    });
    so.forEach((s, i) => {
      out[`s${i + 1}`] = s;
    });
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var TYPE_CSS = [1, 2, 3, 4, 5].map((n) => `.ty${n}{--tc:var(--k-t${n});--ts:var(--k-s${n})}`).join("");
  var PIECE = (a, b) => `background-color:var(--${a}b);background-image:linear-gradient(var(--${a}t) 50%,var(--${a}b) 50%);color:var(--${a}c);box-shadow:inset 0 0 0 1px var(--${a}e)${b}`;
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(64px,8cqi,120px) * var(--k-d)) clamp(16px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--card)}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.chapter .keep{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1120px;margin:0 auto;border:0 solid var(--card-hover);border-left-color:var(--tint);border-right-color:var(--line);border-bottom-color:var(--line2)}
.head{max-inline-size:720px;border:0 solid var(--accent);border-left-color:var(--on-accent);border-right-color:var(--type1);border-bottom-color:var(--type2)}
.eb{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;color:var(--k-tx)}
.ebt{display:block;min-inline-size:0;text-transform:uppercase;overflow-wrap:anywhere}
.dash{flex:none;inline-size:14px;block-size:2px;background:var(--k-ad)}
.heading{margin:0;font:400 clamp(36px,4cqi,58px)/1.05 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:16px 0 0;max-inline-size:560px;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .heading{font-size:32px;line-height:1.08}
.narrow .intro{font-size:15.5px}
.week{position:relative;margin-top:calc(48px * var(--k-d));border:0 solid var(--type3);border-left-color:var(--type4);border-right-color:var(--type5);border-bottom-color:var(--type1-soft)}

.flw{display:inline-flex;flex-wrap:nowrap;align-items:flex-start;gap:var(--fg,2px);max-inline-size:100%;vertical-align:top;color:var(--k-tx)}
.board .flw{color:var(--k-ob)}
.flw.dkc{color:var(--k-ob)}
.fl{--t:var(--k-bt);--b:var(--k-bd);--c:var(--k-ob);--s:rgb(0 0 0 / .45);--l:var(--k-bh);--e:transparent;--p:var(--k-pk);
  position:relative;flex:none;display:inline-block;inline-size:var(--w,17px);block-size:var(--h,24px);border-radius:var(--fr,2px);
  background-color:var(--b);background-image:linear-gradient(var(--t) 50%,var(--b) 50%);box-shadow:inset 0 0 0 1px var(--e);color:var(--c);
  font:500 var(--fs,15px)/var(--h,24px) ${MONO};letter-spacing:0;text-align:center;text-transform:uppercase;white-space:pre;font-variant-numeric:tabular-nums}

.sm>.fl,.fl.sm{--l:transparent;--s:rgb(0 0 0 / .5)}
.fl.lt{--t:var(--k-lt);--b:var(--k-cd);--c:var(--k-tx);--s:var(--k-ln);--l:transparent;--e:var(--k-ln);--p:var(--k-ln)}
.board .fl{--t:var(--k-b3);--b:var(--k-b2);box-shadow:0 1px 0 rgb(0 0 0 / .32)}
.board .fx.adk{--at:var(--k-b3);--ab:var(--k-b2)}
.board .fx.bdk{--bt:var(--k-b3);--bb:var(--k-b2)}
.fl::before{content:"";position:absolute;left:0;right:0;top:calc(50% - .5px);block-size:1px;background:var(--s);box-shadow:0 1px 0 var(--l);z-index:3;pointer-events:none}
.fl::after{content:"";position:absolute;left:0;right:0;top:calc(50% - 3px);block-size:6px;z-index:3;pointer-events:none;
  background:linear-gradient(90deg,var(--p) 1.5px,transparent 1.5px calc(100% - 1.5px),var(--p) calc(100% - 1.5px))}
.fl.bl,.fl.go{color:transparent}
.fl.one{inline-size:auto;min-inline-size:var(--w,20px);padding:0 4px;white-space:nowrap}
.fx{position:absolute;inset:0;display:none;perspective:calc(var(--h,24px) * 5);border-radius:inherit;pointer-events:none;z-index:2;color:transparent}
.fl.go>.fx{display:block}
.fx::before,.fx::after,.fx>b,.fx>b::before,.fx>b::after{position:absolute;inset:0;border-radius:inherit}
.fx::before,.fx::after,.fx>b::before,.fx>b::after{padding:inherit;white-space:inherit;word-break:inherit;line-height:inherit;text-align:center}
.fx,.fx>b{padding:inherit}
.fx>b{font:inherit;transform-style:preserve-3d;transform-origin:50% 50%}
.fx.adk{--at:var(--k-bt);--ab:var(--k-bd);--ac:var(--k-ob);--ae:transparent}
.fx.alt{--at:var(--k-lt);--ab:var(--k-cd);--ac:var(--k-tx);--ae:var(--k-ln)}
.fx.bdk{--bt:var(--k-bt);--bb:var(--k-bd);--bc:var(--k-ob);--be:transparent}
.fx.blt{--bt:var(--k-lt);--bb:var(--k-cd);--bc:var(--k-tx);--be:var(--k-ln)}
.fx::before{content:attr(data-a);${PIECE("a", ";clip-path:inset(0 0 50% 0)")}}
.fx::after{content:attr(data-b);${PIECE("b", ";clip-path:inset(50% 0 0 0)")}}
.fx>b::before{content:attr(data-b);${PIECE("b", ";clip-path:inset(0 0 50% 0);backface-visibility:hidden")}}
.fx>b::after{content:attr(data-a);${PIECE("a", ";clip-path:inset(50% 0 0 0);transform:rotateX(180deg);backface-visibility:hidden")}}

.days{position:relative;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border-top:1px solid transparent;border-bottom:1px solid transparent;
  outline:0 solid var(--type2-soft);border-left:0 solid var(--type3-soft);border-right:0 solid var(--type4-soft);caret-color:var(--type5-soft)}
.days::before,.days::after{content:"";position:absolute;left:0;right:0;block-size:1px;background:var(--k-ln);transform:scaleX(var(--dl,1));pointer-events:none}
.days::before{top:-1px;transform-origin:0 50%}
.days::after{bottom:-1px;transform-origin:100% 50%}
.day{position:relative;display:flex;flex-direction:column;align-items:center;min-inline-size:0;block-size:104px;padding:18px 16px 0;margin:0;border:0;border-left:1px solid var(--k-ln);
  background:transparent;color:var(--k-tx);font:inherit;text-align:center;cursor:pointer;transition:background-color .2s,transform 90ms}
.counts .day{block-size:112px}
.day:first-child{border-left:0}
.day.notl{block-size:80px}
.hv .day:hover{background:var(--k-ch)}
.day[aria-selected="true"]{background:var(--k-cd)}
.chapter .day:focus-visible{outline:2px solid var(--k-tx);outline-offset:-4px}
.ds{justify-content:center}
.dn{margin-top:10px;justify-content:center}
.tl{position:relative;align-self:stretch;block-size:20px;margin-top:12px;--tl:1;--tp:1}
.tln{position:absolute;left:0;right:0;top:18px;block-size:1px;background:var(--k-l2);transform-origin:0 50%;transform:scaleX(var(--tl))}
.tks{position:absolute;inset:0;transform-origin:50% 18px;transform:scaleY(var(--tp))}
.tk{position:absolute;top:6px;left:calc(var(--x) * (100% - 3px));inline-size:3px;block-size:12px;border-radius:1.5px;background:var(--tc,var(--k-l2));
  transform-origin:50% 100%;transition:transform 200ms cubic-bezier(.3,.8,.3,1),background-color 200ms}
.tk.tyn{--tc:var(--k-l2)}
.tk.pz{background:transparent;box-shadow:inset 0 0 0 1.5px var(--tc,var(--k-l2))}
.day[aria-selected="true"] .tk{transform:scaleY(var(--sel,1.5));transition-delay:calc(var(--i) * 20ms)}
.day .tk.off{transform:scale(1,.25);background:var(--k-l2);box-shadow:none;transition-delay:0ms}
.selb{position:absolute;left:0;top:-1px;block-size:3px;inline-size:var(--cw,100px);pointer-events:none;z-index:2}
.selb i{position:absolute;inset:0;background:var(--k-tx);transform-origin:50% 50%;transform:scaleX(var(--sb,1))}

.fbar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px 28px;margin-top:20px;min-block-size:40px;border:0 solid var(--board);border-left-color:var(--on-board)}
.fbar.solo{justify-content:flex-end}
.filt{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;min-inline-size:0}
.fl2{font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chip{display:inline-flex;align-items:center;gap:8px;min-block-size:32px;max-inline-size:100%;padding:4px 12px;margin:0;border:1px solid var(--k-ln);border-radius:var(--k-r16);background:transparent;
  color:var(--k-tx);font:500 14px/1.2 ${BODY};cursor:pointer;text-align:left;transition:background-color 160ms,color 160ms,border-color 160ms,transform 90ms}
.chip .cn{min-inline-size:0;overflow-wrap:anywhere}
.hv .chip:hover{border-color:var(--k-tx)}
.chip[aria-checked="true"]{background:var(--k-tx);border-color:var(--k-tx);color:var(--k-bf)}
.sw{flex:none;inline-size:8px;block-size:8px;border-radius:2px;background:var(--tc,var(--k-l2));transition:box-shadow 160ms}
.sw.all{background:conic-gradient(var(--k-t1) 0 25%,var(--k-t2) 0 50%,var(--k-t3) 0 75%,var(--k-t4) 0)}
.chip[aria-checked="true"] .sw{box-shadow:0 0 0 1.5px var(--k-pg)}
.legend{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;font:500 11px/1.3 ${MONO};color:var(--k-mu)}
.lgi{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.lgi>span{white-space:normal;overflow-wrap:anywhere}
.lk{flex:none;inline-size:3px;block-size:12px;border-radius:1.5px;background:var(--k-t1)}
.lf{flex:none;inline-size:16px;block-size:10px;border-radius:2px;background:var(--k-tx)}
.lp{flex:none;inline-size:16px;block-size:10px;border-radius:2px;border:1.5px solid transparent;
  background:linear-gradient(var(--k-ti),var(--k-ti)) padding-box,repeating-linear-gradient(45deg,var(--k-tx) 0 1.5px,transparent 1.5px 3.5px) border-box}

.win{position:relative;display:grid;grid-template-columns:minmax(0,1fr);align-items:start;overflow:hidden;border:0 solid var(--highlight);border-left-color:var(--surface);border-right-color:var(--base);border-bottom-color:var(--text)}
.win>.panel{grid-area:1/1}
.panel{position:relative;min-inline-size:0;padding-bottom:4px;border:0 solid var(--subtle);border-left-color:var(--rule)}
.panel.out{position:absolute;left:0;right:0;top:0}
.panel.out .dhw{opacity:0}
.ecard.leaving{position:absolute;left:0;right:0;top:var(--top,0);margin-top:0}

.panel.park,.ecard.park{position:absolute;left:0;right:0;top:0;block-size:0;min-block-size:0;margin:0;padding:0;border-width:0;overflow:hidden;clip-path:inset(50%)}
.flap{backface-visibility:hidden;transform-origin:50% 50%}
.seam{position:absolute;left:0;right:0;top:50%;block-size:1px;background:var(--k-ln);transform:scaleX(0);pointer-events:none;z-index:3}

.dhw{position:relative;padding:calc(32px * var(--k-d)) 0 12px}
.board{position:relative;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 28px;padding:18px 22px;border-radius:var(--k-r14);
  background:var(--k-bd);color:var(--k-ob);box-shadow:inset 0 0 0 1px var(--k-be)}
.dh{margin:0;min-inline-size:0;font-weight:400;line-height:0}
.chapter .dh:focus{outline:none}
.chapter .dh:focus-visible{outline:2px solid var(--k-ob);outline-offset:4px}
.brt{display:flex;flex-direction:column;align-items:flex-end;gap:8px;min-inline-size:0}
.range{display:flex;align-items:center;gap:10px}
.range:empty{display:none}
.rar{flex:none;inline-size:28px;block-size:12px;color:var(--k-ob)}
.rar path{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:calc(1 - var(--ar,1))}
.bct{font:500 12px/1.3 ${MONO};letter-spacing:.06em;color:var(--k-ob);clip-path:inset(0 0 0 0);transition:clip-path 160ms cubic-bezier(.3,.8,.3,1)}
.bct.shut{clip-path:inset(0 100% 0 0)}
.cw{position:relative;display:inline-block;overflow:hidden;block-size:1.3em;vertical-align:bottom;font-variant-numeric:tabular-nums}
.cw>span{display:block;white-space:nowrap}
.cw>span+span{position:absolute;left:0;top:0}
.narrow .dhw{padding-bottom:10px}
.narrow .board{display:block;padding:12px 14px}
.narrow .brt{flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px 12px;margin-top:10px}
.narrow .brt:has(.range:empty):not(:has(.bct)){display:none}
.narrow .range{gap:8px}
.narrow .rar{inline-size:22px}

.rows{position:relative;margin:0;padding:0;list-style:none;--tw:112px;--aw:28px}
.nospine .rows{--aw:0px}
.narrow .rows{--tw:56px;--aw:14px}
.narrow.nospine .rows{--aw:0px}
.spn{position:absolute;left:calc(var(--tw) + var(--aw) / 2 - .5px);top:0;bottom:0;inline-size:1px;background:var(--k-l2);pointer-events:none}
.walk{position:absolute;left:calc(var(--tw) + var(--aw) / 2 - 1px);top:0;inline-size:2px;block-size:1px;background:var(--k-ad);transform-origin:0 0;transform:scaleY(0);pointer-events:none}
.row{position:relative;z-index:0;display:grid;grid-template-columns:var(--tw) var(--aw) 4px minmax(0,1fr) auto;align-items:start;min-block-size:88px;padding:20px 0;border-bottom:1px solid var(--k-ln)}
.row.gone{position:absolute;left:0;right:0;top:0;block-size:0;min-block-size:0;padding:0;border-width:0;overflow:hidden;clip-path:inset(50%)}
.row.leaving{position:absolute;left:0;right:0;top:var(--top,0)}
.row.wait{transform:${P}rotateX(90deg);opacity:0}
.row.wait .bar{transform:scaleY(0)}
.lite .row.wait{transform:none;opacity:1;clip-path:inset(0 0 100% 0)}
.soft{position:absolute;z-index:-1;top:0;bottom:0;left:calc(var(--tw) + var(--aw));right:0;background:var(--ts,var(--k-ch));clip-path:inset(0 100% 0 0);
  transition:clip-path 240ms cubic-bezier(.25,.8,.25,1);pointer-events:none}
.row.hov .soft{clip-path:inset(0 0 0 0);transition-duration:380ms}
.row.tyn{--ts:var(--k-ch)}
.tm{grid-column:1;display:flex;flex-direction:column;align-items:flex-start;min-inline-size:0;font:500 17px/1.3 ${MONO};font-variant-numeric:tabular-nums}
.st{--fg:2px}
.en{margin-top:6px;font-size:12px;color:var(--k-mu);overflow-wrap:anywhere;max-inline-size:100%}
.en::before{content:"– "}
.code{margin-top:6px;font-size:10px;letter-spacing:.08em;color:var(--k-mu);overflow-wrap:anywhere}
.dot{position:absolute;left:calc(var(--tw) + var(--aw) / 2 - 3.5px);top:28.5px;inline-size:7px;block-size:7px;border-radius:50%;border:1.5px solid var(--k-l2);background:var(--k-pg);transition:background-color 160ms}
.row.past .dot{background:var(--k-l2)}
.dot b{position:absolute;inset:-1.5px;border-radius:50%;background:var(--k-ad);transform:scale(0);transition:transform 120ms ease-in}
.row.cur .dot b{transform:none;transition:transform 160ms cubic-bezier(.3,.8,.3,1.2)}
.bar{grid-column:3;align-self:stretch;inline-size:4px;min-block-size:24px;border-radius:2px;background:var(--tc,var(--k-l2));transform-origin:50% 0}
.mn{grid-column:4;min-inline-size:0;margin-left:16px}
.nm{margin:0;font:400 22px/1.2 ${DISPLAY};color:var(--k-tx)}
.nl{color:inherit;text-decoration:none}
a.nl::after{content:"";position:absolute;inset:0;z-index:1}
.nt{display:inline-block;max-inline-size:100%;overflow-wrap:anywhere;transition:transform .2s}
.row.hov .nt{transform:translateX(4px)}
.tr{margin:6px 0 0;font:400 14.5px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.mrow{display:flex;align-items:flex-end;gap:8px 12px;margin-top:10px}
.mrow.bare{margin-top:0}
.tg{display:flex;flex-wrap:wrap;gap:6px;flex:1 1 auto;min-inline-size:0}
.tag{display:inline-flex;align-items:center;min-block-size:24px;max-inline-size:100%;padding:3px 9px;border-radius:3px;border:1px solid transparent;font:500 10.5px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.lv{border-color:var(--k-l2)}
.sf{background:var(--k-tx);color:var(--k-bf)}
.sp{border:1.5px solid transparent;background:linear-gradient(var(--k-ti),var(--k-ti)) padding-box,repeating-linear-gradient(45deg,var(--k-tx) 0 1.5px,transparent 1.5px 3.5px) border-box}
.sn{background:var(--k-ac);color:var(--k-oa)}
.ctaw{grid-column:5;align-self:center;margin-left:24px}
.bk{position:relative;z-index:2;display:inline-flex;align-items:center;gap:8px;min-block-size:40px;padding:4px 18px;border:1.5px solid var(--k-tx);border-radius:var(--k-r20);
  color:var(--k-tx);font:600 14px/1.2 ${BODY};text-decoration:none;white-space:nowrap;transition:background-color .22s,color .22s,transform 90ms}
.hv .bk:hover,.bk:focus-visible,.row.bkh .bk{background:var(--k-tx);color:var(--k-bf)}
.ar{position:relative;flex:none;display:inline-block;inline-size:10px;block-size:10px;overflow:hidden}
.ar svg{position:absolute;inset:0;inline-size:10px;block-size:10px;transition:transform 220ms cubic-bezier(.4,0,.2,1)}
.ar .a2{transform:translate(-100%,100%)}
.hv .bk:hover .a1,.bk:focus-visible .a1,.row.bkh .a1{transform:translate(100%,-100%)}
.hv .bk:hover .a2,.bk:focus-visible .a2,.row.bkh .a2{transform:none}
.row.pz .nm,.row.pz .tr,.row.pz .en{color:var(--k-mu)}
.row.pz .bar{background:repeating-linear-gradient(45deg,var(--tc,var(--k-l2)) 0 3px,var(--k-pg) 3px 6px)}
.row.pz .dot{border-style:dashed}
.narrow .row{grid-template-columns:var(--tw) var(--aw) 3px minmax(0,1fr);min-block-size:0;padding:16px 0}
.narrow .tm{font-size:15px}
.narrow .st.one{inline-size:var(--tw);min-inline-size:0;block-size:auto;min-block-size:var(--h,26px);padding:var(--pv,0px) 2px;white-space:normal;word-break:break-all;line-height:var(--lh,26px)}
.narrow .en{font-size:12px}
.narrow .dot{top:25.5px}
.narrow .bar{inline-size:3px}
.narrow .mn{margin-left:10px}
.narrow .nm{font-size:19px}
.narrow .tr{font-size:13.5px}
.narrow .mrow .bk{flex:none;margin-left:auto;min-block-size:36px;padding:4px 14px;font-size:13px}

.ecard{position:relative;display:flex;align-items:center;gap:32px;min-block-size:200px;margin-top:24px;padding:28px 32px;border:1px solid var(--k-ln);border-radius:var(--k-r12);background:var(--k-cd);overflow:hidden}
.eboard{flex:none;--fg:6px}
.etx{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:16px;min-inline-size:0}
.et{margin:0;max-inline-size:520px;font:400 24px/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.ew{display:block;min-inline-size:0}
.ew.off{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%)}
.ew.off>.et{inline-size:400px}
.ecta,.cta{position:relative;display:inline-flex;align-items:center;gap:8px;text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s,transform 90ms}
.ecta{min-block-size:40px;padding:6px 18px;border:1.5px solid var(--k-tx);border-radius:var(--k-r20);color:var(--k-tx);font:600 14px/1.2 ${BODY}}
.hv .ecta:hover{background:var(--k-tx);color:var(--k-bf)}
.ecta svg,.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
.narrow .ecard{flex-direction:column;align-items:stretch;gap:20px;padding:22px 18px}
.narrow .et{font-size:21px}
.narrow .ecta{justify-content:center;inline-size:100%}
.rcopy{margin:14px 0 4px;font:400 20px/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}

.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:calc(56px * var(--k-d));padding-top:28px;border-top:1px solid var(--k-ln)}
.foot.bare{padding-top:0;min-block-size:2px}
.fnote{flex:0 1 560px;min-inline-size:0;margin:0;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cta{gap:10px;min-block-size:48px;padding:8px 24px;border-radius:var(--k-r24);background:var(--k-ac);color:var(--k-oa);font:600 15px/1.2 ${BODY}}
.hv .cta:hover{background:var(--k-hb);color:var(--k-hf)}
.hv .cta:hover svg{transform:translateX(4px)}
.narrow .foot{display:block}
.narrow .cta{display:flex;justify-content:center;inline-size:100%;margin-top:18px}
${TYPE_CSS}

.still .win{display:block;overflow:visible}
.still .panel{display:block}
.still .panel+.panel{margin-top:calc(16px * var(--k-d))}
.still .row.dim .nm,.still .row.dim .tr,.still .row.dim .en{color:var(--k-mu)}
.still .row.dim .bar{background:var(--k-l2)}
.still .row.dim .sf,.still .row.dim .sn,.still .row.dim .sp{background:transparent;color:var(--k-tx);border:1px solid var(--k-l2)}
.still .row.lit .soft{clip-path:none}
.still .soft,.still .nt,.still .ar svg,.still .dot b,.still .tk,.still .dot{transition:none}
.narrow .day{block-size:84px;padding:12px 4px 0}
.narrow.counts .day{block-size:96px}
.narrow .day.notl{block-size:64px}
.narrow .dn{margin-top:8px}
.narrow .tl{margin:10px 2px 0;block-size:16px}
.narrow .tln{top:14px}
.narrow .tks{transform-origin:50% 14px}
.narrow .tk{top:4px;inline-size:2px;block-size:10px;left:calc(var(--x) * (100% - 2px))}
.narrow .fbar{display:block}
.narrow .filt{display:block}
.narrow .fl2{display:block;margin-bottom:8px}
.narrow .chip{font-size:13.5px}
.narrow .legend{margin-top:14px}
.day:active,.chip:active,.bk:active,.ecta:active,.cta:active{transform:scale(.97)}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var NE = (cls) => `<svg class="${cls}" viewBox="0 0 10 10" aria-hidden="true" focusable="false"><path d="M2.2 7.8 7.6 2.4M3.4 2.2h4.4v4.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  var RANGE_ARROW = '<svg class="rar" viewBox="0 0 28 12" aria-hidden="true" focusable="false"><path pathLength="1" d="M1.5 6h24M20.5 1.8 25.5 6l-5 4.2"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var trim = (value) => String(value ?? "").trim();
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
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
  var ramp = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
  var WIDE = /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/;
  var outCubic = (t) => 1 - (1 - t) ** 3;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 10, 0, 24);
    const filterOn = motion.filter !== false, timelineOn = motion.timeline !== false, spineOn = motion.spine !== false;
    const countsOn = motion.counts === true;
    const hostW = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = hostW < 720;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `ft${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const step = narrow ? NSTEP : STEP;
    const lang = String(host.closest?.("[lang]")?.getAttribute("lang") || document.documentElement.lang || "en");
    const intlDays = (l, weekday) => {
      try {
        const f = new Intl.DateTimeFormat(l, { weekday, timeZone: "UTC" });
        return Array.from({ length: 7 }, (_, d) => f.format(new Date(Date.UTC(2024, 0, 1 + d, 12))));
      } catch {
        return [];
      }
    };
    const wkLong = intlDays(lang, "long"), wkShort = intlDays(lang, "short");
    let segmenter = null;
    try {
      segmenter = new Intl.Segmenter(lang, { granularity: "grapheme" });
    } catch {
    }
    const graphemes = (s) => segmenter ? Array.from(segmenter.segment(s), (x) => x.segment) : Array.from(s);
    let plural = null;
    try {
      plural = new Intl.PluralRules(lang);
    } catch {
    }
    const noun = trim(config.countNoun), one = trim(config.countOne);
    const word = (n) => (plural ? plural.select(n) === "one" : n === 1) ? one || noun : noun;
    const countStr = (n) => `${n} ${word(n)}`.trim();
    const fill = (tpl, map) => String(tpl).replace(/\{(\w+)\}/g, (all, k) => k in map ? String(map[k]) : all);
    const countLine = (n, m, all) => !countsOn || !noun ? "" : !n ? countStr(0) : all ? countStr(n) : fill(trim(config.ofCount) || "{m} / {total}", { m, n, total: countStr(n) });
    const fullWord = trim(config.fullLabel).toLowerCase(), pausedWord = trim(config.pausedLabel).toLowerCase();
    const days = Array.from({ length: DAYS }, (_, d) => ({ d, label: trim(config.days?.[d]?.label), short: trim(config.days?.[d]?.short) }));
    const spoken = /* @__PURE__ */ new Set();
    const dayTpl = trim(config.dayNumber);
    const neutralName = (d) => dayTpl ? fill(dayTpl, { n: d + 1 }) : String(d + 1);
    const dayName = (d) => days[d].label || days[d].short || spoken.has(d) && wkLong[d] || neutralName(d);
    const types = [];
    for (let n = 0; n < TYPES; n++) {
      const name = trim(config.types?.[n]?.name);
      if (name) types.push({ n, name });
    }
    const dayOf = (value) => {
      const s = trim(value);
      if (/^[1-7]$/.test(s)) return Number(s) - 1;
      if (!s) return null;
      const low = s.toLowerCase();
      for (const x of days) {
        const label = x.label.toLowerCase(), short = x.short.toLowerCase();
        if (label && low === label || short && low === short) return x.d;
      }
      for (const x of days) {
        const label = x.label.toLowerCase();
        if (label.length >= 3 && low.length >= 3 && low.slice(0, 3) === label.slice(0, 3)) return x.d;
      }
      for (const names of [wkLong, wkShort, ...lang.startsWith("en") ? [] : [intlDays("en", "long"), intlDays("en", "short")]]) {
        const d = names.findIndex((name) => {
          const n = name.toLowerCase().replace(/\.$/, "");
          return n && (low === n || n.length >= 3 && low.length >= 3 && low.slice(0, 3) === n.slice(0, 3));
        });
        if (d >= 0 && !days[d].label && !days[d].short) {
          spoken.add(d);
          return d;
        }
      }
      return null;
    };
    const typeOf = (value) => {
      const s = trim(value);
      if (/^[1-5]$/.test(s)) return Number(s) - 1;
      const hit = types.find((x) => x.name.toLowerCase() === s.toLowerCase());
      return s && hit ? hit.n : null;
    };
    const list = (Array.isArray(config.classes) ? config.classes : []).slice(0, MAX_CLASSES);
    const rows = list.map((c, k) => {
      const st = trim(c?.status).toLowerCase();
      return { k, c: c || {}, d: dayOf(c?.day), min: minutesOf(c?.start), type: typeOf(c?.type), full: Boolean(fullWord) && st === fullWord, paused: Boolean(pausedWord) && st === pausedWord, state: "in", up: true };
    });
    const firstWithDay = days.find((x) => rows.some((r) => r.d === x.d))?.d ?? 0;
    for (const r of rows) {
      r.unk = r.d === null;
      if (r.unk) r.d = firstWithDay;
    }
    const order = (a, b) => a.unk - b.unk || (a.min ?? Infinity) - (b.min ?? Infinity) || a.k - b.k;
    const byDay = days.map((x) => rows.filter((r) => r.d === x.d).sort((a, b) => a.unk !== b.unk ? a.unk - b.unk : a.min === null && b.min === null ? a.k - b.k : order(a, b)));
    const startDay = days.find((x) => byDay[x.d].length)?.d ?? 0;
    const withRows = days.filter((x) => byDay[x.d].length).map((x) => x.d);
    const shownDays = withRows.length ? withRows : days.map((x) => x.d);
    const isShown = (d) => shownDays.includes(d);
    const nthShown = (k) => shownDays[Math.min(k, shownDays.length - 1)];
    const starts = rows.map((r) => r.min).filter((m) => m !== null);
    let t0 = 360, t1 = 1260;
    if (starts.length) {
      t0 = Math.floor(Math.min(...starts) / 60) * 60;
      const ends = rows.filter((r) => r.min !== null).map((r) => {
        const e = minutesOf(r.c.end);
        return e !== null && e > r.min ? e : r.min + 60;
      });
      t1 = Math.ceil(Math.max(...ends) / 60) * 60;
      if (t1 - t0 < 360) t1 = t0 + 360;
    }
    const filterUi = filterOn && types.length >= 2;
    const options = [];
    if (filterUi) {
      if (filled(config.allLabel)) options.push({ key: "all", name: trim(config.allLabel), path: "allLabel", n: null });
      for (const x of types) options.push({ key: x.n, name: x.name, path: `types.${x.n}.name`, n: x.n });
    }
    const startKey = options.length ? options[0].key : "all";
    let filter = startKey, cur = startDay, forced = null;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["nospine", !spineOn], ["counts", countsOn]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    for (const cap of [12, 14, 16, 20, 24]) chapter.style.setProperty(`--k-r${cap}`, `${Math.min(radius, cap)}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    for (const path of [...countsOn ? [] : ["countNoun", "countOne", "thisWeek"], "ofCount", "a11y.filtered", "dayNumber"]) if (filled(path.split(".").reduce((v, k) => v?.[k], config))) {
      const keep = ctx.text("span", "keep", path);
      keep.setAttribute("aria-hidden", "true");
      chapter.append(keep);
    }
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null;
    const flapping = /* @__PURE__ */ new Set();
    const busy = () => running.size > 0 || flapping.size > 0;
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
    function animate(el, frames, duration, delay = 0, easing = EASE, fillMode = "backwards", tag = "") {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: fillMode });
      anim.id = tag;
      running.add(anim);
      const end = () => running.delete(anim);
      anim.addEventListener("finish", end);
      anim.addEventListener("cancel", end);
      startLoop();
      return anim;
    }
    scope.add(() => {
      for (const a of [...running]) a.cancel();
      for (const c of [...flapping]) c.anim?.cancel();
    });
    const mine = (el, tags) => el && typeof el.getAnimations === "function" ? el.getAnimations().filter((a) => tags.includes(a.id)) : [];
    const face = (ch) => ch === "" ? " " : ch;
    function cellOf(box, ch, i, skin, whole, ghost = false) {
      const el = make("span", `fl${skin === "lt" ? " lt" : ""}${whole ? " one" : ""}`);
      if (!ghost) el.append(document.createTextNode(ch));
      const fx = make("i", "fx"), b = make("b");
      fx.append(b);
      el.append(fx);
      box.append(el);
      const c = { el, fx, b, ch: ghost ? "" : ch, shown: ghost ? "" : ch, shownSkin: skin, goal: ghost ? "" : ch, goalSkin: skin, i, whole, ghost, anim: null, path: null, key: "", ms: FLAP_SCROLL, max: 4, maxNow: 4, startAt: 0, frozen: false };
      return c;
    }
    function lineOf(box, text, { whole = false, skin = "dk", max = 4 } = {}) {
      const parts = whole ? text ? [text] : [] : graphemes(text);
      const line = { box, whole, max, text, cells: [] };
      parts.forEach((ch, i) => {
        const c = cellOf(box, ch, i, skin, whole);
        c.max = c.maxNow = max;
        line.cells.push(c);
      });
      return line;
    }
    function paintCell(c) {
      c.el.classList.remove("go");
      c.el.classList.toggle("bl", c.shown !== c.ch);
      c.el.classList.toggle("lt", c.shownSkin === "lt");
    }
    function pathOf(c, from, to) {
      const max = Math.max(1, c.maxNow || c.max);
      if (c.whole || from === to) return [to];
      if (to === "") {
        const way = pathOf(c, "", from);
        return [...way.slice(0, -1).reverse(), ""];
      }
      const at = (ch) => ch === "" ? 0 : ch.length && ch.toUpperCase().length === ch.length ? WHEEL.indexOf(ch.toUpperCase()) : -1;
      const a = at(from), b = at(to), L = WHEEL.length;
      if (a < 0 || b < 0) {
        const s = 7 * c.i % L;
        return [WHEEL[s], WHEEL[(s + 1) % L], WHEEL[(s + 2) % L], to].slice(-max);
      }
      const gap = (b - a + L) % L;
      if (gap === 0) return [to];
      const n = Math.min(gap, max), out = [];
      for (let k = n - 1; k >= 0; k--) out.push(WHEEL[(b - k + L) % L]);
      out[out.length - 1] = to;
      return out;
    }
    const frozen = /* @__PURE__ */ new Set();
    function thaw(c) {
      c.frozen = false;
      frozen.delete(c);
      c.b.style.transform = "";
      paintCell(c);
    }
    function thawAll() {
      if (!frozen.size) return;
      for (const c of [...frozen]) thaw(c);
      for (const r of rows) for (const c of r.plate.cells) want(c, r.up ? c.ch : "", "dk", { instant: true });
    }
    function snap(c) {
      if (c.frozen) thaw(c);
      if (c.anim) {
        const a = c.anim;
        c.anim = null;
        a.cancel();
      }
      c.shown = c.goal;
      c.shownSkin = c.goalSkin;
      c.path = null;
      flapping.delete(c);
      if (c.ghost) {
        c.el.remove();
        return;
      }
      paintCell(c);
    }
    function flip(c, delay = 0, late = 0) {
      if (!scope.alive) return;
      const from = c.shown, fromSkin = c.shownSkin;
      if (face(from) === face(c.goal) && fromSkin === c.goalSkin) {
        snap(c);
        return;
      }
      const key = `${c.goal}\0${c.goalSkin}`;
      if (!c.path || c.key !== key) {
        c.path = pathOf(c, from, c.goal);
        c.key = key;
      }
      const next = c.path.length ? c.path.shift() : c.goal;
      const last = !c.path.length, nextSkin = c.goalSkin;
      c.fx.dataset.a = c.b.dataset.a = face(next);
      c.fx.dataset.b = c.b.dataset.b = face(from);
      c.fx.className = `fx a${nextSkin} b${fromSkin}`;
      c.el.classList.add("go");
      const duration = Math.max(18, (last ? Math.round(c.ms * 1.3) : c.ms) - Math.min(late, c.ms * 0.6));
      const anim = c.b.animate(last ? LAND_KF : STEP_KF, { duration, delay: Math.max(0, delay), fill: "both" });
      c.anim = anim;
      c.startAt = performance.now() + Math.max(0, delay);
      const dueAt = c.startAt + duration;
      flapping.add(c);
      startLoop();
      anim.onfinish = () => {
        if (c.anim !== anim) return;
        c.anim = null;
        c.shown = next;
        c.shownSkin = nextSkin;
        if (c.shown === c.goal && c.shownSkin === c.goalSkin) {
          c.path = null;
          flapping.delete(c);
          if (c.ghost) c.el.remove();
          else paintCell(c);
        } else flip(c, 0, Math.max(0, performance.now() - dueAt));
        anim.cancel();
      };
    }
    function want(c, ch, skin = c.goalSkin, { ms = FLAP_SCROLL, delay = 0, max = c.max, instant = false } = {}) {
      if (c.frozen) thaw(c);
      if (!instant && c.goal === ch && c.goalSkin === skin) return;
      c.goal = ch;
      c.goalSkin = skin;
      c.ms = ms;
      c.maxNow = max;
      if (instant || still || lite) {
        snap(c);
        return;
      }
      if (c.anim) {
        if (performance.now() < c.startAt - 4) {
          const a = c.anim;
          c.anim = null;
          a.cancel();
        } else return;
      }
      flip(c, delay);
    }
    function freeze(c, from, to, deg) {
      snap(c);
      c.frozen = true;
      frozen.add(c);
      c.fx.dataset.a = c.b.dataset.a = face(to);
      c.fx.dataset.b = c.b.dataset.b = face(from);
      c.fx.className = `fx a${c.goalSkin} b${c.goalSkin}`;
      c.el.classList.add("go");
      c.b.style.transform = `rotateX(${deg}deg)`;
    }
    const sizeLine = (line, w, h, gap) => {
      if (!line) return;
      const s = line.box.style;
      line.box.classList.toggle("sm", h < 40);
      s.setProperty("--w", `${w}px`);
      s.setProperty("--h", `${h}px`);
      s.setProperty("--fg", `${gap}px`);
      s.setProperty("--fs", `${Math.min(h * 0.66, w * 1.45).toFixed(1)}px`);
      s.setProperty("--fr", `${radius === 0 ? 1 : Math.max(2, Math.round(w * 0.08))}px`);
    };
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    if (filled(config.eyebrow)) {
      const eb = make("p", "eb");
      eb.append(hidden(make("i", "dash")), ctx.text("span", "ebt", "eyebrow"));
      head.append(eb);
    }
    const heading = ctx.text("h2", "heading", "heading");
    heading.id = `${id}-h`;
    head.append(heading);
    if (filled(config.intro)) head.append(ctx.text("p", "intro", "intro"));
    const week = make("div", "week");
    week.dataset.actBlock = "week";
    const daysBox = make("div", "days");
    daysBox.setAttribute("role", "tablist");
    daysBox.setAttribute("aria-labelledby", `${id}-h`);
    const cells = [];
    const SEL = narrow ? 1.4 : 1.5;
    const padX = narrow ? 16 : clamp(hostW * 0.06, 16, 96);
    const estDayW = Math.min(1120, hostW - 2 * padX) / Math.max(1, shownDays.length);
    const plateWhole = (n) => {
      const inner = narrow ? estDayW - 8 : estDayW - 32;
      return n > 1 && Math.floor((inner - (n - 1) * 2) / n) < 9;
    };
    for (const x of days) {
      const btn = make("button", "day");
      btn.type = "button";
      btn.id = `${id}-t${x.d}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-controls", `${id}-p${x.d}`);
      if (!timelineOn) btn.classList.add("notl");
      const cell = { d: x.d, btn, short: null, num: null, ticks: [], tl: null, tln: null };
      const shortText = x.short || !x.label && (spoken.has(x.d) && wkShort[x.d] || neutralName(x.d)) || "";
      const skin = x.d === cur ? "dk" : "lt";
      if (shortText) {
        const box = hidden(make("span", "ds flw"));
        if (x.short) box.dataset.field = `days.${x.d}.short`;
        else if (!spoken.has(x.d) && dayTpl) box.dataset.fieldCopy = "dayNumber";
        cell.short = lineOf(box, shortText, { whole: plateWhole(graphemes(shortText).length), skin, max: 4 });
        if (skin === "dk") box.classList.add("dkc");
        btn.append(box);
      }
      const n = byDay[x.d].length;
      if (countsOn) {
        const box = hidden(make("span", "dn flw"));
        cell.num = lineOf(box, n ? String(n) : "—", { skin, max: 4 });
        if (skin === "dk") box.classList.add("dkc");
        btn.append(box);
      }
      if (timelineOn) {
        const tl = hidden(make("span", "tl"));
        const tln = make("i", "tln"), tks = make("span", "tks");
        tl.append(tln, tks);
        const unknown = byDay[x.d].filter((r) => r.min === null);
        byDay[x.d].forEach((r, i) => {
          const tk = make("i", "tk");
          const xPos = r.min !== null ? clamp((r.min - t0) / (t1 - t0), 0, 1) : (unknown.indexOf(r) + 1) / (unknown.length + 1);
          tk.style.setProperty("--x", xPos.toFixed(4));
          tk.style.setProperty("--i", String(i));
          tk.style.setProperty("--sel", String(SEL));
          tk.classList.add(r.type !== null ? `ty${r.type + 1}` : "tyn");
          if (r.paused) tk.classList.add("pz");
          tks.append(tk);
          cell.ticks.push({ el: tk, r });
        });
        btn.append(tl);
        cell.tl = tl;
        cell.tln = tln;
      }
      cells.push(cell);
      if (isShown(x.d)) daysBox.append(btn);
      else if (x.short) {
        const keep = ctx.text("span", "keep", `days.${x.d}.short`);
        keep.setAttribute("aria-hidden", "true");
        chapter.append(keep);
      }
    }
    if (shownDays.length < DAYS) daysBox.style.gridTemplateColumns = `repeat(${shownDays.length},minmax(0,1fr))`;
    const selb = hidden(make("span", "selb"));
    selb.append(make("i"));
    daysBox.append(selb);
    week.append(daysBox);
    const fbar = make("div", "fbar");
    if (filterUi) {
      const filt = make("div", "filt");
      let labelId = null;
      if (filled(config.filterLabel)) {
        const fl = ctx.text("span", "fl2", "filterLabel");
        fl.id = labelId = `${id}-fl`;
        filt.append(fl);
      }
      const chips = make("div", "chips");
      chips.setAttribute("role", "radiogroup");
      chips.setAttribute("aria-labelledby", labelId || `${id}-h`);
      for (const o of options) {
        const btn = make("button", "chip");
        btn.type = "button";
        btn.setAttribute("role", "radio");
        const sw = hidden(make("i", o.key === "all" ? "sw all" : `sw ty${o.n + 1}`));
        btn.append(sw, ctx.text("span", "cn", o.path));
        o.el = btn;
        chips.append(btn);
      }
      filt.append(chips);
      fbar.append(filt);
    } else fbar.classList.add("solo");
    const legend = make("div", "legend");
    if (countsOn && noun) {
      const it = make("span", "lgi");
      if (rows.length && filled(config.thisWeek)) {
        it.append(document.createTextNode(`${rows.length} `), ctx.text("span", "lgn", word(rows.length) === one && one !== noun ? "countOne" : "countNoun"), document.createTextNode(" "), ctx.text("span", "lgw", "thisWeek"));
        legend.append(it);
      }
    }
    if (countsOn && one) {
      const it = make("span", "lgi");
      it.append(hidden(make("i", "lk")), document.createTextNode("1 "), ctx.text("span", "lgo", "countOne"));
      legend.append(it);
    }
    if (fullWord) {
      const it = make("span", "lgi");
      it.append(hidden(make("i", "lf")), ctx.text("span", "lgf", "fullLabel"));
      legend.append(it);
    }
    if (pausedWord) {
      const it = make("span", "lgi");
      it.append(hidden(make("i", "lp")), ctx.text("span", "lgp", "pausedLabel"));
      legend.append(it);
    }
    fbar.append(legend);
    week.append(fbar);
    const win = make("div", "win");
    const live = make("div", "sr-only");
    live.setAttribute("aria-live", "polite");
    const panels = days.map((x) => {
      const el = make("div", "panel");
      el.id = `${id}-p${x.d}`;
      el.setAttribute("role", "tabpanel");
      el.setAttribute("aria-labelledby", `${id}-dh${x.d}`);
      const dhw = make("div", "dhw");
      const board = make("div", "board");
      const dh = make("h3", "dh");
      dh.id = `${id}-dh${x.d}`;
      dh.tabIndex = -1;
      const name = dayName(x.d);
      const box = hidden(make("span", "dl flw"));
      if (x.label) box.dataset.field = `days.${x.d}.label`;
      else if (x.short) box.dataset.fieldCopy = `days.${x.d}.short`;
      else if (!spoken.has(x.d) && dayTpl) box.dataset.fieldCopy = "dayNumber";
      const nameLine = lineOf(box, name, { max: 6 });
      dh.append(box, make("span", "sr-only", name));
      const brt = hidden(make("div", "brt"));
      let bct = null, cw = null;
      if (countsOn) {
        bct = make("span", "bct");
        cw = make("span", "cw");
        bct.append(cw);
        brt.append(bct);
      }
      const rangeBox = make("div", "range");
      brt.append(rangeBox);
      board.append(dh, brt);
      dhw.append(board);
      const ol = make("ol", "rows");
      let spn = null, walk = null;
      if (spineOn) {
        spn = hidden(make("i", "spn"));
        walk = hidden(make("i", "walk"));
        ol.append(spn, walk);
      }
      el.append(dhw, ol);
      win.append(el);
      return {
        d: x.d,
        el,
        dhw,
        board,
        dh,
        name: nameLine,
        rangeBox,
        rs: null,
        re: null,
        rangeKey: null,
        bct,
        cw,
        ol,
        spn,
        walk,
        rows: byDay[x.d],
        state: "in",
        timer: null,
        hoverRow: null,
        tween: null,
        walkLen: 0,
        dotIdx: -2,
        countText: null,
        copy: null,
        bo: 1
      };
    });
    for (const r of rows) {
      const base = `classes.${r.k}`, c = r.c;
      const li = make("li", "row flap");
      li.classList.add(r.type !== null ? `ty${r.type + 1}` : "tyn");
      if (r.paused) li.classList.add("pz");
      r.li = li;
      r.links = [];
      const soft = hidden(make("span", "soft"));
      const seam = hidden(make("i", "seam"));
      const tm = make("div", "tm");
      const startText = trim(c.start) ? String(c.start) : "";
      if (narrow) {
        const plateBox = make("span", "st-w");
        r.plate = lineOf(plateBox, startText, { whole: true, max: 1 });
        const pc = r.plate.cells[0];
        if (pc) {
          pc.el.classList.add("st", "sm");
          pc.el.dataset.field = `${base}.start`;
          hidden(pc.el);
          const n = Array.from(startText).reduce((sum, ch) => sum + (WIDE.test(ch) ? 2 : 1), 0), two = n > 7;
          const st = pc.el.style;
          st.setProperty("--w", "56px");
          st.setProperty("--h", two ? "34px" : "26px");
          st.setProperty("--lh", two ? "15px" : "26px");
          st.setProperty("--pv", two ? "2px" : "0px");
          st.setProperty("--fs", `${n <= 5 ? 13 : 11}px`);
          st.setProperty("--fr", radius === 0 ? "1px" : "4px");
          tm.append(pc.el);
        } else {
          const empty = ctx.text("span", "st", `${base}.start`);
          tm.append(empty);
        }
      } else {
        const box = hidden(make("span", "st flw"));
        box.dataset.field = `${base}.start`;
        r.plate = lineOf(box, startText, { max: PLATE_MAX });
        const n = r.plate.cells.length;
        const w = n ? Math.min(17, Math.floor((112 - (n - 1) * 2) / n)) : 17;
        sizeLine(r.plate, w, 24, 2);
        tm.append(box);
      }
      if (startText) tm.append(make("span", "sr-only", startText));
      if (filled(c.end)) tm.append(ctx.text("span", "en", `${base}.end`));
      if (filled(c.day) || filled(c.type)) {
        const code = hidden(make("span", "code"));
        if (filled(c.day)) code.append(ctx.text("span", "cd1", `${base}.day`));
        if (filled(c.day) && filled(c.type)) code.append(document.createTextNode(" · "));
        if (filled(c.type)) code.append(ctx.text("span", "cd2", `${base}.type`));
        tm.append(code);
      }
      li.append(soft, seam, tm);
      if (spineOn) {
        const dot = hidden(make("span", "dot"));
        dot.append(make("b"));
        li.append(dot);
        r.dot = dot;
      }
      const bar = hidden(make("span", "bar"));
      li.append(bar);
      r.bar = bar;
      const mn = make("div", "mn");
      const h4 = make("h4", "nm");
      const href = ctx.href(`${base}.link`);
      const nl = make(href ? "a" : "span", "nl");
      const nt = ctx.text("span", "nt", `${base}.name`);
      nl.append(nt);
      const nameTxt = trim(c.name), when = filled(c.end) ? `${trim(c.start)}–${trim(c.end)}` : trim(c.start);
      if (href) {
        nl.href = href;
        r.links.push([nl, href]);
        nl.setAttribute("aria-label", `${nameTxt}, ${when}`);
      }
      h4.append(nl);
      mn.append(h4);
      if (filled(c.teacher) || filled(c.room)) {
        const tr = make("p", "tr");
        if (filled(c.teacher)) tr.append(ctx.text("span", "te", `${base}.teacher`));
        if (filled(c.teacher) && filled(c.room)) tr.append(hidden(make("span", "sep", " · ")));
        if (filled(c.room)) tr.append(ctx.text("span", "ro", `${base}.room`));
        mn.append(tr);
      }
      const mrow = make("div", "mrow");
      if (filled(c.level) || filled(c.status)) {
        const tg = make("div", "tg");
        if (filled(c.level)) tg.append(ctx.text("span", "tag lv", `${base}.level`));
        if (filled(c.status)) tg.append(ctx.text("span", `tag ${r.full ? "sf" : r.paused ? "sp" : "sn"}`, `${base}.status`));
        mrow.append(tg);
      }
      let bk = null;
      if (filled(c.cta?.text)) {
        const h2 = ctx.href(`${base}.cta.link`);
        bk = make(h2 ? "a" : "span", "bk");
        bk.append(ctx.text("span", "bt", `${base}.cta.text`));
        const ar = hidden(make("span", "ar"));
        ar.innerHTML = NE("a1") + NE("a2");
        bk.append(ar);
        if (h2) {
          bk.href = h2;
          r.links.push([bk, h2]);
          bk.setAttribute("aria-label", `${trim(c.cta.text)}: ${nameTxt} ${trim(c.start)}`);
        }
      }
      if (bk && narrow) mrow.append(bk);
      if (mrow.childElementCount) mn.append(mrow);
      li.append(mn);
      if (bk && !narrow) {
        const ctaw = make("div", "ctaw");
        ctaw.append(bk);
        li.append(ctaw);
      }
      r.seam = seam;
      r.nt = nt;
      r.gen = 0;
      panels[r.d].ol.append(li);
    }
    const card = make("div", "ecard flap");
    const eboard = hidden(make("span", "eboard flw"));
    const eLine = lineOf(eboard, "———", { max: 1 });
    sizeLine(eLine, narrow ? 36 : 44, narrow ? 46 : 56, narrow ? 5 : 6);
    const etx = make("div", "etx");
    const restEl = make("span", "ew"), noMatchEl = make("span", "ew");
    restEl.append(ctx.text("p", "et", "restText"));
    noMatchEl.append(ctx.text("p", "et", "noMatchText"));
    etx.append(restEl, noMatchEl);
    const cardLinks = [];
    if (filled(config.emptyCta?.text)) {
      const href = ctx.href("emptyCta.link");
      const btn = make(href ? "a" : "span", "ecta");
      if (href) {
        btn.href = href;
        cardLinks.push([btn, href]);
      }
      btn.append(ctx.text("span", "bt", "emptyCta.text"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      etx.append(btn);
    }
    card.append(eboard, etx, hidden(make("i", "seam")));
    win.append(card);
    week.append(win, live);
    const foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
    if (filled(config.cta?.text)) {
      const href = ctx.href("cta.link");
      const btn = make(href ? "a" : "span", "cta");
      if (href) btn.href = href;
      btn.append(ctx.text("span", "bt", "cta.text"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      foot.append(btn);
    }
    if (!foot.childElementCount) foot.classList.add("bare");
    wrap.append(head, week, foot);
    const cancelFlap = (el) => {
      for (const a of mine(el, ["in", "out", "seam", "bar", "flip", "down", "lup", "ldown"])) a.cancel();
      for (const sub of el.querySelectorAll(":scope > .seam, :scope > .bar")) for (const a of mine(sub, ["seam", "bar"])) a.cancel();
      el.style.transform = "";
      el.style.opacity = "";
    };
    function flipIn(el, delay, { seam = null, from = 90, dur = IN_MS } = {}) {
      const op0 = from >= 80;
      const frames = op0 ? [{ transform: `${P}rotateX(${from}deg)`, opacity: 0 }, { opacity: 1, offset: Math.min(0.9, EDGE_MS / dur) }, { transform: `${P}rotateX(0deg)`, opacity: 1 }] : [{ transform: `${P}rotateX(${from}deg)`, opacity: 1 }, { transform: `${P}rotateX(0deg)`, opacity: 1 }];
      const anim = animate(el, frames, dur, delay, IN_EASE, "backwards", "in");
      if (anim) {
        anim.fromDeg = from;
        anim.toDeg = 0;
      }
      if (seam) animate(seam, [{ transform: "scaleX(1)" }, { transform: "scaleX(1)", offset: (dur + SEAM_HOLD) / (dur + SEAM_HOLD + 100) }, { transform: "scaleX(0)" }], dur + SEAM_HOLD + 100, delay, "linear", "backwards", "seam");
      return anim;
    }
    function flipOut(el, delay, from = 0, { seam = null } = {}) {
      const dur = Math.max(60, OUT_MS * (from + 90) / 90);
      const anim = animate(el, [
        { transform: `${P}rotateX(${from}deg)`, opacity: 1 },
        { opacity: 1, offset: Math.max(0, (dur - EDGE_MS) / dur) },
        { transform: `${P}rotateX(-90deg)`, opacity: 0 }
      ], dur, delay, OUT_EASE, "forwards", "out");
      if (seam) animate(seam, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)", offset: 0.3 }, { transform: "scaleX(1)" }], dur, delay, "linear", "forwards", "seam");
      return { anim, end: delay + dur };
    }
    function rowAngle(r) {
      if (r.li.classList.contains("wait")) return 90;
      const a = mine(r.li, ["in", "down"])[0];
      if (!a) return 0;
      const t = a.effect.getComputedTiming();
      if (t.progress === null) return a.id === "in" ? 90 : 0;
      return clamp((a.fromDeg ?? 0) + ((a.toDeg ?? 0) - (a.fromDeg ?? 0)) * t.progress, 0, 90);
    }
    function rowTo(r, up, { delay = 0, instant = false } = {}) {
      if (!instant && r.up === up) return;
      r.up = up;
      const gen = ++r.gen;
      if (instant || still) {
        cancelFlap(r.li);
        r.li.classList.toggle("wait", !up);
        for (const c of r.plate.cells) want(c, up ? c.ch : "", "dk", { instant: true });
        return;
      }
      if (lite) {
        const shut = r.li.classList.contains("wait");
        cancelFlap(r.li);
        r.li.classList.remove("wait");
        for (const c of r.plate.cells) want(c, up ? c.ch : "", "dk", { instant: true });
        const anim = animate(
          r.li,
          up ? [{ clipPath: shut ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)" }, { clipPath: "inset(0 0 0% 0)" }] : [{ clipPath: "inset(0 0 0% 0)" }, { clipPath: "inset(0 0 100% 0)" }],
          LITE_MS,
          delay,
          EASE,
          up ? "backwards" : "forwards",
          up ? "lup" : "ldown"
        );
        if (!up) {
          if (anim) anim.addEventListener("finish", () => {
            if (r.gen === gen) {
              r.li.classList.add("wait");
              anim.cancel();
            }
          });
          else r.li.classList.add("wait");
        }
        return;
      }
      const ang = rowAngle(r);
      cancelFlap(r.li);
      if (up) {
        r.li.classList.remove("wait");
        const dur = Math.max(90, Math.round(IN_MS * ang / 90));
        flipIn(r.li, delay, { seam: ang >= 80 ? r.seam : null, from: ang, dur });
        animate(r.bar, [{ transform: "scaleY(0)" }, { transform: "none" }], BAR_MS, delay + dur + BAR_AT, "cubic-bezier(0,0,.2,1)", "backwards", "bar");
        const at = Math.max(delay, delay + dur + PLATE_AT);
        r.plate.cells.forEach((c, i) => want(c, c.ch, "dk", { delay: at + i * PLATE_GAP, max: r.plate.max }));
      } else {
        animate(r.bar, [{ transform: "none" }, { transform: "scaleY(0)" }], BAR_BACK, delay, "ease-in", "forwards", "bar");
        [...r.plate.cells].reverse().forEach((c, i) => want(c, "", "dk", { delay: delay + i * 20, max: r.plate.max }));
        const dur = Math.max(80, Math.round(DOWN_MS * (90 - ang) / 90));
        const anim = animate(r.li, [
          { transform: `${P}rotateX(${ang}deg)`, opacity: 1 },
          { opacity: 1, offset: Math.max(0, (dur - EDGE_MS) / dur) },
          { transform: `${P}rotateX(90deg)`, opacity: 0 }
        ], dur, delay + BAR_BACK, "cubic-bezier(.5,0,.75,.45)", "forwards", "down");
        if (anim) {
          anim.fromDeg = ang;
          anim.toDeg = 90;
          anim.addEventListener("finish", () => {
            if (r.gen !== gen || r.up) return;
            r.li.classList.add("wait");
            cancelFlap(r.li);
          });
        } else r.li.classList.add("wait");
      }
    }
    const optionOf = (key) => options.find((o) => o.key === key) || null;
    const inFilter = (r) => filter === "all" || r.type === filter;
    const wantRows = (p) => forced ? [] : p.rows.filter(inFilter);
    const cardKind = (p) => forced === "rest" || !forced && !p.rows.length ? "rest" : "nomatch";
    const headCount = (p) => {
      if (forced === "rest") return countsOn && noun ? countStr(0) : "";
      const n = p.rows.length, m = forced ? 0 : p.rows.filter(inFilter).length;
      return countLine(n, m, filter === "all" && !forced);
    };
    const say = (text) => {
      live.textContent = text;
    };
    function announce() {
      const p = panels[cur], label = dayName(cur), m = wantRows(p).length;
      const o = optionOf(filter);
      say(filter === "all" || !o ? countsOn ? `${label}: ${countStr(m)}` : label : fill(trim(config.a11y?.filtered) || "{type} · {day}: {count}", { type: o.name, day: label, count: countStr(m) }));
    }
    function syncLinks() {
      for (const p of panels) {
        const on = still || p.state === "in";
        for (const r of p.rows) {
          const live2 = on && r.state === "in";
          for (const [el, href] of r.links) {
            if (live2) el.setAttribute("href", href);
            else el.removeAttribute("href");
          }
        }
      }
      const cardOn = !card.classList.contains("park") && (still || panels.some((p) => p.state === "in" && card.parentNode === p.el));
      for (const [el, href] of cardLinks) {
        if (cardOn) el.setAttribute("href", href);
        else el.removeAttribute("href");
      }
    }
    const lock = (el, off) => {
      el.inert = off;
      if (off) el.setAttribute("aria-hidden", "true");
      else el.removeAttribute("aria-hidden");
    };
    function parkRow(r) {
      cancelFlap(r.li);
      r.state = "gone";
      r.li.classList.add("gone");
      r.li.classList.remove("leaving", "hov", "cur", "past", "bkh");
      r.li.style.removeProperty("--top");
      lock(r.li, true);
    }
    function unparkRow(r) {
      r.state = "in";
      r.li.classList.remove("gone", "leaving");
      r.li.style.removeProperty("--top");
      lock(r.li, false);
    }
    function settleCard() {
      if (!card.classList.contains("leaving")) return;
      card.classList.remove("leaving");
      const p = panels[cur];
      if (card.parentNode === p.el && p.state === "in" && wantRows(p).length === 0) {
        cancelFlap(card);
        lock(card, false);
      } else parkCard();
    }
    function parkCard() {
      cancelFlap(card);
      card.classList.remove("leaving");
      if (card.parentNode !== win) win.append(card);
      card.classList.add("park");
      lock(card, true);
    }
    function placeCard(p, kind) {
      if (card.parentNode !== p.el || card.classList.contains("leaving")) {
        cancelFlap(card);
        p.el.append(card);
      }
      card.classList.remove("park", "leaving");
      lock(card, false);
      restEl.classList.toggle("off", kind !== "rest");
      noMatchEl.classList.toggle("off", kind === "rest");
      lock(restEl, kind !== "rest");
      lock(noMatchEl, kind === "rest");
    }
    function parkPanel(p) {
      if (p.timer) {
        p.timer();
        p.timer = null;
      }
      p.state = "park";
      p.el.classList.add("park");
      p.el.classList.remove("out", "on");
      for (const r of p.rows) cancelFlap(r.li);
      if (card.parentNode === p.el) parkCard();
      for (const r of p.rows) if (r.state === "leaving") parkRow(r);
      lock(p.el, true);
      p.hoverRow = null;
      p.tween = null;
      for (const r of p.rows) r.li.classList.remove("hov", "cur", "past", "bkh");
    }
    function settleRows(p) {
      const want2 = new Set(wantRows(p));
      for (const r of p.rows) {
        if (want2.has(r)) unparkRow(r);
        else parkRow(r);
      }
      if (!want2.size && p.d === cur) placeCard(p, cardKind(p));
      else if (card.parentNode === p.el) parkCard();
      setCount(p, headCount(p), true);
    }
    function showPanel(p) {
      if (p.timer) {
        p.timer();
        p.timer = null;
      }
      for (const r of p.rows) cancelFlap(r.li);
      p.state = "in";
      p.el.classList.remove("park", "out");
      p.el.classList.add("on");
      lock(p.el, false);
      settleRows(p);
    }
    const flapsOf = (p) => [...p.rows.filter((r) => r.state === "in").sort(order2).map((r) => r.li), ...card.parentNode === p.el && !card.classList.contains("park") ? [card] : []];
    const order2 = (a, b) => a.li.offsetTop - b.li.offsetTop;
    const seamOf = (el) => el.querySelector(":scope > .seam");
    const rowOfEl = (el) => rows.find((r) => r.li === el) || null;
    const rangeRows = (p) => still ? p.rows : wantRows(p);
    function rangeOf(p) {
      const list2 = rangeRows(p);
      if (!list2.length) return null;
      const first = list2[0], last = list2[list2.length - 1];
      const s = trim(first.c.start);
      if (!s) return null;
      if (list2.length === 1) return { s, e: "", sk: first.k };
      const e = trim(last.c.end) || trim(last.c.start);
      return { s, e, sk: first.k, ek: last.k, ep: filled(last.c.end) ? "end" : "start" };
    }
    function buildRange(p) {
      const rg = rangeOf(p);
      const key = rg ? `${rg.s}\0${rg.e}\0${rg.sk}\0${rg.ek}` : "";
      if (key === p.rangeKey) return false;
      p.rangeKey = key;
      p.rangeBox.replaceChildren();
      p.rs = p.re = null;
      if (rg) {
        const s = make("span", "flw rs");
        s.dataset.fieldCopy = `classes.${rg.sk}.start`;
        p.rs = lineOf(s, rg.s, { max: 4 });
        p.rangeBox.append(s);
        if (rg.e) {
          p.rangeBox.insertAdjacentHTML("beforeend", RANGE_ARROW);
          const e = make("span", "flw re");
          e.dataset.fieldCopy = `classes.${rg.ek}.${rg.ep}`;
          p.re = lineOf(e, rg.e, { max: 4 });
          p.rangeBox.append(e);
        }
      }
      sizeBoard(p);
      return true;
    }
    function seedLine(line, from, { delay0 = 0, gap = DAY_GAP, target }) {
      if (!line) return;
      for (const el of [...line.box.children]) if (!line.cells.some((c) => c.el === el)) el.remove();
      for (const c of [...flapping]) if (c.ghost && !c.el.isConnected) {
        c.anim?.cancel();
        c.anim = null;
        flapping.delete(c);
      }
      line.cells.forEach((c, j) => {
        if (c.frozen) thaw(c);
        if (c.anim) {
          const a = c.anim;
          c.anim = null;
          a.cancel();
        }
        flapping.delete(c);
        c.shown = from[j] ?? "";
        c.shownSkin = "dk";
        c.goal = c.shown;
        c.goalSkin = "dk";
        c.path = null;
        want(c, target(c, j) ? c.ch : "", "dk", { ms: FLAP_DAY, delay: delay0 + j * gap, max: 6 });
        if (!c.anim) paintCell(c);
      });
      for (let j = line.cells.length; j < from.length; j++) {
        if (!from[j] || still || lite) continue;
        const g = cellOf(line.box, "", j, "dk", line.whole, true);
        g.shown = from[j];
        g.goal = from[j];
        g.max = g.maxNow = 6;
        want(g, "", "dk", { ms: FLAP_DAY, delay: delay0 + j * gap, max: 6 });
      }
    }
    const shownOf = (line) => line ? line.cells.map((c) => c.shown) : [];
    function setCount(p, text, instant, fromText = null) {
      if (!p.cw) {
        p.countText = text;
        return;
      }
      const prev = fromText ?? p.countText;
      if (text === p.countText && fromText === null) return;
      for (const kid of [...p.cw.children]) for (const a of mine(kid, ["count"])) a.cancel();
      const row = make("span", "", text);
      p.countText = text;
      if (instant || still || lite || prev === null || prev === text) {
        p.cw.replaceChildren(row);
        return;
      }
      const oldRow = make("span", "", prev);
      p.cw.replaceChildren(oldRow, row);
      animate(oldRow, [{ transform: "none" }, { transform: "translateY(-100%)" }], COUNT_MS, 0, EASE, "forwards", "count");
      const anim = animate(row, [{ transform: "translateY(100%)" }, { transform: "none" }], COUNT_MS, 0, EASE, "backwards", "count");
      if (anim) anim.addEventListener("finish", () => {
        if (oldRow.isConnected) oldRow.remove();
      });
    }
    let selX = null;
    function paintTabs() {
      for (const c of cells) {
        const on = c.d === cur;
        c.btn.setAttribute("aria-selected", String(on));
        c.btn.tabIndex = on ? 0 : -1;
        const n = byDay[c.d].length;
        c.btn.setAttribute("aria-label", countsOn && noun ? `${dayName(c.d)}, ${countStr(n)}` : dayName(c.d));
      }
    }
    function moveSel(instant) {
      const c = cells[cur];
      if (!c) return;
      const x = c.btn.offsetLeft, w = c.btn.offsetWidth;
      selb.style.setProperty("--cw", `${w}px`);
      for (const a of mine(selb, ["sel"])) a.cancel();
      selb.style.transform = `translateX(${x}px)`;
      const from = selX;
      selX = x;
      if (instant || still || from === null || Math.abs(from - x) < 0.5) return;
      const dir = Math.sign(x - from);
      animate(selb, [{ transform: `translateX(${from}px)` }, { transform: `translateX(${x + dir * SEL_OVER}px)`, offset: 0.8 }, { transform: `translateX(${x}px)` }], SEL_MS, 0, SEL_EASE, "backwards", "sel");
    }
    function skinTabs(instant) {
      for (const c of cells) {
        const skin = c.d === cur ? "dk" : "lt";
        for (const line of [c.short, c.num]) if (line) {
          line.box.classList.toggle("dkc", skin === "dk");
          line.cells.forEach((x, j) => want(x, x.goal, skin, { ms: FLAP_DAY, delay: j * DAY_GAP, instant }));
        }
      }
    }
    function paintTicks(pulse) {
      for (const c of cells) for (const t of c.ticks) {
        const off = filter !== "all" && t.r.type !== filter;
        t.el.classList.toggle("off", off);
        if (pulse && !off && filter !== "all" && !still && !lite) {
          const s = c.d === cur ? SEL : 1;
          animate(t.el, [{ transform: `scaleY(${s})` }, { transform: `scaleY(${s * 1.25})`, offset: 0.45 }, { transform: `scaleY(${s})` }], 320, 60, "ease-in-out", "none", "tick");
        }
      }
    }
    function paintChips() {
      for (const o of options) {
        const on = o.key === filter;
        o.el.setAttribute("aria-checked", String(on));
        o.el.tabIndex = on ? 0 : -1;
      }
    }
    let boardW = 0, dayW = 0;
    function sizeBoard(p) {
      if (!boardW) return;
      const inner = boardW - (narrow ? 28 : 44);
      const ns = p.rs ? p.rs.cells.length : 0, ne = p.re ? p.re.cells.length : 0;
      const arrowW = ne ? narrow ? 22 + 16 : 28 + 20 : 0;
      const gaps = Math.max(0, ns - 1) * 2 + Math.max(0, ne - 1) * 2;
      const countW = countsOn && narrow ? 96 : 0;
      let rw = narrow ? 14 : 20;
      if (ns + ne) rw = Math.max(7, Math.min(rw, Math.floor((inner - arrowW - gaps - countW) / (ns + ne))));
      sizeLine(p.rs, rw, Math.round(rw * 1.4), 2);
      sizeLine(p.re, rw, Math.round(rw * 1.4), 2);
      const rangeW = ns ? (ns + ne) * rw + gaps + arrowW : 0;
      const n = Math.max(1, p.name.cells.length), gap = narrow ? 3 : 4;
      let w = narrow ? Math.min(26, Math.floor((inner - (n - 1) * gap) / n)) : Math.min(46, Math.floor((inner - rangeW - 28 - (n - 1) * gap) / n));
      if (!narrow && w < 24) w = Math.min(46, Math.floor((inner - (n - 1) * gap) / n));
      w = Math.max(8, w);
      sizeLine(p.name, w, Math.round(w * 1.38), gap);
    }
    function sizeDays() {
      if (!dayW) return;
      const inner = narrow ? dayW - 8 : dayW - 32;
      for (const c of cells) for (const [line, big] of [[c.short, true], [c.num, false]]) {
        if (!line) continue;
        const h = narrow ? big ? 18 : 16 : big ? 24 : 22;
        if (line.whole) {
          const s = line.box.style;
          line.box.classList.add("sm");
          s.setProperty("--h", `${h}px`);
          s.setProperty("--w", "20px");
          s.setProperty("--fs", `${narrow ? 10 : 12}px`);
          s.setProperty("--fr", radius === 0 ? "1px" : "3px");
          s.setProperty("--fg", "0px");
          continue;
        }
        const n = Math.max(1, line.cells.length);
        const w = Math.max(6, Math.min(narrow ? big ? 13 : 11 : big ? 17 : 15, Math.floor((inner - (n - 1) * 2) / n)));
        sizeLine(line, w, h, 2);
      }
    }
    function layout() {
      if (!mine(selb, ["sel"]).length) moveSel(true);
      const ww = win.clientWidth;
      if (ww > 0) boardW = ww;
      const dw = daysBox.clientWidth / Math.max(1, shownDays.length);
      if (dw > 0) dayW = dw;
      sizeDays();
      for (const p of panels) sizeBoard(p);
      if (still) for (const p of panels) stillWalk(p, p.hoverRow);
    }
    const geo = { ok: false, vh: window.innerHeight || 900, top: 0, h: 0, days: 0, board: 0, list: 0, rows: [], max: 0 };
    const dotY = (r) => r.li.offsetTop + (r.dot ? r.dot.offsetTop + r.dot.offsetHeight / 2 : 30);
    function measure() {
      if (still) return;
      const y = window.scrollY;
      geo.vh = window.innerHeight || 900;
      const cr = chapter.getBoundingClientRect();
      geo.top = cr.top + y;
      geo.h = cr.height;
      geo.days = daysBox.getBoundingClientRect().top + y;
      const p = panels[cur];
      geo.board = p.dhw.getBoundingClientRect().top + y + p.board.offsetTop;
      geo.list = p.ol.getBoundingClientRect().top + y;
      geo.rows = p.state === "in" ? p.rows.filter((r) => r.state === "in").map((r) => ({ r, top: geo.list + r.li.offsetTop, dot: dotY(r) })).sort((a, b) => a.top - b.top) : [];
      geo.max = Math.max(0, document.documentElement.scrollHeight - geo.vh);
      geo.ok = true;
    }
    let pin = null, boot = null;
    const varCache = /* @__PURE__ */ new WeakMap();
    const setVar = (el, name, v) => {
      const s = v.toFixed(3);
      let m = varCache.get(el);
      if (!m) varCache.set(el, m = {});
      if (m[name] === s) return;
      m[name] = s;
      el.style.setProperty(name, s);
    };
    function applyDays(d, instant) {
      setVar(daysBox, "--dl", clamp(d / 0.35, 0, 1));
      setVar(selb, "--sb", clamp((d - 0.55) / 0.25, 0, 1));
      shownDays.forEach((dd, i) => {
        const c = cells[dd];
        if (c.tl) {
          setVar(c.tl, "--tl", clamp((d - 0.05 - 0.04 * i) / 0.25, 0, 1));
          setVar(c.tl, "--tp", clamp((d - 0.1 - 0.04 * i) / 0.25, 0, 1));
        }
        const skin = dd === cur ? "dk" : "lt";
        if (c.short) c.short.cells.forEach((x, j) => want(x, d >= 0.12 + 0.07 * i + 0.025 * j ? x.ch : "", skin, { instant, max: 4 }));
        if (c.num) c.num.cells.forEach((x, j) => want(x, d >= 0.18 + 0.07 * i + 0.025 * j ? x.ch : "", skin, { instant, max: 4 }));
      });
    }
    const r14 = Math.min(radius, 14);
    function dropBoard(p, bo) {
      if (p.bo === bo) return;
      p.bo = bo;
      p.board.style.clipPath = bo < 1 ? `inset(0 0 ${((1 - bo) * 100).toFixed(2)}% 0 round ${r14}px)` : "";
      p.board.style.transform = bo < 1 ? `translateY(${((bo - 1) * 8).toFixed(2)}px)` : "";
    }
    function applyBoard(p, b, instant) {
      dropBoard(p, clamp(b / 0.15, 0, 1));
      const n = p.name.cells.length, s = Math.min(0.045, 0.5 / Math.max(1, n - 1));
      p.name.cells.forEach((c, j2) => want(c, b >= 0.18 + j2 * s ? c.ch : "", "dk", { instant, max: 6 }));
      let j = 0;
      for (const line of [p.rs, p.re]) if (line) for (const c of line.cells) {
        want(c, b >= 0.62 + 0.025 * j ? c.ch : "", "dk", { instant, max: 4 });
        j++;
      }
      setVar(p.board, "--ar", clamp((b - 0.6) / 0.1, 0, 1));
      if (p.bct) p.bct.classList.toggle("shut", b < 0.8);
    }
    function applyFlapping() {
      const p = panels[cur];
      dropBoard(p, 1);
      const n = p.name.cells.length, half = Math.ceil(n / 2);
      p.name.cells.forEach((c, j) => {
        if (j === half) freeze(c, "", c.ch, -62);
        else want(c, j < half ? c.ch : "", "dk", { instant: true });
      });
      for (const line of [p.rs, p.re]) if (line) for (const c of line.cells) want(c, "", "dk", { instant: true });
      setVar(p.board, "--ar", 0);
      if (p.bct) p.bct.classList.add("shut");
      const first = geo.rows[0]?.r;
      for (const g of geo.rows) rowTo(g.r, true, { instant: true });
      if (first) {
        const cs = first.plate.cells, k = Math.floor(cs.length / 2);
        cs.forEach((c, i) => {
          if (i === k && !first.plate.whole) freeze(c, "", c.ch, -48);
          else want(c, i < k ? c.ch : "", "dk", { instant: true });
        });
        if (first.plate.whole && cs[0]) freeze(cs[0], "", cs[0].ch, -48);
      }
    }
    function walkTo(y, now, gw, instant) {
      const p = panels[cur];
      if (!p.walk || p.state !== "in") return;
      const list2 = geo.rows, lastDot = list2.length ? list2[list2.length - 1].dot : 0;
      const hov = p.hoverRow && p.hoverRow.state === "in" ? list2.findIndex((g) => g.r === p.hoverRow) : -1;
      let target;
      if (hov >= 0) target = list2[hov].dot;
      else if (pin) target = list2.length ? list2[0].dot : 0;
      else target = clamp(READ_LINE * geo.vh - (geo.list - y), 0, lastDot) * gw;
      let len = target;
      if (p.tween && !instant) {
        const t = clamp((now - p.tween.t0) / WALK_MS, 0, 1);
        len = p.tween.from + (target - p.tween.from) * outCubic(t);
        if (t >= 1) p.tween = null;
      } else p.tween = null;
      if (Math.abs(len - p.walkLen) > 0.05 || instant) {
        p.walkLen = len;
        p.walk.style.transform = `scaleY(${len.toFixed(1)})`;
      }
      let idx = hov >= 0 ? hov : pin ? list2.length ? 0 : -1 : -1;
      if (hov < 0 && !pin) {
        for (let k = 0; k < list2.length; k++) if (list2[k].dot <= len + 0.5) idx = k;
      }
      if (idx !== p.dotIdx) {
        p.dotIdx = idx;
        list2.forEach((g, k) => {
          g.r.li.classList.toggle("cur", k === idx);
          g.r.li.classList.toggle("past", k < idx);
        });
      }
    }
    function update(instant = false, { keepPin = false } = {}) {
      if (still || !geo.ok) return;
      const y = window.scrollY, vh = geo.vh, now = performance.now();
      if (pin && !keepPin && Math.abs(y - pin.y) > UNPIN * vh) pin = null;
      if (pin?.kind !== "flapping") thawAll();
      const end = geo.max > 4 && y >= geo.max - 1;
      let gd = 1, gb = 1, gr = true, gw = 1;
      if (boot) {
        const t = now - boot.t0;
        gd = ramp(t, 0, 340);
        gb = ramp(t, 200, 680);
        gr = t >= 560;
        gw = ramp(t, 640, 960);
        if (t >= 1e3) boot = null;
      }
      const fixed = Boolean(pin);
      const d = (fixed || end ? 1 : clamp((vh - (geo.days - y)) / (0.28 * vh), 0, 1)) * gd;
      applyDays(d, instant);
      const p = panels[cur];
      if (pin?.kind === "flapping") applyFlapping();
      else {
        const b = (fixed || end ? 1 : clamp((0.98 * vh - (geo.board - y)) / (0.3 * vh), 0, 1)) * gb;
        if (p.state === "in") applyBoard(p, b, instant);
        const line = ROW_LINE * vh, going = [], leaving = [];
        for (const g of geo.rows) {
          if (g.r.state !== "in") continue;
          const on = fixed || (end || g.top - y <= line) && gr;
          if (on !== g.r.up) (on ? going : leaving).push(g.r);
        }
        going.forEach((r, i) => rowTo(r, true, { delay: i * ROW_GAP, instant }));
        leaving.reverse().forEach((r, i) => rowTo(r, false, { delay: i * ROW_GAP, instant }));
      }
      walkTo(y, now, gw, instant);
    }
    let rafOff = null;
    function kick() {
      if (rafOff || still) return;
      rafOff = scope.frame(() => {
        rafOff = null;
        lastFrame = performance.now();
        update(false);
        if (boot || panels[cur].tween) kick();
      });
    }
    function heightTo(h0, h1) {
      for (const a of mine(win, ["height"])) a.cancel();
      if (Math.abs(h1 - h0) < 0.5 || still || lite) return;
      const anim = animate(win, [{ height: `${h0}px` }, { height: `${h1}px` }], HEIGHT_MS, h1 < h0 ? SHRINK_AT : 0, EASE, "backwards", "height");
      if (anim) anim.addEventListener("finish", () => relayout());
    }
    const lineAt = () => ROW_LINE * geo.vh;
    const crossed = (g, y) => Boolean(pin) || g.top - y <= lineAt() || geo.max > 4 && y >= geo.max - 1;
    const boardProgress = (y) => pin ? 1 : clamp((0.98 * geo.vh - (geo.board - y)) / (0.3 * geo.vh), 0, 1);
    function goDay(to, { instant = false, speak = false } = {}) {
      if (to < 0 || to >= DAYS) return;
      const was = cur, sameDay = to === was && !forced;
      forced = null;
      cur = to;
      paintTabs();
      moveSel(instant);
      paintTicks(false);
      if (still) {
        if (speak) announce();
        return;
      }
      skinTabs(instant || lite);
      if (sameDay && panels[to].state === "in") {
        if (speak) announce();
        return;
      }
      const old = panels[was];
      const fromName = old.state === "in" ? shownOf(old.name) : [], fromS = old.state === "in" ? shownOf(old.rs) : [], fromE = old.state === "in" ? shownOf(old.re) : [];
      const h0 = win.getBoundingClientRect().height;
      const oldCount = old?.countText ?? null;
      if (instant || lite) {
        for (const p3 of panels) if (p3.d !== to) parkPanel(p3);
        const p2 = panels[to];
        showPanel(p2);
        buildRange(p2);
        for (const a of mine(win, ["height"])) a.cancel();
        p2.hoverRow = null;
        p2.tween = null;
        p2.dotIdx = -2;
        measure();
        update(true, { keepPin: true });
        syncLinks();
        if (speak) announce();
        return;
      }
      let outEnd = 0;
      for (const p2 of panels) {
        if (p2.d === to || p2.state === "park") continue;
        if (p2.state === "in") {
          p2.state = "out";
          p2.el.classList.add("out");
          p2.el.classList.remove("on");
          lock(p2.el, true);
          p2.hoverRow = null;
          p2.tween = null;
          let i = 0;
          for (const el of flapsOf(p2)) {
            const r = rowOfEl(el);
            const ang = r ? rowAngle(r) : 0;
            cancelFlap(el);
            if (ang >= 80) {
              el.style.transform = `${P}rotateX(90deg)`;
              el.style.opacity = "0";
              continue;
            }
            const { end } = flipOut(el, i * step, ang, { seam: seamOf(el) });
            i++;
            outEnd = Math.max(outEnd, end);
          }
          p2.timer = scope.later(() => {
            p2.timer = null;
            if (p2.state === "out") {
              parkPanel(p2);
              syncLinks();
            }
          }, outEnd + 30);
        } else if (p2.state === "out") outEnd = Math.max(outEnd, OUT_MS);
      }
      const p = panels[to];
      showPanel(p);
      buildRange(p);
      setCount(p, headCount(p), false, oldCount);
      for (const r of p.rows) {
        cancelFlap(r.li);
        r.li.classList.add("wait");
        r.up = false;
        r.gen++;
        for (const c of r.plate.cells) want(c, "", "dk", { instant: true });
        r.li.classList.remove("cur", "past", "hov", "bkh");
      }
      p.hoverRow = null;
      p.tween = null;
      p.dotIdx = -2;
      p.walkLen = 0;
      if (p.walk) p.walk.style.transform = "scaleY(0)";
      sizeBoard(p);
      measure();
      const y = window.scrollY, b = boardProgress(y);
      dropBoard(p, clamp(b / 0.15, 0, 1));
      const s = Math.min(0.045, 0.5 / Math.max(1, p.name.cells.length - 1));
      seedLine(p.name, fromName, { target: (c, j) => b >= 0.18 + j * s });
      const ns = p.rs ? p.rs.cells.length : 0;
      seedLine(p.rs, fromS, { delay0: 60, target: (c, j) => b >= 0.62 + 0.025 * j });
      seedLine(p.re, fromE, { delay0: 60 + ns * DAY_GAP, target: (c, j) => b >= 0.62 + 0.025 * (ns + j) });
      setVar(p.board, "--ar", clamp((b - 0.6) / 0.1, 0, 1));
      if (p.bct) p.bct.classList.toggle("shut", b < 0.8);
      const ups = geo.rows.filter((g) => crossed(g, y));
      const gap = ups.length > 1 ? Math.min(step, SPREAD / (ups.length - 1)) : 0;
      ups.forEach((g, i) => rowTo(g.r, true, { delay: OUT_MS + i * gap }));
      if (card.parentNode === p.el && !card.classList.contains("park")) flipIn(card, OUT_MS, { seam: seamOf(card) });
      heightTo(h0, win.offsetHeight);
      kick();
      syncLinks();
      if (speak) announce();
    }
    function setFilter(key, { instant = false, speak = false } = {}) {
      if (key !== "all" && !optionOf(key)) return;
      forced = null;
      filter = key;
      paintChips();
      paintTicks(!instant);
      if (still) {
        paintStill();
        syncLinks();
        if (speak) announce();
        return;
      }
      for (const p2 of panels) if (p2.d !== cur) {
        settleRows(p2);
        buildRange(p2);
      }
      const p = panels[cur];
      const fromS = shownOf(p.rs), fromE = shownOf(p.re);
      if (instant || p.state !== "in" || lite) {
        settleRows(p);
        buildRange(p);
        p.hoverRow = null;
        p.tween = null;
        p.dotIdx = -2;
        for (const r of p.rows) r.li.classList.remove("cur", "past");
        measure();
        update(true, { keepPin: true });
        syncLinks();
        if (speak) announce();
        return;
      }
      const h0 = win.getBoundingClientRect().height;
      const want2 = new Set(wantRows(p));
      const before = /* @__PURE__ */ new Map();
      for (const r of p.rows) if (r.state === "in") before.set(r, { top: r.li.offsetTop });
      const cardWas = card.parentNode === p.el && !card.classList.contains("park");
      const cardTop = cardWas ? card.offsetTop : 0;
      const leaving = [], staying = [], entering = [];
      for (const r of p.rows) {
        const b2 = before.get(r);
        if (want2.has(r)) {
          if (b2 && !mine(r.li, ["out"]).length) staying.push(r);
          else entering.push(r);
          unparkRow(r);
        } else if (b2) leaving.push({ r, b: b2 });
        else parkRow(r);
      }
      for (const { r, b: b2 } of leaving) {
        const ang = rowAngle(r);
        cancelFlap(r.li);
        r.state = "leaving";
        r.gen++;
        r.li.classList.add("leaving");
        r.li.classList.remove("hov", "cur", "past", "bkh");
        r.li.style.setProperty("--top", `${b2.top}px`);
        lock(r.li, true);
        r.outFrom = ang;
      }
      const needCard = want2.size === 0;
      let cardLeaving = false;
      if (needCard) placeCard(p, cardKind(p));
      else if (cardWas) {
        cardLeaving = true;
        card.classList.add("leaving");
        card.style.setProperty("--top", `${cardTop}px`);
        lock(card, true);
      }
      setCount(p, headCount(p), false);
      syncLinks();
      const h1 = win.offsetHeight;
      let outEnd = 0, k = 0;
      for (const { r } of leaving) {
        if (r.outFrom >= 80) {
          parkRow(r);
          continue;
        }
        const { end } = flipOut(r.li, k * 30, r.outFrom, { seam: r.seam });
        k++;
        outEnd = Math.max(outEnd, end);
      }
      if (cardLeaving) {
        const { end } = flipOut(card, 0, 0, { seam: seamOf(card) });
        outEnd = Math.max(outEnd, end);
      }
      scope.later(() => {
        for (const { r } of leaving) if (r.state === "leaving") parkRow(r);
        if (cardLeaving) settleCard();
        syncLinks();
      }, outEnd + 30);
      for (const r of staying) {
        const dy = before.get(r).top - r.li.offsetTop;
        if (Math.abs(dy) < 0.5) continue;
        for (const a of mine(r.li, ["flip"])) a.cancel();
        animate(r.li, [{ transform: `translateY(${dy.toFixed(1)}px)` }, { transform: "none" }], FLIP_MS, FLIP_AT, FLIP_EASE, "backwards", "flip");
      }
      p.hoverRow = null;
      p.tween = { from: p.walkLen, t0: performance.now() + FLIP_AT };
      p.dotIdx = -2;
      buildRange(p);
      measure();
      const y = window.scrollY;
      for (const r of entering) {
        cancelFlap(r.li);
        r.li.classList.add("wait");
        r.up = false;
        r.gen++;
        for (const c of r.plate.cells) want(c, "", "dk", { instant: true });
      }
      const ups = geo.rows.filter((g) => entering.includes(g.r) && crossed(g, y));
      ups.forEach((g, i) => rowTo(g.r, true, { delay: FLIP_AT + i * step }));
      if (needCard && !cardWas) flipIn(card, Math.max(FLIP_AT, outEnd - EDGE_MS), { seam: seamOf(card) });
      const b = boardProgress(y), ns = p.rs ? p.rs.cells.length : 0;
      seedLine(p.rs, fromS, { target: (c, j) => b >= 0.62 + 0.025 * j });
      seedLine(p.re, fromE, { delay0: ns * DAY_GAP, target: (c, j) => b >= 0.62 + 0.025 * (ns + j) });
      setVar(p.board, "--ar", clamp((b - 0.6) / 0.1, 0, 1));
      heightTo(h0, h1);
      kick();
      if (speak) announce();
    }
    function stillWalk(p, r) {
      if (!p.walk) return;
      const vis = p.rows.filter((x) => x.state === "in");
      const target = r && vis.includes(r) ? r : vis[0] || null;
      const len = target ? dotY(target) : 0;
      p.walk.style.transform = `scaleY(${len.toFixed(1)})`;
      for (const x of p.rows) {
        x.li.classList.toggle("cur", x === target);
        x.li.classList.remove("past");
      }
    }
    function paintStill() {
      for (const p of panels) {
        p.copy?.remove();
        p.copy = null;
        const n = p.rows.length, m = p.rows.filter(inFilter).length;
        for (const r of p.rows) {
          const lit = filter !== "all" && inFilter(r);
          r.li.classList.toggle("dim", !inFilter(r));
          r.li.classList.toggle("lit", lit);
        }
        setCount(p, countLine(n, m, filter === "all"), true);
        const text = !n ? trim(config.restText) : m === 0 ? trim(config.noMatchText) : "";
        if (text) {
          p.copy = make("p", "rcopy", text);
          p.copy.dataset.fieldCopy = !n ? "restText" : "noMatchText";
          hidden(p.copy);
          p.dhw.after(p.copy);
        }
        stillWalk(p, null);
      }
    }
    cells.forEach((c, i) => {
      scope.listen(c.btn, "click", () => pickDay(i));
      scope.listen(c.btn, "keydown", (event) => {
        let to = null;
        const at = Math.max(0, shownDays.indexOf(i)), N = shownDays.length;
        if (event.key === "ArrowRight") to = shownDays[(at + 1) % N];
        else if (event.key === "ArrowLeft") to = shownDays[(at + N - 1) % N];
        else if (event.key === "Home") to = shownDays[0];
        else if (event.key === "End") to = shownDays[N - 1];
        if (to === null) return;
        event.preventDefault();
        pickDay(to);
        cells[to].btn.focus();
      });
    });
    function pickDay(i) {
      if (still) {
        cur = i;
        paintTabs();
        moveSel(true);
        announce();
        const dh = panels[i].dh;
        window.scrollTo({ top: Math.max(0, dh.getBoundingClientRect().top + window.scrollY - 96), behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastEventAt = performance.now();
        return;
      }
      if (i === cur && !forced && panels[i].state === "in") return;
      goDay(i, { speak: true });
    }
    options.forEach((o, i) => {
      scope.listen(o.el, "click", () => {
        if (o.key !== filter || forced) setFilter(o.key, { speak: true });
      });
      scope.listen(o.el, "keydown", (event) => {
        const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        let to = null;
        if (event.key in keys) to = clamp(i + keys[event.key], 0, options.length - 1);
        else if (event.key === "Home") to = 0;
        else if (event.key === "End") to = options.length - 1;
        if (to === null) return;
        event.preventDefault();
        if (to !== i) {
          setFilter(options[to].key, { speak: true });
          options[to].el.focus();
        }
      });
    });
    function hoverWalk(p, r) {
      p.hoverRow = r;
      if (still) {
        stillWalk(p, r);
        return;
      }
      if (p.d !== cur || p.state !== "in") return;
      p.tween = { from: p.walkLen, t0: performance.now() };
      kick();
    }
    for (const r of rows) {
      const p = panels[r.d];
      const on = () => {
        if (r.state !== "in" || !still && p.state !== "in") return;
        for (const x of p.rows) if (x !== r) x.li.classList.remove("hov");
        r.li.classList.add("hov");
        hoverWalk(p, r);
      };
      const off = () => {
        r.li.classList.remove("hov", "bkh");
        if (p.hoverRow === r) hoverWalk(p, null);
      };
      if (hoverable) {
        scope.listen(r.li, "pointerenter", (event) => {
          if (event.pointerType === "mouse" || event.pointerType === "pen") on();
        });
        scope.listen(r.li, "pointerleave", () => off());
      }
      scope.listen(r.li, "focusin", () => on());
      scope.listen(r.li, "focusout", (event) => {
        if (!r.li.contains(event.relatedTarget)) off();
      });
    }
    function finishAll() {
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
      for (const c of [...flapping]) snap(c);
      flapping.clear();
      for (const p of panels) if (p.state === "out") parkPanel(p);
      for (const r of rows) if (r.state === "leaving") parkRow(r);
      settleCard();
      for (const r of rows) {
        r.li.style.transform = "";
        r.li.style.opacity = "";
        cancelFlap(r.li);
        if (r.state === "in" && panels[r.d].state === "in") r.li.classList.toggle("wait", !r.up);
      }
      card.style.transform = "";
      card.style.opacity = "";
      for (const p of panels) p.tween = null;
      syncLinks();
    }
    function settleAll() {
      boot = null;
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
    }, { passive: true });
    const near = (y) => geo.top - y < 2 * geo.vh && geo.top + geo.h - y > -geo.vh;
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
        } else if (geo.ok && near(y) && !busy()) {
          const top = chapter.getBoundingClientRect().top + y;
          if (Math.abs(top - geo.top) > 1 || Math.abs((window.innerHeight || 900) - geo.vh) > 1) {
            measure();
            update(false);
          }
        }
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      const y = window.scrollY;
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) {
        measure();
        update(false, { keepPin: true });
      }
    };
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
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
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          if (narrowNow() !== narrow) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
          if (!busy()) relayout();
        }
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive && !busy()) relayout();
    });
    lastW = chapter.clientWidth;
    function resetBase() {
      forced = null;
      paintChips();
      paintTicks(false);
      for (const p of panels) buildRange(p);
      if (still) {
        for (const p of panels) {
          p.state = "in";
          p.el.classList.remove("park", "out");
          p.el.classList.add("on");
          lock(p.el, false);
          for (const r of p.rows) unparkRow(r);
        }
        card.classList.remove("park");
        lock(card, false);
        restEl.classList.remove("off");
        noMatchEl.classList.remove("off");
        lock(restEl, false);
        lock(noMatchEl, false);
        if (card.parentNode !== win || win.lastElementChild !== card) win.append(card);
        paintTabs();
        moveSel(true);
        paintStill();
        syncLinks();
        return;
      }
      parkCard();
      for (const p of panels) if (p.d !== cur) {
        parkPanel(p);
        settleRows(p);
      }
      showPanel(panels[cur]);
      paintTabs();
      moveSel(true);
      skinTabs(true);
      for (const p of panels) {
        p.hoverRow = null;
        p.tween = null;
        p.dotIdx = -2;
      }
      syncLinks();
    }
    resetBase();
    layout();
    if (!still) {
      measure();
      const y = window.scrollY;
      const inView = geo.top - y < geo.vh && geo.top + geo.h - y > 0;
      if (!memo.has("boot") && inView) {
        boot = { t0: performance.now() };
        update(true);
        kick();
      } else update(true);
      memo.add("boot");
    }
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function resetState({ day = startDay, key = startKey, force = null, hover = -1 } = {}) {
      settleAll();
      for (const r2 of rows) r2.li.classList.remove("hov", "bkh");
      filter = key === "all" || optionOf(key) ? key : startKey;
      cur = day;
      resetBase();
      if (!still && force) {
        forced = force;
        const p2 = panels[cur];
        for (const r2 of p2.rows) parkRow(r2);
        placeCard(p2, force === "rest" ? "rest" : "nomatch");
        setCount(p2, headCount(p2), true);
        buildRange(p2);
        syncLinks();
      }
      layout();
      const p = panels[cur];
      const vis = p.rows.filter((r2) => r2.state === "in").sort(order2);
      const r = hover >= 0 ? vis[Math.min(hover, vis.length - 1)] : null;
      p.hoverRow = r || null;
      if (r) r.li.classList.add("hov", "bkh");
      chapter.classList.add("now");
      if (still) stillWalk(p, r);
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 60);
      return r;
    }
    function pinAt(y, kind = "final") {
      if (still) return;
      pin = { y, kind };
      measure();
      update(true, { keepPin: true });
    }
    const typeIdx = (n) => optionOf(n) ? n : startKey;
    function noMatchPair() {
      for (const o of options) if (o.key !== "all") {
        for (const x of days) if (byDay[x.d].length && !byDay[x.d].some((r) => r.type === o.n)) return { day: x.d, key: o.key };
      }
      return null;
    }
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(chapter);
      else if (key === "foot") y = docTop(foot) - 0.45 * vh;
      else y = docTop(week) - 0.08 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      if (key === "day") resetState({ day: nthShown(2) });
      else if (key === "filtered") resetState({ day: nthShown(2), key: typeIdx(1) });
      else if (key === "row-hover") resetState({ hover: 1 });
      else if (key === "rest") {
        const lonely = days.find((x) => !byDay[x.d].length && isShown(x.d));
        if (lonely) resetState({ day: lonely.d });
        else resetState({ force: "rest" });
      } else if (key === "no-match") {
        const pair = noMatchPair();
        if (pair) resetState(pair);
        else resetState({ force: "nomatch" });
      } else resetState();
      const y = posFor(key);
      pinAt(y, key === "flapping" ? "flapping" : "final");
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const scrollToY = (y) => {
      if (y !== null) {
        pinAt(y);
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastEventAt = performance.now();
        if (pin) pin.y = window.scrollY;
      }
    };
    const reveal = (path) => {
      const key = String(path || "");
      const cm = /^classes\.(\d+)(?:\.(.+))?$/.exec(key);
      const dm = /^days\.(\d+)\./.exec(key);
      const tm = /^types\.(\d+)\./.exec(key);
      const vh = window.innerHeight;
      if (cm && rows[Number(cm[1])]) {
        const r = rows[Number(cm[1])];
        const key2 = optionOf("all") ? "all" : r.type !== null && optionOf(r.type) ? r.type : startKey;
        resetState({ day: r.d, key: key2 });
        const p = panels[r.d];
        if (r.state === "in") {
          r.li.classList.add("hov");
          p.hoverRow = r;
          if (still) stillWalk(p, r);
        }
        scrollToY(Math.min(maxScroll(), Math.max(0, docTop(r.li) + r.li.offsetHeight / 2 - vh / 2)));
      } else if (dm) {
        resetState({ day: clamp(Number(dm[1]), 0, DAYS - 1) });
        scrollToY(still ? Math.max(0, docTop(panels[cur].dh) - 96) : posFor("day"));
      } else if (key === "dayNumber") {
        resetState();
        scrollToY(still ? Math.max(0, docTop(panels[cur].dh) - 96) : posFor("week-in"));
      } else if (tm) {
        resetState({ key: typeIdx(Number(tm[1])) });
        scrollToY(posFor("filtered"));
      } else if (/^(restText|emptyCta)(\.|$)/.test(key)) {
        if (still) {
          resetState();
          scrollToY(Math.min(maxScroll(), Math.max(0, docTop(card) - 0.3 * vh)));
        } else scrollToY(locate("rest"));
      } else if (key === "noMatchText") {
        if (still) {
          resetState();
          scrollToY(Math.min(maxScroll(), Math.max(0, docTop(card) - 0.3 * vh)));
        } else scrollToY(locate("no-match"));
      } else if (/^(fullLabel|pausedLabel|countOne|countNoun)$/.test(key)) {
        let day = startDay;
        const hit = key === "fullLabel" ? rows.find((r) => r.full) : key === "pausedLabel" ? rows.find((r) => r.paused) : null;
        if (hit) day = hit.d;
        if (key === "countOne") {
          const d1 = days.find((x) => byDay[x.d].length === 1);
          if (d1) day = d1.d;
        }
        resetState({ day });
        scrollToY(Math.min(maxScroll(), Math.max(0, docTop(fbar) - 0.3 * vh)));
      } else if (/^(footnote|cta)(\.|$)/.test(key)) scrollToY(locate("foot"));
      else if (/^(filterLabel|allLabel)$/.test(key)) scrollToY(locate("week"));
      else scrollToY(locate("head"));
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/flap-turn-week-timetable/src/index.js
  var defaults = {
    "eyebrow": "Weekly timetable",
    "heading": "Find your class this week",
    "intro": "New here? Start with any class marked Beginner. Arrive ten minutes early and we'll set you up with a mat.",
    "days": [
      {
        "label": "",
        "short": ""
      },
      {
        "label": "",
        "short": ""
      },
      {
        "label": "",
        "short": ""
      },
      {
        "label": "",
        "short": ""
      },
      {
        "label": "",
        "short": ""
      },
      {
        "label": "",
        "short": ""
      },
      {
        "label": "",
        "short": ""
      }
    ],
    "dayNumber": "Day {n}",
    "filterLabel": "Type",
    "allLabel": "All",
    "types": [
      {
        "name": "Yoga"
      },
      {
        "name": "Pilates"
      },
      {
        "name": "Breathwork"
      },
      {
        "name": "Barre"
      },
      {
        "name": ""
      }
    ],
    "countNoun": "classes",
    "countOne": "class",
    "thisWeek": "this week",
    "ofCount": "{m} of {total}",
    "a11y": {
      "filtered": "{type} on {day}: {count}"
    },
    "fullLabel": "Full",
    "pausedLabel": "Paused",
    "classes": [
      {
        "day": "1",
        "start": "07:00",
        "end": "08:00",
        "name": "Morning Flow",
        "type": "1",
        "teacher": "Maya",
        "room": "Studio A",
        "level": "All levels",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "1",
        "start": "12:15",
        "end": "13:00",
        "name": "Lunchtime Mat Pilates",
        "type": "2",
        "teacher": "Jonah",
        "room": "Studio B",
        "level": "Beginner",
        "status": "New",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "1",
        "start": "18:30",
        "end": "19:45",
        "name": "Vinyasa Strong",
        "type": "1",
        "teacher": "Priya",
        "room": "Studio A",
        "level": "Intermediate",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "2",
        "start": "06:45",
        "end": "07:30",
        "name": "Barre Basics",
        "type": "4",
        "teacher": "Elena",
        "room": "Studio B",
        "level": "Beginner",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "2",
        "start": "17:30",
        "end": "18:20",
        "name": "Reformer Foundations",
        "type": "2",
        "teacher": "Jonah",
        "room": "Reformer room",
        "level": "Beginner",
        "status": "Full",
        "link": "#",
        "cta": {
          "text": "Join waitlist",
          "link": "#"
        }
      },
      {
        "day": "2",
        "start": "19:30",
        "end": "20:15",
        "name": "Breath & Stillness",
        "type": "3",
        "teacher": "Sam",
        "room": "Online",
        "level": "All levels",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "3",
        "start": "07:00",
        "end": "08:00",
        "name": "Morning Flow",
        "type": "1",
        "teacher": "Maya",
        "room": "Studio A",
        "level": "All levels",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "3",
        "start": "09:30",
        "end": "10:30",
        "name": "Gentle Yoga for Back Care",
        "type": "1",
        "teacher": "Theo",
        "room": "Studio A",
        "level": "Beginner",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "3",
        "start": "12:15",
        "end": "13:00",
        "name": "Barre Burn",
        "type": "4",
        "teacher": "Elena",
        "room": "Studio B",
        "level": "Intermediate",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "3",
        "start": "18:00",
        "end": "19:00",
        "name": "Pilates Flow",
        "type": "2",
        "teacher": "Jonah",
        "room": "Studio B",
        "level": "Intermediate",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "4",
        "start": "06:45",
        "end": "07:30",
        "name": "Barre Basics",
        "type": "4",
        "teacher": "Elena",
        "room": "Studio B",
        "level": "Beginner",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "4",
        "start": "18:30",
        "end": "19:30",
        "name": "Yin & Restore",
        "type": "1",
        "teacher": "Theo",
        "room": "Studio A",
        "level": "All levels",
        "status": "Paused",
        "link": "#",
        "cta": {
          "text": "Details",
          "link": "#"
        }
      },
      {
        "day": "4",
        "start": "20:00",
        "end": "20:30",
        "name": "Evening Breathwork",
        "type": "3",
        "teacher": "Sam",
        "room": "Online",
        "level": "All levels",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "5",
        "start": "07:00",
        "end": "08:00",
        "name": "Morning Flow",
        "type": "1",
        "teacher": "Priya",
        "room": "Studio A",
        "level": "All levels",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "5",
        "start": "17:30",
        "end": "18:30",
        "name": "Reformer Flow",
        "type": "2",
        "teacher": "Jonah",
        "room": "Reformer room",
        "level": "Intermediate",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "6",
        "start": "09:00",
        "end": "10:15",
        "name": "Long Slow Flow",
        "type": "1",
        "teacher": "Maya",
        "room": "Studio A",
        "level": "All levels",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "6",
        "start": "10:45",
        "end": "11:45",
        "name": "Pilates for Beginners",
        "type": "2",
        "teacher": "Jonah",
        "room": "Studio B",
        "level": "Beginner",
        "status": "New",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      },
      {
        "day": "7",
        "start": "10:00",
        "end": "11:00",
        "name": "Sound & Breath",
        "type": "3",
        "teacher": "Sam",
        "room": "Studio A",
        "level": "All levels",
        "status": "",
        "link": "#",
        "cta": {
          "text": "Book",
          "link": "#"
        }
      }
    ],
    "restText": "No classes today. The studio is resting.",
    "noMatchText": "Nothing of this type today. Try another day or type.",
    "emptyCta": {
      "text": "See private sessions",
      "link": "#"
    },
    "footnote": "Classes open for booking seven days ahead. Cancel up to 12 hours before to keep your credit.",
    "cta": {
      "text": "View class passes",
      "link": "#"
    },
    "style": {
      "paper": "#f2efe9",
      "ink": "#262230",
      "muted": "#635c69",
      "card": "#fbfaf7",
      "cardHover": "#f7f4ef",
      "tint": "#e7e1ea",
      "line": "#dcd5cd",
      "line2": "#a79fa8",
      "accent": "#5f4b86",
      "onAccent": "#fbfaf7",
      "board": "#2e1f2c",
      "onBoard": "#fbf3e6",
      "type1": "#8a78b8",
      "type2": "#cf8462",
      "type3": "#6f9a84",
      "type4": "#d9b54e",
      "type5": "#5f88b0",
      "type1Soft": "#ebe5f3",
      "type2Soft": "#f5e4da",
      "type3Soft": "#e0ebe4",
      "type4Soft": "#f5edd2",
      "type5Soft": "#dfe8f1",
      "base": "#f7f5f0",
      "text": "#1d1b20",
      "subtle": "#5e5a63",
      "rule": "#ddd8cf",
      "highlight": "#5f4b86",
      "surface": "#fffdf9"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 10,
      "filter": true,
      "timeline": true,
      "spine": true,
      "counts": false
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-flap-turn-week-timetable",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 180 }, { "path": "days.0.label", "maxLength": 14 }, { "path": "days.0.short", "maxLength": 5 }, { "path": "days.1.label", "maxLength": 14 }, { "path": "days.1.short", "maxLength": 5 }, { "path": "days.2.label", "maxLength": 14 }, { "path": "days.2.short", "maxLength": 5 }, { "path": "days.3.label", "maxLength": 14 }, { "path": "days.3.short", "maxLength": 5 }, { "path": "days.4.label", "maxLength": 14 }, { "path": "days.4.short", "maxLength": 5 }, { "path": "days.5.label", "maxLength": 14 }, { "path": "days.5.short", "maxLength": 5 }, { "path": "days.6.label", "maxLength": 14 }, { "path": "days.6.short", "maxLength": 5 }, { "path": "dayNumber", "maxLength": 14 }, { "path": "filterLabel", "maxLength": 16 }, { "path": "allLabel", "maxLength": 14 }, { "path": "types.0.name", "maxLength": 20 }, { "path": "types.1.name", "maxLength": 20 }, { "path": "types.2.name", "maxLength": 20 }, { "path": "types.3.name", "maxLength": 20 }, { "path": "types.4.name", "maxLength": 20 }, { "path": "countNoun", "maxLength": 16 }, { "path": "countOne", "maxLength": 16 }, { "path": "fullLabel", "maxLength": 14 }, { "path": "pausedLabel", "maxLength": 14 }, { "path": "classes.0.day", "maxLength": 12 }, { "path": "classes.0.start", "maxLength": 10, "required": true }, { "path": "classes.0.end", "maxLength": 10 }, { "path": "classes.0.name", "maxLength": 48, "required": true }, { "path": "classes.0.type", "maxLength": 24 }, { "path": "classes.0.teacher", "maxLength": 32 }, { "path": "classes.0.room", "maxLength": 32 }, { "path": "classes.0.level", "maxLength": 16 }, { "path": "classes.0.status", "maxLength": 14 }, { "path": "classes.0.cta.text", "maxLength": 16 }, { "path": "classes.1.day", "maxLength": 12 }, { "path": "classes.1.start", "maxLength": 10, "required": true }, { "path": "classes.1.end", "maxLength": 10 }, { "path": "classes.1.name", "maxLength": 48, "required": true }, { "path": "classes.1.type", "maxLength": 24 }, { "path": "classes.1.teacher", "maxLength": 32 }, { "path": "classes.1.room", "maxLength": 32 }, { "path": "classes.1.level", "maxLength": 16 }, { "path": "classes.1.status", "maxLength": 14 }, { "path": "classes.1.cta.text", "maxLength": 16 }, { "path": "classes.2.day", "maxLength": 12 }, { "path": "classes.2.start", "maxLength": 10, "required": true }, { "path": "classes.2.end", "maxLength": 10 }, { "path": "classes.2.name", "maxLength": 48, "required": true }, { "path": "classes.2.type", "maxLength": 24 }, { "path": "classes.2.teacher", "maxLength": 32 }, { "path": "classes.2.room", "maxLength": 32 }, { "path": "classes.2.level", "maxLength": 16 }, { "path": "classes.2.status", "maxLength": 14 }, { "path": "classes.2.cta.text", "maxLength": 16 }, { "path": "classes.3.day", "maxLength": 12 }, { "path": "classes.3.start", "maxLength": 10, "required": true }, { "path": "classes.3.end", "maxLength": 10 }, { "path": "classes.3.name", "maxLength": 48, "required": true }, { "path": "classes.3.type", "maxLength": 24 }, { "path": "classes.3.teacher", "maxLength": 32 }, { "path": "classes.3.room", "maxLength": 32 }, { "path": "classes.3.level", "maxLength": 16 }, { "path": "classes.3.status", "maxLength": 14 }, { "path": "classes.3.cta.text", "maxLength": 16 }, { "path": "classes.4.day", "maxLength": 12 }, { "path": "classes.4.start", "maxLength": 10, "required": true }, { "path": "classes.4.end", "maxLength": 10 }, { "path": "classes.4.name", "maxLength": 48, "required": true }, { "path": "classes.4.type", "maxLength": 24 }, { "path": "classes.4.teacher", "maxLength": 32 }, { "path": "classes.4.room", "maxLength": 32 }, { "path": "classes.4.level", "maxLength": 16 }, { "path": "classes.4.status", "maxLength": 14 }, { "path": "classes.4.cta.text", "maxLength": 16 }, { "path": "classes.5.day", "maxLength": 12 }, { "path": "classes.5.start", "maxLength": 10, "required": true }, { "path": "classes.5.end", "maxLength": 10 }, { "path": "classes.5.name", "maxLength": 48, "required": true }, { "path": "classes.5.type", "maxLength": 24 }, { "path": "classes.5.teacher", "maxLength": 32 }, { "path": "classes.5.room", "maxLength": 32 }, { "path": "classes.5.level", "maxLength": 16 }, { "path": "classes.5.status", "maxLength": 14 }, { "path": "classes.5.cta.text", "maxLength": 16 }, { "path": "classes.6.day", "maxLength": 12 }, { "path": "classes.6.start", "maxLength": 10, "required": true }, { "path": "classes.6.end", "maxLength": 10 }, { "path": "classes.6.name", "maxLength": 48, "required": true }, { "path": "classes.6.type", "maxLength": 24 }, { "path": "classes.6.teacher", "maxLength": 32 }, { "path": "classes.6.room", "maxLength": 32 }, { "path": "classes.6.level", "maxLength": 16 }, { "path": "classes.6.status", "maxLength": 14 }, { "path": "classes.6.cta.text", "maxLength": 16 }, { "path": "classes.7.day", "maxLength": 12 }, { "path": "classes.7.start", "maxLength": 10, "required": true }, { "path": "classes.7.end", "maxLength": 10 }, { "path": "classes.7.name", "maxLength": 48, "required": true }, { "path": "classes.7.type", "maxLength": 24 }, { "path": "classes.7.teacher", "maxLength": 32 }, { "path": "classes.7.room", "maxLength": 32 }, { "path": "classes.7.level", "maxLength": 16 }, { "path": "classes.7.status", "maxLength": 14 }, { "path": "classes.7.cta.text", "maxLength": 16 }, { "path": "classes.8.day", "maxLength": 12 }, { "path": "classes.8.start", "maxLength": 10, "required": true }, { "path": "classes.8.end", "maxLength": 10 }, { "path": "classes.8.name", "maxLength": 48, "required": true }, { "path": "classes.8.type", "maxLength": 24 }, { "path": "classes.8.teacher", "maxLength": 32 }, { "path": "classes.8.room", "maxLength": 32 }, { "path": "classes.8.level", "maxLength": 16 }, { "path": "classes.8.status", "maxLength": 14 }, { "path": "classes.8.cta.text", "maxLength": 16 }, { "path": "classes.9.day", "maxLength": 12 }, { "path": "classes.9.start", "maxLength": 10, "required": true }, { "path": "classes.9.end", "maxLength": 10 }, { "path": "classes.9.name", "maxLength": 48, "required": true }, { "path": "classes.9.type", "maxLength": 24 }, { "path": "classes.9.teacher", "maxLength": 32 }, { "path": "classes.9.room", "maxLength": 32 }, { "path": "classes.9.level", "maxLength": 16 }, { "path": "classes.9.status", "maxLength": 14 }, { "path": "classes.9.cta.text", "maxLength": 16 }, { "path": "classes.10.day", "maxLength": 12 }, { "path": "classes.10.start", "maxLength": 10, "required": true }, { "path": "classes.10.end", "maxLength": 10 }, { "path": "classes.10.name", "maxLength": 48, "required": true }, { "path": "classes.10.type", "maxLength": 24 }, { "path": "classes.10.teacher", "maxLength": 32 }, { "path": "classes.10.room", "maxLength": 32 }, { "path": "classes.10.level", "maxLength": 16 }, { "path": "classes.10.status", "maxLength": 14 }, { "path": "classes.10.cta.text", "maxLength": 16 }, { "path": "classes.11.day", "maxLength": 12 }, { "path": "classes.11.start", "maxLength": 10, "required": true }, { "path": "classes.11.end", "maxLength": 10 }, { "path": "classes.11.name", "maxLength": 48, "required": true }, { "path": "classes.11.type", "maxLength": 24 }, { "path": "classes.11.teacher", "maxLength": 32 }, { "path": "classes.11.room", "maxLength": 32 }, { "path": "classes.11.level", "maxLength": 16 }, { "path": "classes.11.status", "maxLength": 14 }, { "path": "classes.11.cta.text", "maxLength": 16 }, { "path": "classes.12.day", "maxLength": 12 }, { "path": "classes.12.start", "maxLength": 10, "required": true }, { "path": "classes.12.end", "maxLength": 10 }, { "path": "classes.12.name", "maxLength": 48, "required": true }, { "path": "classes.12.type", "maxLength": 24 }, { "path": "classes.12.teacher", "maxLength": 32 }, { "path": "classes.12.room", "maxLength": 32 }, { "path": "classes.12.level", "maxLength": 16 }, { "path": "classes.12.status", "maxLength": 14 }, { "path": "classes.12.cta.text", "maxLength": 16 }, { "path": "classes.13.day", "maxLength": 12 }, { "path": "classes.13.start", "maxLength": 10, "required": true }, { "path": "classes.13.end", "maxLength": 10 }, { "path": "classes.13.name", "maxLength": 48, "required": true }, { "path": "classes.13.type", "maxLength": 24 }, { "path": "classes.13.teacher", "maxLength": 32 }, { "path": "classes.13.room", "maxLength": 32 }, { "path": "classes.13.level", "maxLength": 16 }, { "path": "classes.13.status", "maxLength": 14 }, { "path": "classes.13.cta.text", "maxLength": 16 }, { "path": "classes.14.day", "maxLength": 12 }, { "path": "classes.14.start", "maxLength": 10, "required": true }, { "path": "classes.14.end", "maxLength": 10 }, { "path": "classes.14.name", "maxLength": 48, "required": true }, { "path": "classes.14.type", "maxLength": 24 }, { "path": "classes.14.teacher", "maxLength": 32 }, { "path": "classes.14.room", "maxLength": 32 }, { "path": "classes.14.level", "maxLength": 16 }, { "path": "classes.14.status", "maxLength": 14 }, { "path": "classes.14.cta.text", "maxLength": 16 }, { "path": "classes.15.day", "maxLength": 12 }, { "path": "classes.15.start", "maxLength": 10, "required": true }, { "path": "classes.15.end", "maxLength": 10 }, { "path": "classes.15.name", "maxLength": 48, "required": true }, { "path": "classes.15.type", "maxLength": 24 }, { "path": "classes.15.teacher", "maxLength": 32 }, { "path": "classes.15.room", "maxLength": 32 }, { "path": "classes.15.level", "maxLength": 16 }, { "path": "classes.15.status", "maxLength": 14 }, { "path": "classes.15.cta.text", "maxLength": 16 }, { "path": "classes.16.day", "maxLength": 12 }, { "path": "classes.16.start", "maxLength": 10, "required": true }, { "path": "classes.16.end", "maxLength": 10 }, { "path": "classes.16.name", "maxLength": 48, "required": true }, { "path": "classes.16.type", "maxLength": 24 }, { "path": "classes.16.teacher", "maxLength": 32 }, { "path": "classes.16.room", "maxLength": 32 }, { "path": "classes.16.level", "maxLength": 16 }, { "path": "classes.16.status", "maxLength": 14 }, { "path": "classes.16.cta.text", "maxLength": 16 }, { "path": "classes.17.day", "maxLength": 12 }, { "path": "classes.17.start", "maxLength": 10, "required": true }, { "path": "classes.17.end", "maxLength": 10 }, { "path": "classes.17.name", "maxLength": 48, "required": true }, { "path": "classes.17.type", "maxLength": 24 }, { "path": "classes.17.teacher", "maxLength": 32 }, { "path": "classes.17.room", "maxLength": 32 }, { "path": "classes.17.level", "maxLength": 16 }, { "path": "classes.17.status", "maxLength": 14 }, { "path": "classes.17.cta.text", "maxLength": 16 }, { "path": "restText", "maxLength": 60 }, { "path": "noMatchText", "maxLength": 70 }, { "path": "emptyCta.text", "maxLength": 28 }, { "path": "footnote", "maxLength": 160 }, { "path": "cta.text", "maxLength": 26 }, { "path": "thisWeek", "maxLength": 24 }, { "path": "ofCount", "maxLength": 40 }, { "path": "a11y.filtered", "maxLength": 60 }],
    links: [{ "path": "classes.0.link", "maxLength": 300 }, { "path": "classes.0.cta.link", "maxLength": 300 }, { "path": "classes.1.link", "maxLength": 300 }, { "path": "classes.1.cta.link", "maxLength": 300 }, { "path": "classes.2.link", "maxLength": 300 }, { "path": "classes.2.cta.link", "maxLength": 300 }, { "path": "classes.3.link", "maxLength": 300 }, { "path": "classes.3.cta.link", "maxLength": 300 }, { "path": "classes.4.link", "maxLength": 300 }, { "path": "classes.4.cta.link", "maxLength": 300 }, { "path": "classes.5.link", "maxLength": 300 }, { "path": "classes.5.cta.link", "maxLength": 300 }, { "path": "classes.6.link", "maxLength": 300 }, { "path": "classes.6.cta.link", "maxLength": 300 }, { "path": "classes.7.link", "maxLength": 300 }, { "path": "classes.7.cta.link", "maxLength": 300 }, { "path": "classes.8.link", "maxLength": 300 }, { "path": "classes.8.cta.link", "maxLength": 300 }, { "path": "classes.9.link", "maxLength": 300 }, { "path": "classes.9.cta.link", "maxLength": 300 }, { "path": "classes.10.link", "maxLength": 300 }, { "path": "classes.10.cta.link", "maxLength": 300 }, { "path": "classes.11.link", "maxLength": 300 }, { "path": "classes.11.cta.link", "maxLength": 300 }, { "path": "classes.12.link", "maxLength": 300 }, { "path": "classes.12.cta.link", "maxLength": 300 }, { "path": "classes.13.link", "maxLength": 300 }, { "path": "classes.13.cta.link", "maxLength": 300 }, { "path": "classes.14.link", "maxLength": 300 }, { "path": "classes.14.cta.link", "maxLength": 300 }, { "path": "classes.15.link", "maxLength": 300 }, { "path": "classes.15.cta.link", "maxLength": 300 }, { "path": "classes.16.link", "maxLength": 300 }, { "path": "classes.16.cta.link", "maxLength": 300 }, { "path": "classes.17.link", "maxLength": 300 }, { "path": "classes.17.cta.link", "maxLength": 300 }, { "path": "emptyCta.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
