/*! unveil-ledger-case-study · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var UnveilLedgerCaseStudy = (() => {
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

  // components/unveil-ledger-case-study/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/unveil-ledger-case-study/src/runtime/scope.js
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

  // components/unveil-ledger-case-study/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/unveil-ledger-case-study/src/runtime/media.js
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

  // components/unveil-ledger-case-study/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/unveil-ledger-case-study/src/runtime/form.js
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

  // components/unveil-ledger-case-study/src/runtime/element.js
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

  // components/unveil-ledger-case-study/src/effect.js
  var PREVIEW_POINTS = { hero: ["hero", 0.6], facts: ["facts", 0.5], chapter: ["chapters", 0.2], "next-hover": ["next", 0.6], opening: ["hero", 0.3] };
  var SPANS = [["head", 0, 0.3], ["hero", 0.3, 1.12], ["facts", 1.12, 1.26], ["intro", 1.26, 1.82], ["chapters", 1.82, 4.12], ["next", 4.12, 4.56]];
  var MAX_FACTS = 6;
  var MAX_CHAPTERS = 5;
  var HERO_MS = 900;
  var HERO_IMG_MS = 1200;
  var LINE_AT = 300;
  var LINE_MS = 700;
  var SHAPE_MS = 600;
  var CH_MS = 760;
  var CH_IMG_MS = 1e3;
  var RULER_MS = 600;
  var TICK_MS = 160;
  var TOP_MS = 700;
  var VL_MS = 300;
  var CELL_MS = 360;
  var ROW_STEP = 200;
  var TITLE_MS = 640;
  var TITLE_STEP = 90;
  var RISE_MS = 400;
  var RISE_PX = 10;
  var BAND_MS = 700;
  var LITE_MS = 600;
  var LITE_PX = 12;
  var OPENING_AT = 400;
  var HERO_AFTER_HEAD = 180;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var FONT_WAIT = 400;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var OUT = "cubic-bezier(.25,.8,.3,1)";
  var POP = "cubic-bezier(.3,1.6,.5,1)";
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  var filled = (value) => String(value ?? "").trim().length > 0;
  var num = (value, fallback) => value === "" || value === null || value === void 0 || !Number.isFinite(Number(value)) ? fallback : Number(value);
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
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
  var between = (c, bg, lo, hi) => {
    const k = contrast(c, bg);
    return k >= lo && k <= hi;
  };
  var far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) >= 70;
  var DEF = {
    paper: "#f7f5f0",
    ink: "#1c2330",
    muted: "#565e6c",
    line: "#dedad1",
    line2: "#b5b0a4",
    accent: "#2a55b8",
    band: "#ea6a3c",
    bandHover: "#d06038",
    onBand: "#11151d",
    ph: "#ebe6dc",
    phShape: "#a9bde9",
    phShape2: "#f3b496",
    phLine: "#6d7484",
    base: "#f4f3ef",
    text: "#191c22",
    subtle: "#5b606a",
    rule: "#d9d7d0",
    highlight: "#2f6b55",
    surface: "#ffffff"
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const isDefault = (key) => hexOf(get(key)) === DEF[key];
    const theme = palette === "theme";
    let bg, tx, mu, ln, l2, ac, band, ph, s1, s2, pl;
    if (theme) {
      bg = get("base");
      tx = lift(best(bg, [get("text"), get("ink")]), bg, 7);
      const sub = get("subtle");
      mu = contrast(sub, bg) >= 4.5 && sameSide(sub, bg, tx) && contrast(sub, bg) < contrast(tx, bg) ? sub : lift(mixRgb(tx, bg, 0.62), bg, 4.5);
      const rule = get("rule");
      ln = between(rule, bg, 1.05, 2.4) && sameSide(rule, bg, tx) ? rule : mixRgb(tx, bg, 0.12);
      l2 = mixRgb(tx, bg, 0.3);
      ac = get("highlight");
      band = isDefault("band") ? ac : get("band");
      const sf = get("surface");
      ph = between(sf, bg, 1.04, 2) ? sf : mixRgb(tx, bg, 0.06);
      s1 = isDefault("phShape") ? mixRgb(ac, ph, 0.45) : get("phShape");
      s2 = isDefault("phShape2") ? mixRgb(band, ph, 0.45) : get("phShape2");
      pl = mixRgb(tx, ph, 0.55);
    } else {
      bg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, bg) >= 7 ? ink : lift(best(bg, [ink, get("text"), get("base"), rgbOf(DEF.ink)]), bg, 7);
      const m0 = get("muted");
      mu = contrast(m0, bg) >= 4.5 && sameSide(m0, bg, tx) ? m0 : lift(mixRgb(tx, bg, 0.62), bg, 4.5);
      const l0 = get("line");
      ln = between(l0, bg, 1.05, 2.4) && sameSide(l0, bg, tx) ? l0 : mixRgb(tx, bg, 0.12);
      const l20 = get("line2");
      l2 = between(l20, bg, 1.6, 3.6) && sameSide(l20, bg, tx) ? l20 : mixRgb(tx, bg, 0.3);
      ac = get("accent");
      band = get("band");
      const p0 = get("ph");
      ph = between(p0, bg, 1.03, 1.6) ? p0 : mixRgb(tx, bg, 0.07);
      s1 = get("phShape");
      s2 = get("phShape2");
      pl = get("phLine");
    }
    if (contrast(l2, bg) < 1.6) l2 = lift(l2, bg, 1.6);
    if (contrast(ln, bg) < 1.08) ln = lift(ln, bg, 1.15);
    if (contrast(band, bg) < 1.35) band = lift(band, bg, 1.7);
    const ob0 = get("onBand");
    let ob = !theme && contrast(ob0, band) >= 4.5 ? ob0 : lift(best(band, theme ? [tx, bg] : [ob0, tx, bg]), band, 4.5);
    const bh0 = get("bandHover");
    let bh = !isDefault("bandHover") && between(bh0, band, 1.03, 1.6) ? bh0 : mixRgb(band, ob, 0.88);
    if (contrast(ob, bh) < 4.5) ob = lift(ob, bh, 4.5);
    if (contrast(ob, bh) < 4.5) bh = mixRgb(band, away(ob), 0.88);
    if (contrast(ph, bg) < 1.03) ph = lift(ph, bg, 1.08);
    if (hexOf(s1) === hexOf(s2)) s2 = mixRgb(tx, ph, 0.3);
    const shapeOk = (c) => contrast(c, ph) >= 1.3 || far(c, ph) ? c : lift(c, ph, 1.45);
    s1 = shapeOk(s1);
    s2 = shapeOk(s2);
    pl = lift(pl, ph, 3);
    const label = theme ? contrast(ac, bg) >= 4.5 ? ac : tx : lift(ac, bg, 4.5);
    const graphic = lift(ac, bg, 3);
    return {
      bg: hexOf(bg),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      l2: hexOf(l2),
      ac: hexOf(label),
      al: hexOf(graphic),
      bd: hexOf(band),
      bh: hexOf(bh),
      ob: hexOf(ob),
      ph: hexOf(ph),
      s1: hexOf(s1),
      s2: hexOf(s2),
      pl: hexOf(pl)
    };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, "Songti SC", "SimSun", serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var hov = (sel, body, pre = ".chapter") => `${pre} .next.hov ${sel},${pre} .next:has(.nlink:focus) ${sel}{${body}}
@media (hover:hover) and (pointer:fine){${pre} .next:has(a.nlink:hover) ${sel}{${body}}}`;
  var MOVING = ".chapter:not(.still):not(.lite)";
  var panes = [66, 104].flatMap((x) => [22, 64.7, 107.3].map((y) => `<rect class="glass" x="${x}" y="${y}" width="30" height="34.7"/>`)).join("");
  var SHAPES = [
    { vb: "0 0 200 160", body: '<path class="fill" d="M62 150V64A38 38 0 0 1 138 64V150Z"/><path class="ln" pathLength="1" d="M22 150.5H178"/>' },
    { vb: "0 0 200 160", body: `<path class="fill" d="M58 14H142V150H58Z"/>${panes}<path class="ln" pathLength="1" d="M40 150.5H160"/>` },
    { vb: "0 0 200 160", body: '<path class="fill" d="M28 150V126H62V102H96V78H130V54H164V150Z"/><path class="ln" pathLength="1" d="M28 104L164 30"/>' },
    { vb: "0 0 220 160", body: '<path class="fill" d="M30 80H146A6 6 0 0 1 146 92H30A6 6 0 0 1 30 80Z"/><path class="fill" d="M40 92H49V150H40ZM127 92H136V150H127Z"/><path class="fill" d="M164 110H200A4 4 0 0 1 200 118H164A4 4 0 0 1 164 110Z"/><path class="fill" d="M168 118H175V150H168ZM189 118H196V150H189Z"/><path class="ln" pathLength="1" d="M10 150.5H210"/>' }
  ];
  var css = `
.chapter{position:relative;box-sizing:border-box;inline-size:100%;padding:var(--k-pt,144px) 0 var(--k-pb,0px);overflow-x:clip;
  background:var(--k-bg);color:var(--k-tx);font-family:${BODY};
  border:0 solid var(--paper);border-right-color:var(--ink);border-bottom-color:var(--muted);border-left-color:var(--line)}
.chapter *{box-sizing:border-box}
.wrap{inline-size:var(--k-cw,1240px);max-inline-size:100%;margin:0 auto;
  border:0 solid var(--line2);border-right-color:var(--accent);border-bottom-color:var(--band);border-left-color:var(--band-hover)}
.head{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end;
  border:0 solid var(--on-band);border-right-color:var(--ph);border-bottom-color:var(--ph-shape);border-left-color:var(--ph-shape2)}
.hl{grid-column:1/span 8;min-inline-size:0}
.eyebrow{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ac);overflow-wrap:anywhere}
.title{margin:0;font-family:${DISPLAY};font-weight:400;font-size:var(--k-ts,72px);line-height:1.02;letter-spacing:-.015em;color:var(--k-tx);
  text-wrap:balance;overflow-wrap:anywhere}
.title.split .ln{display:block;overflow:hidden;padding:.12em 0;margin:-.12em 0}
.title.split .lni{display:block}
.summary{grid-column:9/span 4;min-inline-size:0;margin:0;font:400 18px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.mid .hl,.narrow .hl{grid-column:1/-1}
.mid .summary,.narrow .summary{grid-column:1/-1;max-inline-size:620px;margin-top:18px}
.narrow .summary{font-size:16px}
.hero{margin:var(--k-g1,48px) 0 0;
  border:0 solid var(--ph-line);border-right-color:var(--base);border-bottom-color:var(--text);border-left-color:var(--subtle)}
.frame{position:relative;inline-size:100%;aspect-ratio:16/9;border-radius:var(--k-r,6px);overflow:hidden;background:var(--k-ph);isolation:isolate}
.frame .pic{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;z-index:1}
.pic img,.pic video{display:block;inline-size:100%;block-size:100%}
.pic.empty img{object-fit:fill}
.phd{position:absolute;inset:0;z-index:0;pointer-events:none}
.phd .shape{position:absolute;left:0;right:0;bottom:10%;block-size:62%;inline-size:100%;display:block;overflow:visible}
.phd .marks{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;display:block;overflow:visible}
.phd .fill{fill:var(--k-s1)}
.phd.s2 .fill{fill:var(--k-s2)}
.phd .glass{fill:var(--k-ph)}
.phd path.ln,.phd .marks path{fill:none;stroke:var(--k-pl);stroke-width:1.5;stroke-dasharray:1;stroke-dashoffset:0;stroke-linecap:square}
.phd .shape path.ln{stroke-width:1.6}
.hcap{margin:12px 0 0;text-align:right;font:400 11.5px/1.5 ${MONO};color:var(--k-mu);overflow-wrap:anywhere}
.facts{position:relative;margin-top:var(--k-g2,36px);
  border:0 solid var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.flines{position:absolute;inset:0;pointer-events:none}
.fline{position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-l2);transform-origin:0 50%}
.fl{display:grid;grid-template-columns:repeat(var(--fc,5),minmax(0,1fr));margin:0}
.cell{position:relative;min-inline-size:0;padding:18px 20px 20px}
.cell.first{padding-left:0}
.cell.wide{grid-column:1/-1}
.vl{position:absolute;left:0;top:0;bottom:0;inline-size:1px;background:var(--k-ln);transform-origin:50% 0}
.cell.first .vl{display:none}
.fk{margin:0;font:500 11.5px/1.4 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.fd{margin:8px 0 0;font:500 16px/1.4 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
a.fv{color:inherit;text-decoration:none}
a.fv .fvt{text-decoration:underline;text-decoration-color:currentColor;text-decoration-thickness:1px;text-underline-offset:3px;
  transition:text-decoration-color .16s,text-decoration-thickness .16s}
a.fv .arr{display:inline-block;margin-left:.25em}
a.fv:hover .fvt,a.fv:focus-visible .fvt{text-decoration-color:var(--k-al);text-decoration-thickness:2px}
.intro{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;margin-top:var(--k-g3,96px);padding-top:20px}
.iline{position:absolute;left:0;right:0;top:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.ilabel{grid-column:1/span 3;margin:0;padding-top:.5em;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.itext{grid-column:4/span 8;min-inline-size:0}
.lead{margin:0;font-family:${DISPLAY};font-weight:400;font-size:var(--k-ls,33px);line-height:1.3;color:var(--k-tx);overflow-wrap:break-word}
.ibody{margin:24px 0 0;max-inline-size:calc((100% + 24px) * 7 / 8 - 24px);font:400 16px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.narrow .ilabel{grid-column:1/-1;padding-top:0;margin-bottom:14px}
.narrow .itext{grid-column:1/-1}
.narrow .ibody{max-inline-size:none;font-size:15px}
.chapters{display:flex;flex-direction:column;row-gap:var(--k-g5,120px);margin-top:var(--k-g4,120px)}
.ch{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start}
.cimg{grid-row:1;grid-column:1/span 7;min-inline-size:0;margin:0}
.ctext{grid-row:1;grid-column:9/span 4;min-inline-size:0;margin-top:var(--off,0px)}
.ch.even .cimg{grid-column:6/span 7}
.ch.even .ctext{grid-column:1/span 4}
.mid .ch .cimg{grid-column:1/span 6}
.mid .ch .ctext{grid-column:7/span 6}
.mid .ch.even .cimg{grid-column:7/span 6}
.mid .ch.even .ctext{grid-column:1/span 6}
.stacked .ch .ctext,.narrow .ch .ctext{display:contents}
.stacked .ch .chead{grid-row:1;grid-column:1/span 4;min-inline-size:0}
.stacked .ch .cbody{grid-row:1;grid-column:5/span 7;min-inline-size:0}
.stacked .ch .cbp{margin-top:0}
.stacked .ch .cimg{grid-row:2;grid-column:1/-1;margin-top:36px}
.narrow .ch .chead{grid-row:1;grid-column:1/-1;min-inline-size:0}
.narrow .ch .cimg{grid-row:2;grid-column:1/-1;margin-top:20px}
.narrow .ch .cbody{grid-row:3;grid-column:1/-1;min-inline-size:0;margin-top:6px}
.cidx{display:flex;align-items:center;gap:12px;margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.08em;color:var(--k-ac)}
.cdash{display:block;flex:none;inline-size:32px;block-size:1px;background:var(--k-al);transform-origin:0 50%}
.chd{margin:12px 0 0;font-family:${DISPLAY};font-weight:400;font-size:var(--k-hs,32px);line-height:1.15;color:var(--k-tx);text-wrap:balance;overflow-wrap:anywhere}
.cbp{margin:14px 0 0;font:400 16px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.narrow .cbp{font-size:15px}
.ruler{position:relative;block-size:9px;margin-top:14px}
.rl{position:absolute;left:0;right:0;top:4px;block-size:1px;background:var(--k-l2);transform-origin:0 50%}
.tk{position:absolute;top:0;inline-size:1px;block-size:9px;background:var(--k-l2)}
.tk.a{left:0}
.tk.b{right:0}
.ccap{margin:8px 0 0;font:400 11.5px/1.5 ${MONO};color:var(--k-mu);overflow-wrap:anywhere}
.norulers .ccap{margin-top:12px}
.next{position:relative;margin-top:var(--k-g6,140px);background:var(--k-bd);color:var(--k-ob);overflow:hidden;isolation:isolate}
.nhov{position:absolute;inset:0;z-index:0;background:var(--k-bh);clip-path:inset(100% 0 0 0);transition:clip-path .42s cubic-bezier(.2,.7,.2,1);pointer-events:none}
.nin{position:relative;z-index:1;inline-size:var(--k-cw,1240px);max-inline-size:calc(100% - 40px);margin:0 auto;padding:var(--k-bp,72px) 0}
.nlink{display:flex;align-items:flex-end;justify-content:space-between;gap:28px 40px;color:inherit;text-decoration:none}
a.nlink:focus-visible{outline:2px solid var(--k-ob);outline-offset:8px;border-radius:4px}
.nleft{display:block;flex:1 1 auto;min-inline-size:0}
.nlabel{display:block;margin-bottom:14px;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;overflow-wrap:anywhere}
.nname{display:block;font-family:${DISPLAY};font-weight:400;font-size:var(--k-ns,86px);line-height:1;letter-spacing:-.02em;overflow-wrap:anywhere;
  transition:transform .42s cubic-bezier(.2,.7,.2,1)}
.nright{display:flex;flex:none;align-items:flex-end;gap:28px}
.frame.nthumb{inline-size:var(--tw,220px);flex:none;transform:rotate(-2deg);transition:transform .42s cubic-bezier(.3,1.3,.5,1)}
.nbtn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:52px;padding:10px 26px;border:1.5px solid var(--k-ob);border-radius:26px;
  font:500 15px/1.2 ${BODY};text-align:center;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.nbtn .arr{display:inline-block;flex:none;transition:transform .2s}
.allw{margin:28px 0 0}
.all{font:500 14px/1.4 ${BODY};color:var(--k-ob);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px;overflow-wrap:anywhere;
  transition:text-decoration-thickness .16s}
a.all:hover,a.all:focus-visible{text-decoration-thickness:2px}
a.all:focus-visible{outline:2px solid var(--k-ob);outline-offset:4px;border-radius:2px}
${hov(".nhov", "clip-path:inset(0 0 0 0)")}
${hov(".nbtn", "background:var(--k-ob);color:var(--k-bd)")}
${hov(".nname", "transform:translateX(12px)", MOVING)}
${hov(".nbtn .arr", "transform:translateX(4px)", MOVING)}
${hov(".frame.nthumb", "transform:rotate(0deg) scale(1.04)", MOVING)}
.still .nhov,.lite .nhov,.still .nbtn,.lite .nbtn,.still .fvt,.still .all{transition:none}
.mid .nlink,.narrow .nlink{flex-direction:column;align-items:flex-start}
.mid .nleft,.narrow .nleft{flex:none;inline-size:100%}
.narrow .nlink{align-items:stretch}
.narrow .nright{display:contents}
.narrow .frame.nthumb{order:-1;margin-bottom:6px}
.narrow .nbtn{order:2;inline-size:100%}
.narrow .allw{margin-top:22px}
.lpre{opacity:0;transform:translateY(${LITE_PX}px)}
.head.pre .eyebrow,.head.pre .summary,.head.pre .title{opacity:0}
.hero.pre .frame{clip-path:inset(100% 0 0 0)}
.hero.pre .hcap{opacity:0}
.pre .phd .shape{transform:translateY(6%)}
.pre .phd path.ln,.pre .phd .marks path{stroke-dashoffset:1}
.facts.pre .fline{transform:scaleX(0)}
.facts.pre .vl{transform:scaleY(0)}
.facts.pre .fk,.facts.pre .fd{opacity:0}
.intro.pre .iline{transform:scaleX(0)}
.intro.pre .ilabel,.intro.pre .lead,.intro.pre .ibody{opacity:0}
.ch.pre .cframe{clip-path:inset(100% 0 0 0)}
.ch.pre .cidx,.ch.pre .chd,.ch.pre .cbp,.ch.pre .ccap{opacity:0}
.ch.pre .cdash,.ch.pre .rl{transform:scaleX(0)}
.ch.pre .tk{transform:scaleY(0)}
.next.pre{clip-path:inset(100% 0 0 0)}
.next.pre .nlabel,.next.pre .nname,.next.pre .nbtn,.next.pre .frame.nthumb,.next.pre .allw{opacity:0}
`;
  var played = /* @__PURE__ */ new WeakMap();
  var keyOf = (host) => host.parentNode || host;
  var hasMedia = (media) => Boolean(media && (typeof media.src === "string" && media.src.trim() || typeof Blob === "function" && media.file instanceof Blob));
  var listOf = (value, max) => (Array.isArray(value) ? value : []).slice(0, max).map((item, k) => ({ item: item && typeof item === "object" ? item : {}, k }));
  var rise = (px) => [{ opacity: 0, transform: `translateY(${px}px)` }, { opacity: 1, transform: "none" }];
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(num(motion.density, 1), 0.6, 1.4);
    const radius = clamp(num(motion.radius, 6), 0, 28);
    const stacked = motion.layout === "stacked";
    const rulers = motion.rulers !== false;
    const nextOn = motion.next !== false;
    const thumbOn = motion.nextThumb !== false;
    const subLevel = motion.headingLevel === "h2";
    const factList = listOf(config.facts, MAX_FACTS);
    const chapterList = listOf(config.chapters, MAX_CHAPTERS);
    const holder = keyOf(host);
    const seen = played.get(holder) || /* @__PURE__ */ new Set();
    played.set(holder, seen);
    const plan = colourPlan(config.style, palette);
    const art = make("article", "chapter");
    art.dataset.palette = palette;
    for (const [key, value] of Object.entries(plan)) art.style.setProperty(`--k-${key}`, value);
    art.classList.toggle("still", still);
    art.classList.toggle("lite", lite);
    art.classList.toggle("stacked", stacked);
    art.classList.toggle("norulers", !rulers);
    const widthNow = () => art.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
    root.append(art);
    const wrap = make("div", "wrap");
    art.append(wrap);
    const frames = [];
    function frameOf(path, shape, tone, alt, className) {
      const frame = make("div", `frame ${className}`);
      const media = readAt(config, path);
      const has = hasMedia(media);
      let phd = null;
      if (!has) {
        phd = make("div", `phd ${tone}`);
        phd.setAttribute("aria-hidden", "true");
        const s = SHAPES[shape % SHAPES.length];
        phd.innerHTML = `<svg class="shape" viewBox="${s.vb}" preserveAspectRatio="xMidYMax meet" focusable="false">${s.body}</svg>` + (rulers ? '<svg class="marks" focusable="false"><path pathLength="1"/><path pathLength="1"/></svg>' : "");
        frame.append(phd);
      }
      const pic = ctx.slot(path, { className: "pic" });
      const img = pic.querySelector("img,video");
      if (!has) {
        pic.classList.add("empty");
        if (img && img.localName === "img") {
          img.src = BLANK;
          img.alt = "";
        }
      } else if (img && img.localName === "img" && !filled(media.alt)) img.alt = alt || "";
      frame.append(pic);
      const out = { frame, pic, img: has ? img : null, phd, ratio: has ? ctx.ratio(path) : null };
      frames.push(out);
      return out;
    }
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const hl = make("div", "hl");
    const eyebrow = filled(config.eyebrow) ? ctx.text("p", "eyebrow", "eyebrow") : null;
    if (eyebrow) hl.append(eyebrow);
    const title = ctx.text(subLevel ? "h2" : "h1", "title", "title");
    hl.append(title);
    head.append(hl);
    const summary = filled(config.summary) ? ctx.text("p", "summary", "summary") : null;
    if (summary) head.append(summary);
    wrap.append(head);
    const heroEl = make("figure", "hero");
    heroEl.dataset.actBlock = "hero";
    const hero = frameOf("hero.image", 0, "s1", String(config.hero?.caption ?? "").trim() || String(config.title ?? "").trim(), "hframe");
    heroEl.append(hero.frame);
    const hcap = filled(config.hero?.caption) ? ctx.text("figcaption", "hcap", "hero.caption") : null;
    if (hcap) heroEl.append(hcap);
    wrap.append(heroEl);
    const factsEl = make("div", "facts");
    factsEl.dataset.actBlock = "facts";
    const flines = make("div", "flines");
    flines.setAttribute("aria-hidden", "true");
    const dl = make("dl", "fl");
    const cells = factList.map(({ k }) => {
      const cell = make("div", "cell");
      const vl = make("i", "vl");
      vl.setAttribute("aria-hidden", "true");
      const dt = ctx.text("dt", "fk", `facts.${k}.label`);
      const href = ctx.href(`facts.${k}.link`);
      let dd;
      if (href) {
        dd = make("dd", "fd");
        const a = make("a", "fv");
        a.setAttribute("href", href);
        const arr = make("span", "arr", "↗");
        arr.setAttribute("aria-hidden", "true");
        a.append(ctx.text("span", "fvt", `facts.${k}.value`), arr);
        dd.append(a);
      } else dd = ctx.text("dd", "fd", `facts.${k}.value`);
      cell.append(vl, dt, dd);
      dl.append(cell);
      return { cell, vl, dt, dd, first: false };
    });
    factsEl.append(flines, dl);
    wrap.append(factsEl);
    const intro = make("div", "intro");
    intro.dataset.actBlock = "intro";
    const iline = make("i", "iline");
    iline.setAttribute("aria-hidden", "true");
    intro.append(iline);
    const ilabel = filled(config.introLabel) ? ctx.text("p", "ilabel", "introLabel") : null;
    if (ilabel) intro.append(ilabel);
    const itext = make("div", "itext");
    const lead = ctx.text("p", "lead", "lead");
    itext.append(lead);
    const ibody = filled(config.body) ? ctx.text("p", "ibody", "body") : null;
    if (ibody) itext.append(ibody);
    intro.append(itext);
    wrap.append(intro);
    const chWrap = make("div", "chapters");
    chWrap.dataset.actBlock = "chapters";
    const chapters = chapterList.map(({ item: c, k }, i) => {
      const at = `chapters.${k}`;
      const sec = make("section", i % 2 ? "ch even" : "ch odd");
      const ctext = make("div", "ctext"), chead = make("div", "chead");
      const cidx = make("p", "cidx");
      cidx.setAttribute("aria-hidden", "true");
      const dash = make("i", "cdash");
      cidx.append(make("span", "cnum", String(i + 1).padStart(2, "0")), dash);
      const hd = ctx.text(subLevel ? "h3" : "h2", "chd", `${at}.heading`);
      chead.append(cidx, hd);
      const cbody = make("div", "cbody");
      const bp = ctx.text("p", "cbp", `${at}.body`);
      cbody.append(bp);
      ctext.append(chead, cbody);
      const cimg = make("figure", "cimg");
      const fr = frameOf(`${at}.image`, i + 1, i % 2 ? "s1" : "s2", String(c.caption ?? "").trim() || String(c.heading ?? "").trim(), "cframe");
      cimg.append(fr.frame);
      let rl = null, ticks = [];
      if (rulers) {
        const ruler = make("div", "ruler");
        ruler.setAttribute("aria-hidden", "true");
        rl = make("i", "rl");
        ticks = [make("i", "tk a"), make("i", "tk b")];
        ruler.append(rl, ...ticks);
        cimg.append(ruler);
      }
      const cap = filled(c.caption) ? ctx.text("figcaption", "ccap", `${at}.caption`) : null;
      if (cap) cimg.append(cap);
      sec.append(ctext, cimg);
      chWrap.append(sec);
      return { sec, cidx, dash, hd, cbody, bp, cimg, fr, rl, ticks, cap, i };
    });
    wrap.append(chWrap);
    let band = null, nlabel = null, nname = null, nbtn = null, thumb = null, allw = null;
    if (nextOn) {
      band = make("div", "next");
      band.dataset.actBlock = "next";
      const nhov = make("i", "nhov");
      nhov.setAttribute("aria-hidden", "true");
      const nin = make("div", "nin");
      const href = ctx.href("next.link");
      const nlink = make(href ? "a" : "div", "nlink");
      if (href) {
        nlink.setAttribute("href", href);
        nlink.setAttribute("aria-label", [String(config.next?.label ?? "").trim(), String(config.next?.name ?? "").trim()].filter(Boolean).join(": "));
      }
      const nleft = make("span", "nleft");
      if (filled(config.next?.label)) {
        nlabel = ctx.text("span", "nlabel", "next.label");
        nleft.append(nlabel);
      }
      nname = ctx.text("span", "nname", "next.name");
      nleft.append(nname);
      const nright = make("span", "nright");
      if (thumbOn) {
        thumb = frameOf("next.image", 1, "s1", String(config.next?.name ?? "").trim(), "nthumb");
        nright.append(thumb.frame);
      }
      if (filled(config.next?.cta?.text)) {
        nbtn = make("span", "nbtn");
        const arr = make("span", "arr", "→");
        arr.setAttribute("aria-hidden", "true");
        nbtn.append(ctx.text("span", "nbt", "next.cta.text"), arr);
        nright.append(nbtn);
      }
      nlink.append(nleft, nright);
      nin.append(nlink);
      if (filled(config.all?.text)) {
        allw = make("p", "allw");
        const ah = ctx.href("all.link");
        const a = make(ah ? "a" : "span", "all");
        if (ah) a.setAttribute("href", ah);
        a.append(ctx.text("span", "allt", "all.text"));
        allw.append(a);
        nin.append(allw);
      }
      band.append(nhov, nin);
      art.append(band);
    } else if (chapters.length) chapters[chapters.length - 1].cbody.dataset.actBlock = "next";
    const nextBlock = band || (chapters.length ? chapters[chapters.length - 1].cbody : intro);
    let rNow = radius, rowsInfo = [];
    const rowLines = [];
    const px = (v) => `${Math.round(v)}px`;
    function placeRows() {
      const rows = [];
      for (const x of cells) {
        const top = x.cell.offsetTop;
        let row = rows.find((r) => Math.abs(r.top - top) < 2);
        if (!row) {
          row = { top, cells: [] };
          rows.push(row);
        }
        row.cells.push(x);
      }
      rows.sort((a, b) => a.top - b.top);
      while (rowLines.length < rows.length) {
        const el = make("i", "fline");
        flines.append(el);
        rowLines.push(el);
      }
      while (rowLines.length > rows.length) rowLines.pop().remove();
      rows.forEach((r, i) => {
        rowLines[i].style.top = `${r.top}px`;
      });
      rowsInfo = rows.map((r, i) => ({ ...r, line: rowLines[i] }));
    }
    function drawPlaceholders() {
      for (const f of frames) {
        if (!f.phd) continue;
        const w = f.frame.clientWidth, h = f.frame.clientHeight;
        if (!w || !h) continue;
        const i = Math.round(clamp(w * 0.03, 8, 18)) + 0.5, a = Math.round(clamp(w * 0.04, 8, 24));
        const svg = f.phd.querySelector(".marks"), shape = f.phd.querySelector(".shape");
        let sb = h * 0.1;
        if (svg) {
          svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
          const [corners, ruler] = svg.querySelectorAll("path");
          const R = w - i, B = h - i;
          corners.setAttribute("d", `M${i} ${i + a}V${i}H${i + a}M${R - a} ${i}H${R}V${i + a}M${R} ${B - a}V${B}H${R - a}M${i + a} ${B}H${i}V${B - a}`);
          const y = Math.round(B - clamp(h * 0.05, 8, 22)) + 0.5, x0 = Math.round(i + a + 8) + 0.5, x1 = Math.round(R - a - 8) - 0.5;
          let d = `M${x0} ${y}H${x1}M${x0} ${y - 5}V${y + 5}M${x1} ${y - 5}V${y + 5}`;
          for (let k = 1; k < 10; k++) {
            const x = Math.round(x0 + (x1 - x0) * k / 10) + 0.5;
            d += `M${x} ${y - 2.5}V${y + 2.5}`;
          }
          ruler.setAttribute("d", d);
          sb = h - y + 10;
        }
        shape.style.bottom = px(sb);
        shape.style.height = px(Math.max(20, (h - sb - i - a) * 0.8));
      }
    }
    function layout() {
      const W = widthNow(), vh = window.innerHeight || 900;
      const narrow = W < 720;
      const m = narrow ? 20 : clamp(0.06 * W, 20, 96);
      const CW = Math.max(160, Math.min(1240, W - 2 * m));
      const mid = !narrow && CW < 1e3;
      const d = density;
      const set = (k, v) => art.style.setProperty(k, v);
      art.classList.toggle("narrow", narrow);
      art.classList.toggle("mid", mid);
      const pad = clamp(0.1 * W, 112, 150);
      set("--k-cw", px(CW));
      set("--k-pt", px(narrow ? Math.max(96, 96 * d) : Math.max(112, pad * d)));
      set("--k-pb", px(band ? 0 : (narrow ? 72 : pad) * d));
      set("--k-ts", px(narrow ? 34 : clamp(0.05 * W, 40, 76)));
      set("--k-ls", px(narrow ? 21 : clamp(0.023 * W, 24, 34)));
      set("--k-hs", px(narrow ? 24 : clamp(0.022 * W, 24, 32)));
      set("--k-ns", px(narrow ? 36 : clamp(0.06 * W, 40, 96)));
      set("--k-g1", px((narrow ? 36 : 48) * d));
      set("--k-g2", px(36 * d));
      set("--k-g3", px((narrow ? 64 : 96) * d));
      set("--k-g4", px((narrow ? 72 : 120) * d));
      set("--k-g5", px(Math.min((narrow ? 72 : 120) * d, 0.25 * vh)));
      set("--k-g6", px((narrow ? 96 : 140) * d));
      set("--k-bp", px((narrow ? 56 : 72) * d));
      rNow = Math.round(radius * clamp(CW / 1240, 0.6, 1) * 10) / 10;
      set("--k-r", `${rNow}px`);
      const n = cells.length;
      const c = Math.max(1, narrow ? 2 : !mid ? n : n <= 3 ? n : n === 4 ? 2 : 3);
      dl.style.setProperty("--fc", String(c));
      cells.forEach((x, i) => {
        x.first = i % c === 0;
        x.cell.classList.toggle("first", x.first);
        x.cell.classList.toggle("wide", narrow && n % 2 === 1 && i === n - 1);
      });
      let ar = hero.ratio ? clamp(hero.ratio, narrow ? 1 : 1.2, 3.2) : narrow ? 4 / 3 : 16 / 9;
      ar = Math.max(ar, CW / (0.78 * vh));
      hero.frame.style.aspectRatio = String(Math.round(ar * 1e4) / 1e4);
      for (const ch of chapters) {
        const full = stacked || narrow;
        const w = ch.cimg.clientWidth || CW;
        let r = ch.fr.ratio ? clamp(ch.fr.ratio, narrow ? 0.8 : stacked ? 1.2 : 0.7, 3.2) : stacked && !narrow ? 16 / 9 : 4 / 3;
        r = Math.max(r, w / ((stacked ? 0.78 : 0.85) * vh));
        ch.fr.frame.style.aspectRatio = String(Math.round(r * 1e4) / 1e4);
        ch.sec.style.setProperty("--off", px(full ? 0 : w / r * 0.06));
      }
      if (thumb) {
        thumb.frame.style.setProperty("--tw", px(narrow ? 140 : mid ? 180 : 220));
        thumb.frame.style.aspectRatio = String(thumb.ratio ? Math.round(clamp(thumb.ratio, 0.6, 3.2) * 1e4) / 1e4 : 4 / 3);
      }
      if (chapters.length) {
        const over = chapters[0].fr.frame.getBoundingClientRect().top - hero.frame.getBoundingClientRect().bottom - 0.8 * vh;
        if (over > 0) set("--k-g4", px(Math.max(72 * d, (narrow ? 72 : 120) * d - over)));
      }
      placeRows();
      drawPlaceholders();
    }
    const blocks = [];
    const anyRunning = () => blocks.some((b) => b.state === "run");
    let raf = 0, lastFrame = 0, ready = false, deferred = false;
    const tick = () => {
      lastFrame = performance.now();
      raf = anyRunning() ? requestAnimationFrame(tick) : 0;
    };
    function addBlock(key, el, need, build) {
      const b = { key, el, need, build, state: still || seen.has(key) ? "done" : "wait", anims: /* @__PURE__ */ new Set(), delay: 0, cleanup: null };
      if (b.state === "wait") el.classList.add(lite ? "lpre" : "pre");
      blocks.push(b);
      return b;
    }
    const anim = (b, el, frames2, ms, at, easing) => {
      if (!el) return null;
      const a = el.animate(frames2, { duration: ms, delay: b.delay + at, easing, fill: "backwards" });
      b.anims.add(a);
      a.onfinish = () => {
        b.anims.delete(a);
        if (!b.anims.size && b.state === "run") endBlock(b);
      };
      return a;
    };
    scope.add(() => {
      if (raf) cancelAnimationFrame(raf);
      for (const b of blocks) {
        for (const a of b.anims) a.cancel();
        b.anims.clear();
      }
    });
    function startBlock(b) {
      b.el.classList.remove("pre", "lpre");
      if (lite) anim(b, b.el, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, 0, EASE);
      else b.build(b);
    }
    function play(b, delay = 0) {
      if (b.state !== "wait") return;
      b.state = "run";
      b.delay = delay;
      startBlock(b);
      if (!b.anims.size) {
        endBlock(b);
        return;
      }
      lastFrame = performance.now();
      if (!raf) raf = requestAnimationFrame(tick);
      keepPolling();
    }
    function endBlock(b) {
      b.state = "done";
      seen.add(b.key);
      b.el.classList.remove("pre", "lpre");
      if (b.cleanup) {
        const undo = b.cleanup;
        b.cleanup = null;
        undo();
      }
      if (deferred && !anyRunning()) relayout(true);
    }
    function finishBlock(b) {
      const list = [...b.anims];
      b.anims.clear();
      for (const a of list) {
        a.onfinish = null;
        a.cancel();
      }
      endBlock(b);
    }
    function settleBlock(b) {
      if (b.state === "run" || b.state === "frozen") finishBlock(b);
      else if (b.state === "wait") endBlock(b);
    }
    const settleAll = () => {
      for (const b of blocks) settleBlock(b);
    };
    const settleSeen = () => {
      const vh = window.innerHeight;
      for (const b of blocks) if (b.state !== "done" && b.el.getBoundingClientRect().top < vh) settleBlock(b);
    };
    function revealFrame(b, f, ms, imgMs, scale) {
      anim(b, f.frame, [{ clipPath: `inset(100% 0 0 0 round ${rNow}px)` }, { clipPath: `inset(0 0 0 0 round ${rNow}px)` }], ms, 0, EASE);
      if (f.img) anim(b, f.img, [{ transform: `scale(${scale})` }, { transform: "none" }], imgMs, 0, EASE);
      if (f.phd) placeholderIn(b, f, 0);
    }
    function placeholderIn(b, f, at) {
      anim(b, f.phd.querySelector(".shape"), [{ transform: "translateY(6%)" }, { transform: "none" }], SHAPE_MS, at + 100, EASE);
      for (const p of f.phd.querySelectorAll("path.ln,.marks path")) anim(b, p, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], LINE_MS, at + LINE_AT, OUT);
    }
    function splitTitle() {
      const text = String(config.title ?? "");
      const nodes = text.split(/(\s+)/).filter((s) => s.length).map((s) => /^\s+$/.test(s) ? document.createTextNode(s) : make("span", "w", s));
      title.replaceChildren(...nodes);
      const lines = [];
      let current = null, lastTop = null;
      for (const node of nodes) {
        if (node.nodeType === 1) {
          const top = node.offsetTop;
          if (current === null || Math.abs(top - lastTop) > 2) {
            current = [];
            lines.push(current);
            lastTop = top;
          }
        } else if (!current) {
          current = [];
          lines.push(current);
        }
        current.push(node);
      }
      title.replaceChildren();
      title.classList.add("split");
      return lines.map((group) => {
        const ln = make("span", "ln"), inner = make("span", "lni");
        inner.append(...group);
        ln.append(inner);
        title.append(ln);
        return inner;
      });
    }
    const headB = addBlock("head", head, 0.01, (b) => {
      let t = 0;
      if (eyebrow) {
        anim(b, eyebrow, rise(RISE_PX), RISE_MS, 0, EASE);
        t = 80;
      }
      const lines = splitTitle();
      b.cleanup = () => {
        title.classList.remove("split");
        title.textContent = String(config.title ?? "");
      };
      lines.forEach((el, j) => anim(b, el, [{ transform: "translateY(125%)" }, { transform: "none" }], TITLE_MS, t + j * TITLE_STEP, EASE));
      if (summary) anim(b, summary, rise(RISE_PX), RISE_MS, t + Math.max(0, lines.length - 1) * TITLE_STEP + 260, EASE);
    });
    const heroB = addBlock("hero", heroEl, 0.15, (b) => {
      revealFrame(b, hero, HERO_MS, HERO_IMG_MS, 1.08);
      if (hcap) anim(b, hcap, rise(6), RISE_MS, 560, EASE);
    });
    addBlock("facts", factsEl, 0.3, (b) => {
      const W = dl.clientWidth || 1;
      rowsInfo.forEach((row, r) => {
        const t0 = r * ROW_STEP;
        anim(b, row.line, [{ transform: "scaleX(0)" }, { transform: "none" }], TOP_MS, t0, OUT);
        for (const x of row.cells) {
          const t = t0 + clamp(x.cell.offsetLeft / W, 0, 1) * TOP_MS;
          if (!x.first) anim(b, x.vl, [{ transform: "scaleY(0)" }, { transform: "none" }], VL_MS, t, OUT);
          anim(b, x.dt, rise(RISE_PX), CELL_MS, t + 60, EASE);
          anim(b, x.dd, rise(RISE_PX), CELL_MS, t + 120, EASE);
        }
      });
    });
    addBlock("intro", intro, 0.2, (b) => {
      anim(b, iline, [{ transform: "scaleX(0)" }, { transform: "none" }], TOP_MS, 0, OUT);
      if (ilabel) anim(b, ilabel, rise(RISE_PX), RISE_MS, 120, EASE);
      anim(b, lead, rise(14), 480, 200, EASE);
      if (ibody) anim(b, ibody, rise(RISE_PX), RISE_MS + 40, 330, EASE);
    });
    chapters.forEach((ch) => addBlock(`ch${ch.i}`, ch.sec, 0.2, (b) => {
      revealFrame(b, ch.fr, CH_MS, CH_IMG_MS, 1.06);
      anim(b, ch.cidx, rise(8), 360, 80, EASE);
      anim(b, ch.dash, [{ transform: "scaleX(0)" }, { transform: "none" }], 360, 200, OUT);
      anim(b, ch.hd, rise(RISE_PX), RISE_MS, 280, EASE);
      anim(b, ch.bp, rise(RISE_PX), RISE_MS, 360, EASE);
      if (ch.rl) {
        anim(b, ch.rl, [{ transform: "scaleX(0)" }, { transform: "none" }], RULER_MS, CH_MS / 2, OUT);
        for (const tk of ch.ticks) anim(b, tk, [{ transform: "scaleY(0)" }, { transform: "none" }], TICK_MS, CH_MS / 2 + RULER_MS - 40, POP);
      }
      if (ch.cap) anim(b, ch.cap, rise(6), 360, CH_MS, EASE);
    }));
    if (band) addBlock("next", band, 0.2, (b) => {
      anim(b, band, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], BAND_MS, 0, EASE);
      if (nlabel) anim(b, nlabel, rise(RISE_PX), RISE_MS, 220, EASE);
      anim(b, nname, [{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }], 560, 260, EASE);
      if (thumb) {
        anim(b, thumb.frame, [{ opacity: 0, transform: "translateY(18px) rotate(-2deg)" }, { opacity: 1, transform: "rotate(-2deg)" }], 520, 340, EASE);
        if (thumb.phd) placeholderIn(b, thumb, 360);
      }
      if (nbtn) anim(b, nbtn, rise(RISE_PX), RISE_MS, 420, EASE);
      if (allw) anim(b, allw, rise(RISE_PX), RISE_MS, 500, EASE);
    });
    let frozenY = 0;
    function freezeHero() {
      const b = heroB;
      for (const a of b.anims) {
        a.onfinish = null;
        a.cancel();
      }
      b.anims.clear();
      b.state = "frozen";
      b.delay = 0;
      b.el.classList.remove("pre", "lpre");
      b.build(b);
      for (const a of b.anims) {
        a.pause();
        a.currentTime = OPENING_AT;
      }
      keepPolling();
    }
    const exposure = (el) => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      if (!(r.height > 0)) return 0;
      return (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / Math.min(r.height, vh);
    };
    function check() {
      if (!ready) return;
      for (const b of blocks) {
        if (b.state !== "wait") continue;
        if (b.el.getBoundingClientRect().bottom <= 0) endBlock(b);
        else if (exposure(b.el) >= b.need) play(b);
      }
    }
    let lastW = -1, lastVh = -1;
    function relayout(force = false) {
      const y = window.scrollY, w = widthNow(), vh = window.innerHeight;
      if (!force && w === lastW && vh === lastVh) return;
      if (anyRunning() && w === lastW && vh === lastVh) {
        deferred = true;
        return;
      }
      lastW = w;
      lastVh = vh;
      deferred = false;
      for (const b of blocks) if (b.state === "run") finishBlock(b);
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    }
    relayout(true);
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), driftAt = 0, polling = false;
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (heroB.state === "frozen" && Math.abs(y - frozenY) > 4) finishBlock(heroB);
      if (jump) settleSeen();
      else check();
    }, { passive: true });
    function poll() {
      polling = false;
      if (blocks.every((b) => b.state === "done")) return;
      const now = performance.now(), y = window.scrollY;
      if (heroB.state === "frozen" && Math.abs(y - frozenY) > 4 && now - lastEventAt > 200) finishBlock(heroB);
      const off = Math.abs(y - eventY) > 0.5;
      if (!off) driftAt = 0;
      else if (!driftAt) driftAt = now;
      if (off && now - driftAt >= 200 && now - lastEventAt > 200) {
        prevY = eventY = y;
        lastEventAt = now;
        driftAt = 0;
        settleSeen();
      } else if (anyRunning() && now - lastFrame > STALL) {
        for (const b of blocks) if (b.state === "run") finishBlock(b);
      } else check();
      keepPolling();
    }
    function keepPolling() {
      if (!polling && blocks.some((b) => b.state !== "done")) {
        polling = true;
        scope.later(poll, POLL);
      }
    }
    keepPolling();
    scope.listen(window, "resize", () => relayout());
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (widthNow() !== lastW) relayout();
        else if (!anyRunning()) placeRows();
      });
      watch.observe(art);
      scope.observe(watch);
    }
    const fontsReady = document.fonts?.ready || Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, FONT_WAIT))]).then(() => {
      if (!scope.alive) return;
      relayout(true);
      ready = true;
      const vh = window.innerHeight;
      for (const b of blocks) {
        if (b.state !== "wait") continue;
        const r = b.el.getBoundingClientRect();
        if (r.bottom <= 0) endBlock(b);
        else if (exposure(b.el) >= b.need || b === headB && r.top < vh) play(b, b === heroB && headB.state === "run" ? HERO_AFTER_HEAD : 0);
      }
      keepPolling();
    });
    fontsReady.then(() => {
      if (scope.alive && ready) relayout(true);
    });
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clearHover = () => {
      if (band) band.classList.remove("hov");
    };
    function posFor(id) {
      const vh = window.innerHeight, top = docTop(art), bottom = top + art.offsetHeight;
      const act = PREVIEW_POINTS[id] ? PREVIEW_POINTS[id][0] : id;
      let y;
      if (act === "head") y = top;
      else if (act === "hero") y = docTop(heroEl) - top < 0.5 * vh ? top : docTop(heroEl) - 0.12 * vh;
      else if (act === "facts") y = docTop(factsEl) + factsEl.offsetHeight / 2 - 0.5 * vh;
      else if (act === "intro") y = docTop(intro) - 0.2 * vh;
      else if (act === "chapters") y = docTop(chWrap) - 0.1 * vh;
      else y = Math.max(top, docTop(nextBlock) + nextBlock.offsetHeight - vh + (band ? 0 : Math.min(0.16 * vh, 140)));
      if (PREVIEW_POINTS[id]) y = Math.min(y, Math.max(0, bottom - vh));
      return clamp(y, 0, maxScroll());
    }
    function locate(idv) {
      const id = String(idv);
      const act = PREVIEW_POINTS[id] ? PREVIEW_POINTS[id][0] : id;
      if (!SPANS.some((s) => s[0] === act)) return null;
      clearHover();
      const opening = id === "opening" && !still && !lite;
      for (const b of blocks) if (!(opening && b === heroB)) settleBlock(b);
      if (opening) freezeHero();
      if (id === "next-hover" && band) band.classList.add("hov");
      const y = posFor(id);
      prevY = eventY = frozenY = y;
      lastEventAt = performance.now();
      return y;
    }
    function reveal(path) {
      const p = String(path ?? "");
      clearHover();
      settleAll();
      const vh = window.innerHeight;
      let y = null, m;
      if (m = /^chapters\.(\d+)(\.|$)/.exec(p)) {
        const ch = chapters.find((c, i) => chapterList[i].k === Number(m[1]));
        if (ch) y = clamp(docTop(ch.sec) - 0.12 * vh, 0, maxScroll());
      } else if (/^facts(\.|$)/.test(p)) y = posFor("facts");
      else if (/^(next|all)(\.|$)/.test(p)) {
        if (band) band.classList.add("hov");
        y = posFor("next");
      } else if (/^hero(\.|$)/.test(p)) y = posFor("hero");
      else if (/^(introLabel|lead|body)$/.test(p)) y = posFor("intro");
      else if (/^(eyebrow|title|summary)$/.test(p)) y = posFor("head");
      if (y === null) y = posFor("head");
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = frozenY = window.scrollY;
      lastEventAt = performance.now();
    }
    return { reveal, refresh() {
      relayout(true);
    }, locate };
  }

  // components/unveil-ledger-case-study/src/index.js
  var defaults = {
    "eyebrow": "Residential renovation",
    "title": "The Larch House",
    "summary": "A tired 1930s terrace opened up into one bright kitchen, a garden room and a staircase built to last another century.",
    "hero": {
      "image": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20352%20468%2C%20672%20522%2C%20960%20576%20S%201408%20486.00000000000006%2C%201600%20540%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20480%20630%2C%20960%20810%2C%201600%20684%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20800%20900%20C%20832%20828%2C%20927.9999999999999%20774%2C%20992%20738%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      },
      "caption": "Garden room, east side"
    },
    "facts": [
      {
        "label": "Client",
        "value": "Private homeowners",
        "link": ""
      },
      {
        "label": "Location",
        "value": "Bristol, UK",
        "link": ""
      },
      {
        "label": "Year",
        "value": "2025",
        "link": ""
      },
      {
        "label": "Scope",
        "value": "Full renovation, joinery, garden room",
        "link": ""
      },
      {
        "label": "Partner",
        "value": "Fern Street Studio",
        "link": "#"
      }
    ],
    "introLabel": "Overview",
    "lead": "We kept the brick, the bay window and the original stair line, and rebuilt almost everything else around them.",
    "body": "The brief was simple: more light, one big room for cooking and eating, and storage that does not look like storage. Over fourteen weeks we took the back of the house down to its frame, added a timber garden room and built every cupboard in our own workshop.",
    "chapters": [
      {
        "heading": "Opening up the ground floor",
        "body": "Two small rooms and a dark corridor became one long space. A steel beam carries the house above, hidden behind an oak lining that runs the full length of the ceiling.",
        "caption": "Kitchen, looking towards the garden",
        "image": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "heading": "A garden room in larch",
        "body": "The new room sits on a low brick plinth and is clad in untreated larch that will weather to silver. Wide doors fold back, so kitchen and garden read as one floor.",
        "caption": "Larch cladding, week ten",
        "image": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "heading": "Joinery from our workshop",
        "body": "Every cupboard, shelf and the new stair balustrade was cut and finished in our workshop, then fitted on site in four days.",
        "caption": "Stair balustrade in oiled ash",
        "image": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        }
      }
    ],
    "next": {
      "label": "Next project",
      "name": "Orchard Lane Kitchen",
      "link": "#",
      "cta": {
        "text": "View project"
      },
      "image": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22600%22%20viewBox%3D%220%200%20800%20600%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22320%22%20cy%3D%22216%22%20r%3D%2296%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20396%20C%20176%20312%2C%20336%20348%2C%20480%20384%20S%20704%20324%2C%20800%20360%20L%20800%20600%20L%200%20600%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20480%20C%20240%20420%2C%20480%20540%2C%20800%20456%20L%20800%20600%20L%200%20600%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20400%20600%20C%20416%20552%2C%20463.99999999999994%20516%2C%20496%20491.99999999999994%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2215%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%22600%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "fitMode": "source",
        "focalX": 50,
        "focalY": 50
      }
    },
    "all": {
      "text": "All projects",
      "link": "#"
    },
    "style": {
      "paper": "#f7f5f0",
      "ink": "#1c2330",
      "muted": "#565e6c",
      "line": "#dedad1",
      "line2": "#b5b0a4",
      "accent": "#2a55b8",
      "band": "#ea6a3c",
      "bandHover": "#d06038",
      "onBand": "#11151d",
      "ph": "#ebe6dc",
      "phShape": "#a9bde9",
      "phShape2": "#f3b496",
      "phLine": "#6d7484",
      "base": "#f4f3ef",
      "text": "#191c22",
      "subtle": "#5b606a",
      "rule": "#d9d7d0",
      "highlight": "#2f6b55",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 6,
      "layout": "alternate",
      "rulers": true,
      "next": true,
      "nextThumb": true,
      "headingLevel": "h1"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-unveil-ledger-case-study",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "title", "maxLength": 60, "required": true }, { "path": "summary", "maxLength": 200 }, { "path": "hero.caption", "maxLength": 60 }, { "path": "facts.0.label", "maxLength": 18, "required": true }, { "path": "facts.0.value", "maxLength": 60, "required": true }, { "path": "facts.1.label", "maxLength": 18, "required": true }, { "path": "facts.1.value", "maxLength": 60, "required": true }, { "path": "facts.2.label", "maxLength": 18, "required": true }, { "path": "facts.2.value", "maxLength": 60, "required": true }, { "path": "facts.3.label", "maxLength": 18, "required": true }, { "path": "facts.3.value", "maxLength": 60, "required": true }, { "path": "facts.4.label", "maxLength": 18, "required": true }, { "path": "facts.4.value", "maxLength": 60, "required": true }, { "path": "introLabel", "maxLength": 20 }, { "path": "lead", "maxLength": 260, "required": true }, { "path": "body", "maxLength": 620 }, { "path": "chapters.0.heading", "maxLength": 48, "required": true }, { "path": "chapters.0.body", "maxLength": 520, "required": true }, { "path": "chapters.0.caption", "maxLength": 60 }, { "path": "chapters.1.heading", "maxLength": 48, "required": true }, { "path": "chapters.1.body", "maxLength": 520, "required": true }, { "path": "chapters.1.caption", "maxLength": 60 }, { "path": "chapters.2.heading", "maxLength": 48, "required": true }, { "path": "chapters.2.body", "maxLength": 520, "required": true }, { "path": "chapters.2.caption", "maxLength": 60 }, { "path": "next.label", "maxLength": 20 }, { "path": "next.name", "maxLength": 48, "required": true }, { "path": "next.cta.text", "maxLength": 22 }, { "path": "all.text", "maxLength": 22 }],
    links: [{ "path": "facts.0.link", "maxLength": 600 }, { "path": "facts.1.link", "maxLength": 600 }, { "path": "facts.2.link", "maxLength": 600 }, { "path": "facts.3.link", "maxLength": 600 }, { "path": "facts.4.link", "maxLength": 600 }, { "path": "next.link", "maxLength": 600 }, { "path": "all.link", "maxLength": 600 }],
    slots: [{ "path": "hero.image", "width": 1600, "height": 900, "fit": "cover", "resize": true }, { "path": "chapters.0.image", "width": 1200, "height": 900, "fit": "cover", "resize": true }, { "path": "chapters.1.image", "width": 1200, "height": 900, "fit": "cover", "resize": true }, { "path": "next.image", "width": 800, "height": 600, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 28 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
