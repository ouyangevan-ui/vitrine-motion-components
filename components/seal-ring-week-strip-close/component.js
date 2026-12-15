/*! seal-ring-week-strip-close · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SealRingWeekStripClose = (() => {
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

  // components/seal-ring-week-strip-close/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/seal-ring-week-strip-close/src/runtime/scope.js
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

  // components/seal-ring-week-strip-close/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/seal-ring-week-strip-close/src/runtime/media.js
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
      node.setAttribute("aria-label", typeof entry?.alt === "string" && entry.alt ? entry.alt : "Video");
      if (address) node.src = address;
      if (!still && address) node.play()?.catch(() => {
      });
      scope.add(() => {
        node.pause();
        node.removeAttribute("src");
        node.load();
      });
    } else {
      node.alt = typeof entry?.alt === "string" ? entry.alt : "Image";
      node.decoding = "async";
      node.draggable = false;
      if (address) node.src = address;
      scope.add(() => node.removeAttribute("src"));
    }
    box.append(node);
    return box;
  }

  // components/seal-ring-week-strip-close/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/seal-ring-week-strip-close/src/runtime/form.js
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

  // components/seal-ring-week-strip-close/src/runtime/element.js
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

  // components/seal-ring-week-strip-close/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/seal-ring-week-strip-close/src/effect.js
  var NARROW = 720;
  var DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var MAX_LEGAL = 3;
  var SPANS = [["welcome", 0.28, 0.58], ["week", 0.58, 1.06], ["footer", 1.06, 1.21]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { settled: ["week", 0.5], "hover-fri": ["week", 0.5] };
  var DEF = {
    ground: "#191c23",
    panel: "#222833",
    line: "#39414f",
    line2: "#56607a",
    text: "#e8e2d4",
    textStrong: "#f6f1e6",
    muted: "#a6a293",
    accent: "#caa66b",
    button: "#3a4a3f",
    buttonText: "#ecd8b0",
    glow: "#6d4a78",
    base: "#191c23",
    surface: "#222833",
    highlight: "#caa66b"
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
    let gr, pn, tx, ts, mu, ln, l2, acRaw, bt, gl;
    if (!theme) {
      gr = get("ground");
      pn = get("panel");
      if (contrast(gr, pn) < 1.08) pn = mixRgb(away(gr), gr, luminance(gr) < 0.2 ? 0.07 : 0.05);
      const pickOr = (key, bg, min) => {
        if (contrast(get(key), bg) >= min) return get(key);
        if (contrast(def(key), bg) >= min) return def(key);
        return lift(best(bg, [get(key), def(key)]), bg, min);
      };
      tx = pickOr("text", pn, 7);
      ts = pickOr("textStrong", pn, 7);
      mu = pickOr("muted", pn, 4.5);
      ln = within(get("line"), pn, 1.2, 3.2) ? get("line") : mixRgb(tx, pn, 0.18);
      l2 = within(get("line2"), pn, 1.5, 5) ? get("line2") : mixRgb(tx, pn, 0.34);
      acRaw = get("accent");
      bt = get("button");
      gl = get("glow");
    } else {
      gr = get("base");
      pn = get("surface");
      if (contrast(gr, pn) < 1.03) pn = mixRgb(get("text"), gr, 0.05);
      tx = lift(get("text"), pn, 7);
      ts = lift(mixRgb(away(pn), tx, 0.1), pn, 7);
      mu = contrast(get("muted"), pn) >= 4.5 ? get("muted") : lift(mixRgb(tx, pn, 0.62), pn, 4.5);
      ln = within(get("line"), pn, 1.1, 3.2) ? get("line") : mixRgb(tx, pn, 0.16);
      l2 = within(get("line2"), pn, 1.4, 5) ? get("line2") : mixRgb(tx, pn, 0.3);
      acRaw = get("highlight");
      bt = get("highlight");
      gl = get("highlight");
    }
    const ac = lift(acRaw, pn, 4.5);
    const bx = !theme && contrast(get("buttonText"), bt) >= 4.5 ? get("buttonText") : lift(best(bt, theme ? [gr, tx] : [get("buttonText"), def("buttonText"), tx, gr]), bt, 4.5);
    const hv = lift(best(ac, [gr, tx, pn]), ac, 4.5);
    const light = luminance(gr) > 0.35;
    const out = {
      gr,
      pn,
      tx,
      ts,
      mu,
      ln,
      l2,
      ac,
      bt,
      bx,
      hv,
      gl,
      txG: lift(tx, gr, 7),
      muG: lift(mu, gr, 4.5),
      acG: lift(acRaw, gr, 4.5),
      lnG: contrast(ln, gr) >= 1.15 ? ln : mixRgb(tx, gr, 0.2)
    };
    const plan = { light, glowOpacity: light ? 0.35 : 0.55 };
    for (const [key, value] of Object.entries(out)) plan[key] = hexOf(value);
    return plan;
  }
  var PLAN_KEYS = ["gr", "pn", "tx", "ts", "mu", "ln", "l2", "ac", "bt", "bx", "hv", "gl", "txG", "muG", "acG", "lnG"];
  var SEG = /^(\d{1,2})(?:[:.](\d{2}))?\s*(?:-|–|—|to)\s*(\d{1,2})(?:[:.](\d{2}))?$/i;
  function parseHours(raw) {
    const text = String(raw ?? "").trim();
    if (!text || /^closed$/i.test(text)) return { closed: true };
    const segs = [];
    for (const part of text.split(",").map((s) => s.trim()).filter(Boolean)) {
      const m = SEG.exec(part);
      if (!m) return { raw: text };
      const a = [+m[1], +(m[2] || 0)], b = [+m[3], +(m[4] || 0)];
      if (a[0] > 24 || b[0] > 24 || a[1] > 59 || b[1] > 59) return { raw: text };
      segs.push([a, b]);
    }
    return segs.length ? { segs } : { raw: text };
  }
  var pageLang = () => {
    const l = typeof document !== "undefined" && document.documentElement.lang || "en";
    try {
      return Intl.getCanonicalLocales(l)[0] || "en";
    } catch {
      return "en";
    }
  };
  var timeParts = ([h, m], twelve, lang) => {
    const at = new Date(2e3, 0, 1, h % 24, m);
    if (!twelve) {
      const nf = new Intl.NumberFormat(lang, { useGrouping: false });
      return new Intl.DateTimeFormat(lang, { hour: "numeric", minute: "2-digit", hourCycle: "h23" }).formatToParts(at).map((p) => p.type === "hour" ? { ...p, value: nf.format(h) } : p);
    }
    const f = new Intl.DateTimeFormat(lang, { hour: "numeric", ...m ? { minute: "2-digit" } : {}, hour12: true });
    const en = /^en(-|$)/i.test(f.resolvedOptions().locale);
    return f.formatToParts(at).map((p) => en && p.type === "dayPeriod" ? { ...p, value: p.value.toLowerCase() } : en && p.type === "literal" && /^\s+$/.test(p.value) ? { ...p, value: " " } : p);
  };
  var joinParts = (parts) => parts.map((p) => p.value).join("");
  function formatSeg([a, b], clock, lang = pageLang()) {
    const twelve = clock !== "24h" && new Intl.DateTimeFormat(lang, { hour: "numeric" }).resolvedOptions().hour12 === true;
    const x = timeParts(a, twelve, lang), y = timeParts(b, twelve, lang);
    const px = x.findIndex((p) => p.type === "dayPeriod"), py = y.findIndex((p) => p.type === "dayPeriod");
    if (twelve && px > 0 && px === x.length - 1 && py === y.length - 1 && x[px].value === y[py].value) x.splice(x[px - 1].type === "literal" ? px - 1 : px);
    return `${joinParts(x)} – ${joinParts(y)}`;
  }
  var DAY_INDEX = { mon: 0, tue: 1, wed: 2, thu: 3, fri: 4, sat: 5, sun: 6 };
  var weekdayName = (d, style = "long", lang = pageLang()) => new Intl.DateTimeFormat(lang, { weekday: style }).format(new Date(2e3, 0, 3 + DAY_INDEX[d]));
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var OUT = "cubic-bezier(.2,.7,.2,1)";
  var css = `
.chapter{position:relative;display:block;inline-size:100%;box-sizing:border-box;isolation:isolate;overflow:clip;
  padding:var(--k-pt,160px) var(--k-m,96px) 48px;background-color:var(--k-gr);color:var(--k-tx);
  border:0 solid var(--ground);border-right-color:var(--panel);border-bottom-color:var(--text);border-left-color:var(--text-strong);
  outline:0 solid var(--muted);caret-color:var(--line);text-decoration-color:var(--line2)}
.chapter *,.chapter *::before,.chapter *::after{box-sizing:border-box}
.wrap{position:relative;z-index:1;max-inline-size:1240px;margin-inline:auto;
  border:0 solid var(--accent);border-right-color:var(--button);border-bottom-color:var(--button-text);border-left-color:var(--glow);
  outline:0 solid var(--base);caret-color:var(--surface);text-decoration-color:var(--highlight)}
.glow{position:absolute;z-index:0;left:var(--k-gx,70%);top:var(--k-gy,70%);inline-size:var(--k-gd,900px);block-size:var(--k-gd,900px);
  margin:calc(var(--k-gd,900px) / -2) 0 0 calc(var(--k-gd,900px) / -2);pointer-events:none;color:var(--glow)}
.gp,.dx,.dy,.blob{position:absolute;inset:0}
.dx{animation:srwsc-x var(--k-gt,24s) ease-in-out infinite alternate}
.dy{animation:srwsc-y var(--k-gt,24s) ease-in-out infinite alternate;animation-delay:calc(var(--k-gt,24s) / -4)}
.blob{border-radius:50%;opacity:var(--k-go,.55);background-image:radial-gradient(closest-side,var(--k-gl) 0%,color-mix(in srgb,var(--k-gl) 78%,transparent) 22%,color-mix(in srgb,var(--k-gl) 45%,transparent) 48%,color-mix(in srgb,var(--k-gl) 16%,transparent) 74%,transparent 100%)}
.lite .blob{background-image:radial-gradient(closest-side,var(--k-gl),transparent)}
.lite .dx,.lite .dy,.still .dx,.still .dy{animation:none}
.away .dx,.away .dy{animation-play-state:paused}
@keyframes srwsc-x{from{transform:translateX(-6%)}to{transform:translateX(6%)}}
@keyframes srwsc-y{from{transform:translateY(-4%)}to{transform:translateY(4%)}}
.panel{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;background-color:var(--k-pn);
  border:1px solid var(--k-ln);border-radius:var(--k-r,2px);padding:var(--k-pp,96px) var(--k-px,96px) var(--k-pb,72px)}
.noframe .panel{border-color:transparent}
.seal{position:absolute;left:50%;top:-1px;inline-size:var(--k-sd,72px);block-size:var(--k-sd,72px);transform:translate(-50%,-50%)}
.seal svg{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible;transform:rotate(-90deg)}
.seal .bgc{fill:var(--k-gr)}
.seal .o,.seal .i{fill:none;stroke:var(--k-acG);stroke-dasharray:1;stroke-dashoffset:0}
.seal .o{stroke-width:1}
.seal .i{stroke-width:.75}
.sealt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:400 var(--k-sf,30px)/1 ${DISPLAY};letter-spacing:0;color:var(--k-acG);white-space:nowrap}
.pend-top .seal .o{stroke-dashoffset:1}
.pend-top .seal .i{stroke-dashoffset:-1}
.pend-top .sealt{color:var(--k-gr)}
.top{display:flex;flex-direction:column;align-items:center;inline-size:100%}
.eye{margin:0 0 calc(16px * var(--k-dn,1));max-inline-size:100%;font:500 12px/1.4 ${MONO};letter-spacing:.18em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.head{margin:0;max-inline-size:100%;font:400 var(--k-hf,56px)/1.08 ${DISPLAY};letter-spacing:.02em;color:var(--k-ac);text-wrap:balance}
.wd{display:inline-block;white-space:nowrap}
.ch{display:inline-block}
.pend-top .ch{color:var(--k-pn);transform:translateY(.12em) scale(.98)}
.rule{display:block;inline-size:var(--k-rw,360px);block-size:1px;margin-top:calc(20px * var(--k-dn,1));background-color:var(--k-ac)}
.pend-top .rule{transform:scaleX(0)}
.addr{margin:calc(24px * var(--k-dn,1)) 0 0;max-inline-size:min(100%,36em);font:400 16px/1.55 ${BODY};color:var(--k-tx);white-space:pre-line;overflow-wrap:anywhere}
.map{display:inline-block;margin-top:10px;padding-block:6px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-ac);text-decoration:none}
.addr + .map{margin-top:4px}
.u{background-image:linear-gradient(var(--k-ln),var(--k-ln));background-repeat:no-repeat;background-position:0 100%;background-size:100% 1px;padding-bottom:3px}
.foot .u{background-image:linear-gradient(var(--k-lnG),var(--k-lnG))}
.lg .u{background-size:0 1px}
a:hover .u{background-image:linear-gradient(var(--k-ac),var(--k-ac));background-size:100% 1px;animation:srwsc-draw .22s ease-out}
.foot a:hover .u{background-image:linear-gradient(var(--k-acG),var(--k-acG))}
.still a:hover .u{animation:none}
@keyframes srwsc-draw{from{background-size:0 1px}to{background-size:100% 1px}}
.chapter a:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.chapter .foot a:focus-visible{outline-color:var(--k-acG)}
.chapter .cell dt:focus-visible{outline:2px solid var(--k-ac);outline-offset:5px;border-radius:1px}
.wk{display:flex;flex-direction:column;align-items:center;inline-size:100%;margin-top:calc(48px * var(--k-dn,1))}
.top + .wk{margin-top:calc(48px * var(--k-dn,1))}
.box{position:relative;inline-size:min(960px,100%)}
.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));margin:0;padding:0}
.cell{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-inline-size:0;min-block-size:96px;padding:18px 6px}
.cell dt{margin:0;font:500 12px/1.3 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu);transition:color .2s linear;max-inline-size:100%;overflow-wrap:anywhere;outline:none}
.cell dd{margin:0;display:flex;flex-direction:column;align-items:center;gap:3px;max-inline-size:100%;font:400 var(--k-tf,22px)/1.15 ${DISPLAY};color:var(--k-tx);
  font-variant-numeric:lining-nums tabular-nums;transition:color .2s linear;overflow-wrap:anywhere}
.nw .cell dd span{white-space:nowrap}
.cell dd .s2{font-size:calc(var(--k-tf,22px) * .73)}
.cell .cl{font-style:italic;font-size:calc(var(--k-tf,22px) * .82);color:var(--k-mu)}
.cell .rw{font-size:calc(var(--k-tf,22px) * .8)}
.cell.on dt{color:var(--k-ac)}
.cell.on dd{color:var(--k-ts)}
.cell.on .cl{color:var(--k-mu)}
.still .cell dt,.still .cell dd{transition:none}
.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
.lines{position:absolute;inset:0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));pointer-events:none}
.hl{position:absolute;left:0;right:0;block-size:1px;background-color:var(--k-ln)}
.hl.t{top:0}
.hl.b{bottom:0}
.vl{grid-row:1;justify-self:start;inline-size:1px;block-size:100%;margin-left:-.5px;background-color:var(--k-ln);transform-origin:50% 0}
.st{grid-row:1;justify-self:center;align-self:start;inline-size:28px;block-size:4px;margin-top:-1.5px;background-color:var(--k-pn);
  background-image:repeating-linear-gradient(45deg,var(--k-l2) 0 1px,transparent 1px 3.5px)}
.pend-wk .hl{transform:scaleX(0)}
.pend-wk .vl{transform:scaleY(0)}
.pend-wk .st{clip-path:inset(0 100% 0 0)}
.pend-wk .rise-w,.pend-top .rise-t{transform:translateY(100%);clip-path:inset(0 0 100% 0)}
.bar{position:absolute;left:0;bottom:-1px;inline-size:1px;block-size:2px;background-color:var(--k-ac);transform-origin:0 50%;transform:scaleX(0);
  transition:transform .28s ${OUT};pointer-events:none}
.still .bar{transition:none}
.note{margin:calc(24px * var(--k-dn,1)) 0 0;max-inline-size:min(100%,52ch);font:italic 400 15px/1.5 ${BODY};color:var(--k-mu)}
.ctarow{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:16px 28px;max-inline-size:100%;margin-top:calc(36px * var(--k-dn,1))}
.btn{position:relative;display:inline-flex;align-items:center;gap:12px;min-block-size:48px;max-inline-size:100%;padding:12px 28px;border-radius:var(--k-r,2px);
  background-color:var(--k-bt);color:var(--k-bx);font:500 13px/1.3 ${MONO};letter-spacing:.16em;text-transform:uppercase;text-decoration:none;
  overflow:hidden;isolation:isolate;transition:color .32s linear}
.btn .fill{position:absolute;inset:0;z-index:-1;background-color:var(--k-ac);transform:scaleX(0);transform-origin:0 50%;transition:transform .32s cubic-bezier(.65,0,.35,1)}
a.btn:hover,a.btn:focus-visible{color:var(--k-hv)}
a.btn:hover .fill,a.btn:focus-visible .fill{transform:none}
.btn svg{flex:none;inline-size:18px;block-size:18px;fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .32s ${OUT}}
a.btn:hover svg{transform:translateX(4px)}
.still .btn,.still .btn .fill,.still .btn svg{transition:none}
.call{display:inline-flex;align-items:center;gap:10px;max-inline-size:100%;flex-wrap:wrap;justify-content:center}
.pl{font:500 12px/1.3 ${MONO};letter-spacing:.08em;color:var(--k-mu)}
.ph{display:inline-flex;align-items:center;gap:8px;min-block-size:44px;font:400 20px/1.2 ${DISPLAY};color:var(--k-tx);text-decoration:none;font-variant-numeric:lining-nums;overflow-wrap:anywhere}
.ph svg{flex:none;inline-size:14px;block-size:14px;fill:none;stroke:var(--k-mu);stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}
.foot{position:relative;display:grid;grid-template-columns:repeat(var(--k-fc,3),minmax(0,1fr));gap:32px;align-items:start;margin-top:var(--k-fg,120px)}
.fc{display:flex;flex-direction:column;min-inline-size:0}
.fc.l{align-items:flex-start;text-align:left}
.fc.c{align-items:center;text-align:center}
.fc.r{align-items:flex-end;text-align:right}
.wm{max-inline-size:100%;font:400 var(--k-wf,34px)/1.1 ${DISPLAY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-acG);overflow-wrap:anywhere}
.wm.fit{white-space:nowrap;overflow-wrap:normal}
.cp{margin-top:12px;max-inline-size:100%;font:400 13px/1.5 ${BODY};color:var(--k-muG);overflow-wrap:anywhere}
.wm + .cp{margin-top:12px}
.cp:first-child{margin-top:0}
.em{display:inline-block;max-inline-size:100%;padding-block:3px;font:400 15px/1.5 ${BODY};color:var(--k-txG);text-decoration:none;overflow-wrap:anywhere}
.fa{margin:0;max-inline-size:100%;font:400 14px/1.5 ${BODY};color:var(--k-muG);white-space:pre-line;overflow-wrap:anywhere}
.em + .fa{margin-top:13px}
.lg{display:flex;flex-direction:column;align-items:inherit;gap:4px;margin:0;padding:0;list-style:none;max-inline-size:100%}
.lg li{max-inline-size:100%}
.lg a,.lg span.lx{display:inline-block;max-inline-size:100%;padding-block:2px;font:400 14px/1.5 ${BODY};color:var(--k-txG);text-decoration:none;overflow-wrap:anywhere}
.narrow .panel{padding:var(--k-pp,72px) 20px 48px}
.narrow .box{inline-size:100%}
.narrow .days{grid-template-columns:minmax(0,1fr)}
.narrow .cell{flex-direction:row;justify-content:space-between;align-items:center;gap:16px;min-block-size:48px;padding:8px 2px 8px 14px;border-bottom:1px solid var(--k-ln);text-align:left}
.narrow .cell:first-child{border-top:1px solid var(--k-ln)}
.narrow .cell dd{align-items:flex-end;text-align:right;font-size:20px}
.narrow .cell dd .s2{font-size:16px}
.narrow .cell .cl{font-size:17px}
.narrow .cell .rw{font-size:16px}
.narrow .cell.closed::before{content:"";position:absolute;left:0;top:10px;bottom:10px;inline-size:3px;
  background-image:repeating-linear-gradient(-45deg,var(--k-l2) 0 1px,transparent 1px 3.5px)}
.narrow .bar{bottom:auto;top:0;inline-size:2px;block-size:1px;transform-origin:50% 0;transform:scaleY(0)}
.narrow .ctarow{flex-direction:column;align-items:stretch;inline-size:100%;gap:12px}
.narrow .btn{justify-content:center;inline-size:100%}
.narrow .call{justify-content:center}
.narrow .map,.narrow .em{padding-block:6px}
.narrow .lg a,.narrow .lg span.lx{padding-block:6px}
.narrow .foot{grid-template-columns:minmax(0,1fr);gap:20px}
.narrow .fc{align-items:flex-start;text-align:left}
`;
  var ARROW = '<svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 9h13.5M11 4.5 15.5 9 11 13.5"/></svg>';
  var HANDSET = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3.2 1.5h2l1 3-1.4 1a7 7 0 0 0 3.7 3.7l1-1.4 3 1v2a1.5 1.5 0 0 1-1.6 1.5A11 11 0 0 1 1.7 3.1 1.5 1.5 0 0 1 3.2 1.5z"/></svg>';
  var SEAL_SVG = '<svg viewBox="0 0 72 72" aria-hidden="true"><circle class="bgc" cx="36" cy="36" r="36"/><circle class="o" cx="36" cy="36" r="35.5" pathLength="1"/><circle class="i" cx="36" cy="36" r="30.5" pathLength="1"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var graphemes = (value) => {
    if (typeof Intl !== "undefined" && Intl.Segmenter) return [...new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(value)].map((s) => s.segment);
    return [...value];
  };
  var ARROWS = /[\u2190-\u21FF\u2794-\u27BF\u27F0-\u27FF\u2900-\u297F\u2B00-\u2BFF\uFE0E\uFE0F]/g;
  var spokenText = (value) => String(value ?? "").replace(ARROWS, " ").replace(/\s+/g, " ").replace(/^[\s\p{Pd}\p{Po}«»‹›]+|[\s\p{Pd}\p{Po}«»‹›]+$/gu, "");
  var played = /* @__PURE__ */ new WeakMap();
  function setup(ctx) {
    const { host, root, config, scope, make, text, href } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.7, 1.3);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 2, 0, 24);
    const frameOn = motion.frame !== false;
    const glowOn = motion.glow !== false;
    const clock = motion.clock === "24h" ? "24h" : "12h";
    const order = motion.weekStart === "sun" ? ["sun", ...DAYS.slice(0, 6)] : DAYS;
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < NARROW;
    const narrow = narrowNow();
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["noframe", !frameOn]]) chapter.classList.toggle(cls, on);
    for (const key of PLAN_KEYS) chapter.style.setProperty(`--k-${key}`, plan[key]);
    chapter.style.setProperty("--k-go", String(plan.glowOpacity));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.style.setProperty("--k-dn", String(density));
    root.append(chapter);
    let glow = null, gp = null;
    if (glowOn) {
      glow = make("div", "glow");
      gp = make("div", "gp");
      const dx = make("div", "dx"), dy = make("div", "dy");
      glow.setAttribute("aria-hidden", "true");
      dy.append(make("div", "blob"));
      dx.append(dy);
      gp.append(dx);
      glow.append(gp);
      chapter.append(glow);
    }
    const wrap = make("div", "wrap"), panel = make("div", "panel");
    wrap.append(panel);
    chapter.append(wrap);
    let seal = null, sealT = null;
    if (filled(config.seal?.text)) {
      seal = make("div", "seal");
      seal.setAttribute("aria-hidden", "true");
      seal.innerHTML = SEAL_SVG;
      sealT = text("span", "sealt", "seal.text");
      seal.append(sealT);
      panel.append(seal);
    }
    const top = make("div", "top");
    top.dataset.actBlock = "welcome";
    if (filled(config.eyebrow)) top.append(text("p", "eye rise-t", "eyebrow"));
    const head = make("h2", "head");
    const headText = String(config.heading ?? "");
    head.setAttribute("aria-label", headText.trim());
    const ht = make("span", "ht");
    ht.dataset.field = "heading";
    ht.setAttribute("aria-hidden", "true");
    const chars = [];
    for (const piece of headText.split(/(\s+)/)) {
      if (!piece) continue;
      if (/^\s+$/.test(piece)) {
        ht.append(document.createTextNode(piece));
        continue;
      }
      const word = make("span", "wd");
      for (const g of graphemes(piece)) {
        const c = make("span", "ch", g);
        word.append(c);
        chars.push(c);
      }
      ht.append(word);
    }
    head.append(ht);
    top.append(head);
    const rule = make("span", "rule");
    rule.setAttribute("aria-hidden", "true");
    top.append(rule);
    const rises = [];
    let addr = null, map = null;
    if (filled(config.address)) {
      addr = text("p", "addr rise-t", "address");
      top.append(addr);
      rises.push(addr);
    }
    if (filled(config.mapText)) {
      const to = href("mapLink");
      map = make(to ? "a" : "span", "map rise-t");
      if (to) {
        map.href = to;
        const first = String(config.address ?? "").split("\n")[0].trim();
        const words = spokenText(config.mapText);
        if (first) map.setAttribute("aria-label", words ? `${words}, ${first}` : first);
      }
      map.append(text("span", "u", "mapText"));
      top.append(map);
      rises.push(map);
    }
    panel.append(top);
    if (!seal) chapter.classList.add("noseal");
    const wk = make("div", "wk");
    wk.dataset.actBlock = "week";
    const box = make("div", "box");
    const dl = make("dl", "days");
    const closedWord = filled(config.closedText) ? String(config.closedText) : "—";
    const cells = [];
    for (const d of order) {
      const day = config.days?.[d] || {};
      const parsed = parseHours(day.hours);
      const cell = make("div", `cell${parsed.closed ? " closed" : ""}`);
      const dt = make("dt", "rise-w");
      const shortName = weekdayName(d, "short"), nameText = filled(day.name) ? String(day.name) : shortName;
      dt.textContent = nameText;
      dt.dataset.field = `days.${d}.name`;
      dt.tabIndex = 0;
      const dd = make("dd", "rise-w");
      let spoken;
      if (parsed.closed) {
        const word = make("span", "cl", closedWord);
        word.dataset.field = "closedText";
        const keep = make("span", "stash", String(day.hours ?? ""));
        keep.dataset.field = `days.${d}.hours`;
        keep.setAttribute("aria-hidden", "true");
        dd.append(word, keep);
        spoken = closedWord;
      } else if (parsed.segs) {
        dd.dataset.field = `days.${d}.hours`;
        const lines2 = parsed.segs.map((seg) => formatSeg(seg, clock));
        lines2.forEach((line, i) => {
          dd.append(make("span", i ? "s2" : "s1", line));
        });
        spoken = lines2.join(", ");
      } else {
        dd.dataset.field = `days.${d}.hours`;
        dd.append(make("span", "rw", String(day.hours).trim()));
        spoken = String(day.hours).trim();
      }
      const fullName = nameText.trim().toLowerCase() === shortName.toLowerCase() ? weekdayName(d, "long") : nameText;
      dt.setAttribute("aria-label", `${fullName}, ${spoken}`);
      cell.append(dt, dd);
      dl.append(cell);
      cells.push({ d, cell, dt, dd, closed: Boolean(parsed.closed) });
    }
    box.append(dl);
    if (!cells.some((c) => c.closed)) {
      const keep = make("span", "stash", String(config.closedText ?? ""));
      keep.dataset.field = "closedText";
      keep.setAttribute("aria-hidden", "true");
      box.append(keep);
    }
    let lines = null;
    const hls = [], vls = [], stripes = [];
    if (!narrow) {
      lines = make("div", "lines");
      lines.setAttribute("aria-hidden", "true");
      for (const side of ["t", "b"]) {
        const h = make("span", `hl ${side}`);
        lines.append(h);
        hls.push(h);
      }
      cells.forEach((c, k) => {
        if (k) {
          const v = make("span", "vl");
          v.style.gridColumn = String(k + 1);
          lines.append(v);
          vls.push(v);
        }
        if (c.closed) {
          const s = make("span", "st");
          s.style.gridColumn = String(k + 1);
          lines.append(s);
          stripes.push(s);
        }
      });
      box.append(lines);
    }
    const bar = make("span", "bar");
    bar.setAttribute("aria-hidden", "true");
    box.append(bar);
    wk.append(box);
    const tail = [];
    if (filled(config.hoursNote)) {
      const note = text("p", "note rise-w", "hoursNote");
      wk.append(note);
      tail.push(note);
    }
    const hasCta = filled(config.cta?.text), hasPhone = filled(config.phone);
    if (hasCta || hasPhone) {
      const row = make("div", "ctarow rise-w");
      if (hasCta) {
        const to = href("cta.link"), btn = make(to ? "a" : "span", "btn");
        if (to) btn.href = to;
        const fill = make("span", "fill");
        fill.setAttribute("aria-hidden", "true");
        btn.append(fill, text("span", "bl", "cta.text"));
        btn.insertAdjacentHTML("beforeend", ARROW);
        row.append(btn);
      }
      if (hasPhone) {
        const call = make("span", "call");
        if (filled(config.phoneLabel)) call.append(text("span", "pl", "phoneLabel"));
        const to = href("phoneLink"), ph = make(to ? "a" : "span", "ph");
        if (to) {
          ph.href = to;
          const say = spokenText(config.a11y?.call);
          if (say) ph.setAttribute("aria-label", say.replace(/{phone}/g, String(config.phone).trim()));
        }
        ph.insertAdjacentHTML("afterbegin", HANDSET);
        ph.append(text("span", "u", "phone"));
        call.append(ph);
        if (filled(config.a11y?.call)) {
          const keep = text("span", "stash", "a11y.call");
          keep.setAttribute("aria-hidden", "true");
          call.append(keep);
        }
        row.append(call);
      }
      wk.append(row);
      tail.push(row);
    }
    panel.append(wk);
    let foot = null;
    const cols = [];
    const colL = make("div", "fc"), colC = make("div", "fc"), colR = make("div", "fc");
    if (filled(config.footer?.wordmark)) colL.append(text("div", "wm", "footer.wordmark"));
    if (filled(config.footer?.copyright)) colL.append(text("p", "cp", "footer.copyright"));
    if (filled(config.email)) {
      const to = href("emailLink"), em = make(to ? "a" : "span", "em");
      if (to) em.href = to;
      em.append(text("span", "u", "email"));
      colC.append(em);
    }
    if (filled(config.footer?.address)) colC.append(text("p", "fa", "footer.address"));
    const legal = (Array.isArray(config.legal) ? config.legal : []).slice(0, MAX_LEGAL).map((item, k) => ({ k, item })).filter(({ item }) => filled(item?.text));
    if (legal.length) {
      const ul = make("ul", "lg");
      for (const { k } of legal) {
        const li = make("li"), to = href(`legal.${k}.link`), a = make(to ? "a" : "span", to ? "" : "lx");
        if (to) a.href = to;
        a.append(text("span", "u", `legal.${k}.text`));
        li.append(a);
        ul.append(li);
      }
      colR.append(ul);
    }
    for (const col of [colL, colC, colR]) if (col.childElementCount) cols.push(col);
    if (cols.length) {
      foot = make("footer", "foot");
      foot.dataset.actBlock = "footer";
      const aligns = cols.length === 3 ? ["l", "c", "r"] : cols.length === 2 ? ["l", "r"] : ["l"];
      cols.forEach((col, i) => col.classList.add(aligns[i]));
      foot.style.setProperty("--k-fc", String(cols.length === 1 ? 1 : cols.length));
      foot.append(...cols);
      wrap.append(foot);
    }
    const px = (n) => `${Math.round(n * 100) / 100}px`;
    let W = 0;
    function fitHeading() {
      const base = narrow ? Math.min(32, Math.max(24, 0.085 * W)) : clamp(0.036 * W, 34, 56);
      const maxLines = narrow ? 3 : 2, floor = 0.7 * base;
      let f = base;
      for (let i = 0; i < 12; i++) {
        chapter.style.setProperty("--k-hf", px(f));
        const lines2 = Math.round(head.offsetHeight / (f * 1.08));
        const wide = [...ht.children].some((w) => w.offsetWidth > head.clientWidth + 1);
        if (lines2 <= maxLines && !wide || f <= floor) break;
        f = Math.max(floor, f * 0.94);
      }
      const words = [...ht.children];
      if (words.length) {
        const t0 = words[0].offsetTop;
        let l = Infinity, r = -Infinity;
        for (const w of words) {
          if (Math.abs(w.offsetTop - t0) > 2) continue;
          const b = w.getBoundingClientRect();
          l = Math.min(l, b.left);
          r = Math.max(r, b.right);
        }
        chapter.style.setProperty("--k-rw", px(Math.min(360, Math.max(24, r - l))));
      } else chapter.style.setProperty("--k-rw", "120px");
    }
    function fitTimes() {
      if (narrow) {
        chapter.style.setProperty("--k-tf", "20px");
        return;
      }
      chapter.style.setProperty("--k-tf", "22px");
      dl.classList.add("nw");
      let ratio = 1;
      for (const c of cells) {
        const room = c.cell.clientWidth - 12;
        for (const span of c.dd.children) {
          if (span.classList.contains("stash")) continue;
          const need = span.scrollWidth || span.getBoundingClientRect().width;
          if (need > room) ratio = Math.min(ratio, room / need);
        }
        const nm = c.dt.scrollWidth;
        if (nm > room) c.dt.style.letterSpacing = ".06em";
        else c.dt.style.letterSpacing = "";
      }
      const tf = clamp(22 * ratio * 0.98, 15, 22);
      chapter.style.setProperty("--k-tf", px(tf));
      let fits = true;
      for (const c of cells) for (const span of c.dd.children) if (!span.classList.contains("stash") && span.scrollWidth > c.cell.clientWidth - 12 + 0.5) fits = false;
      dl.classList.toggle("nw", fits);
    }
    function fitWordmark() {
      const wm = foot?.querySelector(".wm");
      if (!wm) return;
      const base = narrow ? 26 : clamp(0.024 * W, 26, 34);
      let f = base;
      wm.classList.add("fit");
      chapter.style.setProperty("--k-wf", px(f));
      for (let i = 0; i < 10 && wm.scrollWidth > wm.parentNode.clientWidth + 0.5 && f > 0.7 * base; i++) {
        f = Math.max(0.7 * base, f * 0.95);
        chapter.style.setProperty("--k-wf", px(f));
      }
      wm.classList.remove("fit");
    }
    function layout() {
      W = chapter.clientWidth || window.innerWidth;
      const m = narrow ? 16 : clamp(0.06 * W, 20, 96);
      chapter.style.setProperty("--k-m", px(m));
      chapter.style.setProperty("--k-pt", px((narrow ? 72 : clamp(0.11 * W, 96, 160)) * density));
      chapter.style.setProperty("--k-pp", px((seal ? narrow ? 72 : 96 : narrow ? 48 : 72) * density));
      chapter.style.setProperty("--k-px", px(clamp(0.06 * W, 24, 96)));
      chapter.style.setProperty("--k-pb", px(72 * density));
      chapter.style.setProperty("--k-sd", narrow ? "60px" : "72px");
      chapter.style.setProperty("--k-sf", narrow ? "25px" : "30px");
      chapter.style.setProperty("--k-fg", px((narrow ? 56 : clamp(0.08 * W, 72, 120)) * density));
      fitHeading();
      fitTimes();
      fitWordmark();
      placeGlow();
      if (active >= 0) placeBar(active, true);
    }
    function placeGlow() {
      if (!glow) return;
      const c = chapter.getBoundingClientRect(), p = panel.getBoundingClientRect();
      const d = narrow ? 1.2 * W : 0.9 * W;
      chapter.style.setProperty("--k-gd", px(d));
      chapter.style.setProperty("--k-gt", narrow ? "32s" : "24s");
      const x = narrow ? p.right - c.left : p.right - c.left - 0.06 * W;
      const y = narrow ? p.top - c.top : Math.min(p.bottom - c.top - 0.04 * W, chapter.offsetHeight - 0.38 * d);
      chapter.style.setProperty("--k-gx", px(x));
      chapter.style.setProperty("--k-gy", px(y));
    }
    let active = -1, leaveOff = null, frozenY = null;
    function placeBar(k, show) {
      const c = cells[k]?.cell;
      if (!c) return;
      if (narrow) {
        const h = c.offsetHeight, y = c.offsetTop + h * 0.2;
        bar.style.transform = `translateY(${px(y)}) scaleY(${show ? (h * 0.6).toFixed(2) : 0})`;
      } else {
        const w = c.offsetWidth, x = c.offsetLeft + w * 0.3;
        bar.style.transform = `translateX(${px(x)}) scaleX(${show ? (w * 0.4).toFixed(2) : 0})`;
      }
    }
    function setActive(k, instant = false) {
      if (leaveOff) {
        leaveOff();
        leaveOff = null;
      }
      if (instant) bar.style.transition = "none";
      if (active < 0 && !instant) {
        bar.style.transition = "none";
        placeBar(k, false);
        void bar.offsetWidth;
        bar.style.transition = "";
      }
      cells.forEach((c, i) => c.cell.classList.toggle("on", i === k));
      active = k;
      placeBar(k, true);
      if (instant) {
        void bar.offsetWidth;
        bar.style.transition = "";
      }
    }
    function clearActive(instant = false) {
      if (leaveOff) {
        leaveOff();
        leaveOff = null;
      }
      if (active < 0) return;
      if (instant) bar.style.transition = "none";
      placeBar(active, false);
      for (const c of cells) c.cell.classList.remove("on");
      active = -1;
      frozenY = null;
      if (instant) {
        void bar.offsetWidth;
        bar.style.transition = "";
      }
    }
    const leaveSoon = () => {
      if (leaveOff) leaveOff();
      leaveOff = scope.later(() => {
        leaveOff = null;
        clearActive();
      }, 400);
    };
    cells.forEach((c, k) => {
      if (hoverable) scope.listen(c.cell, "pointerenter", (event) => {
        if (event.pointerType !== "touch") setActive(k, still);
      });
      scope.listen(c.cell, "focusin", () => setActive(k, still));
      scope.listen(c.cell, "click", (event) => {
        if (!hoverable || event.pointerType === "touch") setActive(k, still);
      });
    });
    if (hoverable) {
      scope.listen(box, "pointerleave", (event) => {
        if (event.pointerType !== "touch" && !box.contains(root.activeElement)) leaveSoon();
      });
    }
    scope.listen(box, "focusout", (event) => {
      if (!event.relatedTarget || !box.contains(event.relatedTarget)) leaveSoon();
    });
    let gx = 0, gy = 0, tx = 0, ty = 0, glowLoop = null, inView = true;
    const glowStep = (time, delta) => {
      const k = 1 - Math.pow(0.96, Math.min(delta, 64) / 16.67);
      gx += (tx - gx) * k;
      gy += (ty - gy) * k;
      gp.style.transform = `translate(${gx.toFixed(1)}px,${gy.toFixed(1)}px)`;
      if (Math.abs(tx - gx) < 0.3 && Math.abs(ty - gy) < 0.3) {
        glowLoop?.();
        glowLoop = null;
      }
    };
    const wakeGlow = () => {
      if (!glowLoop && inView) glowLoop = scope.loop(glowStep);
    };
    if (glow && hoverable && !still && !lite) {
      scope.listen(chapter, "pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const g = glow.getBoundingClientRect(), cx = g.left + g.width / 2 - gx, cy = g.top + g.height / 2 - gy;
        let vx = (event.clientX - cx) * 0.12, vy = (event.clientY - cy) * 0.12;
        const cap = 0.06 * W, len = Math.hypot(vx, vy);
        if (len > cap) {
          vx *= cap / len;
          vy *= cap / len;
        }
        tx = vx;
        ty = vy;
        wakeGlow();
      }, { passive: true });
      scope.listen(chapter, "pointerleave", () => {
        tx = 0;
        ty = 0;
        wakeGlow();
      });
    }
    if (typeof IntersectionObserver === "function") {
      const io = new IntersectionObserver((list) => {
        for (const entry of list) {
          inView = entry.isIntersecting;
          chapter.classList.toggle("away", !inView);
          if (!inView && glowLoop) {
            glowLoop();
            glowLoop = null;
          }
        }
      });
      io.observe(chapter);
      scope.observe(io);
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
    function playTop() {
      let t = 0;
      if (seal) {
        play(seal.querySelector(".o"), [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], 900, 0, "cubic-bezier(.45,0,.2,1)");
        play(seal.querySelector(".i"), [{ strokeDashoffset: -1 }, { strokeDashoffset: 0 }], 700, 300, "cubic-bezier(.45,0,.2,1)");
        play(sealT, [{ color: plan.gr }, { color: plan.acG }], 360, 940, "linear");
        t = 450;
      }
      if (top.querySelector(".eye")) play(top.querySelector(".eye"), RISE, 320, Math.max(0, t - 200), OUT);
      const n = chars.length, step = n > 1 ? Math.min(45, 1e3 / (n - 1)) : 0;
      chars.forEach((c, i) => play(c, [{ color: plan.pn, transform: "translateY(.12em) scale(.98)" }, { color: plan.ac, transform: "none" }], 360, t + i * step, OUT));
      const lastAt = t + Math.max(0, n - 1) * step;
      play(rule, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 640, lastAt, "cubic-bezier(.65,0,.35,1)");
      rises.forEach((el, i) => play(el, RISE, 320, lastAt + 160 + i * 60, OUT));
    }
    function playWeek() {
      for (const h of hls) play(h, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], 520, 0, "cubic-bezier(.65,0,.35,1)");
      vls.forEach((v, i) => play(v, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], 280, 120 + i * 40, OUT));
      cells.forEach((c, k) => {
        play(c.dt, RISE, 280, 140 + k * 55, OUT);
        play(c.dd, RISE, 280, 180 + k * 55, OUT);
      });
      const end = 180 + (cells.length - 1) * 55 + 280;
      for (const s of stripes) play(s, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }], 220, end, "cubic-bezier(.65,0,.35,1)");
      tail.forEach((el, i) => play(el, RISE, 320, end - 60 + i * 80, OUT));
    }
    const entries = [
      { key: "top", el: top, cls: "pend-top", play: playTop },
      { key: "week", el: box, cls: "pend-wk", play: playWeek }
    ];
    for (const entry of entries) entry.state = memo.has(entry.key) ? "done" : "idle";
    function begin(entry, instant) {
      entry.state = "done";
      memo.add(entry.key);
      chapter.classList.remove(entry.cls);
      if (!instant && !still) entry.play();
    }
    function prime() {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state === "done") continue;
        if (still) {
          entry.state = "done";
          memo.add(entry.key);
          continue;
        }
        const r = entry.el.getBoundingClientRect();
        if (r.top >= vh) {
          entry.state = "pending";
          chapter.classList.add(entry.cls);
        } else if (r.bottom > 0) begin(entry, false);
        else {
          entry.state = "done";
          memo.add(entry.key);
        }
      }
    }
    function triggers(instant) {
      const vh = window.innerHeight;
      for (const entry of entries) {
        if (entry.state !== "pending") continue;
        const r = entry.el.getBoundingClientRect();
        if (r.bottom <= 0) begin(entry, true);
        else if (vh - r.top >= 0.2 * Math.min(r.height, vh)) begin(entry, instant);
      }
    }
    function settleAll() {
      for (const entry of entries) if (entry.state === "pending") begin(entry, true);
      finishAll();
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    const checkFrozen = (y) => {
      if (frozenY !== null && Math.abs(y - frozenY) > 0.25 * window.innerHeight) clearActive();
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
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "welcome") y = docTop(panel) - 0.16 * vh;
      else if (key === "footer" && foot) y = docTop(foot) + foot.offsetHeight - 0.82 * vh;
      else y = docTop(box) + box.offsetHeight / 2 - 0.5 * vh;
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
      settleAll();
      clearActive(true);
      const y = posFor(key);
      if (key === "hover-fri") {
        const k = cells.findIndex((c) => c.d === "fri");
        setActive(k, true);
        frozenY = y;
      }
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      let y;
      const dm = /^days\.(\w+)\./.exec(key);
      if (dm) {
        y = locate("week");
        const k = cells.findIndex((c) => c.d === dm[1]);
        if (k >= 0) {
          setActive(k, true);
          frozenY = y;
        }
      } else if (/^(legal|footer)\.|^email/.test(key) && foot) y = locate("footer");
      else if (/^(hoursNote|closedText|cta\.|phone)/.test(key)) y = locate("week");
      else y = locate("welcome");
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

  // components/seal-ring-week-strip-close/src/index.js
  var defaults = {
    "seal": {
      "text": "C"
    },
    "eyebrow": "Dinner, Wednesday to Sunday",
    "heading": "Welcome to Corvane",
    "address": "214 Larkspur Lane\nHalden Falls, VT 05861",
    "mapText": "Get directions ↗",
    "mapLink": "#",
    "days": {
      "mon": {
        "name": "Mon",
        "hours": "closed"
      },
      "tue": {
        "name": "Tue",
        "hours": "closed"
      },
      "wed": {
        "name": "Wed",
        "hours": "18:00-23:00"
      },
      "thu": {
        "name": "Thu",
        "hours": "18:00-23:00"
      },
      "fri": {
        "name": "Fri",
        "hours": "17:30-23:30"
      },
      "sat": {
        "name": "Sat",
        "hours": "17:30-23:30"
      },
      "sun": {
        "name": "Sun",
        "hours": "12:00-15:00"
      }
    },
    "closedText": "Closed",
    "hoursNote": "The kitchen takes last orders at 9:30 pm. Tables are held for 15 minutes.",
    "cta": {
      "text": "Reserve a table",
      "link": "#"
    },
    "phoneLabel": "or call",
    "phone": "(802) 555-0193",
    "phoneLink": "tel:+18025550193",
    "a11y": {
      "call": "Call {phone}"
    },
    "footer": {
      "wordmark": "Corvane",
      "copyright": "© 2026 Corvane Dining Room",
      "address": "214 Larkspur Lane, Halden Falls"
    },
    "email": "table@corvane.example",
    "emailLink": "mailto:table@corvane.example",
    "legal": [
      {
        "text": "Imprint",
        "link": "#"
      },
      {
        "text": "Privacy",
        "link": "#"
      }
    ],
    "style": {
      "ground": "#191c23",
      "panel": "#222833",
      "line": "#39414f",
      "line2": "#56607a",
      "text": "#e8e2d4",
      "textStrong": "#f6f1e6",
      "muted": "#a6a293",
      "accent": "#caa66b",
      "button": "#3a4a3f",
      "buttonText": "#ecd8b0",
      "glow": "#6d4a78",
      "base": "#191c23",
      "surface": "#222833",
      "highlight": "#caa66b"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 2,
      "frame": true,
      "glow": true,
      "clock": "12h",
      "weekStart": "mon"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-seal-ring-week-strip-close",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 48, "required": true }, { "path": "seal.text", "maxLength": 2 }, { "path": "address", "maxLength": 120 }, { "path": "mapText", "maxLength": 28 }, { "path": "days.mon.name", "maxLength": 12 }, { "path": "days.mon.hours", "maxLength": 40 }, { "path": "days.tue.name", "maxLength": 12 }, { "path": "days.tue.hours", "maxLength": 40 }, { "path": "days.wed.name", "maxLength": 12 }, { "path": "days.wed.hours", "maxLength": 40 }, { "path": "days.thu.name", "maxLength": 12 }, { "path": "days.thu.hours", "maxLength": 40 }, { "path": "days.fri.name", "maxLength": 12 }, { "path": "days.fri.hours", "maxLength": 40 }, { "path": "days.sat.name", "maxLength": 12 }, { "path": "days.sat.hours", "maxLength": 40 }, { "path": "days.sun.name", "maxLength": 12 }, { "path": "days.sun.hours", "maxLength": 40 }, { "path": "closedText", "maxLength": 16 }, { "path": "hoursNote", "maxLength": 120 }, { "path": "cta.text", "maxLength": 28 }, { "path": "phoneLabel", "maxLength": 16 }, { "path": "phone", "maxLength": 28 }, { "path": "a11y.call", "maxLength": 40 }, { "path": "footer.wordmark", "maxLength": 24 }, { "path": "footer.copyright", "maxLength": 60 }, { "path": "email", "maxLength": 48 }, { "path": "footer.address", "maxLength": 120 }, { "path": "legal.0.text", "maxLength": 24 }, { "path": "legal.1.text", "maxLength": 24 }],
    links: [{ "path": "mapLink", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }, { "path": "phoneLink", "maxLength": 300 }, { "path": "emailLink", "maxLength": 300 }, { "path": "legal.0.link", "maxLength": 300 }, { "path": "legal.1.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.7, "max": 1.3 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
