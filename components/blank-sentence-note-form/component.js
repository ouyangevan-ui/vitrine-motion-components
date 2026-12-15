/*! blank-sentence-note-form · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var BlankSentenceNoteForm = (() => {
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

  // components/blank-sentence-note-form/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/blank-sentence-note-form/src/runtime/scope.js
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

  // components/blank-sentence-note-form/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/blank-sentence-note-form/src/runtime/media.js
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

  // components/blank-sentence-note-form/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/blank-sentence-note-form/src/runtime/form.js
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

  // components/blank-sentence-note-form/src/runtime/element.js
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

  // components/blank-sentence-note-form/src/runtime/ease.js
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
  var outBack = (amount = 1.4) => (t) => {
    const u = t - 1;
    return 1 + u * u * ((amount + 1) * u + amount);
  };

  // components/blank-sentence-note-form/src/effect.js
  var SPANS = [["head", 0, 0.4], ["sentence", 0.4, 1.2], ["send", 1.2, 1.75]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { note: ["sentence", 0.5], filled: ["sentence", 0.55], sent: ["sentence", 0.6], failed: ["send", 0.5], download: ["send", 0.6] };
  var SAMPLE = { name: "Mara", topic: "wedding flowers", when: "mid-June", email: "mara@example.com" };
  var RISE_MS = 380;
  var SWAP_MS = 200;
  var DOT_MS = 200;
  var FOLD_MS = 200;
  var FLY_MS = 560;
  var TRAIL_OUT = 400;
  var PM_MS = 260;
  var EXIT_MS = 220;
  var EXIT_STEP = 40;
  var THANKS_MS = 360;
  var SHAKE_MS = 360;
  var STATUS_MS = 240;
  var POLL = 150;
  var STALL = 100;
  var ENTER_FROM = 1;
  var ENTER_TO = 0.72;
  var BTN_TO = 0.8;
  var EXIT_FROM = 0.2;
  var EXIT_TO = -0.04;
  var DROP = outBack(1.6);
  var SETTLE = outBack(1.2);
  var TILT = [1, -0.7, 0.55, -1, 0.85, -0.45, 0.7, -0.9];
  var RISE_EASE = "cubic-bezier(.2,.7,.2,1)";
  var LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
  var FLY_EASE = "cubic-bezier(.3,.1,.3,1)";
  var EXIT_EASE = "cubic-bezier(.5,0,.75,0)";
  var DEF = {
    paper: "#f6efe4",
    ink: "#2b1d16",
    muted: "#6b5a4e",
    rule: "#8f7f70",
    accent: "#3b47c4",
    accent2: "#e8833a",
    tint: "#e3ddea",
    surface: "#fffaf2",
    danger: "#b3261e",
    base: "#f4f1ea",
    text: "#1e1c19",
    subtle: "#5d5850",
    highlight: "#2e6b55"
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
  var lift2 = (colour, a, b, min) => lift(lift(colour, a, min), b, min);
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  var lower = (v) => String(v ?? "").trim().toLowerCase();
  var rotateHue = (rgb, deg) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    h = (h + deg + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c / 2;
    const [a1, a2, a3] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [a1, a2, a3].map((v) => (v + m) * 255);
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const theme = palette === "theme";
    const pg = get(theme ? "base" : "paper");
    const dark = luminance(pg) < 0.18;
    let tx;
    if (theme) tx = lift(get("text"), pg, 7);
    else {
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text"), get("base")]), pg, 7);
    }
    const m0 = get(theme ? "subtle" : "muted");
    let mu = contrast(m0, pg) >= 4.5 && sameSide(m0, pg, tx) && contrast(m0, pg) < contrast(tx, pg) ? m0 : mixRgb(tx, pg, 0.6);
    mu = lift(mu, pg, 4.5);
    const r0 = get("rule");
    const rl = lift(within(r0, pg, 3, 6.5) && sameSide(r0, pg, tx) ? r0 : mixRgb(tx, pg, 0.45), pg, 3);
    let a0 = get(theme ? "highlight" : "accent");
    if (contrast(a0, pg) < 1.5) a0 = lift(a0, pg, 4.5);
    let ac = lift(a0, pg, 4.5);
    const t0 = get("tint");
    let tn = !theme && within(t0, pg, 1.03, 1.9) && sameSide(t0, pg, tx) ? t0 : mixRgb(ac, pg, dark ? 0.22 : 0.14);
    if (contrast(ac, tn) < 4.5) tn = mixRgb(tx, pg, 0.08);
    if (contrast(ac, tn) < 4.5) ac = lift2(ac, tn, pg, 4.5);
    const s0 = get("surface");
    const sf = !theme && within(s0, pg, 1.01, 1.5) && !sameSide(s0, pg, tx) ? s0 : mixRgb(WHITE, pg, dark ? 0.08 : 0.6);
    const pm = lift(ac, sf, 4.5);
    const d0 = rgbOf(style.danger);
    const customD = d0 && lower(style.danger) !== DEF.danger && lower(style.danger) !== lower(style.highlight) && lower(style.danger) !== lower(style.accent);
    const dg = lift(customD ? d0 : rgbOf(dark ? "#ff8a73" : "#b3261e"), pg, 4.5);
    const q0 = get("accent2");
    const sameAsAccent = lower(style.accent2) === lower(style.accent) || lower(style.accent2) === lower(style.highlight);
    const a2 = (!theme || !sameAsAccent && lower(style.accent2) !== DEF.accent2) && !sameAsAccent && contrast(q0, tn) >= 1.25 ? q0 : rotateHue(ac, 150);
    const oa = lift(best(ac, [pg, tx]), ac, 4.5);
    let hv = mixRgb(tx, ac, 0.14);
    if (contrast(oa, hv) < 4.5) hv = mixRgb(pg, ac, 0.14);
    if (contrast(oa, hv) < 4.5) hv = ac;
    const tv = lift(tx, sf, 4.5);
    return {
      pg: hexOf(pg),
      tx: hexOf(tx),
      mu: hexOf(mu),
      rl: hexOf(rl),
      ac: hexOf(ac),
      tn: hexOf(tn),
      sf: hexOf(sf),
      pm: hexOf(pm),
      dg: hexOf(dg),
      a2: hexOf(a2),
      oa: hexOf(oa),
      hv: hexOf(hv),
      tv: hexOf(tv),
      scheme: dark ? "dark" : "light"
    };
  }
  var ARROW = '<svg class="arw" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="a1" d="M4.5 12h14"/><path class="a2" d="M13 6.5l5.5 5.5-5.5 5.5"/></svg>';
  var PLANE = '<svg viewBox="-13 -13 26 26" aria-hidden="true" focusable="false"><path class="pw" d="M-11 -7.5 12 0-11 7.5-5.5 0Z"/><path class="pc" d="M-5.5 0H12"/></svg>';
  var ART = '<svg viewBox="0 0 92 122" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><path class="sun" d="M24 74a22 22 0 0 1 44 0Z"/>' + [84, 96, 108].map((y) => `<path class="wave" d="M-6 ${y}q8-6 16 0t16 0t16 0t16 0t16 0t16 0t16 0"/>`).join("") + "</svg>";
  var RINGS = '<svg viewBox="0 0 76 76" aria-hidden="true" focusable="false"><circle cx="38" cy="38" r="36" pathLength="1" stroke-width="1.5"/><circle cx="38" cy="38" r="31" pathLength="1" stroke-width="1"/></svg>';
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var ST = (s) => `:is(.fm[data-look="${s}"],.fm:not([data-look])[data-form-state="${s}"])`;
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;overflow:hidden;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  --fs:calc(clamp(30px,3.5cqi,52px) * var(--k-z));
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--rule)}
.wrap{position:relative;max-inline-size:1100px;border:0 solid var(--accent);border-left-color:var(--accent2);border-right-color:var(--tint);border-bottom-color:var(--surface)}
.stage{position:relative;border:0 solid var(--danger);border-left-color:var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle)}
.sr{position:absolute;inline-size:1px;block-size:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none;font-size:1px;line-height:1px}
.meas{position:absolute;left:0;top:0;visibility:hidden;white-space:pre;pointer-events:none}
.snap,.snap *{transition:none!important}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}


.head{position:relative;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:10px 32px;inline-size:70%;margin:0 0 calc(40px * var(--k-d));
  border:0 solid var(--highlight)}
.eyebrow{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ac);overflow-wrap:anywhere}
.intro{margin:0;max-inline-size:36ch;font:400 17px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.head .intro:only-child{margin-left:auto}


.stamp{position:absolute;z-index:2;top:2px;right:20px;inline-size:120px;aspect-ratio:4/5;transform:rotate(-4deg);pointer-events:none;--pf:10px;--pr:3.2px;--pi:6px;--ai:14px}
.paper{position:absolute;inset:0;background:var(--k-sf);color:var(--k-tx);
  -webkit-mask:radial-gradient(circle var(--pr) at calc(var(--pf) / 2) calc(var(--pf) / 2),transparent 96%,currentColor) calc(var(--pf) / -2) calc(var(--pf) / -2)/var(--pf) var(--pf),
    linear-gradient(currentColor 0 0) var(--pi) var(--pi)/calc(100% - 2 * var(--pi)) calc(100% - 2 * var(--pi)) no-repeat;
  mask:radial-gradient(circle var(--pr) at calc(var(--pf) / 2) calc(var(--pf) / 2),transparent 96%,currentColor) calc(var(--pf) / -2) calc(var(--pf) / -2)/var(--pf) var(--pf),
    linear-gradient(currentColor 0 0) var(--pi) var(--pi)/calc(100% - 2 * var(--pi)) calc(100% - 2 * var(--pi)) no-repeat}
.frame{position:absolute;inset:calc(var(--ai) - 4px);border:1px solid var(--k-rl)}
.art,.simg{position:absolute;inset:var(--ai);overflow:hidden}
.art{background:var(--k-tn)}
.art svg{position:absolute;inset:0;inline-size:100%;block-size:100%}
.sun{fill:var(--k-a2)}
.wave{fill:none;stroke:var(--k-ac);stroke-width:3;stroke-linecap:round}
.simg img{inline-size:100%;block-size:100%;object-fit:cover}
.sval{position:absolute;right:var(--ai);bottom:var(--ai);padding:3px 4px 2px;background:var(--k-sf);font:500 11px/1 ${MONO};color:var(--k-tv);white-space:nowrap}
.pm{position:absolute;left:-14px;bottom:-20px;z-index:1;display:grid;place-content:center;justify-items:center;gap:2px;inline-size:76px;block-size:76px;border-radius:50%;
  background:var(--k-sf);color:var(--k-pm);transform:rotate(-12deg);clip-path:inset(50%)}
.stamped .pm{clip-path:none}
.pm svg{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible}
.pm circle{fill:none;stroke:currentColor;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .36s ${LINE_EASE}}
.stamped .pm circle{stroke-dashoffset:0}
.pmt,.pmd{position:relative;font:500 9px/1.15 ${MONO};letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}
.pmd{font-size:8px;letter-spacing:0}

.pmt{max-inline-size:50px;white-space:normal;text-align:center}


.fm{position:relative;margin:0}
.fm[hidden]{display:none!important}
.sheet{display:grid;max-inline-size:100%}
.has-stamp .sheet,.has-stamp.dl .alt{max-inline-size:calc(100% - 160px)}
.side,.rcpt{grid-area:1/1;min-inline-size:0}
.sheet[data-view="side"] .rcpt,.sheet[data-view="rcpt"] .side{clip-path:inset(0 0 100% 0);pointer-events:none}
.sent{margin:0;font:400 var(--fs)/1.9 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word}
.w{display:inline-block;max-inline-size:100%;overflow-wrap:anywhere}
.blank{position:relative;display:inline-flex;flex-direction:column;vertical-align:baseline;max-inline-size:100%;margin-inline:.04em;line-height:1.3;cursor:text}
.bx{position:relative;display:flex;max-inline-size:100%}
.inp{position:relative;z-index:1;flex:none;inline-size:5ch;max-inline-size:100%;block-size:1.3em;margin:0;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;
  font:inherit;line-height:1.3;color:var(--k-ac);caret-color:var(--k-ac);-webkit-appearance:none;appearance:none;text-overflow:clip;
  transition:width .12s ease-out,color .2s ease,box-shadow .2s ease,background-color 600000s 600000s}
.inp::placeholder,.ta::placeholder{color:var(--k-mu);opacity:1;font-style:italic}
.root .inp:focus,.root .ta:focus{outline:none;box-shadow:inset 0 -2px 0 var(--k-ac)}
.inp:-webkit-autofill,.ta:-webkit-autofill{-webkit-text-fill-color:var(--k-ac)}
.hl{position:absolute;left:-.06em;right:-.06em;bottom:.16em;block-size:.7em;background:var(--k-tn);transform:scaleX(0);transform-origin:left center;transition:transform .18s ease;pointer-events:none}
.blank:focus-within .hl,.pblank:focus-within .hl{transform:scaleX(1);transition:transform .24s ${LINE_EASE}}
.trk{position:absolute;left:0;right:0;bottom:0;block-size:3px;overflow:hidden;pointer-events:none}
.ul,.uf,.ue{position:absolute;left:0;bottom:0;inline-size:100%;transform-origin:left center}
.ul{block-size:2px;background:var(--k-rl);transition:background-color .2s ease}
.blank:focus-within .ul{background:var(--k-ac)}
.uf{block-size:2px;background:linear-gradient(90deg,transparent 0 30%,var(--k-ac) 30% 70%,transparent 70%);transform:translateX(-101%)}
.ue{block-size:3px;background:var(--k-dg);transform:scaleX(0);transition:transform .16s ease}
.bad .ue{transform:none;transition-duration:.24s}
.dot{position:absolute;right:-1px;bottom:-1.5px;z-index:2;inline-size:5px;block-size:5px;border-radius:50%;background:var(--k-ac);transform:scale(0);pointer-events:none}
.blank.ok .dot{transform:none}
.cap{display:block;margin-top:6px;font:500 11px/1.3 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu);white-space:nowrap;transition:color .2s ease}
.blank:focus-within .cap,.pblank:focus-within .cap{color:var(--k-ac)}
.bad .cap,.bad:focus-within .cap{color:var(--k-dg)}
.ps{display:flex;align-items:flex-start;gap:12px;margin-top:calc(28px * var(--k-d));--pfs:calc(var(--fs) * .6);--plh:calc(var(--fs) * .96)}
.psl{flex:none;font:italic 400 var(--pfs)/var(--plh) ${DISPLAY};color:var(--k-tx)}
.pblank{position:relative;flex:1 1 auto;min-inline-size:0;display:flex;flex-direction:column;cursor:text}
.pbx{position:relative}
.pbx .hl{inset:0;block-size:auto}
.ta{position:relative;z-index:1;display:block;inline-size:100%;min-block-size:var(--plh);max-block-size:calc(var(--plh) * 5);margin:0;padding:0;border:0;border-radius:0;resize:none;overflow-y:auto;
  font:400 var(--pfs)/var(--plh) ${DISPLAY};color:var(--k-ac);caret-color:var(--k-ac);-webkit-appearance:none;appearance:none;box-shadow:none;
  background:repeating-linear-gradient(to bottom,transparent 0,transparent calc(var(--plh) - 1px),var(--k-rl) calc(var(--plh) - 1px),var(--k-rl) var(--plh));background-attachment:local;
  transition:color .2s ease,box-shadow .2s ease}
@supports (field-sizing:content){.ta{field-sizing:content}}
.pbx .trk{display:none}
.bad .ta{box-shadow:inset 0 -3px 0 var(--k-dg)}

.srow{display:flex;align-items:center;flex-wrap:wrap;gap:12px 20px;margin-top:calc(40px * var(--k-d))}
.send{position:relative;display:inline-flex;align-items:center;gap:24px;block-size:64px;max-inline-size:100%;margin:0;padding:0 8px 0 32px;border:0;border-radius:32px;
  background:var(--k-ac);color:var(--k-oa);font:500 20px/1.2 ${BODY};cursor:pointer;white-space:nowrap;transition:background-color .2s ease,transform .12s ease}
.send:active{transform:scale(.98)}
.send:disabled{cursor:progress}
.fm.rc .send{clip-path:inset(50%);pointer-events:none}
.fm.rc .srow,.sheet[data-view="swap"]~.srow{pointer-events:none}
.bwin{position:relative;display:inline-grid;min-inline-size:0;overflow:hidden;padding:4px 0}
.lab,.lab-old{grid-area:1/1;display:block}
.disc{position:relative;flex:none;display:grid;place-items:center;inline-size:48px;block-size:48px;border-radius:50%;background:var(--k-oa);color:var(--k-ac);transition:transform .2s ${RISE_EASE}}
.arw{inline-size:22px;block-size:22px;overflow:visible;transition:transform .2s ${RISE_EASE}}
.arw path{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transform-box:fill-box;transform-origin:center}
.flown .arw{transform:scale(0)}
.dots{position:absolute;display:none;gap:4px}
.dots i{display:block;inline-size:5px;block-size:5px;border-radius:50%;background:currentColor}
@media (hover:hover){
  .send:not(:disabled):hover{background:var(--k-hv)}
  .send:not(:disabled):hover .disc{transform:translateX(4px)}
  .send:not(:disabled):hover .arw{transform:translateX(3px)}
  .send.flown:hover .arw{transform:scale(0)}
  .again:hover{background:var(--k-tx);color:var(--k-pg)}
  .alt a.lk:hover{color:var(--k-ac)}
}
.root .send:focus-visible,.root .again:focus-visible,.root .alt a:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.stx{position:relative;flex:1 1 220px;min-inline-size:0;max-inline-size:40ch;min-block-size:1.45em;margin:0;padding-left:24px;font:500 16px/1.45 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.stx::before,.stx::after{content:"";position:absolute;display:none;box-sizing:border-box}
.stx::before{left:0;top:calc(.725em - 8px);inline-size:16px;block-size:16px;border-radius:50%;font:700 11px/13px ${BODY};text-align:center}
.stx:empty::before,.stx:empty::after{display:none!important}
${ST("sending")} .arw{display:none}
${ST("sending")} .dots{display:flex}
${ST("sending")} .dots i{animation:bs-hop .72s ease-in-out infinite}
${ST("sending")} .dots i:nth-child(2){animation-delay:.12s}
${ST("sending")} .dots i:nth-child(3){animation-delay:.24s}
${ST("sending")} .uf{animation:bs-flow .9s cubic-bezier(.45,.05,.55,.95) infinite;animation-delay:calc(var(--i, 0) * .15s)}
${ST("sending")} .inp,${ST("sending")} .ta{color:var(--k-mu)}
${ST("sent")} .stx::before{display:block;background:var(--k-ac)}
${ST("sent")} .stx::after{display:block;left:5px;top:calc(.725em - 4px);inline-size:7px;block-size:4px;border-left:2px solid var(--k-oa);border-bottom:2px solid var(--k-oa);transform:rotate(-45deg)}
${ST("failed")} .stx{color:var(--k-dg)}
${ST("failed")} .stx::before{display:block;content:"!";border:1.5px solid var(--k-dg);color:var(--k-dg)}
${ST("preview")} .stx::before{display:block;content:"i";border:1.5px dashed var(--k-mu);color:var(--k-mu);font-family:${DISPLAY};font-style:italic}
@keyframes bs-hop{0%,60%,100%{transform:none}30%{transform:translateY(-4px)}}
@keyframes bs-flow{from{transform:translateX(-101%)}to{transform:translateX(101%)}}


.rcpt{display:flex;flex-direction:column;align-items:flex-start;justify-content:center}
.thx{margin:0;max-inline-size:100%;font:400 calc(clamp(40px,5cqi,72px) * var(--k-z))/1.12 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.rcpt .stx{flex:none;margin-top:16px;font-size:18px}
.again{display:inline-flex;align-items:center;min-block-size:44px;max-inline-size:100%;margin-top:24px;padding:8px 20px;border:1.5px solid var(--k-tx);border-radius:999px;
  background:transparent;color:var(--k-tx);font:500 15px/1.3 ${BODY};text-align:left;cursor:pointer;overflow-wrap:anywhere;transition:background-color .2s ease,color .2s ease}


.alt{margin:calc(28px * var(--k-d)) 0 0;font:400 15px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.alt[hidden]{display:none}

.alt .lk{padding-block:3px;color:var(--k-tx);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.22em;transition:color .2s ease}
.dl .alt{margin-top:0;font:400 var(--fs)/1.9 ${DISPLAY};color:var(--k-tx)}
.dl .alt .lk{color:var(--k-ac);text-decoration-color:var(--k-rl);text-decoration-thickness:2px;text-underline-offset:.24em}
.cap1{display:inline-block}
.cap1::first-letter{text-transform:uppercase}


.plane{position:absolute;left:0;top:0;z-index:4;inline-size:30px;block-size:30px;margin:-15px 0 0 -15px;pointer-events:none}
.plane svg{display:block;inline-size:100%;block-size:100%;overflow:visible}
.pw{fill:var(--k-oa);stroke:var(--k-ac);stroke-width:1.5;stroke-linejoin:round}
.pc{fill:none;stroke:var(--k-ac);stroke-width:1.2;stroke-linecap:round}
.trail{position:absolute;left:0;top:0;z-index:3;overflow:visible;pointer-events:none}
.trail path{fill:none;stroke:var(--k-ac);stroke-width:1.5;stroke-linecap:round}


.narrow.chapter{padding-inline:20px;--fs:calc(26px * var(--k-z));--dq:.85em}
.narrow .head{display:block;inline-size:auto}
.narrow.has-stamp .head{padding-right:92px;min-block-size:96px}
.narrow .intro{margin-top:10px;font-size:16px}
.narrow .stamp{top:0;right:4px;inline-size:72px;--pf:9px;--pr:2.6px;--pi:5px;--ai:9px}
.narrow .sval{font-size:9px;padding:2px 3px 1px}
.narrow .pm{inline-size:64px;block-size:64px;left:4px;bottom:18px}   
.narrow.has-stamp .sheet,.narrow.has-stamp.dl .alt{max-inline-size:none}
.narrow .sent{line-height:2}
.narrow .cap{font-size:10px}
.narrow .ta{min-block-size:calc(var(--plh) * 2)}
.narrow .srow{flex-direction:column;align-items:stretch;gap:12px;min-block-size:calc(60px + 12px + 1.45em)}
.narrow .send{inline-size:100%;block-size:60px;justify-content:space-between;padding-left:28px}
.narrow .stx{flex:none}
.narrow .alt{margin-top:calc(20px * var(--k-d))}
.narrow .thx{font-size:calc(36px * var(--k-z))}


.nib{position:absolute;left:0;bottom:0;inline-size:100%;block-size:3px;opacity:0;pointer-events:none;
  background:linear-gradient(90deg,transparent calc(100% - 36px),var(--k-ac))}
.ptr{position:absolute;left:0;right:0;top:calc(var(--plh) - 2px);block-size:3px;overflow:hidden;pointer-events:none}
.ptr i{position:absolute;inset:0;opacity:0;background:linear-gradient(90deg,transparent calc(100% - 160px),var(--k-ac))}
.cue{position:absolute;left:1px;top:.15em;z-index:2;inline-size:2px;block-size:1em;background:var(--k-ac);opacity:0;pointer-events:none}
.lay .eyebrow,.lay .intro{translate:0 calc(var(--q, 0) * .9em)}
.lay .alt{translate:0 calc(var(--q, 0) * .7em)}
.lay .stamp{translate:calc(var(--sp, 0) * 18px) calc(var(--sp, 0) * -28px + var(--sd, 0) * 1px);rotate:calc(var(--sp, 0) * -11deg + var(--sl, 0) * -7deg);scale:calc(1 + var(--sp, 0) * .08)}
.lay .fm:not(.lock) :is(.w,.psl){translate:0 calc(var(--q, 0) * var(--dq, .62em));rotate:calc(var(--q, 0) * var(--wr, 1) * 9deg);transform-origin:15% 100%}
.lay .fm:not(.lock) .ul{translate:calc(var(--u, 0) * 100%) 0}
.lay .fm:not(.lock) .nib{translate:calc(var(--u, 0) * 100%) 0;opacity:var(--n, 0)}
.lay .fm:not(.lock) .ptr i{translate:calc(var(--u, 0) * 100%) 0;opacity:var(--n, 0)}
.lay .fm:not(.lock) .cap{translate:0 calc(var(--c, 0) * 12px)}
.lay .fm:not(.lock) .send{translate:0 calc(var(--b, 0) * 24px)}
.lay .fm:not(.lock) .arw{rotate:calc(var(--ar, 0) * 1deg)}
.lay .fm:not(.lock) .cueing .cue{animation:bs-cue 1.8s forwards}
.lay .fm.ease :is(.w,.psl,.nib,.ptr i){transition:translate .32s ${RISE_EASE},rotate .32s ${RISE_EASE},opacity .2s ease}
.lay .fm.ease .ul{transition:translate .32s ${RISE_EASE},background-color .2s ease}
.lay .fm.ease .cap{transition:translate .32s ${RISE_EASE},color .2s ease}
.lay .fm.ease .send{transition:translate .32s ${RISE_EASE},background-color .2s ease,transform .12s ease}
.lay .fm.ease .arw{transition:rotate .32s ${RISE_EASE},transform .2s ${RISE_EASE}}
.measuring :is(.w,.psl,.ul,.nib,.cap,.send,.arw,.eyebrow,.intro,.alt,.stamp,.ptr i){translate:none!important;rotate:none!important;scale:none!important}
@keyframes bs-cue{0%,33%,66%{opacity:1;animation-timing-function:steps(1,end)}16.5%,49.5%,82.5%,100%{opacity:0;animation-timing-function:steps(1,end)}}
`;
  var filledText = (value) => String(value ?? "").trim().length > 0;
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var CJK = /[⺀-鿿豈-﫿＀-￯　-〿]/;
  var needGap = (a, b) => !(!a || !b || /\s/.test(a) || /\s/.test(b) || CJK.test(a) || CJK.test(b) || /[,.;:!?)\]}…%'’”]/.test(b) || /[(\[{“‘]/.test(a));
  var uid = 0;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const size = clamp(Number(motion.size) || 1, 0.8, 1.2);
    const stampOn = motion.stamp !== false, planeOn = motion.plane !== false;
    const showWhen = motion.showWhen !== false, showNote = motion.showNote !== false;
    const hostW = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = hostW < 720;
    const formApi = ctx.form && typeof ctx.form.attach === "function" ? ctx.form : null;
    const realDownload = formApi?.mode === "download";
    const id = `bs${++uid}`;
    const val = (path) => String(readAt(config, path) ?? "");
    const filled = (path) => filledText(readAt(config, path));
    const plan = colourPlan(config.style, palette);
    const lang = String(host.closest?.("[lang]")?.getAttribute("lang") || document.documentElement.lang || "en");
    const chapter = make("section", "chapter");
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("has-stamp", stampOn);
    const vars = {
      "--k-pg": plan.pg,
      "--k-tx": plan.tx,
      "--k-mu": plan.mu,
      "--k-rl": plan.rl,
      "--k-ac": plan.ac,
      "--k-tn": plan.tn,
      "--k-sf": plan.sf,
      "--k-pm": plan.pm,
      "--k-dg": plan.dg,
      "--k-a2": plan.a2,
      "--k-oa": plan.oa,
      "--k-hv": plan.hv,
      "--k-tv": plan.tv,
      "--k-d": String(density),
      "--k-z": String(size)
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const rz = (el) => {
      el.classList.add("rz");
      return el;
    };
    const meas = make("span", "meas");
    meas.setAttribute("aria-hidden", "true");
    chapter.append(meas);
    const srH = val("eyebrow").trim() ? make("h2", "sr", val("eyebrow").trim()) : null;
    if (srH) {
      srH.id = `${id}-h`;
      wrap.append(srH);
    }
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    let eyebrowEl = null, introEl = null;
    if (filled("eyebrow")) {
      eyebrowEl = rz(ctx.text("p", "eyebrow", "eyebrow"));
      eyebrowEl.setAttribute("aria-hidden", "true");
      head.append(eyebrowEl);
    }
    if (filled("intro")) {
      introEl = rz(ctx.text("p", "intro", "intro"));
      head.append(introEl);
    }
    wrap.append(head);
    let stampEl = null, pm = null, pmd = null;
    if (stampOn) {
      stampEl = make("div", "stamp");
      stampEl.setAttribute("aria-hidden", "true");
      const paperEl = make("div", "paper"), frame = make("div", "frame");
      stampEl.append(paperEl, frame);
      const entry = readAt(config, "stamp.image");
      const hasImg = Boolean(entry && (entry.src || entry.file));
      if (!hasImg) {
        const art = make("div", "art");
        art.innerHTML = ART;
        stampEl.append(art);
      }
      const pic = ctx.slot("stamp.image", { className: "simg" });
      const img = pic.querySelector("img");
      if (!hasImg && img) {
        img.src = BLANK;
        img.alt = "";
      }
      stampEl.append(pic);
      if (filled("stamp.value")) stampEl.append(ctx.text("span", "sval", "stamp.value"));
      pm = make("div", "pm");
      pm.innerHTML = RINGS;
      pm.append(ctx.text("span", "pmt", "postmark"));
      pmd = make("span", "pmd");
      pm.append(pmd);
      stampEl.append(pm);
      (narrow ? head : null)?.append(stampEl);
    }
    const stage = make("div", "stage");
    wrap.append(stage);
    if (stampEl && !narrow) stage.append(stampEl);
    const fm = make("form", "fm");
    if (srH) fm.setAttribute("aria-labelledby", srH.id);
    fm.noValidate = false;
    fm.style.colorScheme = plan.scheme;
    const sheet = make("div", "sheet");
    sheet.dataset.actBlock = "sentence";
    const side = make("div", "side"), rcpt = make("div", "rcpt");
    sheet.append(side, rcpt);
    const sentEl = make("p", "sent");
    side.append(sentEl);
    const words = [];
    const blanks = [];
    const DEFS = {
      name: { type: "text", req: true, max: 60, auto: "name" },
      topic: { type: "text", req: true, max: 140 },
      when: { type: "text", req: false, max: 60 },
      email: { type: "email", req: true, max: 254, auto: "email" }
    };
    const buildSeg = (path) => {
      const seg = make("span", "seg");
      ctx.mark(seg, path);
      for (const part of val(path).split(/(\s+)/)) {
        if (!part) continue;
        if (/^\s+$/.test(part)) {
          seg.append(part);
          continue;
        }
        const w = rz(make("span", "w", part));
        w.style.setProperty("--wr", String(TILT[words.length % TILT.length]));
        words.push(w);
        seg.append(w);
      }
      return seg;
    };
    const buildBlank = (name) => {
      const d = DEFS[name];
      const lab2 = make("label", "blank");
      lab2.dataset.name = name;
      const bx = rz(make("span", "bx"));
      const hl = make("span", "hl"), trk = make("span", "trk"), ul = make("span", "ul"), uf = make("span", "uf"), ue = make("span", "ue"), dot = make("span", "dot");
      for (const n of [hl, trk, dot]) n.setAttribute("aria-hidden", "true");
      trk.append(ul, make("span", "nib"), uf, ue);
      const el = make("input", "inp");
      el.type = d.type;
      el.name = name;
      el.id = `${id}-${name}`;
      if (d.req) el.required = true;
      el.maxLength = d.max;
      if (d.auto) el.autocomplete = d.auto;
      if (filled(`hints.${name}`)) el.placeholder = val(`hints.${name}`);
      bx.append(hl, el, trk, dot);
      if (!blanks.length) {
        const cue = make("span", "cue");
        cue.setAttribute("aria-hidden", "true");
        bx.append(cue);
      }
      const cap = rz(ctx.text("span", "cap", `captions.${name}`));
      lab2.append(bx, cap);
      lab2.style.setProperty("--i", String(blanks.length));
      const b = { name, ...d, lab: lab2, bx, el, ul, dot, cap, minW: 0, ok: false, touched: false };
      blanks.push(b);
      return lab2;
    };
    const order = [
      ["seg", "sentence.a"],
      ["blank", "name"],
      ["seg", "sentence.b"],
      ["blank", "topic"],
      showWhen && ["seg", "sentence.c"],
      showWhen && ["blank", "when"],
      ["seg", "sentence.d"],
      ["blank", "email"],
      ["seg", "sentence.e"]
    ].filter(Boolean);
    let tail = "";
    for (const [kind, key] of order) {
      if (kind === "seg") {
        const text = val(key);
        if (!text.trim()) continue;
        if (sentEl.childNodes.length && needGap(tail, text[0])) sentEl.append(" ");
        sentEl.append(buildSeg(key));
        tail = text.slice(-1);
      } else {
        if (sentEl.childNodes.length && needGap(tail, "a")) sentEl.append(" ");
        sentEl.append(buildBlank(key));
        tail = "a";
      }
    }
    const byName = (name) => blanks.find((b) => b.name === name) || null;
    let ps = null, ta = null, pblank = null, psl = null, pbx = null, pcap = null;
    if (showNote) {
      ps = make("div", "ps");
      if (filled("sentence.ps")) {
        psl = rz(ctx.text("span", "psl", "sentence.ps"));
        ps.append(psl);
      }
      pblank = make("label", "pblank");
      pblank.dataset.name = "note";
      pbx = rz(make("span", "pbx"));
      const hl = make("span", "hl");
      hl.setAttribute("aria-hidden", "true");
      const trk = make("span", "trk");
      trk.setAttribute("aria-hidden", "true");
      trk.append(make("span", "ul"), make("span", "uf"), make("span", "ue"));
      ta = make("textarea", "ta");
      ta.name = "note";
      ta.id = `${id}-note`;
      ta.maxLength = 1e3;
      ta.rows = narrow ? 2 : 1;
      if (filled("hints.note")) ta.placeholder = val("hints.note");
      const ptr = make("span", "ptr");
      ptr.setAttribute("aria-hidden", "true");
      ptr.append(make("i"));
      pbx.append(hl, ta, trk, ptr);
      pcap = rz(ctx.text("span", "cap", "captions.note"));
      pblank.append(pbx, pcap);
      ps.append(pblank);
      side.append(ps);
    }
    const thx = make("p", "thx");
    const again = make("button", "again");
    again.type = "button";
    const againTx = make("span", "", val("receipt.again"));
    again.append(againTx);
    if (!filled("receipt.again")) again.style.display = "none";
    rcpt.append(thx, again);
    const srow = rz(make("div", "srow"));
    srow.dataset.actBlock = "send";
    const btn = make("button", "send");
    btn.type = "submit";
    const bwin = make("span", "bwin"), lab = make("span", "lab");
    bwin.append(lab);
    const disc = make("span", "disc");
    disc.setAttribute("aria-hidden", "true");
    disc.innerHTML = ARROW + '<span class="dots"><i></i><i></i><i></i></span>';
    btn.append(bwin, disc);
    const stx = make("p", "stx");
    stx.dataset.formStatus = "";
    stx.setAttribute("role", "status");
    stx.setAttribute("aria-live", "polite");
    srow.append(btn, stx);
    fm.append(sheet, srow);
    stage.append(fm);
    const tailBox = make("div", "tail");
    const alt = rz(make("p", "alt"));
    tailBox.append(alt);
    stage.append(tailBox);
    const telOf = () => {
      const digits = val("alt.phone").replace(/[^\d+]/g, "");
      return digits ? `tel:${digits}` : "";
    };
    const mailOf = () => {
      const mail = val("alt.email").trim();
      return /^[^\s<>"']+@[^\s<>"']+$/.test(mail) ? `mailto:${mail}` : "";
    };
    const altLink = (textPath, linkPath, auto) => {
      const href = ctx.href(linkPath) || auto;
      const el = make(href ? "a" : "span", "lk");
      if (href) el.href = href;
      if (textPath === "alt.email") for (const piece of val(textPath).split(/(?<=@)|(?=\.)/)) {
        if (el.firstChild) el.append(make("wbr"));
        el.append(piece);
      }
      else el.textContent = val(textPath);
      return ctx.mark(el, textPath);
    };
    function fillAlt(download) {
      const parts = [];
      const hasMail = filled("alt.email"), hasTel = filled("alt.phone");
      if (!hasMail && !hasTel) {
        alt.replaceChildren();
        alt.hidden = true;
        return;
      }
      alt.hidden = false;
      const seg = (path, cls) => {
        const el = ctx.text("span", cls, path);
        if (download && !parts.length) el.classList.add("cap1");
        parts.push([el, val(path)]);
      };
      if (!download && filled("alt.or")) seg("alt.or", "ao");
      if (hasMail) {
        if (filled("alt.a")) seg("alt.a", "aa");
        parts.push([altLink("alt.email", "alt.emailLink", mailOf()), val("alt.email")]);
      }
      if (hasTel) {
        if (filled("alt.b")) seg("alt.b", "ab");
        parts.push([altLink("alt.phone", "alt.phoneLink", telOf()), val("alt.phone")]);
      }
      if (filled("alt.end")) parts.push([ctx.text("span", "ae", "alt.end"), val("alt.end")]);
      const nodes = [];
      let last = "";
      for (const [el, text] of parts) {
        if (nodes.length && needGap(last, text[0])) nodes.push(" ");
        nodes.push(el);
        last = text.slice(-1);
      }
      alt.replaceChildren(...nodes);
    }
    fillAlt(false);
    const tplBox = make("div", "tpl");
    tplBox.setAttribute("aria-hidden", "true");
    chapter.append(tplBox);
    const tplSpans = /* @__PURE__ */ new Map();
    const DYN = ["form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "receipt.thanks", "receipt.again", "alt.or"];
    const liveMark = (path, except) => [...chapter.querySelectorAll(`[data-field="${CSS.escape(path)}"]`)].some((n) => n !== except && !tplBox.contains(n));
    function syncTpl() {
      for (const [path, span] of tplSpans) {
        if (liveMark(path, span)) {
          span.removeAttribute("data-field");
          span.setAttribute("data-field-copy", path);
        } else {
          span.removeAttribute("data-field-copy");
          span.dataset.field = path;
        }
      }
    }
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null, swap = null, fly = null;
    const busy = () => running.size > 0 || Boolean(swap) || Boolean(fly);
    const startLoop = () => {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        lastFrame = performance.now();
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    };
    scope.add(() => {
      for (const anim of [...running]) anim.cancel();
      running.clear();
    });
    function animate(el, frames, duration, delay = 0, { easing = RISE_EASE, fill = "backwards", done } = {}) {
      if (!el || still) {
        done?.();
        return null;
      }
      const anim = el.animate(frames, { duration, delay, easing, fill });
      running.add(anim);
      startLoop();
      let ended = false;
      const end = () => {
        if (ended) return;
        ended = true;
        running.delete(anim);
        done?.(anim);
      };
      anim.onfinish = end;
      anim.oncancel = end;
      return anim;
    }
    const rise = (el, delay, dist = ".8em", ms = RISE_MS) => animate(el, [
      { transform: `translateY(${dist})`, clipPath: `inset(-.15em -.2em ${dist} -.2em)` },
      { transform: "none", clipPath: "inset(-.15em -.2em -.15em -.2em)" }
    ], ms, delay);
    const exitUp = (el, delay, ms = EXIT_MS) => {
      if (!el) return null;
      const h = (el.offsetHeight || el.getBoundingClientRect().height || 40) + (el.localName === "button" ? 8 : 1), e = 6;
      return animate(el, [
        { transform: "none", clipPath: `inset(${-e}px -14px -40px -14px)` },
        { transform: `translateY(${-(h + e)}px)`, clipPath: `inset(${h}px -14px -40px -14px)` }
      ], ms, delay, { easing: EXIT_EASE, fill: "both" });
    };
    function finishAll() {
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
      swap?.done();
      fly?.done();
    }
    const snap = () => {
      chapter.classList.add("snap");
      void chapter.offsetHeight;
      scope.later(() => chapter.classList.remove("snap"), 0);
    };
    const fsPx = () => parseFloat(getComputedStyle(sentEl).fontSize) || 40;
    function lineGroups(els) {
      const items = els.filter(Boolean).map((el) => {
        const r = el.getBoundingClientRect();
        return { el, c: r.top + r.height / 2, h: r.height };
      }).filter((it) => it.h > 0).sort((a, b) => a.c - b.c);
      const groups = [], tol = fsPx() * 0.6;
      let last = -Infinity;
      for (const it of items) {
        if (it.c - last > tol) groups.push([]);
        groups[groups.length - 1].push(it.el);
        last = it.c;
      }
      return groups;
    }
    function measure(text, src, { italic = false } = {}) {
      if (!text) return 0;
      const cs = getComputedStyle(src);
      const s = meas.style;
      s.fontFamily = cs.fontFamily;
      s.fontSize = cs.fontSize;
      s.fontWeight = cs.fontWeight;
      s.fontStyle = italic ? "italic" : cs.fontStyle;
      s.letterSpacing = cs.letterSpacing;
      s.textTransform = cs.textTransform;
      meas.textContent = text;
      const w = meas.getBoundingClientRect().width;
      meas.textContent = "";
      return w;
    }
    const lineW = () => sentEl.clientWidth || 300;
    function sizeBlanks() {
      const full = lineW();
      for (const b of blanks) {
        const pad = fsPx() * 0.14;
        const hint = b.el.placeholder ? measure(b.el.placeholder, b.el, { italic: true }) + pad : 0;
        b.minW = Math.min(full, Math.max(hint, measure("00000", b.el), measure(b.cap.textContent, b.cap) + 2));
        fitBlank(b);
      }
    }
    function fitBlank(b) {
      const v = b.el.value;
      const w = v ? measure(v, b.el) + fsPx() * 0.14 : 0;
      b.el.style.width = `${Math.ceil(Math.min(lineW(), Math.max(b.minW, w)))}px`;
    }
    const autoGrow = !(typeof CSS !== "undefined" && CSS.supports?.("field-sizing", "content"));
    function grow() {
      if (!ta || !autoGrow) return;
      ta.style.height = "auto";
      const lh = parseFloat(getComputedStyle(ta).lineHeight) || 30;
      const rows = narrow ? 2 : 1;
      ta.style.height = `${Math.max(lh * rows, Math.min(ta.scrollHeight, lh * 5))}px`;
    }
    const drop = (dot) => animate(dot, [{ transform: "translateY(-6px)" }, { transform: "translateY(1px)", offset: 0.72 }, { transform: "none" }], DOT_MS, 0, { easing: "ease-out", fill: "none" });
    function evaluate(animated = true) {
      for (const b of blanks) {
        b.lab.classList.toggle("has", b.el.value.trim().length > 0);
        if (!b.req) continue;
        const ok = b.el.value.trim().length > 0 && (b.type !== "email" || b.touched) && b.el.checkValidity();
        if (ok === b.ok) continue;
        b.ok = ok;
        b.lab.classList.toggle("ok", ok);
        if (ok && animated) drop(b.dot);
      }
    }
    const blankOf = (target) => blanks.find((b) => b.el === target) || null;
    scope.listen(fm, "input", (event) => {
      const b = blankOf(event.target);
      if (b) fitBlank(b);
      if (event.target === ta) grow();
      evaluate();
    });
    scope.listen(fm, "change", (event) => {
      const b = blankOf(event.target);
      if (b?.type === "email") b.touched = true;
      evaluate();
    });
    scope.listen(fm, "focusout", (event) => {
      const b = blankOf(event.target);
      if (b?.type === "email" && b.el.value.trim()) {
        b.touched = true;
        evaluate();
      }
    });
    const refitAll = () => {
      for (const b of blanks) fitBlank(b);
      grow();
      evaluate(false);
    };
    scope.listen(fm, "reset", () => scope.later(() => {
      for (const b of blanks) b.touched = false;
      if (ta && autoGrow) ta.style.height = "";
      refitAll();
    }, 0));
    const setLabel = (key, animated) => {
      if (lab.dataset.key === key) return;
      const path = `form.${key}`;
      const text = val(path).trim() || (key === "sending" ? "…" : val("form.submit"));
      if (animated && !still && lab.dataset.key) {
        const old = make("span", "lab-old", lab.textContent);
        old.setAttribute("aria-hidden", "true");
        bwin.append(old);
        animate(old, [{ transform: "none" }, { transform: "translateY(-130%)" }], SWAP_MS, 0, { fill: "forwards", done: () => old.remove() });
        animate(lab, [{ transform: "translateY(130%)" }, { transform: "none" }], SWAP_MS, 0);
      }
      lab.textContent = text;
      lab.dataset.key = key;
      ctx.mark(lab, path);
    };
    let snapName = "";
    const thanksText = (name) => {
      const t = val("receipt.thanks");
      const n = name.length > 24 ? `${name.slice(0, 24).trimEnd()}…` : name;
      return n ? t.replace(/\{name\}/g, n) : t.replace(/[,，、]?\s*\{name\}/g, "");
    };
    const reach = () => {
      const x = srow.offsetTop + srow.offsetHeight - sheet.offsetTop - sheet.offsetHeight;
      rcpt.style.marginBottom = x > 0 ? `${-x}px` : "";
    };
    const setView = (v) => {
      sheet.dataset.view = v;
      if (v !== "side") reach();
      side.inert = v !== "side";
      rcpt.inert = v !== "rcpt";
      again.disabled = v === "side";
    };
    const placeStatus = (inReceipt) => {
      if (inReceipt) {
        if (stx.parentNode !== rcpt) rcpt.insertBefore(stx, again);
      } else if (stx.parentNode !== srow) srow.append(stx);
    };
    const markThanks = (on) => {
      for (const [el, path] of [[thx, "receipt.thanks"], [againTx, "receipt.again"]]) {
        if (on) ctx.mark(el, path);
        else el.removeAttribute("data-field");
      }
    };
    setView("side");
    const sideItems = () => [...words, ...blanks.map((b) => b.lab), psl, pblank];
    function endSwap() {
      swap?.done();
    }
    function toReceipt(animated, delay = 0) {
      endSwap();
      thx.textContent = thanksText(snapName);
      markThanks(true);
      placeStatus(true);
      if (!animated || still) {
        setView("rcpt");
        fm.classList.add("rc");
        syncTpl();
        return;
      }
      const groups = lineGroups(sideItems());
      setView("swap");
      const list = [];
      groups.forEach((g, i) => {
        for (const el of g) list.push(exitUp(el, delay + i * EXIT_STEP));
      });
      list.push(exitUp(btn, delay + 160));
      const tIn = delay + Math.max(0, groups.length - 1) * EXIT_STEP + EXIT_MS - 60;
      list.push(rise(thx, tIn, ".6em", THANKS_MS), rise(stx, tIn + 70, ".6em", 300), rise(again, tIn + 130, ".6em", 300));
      const total = tIn + 130 + 300;
      const timer = scope.later(() => swap?.done(), total + 30);
      const self = { done() {
        if (swap !== self) return;
        swap = null;
        timer();
        for (const a of list) a?.cancel();
        setView("rcpt");
        fm.classList.add("rc");
      } };
      swap = self;
      startLoop();
      syncTpl();
    }
    function toSentence(animated, focusName) {
      endSwap();
      const finish = () => {
        setView("side");
        placeStatus(false);
        markThanks(false);
        syncTpl();
        if (focusName) byName("name")?.el.focus({ preventScroll: true });
      };
      fm.classList.remove("rc");
      btn.classList.remove("flown");
      if (!animated || still || sheet.dataset.view === "side") {
        finish();
        return;
      }
      const list = [exitUp(thx, 0), stx.parentNode === rcpt ? exitUp(stx, 30) : null, exitUp(again, 60)];
      setView("swap");
      const groups = lineGroups([...words, ...blanks.map((b) => b.bx), psl, pbx]);
      groups.forEach((g, i) => {
        for (const el of g) {
          list.push(rise(el, 160 + i * 60, ".8em", 320));
          const b = blanks.find((x) => x.bx === el);
          if (b) list.push(rise(b.cap, 220 + i * 60, ".8em", 280));
          if (el === pbx && pcap) list.push(rise(pcap, 220 + i * 60, ".8em", 280));
        }
      });
      const tb = 200 + groups.length * 60;
      list.push(rise(btn, tb, ".6em", 300));
      const timer = scope.later(() => swap?.done(), tb + 330);
      const self = { done() {
        if (swap !== self) return;
        swap = null;
        timer();
        for (const a of list) a?.cancel();
        finish();
      } };
      swap = self;
      startLoop();
    }
    scope.listen(again, "click", () => toSentence(true, true));
    let stampedBy = null;
    const dateText = (fixed) => {
      try {
        if (fixed) return new Intl.DateTimeFormat(/^en/i.test(lang) ? "en-GB" : lang, { day: "numeric", month: "short" }).format(fixed).replace(/\./g, "");
        const opts = narrow || CJK.test(new Intl.DateTimeFormat(lang, { month: "short" }).format(/* @__PURE__ */ new Date())) ? { day: "numeric", month: "short" } : { day: "numeric", month: "short", year: "numeric" };
        return new Intl.DateTimeFormat(/^en/i.test(lang) ? "en-GB" : lang, opts).format(/* @__PURE__ */ new Date()).replace(/\./g, "");
      } catch {
        return "";
      }
    };
    function stampNow(animated, by, fixed) {
      if (!pm) return;
      pmd.textContent = dateText(fixed);
      const was = chapter.classList.contains("stamped");
      if (!animated || lite) snap();
      chapter.classList.add("stamped");
      stampedBy = by === "real" || stampedBy === "real" ? "real" : by;
      if (animated && !lite && !was) {
        animate(
          pm,
          [{ transform: "rotate(-12deg) scale(1.25)" }, { transform: "rotate(-12deg) scale(.98)", offset: 0.72 }, { transform: "rotate(-12deg) scale(1)" }],
          PM_MS,
          0,
          { easing: "cubic-bezier(.3,.6,.3,1)", fill: "none" }
        );
      }
    }
    const unstamp = () => {
      if (stampedBy === "look") {
        snap();
        chapter.classList.remove("stamped");
        stampedBy = null;
      }
    };
    function foldArrow() {
      const [a1, a2] = disc.querySelectorAll(".arw path");
      animate(a1, [{ transform: "none" }, { transform: "translateX(2px) scaleX(.55) rotate(-24deg)" }], FOLD_MS, 0, { fill: "none" });
      animate(a2, [{ transform: "none" }, { transform: "rotate(-24deg) scale(1.2)" }], FOLD_MS, 0, { fill: "none" });
      scope.later(() => btn.classList.add("flown"), FOLD_MS - 40);
    }
    function launch(delay) {
      const cr = chapter.getBoundingClientRect(), dr = disc.getBoundingClientRect();
      if (!cr.width || !dr.width) return;
      const sx = dr.left + dr.width / 2 - cr.left, sy = dr.top + dr.height / 2 - cr.top;
      const st = stampEl?.getBoundingClientRect();
      const ex = cr.width + 40;
      const ey = st && st.height ? st.top - cr.top + st.height * 0.3 : Math.max(-30, sy - Math.min(cr.height * 0.7, 600));
      const cx = sx + (ex - sx) * 0.3, cy = Math.min(sy, ey) - Math.abs(sy - ey) * 0.5;
      const at = (t) => {
        const u = 1 - t;
        return [u * u * sx + 2 * u * t * cx + t * t * ex, u * u * sy + 2 * u * t * cy + t * t * ey, Math.atan2(2 * u * (cy - sy) + 2 * t * (ey - cy), 2 * u * (cx - sx) + 2 * t * (ex - cx)) * 180 / Math.PI];
      };
      const plane = make("span", "plane");
      plane.setAttribute("aria-hidden", "true");
      plane.innerHTML = PLANE;
      const svgNS = "http://www.w3.org/2000/svg";
      const trail = document.createElementNS(svgNS, "svg");
      trail.setAttribute("class", "trail");
      trail.setAttribute("aria-hidden", "true");
      trail.setAttribute("width", String(cr.width));
      trail.setAttribute("height", String(cr.height));
      trail.setAttribute("viewBox", `0 0 ${cr.width} ${cr.height}`);
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", `M${sx} ${sy}Q${cx} ${cy} ${ex} ${ey}`);
      trail.append(path);
      chapter.append(trail, plane);
      const L = path.getTotalLength() || 1;
      const dash = [];
      for (let s = 0; s < L; s += 12) dash.push(5, 7);
      dash.push(L + 12);
      path.style.strokeDasharray = dash.join(" ");
      path.style.strokeDashoffset = String(L);
      const frames = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16, [x, y, a] = at(t);
        frames.push({ offset: t, transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(a + 12 * t).toFixed(1)}deg) scale(${t < 0.08 ? (t / 0.08).toFixed(2) : 1})` });
      }
      const list = [
        animate(plane, frames, FLY_MS, delay, { easing: FLY_EASE, fill: "both" }),
        animate(path, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], FLY_MS, delay, { easing: FLY_EASE, fill: "both" }),
        animate(path, [{ strokeDashoffset: 0 }, { strokeDashoffset: -L - 12 }], TRAIL_OUT, delay + FLY_MS * 0.7, { easing: "cubic-bezier(.4,0,.6,1)", fill: "forwards", done: () => {
        } })
      ];
      const timer = scope.later(() => fly?.done(), delay + FLY_MS * 0.7 + TRAIL_OUT + 40);
      const self = { done() {
        if (fly !== self) return;
        fly = null;
        timer();
        for (const a of list) a?.cancel();
        plane.remove();
        trail.remove();
      } };
      fly = self;
      startLoop();
    }
    function sentBeat() {
      fly?.done();
      const flies = planeOn && !lite && !still;
      if (still) {
        stampNow(false, "real");
        toReceipt(false);
        return;
      }
      if (flies) {
        foldArrow();
        launch(FOLD_MS);
      }
      scope.later(() => stampNow(true, "real"), flies ? FOLD_MS + FLY_MS * 0.55 : 140);
      toReceipt(true, flies ? 260 : 120);
    }
    const shake = () => animate(side, [
      { transform: "none" },
      { transform: "translateX(-5px)" },
      { transform: "translateX(5px)" },
      { transform: "translateX(-5px)" },
      { transform: "translateX(5px)" },
      { transform: "none" }
    ], SHAKE_MS, 0, { easing: "ease-in-out", fill: "none" });
    let look = null, savedText = "", sampled = false;
    function markStatus() {
      const text = stx.textContent.trim();
      const path = !text ? null : text === val("form.sent").trim() ? "form.sent" : text === val("form.failed").trim() ? "form.failed" : text === val("form.demoNote").trim() ? "form.demoNote" : null;
      if (path) stx.dataset.field = path;
      else stx.removeAttribute("data-field");
    }
    const riseStatus = () => {
      if (stx.textContent.trim()) rise(stx, 0, ".6em", STATUS_MS);
    };
    const markBad = (fields) => {
      const named = fields && typeof fields === "object" ? fields : {};
      for (const b of blanks) b.lab.classList.toggle("bad", Boolean(named[b.name]));
      pblank?.classList.toggle("bad", Boolean(named.note));
    };
    function onState(state, detail = {}) {
      if (look) clearLook();
      if (state === "download") {
        setDownload(true);
        return;
      }
      if (state === "sending") {
        const n = byName("name")?.el.value.trim();
        if (n) snapName = n;
        setLabel("sending", true);
        markBad(null);
      } else setLabel("submit", state === "idle" || state === "failed");
      if (state === "sent") {
        if (!snapName) snapName = byName("name")?.el.value.trim() || "";
        for (const b of blanks) b.touched = false;
        markBad(null);
        sentBeat();
        scope.later(() => {
          if (scope.alive) refitAll();
        }, 60);
      } else if (state === "failed") {
        markBad(detail.fields);
        shake();
        riseStatus();
      } else if (state === "preview") {
        riseStatus();
        markBad(null);
      } else if (state === "idle") markBad(null);
      markStatus();
      syncTpl();
      syncLock();
    }
    scope.listen(fm, "vitrine-form", (event) => onState(String(event.detail?.state || fm.dataset.formState || "idle"), event.detail || {}));
    function previewOnly() {
      fm.dataset.formState = "idle";
      const onSubmit = (event) => {
        event.preventDefault();
        if (!fm.checkValidity()) {
          fm.reportValidity();
          return;
        }
        fm.dataset.formState = "preview";
        stx.textContent = val("form.demoNote").trim();
        onState("preview", { reason: "preview" });
      };
      const onInput = () => {
        if (!["preview", "sent", "failed"].includes(fm.dataset.formState)) return;
        fm.dataset.formState = "idle";
        stx.textContent = "";
        onState("idle");
      };
      fm.addEventListener("submit", onSubmit);
      fm.addEventListener("input", onInput);
      return () => {
        fm.removeEventListener("submit", onSubmit);
        fm.removeEventListener("input", onInput);
        delete fm.dataset.formState;
      };
    }
    let dlOn = false, hidByLook = false;
    function setDownload(on) {
      if (on === dlOn) return;
      dlOn = on;
      chapter.classList.toggle("dl", on);
      if (on) root.dataset.mode = "download";
      else delete root.dataset.mode;
      fillAlt(on);
      if (on && !alt.hidden) {
        delete srow.dataset.actBlock;
        tailBox.dataset.actBlock = "send";
      } else {
        delete tailBox.dataset.actBlock;
        srow.dataset.actBlock = "send";
      }
      syncTpl();
      measureSoon();
    }
    function clearLook() {
      if (sampled) {
        sampled = false;
        for (const b of blanks) {
          b.el.value = "";
          b.touched = false;
        }
        if (ta) {
          ta.value = "";
          if (autoGrow) ta.style.height = "";
        }
      }
      if (hidByLook) {
        hidByLook = false;
        fm.hidden = false;
      }
      if (dlOn && !realDownload && fm.dataset.formState !== "download") setDownload(false);
      if (look) {
        const was = look;
        look = null;
        delete fm.dataset.look;
        stx.textContent = savedText;
        if (was === "sent") {
          toSentence(false, false);
          unstamp();
          snapName = "";
        }
        markBad(null);
      }
      setLabel(fm.dataset.formState === "sending" ? "sending" : "submit", false);
      snap();
      refitAll();
      markStatus();
      syncTpl();
      syncLock();
    }
    function applyLook(key) {
      clearLook();
      if (!key || key === "note") return;
      snap();
      if (key === "filled") {
        sampled = true;
        for (const b of blanks) if (SAMPLE[b.name]) {
          b.el.value = SAMPLE[b.name];
          b.touched = true;
        }
        refitAll();
        for (const b of blanks) if (b.req) {
          b.ok = false;
          b.lab.classList.remove("ok");
        }
        evaluate(false);
      } else if (key === "download") {
        setDownload(true);
        if (!fm.hidden) {
          fm.hidden = true;
          hidByLook = true;
        }
      } else {
        look = key;
        fm.dataset.look = key;
        savedText = stx.textContent;
        stx.textContent = key === "sent" ? val("form.sent") : key === "failed" ? val("form.failed") : key === "preview" ? val("form.demoNote").trim() : "";
        if (key === "sending") setLabel("sending", false);
        if (key === "failed") markBad({ email: "format" });
        if (key === "sent") {
          snapName = SAMPLE.name;
          stampNow(false, "look", new Date(2026, 10, 5, 12));
          toReceipt(false);
        }
      }
      markStatus();
      syncTpl();
      syncLock();
    }
    const layer = !still;
    chapter.classList.toggle("lay", layer);
    let anchors = [];
    const written = /* @__PURE__ */ new WeakMap();
    const put = (el, name, value) => {
      if (!el) return;
      let rec = written.get(el);
      if (!rec) {
        rec = {};
        written.set(el, rec);
      }
      const v = Math.abs(value) < 5e-4 ? "" : value.toFixed(3);
      if (rec[name] === v) return;
      rec[name] = v;
      if (v) el.style.setProperty(name, v);
      else el.style.removeProperty(name);
    };
    const nibOf = (t) => t <= 0 || t >= 1 ? 0 : Math.min(1, t * 6, (1 - t) * 5);
    let cueOn = false;
    const cueAt = (on) => {
      const b0 = blanks[0];
      if (!b0 || lite) return;
      on = on && !b0.el.value;
      if (on === cueOn) return;
      cueOn = on;
      b0.lab.classList.toggle("cueing", on);
    };
    function measureLayer() {
      anchors = [];
      if (!layer) return;
      chapter.classList.add("measuring");
      const cTop = chapter.getBoundingClientRect().top;
      const mid = (el) => {
        const r = el?.getBoundingClientRect();
        return r && r.height > 0 ? r.top + r.height / 2 - cTop : null;
      };
      const add = (kind, el, run, to = ENTER_TO) => {
        const rel = mid(el);
        if (rel !== null) anchors.push({ kind, rel, to, run });
      };
      const heads = [eyebrowEl, introEl].filter(Boolean);
      if (heads.length) add("head", head, (a) => heads.forEach((el, i) => put(el, "--q", lite ? 0 : 1 - outCubic(segment(a, i * 0.15, 0.7 + i * 0.15)))));
      if (stampEl) add("stamp", stampEl, (a, x, pos) => {
        if (lite) return;
        put(stampEl, "--sp", 1 - SETTLE(segment(a, 0, 1)));
        put(stampEl, "--sl", x);
        put(stampEl, "--sd", (0.45 - clamp(pos, -0.3, 1.3)) * 40);
      });
      if (!fm.hidden) {
        for (const g of lineGroups([...words, ...blanks.map((b) => b.bx)])) {
          const row = g.map((el) => ({ el, left: el.getBoundingClientRect().left })).sort((p, q) => p.left - q.left).map((it) => it.el);
          const n = row.length;
          const items = row.map((el, i) => ({ el, st: n > 1 ? 0.42 * i / (n - 1) : 0, b: blanks.find((x) => x.bx === el) || null }));
          const rel = row.reduce((sum, el) => sum + (mid(el) ?? 0), 0) / n;
          anchors.push({ kind: "line", rel, to: ENTER_TO, run: (a, x) => {
            for (const it of items) {
              if (!it.b) {
                put(it.el, "--q", lite ? 0 : a < 1 ? 1 - DROP(segment(a, it.st, it.st + 0.58)) : -0.5 * outCubic(segment(x, it.st * 0.8, it.st * 0.8 + 0.6)));
                continue;
              }
              const t = segment(a, it.st + 0.04, it.st + 0.54);
              put(it.b.lab, "--u", t < 1 ? t - 1 : x);
              put(it.b.lab, "--n", nibOf(t));
              put(it.b.lab, "--c", lite ? 0 : 1 - outCubic(segment(a, it.st + 0.28, it.st + 0.58)));
              if (it.b === blanks[0]) cueAt(t >= 1 && x === 0);
            }
          } });
        }
        if (ps) add("ps", ps, (a, x) => {
          if (psl) put(psl, "--q", lite ? 0 : a < 1 ? 1 - DROP(segment(a, 0, 0.58)) : -0.5 * outCubic(segment(x, 0, 0.6)));
          const t = segment(a, 0.1, 0.9);
          put(pbx, "--u", t - 1);
          put(pbx, "--n", nibOf(t));
          if (pcap) put(pcap, "--c", lite ? 0 : 1 - outCubic(segment(a, 0.4, 0.95)));
        });
        add("btn", srow, (a, x) => {
          put(btn, "--b", lite ? 0 : 1 - outCubic(segment(a, 0, 0.7)));
          put(disc, "--ar", a < 1 ? -90 * (1 - SETTLE(segment(a, 0.2, 1))) : -40 * x);
        }, BTN_TO);
      }
      if (!alt.hidden) add("alt", alt, (a) => put(alt, "--q", lite ? 0 : 1 - outCubic(segment(a, 0, 0.8))));
      chapter.classList.remove("measuring");
    }
    function update() {
      if (!anchors.length) return;
      const vh = window.innerHeight || 800;
      const cTop = chapter.getBoundingClientRect().top;
      const docTopNow = cTop + window.scrollY;
      const maxY = Math.max(0, document.documentElement.scrollHeight - vh);
      for (const an of anchors) {
        const pos = (cTop + an.rel) / vh;
        const atMax = (docTopNow + an.rel - maxY) / vh, atTop = (docTopNow + an.rel) / vh;
        let to = an.to, from = ENTER_FROM;
        if (atMax > to) {
          to = atMax;
          from = Math.max(ENTER_FROM, to + 0.22);
        }
        const a = clamp((from - pos) / (from - to));
        const x = atTop > EXIT_FROM + 0.02 ? clamp((EXIT_FROM - pos) / (EXIT_FROM - EXIT_TO)) : 0;
        an.run(a, x, pos);
      }
      seenTop = cTop;
      seenY = window.scrollY;
    }
    let raf = null, measureQ = null, seenTop = NaN, seenY = window.scrollY;
    const queue = () => {
      if (!layer || raf) return;
      raf = scope.frame(() => {
        raf = null;
        update();
      });
    };
    const measureSoon = () => {
      if (!layer || measureQ) return;
      measureQ = scope.frame(() => {
        measureQ = null;
        measureLayer();
        update();
      });
    };
    let locked = null, easeOff = null;
    function syncLock() {
      const st = fm.dataset.formState;
      const on = Boolean(look || sampled || st && st !== "idle" || fm.matches(":focus-within") || blanks.some((b) => b.el.value) || ta?.value);
      if (on === locked) return;
      const first = locked === null;
      locked = on;
      fm.classList.toggle("lock", on);
      if (!first && layer) {
        fm.classList.add("ease");
        easeOff?.();
        easeOff = scope.later(() => fm.classList.remove("ease"), 380);
      }
      if (!on && !first) measureSoon();
    }
    const lockSoon = () => scope.later(syncLock, 0);
    scope.listen(fm, "focusin", syncLock);
    scope.listen(fm, "focusout", lockSoon);
    scope.listen(fm, "input", syncLock);
    scope.listen(fm, "reset", lockSoon);
    function settleAll() {
      finishAll();
    }
    if (layer) scope.listen(window, "scroll", queue, { passive: true });
    if (!still) {
      const poll = () => {
        if (layer && (Math.abs(window.scrollY - seenY) > 0.5 || Math.abs(chapter.getBoundingClientRect().top - seenTop) > 0.5)) queue();
        if (busy() && performance.now() - lastFrame > STALL) finishAll();
        scope.later(poll, POLL);
      };
      scope.later(poll, POLL);
    }
    const relayout = () => {
      const y = window.scrollY;
      snap();
      sizeBlanks();
      grow();
      reach();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      measureLayer();
      update();
    };
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    scope.listen(window, "resize", () => {
      if (widthNow() < 720 !== narrow) {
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
        if (widthNow() < 720 !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        relayout();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    setLabel("submit", false);
    if (realDownload) setDownload(true);
    for (const path of [.../* @__PURE__ */ new Set([...ctx.textPaths || [], ...DYN])]) {
      if (!filled(path) || !DYN.includes(path) && liveMark(path, null)) continue;
      const span = make("span", "", val(path));
      span.dataset.field = path;
      tplBox.append(span);
      tplSpans.set(path, span);
    }
    let detach = null;
    if (formApi) {
      try {
        detach = formApi.attach(fm, { sent: val("form.sent"), failed: val("form.failed") });
      } catch {
        detach = null;
      }
    }
    if (typeof detach !== "function") detach = previewOnly();
    scope.add(() => {
      try {
        detach?.();
      } catch {
      }
    });
    snap();
    sizeBlanks();
    grow();
    evaluate(false);
    markStatus();
    syncTpl();
    syncLock();
    measureLayer();
    update();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function settledY(vh) {
      const centred = docTop(stage) + Math.min(sheet.offsetHeight, vh) / 2 - 0.5 * vh;
      if (!layer) return centred;
      if (!anchors.length) measureLayer();
      const cDoc = docTop(chapter);
      const lines = anchors.filter((an) => an.kind === "line");
      if (!lines.length) return centred;
      const reach2 = (list) => Math.max(...list.map((an) => cDoc + an.rel - an.to * vh));
      const high = Math.min(...lines.map((an) => cDoc + an.rel - (EXIT_FROM + 0.04) * vh));
      const all = reach2(anchors.filter((an) => ["line", "ps", "btn", "stamp"].includes(an.kind))) + 0.01 * vh;
      if (all <= high) return all;
      const core = reach2(anchors.filter((an) => ["line", "ps"].includes(an.kind))) + 0.01 * vh;
      return Math.min(high, core);
    }
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(head) - 0.2 * vh;
      else if (key === "send" || key === "failed") y = docTop(srow) + srow.offsetHeight / 2 - 0.55 * vh;
      else if (key === "download") {
        const el = alt.hidden ? head : alt;
        y = docTop(el) + el.offsetHeight / 2 - 0.5 * vh;
      } else y = settledY(vh);
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      settleAll();
      applyLook(preview ? key : null);
      const y = posFor(key);
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      settleAll();
      let lookKey = null, at = "sentence";
      if (/^receipt\./.test(key) || key === "form.sent" || key === "postmark") lookKey = "sent";
      else if (key === "form.failed") {
        lookKey = "failed";
        at = "send";
      } else if (key === "form.sending") {
        lookKey = "sending";
        at = "send";
      } else if (key === "form.demoNote") {
        lookKey = "preview";
        at = "send";
      } else if (/^(form|alt)\./.test(key)) at = "send";
      else if (key === "eyebrow" || key === "intro") at = "head";
      applyLook(lookKey);
      const y = Math.min(maxScroll(), Math.max(0, posFor(lookKey === "sent" ? "sent" : at)));
      window.scrollTo({ top: y, behavior: "instant" });
      update();
      return true;
    };
    return { reveal, locate, refresh() {
      relayout();
    } };
  }

  // components/blank-sentence-note-form/src/index.js
  var defaults = {
    "eyebrow": "Say hello",
    "intro": "Weddings, weekly vases, a single perfect stem — we read every note ourselves.",
    "sentence": {
      "a": "Hi, I’m",
      "b": "and I’d love to talk about",
      "c": ", ideally around",
      "d": ". You can reach me at",
      "e": ".",
      "ps": "P.S."
    },
    "captions": {
      "name": "your name",
      "topic": "what it’s about",
      "when": "roughly when",
      "email": "your email",
      "note": "anything else — optional"
    },
    "hints": {
      "name": "first name is fine",
      "topic": "wedding flowers",
      "when": "mid-June",
      "email": "you@example.com",
      "note": "colours, budget, a photo link…"
    },
    "form": {
      "submit": "Send it",
      "sending": "Sending",
      "sent": "Got it — we’ll write back within a day.",
      "failed": "Hmm, that didn’t send. Mind trying again?",
      "demoNote": "Preview only — notes aren’t sent from here."
    },
    "receipt": {
      "thanks": "Thanks, {name}.",
      "again": "Write another note"
    },
    "postmark": "RECEIVED",
    "stamp": {
      "value": "1",
      "image": {
        "type": "image",
        "src": "",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    "alt": {
      "or": "Or",
      "a": "write to",
      "email": "hello@juniperlane.example",
      "emailLink": "",
      "b": "or call",
      "phone": "(503) 555-0117",
      "phoneLink": "",
      "end": "."
    },
    "style": {
      "paper": "#f6efe4",
      "ink": "#2b1d16",
      "muted": "#6b5a4e",
      "rule": "#8f7f70",
      "accent": "#3b47c4",
      "accent2": "#e8833a",
      "tint": "#e3ddea",
      "surface": "#fffaf2",
      "danger": "#b3261e",
      "base": "#f4f1ea",
      "text": "#1e1c19",
      "subtle": "#5d5850",
      "highlight": "#2e6b55"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "size": 1,
      "stamp": true,
      "plane": true,
      "showWhen": true,
      "showNote": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = { "textPaths": ["eyebrow", "intro", "sentence.a", "sentence.b", "sentence.c", "sentence.d", "sentence.e", "sentence.ps", "captions.name", "captions.topic", "captions.when", "captions.email", "captions.note", "hints.name", "hints.topic", "hints.when", "hints.email", "hints.note", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "receipt.thanks", "receipt.again", "postmark", "stamp.value", "alt.or", "alt.a", "alt.email", "alt.b", "alt.phone", "alt.end"] };
  var { tagName, mount } = defineElement({
    tag: "vt-blank-sentence-note-form",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "intro", "maxLength": 160 }, { "path": "sentence.a", "maxLength": 48, "required": true }, { "path": "sentence.b", "maxLength": 48, "required": true }, { "path": "sentence.c", "maxLength": 48 }, { "path": "sentence.d", "maxLength": 48, "required": true }, { "path": "sentence.e", "maxLength": 8 }, { "path": "sentence.ps", "maxLength": 8 }, { "path": "captions.name", "maxLength": 28, "required": true }, { "path": "captions.topic", "maxLength": 28, "required": true }, { "path": "captions.when", "maxLength": 28, "required": true }, { "path": "captions.email", "maxLength": 28, "required": true }, { "path": "captions.note", "maxLength": 28, "required": true }, { "path": "hints.name", "maxLength": 40 }, { "path": "hints.topic", "maxLength": 40 }, { "path": "hints.when", "maxLength": 40 }, { "path": "hints.email", "maxLength": 40 }, { "path": "hints.note", "maxLength": 40 }, { "path": "form.submit", "maxLength": 20, "required": true }, { "path": "form.sending", "maxLength": 20 }, { "path": "form.sent", "maxLength": 140, "required": true }, { "path": "form.failed", "maxLength": 140, "required": true }, { "path": "form.demoNote", "maxLength": 80 }, { "path": "receipt.thanks", "maxLength": 40 }, { "path": "receipt.again", "maxLength": 28 }, { "path": "postmark", "maxLength": 12 }, { "path": "stamp.value", "maxLength": 4 }, { "path": "alt.or", "maxLength": 20 }, { "path": "alt.a", "maxLength": 20 }, { "path": "alt.email", "maxLength": 60 }, { "path": "alt.b", "maxLength": 20 }, { "path": "alt.phone", "maxLength": 24 }, { "path": "alt.end", "maxLength": 4 }],
    links: [{ "path": "alt.emailLink", "maxLength": 600 }, { "path": "alt.phoneLink", "maxLength": 600 }],
    slots: [{ "path": "stamp.image", "width": 400, "height": 500, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.size", "type": "range", "min": 0.8, "max": 1.2 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
