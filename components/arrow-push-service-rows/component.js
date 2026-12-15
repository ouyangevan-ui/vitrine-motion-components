/*! arrow-push-service-rows · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var ArrowPushServiceRows = (() => {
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

  // components/arrow-push-service-rows/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/arrow-push-service-rows/src/runtime/scope.js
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

  // components/arrow-push-service-rows/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/arrow-push-service-rows/src/runtime/media.js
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

  // components/arrow-push-service-rows/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/arrow-push-service-rows/src/runtime/form.js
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

  // components/arrow-push-service-rows/src/runtime/element.js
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

  // components/arrow-push-service-rows/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
  var outBack = (amount = 1.4) => (t) => {
    const u = t - 1;
    return 1 + u * u * ((amount + 1) * u + amount);
  };

  // components/arrow-push-service-rows/src/effect.js
  var MAX_ITEMS = 8;
  var SPANS = [["head", 0, 0.7], ["list", 0.7, 1.85], ["foot", 1.85, 2.23]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { list: ["list", 0.3], "row-hover": ["list", 0.3], assembling: ["list", 0.2] };
  var IN = 1;
  var DONE = 0.7;
  var RULE_DONE = 0.76;
  var OUT = 0.2;
  var FOOT_DONE = 0.85;
  var TEXT_PX = 16;
  var POLL = 150;
  var snapBack = outBack(1.25);
  var seg = (t, a, b) => clamp((t - a) / (b - a));
  var SPREAD = 0.6;
  var DEF = {
    paper: "#f3ede2",
    ink: "#1e3a33",
    muted: "#53645d",
    line: "#d4ccbb",
    line2: "#9aa49b",
    accent: "#b4512b",
    tint: "#ebe2d0",
    glyphA: "#b4512b",
    glyphB: "#e2a43a",
    glyphC: "#6c9a82",
    base: "#faf8f4",
    text: "#1a1c21",
    subtle: "#5d616b",
    rule: "#dcd8d0",
    highlight: "#2f6b5a",
    surface: "#ffffff"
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
  var lift2 = (colour, a, b, min) => lift(lift(colour, a, min), b, min);
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  var far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) >= 48;
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const isDefault = (key) => hexOf(get(key)) === DEF[key];
    let pg, tx, mu, ln, l2, ac, tn, g;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(best(pg, [get("text"), get("ink")]), pg, 7);
      ac = lift(get("highlight"), pg, 3);
      const sf = get("surface");
      tn = mixRgb(ac, within(sf, pg, 1, 1.25) ? sf : pg, 0.08);
      if (contrast(tn, pg) < 1.04) tn = mixRgb(ac, pg, 0.13);
      const sub = get("subtle");
      mu = contrast(sub, pg) >= 4.5 && contrast(sub, tn) >= 4.5 && sameSide(sub, pg, tx) && contrast(sub, pg) < contrast(tx, pg) ? sub : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.15);
      l2 = mixRgb(tx, pg, 0.38);
      g = [isDefault("glyphA") ? ac : get("glyphA"), isDefault("glyphB") ? mixRgb(ac, pg, 0.45) : get("glyphB"), isDefault("glyphC") ? mixRgb(tx, pg, 0.7) : get("glyphC")];
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("base"), get("text")]), pg, 7);
      ac = lift(get("accent"), pg, 3);
      const tint = get("tint");
      tn = within(tint, pg, 1.02, 1.6) && sameSide(tint, pg, tx) ? tint : mixRgb(ac, pg, 0.1);
      if (contrast(tn, pg) < 1.03) tn = mixRgb(tx, pg, 0.07);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && contrast(muted, tn) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line"), line2 = get("line2");
      ln = within(line, pg, 1.1, 2.2) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.15);
      l2 = within(line2, pg, 1.6, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.38);
      g = [get("glyphA"), get("glyphB"), get("glyphC")];
    }
    tx = lift2(tx, pg, tn, 7);
    mu = lift2(mu, pg, tn, 4.5);
    ac = lift2(ac, pg, tn, 3);
    const ea = lift2(ac, pg, tn, 4.5);
    const af = lift(best(ac, [pg, tx]), ac, 3);
    if (contrast(l2, pg) < 1.6) l2 = lift(l2, pg, 1.6);
    g[0] = lift(g[0], pg, 3);
    if (!far(g[1], g[0])) g[1] = mixRgb(g[0], pg, 0.45);
    if (!far(g[2], g[0]) || !far(g[2], g[1])) g[2] = mixRgb(tx, pg, 0.7);
    g[1] = lift(g[1], pg, 1.4);
    g[2] = lift(g[2], pg, 1.4);
    const bb = tx;
    const bf = lift(best(bb, [pg, tn]), bb, 4.5);
    let bh = mixRgb(ac, bb, 0.18);
    if (contrast(bf, bh) < 4.5) bh = bb;
    return {
      pg: hexOf(pg),
      tx: hexOf(tx),
      mu: hexOf(mu),
      ln: hexOf(ln),
      l2: hexOf(l2),
      ac: hexOf(ac),
      ea: hexOf(ea),
      af: hexOf(af),
      tn: hexOf(tn),
      ga: hexOf(g[0]),
      gb: hexOf(g[1]),
      gc: hexOf(g[2]),
      bb: hexOf(bb),
      bf: hexOf(bf),
      bh: hexOf(bh)
    };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.wrap{max-inline-size:1200px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--accent);border-right-color:var(--tint);border-bottom-color:var(--glyph-a)}
.head{display:flex;align-items:flex-end;justify-content:space-between;gap:20px 48px;
  border:0 solid var(--glyph-b);border-left-color:var(--glyph-c);border-right-color:var(--base);border-bottom-color:var(--text)}
.lower{border:0 solid var(--subtle);border-left-color:var(--rule);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.hl{flex:0 1 52%;min-inline-size:0}
.hr{flex:0 1 min(400px,34%);min-inline-size:0}
.eyebrow{margin:0 0 12px;font:500 12px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-ea);overflow-wrap:anywhere}
.heading{margin:0;font:400 clamp(34px,3.6cqi,54px)/1.06 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:0;font:400 16px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.list{position:relative;margin-top:calc(56px * var(--k-d))}
.top{position:relative;display:block;block-size:1px;background:var(--k-ln);transform-origin:0 50%}
.rows{list-style:none;margin:0;padding:0}
.row{position:relative;isolation:isolate;padding:calc(var(--k-pad) * var(--k-d)) 0}
.band{position:absolute;inset:0 -16px;z-index:-1;border-radius:var(--k-br);background-color:transparent;transition:background-color .16s ease-out;pointer-events:none}
.row.on .band{background-color:var(--k-tn)}
.rl{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ln);transform-origin:0 50%;pointer-events:none}
.top::after,.rl::after{content:"";position:absolute;inset:-1px 0 0;opacity:0;pointer-events:none;
  background:linear-gradient(90deg,transparent calc(100% - 88px),var(--k-ac))}
.no{font:500 12px/1.2 ${MONO};letter-spacing:.06em;color:var(--k-mu);font-variant-numeric:tabular-nums}
.no .d{display:inline-block}
.row.on .no{color:var(--k-ea)}
.ic{inline-size:48px;block-size:48px;display:block}
.ic svg{display:block;inline-size:100%;block-size:100%;overflow:visible}
.pc{transform-box:fill-box;transform-origin:center}
.sp{transform-box:fill-box;transform-origin:center;transition:transform .3s cubic-bezier(.3,1.55,.5,1)}
.sp.vb{transform-box:view-box;transform-origin:24px 24px}
.row.on .sp{transform:rotate(90deg)}
.ga{fill:var(--k-ga)}
.gb{fill:var(--k-gb)}
.gc{fill:var(--k-gc)}
.ring{fill:none;stroke:var(--k-ga);stroke-width:6}
.nm{margin:0;min-inline-size:0;font:400 clamp(22px,2cqi,30px)/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;
  transition:transform .26s cubic-bezier(.2,.7,.2,1)}
.row.on .nm{transform:translateX(8px)}
.ds{margin:0;min-inline-size:0;max-inline-size:56ch;font:400 15.5px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.pt{min-inline-size:0;display:flex;flex-direction:column;align-items:flex-end;gap:2px;text-align:right}
.pr{font:600 15px/1.3 ${BODY};font-variant-numeric:tabular-nums;color:var(--k-tx);overflow-wrap:anywhere}
.tm{font:400 13.5px/1.3 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.bt{min-inline-size:0;display:flex;justify-content:flex-end}
.btn{position:relative;display:inline-flex;align-items:center;gap:12px;min-block-size:44px;max-inline-size:100%;box-sizing:border-box;
  padding:5px 6px 5px 18px;border:1.5px solid var(--k-l2);border-radius:var(--k-r);background:transparent;color:var(--k-tx);
  font:500 14.5px/1.25 ${BODY};text-decoration:none;overflow-wrap:anywhere;-webkit-tap-highlight-color:transparent;
  transition:border-color .16s ease-out,transform .09s ease-out}
.row.on .btn{border-color:var(--k-tx)}
.btn:active{transform:scale(.97)}
.btn:focus-visible,.fb:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.bl{min-inline-size:0}
.ball{position:relative;flex:none;inline-size:32px;block-size:32px;border-radius:50%;background:var(--k-ac);color:var(--k-af);overflow:hidden}
.ar{position:absolute;inset:0;display:grid;place-items:center}
.ar svg{inline-size:14px;block-size:14px}
.ar2{transform:translateX(-130%)}
.row.on .ar1{transform:translateX(130%);transition:transform .22s cubic-bezier(.5,0,.25,1)}
.row.on .ar2{transform:none;transition:transform .22s cubic-bezier(.2,.7,.2,1) .06s}
.wide .rows{display:grid;column-gap:24px}
.wide .row{grid-column:1/-1;display:grid;grid-template-columns:subgrid;align-items:center}
.wide .no,.wide .nm,.wide .ds{align-self:first baseline}
.mid .row,.narrow .row{display:grid;grid-template-columns:var(--k-cols);grid-template-areas:var(--k-areas);column-gap:16px;align-items:center}
.mid .no,.narrow .no{grid-area:no}
.mid .icw,.narrow .icw{grid-area:ic}
.mid .nm,.narrow .nm{grid-area:nm}
.mid .ds,.narrow .ds{grid-area:ds;margin-top:8px;max-inline-size:none}
.mid .pt,.narrow .pt{grid-area:pt;margin-top:8px;flex-direction:row;flex-wrap:wrap;align-items:baseline;justify-content:flex-start;gap:0;text-align:left}
.mid .bt,.narrow .bt{grid-area:bt}
.mid .pr,.narrow .pr{font-size:14px}
.mid .tm,.narrow .tm{font-size:13.5px}
.mid .pr+.tm::before,.narrow .pr+.tm::before{content:"\\00b7";margin:0 .5em;color:var(--k-mu)}
.mid .ds:empty,.mid .pt:empty,.narrow .ds:empty,.narrow .pt:empty{display:none}
.foot{display:flex;align-items:center;justify-content:space-between;gap:16px 32px;margin-top:calc(48px * var(--k-d))}
.fn{margin:0;max-inline-size:640px;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.fb{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:48px;max-inline-size:100%;padding:8px 24px;
  box-sizing:border-box;border-radius:var(--k-r);background:var(--k-bb);color:var(--k-bf);font:500 15px/1.25 ${BODY};text-align:center;
  text-decoration:none;overflow-wrap:anywhere;transition:background-color .18s,transform .09s ease-out}
a.fb:hover{background:var(--k-bh)}
a.fb:active{transform:scale(.97)}
.fb svg{flex:none;inline-size:14px;block-size:14px;transition:transform .18s}
a.fb:hover svg{transform:translateX(3px)}

.scrub .top,.scrub .rl{transform:scaleX(var(--r,1))}
.scrub .top::after,.scrub .rl::after{opacity:var(--tip,0)}
.rich .no{clip-path:inset(0 -4px)}
.rich .no .d{translate:0 calc(var(--n0,0) * 115%)}
.rich .no .d+.d{translate:0 calc(var(--n1,0) * 115%)}
.rich .pc.p1{translate:calc(var(--d1,0) * -28px) calc(var(--d1,0) * 8px);rotate:calc(var(--d1,0) * -40deg);opacity:var(--o1,1)}
.rich .pc.p2{translate:calc(var(--d2,0) * 28px) calc(var(--d2,0) * -8px);rotate:calc(var(--d2,0) * 40deg);opacity:var(--o2,1)}
.rich .pc.p3{rotate:calc(var(--d3,0) * -150deg);scale:calc(1 - var(--d3,0) * .35);opacity:var(--o3,1)}
.rich .cell{translate:0 calc(var(--t,0) * 1px)}
.rich .ball{scale:calc(.4 + var(--b,1) * .6);rotate:calc(var(--ang,0) * 1deg)}
.rich .fb svg{rotate:calc(var(--fa,0) * 1deg)}
.lite .row.on .nm,.lite .row.on .sp,.still .row.on .nm,.still .row.on .sp{transform:none}
.lite .row.on .ar1,.still .row.on .ar1{transform:none}
.lite .row.on .ar2,.still .row.on .ar2{transform:translateX(-130%)}
.lite .row.on .no{color:var(--k-mu)}
.lite .row.on .btn{border-color:var(--k-l2)}
.still *,.snap *{transition:none!important}
.narrow.chapter{padding-inline:20px}
.narrow .head{flex-direction:column;align-items:stretch;gap:0}
.narrow .heading{font-size:30px;line-height:1.08}
.narrow .hr{flex:none;margin-top:14px}
.narrow .intro{font-size:15px}
.narrow .list{margin-top:calc(40px * var(--k-d))}
.narrow .row{column-gap:12px}
.narrow .ic{inline-size:36px;block-size:36px}
.narrow .nm{margin-top:12px;font-size:22px}
.narrow .ds{font-size:14.5px}
.narrow .btn{min-block-size:40px;padding:3px 4px 3px 14px;gap:10px;font-size:14px}
.narrow .band{inset:0 -10px}
.narrow .foot{flex-direction:column;align-items:stretch;margin-top:calc(40px * var(--k-d))}
.narrow .fb{display:flex}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICONS = [
    '<g class="pc p1"><g class="sp"><path class="ga" d="M10 25A14 14 0 0 1 38 25Z"/></g></g><g class="pc p2"><rect class="gb" x="10" y="25" width="28" height="14"/></g>',
    '<g class="pc p1"><path class="ga" d="M23 8A14 14 0 0 0 23 36Z"/></g><g class="pc p2"><g class="sp"><path class="gc" d="M25 13A14 14 0 0 1 25 41Z"/></g></g>',
    '<g class="pc p1"><rect class="ga" x="7" y="10" width="26" height="8" rx="4"/></g><g class="pc p3"><g class="sp"><rect class="gb" x="15" y="20" width="26" height="8" rx="4"/></g></g><g class="pc p2"><rect class="gc" x="10" y="30" width="26" height="8" rx="4"/></g>',
    '<g class="pc p1"><circle class="ring" cx="24" cy="24" r="14"/></g><g class="pc p2"><g class="sp vb"><circle class="gb" cx="24" cy="17" r="3.6"/></g></g>',
    '<g class="pc p1"><rect class="ga" x="8" y="25" width="16" height="15"/></g><g class="pc p2"><g class="sp"><rect class="gc" x="24" y="10" width="16" height="30"/></g></g>',
    '<g class="pc p1"><path class="ga" d="M24 40V20A20 20 0 0 0 4 40Z"/></g><g class="pc p2"><g class="sp"><path class="gb" d="M24 8H44A20 20 0 0 1 24 28Z"/></g></g>',
    '<g class="sp vb"><g class="pc p1"><rect class="ga" x="9" y="9" width="13" height="13" rx="3"/><rect class="ga" x="9" y="26" width="13" height="13" rx="3"/></g><g class="pc p2"><rect class="gb" x="26" y="9" width="13" height="13" rx="3"/><rect class="ga" x="26" y="26" width="13" height="13" rx="3"/></g></g>',
    '<g class="pc p1"><g class="sp"><path class="ga" d="M20 8L31 24L20 40L9 24Z"/></g></g><g class="pc p2"><circle class="gc" cx="37" cy="12" r="5"/></g>'
  ];
  var filled = (value) => String(value ?? "").trim().length > 0;
  var uid = 0;
  var progressAt = (v, start, done) => start <= done ? 1 : clamp((start - v) / (start - done));
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 40, 0, 40);
    const icons = motion.icons !== false;
    const numbers = motion.numbers !== false;
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const listAll = (Array.isArray(config.items) ? config.items : []).slice(0, MAX_ITEMS).map((item) => item && typeof item === "object" ? item : {});
    const P = listAll.map((_, k) => k).filter((k) => filled(listAll[k].name));
    const list = P.map((k) => listAll[k]);
    const n = list.length;
    const priceCol = list.some((it) => filled(it.price) || filled(it.time));
    const id = `ap${++uid}`;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    chapter.classList.toggle("narrow", narrow);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("noprice", !priceCol);
    chapter.classList.toggle("scrub", !still);
    chapter.classList.toggle("rich", !still && !lite);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-pad", `${narrow ? 22 : n <= 4 ? 34 : n <= 6 ? 28 : 22}px`);
    if (filled(config.heading)) chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    wrap.append(head);
    const hl = make("div", "hl");
    head.append(hl);
    if (filled(config.eyebrow)) hl.append(ctx.text("p", "eyebrow", "eyebrow"));
    const heading = ctx.text("h2", "heading", "heading");
    heading.id = `${id}-h`;
    hl.append(heading);
    if (filled(config.intro)) {
      const hr = make("div", "hr");
      hr.append(ctx.text("p", "intro", "intro"));
      head.append(hr);
    }
    const lower = make("div", "lower");
    lower.dataset.actBlock = "foot";
    wrap.append(lower);
    const listEl = make("div", "list");
    listEl.dataset.actBlock = "list";
    lower.append(listEl);
    const top = make("span", "top");
    top.setAttribute("aria-hidden", "true");
    const ul = make("ul", "rows");
    if (filled(config.heading)) ul.setAttribute("aria-labelledby", `${id}-h`);
    listEl.append(top, ul);
    const syncOn = (row) => row.el.classList.toggle("on", row.hovered || row.focused || row.pinned);
    let pinY = null;
    function unpin() {
      if (pinY === null) return;
      pinY = null;
      for (const row of rows) {
        row.pinned = false;
        syncOn(row);
      }
    }
    function buildRow(it, k) {
      const at = `items.${P[k]}`;
      const el = make("li", "row");
      const band = make("span", "band");
      band.setAttribute("aria-hidden", "true");
      el.append(band);
      if (numbers) {
        const no = make("span", "no");
        no.setAttribute("aria-hidden", "true");
        for (const digit of String(k + 1).padStart(2, "0")) no.append(make("span", "d", digit));
        el.append(no);
      }
      if (icons) {
        const icw = make("span", "icw");
        icw.setAttribute("aria-hidden", "true");
        icw.innerHTML = `<span class="ic"><svg viewBox="0 0 48 48" focusable="false">${ICONS[k % ICONS.length]}</svg></span>`;
        el.append(icw);
      }
      const nm = filled(it.name) ? ctx.text("h3", "nm cell", `${at}.name`) : make("h3", "nm cell");
      el.append(nm);
      const ds = filled(it.desc) ? ctx.text("p", "ds cell", `${at}.desc`) : make("p", "ds cell");
      el.append(ds);
      if (priceCol) {
        const pt = make("div", "pt cell");
        if (filled(it.price)) pt.append(ctx.text("span", "pr", `${at}.price`));
        if (filled(it.time)) pt.append(ctx.text("span", "tm", `${at}.time`));
        el.append(pt);
      }
      const bt = make("div", "bt cell");
      if (filled(it.cta?.text)) {
        const href = ctx.href(`${at}.cta.link`);
        const a = make(href ? "a" : "span", "btn");
        if (href) {
          a.setAttribute("href", href);
          if (filled(it.name)) a.setAttribute("aria-label", `${String(it.cta.text).trim()}: ${String(it.name).trim()}`);
        }
        a.append(ctx.text("span", "bl", `${at}.cta.text`));
        const ball = make("span", "ball");
        ball.setAttribute("aria-hidden", "true");
        ball.innerHTML = `<span class="ar ar1">${ARROW}</span><span class="ar ar2">${ARROW}</span>`;
        a.append(ball);
        bt.append(a);
      }
      el.append(bt);
      const rl = make("span", "rl");
      rl.setAttribute("aria-hidden", "true");
      el.append(rl);
      const row = { el, k, rl, hovered: false, focused: false, pinned: false, off: 0, h: 0, anchor: 0, last: {} };
      scope.listen(el, "pointerenter", (e) => {
        if (e.pointerType === "touch") return;
        unpin();
        row.hovered = true;
        syncOn(row);
      });
      scope.listen(el, "pointerleave", (e) => {
        if (e.pointerType === "touch") return;
        row.hovered = false;
        syncOn(row);
      });
      scope.listen(el, "focusin", () => {
        row.focused = true;
        syncOn(row);
      });
      scope.listen(el, "focusout", () => {
        row.focused = false;
        syncOn(row);
      });
      return row;
    }
    const rows = list.map(buildRow);
    for (const row of rows) ul.append(row.el);
    const hasNote = filled(config.footnote), hasCta = filled(config.cta?.text);
    let footBtn = null;
    if (hasNote || hasCta) {
      const foot = make("div", "foot");
      foot.append(hasNote ? ctx.text("p", "fn", "footnote") : make("span"));
      if (hasCta) {
        const href = ctx.href("cta.link");
        const fb = make(href ? "a" : "span", "fb");
        if (href) fb.setAttribute("href", href);
        fb.append(ctx.text("span", "fbt", "cta.text"));
        fb.insertAdjacentHTML("beforeend", ARROW);
        foot.append(fb);
        footBtn = fb;
      }
      lower.append(foot);
    }
    const snap = () => {
      chapter.classList.add("snap");
      void chapter.offsetHeight;
      scope.later(() => chapter.classList.remove("snap"), 0);
    };
    let lastW = -1;
    function layout() {
      const W = chapter.clientWidth || window.innerWidth;
      lastW = W;
      const r = Math.round(radius * clamp(W / 1024, 0.6, 1) * 10) / 10;
      chapter.style.setProperty("--k-r", `${r}px`);
      chapter.style.setProperty("--k-br", `${Math.round(r * 3) / 10}px`);
      const cw = wrap.clientWidth || W;
      const mode = narrow ? "narrow" : cw >= 960 ? "wide" : "mid";
      chapter.classList.toggle("wide", mode === "wide");
      chapter.classList.toggle("mid", mode === "mid");
      const lead = [...numbers ? ["no"] : [], ...icons ? ["ic"] : []];
      if (mode === "wide") {
        const cols = [...numbers ? ["48px"] : [], ...icons ? ["72px"] : [], "minmax(220px,30%)", "minmax(0,1fr)", ...priceCol ? ["150px"] : [], "auto"];
        ul.style.gridTemplateColumns = cols.join(" ");
        ul.style.removeProperty("--k-cols");
        ul.style.removeProperty("--k-areas");
      } else {
        ul.style.gridTemplateColumns = "";
        const dots = lead.map(() => ".");
        let cols, areas;
        if (mode === "mid") {
          cols = [...numbers ? ["40px"] : [], ...icons ? ["56px"] : [], "minmax(0,1fr)", "auto"];
          areas = [[...lead, "nm", "bt"], [...dots, "ds", "ds"], [...dots, "pt", "pt"]];
        } else {
          cols = [...numbers ? ["auto"] : [], ...icons ? ["36px"] : [], "minmax(0,1fr)", "auto"];
          const all = (name) => [...lead.map(() => name), name, name];
          areas = [[...lead, ".", "bt"], all("nm"), all("ds"), all("pt")];
        }
        ul.style.setProperty("--k-cols", cols.join(" "));
        ul.style.setProperty("--k-areas", areas.map((line) => `"${line.join(" ")}"`).join(" "));
      }
      measure();
    }
    const geo = { top: 0, foot: null };
    function measure() {
      const c = chapter.getBoundingClientRect().top;
      geo.top = top.getBoundingClientRect().top - c;
      for (const row of rows) {
        const r = row.el.getBoundingClientRect();
        row.off = r.top - c;
        row.h = r.height;
        row.anchor = row.off + Math.min(r.height / 2, 60);
      }
      if (footBtn) {
        const r = footBtn.getBoundingClientRect();
        geo.foot = { mid: r.top - c + r.height / 2, bottom: r.bottom - c };
      }
    }
    const put = (target, store, key, value) => {
      const v = Math.round(value * 1e3) / 1e3;
      if (store[key] === v) return;
      store[key] = v;
      target.style.setProperty(`--${key}`, String(v));
    };
    const topLast = {}, footLast = {};
    let applied = null;
    function update() {
      if (still || !scope.alive) return;
      const vh = window.innerHeight || 1;
      const sy = window.scrollY;
      const c = chapter.getBoundingClientRect().top;
      const room = Math.max(0, document.documentElement.scrollHeight - vh - sy);
      applied = { sy, c, vh };
      const enter = (v, doneLine) => {
        const done = Math.max(doneLine * vh, v - room);
        return progressAt(v, done + (IN - doneLine) * vh, done);
      };
      const leave = (bottom) => {
        const line = Math.min(OUT * vh, bottom + sy - 1);
        return line > 1 ? clamp((line - bottom) / line) : 0;
      };
      const tipOf = (r) => clamp(r * 10) * clamp((1 - r) * 8);
      const tr = outCubic(enter(c + geo.top, RULE_DONE));
      put(top, topLast, "r", tr);
      put(top, topLast, "tip", tipOf(tr));
      for (const row of rows) {
        const L = row.last, el = row.el;
        const r = outCubic(enter(c + row.off + row.h, RULE_DONE));
        put(el, L, "r", r);
        put(el, L, "tip", tipOf(r));
        if (lite) continue;
        const a = enter(c + row.anchor, DONE);
        const x = leave(c + row.off + row.h);
        if (numbers) {
          put(el, L, "n0", 1 - outCubic(seg(a, 0.05, 0.6)) - outCubic(seg(x, 0.1, 0.8)));
          put(el, L, "n1", 1 - outCubic(seg(a, 0.2, 0.78)) - outCubic(seg(x, 0.25, 0.95)));
        }
        if (icons) {
          const spread = SPREAD * outCubic(x);
          [0.12, 0.24, 0.36].forEach((s, i) => {
            put(el, L, `d${i + 1}`, 1 - snapBack(seg(a, s, s + 0.56)) + spread);
            put(el, L, `o${i + 1}`, seg(a, s, s + 0.18));
          });
        }
        put(el, L, "t", TEXT_PX * (1 - outCubic(seg(a, 0, 0.75))));
        put(el, L, "b", outCubic(seg(a, 0.25, 0.85)));
        put(el, L, "ang", -90 * (1 - inOutCubic(seg(a, 0.3, 1))) + 90 * inOutCubic(x));
      }
      if (footBtn && geo.foot && !lite) {
        const a = enter(c + geo.foot.mid, FOOT_DONE), x = leave(c + geo.foot.bottom);
        put(footBtn, footLast, "fa", -90 * (1 - inOutCubic(a)) + 90 * inOutCubic(x));
      }
    }
    const checkPin = (y) => {
      if (pinY !== null && Math.abs(y - pinY) > 40) unpin();
    };
    scope.listen(window, "scroll", () => {
      update();
      checkPin(window.scrollY);
    }, { passive: true });
    if (!still) {
      const poll = () => {
        const c = chapter.getBoundingClientRect().top;
        if (!applied || applied.sy !== window.scrollY || Math.abs(applied.c - c) > 0.5 || applied.vh !== window.innerHeight) update();
        checkPin(window.scrollY);
        scope.later(poll, POLL);
      };
      scope.later(poll, POLL);
    }
    const relayout = () => {
      const y = window.scrollY;
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      update();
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
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth === lastW) {
          measure();
          update();
          return;
        }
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
      if (scope.alive) relayout();
    });
    layout();
    update();
    snap();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function clearHover() {
      pinY = null;
      for (const row of rows) {
        row.hovered = false;
        row.pinned = false;
        row.focused = row.el.matches(":focus-within");
        syncOn(row);
      }
    }
    function pin(row, y) {
      row.pinned = true;
      syncOn(row);
      snap();
      pinY = y;
    }
    function doneY() {
      const vh = window.innerHeight, last = rows[rows.length - 1];
      if (!last) return docTop(listEl) - 0.16 * vh;
      const ct = docTop(chapter);
      return Math.max(ct + last.anchor - (DONE - 0.01) * vh, ct + last.off + last.h - (RULE_DONE - 0.01) * vh);
    }
    function posFor(key) {
      const vh = window.innerHeight;
      let y;
      if (key === "head") y = docTop(head) - (head.offsetHeight < 0.7 * vh ? 0.22 * vh : 24);
      else if (key === "foot") y = docTop(chapter) + chapter.offsetHeight - 0.85 * vh;
      else if (key === "row-hover" && rows[0]) y = docTop(rows[0].el) - 0.38 * vh;
      else if (key === "assembling" && rows[0]) y = docTop(chapter) + (rows[1] || rows[0]).anchor - (IN + DONE) / 2 * vh;
      else y = doneY();
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key] && key !== "list") y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      clearHover();
      measure();
      const y = posFor(key);
      if (key === "row-hover" && rows[0]) pin(rows[0], y);
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      let y = null;
      const m = /^items\.(\d+)/.exec(key);
      const at = m ? P.indexOf(Number(m[1])) : -1;
      if (m && rows[at]) {
        const row = rows[at];
        clearHover();
        y = Math.min(maxScroll(), Math.max(0, docTop(row.el) - 0.4 * window.innerHeight));
        pin(row, y);
      } else if (/^(footnote|cta)/.test(key)) y = locate("foot");
      else y = locate("head");
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        update();
        if (pinY !== null) pinY = window.scrollY;
      }
      return true;
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/arrow-push-service-rows/src/index.js
  var defaults = {
    "eyebrow": "Services",
    "heading": "What we do for small businesses",
    "intro": "Fixed monthly prices, one accountant who knows your file, and answers within a working day.",
    "items": [
      {
        "name": "Bookkeeping",
        "desc": "Your books kept tidy and reconciled, so a number is always one email away.",
        "price": "From $180",
        "time": "Monthly",
        "cta": {
          "text": "See details",
          "link": "#"
        }
      },
      {
        "name": "Payroll",
        "desc": "Pay runs, payslips and filings handled on schedule for teams of one to fifty.",
        "price": "From $60",
        "time": "Per month",
        "cta": {
          "text": "See details",
          "link": "#"
        }
      },
      {
        "name": "Tax returns",
        "desc": "Business and personal returns, prepared early and explained in plain words.",
        "price": "From $450",
        "time": "Yearly",
        "cta": {
          "text": "See details",
          "link": "#"
        }
      },
      {
        "name": "Year-end accounts",
        "desc": "Accounts filed on time, with a short call to walk you through what they mean.",
        "price": "From $900",
        "time": "Yearly",
        "cta": {
          "text": "See details",
          "link": "#"
        }
      },
      {
        "name": "Advisory sessions",
        "desc": "An hour to plan cash flow, pricing or a first hire, with notes sent after.",
        "price": "$150",
        "time": "60 min",
        "cta": {
          "text": "See details",
          "link": "#"
        }
      }
    ],
    "footnote": "Not sure which you need? The first call is free.",
    "cta": {
      "text": "Book a free call",
      "link": "#"
    },
    "style": {
      "paper": "#f3ede2",
      "ink": "#1e3a33",
      "muted": "#53645d",
      "line": "#d4ccbb",
      "line2": "#9aa49b",
      "accent": "#b4512b",
      "tint": "#ebe2d0",
      "glyphA": "#b4512b",
      "glyphB": "#e2a43a",
      "glyphC": "#6c9a82",
      "base": "#faf8f4",
      "text": "#1a1c21",
      "subtle": "#5d616b",
      "rule": "#dcd8d0",
      "highlight": "#2f6b5a",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 40,
      "icons": true,
      "numbers": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-arrow-push-service-rows",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 28 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "intro", "maxLength": 180 }, { "path": "items.0.name", "maxLength": 36, "required": true }, { "path": "items.0.desc", "maxLength": 150 }, { "path": "items.0.price", "maxLength": 18 }, { "path": "items.0.time", "maxLength": 16 }, { "path": "items.0.cta.text", "maxLength": 20 }, { "path": "items.1.name", "maxLength": 36, "required": true }, { "path": "items.1.desc", "maxLength": 150 }, { "path": "items.1.price", "maxLength": 18 }, { "path": "items.1.time", "maxLength": 16 }, { "path": "items.1.cta.text", "maxLength": 20 }, { "path": "items.2.name", "maxLength": 36, "required": true }, { "path": "items.2.desc", "maxLength": 150 }, { "path": "items.2.price", "maxLength": 18 }, { "path": "items.2.time", "maxLength": 16 }, { "path": "items.2.cta.text", "maxLength": 20 }, { "path": "items.3.name", "maxLength": 36, "required": true }, { "path": "items.3.desc", "maxLength": 150 }, { "path": "items.3.price", "maxLength": 18 }, { "path": "items.3.time", "maxLength": 16 }, { "path": "items.3.cta.text", "maxLength": 20 }, { "path": "items.4.name", "maxLength": 36, "required": true }, { "path": "items.4.desc", "maxLength": 150 }, { "path": "items.4.price", "maxLength": 18 }, { "path": "items.4.time", "maxLength": 16 }, { "path": "items.4.cta.text", "maxLength": 20 }, { "path": "footnote", "maxLength": 110 }, { "path": "cta.text", "maxLength": 26 }],
    links: [{ "path": "items.0.cta.link", "maxLength": 300 }, { "path": "items.1.cta.link", "maxLength": 300 }, { "path": "items.2.cta.link", "maxLength": 300 }, { "path": "items.3.cta.link", "maxLength": 300 }, { "path": "items.4.cta.link", "maxLength": 300 }, { "path": "cta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
