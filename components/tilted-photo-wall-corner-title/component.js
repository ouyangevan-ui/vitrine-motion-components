/*! tilted-photo-wall-corner-title · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TiltedPhotoWallCornerTitle = (() => {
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
  var __toCommonJS = (mod2) => __copyProps(__defProp({}, "__esModule", { value: true }), mod2);

  // components/tilted-photo-wall-corner-title/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/tilted-photo-wall-corner-title/src/runtime/scope.js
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

  // components/tilted-photo-wall-corner-title/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/tilted-photo-wall-corner-title/src/runtime/media.js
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

  // components/tilted-photo-wall-corner-title/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/tilted-photo-wall-corner-title/src/runtime/form.js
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

  // components/tilted-photo-wall-corner-title/src/runtime/element.js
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

  // components/tilted-photo-wall-corner-title/src/layout.js
  var css = `
:host{container-type:inline-size}
.stage{--margin:clamp(24px,4.2cqw,72px);--bottom:7.5%;--title-max:62cqw;--title-size:clamp(56px,8.6cqw,156px);
  position:relative;isolation:isolate;overflow:hidden;width:100%;height:clamp(600px,100svh,1100px);
  background-color:var(--wall-ground,var(--ground));color:var(--wall-light,var(--light));
  font-family:var(--body-face,var(--site-font-body,Arial)),sans-serif;--ink-rgb:27 32 26}
.image-plane,.wash,.act-plane{position:absolute;inset:0}
.image-plane{overflow:hidden;pointer-events:auto}
.stage{border-color:var(--ink) var(--accent) var(--paper) var(--ground);caret-color:var(--light)}
.axis{position:absolute;left:44%;top:46%;transform:rotate(var(--angle));width:0;height:0}
.wall{position:absolute;left:0;top:0;width:0;height:0}
.tile{position:absolute;overflow:hidden;width:var(--tile-width);height:var(--tile-height);border-radius:clamp(4px,.45cqw,8px);
  background-repeat:no-repeat;background-size:cover;background-position:center}
.tile .slot{position:absolute;inset:0;border-radius:inherit}
.tile .slot img:not([src]),.tile .slot img[data-failed]{display:none}
.tile .is-picked{outline:2px solid var(--wall-light);outline-offset:-3px}
.wash{pointer-events:none;background-color:rgb(var(--ink-rgb) / var(--uniform,.3));
  background-image:linear-gradient(to bottom,rgb(var(--ink-rgb) / .45),transparent 120px),
    linear-gradient(to bottom right,transparent,rgb(var(--ink-rgb) / var(--corner,.55)))}
.exit-wash{position:absolute;inset:0;background:var(--wall-ground);opacity:0;pointer-events:none}
.act-plane{pointer-events:none}
.act-plane[data-act-block="rest"]{z-index:0}
.act-plane[data-act-block="enter"],.act-plane[data-act-block="leave"]{z-index:1}
.pause{z-index:2}
.corner{position:absolute;right:var(--margin);bottom:var(--bottom);width:max-content;max-width:var(--title-max);text-align:right}
h1,h2,p{margin:0}
.heading{font-family:var(--serif-face,var(--site-font-serif,"Times New Roman")),Georgia,serif;
  font-size:var(--fitted,var(--title-size));font-weight:300;line-height:.90;letter-spacing:-.015em;
  text-shadow:0 0 36px rgb(var(--ink-rgb) / .4);font-kerning:normal}
.line{display:block;width:max-content;margin-inline-start:auto;white-space:pre}
.kicker,.link{font-weight:500;text-transform:uppercase;overflow-wrap:anywhere}
.kicker{display:flex;justify-content:flex-end;align-items:center;gap:12px;margin:0 0 clamp(14px,1.4cqw,22px) auto;
  width:fit-content;max-width:100%;font-size:clamp(11px,.85cqw,13px);line-height:1.35;letter-spacing:.16em;
  text-shadow:0 1px 6px rgb(var(--ink-rgb) / .85)}
.kicker::before{content:"";flex:0 0 28px;height:1px;background-color:var(--accent);transform:scaleX(var(--rule,1));transform-origin:right}
.copy{position:absolute;left:16%;top:45%;width:fit-content;max-width:min(32ch,30cqw);isolation:isolate;
  font-size:clamp(15px,1.15cqw,18px);line-height:1.4}
.copy::before{content:"";position:absolute;z-index:-1;inset:-13px -18px;background:rgb(var(--ink-rgb) / .86);
  box-shadow:0 0 14px 4px rgb(var(--ink-rgb) / .24);border-radius:2px}
.lede{overflow-wrap:anywhere}
.link{display:block;pointer-events:auto;width:fit-content;max-width:100%;min-height:24px;min-width:24px;
  align-content:center;margin-top:18px;color:inherit;font-size:13px;line-height:1.45;letter-spacing:.12em;
  text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--accent);text-decoration-thickness:1px}
.link:first-child{margin-top:0}
a.link:hover{text-decoration-thickness:2px}
.pause{position:absolute;left:var(--margin);bottom:var(--bottom);width:44px;height:44px;border-radius:50%;display:grid;
  place-items:center;cursor:pointer;color:inherit;border:1px solid color-mix(in srgb,currentColor 60%,transparent);
  background:rgb(var(--ink-rgb) / .65);padding:0}
.pause[hidden],.pause i[hidden]{display:none}
.pause-bars{width:10px;height:12px;border-inline:3px solid currentColor}
.play-arrow{width:0;height:0;margin-left:2px;border-block:6px solid transparent;border-left:9px solid currentColor}
@container(max-width:719.98px){
  .stage{--margin:20px;--bottom:calc(7% + env(safe-area-inset-bottom,0px));--title-max:calc(100cqw - 40px);
    --title-size:clamp(42px,13.5cqw,72px);height:clamp(640px,100svh,960px)}
  .stage:has(.pause:not([hidden])){--title-max:calc(100cqw - 96px)}
  .axis{left:40%;top:48%}
  .wash{background-image:linear-gradient(to bottom,rgb(var(--ink-rgb) / .62),transparent 40%),
    linear-gradient(to top,rgb(var(--ink-rgb) / var(--foot,.70)),transparent 45%)}
  .copy{left:20px;top:max(96px,14%);max-width:calc(100cqw - 64px);font-size:15px}
  .copy::before{inset:-11px -12px}
  .link{margin-top:14px}
  .line,.kicker{min-width:min-content;overflow-wrap:normal;word-break:normal;hyphens:manual}
  .kicker{margin-bottom:12px;background-color:var(--wall-ground);box-shadow:0 0 0 4px var(--wall-ground)}
}
@media(max-height:519.98px){.stage{height:520px}}
@media print{
  .pause{display:none!important}.tile,.line,.kicker,.copy,.wall,.corner{opacity:1!important;clip-path:none!important}
  .line,.kicker,.copy,.corner,.wall,.tile{transform:none!important}.exit-wash{opacity:0!important}
  .stage{print-color-adjust:exact}
}
`;

  // components/tilted-photo-wall-corner-title/src/wall.js
  var clamp = (x, min, max) => Math.max(min, Math.min(max, x));
  var mod = (x, n) => (x % n + n) % n;
  var cubic = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
  var revealEase = Array.from({ length: 257 }, (_, i) => {
    if (i === 0 || i === 256) return i / 256;
    let lo = 0, hi = 1;
    for (let n = 0; n < 12; n++) {
      const mid = (lo + hi) / 2;
      if (cubic(mid, 0.2, 0.2) < i / 256) lo = mid;
      else hi = mid;
    }
    return cubic((hi + lo) / 2, 0.7, 1);
  });
  function photoIndex(column, row, count) {
    const rise = count % 5 === 0 ? 4 : 5;
    let across = 3;
    while (count > 3 && [0, rise, -rise].some((delta) => mod(across + delta, count) === 0)) across++;
    return mod(across * column + rise * row, count);
  }
  function gridSize(width, height, travel) {
    const narrow = width < 720;
    const w = narrow ? clamp(width * 0.4, 128, 180) : clamp(width * 0.2, 180, 340);
    const h = w * 4 / 3;
    const gap = narrow ? 12 : clamp(width * 0.018, 14, 28);
    const pitchX = w + gap, pitchY = h + gap;
    const diameter = 2 * Math.hypot(width * (narrow ? 0.6 : 0.56), height * (narrow ? 0.52 : 0.54));
    const cols = Math.ceil(diameter / pitchX) + 2;
    const rows = Math.ceil((diameter + 2 * travel * height) / pitchY) + 3;
    return { w, h, pitchX, pitchY, cols, rows };
  }
  function createWall(ctx, layer, photos) {
    const { make, motion } = ctx;
    let grid, cells = [], lastCycle, shiftColumn = 0, shiftRow = 0, focusY = 0;
    let offset = 0, remainder = 0, selected = -1, lastFront = null;
    const radians = motion.angle * Math.PI / 180, cos = Math.cos(radians), sin = Math.sin(radians);
    let W, H, originX, originY;
    const canonical = [];
    function nearest(index) {
      let best, distance = Infinity;
      for (const cell of cells) {
        if (cell.index !== index) continue;
        const d = cell.x ** 2 + (cell.y + remainder) ** 2;
        if (d < distance) {
          distance = d;
          best = cell;
        }
      }
      return best;
    }
    function assign(cycle) {
      for (const cell of cells) {
        const column = cell.c + shiftColumn;
        cell.y = (cell.r + mod(column, 2) / 2) * grid.pitchY;
        cell.index = photoIndex(column, cell.r - cycle + shiftRow, photos.length);
        const photo = photos[cell.index];
        const style = cell.node.style;
        style.top = cell.y - grid.h / 2 + "px";
        style.backgroundImage = photo.background;
        style.backgroundPosition = photo.image.style.objectPosition;
        style.backgroundSize = photo.image.style.objectFit;
        const tone = 0.96 + 0.08 * (mod(cell.index * 7, 9) / 8);
        style.backgroundColor = "rgb(" + [94, 90, 82].map((v) => Math.round(v * tone)).join(" ") + ")";
        cell.node.dataset.slot = photo.path;
      }
      photos.forEach((photo, index) => {
        const cell = nearest(index);
        if (!cell) return;
        cell.node.append(photo.slot);
        cell.node.style.backgroundImage = "none";
        photo.slot.classList.toggle("is-picked", index === selected);
        canonical[index] = cell;
      });
      lastCycle = cycle;
      lastFront = null;
    }
    function move(next) {
      offset = next;
      const full = offset + focusY;
      const cycle = Math.round(full / grid.pitchY);
      remainder = full - cycle * grid.pitchY;
      if (cycle !== lastCycle) assign(cycle);
      layer.style.transform = "translate3d(0," + remainder.toFixed(3) + "px,0)";
    }
    function resize(width, height) {
      W = width;
      H = height;
      originX = width * (width < 720 ? 0.4 : 0.44);
      originY = height * (width < 720 ? 0.48 : 0.46);
      grid = gridSize(width, height, motion.travel);
      layer.style.setProperty("--tile-width", grid.w + "px");
      layer.style.setProperty("--tile-height", grid.h + "px");
      const fragment = document.createDocumentFragment();
      cells = [];
      for (let j = 0; j < grid.cols; j++) {
        const c = j - Math.floor(grid.cols / 2), x = c * grid.pitchX;
        for (let i = 0; i < grid.rows; i++) {
          const r = i - Math.floor(grid.rows / 2);
          const node = make("div", "tile");
          node.style.left = x - grid.w / 2 + "px";
          cells.push({ c, r, x, node });
          fragment.append(node);
        }
      }
      layer.replaceChildren(fragment);
      lastCycle = null;
      move(offset);
      if (selected >= 0) focus(selected);
    }
    function unfold(t, simple) {
      const front = simple ? 1 : clamp((t + 0.85) / 0.6, 0, 1);
      layer.style.opacity = simple ? clamp((t + 0.8) / 0.5, 0, 1) : 1;
      if (front === lastFront && (front === 0 || front === 1)) return;
      lastFront = front;
      for (const cell of cells) {
        let p = front;
        if (front > 0 && front < 1) {
          const y = cell.y + remainder;
          const xScreen = originX + cos * cell.x - sin * y, yScreen = originY + sin * cell.x + cos * y;
          const distance = clamp(((W - xScreen) * Math.abs(sin) + (H - yScreen) * cos) / (W * Math.abs(sin) + H * cos), 0, 1);
          p = clamp((front - 0.8 * distance) / 0.2, 0, 1);
          p = revealEase[Math.round(p * 256)];
        }
        cell.node.style.opacity = p === 1 ? "" : p.toFixed(3);
        cell.node.style.transform = p === 1 ? "" : "scale(" + (0.94 + 0.06 * p).toFixed(4) + ")";
      }
    }
    function focus(index) {
      const target = nearest(index);
      if (!target) return;
      const globalRow = target.r - lastCycle + shiftRow;
      shiftColumn += target.c;
      shiftRow = globalRow;
      focusY = -offset - mod(shiftColumn, 2) * grid.pitchY / 2;
      selected = index;
      lastCycle = null;
      move(offset);
    }
    function clear() {
      if (selected < 0) return;
      selected = -1;
      shiftColumn = shiftRow = focusY = 0;
      lastCycle = null;
      move(offset);
    }
    function refreshPhotos() {
      lastCycle = null;
      move(offset);
    }
    return { resize, move, unfold, focus, clear, refreshPhotos, cell: (i) => canonical[i]?.node };
  }

  // components/tilted-photo-wall-corner-title/src/shade.js
  var linear = Array.from({ length: 256 }, (_, i) => {
    const v = i / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  var lum = ([r, g, b]) => 0.2126 * linear[Math.round(r)] + 0.7152 * linear[Math.round(g)] + 0.0722 * linear[Math.round(b)];
  var mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  var rgb = (hex, fallback) => {
    const value = /^#[0-9a-f]{6}$/i.test(hex) ? hex : fallback;
    return [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));
  };
  function pushAway(colour, target, condition) {
    for (let step = 0; step < 100; step++) {
      const candidate = mix(colour, target, step / 100);
      if (condition(lum(candidate))) return candidate;
    }
    return target;
  }
  function palette(style, theme) {
    const ink = rgb(style.ink, "#1b201a"), paper = rgb(style.paper, "#efe6d3");
    const darker = lum(ink) < lum(paper) ? ink : paper;
    const brighter = darker === ink ? paper : ink;
    const light = pushAway(
      theme ? brighter : rgb(style.light, "#efe6d3"),
      [255, 255, 255],
      (l) => l >= (theme ? 0.7 : 0.45)
    );
    const ground = pushAway(
      theme ? darker : rgb(style.ground, "#1b201a"),
      [0, 0, 0],
      (l) => (lum(light) + 0.05) / (l + 0.05) >= (theme ? 15 : 7)
    );
    return { light, ground };
  }
  async function photoBrightness(photo) {
    const img = photo.image;
    if (!img.getAttribute("src")) return lum([98, 94, 85]);
    try {
      await img.decode();
    } catch {
      img.dataset.failed = "";
      photo.background = "none";
      return lum([98, 94, 85]);
    }
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 48;
      canvas.height = 64;
      const g = canvas.getContext("2d", { willReadFrequently: true });
      g.fillStyle = "#5e5a52";
      g.fillRect(0, 0, 48, 64);
      const scale = (img.style.objectFit === "contain" ? Math.min : Math.max)(48 / img.naturalWidth, 64 / img.naturalHeight);
      const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
      const [fx, fy] = img.style.objectPosition.split(/\s+/).map((p) => parseFloat(p) / 100);
      g.drawImage(img, (48 - w) * fx, (64 - h) * fy, w, h);
      const pixels = g.getImageData(0, 0, 48, 64).data;
      const samples = new Float32Array(pixels.length / 4);
      for (let i = 0; i < samples.length; i++) samples[i] = lum(pixels.subarray(i * 4, i * 4 + 3));
      return samples.sort()[Math.floor(samples.length * 0.85)];
    } catch {
      return null;
    }
  }
  function setShade(stage, motion, colours, brightest, zones, width, height) {
    const tint = motion.tint / 100, strength = motion.imageShade / 100;
    const ink = lum(colours.ground), text = lum(colours.light);
    const narrow = width < 720;
    const depth = (s2) => ({ corner: Math.min(0.92, 0.55 + 0.32 * s2), foot: Math.min(0.92, 0.7 + 0.18 * s2), even: Math.min(0.9, 0.55 * s2) });
    function readable(s2) {
      const { corner: corner2, foot: foot2, even: even2 } = depth(s2);
      return zones.every(({ x, y, bottom, ratio, plate }) => {
        const edge = narrow ? foot2 * Math.max(0, (y / height - 0.55) / 0.45) : corner2 * (x / width + y / height) / 2;
        const header = narrow ? 0.62 * Math.max(0, 1 - bottom / height / 0.4) : 0.45 * Math.max(0, 1 - bottom / 120);
        const visible = (1 - tint) * (1 - even2) * (1 - edge) * (1 - header) * (1 - plate);
        return (text + 0.05) / (ink + visible * (brightest - ink) + 0.05) >= ratio;
      });
    }
    let low = 0, high = 1.68;
    if (brightest !== null && readable(0)) high = 0;
    else if (brightest !== null) {
      for (let i = 0; i < 12; i++) {
        const mid = (high + low) / 2;
        if (readable(mid)) high = mid;
        else low = mid;
      }
    }
    const s = brightest === null ? 1.4 * strength : Math.min(1.4 * strength, high * (0.55 + 0.5 * strength));
    const { even, corner, foot } = depth(s);
    stage.style.setProperty("--uniform", 1 - (1 - tint) * (1 - even));
    stage.style.setProperty("--corner", corner);
    stage.style.setProperty("--foot", foot);
  }

  // components/tilted-photo-wall-corner-title/src/effect.js
  var wallApis = /* @__PURE__ */ new WeakMap();
  var clamp2 = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  var smooth = (p) => 1 - (1 - clamp2(p)) ** 3;
  var rgb2 = (channels) => "rgb(" + channels.join(" ") + ")";
  function setup(ctx) {
    const { make, text, mark, root, config, motion, scope } = ctx;
    const stage = make("section", "stage");
    const imagePlane = mark(make("div", "image-plane"), "a11y.wall");
    imagePlane.setAttribute("role", "img");
    imagePlane.setAttribute("aria-label", config.a11y.wall);
    const axis = make("div", "axis"), layer = make("div", "wall");
    axis.setAttribute("aria-hidden", "true");
    axis.append(layer);
    imagePlane.append(axis);
    const wash = make("div", "wash"), exitWash = make("div", "exit-wash");
    wash.dataset.colorRole = "field";
    const enter = make("div", "act-plane"), rest = make("div", "act-plane"), leave = make("div", "act-plane");
    enter.dataset.actBlock = "enter";
    rest.dataset.actBlock = "rest";
    leave.dataset.actBlock = "leave";
    const corner = make("div", "corner");
    const heading = make(motion.headingLevel === "h2" ? "h2" : "h1", "heading");
    const lines = [0, 1].filter((i) => config.title[i]?.trim()).map((i) => text("span", "line", "title." + i));
    for (const line of lines) {
      if (heading.firstChild) heading.append(document.createTextNode(" "));
      heading.append(line);
    }
    const kicker = config.kicker.trim() ? text("div", "kicker", "kicker") : null;
    if (kicker) corner.append(kicker);
    corner.append(heading);
    enter.append(corner);
    const lede = config.lede.trim() ? text("p", "lede", "lede") : null;
    const href = ctx.href("link.href");
    const link = config.link.label.trim() ? text(href ? "a" : "span", "link", "link.label") : null;
    if (href && link) link.setAttribute("href", href);
    const copy2 = lede || link ? make("div", "copy") : null;
    if (copy2) {
      if (lede) copy2.append(lede);
      if (link) copy2.append(link);
      leave.append(copy2);
    }
    const pause = make("button", "pause");
    pause.type = "button";
    const bars = mark(make("i", "pause-bars"), "a11y.pause");
    const arrow = mark(make("i", "play-arrow"), "a11y.play");
    bars.title = config.a11y.pause;
    arrow.title = config.a11y.play;
    bars.setAttribute("aria-hidden", "true");
    arrow.setAttribute("aria-hidden", "true");
    pause.append(bars, arrow);
    rest.append(imagePlane, wash, exitWash);
    stage.append(enter, rest, leave, pause);
    root.append(stage);
    const colours = palette(config.style, motion.palette === "theme");
    stage.style.setProperty("--wall-ground", rgb2(colours.ground));
    stage.style.setProperty("--wall-light", rgb2(colours.light));
    stage.style.setProperty("--ink-rgb", colours.ground.join(" "));
    stage.style.setProperty("--angle", motion.angle + "deg");
    if (config.font.serif) stage.style.setProperty("--serif-face", config.font.serif);
    if (config.font.body) stage.style.setProperty("--body-face", config.font.body);
    const photos = Array.from({ length: clamp2(config.photos.length, 5, 10) }, (_, i) => {
      const path = "photos." + i + ".media", slot = ctx.slot(path), image = slot.firstElementChild;
      return { path, slot, image, background: image.getAttribute("src") ? "url(" + JSON.stringify(image.src) + ")" : "none" };
    });
    const wall = createWall(ctx, layer, photos);
    let W, H, viewport, maxScroll, short, quality = "full", staticMode, simple;
    let paused = false, decoded = false, brightest = null, near = false, visible = false;
    let current = 0, target = 0, idle = 0, lastOffset, lastProgress, frame = 0, previous = null;
    let armed = false, initial = true, selected = -1, preview = null, cancelResize, stopScroll;
    const mediaPrint = matchMedia("print");
    function mode() {
      staticMode = ctx.reduced || short || mediaPrint.matches || quality === "static";
      simple = quality === "simplified" || navigator.connection?.saveData === true || navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2;
      pause.hidden = staticMode || simple || !motion.idle || ctx.editing;
      pause.setAttribute("aria-pressed", String(paused));
      pause.setAttribute("aria-label", (paused ? arrow : bars).title);
      bars.hidden = paused;
      arrow.hidden = !paused;
    }
    function typeset() {
      stage.style.removeProperty("--fitted");
      const maxSize = parseFloat(getComputedStyle(heading).fontSize);
      const cornerWidth = parseFloat(getComputedStyle(corner).maxWidth);
      const width = Math.max(1, cornerWidth - 2);
      if (kicker) {
        kicker.style.letterSpacing = "";
        kicker.style.fontSize = "";
        if (W < 720 && kicker.offsetWidth > cornerWidth) {
          kicker.style.letterSpacing = "normal";
          let size = parseFloat(getComputedStyle(kicker).fontSize);
          while (kicker.offsetWidth > cornerWidth && size > 1) {
            size = Math.max(1, size - 0.5);
            kicker.style.fontSize = size + "px";
          }
        }
      }
      if (lede) {
        lede.style.fontSize = "";
        if (W < 720) {
          let size = 15;
          while (size > 10 && lede.offsetHeight > 5 * size * 1.4 + 1) lede.style.fontSize = --size + "px";
        }
      }
      for (const line of lines) {
        line.style.textWrap = "";
        line.style.whiteSpace = "pre";
        line.style.maxWidth = "";
        if (W < 720 && line.offsetWidth > width * 1.35) {
          line.style.whiteSpace = "normal";
          line.style.maxWidth = width + "px";
          line.style.textWrap = "balance";
        }
      }
      function fits(size) {
        stage.style.setProperty("--fitted", size + "px");
        if (lines.some((line) => line.offsetWidth > width || line.offsetHeight > size * 1.8 + 1)) return false;
        if (!copy2) return true;
        const copyRight = copy2.offsetLeft + copy2.offsetWidth + 24, copyBottom = copy2.offsetTop + copy2.offsetHeight + 24;
        return [kicker, ...lines].filter(Boolean).every((el) => {
          const x = corner.offsetLeft + el.offsetLeft;
          const y = corner.offsetTop + el.offsetTop;
          return x >= copyRight || y >= copyBottom || y + el.offsetHeight < copy2.offsetTop - 20;
        });
      }
      if (!fits(maxSize)) {
        let low = 1, high = maxSize;
        for (let i = 0; i < 11; i++) {
          const mid = (low + high) / 2;
          if (fits(mid)) low = mid;
          else high = mid;
        }
        fits(low);
      }
      const zones = [];
      for (const el of [kicker, ...lines, copy2].filter(Boolean)) {
        const local = el === copy2;
        const x = (local ? 0 : corner.offsetLeft) + el.offsetLeft;
        const y = (local ? 0 : corner.offsetTop) + el.offsetTop;
        const large = lines.includes(el) && parseFloat(getComputedStyle(el).fontSize) >= 24;
        zones.push({ x, y, bottom: y + el.offsetHeight, ratio: large ? 3.1 : 4.6, plate: local ? 0.86 : 0 });
      }
      setShade(stage, motion, colours, brightest, zones, W, H);
    }
    function enterPart(node, p, x, y) {
      if (!node) return;
      node.style.opacity = p === 1 ? "" : String(p);
      node.style.clipPath = p === 0 ? "inset(50%)" : "";
      node.style.transform = p === 1 ? "" : "translate3d(" + x * (1 - p) + "px," + y * (1 - p) + "px,0)";
    }
    function draw(force = false) {
      const t = staticMode ? 0 : current;
      const offset = staticMode ? 0 : idle - motion.travel * H * t;
      if (force || offset !== lastOffset) {
        wall.move(offset);
        lastOffset = offset;
      }
      const progress = ctx.editing || selected >= 0 || preview || !armed ? Math.max(0, t) : t;
      if (!force && progress === lastProgress) {
        if (progress > -0.85 && progress < -0.25) wall.unfold(progress, simple);
        return;
      }
      lastProgress = progress;
      wall.unfold(progress, simple);
      lines.forEach((line, i) => enterPart(line, smooth((progress + 0.55) / 0.4), 56 * (i + 1), 0));
      const k = smooth((progress + 0.6) / 0.4);
      enterPart(kicker, k, 28, 0);
      if (kicker) kicker.style.setProperty("--rule", k);
      const p = smooth((progress + 0.4) / 0.3);
      enterPart(copy2, p, 0, 16);
      if (copy2) copy2.inert = p === 0;
      corner.style.transform = "translateY(" + -28 * Math.max(0, t) + "px)";
      exitWash.style.opacity = 0.12 * Math.max(0, t);
    }
    function drifting() {
      return near && visible && decoded && !document.hidden && !staticMode && !simple && !ctx.editing && selected < 0 && !preview && !paused && motion.idle > 0;
    }
    function tick(now) {
      frame = 0;
      const dt = previous === null ? 0 : Math.min(64, now - previous);
      previous = now;
      if (drifting()) idle -= dt * motion.idle / 1e3;
      const blending = motion.glideMs > 0 && !staticMode && !preview && selected < 0;
      current += (target - current) * (blending ? 1 - Math.exp(-dt / motion.glideMs) : 1);
      if (Math.abs(target - current) < 1e-4) current = target;
      draw();
      if (drifting() || current !== target) schedule();
      else previous = null;
    }
    function schedule() {
      if (!frame && near && !document.hidden && !staticMode) frame = requestAnimationFrame(tick);
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = null;
    }
    function scroll(snap = false) {
      const top = stage.getBoundingClientRect().top;
      if (top >= viewport - 1) armed = true;
      const endTop = Math.max(0, window.scrollY + top - maxScroll);
      const raw = top >= endTop ? -clamp2((top - endTop) / Math.max(1, viewport - endTop)) : clamp2(-top / H);
      if (preview && Math.abs(window.scrollY - preview.y) <= 2) target = preview.t;
      else {
        if (preview && !snap) preview = null;
        target = selected >= 0 ? 0 : raw;
      }
      if (initial || snap || !motion.glideMs || staticMode) {
        current = target;
        draw(initial || snap);
      }
      initial = false;
      schedule();
    }
    function measure() {
      const width = Math.max(1, stage.clientWidth), height = Math.max(1, stage.clientHeight);
      viewport = Math.max(1, window.innerHeight);
      short = viewport < 520;
      maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport);
      mode();
      if (width !== W || height !== H) {
        W = width;
        H = height;
        wall.resize(W, H);
      }
      typeset();
      scroll(true);
      if (staticMode) stop();
    }
    function queueMeasure() {
      cancelResize?.();
      cancelResize = scope.later(measure, 150);
    }
    scope.listen(pause, "click", () => {
      paused = !paused;
      mode();
      schedule();
    });
    scope.listen(document, "visibilitychange", () => {
      stop();
      if (!document.hidden) scroll(true);
    });
    scope.listen(window, "resize", queueMeasure);
    scope.listen(mediaPrint, "change", measure);
    const resize = new ResizeObserver(queueMeasure);
    resize.observe(stage);
    resize.observe(document.documentElement);
    if (document.body) resize.observe(document.body);
    scope.observe(resize);
    scope.add(stop);
    measure();
    const proximity = new IntersectionObserver((entries) => {
      const next = entries.at(-1).isIntersecting;
      if (next === near) return;
      near = next;
      if (near) {
        stopScroll = scope.listen(window, "scroll", () => scroll(), { passive: true });
        scroll(true);
      } else {
        stopScroll?.();
        stop();
      }
    }, { rootMargin: "50% 0px" });
    proximity.observe(stage);
    scope.observe(proximity);
    const visibility = new IntersectionObserver((entries) => {
      visible = entries.at(-1).intersectionRatio >= 0.3;
      if (!visible) previous = null;
      schedule();
    }, { threshold: [0, 0.3] });
    visibility.observe(stage);
    scope.observe(visibility);
    document.fonts?.ready.then(() => {
      if (scope.alive) measure();
    });
    if (document.fonts) scope.listen(document.fonts, "loadingdone", queueMeasure);
    Promise.all(photos.map(photoBrightness)).then((values) => {
      if (!scope.alive) return;
      brightest = values.includes(null) ? null : Math.max(...values);
      decoded = true;
      wall.refreshPhotos();
      typeset();
      draw(true);
      schedule();
    });
    function inspectMedia() {
      return photos.map((p, i) => {
        const rect = wall.cell(i).getBoundingClientRect();
        return {
          key: p.path,
          path: p.path,
          label: "" + (i + 1),
          labelEn: "Photo " + (i + 1),
          reference: { width: 900, height: 1200 },
          asset: { width: p.image.naturalWidth, height: p.image.naturalHeight },
          display: { x: rect.x, y: rect.y, width: rect.width, height: rect.height },
          src: config.photos[i]?.media?.src || ""
        };
      });
    }
    function clear() {
      selected = -1;
      preview = null;
      wall.clear();
      scroll(true);
    }
    function locate(id) {
      const stops = { enter: -0.05, rest: 0, leave: 0.05, drifted: 0.5 };
      if (!Object.hasOwn(stops, id)) return null;
      const t = stops[id], top = window.scrollY + stage.getBoundingClientRect().top;
      const y = clamp2(top + t * (t < 0 ? viewport : H), 0, maxScroll);
      selected = -1;
      wall.clear();
      preview = { t, y };
      current = target = t;
      draw(true);
      return y;
    }
    function reveal(path) {
      const index = photos.findIndex((p) => p.path === path);
      if (index < 0) throw new TypeError("Unknown media path");
      preview = null;
      selected = index;
      stage.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      current = target = 0;
      draw(true);
      wall.focus(index);
      draw(true);
      return inspectMedia()[index];
    }
    const api = {
      inspectMedia,
      reveal,
      clear,
      locate,
      refresh: measure,
      setQuality(value) {
        quality = value;
        measure();
      }
    };
    wallApis.set(ctx.host, api);
    scope.add(() => wallApis.delete(ctx.host));
    return api;
  }

  // components/tilted-photo-wall-corner-title/src/index.js
  var defaults = {
    "title": [
      "Light in",
      "every corner"
    ],
    "kicker": "A sample heading",
    "lede": "Sample text. A line about what it feels like to arrive here; swap in your own photos and words.",
    "link": {
      "label": "See the place",
      "href": "#"
    },
    "a11y": {
      "wall": "A wall of photos, slowly drifting",
      "pause": "Pause the moving photos",
      "play": "Play the moving photos"
    },
    "photos": [
      {
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2090.00000000000006%201200%20C%20108.00000000000006%20840%2C%20288.00000000000006%20720%2C%20486.00000000000006%20720%20C%20684%20720%2C%20864%20840%2C%20882%201200%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22425.52000000000004%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22486.00000000000006%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20162%201200%20C%20180%20840%2C%20360%20720%2C%20558%20720%20C%20756%20720%2C%20936%20840%2C%20954%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22497.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22558%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2018%201200%20C%2036%20840%2C%20216%20720%2C%20414%20720%20C%20612%20720%2C%20792%20840%2C%20810%201200%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20x%3D%22353.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%23111317%22%2F%3E%3Ccircle%20cx%3D%22414%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2090.00000000000006%201200%20C%20108.00000000000006%20840%2C%20288.00000000000006%20720%2C%20486.00000000000006%20720%20C%20684%20720%2C%20864%20840%2C%20882%201200%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20x%3D%22425.52000000000004%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%232b1c17%22%2F%3E%3Ccircle%20cx%3D%22486.00000000000006%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20162%201200%20C%20180%20840%2C%20360%20720%2C%20558%20720%20C%20756%20720%2C%20936%20840%2C%20954%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20x%3D%22497.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%231c2312%22%2F%3E%3Ccircle%20cx%3D%22558%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2018%201200%20C%2036%20840%2C%20216%20720%2C%20414%20720%20C%20612%20720%2C%20792%20840%2C%20810%201200%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20x%3D%22353.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%232a2e36%22%2F%3E%3Ccircle%20cx%3D%22414%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2090.00000000000006%201200%20C%20108.00000000000006%20840%2C%20288.00000000000006%20720%2C%20486.00000000000006%20720%20C%20684%20720%2C%20864%20840%2C%20882%201200%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22425.52000000000004%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22486.00000000000006%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20162%201200%20C%20180%20840%2C%20360%20720%2C%20558%20720%20C%20756%20720%2C%20936%20840%2C%20954%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22497.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22558%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      }
    ],
    "style": {
      "ground": "#1b201a",
      "light": "#efe6d3",
      "accent": "#d8b679",
      "ink": "#1b201a",
      "paper": "#efe6d3"
    },
    "motion": {
      "headingLevel": "h1",
      "angle": -28,
      "travel": 0.45,
      "idle": 10,
      "tint": 30,
      "imageShade": 85,
      "glideMs": 120,
      "palette": "brand"
    },
    "font": {
      "serif": "",
      "body": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-tilted-photo-wall-corner-title",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 36 }, { "path": "title.0", "maxLength": 18, "required": true }, { "path": "title.1", "maxLength": 18 }, { "path": "lede", "maxLength": 160 }, { "path": "link.label", "maxLength": 28 }, { "path": "a11y.wall", "maxLength": 80, "required": true }, { "path": "a11y.pause", "maxLength": 40, "required": true }, { "path": "a11y.play", "maxLength": 40, "required": true }],
    links: [{ "path": "link.href" }],
    slots: [{ "path": "photos.0.media", "width": 900, "height": 1200, "fit": "cover" }, { "path": "photos.1.media", "width": 900, "height": 1200, "fit": "cover" }, { "path": "photos.2.media", "width": 900, "height": 1200, "fit": "cover" }, { "path": "photos.3.media", "width": 900, "height": 1200, "fit": "cover" }, { "path": "photos.4.media", "width": 900, "height": 1200, "fit": "cover" }, { "path": "photos.5.media", "width": 900, "height": 1200, "fit": "cover" }, { "path": "photos.6.media", "width": 900, "height": 1200, "fit": "cover" }, { "path": "photos.7.media", "width": 900, "height": 1200, "fit": "cover" }],
    motions: [{ "path": "motion.angle", "type": "range", "min": -40, "max": 40 }, { "path": "motion.travel", "type": "range", "min": 0, "max": 0.8 }, { "path": "motion.idle", "type": "range", "min": 0, "max": 30 }, { "path": "motion.tint", "type": "range", "min": 0, "max": 100 }, { "path": "motion.imageShade", "type": "range", "min": 0, "max": 100 }, { "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
