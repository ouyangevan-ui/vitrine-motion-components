/*! wordmark-window-zoom · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var WordmarkWindowZoom = (() => {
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

  // components/wordmark-window-zoom/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/wordmark-window-zoom/src/runtime/scope.js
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

  // components/wordmark-window-zoom/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/wordmark-window-zoom/src/runtime/media.js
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
  function buildSlot(scope, entry, path, { className = "", label = "", still: still2 = false, slot = null } = {}) {
    const box = document.createElement("div");
    box.className = className ? `slot ${className}` : "slot";
    box.dataset.mediaPath = path;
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
      if (!still2 && address) node.play()?.catch(() => {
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

  // components/wordmark-window-zoom/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/wordmark-window-zoom/src/runtime/form.js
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

  // components/wordmark-window-zoom/src/runtime/element.js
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

  // components/wordmark-window-zoom/src/runtime/ease.js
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
  var outExpo = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t);
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/wordmark-window-zoom/src/runtime/scroll-progress.js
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
  function pinProgress(scope, track, apply, { smooth = 0, stage = null } = {}) {
    const read = () => {
      const box = track.getBoundingClientRect();
      const travel = box.height - (stage ? stage.offsetHeight : window.innerHeight);
      if (travel <= 0) return box.top <= 0 ? 1 : 0;
      return clamp(-box.top / travel);
    };
    return follow(scope, track, read, apply, smooth);
  }

  // components/wordmark-window-zoom/src/runtime/in-view.js
  function whenInView(scope, element, { amount = 0.2, once = true, margin = "0px", enter, leave } = {}) {
    let inside = false;
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const now = entry.isIntersecting && entry.intersectionRatio >= Math.min(amount, 0.999);
        if (now === inside) continue;
        inside = now;
        if (now) {
          enter?.(entry);
          if (once) stop();
        } else leave?.(entry);
      }
    }, { threshold: [0, amount], rootMargin: margin });
    watcher.observe(element);
    const stop = scope.observe(watcher);
    return { get inside() {
      return inside;
    }, stop };
  }

  // components/wordmark-window-zoom/src/runtime/tween.js
  function animate(scope, element, keyframes, options) {
    const anim = element.animate(keyframes, { fill: "both", ...options });
    scope.animation(anim);
    return anim;
  }

  // components/wordmark-window-zoom/src/pick.js
  var HEADROOM = 1.1;
  var GRID = 640;
  var FINEST = 3;
  function findThroughPoint({ draw, box, stage, span = null }) {
    const grain = Math.min(FINEST, GRID / Math.max(box.width, box.height, 1));
    const rim = 2;
    const cols = Math.ceil(box.width * grain) + rim * 2, rows = Math.ceil(box.height * grain) + rim * 2;
    const sheet = document.createElement("canvas");
    sheet.width = cols;
    sheet.height = rows;
    const pen = sheet.getContext("2d", { willReadFrequently: true });
    if (!pen) return null;
    pen.setTransform(grain, 0, 0, grain, rim - box.x * grain, rim - box.y * grain);
    draw(pen);
    const pixels = pen.getImageData(0, 0, cols, rows).data;
    const depth = new Float32Array(cols * rows), slant = Math.SQRT2;
    for (let row = 1; row < rows - 1; row++) {
      for (let col = 1; col < cols - 1; col++) {
        const at = row * cols + col;
        if (pixels[at * 4 + 3] > 127) depth[at] = Math.min(depth[at - 1] + 1, depth[at - cols] + 1, depth[at - cols - 1] + slant, depth[at - cols + 1] + slant);
      }
    }
    for (let row = rows - 2; row > 0; row--) {
      for (let col = cols - 2; col > 0; col--) {
        const at = row * cols + col;
        if (depth[at]) depth[at] = Math.min(depth[at], depth[at + 1] + 1, depth[at + cols] + 1, depth[at + cols + 1] + slant, depth[at + cols - 1] + slant);
      }
    }
    let best = null;
    for (let row = 1; row < rows - 1; row++) {
      const y = box.y + (row + 0.5 - rim) / grain;
      const tall = Math.max(y, stage.height - y);
      for (let col = 1; col < cols - 1; col++) {
        const steps = depth[row * cols + col];
        if (steps < 1.5) continue;
        const x = box.x + (col + 0.5 - rim) / grain;
        if (span && (x < span.from || x > span.to)) continue;
        const corner = Math.hypot(Math.max(x, stage.width - x), tall);
        const room = (steps - 0.5) / grain;
        if (!best || room / corner > best.room / best.corner) best = { x, y, room, corner };
      }
    }
    return best && { x: best.x, y: best.y, room: best.room, reach: best.corner / best.room * HEADROOM };
  }

  // components/wordmark-window-zoom/src/effect.js
  var PATHS = ["media.0", "media.1", "media.2"];
  var ZOOM_END = 0.56;
  var NOTES = [0, 0.1];
  var NOTE_GAP = 0.02;
  var SHADE = [0.46, 0.6];
  var LINES = [0.56, 0.72];
  var LINE_GAP = 0.06;
  var EXTRAS = [0.74, 0.86];
  var EXTRA_GAP = 0.04;
  var REVEALED = 0.6;
  var TOP = 4e-3;
  var FOLLOW = 80;
  var MAX_REACH = 900;
  var WEIGHT = 800;
  var css = `
.track{position:relative;block-size:calc(var(--screens,3)*100vh);block-size:calc(var(--screens,3)*100svh)}
.stage,.plain{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);container-type:inline-size;background:var(--cover,#14161a);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.stage,.plain{--u:1cqw}}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden}
.pictures{position:absolute;inset:0;will-change:transform}
.pictures .slot{position:absolute;inset:0;opacity:0;transition:opacity .2s linear}
.pictures .slot.is-on{opacity:1}
.cover{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%}
.shade{position:absolute;inset:0;opacity:0;background:linear-gradient(0deg,rgb(0 0 0/.76),rgb(0 0 0/.14) 54%,rgb(0 0 0/.32))}
.shade.is-on{opacity:1}
.note{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;overflow-wrap:anywhere}
.stage .note{position:absolute;max-inline-size:44%}
.stage .note-a{inset-block-start:clamp(18px,calc(3*var(--u)),40px);inset-inline-start:var(--gutter)}
.stage .note-b{inset-block-end:clamp(18px,calc(3*var(--u)),36px);inset-inline-end:var(--gutter);display:flex;align-items:center;gap:10px}
.drip{flex:none;display:block;inline-size:1px;block-size:36px;overflow:hidden;background:rgb(255 255 255/.28)}
.drip i{display:block;block-size:100%;background:var(--accent,#f2b84b)}
.copy{display:flex;align-items:flex-end;justify-content:space-between;gap:clamp(20px,calc(4*var(--u)),72px)}
.stage .copy{position:absolute;inset-inline:var(--gutter);inset-block-end:clamp(22px,4.5vh,56px);pointer-events:none}
.stage .copy.is-live{pointer-events:auto}
.headline{flex:1 1 0;margin:0;min-inline-size:0;font-size:calc(clamp(34px,calc(7.6*var(--u)),132px)*var(--shrink,1));font-weight:800;line-height:1.04;letter-spacing:-.02em}
.line{display:block;overflow:hidden;padding-block:.08em .22em;margin-block:-.08em -.22em}
.line-b{color:var(--accent,#f2b84b)}
.rise{display:block;overflow-wrap:anywhere;will-change:transform}
.aside{flex:0 0 auto;inline-size:min(32ch,38%);min-inline-size:0;display:grid;gap:18px;justify-items:start}
.text{margin:0;font-size:clamp(15px,calc(1.2*var(--u)),19px);line-height:1.5;overflow-wrap:anywhere}
.button{display:inline-block;max-inline-size:100%;padding:.85em 1.5em;border-radius:999px;background:var(--accent,#f2b84b);color:var(--cover,#14161a);font-size:clamp(14px,calc(1.05*var(--u)),16px);font-weight:600;text-decoration:none;overflow-wrap:anywhere}
.button:focus-visible{outline-color:var(--text,#f5f4f0)}
.plain{position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:clamp(28px,6vw,80px);min-block-size:100vh;min-block-size:100svh;padding:clamp(18px,3vw,40px) var(--gutter) clamp(22px,4.5vh,56px)}
.plain-back,.plain-back .slot{position:absolute;inset:0}
.plain-top,.plain-body{position:relative}
.plain-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.plain-top .note{flex:1;min-inline-size:0}
.thumbs{flex:none;display:flex;gap:10px}
.thumbs .slot{inline-size:clamp(84px,calc(15*var(--u)),210px);aspect-ratio:16/10;border-radius:6px}
.word-plain{margin:0 0 .4em;font-size:clamp(22px,calc(3.4*var(--u)),52px);font-weight:800;line-height:1.1;overflow-wrap:anywhere}
.plain-body .note{margin-block-start:clamp(18px,calc(3*var(--u)),36px)}
@media (max-width:760px){
.copy{flex-direction:column;align-items:flex-start}
.headline{flex:0 1 auto}
.aside{flex:none;inline-size:auto;max-inline-size:36ch}
.stage .note{max-inline-size:72%}
}
@container (max-width:760px){
.copy{flex-direction:column;align-items:flex-start}
.headline{flex:0 1 auto}
.aside{flex:none;inline-size:auto;max-inline-size:36ch}
.stage .note{max-inline-size:72%}
}
`;
  var safeLink = (value) => /^(#|\/(?!\/)|https?:\/\/|mailto:|tel:)/i.test(value.trim()) ? value.trim() : "#";
  var glyphs = (text) => typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(text), (part) => part.segment) : Array.from(text);
  function buildCopy({ make, text, config }) {
    const box = make("div", "copy"), headline = make("p", "headline"), aside = make("div", "aside");
    const lines = [], extras2 = [];
    ["headlineA", "headlineB"].forEach((path, index) => {
      if (!config[path]) return;
      const line = make("span", index ? "line line-b" : "line"), rise = text("span", "rise", path);
      line.append(rise);
      headline.append(line);
      lines.push(rise);
    });
    if (config.text) extras2.push(text("p", "text", "text"));
    if (config.button) {
      const button = text("a", "button", "button");
      button.href = safeLink(config.buttonLink);
      extras2.push(button);
    }
    aside.append(...extras2);
    if (lines.length) box.append(headline);
    if (extras2.length) box.append(aside);
    return { box, lines, extras: extras2 };
  }
  function still(context) {
    const { root, config, make, text, slot } = context;
    const block = make("section", "plain"), back = make("div", "plain-back"), top = make("div", "plain-top"), thumbs = make("div", "thumbs"), body = make("div", "plain-body");
    back.append(slot(PATHS[0]), make("div", "shade is-on"));
    thumbs.append(slot(PATHS[1]), slot(PATHS[2]));
    if (config.labelA) top.append(text("p", "note", "labelA"));
    top.append(thumbs);
    body.append(text("h2", "word-plain", "wordmark"), buildCopy(context).box);
    if (config.labelB) body.append(text("p", "note", "labelB"));
    block.append(back, top, body);
    root.append(block);
    return {};
  }
  function moving(context) {
    const { host, root, config, scope, motion, make, text, mark, slot } = context;
    const track = make("section", "track"), stage = make("div", "stage"), pictures = make("div", "pictures");
    const cover = make("canvas", "cover"), shade = make("div", "shade");
    const frames = PATHS.map((path) => slot(path));
    const copy2 = buildCopy(context), notes = [];
    track.style.setProperty("--screens", String(1 + motion.length));
    frames[0].classList.add("is-on");
    pictures.append(...frames);
    cover.setAttribute("aria-hidden", "true");
    mark(cover, "wordmark");
    stage.append(pictures, cover, shade, make("h2", "sr-only", config.wordmark));
    if (config.labelA) notes.push(text("p", "note note-a", "labelA"));
    if (config.labelB) {
      const hint = make("p", "note note-b"), drip = make("span", "drip"), drop = make("i");
      drip.setAttribute("aria-hidden", "true");
      drip.append(drop);
      hint.append(text("span", "", "labelB"), drip);
      notes.push(hint);
      animate(scope, drop, [{ transform: "translateY(-100%)" }, { transform: "translateY(100%)" }], { duration: 1700, iterations: Infinity, easing: "cubic-bezier(.65,0,.35,1)" });
    }
    stage.append(...notes, copy2.box);
    track.append(stage);
    root.append(track);
    const pen = cover.getContext("2d");
    const word = config.wordmark.trim();
    let plan = null, painted = -1;
    const write = (target) => {
      target.font = plan.font;
      target.textAlign = "left";
      target.textBaseline = "alphabetic";
      target.fillStyle = "#000";
      target.fillText(word, plan.x, plan.y);
    };
    function measure() {
      const width = stage.clientWidth, height = stage.clientHeight;
      plan = null;
      painted = -1;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      cover.width = Math.round(width * ratio);
      cover.height = Math.round(height * ratio);
      plan = { width, height, ratio, font: "", x: 0, y: 0, origin: null, reach: 1 };
      if (!word) return;
      const family = getComputedStyle(host).fontFamily || "sans-serif", trial = 200;
      pen.font = `${WEIGHT} ${trial}px ${family}`;
      const ink = pen.measureText(word);
      const wide = ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight, tall = ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent;
      if (!(wide > 0 && tall > 0)) return;
      const fit = Math.min(width * 0.9 / wide, height * 0.6 / tall);
      const box = { x: (width - wide * fit) / 2, y: height * 0.47 - tall * fit / 2, width: wide * fit, height: tall * fit };
      plan.font = `${WEIGHT} ${trial * fit}px ${family}`;
      plan.x = box.x + ink.actualBoundingBoxLeft * fit;
      plan.y = box.y + ink.actualBoundingBoxAscent * fit;
      let span = null;
      if (motion.letter >= 1) {
        const parts = glyphs(word), index = Math.min(parts.length, Math.round(motion.letter)) - 1;
        const left = pen.measureText(parts.slice(0, index).join("")).width, right = pen.measureText(parts.slice(0, index + 1).join("")).width;
        span = { from: plan.x + left * fit, to: plan.x + right * fit };
      }
      const found = span && findThroughPoint({ draw: write, box, stage: plan, span }) || findThroughPoint({ draw: write, box, stage: plan });
      if (!found) return;
      plan.origin = { x: found.x, y: found.y };
      plan.reach = Math.min(found.reach, MAX_REACH);
      host.dataset.through = `${Math.round(found.x)},${Math.round(found.y)},${plan.reach.toFixed(1)}`;
    }
    function fitCopy() {
      copy2.box.style.removeProperty("--shrink");
      const room = stage.clientHeight * 0.84;
      let shrink = 1;
      for (let round = 0; round < 8 && copy2.box.offsetHeight > room && shrink > 0.4; round++) {
        shrink = Math.max(0.4, shrink * Math.min(0.94, Math.sqrt(room / copy2.box.offsetHeight)));
        copy2.box.style.setProperty("--shrink", shrink.toFixed(3));
      }
    }
    function paint(scale) {
      const { width, height, ratio, origin } = plan;
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.globalCompositeOperation = "source-over";
      pen.fillStyle = "#14161a";
      pen.fillStyle = config.style.cover;
      pen.fillRect(0, 0, width, height);
      pen.globalCompositeOperation = "destination-out";
      pen.setTransform(ratio * scale, 0, 0, ratio * scale, ratio * origin.x * (1 - scale), ratio * origin.y * (1 - scale));
      write(pen);
      painted = scale;
    }
    let showing = 0, locked = false, wanted = -1, visible = false, cancelCut = null;
    const show = (index) => {
      if (index === showing) return;
      frames[showing].classList.remove("is-on");
      frames[index].classList.add("is-on");
      showing = index;
    };
    const rest = () => {
      cancelCut?.();
      cancelCut = null;
    };
    const queue = () => {
      rest();
      if (!visible || locked) return;
      cancelCut = scope.later(() => {
        cancelCut = null;
        if (!document.hidden) show((showing + 1) % frames.length);
        queue();
      }, (showing === 0 ? motion.hold : motion.cut) * 1e3);
    };
    const lock = (yes) => {
      if (yes) {
        locked = true;
        rest();
        show(wanted >= 0 ? wanted : 0);
      } else if (locked) {
        locked = false;
        wanted = -1;
        show(0);
        queue();
      }
    };
    function render(progress) {
      const zoom = segment(progress, 0, ZOOM_END);
      if (plan?.origin && zoom < 1) {
        const scale = plan.reach ** zoom ** 1.7;
        if (scale !== painted) paint(scale);
        cover.style.opacity = "1";
      } else cover.style.opacity = "0";
      pictures.style.transform = `scale(${(1.16 - 0.16 * outCubic(zoom)).toFixed(4)})`;
      shade.style.opacity = segment(progress, SHADE[0], SHADE[1]).toFixed(3);
      notes.forEach((node, index) => {
        const gone = segment(progress, NOTES[0] + index * NOTE_GAP, NOTES[1] + index * NOTE_GAP);
        node.style.opacity = (1 - gone).toFixed(3);
        node.style.transform = `translateY(${(-16 * gone).toFixed(1)}px)`;
      });
      copy2.lines.forEach((node, index) => {
        const up = segment(progress, LINES[0] + index * LINE_GAP, LINES[1] + index * LINE_GAP, outExpo);
        node.style.transform = `translateY(${(112 * (1 - up)).toFixed(2)}%)`;
      });
      copy2.extras.forEach((node, index) => {
        const shown = segment(progress, EXTRAS[0] + index * EXTRA_GAP, EXTRAS[1] + index * EXTRA_GAP, outCubic);
        node.style.opacity = shown.toFixed(3);
        node.style.transform = `translateY(${(28 * (1 - shown)).toFixed(1)}px)`;
      });
      copy2.box.classList.toggle("is-live", progress > EXTRAS[0]);
      lock(progress > TOP);
    }
    measure();
    fitCopy();
    scope.add(() => {
      delete host.dataset.through;
    });
    const pin = pinProgress(scope, track, render, { smooth: FOLLOW, stage });
    const relayout = () => {
      measure();
      fitCopy();
      render(pin.value);
    };
    let known = `${stage.clientWidth}x${stage.clientHeight}`;
    const sizeWatch = new ResizeObserver(() => {
      const now = `${stage.clientWidth}x${stage.clientHeight}`;
      if (now === known) return;
      known = now;
      relayout();
    });
    sizeWatch.observe(stage);
    scope.observe(sizeWatch);
    if (document.fonts) scope.listen(document.fonts, "loadingdone", relayout);
    whenInView(scope, track, { amount: 0.02, once: false, enter: () => {
      visible = true;
      queue();
    }, leave: () => {
      visible = false;
      rest();
    } });
    const jump = (to) => {
      const box = track.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + box.top + to * (box.height - stage.offsetHeight), behavior: "instant" });
      pin.refresh();
    };
    scope.listen(copy2.box, "focusin", (event) => {
      if (event.target.matches(":focus-visible") && pin.value < EXTRAS[1] + EXTRA_GAP) jump(1);
    });
    return {
      refresh: relayout,
      reveal(path) {
        wanted = PATHS.indexOf(path);
        jump(REVEALED);
      }
    };
  }
  function setup(context) {
    const canDraw = !context.reduced && Boolean(document.createElement("canvas").getContext?.("2d"));
    return canDraw ? moving(context) : still(context);
  }

  // components/wordmark-window-zoom/src/index.js
  var defaults = {
    "wordmark": "FERN",
    "labelA": "Fern & Field · Landscape design",
    "labelB": "Gardens since 2009",
    "headlineA": "Gardens that",
    "headlineB": "grow on you",
    "text": "We design small gardens, courtyards and roof terraces that look good in every season and don't need a team to keep them that way.",
    "button": "See our gardens",
    "buttonLink": "#",
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221080%22%20viewBox%3D%220%200%201920%201080%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22388.8%22%20r%3D%22172.8%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20712.8000000000001%20C%20422.4%20561.6%2C%20806.4%20626.4%2C%201152%20691.2%20S%201689.6%20583.2%2C%201920%20648%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20864%20C%20576%20756%2C%201152%20972%2C%201920%20820.8%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20960%201080%20C%20998.4000000000001%20993.6%2C%201113.6%20928.8%2C%201190.4%20885.5999999999999%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2227%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221080%22%20viewBox%3D%220%200%201920%201080%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22768%22%20cy%3D%22388.8%22%20r%3D%22172.8%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20712.8000000000001%20C%20422.4%20561.6%2C%20806.4%20626.4%2C%201152%20691.2%20S%201689.6%20583.2%2C%201920%20648%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20864%20C%20576%20756%2C%201152%20972%2C%201920%20820.8%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20960%201080%20C%20998.4000000000001%20993.6%2C%201113.6%20928.8%2C%201190.4%20885.5999999999999%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2227%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221080%22%20viewBox%3D%220%200%201920%201080%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221056%22%20cy%3D%22388.8%22%20r%3D%22172.8%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20712.8000000000001%20C%20422.4%20561.6%2C%20806.4%20626.4%2C%201152%20691.2%20S%201689.6%20583.2%2C%201920%20648%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20864%20C%20576%20756%2C%201152%20972%2C%201920%20820.8%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20960%201080%20C%20998.4000000000001%20993.6%2C%201113.6%20928.8%2C%201190.4%20885.5999999999999%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2227%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "cover": "#14161a",
      "text": "#f5f4f0",
      "accent": "#f2b84b"
    },
    "motion": {
      "length": 2,
      "hold": 2.4,
      "cut": 0.9,
      "letter": 0
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-wordmark-window-zoom",
    defaults,
    fields: [{ "path": "wordmark", "maxLength": 28, "required": true }, { "path": "labelA", "maxLength": 80 }, { "path": "labelB", "maxLength": 48 }, { "path": "headlineA", "maxLength": 48 }, { "path": "headlineB", "maxLength": 48 }, { "path": "text", "maxLength": 280 }, { "path": "button", "maxLength": 40 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1920, "height": 1080, "fit": "cover" }, { "path": "media.1", "width": 1920, "height": 1080, "fit": "cover" }, { "path": "media.2", "width": 1920, "height": 1080, "fit": "cover" }],
    motions: [{ "path": "motion.length", "type": "range", "min": 1, "max": 4 }, { "path": "motion.hold", "type": "range", "min": 0.5, "max": 20 }, { "path": "motion.cut", "type": "range", "min": 0.2, "max": 5 }, { "path": "motion.letter", "type": "range", "min": 0, "max": 28 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
