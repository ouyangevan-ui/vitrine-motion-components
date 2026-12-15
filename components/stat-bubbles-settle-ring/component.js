/*! stat-bubbles-settle-ring · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var StatBubblesSettleRing = (() => {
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

  // components/stat-bubbles-settle-ring/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/stat-bubbles-settle-ring/src/runtime/scope.js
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

  // components/stat-bubbles-settle-ring/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/stat-bubbles-settle-ring/src/runtime/media.js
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

  // components/stat-bubbles-settle-ring/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/stat-bubbles-settle-ring/src/runtime/form.js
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

  // components/stat-bubbles-settle-ring/src/runtime/element.js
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

  // components/stat-bubbles-settle-ring/src/runtime/ease.js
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
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/stat-bubbles-settle-ring/src/runtime/scroll-progress.js
  function follow(scope, element, read, apply, smooth) {
    let target = 0, shown = -1, queued = false, stopLoop = null, stopped = false;
    const emit = (value) => {
      if (value === shown) return;
      shown = value;
      apply(value);
    };
    const chase = () => {
      if (stopLoop) return;
      stopLoop = scope.loop((_, delta) => {
        const next = approach(shown < 0 ? target : shown, target, delta, smooth);
        if (Math.abs(next - target) < 5e-4) {
          emit(target);
          stopLoop?.();
          stopLoop = null;
        } else emit(next);
      });
    };
    const measure = () => {
      queued = false;
      if (stopped) return;
      target = read();
      if (smooth > 0 && shown >= 0) chase();
      else emit(target);
    };
    const request = () => {
      if (queued || stopped) return;
      queued = true;
      scope.frame(measure);
    };
    const offScroll = scope.listen(window, "scroll", request, { passive: true });
    const offResize = scope.listen(window, "resize", request);
    const sizeWatch = new ResizeObserver(request);
    sizeWatch.observe(element);
    const offSize = scope.observe(sizeWatch);
    measure();
    return {
      get value() {
        return shown < 0 ? target : shown;
      },
      refresh() {
        target = read();
        shown = -1;
        emit(target);
      },
      stop() {
        stopped = true;
        offScroll();
        offResize();
        offSize();
        stopLoop?.();
        stopLoop = null;
      }
    };
  }
  function passProgress(scope, element, apply, { smooth = 0 } = {}) {
    const read = () => {
      const box = element.getBoundingClientRect();
      return clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
    };
    return follow(scope, element, read, apply, smooth);
  }

  // components/stat-bubbles-settle-ring/src/pile.js
  var DT = 1 / 120;
  var GRAVITY = 2600;
  var E_BALL = 0.22;
  var E_WALL = 0.18;
  var DAMP = 0.996;
  var CONTACT = 0.94;
  var REST_SPEED = 6;
  var REST_TIME = 0.25;
  var BOUNCE_MIN = 60;
  var ITERATIONS = 8;
  var MOUTH = 40 * Math.PI / 180;
  var TILT = 0.02;
  var TILT_MAX = 14;
  var STAT_SIZES = [0.42, 0.34, 0.44, 0.31, 0.38, 0.4, 0.33];
  var PHOTO_SIZE = 0.36;
  var START_X = [-0.28, 0.22, -0.08, 0.3, -0.2, 0.06, 0, 0.14];
  function ringGeometry(W, H, narrow, still = false) {
    const R = narrow ? 0.46 * W : 0.46 * Math.min(W, H);
    const cx = 0.5 * W, cy = narrow && !still ? 0.56 * H : 0.5 * H;
    const shift = Math.max(0.5 * W - R - 0.04 * W, 0.3 * R);
    return { R, cx, cy, shift };
  }
  function ballSizes(R, count, { narrow = false, photo = true, scale = 1, fill = narrow ? 0.62 : 0.5 } = {}) {
    const grow = narrow ? 1.1 : 1;
    const sizes = Array.from({ length: count }, (_, k) => STAT_SIZES[k % STAT_SIZES.length] * R * grow);
    if (photo) sizes.push(PHOTO_SIZE * R * grow);
    const area = sizes.reduce((sum, d) => sum + Math.PI * d * d / 4, 0), room = fill * Math.PI * R * R / 2;
    const fit = area > room ? Math.sqrt(room / area) : 1;
    return sizes.map((d) => d * fit * scale);
  }
  function simulatePile({ R, diameters, gap, H, tilt = true, capAfterLast = 3, maxSeconds = 14 }) {
    const n = diameters.length;
    const r = Float64Array.from(diameters, (d) => d / 2);
    const w = Float64Array.from(r, (v) => 1 / (v * v));
    const x = new Float64Array(n), y = new Float64Array(n), vx = new Float64Array(n), vy = new Float64Array(n);
    const on = new Uint8Array(n), touch = new Uint8Array(n);
    const release = Array.from({ length: n }, (_, i) => Math.round(i * gap / DT));
    const startX = Array.from({ length: n }, (_, i) => R + START_X[i % START_X.length] * R);
    const startY = Array.from({ length: n }, (_, i) => -diameters[i]);
    const g = GRAVITY * H / 900;
    const cosMouth = Math.cos(MOUTH);
    const lastRelease = release[n - 1] || 0;
    const capStep = lastRelease + Math.round(capAfterLast / DT);
    const maxStep = Math.max(capStep, Math.round(maxSeconds / DT));
    const frames = new Float32Array((capStep + 1) * n * 3);
    let calm = 0, settled = -1, step = 0, recorded = -1;
    for (step = 0; step <= maxStep; step++) {
      for (let k = 0; k < n; k++) if (!on[k] && step >= release[k]) {
        on[k] = 1;
        x[k] = startX[k];
        y[k] = startY[k];
        vx[k] = 0;
        vy[k] = 0;
      }
      for (let k = 0; k < n; k++) {
        if (!on[k]) continue;
        vy[k] += g * DT;
        x[k] += vx[k] * DT;
        y[k] += vy[k] * DT;
        touch[k] = 0;
      }
      for (let pass = 0; pass < ITERATIONS; pass++) {
        for (let i = 0; i < n; i++) {
          if (!on[i]) continue;
          for (let j = i + 1; j < n; j++) {
            if (!on[j]) continue;
            const dx = x[j] - x[i], dy = y[j] - y[i], rr = r[i] + r[j], d2 = dx * dx + dy * dy;
            if (d2 >= (rr + 0.5) * (rr + 0.5)) continue;
            const d = Math.sqrt(d2) || 1e-6, nx = d2 ? dx / d : 0, ny = d2 ? dy / d : 1, overlap = rr - d, sum = w[i] + w[j];
            touch[i] = 1;
            touch[j] = 1;
            if (overlap > 0) {
              const push = overlap / sum;
              x[i] -= nx * push * w[i];
              y[i] -= ny * push * w[i];
              x[j] += nx * push * w[j];
              y[j] += ny * push * w[j];
            }
            const rv = (vx[j] - vx[i]) * nx + (vy[j] - vy[i]) * ny;
            if (rv < 0) {
              const e = -rv > BOUNCE_MIN ? E_BALL : 0, J = -(1 + e) * rv / sum;
              vx[i] -= J * w[i] * nx;
              vy[i] -= J * w[i] * ny;
              vx[j] += J * w[j] * nx;
              vy[j] += J * w[j] * ny;
            }
          }
        }
        for (let k = 0; k < n; k++) {
          if (!on[k]) continue;
          const dx = x[k] - R, dy = y[k] - R, d = Math.hypot(dx, dy), limit = R - r[k];
          if (d <= limit - 0.5 || d < 1e-6) continue;
          const ux = dx / d, uy = dy / d;
          if (uy <= -cosMouth) continue;
          touch[k] = 1;
          if (d > limit) {
            x[k] -= ux * (d - limit);
            y[k] -= uy * (d - limit);
          }
          const vn = vx[k] * ux + vy[k] * uy;
          if (vn > 0) {
            const e = vn > BOUNCE_MIN ? E_WALL : 0;
            vx[k] -= (1 + e) * vn * ux;
            vy[k] -= (1 + e) * vn * uy;
          }
        }
      }
      let fastest = 0, all = true;
      for (let k = 0; k < n; k++) {
        if (!on[k]) {
          all = false;
          continue;
        }
        const f = DAMP * (touch[k] ? CONTACT : 1);
        vx[k] *= f;
        vy[k] *= f;
        fastest = Math.max(fastest, Math.hypot(vx[k], vy[k]));
      }
      if (step <= capStep) {
        const base = step * n * 3;
        for (let k = 0; k < n; k++) {
          frames[base + k * 3] = on[k] ? x[k] : startX[k];
          frames[base + k * 3 + 1] = on[k] ? y[k] : startY[k];
          frames[base + k * 3 + 2] = tilt && on[k] ? Math.max(-TILT_MAX, Math.min(TILT_MAX, vx[k] * TILT)) : 0;
        }
        recorded = step;
      }
      calm = all && fastest < REST_SPEED ? calm + DT : 0;
      if (all && calm >= REST_TIME - 1e-9) {
        settled = step;
        break;
      }
    }
    const final = Array.from({ length: n }, (_, k) => ({ x: x[k], y: y[k] }));
    const endStep = settled >= 0 ? Math.min(settled, capStep) : capStep;
    return {
      n,
      R,
      r: Array.from(r),
      frames,
      recorded,
      release,
      final,
      settledAt: settled >= 0 ? settled * DT : null,
      end: endStep * DT,
      blend: settled < 0 || settled > capStep
    };
  }
  function poseAt(sim, t, out = []) {
    const { n, frames, recorded, release, final } = sim;
    const BLEND = 0.3;
    if (t >= sim.end + (sim.blend ? BLEND : 0)) {
      for (let k = 0; k < n; k++) out[k] = { x: final[k].x, y: final[k].y, deg: 0, shown: true };
      return out;
    }
    const at = Math.min(Math.max(0, t), sim.end) / DT, a = Math.min(Math.floor(at), recorded), b = Math.min(a + 1, recorded), f = at - a;
    const mix = sim.blend && t > sim.end ? (t - sim.end) / BLEND : 0;
    for (let k = 0; k < n; k++) {
      const pa = a * n * 3 + k * 3, pb = b * n * 3 + k * 3;
      let px2 = frames[pa] + (frames[pb] - frames[pa]) * f, py = frames[pa + 1] + (frames[pb + 1] - frames[pa + 1]) * f, deg = frames[pa + 2] + (frames[pb + 2] - frames[pa + 2]) * f;
      if (mix > 0) {
        px2 += (final[k].x - px2) * mix;
        py += (final[k].y - py) * mix;
        deg *= 1 - mix;
      }
      out[k] = { x: px2, y: py, deg, shown: at >= release[k] };
    }
    return out;
  }
  var pileTop = (sim) => Math.min(...sim.final.map((p, k) => p.y - sim.r[k]));

  // components/stat-bubbles-settle-ring/src/effect.js
  var NARROW = 720;
  var SHORT = 520;
  var MAX_STATS = 7;
  var num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  var viewH = () => document.documentElement.clientHeight || window.innerHeight;
  var px = (n) => `${n.toFixed(1)}px`;
  var fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var NS = "http://www.w3.org/2000/svg";
  function timeline(motion = {}) {
    const lengths = [["enter", 1], ["close", clamp(num(motion.close, 1), 0.5, 2)], ["drop", clamp(num(motion.hold, 1.2), 0.6, 2.4)], ["leave", 1]];
    let at = 0;
    return lengths.map(([id, length]) => {
      const act = { id, start: at, end: at + length };
      at += length;
      return act;
    });
  }
  var ACT_FOCUS = { enter: 0.95, close: 0.95, drop: 0.6, leave: 0.05 };
  var PREVIEWS = [
    { id: "title-set", act: "enter", at: 0.95, label: "" },
    { id: "ring-closed", act: "close", at: 0.95, label: "" },
    { id: "settled", act: "drop", at: 0.6, label: "" }
  ];
  var RISE = [[0.42, 0.78], [0.5, 0.84], [0.56, 0.9]];
  var CLOSE_RUN = 0.85;
  var PILE_BACK = [0.5, 0.85];
  var LITE_FALL = 0.5;
  var LITE_LIFT = 20;
  var SERIF = '"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Times New Roman","Noto Serif SC","Songti SC",serif';
  var SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
  var css = `
:host{--fd:${SERIF};--fb:${SANS}}
.track{position:relative;block-size:calc(var(--span,3.2)*100vh);block-size:calc(var(--span,3.2)*100svh);background:var(--ground,#14171b)}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;isolation:isolate;
  background:var(--ground,#14171b);color:var(--line,#e3ded5)}
.ring-outer{position:absolute;z-index:1;inset-inline-start:var(--rx,306px);inset-block-start:var(--ry,36px);inline-size:var(--rs,828px);block-size:var(--rs,828px)}
.ring-box,.pile{position:absolute;inset:0}
.ring-box{pointer-events:none}
.half{position:absolute;inset:0;will-change:transform}
.half svg{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible}
.arc{fill:none;stroke:var(--line,#e3ded5);stroke-opacity:.45;stroke-width:1px;vector-effect:non-scaling-stroke}
.pile{will-change:opacity}
.ball{position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:var(--d,150px);block-size:var(--d,150px);border-radius:50%;
  display:grid;place-items:center;text-align:center;will-change:transform}
.c1{background:var(--ball1,#2b3038)}
.c2{background:var(--ball2,#8a8e95)}
.c3{background:var(--ball3,#f0ece5)}
.c4{background:var(--ball4,#c7b597)}
.txt-light{color:var(--light,#f6f3ee)}
.txt-ink{color:var(--ink,#16181c)}
.ball-text{display:flex;flex-direction:column;align-items:center;gap:var(--bg,7px);max-inline-size:100%}
.value{margin:0;font-family:var(--fd);font-weight:400;font-size:var(--vf,48px);line-height:1;letter-spacing:-.02em;white-space:nowrap;
  font-variant-numeric:lining-nums}
.label{margin:0;inline-size:var(--lw,108px);font-family:var(--fb);font-weight:500;font-size:var(--lf,11px);line-height:1.25;letter-spacing:.01em;
  overflow-wrap:normal}
.photo{background:var(--ball2,#8a8e95);overflow:hidden;overflow:clip}
.photo>.slot{position:absolute;inset:0;border-radius:50%}
.head{position:absolute;z-index:2;inset-inline-start:var(--hx,0px);inset-block-start:var(--hy,0px);inline-size:max-content;max-inline-size:var(--tw,540px);
  text-align:center}
.title{margin:0;font-family:var(--fd);font-weight:300;font-size:var(--tsz,86px);line-height:1.04;letter-spacing:-.015em;color:var(--line,#e3ded5);
  overflow-wrap:anywhere;text-wrap:balance}
.ln{display:block;will-change:transform,opacity}
.head.split .l1{margin-block-end:var(--sg,48px)}
.cut{display:block;block-size:0;overflow:hidden;font-size:0;line-height:0}
.sub{margin:var(--g,14px) 0 0;font-family:var(--fb);font-weight:400;font-size:13px;line-height:1.45;letter-spacing:.02em;
  color:color-mix(in srgb,var(--line,#e3ded5) 70%,var(--ground,#14171b));text-wrap:balance;overflow-wrap:anywhere;will-change:transform,opacity}
.head.split .sub{position:absolute;margin:0;inset-block-start:var(--st,0px);inset-inline-start:var(--sx,0px);inline-size:max-content;max-inline-size:var(--tw,540px)}

.is-still .track{block-size:auto}
.is-still .stage{position:relative;block-size:var(--sh,900px)}
.is-still .half,.is-still .ball,.is-still .ln,.is-still .sub,.is-still .pile{will-change:auto}
`;
  var svgEl = (name, attrs = {}) => {
    const el = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    return el;
  };
  var luminance = (value) => {
    const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const hex = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  var contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, mark, slot } = context;
    const gap = clamp(num(motion.gap, 0.16), 0.06, 0.4);
    const tilt = motion.tilt !== false;
    const acts = timeline(motion), act = Object.fromEntries(acts.map((a) => [a.id, a]));
    const still = reduced || viewH() < SHORT;
    const str = (path) => String(readAt(config, path) ?? "");
    const has = (path) => Boolean(str(path).trim());
    const fontName = (value) => String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
    const roles = [["--fd", config.font?.display, "serif", SERIF], ["--fb", config.font?.body, "body", SANS]];
    for (const [prop, value, role, stack] of roles) {
      const name = fontName(value);
      host.style.setProperty(prop, name ? `"${name}", var(--site-font-${role}, ${stack})` : `var(--site-font-${role}, ${stack})`);
    }
    scope.add(() => {
      for (const [prop] of roles) host.style.removeProperty(prop);
      delete host.dataset.mode;
      delete host.dataset.act;
      delete host.dataset.pile;
    });
    const track = make("div", "track"), stage = make("div", "stage");
    const head = make("div", "head");
    head.dataset.actBlock = "enter";
    const rawTitle = str("title");
    let lines = [];
    if (rawTitle.trim()) {
      const title = mark(make("h2", "title"), "title");
      const cut = rawTitle.indexOf("/");
      const before = cut < 0 ? rawTitle : rawTitle.slice(0, cut), after = cut < 0 ? "" : rawTitle.slice(cut + 1);
      if (cut < 0 || !before.trim() || !after.trim()) {
        const l1 = make("span", "ln l1", rawTitle);
        title.append(l1);
        lines = [l1];
      } else {
        const tail = before.match(/\s*$/)[0], lead = after.match(/^\s*/)[0];
        const l1 = make("span", "ln l1", before.slice(0, before.length - tail.length));
        const sep = make("span", "cut", `${tail}/${lead}`);
        sep.setAttribute("aria-hidden", "true");
        const l2 = make("span", "ln l2", after.slice(lead.length));
        title.append(l1, sep, l2);
        lines = [l1, l2];
      }
      head.append(title);
    }
    const sub = has("sub") ? text("p", "sub", "sub") : null;
    if (sub) head.append(sub);
    const split = lines.length === 2 && Boolean(sub);
    head.classList.toggle("split", split);
    const rising = split ? [lines[0], sub, lines[1]] : [...lines, ...sub ? [sub] : []];
    const ringOuter = make("div", "ring-outer"), ringBox = make("div", "ring-box");
    ringOuter.dataset.actBlock = "leave";
    ringBox.dataset.actBlock = "close";
    ringBox.setAttribute("aria-hidden", "true");
    const halves = ["l", "r"].map((side) => {
      const half = make("div", `half half-${side}`), svg = svgEl("svg", { focusable: "false" }), arc = svgEl("path", { class: "arc", d: "M0 0" });
      svg.append(arc);
      half.append(svg);
      ringBox.append(half);
      return { side, half, svg, arc };
    });
    const pile = make("div", "pile");
    pile.dataset.actBlock = "drop";
    const stats = (Array.isArray(config.stats) ? config.stats : []).slice(0, MAX_STATS);
    const lightL = luminance(config.style?.light), inkL = luminance(config.style?.ink);
    const toneOn = (bg) => {
      const b = luminance(bg);
      if (b === null || lightL === null || inkL === null) return "txt-ink";
      return contrast(lightL, b) >= contrast(inkL, b) ? "txt-light" : "txt-ink";
    };
    const shown = stats.map((_, k) => k).filter((k) => has(`stats.${k}.value`));
    const balls = shown.map((k, i) => {
      const tint = i % 4 + 1;
      const el = make("div", `ball stat c${tint} ${toneOn(config.style?.[`ball${tint}`])}`), inner = make("div", "ball-text");
      const value = text("p", "value", `stats.${k}.value`);
      const label = has(`stats.${k}.label`) ? text("p", "label", `stats.${k}.label`) : null;
      if (value) inner.append(value);
      if (label) inner.append(label);
      el.append(inner);
      return { el, inner, value, label };
    });
    const photoEl = make("div", "ball photo");
    photoEl.append(slot("photo.media", { className: "photo-slot" }));
    const all = [...balls, { el: photoEl, inner: null, value: null, label: null }];
    pile.append(...all.map((b) => b.el));
    ringOuter.append(ringBox, pile);
    stage.append(ringOuter, head);
    track.append(stage);
    root.append(track);
    const written = /* @__PURE__ */ new Map();
    const write = (node, prop, value) => {
      let store = written.get(node);
      if (!store) {
        store = {};
        written.set(node, store);
      }
      if (store[prop] === value) return;
      store[prop] = value;
      if (prop.startsWith("--")) node.style.setProperty(prop, value);
      else node.style[prop] = value;
    };
    const set = (name, value) => stage.style.setProperty(name, value);
    let W = 0, H = 0, V = 0, narrow = false, lite = false, geo = { R: 1, cx: 0, cy: 0, shift: 0 }, sim = null, diam = [];
    const placeHead = () => {
      const { R, cx, cy } = geo;
      if (!head.childElementCount) return 0;
      const base = narrow ? Math.max(30, 0.09 * W) : Math.min(0.06 * W, 88);
      set("--tw", px(Math.max(120, Math.min((narrow ? 1.1 : 1.3) * R, W - 32))));
      const limit = cy + (narrow ? -0.12 : 0.02) * R, ceiling = cy - 0.92 * R;
      let size = base, top = 0, h = 0;
      for (let i = 0; i < 14; i++) {
        set("--tsz", px(size));
        const g = clamp(0.16 * size, 8, 16);
        set("--g", px(g));
        if (split) {
          const subH = sub.offsetHeight, above = g + 0.04 * size, below = Math.max(2, g - 0.12 * size);
          set("--sg", px(subH + above + below));
          set("--st", px(lines[0].offsetTop + lines[0].offsetHeight + above));
        }
        h = head.offsetHeight;
        const lead = lines.length ? size * 1.04 : h;
        top = narrow ? cy - 0.5 * R - h / 2 : 0.3 * H - lead / 2;
        top = Math.max(top, ceiling);
        if (top + h <= limit || size <= 0.55 * base) break;
        size *= 0.92;
      }
      if (top + h > limit) top = Math.max(ceiling, limit - h);
      const w = head.offsetWidth;
      set("--hx", px(cx - w / 2));
      set("--hy", px(top));
      if (split) set("--sx", px((w - sub.offsetWidth) / 2));
      return top + h;
    };
    const fitBall = (b, d) => {
      b.el.style.setProperty("--d", px(d));
      if (!b.inner) return;
      const gapPx = clamp(0.045 * d, 3, 9), room = 0.84 * d;
      b.el.style.setProperty("--lw", px((narrow ? 0.8 : 0.72) * d));
      b.el.style.setProperty("--bg", px(gapPx));
      let vf = 0.32 * d;
      if (b.value) {
        b.value.style.setProperty("--vf", px(vf));
        const wide = b.value.scrollWidth;
        if (wide > 0.72 * d) {
          vf = Math.max(0.14 * d, vf * 0.72 * d / wide);
          b.value.style.setProperty("--vf", px(vf));
        }
      }
      if (b.label) {
        const min = narrow ? 7 : 8.5, rows = narrow ? 3 : 2, above = b.value ? b.value.offsetHeight + gapPx : 0;
        let lf = narrow ? 9.5 : 11, over = false;
        b.label.style.overflowWrap = "normal";
        for (let i = 0; i < 12; i++) {
          b.label.style.setProperty("--lf", px(lf));
          const h = b.label.offsetHeight;
          over = b.label.scrollWidth > b.label.clientWidth + 0.5;
          const tall = h > lf * 1.25 * rows + 1 || above + h > room;
          if (!over && !tall || lf <= min) break;
          lf = Math.max(min, lf - 0.5);
        }
        if (over) b.label.style.overflowWrap = "anywhere";
      }
      const total = b.inner.offsetHeight;
      if (b.value && total > room) {
        vf = Math.max(0.14 * d, vf - (total - room));
        b.value.style.setProperty("--vf", px(vf));
      }
    };
    const measure = () => {
      W = stage.clientWidth || root.clientWidth || 1;
      V = viewH();
      narrow = root.clientWidth < NARROW;
      if (still) set("--sh", px(narrow ? Math.round(0.92 * W + 96) : Math.max(560, Math.min(V, 1e3))));
      H = stage.clientHeight || V;
      root.classList.toggle("is-narrow", narrow);
      host.dataset.mode = still ? "still" : narrow ? "narrow" : "pinned";
      geo = ringGeometry(W, H, narrow, still);
      const { R, cx, cy } = geo;
      set("--rx", px(cx - R));
      set("--ry", px(cy - R));
      set("--rs", px(2 * R));
      const box = `0 0 ${(2 * R).toFixed(1)} ${(2 * R).toFixed(1)}`, f = (n) => n.toFixed(1);
      for (const h of halves) {
        h.svg.setAttribute("viewBox", box);
        h.arc.setAttribute("d", `M${f(R)} 0A${f(R)} ${f(R)} 0 0 ${h.side === "l" ? 0 : 1} ${f(R)} ${f(2 * R)}`);
      }
      for (const node of [...lines, ...sub ? [sub] : []]) node.style.transform = "";
      written.clear();
      const bottom = placeHead();
      let scale = 1;
      for (let tries = 0; tries < 7; tries++) {
        diam = ballSizes(R, balls.length, { narrow, photo: true, scale });
        sim = simulatePile({ R, diameters: diam, gap, H, tilt });
        if (!bottom || pileTop(sim) + cy - R >= bottom + 12) break;
        scale *= 0.93;
      }
      all.forEach((b, k) => fitBall(b, diam[k]));
    };
    let state = "idle", playing = null;
    const pose = [];
    const paintBalls = (poses, lift = null) => {
      all.forEach((b, k) => {
        const p = poses[k], r = diam[k] / 2;
        write(b.el, "visibility", p.shown ? "" : "hidden");
        if (!p.shown) return;
        const y = p.y - r - (lift ? lift[k].dy : 0);
        write(b.el, "transform", `translate3d(${px(p.x - r)},${px(y)},0)` + (Math.abs(p.deg) >= 0.05 ? ` rotate(${p.deg.toFixed(2)}deg)` : ""));
        write(b.el, "opacity", lift ? fix(lift[k].o) : "");
      });
    };
    const setState = (next) => {
      state = next;
      host.dataset.pile = next;
    };
    const stopPlay = () => {
      playing?.();
      playing = null;
    };
    const settleNow = () => {
      stopPlay();
      setState("settled");
      paintBalls(poseAt(sim, Infinity, pose));
    };
    const hideNow = () => {
      stopPlay();
      setState("idle");
      write(pile, "opacity", "0");
      write(pile, "visibility", "hidden");
    };
    const startDrop = () => {
      stopPlay();
      setState("dropping");
      const began = performance.now();
      const finalPose = poseAt(sim, Infinity, []);
      const liteEnd = (all.length - 1) * gap * 0.5 + LITE_FALL;
      const tick = () => {
        const t = (performance.now() - began) / 1e3;
        if (lite) {
          const lift = all.map((_, k) => {
            const e = outCubic(clamp((t - k * gap * 0.5) / LITE_FALL));
            return { dy: LITE_LIFT * (1 - e), o: e };
          });
          paintBalls(finalPose.map((p, k) => ({ ...p, shown: lift[k].o > 0 })), lift);
          if (t >= liteEnd) settleNow();
          return;
        }
        paintBalls(poseAt(sim, t, pose));
        if (t >= sim.end + (sim.blend ? 0.3 : 0)) settleNow();
      };
      tick();
      if (state === "dropping") playing = scope.loop(tick);
    };
    if (still) {
      root.classList.add("is-still");
      const place = () => {
        measure();
        written.clear();
        setState("settled");
        paintBalls(poseAt(sim, Infinity, pose));
      };
      place();
      const sizes2 = new ResizeObserver(() => place());
      sizes2.observe(root);
      scope.observe(sizes2);
      if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
        if (scope.alive) place();
      });
      if (document.fonts) scope.listen(document.fonts, "loadingdone", () => place());
      if (!reduced) scope.listen(window, "resize", () => {
        if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
      });
      const topOf = () => stage.getBoundingClientRect().top + window.scrollY;
      const blockTop = (name) => {
        const over = Math.max(0, stage.offsetHeight - viewH());
        return Math.max(0, topOf() + (name === "enter" ? 0 : name === "close" ? over / 2 : over));
      };
      const actOf = Object.fromEntries(PREVIEWS.map((p) => [p.id, p.act]));
      return {
        refresh: place,
        reveal(path) {
          window.scrollTo({ top: blockTop(path === "title" || path === "sub" ? "enter" : "drop"), behavior: "instant" });
        },
        locate(id) {
          const name = actOf[id] || id;
          return act[name] ? blockTop(name) : null;
        },
        setQuality(quality) {
          if (quality !== "static" && host.reduced === true) host.reduced = null;
        }
      };
    }
    track.style.setProperty("--span", String(act.leave.start));
    const actAt = (x) => (acts.find((a) => x < a.end - 4e-3) || acts.at(-1)).id;
    let visible = true, lastS = null;
    const render = (s2) => {
      const actId = actAt(s2);
      if (host.dataset.act !== actId) host.dataset.act = actId;
      const pE = segment(s2, act.enter.start, act.enter.end);
      rising.forEach((node, i) => {
        const [a, b] = RISE[Math.min(i, RISE.length - 1)], e = outCubic(segment(pE, a, b));
        write(node, "opacity", fix(e));
        write(node, "transform", e >= 1 ? "none" : `translate3d(0,${px(16 * (1 - e))},0)`);
      });
      const pC = segment(s2, act.close.start, act.close.end), off = geo.shift * (1 - outCubic(segment(pC, 0, CLOSE_RUN)));
      write(halves[0].half, "transform", off > 0.05 ? `translate3d(${px(-off)},0,0)` : "none");
      write(halves[1].half, "transform", off > 0.05 ? `translate3d(${px(off)},0,0)` : "none");
      if (s2 < act.close.start) {
        if (state !== "idle") hideNow();
      } else if (state === "idle" && s2 >= act.drop.start) {
        const crossed = lastS !== null && lastS < act.drop.start && s2 - lastS < 1;
        if (crossed && visible) startDrop();
        else settleNow();
      }
      const alpha = state === "idle" ? 0 : s2 >= act.drop.start ? 1 : segment(pC, PILE_BACK[0], PILE_BACK[1]);
      write(pile, "opacity", fix(alpha));
      write(pile, "visibility", alpha <= 0 ? "hidden" : "");
      lastS = s2;
    };
    const read = () => clamp((V - track.getBoundingClientRect().top) / Math.max(1, H), 0, act.leave.end + 0.1);
    let s = 0;
    const snap = () => {
      s = read();
      render(s);
    };
    const onScroll = () => {
      s = read();
      if (!visible) {
        if (state === "dropping") settleNow();
        return;
      }
      render(s);
      sample();
    };
    let sampled = false;
    const setLite = (on) => {
      lite = on;
      root.classList.toggle("is-lite", on);
      if (on && state === "dropping") settleNow();
    };
    const sample = () => {
      if (sampled || s < act.close.start || s > act.leave.start) return;
      sampled = true;
      let sum = 0, count = 0, began = 0;
      const stop = scope.loop((time, delta) => {
        if (!began) {
          began = time;
          return;
        }
        sum += delta;
        count++;
        if (time - began > 1500) {
          stop();
          if (count && sum / count > 28) setLite(true);
        }
      });
    };
    measure();
    passProgress(scope, track, onScroll, { smooth: 0 });
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const was = visible;
        visible = entry.isIntersecting;
        if (visible && !was) snap();
        else if (!visible && was && state === "dropping") settleNow();
      }
    }, { rootMargin: "25% 0px" });
    seen.observe(track);
    scope.observe(seen);
    const relayout = () => {
      const was = state;
      stopPlay();
      measure();
      if (was === "idle") hideNow();
      else settleNow();
      snap();
    };
    let known = `${root.clientWidth}x${viewH()}`;
    const check = () => {
      const now = `${root.clientWidth}x${viewH()}`;
      if (now === known) return;
      known = now;
      if (viewH() < SHORT) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    };
    const sizes = new ResizeObserver(check);
    sizes.observe(root);
    scope.observe(sizes);
    scope.listen(window, "resize", check);
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    if (document.fonts) scope.listen(document.fonts, "loadingdone", () => relayout());
    hideNow();
    snap();
    const scrollFor = (at) => track.getBoundingClientRect().top + window.scrollY - V + at * H;
    const within = (name, at) => act[name].start + at * (act[name].end - act[name].start);
    const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
    const arrange = (name) => {
      if (name === "drop" || name === "leave") settleNow();
      else hideNow();
    };
    const locate = (id) => {
      const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
      if (!act[name] || at === void 0) return null;
      arrange(name);
      scope.frame(() => onScroll());
      return Math.max(0, scrollFor(within(name, at)));
    };
    const goTo = (name, at) => {
      arrange(name);
      window.scrollTo({ top: Math.max(0, scrollFor(within(name, at))), behavior: "instant" });
      snap();
    };
    return {
      refresh() {
        known = `${root.clientWidth}x${viewH()}`;
        relayout();
      },
      reveal(path) {
        if (path === "title" || path === "sub") return goTo("enter", ACT_FOCUS.enter);
        goTo("drop", ACT_FOCUS.drop);
      },
      locate,
      setQuality(quality) {
        if (quality === "static") {
          host.reduced = true;
          return;
        }
        setLite(quality === "simplified");
      }
    };
  }

  // components/stat-bubbles-settle-ring/src/index.js
  var defaults = {
    "title": "Why people / come back",
    "sub": "Sample figures, swap in yours",
    "stats": [
      {
        "value": "12",
        "label": "physiotherapists (sample)"
      },
      {
        "value": "4",
        "label": "studios (sample)"
      },
      {
        "value": "9k",
        "label": "patients a year (sample)"
      },
      {
        "value": "96%",
        "label": "would recommend (sample)"
      },
      {
        "value": "18",
        "label": "years in practice (sample)"
      },
      {
        "value": "2 days",
        "label": "to a first visit (sample)"
      }
    ],
    "photo": {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%22800%22%20viewBox%3D%220%200%20800%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22560%22%20width%3D%22800%22%20height%3D%22240%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20272%20240%20L%20400%20240%20C%20416%20320%2C%20512%20368%2C%20496%20480%20C%20480%20560%2C%20416%20592%2C%20336%20592%20C%20256%20592%2C%20192%20560%2C%20176%20480%20C%20160%20368%2C%20256%20320%2C%20272%20240%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20480%20512%20L%20672%20512%20C%20664%20576%2C%20624%20600%2C%20576%20600%20C%20528%20600%2C%20488%20576%2C%20480%20512%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%228%22%2F%3E%3Ccircle%20cx%3D%22624%22%20cy%3D%22192%22%20r%3D%2280%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%22800%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    "style": {
      "ground": "#14171b",
      "line": "#e3ded5",
      "ball1": "#2b3038",
      "ball2": "#8a8e95",
      "ball3": "#f0ece5",
      "ball4": "#c7b597",
      "light": "#f6f3ee",
      "ink": "#16181c"
    },
    "motion": {
      "close": 1,
      "hold": 1.2,
      "gap": 0.16,
      "tilt": true
    },
    "font": {
      "display": "",
      "body": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-stat-bubbles-settle-ring",
    defaults,
    fields: [{ "path": "title", "maxLength": 40 }, { "path": "sub", "maxLength": 60 }, { "path": "stats.0.value", "maxLength": 6 }, { "path": "stats.0.label", "maxLength": 32 }, { "path": "stats.1.value", "maxLength": 6 }, { "path": "stats.1.label", "maxLength": 32 }, { "path": "stats.2.value", "maxLength": 6 }, { "path": "stats.2.label", "maxLength": 32 }, { "path": "stats.3.value", "maxLength": 6 }, { "path": "stats.3.label", "maxLength": 32 }, { "path": "stats.4.value", "maxLength": 6 }, { "path": "stats.4.label", "maxLength": 32 }, { "path": "stats.5.value", "maxLength": 6 }, { "path": "stats.5.label", "maxLength": 32 }],
    links: [],
    slots: [{ "path": "photo.media", "width": 800, "height": 800, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.close", "type": "range", "min": 0.5, "max": 2 }, { "path": "motion.hold", "type": "range", "min": 0.6, "max": 2.4 }, { "path": "motion.gap", "type": "range", "min": 0.06, "max": 0.4 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
