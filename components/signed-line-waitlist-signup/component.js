/*! signed-line-waitlist-signup · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SignedLineWaitlistSignup = (() => {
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

  // components/signed-line-waitlist-signup/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/signed-line-waitlist-signup/src/runtime/scope.js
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

  // components/signed-line-waitlist-signup/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/signed-line-waitlist-signup/src/runtime/media.js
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

  // components/signed-line-waitlist-signup/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/signed-line-waitlist-signup/src/runtime/form.js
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

  // components/signed-line-waitlist-signup/src/runtime/element.js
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

  // components/signed-line-waitlist-signup/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var inQuad = (t) => t * t;
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var inOutSine = (t) => 0.5 - Math.cos(Math.PI * t) / 2;

  // components/signed-line-waitlist-signup/src/effect.js
  var SPANS = [["head", 0.133, 0.169], ["sheet", 0.169, 0.91]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { idle: ["sheet", 0.45], focus: ["sheet", 0.5], filled: ["sheet", 0.55], sent: ["sheet", 0.6], failed: ["sheet", 0.6], download: ["sheet", 0.5], writing: ["sheet", 0.95] };
  var SAMPLE = { email: "mara@example.com", name: "Mara", sign: "Mara" };
  var WRITING_T = 0.66;
  var SWAP_MS = 200;
  var STATUS_MS = 240;
  var TOUCH_MS = 360;
  var HOVER_MS = 300;
  var HOT_MS = 360;
  var BLEND_MS = 120;
  var ERASE_HINT_MS = 220;
  var TICK_MS = 260;
  var UNSIGN_MS = 240;
  var REWRITE_MS = 500;
  var WOBBLE_MS = 360;
  var WALK_MS = 1400;
  var POLL = 150;
  var STALL = 100;
  var RISE_EASE = "cubic-bezier(.2,.7,.2,1)";
  var LINE_EASE = "cubic-bezier(.3,.6,.15,1)";
  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const X = (t) => ((ax * t + bx) * t + cx) * t, Y = (t) => ((ay * t + by) * t + cy) * t, dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let i = 0; i < 6; i++) {
        const e = X(t) - x, d = dX(t);
        if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
        t -= e / d;
      }
      if (!(t >= 0 && t <= 1) || Math.abs(X(t) - x) > 1e-3) {
        let lo = 0, hi = 1;
        t = x;
        for (let i = 0; i < 24; i++) {
          if (X(t) < x) lo = t;
          else hi = t;
          t = (lo + hi) / 2;
        }
      }
      return Y(t);
    };
  }
  var writeEase = bezier(0.4, 0.1, 0.3, 1);
  var lineEase = bezier(0.3, 0.6, 0.15, 1);
  var easeIn = bezier(0.42, 0, 1, 1);
  var inOut = bezier(0.42, 0, 0.58, 1);
  var seg = (v, a, b) => b <= a ? v >= b ? 1 : 0 : clamp((v - a) / (b - a));
  var lerp2 = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  var q2 = (v) => Math.round(v * 100) / 100 || 0;
  var piece = (t, pts) => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) return pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * seg(t, pts[i - 1][0], pts[i][0]);
    return pts[pts.length - 1][1];
  };
  var DEF = {
    ground: "#d9a85a",
    shade: "#c48f45",
    surface: "#f6eedf",
    ink: "#24190f",
    muted: "#6b5a45",
    line: "#e2d5bd",
    line2: "#9a8466",
    accent: "#4f5a1c",
    mark: "#f0d77e",
    danger: "#a3261c",
    base: "#f6f3ee",
    text: "#1f1c1a",
    subtle: "#5f5853",
    rule: "#ddd5cc",
    highlight: "#5b6a2a"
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
  var lower = (v) => String(v ?? "").trim().toLowerCase();
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const theme = palette === "theme";
    const pick7 = (first, bg, others) => contrast(first, bg) >= 7 ? first : lift(best(bg, [first, ...others]), bg, 7);
    const pg = get(theme ? "base" : "ground");
    const tx = theme ? pick7(get("text"), pg, [get("base")]) : pick7(get("ink"), pg, [get("text"), get("base")]);
    const lightPg = luminance(pg) > 0.18;
    let sf = get("surface");
    if (contrast(sf, pg) < 1.04) sf = lightPg ? mixRgb(WHITE, pg, 0.7) : mixRgb(tx, pg, 0.06);
    for (let i = 0; i < 8 && Math.max(contrast(WHITE, sf), contrast(BLACK, sf)) < 8; i++) sf = mixRgb(luminance(sf) > 0.18 ? WHITE : BLACK, sf, 0.2);
    const ptx = theme ? pick7(get("text"), sf, [get("base"), tx]) : pick7(get("ink"), sf, [get("text"), get("base"), tx]);
    const h0 = get("shade");
    const sh = !theme && contrast(h0, pg) >= 1.1 && contrast(h0, sf) >= 1.1 ? h0 : mixRgb(tx, pg, 0.1);
    const m0 = get(theme ? "subtle" : "muted");
    let mu = contrast(m0, sf) >= 4.5 && sameSide(m0, sf, ptx) && contrast(m0, sf) < contrast(ptx, sf) ? m0 : mixRgb(ptx, sf, 0.62);
    mu = lift(mu, sf, 4.5);
    const l0 = get(theme ? "rule" : "line");
    const ln = within(l0, sf, 1.05, 2.8) && sameSide(l0, sf, ptx) ? l0 : mixRgb(ptx, sf, 0.14);
    const q0 = get("line2");
    const l2 = lift(!theme && within(q0, sf, 3, 5.5) && sameSide(q0, sf, ptx) ? q0 : mixRgb(ptx, sf, 0.42), sf, 3);
    const ac = lift(get(theme ? "highlight" : "accent"), sf, 4.5);
    const oa = lift(best(ac, [sf, ptx]), ac, 4.5);
    const fw = mixRgb(ac, sf, 0.06);
    const eo = contrast(ac, pg) >= 3 ? ac : tx;
    const custom = (key) => {
      const v = lower(style[key]);
      return Boolean(rgbOf(style[key])) && v !== DEF[key] && v !== lower(style.accent) && v !== lower(style.highlight);
    };
    const k0 = rgbOf(style.mark);
    const fits = (c) => c && contrast(ptx, c) >= 7 && contrast(c, sf) >= 1.06;
    let mk = (!theme || custom("mark")) && fits(k0) ? k0 : mixRgb(ac, sf, 0.22);
    for (let i = 0; i < 12 && contrast(ptx, mk) < 7; i++) mk = mixRgb(sf, mk, 0.25);
    const darkSheet = luminance(sf) < 0.18;
    const dg = lift(custom("danger") ? rgbOf(style.danger) : rgbOf(darkSheet ? "#ff8a73" : DEF.danger), sf, 4.5);
    const ik = lift(mixRgb(ptx, ac, 0.72), sf, 7), nb = mixRgb(mk, ptx, 0.78), dk = mixRgb(ac, BLACK, 0.6);
    return {
      pg: hexOf(pg),
      tx: hexOf(tx),
      sf: hexOf(sf),
      ptx: hexOf(ptx),
      sh: hexOf(sh),
      mu: hexOf(mu),
      ln: hexOf(ln),
      l2: hexOf(l2),
      ac: hexOf(ac),
      oa: hexOf(oa),
      fw: hexOf(fw),
      eo: hexOf(eo),
      mk: hexOf(mk),
      dg: hexOf(dg),
      ik: hexOf(ik),
      nb: hexOf(nb),
      dk: hexOf(dk),
      pk: contrast(ac, pg) < 3 ? hexOf(sf) : "transparent",
      scheme: darkSheet ? "dark" : "light"
    };
  }
  var ARROW = '<svg class="arw" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var NE = '<svg class="ne" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3.2 8.8 8.6 3.4M4.4 3.2h4.4v4.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var CHEV = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var BOX_TICK = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path pathLength="1" d="M3.8 8.4l2.7 2.7 5.6-6.1" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var SLASH = '<svg class="slash" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path pathLength="1" d="M3 12.2 11 1.8" fill="none" stroke-width="1.6" stroke-linecap="round"/></svg>';
  var SIG_TICK = '<svg class="tick" viewBox="0 0 18 18" aria-hidden="true" focusable="false"><path pathLength="1" d="M2.5 9.6l4.2 4.2L15.6 3.6" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var TICK_PTS = [[2.5, 9.6], [6.7, 13.8], [15.6, 3.6]];
  var PEN_SHAPE = "M12 156 L7.2 140 C6.2 136.5 6 133 6.4 129.5 L6.4 124 L6 124 L6 112 L4.2 112 L4.2 9 C4.2 3.5 7.6 .8 12 .8 C16.4 .8 19.8 3.5 19.8 9 L19.8 112 L18 112 L18 124 L17.6 124 L17.6 129.5 C18 133 17.8 136.5 16.8 140 Z";
  var PEN_SHADOW = `<svg viewBox="0 0 24 156" aria-hidden="true" focusable="false"><path d="${PEN_SHAPE}"/></svg>`;
  var PEN = '<svg viewBox="0 0 24 156" aria-hidden="true" focusable="false"><path class="nb" d="M12 156 L7.2 140 C6.2 136.5 6 133 6.4 129.5 L6.6 123 L17.4 123 L17.6 129.5 C18 133 17.8 136.5 16.8 140 Z"/><path class="slit" d="M12 154.4V134.6"/><circle class="dk" cx="12" cy="133.4" r="1.5"/><rect class="dk" x="6" y="108" width="12" height="16" rx="2"/><rect class="barrel" x="4.2" y="22" width="15.6" height="90" rx="6"/><rect class="hl" x="7" y="28" width="2.2" height="78" rx="1.1"/><path class="dk" d="M4.2 24 L4.2 9 C4.2 3.5 7.6 .8 12 .8 C16.4 .8 19.8 3.5 19.8 9 L19.8 24 Z"/><rect class="nb" x="4" y="21.5" width="16" height="3.6" rx="1.4"/><rect class="nb" x="10.7" y="4.5" width="2.6" height="30" rx="1.3"/></svg>';
  var DESK = { side: ["calc(100% + 26px)", "calc(100% - 170px)", 150], sideMir: ["calc(100% + 26px)", "calc(100% - 170px)", 150], low: ["calc(100% - 24px)", "calc(100% + 24px)", 265], lowMir: ["calc(100% - 24px)", "calc(100% + 24px)", 265] };
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var SERIF = 'var(--chapter-font-serif, var(--site-font-serif, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var V = (s) => `.chapter[data-view="${s}"]`;
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};overflow:clip;
  padding:calc(clamp(72px,9cqi,120px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--ground);border-left-color:var(--shade);border-right-color:var(--surface);border-bottom-color:var(--ink)}
.wrap{position:relative;max-inline-size:1160px;margin:0 auto;border:0 solid var(--muted);border-left-color:var(--line);border-right-color:var(--line2);border-bottom-color:var(--accent)}
.cols{display:grid;grid-template-columns:minmax(0,44fr) minmax(0,50fr);column-gap:6%;align-items:start;
  border:0 solid var(--mark);border-left-color:var(--danger);border-right-color:var(--base);border-bottom-color:var(--text)}
.cols.mir{grid-template-columns:minmax(0,50fr) minmax(0,44fr)}
.cols.mir .head{grid-column:2;grid-row:1}
.cols.mir .pbox{grid-column:1;grid-row:1}
.tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none;font-size:1px;line-height:1px}
.snap,.snap *{transition:none!important}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
.bl{display:inline-block;inline-size:0;block-size:0;vertical-align:baseline;overflow:hidden}


.head{min-inline-size:0;border:0 solid var(--subtle);border-left-color:var(--rule);border-right-color:var(--highlight)}
.eyebrow{margin:0 0 14px;font:500 12px/1.3 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:14ch;font:400 clamp(40px,4.4cqi,68px)/1.02 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.intro{margin:20px 0 0;max-inline-size:34ch;font:400 18px/1.55 ${BODY};color:var(--k-tx);overflow-wrap:anywhere}
.notes{list-style:none;margin:28px 0 0;padding:0;display:grid;row-gap:10px}
.note{display:grid;grid-template-columns:14px minmax(0,1fr);column-gap:12px;align-items:start;max-inline-size:40ch;font:400 16px/1.5 ${BODY};color:var(--k-tx)}
.note>span{overflow-wrap:anywhere}
.slash{inline-size:14px;block-size:14px;margin-top:5px;stroke:var(--k-tx)}
.slash path{stroke-dasharray:1;stroke-dashoffset:0}
.ctab{margin-top:24px}
.cta{display:inline-flex;align-items:center;gap:6px;max-inline-size:100%;padding-bottom:3px;font:500 15px/1.4 ${BODY};color:var(--k-tx);text-decoration:none;
  background:linear-gradient(var(--k-tx),var(--k-tx)) 0 100%/100% 1px no-repeat,linear-gradient(var(--k-tx),var(--k-tx)) 0 100%/0% 2px no-repeat;transition:background-size .2s ${LINE_EASE}}
.cta .ct{overflow-wrap:anywhere}
.ne{flex:none;inline-size:12px;block-size:12px;transition:transform .2s ${RISE_EASE}}
.root a.cta:focus-visible{outline:2px solid var(--k-eo);outline-offset:3px}


.pbox{position:relative;display:grid;margin-top:32px;min-inline-size:0}
.pshade,.under,.sheet{grid-area:1/1;box-sizing:border-box;border-radius:var(--k-r)}
.pshade{background:#000;opacity:.2;filter:blur(14px);transform:translate(8px,16px) rotate(var(--k-t));pointer-events:none;will-change:transform,opacity}
.chapter[data-scheme="dark"] .pshade{opacity:.28}
.under{background:var(--k-sh);transform:translate(10px,12px) rotate(var(--k-t));will-change:transform}
.sheet{position:relative;min-inline-size:0;padding:clamp(28px,3.2cqi,48px);background:var(--k-sf);color:var(--k-ptx);transform:rotate(var(--k-t));will-change:transform}
@media (hover:hover){
  .send:not(:disabled):hover .arw{transform:translateX(4px)}
  .chapter.awake .send:not(:disabled):hover .arw{transform:translateX(7px)}
  a.cta:hover{background-size:100% 1px,100% 2px}
  a.cta:hover .ne{transform:translate(2px,-2px)}
  a.tlink:hover,a.big:hover{background-size:100% 1px,100% 1px}
  a.dbtn:hover .arw{transform:translateX(4px)}
}
.shead{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px 16px}
.stitle{margin:0;min-inline-size:0;font:400 28px/1.15 ${DISPLAY};color:var(--k-ptx);overflow-wrap:anywhere}
.stag{position:relative;margin:0;min-inline-size:0;max-inline-size:100%;box-sizing:border-box;min-block-size:24px;padding:5px 10px;border:1px solid var(--k-ac);border-radius:12px;
  font:500 11px/1.25 ${BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-ac);overflow-wrap:anywhere;transform:rotate(-3deg)}
.stag::after{content:"";position:absolute;inset:-1px;border:1px solid var(--k-ac);border-radius:12px;pointer-events:none;opacity:var(--ro,0);transform:scale(var(--rs,1))}
.srule{block-size:1px;margin-top:12px;background:var(--k-ln);transform-origin:left center}



.sign{display:block;margin-top:20px}
.slab{display:block;max-inline-size:100%;margin-bottom:8px;font:500 11px/1.3 ${BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.sline{position:relative;flex:1 1 auto;min-inline-size:0;display:grid;align-items:end;min-block-size:40px;padding-bottom:6px}
.band{position:absolute;left:0;right:0;bottom:5px;block-size:18px;background:var(--k-mk);transform:scaleX(0);transform-origin:left center;transition:transform .24s ${LINE_EASE}}
.chapter.hot .band{transform:scaleX(1);transition-duration:.36s}
.hwin{grid-area:1/1;position:relative;justify-self:start;max-inline-size:calc(100% - 30px);margin:-.2em 0 -.25em 30px;padding:.2em .3em .25em 0;overflow:hidden;box-sizing:border-box}

.hint{position:relative;margin:0;padding:0 2px;font:italic 400 22px/1.25 ${SERIF};color:var(--k-ik);overflow-wrap:anywhere;transition:color .2s ease;
  text-shadow:0 0 .4px var(--k-ik),.3px .4px 1.8px color-mix(in srgb,var(--k-ik) 42%,transparent),-.2px 0 3px color-mix(in srgb,var(--k-ik) 16%,transparent)}
.chapter.hot .hint{color:var(--k-ptx)}
.sig{grid-area:1/1;position:relative;display:flex;align-items:flex-end;gap:8px;min-inline-size:0;margin-left:30px;clip-path:inset(50%)}
.sname{display:block;min-inline-size:0;padding:0 .12em 0 2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:italic 400 30px/1.2 ${SERIF};color:var(--k-ac)}
.tick{flex:none;inline-size:18px;block-size:18px;margin-bottom:9px;stroke:var(--k-ac)}
.tick path{stroke-dasharray:1;stroke-dashoffset:1}
.sbase{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ptx);transform-origin:left center}
.chapter.signed .sig{clip-path:none}
.chapter.signed:not(.erasing) .hint{clip-path:inset(50%)}
.chapter.signed .tick path{stroke-dashoffset:0}
.chapter.signed .band{transform:scaleX(0);transform-origin:right center;transition-duration:.6s}


.pen,.pshd{position:absolute;z-index:3;left:calc(var(--ax,-168px) - 12px * var(--pk,1.15));top:calc(var(--ay,100%) - 156px * var(--pk,1.15));inline-size:calc(24px * var(--pk,1.15));block-size:calc(156px * var(--pk,1.15));
  pointer-events:none;transform-origin:50% 100%;will-change:transform}
.pen{transform:rotate(var(--pr,65deg))}
.pshd{z-index:2;transform:translate(4px,6px) rotate(var(--pr,65deg));opacity:.36;filter:blur(2.5px)}
.chapter[data-scheme="dark"] .pshd{opacity:.5}
.pen svg,.pshd svg{display:block;inline-size:100%;block-size:100%;overflow:visible}
.pshd path{fill:#000}
.pen .barrel{fill:var(--k-pen,var(--k-ac));stroke:var(--k-pk);stroke-width:1;transition:fill .16s ease}
.pen .nb{fill:var(--k-nb)}
.pen .dk{fill:var(--k-dk)}
.pen .slit{fill:none;stroke:var(--k-dk);stroke-width:.9;stroke-linecap:round}
.pen .hl{fill:#fff;opacity:.22}
${V("failed")} .pen{--k-pen:var(--k-dg)}


.fm{position:relative;margin:36px 0 0}
.fm[hidden]{display:none!important}
.el,.fl{display:block;font:500 12px/1.35 ${BODY};letter-spacing:.12em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere;transition:color .16s ease}
.erow{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;column-gap:12px;margin-top:8px}
.email{grid-row:1;grid-column:1;display:block;inline-size:100%;min-inline-size:0;block-size:1.5em;margin:0 0 8px;padding:0 2px;border:0;border-radius:0;background:transparent;box-shadow:none;
  font:400 clamp(24px,2.4cqi,34px)/1.2 ${DISPLAY};color:var(--k-ptx);caret-color:var(--k-ac);-webkit-appearance:none;appearance:none;text-overflow:ellipsis;box-sizing:border-box;transition:box-shadow .2s ease,color .2s ease}
.root .email:focus,.root .ctl:focus{outline:none}
.email:focus,.ctl:focus{box-shadow:inset 0 0 0 9999px var(--k-fw)}
.email::placeholder,.ctl::placeholder{color:var(--k-mu);opacity:1}
.email:-webkit-autofill,.ctl:-webkit-autofill{-webkit-box-shadow:0 0 0 60px var(--k-sf) inset;box-shadow:0 0 0 60px var(--k-sf) inset;-webkit-text-fill-color:var(--k-ptx)}
.ebase,.efocus,.eerr{grid-row:1;grid-column:1 / -1;align-self:end;pointer-events:none;transform-origin:left center}
.ebase{block-size:1.5px;background:var(--k-ptx)}
.efocus,.eerr{block-size:2px;transform:scaleX(0);transition:transform .2s ${LINE_EASE}}
.efocus{background:var(--k-ac)}
.eerr{background:var(--k-dg);transition-duration:.16s}
.erow:focus-within .efocus{transform:scaleX(1);transition-duration:.26s}
.erow.bad .eerr{transform:scaleX(1);transition-duration:.24s}

.send,.dbtn{grid-row:1;grid-column:2;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:10px;block-size:48px;padding:0 22px;margin:0 0 8px;
  border:1.5px solid var(--k-ac);border-radius:24px;background-color:var(--k-sf);color:var(--k-ac);font:500 15px/1.2 ${BODY};cursor:pointer;overflow:hidden;white-space:nowrap;
  max-inline-size:100%;box-sizing:border-box;text-decoration:none;transition:color .24s ease,background-color 0s}
.send:disabled{cursor:progress}
.fill{position:absolute;inset:-2px;background:var(--k-ac);clip-path:inset(0 100% 0 0);transition:clip-path .24s ${LINE_EASE};pointer-events:none}
.chapter.awake .send{color:var(--k-oa);background-color:var(--k-ac);transition:color .24s ease,background-color 0s .24s}
.chapter.awake .fill{clip-path:inset(0)}
.chapter.lite .fill,.chapter.lite .send{transition:none}
.bwin{position:relative;display:inline-grid;overflow:hidden;padding:2px 0;min-inline-size:0}
.lab,.lab-old{grid-area:1/1;display:block;overflow:hidden;text-overflow:ellipsis}
.bic{position:relative;display:inline-flex;align-items:center;justify-content:center;inline-size:16px;block-size:16px;flex:none}
.arw{inline-size:16px;block-size:16px;transition:transform .2s ${RISE_EASE}}
.chapter.awake .send .arw{transform:translateX(3px)}
.dots{display:none;gap:3px;align-items:center}
.dots i{display:block;inline-size:4px;block-size:4px;border-radius:50%;background:currentColor}
.root .send:focus-visible,.root .dbtn:focus-visible,.root a.big:focus-visible,.root a.tlink:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
${V("sending")} .arw{display:none}
${V("sending")} .dots{display:inline-flex}
${V("sending")} .dots i{animation:sl-hop .72s ease-in-out infinite}
${V("sending")} .dots i:nth-child(2){animation-delay:.12s}
${V("sending")} .dots i:nth-child(3){animation-delay:.24s}
${V("sending")} .email,${V("sending")} .ctl,${V("sending")} .cl{color:var(--k-mu)}
@keyframes sl-hop{0%,60%,100%{transform:none}30%{transform:translateY(-4px)}}


.small{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 24px;margin-top:calc(24px * var(--k-d))}
.f{position:relative;min-inline-size:0}
.cw{position:relative;min-inline-size:0;margin-top:4px}
.ctl{display:block;inline-size:100%;block-size:40px;margin:0;padding:0 2px;border:0;border-radius:0;background:transparent;box-shadow:none;box-sizing:border-box;
  font:400 17px/1.3 ${BODY};color:var(--k-ptx);caret-color:var(--k-ac);-webkit-appearance:none;appearance:none;text-overflow:ellipsis;transition:box-shadow .2s ease,color .2s ease}
.sel{padding-right:24px;cursor:pointer}
.sel option{color:var(--k-ptx);background-color:var(--k-sf)}
.chev{position:absolute;right:2px;top:50%;inline-size:12px;block-size:12px;margin-top:-6px;color:var(--k-mu);pointer-events:none;transition:transform .2s ${RISE_EASE}}
.f:focus-within .chev{transform:rotate(180deg)}
.uline,.ufocus,.uerr{position:absolute;left:0;right:0;bottom:0;pointer-events:none;transform-origin:left center}
.uline{block-size:1px;background:var(--k-l2)}
.ufocus,.uerr{block-size:2px;transform:scaleX(0);transition:transform .2s ${LINE_EASE}}
.ufocus{background:var(--k-ac)}
.uerr{background:var(--k-dg);transition-duration:.16s}
.f:focus-within .ufocus{transform:scaleX(1);transition-duration:.26s}
.f:focus-within .fl,.ein:focus-within .el{color:var(--k-ac)}
.f.bad .uerr{transform:scaleX(1);transition-duration:.24s}
.f.bad .fl,.ein.bad .el{color:var(--k-dg)}


.cons{display:flex;align-items:flex-start;flex-wrap:wrap;gap:6px 10px;margin-top:calc(20px * var(--k-d))}
.cbx{position:relative;flex:none;inline-size:16px;block-size:16px;margin-top:2px}

.cin{position:absolute;inset:-4px;z-index:1;inline-size:24px;block-size:24px;margin:0;padding:0;border:0;border-radius:7px;background:transparent;-webkit-appearance:none;appearance:none;cursor:pointer}
.cbox{position:absolute;inset:0;border:1.5px solid var(--k-l2);border-radius:3px;box-sizing:border-box;pointer-events:none;transition:background-color .18s ease,border-color .18s ease}
.cbox svg{position:absolute;left:-1.5px;top:-1.5px;inline-size:16px;block-size:16px;stroke:var(--k-oa)}
.cbox path{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .18s ${LINE_EASE}}
.cin:checked+.cbox{background:var(--k-ac);border-color:var(--k-ac)}
.cin:checked+.cbox path{stroke-dashoffset:0}
.root .cin:focus{outline:none}
.root .cin:focus-visible{outline:2px solid var(--k-ac);outline-offset:-1px}
.cons.bad .cbox{border-color:var(--k-dg)}
.cl{flex:1 1 200px;min-inline-size:0;font:400 14px/1.45 ${BODY};color:var(--k-ptx);overflow-wrap:anywhere;cursor:pointer}
.tlink{display:inline-flex;align-items:center;gap:6px;max-inline-size:100%;margin-left:26px;font:500 13px/1.45 ${BODY};color:var(--k-ptx);text-decoration:none;
  background:linear-gradient(var(--k-ptx),var(--k-ptx)) 0 100%/0% 1px no-repeat,linear-gradient(var(--k-l2),var(--k-l2)) 0 100%/100% 1px no-repeat;transition:background-size .2s ${LINE_EASE};
  
  padding-block:3px;margin-block:-3px;background-origin:content-box;background-clip:content-box}
.tl{overflow-wrap:anywhere}


.stx{position:relative;margin:calc(16px * var(--k-d)) 0 0;padding-left:22px;min-block-size:2.9em;font:500 15px/1.45 ${BODY};color:var(--k-ptx);overflow-wrap:anywhere}
.stx::before,.stx::after{content:"";position:absolute;display:none;box-sizing:border-box}
.stx::before{left:0;top:calc(.725em - 8px);inline-size:16px;block-size:16px;border-radius:50%;font:700 11px/13px ${BODY};text-align:center;color:var(--k-dg)}
.stx:empty::before,.stx:empty::after{display:none!important}
${V("sent")} .stx::before{display:block;background:var(--k-ac)}
${V("sent")} .stx::after{display:block;left:5px;top:calc(.725em - 4px);inline-size:7px;block-size:4px;border-left:2px solid var(--k-oa);border-bottom:2px solid var(--k-oa);transform:rotate(-45deg)}
${V("failed")} .stx{color:var(--k-dg)}
${V("failed")} .stx::before{display:block;content:"!";border:1.5px solid var(--k-dg);color:var(--k-dg)}
${V("preview")} .stx::before{display:block;content:"i";border:1.5px dashed var(--k-mu);color:var(--k-mu);font-family:${DISPLAY};font-style:italic}
.foot{margin:20px 0 0;font:400 13px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}


.dlv{margin-top:36px}
.dlead{margin:0;font:400 clamp(22px,2cqi,28px)/1.3 ${DISPLAY};color:var(--k-ptx);overflow-wrap:anywhere}
.drow{position:relative;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:10px 16px;margin-top:12px;padding-bottom:8px;border-bottom:1.5px solid var(--k-ptx)}
.drow .dbtn{margin:0}
.big{flex:0 1 auto;min-inline-size:0;font:400 clamp(24px,2.4cqi,34px)/1.25 ${DISPLAY};color:var(--k-ac);text-decoration:none;overflow-wrap:anywhere}
.dbtn{cursor:pointer}
.dlonly{margin-top:16px}
.dlv.lone{margin-top:20px}


.narrow .cols,.narrow .cols.mir{grid-template-columns:minmax(0,1fr)}
.narrow .cols.mir .head,.narrow .cols.mir .pbox{grid-column:auto;grid-row:auto}
.narrow .heading{font-size:36px;max-inline-size:none}
.narrow .sheet{padding:20px}
.narrow .erow{grid-template-columns:minmax(0,1fr)}
.narrow .email{font-size:22px}
.narrow .send{grid-row:2;grid-column:1;inline-size:100%;block-size:52px;margin:14px 0 0}
.narrow .drow .dbtn{inline-size:100%;block-size:52px;margin-top:4px}
.narrow .small{grid-template-columns:minmax(0,1fr)}
.narrow .sname{font-size:24px}
.narrow .big{font-size:22px}
.narrow .tlink{margin-left:26px}
.narrow .hwin{max-inline-size:calc(100% - 24px);margin-left:24px}
.narrow .hint{font-size:17px}
.narrow .sig{margin-left:24px}


.flat .sheet,.flat .under,.flat .pshade,.flat .hin,.flat .hwin,.flat .hint,.flat .pen,.flat .pshd{transform:none!important}


@media print{
  .pshade{transform:translate(8px,16px) rotate(var(--k-t))!important;opacity:.2!important}
  .under{transform:translate(10px,12px) rotate(var(--k-t))!important}
  .sheet{transform:rotate(var(--k-t))!important}
  .hin{transform:none!important}
  .slash path{stroke-dashoffset:0!important}
  .srule,.sbase,.ebase{transform:none!important}
  .stag{transform:rotate(-3deg)!important}
  .stag::after{opacity:0!important}
  .chapter:not(.signed) .hwin,.chapter:not(.signed) .hint{transform:none!important}
  .pen{transform:rotate(var(--pr,65deg))!important}
  .pshd{transform:translate(4px,6px) rotate(var(--pr,65deg))!important;opacity:.36!important}
}
`;
  var filledText = (value) => String(value ?? "").trim().length > 0;
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 3, 0, 16);
    const hostW = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = hostW < 720;
    const tilt0 = clamp(Number.isFinite(Number(motion.tilt)) ? Number(motion.tilt) : -1.2, -3, 3);
    const tilt = narrow ? clamp(tilt0 / 2, -1, 1) : tilt0;
    const tiltHover = tilt - Math.sign(tilt) * Math.min(0.6, Math.abs(tilt));
    const mirror = motion.mirror === true && !narrow;
    const showName = motion.showName !== false, showInterest = motion.showInterest !== false, showConsent = motion.showConsent !== false;
    const formApi = ctx.form && typeof ctx.form.attach === "function" ? ctx.form : null;
    const realDownload = formApi?.mode === "download";
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `sl${++uid}`;
    const val = (path) => String(readAt(config, path) ?? "");
    const filled = (path) => filledText(readAt(config, path));
    const plan = colourPlan(config.style, palette);
    const hide = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const indent = narrow ? 24 : 30;
    const penK = narrow ? 0.78 : mirror ? 0.62 : 1.15;
    const darkK = plan.scheme === "dark" ? 1.4 : 1;
    const chapter = make("section", "chapter");
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite]]) chapter.classList.toggle(cls, on);
    chapter.dataset.palette = palette;
    chapter.dataset.scheme = plan.scheme;
    chapter.dataset.view = "idle";
    const vars = { "--k-r": `${radius}px`, "--k-d": String(density), "--k-t": `${tilt}deg` };
    for (const [key, value] of Object.entries(plan)) if (key !== "scheme") vars[`--k-${key}`] = value;
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    chapter.style.colorScheme = plan.scheme;
    root.append(chapter);
    const wrap = make("div", "wrap");
    const cols = make("div", mirror ? "cols mir" : "cols");
    wrap.append(cols);
    chapter.append(wrap);
    const head = make("div", "head");
    head.dataset.actBlock = "head";
    if (filled("eyebrow")) head.append(ctx.text("p", "eyebrow", "eyebrow"));
    const heading = ctx.text("h2", "heading", "heading");
    heading.id = `${id}-h`;
    head.append(heading);
    if (filled("intro")) head.append(ctx.text("p", "intro", "intro"));
    const slashes = [], noteRows = [];
    const noteKeys = [0, 1, 2].filter((k) => filled(`notes.${k}`));
    if (noteKeys.length) {
      const ul = make("ul", "notes");
      for (const k of noteKeys) {
        const li = make("li", "note");
        li.insertAdjacentHTML("afterbegin", SLASH);
        slashes.push(li.querySelector(".slash path"));
        li.append(ctx.text("span", "", `notes.${k}`));
        ul.append(li);
        noteRows.push(li);
      }
      head.append(ul);
    }
    if (filled("cta.text")) {
      const href = ctx.href("cta.link");
      const a = make(href ? "a" : "span", "cta");
      if (href) a.href = href;
      a.append(ctx.text("span", "ct", "cta.text"));
      a.insertAdjacentHTML("beforeend", NE);
      const box = make("div", "ctab");
      box.append(a);
      head.append(box);
    }
    const hin = make("div", "hin");
    hin.append(...head.childNodes);
    head.append(hin);
    cols.append(head);
    const pbox = make("div", "pbox");
    pbox.dataset.actBlock = "sheet";
    const pshade = hide(make("div", "pshade"));
    const under = hide(make("div", "under"));
    const sheet = make("div", "sheet");
    pbox.append(pshade, under, sheet);
    const shead = make("div", "shead");
    if (filled("sheet.title")) shead.append(ctx.text("h3", "stitle", "sheet.title"));
    const tagEl = filled("sheet.tag") ? ctx.text("p", "stag", "sheet.tag") : null;
    if (tagEl) shead.append(tagEl);
    const srule = hide(make("div", "srule"));
    if (shead.firstChild) sheet.append(shead);
    sheet.append(srule);
    const sign = make("div", "sign");
    if (filled("sheet.signLabel")) sign.append(ctx.text("span", "slab", "sheet.signLabel"));
    const sline = make("div", "sline");
    const band = hide(make("span", "band"));
    sline.append(band);
    let hint = null, hwin = null, hintMark = null;
    if (filled("sheet.hint")) {
      hwin = make("div", "hwin");
      hint = ctx.text("p", "hint", "sheet.hint");
      hintMark = hide(make("i", "bl"));
      hint.append(hintMark);
      hwin.append(hint);
      sline.append(hwin);
    }
    const sig = hide(make("span", "sig"));
    const sname = make("span", "sname");
    sig.append(sname);
    sig.insertAdjacentHTML("beforeend", SIG_TICK);
    const tickSvg = sig.querySelector(".tick"), tickPath = tickSvg.querySelector("path");
    const sbase = hide(make("span", "sbase"));
    sline.append(sig, sbase);
    sign.append(sline);
    sheet.append(sign);
    const pen = hide(make("div", "pen")), penShadow = hide(make("div", "pshd"));
    pen.innerHTML = PEN;
    penShadow.innerHTML = PEN_SHADOW;
    const fm = make("form", "fm");
    fm.setAttribute("aria-labelledby", heading.id);
    const ein = make("div", "ein");
    const elab = make("label", "el");
    elab.htmlFor = `${id}-email`;
    elab.append(ctx.text("span", "", "form.labels.email"));
    const erow = make("div", "erow");
    const emailEl = make("input", "email");
    emailEl.type = "email";
    emailEl.id = `${id}-email`;
    emailEl.name = "email";
    emailEl.required = true;
    emailEl.maxLength = 254;
    emailEl.autocomplete = "email";
    if (filled("form.hints.email")) emailEl.placeholder = val("form.hints.email");
    const btn = make("button", "send");
    btn.type = "submit";
    const fill = hide(make("span", "fill"));
    const bwin = make("span", "bwin");
    const lab = make("span", "lab");
    bwin.append(lab);
    const bic = hide(make("span", "bic"));
    bic.innerHTML = ARROW + '<span class="dots"><i></i><i></i><i></i></span>';
    btn.append(fill, bwin, bic);
    const ebase = hide(make("span", "ebase")), efocus = hide(make("span", "efocus")), eerr = hide(make("span", "eerr"));
    erow.append(ebase, efocus, eerr, emailEl, btn);
    ein.append(elab, erow);
    fm.append(ein);
    const interestKeys = [0, 1, 2, 3, 4].filter((k) => filled(`form.interests.${k}`));
    const interestOn = showInterest && interestKeys.length > 0;
    const ctrls = [{ name: "email", el: emailEl, f: ein, row: erow }];
    const small = make("div", "small");
    const field = (name, build) => {
      const f = make("div", "f");
      f.dataset.name = name;
      const l = make("label", "fl");
      l.htmlFor = `${id}-${name}`;
      l.append(ctx.text("span", "", `form.labels.${name}`));
      const cw = make("div", "cw");
      const el = build();
      el.id = `${id}-${name}`;
      el.name = name;
      cw.append(el);
      if (el.localName === "select") cw.insertAdjacentHTML("beforeend", CHEV);
      for (const cls of ["uline", "ufocus", "uerr"]) cw.append(hide(make("span", cls)));
      f.append(l, cw);
      small.append(f);
      ctrls.push({ name, el, f });
      return el;
    };
    let nameEl = null;
    if (showName) {
      nameEl = field("name", () => {
        const el = make("input", "ctl");
        el.type = "text";
        el.maxLength = 80;
        el.autocomplete = "given-name";
        if (filled("form.hints.name")) el.placeholder = val("form.hints.name");
        return el;
      });
    }
    if (interestOn) {
      field("interest", () => {
        const el = make("select", "ctl sel");
        const option = (text, value) => {
          const o = make("option");
          o.label = text;
          o.value = value;
          return o;
        };
        el.append(option(val("form.interestHint").trim() || "—", ""));
        for (const k of interestKeys) {
          const text = val(`form.interests.${k}`).trim();
          el.append(option(text, text));
        }
        return el;
      });
    }
    if (small.firstChild) fm.append(small);
    let consRow = null, cin = null;
    if (showConsent) {
      consRow = make("div", "cons");
      const box = make("span", "cbx");
      cin = make("input", "cin");
      cin.type = "checkbox";
      cin.id = `${id}-consent`;
      cin.name = "consent";
      cin.required = true;
      const cbox = hide(make("span", "cbox"));
      cbox.innerHTML = BOX_TICK;
      box.append(cin, cbox);
      const cl = make("label", "cl");
      cl.htmlFor = cin.id;
      cl.append(ctx.text("span", "", "form.labels.consent"));
      consRow.append(box, cl);
      if (filled("form.consentLinkText")) {
        const href = ctx.href("form.consentLink");
        const a = make(href ? "a" : "span", "tlink");
        if (href) a.href = href;
        a.append(ctx.text("span", "tl", "form.consentLinkText"));
        a.insertAdjacentHTML("beforeend", NE);
        consRow.append(a);
      }
      fm.append(consRow);
      ctrls.push({ name: "consent", el: cin, f: consRow });
    }
    const stx = make("p", "stx");
    stx.dataset.formStatus = "";
    stx.setAttribute("role", "status");
    stx.setAttribute("aria-live", "polite");
    fm.append(stx);
    fm.style.colorScheme = plan.scheme;
    sheet.append(fm);
    if (filled("sheet.footnote")) sheet.append(ctx.text("p", "foot", "sheet.footnote"));
    pbox.append(penShadow, pen);
    cols.append(pbox);
    let dlv = null, dlOn = false, hidByLook = false;
    const mailOf = () => {
      const mail = val("download.email").trim();
      if (!/^[^\s<>"'?]+@[^\s<>"'?]+$/.test(mail)) return "";
      const subject = val("download.subject").trim();
      return `mailto:${mail}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
    };
    const buildDl = () => {
      const box = make("div", "dlv");
      const href = ctx.href("download.emailLink") || mailOf();
      const hasMail = filled("download.email");
      if (!hasMail && !href) {
        box.classList.add("lone");
        return box;
      }
      if (filled("download.lead")) box.append(ctx.text("p", "dlead", "download.lead"));
      const row = make("div", "drow");
      if (hasMail) {
        const el = make(href ? "a" : "span", "big");
        if (href) el.href = href;
        for (const piece2 of val("download.email").split(/(?<=@)|(?=\.)/)) {
          if (el.firstChild) el.append(make("wbr"));
          el.append(piece2);
        }
        row.append(ctx.mark(el, "download.email"));
      }
      if (filled("download.button")) {
        const b = make(href ? "a" : "span", "dbtn");
        if (href) b.href = href;
        const w = make("span", "bwin");
        w.append(ctx.text("span", "lab", "download.button"));
        const ic = hide(make("span", "bic"));
        ic.innerHTML = ARROW;
        b.append(w, ic);
        row.append(b);
      }
      if (!hasMail) row.style.borderBottom = "0";
      if (row.firstChild) box.append(row);
      return box;
    };
    function setDownload(on) {
      if (on === dlOn) return;
      dlOn = on;
      chapter.classList.toggle("dl", on);
      if (on) root.dataset.mode = "download";
      else delete root.dataset.mode;
      if (on) {
        dlv = dlv || buildDl();
        fm.after(dlv);
      } else dlv?.remove();
      syncTpl();
      relayout();
    }
    const tplBox = hide(make("div", "tpl"));
    chapter.append(tplBox);
    const tplSpans = /* @__PURE__ */ new Map();
    const DYN = ["form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote", "download.lead", "download.email", "download.subject", "download.button"];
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
    scope.add(() => {
      for (const anim of [...running]) anim.cancel();
      running.clear();
    });
    function animate(el, frames, duration, delay = 0, { easing = RISE_EASE, fill: f = "backwards", done } = {}) {
      if (!el || still) {
        done?.();
        return null;
      }
      const anim = el.animate(frames, { duration, delay, easing, fill: f });
      running.add(anim);
      schedule();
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
    const rise = (el, delay, dist = ".8em", ms = STATUS_MS) => animate(el, [
      { transform: `translateY(${dist})`, clipPath: `inset(-.15em -.2em ${dist} -.2em)` },
      { transform: "none", clipPath: "inset(-.15em -.2em -.15em -.2em)" }
    ], ms, delay);
    function finishAll() {
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
    }
    const snap = () => {
      chapter.classList.add("snap");
      void chapter.offsetHeight;
      scope.later(() => chapter.classList.remove("snap"), 0);
    };
    let G = null, vh = window.innerHeight || 900;
    function measure() {
      vh = window.innerHeight || 900;
      const y = window.scrollY;
      chapter.classList.add("flat");
      const cr = chapter.getBoundingClientRect();
      const rel = (el) => {
        const r = el.getBoundingClientRect();
        return { l: r.left - cr.left, t: r.top - cr.top, r: r.right - cr.left, b: r.bottom - cr.top, w: r.width, h: r.height };
      };
      const pb = rel(pbox), sh = rel(sheet), ln = rel(sline);
      const low = narrow || mirror || cr.width - pb.r < 140;
      const [ax, ay, pr] = DESK[(low ? "low" : "side") + (mirror ? "Mir" : "")];
      pbox.style.setProperty("--ax", ax);
      pbox.style.setProperty("--ay", ay);
      pbox.style.setProperty("--pr", `${pr}deg`);
      pbox.style.setProperty("--pk", String(penK));
      const pn = rel(pen);
      const hw = hwin && hwin.isConnected ? rel(hwin) : null, bl = hw ? rel(hintMark) : null;
      const hintPx = hint ? parseFloat(getComputedStyle(hint).fontSize) || 22 : 22;
      const sl = slashes.map((p) => rel(p.ownerSVGElement));
      const rows = noteRows.map((li) => rel(li));
      chapter.classList.remove("flat");
      const g = {
        docTop: cr.top + y,
        docBottom: cr.bottom + y,
        pbTop: pb.t + cr.top + y,
        pbW: pb.w,
        pbH: pb.h,
        cx: sh.l + sh.w / 2,
        cy: sh.t + sh.h / 2,
        lineL: ln.l,
        lineR: ln.r,
        lineY: ln.b - 0.5,
        desk: { x: pn.l + pn.w / 2, y: pn.b, a: pr },
        hint: hw && bl && hw.w > 0 ? { x: hw.l, y: bl.t - 0.25 * hintPx, w: hw.w } : null,
        slashes: sl.map((r) => ({ a: [r.l + 3 / 14 * r.w, r.t + 12.2 / 14 * r.h], b: [r.l + 11 / 14 * r.w, r.t + 1.8 / 14 * r.h] })),
        rows: rows.map((r) => r.t + cr.top + y),
        max: Math.max(0, document.documentElement.scrollHeight - vh)
      };
      g.rest = [g.lineL + 10, g.lineY - 2];
      g.start = g.hint ? [g.hint.x, g.hint.y] : [g.lineL + indent, g.lineY - 2];
      g.ticks = false;
      g.low = low;
      g.mx = ln.r + (mirror ? 6 : (parseFloat(getComputedStyle(sheet).paddingRight) || 40) / 2);
      const anchor = g.ticks ? Math.max(rows[rows.length - 1].b, g.lineY) : g.lineY;
      g.anchor = anchor + cr.top + y;
      const M = g.max;
      const fit = (a, b, min) => b > M ? [Math.min(a, M - min), M] : [a, b];
      [g.s0, g.s1] = fit(g.pbTop - 0.98 * vh, g.pbTop - 0.98 * vh + (narrow ? 0.5 : 0.46) * vh, 0.15 * vh);
      const s08 = g.s0 + 0.8 * (g.s1 - g.s0);
      const t0 = Math.max(g.anchor - (narrow ? 0.82 : 0.88) * vh, s08);
      [g.t0, g.t1] = fit(t0, t0 + (narrow ? 0.36 : 0.42) * vh, 0.2 * vh);
      g.r = g.rows.map((top) => fit(top - 0.9 * vh, top - 0.9 * vh + 0.16 * vh, 0.08 * vh));
      G = g;
    }
    let tiltNow = tilt;
    const rot = (p, deg = tiltNow) => {
      const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), dx = p[0] - G.cx, dy = p[1] - G.cy;
      return [G.cx + c * dx - s * dy, G.cy + s * dx + c * dy];
    };
    const cache = /* @__PURE__ */ new WeakMap();
    const put = (el, prop, value) => {
      if (!el) return;
      let c = cache.get(el);
      if (!c) {
        c = {};
        cache.set(el, c);
      }
      if (c[prop] === value) return;
      c[prop] = value;
      el.style.setProperty(prop, value);
    };
    function paintPaper(S) {
      const sp = lite ? 1 : S;
      const k = (1 - Math.min(1, sp / 0.8)) ** 2.2;
      const pp = sp > 0.8 && sp < 0.9 ? Math.sin(Math.PI * (sp - 0.8) / 0.1) : 0;
      const dir = mirror ? -1 : 1;
      const tx = dir * (narrow ? 0.24 : 0.5) * G.pbW * k, ty = (narrow ? 130 : 0.42 * G.pbH) * k + 4 * pp;
      const rr = dir * 8 * k, sc = (1 + 0.04 * k) * (1 - 0.022 * pp);
      put(sheet, "transform", `translate(${q2(tx)}px,${q2(ty)}px) rotate(${q2(tiltNow + rr)}deg) scale(${q2(sc * 1e3) / 1e3})`);
      paperT = { tx, ty, rr, sc };
      const k2 = (1 - clamp((sp - 0.1) / 0.8)) ** 2.2;
      const ux = 10 + dir * (narrow ? 0.32 : 0.64) * G.pbW * k2, uy = 12 + (narrow ? 160 : 0.52 * G.pbH) * k2;
      put(under, "transform", `translate(${q2(ux)}px,${q2(uy)}px) rotate(${q2(tilt + dir * 13 * k2)}deg)`);
      const half = narrow ? 0.6 : 1;
      put(pshade, "transform", `translate(${q2(tx + (8 + 26 * k) * half)}px,${q2(ty + (16 + 50 * k) * half)}px) rotate(${q2(tiltNow + rr)}deg) scale(${q2((1 + 0.06 * k) * 1e3) / 1e3})`);
      put(pshade, "opacity", String(q2((0.2 + 0.14 * k + 0.06 * pp) * darkK * 100) / 100));
      put(hin, "transform", narrow || lite || k < 1e-3 ? "none" : `translateY(${q2(36 * k)}px)`);
      const line = (el, a, b) => {
        const u = outCubic(seg(S, a, b));
        put(el, "transform", u >= 1 ? "none" : `scaleX(${q2(u * 1e3) / 1e3})`);
      };
      line(srule, 0.55, 0.8);
      line(sbase, 0.62, 0.87);
      line(ebase, 0.7, 0.95);
      if (tagEl) {
        let s = 1, a = -3, rs = 1, ro = 0;
        if (S < 0.8) {
          s = 1.5;
          a = -14;
        } else if (S < 0.92) {
          const p = inQuad((S - 0.8) / 0.12);
          s = 1.5 - 0.56 * p;
          a = -14 + 11 * p;
        } else if (S < 1) {
          const p = (S - 0.92) / 0.08;
          s = 0.94 + 0.06 * outCubic(p);
          rs = 1 + 0.6 * p;
          ro = 0.8 * (1 - p);
        }
        put(tagEl, "transform", `rotate(${q2(a)}deg) scale(${q2(s * 1e3) / 1e3})`);
        put(tagEl, "--rs", String(q2(rs * 100) / 100));
        put(tagEl, "--ro", String(q2(ro * 100) / 100));
      }
    }
    function tickPlan(n) {
      const unit = 0.24 / (n * 0.06 + (n - 1) * 0.035);
      return { d: 0.06 * unit, h: 0.035 * unit };
    }
    function paintSlashes(T, R) {
      if (!slashes.length) return;
      if (G.ticks) {
        const { d, h } = tickPlan(slashes.length);
        slashes.forEach((p, j) => put(p, "stroke-dashoffset", String(q2((1 - seg(T, 0.06 + j * (d + h), 0.06 + j * (d + h) + d)) * 1e3) / 1e3)));
      } else slashes.forEach((p, j) => put(p, "stroke-dashoffset", String(q2((1 - (R ? R[j] ?? 1 : 1)) * 1e3) / 1e3)));
    }
    const deskPose = () => ({ x: G.desk.x, y: G.desk.y, a: G.desk.a, s: 1, lift: 0 });
    const WA = () => 80 + tiltNow;
    const TA = () => 180 + tiltNow;
    const sheetPt = (x, y) => rot([x, y]);
    const along = (x, dy = 0, a = WA(), lift2 = 1) => {
      const p = sheetPt(x, G.start[1] - dy);
      return { x: p[0], y: p[1], a, s: 1, lift: lift2 };
    };
    const readyPose = () => along(G.mx);
    const mixPose = (a, b, u) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u, a: a.a + (b.a - a.a) * u, s: a.s + (b.s - a.s) * u, lift: a.lift + (b.lift - a.lift) * u });
    function approachPose(u) {
      const d = deskPose();
      if (u <= 0) return d;
      const b0 = G.low ? sheetPt(G.mx, G.desk.y) : [d.x, d.y];
      const up = { ...d, x: b0[0], y: b0[1], a: TA(), lift: 0.8 }, top = along(G.mx, 0, TA(), 1.2);
      if (u < 0.25) {
        const k = inOutSine(u / 0.25), m = mixPose(d, up, k);
        m.s = 1 + 0.06 * Math.sin(Math.PI * k);
        return m;
      }
      if (u < 0.75) return mixPose(up, top, inOutSine((u - 0.25) / 0.5));
      if (u < 1) return mixPose(top, readyPose(), inOutSine((u - 0.75) / 0.25));
      return readyPose();
    }
    const TL = [0.24, 0.3, 0.78, 0.84, 0.98];
    function basePose(T) {
      const g = G, hs = g.start, W = g.hint ? g.hint.w : 0;
      const [aE, gE, wE, rE, bE] = TL;
      const v = g.hint ? W * inOutSine(seg(T, gE, wE)) : 0;
      let out;
      if (T <= 0 || T >= bE) out = deskPose();
      else if (T < aE) out = approachPose(T / aE);
      else if (T < gE) out = along(g.mx + (hs[0] - g.mx) * inOutSine(seg(T, aE, gE)));
      else if (T < wE) {
        if (g.hint) {
          const f = W > 0 ? v / W : 0;
          out = along(hs[0] + v, 1.5 * Math.sin(2 * Math.PI * v / 34), WA() - 3 + 6 * f + 2 * Math.sin(2 * Math.PI * v / 48));
        } else {
          const len = 0.55 * (g.lineR - g.lineL) - (hs[0] - g.lineL), u = seg(T, gE, wE);
          out = along(hs[0] + Math.max(0, len) * Math.sin(Math.PI * u));
        }
      } else if (T < rE) out = along(hs[0] + W + (g.mx - hs[0] - W) * inOutSine(seg(T, wE, rE)));
      else out = approachPose(1 - seg(T, rE, bE));
      return { ...out, v };
    }
    function paintHint(v) {
      if (!hwin || !G?.hint) return;
      const W = G.hint.w;
      if (v >= W - 0.01) {
        put(hwin, "transform", "none");
        put(hint, "transform", "none");
        return;
      }
      put(hwin, "transform", `translateX(${q2(v - W)}px)`);
      put(hint, "transform", `translateX(${q2(W - v)}px)`);
    }
    let lastPose = null, paperT = null;
    const ride = (p) => {
      const t = paperT;
      if (!t || Math.abs(t.tx) < 0.01 && Math.abs(t.ty) < 0.01 && Math.abs(t.rr) < 1e-3 && Math.abs(t.sc - 1) < 1e-4) return p;
      const r = t.rr * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), dx = (p.x - G.cx) * t.sc, dy = (p.y - G.cy) * t.sc;
      return { ...p, x: G.cx + c * dx - s * dy + t.tx, y: G.cy + s * dx + c * dy + t.ty, a: p.a + t.rr, s: p.s * t.sc };
    };
    function placePen(p) {
      lastPose = p;
      const dx = q2(p.x - G.desk.x), dy = q2(p.y - G.desk.y), a = q2(p.a), sc = q2(p.s * 1e3) / 1e3, L = Math.max(0, p.lift);
      put(pen, "transform", dx === 0 && dy === 0 && sc === 1 && a === q2(G.desk.a) ? `rotate(${a}deg)` : `translate(${dx}px,${dy}px) rotate(${a}deg) scale(${sc})`);
      const sx = q2(4 + 8 * L), sy = q2(6 + 10 * L);
      put(penShadow, "transform", `translate(${q2(dx + sx)}px,${q2(dy + sy)}px) rotate(${a}deg) scale(${sc})`);
      put(penShadow, "opacity", String(q2((0.36 - 0.13 * Math.min(1.5, L)) * darkK * 100) / 100));
    }
    function restVars() {
    }
    let phase = still ? "done" : "scroll", phaseAt = 0, tweenFrom = null, lock = null, raf = 0, paintedY = NaN, lastFrame = performance.now();
    const ones = () => noteRows.map(() => 1);
    function scrollProgress(y) {
      return { S: seg(y, G.s0, G.s1), T: seg(y, G.t0, G.t1), R: G.r.map(([a, b]) => seg(y, a, b)) };
    }
    function timedProgress(e) {
      const len = val("sheet.hint").trim().length, w = clamp(400 + 7 * len, 500, 900);
      const S = piece(e, [[0, 0], [650, 0.8], [850, 1]]);
      const T = G.ticks ? piece(e, [[700, 0], [800, 0.06], [1250, 0.3], [1550, 0.46], [1550 + w, 0.86], [1900 + w, 0.97], [1901 + w, 1]]) : piece(e, [[700, 0], [1150, 0.24], [1300, 0.3], [1300 + w, 0.78], [1450 + w, 0.84], [1850 + w, 0.98], [1851 + w, 1]]);
      const R = noteRows.map((_, j) => seg(e, 800 + 150 * j, 950 + 150 * j));
      return { S, T, R, end: e > 1860 + w };
    }
    let lastProg = { S: 1, T: 1, R: [] };
    function progressNow(now, y) {
      if (still) return { S: 1, T: 1, R: ones() };
      if (lock) return { S: 1, T: lock.T, R: ones() };
      if (phase === "timed") {
        const p = timedProgress(now - phaseAt);
        if (p.end) {
          phase = "done";
          return { S: 1, T: 1, R: ones() };
        }
        return p;
      }
      if (phase === "tween") {
        const u = outCubic(seg(now - phaseAt, 0, TOUCH_MS)), f = tweenFrom;
        if (u >= 1) {
          phase = "done";
          return { S: 1, T: 1, R: ones() };
        }
        return { S: f.S + (1 - f.S) * u, T: f.T + (1 - f.T) * u, R: noteRows.map((_, j) => (f.R[j] ?? 1) + (1 - (f.R[j] ?? 1)) * u) };
      }
      if (phase === "done") return { S: 1, T: 1, R: ones() };
      return scrollProgress(y);
    }
    function touched() {
      if (still || phase === "done" || phase === "tween") return;
      tweenFrom = { S: lastProg.S, T: lastProg.T, R: [...lastProg.R] };
      phase = "tween";
      phaseAt = performance.now();
      schedule();
    }
    let act = null, hotK = 0, hotFrom = 0, hotTo = 0, hotAt = -1e9, hoverFrom = tilt, hoverTo = tilt, hoverAt = -1e9;
    const homePose = () => hotTo > 0.5 ? readyPose() : deskPose();
    function startAct(kind, step) {
      if (still || !G) return;
      act = { kind, at: performance.now(), from: lastPose ? { ...lastPose } : homePose(), step };
      schedule();
    }
    function endAct() {
      const a = act;
      act = null;
      a?.end?.();
    }
    function walk() {
      startAct("walk", (e) => {
        const p = e % WALK_MS / WALK_MS, up = 6 * (0.5 - 0.5 * Math.cos(2 * Math.PI * p));
        return { pose: along(G.mx, up, WA() + 4 * Math.sin(2 * Math.PI * p), 1 + up / 10) };
      });
    }
    function wobble() {
      startAct("wobble", (e) => {
        const u = e / WOBBLE_MS, pose = homePose();
        if (u >= 1) return { pose, done: true };
        pose.a += 9 * Math.sin(4 * Math.PI * u);
        return { pose };
      });
    }
    const pickMs = () => Math.round(300 * (1 - clamp(hotK)));
    const toReady = (e, P) => approachPose(P > 0 ? clamp(hotK) + (1 - clamp(hotK)) * clamp(e / P) : 1);
    const homeFrom = (e, ms) => hotTo > 0.5 ? readyPose() : approachPose(1 - clamp(e / ms));
    function signAct(name) {
      const g = G, W = g.hint ? g.hint.w : 0, v0 = Math.min(W, Math.max(0, lastV));
      chapter.classList.add("flat");
      const cr = chapter.getBoundingClientRect();
      const sn = sname.getBoundingClientRect(), mk = snameMark.getBoundingClientRect(), tk = tickSvg.getBoundingClientRect();
      const px = parseFloat(getComputedStyle(sname).fontSize) || 30;
      chapter.classList.remove("flat");
      const nx = sn.left - cr.left + 2, nw = Math.max(0, Math.min(mk.left, sn.right) - sn.left - 2), ny = mk.top - cr.top - 0.25 * px;
      const tp = TICK_PTS.map(([x, yy]) => [tk.left - cr.left + x * tk.width / 18, tk.top - cr.top + yy * tk.height / 18]);
      const segs = [Math.hypot(tp[1][0] - tp[0][0], tp[1][1] - tp[0][1]), Math.hypot(tp[2][0] - tp[1][0], tp[2][1] - tp[1][1])];
      const onTick = (f) => {
        const d = f * (segs[0] + segs[1]);
        return d <= segs[0] ? lerp2(tp[0], tp[1], d / segs[0]) : lerp2(tp[1], tp[2], (d - segs[0]) / segs[1]);
      };
      const P = pickMs(), G1 = 120, A = v0 > 0.5 ? ERASE_HINT_MS : 0, B = clamp(600 + name.length * 30, 600, 900), C = TICK_MS, G2 = 140, D = 360;
      const snW = sn.width, t1 = P + G1, t2 = t1 + A, t3 = t2 + B, t4 = t3 + C, t5 = t4 + G2;
      if (A) chapter.classList.add("erasing");
      put(sname, "clip-path", `inset(-.3em ${q2(snW)}px -.3em 0)`);
      put(tickPath, "stroke-dashoffset", "1");
      const at = (p, da = 0) => {
        const r = rot(p);
        return { x: r[0], y: r[1], a: WA() + da, s: 1, lift: 1 };
      };
      let cleared = false;
      const clear = () => {
        if (cleared) return;
        cleared = true;
        chapter.classList.remove("erasing");
        sname.style.removeProperty("clip-path");
        tickPath.style.removeProperty("stroke-dashoffset");
        cache.delete(sname);
        cache.delete(tickPath);
      };
      startAct("sign", (e) => {
        if (e < P) return { pose: toReady(e, P), v: v0 };
        if (e < t1) return { pose: along(g.mx + (g.start[0] + v0 - g.mx) * inOutSine((e - P) / G1)), v: v0 };
        if (e < t2) {
          const u = easeIn((e - t1) / A), v = v0 * (1 - u);
          return { pose: along(g.start[0] + v), v };
        }
        if (A) chapter.classList.remove("erasing");
        if (e < t3) {
          const r = writeEase((e - t2) / B);
          put(sname, "clip-path", `inset(-.3em ${q2(Math.max(0, snW - 2 - r * nw))}px -.3em 0)`);
          return { pose: at([nx + r * nw, ny], -3 + 6 * r + 2 * Math.sin(2 * Math.PI * r * 2)), v: 0 };
        }
        if (e < t4) {
          put(sname, "clip-path", "inset(-.3em 0 -.3em 0)");
          const f = lineEase((e - t3) / C);
          put(tickPath, "stroke-dashoffset", String(q2((1 - f) * 1e3) / 1e3));
          return { pose: at(onTick(f), 3), v: 0 };
        }
        clear();
        if (e < t5) {
          const end = rot(tp[2]), ready = readyPose(), u = inOutSine((e - t4) / G2);
          return { pose: { x: end[0] + (ready.x - end[0]) * u, y: end[1] + (ready.y - end[1]) * u, a: WA(), s: 1, lift: 1 }, v: 0 };
        }
        const pose = homeFrom(e - t5, D);
        return e - t5 >= D || hotTo > 0.5 ? { pose, v: 0, done: true } : { pose, v: 0 };
      });
      act.end = clear;
    }
    function unsignAct(off) {
      const g = G, W = g.hint ? g.hint.w : 0;
      chapter.classList.add("flat");
      const cr = chapter.getBoundingClientRect(), sg = sig.getBoundingClientRect(), mk = snameMark.getBoundingClientRect();
      const px = parseFloat(getComputedStyle(sname).fontSize) || 30;
      chapter.classList.remove("flat");
      const sx = sg.left - cr.left, sw = sg.width, ny = mk.top - cr.top - 0.25 * px;
      const A = UNSIGN_MS, P = Math.min(pickMs(), A), G1 = 100, B = W > 0 ? REWRITE_MS : 0, G2 = 120, D = 360;
      const t1 = A + G1, t2 = t1 + B, t3 = t2 + G2;
      let cleared = false;
      const clear = () => {
        if (cleared) return;
        cleared = true;
        sig.style.removeProperty("clip-path");
        cache.delete(sig);
        off();
      };
      void sx;
      void sw;
      void ny;
      startAct("unsign", (e) => {
        if (e < A) {
          const p = lineEase(e / A);
          put(sig, "clip-path", `inset(-.3em ${q2(p * 100)}% -.3em 0)`);
          return { pose: e < P ? toReady(e, P) : readyPose(), v: 0 };
        }
        clear();
        if (e < t1) return { pose: along(g.mx + (g.start[0] - g.mx) * inOutSine((e - A) / G1)), v: 0 };
        if (e < t2) {
          const v = W * inOutSine((e - t1) / B);
          return { pose: along(g.start[0] + v), v };
        }
        if (e < t3) return { pose: along(g.start[0] + W + (g.mx - g.start[0] - W) * inOutSine((e - t2) / G2)), v: W };
        const pose = homeFrom(e - t3, D);
        return e - t3 >= D || hotTo > 0.5 ? { pose, v: W, done: true } : { pose, v: W };
      });
      act.end = clear;
    }
    const blend = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, a: a.a + (b.a - a.a) * k, s: a.s + (b.s - a.s) * k, lift: a.lift + (b.lift - a.lift) * k });
    let lastV = 0;
    function frame() {
      raf = 0;
      if (!G || !scope.alive) return;
      const now = performance.now(), y = window.scrollY;
      lastFrame = now;
      paintedY = y;
      if (lock && Math.abs(y - lock.y0) > 1 && (y + vh <= G.docTop || y >= G.docBottom)) lock = null;
      const pr = progressNow(now, y);
      lastProg = pr;
      tiltNow = hoverFrom + (hoverTo - hoverFrom) * outCubic(seg(now - hoverAt, 0, HOVER_MS));
      hotK = hotFrom + (hotTo - hotFrom) * seg(now - hotAt, 0, HOT_MS);
      paintPaper(pr.S);
      paintSlashes(pr.T, pr.R);
      const b = basePose(pr.T);
      let pose = b, v = b.v;
      if (pr.T >= 0.98 && hotK > 0) {
        pose = approachPose(hotK);
        const tap = seg(now - hotAt - HOT_MS, 0, 220);
        if (hotTo > 0.5 && tap > 0 && tap < 1) pose.a += 6 * Math.sin(Math.PI * tap);
      }
      if (act) {
        const e = now - act.at, r = act.step(e) || {};
        if (r.pose) pose = blend(act.from, r.pose, inOutSine(Math.min(1, e / BLEND_MS)));
        if (Number.isFinite(r.v)) v = r.v;
        if (r.done) endAct();
      }
      lastV = v;
      paintHint(v);
      placePen(ride(pose));
      if (moving(now)) schedule();
    }
    const moving = (now) => !still && (phase === "timed" || phase === "tween" || Boolean(act) || running.size > 0 || now - hotAt < HOT_MS + 260 || now - hoverAt < HOVER_MS + 20);
    function schedule() {
      if (!raf && scope.alive && !still) raf = requestAnimationFrame(frame);
    }
    scope.add(() => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    });
    function settleNow() {
      if (phase === "timed" || phase === "tween") phase = "done";
      if (act && act.kind !== "walk") {
        act.step(1e9);
        endAct();
      }
      finishAll();
    }
    function paintNow() {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      frame();
    }
    let look = null, blurred = false, sampled = false;
    const activeEl = () => chapter.getRootNode()?.activeElement || null;
    const valueOf = (name) => String(ctrls.find((c) => c.name === name)?.el.value ?? "").trim();
    function syncHot() {
      const a = activeEl();
      const on = look === "focus" || look === "filled" || !look && (a === emailEl || nameEl && a === nameEl || Boolean(valueOf("email")) || Boolean(valueOf("name")));
      const hot = on && !chapter.classList.contains("signed");
      if (hot !== chapter.classList.contains("hot")) {
        chapter.classList.toggle("hot", hot);
        const snapping = chapter.classList.contains("snap") || still;
        hotFrom = snapping ? hot ? 1 : 0 : hotK;
        hotTo = hot ? 1 : 0;
        hotAt = snapping ? -1e9 : performance.now();
        if (snapping) hotK = hotTo;
        schedule();
        if (still) paintNow();
      }
    }
    const emailOk = () => emailEl.value.trim().length > 0 && emailEl.checkValidity();
    function syncAwake() {
      chapter.classList.toggle("awake", look === "filled" || !look && !dlOn && blurred && emailOk());
    }
    scope.listen(fm, "focusin", () => {
      if (!look) touched();
      syncHot();
    });
    scope.listen(fm, "focusout", (event) => {
      if (event.target === emailEl) blurred = true;
      scope.later(() => {
        syncHot();
        syncAwake();
      }, 0);
    });
    scope.listen(fm, "input", () => {
      syncHot();
      syncAwake();
    });
    scope.listen(fm, "change", () => {
      syncHot();
      syncAwake();
    });
    scope.listen(fm, "reset", () => scope.later(() => {
      syncHot();
      syncAwake();
    }, 0));
    if (!still && !narrow && typeof matchMedia === "function" && matchMedia("(hover:hover)").matches) {
      const hover = (on) => {
        hoverFrom = tiltNow;
        hoverTo = on ? tiltHover : tilt;
        hoverAt = performance.now();
        schedule();
      };
      scope.listen(pbox, "pointerenter", () => hover(true));
      scope.listen(pbox, "pointerleave", () => hover(false));
    }
    let recordName = "";
    const snameMark = hide(make("i", "bl"));
    const nameFor = () => {
      const first = valueOf("name").split(/\s+/)[0] || "";
      if (first) return first.slice(0, 24);
      return (valueOf("email").split("@")[0] || "").slice(0, 16);
    };
    function setSigned(on, name, animated) {
      if (on) {
        if (act) endAct();
        sname.textContent = name;
        sname.append(snameMark);
        chapter.classList.add("signed");
        chapter.classList.remove("hot");
        hotFrom = hotTo = hotK = 0;
        if (!animated || still || !G) {
          schedule();
          if (still) paintNow();
          return;
        }
        signAct(name);
        return;
      }
      if (!chapter.classList.contains("signed")) return;
      const off = () => {
        chapter.classList.remove("signed");
        sname.textContent = "";
        syncHot();
      };
      if (act) endAct();
      if (!animated || still || !G) {
        off();
        schedule();
        return;
      }
      unsignAct(off);
    }
    let savedText = "", lastView = null;
    const viewOf = () => look || fm.dataset.formState || "idle";
    function markStatus() {
      const text = stx.textContent.trim();
      const path = !text ? null : text === val("form.sent").trim() ? "form.sent" : text === val("form.failed").trim() ? "form.failed" : text === val("form.demoNote").trim() ? "form.demoNote" : null;
      if (path) stx.dataset.field = path;
      else stx.removeAttribute("data-field");
    }
    const setLabel = (key, animated) => {
      if (lab.dataset.key === key) return;
      const path = `form.${key}`;
      const text = val(path).trim() || (key === "sending" ? "…" : val("form.submit"));
      if (animated && !still && lab.dataset.key) {
        const old = hide(make("span", "lab-old", lab.textContent));
        bwin.append(old);
        animate(old, [{ transform: "none" }, { transform: "translateY(-130%)" }], SWAP_MS, 0, { fill: "forwards", done: () => old.remove() });
        animate(lab, [{ transform: "translateY(130%)" }, { transform: "none" }], SWAP_MS, 0);
      }
      lab.textContent = text;
      lab.dataset.key = key;
      ctx.mark(lab, path);
    };
    const riseStatus = () => {
      if (stx.textContent.trim()) rise(stx, 0, ".6em", STATUS_MS);
    };
    const markBad = (fields, failed) => {
      const named = fields && typeof fields === "object" ? fields : {};
      for (const c of ctrls) {
        const bad = Boolean(named[c.name]) || failed && c.name === "email";
        c.f.classList.toggle("bad", bad);
        if (c.row) c.row.classList.toggle("bad", bad);
      }
    };
    function syncView(animated) {
      const v = viewOf();
      if (v === "download") setDownload(true);
      chapter.dataset.view = v;
      if (!look && ["sending", "sent", "failed", "preview"].includes(v)) touched();
      if (v === "sending" && lastView !== "sending" && !look) recordName = nameFor();
      const wantSigned = v === "sent";
      if (wantSigned && !chapter.classList.contains("signed")) setSigned(true, look ? SAMPLE.sign : recordName || nameFor(), animated && lastView !== null);
      else if (!wantSigned && chapter.classList.contains("signed")) setSigned(false, "", animated && lastView !== null);
      if (v === "sending" && !look && animated && act?.kind !== "walk") walk();
      else if (v !== "sending" && act?.kind === "walk") {
        act = null;
        schedule();
      }
      setLabel(v === "sending" ? "sending" : "submit", animated && (v === "sending" || lastView === "sending"));
      lastView = v;
      markStatus();
      syncHot();
      syncAwake();
      syncTpl();
      schedule();
    }
    if (typeof MutationObserver === "function") {
      const watch = new MutationObserver(() => {
        if (!look) syncView(true);
      });
      watch.observe(fm, { attributes: true, attributeFilter: ["data-form-state", "hidden"] });
      scope.observe(watch);
    }
    function onState(state, detail = {}) {
      if (look) clearLook();
      if (state === "download") {
        setDownload(true);
        syncView(false);
        return;
      }
      syncView(true);
      if (state === "sent") {
        riseStatus();
        markBad(null, false);
      } else if (state === "failed") {
        markBad(detail.fields, true);
        wobble();
        riseStatus();
      } else if (state === "preview") {
        riseStatus();
        markBad(null, false);
      } else if (state === "idle") markBad(null, false);
      markStatus();
      syncTpl();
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
        stx.textContent = val("form.demoNote").trim();
        fm.dataset.formState = "preview";
        onState("preview", { reason: "preview" });
      };
      const onInput = () => {
        if (!["preview", "sent", "failed"].includes(fm.dataset.formState)) return;
        stx.textContent = "";
        fm.dataset.formState = "idle";
        onState("idle");
      };
      fm.addEventListener("submit", onSubmit);
      fm.addEventListener("input", onInput);
      fm.addEventListener("change", onInput);
      return () => {
        fm.removeEventListener("submit", onSubmit);
        fm.removeEventListener("input", onInput);
        fm.removeEventListener("change", onInput);
        delete fm.dataset.formState;
      };
    }
    function clearLook() {
      if (sampled) {
        sampled = false;
        for (const c of ctrls) {
          if (c.el.type === "checkbox") c.el.checked = false;
          else if (c.el.localName === "select") c.el.selectedIndex = 0;
          else c.el.value = "";
        }
      }
      if (hidByLook) {
        hidByLook = false;
        fm.hidden = false;
      }
      if (dlOn && !realDownload && fm.dataset.formState !== "download") setDownload(false);
      if (look) {
        look = null;
        stx.textContent = savedText;
      }
      markBad(null, false);
      syncView(false);
      markStatus();
      syncTpl();
    }
    function applyLook(key) {
      if (act) endAct();
      clearLook();
      if (!key || key === "idle") return;
      snap();
      if (key === "download") {
        setDownload(true);
        if (!fm.hidden) {
          fm.hidden = true;
          hidByLook = true;
        }
        markStatus();
        syncTpl();
        return;
      }
      if (key === "filled") {
        sampled = true;
        emailEl.value = SAMPLE.email;
        if (nameEl) nameEl.value = SAMPLE.name;
        const sel = ctrls.find((c) => c.name === "interest")?.el;
        if (sel && sel.options.length > 1) sel.selectedIndex = 1;
        if (cin) cin.checked = true;
      }
      look = key;
      savedText = stx.textContent;
      stx.textContent = key === "sent" ? val("form.sent") : key === "failed" ? val("form.failed") : "";
      syncView(false);
      if (key === "failed") markBad({ email: "format" }, true);
      markStatus();
      syncTpl();
    }
    let lastEventAt = performance.now(), ticks = 0;
    if (!still) scope.listen(window, "scroll", () => {
      lastEventAt = performance.now();
      schedule();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (G && !still) {
        const near = y + 2 * vh > G.docTop && y - vh < G.docBottom;
        if (y !== paintedY && near && now - lastEventAt > 120) paintNow();
        else if (moving(now) && now - lastFrame > STALL) {
          settleNow();
          paintNow();
        }
        if (++ticks % 4 === 0 && near) {
          const top = chapter.getBoundingClientRect().top + window.scrollY;
          if (Math.abs(top - G.docTop) > 1 || Math.abs(Math.max(0, document.documentElement.scrollHeight - vh) - G.max) > 1) relayout();
        }
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    function relayout() {
      const y = window.scrollY;
      measure();
      restVars();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      paintNow();
    }
    const widthNow = () => host.getBoundingClientRect().width || window.innerWidth;
    scope.listen(window, "resize", () => {
      if (widthNow() < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      let lastW = chapter.clientWidth, lastH = chapter.clientHeight;
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          if (widthNow() < 720 !== narrow) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
        } else if (chapter.clientHeight === lastH) return;
        lastH = chapter.clientHeight;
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
    measure();
    restVars();
    syncView(false);
    snap();
    if (!still) {
      const S0 = seg(window.scrollY, G.s0, G.s1);
      if (S0 > 0) {
        if (memo.has("timed")) phase = "done";
        else {
          phase = "timed";
          phaseAt = performance.now();
          memo.add("timed");
        }
      }
    }
    paintNow();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function posFor(key) {
      const vhNow = window.innerHeight;
      let y;
      if (key === "head") y = docTop(head) - 0.25 * vhNow;
      else if (key === "writing" && G) y = G.t0 + WRITING_T * (G.t1 - G.t0);
      else {
        const top = docTop(pbox), h = pbox.offsetHeight;
        y = h <= vhNow * 0.9 ? top + h / 2 - 0.5 * vhNow : top - 0.05 * vhNow;
        if (["filled", "sent", "failed"].includes(key) && !dlOn) y = Math.min(Math.max(y, docTop(stx) + stx.offsetHeight + 16 - vhNow), docTop(sign) - 0.1 * vhNow);
      }
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vhNow));
      return Math.min(maxScroll(), y);
    }
    function lockTo(T) {
      if (phase === "timed" || phase === "tween") phase = "done";
      if (act) endAct();
      finishAll();
      lock = still ? null : { T, y0: window.scrollY };
      paintNow();
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const actId = preview ? preview[0] : key;
      if (!spanOf(actId)) return null;
      applyLook(preview && key !== "writing" ? key : null);
      lockTo(key === "writing" ? WRITING_T : 1);
      const y = posFor(key);
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      const map = { "form.sent": "sent", "form.failed": "failed", "form.demoNote": null };
      const lk = key in map ? map[key] : /^download\./.test(key) ? "download" : null;
      applyLook(lk);
      lockTo(1);
      let y;
      if (lk) y = posFor(lk);
      else if (/^(form|sheet)\./.test(key)) y = posFor("sheet");
      else y = posFor("head");
      y = Math.min(maxScroll(), Math.max(0, y));
      window.scrollTo({ top: y, behavior: "instant" });
      if (lock) lock.y0 = window.scrollY;
      paintNow();
      return true;
    };
    return { reveal, locate, refresh() {
      relayout();
    } };
  }

  // components/signed-line-waitlist-signup/src/index.js
  var defaults = {
    "eyebrow": "Kiln openings",
    "heading": "Be first to the shelves",
    "intro": "Every firing sells out in a weekend. Leave your email and we'll write when the next kiln opens.",
    "notes": {
      "0": "When the kiln opens, and what's in it",
      "1": "New mug and bowl colours",
      "2": "The odd seconds sale"
    },
    "cta": {
      "text": "See the last firing",
      "link": "#"
    },
    "sheet": {
      "title": "The kiln list",
      "tag": "Next firing · March",
      "signLabel": "Signed",
      "hint": "your name goes here, once you're on the list",
      "footnote": "— Brackwater Pottery"
    },
    "form": {
      "labels": {
        "email": "Your email",
        "name": "First name",
        "interest": "Tell me about",
        "consent": "Yes, you may email me about kiln openings."
      },
      "hints": {
        "email": "you@example.com",
        "name": ""
      },
      "interestHint": "Everything",
      "interests": {
        "0": "Kiln openings",
        "1": "Classes & open studio",
        "2": "Seconds sales",
        "3": "",
        "4": ""
      },
      "consentLinkText": "",
      "consentLink": "",
      "submit": "Add me",
      "sending": "Adding you",
      "sent": "You're on the list. We'll write when the kiln opens.",
      "failed": "Sorry, that didn't go through. Please try again in a moment.",
      "demoNote": "Preview — this form does not send."
    },
    "download": {
      "lead": "To join the list, send us a line:",
      "email": "kiln@brackwaterpottery.example",
      "emailLink": "",
      "subject": "Kiln list",
      "button": "Write to us"
    },
    "style": {
      "ground": "#d9a85a",
      "shade": "#c48f45",
      "surface": "#f6eedf",
      "ink": "#24190f",
      "muted": "#6b5a45",
      "line": "#e2d5bd",
      "line2": "#9a8466",
      "accent": "#4f5a1c",
      "mark": "#f0d77e",
      "danger": "#a3261c",
      "base": "#f6f3ee",
      "text": "#1f1c1a",
      "subtle": "#5f5853",
      "rule": "#ddd5cc",
      "highlight": "#5b6a2a"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 3,
      "tilt": -1.2,
      "showName": true,
      "showInterest": true,
      "showConsent": true,
      "mirror": false
    },
    "font": {
      "display": "",
      "serif": "",
      "body": ""
    }
  };
  var extras = { "textPaths": ["eyebrow", "heading", "intro", "notes.0", "notes.1", "notes.2", "cta.text", "sheet.title", "sheet.tag", "sheet.signLabel", "sheet.hint", "sheet.footnote", "download.lead", "download.email", "download.subject", "download.button", "form.labels.email", "form.labels.name", "form.labels.interest", "form.labels.consent", "form.hints.email", "form.hints.name", "form.interestHint", "form.interests.0", "form.interests.1", "form.interests.2", "form.interests.3", "form.interests.4", "form.consentLinkText", "form.submit", "form.sending", "form.sent", "form.failed", "form.demoNote"] };
  var { tagName, mount } = defineElement({
    tag: "vt-signed-line-waitlist-signup",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "intro", "maxLength": 180 }, { "path": "notes.0", "maxLength": 60 }, { "path": "notes.1", "maxLength": 60 }, { "path": "notes.2", "maxLength": 60 }, { "path": "cta.text", "maxLength": 28 }, { "path": "sheet.title", "maxLength": 30 }, { "path": "sheet.tag", "maxLength": 28 }, { "path": "sheet.signLabel", "maxLength": 12 }, { "path": "sheet.hint", "maxLength": 60 }, { "path": "sheet.footnote", "maxLength": 100 }, { "path": "download.lead", "maxLength": 80 }, { "path": "download.email", "maxLength": 60 }, { "path": "download.subject", "maxLength": 40 }, { "path": "download.button", "maxLength": 20 }, { "path": "form.labels.email", "maxLength": 32, "required": true }, { "path": "form.labels.name", "maxLength": 32, "required": true }, { "path": "form.labels.interest", "maxLength": 32, "required": true }, { "path": "form.labels.consent", "maxLength": 80, "required": true }, { "path": "form.hints.email", "maxLength": 40 }, { "path": "form.hints.name", "maxLength": 40 }, { "path": "form.interestHint", "maxLength": 24 }, { "path": "form.interests.0", "maxLength": 40 }, { "path": "form.interests.1", "maxLength": 40 }, { "path": "form.interests.2", "maxLength": 40 }, { "path": "form.interests.3", "maxLength": 40 }, { "path": "form.interests.4", "maxLength": 40 }, { "path": "form.consentLinkText", "maxLength": 24 }, { "path": "form.submit", "maxLength": 20, "required": true }, { "path": "form.sending", "maxLength": 20 }, { "path": "form.sent", "maxLength": 140, "required": true }, { "path": "form.failed", "maxLength": 140, "required": true }, { "path": "form.demoNote", "maxLength": 80 }],
    links: [{ "path": "cta.link", "maxLength": 600 }, { "path": "form.consentLink", "maxLength": 600 }, { "path": "download.emailLink", "maxLength": 600 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 16 }, { "path": "motion.tilt", "type": "range", "min": -3, "max": 3 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
