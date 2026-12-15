/*! spotlight-frames-scatter-index · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SpotlightFramesScatterIndex = (() => {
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

  // components/spotlight-frames-scatter-index/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/spotlight-frames-scatter-index/src/runtime/scope.js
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

  // components/spotlight-frames-scatter-index/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/spotlight-frames-scatter-index/src/runtime/media.js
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

  // components/spotlight-frames-scatter-index/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/spotlight-frames-scatter-index/src/runtime/form.js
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

  // components/spotlight-frames-scatter-index/src/runtime/element.js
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

  // components/spotlight-frames-scatter-index/src/runtime/ease.js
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
  var inOutSine = (t) => 0.5 - Math.cos(Math.PI * t) / 2;
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/spotlight-frames-scatter-index/src/runtime/scroll-progress.js
  function follow(scope, element, read, apply, smooth2) {
    let target = 0, shown = -1, queued = false, stopLoop = null, stopped = false;
    const emit = (value) => {
      if (value === shown) return;
      shown = value;
      apply(value);
    };
    const chase = () => {
      if (stopLoop) return;
      stopLoop = scope.loop((_, delta) => {
        const next = approach(shown < 0 ? target : shown, target, delta, smooth2);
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
      if (smooth2 > 0 && shown >= 0) chase();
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
  function passProgress(scope, element, apply, { smooth: smooth2 = 0 } = {}) {
    const read = () => {
      const box = element.getBoundingClientRect();
      return clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
    };
    return follow(scope, element, read, apply, smooth2);
  }

  // components/spotlight-frames-scatter-index/src/effect.js
  var COUNT = 6;
  var NARROW = 720;
  var SHORT = 520;
  var HAND = 0.4;
  var FRAME = 0.2;
  var RISE = 0.25;
  var STAGGER = 0.12;
  var SPOTS = [[0.06, 0.16], [0.44, 0.1], [0.72, 0.24], [0.18, 0.44], [0.56, 0.5], [0.3, 0.74]];
  var SPOTS_BY = {
    1: [[0.4, 0.3]],
    2: [[0.12, 0.18], [0.58, 0.42]],
    3: [[0.1, 0.16], [0.62, 0.1], [0.34, 0.5]],
    4: [[0.08, 0.18], [0.5, 0.1], [0.24, 0.54], [0.68, 0.44]],
    5: [[0.06, 0.16], [0.44, 0.1], [0.72, 0.26], [0.2, 0.5], [0.56, 0.6]],
    6: SPOTS
  };
  var num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  var viewH = () => document.documentElement.clientHeight || window.innerHeight;
  var px = (n) => `${n.toFixed(1)}px`;
  var fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var smooth = (u) => u * u * (3 - 2 * u);
  var radiusOf = (motion) => clamp(num(motion?.radius, 110), 60, 220);
  var darkOf = (motion) => clamp(num(motion?.dark, 0.94), 0.6, 1);
  var followOf = (motion) => clamp(num(motion?.follow, 0.18), 0.05, 1);
  var ACT_FOCUS = { enter: 0.95, browse: 0.5, handoff: 0.9, leave: 0.05 };
  var PREVIEWS = [
    { id: "names-in", act: "enter", at: 0.95, label: "" },
    { id: "browse", act: "browse", at: 0.5, label: "" },
    { id: "fading-out", act: "handoff", at: 0.9, label: "" }
  ];
  var SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace';
  var DEFAULT_RGB = { ground: [11, 12, 14], light: [242, 241, 238], after: [201, 200, 196], ink: [20, 21, 24] };
  var css = `
:host{--fb:${SANS};--fm:${MONO}}
.stage{position:relative;overflow:hidden;overflow:clip;background:var(--ground,#0b0c0e);color:var(--light,#f2f1ee);font-family:var(--fb)}
.tint{position:absolute;inset:0;background:var(--after,#c9c8c4);opacity:0;pointer-events:none;will-change:opacity}
.inner{position:relative;block-size:var(--H,150vh)}
.head{position:absolute;inset-inline-start:0;inset-block-start:0;display:flex;flex-wrap:wrap;align-items:baseline;gap:.4em .9em;max-inline-size:min(46%,420px);margin:0;
  font-family:var(--fm);font-weight:500;font-size:var(--ms,10px);line-height:1.3;letter-spacing:.14em;text-transform:uppercase}
.kicker{margin:0;overflow-wrap:anywhere}
.count{color:color-mix(in srgb,currentColor 62%,transparent)}
.items{position:absolute;inset:0;margin:0;padding:0;list-style:none}
.cell{position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:var(--fw,288px)}
.proj{display:block;color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
div.proj{cursor:default}
.root .proj:focus-visible{outline:1px solid currentColor;outline-offset:8px}
.frame{position:relative;aspect-ratio:4/3;overflow:hidden;background:var(--ink,#141518)}
.frame>.slot{position:absolute;inset:0}
.frame:has(>.slot.is-picked)::after{content:"";position:absolute;inset:0;z-index:2;outline:3px solid #1f6feb;outline-offset:-3px;pointer-events:none}
.beam{position:absolute;inset-inline-start:0;inset-block-start:0;z-index:1;inline-size:300%;block-size:300%;pointer-events:none;will-change:transform}
.hole,.plug{position:absolute;inset:0;pointer-events:none}
.hole{background:var(--hole-g,none);transform:scale(.7);transition:transform .3s cubic-bezier(.3,.7,.2,1)}
.plug{background:var(--plug-g,none);opacity:1;transition:opacity .3s ease}
.cell.is-lit .hole{transform:scale(var(--ls,1));transition-duration:.25s}
.cell.is-lit .plug{opacity:0;transition-duration:.25s}
.cell.is-slow .hole,.cell.is-slow .plug{transition-duration:.65s}
.line{display:block;block-size:1px;background:color-mix(in srgb,currentColor 25%,transparent);transform-origin:0 50%;transition:background-color .3s ease}
.cell.is-lit .line{background:color-mix(in srgb,currentColor 60%,transparent)}
.cap{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-block-start:9px}
.name{flex:1 1 auto;min-inline-size:0;font-family:var(--fb);font-weight:700;font-size:var(--ns,14px);line-height:1.15;letter-spacing:.03em;text-transform:uppercase;overflow-wrap:anywhere}
.meta{display:flex;flex-direction:column;flex:0 1 auto;max-inline-size:52%;font-family:var(--fm);font-weight:500;font-size:var(--ms,10px);line-height:1.35;
  color:color-mix(in srgb,currentColor 62%,transparent);overflow-wrap:anywhere}
.is-moving .cap,.is-moving .line,.is-moving .head{will-change:transform,opacity}

.is-still .inner{block-size:auto;padding:var(--pad,64px) var(--pad,64px) calc(var(--pad,64px) + var(--band,32px))}
.is-still .head{position:static;max-inline-size:none;margin:0 0 clamp(28px,4vw,56px)}
.is-still .items{position:static;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(36px,5vw,72px) clamp(20px,4vw,64px);max-inline-size:1180px}
.is-still.is-one .items{grid-template-columns:minmax(0,1fr)}
.is-still .cell{position:static;inline-size:auto}
.band{position:absolute;inset-inline:0;inset-block-end:0;block-size:var(--band,32px);background:var(--after,#c9c8c4)}
.is-reduced *,.is-reduced *::before,.is-instant *,.is-instant *::before{transition:none!important}
`;
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, slot, href } = context;
    const str = (path) => String(readAt(config, path) ?? "").trim();
    const has = (path) => Boolean(str(path));
    const still = reduced || viewH() < SHORT;
    const RADIUS = radiusOf(motion), DARK = darkOf(motion), FOLLOW = followOf(motion);
    const fontName = (value) => String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
    const roles = [["--fb", config.font?.body, "body", SANS], ["--fm", config.font?.mono, "mono", MONO]];
    for (const [prop, value, role, stack] of roles) {
      const name = fontName(value);
      host.style.setProperty(prop, name ? `"${name}", var(--site-font-${role}, ${stack})` : `var(--site-font-${role}, ${stack})`);
    }
    scope.add(() => {
      for (const [prop] of roles) host.style.removeProperty(prop);
      delete host.dataset.mode;
      delete host.dataset.act;
      delete host.dataset.lit;
    });
    root.classList.toggle("is-reduced", Boolean(reduced));
    const stage = make("section", "stage");
    const tint = make("div", "tint");
    tint.setAttribute("aria-hidden", "true");
    const inner = make("div", "inner");
    inner.dataset.actBlock = "leave";
    const head = make("div", "head");
    head.dataset.actBlock = "enter";
    if (has("kicker")) {
      const kick = text("p", "kicker", "kicker");
      kick.id = "sfs-kicker";
      stage.setAttribute("aria-labelledby", "sfs-kicker");
      head.append(kick);
    }
    const listed = Math.min(COUNT, Array.isArray(config.projects) ? config.projects.length : COUNT);
    const KS = Array.from({ length: listed }, (_, k) => k).filter((k) => has(`projects.${k}.name`));
    if (motion.count === true && KS.length) head.append(make("span", "count", `(${String(KS.length).padStart(2, "0")})`));
    const list = make("ul", "items");
    list.dataset.actBlock = "browse";
    const cells = KS.map((k) => {
      const base = `projects.${k}`;
      const li = make("li", `cell cell-${k + 1}`);
      const link = href(`${base}.link`);
      const el = make(link ? "a" : "div", `proj proj-${k + 1}`);
      if (link) el.setAttribute("href", link);
      else {
        el.tabIndex = 0;
        el.setAttribute("role", "group");
        el.setAttribute("aria-label", str(`${base}.name`));
      }
      const frame = make("div", "frame");
      const pic = slot(`${base}.media`, { className: "pic" });
      frame.append(pic);
      let beam = null, hole = null, plug = null;
      if (!still) {
        beam = make("div", "beam");
        beam.setAttribute("aria-hidden", "true");
        hole = make("div", "hole");
        plug = make("div", "plug");
        hole.append(plug);
        beam.append(hole);
        frame.append(beam);
      }
      const line = make("span", "line");
      line.setAttribute("aria-hidden", "true");
      const cap = make("div", "cap");
      const name = has(`${base}.name`) ? text("span", "name", `${base}.name`) : null;
      const year = has(`${base}.year`) ? text("span", "year", `${base}.year`) : null;
      const client = has(`${base}.client`) ? text("span", "client", `${base}.client`) : null;
      if (name) cap.append(name);
      if (year || client) {
        const meta = make("span", "meta");
        for (const node of [year, client]) if (node) meta.append(node);
        cap.append(meta);
      }
      el.append(frame, line, cap);
      li.append(el);
      list.append(li);
      return { k, li, el, frame, pic, beam, hole, plug, line, cap, x: 0, top: 0, h: 0, a: 0, b: 0, cx: 0, cy: 0, tx: 0, ty: 0, darkAt: -1e9 };
    });
    const cellOf = (k) => cells.find((c) => c.k === k);
    const last = cells.at(-1);
    if (last) last.li.dataset.actBlock = "handoff";
    inner.append(head, list);
    stage.append(tint, inner);
    root.append(stage);
    const sizes = (W2, narrow2) => {
      stage.style.setProperty("--ns", px(narrow2 ? 15 : clamp(W2 * 14 / 1440, 13, 18)));
      stage.style.setProperty("--ms", px(narrow2 ? 10 : clamp(W2 * 10 / 1440, 10, 12)));
    };
    const topOf = (node) => node.getBoundingClientRect().top + window.scrollY;
    if (still) {
      root.classList.add("is-still");
      host.dataset.mode = "still";
      const band2 = make("div", "band");
      band2.setAttribute("aria-hidden", "true");
      stage.append(band2);
      const place = () => {
        const W2 = root.clientWidth || 1;
        root.classList.toggle("is-one", W2 < 560);
        sizes(W2, W2 < NARROW);
        stage.style.setProperty("--pad", px(Math.max(20, 0.06 * W2)));
        stage.style.setProperty("--band", px(clamp(0.03 * W2, 20, 40)));
      };
      place();
      const watch2 = new ResizeObserver(() => place());
      watch2.observe(root);
      scope.observe(watch2);
      if (!reduced) scope.listen(window, "resize", () => {
        if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
      });
      const blocks = { enter: head, browse: list, handoff: last ? last.li : inner, leave: inner };
      const actOf = Object.fromEntries(PREVIEWS.map((p) => [p.id, p.act]));
      const blockTop = (node) => Math.max(0, topOf(node) - viewH() * 0.1);
      return {
        refresh: place,
        reveal(path) {
          const m = /^projects\.(\d+)\./.exec(path);
          const node = m && cellOf(+m[1]) ? cellOf(+m[1]).li : head;
          window.scrollTo({ top: Math.max(0, topOf(node) - Math.max(16, (viewH() - node.offsetHeight) / 2)), behavior: "instant" });
        },
        locate(id) {
          const node = blocks[actOf[id] || id];
          return node ? blockTop(node) : null;
        },
        setQuality(quality) {
          if (quality !== "static" && host.reduced === true) host.reduced = null;
        }
      };
    }
    const written = /* @__PURE__ */ new Map();
    const write = (node, prop, value) => {
      let store = written.get(node);
      if (!store) {
        store = {};
        written.set(node, store);
      }
      if (store[prop] === value) return;
      store[prop] = value;
      node.style[prop] = value;
    };
    const probe = make("span");
    probe.style.display = "none";
    root.append(probe);
    const rgbOf = (name) => {
      const value = str(`style.${name}`);
      const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value);
      if (m) {
        const h = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
        return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
      }
      probe.style.color = value;
      const got = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(getComputedStyle(probe).color);
      return got ? got.slice(1, 4).map(Number) : DEFAULT_RGB[name];
    };
    const C = { ground: rgbOf("ground"), light: rgbOf("light"), after: rgbOf("after"), ink: rgbOf("ink") };
    const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const STEPS = 20;
    const unsmooth = (y) => 0.5 - Math.sin(Math.asin(clamp(1 - 2 * y, -1, 1)) / 3);
    const PROFILE = [[0, 0]];
    for (let i = 0; i <= STEPS; i++) {
      const a = DARK >= 1 ? i / STEPS : 1 - Math.pow(1 - DARK, i / STEPS);
      PROFILE.push([0.25 + 0.75 * unsmooth(a / DARK), a]);
    }
    const gradients = (rgb) => {
      const c = rgb.join(" ");
      const stop = (alpha, f) => `rgb(${c} / ${clamp(alpha).toFixed(4)}) ${(f * RADIUS).toFixed(2)}px`;
      const hole = PROFILE.map(([f, a]) => stop(a, f));
      const plugs = PROFILE.map(([f, a]) => stop(a >= DARK ? 0 : DARK >= 1 ? 1 : 1 - (1 - DARK) / (1 - a), f));
      return [`radial-gradient(circle at 50% 50%, ${hole.join(", ")})`, `radial-gradient(circle at 50% 50%, ${plugs.join(", ")})`];
    };
    const noHover = typeof matchMedia === "function" && matchMedia("(hover: none)").matches;
    let W = 0, V = viewH(), narrow = false, band = false, lite = false, H = 0, fw = 0, fh = 0, riseEnd = 1;
    const headRise = { a: 0, b: RISE };
    const placeBeam = (c) => {
      if (c.beam) c.beam.style.transform = `translate3d(${px(c.cx - 1.5 * fw)},${px(c.cy - 1.5 * fh)},0)`;
    };
    const measure = () => {
      W = root.clientWidth || 1;
      V = viewH();
      narrow = W < NARROW;
      band = narrow || noHover;
      root.classList.toggle("is-narrow", narrow);
      root.classList.toggle("is-wide", !narrow);
      host.dataset.mode = narrow ? "narrow" : "wide";
      sizes(W, narrow);
      fw = (narrow ? 0.7 : FRAME) * W;
      fh = fw * 0.75;
      stage.style.setProperty("--fw", px(fw));
      const hx = (narrow ? 0.04 : 0.03) * W, hy = narrow ? Math.max(28, 0.07 * W) : 0.03 * W;
      head.style.left = px(hx);
      head.style.top = px(hy);
      const headH = head.offsetHeight, headW = head.offsetWidth;
      const hs = cells.map((c) => c.li.offsetHeight);
      if (narrow) {
        const step = Math.max(40, 0.12 * W);
        let y = hy + headH + Math.max(36, 0.1 * W);
        cells.forEach((c, k) => {
          c.x = (k % 2 ? 0.22 : 0.04) * W;
          c.top = y;
          y += hs[k] + step;
        });
        H = Math.ceil(y - step + Math.max(48, 0.14 * W));
      } else {
        const spots = SPOTS_BY[cells.length] || SPOTS;
        const gap = 28, pad = Math.max(40, 0.04 * W), xs = spots.map(([x]) => x * W), ys = spots.map(([, y]) => y);
        let need = 1.5 * V;
        for (let i = 0; i < cells.length; i++) {
          need = Math.max(need, (hs[i] + pad) / (1 - ys[i]));
          if (xs[i] < hx + headW + gap && xs[i] + fw > hx) need = Math.max(need, (hy + headH + gap) / ys[i]);
          for (let j = 0; j < cells.length; j++) if (ys[j] > ys[i] && Math.abs(xs[i] - xs[j]) < fw + gap) need = Math.max(need, (hs[i] + gap) / (ys[j] - ys[i]));
        }
        H = Math.ceil(need);
        cells.forEach((c, k) => {
          c.x = xs[k];
          c.top = ys[k] * H;
        });
      }
      inner.style.setProperty("--H", px(H));
      cells.forEach((c, k) => {
        c.h = hs[k];
        c.li.style.left = px(c.x);
        c.li.style.top = px(c.top);
      });
      headRise.a = hy / V - 0.02;
      headRise.b = headRise.a + RISE;
      let prev = headRise.a;
      for (const c of [...cells].sort((p, q) => p.top - q.top || p.x - q.x)) {
        c.a = Math.max((c.top + c.cap.offsetTop) / V - 0.02, prev + STAGGER);
        c.b = c.a + RISE;
        prev = c.a;
      }
      const A = actsNow(), look = A.handoff[0] + ACT_FOCUS.handoff * (A.handoff[1] - A.handoff[0]) - 0.01;
      for (const c of cells) if (c.a < look - 0.08 && c.b > look) c.b = look;
      riseEnd = cells.length ? Math.max(...cells.map((c) => c.b)) : headRise.b;
      for (const c of cells) {
        if (lit?.k === c.k && lit.mode !== "pointer") {
          c.tx = fw / 2;
          c.ty = fh / 2;
        }
        if (!lit || lit.k !== c.k) {
          c.cx = c.tx = fw / 2;
          c.cy = c.ty = fh / 2;
        }
        placeBeam(c);
      }
      written.clear();
      tone = -1;
    };
    function actsNow() {
      const h = H / V;
      const e1 = Math.min(1, h);
      const h0 = Math.max(e1 + 0.05, h - HAND), h1 = Math.max(h0 + 0.1, h);
      return { enter: [0, e1], browse: [e1, h0], handoff: [h0, h1], leave: [h1, h1 + 1] };
    }
    let lit = null, pointer = null, keyboard = false, stopLoop = null;
    const tick = (_, delta) => {
      let moving = false;
      const k = lite ? 1 : 1 - Math.pow(1 - FOLLOW, delta / 16.667);
      for (const c of cells) {
        const dx = c.tx - c.cx, dy = c.ty - c.cy;
        if (!dx && !dy) continue;
        if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
          c.cx = c.tx;
          c.cy = c.ty;
        } else {
          c.cx += dx * k;
          c.cy += dy * k;
          moving = true;
        }
        placeBeam(c);
      }
      if (!moving) {
        stopLoop?.();
        stopLoop = null;
      }
    };
    const wake = () => {
      if (!stopLoop) stopLoop = scope.loop(tick);
    };
    const darken = (c) => {
      if (c.li.classList.contains("is-lit")) {
        c.li.classList.remove("is-lit");
        c.darkAt = performance.now();
      }
    };
    const setLit = (k, mode = "", { instant = false, at = null } = {}) => {
      if (instant) root.classList.add("is-instant");
      if (lit && lit.k !== k) darken(cellOf(lit.k));
      if (k < 0 || !cellOf(k)) {
        if (lit && cellOf(lit.k)) darken(cellOf(lit.k));
        lit = null;
        host.dataset.lit = "-1";
      } else {
        const c = cellOf(k);
        const centred = mode !== "pointer" || !at;
        c.tx = centred ? fw / 2 : at.x;
        c.ty = centred ? fh / 2 : at.y;
        if (instant || !c.li.classList.contains("is-lit") && performance.now() - c.darkAt > 320) {
          c.cx = c.tx;
          c.cy = c.ty;
          placeBeam(c);
        }
        c.li.style.setProperty("--ls", mode === "focus" || mode === "reveal" ? "1.6" : "1");
        c.li.classList.toggle("is-slow", mode === "band");
        c.li.classList.add("is-lit");
        lit = { k, mode };
        host.dataset.lit = String(k);
        wake();
      }
      if (instant) {
        void stage.offsetWidth;
        scope.frame(() => scope.frame(() => root.classList.remove("is-instant")));
      }
    };
    const refocus = () => {
      const c = cells.find((item) => item.el.matches(":focus-visible"));
      if (c) setLit(c.k, "focus");
    };
    cells.forEach((c) => {
      const local = (event) => {
        const r = c.frame.getBoundingClientRect();
        return { x: clamp(event.clientX - r.left, 0, fw), y: clamp(event.clientY - r.top, 0, fh) };
      };
      const onPointer = (event) => {
        if (band || event.pointerType === "touch") return;
        pointer = { x: event.clientX, y: event.clientY };
        const at = local(event);
        if (lit?.k === c.k && lit.mode === "pointer") {
          c.tx = at.x;
          c.ty = at.y;
          wake();
        } else setLit(c.k, "pointer", { at });
      };
      scope.listen(c.frame, "pointerenter", onPointer);
      scope.listen(c.frame, "pointermove", onPointer);
      scope.listen(c.frame, "pointerleave", (event) => {
        if (event.pointerType === "touch") return;
        pointer = null;
        if (lit?.k === c.k && lit.mode === "pointer") {
          setLit(-1);
          refocus();
        }
      });
      scope.listen(c.el, "focus", () => {
        if (keyboard || c.el.matches(":focus-visible")) setLit(c.k, "focus");
      });
      scope.listen(c.el, "blur", () => {
        if (lit?.k === c.k && lit.mode === "focus") setLit(-1);
      });
    });
    scope.listen(window, "keydown", () => {
      keyboard = true;
    }, true);
    scope.listen(window, "pointerdown", () => {
      keyboard = false;
    }, true);
    const picked = new MutationObserver(() => {
      if (lit?.mode === "reveal" && !cellOf(lit.k)?.pic.classList.contains("is-picked")) setLit(-1);
    });
    for (const c of cells) picked.observe(c.pic, { attributes: true, attributeFilter: ["class"] });
    scope.observe(picked);
    let s = 0, lastAct = "", tone = -1, toneStep = -1;
    const paintTone = (t) => {
      if (t === tone) return;
      tone = t;
      write(tint, "opacity", fix(t));
      const ink = mix(C.light, C.ink, smooth(segment(t, 0.35, 0.75)));
      write(stage, "color", `rgb(${ink.join(", ")})`);
      const step = Math.round(t * 48);
      if (step !== toneStep) {
        toneStep = step;
        const [holeG, plugG] = gradients(mix(C.ground, C.after, step / 48));
        stage.style.setProperty("--hole-g", holeG);
        stage.style.setProperty("--plug-g", plugG);
      }
    };
    const bandCheck = (box) => {
      if (lit && (lit.mode === "focus" || lit.mode === "reveal")) return;
      let best = -1, dist = Infinity;
      for (const c of cells) {
        const cy = box.top + c.top + fh / 2;
        if (cy < 0.35 * V || cy > 0.65 * V) continue;
        const d = Math.abs(cy - 0.5 * V);
        if (d < dist) {
          dist = d;
          best = c.k;
        }
      }
      const now = lit?.mode === "band" ? lit.k : -1;
      if (best === now) return;
      if (best >= 0) setLit(best, "band");
      else if (now >= 0) setLit(-1);
    };
    const retarget = (box) => {
      const c = cellOf(lit.k);
      const lx = pointer.x - (box.left + c.x), ly = pointer.y - (box.top + c.top);
      if (lx < 0 || ly < 0 || lx > fw || ly > fh) {
        setLit(-1);
        return;
      }
      c.tx = lx;
      c.ty = ly;
      wake();
    };
    const render = () => {
      V = viewH();
      const box = stage.getBoundingClientRect();
      s = (V - box.top) / V;
      const A = actsNow();
      const act = s < A.enter[1] ? "enter" : s < A.browse[1] ? "browse" : s < A.handoff[1] ? "handoff" : "leave";
      if (act !== lastAct) {
        host.dataset.act = act;
        lastAct = act;
      }
      root.classList.toggle("is-moving", s > headRise.a - 0.2 && s < riseEnd + 0.2);
      if (s > 0 && s < A.enter[1]) sample();
      const hp = outCubic(segment(s, headRise.a, headRise.b));
      write(head, "opacity", fix(hp));
      write(head, "transform", hp >= 1 ? "none" : `translate3d(0,${px(14 * (1 - hp))},0)`);
      for (const c of cells) {
        const p = outCubic(segment(s, c.a, c.b));
        write(c.cap, "opacity", fix(p));
        write(c.cap, "transform", p >= 1 ? "none" : `translate3d(0,${px(14 * (1 - p))},0)`);
        const q = lite ? 1 : inOutSine(segment(s, c.a, c.b));
        write(c.line, "transform", q >= 1 ? "none" : `scaleX(${q.toFixed(4)})`);
      }
      paintTone(segment(s, A.handoff[0], A.handoff[1]));
      if (band) bandCheck(box);
      else if (lit?.mode === "pointer" && pointer) retarget(box);
    };
    let sampled = false;
    const setLite = (on) => {
      lite = on;
      root.classList.toggle("is-lite", on);
      written.clear();
      render();
    };
    function sample() {
      if (sampled || lite) return;
      sampled = true;
      let sum = 0, frames = 0, began = 0;
      const stop = scope.loop((time, delta) => {
        if (!began) {
          began = time;
          return;
        }
        sum += delta;
        frames++;
        if (time - began > 1500) {
          stop();
          if (frames && sum / frames > 28) setLite(true);
        }
      });
    }
    measure();
    const progress = passProgress(scope, stage, render, { smooth: 0 });
    const relayout = () => {
      measure();
      render();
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
    const watch = new ResizeObserver(check);
    watch.observe(root);
    scope.observe(watch);
    scope.listen(window, "resize", check);
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    render();
    const scrollFor = (at) => stage.getBoundingClientRect().top + window.scrollY - V + at * V;
    const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
    const position = (id) => {
      V = viewH();
      const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
      const span = actsNow()[name];
      if (!Array.isArray(span) || at === void 0) return null;
      return Math.max(0, scrollFor(span[0] + at * (span[1] - span[0])));
    };
    const locate = (id) => {
      if (lit) setLit(-1, "", { instant: true });
      return position(id);
    };
    const goTo = (top) => {
      window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
      render();
      progress.refresh();
    };
    const cellView = (k) => {
      const want = position("browse"), c = cellOf(k), top = stage.getBoundingClientRect().top + window.scrollY + c.top, m = 0.06 * V;
      const low = top + c.h + m - V, high = top - m;
      return low <= high ? clamp(want, low, high) : high;
    };
    return {
      refresh() {
        known = `${root.clientWidth}x${viewH()}`;
        relayout();
      },
      reveal(path) {
        const m = /^projects\.(\d+)\.(\w+)/.exec(path);
        if (m && cellOf(+m[1])) {
          const k = +m[1];
          goTo(cellView(k));
          if (m[2] === "media") setLit(k, "reveal", { instant: true });
          else if (lit) setLit(-1, "", { instant: true });
          return;
        }
        if (lit) setLit(-1, "", { instant: true });
        goTo(position("names-in"));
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

  // components/spotlight-frames-scatter-index/src/index.js
  var defaults = {
    "kicker": "Latest films",
    "projects": [
      {
        "name": "Salt Flats",
        "year": "2025",
        "client": "An outdoor brand",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "name": "Night Ferry",
        "year": "2025",
        "client": "A cycling club",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "name": "Twelve Rounds",
        "year": "2024",
        "client": "A corner gym",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "name": "High Pasture",
        "year": "2024",
        "client": "A running club",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "name": "The Long Count",
        "year": "2024",
        "client": "A boxing gym",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "name": "Open Water",
        "year": "2023",
        "client": "A swim school",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      }
    ],
    "style": {
      "ground": "#0b0c0e",
      "light": "#f2f1ee",
      "after": "#c9c8c4",
      "ink": "#141518"
    },
    "motion": {
      "radius": 110,
      "dark": 0.94,
      "follow": 0.18,
      "count": false
    },
    "font": {
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-spotlight-frames-scatter-index",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 24 }, { "path": "projects.0.name", "maxLength": 24 }, { "path": "projects.0.year", "maxLength": 8 }, { "path": "projects.0.client", "maxLength": 28 }, { "path": "projects.1.name", "maxLength": 24 }, { "path": "projects.1.year", "maxLength": 8 }, { "path": "projects.1.client", "maxLength": 28 }, { "path": "projects.2.name", "maxLength": 24 }, { "path": "projects.2.year", "maxLength": 8 }, { "path": "projects.2.client", "maxLength": 28 }, { "path": "projects.3.name", "maxLength": 24 }, { "path": "projects.3.year", "maxLength": 8 }, { "path": "projects.3.client", "maxLength": 28 }, { "path": "projects.4.name", "maxLength": 24 }, { "path": "projects.4.year", "maxLength": 8 }, { "path": "projects.4.client", "maxLength": 28 }, { "path": "projects.5.name", "maxLength": 24 }, { "path": "projects.5.year", "maxLength": 8 }, { "path": "projects.5.client", "maxLength": 28 }],
    links: [{ "path": "projects.0.link", "maxLength": 300 }, { "path": "projects.1.link", "maxLength": 300 }, { "path": "projects.2.link", "maxLength": 300 }, { "path": "projects.3.link", "maxLength": 300 }, { "path": "projects.4.link", "maxLength": 300 }, { "path": "projects.5.link", "maxLength": 300 }],
    slots: [{ "path": "projects.0.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "projects.1.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "projects.2.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "projects.3.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "projects.4.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "projects.5.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.radius", "type": "range", "min": 60, "max": 220 }, { "path": "motion.dark", "type": "range", "min": 0.6, "max": 1 }, { "path": "motion.follow", "type": "range", "min": 0.05, "max": 1 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
