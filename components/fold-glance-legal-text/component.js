/*! fold-glance-legal-text · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var FoldGlanceLegalText = (() => {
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

  // components/fold-glance-legal-text/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/fold-glance-legal-text/src/runtime/scope.js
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

  // components/fold-glance-legal-text/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/fold-glance-legal-text/src/runtime/media.js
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

  // components/fold-glance-legal-text/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/fold-glance-legal-text/src/runtime/form.js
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

  // components/fold-glance-legal-text/src/runtime/element.js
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

  // components/fold-glance-legal-text/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/fold-glance-legal-text/src/effect.js
  var MAX_CLAUSES = 12;
  var MAX_SUMMARY = 4;
  var MAX_LEDGER = 6;
  var MAX_NEVER = 4;
  var SPANS = [["head", 0, 1.77], ["body", 1.77, 4.07], ["leave", 4.07, 4.53]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { top: ["head", 1], fold: ["head", 0.75], open: ["body", 0.42], end: ["leave", 1] };
  var WIPE_MS = 480;
  var WIPE_STEP = 70;
  var OPEN_MS = 420;
  var CLOSE_MS = 300;
  var SWEEP_MS = 720;
  var FLASH_MS = 500;
  var ARRIVE_CAP = 1600;
  var TRIGGER = 0.88;
  var PREP = 1.5;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var WIPE_EASE = "cubic-bezier(.2,.7,.2,1)";
  var OPEN_EASE = "cubic-bezier(.2,.7,.2,1)";
  var CLOSE_EASE = "cubic-bezier(.4,0,.2,1)";
  var PIN3 = 0.6;
  var PIN2 = 0.45;
  var LEAF_END = 0.62;
  var BAR_H = { w: 56, m: 56, n: 48 };
  var TICK_SPAN = 40;
  var SHORT_VH = 700;
  var pad2 = (n) => String(n).padStart(2, "0");
  var NUMBERING = { "01": (n) => pad2(n), "1.": (n) => `${n}.`, "§ 1": (n) => `§ ${n}`, none: () => "" };
  var OPEN_MODES = ["first", "none", "all"];
  var CHECK_D = "M4.5 12.5 9.5 17.5 19.5 6";
  var TICK_D = "M1.5 6.5 4.8 9.8 10.5 2.5";
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const sx = (t) => ((ax * t + bx) * t + cx) * t, sy = (t) => ((ay * t + by) * t + cy) * t;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let lo = 0, hi = 1, t = x;
      for (let i = 0; i < 22; i++) {
        const v = sx(t);
        if (Math.abs(v - x) < 1e-5) break;
        if (v < x) lo = t;
        else hi = t;
        t = (lo + hi) / 2;
      }
      return sy(t);
    };
  }
  var inOut = bezier(0.45, 0, 0.25, 1);
  var flipEase = bezier(0.3, 0.7, 0.3, 1);
  var drawEase = bezier(0.35, 0.6, 0.25, 1);
  var sweepEase = bezier(0.45, 0, 0.25, 1);
  var seg = (p, a, b) => clamp((p - a) / (b - a));
  var sample = (fn, n = 36) => Array.from({ length: n + 1 }, (_, i) => ({ ...fn(i / n), offset: i / n }));
  var DEF = {
    paper: "#e8e3d8",
    ink: "#1b1f2b",
    muted: "#565b67",
    line: "#c9bfac",
    accent: "#2c4fb8",
    accentInk: "#ffffff",
    card: "#fcf8ef",
    open: "#eaf0f5",
    yes: "#2f7d4f",
    no: "#b8401f",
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
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var GREEN = [47, 125, 79];
  var TOMATO = [184, 64, 31];
  var TOMATO_LIGHT = [224, 103, 79];
  var WARM = [242, 178, 92];
  function separate(cd, op, ac, light) {
    const ok = (o) => dist(cd, o) >= 14 && (!light || o[2] - cd[2] >= 6);
    if (ok(op)) return op;
    for (let p = 0.06; p <= 0.3; p += 0.02) {
      const o = mixRgb(ac, cd, p);
      if (ok(o)) return o;
    }
    return mixRgb(ac, cd, 0.3);
  }
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, ac, ai, cd, op, ys, no;
    if (palette === "theme") {
      pg = get("base");
      const light2 = luminance(pg) > 0.4;
      const text = lift(get("text"), pg, 7);
      const c0 = get("card");
      const base = within(c0, pg, 1, 1.45) && (c0.join() === pg.join() || !sameSide(c0, pg, text)) ? c0 : light2 ? mixRgb(WHITE, pg, 0.7) : mixRgb(text, pg, 0.08);
      cd = mixRgb(WARM, base, 0.04);
      ac = get("highlight");
      op = mixRgb(ac, base, light2 ? 0.06 : 0.08);
      tx = text;
      mu = mixRgb(tx, cd, 0.58);
      ln = mixRgb(tx, cd, 0.22);
      ai = null;
      ys = mixRgb(ac, GREEN, 0.5);
      no = light2 ? TOMATO : TOMATO_LIGHT;
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
      const light2 = luminance(pg) > 0.4;
      const c0 = get("card");
      cd = within(c0, pg, 1, 1.6) ? c0 : mixRgb(light2 ? WHITE : tx, pg, light2 ? 0.7 : 0.08);
      ac = get("accent");
      const o0 = get("open");
      op = within(o0, pg, 1, 1.6) ? o0 : mixRgb(ac, cd, 0.07);
      const muted = get("muted");
      mu = contrast(muted, cd) >= 4.5 && sameSide(muted, cd, tx) && contrast(muted, cd) < contrast(tx, cd) ? muted : mixRgb(tx, cd, 0.58);
      const line = get("line");
      ln = within(line, pg, 1.08, 2.6) && sameSide(line, pg, tx) ? line : mixRgb(tx, cd, 0.22);
      ai = get("accentInk");
      ys = get("yes");
      no = get("no");
    }
    const light = luminance(cd) > 0.4;
    op = separate(cd, op, ac, light);
    tx = liftAll(tx, [pg, cd, op], 7);
    mu = liftAll(mu, [pg, cd, op], 4.5);
    ac = liftAll(ac, [pg, cd, op], 4.5);
    ai = ai && contrast(ai, ac) >= 4.5 ? ai : ai ? best(ac, [ai, pg, tx, WHITE, BLACK]) : away(ac);
    ai = lift(ai, ac, 4.5);
    ys = lift(ys, cd, 3);
    no = liftAll(no, [cd, pg], 4.5);
    const ci = lift(best(tx, [cd, pg]), tx, 7);
    return {
      pg: hexOf(pg),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      ac: hexOf(ac),
      ai: hexOf(ai),
      cd: hexOf(cd),
      op: hexOf(op),
      ys: hexOf(ys),
      no: hexOf(no),
      ci: hexOf(ci),
      dark: !light
    };
  }
  var SANS = '"Segoe UI Variable Text","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif';
  var ROUND = 'ui-rounded,"SF Pro Rounded","Segoe UI Variable Display","Segoe UI",system-ui,-apple-system,Roboto,"Helvetica Neue",Arial,sans-serif';
  var DISPLAY = `var(--chapter-font-display, var(--site-font-display, ${ROUND}))`;
  var BODY = `var(--chapter-font-body, var(--site-font-body, ${SANS}))`;
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var DARK = "color-mix(in srgb,var(--k-ln) 78%,var(--k-tx))";
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;isolation:isolate;overflow-x:clip;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  --m:clamp(20px,6cqi,96px);--dk:${DARK};--hl:rgb(255 255 255 / .62);--hdr:var(--site-header-offset,var(--k-hdr,0px));
  padding-block:calc(clamp(72px,8cqi,120px) * var(--k-d));
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line);caret-color:var(--accent)}
.chapter.dk{--dk:rgb(0 0 0 / .55);--hl:color-mix(in srgb,var(--k-ln) 70%,transparent)}
.n{--m:16px}
.wrap{box-sizing:border-box;padding-inline:var(--m)}
.in{max-inline-size:1120px;margin-inline:auto}
.pend{clip-path:inset(0 100% 0 0)}
.headw{border:0 solid var(--accent-ink);border-left-color:var(--card);border-right-color:var(--open);border-bottom-color:var(--yes)}

.hd{display:grid;grid-template-columns:minmax(0,1fr)}
.w .hd{grid-template-columns:minmax(0,7fr) minmax(0,4fr);column-gap:56px}
.w .hd>*{grid-column:1}
.w .hd>.lot{grid-column:2;align-self:start}
.eyebrow{margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-ac);overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:14ch;font:500 clamp(48px,5.6cqi,88px)/.98 ${DISPLAY};letter-spacing:-.025em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance;outline-offset:6px}
.n .heading{max-inline-size:none;font-size:clamp(36px,10cqi,46px);line-height:1.02}
.intro{margin:24px 0 0;max-inline-size:56ch;font:400 20px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.n .intro{font-size:17px}
.note{margin:12px 0 0;max-inline-size:60ch;font:italic 400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.lot{display:grid;gap:8px;margin:0;min-inline-size:0}
.w .lot{margin-top:calc(clamp(48px,5.6cqi,88px) * .1)}
.m .lot,.n .lot{margin-top:24px;max-inline-size:520px}
.dr{position:relative;display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:4px 12px;min-block-size:38px;box-sizing:border-box;
  padding:10px 20px 10px 14px;margin:0;border-radius:9px 0 9px 9px;background:var(--k-cd)}
.dr::after,.tab::after{content:"";position:absolute;top:0;right:0;width:9px;height:9px;background:linear-gradient(45deg,var(--k-ln) 50%,var(--k-pg) 50%);pointer-events:none}
.dl{flex:0 1 auto;max-inline-size:52%;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.dd{flex:0 1 auto;min-inline-size:0;font:600 16px/1.4 ${BODY};color:var(--k-tx);text-align:right;overflow-wrap:anywhere}

.coverw{position:relative;margin-top:calc(56px * var(--k-d))}
.w .coverw{margin-inline:calc((100% - min(1240px, 100cqi - 2 * var(--m))) / 2)}
.n .coverw{margin-top:calc(28px * var(--k-d))}
.n .bodyw{margin-top:calc(40px * var(--k-d))}
.pin .coverw{block-size:var(--pinh)}
.sheetpin{position:relative;padding-top:14px}
.pin .sheetpin{position:sticky;top:var(--pint)}
.sheet{position:relative;transform-origin:50% 0}
.marks{position:absolute;inset:0;pointer-events:none}
.marks i{position:absolute;background:var(--k-mu)}
.marks .v{inline-size:1px;block-size:12px}.marks .h{inline-size:12px;block-size:1px}
.drop{position:absolute;left:0;right:0;bottom:-10px;block-size:34px;transform-origin:0 100%;pointer-events:none;display:none}
.drop::before{content:"";position:absolute;inset:0 3%;border-radius:50%;background:rgb(0 0 0 / .26);filter:blur(14px)}
.sh .drop{display:block}
.dk.sh .drop::before{background:rgb(0 0 0 / .55)}
.folds{position:relative;display:grid;grid-template-columns:repeat(var(--np),minmax(0,1fr));perspective:1800px;perspective-origin:50% 40%}
.n .folds{grid-template-columns:minmax(0,1fr);perspective:none}
.fold{position:relative;min-inline-size:0;transform-style:preserve-3d}
.fold.fl{z-index:3;transform-origin:100% 50%}
.fold.fr{z-index:2;transform-origin:0 50%}
.fold.fm{z-index:1}
.face{position:relative;box-sizing:border-box;block-size:100%;padding:40px 36px;background:var(--k-cd);backface-visibility:hidden;-webkit-backface-visibility:hidden}
.w .face{padding:44px 40px}
.n .face{padding:26px 22px 28px;transform-origin:50% 0}
.sh .face{box-shadow:0 1px 0 var(--k-ln)}
.fold>.rear{position:absolute;inset:0;transform:rotateY(180deg)}
.fl .front,.fl .rear{border-radius:var(--k-r) 0 0 var(--k-r)}
.fl .rear{border-radius:0 var(--k-r) var(--k-r) 0}
.fr .front{border-radius:0 var(--k-r) var(--k-r) 0}
.fr .rear{border-radius:var(--k-r) 0 0 var(--k-r)}
.np1 .front{border-radius:var(--k-r)}
.np2 .fm .front{border-radius:var(--k-r) 0 0 var(--k-r)}
.n .face{border-radius:0!important}
.n .fold:first-child .face{border-radius:var(--k-r) var(--k-r) 0 0!important}
.n .fold:last-child .face{border-radius:0 0 var(--k-r) var(--k-r)!important}
.n .fold:only-child .face{border-radius:var(--k-r)!important}
.ce{position:absolute;top:0;bottom:0;inline-size:14px;pointer-events:none}
.ce.l{left:0}.ce.r{right:0}
.ce.cl{border-left:1px solid var(--k-ln)}
.sh .ce.l.dk1{background:linear-gradient(90deg,var(--dk),transparent)}
.sh .ce.r.dk1{background:linear-gradient(270deg,var(--dk),transparent)}
.sh .ce.l.hl1{background:linear-gradient(90deg,var(--hl),transparent)}
.sh .ce.r.hl1{background:linear-gradient(270deg,var(--hl),transparent)}
.n .ce{inset:0 0 auto 0;inline-size:auto;block-size:16px}
.n .ce.r{display:none}
.n .ce.cl{border-left:0;border-top:1px solid var(--k-ln)}
.sh.n .ce.l.dk1{background:linear-gradient(180deg,var(--dk),transparent)}
.sh.n .ce.l.hl1{background:linear-gradient(180deg,var(--hl),transparent)}
.fshade{position:absolute;inset:0;opacity:0;pointer-events:none;border-radius:inherit}
.fl .fshade{background:linear-gradient(90deg,var(--dk),color-mix(in srgb,var(--dk) 30%,transparent))}
.fr .fshade{background:linear-gradient(270deg,var(--dk),color-mix(in srgb,var(--dk) 30%,transparent))}
.n .fshade{background:linear-gradient(180deg,color-mix(in srgb,var(--dk) 40%,transparent),var(--dk))}
.gt{position:relative;z-index:6;inline-size:fit-content;min-block-size:28px;max-inline-size:min(calc(100% - var(--gtx,0px)),320px);box-sizing:border-box;margin:0 0 0 var(--gtx,0px);padding:7px 14px;
  border-radius:7px 7px 0 0;background:var(--k-tx);color:var(--k-ci);font:500 12px/1.25 ${MONO};letter-spacing:.14em;text-transform:uppercase;overflow-wrap:anywhere}
.n .gt{--gtx:22px}
.cvf{display:flex;flex-direction:column;justify-content:center;align-items:center;gap:18px;padding:44px 28px;text-align:center}
.cvt{margin:0;max-inline-size:100%;font:500 clamp(40px,4cqi,64px)/1 ${DISPLAY};letter-spacing:-.02em;color:var(--k-tx);overflow-wrap:anywhere}
.cvn{display:flex;align-items:baseline;gap:10px;margin:0;font:500 12px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu)}
.cvn b{font:500 28px/1 ${DISPLAY};letter-spacing:0;color:var(--k-ac)}
.cvd{inline-size:64px;block-size:24px;overflow:visible}
.cvd rect{fill:none;stroke:var(--k-mu);stroke-width:1}
.cvd path{fill:none;stroke:var(--k-mu);stroke-width:1;stroke-dasharray:2 2}
.rvb{background-image:repeating-linear-gradient(180deg,transparent 0 13px,color-mix(in srgb,var(--k-ln) 55%,transparent) 13px 14px)}
.rvb .cvd{position:absolute;left:50%;bottom:24px;margin-left:-32px}
.ctl{margin:0;font:500 26px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.w .ctl{font-size:28px}
.n .ctl{font-size:22px}
.sul{margin:16px 0 0;padding:0;list-style:none;display:grid;gap:14px}
.sul li{display:grid;grid-template-columns:22px minmax(0,1fr);column-gap:12px;align-items:start}
.ck{inline-size:22px;block-size:22px;margin-top:2px;overflow:visible}
.ck path,.tk path,.nx circle,.nx path{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}
.ck path{stroke:var(--k-ys);stroke-width:2}
.stx{margin:0;font:400 17px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.w .stx{font-size:18px}
.n .stx{font-size:16px}
.lt{inline-size:100%;margin-top:16px;border-collapse:collapse;border-spacing:0}
.lt th{padding:0 0 10px;border-bottom:1.5px solid var(--k-tx);font:500 11px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);text-align:left;vertical-align:bottom;overflow-wrap:anywhere}
.lt th+th{text-align:right;padding-left:16px}
.lt td{position:relative;padding:11px 0;block-size:22px;vertical-align:top;font:500 16px/1.4 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.lt td.kp{inline-size:48%;padding-left:16px;font-weight:400;text-align:right}
.n .lt td.kp{inline-size:50%}
.ll{position:absolute;left:0;bottom:0;inline-size:var(--rw,100%);block-size:1px;background:var(--k-ln);transform-origin:left center}
.ntl{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-no);overflow-wrap:anywhere}
.nul{margin:16px 0 0;padding:0;list-style:none;display:grid;gap:16px}
.nul li{display:grid;grid-template-columns:22px minmax(0,1fr);column-gap:10px;align-items:start}
.nx{inline-size:22px;block-size:22px;overflow:visible}
.nx circle{stroke:var(--k-no);stroke-width:1.5}
.nx path{stroke:var(--k-no);stroke-width:2}
.ntx{margin:0;font:500 16px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.w .ntx{font-size:17px}
.w .lt td{font-size:17px}

.bodyw{margin-top:calc(64px * var(--k-d));border:0 solid var(--no);border-left-color:var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle)}
.nocover .bodyw{margin-top:calc(56px * var(--k-d))}
.paperb{position:relative;border:0 solid var(--rule);border-left-color:var(--highlight);border-right-color:var(--rule);border-bottom-color:var(--highlight)}
.rbar{position:sticky;top:var(--hdr);z-index:5;display:flex;flex-wrap:wrap;align-items:stretch;justify-content:space-between;column-gap:24px;min-block-size:var(--bh);box-sizing:border-box;
  background:var(--k-pg);padding-block:4px}
.still .rbar,.tall-bar .rbar{position:relative;top:auto}
.rbl{flex:1 1 320px;min-inline-size:0;display:flex;align-items:center;gap:16px;padding-block:6px}
.n .rbl{flex:1 1 auto;gap:8px}
.n .rbar{column-gap:8px}
.tl{margin:0;font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere;max-inline-size:220px}
.tabsw{display:flex;flex-direction:column;gap:5px;min-inline-size:0}
.tabs{display:flex;flex-wrap:wrap;gap:6px}
.tab{position:relative;display:grid;place-items:center;inline-size:34px;block-size:30px;box-sizing:border-box;border-radius:7px 0 7px 7px;background:var(--k-cd);
  font:600 12px/1 ${MONO};color:var(--k-tx);text-decoration:none}
.tab.cur{background:var(--k-tx);color:var(--k-ci)}
.prog{position:relative;block-size:2px;background:var(--k-ln)}
.prog i{position:absolute;inset:0;background:var(--k-ac);transform-origin:0 50%;transform:scaleX(0)}
.still .prog i{transform:none}
.n .tl{max-inline-size:110px;font-size:10px}
.n .prog{position:absolute;left:0;right:0;bottom:-1px}
.n .tabsw{position:static}
.tg{align-self:center;display:flex;gap:4px;margin-inline-start:auto;min-inline-size:0;max-inline-size:100%}
.tgb{min-inline-size:44px;min-block-size:44px;max-inline-size:220px;padding:7px 12px;border:0;border-radius:12px 4px 4px 4px;background:var(--k-cd);cursor:pointer;
  font:500 12px/1.3 ${MONO};letter-spacing:.08em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.tgb:last-child{border-radius:4px 12px 4px 4px}
.n .tgb{max-inline-size:150px;padding-inline:9px}
.tgb[aria-pressed=true]{background:var(--k-tx);color:var(--k-ci)}
.scan{position:absolute;left:0;right:0;top:0;z-index:4;block-size:1px;background:var(--k-tx);opacity:0;pointer-events:none}
.scan::before{content:"";position:absolute;left:0;right:0;bottom:1px;block-size:12px;background:linear-gradient(0deg,var(--k-ln),transparent)}

.leaf{position:relative;scroll-margin-top:calc(var(--bh) + 24px)}
.lf{position:relative;display:grid;box-sizing:border-box;padding:calc(44px * var(--k-d)) 40px;background:var(--k-cd);transform-origin:50% 0;
  grid-template-columns:var(--nw) minmax(0,320px) 40px minmax(0,1fr);grid-template-areas:"num head . col"}
.m .lf{grid-template-columns:var(--nw) minmax(0,1fr);grid-template-areas:"num head" "num col";padding-inline:32px}
.n .lf{grid-template-columns:var(--nw) minmax(0,1fr);grid-template-areas:"num head" "col col";column-gap:14px;padding:calc(28px * var(--k-d)) 18px}
.w{--nw:140px}.m{--nw:88px}.n{--nw:auto}
.nnone{--nw:0px!important}.n.nnone .lf{column-gap:0}
.leaf,.endw{margin-block-start:12px}
.lf{border-radius:max(8px,var(--k-r));overflow:clip}
.lf>*{position:relative;z-index:1}
.lf>.coolbg,.lf>.lshade,.lf>.ce2{position:absolute;z-index:0}
.coolbg{inset:0;background:var(--k-op);clip-path:inset(0 0 100% 0);pointer-events:none;transition:clip-path .3s cubic-bezier(.4,0,.2,1)}
.on>.lf>.coolbg{clip-path:inset(0 0 0 0)}
.lf>.lshade{z-index:3;inset:0;opacity:0;pointer-events:none;background:linear-gradient(180deg,var(--dk),color-mix(in srgb,var(--dk) 20%,transparent))}
.ce2{left:0;right:0;pointer-events:none}
.ce2.t{top:0;block-size:18px}
.ce2.b{bottom:0;block-size:18px}
.sh .ce2.t.dk1{background:linear-gradient(180deg,color-mix(in srgb,var(--dk) 62%,transparent),transparent)}
.sh .ce2.t.hl1{background:linear-gradient(180deg,var(--hl),transparent)}
.sh .ce2.b.dk1{background:linear-gradient(0deg,color-mix(in srgb,var(--dk) 34%,transparent),transparent)}
.sh .ce2.b.hl1{background:linear-gradient(0deg,var(--hl),transparent)}
.stk{position:absolute;left:calc(40px + 20px);top:0;z-index:2;inline-size:12px;block-size:7px;margin-left:-6px;background:var(--k-ac);clip-path:polygon(50% 0,100% 100%,0 100%);
  transform:translateY(-100%) scaleY(0);transform-origin:50% 100%;pointer-events:none}
.m .stk{left:calc(32px + 18px)}.n .stk{left:24px}
.lnum{grid-area:num;align-self:start;font:500 72px/.9 ${DISPLAY};letter-spacing:-.03em;color:var(--k-ac);white-space:nowrap}
.m .lnum{font-size:56px}
.n .lnum{font-size:40px;align-self:center}
.nnone .lnum{display:none}
.lhead{grid-area:head;min-inline-size:0;padding-top:4px}
.n .lhead{align-self:center;padding-top:0}
.lt3{margin:0;font:500 26px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.n .lt3{font-size:20px}
.tk{display:block;inline-size:14px;block-size:14px;margin-top:12px;overflow:visible}
.tk path{stroke:var(--k-ys);stroke-width:1.6;opacity:0;transition:opacity .2s}
.seen .tk path{opacity:1}
.n .tk{margin-top:6px}
.lcol{grid-area:col;min-inline-size:0}
.m .lcol{margin-top:16px}
.n .lcol{margin-top:14px}
.pl{margin:0;font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.plain{margin:8px 0 0;max-inline-size:40ch;font:italic 400 22px/1.4 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.n .plain{font-size:18px}
.corner{display:inline-flex;flex-wrap:wrap;align-items:center;gap:3px 8px;margin:18px 0 0;min-block-size:44px;max-inline-size:100%;box-sizing:border-box;padding:8px 14px 8px 9px;border:0;border-radius:4px 14px 14px 4px;background:var(--k-tx);cursor:pointer;
  text-align:left;font:600 14px/1.3 ${BODY};color:var(--k-ci)}
.lcol>.corner:first-child{margin-top:0}
.ctri{flex:none;inline-size:20px;block-size:20px;overflow:visible;transition:transform .26s cubic-bezier(.2,.7,.2,1);transform-origin:50% 50%}
.ctri path{fill:var(--k-op)}
.ctri path+path{fill:none;stroke:var(--k-ac);stroke-width:1.4;stroke-linecap:round}
.on .ctri{transform:rotate(180deg)}
.corner:hover .ctri{transform:rotate(-30deg)}
.on .corner:hover .ctri{transform:rotate(150deg)}
.cto,.ctc{overflow-wrap:anywhere}
.ctc,.on .cto{display:none}
.on .ctc{display:inline}
.cw{font:500 11px/1.3 ${MONO};letter-spacing:.08em;text-transform:uppercase;overflow-wrap:anywhere}
.rg{display:grid;grid-template-rows:0fr;margin-top:10px}
.on .rg,.rg.closing{grid-template-rows:1fr}
.n .rg{margin-inline:-18px}
.rc{min-block-size:0;overflow:hidden;clip-path:inset(0 0 100% 0)}
.on .rc,.closing>.rc{clip-path:none}
.page{position:relative;padding:28px 32px 32px;background:var(--k-op);border-radius:4px 16px 16px 4px;font:400 17px/1.7 ${BODY};color:var(--k-tx);overflow-wrap:anywhere;transform-origin:50% 0}
.w .page{margin-inline-end:0}
.n .page{padding:22px 18px 26px;font-size:16px}
.page>*{margin:0;max-inline-size:68ch}
.page>*+*{margin-top:.9em}
.page>.sub+.sub{margin-top:.35em}
.page ul{padding:0;list-style:none}
.page li{position:relative;padding-inline-start:1.3em}
.page li+li{margin-top:.3em}
.page li::before{content:"";position:absolute;left:.15em;top:calc(1lh / 2 - 1px);inline-size:.6em;block-size:2px;background:var(--k-mu)}
.page .sub{position:relative;padding-inline-start:2.1em}
.page .lbl{position:absolute;left:0;top:0;color:var(--k-mu)}
.page strong{font-weight:600;color:var(--k-tx)}
.page a{color:var(--k-ac);text-decoration:underline;text-decoration-color:var(--k-ac);text-decoration-thickness:1px;text-underline-offset:.2em;overflow-wrap:anywhere}
.page a:hover{text-decoration-thickness:2px}
.mk{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

.endw{border:0 solid var(--rule);border-left-color:var(--highlight);border-right-color:var(--rule);border-bottom-color:var(--highlight)}
.lf.endf{padding-block:calc(52px * var(--k-d)) calc(60px * var(--k-d))}
.endb{grid-column:-2/-1;grid-row:1;min-inline-size:0;max-inline-size:640px}
.n .endb{grid-column:1/-1}
.tear>.lf{-webkit-mask:linear-gradient(#000 0 0) top/100% calc(100% - 4px) no-repeat,radial-gradient(circle at 4px 0,#000 3.6px,transparent 4px) bottom left/8px 4px repeat-x;
  mask:linear-gradient(#000 0 0) top/100% calc(100% - 4px) no-repeat,radial-gradient(circle at 4px 0,#000 3.6px,transparent 4px) bottom left/8px 4px repeat-x;padding-bottom:calc(60px * var(--k-d) + 4px)}
.ctext{margin:0;font:500 36px/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.n .ctext{font-size:26px}
.cnote{margin:10px 0 0;max-inline-size:60ch;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.n .cnote{font-size:16px}
.acts{display:flex;flex-wrap:wrap;align-items:center;gap:16px 20px;margin-top:24px}
.n .acts{flex-direction:column;align-items:stretch}
.cta{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-block-size:48px;max-inline-size:100%;padding:8px 26px;border-radius:var(--k-rb);
  background-color:var(--k-ac);color:var(--k-ai);font:600 16px/1.25 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere}
a.cta:hover{background-color:var(--k-tx);color:var(--k-ci)}
.n .cta{display:flex;inline-size:100%}
.back{align-self:center;display:inline-flex;align-items:center;box-sizing:border-box;max-inline-size:100%;min-block-size:44px;padding:8px 14px;border-radius:4px 12px 12px 4px;background:var(--k-op);font:500 12px/1.4 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-tx);text-decoration:none;overflow-wrap:anywhere}
.chapter :is(.tab,.tgb,.corner,a.cta,a.back){transition:transform .24s cubic-bezier(.2,1.55,.4,1);touch-action:manipulation}
@media (hover:hover){
  .chapter:not(.still) :is(.tab,.tgb,.corner,a.cta,a.back):hover{transform:translateY(-2px) rotate(-1deg)}
  .still :is(.tab,.tgb,.corner,a.cta,a.back):hover{background:var(--k-ac);color:var(--k-ai)}
}
.chapter :is(.tab,.tgb,.corner,a.cta,a.back):active{background:var(--k-ac);color:var(--k-ai)}
.chapter:not(.still) :is(.tab,.tgb,.corner,a.cta,a.back):active{transform:scale(.95);transition-duration:70ms}
.still .corner:hover .ctri{transform:none}.still .on .corner:hover .ctri{transform:rotate(180deg)}
.n .back{align-self:flex-start}
.chapter :is(a,button,[tabindex]):focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.shut{position:absolute;top:8px;left:var(--m);inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.still *,.snap,.snap *{transition:none!important}

@media print{.chapter{overflow:visible}.coverw{block-size:auto!important}.sheetpin,.rbar{position:relative!important;top:auto!important}.rg{grid-template-rows:1fr!important}.rc{clip-path:none!important}.pend{clip-path:none!important}.stk,.scan,.lshade,.fshade,.rear{display:none!important}}
`;
  var filled = (value) => String(value ?? "").trim().length > 0;
  var SUB = /^(\((?:[a-z]|[ivx]{1,4}|\d{1,2})\))\s/;
  var INLINE = /\*\*([^*\n]+?)\*\*|\[([^\]\n]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s<>()]*[^\s<>().,;:!?'"])|([A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})/g;
  var memos = /* @__PURE__ */ new WeakMap();
  var outCubic = (t) => 1 - (1 - t) ** 3;
  function wordsAbout(body) {
    const plain = String(body ?? "").replace(/\*\*/g, "").replace(/\[([^\]\n]+)\]\([^)\s]+\)/g, "$1").replace(/^\s*(?:- |\((?:[a-z]|[ivx]{1,4}|\d{1,2})\)\s)/gim, "");
    const n = (plain.match(/[\p{L}\p{N}][\p{L}\p{N}'’.-]*/gu) || []).length;
    return Math.max(10, Math.round(n / 10) * 10);
  }
  function modeOf(width) {
    return width < 720 ? "n" : width < 1100 ? "m" : "w";
  }
  function scrollerOf(host) {
    for (let el = host.parentElement || host.getRootNode()?.host; el && el !== document.body && el !== document.documentElement; el = el.parentElement || el.getRootNode()?.host) {
      const oy = getComputedStyle(el).overflowY;
      if (/auto|scroll|overlay/.test(oy)) return el;
    }
    return null;
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const flat = still || lite;
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 3, 0, 24);
    const numKey = NUMBERING[motion.numbering] ? motion.numbering : "01";
    const num = NUMBERING[numKey];
    const openMode = OPEN_MODES.includes(motion.open) ? motion.open : "first";
    const shadowOn = motion.shadow !== false;
    const holder = host.parentNode;
    let memo = holder ? memos.get(holder) : null;
    if (!memo) {
      memo = { played: /* @__PURE__ */ new Set(), open: null, mode: null, openMode, seen: /* @__PURE__ */ new Set(), hash: "" };
      if (holder) memos.set(holder, memo);
    }
    if (memo.openMode !== openMode) {
      memo.open = null;
      memo.mode = null;
      memo.openMode = openMode;
    }
    const aria = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const svg = (cls, view, inner) => {
      const box = make("span", "");
      box.innerHTML = `<svg class="${cls}" viewBox="${view}" aria-hidden="true" focusable="false">${inner}</svg>`;
      return box.firstElementChild;
    };
    const lang = document.documentElement.lang || void 0;
    const fmt = (n, two = false) => {
      try {
        return new Intl.NumberFormat(lang, two ? { minimumIntegerDigits: 2 } : {}).format(n);
      } catch {
        return two ? pad2(n) : String(n);
      }
    };
    const readField = (path) => path.split(".").reduce((v, key) => v?.[key], config);
    const pickList = (list, max, test) => (Array.isArray(list) ? list : []).slice(0, max).map((v, k) => ({ v, k })).filter(({ v }) => v && typeof v === "object" && test(v));
    const clauses = pickList(config.clauses, MAX_CLAUSES, (c) => filled(c.title) || filled(c.body) || filled(c.plain));
    const summary = pickList(config.summary, MAX_SUMMARY, (s) => filled(s.text));
    const ledger = pickList(config.ledger, MAX_LEDGER, (r) => filled(r.item) || filled(r.keep));
    const never = pickList(config.never, MAX_NEVER, (s) => filled(s.text));
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    const mode = modeOf(widthNow());
    const wide = mode === "w", narrow = mode === "n";
    const groups = (narrow ? [summary.length && "summary", never.length && "never", ledger.length && "ledger"] : [summary.length && "summary", ledger.length && "ledger", never.length && "never"]).filter(Boolean);
    const np = groups.length;
    let barH = BAR_H[mode];
    const scroller = scrollerOf(host);
    const pos = () => scroller ? scroller.scrollTop : window.scrollY;
    const viewH = () => scroller ? scroller.clientHeight : window.innerHeight;
    const originTop = () => scroller ? scroller.getBoundingClientRect().top + scroller.clientTop : 0;
    const maxScroll = () => scroller ? scroller.scrollHeight - scroller.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
    const scrollTo = (top, smooth) => (scroller || window).scrollTo({ top, behavior: smooth && !still ? "smooth" : "instant" });
    const docTop = (el) => el.getBoundingClientRect().top - originTop() + pos();
    const sda = !flat && typeof window.ViewTimeline === "function" && typeof CSS !== "undefined" && CSS.supports?.("animation-timeline: view()");
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.classList.add(mode, { "§ 1": "nsec", "1.": "ndot", none: "nnone", "01": "n01" }[numKey]);
    chapter.id = "legal-top";
    chapter.dataset.palette = palette;
    chapter.dataset.driver = flat ? "flat" : sda ? "css" : "js";
    chapter.classList.toggle("nocover", !np);
    chapter.classList.toggle("sh", shadowOn);
    chapter.classList.toggle("dk", plan.dark);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    const vars = {
      "--k-pg": plan.pg,
      "--k-tx": plan.tx,
      "--k-mu": plan.mu,
      "--k-ln": plan.ln,
      "--k-ac": plan.ac,
      "--k-ai": plan.ai,
      "--k-cd": plan.cd,
      "--k-op": plan.op,
      "--k-ys": plan.ys,
      "--k-no": plan.no,
      "--k-ci": plan.ci,
      "--k-d": String(density),
      "--k-r": `${radius}px`,
      "--k-rb": `${Math.min(24, radius * 8)}px`,
      "--bh": `${barH}px`,
      "--np": String(Math.max(1, np))
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    root.append(chapter);
    const shut = aria(make("div", "shut"));
    chapter.append(shut);
    const toShut = (path) => {
      if (filled(readField(path))) shut.append(ctx.text("span", "", path));
    };
    const headW = make("div", "wrap headw");
    headW.dataset.actBlock = "head";
    chapter.append(headW);
    const headIn = make("div", "in");
    headW.append(headIn);
    const hd = make("header", "hd");
    headIn.append(hd);
    const wipes = [];
    let gridRow = 1;
    const put = (el) => {
      if (wide) el.style.gridRow = String(gridRow++);
      hd.append(el);
      return el;
    };
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", "legal-heading");
    if (filled(config.eyebrow)) wipes.push(put(ctx.text("p", "eyebrow", "eyebrow")));
    const h2 = put(ctx.text("h2", "heading", "heading"));
    h2.id = "legal-heading";
    h2.tabIndex = -1;
    wipes.push(h2);
    const headRow = gridRow - 1;
    const dateRows = ["updated", "effective"].filter((key) => filled(config[key]?.date));
    for (const key of ["updated", "effective"]) if (!dateRows.includes(key)) {
      toShut(`${key}.label`);
    }
    if (dateRows.length) {
      const lot = make("div", "lot");
      if (wide) lot.style.gridRow = `${headRow} / span 4`;
      for (const key of dateRows) {
        const row = make("p", "dr");
        if (filled(config[key]?.label)) row.append(ctx.text("span", "dl", `${key}.label`));
        row.append(ctx.text("span", "dd", `${key}.date`));
        lot.append(row);
        wipes.push(row);
      }
      hd.append(lot);
    }
    if (filled(config.intro)) wipes.push(put(ctx.text("p", "intro", "intro")));
    if (filled(config.note)) wipes.push(put(ctx.text("p", "note", "note")));
    let coverW = null, sheetPin = null, sheet = null, drop = null;
    const panels = [];
    const lineSteps = [], checkSteps = [], neverSteps = [];
    if (np) {
      coverW = make("div", "coverw");
      headIn.append(coverW);
      sheetPin = make("div", "sheetpin");
      sheet = make("div", "sheet");
      coverW.append(sheetPin);
      sheetPin.append(sheet);
      const folds = make("div", "folds");
      chapter.classList.add(`np${np}`);
      drop = aria(make("div", "drop"));
      const marks = aria(make("div", "marks"));
      if (!narrow) {
        const at = (cls, css2) => {
          const i = make("i", cls);
          i.style.cssText = css2;
          marks.append(i);
        };
        for (let c = 0; c <= np; c++) {
          const x = `calc(${c / np * 100}% - ${c === np ? 1 : 0}px)`;
          at("v", `left:${x};top:-22px`);
          at("v", `left:${x};bottom:-22px`);
        }
        for (const y of ["top:0", "bottom:-1px"]) {
          at("h", `left:-22px;${y}`);
          at("h", `right:-22px;${y}`);
        }
      }
      sheet.append(drop, marks, folds);
      if (filled(config.glanceTitle)) {
        const gt = ctx.text("p", "gt", "glanceTitle");
        if (!narrow) gt.style.setProperty("--gtx", np === 3 ? "calc(100% / 3)" : np === 2 ? "0px" : "36px");
        sheet.insertBefore(gt, folds);
      }
      const roleOf = (i) => narrow || np === 1 ? "fm" : np === 2 ? i === 0 ? "fm" : "fr" : ["fl", "fm", "fr"][i];
      groups.forEach((key, i) => {
        const role = roleOf(i);
        const fold = make("div", `fold ${role}`);
        const front = make("div", "face front");
        fold.append(front);
        folds.append(fold);
        const shades = [];
        const edge = (face, side, tone, line) => {
          const e = aria(make("i", `ce ${side} ${tone}${line ? " cl" : ""}`));
          face.append(e);
        };
        if (narrow) {
          if (i > 0) edge(front, "l", i % 2 ? "dk1" : "hl1", true);
        } else if (np > 1) {
          if (role === "fl") edge(front, "r", "dk1", false);
          if (role === "fm") {
            if (i > 0) edge(front, "l", "hl1", true);
            if (i < np - 1) edge(front, "r", "hl1", false);
          }
          if (role === "fr") edge(front, "l", "dk1", true);
        }
        if (key === "summary") {
          if (filled(config.summaryTitle)) front.append(ctx.text("p", "ctl", "summaryTitle"));
          const ul = make("ul", "sul");
          for (const { k } of summary) {
            const li = make("li", "");
            const ck = svg("ck", "0 0 24 24", `<path pathLength="1" d="${CHECK_D}"/>`);
            li.append(ck, ctx.text("p", "stx", `summary.${k}.text`));
            ul.append(li);
            checkSteps.push(ck.querySelector("path"));
          }
          front.append(ul);
        } else if (key === "ledger") {
          let tid = "";
          if (filled(config.ledgerTitle)) {
            const t = ctx.text("p", "ctl", "ledgerTitle");
            t.id = tid = "legal-ledger-title";
            front.append(t);
          }
          const table = make("table", "lt");
          if (tid) table.setAttribute("aria-labelledby", tid);
          if (filled(config.ledgerCols?.item) || filled(config.ledgerCols?.keep)) {
            const thead = make("thead", ""), tr = make("tr", "");
            for (const k2 of ["item", "keep"]) {
              const th = ctx.text("th", "", `ledgerCols.${k2}`);
              th.setAttribute("scope", "col");
              tr.append(th);
            }
            thead.append(tr);
            table.append(thead);
          } else for (const p of ["ledgerCols.item", "ledgerCols.keep"]) toShut(p);
          const tbody = make("tbody", "");
          for (const { k } of ledger) {
            const tr = make("tr", "");
            const a = ctx.text("td", "it", `ledger.${k}.item`), b = ctx.text("td", "kp", `ledger.${k}.keep`);
            const la = aria(make("span", "ll")), lb = aria(make("span", "ll"));
            a.append(la);
            b.append(lb);
            tr.append(a, b);
            tbody.append(tr);
            lineSteps.push([la, lb]);
          }
          table.append(tbody);
          front.append(table);
        } else {
          let nid = "";
          if (filled(config.neverTitle)) {
            const t = ctx.text("p", "ntl", "neverTitle");
            t.id = nid = "legal-never-title";
            front.append(t);
          }
          const ul = make("ul", "nul");
          if (nid) ul.setAttribute("aria-labelledby", nid);
          for (const { k } of never) {
            const li = make("li", "");
            const nx = svg("nx", "0 0 22 22", '<circle pathLength="1" cx="11" cy="11" r="10" transform="rotate(-90 11 11)"/><path pathLength="1" d="M7.6 7.6 14.4 14.4"/><path pathLength="1" d="M14.4 7.6 7.6 14.4"/>');
            li.append(nx, ctx.text("p", "ntx", `never.${k}.text`));
            ul.append(li);
            neverSteps.push([...nx.querySelectorAll("circle,path")]);
          }
          front.append(ul);
        }
        const back = null;
        if (!flat && !narrow && (role === "fl" || role === "fr")) {
          const fs = aria(make("i", "fshade"));
          front.append(fs);
          shades.push(fs);
        }
        panels.push({ key, role, fold, front, back, shades });
      });
      if (!summary.length) toShut("summaryTitle");
      if (!ledger.length) for (const p of ["ledgerTitle", "ledgerCols.item", "ledgerCols.keep"]) toShut(p);
      if (!never.length) toShut("neverTitle");
    } else for (const p of ["glanceTitle", "summaryTitle", "ledgerTitle", "ledgerCols.item", "ledgerCols.keep", "neverTitle"]) toShut(p);
    const pinned = !flat && wide && np >= 2;
    const folding = !flat && np >= 2 && !narrow;
    const bodyW = make("div", "wrap bodyw");
    bodyW.dataset.actBlock = "body";
    chapter.append(bodyW);
    const bodyIn = make("div", "in");
    bodyW.append(bodyIn);
    const paper = make("div", "paperb");
    bodyIn.append(paper);
    const bar = make("div", "rbar");
    paper.append(bar);
    if (narrow && coverW) paper.append(coverW);
    const rbl = make("div", "rbl");
    bar.append(rbl);
    let tocId = "";
    if (filled(config.tocTitle)) {
      const t = ctx.text("p", "tl", "tocTitle");
      t.id = tocId = "legal-toc-title";
      rbl.append(t);
    }
    const nav = make(narrow || !clauses.length ? "div" : "nav", "tabsw");
    if (!narrow && tocId && clauses.length) nav.setAttribute("aria-labelledby", tocId);
    const tabsEl = make("div", "tabs");
    const prog = aria(make("div", "prog"));
    const progFill = make("i", "");
    prog.append(progFill);
    nav.append(tabsEl, prog);
    rbl.append(nav);
    const hasToggle = filled(config.expandAll?.open) && filled(config.expandAll?.close);
    let tg = null, tgPlain = null, tgFull = null;
    if (hasToggle) {
      tg = make("div", "tg");
      tg.setAttribute("role", "group");
      if (tocId) tg.setAttribute("aria-labelledby", tocId);
      tgPlain = make("button", "tgb tgp");
      tgPlain.type = "button";
      tgPlain.append(ctx.text("span", "", "expandAll.close"));
      tgFull = make("button", "tgb tgf");
      tgFull.type = "button";
      tgFull.append(ctx.text("span", "", "expandAll.open"));
      tg.append(tgPlain, tgFull);
      bar.append(tg);
    } else for (const p of ["expandAll.close", "expandAll.open"]) toShut(p);
    const scan = aria(make("div", "scan"));
    paper.append(scan);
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
        const groupsB = [];
        for (const row of chunk.split("\n")) {
          const kind = /^- /.test(row) ? "li" : SUB.test(row) ? "sub" : "p";
          const last = groupsB[groupsB.length - 1];
          if (last && last.kind === kind) last.rows.push(row);
          else groupsB.push({ kind, rows: [row] });
        }
        groupsB.forEach((g, gi) => {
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
    const triSvg = () => svg("ctri", "0 0 20 20", '<path d="M3 3H17L3 17Z"/><path d="M9 7.5 6 10.5M6 7.5H9V10.5"/>');
    const leaves = [];
    const crease = (lf, i) => {
      if (i > 0) lf.append(aria(make("i", `ce2 t ${i % 2 ? "dk1" : "hl1"}`)));
      lf.append(aria(make("i", `ce2 b ${i % 2 ? "hl1" : "dk1"}`)));
    };
    const plainFieldAt = clauses.findIndex(({ v }) => filled(v.plain));
    let wordsMarked = false;
    const wordsTpl = filled(config.wordsNote) ? String(config.wordsNote).trim() : "";
    const openCopy = filled(config.expandAll?.open) ? String(config.expandAll.open).trim() : "";
    const closeCopy = filled(config.expandAll?.close) ? String(config.expandAll.close).trim() : "";
    clauses.forEach(({ v: c, k }, i) => {
      const leaf = make("section", "leaf");
      leaf.id = `legal-clause-${i + 1}`;
      const lf = make("div", "lf");
      leaf.append(lf);
      lf.append(aria(make("i", "coolbg")));
      crease(lf, i);
      const shade = flat ? null : aria(make("i", "lshade"));
      if (shade) lf.append(shade);
      const stk = !flat ? aria(make("i", "stk")) : null;
      if (stk) leaf.append(stk);
      if (numKey !== "none") lf.append(aria(make("span", "lnum", num(i + 1))));
      const lhead = make("div", "lhead");
      const h3 = ctx.text("h3", "lt3", `clauses.${k}.title`);
      h3.id = `legal-title-${i + 1}`;
      lhead.append(h3, svg("tk", "0 0 12 12", `<path pathLength="1" d="${TICK_D}"/>`));
      lf.append(lhead);
      const col = make("div", "lcol");
      lf.append(col);
      if (filled(c.plain)) {
        if (filled(config.plainLabel)) {
          if (i === plainFieldAt) col.append(ctx.text("p", "pl", "plainLabel"));
          else {
            const t = aria(make("p", "pl", String(config.plainLabel).trim()));
            t.dataset.fieldCopy = "plainLabel";
            col.append(t);
          }
        }
        col.append(ctx.text("p", "plain", `clauses.${k}.plain`));
      } else {
        const t = ctx.text("span", "", `clauses.${k}.plain`);
        shut.append(t);
      }
      const corner = make("button", "corner");
      corner.type = "button";
      corner.id = `legal-corner-${i + 1}`;
      corner.setAttribute("aria-controls", `legal-body-${i + 1}`);
      corner.append(triSvg());
      const ids = { open: "", close: "", title: h3.id };
      if (openCopy) {
        const t = aria(make("span", "cto", openCopy));
        t.id = ids.open = `legal-cto-${i + 1}`;
        t.dataset.fieldCopy = "expandAll.open";
        corner.append(t);
      }
      if (closeCopy) {
        const t = aria(make("span", "ctc", closeCopy));
        t.id = ids.close = `legal-ctc-${i + 1}`;
        t.dataset.fieldCopy = "expandAll.close";
        corner.append(t);
      }
      if (wordsTpl) {
        if (openCopy || closeCopy) corner.append(aria(make("span", "cdot", "·")));
        const text = wordsTpl.replace(/{n}/g, fmt(wordsAbout(c.body)));
        let w;
        if (!wordsMarked) {
          w = ctx.mark(make("span", "cw", text), "wordsNote");
          wordsMarked = true;
        } else {
          w = make("span", "cw", text);
          w.dataset.fieldCopy = "wordsNote";
        }
        corner.append(aria(w));
      }
      col.append(corner);
      const rg = make("div", "rg");
      rg.id = `legal-body-${i + 1}`;
      rg.setAttribute("role", "region");
      rg.setAttribute("aria-labelledby", h3.id);
      const rc = ctx.mark(make("div", "rc"), `clauses.${k}.body`);
      const page = make("div", "page");
      if (filled(c.body)) buildBody(page, String(c.body));
      rc.append(page);
      rg.append(rc);
      col.append(rg);
      paper.append(leaf);
      const e = { k, i, leaf, lf, shade, stk, corner, rg, rc, page, on: false, seen: memo.seen.has(k), anims: [], ids };
      leaves.push(e);
      if (e.seen) leaf.classList.add("seen");
      scope.listen(corner, "click", () => {
        finishSweep();
        setOpen(e, !e.on, "anim", true);
      });
    });
    if (!wordsMarked) toShut("wordsNote");
    if (plainFieldAt < 0) toShut("plainLabel");
    const tabs = narrow ? [] : leaves.map((e) => {
      const a = make("a", "tab", fmt(e.i + 1, true));
      a.setAttribute("href", `#legal-clause-${e.i + 1}`);
      a.setAttribute("aria-labelledby", e.ids.title);
      tabsEl.append(a);
      scope.listen(a, "click", (ev) => {
        ev.preventDefault();
        goTo(e, false);
      });
      return a;
    });
    let endLeaf = null;
    const endFilled = ["text", "note"].some((key) => filled(config.contact?.[key])) || filled(config.contact?.cta?.text) || filled(config.backTop?.text);
    const endW = make("section", "leaf endw");
    endW.dataset.actBlock = "leave";
    let endShade = null, endLf = null;
    if (endFilled) {
      endLf = make("div", "lf endf");
      endW.append(endLf);
      endLf.append(aria(make("i", "coolbg")));
      crease(endLf, leaves.length);
      if (!flat) {
        endShade = aria(make("i", "lshade"));
        endLf.append(endShade);
      }
      const endBox = make("div", "endb");
      endLf.append(endBox);
      if (filled(config.contact?.text)) endBox.append(ctx.text("p", "ctext", "contact.text"));
      if (filled(config.contact?.note)) endBox.append(ctx.text("p", "cnote", "contact.note"));
      const acts = make("div", "acts");
      if (filled(config.contact?.cta?.text)) {
        const href = ctx.href("contact.cta.link");
        const a = make(href ? "a" : "span", "cta");
        if (href) a.setAttribute("href", href);
        a.append(ctx.text("span", "", "contact.cta.text"));
        acts.append(a);
      }
      if (filled(config.backTop?.text)) {
        const href = ctx.href("backTop.link");
        const a = make(href ? "a" : "span", "back");
        if (href) {
          a.setAttribute("href", href);
          scope.listen(a, "click", (ev) => {
            if (!href.startsWith("#")) return;
            const idv = href.slice(1);
            if (idv && idv !== "top" && idv !== chapter.id && document.getElementById(idv)) return;
            ev.preventDefault();
            h2.focus({ preventScroll: true });
            scrollTo(clamp(docTop(chapter), 0, maxScroll()), true);
          });
        }
        a.append(ctx.text("span", "", "backTop.text"));
        acts.append(a);
      }
      if (acts.childElementCount) endBox.append(acts);
      endLeaf = endW;
      paper.append(endW);
      endW.classList.add("tear");
    } else {
      for (const p of ["contact.text", "contact.note", "contact.cta.text", "backTop.text"]) toShut(p);
      const last = leaves[leaves.length - 1];
      if (last) {
        last.leaf.dataset.actBlock = "leave";
        last.leaf.classList.add("tear");
      }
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
    function anim(el, frames, options) {
      const a = el.animate(frames, { fill: "backwards", easing: WIPE_EASE, ...options });
      running.add(a);
      const done = () => running.delete(a);
      a.onfinish = done;
      a.oncancel = done;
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
    let enter = still || memo.played.has("head") ? "done" : "idle";
    function pendHead() {
      if (enter !== "idle") return;
      enter = "pend";
      for (const el of wipes) el.classList.add("pend");
    }
    function doneHead() {
      if (enter === "done") return;
      enter = "done";
      memo.played.add("head");
      for (const el of wipes) el.classList.remove("pend");
    }
    function wipeHeading(el, delay) {
      const w = el.offsetWidth, h = el.offsetHeight, lh = parseFloat(getComputedStyle(el).lineHeight) || h;
      const lines = clamp(Math.round(h / lh), 1, 4);
      if (lines < 2) {
        anim(el, [{ clipPath: "inset(-.3em 100% -.3em -.3em)" }, { clipPath: "inset(-.3em -.3em -.3em -.3em)" }], { duration: WIPE_MS, delay });
        return 1;
      }
      const total = WIPE_MS + (lines - 1) * WIPE_STEP, steps = 14, pad = 12, frames = [];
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
      anim(el, frames, { duration: total, delay, easing: "linear" });
      return lines;
    }
    function playHead() {
      if (enter === "idle") pendHead();
      if (enter !== "pend") return;
      enter = "run";
      memo.played.add("head");
      let at = 0;
      for (const el of wipes) {
        el.classList.remove("pend");
        if (el === h2) {
          at += wipeHeading(el, at) * WIPE_STEP;
          continue;
        }
        anim(el, [{ clipPath: "inset(-.3em 100% -.3em -.3em)" }, { clipPath: "inset(-.3em -.3em -.3em -.3em)" }], { duration: WIPE_MS, delay: at });
        at += WIPE_STEP;
      }
      scope.later(() => {
        if (enter === "run") {
          enter = "pend";
          doneHead();
        }
      }, at + WIPE_MS + 80);
    }
    if (enter === "idle" && !still) {
      const t0 = headW.getBoundingClientRect().top - originTop();
      if (t0 >= viewH()) pendHead();
      else doneHead();
    }
    const tracks = [];
    const track = (el, subject, build) => {
      if (el && !flat) tracks.push({ el, subject, build, anim: null, a: 0, b: 1 });
    };
    const timelines = /* @__PURE__ */ new Map();
    const timelineOf = (subject) => {
      let t = timelines.get(subject);
      if (!t) {
        t = new window.ViewTimeline({ subject, axis: "block" });
        timelines.set(subject, t);
      }
      return t;
    };
    scope.add(() => {
      for (const t of tracks) t.anim?.cancel();
    });
    let geo = null;
    const coverRange = (g, pa, pb) => [g.c0 + pa * (g.c1 - g.c0), g.c0 + pb * (g.c1 - g.c0)];
    const L3 = { l: [0, 0.4], lA: 10, r: [0, 0.6], rA: 72, shift: 0.09, lines: [0.06, 0.5], cross: [0.52, 0.96] };
    const L2 = { l: null, lA: 0, r: [0, 0.6], rA: 72, shift: 0.12, lines: [0.06, 0.5], cross: [0.52, 0.96] };
    const lay = np === 3 ? L3 : L2;
    const leftAngle = (p) => lay.l ? lay.lA * (1 - inOut(seg(p, lay.l[0], lay.l[1]))) : 0;
    const rightAngle = (p) => -lay.rA * (1 - inOut(seg(p, lay.r[0], lay.r[1])));
    if (folding) {
      track(sheet, coverW, (g) => ({
        kf: sample((p) => {
          if (p >= 1) return { transform: "none" };
          const t = flipEase(seg(p, 0, 0.35)), m = inOut(seg(p, lay.r[0], lay.r[1])), s = 0.97 + 0.03 * inOut(seg(p, 0.3, 1));
          return { transform: `perspective(1800px) rotateX(${(6 * (1 - t)).toFixed(3)}deg) translateX(${((g.shift || 0) * (1 - m)).toFixed(1)}px) scale(${s.toFixed(4)})` };
        }),
        range: [g.c0, g.c1]
      }));
      for (const pnl of panels) {
        if (pnl.role !== "fl" && pnl.role !== "fr") continue;
        const angle = pnl.role === "fl" ? leftAngle : rightAngle;
        track(pnl.fold, coverW, (g) => ({ kf: sample((p) => p >= 1 ? { transform: "none" } : { transform: `rotateY(${angle(p).toFixed(3)}deg)` }, 48), range: [g.c0, g.c1] }));
        for (const sh of pnl.shades) track(sh, coverW, (g) => ({ kf: sample((p) => ({ opacity: (0.5 * Math.abs(Math.sin(angle(p) * Math.PI / 180))).toFixed(4) }), 48), range: [g.c0, g.c1] }));
      }
      track(drop, coverW, (g) => ({
        kf: sample((p) => {
          const x1 = (np - 1) / np + Math.cos(rightAngle(p) * Math.PI / 180) / np;
          return { transform: `scaleX(${x1.toFixed(4)})` };
        }),
        range: [g.c0, g.c1]
      }));
    }
    const drawRange = (g, owner, a, b) => narrow ? (() => {
      const r = g.leafRange.get(owner);
      return r ? [r[0] + a * (r[1] - r[0]), r[0] + b * (r[1] - r[0])] : null;
    })() : coverRange(g, a, b);
    const ownerOf = (key) => panels.find((p) => p.key === key)?.fold;
    const span = (j, n, a, b, len) => {
      const step = n > 1 ? (b - a - len) / (n - 1) : 0;
      return [a + j * Math.min(step, len * 0.75), a + j * Math.min(step, len * 0.75) + len];
    };
    const LN = narrow || np < 2 ? [0.45, 1] : lay.lines, CR = narrow || np < 2 ? [0.45, 1] : lay.cross;
    lineSteps.forEach(([la, lb], j) => {
      const [a, b] = span(j, lineSteps.length, LN[0], LN[1], 0.14), mid = a + (b - a) * 0.52;
      for (const [el, pa, pb] of [[la, a, mid], [lb, mid, b]]) track(el, narrow ? ownerOf("ledger") : coverW, (g) => {
        const r = drawRange(g, ownerOf("ledger"), pa, pb);
        return r && { kf: sample((p) => ({ transform: `scaleX(${drawEase(p).toFixed(4)})` }), 10), range: r };
      });
    });
    neverSteps.forEach(([ring, s1, s2], j) => {
      const [a, b] = span(j, neverSteps.length, CR[0], CR[1], 0.24);
      const parts = [[ring, a, a + (b - a) * 0.56], [s1, a + (b - a) * 0.56, a + (b - a) * 0.78], [s2, a + (b - a) * 0.78, b]];
      for (const [el, pa, pb] of parts) track(el, narrow ? ownerOf("never") : coverW, (g) => {
        const r = drawRange(g, ownerOf("never"), pa, pb);
        return r && { kf: [{ opacity: 0 }, { opacity: 1 }], range: r };
      });
    });
    const flipFrames = (h, i) => {
      const A = narrow ? 58 : 74, P = narrow ? 1e3 : 1400, out = i % 2 === 1, Pk = out ? Math.max(P, 4.5 * h) : P;
      return sample((q) => {
        const e = flipEase(q);
        if (q >= 1) return { transform: "none" };
        return { transform: `perspective(${Math.round(Pk)}px) rotateX(${((out ? A : -A) * (1 - e)).toFixed(3)}deg)` };
      }, 30);
    };
    const shadeFrames = () => sample((q) => ({ opacity: (0.55 * (1 - flipEase(q))).toFixed(4) }), 16);
    const flipTargets = [
      ...leaves.map((e, i) => ({ subject: e.leaf, el: e.lf, shade: e.shade, i })),
      ...endLf ? [{ subject: endW, el: endLf, shade: endShade, i: leaves.length }] : []
    ];
    const rangeSubjects = [...flipTargets.map((f) => f.subject), ...narrow ? panels.map((p) => p.fold) : []];
    for (const f of flipTargets) {
      track(f.el, f.subject, (g) => {
        const r = g.leafRange.get(f.subject);
        return r && { kf: flipFrames(g.h.get(f.subject) || 400, f.i), range: r };
      });
      track(f.shade, f.subject, (g) => {
        const r = g.leafRange.get(f.subject);
        return r && { kf: shadeFrames(), range: r };
      });
    }
    track(progFill, paper, (g) => ({ kf: [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], range: [g.p0, g.p1] }));
    for (const e of leaves) track(e.stk, e.leaf, (g) => {
      const top = g.top.get(e.leaf);
      if (top === void 0) return null;
      const y = top - barH;
      return { kf: [{ transform: "translateY(-100%) scaleY(0)", offset: 0 }, { transform: "translateY(-100%) scaleY(1)", offset: 0.5 }, { transform: "translateY(-100%) scaleY(0)", offset: 1 }], range: [y - TICK_SPAN, y + TICK_SPAN] };
    });
    const kfKey = (kf) => JSON.stringify(kf);
    function applyTracks(g) {
      for (const t of tracks) {
        const out = t.build(g);
        if (!out) {
          t.anim?.cancel();
          t.anim = null;
          t.key = "";
          continue;
        }
        t.a = out.range[0];
        t.b = Math.max(out.range[1], t.a + 1);
        const key = out.key ?? kfKey(out.kf), same = key === t.key;
        t.key = key;
        if (sda) {
          const top = g.top.get(t.subject);
          if (top === void 0) {
            t.anim?.cancel();
            t.anim = null;
            t.key = "";
            continue;
          }
          const rs = `cover ${(t.a - top + g.vh).toFixed(1)}px`, re = `cover ${(t.b - top + g.vh).toFixed(1)}px`;
          if (t.anim) {
            try {
              if (!same) t.anim.effect.setKeyframes(out.kf);
              if (t.rs !== rs) t.anim.rangeStart = rs;
              if (t.re !== re) t.anim.rangeEnd = re;
            } catch {
              t.anim.cancel();
              t.anim = null;
            }
          }
          if (!t.anim) {
            try {
              t.anim = t.el.animate(out.kf, { timeline: timelineOf(t.subject), rangeStart: rs, rangeEnd: re, fill: "both", easing: "linear" });
            } catch {
              t.anim = null;
            }
          }
          t.rs = rs;
          t.re = re;
        } else {
          if (t.anim) {
            if (!same) t.anim.effect.setKeyframes(out.kf);
          } else {
            t.anim = t.el.animate(out.kf, { duration: 1e3, fill: "both", easing: "linear" });
            t.anim.pause();
          }
        }
      }
      if (!sda) drive();
    }
    function drive(y = pos()) {
      for (const t of tracks) if (t.anim) t.anim.currentTime = clamp((y - t.a) / (t.b - t.a)) * 1e3;
    }
    let short = false;
    function measure() {
      if (!scope.alive) return;
      const vh = viewH();
      short = vh < SHORT_VH;
      const barHeight = bar.offsetHeight;
      const tallBar = barHeight > vh / 2;
      chapter.classList.toggle("tall-bar", tallBar);
      barH = still || tallBar ? 0 : barHeight;
      const pin = pinned && !short;
      chapter.classList.toggle("pin", pin);
      let pinLen = 0, pinTop = 0;
      if (pin) {
        const sheetH = sheetPin.offsetHeight;
        pinLen = (np === 3 ? PIN3 : PIN2) * vh;
        pinTop = Math.max(72, (vh - sheetH) / 2);
        chapter.style.setProperty("--pinh", `${Math.round(sheetH + pinLen)}px`);
        chapter.style.setProperty("--pint", `${Math.round(pinTop)}px`);
      }
      const max = Math.max(0, maxScroll());
      const shift = sheet && folding ? Math.max(0, Math.min(lay.shift * sheet.offsetWidth, (chapter.clientWidth - sheet.offsetWidth) / 2 - 26)) : 0;
      const g = { vh, max, shift, top: /* @__PURE__ */ new Map(), h: /* @__PURE__ */ new Map(), leafRange: /* @__PURE__ */ new Map(), c0: 0, c1: 1, p0: 0, p1: 1, pinLen, pinTop };
      const keep = (el) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        g.top.set(el, r.top - originTop() + pos());
        g.h.set(el, r.height);
      };
      keep(chapter);
      keep(headW);
      keep(coverW);
      keep(paper);
      keep(bodyW);
      for (const p of panels) keep(p.fold);
      for (const e of leaves) keep(e.leaf);
      if (endLeaf) keep(endW);
      if (coverW) {
        const ct = g.top.get(coverW);
        if (pin) {
          g.c0 = ct - Math.round(pinTop);
          g.c1 = g.c0 + pinLen;
        } else {
          g.c0 = ct - 0.9 * vh;
          g.c1 = ct - 0.25 * vh;
        }
        if (g.c1 > max) {
          const d = g.c1 - max;
          g.c0 = Math.max(g.c0 - d, Math.min(g.c0, max - 1));
          g.c1 = max;
          if (g.c1 - g.c0 < 0.2 * vh) g.c0 = g.c1 - 0.2 * vh;
        }
      }
      for (const subject of rangeSubjects) {
        const top = g.top.get(subject);
        if (top === void 0) continue;
        let s0 = top - vh, s1 = top - LEAF_END * vh;
        if (s1 > max) {
          s1 = max;
          s0 = Math.min(s0, s1 - 0.25 * vh);
        }
        g.leafRange.set(subject, [s0, s1]);
      }
      const pt = g.top.get(paper), ph = g.h.get(paper);
      g.p0 = leaves[0] ? g.top.get(leaves[0].leaf) - barH : pt;
      g.p1 = Math.min(pt + ph - 2 * barH, max);
      if (g.p1 <= g.p0) g.p1 = g.p0 + 1;
      geo = g;
      applyTracks(g);
      discrete();
    }
    let measureQueued = false;
    const queueMeasure = () => {
      if (measureQueued || !scope.alive) return;
      measureQueued = true;
      scope.later(() => {
        measureQueued = false;
        measure();
      }, 0);
    };
    let curIndex = -2;
    function discrete(y = pos()) {
      if (!geo) return;
      const line = y + barH + hdrNow + 1;
      let cur = -1;
      leaves.forEach((e, i) => {
        const t = geo.top.get(e.leaf);
        if (t !== void 0 && t <= line) cur = i;
      });
      if (cur === curIndex) return;
      curIndex = cur;
      tabs.forEach((a, i) => {
        a.classList.toggle("cur", i === cur);
        if (i === cur) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    let hdrNow = 0, hdrEl = null;
    const setHdr = (v) => {
      const n = Math.round(clamp(v, 0, 0.3 * viewH()));
      if (n === hdrNow) return;
      hdrNow = n;
      chapter.style.setProperty("--k-hdr", `${n}px`);
    };
    const hdrShown = () => {
      if (!hdrEl || !hdrEl.isConnected) return 0;
      const cs = getComputedStyle(hdrEl);
      if (!/fixed|sticky/.test(cs.position) || cs.display === "none" || cs.visibility === "hidden") return 0;
      if (hdrEl.classList.contains("is-hidden")) return 0;
      return Math.max(0, hdrEl.offsetHeight);
    };
    function findHeader() {
      if (scroller || still) return;
      let found = document.querySelector(".dot-hd");
      if (!found && typeof document.elementsFromPoint === "function") {
        for (const el of document.elementsFromPoint(window.innerWidth / 2, 2)) {
          if (el === host || host.contains(el)) continue;
          for (let at = el; at && at !== document.documentElement; at = at.parentElement) {
            const cs = getComputedStyle(at);
            if (/fixed|sticky/.test(cs.position)) {
              const r = at.getBoundingClientRect();
              if (r.top <= 2 && r.height > 0 && r.height < 0.3 * window.innerHeight) found = at;
              break;
            }
          }
          if (found) break;
        }
      }
      if (found === hdrEl) {
        setHdr(hdrShown());
        return;
      }
      hdrEl = found;
      if (!hdrEl) {
        setHdr(0);
        return;
      }
      setHdr(hdrShown());
      if (typeof MutationObserver === "function") {
        const mo = new MutationObserver(() => {
          setHdr(hdrShown());
          scope.later(() => {
            if (!hdrEl) return;
            const r = hdrEl.getBoundingClientRect();
            const v = hdrShown();
            setHdr(v ? Math.min(v, Math.max(0, r.bottom)) || v : 0);
          }, 420);
        });
        mo.observe(hdrEl, { attributes: true, attributeFilter: ["class", "style", "hidden"] });
        scope.observe(mo);
      }
    }
    const memoOpen = () => {
      if (!still) memo.open = new Set(leaves.filter((e) => e.on).map((e) => e.k));
    };
    const labelCorner = (e) => {
      const lead = e.on ? e.ids.close : e.ids.open;
      e.corner.setAttribute("aria-labelledby", [lead, e.ids.title].filter(Boolean).join(" "));
    };
    function setOpen(e, on, how = "snap", byUser = false) {
      if (e.on === on && !e.rg.classList.contains("closing")) return;
      e.on = on;
      for (const a of e.anims) a.cancel();
      e.anims = [];
      e.rg.classList.remove("closing");
      e.leaf.classList.toggle("on", on);
      e.corner.setAttribute("aria-expanded", String(on));
      e.rg.inert = !on;
      labelCorner(e);
      for (const a of e.rc.querySelectorAll(on ? "a[data-href]" : "a[href]")) {
        if (on) {
          a.setAttribute("href", a.dataset.href);
          delete a.dataset.href;
        } else {
          a.dataset.href = a.getAttribute("href");
          a.removeAttribute("href");
        }
      }
      if (on && byUser && !e.seen) {
        e.seen = true;
        memo.seen.add(e.k);
        e.leaf.classList.add("seen");
      }
      memoOpen();
      if (how !== "anim" || flat) return;
      e.rg.classList.toggle("closing", !on);
      const fold = anim(e.page, [{ transform: `perspective(1200px) rotateX(${on ? -88 : 0}deg)` }, { transform: `perspective(1200px) rotateX(${on ? 0 : -88}deg)` }], { duration: on ? OPEN_MS : CLOSE_MS, easing: on ? OPEN_EASE : CLOSE_EASE });
      e.anims.push(fold);
      fold.addEventListener("finish", () => {
        if (e.anims.includes(fold)) e.rg.classList.remove("closing");
      }, { once: true });
    }
    let fullMode = false;
    function showMode() {
      if (!tg) return;
      tg.classList.toggle("full", fullMode);
      tgPlain.setAttribute("aria-pressed", String(!fullMode));
      tgFull.setAttribute("aria-pressed", String(fullMode));
    }
    const lineY = () => still ? 0 : barH + hdrNow;
    const anchorOf = () => {
      const y = originTop() + lineY();
      return leaves.find((e) => e.leaf.getBoundingClientRect().bottom > y + 1) || null;
    };
    const hold = (e, before) => {
      if (!e) return;
      const d = e.leaf.getBoundingClientRect().top - before;
      if (Math.abs(d) > 0.5) (scroller || window).scrollBy({ top: d, behavior: "instant" });
    };
    let sweep = null;
    function finishSweep() {
      if (!sweep) return;
      const s = sweep;
      sweep = null;
      for (const a of s.anims) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      s.done?.();
    }
    scope.add(() => {
      if (sweep) for (const a of sweep.anims) a.cancel();
    });
    function setMode(next, animate = true) {
      finishSweep();
      if (next === fullMode && leaves.every((e) => e.on === next)) {
        fullMode = next;
        showMode();
        return;
      }
      fullMode = next;
      memo.mode = next ? "full" : "plain";
      showMode();
      const targets = leaves.filter((e) => e.on !== next);
      const anchor = anchorOf(), before = anchor ? anchor.leaf.getBoundingClientRect().top : 0;
      if (!animate || flat || !targets.length) {
        for (const e of targets) setOpen(e, next, "snap");
        hold(anchor, before);
        return;
      }
      const vh = viewH(), top0 = lineY(), vTop = originTop();
      const y = (t) => next ? top0 + (vh - top0) * sweepEase(t) : vh - (vh - top0) * sweepEase(t);
      const tAt = (v) => {
        let lo = 0, hi = 1;
        for (let i = 0; i < 18; i++) {
          const m = (lo + hi) / 2;
          if (next ? y(m) < v : y(m) > v) lo = m;
          else hi = m;
        }
        return hi;
      };
      const anims = [];
      const run = (el, frames, opts) => {
        const a = el.animate(frames, opts);
        anims.push(a);
        running.add(a);
        a.onfinish = a.oncancel = () => running.delete(a);
        startLoop();
        return a;
      };
      if (next) {
        for (const e of targets) setOpen(e, true, "silent");
        hold(anchor, before);
        measure();
      }
      const seen = targets.map((e) => {
        const r = e.lf.getBoundingClientRect();
        return { e, top: r.top - vTop, bottom: r.bottom - vTop, pageTop: e.page.getBoundingClientRect().top - vTop, pageBottom: e.page.getBoundingClientRect().bottom - vTop };
      }).filter((s) => s.bottom > top0 && s.top < vh);
      const paperTop = paper.getBoundingClientRect().top - vTop;
      run(scan, sample((t) => ({ transform: `translateY(${(y(t) - paperTop).toFixed(1)}px)`, opacity: 1 }), 24), { duration: SWEEP_MS, easing: "linear" });
      for (const s of seen) {
        const h = s.bottom - s.top;
        run(s.e.lf.querySelector(".coolbg"), sample((t) => ({ clipPath: `inset(0 0 ${(h - clamp(y(t) - s.top, 0, h)).toFixed(1)}px 0)` }), 24), { duration: SWEEP_MS, easing: "linear", fill: "both" });
        if (next) {
          const d = tAt(s.pageTop) * SWEEP_MS;
          run(s.e.page, [{ transform: "perspective(1200px) rotateX(-88deg)" }, { transform: "perspective(1200px) rotateX(0deg)" }], { duration: OPEN_MS, delay: d, easing: OPEN_EASE, fill: "backwards" });
        } else {
          const d = tAt(Math.min(s.pageBottom, vh)) * SWEEP_MS;
          run(s.e.page, [{ transform: "perspective(1200px) rotateX(0deg)" }, { transform: "perspective(1200px) rotateX(-88deg)" }], { duration: CLOSE_MS, delay: d, easing: CLOSE_EASE, fill: "forwards" });
        }
      }
      const done = () => {
        if (!next) {
          const a2 = anchorOf(), b2 = a2 ? a2.leaf.getBoundingClientRect().top : 0;
          for (const e of targets) setOpen(e, false, "snap");
          hold(a2, b2);
        }
        for (const a of anims) a.cancel();
        measure();
      };
      sweep = { anims, done };
      const total = next ? SWEEP_MS + OPEN_MS : SWEEP_MS + CLOSE_MS;
      const mine = sweep;
      scope.later(() => {
        if (sweep !== mine) return;
        sweep = null;
        done();
      }, total + 20);
    }
    if (tg) {
      scope.listen(tgPlain, "click", () => setMode(false));
      scope.listen(tgFull, "click", () => setMode(true));
    }
    function applyDefault() {
      finishSweep();
      fullMode = still || openMode === "all";
      for (const e of leaves) setOpen(e, still || openMode === "all" || openMode === "first" && e.i === 0, "snap");
      showMode();
    }
    fullMode = still ? true : memo.mode ? memo.mode === "full" : openMode === "all";
    const startOn = leaves.map((e) => still ? true : memo.open ? memo.open.has(e.k) : openMode === "all" || openMode === "first" && e.i === 0);
    leaves.forEach((e, n) => {
      e.on = !startOn[n];
      setOpen(e, startOn[n], "snap");
    });
    showMode();
    let pending = null, arriveTimer = null, gliding = false, stillY = null, flash = null;
    scope.add(() => flash?.cancel());
    function arrive() {
      if (!pending) return;
      const { e, pulse } = pending;
      pending = null;
      gliding = false;
      stillY = null;
      arriveTimer?.();
      arriveTimer = null;
      prevY = eventY = pos();
      lastEventAt = performance.now();
      if (pulse) e.corner.focus({ preventScroll: true });
      update(false);
      if (still || lite || !pulse) return;
      flash?.cancel();
      const angle = e.on ? 180 : 0;
      flash = e.corner.querySelector(".ctri").animate([
        { transform: `rotate(${angle}deg) scale(1)` },
        { transform: `rotate(${angle}deg) scale(1.4)`, offset: 0.35 },
        { transform: `rotate(${angle}deg) scale(1)` }
      ], { duration: FLASH_MS, easing: "ease-in-out" });
    }
    const targetY = (e) => clamp(docTop(e.leaf) - (barH + hdrNow + 24), 0, maxScroll());
    function goTo(e, pulse, smooth = true) {
      finishSweep();
      if (pulse) setOpen(e, true, "snap", true);
      const y = targetY(e);
      pending = { e, pulse };
      if (still || !smooth || Math.abs(pos() - y) < 2) {
        scrollTo(y, false);
        update(true);
        arrive();
        return true;
      }
      gliding = true;
      stillY = null;
      scrollTo(y, true);
      arriveTimer?.();
      arriveTimer = scope.later(arrive, ARRIVE_CAP);
      return true;
    }
    const hashIndex = (hash) => {
      const m = /^#legal-clause-(\d{1,2})$/.exec(String(hash || ""));
      return m ? Number(m[1]) - 1 : -1;
    };
    function fromHash() {
      const hash = location.hash || "";
      if (!hash || hash === memo.hash) return;
      const i = hashIndex(hash);
      if (i < 0 || !leaves[i]) return;
      memo.hash = hash;
      goTo(leaves[i], true);
    }
    scope.listen(window, "hashchange", fromHash);
    scope.listen(scroller || window, "scrollend", () => {
      if (pending) arrive();
    });
    scope.listen(paper, "click", (ev) => {
      const a = ev.target?.closest?.('.page a[href^="#legal-clause-"]');
      if (!a) return;
      const i = hashIndex(a.getAttribute("href"));
      if (i < 0 || !leaves[i]) return;
      ev.preventDefault();
      goTo(leaves[i], true);
    });
    function update(instant) {
      const vh = viewH();
      if (enter !== "done") {
        const r = headW.getBoundingClientRect(), t = r.top - originTop(), b = r.bottom - originTop();
        if (instant && (b < 0 || t < vh)) doneHead();
        else if (enter !== "run" && (t < TRIGGER * vh || t < vh && pos() >= maxScroll() - 2) && b > 0) {
          if (lite) doneHead();
          else playHead();
        } else if (enter !== "run" && b <= 0) doneHead();
        else if (t < PREP * vh) pendHead();
      }
      if (instant) finishAll();
    }
    let frameQueued = false;
    const onFrame = () => {
      frameQueued = false;
      if (!sda) drive(eventY);
      discrete(eventY);
    };
    let prevY = pos(), eventY = prevY, lastEventAt = performance.now();
    scope.listen(window, "scroll", (ev) => {
      if (scroller && ev.target !== scroller) return;
      const y = pos(), jump = !gliding && Math.abs(y - prevY) > JUMP * viewH();
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (!frameQueued) {
        frameQueued = true;
        scope.frame(onFrame);
      }
      if (enter !== "done") update(jump);
    }, { passive: true, capture: true });
    const poll = () => {
      const now = performance.now(), y = pos();
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        lastEventAt = now;
        update(true);
        onFrame();
      } else if (running.size && now - lastFrame > STALL) finishAll();
      if (pending) {
        if (stillY !== null && Math.abs(stillY - y) < 0.5 && now - lastEventAt > POLL) arrive();
        else stillY = y;
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const modeChanged = () => modeOf(widthNow()) !== mode;
    scope.listen(window, "beforeprint", () => {
      finishSweep();
      doneHead();
      finishAll();
      for (const t of tracks) {
        t.anim?.cancel();
        t.anim = null;
        t.key = "";
      }
    });
    scope.listen(window, "afterprint", () => queueMeasure());
    scope.listen(window, "resize", () => {
      if (modeChanged()) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      findHeader();
      queueMeasure();
    });
    if (typeof ResizeObserver === "function") {
      let lastW = -1;
      const watch = new ResizeObserver(() => {
        const w = chapter.clientWidth;
        if (lastW >= 0 && w !== lastW && modeChanged()) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        lastW = w;
        queueMeasure();
      });
      watch.observe(chapter);
      watch.observe(document.documentElement);
      if (scroller) watch.observe(scroller);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) queueMeasure();
    });
    measure();
    findHeader();
    scope.later(findHeader, 700);
    update(false);
    if (location.hash && location.hash !== memo.hash && hashIndex(location.hash) >= 0) scope.later(fromHash, 80);
    function settle() {
      pending = null;
      gliding = false;
      stillY = null;
      arriveTimer?.();
      arriveTimer = null;
      flash?.cancel();
      flash = null;
      finishSweep();
      doneHead();
      finishAll();
    }
    const coverPos = (p) => {
      if (!coverW) return docTop(chapter);
      measure();
      if (narrow) {
        const last = panels[panels.length - 1];
        const r = geo.leafRange.get(last.fold);
        return r ? r[0] + p * (r[1] - r[0]) : docTop(coverW);
      }
      if (np === 1 || flat) return docTop(coverW) - (flat ? 0.12 : 0.25) * viewH();
      return geo.c0 + p * (geo.c1 - geo.c0);
    };
    function posFor(key) {
      const vh = viewH(), bottom = docTop(chapter) + chapter.offsetHeight;
      let y;
      if (key === "head") y = docTop(chapter);
      else if (key === "top") y = coverPos(1);
      else if (key === "fold") {
        y = coverPos(0);
      } else if (key === "body") y = docTop(paper) - 0.08 * vh;
      else if (key === "open") y = leaves[0] ? docTop(leaves[0].leaf) - (barH + 24) : docTop(paper);
      else y = docTop(endLeaf || leaves[leaves.length - 1]?.leaf || paper) - 0.3 * vh;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      settle();
      if (key === "open" && !still) {
        fullMode = false;
        for (const e of leaves) setOpen(e, e.i === 0 || e.i === 2, "snap");
        showMode();
      } else applyDefault();
      measure();
      const y = posFor(key);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    function reveal(path) {
      const key = String(path || "");
      settle();
      let y;
      const m = /^clauses\.(\d+)\.(\w+)/.exec(key);
      if (m) {
        const e = leaves.find((x) => x.k === Number(m[1])) || leaves[0];
        if (e && m[2] === "body") setOpen(e, true, "snap");
        measure();
        y = e ? targetY(e) : docTop(paper);
      } else if (/^(expandAll|tocTitle)/.test(key)) {
        measure();
        y = docTop(paper) - 0.1 * viewH();
      } else if (/^(wordsNote|plainLabel)/.test(key)) {
        measure();
        y = leaves[0] ? targetY(leaves[0]) : docTop(paper);
      } else if (/^(contact|backTop)/.test(key)) y = posFor("end");
      else if (/^(summary|ledger|never|glanceTitle|neverTitle|ledgerTitle|ledgerCols|summaryTitle)/.test(key) && coverW) y = coverPos(1);
      else y = docTop(chapter);
      y = clamp(y, 0, maxScroll());
      scrollTo(y, false);
      prevY = eventY = pos();
      lastEventAt = performance.now();
      update(true);
      onFrame();
    }
    return {
      reveal,
      locate,
      refresh() {
        measure();
        update(false);
      }
    };
  }

  // components/fold-glance-legal-text/src/index.js
  var defaults = {
    "eyebrow": "The small print",
    "heading": "Privacy, in plain words",
    "updated": {
      "label": "Last updated",
      "date": "2 November 2026"
    },
    "effective": {
      "label": "In effect from",
      "date": "1 December 2026"
    },
    "intro": "What we keep when you order refills from Pebblewick, why we keep it, and how to get it back or gone.",
    "note": "Sample text for a small business website. Replace it with your own policy and have a professional check it before you publish.",
    "glanceTitle": "At a glance",
    "summaryTitle": "The short version",
    "summary": [
      {
        "text": "We ask only for what it takes to fill and post your order."
      },
      {
        "text": "Your details stay with us and the few services that help us ship."
      },
      {
        "text": "Write to us and we'll show you, fix or delete what we hold."
      }
    ],
    "ledgerTitle": "What we keep, and for how long",
    "ledgerCols": {
      "item": "What",
      "keep": "How long"
    },
    "ledger": [
      {
        "item": "Name and address",
        "keep": "Six years, for the accounts"
      },
      {
        "item": "Order history",
        "keep": "Six years, for the accounts"
      },
      {
        "item": "Email for receipts",
        "keep": "Until you close your account"
      },
      {
        "item": "Newsletter sign-up",
        "keep": "Until you unsubscribe"
      }
    ],
    "neverTitle": "What we never do",
    "never": [
      {
        "text": "We never sell or rent your details."
      },
      {
        "text": "We never track you across other websites."
      },
      {
        "text": "We never see your full card number."
      }
    ],
    "tocTitle": "Sections",
    "plainLabel": "In short",
    "wordsNote": "About {n} words",
    "expandAll": {
      "open": "Full text",
      "close": "Plain words"
    },
    "clauses": [
      {
        "title": "Who we are",
        "plain": "Three people, one warehouse, one policy.",
        "body": 'Pebblewick Refillery is a small refill shop run from Unit 4, Mill Yard, by Ada, Sol and Rhiannon. When this policy says "we" or "us", it means the three of us.\n\nIt covers what you share with us through this website, by email, and when you post bottles back for a refill.'
      },
      {
        "title": "What we ask for",
        "plain": "Just enough to fill and post your order.",
        "body": "When you order or sign up, we ask for:\n\n- Your name, email address and delivery address\n- What you order and how often you want it\n- Anything you choose to tell us, such as a safe place to leave a parcel\n\n**Payments.** Your card details go straight to our payment provider. We only see the last four digits and whether the payment went through."
      },
      {
        "title": "Why we need it",
        "plain": "To get your refills to you, not to sell you things.",
        "body": "We use your details to pack and post your order, send your receipt, remind you before a repeat order goes out and answer you when you write to us.\n\nOur newsletter only goes to people who tick the box for it, and every issue has a one-click unsubscribe link."
      },
      {
        "title": "Who else sees it",
        "plain": "Three services that keep the shop running. Nobody buys your data.",
        "body": "We share your details only with the services that help us run the shop, and only what each one needs:\n\n(a) our shop platform, which keeps your orders;\n(b) our payment provider, which handles your card;\n(c) our courier, which needs your name and address to deliver.\n\nWe will share your details with anyone else only if the law requires us to."
      },
      {
        "title": "Cookies",
        "plain": "A few small files to keep your basket, and counting only if you say yes.",
        "body": "**Cookies we need.** Our shop uses a few small files to remember what's in your basket.\n\n**Counting visits.** If you say yes on the cookie banner, we also count how many people look at each page. You can change your answer at any time from the Cookie settings link at the foot of every page."
      },
      {
        "title": "How long we keep it",
        "plain": "Orders: six years, for the accounts. Everything else: as short as we can.",
        "body": "We keep order and payment records for six years, because our accountant and the tax office ask us to. Emails and newsletter details are deleted once we no longer need them, or straight away if you ask."
      },
      {
        "title": "Your rights",
        "plain": "Ask, and we'll show it, fix it or delete it.",
        "body": "You can ask us for a copy of what we hold about you, ask us to correct it or delete it, or ask us to stop emailing you. Write to hello@pebblewick.example and we will answer within 30 days.\n\nIf you are not happy with our answer, you can also complain to the data protection authority where you live."
      },
      {
        "title": "If this policy changes",
        "plain": "New dates at the top, and an email if it matters.",
        "body": "If we change this policy, we will put the new version on this page and change the dates at the top. If a change affects how we use your details, we will also email customers with a repeat order."
      }
    ],
    "contact": {
      "text": "Still have questions?",
      "note": "Rhiannon looks after privacy at Pebblewick and usually replies within two working days.",
      "cta": {
        "text": "hello@pebblewick.example",
        "link": "mailto:hello@pebblewick.example"
      }
    },
    "backTop": {
      "text": "Back to top ↑",
      "link": "#legal-top"
    },
    "style": {
      "paper": "#e8e3d8",
      "ink": "#1b1f2b",
      "muted": "#565b67",
      "line": "#c9bfac",
      "accent": "#2c4fb8",
      "accentInk": "#ffffff",
      "card": "#fcf8ef",
      "open": "#eaf0f5",
      "yes": "#2f7d4f",
      "no": "#b8401f",
      "base": "#f8f6f1",
      "text": "#1b1d1c",
      "subtle": "#5b5f5c",
      "rule": "#dcd8cf",
      "highlight": "#2f6b4f"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 3,
      "numbering": "01",
      "open": "first",
      "shadow": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-fold-glance-legal-text",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "updated.label", "maxLength": 20 }, { "path": "updated.date", "maxLength": 32 }, { "path": "effective.label", "maxLength": 20 }, { "path": "effective.date", "maxLength": 32 }, { "path": "intro", "maxLength": 240 }, { "path": "note", "maxLength": 160 }, { "path": "glanceTitle", "maxLength": 24 }, { "path": "summaryTitle", "maxLength": 24 }, { "path": "summary.0.text", "maxLength": 120 }, { "path": "summary.1.text", "maxLength": 120 }, { "path": "summary.2.text", "maxLength": 120 }, { "path": "ledgerTitle", "maxLength": 40 }, { "path": "ledgerCols.item", "maxLength": 20 }, { "path": "ledgerCols.keep", "maxLength": 20 }, { "path": "ledger.0.item", "maxLength": 40 }, { "path": "ledger.0.keep", "maxLength": 48 }, { "path": "ledger.1.item", "maxLength": 40 }, { "path": "ledger.1.keep", "maxLength": 48 }, { "path": "ledger.2.item", "maxLength": 40 }, { "path": "ledger.2.keep", "maxLength": 48 }, { "path": "ledger.3.item", "maxLength": 40 }, { "path": "ledger.3.keep", "maxLength": 48 }, { "path": "neverTitle", "maxLength": 32 }, { "path": "never.0.text", "maxLength": 80 }, { "path": "never.1.text", "maxLength": 80 }, { "path": "never.2.text", "maxLength": 80 }, { "path": "tocTitle", "maxLength": 24 }, { "path": "plainLabel", "maxLength": 24 }, { "path": "expandAll.open", "maxLength": 20 }, { "path": "expandAll.close", "maxLength": 20 }, { "path": "clauses.0.title", "maxLength": 70, "required": true }, { "path": "clauses.0.body", "maxLength": 3e3, "required": true }, { "path": "clauses.0.plain", "maxLength": 160 }, { "path": "clauses.1.title", "maxLength": 70, "required": true }, { "path": "clauses.1.body", "maxLength": 3e3, "required": true }, { "path": "clauses.1.plain", "maxLength": 160 }, { "path": "clauses.2.title", "maxLength": 70, "required": true }, { "path": "clauses.2.body", "maxLength": 3e3, "required": true }, { "path": "clauses.2.plain", "maxLength": 160 }, { "path": "clauses.3.title", "maxLength": 70, "required": true }, { "path": "clauses.3.body", "maxLength": 3e3, "required": true }, { "path": "clauses.3.plain", "maxLength": 160 }, { "path": "clauses.4.title", "maxLength": 70, "required": true }, { "path": "clauses.4.body", "maxLength": 3e3, "required": true }, { "path": "clauses.4.plain", "maxLength": 160 }, { "path": "clauses.5.title", "maxLength": 70, "required": true }, { "path": "clauses.5.body", "maxLength": 3e3, "required": true }, { "path": "clauses.5.plain", "maxLength": 160 }, { "path": "clauses.6.title", "maxLength": 70, "required": true }, { "path": "clauses.6.body", "maxLength": 3e3, "required": true }, { "path": "clauses.6.plain", "maxLength": 160 }, { "path": "clauses.7.title", "maxLength": 70, "required": true }, { "path": "clauses.7.body", "maxLength": 3e3, "required": true }, { "path": "clauses.7.plain", "maxLength": 160 }, { "path": "contact.text", "maxLength": 48 }, { "path": "contact.note", "maxLength": 140 }, { "path": "contact.cta.text", "maxLength": 40 }, { "path": "backTop.text", "maxLength": 20 }, { "path": "wordsNote", "maxLength": 32 }],
    links: [{ "path": "contact.cta.link", "maxLength": 600 }, { "path": "backTop.link", "maxLength": 600 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
