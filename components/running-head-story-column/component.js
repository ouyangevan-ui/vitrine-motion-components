/*! running-head-story-column · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var RunningHeadStoryColumn = (() => {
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

  // components/running-head-story-column/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/running-head-story-column/src/runtime/scope.js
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

  // components/running-head-story-column/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/running-head-story-column/src/runtime/media.js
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

  // components/running-head-story-column/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/running-head-story-column/src/runtime/form.js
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

  // components/running-head-story-column/src/runtime/element.js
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

  // components/running-head-story-column/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/running-head-story-column/src/effect.js
  var MAX_SECTIONS = 8;
  var SPANS = [["head", 0, 0.53], ["body", 0.53, 1.95], ["leave", 1.95, 2.19]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { head: ["head", 0.6], reading: ["body", 0.4], end: ["leave", 0.7] };
  var RISE_MS = 420;
  var RISE_STEP = 50;
  var RISE_CAP = 8;
  var BATCH_CAP = 600;
  var HEAD_STEP = 70;
  var HEAD_BUDGET = 900;
  var RULE_MS = 600;
  var RULE_AT = 150;
  var DC_MS = 520;
  var DC_LEAD = 80;
  var DCL_MS = 300;
  var DCL_AT = 420;
  var BAR_MS = 600;
  var QM_MS = 320;
  var FIG_MS = 800;
  var CAPL_MS = 300;
  var RH_MS = 360;
  var RH_LAG = 40;
  var LITE_MS = 480;
  var LITE_PX = 14;
  var TRIGGER = 0.88;
  var PREP = 1.5;
  var READ = 0.4;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
  var OFF = "translateY(calc(100% + .2em))";
  var RATIOS = { "3:2": 1.5, "4:3": 4 / 3, "16:9": 16 / 9, "1:1": 1 };
  var DEF = {
    paper: "#15212b",
    ink: "#ece8de",
    muted: "#a7afb5",
    line: "#2d3c48",
    line2: "#475764",
    accent: "#cfe35a",
    surface: "#1c2b37",
    base: "#faf8f4",
    text: "#1a1c21",
    subtle: "#5d616b",
    rule: "#dcd8d0",
    highlight: "#2c6e8a"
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
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, l2, ac, sf;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      ac = lift(get("highlight"), pg, 3);
      const surface = get("surface");
      sf = within(surface, pg, 1.02, 1.6) ? surface : mixRgb(tx, pg, 0.05);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.64);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
      l2 = mixRgb(tx, pg, 0.3);
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
      ac = lift(get("accent"), pg, 3);
      const surface = get("surface");
      sf = within(surface, pg, 1.03, 1.6) && sameSide(surface, pg, tx) ? surface : mixRgb(tx, pg, 0.05);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.64);
      const line = get("line"), line2 = get("line2");
      ln = within(line, pg, 1.1, 2.4) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
      l2 = within(line2, pg, 1.4, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.3);
    }
    tx = lift(tx, pg, 7);
    mu = lift(mu, pg, 4.5);
    ac = lift(ac, pg, 3);
    const ea = contrast(ac, pg) >= 4.5 ? ac : palette === "theme" ? tx : lift(ac, pg, 4.5);
    const bf = lift(best(tx, [pg, sf]), tx, 4.5);
    return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ln: hexOf(ln), l2: hexOf(l2), ac: hexOf(ac), ea: hexOf(ea), sf: hexOf(sf), bf: hexOf(bf) };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};--fs:18px;--lh:1.7;
  padding:calc(clamp(72px,9cqi,120px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--surface);border-bottom-color:var(--base)}
.lay{display:grid;grid-template-columns:minmax(0,1fr);border:0 solid var(--text);border-left-color:var(--subtle);border-right-color:var(--rule);border-bottom-color:var(--highlight)}
.head,.hr,.flow,.end{grid-column:1;min-inline-size:0}
.margin .lay{grid-template-columns:200px minmax(0,680px) minmax(0,1fr);column-gap:64px}
.margin .aside{grid-column:1;grid-row:1 / span 4;min-inline-size:0}
.margin .head{grid-column:2 / 4;grid-row:1}
.margin .hr{grid-column:1 / 4;grid-row:2}
.margin .flow{grid-column:2 / 4;grid-row:3}
.margin .end{grid-column:2 / 4;grid-row:4}
:is(.head,.flow,.end)>*{max-inline-size:var(--k-cw)}
.chapter:not(.margin) :is(.head,.flow,.end)>*{margin-inline:auto}
.ln{display:block;overflow:clip;overflow-clip-margin:.12em}
.ln.free{overflow:visible}
.lt{display:block}
.off{transform:${OFF}}
.undrawn{transform:scaleX(0)}
.eyebrow{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.eyw{margin-bottom:20px}
.heading{margin:0;font:400 clamp(40px,4.4cqi,68px)/1.04 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.lede{margin:24px 0 0;max-inline-size:min(60ch,var(--k-cw));font:400 clamp(20px,1.7cqi,25px)/1.45 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word}
.byw{margin-top:20px}
.byline{margin:0;font:500 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.hr{margin-top:calc(56px * var(--k-d));block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.sec{margin-top:calc(56px * var(--k-d))}
.kick{display:block;inline-size:48px;block-size:2px;background:var(--k-l2);transform:scaleX(.5834);transform-origin:0 50%;transition:transform .28s ${EASE},background-color .28s}
.sec.on>.kick{transform:none;background:var(--k-ac)}
.st{margin:12px 0 0;font:400 clamp(24px,2cqi,30px)/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.body{margin-top:18px;font:400 var(--fs)/var(--lh) ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.sec>.body:first-child{margin-top:0}
.body>p{margin:0}
.body>p:has(>.dc){display:flow-root}
.body>ul{margin:0;padding:0;list-style:none}
.body>*+p,.body>*+ul{margin-top:1em}
.body li{position:relative;padding-inline-start:1.4em}
.body li+li{margin-top:.4em}
.body li::before{content:"";position:absolute;left:0;top:calc(var(--lh) * .5em - 1px);inline-size:10px;block-size:2px;background:var(--k-ac);transform-origin:0 50%;transition:transform .3s ${LINE_EASE}}
.body li.wait::before{transform:scaleX(0)}
.mk{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.dc{float:left;position:relative;min-inline-size:36px;block-size:calc(var(--fs) * var(--lh) * 2 + 10px);margin:0 calc(var(--fs) * .34) 0 0}
.dcw{display:block;overflow:clip;overflow-clip-margin:.08em;margin-top:-2px;font:400 calc(var(--fs) * 4.2)/.9 ${DISPLAY};color:var(--k-tx)}
.dci{display:block}
.dcl{position:absolute;left:0;bottom:0;inline-size:36px;block-size:2px;background:var(--k-ac);transform-origin:0 50%}
.q{position:relative;margin:calc(40px * var(--k-d)) 0 0;padding-inline-start:28px}
.qb{position:absolute;left:0;top:0;bottom:0;inline-size:2px;background:var(--k-ac);transform-origin:50% 0}
.qb.undrawn{transform:scaleY(0)}
.qm{position:absolute;right:calc(100% + 10px);top:0;font:400 clamp(26px,2.4cqi,36px)/1.3 ${DISPLAY};color:var(--k-ac);transform-origin:100% 40%;pointer-events:none}
.qm.undrawn{transform:scale(.6)}
.qt{margin:0;font:400 clamp(26px,2.4cqi,36px)/1.3 ${DISPLAY};color:var(--k-tx);overflow-wrap:break-word}
.qcw{margin-top:12px}
.qc{display:block;font:500 12px/1.4 ${MONO};font-style:normal;letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.fig{margin:calc(56px * var(--k-d)) 0 0}
.chapter:not(.wide-img) .flow>.fig{max-inline-size:var(--k-cw)}
.wide-img .flow>.fig{max-inline-size:none}
.fig.empty:not(.drop){block-size:0;margin-block:0;overflow:clip}
.pic{inline-size:100%;aspect-ratio:var(--k-ar);background:var(--k-sf);border-radius:var(--k-r)}
.pic>img{transform-origin:50% 50%}
.pic.undrawn{transform:none;clip-path:inset(100% 0 0 0)}
.pic.undrawn>img{transform:scale(1.06)}
.drop .pic{box-shadow:inset 0 0 0 1px var(--k-l2)}
.cap{display:flex;align-items:flex-start;gap:12px;margin-top:12px;max-inline-size:var(--k-cw);font:400 14px/1.5 ${BODY};color:var(--k-mu)}
.cl{flex:none;inline-size:24px;block-size:1px;margin-top:10px;background:var(--k-l2);transform-origin:0 50%}
.ct{min-inline-size:0;overflow-wrap:break-word}
.end{margin-top:calc(56px * var(--k-d))}
.so{margin:0;font:400 22px/1.35 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.sow+.ctw{margin-top:20px}
.ctw{overflow-clip-margin:6px}
.cta{display:inline-flex;align-items:center;gap:10px;min-block-size:44px;max-inline-size:100%;padding:8px 22px;box-sizing:border-box;border:1px solid var(--k-tx);border-radius:999px;
  color:var(--k-tx);background:transparent;font:500 15px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s}
a.cta:hover{background:var(--k-tx);color:var(--k-bf)}
a.cta:hover svg{transform:translateX(3px)}
.chapter :is(a,button):focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.rh,.tocl{position:sticky;top:96px;z-index:1;background:var(--k-pg);padding-bottom:8px}
.rn,.rt{display:grid;overflow:clip}
.rs{grid-area:1 / 1;min-inline-size:0}
.rn{font:500 12px/1.4 ${MONO};letter-spacing:.12em}
.rk{color:var(--k-ea)}
.rq{color:var(--k-mu)}
.ebi{display:block}
.rt{margin-top:8px;max-inline-size:180px}
.rtt{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font:500 14px/1.4 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.rp{position:relative;margin-top:12px;inline-size:120px;max-inline-size:100%;block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.rpf{position:absolute;inset:0;background:var(--k-ac);transform:scaleX(0);transform-origin:0 50%}
.tl{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.tli,.toc ol{margin:0;padding:0;list-style:none}
.tli li,.toc li{display:flow-root}
.tli li+li{margin-top:10px}
.tli a{position:relative;display:block;padding-block:3px;margin-block:-3px;padding-inline-start:16px;font:500 14px/1.4 ${BODY};color:var(--k-mu);text-decoration:none;overflow-wrap:anywhere;border-radius:2px;transition:color .2s}
.tli a::before{content:"";position:absolute;left:0;top:calc(.45em + 3px);inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-ac);transform:scale(0);transition:transform .2s ${EASE}}
.tli .on a,.tli a:hover{color:var(--k-tx)}
.tli .on a::before{transform:none}
.tocw{margin-top:28px}
.toc{padding:16px 0;border-block:1px solid var(--k-ln)}
.toc .tl{margin-bottom:10px}
.toc ol{counter-reset:t}
.toc li+li{margin-top:8px}
.toc a{display:flex;gap:12px;padding-block:2px;margin-block:-2px;font:500 15px/1.4 ${BODY};color:var(--k-tx);text-decoration:none;overflow-wrap:anywhere;border-radius:2px}
.toc a::before{counter-increment:t;content:counter(t,decimal-leading-zero);flex:none;font:500 12px/1.75 ${MONO};letter-spacing:.06em;color:var(--k-ea)}
.park{position:absolute;top:0;left:0;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.lite .hid{opacity:0}
.still *{transition:none!important}
.still .rh,.still .tocl{position:relative;top:auto}
.narrow.chapter{padding-inline:20px;--fs:17px;--lh:1.65}
.narrow .heading{font-size:34px;line-height:1.06}
.narrow .lede{font-size:19px}
.narrow .st{font-size:24px}
.narrow .q{padding-inline-start:18px}
.narrow .qt,.narrow .qm{font-size:24px}
.narrow .qm{right:calc(100% + 5px)}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var filled = (value) => String(value ?? "").trim().length > 0;
  var pad2 = (n) => String(n).padStart(2, "0");
  var uid = 0;
  function modeOf(width, titledCount, toc) {
    if (width < 720) return "n";
    const content = Math.min(1200, width - 2 * clamp(width * 0.06, 20, 96));
    return content >= 1e3 && titledCount >= 2 && toc !== "off" ? "m" : "c";
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 4, 0, 24);
    const tocMode = ["list", "off"].includes(motion.toc) ? motion.toc : "runninghead";
    const dropCap = motion.dropCap !== false;
    const ratioKey = RATIOS[motion.imageRatio] ? motion.imageRatio : "3:2";
    const imageAt = clamp(Math.round(Number(motion.imageAt) || 1), 1, MAX_SECTIONS);
    const id = `rh${++uid}`;
    const secs = (Array.isArray(config.sections) ? config.sections : []).slice(0, MAX_SECTIONS).map((s, k) => ({ s, k })).filter(({ s }) => s && typeof s === "object" && (filled(s.title) || filled(s.body) || filled(s.quote)));
    const titledCount = secs.filter(({ s }) => filled(s.title)).length;
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    const mode = modeOf(widthNow(), titledCount, tocMode);
    const narrow = mode === "n", margin = mode === "m";
    const rhMode = margin ? tocMode : "none";
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("margin", margin);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("wide-img", motion.imageWidth !== "column" && !narrow);
    const vars = {
      "--k-pg": plan.pg,
      "--k-tx": plan.tx,
      "--k-mu": plan.mu,
      "--k-ln": plan.ln,
      "--k-l2": plan.l2,
      "--k-ac": plan.ac,
      "--k-ea": plan.ea,
      "--k-sf": plan.sf,
      "--k-bf": plan.bf,
      "--k-d": String(density),
      "--k-r": `${radius}px`,
      "--k-ar": ratioKey.replace(":", " / "),
      "--k-cw": "680px"
    };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const lay = make("div", "lay");
    wrap.append(lay);
    const park = make("div", "park");
    park.setAttribute("aria-hidden", "true");
    chapter.append(park);
    const units = [];
    const unit = (el, parts, deco = null) => {
      const u = { el, parts, deco, step: RISE_STEP, state: "idle", y: 0, h: 0, anims: /* @__PURE__ */ new Set() };
      units.push(u);
      return u;
    };
    const linesPart = (el, text, lead = null) => {
      if (lead) el.append(lead.box);
      const node = document.createTextNode(text);
      el.append(node);
      return { kind: "lines", el, text, node, lead, lines: null };
    };
    const win = (inner, cls = "") => {
      const w = make("div", cls ? `ln ${cls}` : "ln");
      w.append(inner);
      return w;
    };
    const wholePart = (w, inner, keep = false) => ({ kind: "whole", el: w, inner, keep });
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    lay.append(head);
    const headParts = [];
    const secId = (i) => `${id}-s${i}`;
    let aside = null, rh = null, nums = [], titles = [], rp = null, rpf = null, listItems = [];
    const titleHeads = [];
    const tocLinks = (ol, entries, cls) => entries.forEach((entry, j) => {
      const li = make("li", cls);
      const a = make("a", "");
      a.setAttribute("href", `#${secId(entry.i)}`);
      a.setAttribute("aria-label", String(entry.s.title));
      const t = make("span", "", String(entry.s.title));
      t.dataset.fieldCopy = `sections.${entry.k}.title`;
      t.setAttribute("aria-hidden", "true");
      a.append(t);
      li.append(a);
      ol.append(li);
      scope.listen(a, "click", (e) => {
        e.preventDefault();
        goSection(entry.i);
      });
      listItems[j] = li;
    });
    const titledEntries = secs.map((x, i) => ({ ...x, i })).filter((x) => filled(x.s.title));
    let tocLabelShown = false;
    if (margin) {
      aside = make("div", "aside");
      lay.prepend(aside);
      if (rhMode === "runninghead") {
        rh = make("div", "rh");
        rh.setAttribute("aria-hidden", "true");
        const rn = make("div", "rn"), rt = make("div", "rt");
        rp = make("div", "rp");
        rpf = make("span", "rpf");
        rp.append(rpf);
        rh.append(rn, rt, rp);
        aside.append(rh);
        const s0 = make("span", "rs");
        rn.append(s0);
        nums.push(s0);
        if (filled(config.eyebrow)) {
          const e = ctx.text("span", "eyebrow ebi", "eyebrow");
          s0.append(e);
          headParts.push(wholePart(rn, e, true));
          const sr = make("p", "sr-only", String(config.eyebrow));
          head.append(sr);
        }
        titledEntries.forEach((entry, j) => {
          const n = make("span", "rs");
          n.append(make("span", "rk", pad2(j + 1)), make("span", "rq", ` / ${pad2(titledEntries.length)}`));
          rn.append(n);
          nums.push(n);
          const t = make("span", "rs");
          const tt = make("span", "rtt", String(entry.s.title));
          tt.dataset.fieldCopy = `sections.${entry.k}.title`;
          t.append(tt);
          rt.append(t);
          titles.push(t);
        });
      } else {
        const nav = make("nav", "tocl");
        if (filled(config.tocLabel)) nav.setAttribute("aria-label", String(config.tocLabel));
        if (filled(config.tocLabel)) {
          nav.append(ctx.text("p", "tl", "tocLabel"));
          tocLabelShown = true;
        }
        const ol = make("ol", "tli");
        tocLinks(ol, titledEntries, "");
        nav.append(ol);
        aside.append(nav);
      }
    }
    if (filled(config.eyebrow) && rhMode !== "runninghead") {
      const p = ctx.text("p", "eyebrow", "eyebrow");
      const w = win(p, "eyw");
      head.append(w);
      headParts.push(wholePart(w, p));
    }
    const h2 = ctx.mark(make("h2", "heading"), "heading");
    h2.id = `${id}-h`;
    head.append(h2);
    headParts.push(linesPart(h2, String(config.heading ?? "")));
    if (filled(config.lede)) {
      const p = ctx.mark(make("p", "lede"), "lede");
      head.append(p);
      headParts.push(linesPart(p, String(config.lede)));
    }
    if (filled(config.byline)) {
      const p = ctx.text("p", "byline", "byline");
      const w = win(p, "byw");
      head.append(w);
      headParts.push(wholePart(w, p));
    }
    if (narrow && tocMode !== "off" && titledEntries.length >= 3) {
      const nav = make("nav", "toc");
      if (filled(config.tocLabel)) nav.setAttribute("aria-label", String(config.tocLabel));
      if (filled(config.tocLabel)) {
        nav.append(ctx.text("p", "tl", "tocLabel"));
        tocLabelShown = true;
      }
      const ol = make("ol", "");
      tocLinks(ol, titledEntries, "");
      nav.append(ol);
      const w = win(nav, "tocw");
      head.append(w);
      headParts.push(wholePart(w, nav));
    }
    if (!tocLabelShown && filled(config.tocLabel)) park.append(ctx.text("span", "", "tocLabel"));
    const hr = make("div", "hr");
    hr.setAttribute("aria-hidden", "true");
    lay.append(hr);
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
    const headUnit = unit(head, headParts, {
      pend() {
        hr.classList.add("undrawn");
      },
      play(u, at) {
        drawX(u, hr, RULE_MS, at + RULE_AT);
      },
      done() {
        hr.classList.remove("undrawn");
      }
    });
    const flow = make("div", "flow");
    flow.dataset.actBlock = "body";
    lay.append(flow);
    const secEls = [];
    let fig = null, picBox = null;
    const buildBody = (body, raw, k, first) => {
      let leadDone = !first;
      raw.split(/(\n[ \t]*\n\s*)/).forEach((chunk, n) => {
        if (n % 2) {
          body.append(document.createTextNode(chunk));
          return;
        }
        if (!chunk) return;
        if (!chunk.trim()) {
          body.append(document.createTextNode(chunk));
          return;
        }
        const rows = chunk.split("\n");
        const groups = [];
        for (const row of rows) {
          const item = /^- /.test(row);
          const last = groups[groups.length - 1];
          if (last && last.item === item) last.rows.push(row);
          else groups.push({ item, rows: [row] });
        }
        groups.forEach((g, gi) => {
          if (gi) body.append(document.createTextNode("\n"));
          if (g.item) {
            const ul = make("ul", "");
            g.rows.forEach((row, ri) => {
              if (ri) ul.append(document.createTextNode("\n"));
              const li = make("li", "");
              const mk = make("span", "mk", "- ");
              mk.setAttribute("aria-hidden", "true");
              li.append(mk);
              ul.append(li);
              unit(li, [linesPart(li, row.slice(2))]);
            });
            body.append(ul);
            return;
          }
          let text = g.rows.join("\n");
          const p = make("p", "");
          body.append(p);
          let lead = null;
          if (!leadDone) {
            leadDone = true;
            const letter = Array.from(text.replace(/^\s+/, ""))[0] || "";
            const at = text.indexOf(letter);
            if (dropCap && /\p{L}/u.test(letter)) {
              if (at > 0) p.append(document.createTextNode(text.slice(0, at)));
              const box = make("span", "dc"), w = make("span", "dcw"), dci = make("span", "dci", letter), dcl = make("span", "dcl");
              dcl.setAttribute("aria-hidden", "true");
              w.append(dci);
              box.append(w, dcl);
              lead = { box, letter: dci, line: dcl };
              text = text.slice(at + letter.length);
            }
          }
          unit(p, [linesPart(p, text, lead)]);
        });
      });
    };
    const buildFigure = () => {
      const entry = config.image;
      const hasMedia = typeof entry?.src === "string" && entry.src.trim().length > 0 || typeof Blob === "function" && entry?.file instanceof Blob;
      fig = make("figure", hasMedia ? "fig" : "fig empty");
      picBox = ctx.slot("image", { className: "pic" });
      const img = picBox.querySelector("img,video");
      let ratio = typeof ctx.ratio === "function" ? ctx.ratio("image") : null;
      if (ratio) {
        ratio = clamp(ratio, 0.5, 3.2);
        picBox.style.aspectRatio = String(ratio);
      }
      picBox.style.maxInlineSize = `calc(82vh * ${(ratio || RATIOS[ratioKey]).toFixed(4)})`;
      if (img && img.localName === "img") {
        if (!hasMedia) {
          img.src = BLANK;
          img.alt = "";
        } else if (!(typeof entry?.alt === "string" && entry.alt)) img.alt = filled(config.caption) ? String(config.caption) : "";
      }
      fig.append(picBox);
      if (!hasMedia) {
        fig.setAttribute("aria-hidden", "true");
        if (filled(config.caption)) park.append(ctx.text("span", "", "caption"));
      } else if (filled(config.caption)) {
        const cap = make("figcaption", "cap");
        const cl = make("span", "cl");
        cl.setAttribute("aria-hidden", "true");
        const ct = ctx.mark(make("span", "ct"), "caption");
        cap.append(cl, ct);
        fig.append(cap);
        unit(ct, [linesPart(ct, String(config.caption))], {
          pend() {
            cl.classList.add("undrawn");
          },
          play(u, at) {
            drawX(u, cl, CAPL_MS, at);
          },
          done() {
            cl.classList.remove("undrawn");
          }
        });
      }
      if (hasMedia) {
        const pic = picBox, media = img;
        unit(fig, [], {
          pend() {
            pic.classList.add("undrawn");
          },
          play(u, at) {
            pic.classList.remove("undrawn");
            if (lite) return;
            anim(u, pic, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], FIG_MS, at, LINE_EASE);
            if (media) anim(u, media, [{ transform: "scale(1.06)" }, { transform: "none" }], FIG_MS, at, EASE);
          },
          done() {
            pic.classList.remove("undrawn");
          }
        });
        if (img && img.localName === "img" && !img.complete) scope.listen(img, "load", () => {
          if (scope.alive) {
            measure();
            update(false);
          }
        });
      }
      flow.append(fig);
    };
    secs.forEach(({ s, k }, i) => {
      const sec = make("section", "sec");
      sec.id = secId(i);
      flow.append(sec);
      const entry = { k, i, sec, titled: filled(s.title), y: 0 };
      secEls.push(entry);
      if (entry.titled) {
        const kick = make("span", "kick");
        kick.setAttribute("aria-hidden", "true");
        sec.append(kick);
        const h3 = ctx.mark(make("h3", "st"), `sections.${k}.title`);
        sec.append(h3);
        unit(h3, [linesPart(h3, String(s.title))]);
        titleHeads.push(entry);
      }
      if (filled(s.body)) {
        const body = ctx.mark(make("div", "body"), `sections.${k}.body`);
        sec.append(body);
        buildBody(body, String(s.body), k, i === 0);
      }
      if (filled(s.quote)) {
        const bq = make("blockquote", "q");
        const qb = make("span", "qb"), qm = make("span", "qm", "“");
        qb.setAttribute("aria-hidden", "true");
        qm.setAttribute("aria-hidden", "true");
        const qt = ctx.mark(make("p", "qt"), `sections.${k}.quote`);
        bq.append(qb, qm, qt);
        sec.append(bq);
        const parts = [linesPart(qt, String(s.quote))];
        if (filled(s.quoteBy)) {
          const cite = make("cite", "qc");
          const dash = make("span", "", "— ");
          dash.setAttribute("aria-hidden", "true");
          cite.append(dash, ctx.text("span", "", `sections.${k}.quoteBy`));
          const w = win(cite, "qcw");
          bq.append(w);
          parts.push(wholePart(w, cite));
        }
        unit(bq, parts, {
          pend() {
            qb.classList.add("undrawn");
            qm.classList.add("undrawn");
          },
          play(u, at) {
            qb.classList.remove("undrawn");
            qm.classList.remove("undrawn");
            anim(u, qb, [{ transform: "scaleY(0)" }, { transform: "none" }], BAR_MS, at, LINE_EASE);
            anim(u, qm, [{ transform: "scale(.6)" }, { transform: "none" }], QM_MS, at + 60, EASE);
          },
          done() {
            qb.classList.remove("undrawn");
            qm.classList.remove("undrawn");
          }
        });
      }
      if (i + 1 === Math.min(imageAt, secs.length)) buildFigure();
    });
    if (!fig) buildFigure();
    let endEl = null;
    if (filled(config.signoff) || filled(config.cta?.text)) {
      endEl = make("div", "end");
      endEl.dataset.actBlock = "leave";
      lay.append(endEl);
      const parts = [];
      if (filled(config.signoff)) {
        const p = ctx.text("p", "so", "signoff");
        const w = win(p, "sow");
        endEl.append(w);
        parts.push(wholePart(w, p));
      }
      if (filled(config.cta?.text)) {
        const href = ctx.href("cta.link");
        const a = make(href ? "a" : "span", "cta");
        if (href) a.setAttribute("href", href);
        a.append(ctx.text("span", "", "cta.text"));
        a.insertAdjacentHTML("beforeend", ARROW);
        const w = win(a, "ctw");
        endEl.append(w);
        parts.push(wholePart(w, a));
      }
      unit(endEl, parts);
    } else (secEls[secEls.length - 1]?.sec || flow.lastElementChild || hr).dataset.actBlock = "leave";
    const range = document.createRange();
    function splitPart(p, off) {
      if (p.kind !== "lines" || p.lines) return;
      const s = p.text, node = p.node;
      if (!s.trim() || !node.parentNode) {
        p.lines = [];
        return;
      }
      const fs = parseFloat(getComputedStyle(p.el).fontSize) || 16;
      const parts = [];
      let start = 0, topAt = null;
      for (let i = 0; i < s.length; i++) {
        const code = s.charCodeAt(i);
        if (code === 32 || code === 10 || code === 9 || code === 160 || code >= 56320 && code <= 57343) continue;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getClientRects()[0];
        if (!rect || !rect.height) continue;
        if (topAt === null) topAt = rect.top;
        else if (rect.top > topAt + fs * 0.6) {
          parts.push(s.slice(start, i));
          start = i;
          topAt = rect.top;
        }
      }
      parts.push(s.slice(start));
      const frag = document.createDocumentFragment();
      p.lines = [];
      for (const part of parts) {
        const ln = make("span", "ln"), lt = make("span", off ? "lt off" : "lt", part);
        ln.append(lt);
        frag.append(ln);
        p.lines.push(lt);
      }
      node.replaceWith(frag);
    }
    function unsplitPart(p) {
      if (p.kind !== "lines" || !p.lines) return;
      const node = document.createTextNode(p.text);
      const first = p.lines[0]?.parentNode;
      if (first) {
        first.before(node);
        for (const lt of p.lines) lt.parentNode?.remove();
        p.node = node;
      }
      p.lines = null;
    }
    function prep(u) {
      if (u.state !== "idle" || still) return;
      u.state = "pend";
      if (lite) {
        u.el.classList.add("hid");
        return;
      }
      u.el.classList.add("wait");
      for (const p of u.parts) {
        if (p.kind === "lines") {
          splitPart(p, true);
          if (p.lead) {
            p.lead.letter.classList.add("off");
            p.lead.line.classList.add("undrawn");
          }
        } else p.inner.classList.add("off");
      }
      u.deco?.pend();
    }
    function play(u, base) {
      if (u.state === "idle") prep(u);
      if (u.state !== "pend") return 0;
      u.state = "run";
      u.el.classList.remove("wait");
      if (lite) {
        u.el.classList.remove("hid");
        u.deco?.done();
        anim(u, u.el, [{ opacity: 0, transform: `translateY(${LITE_PX}px)` }, { opacity: 1, transform: "none" }], LITE_MS, base);
        return 1;
      }
      if (u === headUnit) {
        const n = u.parts.reduce((sum, p) => sum + (p.kind === "lines" ? Math.min(p.lines?.length || 0, RISE_CAP) : 1), 0);
        u.step = n > 1 ? clamp((HEAD_BUDGET - RISE_MS - base) / (n - 1), 16, HEAD_STEP) : HEAD_STEP;
      }
      let at = base, count = 0;
      for (const p of u.parts) {
        if (p.kind === "lines") {
          if (p.lead) {
            p.lead.letter.classList.remove("off");
            anim(u, p.lead.letter, [{ transform: OFF }, { transform: "none" }], DC_MS, at);
            drawX(u, p.lead.line, DCL_MS, at + DCL_AT);
            at += DC_LEAD;
          }
          (p.lines || []).forEach((lt, i) => {
            lt.classList.remove("off");
            anim(u, lt, [{ transform: OFF }, { transform: "none" }], RISE_MS, at + Math.min(i, RISE_CAP - 1) * u.step);
          });
          const n = Math.min(p.lines?.length || 0, RISE_CAP);
          at += n * u.step;
          count += n;
        } else {
          p.inner.classList.remove("off");
          anim(u, p.inner, [{ transform: OFF }, { transform: "none" }], RISE_MS, at);
          at += u.step;
          count += 1;
        }
      }
      u.deco?.play(u, base);
      if (!u.anims.size) done(u);
      return count;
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
      u.el.classList.remove("hid", "wait");
      for (const p of u.parts) {
        if (p.kind === "lines") {
          unsplitPart(p);
          if (p.lead) {
            p.lead.letter.classList.remove("off");
            p.lead.line.classList.remove("undrawn");
          }
        } else {
          p.inner.classList.remove("off");
          if (!p.keep) p.el.classList.add("free");
        }
      }
      u.deco?.done();
    }
    let cur = -1, flowEnd = 0, shown = 0, goal = 0, lastT = 0;
    const rhAnims = /* @__PURE__ */ new Set();
    const paintP = () => {
      if (rpf) rpf.style.transform = `scaleX(${shown.toFixed(4)})`;
    };
    function setProgress(p, instant) {
      goal = p;
      if (instant || still) {
        shown = p;
        chasing = false;
        paintP();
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
      paintP();
    }
    const placeAt = (list, index) => list.forEach((el, n) => {
      el.style.transform = n === index ? "none" : n < index ? "translateY(-100%)" : "translateY(100%)";
    });
    function placeRh() {
      if (!rh) return;
      placeAt(nums, cur + 1);
      placeAt(titles, cur);
      rp.style.transform = cur >= 0 ? "none" : "scaleX(0)";
    }
    function swap(j, instant) {
      const from = cur;
      cur = j;
      if (!rh) return;
      for (const a of [...rhAnims]) a.cancel();
      rhAnims.clear();
      placeRh();
      if (instant || still) return;
      const dir = j > from ? 1 : -1;
      const out = dir > 0 ? "translateY(-100%)" : "translateY(100%)", inn = dir > 0 ? "translateY(100%)" : "translateY(-100%)";
      const go = (el, a, b, delay) => {
        if (!el) return;
        const x = el.animate([{ transform: a }, { transform: b }], { duration: RH_MS, delay, easing: EASE, fill: "backwards" });
        rhAnims.add(x);
        running.add(x);
        x.onfinish = x.oncancel = () => {
          rhAnims.delete(x);
          running.delete(x);
        };
        startLoop();
      };
      go(nums[from + 1], "none", out, 0);
      go(nums[j + 1], inn, "none", 0);
      go(titles[from], "none", out, RH_LAG);
      go(titles[j], inn, "none", RH_LAG);
      if (from < 0 && j >= 0) go(rp, "scaleX(0)", "none", RH_LAG);
      if (from >= 0 && j < 0) go(rp, "none", "scaleX(0)", 0);
      if (j >= 0) {
        shown = from >= 0 && dir < 0 ? 1 : 0;
        paintP();
      }
    }
    function read(top, vh, instant) {
      const ry = READ * vh - top;
      let j = -1;
      for (let n = 0; n < titleHeads.length; n++) if (titleHeads[n].y <= ry) j = n;
      titleHeads.forEach((entry, n) => entry.sec.classList.toggle("on", n === j));
      if (rhMode === "list") listItems.forEach((li, n) => li?.classList.toggle("on", n === j));
      if (rhMode !== "runninghead") return;
      if (j !== cur) swap(j, instant);
      if (j >= 0) {
        const start = titleHeads[j].y, end = titleHeads[j + 1]?.y ?? flowEnd;
        setProgress(clamp((ry - start) / Math.max(1, end - start), 0, 1), instant);
      }
    }
    function measure() {
      const c = chapter.getBoundingClientRect().top;
      for (const u of units) {
        const r = u.el.getBoundingClientRect();
        u.y = r.top - c;
        u.h = r.height;
      }
      for (const entry of secEls) entry.y = entry.sec.getBoundingClientRect().top - c;
      flowEnd = flow.getBoundingClientRect().bottom - c;
    }
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function scan(top, vh, instant) {
      const atEnd = window.scrollY >= maxScroll() - 2;
      let lines = 0;
      for (const u of units) {
        if (u.state === "done") continue;
        const t = top + u.y;
        if (instant) {
          if (t < vh) done(u);
          else if (t < PREP * vh) prep(u);
          continue;
        }
        if (t + u.h <= 0) {
          done(u);
          continue;
        }
        if (t < TRIGGER * vh || atEnd && t < vh) {
          if (u.state !== "run") lines += play(u, Math.min(lines * RISE_STEP, BATCH_CAP));
        } else if (t < PREP * vh) prep(u);
      }
    }
    function finishAll() {
      for (const u of units) if (u.state === "run") done(u);
      for (const a of [...rhAnims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      rhAnims.clear();
      if (chasing) {
        shown = goal;
        chasing = false;
        paintP();
      }
    }
    function update(instant) {
      const vh = window.innerHeight, top = chapter.getBoundingClientRect().top;
      if (!still) scan(top, vh, instant);
      read(top, vh, instant);
      if (instant) finishAll();
    }
    let dropOpen = false, picked = false;
    const openDrop = () => {
      if (fig?.classList.contains("empty") && !dropOpen) {
        fig.classList.add("drop");
        dropOpen = true;
        measure();
      }
    };
    const closeDrop = () => {
      if (dropOpen) {
        fig.classList.remove("drop");
        dropOpen = false;
        measure();
      }
    };
    if (picBox && typeof MutationObserver === "function") {
      const mo = new MutationObserver(() => {
        const now = picBox.classList.contains("is-picked");
        if (picked && !now) closeDrop();
        picked = now;
      });
      mo.observe(picBox, { attributes: true, attributeFilter: ["class"] });
      scope.observe(mo);
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      update(jump);
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        prevY = eventY = y;
        lastEventAt = now;
        update(true);
      } else if (busy() && now - lastFrame > STALL) finishAll();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    let lastW = -1;
    function relayout(force = false) {
      const y = window.scrollY;
      const w = chapter.clientWidth;
      if (force || w !== lastW) {
        lastW = w;
        for (const u of units) {
          if (u.state === "run") done(u);
          else if (u.state === "pend" && !lite) {
            for (const p of u.parts) if (p.kind === "lines") {
              unsplitPart(p);
              splitPart(p, true);
            }
          }
        }
      }
      measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      update(false);
    }
    const modeChanged = () => modeOf(widthNow(), titledCount, tocMode) !== mode;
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
      if (scope.alive) relayout(true);
    });
    lastW = chapter.clientWidth;
    measure();
    placeRh();
    {
      const vh = window.innerHeight, top = chapter.getBoundingClientRect().top;
      if (!still) scan(top, vh, false);
      read(top, vh, true);
    }
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    function settle() {
      closeDrop();
      for (const u of units) if (u.state !== "done") done(u);
      finishAll();
    }
    function goSection(i) {
      const entry = secEls[i];
      if (!entry) return;
      const y = clamp(docTop(entry.sec) - 0.25 * window.innerHeight, 0, maxScroll());
      window.scrollTo({ top: y, behavior: still ? "instant" : "smooth" });
    }
    function posFor(key) {
      const vh = window.innerHeight, bottom = docTop(chapter) + chapter.offsetHeight;
      let y;
      if (key === "head") y = docTop(head) - 0.25 * vh;
      else if (key === "body") y = docTop(secEls[0]?.sec || flow) - 0.3 * vh;
      else if (key === "reading") {
        const s = (titleHeads[1] || secEls[1] || secEls[0])?.sec || flow;
        y = docTop(s) + 0.62 * s.offsetHeight - READ * vh;
      } else y = docTop(endEl || secEls[secEls.length - 1]?.sec || flow) - 0.45 * vh;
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
      const m = /^sections\.(\d+)/.exec(key);
      if (/^(image|caption)/.test(key) && fig) {
        settle();
        openDrop();
        y = docTop(fig) + fig.offsetHeight / 2 - window.innerHeight / 2;
      } else if (m) {
        settle();
        const entry = secEls.find((x) => x.k === Number(m[1])) || secEls[0];
        y = docTop(entry?.sec || flow) - 0.3 * window.innerHeight;
      } else if (/^(signoff|cta)/.test(key)) y = locate("leave");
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

  // components/running-head-story-column/src/index.js
  var defaults = {
    "eyebrow": "Our story",
    "heading": "Bread, slowly, on Linden Row",
    "lede": "Second Rise began as one oven in a rented garage and a list of neighbours who wanted a better loaf. Ten years on, we still bake everything here, every morning, by hand.",
    "byline": "Ada & Tomas Reyes, founders · Since 2014",
    "tocLabel": "In this story",
    "sections": [
      {
        "title": "How it started",
        "body": "In the spring of 2014 we were two cooks with day jobs and a sourdough starter we had kept alive for six years. We baked forty loaves on Saturday mornings and sold them from a folding table at the end of the driveway. By June the line reached the corner.\n\nWe took the lease on Linden Row that autumn. The building had been a print shop, and the old floor still carries a faint map of where the presses stood.",
        "quote": "",
        "quoteBy": ""
      },
      {
        "title": "What we bake",
        "body": "Our menu is short on purpose. Every bread starts the afternoon before, and every pastry is laminated with butter from a dairy two hours east.\n\n- Country loaves, rye and a seeded spelt, every day\n- Morning buns, croissants and one seasonal tart\n- A three-course supper, Thursday to Saturday",
        "quote": "If a loaf isn't good enough to eat plain, it doesn't leave the kitchen.",
        "quoteBy": "Tomas, head baker"
      },
      {
        "title": "The people",
        "body": "Eleven of us work here now. Most started behind the counter and learned the ovens on the early shift. We close on Mondays so everyone has the same day off, and we pay for the classes our bakers want to take.",
        "quote": "",
        "quoteBy": ""
      },
      {
        "title": "Where we're going",
        "body": "We are not opening a second bakery. Instead we are teaching: a small weekend class for home bakers, and a weekly delivery of every unsold loaf to the food pantry on Fourth Street.",
        "quote": "",
        "quoteBy": ""
      }
    ],
    "image": {
      "type": "image",
      "src": "",
      "alt": "",
      "fitMode": "source",
      "focalX": 50,
      "focalY": 50
    },
    "caption": "The front room on Linden Row, an hour before opening.",
    "signoff": "— Ada & Tomas",
    "cta": {
      "text": "Visit the bakery",
      "link": "#"
    },
    "style": {
      "paper": "#15212b",
      "ink": "#ece8de",
      "muted": "#a7afb5",
      "line": "#2d3c48",
      "line2": "#475764",
      "accent": "#cfe35a",
      "surface": "#1c2b37",
      "base": "#faf8f4",
      "text": "#1a1c21",
      "subtle": "#5d616b",
      "rule": "#dcd8d0",
      "highlight": "#2c6e8a"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 4,
      "toc": "runninghead",
      "dropCap": true,
      "imageAt": 1,
      "imageWidth": "wide",
      "imageRatio": "3:2"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-running-head-story-column",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 80, "required": true }, { "path": "lede", "maxLength": 280 }, { "path": "byline", "maxLength": 60 }, { "path": "tocLabel", "maxLength": 24 }, { "path": "sections.0.title", "maxLength": 60 }, { "path": "sections.0.body", "maxLength": 2400, "required": true }, { "path": "sections.0.quote", "maxLength": 220 }, { "path": "sections.0.quoteBy", "maxLength": 48 }, { "path": "sections.1.title", "maxLength": 60 }, { "path": "sections.1.body", "maxLength": 2400, "required": true }, { "path": "sections.1.quote", "maxLength": 220 }, { "path": "sections.1.quoteBy", "maxLength": 48 }, { "path": "sections.2.title", "maxLength": 60 }, { "path": "sections.2.body", "maxLength": 2400, "required": true }, { "path": "sections.2.quote", "maxLength": 220 }, { "path": "sections.2.quoteBy", "maxLength": 48 }, { "path": "sections.3.title", "maxLength": 60 }, { "path": "sections.3.body", "maxLength": 2400, "required": true }, { "path": "sections.3.quote", "maxLength": 220 }, { "path": "sections.3.quoteBy", "maxLength": 48 }, { "path": "caption", "maxLength": 160 }, { "path": "signoff", "maxLength": 60 }, { "path": "cta.text", "maxLength": 26 }],
    links: [{ "path": "cta.link", "maxLength": 600 }],
    slots: [{ "path": "image", "width": 1800, "height": 1200, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 24 }, { "path": "motion.imageAt", "type": "range", "min": 1, "max": 8 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
