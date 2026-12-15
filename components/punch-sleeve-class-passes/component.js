/*! punch-sleeve-class-passes · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var PunchSleeveClassPasses = (() => {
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

  // components/punch-sleeve-class-passes/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/punch-sleeve-class-passes/src/runtime/scope.js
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

  // components/punch-sleeve-class-passes/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/punch-sleeve-class-passes/src/runtime/media.js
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

  // components/punch-sleeve-class-passes/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/punch-sleeve-class-passes/src/runtime/form.js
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

  // components/punch-sleeve-class-passes/src/runtime/element.js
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

  // components/punch-sleeve-class-passes/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/punch-sleeve-class-passes/src/effect.js
  var GROUPS = 3;
  var MAX_PASSES = 15;
  var SPANS = [["head", 0, 0.58], ["passes", 0.58, 2.45], ["foot", 2.45, 2.67]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = {
    coupon: ["head", 0.5],
    "passes-in": ["passes", 0.02],
    "card-hover": ["passes", 0.32],
    featured: ["passes", 0.34],
    "empty-group": ["passes", 0.9]
  };
  var IN_STEP = 70;
  var HEAD_MS = 480;
  var IN_PX = 14;
  var LITE_MS = 400;
  var LITE_PX = 12;
  var SW_MS = 180;
  var GN_MS = 420;
  var GT_AT = 80;
  var SEAM_MS = 560;
  var DEAL_AT = 40;
  var DEAL_MS = 420;
  var DEAL_GAP = 85;
  var DEAL_MAX = 900;
  var FIRST_MS = 200;
  var FIRST_AT = 120;
  var CLICK_MS = 140;
  var CLICK_AT = 40;
  var PUNCH_AT = 120;
  var RIM_MS = 110;
  var CHAD_MS = 260;
  var HOLE_STEP = 45;
  var PUNCH_MAX = 600;
  var LINE_MS = 420;
  var SWING_MS = 520;
  var RISE_N = 420;
  var RISE_PX = 16;
  var POP_MS = 280;
  var CARD_GAP = 70;
  var CUT_MS = 700;
  var BLADE_MS = 140;
  var LABEL_MS = 160;
  var JIG_MS = 180;
  var JIG_STEP = 22;
  var JIG_MAX = 300;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var SHOW_AT = { head: 0.2, promo: 0.3, group: 0.15, card: 0.15, foot: 0.2 };
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var DEAL_EASE = "cubic-bezier(.2,.75,.2,1)";
  var CUT_EASE = "cubic-bezier(.45,0,.55,1)";
  var LINE_EASE = "cubic-bezier(.5,0,.3,1)";
  var ROT = [-3, 2, -1.5, 3];
  var DEF = {
    paper: "#f3efe9",
    ink: "#1f1a1c",
    muted: "#5f5458",
    line: "#ddd4ca",
    line2: "#a99c91",
    sleeve: "#fcfaf6",
    accent: "#9e2a2f",
    onAccent: "#fff8f1",
    pass1: "#d6e3ea",
    pass2: "#5c1a20",
    pass3: "#dfe0c8",
    onPass1: "#1f1a1c",
    onPass2: "#fbefe6",
    onPass3: "#1f1a1c",
    base: "#f6f3ee",
    text: "#1d1a1b",
    subtle: "#5d5659",
    rule: "#ddd6cd",
    highlight: "#9e2a2f",
    surface: "#fdfbf8"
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
  var themePasses = (acc, pg, tx) => [mixRgb(hueTurn(acc, -150), pg, 0.6), mixRgb(acc, tx, 0.55), mixRgb(hueTurn(acc, 60), pg, 0.6)];
  var seedPasses = (seed, pg, tx) => {
    const out = [seed, mixRgb(hueTurn(seed, 150), tx, 0.55), mixRgb(hueTurn(seed, -150), pg, 0.82)];
    if (dist(out[2], out[0]) < 24) out[2] = mixRgb(out[0], away(out[0]), 0.55);
    if (dist(out[1], out[0]) < 24) out[1] = mixRgb(out[0], tx, 0.4);
    return out;
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, sl, ln, l2, acc, oa0, ps, ops;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const light = luminance(pg) > 0.4;
      sl = light ? mixRgb(WHITE, pg, 0.55) : mixRgb(tx, pg, 0.08);
      ln = mixRgb(tx, pg, 0.14);
      l2 = mixRgb(tx, pg, 0.36);
      mu = mixRgb(tx, pg, 0.6);
      acc = get("highlight");
      oa0 = best(acc, [tx, pg]);
      ps = themePasses(acc, pg, tx);
      ops = ps.map((p) => best(p, [tx, pg]));
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      const dark = luminance(pg) < 0.18;
      sl = dark ? mixRgb(tx, pg, 0.08) : get("sleeve");
      mu = get("muted");
      ln = get("line");
      l2 = get("line2");
      acc = get("accent");
      oa0 = get("onAccent");
      ps = [1, 2, 3].map((n) => get(`pass${n}`));
      ops = [1, 2, 3].map((n) => get(`onPass${n}`));
      const close = ps.some((p, i) => ps.some((q, j) => j > i && dist(p, q) < 12));
      if (close) {
        let seed = ps[0];
        if (contrast(seed, pg) < 1.25) seed = room(seed, pg, 1.6);
        ps = seedPasses(seed, pg, tx);
        ops = ps.map((p) => best(p, [tx, pg]));
      }
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.14);
      if (contrast(l2, pg) < 1.3) l2 = mixRgb(tx, pg, 0.36);
      if (dark) {
        ln = mixRgb(tx, pg, 0.14);
        l2 = mixRgb(tx, pg, 0.36);
      }
    }
    if (contrast(acc, sl) < 1.6) acc = room(acc, sl, 3);
    sl = room(sl, tx, 7);
    mu = liftAll(mu, [pg, sl], 4.5);
    const out = { pg, tx, mu, sl, ln, l2 };
    ps.forEach((p0, i) => {
      let p = p0;
      const f = contrast(ops[i], p) >= 7 ? ops[i] : best(p, [ops[i], tx, pg]);
      if (contrast(f, p) < 7) p = room(p, f, 7);
      out[`p${i + 1}`] = p;
      out[`f${i + 1}`] = f;
    });
    const oa = best(acc, [oa0, tx, pg]);
    const ac = contrast(oa, acc) >= 4.5 ? acc : room(acc, oa, 4.5);
    const bf = lift(best(tx, [pg, sl]), tx, 4.5);
    const ib = mixRgb(ac, tx, 0.18);
    const ibf = lift(best(ib, [bf, pg, sl]), ib, 4.5);
    const pb = lift(pg, tx, 7);
    const fb = mixRgb(out.p2, pb, 0.1);
    const fbf = lift(tx, fb, 4.5);
    const hb = mixRgb(tx, ac, 0.12);
    const hf = lift(best(hb, [oa, tx, pg]), hb, 4.5);
    Object.assign(out, { ac, oa, bf, ib, ibf, pb, fb, fbf, hb, hf });
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Avenir Next", "Helvetica Neue", "Segoe UI", Arial, sans-serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var PASS_CSS = [1, 2, 3].map((n) => `.c${n}{--pc:var(--k-p${n});--pf:var(--k-f${n})}`).join("");
  var NOTCH = "radial-gradient(circle 8px at 0 50%,#0000 calc(100% - .5px),#000 100%),radial-gradient(circle 8px at 100% 50%,#0000 calc(100% - .5px),#000 100%)";
  var THUMB = "radial-gradient(closest-side,#000 calc(100% - .5px),#0000 100%),linear-gradient(#000 0 0)";
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(64px,8cqi,120px) * var(--k-d)) clamp(16px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1180px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--sleeve);border-right-color:var(--accent);border-bottom-color:var(--on-accent)}
.hd{max-inline-size:720px;border:0 solid var(--subtle);border-left-color:var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.eb{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;color:var(--k-tx)}
.ebt{display:block;min-inline-size:0;text-transform:uppercase;overflow-wrap:anywhere}
.ico{flex:none;inline-size:14px;block-size:9px;border:1px solid var(--k-tx);
  background:radial-gradient(circle 1px at 4px 2.5px,var(--k-pg) 1px,#0000 1.4px),radial-gradient(circle 1px at 8px 2.5px,var(--k-pg) 1px,#0000 1.4px),linear-gradient(var(--k-p2) 0 4px,var(--k-sl) 4px)}
.heading{margin:0;font:500 clamp(36px,4cqi,60px)/1.04 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:16px 0 0;max-inline-size:600px;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .heading{font-size:32px;line-height:1.08}
.narrow .intro{font-size:15.5px}

.fold{display:grid;grid-template-rows:1fr}
.fold>.fin{min-block-size:0;min-inline-size:0;overflow:hidden;clip-path:inset(-60px -60px -60px -60px)}
.fold.free>.fin{overflow:visible;clip-path:none}
.fold.shut{grid-template-rows:0fr}
.fold.shut>.fin{overflow:hidden;clip-path:inset(0 0 100% 0)}

.pfold{margin-top:32px}
.head{border:0 solid var(--pass1);border-left-color:var(--pass2);border-right-color:var(--pass3);border-bottom-color:var(--on-pass1)}
.promo{position:relative;max-inline-size:760px}
.pbody{position:relative;min-block-size:72px;background:var(--k-sl);border-radius:var(--k-r10);
  -webkit-mask-image:${NOTCH};-webkit-mask-composite:source-in;mask-image:${NOTCH};mask-composite:intersect}
.frame{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible;pointer-events:none}
.frame rect{x:.75px;y:.75px;width:calc(100% - 1.5px);height:calc(100% - 1.5px);rx:var(--k-r10);ry:var(--k-r10);fill:none}
.frame .fr{stroke:var(--k-tx);stroke-width:1.5px;stroke-dasharray:7 5}
.frame .mr{stroke:#fff;stroke-width:6px;stroke-dasharray:100 100;stroke-dashoffset:0}
.uncut .frame .mr{stroke-dashoffset:100}
.prow{position:relative;display:flex;align-items:center;gap:10px 18px;min-block-size:72px;padding:14px 22px}
.plab{flex:none;display:inline-flex;align-items:center;min-block-size:26px;padding:3px 10px;border-radius:3px;background:var(--k-ac);color:var(--k-oa);
  font:500 11px/1.2 ${MONO};letter-spacing:.1em;text-transform:uppercase;overflow-wrap:anywhere;max-inline-size:100%}
.ptxt{flex:1 1 200px;min-inline-size:0;margin:0;font:500 16px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.pcode{flex:none;margin-left:auto;display:inline-flex;align-items:center;min-block-size:34px;padding:4px 12px;background:var(--k-pg);border:1px solid var(--k-l2);border-radius:4px;
  font:500 15px/1.2 ${MONO};letter-spacing:.12em;color:var(--k-tx);overflow-wrap:anywhere;max-inline-size:100%;user-select:all}
.scis{position:absolute;top:-6px;left:10px;inline-size:16px;block-size:12px;overflow:visible;color:var(--k-tx);pointer-events:none}
.cut .scis{left:auto;right:10px}
.scis g{transform-box:view-box;transform-origin:9.76px 6px}
.scis circle,.scis path{fill:none;stroke:currentColor;stroke-width:1.5px;stroke-linecap:round}
.scis circle{fill:var(--k-pg)}
.narrow .prow{flex-direction:column;align-items:flex-start;gap:10px;padding:16px 22px}
.narrow .ptxt{flex:none;font-size:15px}
.narrow .pcode{margin-left:0}

.passes{margin-top:calc(56px * var(--k-d));border:0 solid var(--on-pass2);border-left-color:var(--on-pass3);border-right-color:var(--base);border-bottom-color:var(--text)}
.gfold+.gfold>.fin>.grp{padding-top:calc(72px * var(--k-d))}
.gfold.first>.fin>.grp{padding-top:0}
.grp{position:relative}
.gh{display:flex;flex-wrap:wrap;align-items:last baseline;justify-content:space-between;gap:8px 32px;margin-bottom:14px}
.gn{display:flex;align-items:center;gap:12px;margin:0;min-inline-size:0;font:500 32px/1.15 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx)}
.gnt{min-inline-size:0;overflow-wrap:anywhere}
.gsw{flex:none;inline-size:10px;block-size:10px;border-radius:2px;border:1px solid var(--k-tx);background:var(--pc)}
.gt{flex:0 1 440px;margin:0 0 0 auto;font:400 15.5px/1.45 ${BODY};color:var(--k-mu);text-align:right;overflow-wrap:anywhere}
.seam{display:block;block-size:1.5px;background:repeating-linear-gradient(90deg,var(--k-l2) 0 6px,#0000 6px 10px)}
.gh:empty{display:none}
@container (max-width:899px){.gh{display:block}.gt{margin:6px 0 0;text-align:left}}
.narrow .gn{font-size:26px}
.narrow .gt{font-size:14.5px}
${PASS_CSS}

.cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:34px 22px;align-items:stretch;margin:34px 0 0;padding:0;list-style:none}
@container (max-width:1099px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
.narrow .cards{grid-template-columns:minmax(0,1fr);gap:28px}
.cell{position:relative;display:flex;min-inline-size:0}
.card{position:relative;flex:1 1 auto;display:flex;flex-direction:column;min-inline-size:0;transition:transform 120ms}

.face{position:relative;z-index:0;min-block-size:236px;padding:20px 20px 46px;background:var(--pc);color:var(--pf);border:1px solid var(--k-tx);border-radius:var(--k-r14);
  transform-origin:0 100%;transition:transform 200ms cubic-bezier(.3,.8,.3,1)}
.hov .face{transform:translateY(-14px) rotate(-.8deg);transition-duration:260ms}
.lrow{display:flex;align-items:center;gap:8px;min-block-size:16px;max-inline-size:calc(100% - 64px)}
.lan{flex:none;display:block;inline-size:12px;block-size:7px;border-radius:4px;background:var(--k-pg);box-shadow:inset 0 0 0 1px var(--k-l2)}
.gk{min-inline-size:0;padding:2px 5px;border:1px solid var(--pf);border-radius:2px;color:var(--pf);font:500 9.5px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;overflow-wrap:anywhere}
.nm{margin:10px 0 0;font:500 22px/1.2 ${DISPLAY};letter-spacing:-.005em;color:var(--pf);overflow-wrap:anywhere}
.pr{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 6px;margin:10px 0 0;color:var(--pf)}
.price{font:500 44px/1 ${DISPLAY};letter-spacing:-.02em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;min-inline-size:0}
.unit{font:500 13px/1.3 ${MONO};overflow-wrap:anywhere;min-inline-size:0}
.ct{margin:12px 0 0;font:600 15px/1.35 ${BODY};color:var(--pf);overflow-wrap:anywhere}
.vd{margin:4px 0 0;font:500 12px/1.35 ${MONO};letter-spacing:.06em;text-transform:uppercase;color:var(--pf);overflow-wrap:anywhere}
.holes{display:grid;grid-template-columns:repeat(10,10px);gap:6px;margin-top:14px}
.hole{position:relative;display:block;inline-size:10px;block-size:10px;border-radius:50%;background:var(--k-pg);box-shadow:inset 0 0 0 1px var(--k-l2)}
.chad{position:absolute;inset:1px;border-radius:50%;background:var(--pc)}
.slots{position:relative;display:flex;gap:4px;overflow:hidden;margin-top:12px;padding:2px 0}
.slot{flex:none;inline-size:10px;block-size:4px;border-radius:2px;background:var(--k-pg);box-shadow:inset 0 0 0 1px var(--k-l2)}
.cover{position:absolute;inset:0;background:var(--pc)}
.lchad{position:absolute;top:2px;inline-size:8px;block-size:4px;border-radius:2px;background:var(--pc)}
.mag{position:absolute;left:0;right:0;bottom:10px;block-size:8px;background:var(--pf)}

.tag{position:absolute;top:-10px;right:16px;z-index:2;display:inline-flex;align-items:center;gap:6px;min-block-size:26px;max-inline-size:calc(100% - 48px);padding:3px 10px 3px 7px;
  background:var(--k-pg);color:var(--k-tx);border:1px solid var(--k-tx);border-radius:3px;font:500 11px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;
  transform:rotate(4deg);transform-origin:9px 50%}
.tag::before{content:"";position:absolute;left:8px;bottom:calc(100% - 13px);inline-size:1px;block-size:16px;background:var(--k-tx);transform:rotate(-24deg);transform-origin:50% 100%}
.th{position:relative;flex:none;inline-size:4px;block-size:4px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--k-l2);background:var(--k-pg)}
.tgt{min-inline-size:0;overflow-wrap:anywhere}

.sleeve{position:relative;z-index:1;flex:1 1 auto;display:flex;flex-direction:column;min-block-size:148px;margin-top:-26px;padding:22px 20px 20px;
  background:var(--k-sl);color:var(--k-tx);border:1px solid var(--k-tx);border-radius:4px 4px var(--k-r14) var(--k-r14);
  mask-image:${THUMB};mask-size:36px 28px,100% 100%;mask-position:50% -14px,0 0;mask-repeat:no-repeat;mask-composite:exclude;
  transition:mask-size 200ms cubic-bezier(.3,.8,.3,1),mask-position 200ms cubic-bezier(.3,.8,.3,1)}
.hov .sleeve{mask-size:41.4px 32.2px,100% 100%;mask-position:50% -16.1px,0 0;transition-duration:260ms}
.sleeve.empty{min-block-size:40px;padding:0}
.each{margin:0;font:500 13px/1.35 ${MONO};letter-spacing:.04em;text-transform:uppercase;font-variant-numeric:tabular-nums;color:var(--k-tx);overflow-wrap:anywhere}
.terms{margin:6px 0 0;font:400 13.5px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.terms:first-child{margin-top:0}
.bw{margin-top:auto;padding-top:16px}
.bw:first-child{padding-top:0}
.buy{display:flex;align-items:center;justify-content:center;gap:8px;inline-size:100%;min-block-size:44px;padding:8px 14px;border-radius:var(--k-r22);
  background:var(--k-tx);color:var(--k-bf);font:600 15px/1.25 ${BODY};text-align:center;text-decoration:none;cursor:pointer;
  transition:background-color 120ms,color 120ms,transform 90ms}
.buy svg,.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform 220ms cubic-bezier(.3,.8,.3,1)}
.bt{min-inline-size:0;overflow-wrap:anywhere}
.hov .buy{background:var(--k-ib);color:var(--k-ibf)}
.hov .buy svg{transform:translateX(4px)}
.ft .sleeve{background:var(--k-ac);color:var(--k-oa)}
.ft .each,.ft .terms{color:var(--k-oa)}
.ft .buy{background:var(--k-pb);color:var(--k-tx)}
.ft.hov .buy{background:var(--k-fb);color:var(--k-fbf)}
.narrow .face{padding:18px 18px 44px}
.narrow .nm{font-size:20px}
.narrow .price{font-size:40px}
.narrow .holes{grid-template-columns:repeat(10,9px);gap:5px}
.narrow .hole{inline-size:9px;block-size:9px}
.narrow .buy{min-block-size:48px}

.pocket{flex:1 1 auto;min-block-size:120px;background:var(--k-sl);border:1px solid var(--k-tx);border-radius:4px 4px var(--k-r14) var(--k-r14);
  mask-image:${THUMB};mask-size:36px 28px,100% 100%;mask-position:50% -14px,0 0;mask-repeat:no-repeat;mask-composite:exclude}

.foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px 32px;margin-top:calc(64px * var(--k-d));padding-top:28px;border-top:1px solid var(--k-ln);
  outline:0 solid var(--rule);caret-color:var(--surface)}
.foot.bare{border-top:0;padding-top:0}
.foot.nonote{justify-content:flex-end}
.fnote{flex:1 1 320px;max-inline-size:620px;margin:0;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:48px;max-inline-size:100%;padding:10px 24px;border-radius:var(--k-r24);
  background:var(--k-ac);color:var(--k-oa);font:600 15px/1.3 ${BODY};text-align:center;text-decoration:none;cursor:pointer;transition:background-color 120ms,color 120ms,transform 90ms}
.cta:hover{background:var(--k-hb);color:var(--k-hf)}
.cta:hover svg{transform:translateX(4px)}
.narrow .foot{display:block}
.narrow .cta{display:flex;inline-size:100%;margin-top:18px}
.buy:active,.cta:active{transform:scale(.97)}
.nohv .card:active{transform:scale(.98)}
.nohv .card:active .face{transform:translateY(-6px)}

.still .hov .face{transform:none}
.still .hov .sleeve{mask-size:36px 28px,100% 100%;mask-position:50% -14px,0 0;box-shadow:inset 0 1px 0 var(--k-tx)}
.still .buy svg,.still .cta svg{transform:none!important}
.still .face,.still .sleeve{transition:none}

.hd.pend .ein{opacity:0}
.promo.pend{opacity:0}
.grp.pend .gh>*{opacity:0}
.grp.pend .seam{clip-path:inset(0 100% 0 0)}
.grp.pend.rise .card,.cell.pend .card{opacity:0}
.foot.pend{opacity:0}
.pendl{opacity:0}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var SCISSORS = '<g class="b1"><circle cx="3" cy="3" r="2.2"/><path d="M4.9 3.8 15.5 8.6"/></g><g class="b2"><circle cx="3" cy="9" r="2.2"/><path d="M4.9 8.2 15.5 3.4"/></g>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var trim = (value) => String(value ?? "").trim();
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  function holePlan(count) {
    if (!filled(count)) return { kind: "none", n: 0 };
    const m = /\d+/.exec(String(count));
    const n = m ? Number(m[0]) : null;
    return n !== null && n >= 1 && n <= 20 ? { kind: "holes", n } : { kind: "line", n: 0 };
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const fx = !still && !lite;
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 14, 0, 24);
    const holesOn = motion.holes !== false, dealOn = motion.deal !== false;
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `ps${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const gdefs = Array.from({ length: GROUPS }, (_, n) => ({ n, name: trim(config.groups?.[n]?.name), text: trim(config.groups?.[n]?.text) }));
    const groupOf = (value) => {
      const s = trim(value);
      if (/^[1-3]$/.test(s)) return Number(s) - 1;
      const hit = gdefs.find((g) => g.name && g.name.toLowerCase() === s.toLowerCase());
      return s && hit ? hit.n : null;
    };
    const list = (Array.isArray(config.passes) ? config.passes : []).slice(0, MAX_PASSES);
    let prevG = 0;
    const recs = list.map((p0, k) => {
      const p = p0 || {};
      const g0 = groupOf(p.group), g = g0 === null ? prevG : g0;
      prevG = g;
      return { k, p, base: `passes.${k}`, g, plan: holePlan(p.count), chads: [] };
    });
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["nohv", !hoverable]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    for (const cap of [10, 14, 22, 24]) chapter.style.setProperty(`--k-r${cap}`, `${Math.min(radius, cap)}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const links = [];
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
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const hd = make("div", "hd");
    const headIn = [];
    if (filled(config.eyebrow)) {
      const eb = make("p", "eb");
      const ico = hidden(make("i", "ico ein"));
      const ebt = ctx.text("span", "ebt ein", "eyebrow");
      eb.append(ico, ebt);
      hd.append(eb);
      headIn.push(ico, ebt);
    }
    const heading = ctx.text("h2", "heading ein", "heading");
    heading.id = `${id}-h`;
    hd.append(heading);
    headIn.push(heading);
    if (filled(config.intro)) {
      const intro = ctx.text("p", "intro ein", "intro");
      hd.append(intro);
      headIn.push(intro);
    }
    head.append(hd);
    const promoOn = ["label", "text", "code"].some((key) => filled(config.promo?.[key]));
    const pfold = foldOf("pfold");
    const promo = make("div", "promo");
    const pbody = make("div", "pbody");
    pbody.insertAdjacentHTML("beforeend", `<svg class="frame" aria-hidden="true" focusable="false"><defs><mask id="${id}-m" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="-8" y="-8" width="3000" height="1200"><rect class="mr" pathLength="100"/></mask></defs><rect class="fr" mask="url(#${id}-m)"/></svg>`);
    const prow = make("div", "prow");
    let plab = null;
    if (filled(config.promo?.label)) {
      plab = ctx.text("span", "plab", "promo.label");
      prow.append(plab);
    }
    if (filled(config.promo?.text)) prow.append(ctx.text("p", "ptxt", "promo.text"));
    if (filled(config.promo?.code)) prow.append(ctx.text("span", "pcode", "promo.code"));
    pbody.append(prow);
    const scis = make("div", "");
    scis.innerHTML = `<svg class="scis" viewBox="0 0 16 12" aria-hidden="true" focusable="false">${SCISSORS}</svg>`;
    const scisSvg = scis.firstElementChild;
    promo.append(pbody, scisSvg);
    pfold.fin.append(promo);
    head.append(pfold.f);
    const mr = pbody.querySelector(".mr");
    const blades = [...scisSvg.querySelectorAll("g")];
    const passesEl = make("div", "passes");
    passesEl.dataset.actBlock = "passes";
    function pocketLi() {
      const li = make("li", "cell pk");
      li.append(hidden(make("div", "pocket")));
      return li;
    }
    function buildCard(r) {
      const n = r.g + 1, b = r.base, p = r.p;
      const li = make("li", "cell");
      const art = make("article", `card c${n}`);
      li.append(art);
      const face = make("div", "face");
      const lr = make("div", "lrow");
      lr.append(hidden(make("i", "lan")));
      if (filled(p.group)) lr.append(hidden(ctx.text("span", "gk", `${b}.group`)));
      face.append(lr);
      const nm = ctx.text("h4", "nm", `${b}.name`);
      nm.id = `${id}-n${r.k}`;
      art.setAttribute("aria-labelledby", nm.id);
      face.append(nm);
      if (filled(p.price) || filled(p.unit)) {
        const pr = make("p", "pr");
        if (filled(p.price)) pr.append(ctx.text("span", "price", `${b}.price`));
        if (filled(p.unit)) pr.append(ctx.text("span", "unit", `${b}.unit`));
        face.append(pr);
      }
      if (filled(p.count)) face.append(ctx.text("p", "ct", `${b}.count`));
      if (filled(p.valid)) face.append(ctx.text("p", "vd", `${b}.valid`));
      if (filled(p.badge)) {
        const tag = make("span", "tag");
        tag.append(hidden(make("i", "th")), ctx.text("span", "tgt", `${b}.badge`));
        face.append(tag);
        art.classList.add("ft");
        r.tag = tag;
      }
      r.holes = [];
      r.slots = [];
      if (holesOn && r.plan.kind === "holes") {
        const hz = hidden(make("div", "holes"));
        for (let i = 0; i < r.plan.n; i++) {
          const h = make("i", "hole");
          hz.append(h);
          r.holes.push(h);
        }
        face.append(hz);
        r.hz = hz;
      } else if (holesOn && r.plan.kind === "line") {
        const hz = hidden(make("div", "slots"));
        for (let i = 0; i < 28; i++) {
          const s = make("i", "slot");
          hz.append(s);
          r.slots.push(s);
        }
        face.append(hz);
        r.hz = hz;
      }
      face.append(hidden(make("i", "mag")));
      const sleeve = make("div", "sleeve");
      if (filled(p.each)) sleeve.append(ctx.text("p", "each", `${b}.each`));
      if (filled(p.terms)) sleeve.append(ctx.text("p", "terms", `${b}.terms`));
      if (filled(p.cta?.text)) {
        const bw = make("div", "bw");
        const a = addLink(make("a", "buy"), `${b}.cta.link`);
        a.append(ctx.text("span", "bt", `${b}.cta.text`), make("span", "sr-only", `: ${trim(p.name)}`));
        a.insertAdjacentHTML("beforeend", ARROW);
        bw.append(a);
        sleeve.append(bw);
      }
      if (!sleeve.childElementCount) sleeve.classList.add("empty");
      art.append(face, sleeve);
      Object.assign(r, { li, art, face, sleeve });
      return li;
    }
    function addChads(r) {
      if (!r.hz || r.chads.length || r.cover) return;
      if (r.plan.kind === "holes") for (const h of r.holes) {
        const c = hidden(make("i", "chad"));
        h.append(c);
        r.chads.push(c);
      }
      else {
        r.cover = hidden(make("i", "cover"));
        r.hz.append(r.cover);
      }
    }
    function dropChads(r) {
      for (const c of r.chads) c.remove();
      r.chads = [];
      r.cover?.remove();
      r.cover = null;
      for (const c of r.hz?.querySelectorAll(".lchad") || []) c.remove();
    }
    const groups = gdefs.map((def) => {
      const n = def.n;
      const { f, fin } = foldOf(`gfold gf${n + 1}`);
      const sec = make("section", `grp g${n + 1} c${n + 1}`);
      const g = { n, def, fold: f, el: sec, recs: recs.filter((r) => r.g === n), open: true, key: `g${n}` };
      const gh = make("div", "gh");
      if (def.name) {
        const gn = make("h3", "gn");
        gn.id = `${id}-g${n}`;
        g.sw = hidden(make("i", "gsw"));
        gn.append(g.sw, ctx.text("span", "gnt", `groups.${n}.name`));
        gh.append(gn);
        sec.setAttribute("aria-labelledby", gn.id);
        g.gn = gn;
      }
      if (def.text) {
        g.gt = ctx.text("p", "gt", `groups.${n}.text`);
        gh.append(g.gt);
      }
      if (gh.childElementCount) sec.append(gh);
      g.seam = hidden(make("i", "seam"));
      sec.append(g.seam);
      const ul = make("ul", "cards");
      for (const r of g.recs) ul.append(buildCard(r));
      if (!g.recs.length) ul.append(pocketLi());
      sec.append(ul);
      fin.append(sec);
      passesEl.append(f);
      return g;
    });
    const ghost = (() => {
      const { f, fin } = foldOf("gfold ghost");
      const sec = hidden(make("div", "grp c3"));
      const src = gdefs[2], gh = make("div", "gh");
      if (src.name) {
        const gn = make("p", "gn");
        const t = make("span", "gnt", src.name);
        t.dataset.fieldCopy = "groups.2.name";
        gn.append(make("i", "gsw"), t);
        gh.append(gn);
      }
      if (src.text) {
        const t = make("p", "gt", src.text);
        t.dataset.fieldCopy = "groups.2.text";
        gh.append(t);
      }
      if (gh.childElementCount) sec.append(gh);
      sec.append(make("i", "seam"));
      const ul = make("ul", "cards");
      ul.append(pocketLi());
      sec.append(ul);
      fin.append(sec);
      passesEl.append(f);
      return { fold: f, el: sec };
    })();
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
    wrap.append(head, passesEl, foot);
    function fold(el, open) {
      el.classList.toggle("shut", !open);
      el.classList.toggle("free", open);
      if (!open) {
        el.setAttribute("aria-hidden", "true");
        el.inert = true;
      } else {
        el.removeAttribute("aria-hidden");
        el.inert = false;
      }
    }
    function syncLinks() {
      for (const { a, href } of links) {
        if (href && !a.closest(".fold.shut")) a.setAttribute("href", href);
        else a.removeAttribute("href");
      }
    }
    let previewOpen = null;
    function baseFolds() {
      fold(pfold.f, promoOn);
      let first = true;
      for (const g of groups) {
        g.open = g.recs.length > 0 || still;
        fold(g.fold, g.open);
        g.fold.classList.toggle("first", g.open && first);
        if (g.open) first = false;
      }
      fold(ghost.fold, false);
      previewOpen = null;
      syncLinks();
    }
    const running = /* @__PURE__ */ new Set(), jobs = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0 || jobs.size > 0;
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
    const onDone = (anim, fn) => {
      if (!anim) {
        fn();
        return;
      }
      const once = (e) => {
        anim.removeEventListener("finish", once);
        anim.removeEventListener("cancel", once);
        fn(e);
      };
      anim.addEventListener("finish", once);
      anim.addEventListener("cancel", once);
    };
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
    const rise = (el, delay, ms = HEAD_MS, px = IN_PX) => animate(el, [
      { opacity: 0, transform: `translateY(${px}px)` },
      { opacity: 1, offset: 0.4 },
      { opacity: 1, transform: "none" }
    ], ms, delay, EASE);
    const liteIn = (el, delay = 0) => animate(el, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, delay, EASE);
    function quick(fn) {
      chapter.classList.add("now");
      fn();
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 50);
    }
    function punch(r, at) {
      if (r.tag) animate(r.tag, [
        { transform: "rotate(18deg)", easing: "cubic-bezier(.3,.6,.5,1)" },
        { transform: "rotate(-2deg)", offset: 0.55, easing: "cubic-bezier(.4,0,.4,1)" },
        { transform: "rotate(4deg)" }
      ], SWING_MS, at, "linear", "backwards", "swing");
      if (r.plan.kind === "holes" && r.chads.length) {
        const n = r.holes.length, step = Math.min(HOLE_STEP, PUNCH_MAX / n);
        r.holes.forEach((h, i) => {
          const t = at + i * step;
          animate(h, [{ transform: "scale(1.5)", boxShadow: `inset 0 0 0 1px ${plan.tx}` }, { transform: "none", boxShadow: `inset 0 0 0 1px ${plan.l2}` }], RIM_MS, t, "ease-out", "none");
          const c = r.chads[i];
          if (!c) return;
          const a = animate(c, [{ transform: "none", opacity: 1 }, { opacity: 1, offset: 0.6 }, { transform: "translate(2px,14px) rotate(40deg)", opacity: 0 }], CHAD_MS, t, "ease-in", "forwards", "chad");
          onDone(a, () => c.remove());
        });
        soon(() => {
          r.chads = [];
        }, at + (n - 1) * step + CHAD_MS + 20);
      } else if (r.plan.kind === "line" && r.cover) {
        const cover = r.cover;
        const a = animate(cover, [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 0 100%)" }], LINE_MS, at, LINE_EASE, "forwards", "cut");
        onDone(a, () => {
          cover.remove();
          if (r.cover === cover) r.cover = null;
        });
        for (const x of [0.22, 0.5, 0.78]) {
          const c = hidden(make("i", "lchad"));
          c.style.left = `${x * 100}%`;
          c.style.opacity = "0";
          r.hz.append(c);
          const t = at + LINE_MS * (x * 0.85);
          const ca = animate(c, [{ transform: "none", opacity: 1 }, { opacity: 1, offset: 0.6 }, { transform: "translate(2px,14px) rotate(40deg)", opacity: 0 }], CHAD_MS, t, "ease-in", "both", "chad");
          onDone(ca, () => c.remove());
        }
      }
    }
    const click = (r, at) => animate(r.sleeve, [{ transform: "translateY(3px)" }, { transform: "none" }], CLICK_MS, at + CLICK_AT, "cubic-bezier(.3,1.4,.5,1)", "none");
    function stackOf(g) {
      const cells = g.recs.map((r) => r.li.getBoundingClientRect());
      const f = cells[0];
      return g.recs.map((r, i) => `translate(${(f.left - cells[i].left + i * 1.5).toFixed(1)}px,${(f.top - cells[i].top - i * 1.5).toFixed(1)}px) rotate(${ROT[i % 4]}deg)`);
    }
    function stack(g) {
      const t = stackOf(g), last = g.recs.length - 1;
      g.recs.forEach((r, i) => {
        r.art.style.transform = t[i];
        r.art.style.opacity = i === last ? "" : "0.5";
      });
    }
    const unstack = (g) => {
      for (const r of g.recs) {
        r.art.style.transform = "";
        r.art.style.opacity = "";
      }
    };
    function deal(g, at) {
      const t = stackOf(g), N = g.recs.length;
      unstack(g);
      const step = N > 2 ? Math.min(DEAL_GAP, (DEAL_MAX - DEAL_MS) / (N - 2)) : DEAL_GAP;
      for (let i = N - 1; i >= 1; i--) {
        const r = g.recs[i], start = at + (N - 1 - i) * step, top = i === N - 1;
        animate(r.art, [{ transform: t[i], opacity: top ? 1 : 0.5 }, { opacity: 1, offset: 0.4 }, { transform: "none", opacity: 1 }], DEAL_MS, start, DEAL_EASE, "backwards", "deal");
        click(r, start + DEAL_MS - 60);
        punch(r, start + DEAL_MS + PUNCH_AT);
      }
      const r0 = g.recs[0], s0 = N > 1 ? at + (N - 2) * step + FIRST_AT : at;
      animate(r0.art, [{ transform: t[0], opacity: N > 1 ? 0.5 : 1 }, { transform: "none", opacity: 1 }], FIRST_MS, s0, EASE, "backwards", "deal");
      click(r0, s0 + FIRST_MS - 60);
      punch(r0, s0 + FIRST_MS + PUNCH_AT);
    }
    function riseCard(r, at, pop) {
      animate(r.art, [{ opacity: 0, transform: `translateY(${RISE_PX}px)` }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: "none" }], RISE_N, at, EASE);
      let t = at + RISE_N;
      if (pop) {
        animate(r.face, [{ transform: "none" }, { transform: "translateY(-8px)", offset: 0.45 }, { transform: "none" }], POP_MS, t, "cubic-bezier(.3,1.5,.5,1)", "none");
        t += POP_MS;
      }
      punch(r, t + (pop ? 40 : PUNCH_AT));
    }
    function playHeader(g, at = 0) {
      if (g.sw) animate(g.sw, [{ transform: "scale(.4)" }, { transform: "none" }], SW_MS, at, EASE);
      if (g.gn) rise(g.gn, at, GN_MS, 10);
      if (g.gt) rise(g.gt, at + GT_AT, GN_MS, 10);
      const w = g.seam.getBoundingClientRect().width || 600;
      animate(g.seam, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], SEAM_MS, at, `steps(${Math.max(8, Math.round(w / 10))}, end)`);
      return at + SEAM_MS;
    }
    function cut(at) {
      const w = pbody.getBoundingClientRect().width;
      promo.classList.remove("uncut");
      animate(mr, [{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], CUT_MS, at, CUT_EASE, "backwards", "draw");
      const go = animate(scisSvg, [{ transform: "none" }, { transform: `translateX(${Math.max(0, w - 36).toFixed(1)}px)` }], CUT_MS, at, CUT_EASE, "none", "scissors");
      blades.forEach((b, i) => {
        const s = i ? 1 : -1;
        animate(b, [{ transform: "none" }, { transform: `rotate(${14 * s}deg)` }, { transform: "none" }, { transform: `rotate(${14 * s}deg)` }, { transform: "none" }], BLADE_MS * 4, at + 40, "ease-in-out", "none");
      });
      onDone(go, () => promo.classList.add("cut"));
      if (plab) animate(plab, [{ transform: "scale(.9)" }, { transform: "none" }], LABEL_MS, at + CUT_MS, EASE, "none");
    }
    const promoFinal = () => {
      promo.classList.remove("uncut");
      promo.classList.add("cut");
    };
    function hover(r, on) {
      if (!r.art || r.art.classList.contains("hov") === on) return;
      r.art.classList.toggle("hov", on);
      if (!on || !fx) return;
      if (r.holes.length && !r.chads.length) {
        const step = Math.min(JIG_STEP, JIG_MAX / r.holes.length);
        r.holes.forEach((h, i) => animate(h, [{ transform: "none" }, { transform: "scale(1.18)" }, { transform: "none" }], JIG_MS, i * step, "ease-in-out", "none"));
      } else if (r.slots.length && !r.cover) {
        const step = Math.min(JIG_STEP / 2, JIG_MAX / r.slots.length);
        r.slots.forEach((s, i) => animate(s, [{ transform: "none" }, { transform: "translateY(-1.5px)" }, { transform: "none" }], JIG_MS, i * step, "ease-in-out", "none"));
      }
    }
    const allCards = recs.filter((r) => r.art);
    for (const r of allCards) if (fx && holesOn && !memo.has(narrow ? `c${r.k}` : `g${r.g}`)) addChads(r);
    if (still || !promoOn || memo.has("promo")) promoFinal();
    else promo.classList.add("uncut");
    let headAt = -1e9;
    const pendCls = lite ? "pendl" : "pend";
    const entries = [];
    entries.push({
      key: "head",
      el: head,
      show: SHOW_AT.head,
      pend: () => hd.classList.add(pendCls),
      unpend: () => hd.classList.remove(pendCls),
      play: (instant) => {
        if (instant) return;
        headAt = performance.now();
        if (lite) liteIn(hd);
        else headIn.forEach((el, i) => rise(el, i * IN_STEP));
      }
    });
    if (promoOn) entries.push({
      key: "promo",
      el: promo,
      show: SHOW_AT.promo,
      pend: () => promo.classList.add(pendCls),
      unpend: () => promo.classList.remove(pendCls),
      play: (instant) => {
        if (instant || lite) {
          promoFinal();
          if (lite && !instant) liteIn(promo);
          return;
        }
        const d = Math.max(0, headIn.length * IN_STEP - (performance.now() - headAt));
        rise(promo, d, HEAD_MS, 10);
        cut(d + HEAD_MS - 120);
      }
    });
    for (const g of groups) {
      if (!g.recs.length) continue;
      if (narrow) {
        entries.push({
          key: g.key,
          el: g.el,
          show: SHOW_AT.group,
          pend: () => g.el.classList.add(pendCls),
          unpend: () => g.el.classList.remove(pendCls),
          play: (instant) => {
            if (instant) return;
            if (lite) liteIn(g.el);
            else playHeader(g);
          }
        });
        for (const r of g.recs) entries.push({
          key: `c${r.k}`,
          el: r.li,
          show: SHOW_AT.card,
          pend: () => r.li.classList.add(pendCls),
          unpend: () => r.li.classList.remove(pendCls),
          play: (instant) => {
            if (instant || lite) {
              dropChads(r);
              if (lite && !instant) liteIn(r.li);
              return;
            }
            riseCard(r, 0, true);
          }
        });
      } else {
        entries.push({
          key: g.key,
          el: g.el,
          show: SHOW_AT.group,
          pend: () => {
            if (lite) {
              g.el.classList.add("pendl");
              return;
            }
            g.el.classList.add("pend");
            if (dealOn) stack(g);
            else g.el.classList.add("rise");
          },
          unpend: () => {
            g.el.classList.remove("pend", "pendl", "rise");
            unstack(g);
          },
          restack: () => {
            if (!lite && dealOn) stack(g);
          },
          play: (instant) => {
            if (instant || lite) {
              for (const r of g.recs) dropChads(r);
              if (lite && !instant) liteIn(g.el);
              return;
            }
            const t = playHeader(g) + DEAL_AT;
            if (dealOn) deal(g, t);
            else {
              const gap = g.recs.length > 1 ? Math.min(CARD_GAP, 500 / (g.recs.length - 1)) : 0;
              g.recs.forEach((r, i) => riseCard(r, t + i * gap, false));
            }
          }
        });
      }
    }
    entries.push({
      key: "foot",
      el: foot,
      show: SHOW_AT.foot,
      pend: () => foot.classList.add(pendCls),
      unpend: () => foot.classList.remove(pendCls),
      play: (instant) => {
        if (instant) return;
        if (lite) liteIn(foot);
        else rise(foot, 0);
      }
    });
    for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
    function begin(entry, instant) {
      entry.state = "done";
      memo.add(entry.key);
      entry.unpend();
      entry.play(instant);
    }
    function prime() {
      if (still) {
        for (const entry of entries) {
          entry.state = "done";
          memo.add(entry.key);
        }
        return;
      }
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state === "done") {
          entry.play(true);
          continue;
        }
        const r = entry.el.getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          entry.pend();
        } else if (r.bottom > 0) begin(entry, false);
        else begin(entry, true);
      }
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.bottom <= 0) begin(entry, true);
        else if (vh - r.top >= entry.show * Math.min(r.height || 1, vh)) begin(entry, instant);
      }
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
      for (const entry of entries) {
        if (entry.state !== "done") continue;
        if (entry.key === "promo") promoFinal();
      }
      for (const r of allCards) {
        const pending = entries.some((e) => e.state === "pending" && (e.key === `c${r.k}` || !narrow && e.key === `g${r.g}`));
        if (!pending) {
          dropChads(r);
          r.art.style.transform = "";
          r.art.style.opacity = "";
        }
      }
      syncLinks();
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") begin(entry, true);
      finishAll();
    }
    if (hoverable) {
      for (const r of allCards) {
        scope.listen(r.art, "pointerenter", (event) => {
          if (event.pointerType !== "touch") hover(r, true);
        });
        scope.listen(r.art, "pointerleave", () => {
          if (!r.art.contains(root.activeElement)) hover(r, false);
        });
        scope.listen(r.art, "focusin", () => hover(r, true));
        scope.listen(r.art, "focusout", (event) => {
          if (!r.art.contains(event.relatedTarget)) hover(r, false);
        });
      }
    } else if (still) {
      for (const r of allCards) {
        scope.listen(r.art, "focusin", () => hover(r, true));
        scope.listen(r.art, "focusout", (event) => {
          if (!r.art.contains(event.relatedTarget)) hover(r, false);
        });
      }
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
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
        if (!still) {
          triggers(true);
          finishAll();
        }
      } else if (busy() && now - lastFrame > STALL) finishAll();
      if (!still) triggers(false);
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      const y = window.scrollY;
      for (const entry of entries) if (entry.state === "pending") entry.restack?.();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      if (!still) triggers(false);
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
        if (chapter.clientWidth === lastW) return;
        lastW = chapter.clientWidth;
        if (narrowNow() !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        if (running.size) finishAll();
        relayout();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    baseFolds();
    prime();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const featuredR = () => groups[1].recs.find((r) => r.tag) || allCards.find((r) => r.tag) || null;
    const hoverR = () => groups[1].recs[0] || allCards[0] || null;
    const emptyG = () => groups.find((g) => !g.recs.length) || null;
    function resetState({ hov = null, empty = false } = {}) {
      settleAll();
      quick(() => {
        for (const r of allCards) r.art.classList.remove("hov");
        baseFolds();
        if (empty) {
          const g = emptyG();
          previewOpen = g ? g.fold : ghost.fold;
          fold(previewOpen, true);
          syncLinks();
        }
        if (hov) hov.art.classList.add("hov");
      });
    }
    const center = (el) => docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2;
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(chapter);
      else if (key === "coupon") y = promoOn ? center(promo) : docTop(chapter);
      else if (key === "foot") y = docTop(foot) - 0.45 * vh;
      else if (key === "card-hover") {
        const r = hoverR();
        y = r ? center(r.li) : docTop(passesEl) - 0.08 * vh;
      } else if (key === "featured") {
        const r = featuredR();
        y = r ? center(r.li) : docTop(passesEl) - 0.08 * vh;
      } else if (key === "empty-group") y = previewOpen ? docTop(previewOpen) - 0.25 * vh : docTop(passesEl) - 0.08 * vh;
      else y = docTop(passesEl) - 0.08 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      if (key === "card-hover") resetState({ hov: hoverR() });
      else if (key === "empty-group") resetState({ empty: true });
      else resetState();
      const y = posFor(key);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const scrollToY = (y) => {
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastEventAt = performance.now();
      }
    };
    const reveal = (path) => {
      const key = String(path || "");
      const pm = /^passes\.(\d+)(?:\.|$)/.exec(key);
      const gm = /^groups\.(\d+)(?:\.|$)/.exec(key);
      if (pm && recs[Number(pm[1])]?.art) {
        const r = recs[Number(pm[1])];
        resetState({ hov: r });
        scrollToY(Math.min(maxScroll(), Math.max(0, center(r.li))));
      } else if (gm && groups[Number(gm[1])]) {
        const g = groups[Number(gm[1])];
        if (!g.recs.length) {
          resetState({ empty: true });
          if (previewOpen !== g.fold) quick(() => {
            fold(previewOpen, false);
            previewOpen = g.fold;
            fold(g.fold, true);
            syncLinks();
          });
        } else resetState();
        scrollToY(Math.min(maxScroll(), Math.max(0, docTop(g.el) - 0.2 * window.innerHeight)));
      } else if (/^promo\./.test(key)) scrollToY(locate("coupon"));
      else if (/^(footnote|cta)(\.|$)/.test(key)) scrollToY(locate("foot"));
      else scrollToY(locate("head"));
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/punch-sleeve-class-passes/src/index.js
  var defaults = {
    "eyebrow": "Pricing",
    "heading": "Find the pass that fits your week",
    "intro": "Every pass books the same mat and reformer classes. First time here? Start with one of the new-client offers, then move to a pack or a membership.",
    "promo": {
      "label": "First month",
      "text": "$40 off any membership when you join after an intro offer.",
      "code": "WELCOME40"
    },
    "groups": [
      {
        "name": "New here",
        "text": "Lower prices for your first visits."
      },
      {
        "name": "Memberships",
        "text": "A set number of classes every month."
      },
      {
        "name": "Class packs",
        "text": "Pay once, book when it suits you."
      }
    ],
    "passes": [
      {
        "group": "1",
        "name": "Intro class",
        "price": "$20",
        "unit": "one-off",
        "count": "1 class",
        "valid": "Use within 14 days",
        "each": "",
        "terms": "New clients only. Includes a short set-up chat with your instructor.",
        "badge": "Start here",
        "cta": {
          "text": "Buy",
          "link": "#"
        }
      },
      {
        "group": "1",
        "name": "Intro week unlimited",
        "price": "$49",
        "unit": "/ week",
        "count": "Unlimited",
        "valid": "7 days from first class",
        "each": "",
        "terms": "As many classes as you like for seven days. One per person.",
        "badge": "",
        "cta": {
          "text": "Buy",
          "link": "#"
        }
      },
      {
        "group": "1",
        "name": "3-class intro pack",
        "price": "$59",
        "unit": "one-off",
        "count": "3 classes",
        "valid": "Use within 30 days",
        "each": "$19.67 a class",
        "terms": "New clients only. Mix mat and reformer.",
        "badge": "",
        "cta": {
          "text": "Buy",
          "link": "#"
        }
      },
      {
        "group": "2",
        "name": "4 a month",
        "price": "$119",
        "unit": "/ month",
        "count": "4 classes a month",
        "valid": "3-month minimum",
        "each": "$29.75 a class",
        "terms": "Renews monthly. Unused classes don't roll over.",
        "badge": "",
        "cta": {
          "text": "Join",
          "link": "#"
        }
      },
      {
        "group": "2",
        "name": "8 a month",
        "price": "$199",
        "unit": "/ month",
        "count": "8 classes a month",
        "valid": "3-month minimum",
        "each": "$24.88 a class",
        "terms": "Renews monthly. Up to two unused classes roll over.",
        "badge": "",
        "cta": {
          "text": "Join",
          "link": "#"
        }
      },
      {
        "group": "2",
        "name": "12 a month",
        "price": "$259",
        "unit": "/ month",
        "count": "12 classes a month",
        "valid": "3-month minimum",
        "each": "$21.58 a class",
        "terms": "Renews monthly. Bring a friend free once a month.",
        "badge": "",
        "cta": {
          "text": "Join",
          "link": "#"
        }
      },
      {
        "group": "2",
        "name": "Unlimited",
        "price": "$289",
        "unit": "/ month",
        "count": "Unlimited",
        "valid": "3-month minimum",
        "each": "Under $17 at 4 a week",
        "terms": "One class a day, booked up to 14 days ahead.",
        "badge": "",
        "cta": {
          "text": "Join",
          "link": "#"
        }
      },
      {
        "group": "3",
        "name": "Single class",
        "price": "$34",
        "unit": "/ class",
        "count": "1 class",
        "valid": "Valid 1 month",
        "each": "",
        "terms": "Any mat or reformer class.",
        "badge": "",
        "cta": {
          "text": "Buy",
          "link": "#"
        }
      },
      {
        "group": "3",
        "name": "10-class pack",
        "price": "$299",
        "unit": "one-off",
        "count": "10 classes",
        "valid": "Valid 6 months",
        "each": "$29.90 a class",
        "terms": "Use on any mat or reformer class.",
        "badge": "",
        "cta": {
          "text": "Buy",
          "link": "#"
        }
      },
      {
        "group": "3",
        "name": "20-class pack",
        "price": "$560",
        "unit": "one-off",
        "count": "20 classes",
        "valid": "Valid 12 months",
        "each": "$28 a class",
        "terms": "Use on any mat or reformer class, booked as you go.",
        "badge": "",
        "cta": {
          "text": "Buy",
          "link": "#"
        }
      },
      {
        "group": "3",
        "name": "Month unlimited",
        "price": "$319",
        "unit": "one-off",
        "count": "Unlimited",
        "valid": "30 days from first class",
        "each": "Under $19 at 4 a week",
        "terms": "No commitment. Starts the day of your first booking.",
        "badge": "",
        "cta": {
          "text": "Buy",
          "link": "#"
        }
      }
    ],
    "footnote": "",
    "cta": {
      "text": "Not sure? Book a free intro call",
      "link": "#"
    },
    "style": {
      "paper": "#f3efe9",
      "ink": "#1f1a1c",
      "muted": "#5f5458",
      "line": "#ddd4ca",
      "line2": "#a99c91",
      "sleeve": "#fcfaf6",
      "accent": "#9e2a2f",
      "onAccent": "#fff8f1",
      "pass1": "#d6e3ea",
      "pass2": "#5c1a20",
      "pass3": "#dfe0c8",
      "onPass1": "#1f1a1c",
      "onPass2": "#fbefe6",
      "onPass3": "#1f1a1c",
      "base": "#f6f3ee",
      "text": "#1d1a1b",
      "subtle": "#5d5659",
      "rule": "#ddd6cd",
      "highlight": "#9e2a2f",
      "surface": "#fdfbf8"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 14,
      "holes": true,
      "deal": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-punch-sleeve-class-passes",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 200 }, { "path": "promo.label", "maxLength": 20 }, { "path": "promo.text", "maxLength": 120 }, { "path": "promo.code", "maxLength": 20 }, { "path": "groups.0.name", "maxLength": 32 }, { "path": "groups.0.text", "maxLength": 140 }, { "path": "groups.1.name", "maxLength": 32 }, { "path": "groups.1.text", "maxLength": 140 }, { "path": "groups.2.name", "maxLength": 32 }, { "path": "groups.2.text", "maxLength": 140 }, { "path": "passes.0.group", "maxLength": 24 }, { "path": "passes.0.name", "maxLength": 40, "required": true }, { "path": "passes.0.price", "maxLength": 16 }, { "path": "passes.0.unit", "maxLength": 16 }, { "path": "passes.0.count", "maxLength": 32 }, { "path": "passes.0.valid", "maxLength": 32 }, { "path": "passes.0.each", "maxLength": 24 }, { "path": "passes.0.terms", "maxLength": 120 }, { "path": "passes.0.badge", "maxLength": 16 }, { "path": "passes.0.cta.text", "maxLength": 20 }, { "path": "passes.1.group", "maxLength": 24 }, { "path": "passes.1.name", "maxLength": 40, "required": true }, { "path": "passes.1.price", "maxLength": 16 }, { "path": "passes.1.unit", "maxLength": 16 }, { "path": "passes.1.count", "maxLength": 32 }, { "path": "passes.1.valid", "maxLength": 32 }, { "path": "passes.1.each", "maxLength": 24 }, { "path": "passes.1.terms", "maxLength": 120 }, { "path": "passes.1.badge", "maxLength": 16 }, { "path": "passes.1.cta.text", "maxLength": 20 }, { "path": "passes.2.group", "maxLength": 24 }, { "path": "passes.2.name", "maxLength": 40, "required": true }, { "path": "passes.2.price", "maxLength": 16 }, { "path": "passes.2.unit", "maxLength": 16 }, { "path": "passes.2.count", "maxLength": 32 }, { "path": "passes.2.valid", "maxLength": 32 }, { "path": "passes.2.each", "maxLength": 24 }, { "path": "passes.2.terms", "maxLength": 120 }, { "path": "passes.2.badge", "maxLength": 16 }, { "path": "passes.2.cta.text", "maxLength": 20 }, { "path": "passes.3.group", "maxLength": 24 }, { "path": "passes.3.name", "maxLength": 40, "required": true }, { "path": "passes.3.price", "maxLength": 16 }, { "path": "passes.3.unit", "maxLength": 16 }, { "path": "passes.3.count", "maxLength": 32 }, { "path": "passes.3.valid", "maxLength": 32 }, { "path": "passes.3.each", "maxLength": 24 }, { "path": "passes.3.terms", "maxLength": 120 }, { "path": "passes.3.badge", "maxLength": 16 }, { "path": "passes.3.cta.text", "maxLength": 20 }, { "path": "passes.4.group", "maxLength": 24 }, { "path": "passes.4.name", "maxLength": 40, "required": true }, { "path": "passes.4.price", "maxLength": 16 }, { "path": "passes.4.unit", "maxLength": 16 }, { "path": "passes.4.count", "maxLength": 32 }, { "path": "passes.4.valid", "maxLength": 32 }, { "path": "passes.4.each", "maxLength": 24 }, { "path": "passes.4.terms", "maxLength": 120 }, { "path": "passes.4.badge", "maxLength": 16 }, { "path": "passes.4.cta.text", "maxLength": 20 }, { "path": "passes.5.group", "maxLength": 24 }, { "path": "passes.5.name", "maxLength": 40, "required": true }, { "path": "passes.5.price", "maxLength": 16 }, { "path": "passes.5.unit", "maxLength": 16 }, { "path": "passes.5.count", "maxLength": 32 }, { "path": "passes.5.valid", "maxLength": 32 }, { "path": "passes.5.each", "maxLength": 24 }, { "path": "passes.5.terms", "maxLength": 120 }, { "path": "passes.5.badge", "maxLength": 16 }, { "path": "passes.5.cta.text", "maxLength": 20 }, { "path": "passes.6.group", "maxLength": 24 }, { "path": "passes.6.name", "maxLength": 40, "required": true }, { "path": "passes.6.price", "maxLength": 16 }, { "path": "passes.6.unit", "maxLength": 16 }, { "path": "passes.6.count", "maxLength": 32 }, { "path": "passes.6.valid", "maxLength": 32 }, { "path": "passes.6.each", "maxLength": 24 }, { "path": "passes.6.terms", "maxLength": 120 }, { "path": "passes.6.badge", "maxLength": 16 }, { "path": "passes.6.cta.text", "maxLength": 20 }, { "path": "passes.7.group", "maxLength": 24 }, { "path": "passes.7.name", "maxLength": 40, "required": true }, { "path": "passes.7.price", "maxLength": 16 }, { "path": "passes.7.unit", "maxLength": 16 }, { "path": "passes.7.count", "maxLength": 32 }, { "path": "passes.7.valid", "maxLength": 32 }, { "path": "passes.7.each", "maxLength": 24 }, { "path": "passes.7.terms", "maxLength": 120 }, { "path": "passes.7.badge", "maxLength": 16 }, { "path": "passes.7.cta.text", "maxLength": 20 }, { "path": "passes.8.group", "maxLength": 24 }, { "path": "passes.8.name", "maxLength": 40, "required": true }, { "path": "passes.8.price", "maxLength": 16 }, { "path": "passes.8.unit", "maxLength": 16 }, { "path": "passes.8.count", "maxLength": 32 }, { "path": "passes.8.valid", "maxLength": 32 }, { "path": "passes.8.each", "maxLength": 24 }, { "path": "passes.8.terms", "maxLength": 120 }, { "path": "passes.8.badge", "maxLength": 16 }, { "path": "passes.8.cta.text", "maxLength": 20 }, { "path": "passes.9.group", "maxLength": 24 }, { "path": "passes.9.name", "maxLength": 40, "required": true }, { "path": "passes.9.price", "maxLength": 16 }, { "path": "passes.9.unit", "maxLength": 16 }, { "path": "passes.9.count", "maxLength": 32 }, { "path": "passes.9.valid", "maxLength": 32 }, { "path": "passes.9.each", "maxLength": 24 }, { "path": "passes.9.terms", "maxLength": 120 }, { "path": "passes.9.badge", "maxLength": 16 }, { "path": "passes.9.cta.text", "maxLength": 20 }, { "path": "passes.10.group", "maxLength": 24 }, { "path": "passes.10.name", "maxLength": 40, "required": true }, { "path": "passes.10.price", "maxLength": 16 }, { "path": "passes.10.unit", "maxLength": 16 }, { "path": "passes.10.count", "maxLength": 32 }, { "path": "passes.10.valid", "maxLength": 32 }, { "path": "passes.10.each", "maxLength": 24 }, { "path": "passes.10.terms", "maxLength": 120 }, { "path": "passes.10.badge", "maxLength": 16 }, { "path": "passes.10.cta.text", "maxLength": 20 }, { "path": "footnote", "maxLength": 200 }, { "path": "cta.text", "maxLength": 40 }],
    links: [{ "path": "passes.0.cta.link", "maxLength": 300 }, { "path": "passes.1.cta.link", "maxLength": 300 }, { "path": "passes.2.cta.link", "maxLength": 300 }, { "path": "passes.3.cta.link", "maxLength": 300 }, { "path": "passes.4.cta.link", "maxLength": 300 }, { "path": "passes.5.cta.link", "maxLength": 300 }, { "path": "passes.6.cta.link", "maxLength": 300 }, { "path": "passes.7.cta.link", "maxLength": 300 }, { "path": "passes.8.cta.link", "maxLength": 300 }, { "path": "passes.9.cta.link", "maxLength": 300 }, { "path": "passes.10.cta.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
