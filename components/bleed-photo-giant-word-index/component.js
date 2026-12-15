/*! bleed-photo-giant-word-index · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var BleedPhotoGiantWordIndex = (() => {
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

  // components/bleed-photo-giant-word-index/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/bleed-photo-giant-word-index/src/runtime/scope.js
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

  // components/bleed-photo-giant-word-index/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/bleed-photo-giant-word-index/src/runtime/media.js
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

  // components/bleed-photo-giant-word-index/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/bleed-photo-giant-word-index/src/runtime/form.js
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

  // components/bleed-photo-giant-word-index/src/runtime/element.js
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

  // components/bleed-photo-giant-word-index/src/style.js
  var css = `
:host{container-type:inline-size}
.root{background-color:var(--paper);color:var(--ink)}
.spread{
  --margin:clamp(24px,4.2cqw,72px);--axis:66%;--pad-foot:clamp(36px,7svh,72px);
  --tag-gap:clamp(14px,1.6cqw,24px);--word-limit:62cqw;
  position:relative;isolation:isolate;overflow:hidden;height:clamp(600px,100svh,1100px);
  min-height:var(--content-height,0px);background:#8b867d;color:var(--letter,var(--light));
  font-family:var(--chosen-body,var(--site-font-body,"Segoe UI")),Arial,sans-serif;
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility
}
.spread[data-size="large"]{--word-limit:46cqw}
.photo.slot{position:absolute;inset:0;overflow:visible;background:#8b867d}
.photo>img,.photo>video{position:absolute;left:0;top:calc(-1 * var(--bleed));width:100%;height:calc(100% + 2 * var(--bleed))}
.photo img:not([src]),.photo img.failed{content:linear-gradient(#8b867d,#8b867d)}
.photo.is-picked~:is(.wordblock,.caption,.contents){pointer-events:none}
.photo.is-picked~:is(.caption,.contents) :is(a,.entry){pointer-events:auto}
.veil,.veil i{position:absolute;inset:0;pointer-events:none}
.veil{--d:var(--veil-ink,var(--shade));color:var(--shade)}
.veil i{color:var(--d)}
.wordblock{color:var(--light)}
.word,.kicker{color:var(--letter,var(--light))}
.wash{background-color:currentColor;opacity:var(--wash,.4)}
.left-fall{background:linear-gradient(to right,currentColor,color-mix(in srgb,currentColor 90%,transparent) 11.6%,color-mix(in srgb,currentColor 65%,transparent) 23.2%,color-mix(in srgb,currentColor 35%,transparent) 34.8%,color-mix(in srgb,currentColor 10%,transparent) 46.4%,transparent 58%);
  mask-image:linear-gradient(transparent 16%,black 28%,black 80%,transparent 92%);opacity:var(--left,.62)}
.corner-fall{background:radial-gradient(circle 55cqw at 100% 100%,currentColor,transparent);opacity:var(--corner,.66)}
.index-fall{background:radial-gradient(circle 260px at var(--nav-x,90%) var(--nav-y,24%),currentColor,transparent);opacity:var(--index,.5)}
.wordblock{position:absolute;left:var(--margin);bottom:calc(100% - var(--axis) - var(--descent,0px));max-width:var(--word-limit)}
.read-block,.mask{position:relative}
@container(min-width:720px){
 .read-block::before{content:"";position:absolute;inset:-55% -5cqw;pointer-events:none;background-image:var(--title-band,none);
   mask-image:linear-gradient(to bottom,transparent,black 25%,black 75%,transparent)}
}
.mask.rising{clip-path:inset(-.20em -.07em -.20em -.07em);font-size:var(--size,15.5cqw)}
.word{position:relative;margin:0;width:max-content;max-width:none;font:300 var(--size,clamp(112px,15.5cqw,280px))/.82 var(--chosen-serif,var(--site-font-serif,"Times New Roman")),Times,serif;
  letter-spacing:-.02em;white-space:nowrap;font-kerning:normal}
.word.wrap{box-sizing:border-box;max-width:var(--word-limit);white-space:normal;line-height:1.12;overflow-wrap:anywhere;padding-inline-start:6cqw;text-indent:-6cqw}
.pin{display:inline-block;width:0;height:0;vertical-align:baseline}
.spread.heavy .word{text-shadow:0 0 40px color-mix(in srgb,var(--veil-ink) 35%,transparent)}
.kicker,.entries,.nav-title,.small-link{text-transform:uppercase}
.kicker{position:absolute;top:calc(100% - var(--descent,0px) + var(--tag-gap));left:1.2cqw;width:max-content;max-width:calc(var(--word-limit) - 1.2cqw);
  margin:0;font-size:clamp(11px,.85cqw,13px);line-height:1.45;font-weight:500;letter-spacing:.16em;overflow-wrap:anywhere}
.contents{position:absolute;right:var(--margin);top:max(112px,16%);width:max-content;max-width:28%;text-align:right}
.nav-title{display:flex;flex-direction:column;align-items:flex-end;gap:8px;margin:0 0 14px;color:var(--secondary);font-size:10px;letter-spacing:.16em;line-height:1.35;overflow-wrap:anywhere}
.nav-title:after{content:"";height:24px;width:1px;background:currentColor}
.entries{position:relative;list-style:none;display:flex;flex-direction:column;align-items:flex-end;gap:clamp(10px,1.1cqw,16px);padding:0;margin:0;
  font-size:clamp(12px,.9cqw,14px);line-height:1.3;letter-spacing:.14em}
.entries li{position:relative;max-width:100%;display:flex;align-items:center;justify-content:flex-end;min-width:0}
.entry,.small-link{color:inherit;text-decoration:none}
.entry{display:inline-block;min-width:24px;color:var(--secondary);overflow-wrap:anywhere}
.word.wrap:lang(de),.entry:lang(de){hyphens:auto}
.entry[aria-current]{color:var(--letter)}
.indicator{position:absolute;left:0;top:0;pointer-events:none;width:22px;height:1px;background-color:var(--accent);transform-origin:left center}
.moving-line .indicator{transition:transform 220ms cubic-bezier(.3,.7,.2,1)}
.dot{display:none}
.caption{--corner-offset:clamp(0px,calc(var(--margin) - 36px),24px);position:absolute;isolation:isolate;
  right:calc(var(--margin) - var(--corner-offset));bottom:calc(var(--pad-foot) - var(--corner-offset));width:max-content;
  max-width:min(34ch,30cqw,calc(100% - 2 * var(--margin) - var(--word-limit) - 16px));font-size:clamp(15px,1.15cqw,18px);line-height:1.45;overflow-wrap:anywhere}
.caption:not(:empty)::before{content:"";position:absolute;inset:-12px -16px;z-index:-1;pointer-events:none;
  background:color-mix(in srgb,var(--veil-ink,var(--shade)) 94%,transparent)}
.caption p{margin:0;text-wrap:pretty}
.small-link{display:inline-flex;align-items:baseline;gap:.65em;min-width:24px;min-height:24px;max-width:100%;padding-block:3px;font-size:13px;line-height:1.4;font-weight:500;letter-spacing:.12em}
.small-link [data-field]{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:4px}
.caption p+.small-link{margin-top:18px}
.arrow{font:400 1.25em/1 serif;letter-spacing:0}
@container(max-width:719.98px){
 .spread{--margin:20px;--axis:60%;--word-limit:calc(100cqw - 40px);--tag-gap:12px;--pad-foot:calc(32px + env(safe-area-inset-bottom,0px));height:clamp(640px,100svh,960px)}
 .spread[data-size="large"]{--word-limit:calc(100cqw - 40px)}
 .left-fall{display:none}
 .corner-fall{background:linear-gradient(to top,currentColor,transparent 55%)}
 .index-fall{background:linear-gradient(to bottom,currentColor,transparent 22%)}
 .contents{left:var(--margin);right:var(--margin);width:auto;max-width:none;top:88px;text-align:left}
 .nav-title{display:block;margin-bottom:8px}
 .nav-title:after{display:none}
 .entries{flex-flow:row wrap;align-items:flex-start;column-gap:12px;row-gap:4px;font-size:11px;letter-spacing:.12em}
 .entries.compact{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start}
 .entries li{justify-content:flex-start;align-items:baseline;gap:12px}
 .entry{min-height:24px;padding-block:5px}
 .dot{display:block;align-self:flex-start;flex:0 0 4px;height:4px;margin-top:10px;border-radius:50%;background:var(--secondary)}
 .indicator{width:1px}
 .kicker{left:0;max-width:var(--word-limit)}
 .caption{--corner-offset:0px;left:var(--margin);right:auto;max-width:calc(100% - 2 * var(--margin));font-size:15px}
 .caption p+.small-link{margin-top:14px}
}
@media(max-height:519px){.spread{height:520px}}
@media print{
 .spread{print-color-adjust:exact;-webkit-print-color-adjust:exact}
 .spread *{transform:none!important;transition:none!important}
 .mask.rising{clip-path:none}
 .spread .indicator{display:none}
 .entry[aria-current]{text-decoration:underline;text-decoration-color:var(--accent)}
 .mask,.word,.kicker,.nav-title,.entries li,.caption,.photo img{opacity:1!important}
}
`;

  // components/bleed-photo-giant-word-index/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease) {
    if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
    let t = clamp((value - inLow) / (inHigh - inLow));
    if (ease) t = ease(t);
    return lerp(outLow, outHigh, t);
  }
  var segment = (progress, start, end, ease) => remap(progress, start, end, 0, 1, ease);

  // components/bleed-photo-giant-word-index/src/scroll.js
  var qualityByHost = /* @__PURE__ */ new WeakMap();
  function trackSpread(ctx, stage, paint) {
    const { scope, motion } = ctx;
    let quality = qualityByHost.get(ctx.host) || "full", h = 1, vh = 1, end = 0, travel = 1, pageTop = 0;
    let target = 0, drawn = 0, frame = 0, lastFrame = 0, listenedY = 0;
    let near = false, offScroll, watchdog, preview = null, initiallyVisible;
    const still = () => ctx.reduced || quality === "static" || vh < 520;
    const render = () => {
      const q = clamp(-drawn / h);
      const atPreview = preview && Math.abs(preview.y - window.scrollY) < 2;
      const complete = still() || ctx.editing || initiallyVisible || atPreview;
      const p = complete ? 1 : clamp((vh - drawn) / travel);
      const leave = still() ? 0 : atPreview ? preview.q : q;
      paint(p, leave, {
        still: still(),
        fixed: !motion.litFollow || still(),
        parallax: quality !== "simplified" && !navigator.connection?.saveData && !still() && !ctx.editing,
        settled: ctx.editing || still()
      });
    };
    const tick = (time) => {
      frame = 0;
      const dt = Math.max(0, time - lastFrame);
      lastFrame = time;
      drawn = target + (drawn - target) * Math.exp(-dt / Math.max(1, motion.glideMs / 3));
      if (Math.abs(drawn - target) < 0.2) drawn = target;
      render();
      if (drawn !== target) frame = requestAnimationFrame(tick);
    };
    function sample(snap = false) {
      listenedY = window.scrollY;
      target = stage.getBoundingClientRect().top;
      if (initiallyVisible === void 0) initiallyVisible = target < vh && target + h > 0;
      if (target >= vh || target <= 0) initiallyVisible = false;
      if (snap || still() || ctx.editing || motion.glideMs <= 0 || Math.abs(target - drawn) > 0.3 * vh) {
        cancelAnimationFrame(frame);
        frame = 0;
        drawn = target;
        render();
      } else if (!frame && drawn !== target) {
        lastFrame = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!frame) render();
    }
    function refresh() {
      vh = Math.max(1, window.innerHeight);
      h = Math.max(1, stage.offsetHeight);
      pageTop = stage.getBoundingClientRect().top + window.scrollY;
      end = Math.max(0, document.documentElement.scrollHeight - vh);
      travel = Math.max(1, vh - Math.max(0, pageTop - end));
      sample(true);
    }
    const scroll = () => {
      if (preview && Math.abs(window.scrollY - preview.y) >= 2) preview = null;
      sample();
    };
    function proximity(value) {
      if (value === near) return;
      near = value;
      if (value) {
        offScroll = scope.listen(window, "scroll", scroll, { passive: true });
        watchdog = setInterval(() => {
          if (window.scrollY !== listenedY || frame && performance.now() - lastFrame > 100) sample(true);
        }, 150);
      } else {
        offScroll?.();
        clearInterval(watchdog);
      }
      refresh();
    }
    const io = new IntersectionObserver((entries) => proximity(entries.at(-1).isIntersecting), { rootMargin: "100% 0px" });
    scope.observe(io);
    io.observe(stage);
    scope.add(() => {
      cancelAnimationFrame(frame);
      clearInterval(watchdog);
    });
    refresh();
    function locate(id) {
      let y = pageTop, q = 0;
      if (id === "enter") y = pageTop - 0.05 * vh;
      else if (id === "leave") {
        q = 0.05;
        y += q * h;
      } else if (id === "lit-third") {
        const nav = stage.querySelector(".contents");
        const count = nav?.querySelectorAll(".entry").length || 0;
        q = count && count !== 4 ? 0.05 + 0.65 * (Math.min(2, count - 1) + 0.5) / count : 0.42;
        y += Math.min(q * h, Math.max(0, (nav?.offsetTop || 0) - 84));
      } else if (!["read", "photo", "title", "kicker", "indexLabel", "lede"].includes(id) && !/^(index\.|a11y\.|link\.)/.test(id)) return null;
      y = clamp(y, 0, end);
      preview = { y, q };
      if (Math.abs(window.scrollY - y) < 2) sample(true);
      return y;
    }
    return {
      refresh,
      locate,
      setQuality(mode) {
        quality = mode;
        qualityByHost.set(ctx.host, mode);
        refresh();
      },
      reveal(path) {
        const y = locate(path);
        if (y !== null) {
          window.scrollTo({ top: y, behavior: "instant" });
          sample(true);
        }
      }
    };
  }

  // components/bleed-photo-giant-word-index/src/veil.js
  var rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  var linear = Array.from({ length: 256 }, (_, i) => {
    const x = i / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  var lum = (c) => 0.2126 * linear[Math.round(c[0])] + 0.7152 * linear[Math.round(c[1])] + 0.0722 * linear[Math.round(c[2])];
  var mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  var color = (c) => "rgb(" + c.map(Math.round).join(" ") + ")";
  var contrast = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  function colors(style, theme) {
    const read = (v, fallback) => rgb(/^#[0-9a-f]{6}$/i.test(v) ? v : fallback);
    let light = read(style.light, "#f4ede1"), shade = read(style.shade, "#15120e");
    if (theme) {
      const pair = [read(style.paper, "#f4ede1"), read(style.ink, "#15120e")].sort((a, b) => lum(b) - lum(a));
      [light, shade] = pair;
    }
    const black = [0, 0, 0], white = [255, 255, 255];
    while (contrast(lum(light), 0) < 15) light = mix(light, white, 0.1);
    while (contrast(lum(light), lum(shade)) < 15) shade = mix(shade, black, 0.1);
    return { light, secondary: mix(light, shade, 0.105), shade };
  }
  var W = 64;
  var H = 40;
  function pixels(img, w, h, bleed) {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const g = canvas.getContext("2d", { willReadFrequently: true });
      g.setTransform(W / w, 0, 0, H / h, 0, 0);
      g.fillStyle = "#8b867d";
      g.fillRect(0, 0, w, h);
      if (img.hasAttribute("src") && !img.classList.contains("failed")) {
        if (!img.naturalWidth) return null;
        const frame = h + 2 * bleed;
        const factor = (img.style.objectFit === "contain" ? Math.min : Math.max)(w / img.naturalWidth, frame / img.naturalHeight);
        const iw = img.naturalWidth * factor, ih = img.naturalHeight * factor;
        const [fx, fy] = img.style.objectPosition.split(/\s+/).map((x) => parseFloat(x) / 100);
        g.drawImage(img, (w - iw) * fx, (frame - ih) * fy - bleed, iw, ih);
      }
      return g.getImageData(0, 0, W, H).data;
    } catch {
      return null;
    }
  }
  var smooth = (x) => {
    const t = clamp(x);
    return t * t * (3 - 2 * t);
  };
  var depths = (s, narrow) => {
    const gain = clamp(s, 1, 1.5);
    return {
      wash: Math.min(0.9, 0.55 * s),
      left: Math.min(0.95, 0.62 * gain),
      corner: Math.min(0.95, (narrow ? 0.72 : 0.66) * gain),
      index: Math.min(0.95, (narrow ? 0.45 : 0.5) * gain)
    };
  };
  function profile(x, y, w, h, nav, narrow) {
    if (narrow) return [0, clamp((y / h - 0.45) / 0.55), clamp(1 - y / h / 0.22)];
    return [
      (1 - smooth(x / (0.58 * w))) * clamp((y / h - 0.16) / 0.12) * clamp((0.92 - y / h) / 0.12),
      clamp(1 - Math.hypot(w - x, h - y) / (0.55 * w)),
      clamp(1 - Math.hypot(x - nav.x, y - nav.y) / 260)
    ];
  }
  function veilAlpha(d, [left, corner, index]) {
    return 1 - (1 - d.wash) * (1 - d.left * left) * (1 - d.corner * corner) * (1 - d.index * index);
  }
  function titleGradient(area, d, shade, amount) {
    const bands = Array(12).fill(0);
    const { box, samples, ink } = area;
    for (const { x, pixel, gradient } of samples) {
      const band = clamp(Math.floor((x - box.x) / box.w * bands.length), 0, bands.length - 1);
      const backdrop = mix(pixel, shade, veilAlpha(d, gradient));
      while (bands[band] < 0.75 && contrast(ink, lum(mix(backdrop, shade, bands[band]))) < 5.8) {
        bands[band] += 0.05;
      }
    }
    if (!bands.some(Boolean)) return "none";
    const channels = shade.map(Math.round).join(" ");
    const stops = bands.map((alpha, i) => {
      const x = box.w * (i + 0.5) / bands.length;
      const tint = "rgb(" + channels + " / " + Math.min(amount, alpha).toFixed(2) + ")";
      const center = "calc(5cqw + " + x.toFixed(1) + "px)";
      if (i === 0) return tint + " 5cqw " + center;
      if (i === bands.length - 1) return tint + " " + center + " calc(100% - 5cqw)";
      return tint + " " + center;
    });
    return "linear-gradient(to right, transparent, " + stops.join(", ") + ", transparent)";
  }
  function shadeSpread({ stage, img, bleed, narrow, boxes, nav, config }) {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    const { light, secondary, shade } = colors(config.style, config.motion.palette === "theme");
    const data = pixels(img, w, h, bleed);
    const amount = config.motion.imageShade / 100, cap = 1.4 * amount;
    let strength = cap;
    let titleBand = "none";
    if (data) {
      const areas = boxes.filter((b) => b.w > 0 && b.h > 0).map((b) => {
        const samples = [];
        for (let row = clamp(Math.floor(b.y / h * H), 0, H - 1); row < Math.min(H, Math.ceil((b.y + b.h) / h * H)); row++) {
          for (let col = clamp(Math.floor(b.x / w * W), 0, W - 1); col < Math.min(W, Math.ceil((b.x + b.w) / w * W)); col++) {
            const i = (row * W + col) * 4;
            samples.push({
              x: (col + 0.5) * w / W,
              pixel: [data[i], data[i + 1], data[i + 2]],
              gradient: profile((col + 0.5) * w / W, (row + 0.5) * h / H, w, h, nav, narrow)
            });
          }
        }
        return { box: b, samples, ink: lum(b.secondary ? secondary : light), threshold: b.large ? 3.1 : 4.6 };
      });
      const readable = (s) => {
        const d = depths(s, narrow);
        return areas.every(({ samples, ink, threshold }) => {
          let misses = 0;
          for (const { pixel, gradient } of samples) {
            const alpha = veilAlpha(d, gradient);
            if (contrast(ink, lum(mix(pixel, shade, alpha))) < threshold && ++misses > 0.35 * samples.length) return false;
          }
          return true;
        });
      };
      let low = 0, high = 1.68;
      if (readable(0)) high = 0;
      else for (let i = 0; i < 10; i++) {
        const mid = (low + high) / 2;
        if (readable(mid)) high = mid;
        else low = mid;
      }
      strength = Math.min(cap, (0.55 + 0.5 * amount) * (high ? high + 0.03 : 0));
      const title = areas.find((area) => area.box.large);
      if (!narrow && title && amount > 0) titleBand = titleGradient(title, depths(strength, narrow), shade, amount);
    }
    const vars = {
      ...depths(strength, narrow),
      letter: color(light),
      secondary: color(secondary),
      "veil-ink": color(shade),
      "title-band": titleBand,
      "nav-x": nav.x + "px",
      "nav-y": nav.y + "px"
    };
    for (const [key, value] of Object.entries(vars)) stage.style.setProperty("--" + key, String(value));
    stage.classList.toggle("heavy", strength > 1);
  }

  // components/bleed-photo-giant-word-index/src/effect.js
  function boxIn(el, ancestor) {
    let x = 0, y = 0;
    for (let node = el; node && node !== ancestor; node = node.offsetParent) {
      x += node.offsetLeft;
      y += node.offsetTop;
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  }
  var cubic = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
  function rise(t) {
    if (t === 0 || t === 1) return t;
    let lo = 0, hi = 1;
    for (let n = 0; n < 10; n++) {
      const mid = (lo + hi) / 2;
      if (cubic(mid, 0.2, 0.1) < t) lo = mid;
      else hi = mid;
    }
    return cubic((lo + hi) / 2, 0.7, 1);
  }
  var move = (el, progress, dx, dy) => {
    if (!el) return;
    el.style.opacity = String(progress);
    el.style.transform = progress === 1 ? "none" : `translate(${dx * (1 - progress)}px,${dy * (1 - progress)}px)`;
  };
  function setup(ctx) {
    const { root, config, motion, make, text, href, scope } = ctx;
    const stage = make("section", "spread");
    stage.dataset.size = motion.wordSize;
    const bleed = Math.max(48, motion.parallax + 2);
    stage.style.setProperty("--bleed", bleed + "px");
    for (const role of ["serif", "body"]) {
      if (config.font[role]?.trim()) stage.style.setProperty("--chosen-" + role, `"${CSS.escape(config.font[role].trim())}"`);
    }
    const photo = ctx.slot("photo", { className: "photo" }), img = photo.firstElementChild;
    const veil = make("div", "veil");
    veil.setAttribute("aria-hidden", "true");
    for (const name of ["wash", "left-fall", "corner-fall", "index-fall"]) veil.append(make("i", name));
    const block = make("header", "wordblock"), read = make("div", "read-block"), mask = make("div", "mask");
    block.dataset.actBlock = "enter";
    read.dataset.actBlock = "read";
    const word = text(motion.headingLevel === "h2" ? "h2" : "h1", "word", "title");
    const pin = make("i", "pin");
    pin.setAttribute("aria-hidden", "true");
    word.append(pin);
    mask.append(word);
    read.append(mask);
    block.append(read);
    const kicker = config.kicker.trim() ? text("p", "kicker", "kicker") : null;
    if (kicker) block.append(kicker);
    const caption = make("footer", "caption");
    caption.dataset.actBlock = "leave";
    const lede = config.lede.trim() ? text("p", "", "lede") : null;
    if (lede) caption.append(lede);
    const to = href("link.href");
    let cta;
    if (config.link.label.trim()) {
      cta = make(to ? "a" : "span", "small-link");
      if (to) cta.href = to;
      const arrow = make("span", "arrow", "→");
      arrow.setAttribute("aria-hidden", "true");
      cta.append(text("span", "", "link.label"), arrow);
      caption.append(cta);
    }
    const nav = make("nav", "contents"), list = make("ul", "entries"), line = make("i", "indicator");
    nav.setAttribute("aria-label", config.indexLabel.trim() || config.a11y.indexName);
    const indexName = text("span", "", "a11y.indexName"), currentHint = text("span", "", "a11y.current");
    for (const reference of [indexName, currentHint]) {
      reference.hidden = true;
      reference.setAttribute("aria-hidden", "true");
    }
    indexName.id = "index-name";
    currentHint.id = "current-hint";
    if (!config.indexLabel.trim() && config.a11y.indexName) nav.setAttribute("aria-labelledby", indexName.id);
    const navLabel = config.indexLabel.trim() ? text("p", "nav-title", "indexLabel") : null;
    if (navLabel) nav.append(navLabel);
    line.setAttribute("aria-hidden", "true");
    nav.append(list, line, indexName, currentHint);
    const rows = [];
    const items = config.index.slice(0, 6);
    for (const [i, item] of items.entries()) {
      if (!item.label.trim()) continue;
      const li = make("li"), url = href(`index.${i}.href`);
      const el = make(url ? "a" : "span", "entry");
      if (items.some((other, j) => j !== i && other.label.trim() === item.label.trim())) {
        el.append(make("span", "ordinal", String(i + 1) + ". "));
      }
      el.append(text("span", "", `index.${i}.label`));
      if (url) el.href = url;
      if (rows.length) {
        const dot = make("i", "dot");
        dot.setAttribute("aria-hidden", "true");
        li.append(dot);
      }
      li.append(el);
      list.append(li);
      rows.push({ li, el });
    }
    stage.append(photo, veil, block);
    if (rows.length) stage.append(nav);
    stage.append(caption);
    root.append(stage);
    let narrow, spots = [], active = -1, hover = -1, focus = -1, fromScroll = 0;
    function point() {
      const next = hover >= 0 ? hover : focus >= 0 ? focus : fromScroll;
      if (!spots[next]) return;
      if (active !== next) {
        if (rows[active]) {
          rows[active].el.removeAttribute("aria-current");
          rows[active].el.removeAttribute("aria-describedby");
        }
        rows[next].el.setAttribute("aria-current", "true");
        if (config.a11y.current.trim()) rows[next].el.setAttribute("aria-describedby", currentHint.id);
        active = next;
      }
      const pos = spots[next];
      line.style.transform = `translate(${pos.x}px,${pos.y}px) scaleX(${pos.scale})`;
    }
    rows.forEach(({ el }, i) => {
      scope.listen(el, "pointerenter", (e) => {
        if (e.pointerType !== "touch") {
          hover = i;
          point();
        }
      });
      scope.listen(el, "pointerleave", () => {
        hover = -1;
        point();
      });
      scope.listen(el, "focus", () => {
        focus = i;
        point();
      });
      scope.listen(el, "blur", () => {
        focus = -1;
        point();
      });
    });
    function paint(p, q, state) {
      const index = state.fixed ? Math.round(motion.litIndex) - 1 : Math.floor(clamp((q - 0.05) / 0.65) * rows.length);
      fromScroll = clamp(index, 0, Math.max(rows.length - 1, 0));
      stage.classList.toggle("moving-line", !state.still);
      point();
      const shift = state.parallax ? motion.parallax * (1 - p - q) : 0;
      img.style.transform = shift ? `translateY(${shift}px)` : "none";
      const up = rise(segment(p, 0.3, 0.62));
      mask.classList.toggle("rising", up < 1);
      word.style.transform = up === 1 ? "none" : `translateY(calc(${(1 - up) * 105}% + ${(1 - up) * 0.3}em))`;
      mask.style.opacity = up === 0 ? "0" : "1";
      read.style.transform = q && !state.settled ? `translateY(${-24 * q}px)` : "none";
      move(kicker, segment(p, 0.5, 0.68), 0, 10);
      move(navLabel, segment(p, 0.38, 0.54), 14, 0);
      rows.forEach(({ li }, i) => move(li, segment(p, 0.42 + 0.05 * i, 0.58 + 0.05 * i), 14, 0));
      line.style.opacity = String(segment(p, 0.42 + 0.05 * Math.max(0, active), 0.58 + 0.05 * Math.max(0, active)));
      move(caption, segment(p, 0.55, 0.8), 0, 16);
    }
    function sizeWord(w) {
      const large = motion.wordSize === "large";
      const limit = narrow ? w - 40 : w * (large ? 0.46 : 0.62);
      const ideal = narrow ? clamp(w * 0.21, 56, 120) * (large ? 0.82 : 1) : clamp(w * 0.155, 112, 280);
      const put = (n) => stage.style.setProperty("--size", n + "px");
      word.classList.remove("wrap");
      put(ideal);
      const single = Math.min(ideal, ideal * (limit - 1) / Math.max(1, word.getBoundingClientRect().width));
      let size = single;
      put(size);
      if (single < (narrow ? 32 : 64) || word.getBoundingClientRect().width > limit) {
        word.classList.add("wrap");
        size = Math.min(ideal, narrow ? 48 : 64);
        put(size);
        while (size > 1 && (word.scrollWidth > limit || word.offsetHeight > size * 1.12 * 2 + 1)) {
          put(--size);
        }
      }
      stage.style.setProperty("--descent", Math.max(0, word.offsetHeight - pin.offsetTop) + "px");
      if (kicker) {
        const g = document.createElement("canvas").getContext("2d");
        if (g) {
          const face = getComputedStyle(word);
          g.font = `${face.fontWeight} ${face.fontSize} ${face.fontFamily}`;
          const desc = Math.max(0, g.measureText(config.title).actualBoundingBoxDescent || 0);
          kicker.style.marginTop = `max(0px,calc(${Math.ceil(desc + 3)}px - var(--tag-gap)))`;
        }
      }
    }
    function setFocus() {
      const ph = config.photo;
      const axis = (k) => {
        const percent2 = ph[k === "x" ? "focalX" : "focalY"];
        const v = (narrow ? ph.focusNarrow?.[k] : void 0) ?? ph.focalPoint?.[k] ?? (Number.isFinite(percent2) ? percent2 / 100 : ph.focus?.[k]) ?? 0.5;
        return clamp(Number.isFinite(v) ? v : 0.5) * 100;
      };
      img.style.objectPosition = `${axis("x")}% ${axis("y")}%`;
    }
    let tracker;
    function measure() {
      if (!scope.alive || !stage.clientWidth) return;
      const w = stage.clientWidth;
      narrow = w < 720;
      setFocus();
      sizeWord(w);
      list.classList.remove("compact");
      if (narrow && rows.length && new Set(rows.map(({ li }) => li.offsetTop)).size > 2) list.classList.add("compact");
      const navH = rows.length ? nav.offsetHeight : 0, capH = caption.offsetHeight;
      const base = narrow ? 0.6 : 0.66;
      const foot = parseFloat(getComputedStyle(caption).bottom) || 0;
      const tag = kicker ? kicker.offsetHeight + parseFloat(getComputedStyle(kicker).marginTop) + 24 : 0;
      const minimum = narrow ? Math.max((88 + navH + (navH ? 32 : 0) + block.offsetHeight) / base, (tag + capH + foot + 32) / (1 - base)) : Math.max(112 + navH + capH + foot + 40, (navH + capH + foot + 40) / 0.84);
      stage.style.setProperty("--content-height", Math.ceil(minimum) + "px");
      spots = rows.map(({ el }) => {
        const r = boxIn(el, nav);
        return narrow ? { x: r.x, y: r.y + r.h - 1, scale: r.w } : { x: r.x - 32, y: r.y + r.h / 2, scale: 1 };
      });
      point();
      const n = rows.length ? boxIn(nav, stage) : { x: w, y: 0, w: 0, h: 0 };
      const boxes = [word, kicker, navLabel, ...rows.map((r) => r.el), lede, cta].filter((el) => el?.isConnected).map((el) => ({ ...boxIn(el, stage), large: el === word, secondary: el === navLabel || el.classList.contains("entry") }));
      shadeSpread({ stage, img, narrow, bleed, boxes, nav: { x: n.x + n.w / 2, y: n.y + n.h / 2 }, config });
      tracker?.refresh();
    }
    measure();
    tracker = trackSpread(ctx, stage, paint);
    let pending = false;
    const schedule = () => {
      if (pending || !scope.alive) return;
      pending = true;
      scope.frame(() => {
        pending = false;
        measure();
      });
    };
    const sizes = new ResizeObserver(schedule);
    scope.observe(sizes);
    sizes.observe(stage);
    const page = new ResizeObserver(() => tracker.refresh());
    scope.observe(page);
    page.observe(document.body);
    scope.listen(window, "resize", schedule, { passive: true });
    scope.listen(img, "load", schedule);
    scope.listen(img, "error", () => {
      img.classList.add("failed");
      schedule();
    });
    document.fonts?.ready.then(schedule);
    if (document.fonts) scope.listen(document.fonts, "loadingdone", schedule);
    return { ...tracker, refresh: measure };
  }

  // components/bleed-photo-giant-word-index/src/index.js
  var defaults = {
    "title": "Stillness",
    "kicker": "Slow mornings, open windows",
    "indexLabel": "In this chapter",
    "index": [
      {
        "label": "Rooms",
        "href": ""
      },
      {
        "label": "Garden",
        "href": ""
      },
      {
        "label": "Kitchen",
        "href": ""
      },
      {
        "label": "Studio",
        "href": ""
      }
    ],
    "lede": "Sample text. A line or two about the place in the picture: what the light does, what the room is for, what a guest notices first.",
    "link": {
      "label": "Look around",
      "href": "#"
    },
    "a11y": {
      "current": "current",
      "indexName": "Contents"
    },
    "photo": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%222400%22%20height%3D%221500%22%20viewBox%3D%220%200%202400%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%222400%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22960%22%20cy%3D%22540%22%20r%3D%22240%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20990%20C%20528%20780%2C%201008%20869.9999999999999%2C%201440%20960%20S%202112%20810%2C%202400%20900%20L%202400%201500%20L%200%201500%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%201200%20C%20720%201050%2C%201440%201350%2C%202400%201140%20L%202400%201500%20L%200%201500%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%201200%201500%20C%201248%201380%2C%201392%201290%2C%201488%201230%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2237.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%222400%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "alt": "",
      "fitMode": "cover",
      "focus": {
        "x": 0.5,
        "y": 0.5
      },
      "focusNarrow": null
    },
    "style": {
      "light": "#f4ede1",
      "shade": "#15120e",
      "accent": "#e7c38b",
      "paper": "#f4ede1",
      "ink": "#15120e"
    },
    "motion": {
      "headingLevel": "h1",
      "wordSize": "huge",
      "parallax": 40,
      "litFollow": true,
      "litIndex": 1,
      "imageShade": 85,
      "glideMs": 90,
      "palette": "brand"
    },
    "font": {
      "serif": "",
      "body": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-bleed-photo-giant-word-index",
    defaults,
    fields: [{ "path": "title", "required": true, "maxLength": 16 }, { "path": "kicker", "maxLength": 40 }, { "path": "indexLabel", "maxLength": 24 }, { "path": "lede", "maxLength": 220 }, { "path": "link.label", "maxLength": 28 }, { "path": "a11y.current", "maxLength": 20 }, { "path": "a11y.indexName", "maxLength": 32 }, { "path": "index.0.label", "maxLength": 42 }, { "path": "index.1.label", "maxLength": 42 }, { "path": "index.2.label", "maxLength": 42 }, { "path": "index.3.label", "maxLength": 42 }],
    links: [{ "path": "link.href" }, { "path": "index.0.href" }, { "path": "index.1.href" }, { "path": "index.2.href" }, { "path": "index.3.href" }],
    slots: [{ "path": "photo", "width": 2400, "height": 1500, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.parallax", "type": "range", "min": 0, "max": 60 }, { "path": "motion.litIndex", "type": "range", "min": 1, "max": 6 }, { "path": "motion.imageShade", "type": "range", "min": 0, "max": 100 }, { "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
