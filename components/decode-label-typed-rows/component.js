/*! decode-label-typed-rows · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var DecodeLabelTypedRows = (() => {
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

  // components/decode-label-typed-rows/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/decode-label-typed-rows/src/runtime/scope.js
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

  // components/decode-label-typed-rows/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/decode-label-typed-rows/src/runtime/media.js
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

  // components/decode-label-typed-rows/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/decode-label-typed-rows/src/runtime/form.js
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

  // components/decode-label-typed-rows/src/runtime/element.js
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

  // components/decode-label-typed-rows/src/runtime/in-view.js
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

  // components/decode-label-typed-rows/src/effect.js
  var MAX = 3;
  var NARROW = 760;
  var LAYERS = 6;
  var LABEL_AT = 0.1;
  var TYPE_AT = 0.25;
  var UPPER = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  var LOWER = "abcdefghjkmnpqrstuvwxyz";
  var DIGITS = "0123456789";
  var BLOCKS = "▖▗▘▝▚▞▙▛▜▟";
  var OUT = "cubic-bezier(.16,1,.3,1)";
  var SHAPES = [
    (x) => `polygon(${x(0)} 0,${x(100)} 0,${x(100)} calc(100% - var(--cut)*100%),${x(64)} calc(100% - var(--cut)*100%),${x(56)} 100%,${x(0)} 100%)`,
    (x) => `polygon(${x(0)} calc(var(--cut)*100%),${x(36)} calc(var(--cut)*100%),${x(44)} 0,${x(100)} 0,${x(100)} 100%,${x(0)} 100%)`,
    (x) => `polygon(${x.inset} 0,${x(100)} 0,${x(100)} 100%,${x(0)} 100%,${x(0)} 64%,${x.inset} 56%)`
  ];
  var shapeOf = (k, flip) => {
    const x = (v) => `${flip ? 100 - v : v}%`;
    x.inset = flip ? "calc(100% - var(--cut)*50%)" : "calc(var(--cut)*50%)";
    return SHAPES[k % SHAPES.length](x);
  };
  var css = `
.wrap{--u:1vw;container-type:inline-size;background:var(--ground,#f1efe9);color:var(--ink,#17181a)}
@supports (width:1cqw){.wrap{--u:1cqw}}
.inner{--pad:clamp(16px,calc(4*var(--u)),72px);padding:clamp(56px,calc(8*var(--u)),128px) var(--pad)}
.head{display:grid;gap:clamp(12px,calc(1.4*var(--u)),20px);margin-block-end:clamp(48px,calc(8*var(--u)),128px)}
.mono{font-family:var(--mono-family,ui-monospace,"SFMono-Regular",Menlo,Consolas,"Liberation Mono",monospace)}
.label{margin:0;font-size:clamp(12px,calc(.9*var(--u)),14px);letter-spacing:.08em;line-height:1.4;overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:18ch;font-size:clamp(30px,calc(4.6*var(--u)),72px);font-weight:400;line-height:1.1;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.rows{display:grid;gap:clamp(64px,calc(9*var(--u)),160px)}
.row{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);grid-template-areas:"copy media";column-gap:8%;align-items:center}
.row.flip{grid-template-columns:minmax(0,7fr) minmax(0,4fr);grid-template-areas:"media copy"}
.media{grid-area:media;container-type:inline-size;display:flex;justify-content:flex-end}
.row.flip .media{justify-content:flex-start}
.frame{inline-size:100%;opacity:0;transform:translateY(40px);transition:opacity .9s ${OUT},transform .9s ${OUT}}
@supports (width:1cqw){.frame{inline-size:min(100cqw,calc(75cqw * var(--r,1.3333)))}}
.slot.pic{inline-size:100%;aspect-ratio:var(--r,1.3333);clip-path:var(--shape);--cut:var(--step,.12)}
.slot.pic>img,.slot.pic>video{transform:scale(1.08);transition:transform 1.4s ${OUT}}
.copy{grid-area:copy;display:grid;justify-items:start;gap:clamp(14px,calc(1.4*var(--u)),22px);max-inline-size:36ch}
.tag{display:flex;align-items:center;gap:.8em;margin:0;font-size:clamp(12px,calc(.9*var(--u)),14px);letter-spacing:.08em;line-height:1.4}
.tag>i{flex:none;inline-size:6px;block-size:6px;background:var(--accent,#7a7f87)}
.code{opacity:0;overflow-wrap:anywhere}
.cell{position:relative;display:inline-block;white-space:pre}
.cell>.real{opacity:0}
.cell>.noise{position:absolute;inset:0;display:block;color:var(--accent,#7a7f87);pointer-events:none}
.cell>.noise>b{position:absolute;inset:0;font-weight:inherit;text-align:center;opacity:0}
.cell>.noise>b.is-on{opacity:1}
.cell.ok>.real{opacity:1}
.cell.ok>.noise{opacity:0}
.text{margin:0;font-size:clamp(15px,calc(1.1*var(--u)),18px);line-height:1.6;overflow-wrap:anywhere}
.typed>span{opacity:0}
.typed>span.on{opacity:1}
.typed>span.new{opacity:.35}
.button{position:relative;isolation:isolate;display:inline-block;padding:.75em 1.5em .75em 1.2em;color:var(--ground,#f1efe9);font-size:clamp(12px,calc(.85*var(--u)),14px);letter-spacing:.08em;line-height:1.2;
  text-decoration:none;overflow-wrap:anywhere;opacity:0;transform:translateY(10px);transition:opacity .5s ${OUT},transform .5s ${OUT}}
.button::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--ink,#17181a);clip-path:polygon(0 0,calc(100% - 8px) 0,100% 8px,100% 100%,0 100%)}
.button:focus-visible{outline:2px solid var(--accent,#7a7f87);outline-offset:3px;opacity:1;transform:none}
.row.is-play .frame{opacity:1;transform:none}
.row.is-play .slot.pic>img,.row.is-play .slot.pic>video{transform:none}
.row.is-play .code{opacity:1}
.row.is-done .button,.row.is-told .button{opacity:1;transform:none}
.slim .row,.slim .row.flip{grid-template-columns:minmax(0,1fr);grid-template-areas:"media" "copy";row-gap:clamp(20px,5vw,32px)}
.slim .media{justify-content:center}
.slim .copy{max-inline-size:none}
.snap,.snap *{transition:none!important}

.is-still .frame,.is-still .code,.is-still .button{opacity:1;transform:none}
.is-still .slot.pic>img,.is-still .slot.pic>video{transform:none}
`;
  var seeded = (seed) => () => {
    seed = seed + 1831565813 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  var poolOf = (sign) => {
    if (/[A-Z]/.test(sign)) return UPPER;
    if (/[a-z]/.test(sign)) return LOWER;
    if (/[0-9]/.test(sign)) return DIGITS;
    if (/[\s\p{P}\p{S}]/u.test(sign)) return "";
    return BLOCKS;
  };
  function setup({ root, scope, reduced, motion, config, make, text, mark, slot, ratio }) {
    const count = Math.round(Math.min(MAX, Math.max(2, motion.count)));
    const wrap = make("div", "wrap" + (reduced ? " is-still" : "")), inner = make("div", "inner");
    wrap.style.setProperty("--step", String(motion.cut));
    if (config.label || config.heading) {
      const head = make("header", "head");
      if (config.label) head.append(text("p", "label mono", "label"));
      if (config.heading) head.append(text("h2", "heading", "heading"));
      inner.append(head);
    }
    const list = make("div", "rows");
    const rows = Array.from({ length: count }, (_, k) => {
      const item = config.rows?.[k] || {}, rand = seeded(4021 + k * 977);
      const row = make("article", `row r${k + 1}` + (k % 2 ? " flip" : ""));
      const media = make("div", "media"), frame = make("div", "frame"), pic = slot(`media.${k}`, { className: "pic" });
      const shape = ratio(`media.${k}`);
      if (shape) row.style.setProperty("--r", shape.toFixed(4));
      pic.style.setProperty("--shape", shapeOf(k, k % 2 === 1));
      frame.append(pic);
      media.append(frame);
      const copy2 = make("div", "copy");
      const entry = { row, frame, cells: [], chars: [], typed: -1, flick: -1, done: reduced, start: 0 };
      if (item.tag) {
        const tag = make("p", "tag mono"), dot = make("i");
        dot.setAttribute("aria-hidden", "true");
        if (reduced) tag.append(dot, text("span", "code", `rows.${k}.tag`));
        else {
          const code = mark(make("span", "code"), `rows.${k}.tag`);
          code.setAttribute("aria-hidden", "true");
          for (const sign of Array.from(item.tag)) {
            const cell = make("span", "cell"), real = make("span", "real", sign), pool = poolOf(sign);
            cell.append(real);
            const layers = [];
            if (pool) {
              const noise = make("span", "noise");
              for (let i = 0; i < LAYERS; i++) {
                const glyph = make("b", "", pool[Math.floor(rand() * pool.length)]);
                noise.append(glyph);
                layers.push(glyph);
              }
              cell.append(noise);
            } else cell.classList.add("ok");
            code.append(cell);
            entry.cells.push({ cell, layers, phase: Math.floor(rand() * LAYERS), shown: -1 });
          }
          tag.append(dot, make("span", "sr-only", item.tag), code);
        }
        copy2.append(tag);
      }
      if (item.text) {
        if (reduced) copy2.append(text("p", "text", `rows.${k}.text`));
        else {
          const para = make("p", "text"), typed = mark(make("span", "typed"), `rows.${k}.text`);
          typed.setAttribute("aria-hidden", "true");
          for (const sign of Array.from(item.text)) {
            const one = make("span", "", sign);
            typed.append(one);
            entry.chars.push(one);
          }
          para.append(make("span", "sr-only", item.text), typed);
          copy2.append(para);
        }
      }
      if (item.button) {
        const link = text("a", `button mono b${k + 1}`, `rows.${k}.button`);
        link.href = typeof item.link === "string" && item.link ? item.link : "#";
        copy2.append(link);
      }
      row.append(copy2, media);
      list.append(row);
      return entry;
    });
    inner.append(list);
    wrap.append(inner);
    root.append(wrap);
    const fit = () => wrap.classList.toggle("slim", wrap.clientWidth < NARROW);
    fit();
    const watch = new ResizeObserver(() => scope.frame(fit));
    watch.observe(wrap);
    scope.observe(watch);
    if (reduced) return { refresh: fit };
    const decode = motion.decode, speed = motion.speed, flick = motion.flick / 1e3;
    const labelEnd = (entry) => entry.cells.length ? LABEL_AT + decode : 0;
    const typeEnd = (entry) => TYPE_AT + entry.chars.length / speed;
    const draw = (entry, t) => {
      const n = entry.cells.length, step = Math.floor(Math.max(0, t - LABEL_AT) / flick);
      entry.cells.forEach((one, i) => {
        if (!one.layers.length) return;
        const locked = t >= LABEL_AT + decode * (i + 1) / n;
        one.cell.classList.toggle("ok", locked);
        const show = locked ? -1 : (step + one.phase) % LAYERS;
        if (show !== one.shown) {
          one.layers[one.shown]?.classList.remove("is-on");
          one.layers[show]?.classList.add("is-on");
          one.shown = show;
        }
      });
      if (t >= labelEnd(entry)) entry.row.classList.add("is-told");
      const typed = Math.min(entry.chars.length, Math.max(0, Math.floor((t - TYPE_AT) * speed + 1e-6)));
      if (typed !== entry.typed) {
        const from = Math.max(0, Math.min(typed, entry.typed) - 1), to = Math.max(typed, entry.typed);
        for (let i = from; i < to; i++) {
          entry.chars[i].classList.toggle("on", i < typed - 1 || i === typed - 1 && typed === entry.chars.length);
          entry.chars[i].classList.toggle("new", i === typed - 1 && typed < entry.chars.length);
        }
        entry.typed = typed;
      }
    };
    const finish = (entry) => {
      entry.done = true;
      entry.row.classList.add("is-play", "is-told", "is-done");
      draw(entry, Math.max(labelEnd(entry), typeEnd(entry)) + 1);
    };
    let stop = null;
    const tick = () => {
      const now = performance.now() / 1e3;
      let busy = false;
      for (const entry of rows) {
        if (!entry.start || entry.done) continue;
        const t = now - entry.start;
        if (t >= Math.max(labelEnd(entry), typeEnd(entry))) finish(entry);
        else {
          draw(entry, t);
          busy = true;
        }
      }
      if (!busy && stop) {
        stop();
        stop = null;
      }
    };
    const play = (entry) => {
      if (entry.start || entry.done) return;
      entry.start = performance.now() / 1e3;
      entry.row.classList.add("is-play");
      draw(entry, 0);
      if (!stop) stop = scope.loop(tick);
    };
    for (const entry of rows) {
      const copy2 = entry.row.querySelector(".copy");
      whenInView(scope, copy2, { amount: 0.35, enter: () => play(entry) });
      whenInView(scope, entry.row, { amount: 0.01, margin: "0px 0px -50% 0px", enter: () => play(entry) });
      scope.listen(entry.row, "focusin", () => play(entry));
    }
    return {
      refresh: fit,
      reveal(path) {
        const entry = rows[Number(String(path).split(".")[1])];
        if (!entry) return;
        wrap.classList.add("snap");
        finish(entry);
        void wrap.offsetWidth;
        wrap.classList.remove("snap");
        entry.frame.scrollIntoView({ block: "center", behavior: "instant" });
      }
    };
  }

  // components/decode-label-typed-rows/src/index.js
  var defaults = {
    "label": "What we do",
    "heading": "Three things we do well, and we try not to do much else.",
    "rows": [
      {
        "tag": "Identity",
        "text": "Names, marks and the small rules that keep them consistent wherever they appear, from a shop sign to a favicon.",
        "button": "See identity work",
        "link": "#"
      },
      {
        "tag": "Websites",
        "text": "Fast, careful sites with motion that earns its place, built so your team can update them without calling us.",
        "button": "See websites",
        "link": "#"
      },
      {
        "tag": "Print",
        "text": "Menus, labels, books and posters, set with care and printed by people we have worked with for years.",
        "button": "See print work",
        "link": "#"
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22640%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%221200%22%20viewBox%3D%220%200%201600%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22880.0000000000001%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20352%20624%2C%20672%20696%2C%20960%20768%20S%201408%20648%2C%201600%20720%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20480%20840%2C%20960%201080%2C%201600%20912%20L%201600%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20800%201200%20C%20832%201104%2C%20927.9999999999999%201032%2C%20992%20983.9999999999999%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#f1efe9",
      "ink": "#17181a",
      "accent": "#7a7f87"
    },
    "motion": {
      "count": 3,
      "decode": 1.4,
      "speed": 90,
      "flick": 60,
      "cut": 0.12
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-decode-label-typed-rows",
    defaults,
    fields: [{ "path": "label", "maxLength": 40 }, { "path": "heading", "maxLength": 140 }, { "path": "rows.0.tag", "maxLength": 32 }, { "path": "rows.0.text", "maxLength": 360 }, { "path": "rows.0.button", "maxLength": 28 }, { "path": "rows.1.tag", "maxLength": 32 }, { "path": "rows.1.text", "maxLength": 360 }, { "path": "rows.1.button", "maxLength": 28 }, { "path": "rows.2.tag", "maxLength": 32 }, { "path": "rows.2.text", "maxLength": 360 }, { "path": "rows.2.button", "maxLength": 28 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1600, "height": 1200, "fit": "cover", "resize": true }, { "path": "media.1", "width": 1600, "height": 1200, "fit": "cover", "resize": true }, { "path": "media.2", "width": 1600, "height": 1200, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.count", "type": "range", "min": 2, "max": 3 }, { "path": "motion.decode", "type": "range", "min": 0.3, "max": 3 }, { "path": "motion.speed", "type": "range", "min": 30, "max": 240 }, { "path": "motion.flick", "type": "range", "min": 30, "max": 200 }, { "path": "motion.cut", "type": "range", "min": 0, "max": 0.2 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
