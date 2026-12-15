/*! rail-index-legal-text · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var RailIndexLegalText = (() => {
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

  // components/rail-index-legal-text/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/rail-index-legal-text/src/runtime/scope.js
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

  // components/rail-index-legal-text/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/rail-index-legal-text/src/runtime/media.js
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

  // components/rail-index-legal-text/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/rail-index-legal-text/src/runtime/form.js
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

  // components/rail-index-legal-text/src/runtime/element.js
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

  // components/rail-index-legal-text/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/rail-index-legal-text/src/effect.js
  var MAX_CLAUSES = 12;
  var MAX_SUMMARY = 4;
  var SPANS = [["head", 0, 0.75], ["body", 0.75, 2.94], ["leave", 2.94, 3.25]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { top: ["head", 0.5], middle: ["body", 0.45], end: ["leave", 0.65] };
  var RISE_MS = 420;
  var HEAD_STEP = 70;
  var END_STEP = 70;
  var TOC_STEP = 30;
  var RULE_MS = 600;
  var RULE_AT = 120;
  var RAIL_MS = 600;
  var RAIL_AT = 60;
  var DOT_MS = 300;
  var ENTER_BUDGET = 900;
  var SWEEP_IN = 360;
  var SWEEP_HOLD = 700;
  var SWEEP_OUT = 360;
  var STILL_FLASH = 1e3;
  var ARRIVE_CAP = 1600;
  var READ = 0.35;
  var TRIGGER = 0.88;
  var PREP = 1.5;
  var STICK = 96;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
  var OUT_EASE = "cubic-bezier(.4,0,.2,1)";
  var OFF = "translateY(calc(100% + .2em))";
  var pad2 = (n) => String(n).padStart(2, "0");
  var NUMBERING = { "1.": (n) => `${n}.`, "§ 1": (n) => `§ ${n}`, "01": (n) => pad2(n), none: () => "" };
  var DEF = {
    paper: "#1f3a2e",
    ink: "#f3ecdc",
    muted: "#c2c8b6",
    line: "#3f5c4d",
    line2: "#5c7767",
    accent: "#e9b34c",
    surface: "#264536",
    tint: "#3f4d33",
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
  var worst = (colour, bgs) => Math.min(...bgs.map((bg) => contrast(colour, bg)));
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, l2, ac, sf, tn;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      ac = lift(get("highlight"), pg, 3);
      const surface = get("surface");
      sf = within(surface, pg, 1.02, 1.6) ? surface : mixRgb(tx, pg, 0.05);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
      l2 = mixRgb(tx, pg, 0.28);
      tn = mixRgb(ac, pg, luminance(pg) > 0.4 ? 0.12 : 0.18);
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
      ac = lift(get("accent"), pg, 3);
      const surface = get("surface");
      sf = within(surface, pg, 1.03, 1.6) && sameSide(surface, pg, tx) ? surface : mixRgb(tx, pg, 0.06);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line"), line2 = get("line2");
      ln = within(line, pg, 1.1, 2.4) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
      l2 = within(line2, pg, 1.4, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.28);
      const tint = get("tint");
      tn = within(tint, pg, 1.05, 2.4) && sameSide(tint, pg, tx) && contrast(tx, tint) >= 7 ? tint : mixRgb(ac, pg, 0.16);
    }
    tx = liftAll(tx, [pg, sf], 7);
    mu = liftAll(mu, [pg, sf], 4.5);
    ac = liftAll(ac, [pg, sf], 3);
    const ea = worst(ac, [pg, sf]) >= 4.5 ? ac : palette === "theme" ? tx : liftAll(ac, [pg, sf], 4.5);
    for (let p = palette === "theme" ? luminance(pg) > 0.4 ? 0.12 : 0.18 : 0.16, n = 0; n < 8 && (contrast(ea, tn) < 3.5 || contrast(tx, tn) < 7); n++) {
      p *= 0.7;
      tn = mixRgb(ac, pg, p);
    }
    if (contrast(tn, pg) < 1.06) tn = mixRgb(away(tx), pg, luminance(pg) > 0.4 ? 0.7 : 0.22);
    tx = liftAll(tx, [pg, sf, tn], 7);
    const bf = lift(best(tx, [pg, sf]), tx, 4.5);
    return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ln: hexOf(ln), l2: hexOf(l2), ac: hexOf(ac), ea: hexOf(ea), sf: hexOf(sf), tn: hexOf(tn), bf: hexOf(bf) };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Segoe UI Variable Display", "Segoe UI", system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  --m:clamp(20px,6cqi,96px);--fs:17px;--lh:1.7;
  padding:calc(clamp(72px,9cqi,120px) * var(--k-d)) var(--m);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.wrap{max-inline-size:1160px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--surface);border-bottom-color:var(--tint)}
.band{border:0 solid var(--base);border-left-color:var(--text);border-right-color:var(--subtle);border-bottom-color:var(--rule)}
.lay{border:0 solid var(--highlight);margin-top:calc(56px * var(--k-d))}
.chapter:not(.side) .wrap{max-inline-size:680px}
.band-on.chapter{padding-top:0}
.band-on .band{margin:0 calc(-1 * var(--m)) calc(56px * var(--k-d));padding:calc(clamp(48px,6cqi,88px) * var(--k-d)) var(--m);background:var(--k-sf)}
.band-on .hr{display:none}
.band-on .lay,.band-on .ttoc,.band-on .ntoc{margin-top:0}
.band-on .ttw+.lay,.band-on .ntw+.lay{margin-top:calc(48px * var(--k-d))}
.head{min-inline-size:0}
.ln{display:block;overflow:clip;overflow-clip-margin:.15em}
.ln.free{overflow:visible}
.off{transform:${OFF}}
.undrawn{transform:scaleX(0)}
.eyebrow{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.eyw+.hw{margin-top:12px}
.heading{margin:0;font:500 clamp(36px,3.6cqi,56px)/1.06 ${DISPLAY};letter-spacing:-.015em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance;outline-offset:6px}
.dw{margin-top:16px}
.dates{margin:0;display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}
.dr{flex:none;inline-size:24px;block-size:1px;background:var(--k-l2);transform-origin:0 50%}
.dr.tail{flex:1 1 40px;inline-size:auto;max-inline-size:220px}
.dl{font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.dd{font:500 15px/1.4 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.dsep{font:500 15px/1.4 ${BODY};color:var(--k-mu)}
.iw{margin-top:20px}
.intro{margin:0;max-inline-size:62ch;font:400 18px/1.6 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.nw{margin-top:14px}
.note{position:relative;margin:0;max-inline-size:62ch;padding-inline-start:22px;font:400 13px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.note::before{content:"";position:absolute;left:0;top:calc(.775em - 6px);inline-size:12px;block-size:12px;background:var(--k-ac)}
.sw{margin-top:28px}
.sum{box-sizing:border-box;max-inline-size:68ch;padding:24px 28px;background:var(--k-sf);border-radius:var(--k-r);box-shadow:inset 0 0 0 1px var(--k-ln)}
.band-on .sum{background:var(--k-pg)}
.stt{margin:0 0 12px;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.sul{margin:0;padding:0;list-style:none}
.sul li{position:relative;padding-inline-start:28px;font:400 16px/1.55 ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.sul li+li{margin-top:8px}
.sul li::before{content:"";position:absolute;left:2px;top:calc(.775em - 6px);inline-size:11px;block-size:5px;border-left:2px solid var(--k-ac);border-bottom:2px solid var(--k-ac);transform:rotate(-45deg)}
.hr{margin-top:48px;block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.side .lay{display:grid;grid-template-columns:240px minmax(0,680px);column-gap:72px}
.side .aside{grid-column:1;grid-row:1;min-inline-size:0}
.side .flow{grid-column:2;grid-row:1}
.side .end{grid-column:2;grid-row:2}
.flow,.end{min-inline-size:0}
.toc{position:sticky;top:${STICK}px;z-index:1;box-sizing:border-box;max-block-size:calc(100vh - 128px);margin:-4px;padding:4px}
.toc.scroll{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin}
.tt{margin:0 0 14px;font:500 11px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.rl{position:relative}
.track{position:absolute;left:0;top:0;bottom:0;inline-size:1px;background:var(--k-ln);transform-origin:50% 0}
.fill{position:absolute;left:-.5px;top:0;bottom:0;inline-size:2px;background:var(--k-ac);transform-origin:50% 0;transform:scaleY(0)}
.dot{position:absolute;left:-3px;top:0;inline-size:7px;block-size:7px;border-radius:50%;background:var(--k-ac);transition:transform .32s ${EASE}}
.rl.pend .track,.rl.pend .fill{transform:scaleY(0)!important}
.rl.pend .dot{transform:scale(0)!important}
.tl,.tlist{margin:0;padding:0;list-style:none}
.tl a{display:flex;padding:7px 0 7px 18px;color:var(--k-mu);text-decoration:none;border-radius:3px}
.tn{flex:none;min-inline-size:28px;font:500 12px/calc(14.5px * 1.4) ${MONO};color:var(--k-mu);transition:color .18s}
.tx{min-inline-size:0;font:400 14.5px/1.4 ${BODY};color:var(--k-mu);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;transition:color .18s}
.tl a:hover .tx,.tl .on .tx{color:var(--k-tx)}
.tl .on .tn{color:var(--k-ea)}
.ttoc{margin-top:calc(40px * var(--k-d))}
.ntoc{margin-top:calc(32px * var(--k-d));border-block:1px solid var(--k-l2)}
.tlist{columns:2;column-gap:32px}
.ntoc .tlist{columns:1}
.tlist li{break-inside:avoid}
.tlist a{display:flex;gap:10px;padding:6px 0;color:var(--k-tx);text-decoration:none;font:400 15px/1.45 ${BODY};overflow-wrap:anywhere;border-radius:3px}
.tlist .tn{min-inline-size:30px;line-height:calc(15px * 1.45);color:var(--k-ea)}
.tlist .on a{text-decoration:underline;text-decoration-color:var(--k-ac);text-underline-offset:.25em}
.ntb{display:flex;align-items:center;justify-content:space-between;gap:12px;inline-size:100%;min-block-size:48px;margin:0;padding:12px 2px;box-sizing:border-box;background:transparent;border:0;color:var(--k-tx);
  font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;text-align:start;cursor:pointer;border-radius:3px}
.ntb svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
.ntb[aria-expanded="true"] svg{transform:rotate(180deg)}
.ntl{margin:0;padding:12px 2px 4px;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-tx)}
.ntoc .tlist{padding:0 2px 12px}
.ntoc .tlist[hidden]{display:none}
.cl{margin-top:calc(56px * var(--k-d));scroll-margin-top:${STICK}px}
.cl:first-child{margin-top:0}
.ch{position:relative;z-index:0;display:grid;grid-template-columns:44px minmax(0,1fr);align-items:baseline;margin:0;outline-offset:8px}
.tb{position:absolute;inset:-6px -10px;z-index:-1;border-radius:6px;background:var(--k-tn);transform:scaleX(0);transform-origin:0 50%;pointer-events:none}
.tb.lit{transform:none}
.no{min-inline-size:0;font:500 14px/1.4 ${MONO};color:var(--k-mu);transition:color .24s}
.nl{display:block;inline-size:20px;block-size:2px;margin-top:6px;background:var(--k-ac);transform:scaleX(0);transform-origin:0 50%;transition:transform .3s ${LINE_EASE}}
.cl.read .no{color:var(--k-ea)}
.cl.read .nl{transform:none}
.ct{min-inline-size:0;font:500 clamp(22px,1.7cqi,26px)/1.25 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.cb{margin-top:14px;padding-inline-start:44px;font:400 var(--fs)/var(--lh) ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.cb>*{margin:0}
.cb>*+*{margin-top:.9em}
.cb>.sub+.sub{margin-top:.35em}
.cb ul{padding:0;list-style:none}
.cb li{position:relative;padding-inline-start:1.3em}
.cb li+li{margin-top:.35em}
.cb li::before{content:"";position:absolute;left:0;top:calc(var(--lh) * .5em - 1px);inline-size:8px;block-size:1.5px;background:var(--k-mu)}
.cb .sub{position:relative;padding-inline-start:2.2em}
.cb .lbl{position:absolute;left:0;top:0;color:var(--k-mu)}
.cb strong{font-weight:600;color:var(--k-tx)}
.cb a{color:var(--k-tx);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.18em;overflow-wrap:anywhere;border-radius:2px}
.cb a:hover{text-decoration-color:var(--k-ac);text-decoration-thickness:2px}
.mk{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.nonum .ch{grid-template-columns:minmax(0,1fr)}
.nonum .cb{padding-inline-start:0}
.end{margin-top:64px;padding-top:32px;border-top:1px solid var(--k-ln)}
.ctext{margin:0;font:500 20px/1.35 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.cnw{margin-top:8px}
.cnote{margin:0;max-inline-size:60ch;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:break-word}
.erw{margin-top:20px;overflow-clip-margin:6px}
.erow{display:flex;flex-wrap:wrap;align-items:center;gap:16px 24px}
.cta{display:inline-flex;align-items:center;min-block-size:44px;max-inline-size:100%;padding:8px 22px;box-sizing:border-box;border:1px solid var(--k-tx);border-radius:999px;
  color:var(--k-tx);background:transparent;font:500 15px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
a.cta:hover{background:var(--k-tx);color:var(--k-bf)}
.back{margin-inline-start:auto;font:500 14px/1.4 ${BODY};color:var(--k-mu);text-decoration:none;overflow-wrap:anywhere;border-radius:2px;transition:color .2s}
a.back:hover{color:var(--k-tx);text-decoration:underline}
.chapter :is(a,button,[tabindex]):focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.park{position:absolute;top:0;left:0;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.snap :is(.dot,.tn,.tx,.no,.nl){transition:none!important}
.still *{transition:none!important}
.still .toc{position:relative;top:auto;max-block-size:none}
.narrow.chapter{--m:20px;--fs:16.5px;--lh:1.65}
.narrow .heading{font-size:32px;line-height:1.08}
.narrow .intro{font-size:16px}
.narrow .sum{padding:18px}
.narrow .dr.tail,.narrow .hr{display:none}
.narrow .ch{grid-template-columns:minmax(0,1fr)}
.narrow .no{margin-bottom:8px}
.narrow .ct{font-size:22px}
.narrow .cb{padding-inline-start:0}
.narrow .cta{inline-size:100%;justify-content:center;text-align:center}
.narrow .back{margin-inline-start:0}
`;
  var CHEVRON = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 5.2 7 9l4-3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var SUB = /^(\((?:[a-z]|[ivx]{1,4}|\d{1,2})\))\s/;
  var INLINE = /\*\*([^*\n]+?)\*\*|\[([^\]\n]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s<>()]*[^\s<>().,;:!?'"])|([A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})/g;
  function modeOf(width, toc) {
    if (width < 720) return "n";
    const content = Math.min(1160, width - 2 * clamp(width * 0.06, 20, 96));
    if (toc === "side" && content >= 900) return "s";
    return toc === "off" ? "c" : "t";
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 14, 0, 28);
    const tocPref = ["top", "off"].includes(motion.toc) ? motion.toc : "side";
    const numKey = NUMBERING[motion.numbering] ? motion.numbering : "1.";
    const num = NUMBERING[numKey];
    const band = motion.headBand === "on" || motion.headBand !== "off" && palette === "theme";
    const clauses = (Array.isArray(config.clauses) ? config.clauses : []).slice(0, MAX_CLAUSES).map((c, k) => ({ c, k })).filter(({ c }) => c && typeof c === "object" && (filled(c.title) || filled(c.body)));
    const summary = (Array.isArray(config.summary) ? config.summary : []).slice(0, MAX_SUMMARY).map((s, k) => ({ s, k })).filter(({ s }) => s && filled(s.text));
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    const mode = clauses.length ? modeOf(widthNow(), tocPref) : "c";
    const narrow = mode === "n", side = mode === "s";
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.id = "legal-top";
    chapter.dataset.palette = palette;
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("side", side);
    chapter.classList.toggle("band-on", band);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("nonum", numKey === "none");
    const vars = {
      "--k-pg": plan.pg,
      "--k-tx": plan.tx,
      "--k-mu": plan.mu,
      "--k-ln": plan.ln,
      "--k-l2": plan.l2,
      "--k-ac": plan.ac,
      "--k-ea": plan.ea,
      "--k-sf": plan.sf,
      "--k-tn": plan.tn,
      "--k-bf": plan.bf,
      "--k-d": String(density),
      "--k-r": `${radius}px`
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    root.append(chapter);
    const bandEl = make("div", "band");
    chapter.append(bandEl);
    const hwrap = make("div", "wrap");
    bandEl.append(hwrap);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const park = make("div", "park");
    park.setAttribute("aria-hidden", "true");
    chapter.append(park);
    const units = [];
    const unit = (el, parts, step, deco = null) => {
      const u = { el, parts, step, deco, state: "idle", y: 0, anims: /* @__PURE__ */ new Set() };
      units.push(u);
      return u;
    };
    const win = (inner, cls = "", tag = "div") => {
      const w = make(tag, cls ? `ln ${cls}` : "ln");
      w.append(inner);
      return w;
    };
    const part = (w, inner) => ({ w, inner });
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    hwrap.append(head);
    const headParts = [];
    const headDeco = [];
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", "legal-heading");
    if (filled(config.eyebrow)) {
      const p = ctx.text("p", "eyebrow", "eyebrow");
      const w = win(p, "eyw");
      head.append(w);
      headParts.push(part(w, p));
    }
    const h2 = ctx.text("h2", "heading", "heading");
    h2.id = "legal-heading";
    h2.tabIndex = -1;
    {
      const w = win(h2, "hw");
      head.append(w);
      headParts.push(part(w, h2));
    }
    const hasDate = filled(config.updated?.label) || filled(config.updated?.date);
    const hasEff = filled(config.effective?.label) || filled(config.effective?.date);
    if (hasDate || hasEff) {
      const row = make("p", "dates");
      const lead = make("span", "dr");
      lead.setAttribute("aria-hidden", "true");
      row.append(lead);
      headDeco.push(lead);
      const pair = (key) => {
        if (filled(config[key]?.label)) row.append(ctx.text("span", "dl", `${key}.label`));
        if (filled(config[key]?.date)) row.append(ctx.text("span", "dd", `${key}.date`));
      };
      if (hasDate) pair("updated");
      if (hasDate && hasEff) {
        const s = make("span", "dsep", "·");
        s.setAttribute("aria-hidden", "true");
        row.append(s);
      }
      if (hasEff) pair("effective");
      const tail = make("span", "dr tail");
      tail.setAttribute("aria-hidden", "true");
      row.append(tail);
      headDeco.push(tail);
      const w = win(row, "dw");
      head.append(w);
      headParts.push(part(w, row));
    }
    if (filled(config.intro)) {
      const p = ctx.text("p", "intro", "intro");
      const w = win(p, "iw");
      head.append(w);
      headParts.push(part(w, p));
    }
    if (filled(config.note)) {
      const p = ctx.text("p", "note", "note");
      const w = win(p, "nw");
      head.append(w);
      headParts.push(part(w, p));
    }
    if (summary.length) {
      const box = make("div", "sum");
      if (filled(config.summaryTitle)) box.append(ctx.text("p", "stt", "summaryTitle"));
      const ul = make("ul", "sul");
      for (const { k } of summary) ul.append(ctx.text("li", "", `summary.${k}.text`));
      box.append(ul);
      const w = win(box, "sw");
      head.append(w);
      headParts.push(part(w, box));
    } else if (filled(config.summaryTitle)) park.append(ctx.text("span", "", "summaryTitle"));
    const hr = make("div", "hr");
    hr.setAttribute("aria-hidden", "true");
    wrap.append(hr);
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null, chasing = false;
    const busy = () => running.size > 0 || chasing;
    const startLoop = () => {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        const now = lastFrame = performance.now();
        stepProgress(now);
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    };
    scope.add(() => {
      for (const a of [...running]) a.cancel();
      running.clear();
    });
    function anim(u, el, frames, duration, delay, easing = EASE) {
      const a = el.animate(frames, { duration, delay, easing, fill: "backwards" });
      running.add(a);
      if (u) u.anims.add(a);
      const end = () => {
        running.delete(a);
        if (u) {
          u.anims.delete(a);
          if (!u.anims.size && u.state === "run") done(u);
        }
      };
      a.onfinish = end;
      a.oncancel = end;
      startLoop();
      return a;
    }
    const drawX = (u, el, ms, at) => {
      el.classList.remove("undrawn");
      anim(u, el, [{ transform: "scaleX(0)" }, { transform: "none" }], ms, at, LINE_EASE);
    };
    const headUnit = unit(head, headParts, HEAD_STEP, {
      pend() {
        hr.classList.add("undrawn");
        for (const d of headDeco) d.classList.add("undrawn");
      },
      play(u) {
        drawX(u, hr, RULE_MS, RULE_AT);
        const at = Math.max(0, headParts.findIndex((p) => p.inner.classList.contains("dates"))) * HEAD_STEP + 60;
        headDeco.forEach((d, n) => drawX(u, d, RULE_MS, Math.min(at + n * 60, ENTER_BUDGET - RULE_MS)));
      },
      done() {
        hr.classList.remove("undrawn");
        for (const d of headDeco) d.classList.remove("undrawn");
      }
    });
    const items = [];
    const links = [];
    let nav = null, rl = null, track = null, fill = null, dot = null, aside = null, tocBlock = null, ntb = null, nlist = null, dotY = [];
    let tocTitleShown = false;
    const navLabel = filled(config.tocTitle) ? String(config.tocTitle) : "";
    const clauseId = (i) => `clause-${i + 1}`;
    const buildLinks = (ol, rows, cls) => clauses.forEach(({ c, k }, i) => {
      const li = make("li", cls);
      const a = make("a", "");
      a.setAttribute("href", `#${clauseId(i)}`);
      const n = num(i + 1);
      a.setAttribute("aria-label", [n, String(c.title ?? "").trim()].filter(Boolean).join(" "));
      if (n) {
        const s = make("span", "tn", n);
        s.setAttribute("aria-hidden", "true");
        a.append(s);
      }
      const t = make("span", "tx", String(c.title ?? ""));
      t.dataset.fieldCopy = `clauses.${k}.title`;
      t.setAttribute("aria-hidden", "true");
      a.append(t);
      li.append(a);
      ol.append(li);
      scope.listen(a, "click", (e) => {
        e.preventDefault();
        go(i);
      });
      const entry = { li, a, i };
      links.push(entry);
      rows?.push(entry);
    });
    const sideRows = [];
    let tocUnit = null;
    if (side) {
      aside = make("div", "aside");
      nav = make("nav", "toc");
      if (navLabel) nav.setAttribute("aria-label", navLabel);
      const parts = [];
      if (filled(config.tocTitle)) {
        const p = ctx.text("p", "tt", "tocTitle");
        const w = win(p);
        nav.append(w);
        parts.push(part(w, p));
        tocTitleShown = true;
      }
      rl = make("div", "rl");
      track = make("span", "track");
      fill = make("span", "fill");
      dot = make("span", "dot");
      for (const el of [track, fill, dot]) el.setAttribute("aria-hidden", "true");
      const ol = make("ol", "tl");
      buildLinks(ol, sideRows, "ln");
      for (const row of sideRows) parts.push(part(row.li, row.a));
      rl.append(track, fill, dot, ol);
      nav.append(rl);
      aside.append(nav);
      tocUnit = unit(aside, parts, TOC_STEP, {
        pend() {
          rl.classList.add("pend");
        },
        play(u) {
          rl.classList.remove("pend");
          anim(u, track, [{ transform: "scaleY(0)" }, { transform: "none" }], RAIL_MS, RAIL_AT, LINE_EASE);
          anim(u, fill, [{ transform: "scaleY(0)" }, { transform: `scaleY(${shown.toFixed(4)})` }], RAIL_MS, RAIL_AT, LINE_EASE);
          const y = dotY[Math.max(0, cur)] || 0;
          anim(u, dot, [{ transform: `translateY(${(y - 12).toFixed(1)}px) scale(0)` }, { transform: `translateY(${y.toFixed(1)}px)` }], DOT_MS, ENTER_BUDGET - DOT_MS, EASE);
        },
        done() {
          rl.classList.remove("pend");
        }
      });
    } else if (mode !== "c" && clauses.length) {
      const block = make("nav", narrow ? "ntoc" : "ttoc");
      if (navLabel) block.setAttribute("aria-label", navLabel);
      const ol = make("ol", "tlist");
      ol.id = "legal-toc-list";
      if (narrow && !still) {
        ntb = make("button", "ntb");
        ntb.type = "button";
        ntb.setAttribute("aria-expanded", "false");
        ntb.setAttribute("aria-controls", ol.id);
        const label = make("span", "");
        if (filled(config.tocTitle)) {
          label.append(ctx.text("span", "", "tocTitle"));
          tocTitleShown = true;
        }
        ntb.append(label);
        ntb.insertAdjacentHTML("beforeend", CHEVRON);
        ol.hidden = true;
        nlist = ol;
        scope.listen(ntb, "click", () => setOpen(ol.hidden));
        block.append(ntb);
      } else if (filled(config.tocTitle)) {
        block.append(ctx.text("p", narrow ? "ntl" : "tt", "tocTitle"));
        tocTitleShown = true;
      }
      buildLinks(ol, null, "");
      block.append(ol);
      const w = win(block, narrow ? "ntw" : "ttw");
      wrap.append(w);
      tocBlock = w;
      tocUnit = unit(w, [part(w, block)], TOC_STEP);
    }
    if (!tocTitleShown && filled(config.tocTitle)) park.append(ctx.text("span", "", "tocTitle"));
    function setOpen(open) {
      if (!nlist) return;
      nlist.hidden = !open;
      ntb.setAttribute("aria-expanded", String(open));
      if (tocBlock) tocBlock.classList.add("free");
      measure();
      update(true);
    }
    const lay = make("div", "lay");
    wrap.append(lay);
    if (aside) lay.append(aside);
    const flow = make("div", "flow");
    flow.dataset.actBlock = "body";
    lay.append(flow);
    const textNode = (s) => document.createTextNode(s);
    const hidden = (s) => {
      const m = make("span", "mk", s);
      m.setAttribute("aria-hidden", "true");
      return m;
    };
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
    function buildBody(body, raw) {
      raw.split(/(\n[ \t]*\n\s*)/).forEach((chunk, n) => {
        if (n % 2 || !chunk.trim()) {
          if (chunk) body.append(textNode(chunk));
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
          if (gi) body.append(textNode("\n"));
          if (g.kind === "li") {
            const ul = make("ul", "");
            g.rows.forEach((row, ri) => {
              if (ri) ul.append(textNode("\n"));
              const li = make("li", "");
              li.append(hidden("- "));
              inline(li, row.slice(2));
              ul.append(li);
            });
            body.append(ul);
          } else if (g.kind === "sub") {
            g.rows.forEach((row, ri) => {
              if (ri) body.append(textNode("\n"));
              const lbl = SUB.exec(row)[1];
              const p = make("p", "sub");
              p.append(make("span", "lbl", lbl));
              inline(p, row.slice(lbl.length));
              body.append(p);
            });
          } else {
            const p = make("p", "");
            inline(p, g.rows.join("\n"));
            body.append(p);
          }
        });
      });
    }
    clauses.forEach(({ c, k }, i) => {
      const cl = make("section", "cl");
      cl.id = clauseId(i);
      const h3 = make("h3", "ch");
      h3.tabIndex = -1;
      const tb = make("span", "tb");
      tb.setAttribute("aria-hidden", "true");
      h3.append(tb);
      const n = num(i + 1);
      if (n) {
        const no = make("span", "no", n);
        const nl = make("span", "nl");
        nl.setAttribute("aria-hidden", "true");
        no.append(nl);
        h3.append(no);
      }
      h3.append(ctx.text("span", "ct", `clauses.${k}.title`));
      cl.append(h3);
      if (filled(c.body)) {
        const body = ctx.mark(make("div", "cb"), `clauses.${k}.body`);
        cl.append(body);
        buildBody(body, String(c.body));
      }
      flow.append(cl);
      items.push({ c, k, i, cl, h3, tb, y: 0, read: false });
    });
    let endEl = null;
    const hasEnd = filled(config.contact?.text) || filled(config.contact?.note) || filled(config.contact?.cta?.text) || filled(config.backTop?.text);
    if (hasEnd) {
      endEl = make("div", "end");
      endEl.dataset.actBlock = "leave";
      lay.append(endEl);
      const parts = [];
      if (filled(config.contact?.text)) {
        const p = ctx.text("p", "ctext", "contact.text");
        const w = win(p);
        endEl.append(w);
        parts.push(part(w, p));
      }
      if (filled(config.contact?.note)) {
        const p = ctx.text("p", "cnote", "contact.note");
        const w = win(p, "cnw");
        endEl.append(w);
        parts.push(part(w, p));
      }
      if (filled(config.contact?.cta?.text) || filled(config.backTop?.text)) {
        const row = make("div", "erow");
        if (filled(config.contact?.cta?.text)) {
          const href = ctx.href("contact.cta.link");
          const a = make(href ? "a" : "span", "cta");
          if (href) a.setAttribute("href", href);
          a.append(ctx.text("span", "", "contact.cta.text"));
          row.append(a);
        }
        if (filled(config.backTop?.text)) {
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
          row.append(a);
        }
        const w = win(row, "erw");
        endEl.append(w);
        parts.push(part(w, row));
      }
      unit(endEl, parts, END_STEP);
    } else (items[items.length - 1]?.cl || flow).dataset.actBlock = "leave";
    if (!hasEnd) {
      for (const path of ["contact.text", "contact.note", "contact.cta.text", "backTop.text"]) if (filled(path.split(".").reduce((v, key) => v?.[key], config))) park.append(ctx.text("span", "", path));
    }
    function prep(u) {
      if (u.state !== "idle" || still || lite) return;
      u.state = "pend";
      for (const p of u.parts) p.inner.classList.add("off");
      u.deco?.pend();
    }
    function play(u) {
      if (u.state === "idle") prep(u);
      if (u.state !== "pend") return;
      u.state = "run";
      u.parts.forEach((p, n) => {
        p.inner.classList.remove("off");
        anim(u, p.inner, [{ transform: OFF }, { transform: "none" }], RISE_MS, Math.min(n * u.step, ENTER_BUDGET - RISE_MS));
      });
      u.deco?.play(u);
      if (!u.anims.size) done(u);
    }
    function done(u) {
      if (u.state === "done") return;
      u.state = "done";
      for (const a of [...u.anims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      u.anims.clear();
      for (const p of u.parts) {
        p.inner.classList.remove("off");
        p.w.classList.add("free");
      }
      u.deco?.done();
    }
    let cur = -1, goal = 0, shown = 0, lastT = 0, endY = 0, gliding = false, forced = null;
    const paintFill = () => {
      if (fill) fill.style.transform = `scaleY(${shown.toFixed(4)})`;
    };
    function setProgress(p, instant) {
      goal = p;
      if (instant || still || !fill) {
        shown = p;
        chasing = false;
        paintFill();
        return;
      }
      if (Math.abs(goal - shown) > 2e-3) {
        if (!chasing) {
          chasing = true;
          lastT = performance.now();
        }
        startLoop();
      }
    }
    function stepProgress(now) {
      if (!chasing) return;
      const dt = Math.min(100, Math.max(0, now - lastT));
      lastT = now;
      shown += (goal - shown) * (1 - Math.pow(0.75, dt / 16.667));
      if (Math.abs(goal - shown) < 2e-3) {
        shown = goal;
        chasing = false;
      }
      paintFill();
    }
    function keepInToc(j, instant) {
      if (!nav || !nav.classList.contains("scroll")) return;
      const a = sideRows[j]?.a;
      if (!a) return;
      const top = rl.offsetTop + a.offsetTop, h = a.offsetHeight, view = nav.clientHeight, at = nav.scrollTop;
      if (top < at + 24 || top + h > at + view - 24) nav.scrollTo({ top: Math.max(0, top - view / 2 + h / 2), behavior: instant || still ? "instant" : "smooth" });
    }
    function setCurrent(j, instant) {
      cur = j;
      for (const row of links) {
        const on = row.i === j;
        row.li.classList.toggle("on", on);
        if (on) row.a.setAttribute("aria-current", "true");
        else row.a.removeAttribute("aria-current");
      }
      if (dot) dot.style.transform = `translateY(${(dotY[j] || 0).toFixed(1)}px)`;
      keepInToc(j, instant);
    }
    function read(top, vh, instant) {
      if (!items.length) return;
      const ry = READ * vh - top;
      let j = 0;
      let changed = false;
      items.forEach((e, n) => {
        const r = e.y <= ry;
        if (r) j = n;
        if (r !== e.read) {
          e.read = r;
          e.cl.classList.toggle("read", r);
          changed = true;
        }
      });
      if (forced) {
        if (Math.abs(window.scrollY - forced.y) > 0.12 * vh) forced = null;
        else j = forced.i;
      }
      const snap = instant && !still && (changed || j !== cur);
      if (snap) chapter.classList.add("snap");
      if (j !== cur) setCurrent(j, instant);
      if (snap) {
        void chapter.offsetWidth;
        chapter.classList.remove("snap");
      }
      if (!lite || instant) setProgress(clamp((ry - items[0].y) / Math.max(1, endY - items[0].y), 0, 1), instant);
    }
    function measure() {
      const c = chapter.getBoundingClientRect().top;
      for (const u of units) u.y = u.el.getBoundingClientRect().top - c;
      for (const e of items) e.y = e.cl.getBoundingClientRect().top - c;
      endY = items.length ? items[items.length - 1].cl.getBoundingClientRect().bottom - c : 0;
      if (rl) {
        const tx = rl.querySelector(".tx");
        const lh = tx ? parseFloat(getComputedStyle(tx).lineHeight) || 20 : 20;
        dotY = sideRows.map((row) => row.a.offsetTop + 7 + lh / 2 - 3.5);
        nav.classList.toggle("scroll", !still && nav.scrollHeight > window.innerHeight - 128 + 1);
        if (cur >= 0 && dot) dot.style.transform = `translateY(${(dotY[cur] || 0).toFixed(1)}px)`;
      }
    }
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function scan(top, vh, instant) {
      const atEnd = window.scrollY >= maxScroll() - 2;
      for (const u of units) {
        if (u.state === "done") continue;
        const t = top + u.y;
        if (lite) {
          done(u);
          continue;
        }
        if (instant) {
          if (t < vh) done(u);
          else if (t < PREP * vh) prep(u);
          continue;
        }
        if (t < TRIGGER * vh || atEnd && t < vh) {
          if (u.state !== "run") play(u);
        } else if (t < PREP * vh) prep(u);
      }
    }
    function finishAll() {
      for (const u of units) if (u.state === "run") done(u);
      if (chasing) {
        shown = goal;
        chasing = false;
        paintFill();
      }
    }
    function update(instant) {
      const vh = window.innerHeight, top = chapter.getBoundingClientRect().top;
      if (!still) scan(top, vh, instant);
      read(top, vh, instant);
      if (instant) finishAll();
    }
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    let sweepAnim = null, pending = null, arriveTimer = null;
    scope.add(() => {
      sweepAnim?.cancel();
    });
    function sweep(e) {
      sweepAnim?.cancel();
      sweepAnim = null;
      for (const x of items) x.tb.classList.remove("lit");
      if (still) {
        e.tb.classList.add("lit");
        scope.later(() => e.tb.classList.remove("lit"), STILL_FLASH);
        return;
      }
      const total = SWEEP_IN + SWEEP_HOLD + SWEEP_OUT;
      sweepAnim = e.tb.animate([
        { transform: "scaleX(0)", transformOrigin: "0 50%", easing: EASE },
        { transform: "scaleX(1)", transformOrigin: "0 50%", offset: SWEEP_IN / total },
        { transform: "scaleX(1)", transformOrigin: "100% 50%", offset: (SWEEP_IN + SWEEP_HOLD) / total, easing: OUT_EASE },
        { transform: "scaleX(0)", transformOrigin: "100% 50%" }
      ], { duration: total });
      sweepAnim.onfinish = () => {
        sweepAnim = null;
      };
    }
    function arrive() {
      if (!pending) return;
      const e = pending;
      pending = null;
      gliding = false;
      arriveTimer?.();
      arriveTimer = null;
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      forced = { i: e.i, y: window.scrollY };
      update(false);
      sweep(e);
    }
    function go(i) {
      const e = items[i];
      if (!e) return;
      if (nlist && !nlist.hidden) setOpen(false);
      measure();
      const y = clamp(docTop(e.cl) - STICK, 0, maxScroll());
      e.h3.focus({ preventScroll: true });
      pending = e;
      if (still || Math.abs(window.scrollY - y) < 2) {
        window.scrollTo({ top: y, behavior: "instant" });
        update(true);
        arrive();
        return;
      }
      gliding = true;
      window.scrollTo({ top: y, behavior: "smooth" });
      arriveTimer?.();
      arriveTimer = scope.later(arrive, ARRIVE_CAP);
    }
    scope.listen(window, "scrollend", () => {
      if (pending) arrive();
    });
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), liteDirty = false;
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = !gliding && Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (lite) liteDirty = true;
      update(jump);
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        lastEventAt = now;
        update(true);
      } else if (busy() && now - lastFrame > STALL) finishAll();
      if (pending && now - lastEventAt > 2 * POLL) arrive();
      if (lite && liteDirty && now - lastEventAt > POLL) {
        liteDirty = false;
        update(true);
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    let lastW = -1;
    function relayout() {
      const y = window.scrollY;
      lastW = chapter.clientWidth;
      for (const u of units) if (u.state === "run") done(u);
      measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      update(false);
    }
    const modeChanged = () => (clauses.length ? modeOf(widthNow(), tocPref) : "c") !== mode;
    scope.listen(window, "resize", () => {
      if (modeChanged()) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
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
    {
      const vh = window.innerHeight, top = chapter.getBoundingClientRect().top;
      if (!still) scan(top, vh, false);
      read(top, vh, true);
    }
    function settle() {
      if (nlist && !nlist.hidden) setOpen(false);
      pending = null;
      gliding = false;
      forced = null;
      sweepAnim?.cancel();
      sweepAnim = null;
      for (const x of items) x.tb.classList.remove("lit");
      for (const u of units) if (u.state !== "done") done(u);
      finishAll();
    }
    function posFor(key) {
      const vh = window.innerHeight, bottom = docTop(chapter) + chapter.offsetHeight;
      const first = items[0]?.cl || flow;
      let y;
      if (key === "head" || key === "top") y = docTop(chapter);
      else if (key === "body") y = docTop(first) - 0.25 * vh;
      else if (key === "middle") {
        const e = items[Math.min(3, items.length - 1)];
        y = docTop(e?.cl || first) - 0.3 * vh;
      } else y = docTop(endEl || items[items.length - 1]?.cl || flow) - 0.45 * vh;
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
      measure();
      const y = posFor(key);
      read(docTop(chapter) - y, window.innerHeight, true);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    function reveal(path) {
      const key = String(path || "");
      let y;
      const m = /^clauses\.(\d+)/.exec(key);
      if (m) {
        settle();
        measure();
        const e = items.find((x) => x.k === Number(m[1])) || items[0];
        y = docTop(e?.cl || flow) - STICK;
      } else if (/^tocTitle/.test(key)) {
        settle();
        measure();
        y = docTop(tocBlock || aside || flow) - 0.2 * window.innerHeight;
      } else if (/^(contact|backTop)/.test(key)) y = locate("leave");
      else y = locate("head");
      y = clamp(y, 0, maxScroll());
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      update(true);
    }
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/rail-index-legal-text/src/index.js
  var defaults = {
    "eyebrow": "Legal",
    "heading": "Privacy policy",
    "updated": {
      "label": "Last updated",
      "date": "4 November 2026"
    },
    "effective": {
      "label": "",
      "date": ""
    },
    "intro": "How Second Rise Bakery handles the personal information you share with us through this website.",
    "note": "Sample text for a small business website. Replace it with your own policy and have it checked before you publish.",
    "summaryTitle": "In short",
    "summary": [
      {
        "text": "We collect only what we need to take your order or booking."
      },
      {
        "text": "We never sell your information."
      },
      {
        "text": "You can ask for a copy, a correction or deletion at any time."
      }
    ],
    "tocTitle": "On this page",
    "clauses": [
      {
        "title": "Who we are",
        "body": 'Second Rise Bakery ("we", "us") runs this website and the bakery at 48 Linden Row. This policy explains what personal information we collect through the website, why we collect it, and the choices you have.'
      },
      {
        "title": "What we collect",
        "body": "We only collect what we need to answer you and to take your order or booking:\n\n- Your name, email address and phone number, when you contact us, book supper or place an order\n- Details of your order or booking, such as the date, the items and any notes you add\n- Basic technical information, such as your browser type and the pages you visit, collected through cookies (see section 5)"
      },
      {
        "title": "How we use it",
        "body": "We use your information to confirm and prepare orders and bookings, to reply to your messages, and to keep the website working. If you sign up for our newsletter, we use your email address to send it, and every issue has a link to unsubscribe. We do not sell your information."
      },
      {
        "title": "Who we share it with",
        "body": "We share information only with the services that help us run the bakery, such as our booking system, payment provider and email service, and only as much as each one needs to do its job. We may also share information when the law requires it."
      },
      {
        "title": "Cookies",
        "body": "**Cookies we need.** Our website uses a few cookies it needs to work, such as remembering what is in your basket.\n\n**Analytics cookies.** With your permission, we also use analytics cookies to count visits. You can change your choice at any time from the cookie settings link at the bottom of each page."
      },
      {
        "title": "How long we keep it",
        "body": "We keep order and booking records for as long as we need them for our accounts, usually up to seven years. We delete messages and newsletter details when they are no longer needed, or sooner if you ask us to."
      },
      {
        "title": "Your choices",
        "body": "You can ask us to:\n(a) send you a copy of the information we hold about you;\n(b) correct it or delete it;\n(c) stop sending you emails.\n\nWrite to us at privacy@secondrise.example and we will reply within 30 days."
      },
      {
        "title": "Changes to this policy",
        "body": "If we change this policy, we will post the new version on this page and update the date at the top. If the changes are significant, we will also let newsletter subscribers know by email."
      }
    ],
    "contact": {
      "text": "Questions about this policy?",
      "note": "Write to Ada Reyes, who looks after privacy at Second Rise.",
      "cta": {
        "text": "privacy@secondrise.example",
        "link": "mailto:privacy@secondrise.example"
      }
    },
    "backTop": {
      "text": "Back to top ↑",
      "link": "#legal-top"
    },
    "style": {
      "paper": "#1f3a2e",
      "ink": "#f3ecdc",
      "muted": "#c2c8b6",
      "line": "#3f5c4d",
      "line2": "#5c7767",
      "accent": "#e9b34c",
      "surface": "#264536",
      "tint": "#3f4d33",
      "base": "#f8f6f1",
      "text": "#1b1d1c",
      "subtle": "#5b5f5c",
      "rule": "#dcd8cf",
      "highlight": "#2f6b4f"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 14,
      "toc": "side",
      "numbering": "1.",
      "headBand": "auto"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-rail-index-legal-text",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "updated.label", "maxLength": 20 }, { "path": "updated.date", "maxLength": 32 }, { "path": "effective.label", "maxLength": 20 }, { "path": "effective.date", "maxLength": 32 }, { "path": "intro", "maxLength": 240 }, { "path": "note", "maxLength": 160 }, { "path": "summaryTitle", "maxLength": 24 }, { "path": "summary.0.text", "maxLength": 120 }, { "path": "summary.1.text", "maxLength": 120 }, { "path": "summary.2.text", "maxLength": 120 }, { "path": "tocTitle", "maxLength": 24, "required": true }, { "path": "clauses.0.title", "maxLength": 70, "required": true }, { "path": "clauses.0.body", "maxLength": 3e3, "required": true }, { "path": "clauses.1.title", "maxLength": 70, "required": true }, { "path": "clauses.1.body", "maxLength": 3e3, "required": true }, { "path": "clauses.2.title", "maxLength": 70, "required": true }, { "path": "clauses.2.body", "maxLength": 3e3, "required": true }, { "path": "clauses.3.title", "maxLength": 70, "required": true }, { "path": "clauses.3.body", "maxLength": 3e3, "required": true }, { "path": "clauses.4.title", "maxLength": 70, "required": true }, { "path": "clauses.4.body", "maxLength": 3e3, "required": true }, { "path": "clauses.5.title", "maxLength": 70, "required": true }, { "path": "clauses.5.body", "maxLength": 3e3, "required": true }, { "path": "clauses.6.title", "maxLength": 70, "required": true }, { "path": "clauses.6.body", "maxLength": 3e3, "required": true }, { "path": "clauses.7.title", "maxLength": 70, "required": true }, { "path": "clauses.7.body", "maxLength": 3e3, "required": true }, { "path": "contact.text", "maxLength": 48 }, { "path": "contact.note", "maxLength": 140 }, { "path": "contact.cta.text", "maxLength": 40 }, { "path": "backTop.text", "maxLength": 20 }],
    links: [{ "path": "contact.cta.link", "maxLength": 600 }, { "path": "backTop.link", "maxLength": 600 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 28 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
