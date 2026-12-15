/*! offset-photo-pair-spread · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var OffsetPhotoPairSpread = (() => {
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

  // components/offset-photo-pair-spread/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/offset-photo-pair-spread/src/runtime/scope.js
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

  // components/offset-photo-pair-spread/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/offset-photo-pair-spread/src/runtime/media.js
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
    const ratio2 = assetRatioOf(entry, slot);
    if (ratio2) {
      box.classList.add("follows-asset");
      box.style.setProperty("--asset-ratio", `${ratio2[0]} / ${ratio2[1]}`);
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

  // components/offset-photo-pair-spread/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/offset-photo-pair-spread/src/runtime/form.js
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

  // components/offset-photo-pair-spread/src/runtime/element.js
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

  // components/offset-photo-pair-spread/src/layout.js
  var css = `
.root { container-type:inline-size; background:var(--base); color:var(--ink) }
.spread {
  --h:clamp(680px,100svh,1100px);
  --margin:calc(clamp(24px,4.2cqw,72px) * var(--density));
  --print-w:clamp(200px,19cqw,380px);
  --print-x:min(calc(12cqw * var(--density)),calc(41cqw - var(--print-w) - 10px));
  --pad:clamp(8px,.85cqw,14px);
  --pivot:max(33%,calc(var(--print-x) + var(--print-w) + 9px));
  --slant:calc(-1 * var(--tilt));
  background:var(--ground); color:var(--ink);
  font-family:var(--body-font,var(--site-font-body,"Segoe UI")),Arial,sans-serif;
  position:relative; isolation:isolate; overflow:clip;
}
.spread.mirror { --slant:var(--tilt) }
.page {
  position:relative; display:grid; grid-template-columns:minmax(0,1fr);
  grid-template-rows:calc(.12 * var(--h)) calc(.38 * var(--h)) calc(.28 * var(--h)) auto;
  min-height:var(--h); align-content:start; padding-bottom:calc(28px * var(--density));
}
.page > *, .scene > * { grid-column:1 }
h2,p,figure,figcaption { margin:0 }
.head,.detail,.notes,.wide-caption { align-self:start; justify-self:start; position:relative }
.head {
  grid-row:2; margin-left:var(--margin); width:min(36%,calc(41% - var(--margin))); z-index:2;
  color:var(--type);
}
.kicker {
  display:flex; gap:calc(10px * var(--density)); align-items:center; position:absolute; bottom:100%;
  margin-bottom:calc(18px * var(--density)); font:500 clamp(11px,.8cqw,12px)/1.35 var(--body-font,var(--site-font-body,"Segoe UI")),Arial,sans-serif;
  color:var(--sub); text-transform:uppercase; letter-spacing:.18em; overflow-wrap:anywhere;
}
.kicker i { width:24px; flex:none; height:1px; background:var(--mark); transform-origin:left }
h2,.index { font-family:var(--serif-font,var(--site-font-serif,"Times New Roman")),Times,serif; font-weight:300 }
h2 { font-size:clamp(46px,6.2cqw,112px); line-height:.94; letter-spacing:-.02em; overflow-wrap:anywhere }
.phrase,.line-mask,.line-ink { display:block }
.phrase { padding-inline:.035em }
.phrase.italic { font-style:italic }
.line-ink { white-space:pre; white-space-collapse:collapse }
.scene { display:contents }
.landscape {
  grid-row:2 / 4; align-self:stretch; justify-self:end; width:58%; position:relative;
  overflow:hidden; background:#b8b1a5; border-radius:var(--round) 0 0 var(--round); z-index:1;
}
.landscape::after { content:""; position:absolute; inset:0; pointer-events:none; border-radius:inherit; box-shadow:inset 0 0 0 1px rgb(0 0 0 / .06) }
.slot:not(:has([src])) > :is(img,video) { visibility:hidden }
.landscape > :is(img,video) { position:absolute; top:calc(-1 * var(--bleed)); height:calc(100% + 2 * var(--bleed)); transform-origin:right center }
.landscape.contained > :is(img,video) { top:0; height:100% }
.detail { grid-row:3 / 5; margin-left:var(--print-x); width:var(--print-w); color:var(--muted); z-index:2 }
.print { position:relative; padding:var(--pad) var(--pad) calc(2.4 * var(--pad)); background:var(--mount);
  box-shadow:0 1px 0 rgb(0 0 0 / .06),0 5px 8px -6px rgb(0 0 0 / .20); transform:rotate(var(--slant)) }
.cast { position:absolute; inset:0; box-shadow:0 22px 44px -26px rgb(0 0 0 / var(--shadow,.38)); pointer-events:none }
.portrait { aspect-ratio:4/5; background:#b8b1a5; border-radius:calc(.5 * var(--round)) }
figcaption { display:flex; gap:calc(8px * var(--density)); align-items:baseline; color:var(--sub); font-size:12px; line-height:1.45 }
figcaption [data-field] { min-width:0; overflow-wrap:anywhere }
.index { color:var(--spot); font-size:13px; font-style:italic; flex:none }
.wide-caption { grid-row:4; margin:calc(12px * var(--density)) 0 0 42%; width:14% }
.print-caption { margin-top:calc(14px * var(--density)) }
.notes { grid-row:4; margin:calc(clamp(20px,2.4cqw,32px) * var(--density)) 0 0 58%; width:min(36ch,28%); z-index:2;
  font-size:clamp(14px,1.05cqw,16px); line-height:1.55; overflow-wrap:anywhere; color:var(--type) }
.link { display:inline-flex; align-items:baseline; max-width:100%; min-height:24px; min-width:24px; gap:.65em;
  color:inherit; text-decoration:none; font-size:13px; font-weight:500; text-transform:uppercase; letter-spacing:.12em; line-height:1.5 }
.notes p + .link { margin-top:calc(16px * var(--density)) }
.link span:first-child { text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:4px; min-width:0 }
.arrow { transition:transform .16s ease-out }
.root .link,.root .link:focus-visible { outline-color:var(--highlight) }
a.link:is(:hover,:focus-visible) .arrow { transform:translateX(4px) }
.horizon { align-self:start; position:relative; grid-row:3; margin-top:calc(.08 * var(--h)); height:1px; display:flex; pointer-events:none }
.horizon i { height:1px; background:var(--rule) }
.before { width:var(--pivot); transform-origin:right }
.after { flex:1; transform-origin:left }
.diamond { position:absolute; left:var(--pivot); top:50%; width:7px; height:7px; background:var(--mark); transform:translate(-50%,-50%) rotate(45deg) }
.mirror .head,.mirror .detail,.mirror .notes,.mirror .wide-caption { justify-self:end; margin-left:0; text-align:right }
.mirror .head { margin-right:var(--margin) }
.mirror .detail { margin-right:var(--print-x) }
.mirror .wide-caption { margin-right:42% }
.mirror .notes { margin-right:58% }
.mirror .landscape { justify-self:start; border-radius:0 var(--round) var(--round) 0 }
.mirror .landscape > :is(img,video) { transform-origin:left center }
.mirror .horizon { transform:scaleX(-1) }
.mirror .kicker { right:0; flex-direction:row-reverse }
.mirror figcaption { flex-direction:row-reverse }
@container (max-width:719.98px) {
  .spread { --margin:calc(20px * var(--density)); --print-x:var(--margin); --print-w:46cqw; --pad:8px; --pivot:calc(100% - 28px) }
  .page { grid-template-rows:auto auto auto auto; min-height:100svh; padding-top:max(88px,10svh); padding-bottom:calc(32px * var(--density)) }
  .head { grid-row:1; width:calc(100% - 2 * var(--margin)); margin-bottom:calc(28px * var(--density)) }
  .kicker { position:static; margin-bottom:calc(12px * var(--density)) }
  h2 { font-size:clamp(38px,11cqw,56px); line-height:.99 }
  .landscape { grid-row:2; width:84%; aspect-ratio:4/3 }
  .detail { grid-row:3; margin-top:-56px }
  .horizon { grid-row:3; margin-top:calc(-56px + .625 * (var(--print-w) - 2 * var(--pad)) + 1.7 * var(--pad)) }
  .wide-caption { grid-row:3; --cap-start:calc(var(--print-x) + var(--print-w) + 14px);
    margin:calc(10px * var(--density)) 0 0 var(--cap-start); width:calc(100% - var(--cap-start) - var(--margin));
    background:var(--ground); z-index:1 }
  .mirror .wide-caption { margin-right:var(--cap-start) }
  .print-caption { margin-top:calc(12px * var(--density)) }
  .notes { grid-row:4; margin:calc(24px * var(--density)) 0 0 16%; width:calc(84% - var(--margin)); font-size:15px }
  .mirror .notes { margin-right:16% }
  .notes p + .link { margin-top:calc(14px * var(--density)) }
}
@media (max-height:599.98px) {
  .spread { --h:600px }
  .page { min-height:600px }
}
.spread.still .arrow { transition:none }
.spread.still a.link:is(:hover,:focus-visible) .arrow { transform:none }
.spread.still a.link:is(:hover,:focus-visible) span:first-child { text-decoration-thickness:2px }
@media print {
  .spread * { opacity:1!important; clip-path:none!important; transform:none!important; transition:none!important; box-shadow:none!important }
  .spread .print { transform:rotate(var(--slant))!important }
  .spread .diamond { transform:translate(-50%,-50%) rotate(45deg)!important }
  .spread.mirror .horizon { transform:scaleX(-1)!important }
}
`;

  // components/offset-photo-pair-spread/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease2) {
    if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
    let t = clamp((value - inLow) / (inHigh - inLow));
    if (ease2) t = ease2(t);
    return lerp(outLow, outHigh, t);
  }
  var segment = (progress, start, end, ease2) => remap(progress, start, end, 0, 1, ease2);

  // components/offset-photo-pair-spread/src/title-lines.js
  function lineStrings(node) {
    const source = node.firstChild;
    if (!source) return [];
    const range = document.createRange(), lines = [];
    const threshold = parseFloat(getComputedStyle(node).lineHeight) * 0.55;
    let start = 0, offset = 0, previous;
    for (const letter of source.data) {
      range.setStart(source, offset);
      range.setEnd(source, offset + letter.length);
      const rect = range.getBoundingClientRect();
      if (rect.width > 0) {
        const middle = rect.top + rect.height / 2;
        if (previous !== void 0 && Math.abs(middle - previous) > threshold) {
          lines.push(source.data.slice(start, offset));
          start = offset;
        }
        previous = middle;
      }
      offset += letter.length;
    }
    lines.push(source.data.slice(start));
    return lines;
  }
  function fitHeading(heading, phrases, narrow, room, make) {
    heading.style.removeProperty("font-size");
    for (const { node, value } of phrases) node.textContent = value;
    const max = parseFloat(getComputedStyle(heading).fontSize);
    const fits = () => {
      const line = parseFloat(getComputedStyle(heading).lineHeight);
      return heading.offsetHeight <= Math.min(room, line * (narrow ? 5 : 4)) + 1 && phrases.every(({ node }) => node.scrollWidth <= node.clientWidth + 1);
    };
    if (!fits()) {
      let low = 10, high = max;
      while (high - low > 0.25) {
        const mid = (high + low) / 2;
        heading.style.fontSize = mid + "px";
        if (fits()) low = mid;
        else high = mid;
      }
      heading.style.fontSize = low + "px";
    }
    const broken = phrases.map(({ node }) => lineStrings(node)), rows = [];
    phrases.forEach(({ node }, i) => {
      const masks = broken[i].map((value) => {
        const mask = make("span", "line-mask"), ink = make("span", "line-ink", value);
        mask.append(ink);
        rows.push({ mask, ink });
        return mask;
      });
      node.replaceChildren(...masks);
    });
    return rows;
  }

  // components/offset-photo-pair-spread/src/effect.js
  var rgb = (color) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  var light = (color) => rgb(color).map((v) => v / 255).reduce((sum, v, i) => sum + [0.2126, 0.7152, 0.0722][i] * (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), 0);
  var ratio = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);
  function readable(color, paper, minimum) {
    if (ratio(color, paper) >= minimum) return color;
    const target = ratio("#ffffff", paper) > ratio("#000000", paper) ? 255 : 0;
    const original = rgb(color);
    for (let i = 1; i <= 32; i++) {
      const mixed = "#" + original.map((v) => Math.round(v + (target - v) * i / 32).toString(16).padStart(2, "0")).join("");
      if (ratio(mixed, paper) >= minimum || i === 32) return mixed;
    }
  }
  var cubic = (t, a, b) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
  var easing = Array.from({ length: 257 }, (_, i) => {
    if (i === 0 || i === 256) return i / 256;
    let low = 0, high = 1;
    for (let j = 0; j < 15; j++) {
      const t = (low + high) / 2;
      if (cubic(t, 0.2, 0.1) < i / 256) low = t;
      else high = t;
    }
    return cubic((low + high) / 2, 0.7, 1);
  });
  var ease = (t) => {
    const n = t * 256, i = Math.floor(n);
    return easing[i] + ((easing[i + 1] ?? 1) - easing[i]) * (n - i);
  };
  function setup(ctx) {
    const { root, host, config, motion, make, text, scope } = ctx;
    const page = make("div", "page"), spread = make("section", "spread");
    const style = config.style, theme = motion.palette === "theme";
    const paper = theme ? style.base : style.paper, dark = light(paper) < 0.24;
    const oppositeTheme = !theme && light(style.base) < 0.24 !== dark;
    const mount2 = oppositeTheme && light(style.mat) < 0.24 !== dark ? dark ? "#393634" : "#fbf8f2" : style.mat;
    const rule = oppositeTheme && light(style.line) < 0.24 !== dark ? dark ? "#55504b" : "#cfc6b6" : style.line;
    for (const [key, value] of Object.entries({
      ground: paper,
      type: readable(style.ink, paper, 7),
      sub: readable(style.muted, paper, 4.5),
      mark: theme ? style.highlight : style.accent,
      spot: readable(theme ? style.highlight : style.accent, paper, 4.5),
      mount: mount2,
      rule,
      shadow: dark ? 0.55 : 0.38,
      tilt: motion.tilt + "deg",
      round: motion.radius + "px",
      density: motion.density,
      bleed: Math.max(36, motion.parallax) + "px"
    })) spread.style.setProperty("--" + key, value);
    for (const role of ["serif", "body"]) if (config.font[role]) spread.style.setProperty("--" + role + "-font", config.font[role]);
    spread.classList.toggle("mirror", motion.mirror);
    const decoration = (tag, name, value) => {
      const el = make(tag, name, value);
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const horizon = decoration("div", "horizon"), before = make("i", "before"), after = make("i", "after"), diamond = make("b", "diamond");
    horizon.append(before, after, diamond);
    const head = make("header", "head"), heading = make("h2"), phrases = [];
    head.dataset.actBlock = "enter";
    let kicker, dash;
    if (config.kicker.trim()) {
      kicker = make("div", "kicker");
      dash = decoration("i");
      kicker.append(dash, text("span", "", "kicker"));
      head.append(kicker);
    }
    for (const path of ["title", "titleItalic"]) {
      if (!config[path].trim()) continue;
      const node = text("span", path === "title" ? "phrase" : "phrase italic", path);
      heading.append(node);
      phrases.push({ node, value: config[path] });
    }
    heading.setAttribute("aria-label", phrases.map((p) => p.value).join(" "));
    head.append(heading);
    const wideFigure = make("figure", "scene"), large = ctx.slot("pair.large", { className: "landscape" });
    large.dataset.actBlock = "read";
    const bigImage = large.firstElementChild, entry = config.pair.large;
    const contained = bigImage.style.objectFit === "contain";
    large.classList.toggle("contained", contained);
    const suppliedFocus = bigImage.style.objectPosition;
    function focus(narrow) {
      const point = narrow && entry.focusNarrow || !entry.focalPoint && entry.focalX == null && entry.focalY == null && entry.focus;
      bigImage.style.objectPosition = point && Number.isFinite(point.x) && Number.isFinite(point.y) ? [point.x, point.y].map((v) => clamp(v) * 100 + "%").join(" ") : suppliedFocus;
    }
    const detail = make("figure", "detail"), print = make("div", "print"), cast = decoration("i", "cast");
    const portrait = ctx.slot("pair.small", { className: "portrait" });
    const smallEntry = config.pair.small;
    if (!smallEntry.focalPoint && smallEntry.focalX == null && smallEntry.focalY == null && smallEntry.focus) {
      const { x, y } = smallEntry.focus;
      if (Number.isFinite(x) && Number.isFinite(y)) portrait.firstElementChild.style.objectPosition = [x, y].map((v) => clamp(v) * 100 + "%").join(" ");
    }
    print.append(cast, portrait);
    detail.append(print);
    wideFigure.append(large);
    const captions = [];
    let numbers;
    try {
      numbers = new Intl.NumberFormat(document.documentElement.lang || void 0, { minimumIntegerDigits: 2 });
    } catch {
      numbers = new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2 });
    }
    for (const [i, key] of ["large", "small"].entries()) {
      if (!config.pair[key].caption.trim()) continue;
      const cap = make("figcaption", i ? "print-caption" : "wide-caption");
      if (motion.captionNumbers) cap.append(make("span", "index", numbers.format(i + 1)));
      cap.append(text("span", "", "pair." + key + ".caption"));
      (i ? detail : wideFigure).append(cap);
      captions.push(cap);
    }
    const notes = make("div", "notes");
    if (config.body.trim()) notes.append(text("p", "", "body"));
    if (config.link.label.trim()) {
      const url = ctx.href("link.href"), link = make(url ? "a" : "span", "link");
      if (url) link.href = url;
      link.append(text("span", "", "link.label"), decoration("span", "arrow", "→"));
      notes.append(link);
    }
    (notes.childElementCount ? notes : detail).dataset.actBlock = "leave";
    page.append(head, horizon, wideFigure, detail, notes);
    spread.append(page);
    root.append(spread);
    let quality = host.spreadQuality || "full";
    let still = false, simple = false, lines = [], viewport = innerHeight, height = 0, ceiling = 0;
    const initialBox = host.getBoundingClientRect();
    let initialVisible = initialBox.top < viewport && initialBox.bottom > 0;
    let lockedAt = null, visible = false, target = 1, painted = 1, tick = 0, lastTime = 0, sampledY = window.scrollY;
    const sign = motion.mirror ? -1 : 1;
    function paint(value) {
      painted = value;
      const p = still || lockedAt !== null ? 1 : clamp(value), q = still || lockedAt !== null ? 0 : clamp(value - 1);
      const unveil = segment(p, 0.05, 0.5, ease), fall = segment(p, 0.3, 0.7, ease), trace = segment(p, 0.2, 0.55, ease);
      const symbol = segment(p, 0.16, 0.34, ease), copy2 = segment(p, 0.55, 0.82, ease);
      const cut = (1 - unveil) * 100 + "%";
      large.style.clipPath = unveil === 1 ? "none" : motion.mirror ? "inset(0 " + cut + " 0 0)" : "inset(0 0 0 " + cut + ")";
      const travel = simple || contained ? 0 : motion.parallax * (1 - p - q);
      bigImage.style.transform = "translateY(" + travel + "px) scale(" + (simple || contained ? 1 : 1 + 0.08 * (1 - unveil)) + ")";
      before.style.transform = after.style.transform = "scaleX(" + trace + ")";
      diamond.style.transform = "translate(-50%,-50%) rotate(" + (45 + 90 * symbol) + "deg) scale(" + symbol + ")";
      const angle = sign * (-motion.tilt + (simple ? 0 : 5 * (1 - fall)));
      print.style.transform = "translateY(" + (80 * (1 - fall) - (simple ? 0 : 3.2 * motion.parallax * q)) + "px) rotate(" + angle + "deg)";
      print.style.opacity = segment(p, 0.3, 0.42, ease);
      cast.style.opacity = fall;
      head.style.transform = "translateY(" + -16 * q + "px)";
      lines.forEach(({ mask, ink }, i) => {
        const start = 0.28 + 0.06 * i, rise = segment(p, start, start + 0.3, ease);
        mask.style.clipPath = rise === 1 ? "none" : "inset(-.03em -.12em 0)";
        ink.style.transform = "translateY(" + 1.05 * (1 - rise) + "em)";
      });
      if (kicker) {
        const k = segment(p, 0.24, 0.4, ease);
        kicker.style.opacity = k;
        dash.style.transform = "scaleX(" + k + ")";
      }
      for (const el of [...captions, notes]) {
        el.style.opacity = copy2;
        el.style.transform = "translateY(" + 10 * (1 - copy2) + "px)";
      }
    }
    function cancelFrame() {
      cancelAnimationFrame(tick);
      tick = 0;
    }
    function glide(time) {
      tick = 0;
      const delta = Math.max(1, time - lastTime);
      lastTime = time;
      const next = target + (painted - target) * Math.exp(-5 * delta / motion.glideMs);
      if (Math.abs(target - next) < 1e-4) {
        paint(target);
        return;
      }
      paint(next);
      tick = requestAnimationFrame(glide);
    }
    function sample(immediate = false) {
      sampledY = window.scrollY;
      if (lockedAt !== null && Math.abs(lockedAt - sampledY) > 1) lockedAt = null;
      if (still || lockedAt !== null) {
        cancelFrame();
        paint(1);
        return;
      }
      const top = host.getBoundingClientRect().top, origin2 = top + sampledY;
      if (top >= viewport) initialVisible = false;
      const runway = Math.max(1, Math.min(viewport, ceiling - (origin2 - viewport)));
      target = (initialVisible ? 1 : clamp((viewport - top) / runway)) + clamp(-top / height);
      if (immediate || !motion.glideMs || Math.abs(target - painted) > 0.3) {
        cancelFrame();
        paint(target);
      } else if (!tick && painted !== target) {
        lastTime = performance.now();
        tick = requestAnimationFrame(glide);
      }
    }
    function onScroll() {
      sample();
    }
    let offScroll = null, watchdog = 0;
    function watch() {
      if (offScroll) {
        offScroll();
        offScroll = null;
      }
      clearInterval(watchdog);
      if (visible && !still) {
        offScroll = scope.listen(window, "scroll", onScroll, { passive: true });
        watchdog = setInterval(() => {
          if (sampledY !== window.scrollY || tick && performance.now() - lastTime > 100) sample(true);
        }, 150);
      }
    }
    function modes() {
      still = ctx.editing || ctx.reduced || quality === "static" || viewport < 600;
      simple = still || quality === "simplified" || navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
      spread.classList.toggle("still", still);
      watch();
    }
    let lastWidth = -1, lastViewport = -1;
    const measure = (fontsChanged = false) => {
      if (!scope.alive) return;
      const width = root.clientWidth;
      viewport = innerHeight;
      if (fontsChanged || lastWidth !== width || lastViewport !== viewport) {
        const narrow = width < 720, frameH = viewport < 600 ? 600 : clamp(viewport, 680, 1100);
        lines = fitHeading(heading, phrases, narrow, narrow ? Infinity : frameH * 0.38 - 24, make);
        focus(narrow);
        lastWidth = width;
        lastViewport = viewport;
        modes();
      }
      height = Math.max(1, host.offsetHeight);
      ceiling = Math.max(0, document.documentElement.scrollHeight - viewport);
      sample(true);
    };
    measure(true);
    document.fonts?.ready.then(() => measure(true));
    if (document.fonts) scope.listen(document.fonts, "loadingdone", () => measure(true));
    const resize = new ResizeObserver(() => measure());
    resize.observe(root);
    resize.observe(document.body);
    scope.observe(resize);
    scope.listen(window, "resize", () => measure());
    const observer = new IntersectionObserver((entries) => {
      visible = entries.at(-1).isIntersecting;
      watch();
      sample(true);
    });
    observer.observe(host);
    scope.observe(observer);
    scope.add(() => {
      cancelFrame();
      clearInterval(watchdog);
    });
    const origin = () => window.scrollY + host.getBoundingClientRect().top;
    function locate(id) {
      const start = origin(), max = Math.max(0, document.documentElement.scrollHeight - viewport);
      const runway = clamp(max - (start - viewport), 1, viewport);
      const positions = { enter: start - viewport + 0.95 * runway, read: start, settling: start - viewport + 0.55 * runway, leave: start + 0.05 * height };
      if (Object.hasOwn(positions, id)) {
        if (id === "settling" && !still) initialVisible = false;
        return clamp(positions[id], 0, max);
      }
      const field = [...page.querySelectorAll("[data-field]")].find((el) => el.dataset.field === id);
      const block = field || (id === "link.href" ? notes : null);
      if (!block) return null;
      lockedAt = clamp(window.scrollY + block.getBoundingClientRect().top - viewport * 0.35, 0, max);
      cancelFrame();
      paint(1);
      return lockedAt;
    }
    return {
      refresh: () => measure(),
      locate,
      reveal(path) {
        const slot = path === "pair.small" ? print : large;
        slot.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
        lockedAt = window.scrollY;
        cancelFrame();
        paint(1);
      },
      setQuality(mode) {
        quality = mode;
        host.spreadQuality = mode;
        modes();
        sample(true);
      }
    };
  }

  // components/offset-photo-pair-spread/src/index.js
  var defaults = {
    "kicker": "Two views",
    "title": "Wide open,",
    "titleItalic": "close at hand.",
    "body": "Sample text. A few lines that tie the two pictures together: the whole place at a glance, and one small thing up close that a visitor would remember.",
    "link": {
      "label": "Read more",
      "href": "#"
    },
    "pair": {
      "large": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%222400%22%20height%3D%221600%22%20viewBox%3D%220%200%202400%201600%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%222400%22%20height%3D%221600%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22960%22%20cy%3D%22576%22%20r%3D%22256%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%201056%20C%20528%20832%2C%201008%20927.9999999999999%2C%201440%201024%20S%202112%20864%2C%202400%20960%20L%202400%201600%20L%200%201600%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%201280%20C%20720%201120%2C%201440%201440%2C%202400%201216%20L%202400%201600%20L%200%201600%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%201200%201600%20C%201248%201472%2C%201392%201376%2C%201488%201312%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2240%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%222400%22%20height%3D%221600%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "caption": "Sample caption — the view from the path"
      },
      "small": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22983.9999999999999%22%20cy%3D%22240%22%20r%3D%22144%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20216%201500%20C%20240%201050%2C%20480%20900%2C%20744%20900%20C%201008%20900%2C%201248%201050%2C%201272%201500%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22663.36%22%20y%3D%22750%22%20width%3D%22161.28%22%20height%3D%22180%22%20rx%3D%2257.599999999999994%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22630%22%20r%3D%22192%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "alt": "",
        "caption": "Sample caption — a detail by the door"
      }
    },
    "style": {
      "paper": "#f2ede3",
      "ink": "#24211d",
      "muted": "#776f63",
      "line": "#cfc6b6",
      "mat": "#fbf8f2",
      "accent": "#9a3b2e",
      "base": "#f2ede3",
      "highlight": "#9a3b2e"
    },
    "motion": {
      "parallax": 30,
      "tilt": 1.5,
      "mirror": false,
      "radius": 0,
      "density": 1,
      "captionNumbers": true,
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
    tag: "vt-offset-photo-pair-spread",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 32 }, { "path": "title", "maxLength": 40, "required": true }, { "path": "titleItalic", "maxLength": 40 }, { "path": "body", "maxLength": 220 }, { "path": "link.label", "maxLength": 28 }, { "path": "pair.large.caption", "maxLength": 60 }, { "path": "pair.small.caption", "maxLength": 60 }],
    links: [{ "path": "link.href" }],
    slots: [{ "path": "pair.large", "width": 2400, "height": 1600 }, { "path": "pair.small", "width": 1200, "height": 1500 }],
    motions: [{ "path": "motion.parallax", "type": "range", "min": 0, "max": 60 }, { "path": "motion.tilt", "type": "range", "min": 0, "max": 4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }, { "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
