/*! dark-plate-crosses-photo-corner · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var DarkPlateCrossesPhotoCorner = (() => {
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

  // components/dark-plate-crosses-photo-corner/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/dark-plate-crosses-photo-corner/src/runtime/scope.js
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

  // components/dark-plate-crosses-photo-corner/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/dark-plate-crosses-photo-corner/src/runtime/media.js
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

  // components/dark-plate-crosses-photo-corner/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/dark-plate-crosses-photo-corner/src/runtime/form.js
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

  // components/dark-plate-crosses-photo-corner/src/runtime/element.js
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

  // components/dark-plate-crosses-photo-corner/src/styles.js
  var css = `
.root { container-type:inline-size }
.spread {
  --margin:clamp(24px,4.2cqw,72px);
  --plate-width:clamp(380px,33cqw,520px);
  --plate-start:7.5%;
  --type-size:clamp(30px,2.9cqw,48px);
  position:relative; isolation:isolate; overflow:hidden; width:100%;
  height:max(clamp(640px,100svh,1080px),var(--needed,0px));
  background:var(--paper); color:var(--ink);
  font:400 15px/1.55 var(--body-face,var(--site-font-body,Arial,sans-serif));
}
.spread :is(h2,p,dl,dd) { margin:0 }
.frame.slot { position:absolute; inset:0 0 auto 22%; height:86%; background:#a39c90; border-radius:var(--radius) 0 0 var(--radius); overflow:hidden }
.frame.slot > :is(img,video) { position:absolute; top:calc(-1 * var(--bleed)); height:calc(100% + 2 * var(--bleed)); transform-origin:right top }
.frame.slot > :not([src]) { visibility:hidden }
.frame.slot > .contained { top:0; height:100% }
.marks { position:absolute; inset:0; pointer-events:none }
.mark { position:absolute; display:block; background:var(--line) }
.mark-x { left:var(--margin); right:78%; top:86%; height:1px; transform-origin:right }
.mark-y { top:86%; bottom:calc(var(--margin) * .6); left:22%; width:1px; transform-origin:top }
.mark::after { content:""; position:absolute; background:inherit; opacity:var(--tick,1) }
.mark-x::after { left:0; top:-2px; width:1px; height:5px }
.mark-y::after { left:-2px; bottom:0; width:5px; height:1px }
.plate {
  position:absolute; bottom:6%; left:var(--plate-start); width:var(--plate-width); min-height:10%;
  padding:calc(clamp(32px,3.2cqw,52px) * var(--density)); border-radius:var(--radius);
  background:var(--stock); color:var(--letter); caret-color:var(--plate-ink); overflow-wrap:anywhere;
}
.kicker { display:flex; align-items:center; gap:12px; font-size:clamp(11px,.8cqw,12px); font-weight:500; line-height:1.4; letter-spacing:.18em; text-transform:uppercase; color:var(--minor-letter) }
.kicker::before { content:""; flex:0 0 24px; height:1px; background:var(--rule-accent) }
.heading,.specs dd,.figure-mark { font-family:var(--serif-face,var(--site-font-serif,Georgia,"Times New Roman",serif)) }
.heading { font-size:var(--fit-size,var(--type-size)); font-weight:400; letter-spacing:-.012em; line-height:1.04 }
.heading > * { display:block }
.heading em { font-style:italic; font-weight:400 }
.body-copy { font-size:clamp(14px,1.05cqw,16px); line-height:1.55; color:var(--body-letter) }
.spread .plate > * + * { margin-top:calc(18px * var(--density)) }
.plate > :is(.specs,.link-row):not(:first-child) { margin-top:calc(24px * var(--density)) }
.specs > div { display:grid; grid-template-columns:minmax(0,.92fr) minmax(0,1.35fr); gap:12px; align-items:center; min-height:40px; padding-block:5px; border-top:1px solid var(--hairline) }
.specs dt,.side-note { text-transform:uppercase; font-size:11px; line-height:1.45 }
.specs dt { letter-spacing:.16em; color:var(--minor-letter) }
.specs dd { font-size:clamp(16px,1.16cqw,17px); line-height:1.25; text-align:end }
.link-row { display:flex }
.plate-link { display:inline-flex; gap:10px; align-items:center; max-width:100%; min-height:24px; padding:3px 0; color:inherit; font-size:13px; font-weight:500; line-height:1.45; letter-spacing:.12em; text-transform:uppercase; text-decoration:none }
.plate-link span { min-width:0; text-decoration:underline; text-underline-offset:4px; text-decoration-thickness:1px }
.plate-link i { position:relative; flex:0 0 13px; height:1px; background:currentColor; transition:transform 160ms ease-out }
.plate-link i::after { content:""; position:absolute; right:0; top:-3px; width:7px; height:7px; border:solid currentColor; border-width:1px 1px 0 0; transform:rotate(45deg) }
a.plate-link:is(:hover,:focus-visible) i { transform:translateX(4px) }
.folio { display:contents; color:var(--margin-ink); caret-color:var(--muted) }
.side-note { position:absolute; left:var(--margin); top:max(112px,14%); writing-mode:vertical-rl; transform:rotate(180deg); display:flex; align-items:center; gap:12px; letter-spacing:.22em; overflow-wrap:anywhere }
.side-note::after { content:""; width:1px; height:36px; flex:none; background:var(--line) }
@container (min-width:720px) {
  .side-note.upright-note { transform:none; text-orientation:upright }
  .side-note.upright-note::after { order:-1 }
}
.caption { position:absolute; top:calc(86% + 14px); right:var(--margin); left:calc(var(--plate-start) + var(--plate-width) + 20px); text-align:right; font-size:12px; line-height:1.45; letter-spacing:.04em; overflow-wrap:anywhere }
.figure-mark { font-style:italic; color:var(--ink); font-size:13px }
.figure-mark + span { margin-inline-start:.8em }
.mirror .frame { inset-inline:0 22%; border-radius:0 var(--radius) var(--radius) 0 }
.mirror .frame > * { transform-origin:left top }
.mirror .plate { left:auto; right:var(--plate-start) }
.mirror .mark-x { left:78%; right:var(--margin); transform-origin:left }
.mirror .mark-x::after { left:auto; right:0 }
.mirror .mark-y { left:auto; right:22% }
.mirror .side-note { left:auto; right:var(--margin) }
.mirror .caption { left:var(--margin); right:calc(var(--plate-start) + var(--plate-width) + 20px); text-align:left }
.still .plate-link i { transition:none; transform:none!important }
.still a.plate-link:is(:hover,:focus-visible) span { text-decoration-thickness:2px }
@container (max-width:1023px) { .spread { --plate-width:clamp(340px,33cqw,520px) } }
@media (max-height:559px) { .spread { height:max(560px,var(--needed,0px)) } }
@container (max-width:719.98px) {
  .spread { --type-size:clamp(26px,7.4cqw,34px); height:auto; min-height:clamp(640px,100svh,1000px); padding-bottom:24px }
  .spread .frame { position:relative; inset:auto; width:100%; height:min(118cqw,60svh); border-radius:0 }
  .spread .plate { position:relative; inset:auto; margin:-88px 0 0 20px; width:calc(100% - 20px); min-height:0; padding:calc(28px * var(--density)) calc(24px * var(--density)) }
  .mirror .plate { margin-left:0; margin-right:20px }
  .body-copy { font-size:15px }
  .specs > div { min-height:44px }
  .marks { display:none }
  .folio { position:relative; margin:24px 20px 0; padding-top:10px; display:flex; align-items:baseline; justify-content:space-between; flex-wrap:wrap; gap:6px 16px }
  .folio::before { content:""; position:absolute; inset:0 0 auto; height:1px; background:var(--line); transform:scaleX(var(--closing,1)); transform-origin:left }
  .mirror .folio { flex-direction:row-reverse }
  .mirror .folio::before { transform-origin:right }
  .spread .side-note,.spread .caption { position:static; max-width:100%; overflow-wrap:anywhere }
  .spread .side-note { display:block; writing-mode:horizontal-tb; transform:none; letter-spacing:.14em }
  .side-note::after { display:none }
  .spread .caption { margin-inline-start:auto }
  .mirror .caption { margin-inline:0 auto }
}
@media (max-height:559px) {
  @container (max-width:719.98px) { .spread { min-height:560px } }
}
@media print {
  .spread,.plate { print-color-adjust:exact; -webkit-print-color-adjust:exact }
  .spread :is(.frame,.frame > *, .plate,.plate > *, .mark,.caption,.side-note) { clip-path:none!important; opacity:1!important; translate:none!important }
  .spread :is(.frame > *, .plate,.plate > *, .mark) { transform:none!important }
  .spread,.folio { --closing:1!important; --tick:1!important }
}
`;

  // components/dark-plate-crosses-photo-corner/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease2) {
    if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
    let t = clamp((value - inLow) / (inHigh - inLow));
    if (ease2) t = ease2(t);
    return lerp(outLow, outHigh, t);
  }
  var segment = (progress, start, end, ease2) => remap(progress, start, end, 0, 1, ease2);

  // components/dark-plate-crosses-photo-corner/src/effect.js
  var rgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
  function luminance(color) {
    const [r, g, b] = rgb(color).map((n) => {
      const x = n / 255;
      return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function contrast(a, b) {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function mix(a, b, weight) {
    const other = rgb(b);
    return "#" + rgb(a).map((n, i) => Math.round(n + (other[i] - n) * weight).toString(16).padStart(2, "0")).join("");
  }
  function readable(color, stock, minimum) {
    if (contrast(color, stock) >= minimum) return color;
    const end = contrast("#000000", stock) > contrast("#ffffff", stock) ? "#000000" : "#ffffff";
    for (let i = 1; i < 20; i++) {
      const next = mix(color, end, i / 20);
      if (contrast(next, stock) >= minimum) return next;
    }
    return end;
  }
  var cubic = (t, a, b) => 3 * t * (1 - t) ** 2 * a + 3 * t ** 2 * (1 - t) * b + t ** 3;
  var samples = Array.from({ length: 129 }, (_, i) => {
    if (i === 0 || i === 128) return i / 128;
    let lo = 0, hi = 1;
    for (let j = 0; j < 15; j++) {
      const t = (lo + hi) / 2;
      if (cubic(t, 0.2, 0.1) < i / 128) lo = t;
      else hi = t;
    }
    return cubic((lo + hi) / 2, 0.7, 1);
  });
  function ease(x) {
    const index = Math.min(127, Math.floor(x * 128));
    return samples[index] + (samples[index + 1] - samples[index]) * (x * 128 - index);
  }
  var stage = (p, a, b) => segment(p, a, b, ease);
  var fraction = (value) => clamp(value, 0, 1);
  function setup(ctx) {
    const { root, config, make, text, motion, scope } = ctx;
    const spread = make("section", motion.mirror ? "spread mirror" : "spread");
    spread.dataset.actBlock = "read";
    const frame = ctx.slot("photo", { className: "frame" });
    frame.dataset.actBlock = "leave";
    const image = frame.firstElementChild;
    if (!image.hasAttribute("src")) image.setAttribute("aria-hidden", "true");
    const contained = image.style.objectFit === "contain";
    image.classList.toggle("contained", contained);
    const photo = config.photo;
    const hostFocus = photo.focalPoint || Number.isFinite(photo.focalX) || Number.isFinite(photo.focalY);
    const point = (focus) => [focus.x, focus.y].every(Number.isFinite) ? fraction(focus.x) * 100 + "% " + fraction(focus.y) * 100 + "%" : null;
    const wideFocus = !hostFocus && photo.focus && point(photo.focus) || image.style.objectPosition;
    const narrowFocus = photo.focusNarrow && point(photo.focusNarrow) || wideFocus;
    const marks = make("div", "marks");
    marks.setAttribute("aria-hidden", "true");
    const horizontal = make("i", "mark mark-x"), vertical = make("i", "mark mark-y");
    marks.append(horizontal, vertical);
    const plate = make("div", "plate");
    plate.dataset.actBlock = "enter";
    const has = (path) => String(readPath(config, path) ?? "").trim().length > 0;
    if (has("kicker")) plate.append(text("div", "kicker", "kicker"));
    const heading = make("h2", "heading");
    heading.append(text("span", "", "title"));
    if (has("titleItalic")) heading.append(text("em", "", "titleItalic"));
    plate.append(heading);
    if (has("body")) plate.append(text("p", "body-copy", "body"));
    const specs = make("dl", "specs");
    config.specs.slice(0, 4).forEach((item, index) => {
      if (!item.label.trim() || !item.value.trim()) return;
      const row = make("div"), path = "specs." + index;
      row.append(text("dt", "", path + ".label"), text("dd", "", path + ".value"));
      specs.append(row);
    });
    if (specs.childElementCount) plate.append(specs);
    if (has("link.label")) {
      const href = ctx.href("link.href");
      const link = make(href ? "a" : "span", "plate-link");
      if (href) link.setAttribute("href", href);
      const arrow = make("i");
      arrow.setAttribute("aria-hidden", "true");
      link.append(text("span", "", "link.label"), arrow);
      const row = make("div", "link-row");
      row.append(link);
      plate.append(row);
    }
    const folio = make("div", "folio");
    if (has("aside")) {
      const note = text("div", "side-note", "aside");
      if (/\p{Script=Han}/u.test(note.textContent)) note.classList.add("upright-note");
      folio.append(note);
    }
    if (has("captionMark") || has("caption")) {
      const caption = make("p", "caption");
      if (has("captionMark")) caption.append(text("span", "figure-mark", "captionMark"));
      if (has("caption")) caption.append(text("span", "", "caption"));
      folio.append(caption);
    }
    spread.append(frame, marks, plate, folio);
    const style = config.style;
    const theme = motion.palette === "theme";
    const stock = theme ? style.ink : style.plate;
    const source = theme || contrast(style.paper, stock) > contrast(style.plateInk, stock) ? style.paper : style.plateInk;
    const letter = readable(source, stock, 7);
    const variables = {
      stock,
      letter,
      "minor-letter": readable(mix(stock, letter, 0.71), stock, 4.5),
      "body-letter": readable(mix(stock, letter, 0.88), stock, 4.5),
      "margin-ink": readable(style.muted, style.paper, 4.5),
      hairline: mix(stock, letter, 0.22),
      "rule-accent": readable(style.accent, stock, 3),
      density: motion.density,
      radius: motion.radius + "px",
      bleed: (contained ? 0 : motion.parallax) + "px"
    };
    for (const [key, value] of Object.entries(variables)) spread.style.setProperty("--" + key, value);
    for (const key of ["body", "serif"]) if (config.font[key]) spread.style.setProperty("--" + key + "-face", config.font[key]);
    root.append(spread);
    const groups = [...plate.children], notes = [...folio.children];
    let quality = "full", still = false, visible = false, firstVisible = false;
    let height = 1, vh = 1, entryDistance = 1, maxY = 0;
    let destination = null, lastY = NaN, pending = 0, target = 1, painted = 1, lastTime = 0;
    let offScroll = null, fallback = 0;
    function draw(position) {
      painted = position;
      const p = fraction(position), q = fraction(position - 1);
      const reveal = stage(p, 0.05, 0.55), rule = stage(p, 0.4, 0.66), rise = stage(p, 0.45, 0.8);
      frame.style.clipPath = reveal === 1 ? "none" : "inset(0 0 " + (100 - 100 * reveal) + "% 0)";
      image.style.transform = still || quality === "simplified" || contained ? "none" : "translateY(" + motion.parallax * (1 - p - 0.9 * q) + "px) scale(" + (1 + 0.08 * (1 - reveal)) + ")";
      horizontal.style.transform = "scaleX(" + rule + ")";
      vertical.style.transform = "scaleY(" + rule + ")";
      spread.style.setProperty("--tick", stage(p, 0.62, 0.66));
      folio.style.setProperty("--closing", rule);
      plate.style.clipPath = rise === 1 ? "none" : "inset(" + (100 - rise * 100) + "% 0 0 0)";
      plate.style.transform = "translateY(" + (96 * (1 - rise) - 28 * q) + "px)";
      groups.forEach((el, i) => {
        const amount = stage(p, 0.6 + 0.04 * i, 0.76 + 0.04 * i);
        el.style.opacity = amount;
        el.style.transform = amount === 1 ? "none" : "translateY(" + 12 * (1 - amount) + "px)";
      });
      for (const note of notes) note.style.opacity = stage(p, 0.62, 0.82);
    }
    function stopFrame() {
      cancelAnimationFrame(pending);
      pending = 0;
    }
    function animate(now) {
      pending = 0;
      const elapsed = Math.max(0, now - lastTime);
      lastTime = now;
      const next = target + (painted - target) * Math.exp(-4 * elapsed / motion.glideMs);
      if (Math.abs(next - target) < 2e-4) {
        draw(target);
        return;
      }
      draw(next);
      pending = requestAnimationFrame(animate);
    }
    function sync(snap = false) {
      const y = window.scrollY, top = spread.getBoundingClientRect().top;
      lastY = y;
      if (top >= vh) firstVisible = false;
      const enter = firstVisible ? 1 : fraction((vh - top) / entryDistance);
      const leave = fraction(-top / height);
      const atDestination = destination && Math.abs(y - destination.y) < 2;
      const next = still ? 1 : atDestination ? destination.pose : enter + leave;
      if (destination && !atDestination && !snap) destination = null;
      const jump = Math.abs(next - target) > 0.3;
      target = next;
      if (snap || still || jump || !motion.glideMs || atDestination) {
        stopFrame();
        draw(next);
      } else if (!pending && next !== painted) {
        lastTime = performance.now();
        pending = requestAnimationFrame(animate);
      }
    }
    function watchScroll() {
      const active = visible && !still;
      if (active && !offScroll) {
        offScroll = scope.listen(window, "scroll", () => sync(), { passive: true });
        fallback = setInterval(() => {
          if (lastY !== window.scrollY || pending && performance.now() - lastTime > 100) sync(true);
        }, 150);
      } else if (!active && offScroll) {
        offScroll();
        offScroll = null;
        clearInterval(fallback);
        stopFrame();
      }
    }
    function measure() {
      vh = innerHeight;
      const narrow = root.clientWidth < 720;
      image.style.objectPosition = narrow ? narrowFocus : wideFocus;
      heading.style.removeProperty("--fit-size");
      const ideal = parseFloat(getComputedStyle(heading).fontSize);
      const fits = () => heading.offsetHeight <= 3 * parseFloat(getComputedStyle(heading).lineHeight) + 1;
      if (!fits()) {
        let lo = 18, hi = ideal;
        for (let i = 0; i < 6; i++) {
          const mid = (lo + hi) / 2;
          heading.style.setProperty("--fit-size", mid + "px");
          if (fits()) lo = mid;
          else hi = mid;
        }
        heading.style.setProperty("--fit-size", lo + "px");
      }
      if (!narrow) spread.style.setProperty("--needed", Math.ceil((plate.offsetHeight + 80) / 0.94) + "px");
      const rect = spread.getBoundingClientRect();
      height = Math.max(1, rect.height);
      maxY = Math.max(0, document.documentElement.scrollHeight - vh);
      entryDistance = clamp(maxY - (window.scrollY + rect.top - vh), 1, vh);
      still = ctx.reduced || ctx.editing || quality === "static" || vh < 560;
      spread.classList.toggle("still", still);
      watchScroll();
      sync(true);
    }
    firstVisible = spread.getBoundingClientRect().top < innerHeight;
    measure();
    const sizeObserver = new ResizeObserver(measure);
    for (const el of [root, plate, document.documentElement]) sizeObserver.observe(el);
    scope.observe(sizeObserver);
    scope.listen(window, "resize", measure);
    if (document.fonts) {
      scope.listen(document.fonts, "loadingdone", measure);
      document.fonts.ready.then(() => {
        if (scope.alive) measure();
      });
    }
    const observer = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      if (!visible) firstVisible = false;
      watchScroll();
      sync(true);
    });
    observer.observe(spread);
    scope.observe(observer);
    scope.listen(plate, "focusin", () => {
      destination = { y: window.scrollY, pose: 1 };
      sync(true);
    });
    scope.add(() => {
      clearInterval(fallback);
      stopFrame();
    });
    function locate(id) {
      const sectionY = window.scrollY + spread.getBoundingClientRect().top;
      let y, pose = 1;
      if (id === "plate-rising" || id === "enter") {
        const at = id === "plate-rising" ? 0.62 : 0.95;
        y = sectionY - vh + entryDistance * at;
        if (id === "plate-rising") pose = at;
      } else if (id === "read") y = sectionY;
      else if (id === "leave") {
        y = sectionY + 0.05 * height;
        pose = 1.05;
      } else return null;
      y = clamp(y, 0, maxY);
      destination = { y, pose };
      if (Math.abs(window.scrollY - y) < 2) sync(true);
      return y;
    }
    return {
      refresh: measure,
      locate,
      reveal(path) {
        const field = [...spread.querySelectorAll("[data-field]")].find((el) => el.dataset.field === path);
        const element = path === "photo" ? frame : field || plate;
        element.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
        destination = { y: window.scrollY, pose: 1 };
        sync(true);
      },
      setQuality(value) {
        quality = value;
        measure();
      }
    };
  }

  // components/dark-plate-crosses-photo-corner/src/index.js
  var defaults = {
    "kicker": "The garden room",
    "title": "A room that opens",
    "titleItalic": "onto the morning.",
    "body": "Sample text. Two or three lines about what is in the picture: the light, the materials, how the space is used and who it suits best.",
    "specs": [
      {
        "label": "Outlook",
        "value": "Garden side"
      },
      {
        "label": "Floor",
        "value": "Polished stone"
      },
      {
        "label": "Light",
        "value": "Morning sun"
      }
    ],
    "link": {
      "label": "See the room",
      "href": "#"
    },
    "caption": "Sample caption — morning light, east window",
    "captionMark": "Fig. 1",
    "aside": "Sample · Room notes",
    "photo": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%222400%22%20height%3D%221600%22%20viewBox%3D%220%200%202400%201600%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%222400%22%20height%3D%221600%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22600%22%20cy%3D%22576%22%20r%3D%22256%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%201056%20C%20528%20832%2C%201008%20927.9999999999999%2C%201440%201024%20S%202112%20864%2C%202400%20960%20L%202400%201600%20L%200%201600%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%201280%20C%20720%201120%2C%201440%201440%2C%202400%201216%20L%202400%201600%20L%200%201600%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%201200%201600%20C%201248%201472%2C%201392%201376%2C%201488%201312%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2240%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%222400%22%20height%3D%221600%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "alt": "",
      "fitMode": "source",
      "focus": {
        "x": 0.5,
        "y": 0.5
      },
      "focusNarrow": null
    },
    "style": {
      "paper": "#e8e2d6",
      "ink": "#1f1d1a",
      "muted": "#6f685d",
      "line": "#b9b0a1",
      "plate": "#1f1d1a",
      "plateInk": "#f1ebe0",
      "accent": "#c9a46a"
    },
    "font": {
      "serif": "",
      "body": ""
    },
    "motion": {
      "palette": "brand",
      "mirror": false,
      "radius": 0,
      "density": 1,
      "parallax": 40,
      "glideMs": 90
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-dark-plate-crosses-photo-corner",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 36 }, { "path": "title", "maxLength": 60, "required": true }, { "path": "titleItalic", "maxLength": 40 }, { "path": "body", "maxLength": 260 }, { "path": "specs.0.label", "maxLength": 20 }, { "path": "specs.0.value", "maxLength": 28 }, { "path": "specs.1.label", "maxLength": 20 }, { "path": "specs.1.value", "maxLength": 28 }, { "path": "specs.2.label", "maxLength": 20 }, { "path": "specs.2.value", "maxLength": 28 }, { "path": "link.label", "maxLength": 28 }, { "path": "caption", "maxLength": 60 }, { "path": "captionMark", "maxLength": 10 }, { "path": "aside", "maxLength": 32 }],
    links: [{ "path": "link.href" }],
    slots: [{ "path": "photo", "width": 2400, "height": 1600 }],
    motions: [{ "path": "motion.parallax", "type": "range", "min": 0, "max": 60 }, { "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }, { "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
