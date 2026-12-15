/*! chapter-folio-panorama-band · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var ChapterFolioPanoramaBand = (() => {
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

  // components/chapter-folio-panorama-band/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/chapter-folio-panorama-band/src/runtime/scope.js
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

  // components/chapter-folio-panorama-band/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/chapter-folio-panorama-band/src/runtime/media.js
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

  // components/chapter-folio-panorama-band/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/chapter-folio-panorama-band/src/runtime/form.js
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

  // components/chapter-folio-panorama-band/src/runtime/element.js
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

  // components/chapter-folio-panorama-band/src/styles.js
  var css = `
:host { container-type:inline-size }
.folio {
  --page-h:clamp(680px,100svh,1100px);
  --margin:clamp(24px,4.2cqw,72px);
  --serif:var(--folio-serif,var(--site-font-serif,Georgia,"Times New Roman",serif));
  --body:var(--folio-body,var(--site-font-body,"Segoe UI",Arial,sans-serif));
  font-family:var(--body); background:var(--paper); color:var(--ink);
  overflow:clip; position:relative; font-weight:400;
  border:0 solid var(--background); outline-color:var(--ground);
  caret-color:var(--text); text-decoration-color:var(--light)
}
.folio * { min-inline-size:0 }
.upper { border:0 solid var(--accent); outline-color:var(--muted) }
.folio :is(p,h2,ol) { margin:0 }
.folio [hidden] { display:none !important }
.spoken-field { position:absolute; width:1px; height:1px; padding:0; overflow:hidden; clip-path:inset(50%); white-space:nowrap; font-size:0; line-height:0 }
.inactive-fields { position:absolute; width:0; height:0; overflow:hidden; clip-path:inset(50%); font-size:0; line-height:0 }
.upper {
  min-height:calc(var(--page-h) * (1 - var(--band)));
  padding:max(96px,calc(.11 * var(--page-h))) var(--margin) calc(22px * var(--density));
  display:flex; flex-direction:column
}
.index-scroll { position:relative }
.index-track { position:relative }
.index-list { padding:0; list-style:none; display:flex; align-items:flex-end; justify-content:space-between; gap:clamp(10px,1.7cqw,28px) }
.index-entry { display:flex; align-items:baseline; gap:8px; font-weight:500; color:var(--secondary);
  font-size:clamp(11px,.85cqw,13px); letter-spacing:.16em; text-transform:uppercase; text-decoration:none }
.index-entry[aria-current], a.index-entry:is(:hover,:focus-visible) { color:var(--ink) }
a.index-entry:is(:hover,:focus-visible) .index-word { text-decoration:underline; text-underline-offset:3px }
.index-numeral { flex:none; font-size:10px; letter-spacing:.06em; font-weight:400; font-variant-numeric:tabular-nums; color:var(--secondary) }
.index-word { overflow-wrap:anywhere }
.rails { position:relative; height:2px; margin-top:calc(16px * var(--density)) }
.rule,.here { position:absolute; inset-inline-start:0; bottom:0; background:var(--line); height:1px; width:100%; transform-origin:left center }
.here { width:1px; height:2px; background:var(--marker) }
.spread {
  display:grid; grid-template-columns:minmax(0,21.8%) minmax(0,1fr);
  column-gap:6.4%; grid-template-areas:"identity lead" "notes lead";
  grid-template-rows:auto 1fr; align-items:start;
  margin-top:calc(clamp(24px,6svh,64px) * var(--density)); overflow-wrap:anywhere
}
.mirror .spread { grid-template-columns:minmax(0,1fr) minmax(0,21.8%); grid-template-areas:"lead identity" "lead notes" }
.identity { grid-area:identity }
.number { font:300 clamp(52px,5.6cqw,100px)/.93 var(--serif); letter-spacing:-.02em; font-variant-numeric:lining-nums tabular-nums }
.number-window { display:inline-flex; width:max-content; white-space:nowrap; vertical-align:top; align-items:start; overflow:clip }
.digit-mask { display:block; height:1em; overflow:hidden }
.digit-strip,.digit { display:block; line-height:1; height:1em }
.literal { display:block; line-height:1 }
.name-block { margin-top:calc(10px * var(--density)) }
.name,.caption { font:500 12px/1.32 var(--body); letter-spacing:.18em; text-transform:uppercase }
.ornament { position:relative; width:56px; height:5px; margin-top:calc(10px * var(--density)); display:grid; place-items:center }
.hairline { position:absolute; width:100%; height:1px; background:var(--line); transform-origin:left }
.diamond { width:4px; height:4px; transform:rotate(45deg); background:var(--marker) }
.notes { grid-area:notes; max-width:min(32ch,21cqw); margin-top:calc(15px * var(--density)) }
.lede { font-size:clamp(14px,1cqw,15px); line-height:1.5; color:var(--secondary) }
.jump { display:inline-flex; align-items:baseline; gap:.55em; font:500 12px/1.6 var(--body);
  letter-spacing:.12em; text-transform:uppercase; color:var(--ink); text-decoration:none }
.lede + .jump { margin-top:calc(12px * var(--density)) }
.jump-label { text-decoration:underline; text-decoration-thickness:1px; text-underline-offset:4px }
.arrow { font:normal 1.15em/1 var(--body) }
.lead { grid-area:lead; padding-right:.04em }
.mirror .lead { text-align:right }
.intro { color:var(--secondary); font:italic 400 clamp(16px,1.3cqw,20px)/1.15 var(--serif); margin-bottom:calc(10px * var(--density)) !important }
.headline { font:300 clamp(42px,5.4cqw,98px)/1.01 var(--serif); letter-spacing:-.023em; text-wrap:wrap }
.head-field { display:block; padding-inline:.035em; margin-inline:-.035em }
.head-field.italic { font-style:italic }
.line-mask,.line-ink { display:block }
.line-mask { overflow:visible }
.rising { clip-path:inset(0 -.13em -.07em) }
.with-figure { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); column-gap:4%; align-items:start }
.figure-block { display:grid; grid-row:1 / 4; grid-template-rows:subgrid }
.with-figure { grid-template-rows:auto auto auto }
.figure-intro { grid-row:1 }
.figure { display:grid; grid-row:2 / 4; grid-template-rows:subgrid }
.figure-row { display:flex; align-items:flex-start; gap:6px; grid-row:1; font-family:var(--serif) }
.figure-mask { flex:0 1 auto }
.figure-value { display:block; width:max-content; font:300 clamp(96px,12cqw,216px)/.88 var(--serif); font-variant-numeric:lining-nums tabular-nums; letter-spacing:-.045em; white-space:pre }
.unit { flex:none; font:400 clamp(18px,1.6cqw,28px)/1.05 var(--serif); padding-top:.22em; max-width:38% }
.caption { grid-row:2; margin-top:calc(12px * var(--density)); color:var(--secondary) }
.with-figure .headline { grid-column:2; grid-row:2; align-self:end; font-size:clamp(26px,2.6cqw,44px); line-height:1.06 }
.mirror .figure-row { justify-content:flex-end }
.band { height:calc(var(--page-h) * var(--band)); background:#57524a; box-shadow:0 -1px 0 var(--line); overflow:hidden }
.band > :is(img,video) { position:absolute; inset:calc(-1 * var(--travel)) 0 auto; height:calc(100% + 2 * var(--travel)); width:100% }
.band > .contained { inset:0; height:100% }
.band.empty-photo::after { content:""; position:absolute; inset:0; background:inherit; pointer-events:none }
@container (max-width:719.98px) {
  .folio { --margin:20px; min-height:100svh; display:flex; flex-direction:column }
  .upper { min-height:0; flex:1 0 auto; padding:max(84px,10svh) 20px calc(32px * max(1,var(--density))) }
  .index-scroll { overflow-x:auto; scrollbar-width:none; scroll-snap-type:x proximity; overscroll-behavior-inline:contain }
  .index-scroll::-webkit-scrollbar { display:none }
  .index-scroll.more { mask-image:linear-gradient(to right,#000 calc(100% - 28px),transparent) }
  .index-track { width:max-content; min-width:100% }
  .index-list { gap:22px }
  .index-list li { scroll-snap-align:start }
  .index-entry { min-height:32px; min-width:24px; align-items:center; font-size:11px }
  :host([data-reduced]) .index-scroll { overflow:visible; mask-image:none; scroll-snap-type:none }
  :host([data-reduced]) .index-track { width:100% }
  :host([data-reduced]) .index-list { flex-wrap:wrap; justify-content:flex-start; gap:8px 16px }
  :host([data-reduced]) .index-list li { max-width:100% }
  .rails { margin-top:calc(8px * var(--density)) }
  .spread,.mirror .spread { grid-template-columns:100%; grid-template-rows:auto auto auto;
    grid-template-areas:"identity" "lead" "notes"; margin-top:calc(27px * var(--density)) }
  .identity { display:flex; align-items:flex-end; gap:14px }
  .number { font-size:clamp(44px,12cqw,60px) }
  .identity .number { flex:none }
  .name-block { margin:0; padding-bottom:2px }
  .ornament { margin-top:6px }
  .lead { margin-top:calc(22px * var(--density)); padding:0 }
  .mirror .lead { text-align:start }
  .intro { margin-bottom:calc(8px * var(--density)) !important }
  .headline { font-size:clamp(34px,9.6cqw,48px); line-height:1.04 }
  .with-figure,.figure-block,.figure { display:block }
  .figure-value { font-size:clamp(84px,26cqw,128px) }
  .mirror .figure-row { justify-content:flex-start }
  .caption { display:block }
  .with-figure .headline { font-size:clamp(24px,6.6cqw,30px); margin-top:calc(18px * var(--density)) }
  .notes { max-width:none; margin-top:calc(20px * var(--density)) }
  .lede { font-size:15px; line-height:1.52 }
  .jump { min-height:24px; font-size:13px }
  .band { flex:none; height:max(300px,40svh) }
}
@media (max-height:599.98px) {
  .folio { --page-h:600px; min-height:600px; display:grid; grid-template-rows:minmax(auto,var(--upper-fr)) minmax(240px,var(--band-fr)) }
  .upper { padding-top:36px; min-height:0 }
  .band { height:auto }
}
@media print {
  .folio { print-color-adjust:exact }
  .folio :is(.band,.band > img,.rule,.line-ink,.spread,.index-list li,.notes,.literal,.hairline,.figure-value) { transform:none !important }
  .folio :is(.band,.rising) { clip-path:none !important }
  .folio :is(.index-list li,.notes,.name,.intro,.unit,.caption) { opacity:1 !important }
  .folio .here { transform:translateX(var(--rest-x)) scaleX(var(--rest-width)) !important }
  .folio .diamond { transform:rotate(45deg) !important }
  .folio .digit-mask { display:none !important }
  .folio .literal[hidden] { display:block !important }
}
`;

  // components/chapter-folio-panorama-band/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;

  // components/chapter-folio-panorama-band/src/palette.js
  function luminance(hex) {
    const channels = [1, 3, 5].map((i) => {
      const n = parseInt(hex.slice(i, i + 2), 16) / 255;
      return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }
  function contrast(a, b) {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function readable(color, ground, threshold, alternatives) {
    if (contrast(color, ground) >= threshold) return color;
    const choices = [...alternatives, "#171512", "#fffaf1", "#000000", "#ffffff"];
    return choices.find((c) => contrast(c, ground) >= threshold) || choices.reduce((best, c) => contrast(c, ground) > contrast(best, ground) ? c : best);
  }
  function applyPalette(node, style, theme) {
    const paper = theme ? style.background : style.ground;
    const ink = readable(theme ? style.text : style.light, paper, 7, [style.text, style.background]);
    const secondary = readable(style.muted, paper, 4.5, [ink]);
    const marker = readable(style.accent, paper, 3, [ink]);
    for (const [key, color] of Object.entries({ paper, ink, secondary, marker })) node.style.setProperty("--" + key, color);
  }

  // components/chapter-folio-panorama-band/src/typeset.js
  function fitSize(node, minimum, fits) {
    node.style.removeProperty("font-size");
    const natural = parseFloat(getComputedStyle(node).fontSize);
    if (fits()) return;
    let low = Math.min(minimum, natural), high = natural;
    for (let step = 0; step < 9; step++) {
      const size = (low + high) / 2;
      node.style.fontSize = size + "px";
      if (fits()) low = size;
      else high = size;
    }
    node.style.fontSize = low + "px";
  }
  function wrapLines(node, make) {
    const source = node.firstChild;
    if (!source || !source.length) return [];
    const range = document.createRange();
    const lineStep = parseFloat(getComputedStyle(node).lineHeight) / 2;
    const slices = [];
    let start = 0, offset = 0, lastTop;
    const chars = typeof Intl.Segmenter === "function" ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(source.data), (entry) => entry.segment) : Array.from(source.data);
    for (const char of chars) {
      range.setStart(source, offset);
      range.setEnd(source, offset + char.length);
      const rect = range.getBoundingClientRect();
      if (rect.width && char.trim()) {
        if (lastTop !== void 0 && Math.abs(rect.top - lastTop) > lineStep) {
          slices.push(source.data.slice(start, offset));
          start = offset;
        }
        lastTop = rect.top;
      }
      offset += char.length;
    }
    slices.push(source.data.slice(start));
    const rows = slices.map((value) => {
      const mask = make("span", "line-mask");
      mask.append(make("span", "line-ink", value));
      return mask;
    });
    node.replaceChildren(...rows);
    return rows;
  }
  function typeset({ number, identity, headline, arms, figureValue, upper, narrow, make }) {
    const numberWindow = number.querySelector(".number-window");
    fitSize(number, 16, () => numberWindow.offsetWidth <= identity.clientWidth * (narrow ? 0.64 : 1));
    for (const arm of arms) arm.node.textContent = arm.value;
    if (figureValue) {
      const row = figureValue.closest(".figure-row");
      const unit = row.querySelector(".unit");
      const available = row.clientWidth - (unit ? unit.offsetWidth + 6 : 0);
      fitSize(figureValue, 1, () => figureValue.getBoundingClientRect().width <= available);
    }
    const figure = Boolean(figureValue);
    const maxLines = narrow ? 5 : figure ? 4 : 3;
    const upperTop = upper.getBoundingClientRect().top;
    const availableHeight = parseFloat(getComputedStyle(upper).minHeight) - (headline.getBoundingClientRect().top - upperTop) - 28;
    fitSize(headline, narrow ? 16 : figure ? 22 : 34, () => {
      const lineHeight = parseFloat(getComputedStyle(headline).lineHeight);
      const height = arms.reduce((sum, arm) => sum + arm.node.offsetHeight, 0);
      return height <= maxLines * lineHeight + 2 && (narrow || window.innerHeight < 600 || height <= availableHeight);
    });
    return arms.flatMap((arm) => wrapLines(arm.node, make));
  }

  // components/chapter-folio-panorama-band/src/motion.js
  var ease = Array.from({ length: 129 }, (_, i) => {
    const x = i / 128;
    let lo = 0, hi = 1;
    for (let j = 0; j < 14; j++) {
      const t2 = (lo + hi) / 2, u = 1 - t2;
      if (3 * u * u * t2 * 0.2 + 3 * u * t2 * t2 * 0.1 + t2 ** 3 < x) lo = t2;
      else hi = t2;
    }
    const t = (lo + hi) / 2;
    return 3 * (1 - t) ** 2 * t * 0.7 + 3 * (1 - t) * t * t + t ** 3;
  });
  function phase(p, a, b) {
    if (p <= a) return 0;
    if (p >= b) return 1;
    const n = (p - a) / (b - a) * 128;
    return lerp(ease[Math.floor(n)], ease[Math.ceil(n)], n % 1);
  }
  function move(node, y, unit = "px") {
    if (node) node.style.transform = y ? "translateY(" + y + unit + ")" : "none";
  }
  function opacity(node, value) {
    if (node) node.style.opacity = value;
  }
  function scale(node, value) {
    if (node) node.style.transform = "scaleX(" + value + ")";
  }
  function rise(ink, mask, progress) {
    move(ink, (1 - progress) * 1.05, "em");
    mask.classList.toggle("rising", progress < 1);
  }
  var qualityByElement = /* @__PURE__ */ new WeakMap();
  function driveScroll(ctx, v) {
    const { host, scope, motion } = ctx;
    const printing = matchMedia("print");
    let quality = qualityByElement.get(host) || "full", viewport = 1, height = 1, maxScroll = 0;
    let target = 1, drawn = 1, frame = null, lastFrame = 0, lastY = NaN;
    let active = false, detach = null, stopWatch = null, preview = null;
    let lastP = NaN, lastQ = NaN;
    const still = () => ctx.reduced || ctx.editing || quality === "static" || viewport < 600 || printing.matches;
    const low = () => quality === "simplified";
    function paint(position, force = false) {
      const p = still() ? 1 : clamp(position), q = still() ? 0 : clamp(position - 1);
      if (p === lastP && q === lastQ && !force) return;
      const enterChanged = p !== lastP || force;
      lastP = p;
      lastQ = q;
      const open = phase(p, 0.05, 0.55);
      if (enterChanged) {
        v.band.style.clipPath = open === 1 ? "none" : "inset(" + 100 * (1 - open) + "% 0 0 0)";
        scale(v.rule, phase(p, 0.22, 0.52));
        v.items.forEach((item, i) => {
          const a = 0.28 + 0.03 * i, f2 = phase(p, a, a + 0.12);
          move(item, 6 * (1 - f2));
          opacity(item, f2);
        });
        const f = phase(p, 0.5, 0.78);
        const width = v.current === 1 ? v.firstWidth * f : lerp(v.firstWidth, v.activeWidth, f);
        v.here.style.transform = "translateX(" + lerp(v.firstX, v.activeX, f) + "px) scaleX(" + width + ")";
        const roll = !low() && p < 0.72 && v.reels.length > 0;
        v.literal.hidden = roll;
        if (v.reels.length) {
          for (const [k, reel] of v.reels.entries()) {
            reel.mask.hidden = !roll;
            if (roll) move(reel.strip, -reel.value * phase(p, 0.4, 0.72 - 0.04 * k), "em");
          }
        } else {
          rise(v.literal, v.literal.parentElement, low() ? 1 : phase(p, 0.4, 0.72));
        }
        const namePhase = phase(p, 0.48, 0.66);
        opacity(v.name, namePhase);
        scale(v.hairline, namePhase);
        if (v.diamond) v.diamond.style.transform = "rotate(45deg) scale(" + namePhase + ")";
        opacity(v.intro, phase(p, 0.3, 0.46));
        for (const [i, mask] of v.rows.entries()) {
          const a = 0.34 + 0.07 * i;
          rise(mask.firstElementChild, mask, p === 1 ? 1 : phase(p, a, a + 0.3));
        }
        if (v.figureValue) rise(v.figureValue, v.figureValue.parentElement, phase(p, 0.38, 0.7));
        opacity(v.unit, phase(p, 0.6, 0.76));
        opacity(v.caption, phase(p, 0.6, 0.76));
        const notesPhase = phase(p, 0.56, 0.8);
        opacity(v.notes, notesPhase);
        move(v.notes, 10 * (1 - notesPhase));
      }
      if (low() || still() || v.fullImage || !motion.parallax && p === 1) v.media.style.transform = "none";
      else {
        const y = 44 * (1 - p) - 24 * (1 - open) - motion.parallax * q;
        v.media.style.transform = "translateY(" + y + "px) scale(" + (1 + 0.06 * (1 - open)) + ")";
      }
      move(v.spread, -20 * q);
    }
    function cancelFrame() {
      if (frame) frame();
      frame = null;
    }
    function settle(force = false) {
      cancelFrame();
      drawn = target;
      paint(drawn, force);
    }
    function tick(time) {
      frame = null;
      const delta = Math.max(1, time - lastFrame);
      lastFrame = time;
      drawn = lerp(drawn, target, 1 - Math.exp(-4 * delta / Math.max(1, motion.glideMs)));
      if (Math.abs(drawn - target) < 1e-4) settle();
      else {
        paint(drawn);
        frame = scope.frame(tick);
      }
    }
    function sample(instant = false, force = false) {
      const y = window.scrollY;
      lastY = y;
      const top = host.getBoundingClientRect().top;
      const endTop = Math.max(0, top + y - maxScroll);
      const p = clamp((viewport - top) / Math.max(1, viewport - endTop));
      target = top < 0 ? 1 + clamp(-top / height) : p;
      if (preview) {
        if (Math.abs(y - preview.y) < 2) target = preview.at;
        else if (Math.abs(y - preview.from) >= 2) preview = null;
      }
      if (instant || still() || !active || !motion.glideMs || Math.abs(target - drawn) > 0.3) settle(force);
      else if (!frame && target !== drawn) {
        lastFrame = performance.now();
        frame = scope.frame(tick);
      }
    }
    function watch() {
      if (lastY !== window.scrollY || frame && performance.now() - lastFrame > 100) sample(true);
      stopWatch = scope.later(watch, 150);
    }
    function syncListeners() {
      if (active && !still()) {
        if (!detach) detach = scope.listen(window, "scroll", () => sample(), { passive: true });
        if (!stopWatch) stopWatch = scope.later(watch, 150);
      } else {
        detach?.();
        detach = null;
        stopWatch?.();
        stopWatch = null;
        cancelFrame();
      }
    }
    const observer = new IntersectionObserver((entries) => {
      active = entries[entries.length - 1].isIntersecting;
      syncListeners();
      sample(true);
    }, { rootMargin: "8% 0px" });
    observer.observe(host);
    scope.observe(observer);
    function refresh() {
      viewport = window.innerHeight;
      height = host.offsetHeight || 1;
      maxScroll = Math.max(0, document.documentElement.scrollHeight - viewport);
      syncListeners();
      sample(true, true);
    }
    scope.listen(printing, "change", refresh);
    const pageSize = new ResizeObserver(refresh);
    pageSize.observe(document.documentElement);
    scope.observe(pageSize);
    function locate(id) {
      const stops = { enter: 0.95, read: 1, leave: 1.05, "marker-sliding": 0.64, figure: 1 };
      let at = stops[id], node;
      if (typeof at !== "number") {
        const path = id.replace(/^(field:|media:)/, "");
        if (path === "photo") node = v.band;
        else if (path.startsWith("index.") || path === "a11y.indexName") node = v.scroller;
        else if (path.startsWith("chapter.") || path === "a11y.chapterPrefix") node = v.number;
        else if (path === "lede" || path.startsWith("link.")) node = v.notes;
        else if (path.startsWith("figure.") || ["leadIn", "line", "lineItalic"].includes(path)) node = v.lead;
        else return null;
        at = 1;
      }
      const top = host.getBoundingClientRect().top + window.scrollY;
      let dest = at > 1 ? top + (at - 1) * height : top - (1 - at) * viewport;
      if (node) dest = node.getBoundingClientRect().top + window.scrollY - (viewport - Math.min(node.offsetHeight, viewport)) / 2;
      const y = clamp(dest, 0, Math.max(0, document.documentElement.scrollHeight - viewport));
      preview = { y, at, from: window.scrollY };
      if (Math.abs(window.scrollY - y) < 2) {
        target = at;
        settle();
      }
      return y;
    }
    return {
      refresh,
      api: {
        locate,
        reveal(path) {
          const top = locate(path);
          if (top !== null) {
            window.scrollTo({ top, behavior: "instant" });
            sample(true);
          }
        },
        setQuality(value) {
          quality = value;
          qualityByElement.set(host, value);
          refresh();
        }
      }
    };
  }

  // components/chapter-folio-panorama-band/src/effect.js
  function setup(ctx) {
    const { root, config, motion, make, text, mark, scope, host } = ctx;
    const folio = make("section", "folio");
    const upper = make("div", "upper");
    const scroller = make("div", "index-scroll");
    const track = make("div", "index-track");
    const rails = make("div", "rails");
    const rule = make("div", "rule");
    const here = make("div", "here");
    const spread = make("div", "spread");
    const identity = make("div", "identity");
    const lead = make("div", "lead");
    const headline = make("h2", "headline");
    const notes = make("div", "notes");
    const band = ctx.slot("photo", { className: "band" });
    const media = band.firstElementChild;
    band.classList.toggle("empty-photo", !media.hasAttribute("src"));
    const fullImage = media.style.objectFit === "contain";
    media.classList.toggle("contained", fullImage);
    const originalFocus = media.style.objectPosition;
    const figure = motion.lead === "figure" && Boolean(config.figure.value.trim());
    const lang = host.closest("[lang]")?.lang || document.documentElement.lang || void 0;
    let numbers;
    try {
      numbers = new Intl.NumberFormat(lang, { minimumIntegerDigits: 2, useGrouping: false });
    } catch {
      numbers = new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2, useGrouping: false });
    }
    applyPalette(folio, config.style, motion.palette === "theme");
    folio.style.setProperty("--band", motion.bandHeight);
    folio.style.setProperty("--upper-fr", 1 - motion.bandHeight + "fr");
    folio.style.setProperty("--band-fr", motion.bandHeight + "fr");
    folio.style.setProperty("--density", motion.density);
    folio.style.setProperty("--travel", Math.max(44, motion.parallax) + "px");
    folio.classList.toggle("mirror", Boolean(motion.mirror));
    for (const [role, value] of Object.entries(config.font)) {
      if (value) folio.style.setProperty("--folio-" + role, value);
    }
    const optional = (parent, name2, cls, path) => {
      if (!String(readPath(config, path) ?? "").trim()) return null;
      const node = text(name2, cls, path);
      parent.append(node);
      return node;
    };
    const makeLink = (cls, path) => {
      const href = ctx.href(path);
      const node = make(href ? "a" : "span", cls);
      if (href) node.setAttribute("href", href);
      return node;
    };
    const entries = config.index.slice(0, 7).map((item, i) => ({ item, i })).filter(({ item }) => item.label.trim());
    const current = clamp(Math.round(motion.current), 1, Math.max(1, entries.length));
    const items = [];
    if (entries.length) {
      const nav = make("nav");
      const list = make("ol", "index-list");
      const navName = text("span", "spoken-field", "a11y.indexName");
      nav.setAttribute("aria-label", config.a11y.indexName);
      navName.setAttribute("aria-hidden", "true");
      for (const [position, { i }] of entries.entries()) {
        const li = make("li");
        const entry = makeLink("index-entry", "index." + i + ".href");
        const numeral = make("span", "index-numeral", numbers.format(position + 1));
        const word = text("span", "index-word", "index." + i + ".label");
        word.textContent = Array.from(word.textContent).slice(0, 18).join("");
        if (position + 1 === current) entry.setAttribute("aria-current", "true");
        entry.append(numeral, word);
        li.append(entry);
        list.append(li);
        items.push(li);
      }
      nav.append(navName, list);
      track.append(nav);
    }
    rails.setAttribute("aria-hidden", "true");
    rails.append(rule);
    if (items.length) rails.append(here);
    track.append(rails);
    scroller.append(track);
    const chapter = config.chapter.no.trim() || numbers.format(current);
    const number = make("div", "number");
    const prefix = text("span", "spoken-field", "a11y.chapterPrefix");
    const spokenNumber = make("span", "sr-only", " " + chapter);
    const windowEl = make("span", "number-window");
    windowEl.setAttribute("aria-hidden", "true");
    const literal = make("span", "literal", chapter);
    if (config.chapter.no.trim()) mark(literal, "chapter.no");
    const reels = [];
    if (/^[0-9]{1,3}$/.test(chapter)) {
      for (const digit of chapter) {
        const mask = make("span", "digit-mask");
        const strip = make("span", "digit-strip");
        for (let n = 0; n <= 9; n++) strip.append(make("span", "digit", String(n)));
        mask.append(strip);
        mask.hidden = true;
        windowEl.append(mask);
        reels.push({ mask, strip, value: Number(digit) });
      }
    }
    windowEl.append(literal);
    number.append(prefix, spokenNumber, windowEl);
    identity.append(number);
    let name = null, hairline = null, diamond = null;
    if (config.chapter.name.trim()) {
      const block = make("div", "name-block");
      name = optional(block, "p", "name", "chapter.name");
      const ornament = make("div", "ornament");
      ornament.setAttribute("aria-hidden", "true");
      hairline = make("span", "hairline");
      diamond = make("span", "diamond");
      ornament.append(hairline, diamond);
      block.append(ornament);
      identity.append(block);
    }
    lead.dataset.actBlock = "enter";
    headline.dataset.actBlock = "read";
    let intro, figureValue = null, unit = null, caption = null;
    if (figure) {
      lead.classList.add("with-figure");
      const block = make("div", "figure-block");
      intro = optional(block, "p", "intro figure-intro", "figure.lead");
      const fact = make("p", "figure");
      const row = make("span", "figure-row");
      const mask = make("span", "figure-mask");
      figureValue = text("span", "figure-value", "figure.value");
      mask.append(figureValue);
      row.append(mask);
      if (config.figure.unit.trim()) row.append(" ");
      unit = optional(row, "span", "unit", "figure.unit");
      fact.append(row, " ");
      caption = optional(fact, "span", "caption", "figure.label");
      block.append(fact);
      lead.append(block);
    } else {
      intro = optional(lead, "p", "intro", "leadIn");
    }
    const arms = [];
    for (const key of ["line", "lineItalic"]) {
      if (key === "lineItalic" && !config[key].trim()) continue;
      const node = text("span", key === "line" ? "head-field" : "head-field italic", key);
      if (arms.length) headline.append(" ");
      headline.append(node);
      arms.push({ node, value: config[key] });
    }
    lead.append(headline);
    const dormant = make("div", "inactive-fields");
    dormant.setAttribute("aria-hidden", "true");
    dormant.inert = true;
    for (const path of figure ? ["leadIn"] : ["figure.lead", "figure.value", "figure.unit", "figure.label"]) {
      optional(dormant, "span", "", path);
    }
    if (dormant.childElementCount) lead.append(dormant);
    optional(notes, "p", "lede", "lede");
    if (config.link.label.trim()) {
      const jump = makeLink("jump", "link.href");
      const arrow = make("span", "arrow", "→");
      arrow.setAttribute("aria-hidden", "true");
      jump.append(text("span", "jump-label", "link.label"), arrow);
      notes.append(jump);
    }
    spread.append(identity, lead);
    if (notes.children.length) spread.append(notes);
    upper.append(scroller, spread);
    band.dataset.actBlock = "leave";
    folio.append(upper, band);
    root.append(folio);
    const view = {
      folio,
      upper,
      track,
      scroller,
      spread,
      items,
      rule,
      here,
      current,
      number,
      literal,
      reels,
      name,
      diamond,
      hairline,
      intro,
      headline,
      lead,
      figureValue,
      unit,
      caption,
      notes,
      band,
      media,
      fullImage,
      rows: []
    };
    const motionDriver = driveScroll(ctx, view);
    let lastNavLayout;
    const edgeHint = () => scroller.classList.toggle("more", scroller.scrollWidth - scroller.clientWidth - scroller.scrollLeft > 2);
    scope.listen(scroller, "scroll", edgeHint, { passive: true });
    function measure() {
      if (!scope.alive) return;
      const width = folio.clientWidth;
      if (!width) return;
      const narrow = width < 720;
      const focus = narrow && config.photo.focusNarrow || config.photo.focalPoint || (Number.isFinite(config.photo.focalX) || Number.isFinite(config.photo.focalY) ? null : config.photo.focus);
      media.style.objectPosition = focus && Number.isFinite(focus.x) && Number.isFinite(focus.y) ? clamp(focus.x) * 100 + "% " + clamp(focus.y) * 100 + "%" : originalFocus;
      spread.style.removeProperty("margin-top");
      view.rows = typeset({ number, identity, headline, arms, figureValue, upper, narrow, make });
      if (!narrow && window.innerHeight >= 600) {
        const extra = upper.offsetHeight - parseFloat(getComputedStyle(upper).minHeight);
        if (extra > 1) {
          const gap = parseFloat(getComputedStyle(spread).marginTop);
          spread.style.marginTop = Math.max(14, gap - extra) + "px";
        }
      }
      const first = items[0], active = items[current - 1];
      view.firstX = first?.offsetLeft || 0;
      view.firstWidth = first?.offsetWidth || 0;
      view.activeX = active?.offsetLeft || 0;
      view.activeWidth = active?.offsetWidth || 0;
      here.style.setProperty("--rest-x", view.activeX + "px");
      here.style.setProperty("--rest-width", view.activeWidth);
      here.style.bottom = ctx.reduced && narrow && active ? active.parentElement.getBoundingClientRect().bottom - active.getBoundingClientRect().bottom + "px" : "";
      const navLayout = [width, view.activeX, view.activeWidth].join("/");
      if (active && narrow && !ctx.reduced && navLayout !== lastNavLayout) {
        const right = view.activeX + view.activeWidth;
        scroller.scrollLeft = Math.max(0, right - scroller.clientWidth + 28);
      }
      lastNavLayout = navLayout;
      edgeHint();
      motionDriver.refresh();
    }
    measure();
    let pending = false;
    const schedule = () => {
      if (pending) return;
      pending = true;
      scope.frame(() => {
        pending = false;
        measure();
      });
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(host);
    scope.observe(observer);
    scope.listen(window, "resize", schedule, { passive: true });
    document.fonts?.ready.then(() => {
      if (scope.alive) schedule();
    });
    if (document.fonts) scope.listen(document.fonts, "loadingdone", schedule);
    return { refresh: measure, ...motionDriver.api };
  }

  // components/chapter-folio-panorama-band/src/index.js
  var defaults = {
    "index": [
      {
        "label": "Arrival",
        "href": ""
      },
      {
        "label": "Rooms",
        "href": ""
      },
      {
        "label": "Garden",
        "href": ""
      },
      {
        "label": "Table",
        "href": ""
      },
      {
        "label": "Nearby",
        "href": ""
      }
    ],
    "chapter": {
      "no": "",
      "name": "The rooms"
    },
    "leadIn": "Sample chapter —",
    "line": "Everything you need,",
    "lineItalic": "nothing you don't.",
    "lede": "Sample text. A short paragraph that opens this part of the page: what the reader is about to see, and why it matters here.",
    "link": {
      "label": "Go to this part",
      "href": "#"
    },
    "figure": {
      "lead": "Sample —",
      "value": "",
      "unit": "",
      "label": ""
    },
    "a11y": {
      "indexName": "Chapters",
      "chapterPrefix": "Chapter"
    },
    "photo": {
      "type": "image",
      "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%222800%22%20height%3D%221200%22%20viewBox%3D%220%200%202800%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%222800%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221540.0000000000002%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20616%20624%2C%201176%20696%2C%201680%20768%20S%202464%20648%2C%202800%20720%20L%202800%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20840%20840%2C%201680%201080%2C%202800%20912%20L%202800%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%201400%201200%20C%201456%201104%2C%201624%201032%2C%201736%20983.9999999999999%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%222800%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
      "alt": "",
      "fitMode": "cover"
    },
    "style": {
      "ground": "#1c1a17",
      "light": "#eee7da",
      "muted": "#a39b8d",
      "line": "#48443d",
      "accent": "#d4a862",
      "background": "#f1ece3",
      "text": "#1d1b18"
    },
    "font": {
      "serif": "",
      "body": ""
    },
    "motion": {
      "current": 2,
      "lead": "line",
      "bandHeight": 0.48,
      "parallax": 40,
      "mirror": false,
      "density": 1,
      "glideMs": 90,
      "palette": "brand"
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-chapter-folio-panorama-band",
    defaults,
    fields: [{ "path": "index.0.label", "maxLength": 18 }, { "path": "index.1.label", "maxLength": 18 }, { "path": "index.2.label", "maxLength": 18 }, { "path": "index.3.label", "maxLength": 18 }, { "path": "index.4.label", "maxLength": 18 }, { "path": "chapter.no", "maxLength": 4 }, { "path": "chapter.name", "maxLength": 28 }, { "path": "leadIn", "maxLength": 40 }, { "path": "line", "maxLength": 48, "required": true }, { "path": "lineItalic", "maxLength": 40 }, { "path": "lede", "maxLength": 180 }, { "path": "link.label", "maxLength": 28 }, { "path": "figure.lead", "maxLength": 32 }, { "path": "figure.value", "maxLength": 10 }, { "path": "figure.unit", "maxLength": 12 }, { "path": "figure.label", "maxLength": 32 }, { "path": "a11y.indexName", "maxLength": 24 }, { "path": "a11y.chapterPrefix", "maxLength": 16 }],
    links: [{ "path": "index.0.href" }, { "path": "index.1.href" }, { "path": "index.2.href" }, { "path": "index.3.href" }, { "path": "index.4.href" }, { "path": "link.href" }],
    slots: [{ "path": "photo", "width": 2800, "height": 1200, "fit": "cover" }],
    motions: [{ "path": "motion.current", "type": "range", "min": 1, "max": 7 }, { "path": "motion.bandHeight", "type": "range", "min": 0.4, "max": 0.6 }, { "path": "motion.parallax", "type": "range", "min": 0, "max": 60 }, { "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
