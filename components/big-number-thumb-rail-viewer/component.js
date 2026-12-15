/*! big-number-thumb-rail-viewer · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var BigNumberThumbRailViewer = (() => {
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

  // components/big-number-thumb-rail-viewer/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/big-number-thumb-rail-viewer/src/runtime/scope.js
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

  // components/big-number-thumb-rail-viewer/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/big-number-thumb-rail-viewer/src/runtime/media.js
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

  // components/big-number-thumb-rail-viewer/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/big-number-thumb-rail-viewer/src/runtime/form.js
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

  // components/big-number-thumb-rail-viewer/src/runtime/element.js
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

  // components/big-number-thumb-rail-viewer/src/styles.js
  var css = `
:host{container-type:inline-size}
.viewer{
  --height:clamp(640px,100svh,1080px);--margin:clamp(24px,4.2cqw,72px);
  --tile:clamp(48px,4.6cqw,76px);--rail-space:calc(var(--tile) + var(--margin) + 34px);
  --numeral:clamp(150px,19cqw,340px);--cut:8.5cqw;--lift:0px;
  --ground:var(--paper);--type:var(--ink);--sub:var(--muted);--inverse:var(--paper);
  --serif:var(--site-font-serif,"Times New Roman"),serif;--body:var(--site-font-body,Arial),sans-serif;
  display:grid;grid-template-columns:41.5% 14.5% minmax(0,1fr) var(--rail-space);
  grid-template-rows:minmax(min-content,1fr) auto minmax(min-content,1fr);
  min-height:var(--height);position:relative;isolation:isolate;overflow:hidden;
  font:400 16px/1.5 var(--body);background:var(--ground);color:var(--type);
  border:0 solid var(--base);outline-color:var(--text);caret-color:var(--subtle)
}
.viewer[hidden],.viewer [hidden]{display:none!important}
.stage{position:absolute;inset:0 50% 0 0;background:#c9c1b4;overflow:hidden;touch-action:pan-y;isolation:isolate}
.pictures,.frame,.photo,.image-zoom,.wash,.shade{position:absolute;inset:0}
.pictures{overflow:hidden}
.frame,.photo{background:#c9c1b4}
.frame{overflow:hidden}
.photo.slot{position:absolute;inset:0;overflow:hidden}
.photo.slot>img{position:absolute;top:calc(-1 * var(--bleed,32px));height:calc(100% + 2 * var(--bleed,32px));
  transform:translateY(var(--drift,0px)) scale(var(--reveal-scale,1))}
/* Cover the browser's missing-image icon without hiding the image drop target. */
.slot:has(>img:not([src]),>img.broken)::after{content:"";position:absolute;inset:0;background:#c9c1b4;pointer-events:none}
.wash{background:var(--type);opacity:0;pointer-events:none}
.shade{inset:25% 0 25% auto;width:22%;pointer-events:none;
  background:linear-gradient(to left,var(--veil,var(--shade)) 0%,var(--veil,var(--shade)) 22%,transparent 100%);
  mask-image:linear-gradient(to bottom,transparent,#000 24%,#000 76%,transparent);opacity:var(--density,0)}
.head,.caption{grid-column:3;position:relative;min-width:0;width:min(100%,28cqw);overflow-wrap:anywhere}
.head{grid-row:1;align-self:start;margin-block:clamp(48px,12svh,130px) 16px}
.viewer p,.viewer h2{margin:0}
.head .kicker{color:var(--sub);font:500 11px/1.4 var(--body);letter-spacing:.16em;text-transform:uppercase}
.head .kicker+h2{margin-top:12px}
.head h2{font:400 clamp(26px,2.5cqw,42px)/1.05 var(--serif);letter-spacing:-.025em;text-wrap:balance}
.caption{grid-row:3;align-self:end;max-width:36ch;margin-block:16px clamp(42px,9svh,98px)}
.copy .name{font:italic 400 clamp(22px,1.9cqw,30px)/1.13 var(--serif);letter-spacing:-.018em}
.copy .note{font:400 clamp(14px,1.05cqw,16px)/1.5 var(--body);margin-top:10px}
.copy .link{display:inline-flex;align-items:center;min-height:26px;max-width:100%;margin-top:13px;color:inherit;
  font:500 13px/1.4 var(--body);letter-spacing:.12em;text-transform:uppercase;text-underline-offset:4px}
.index{position:relative;grid-column:2/5;grid-row:2;align-self:center;width:max-content;pointer-events:none;
  font:300 var(--numeral)/.8 var(--serif);font-variant-numeric:lining-nums tabular-nums;direction:ltr;
  display:flex;align-items:flex-start;gap:10px;transform:translateY(var(--lift))}
.dial{position:relative;display:grid;line-height:.8;height:.92em}
.face{grid-area:1/1;display:flex;align-items:center;overflow:hidden}
.face.ink{clip-path:inset(0 0 0 var(--cut))}
.face.light{color:var(--inverse);clip-path:inset(0 calc(100% - var(--cut)) 0 0);
  text-shadow:0 0 .11em color-mix(in srgb,var(--veil,var(--shade)) var(--shadow,0%),transparent)}
.roll{display:flex;transform:translateY(var(--rise,0em))}
.cell{position:relative;display:grid;place-items:center;width:.48em;height:.92em;overflow:hidden}
.cell>span{grid-area:1/1;display:grid;place-items:center;height:100%;letter-spacing:-.03em}
.of{align-self:flex-start;margin-top:.08em;color:var(--sub);white-space:nowrap}
.of span{display:block;font:400 13px/1.3 var(--body);font-variant-numeric:tabular-nums;letter-spacing:.03em}
.rail{grid-column:4;grid-row:1/4;align-self:center;justify-self:end;margin-right:var(--margin);position:relative}
.track{position:relative;display:flex;flex-direction:column;gap:10px;width:max-content}
.thumb{appearance:none;position:relative;margin:0;padding:0;border:0;background:transparent;color:var(--type);
  width:var(--tile);height:calc(var(--tile) * 4 / 3);cursor:pointer;scroll-snap-align:center}
.thumb .slot{display:block;width:100%;height:100%;background:#c9c1b4;opacity:.55;transition:opacity var(--half,380ms)}
.thumb:hover .slot,.thumb:focus-visible .slot{opacity:.9}
.thumb[aria-pressed=true] .slot{opacity:1}
.tick{position:absolute;right:calc(100% + 10px);top:50%;transform:translateY(-50%);font:500 10px/1 var(--body);
  font-variant-numeric:tabular-nums;letter-spacing:.025em;color:var(--sub)}
.thumb[aria-pressed=true] .tick{color:var(--type)}
.ring{position:absolute;top:-4px;left:-4px;width:calc(var(--tile) + 8px);height:calc(var(--tile) * 4 / 3 + 8px);
  border:1px solid var(--type);pointer-events:none;transition:transform var(--half,380ms) cubic-bezier(.2,.7,.1,1)}
:host([data-reduced]) .viewer,.viewer.instant,.viewer.jump{--half:0ms!important}
@container (min-width:720px) and (max-width:1023px){
  .viewer{--margin:24px;--rail-space:calc(var(--tile) + 56px)}
  .head,.caption{width:100%;padding-right:8px}
}
@container (max-width:719.98px){
  .viewer{--numeral:clamp(88px,28cqw,140px);--margin:20px;--stage-height:min(125cqw,62svh);
    min-height:100svh;align-content:start;grid-template-columns:max-content minmax(0,1fr);
    grid-template-rows:auto auto auto auto;padding-bottom:36px}
  .stage{position:relative;inset:auto;grid-column:1/-1;grid-row:1;height:var(--stage-height)}
  .shade{inset:auto 0 0;width:100%;height:22%;background:linear-gradient(to top,var(--veil,var(--shade)) 22%,transparent);
    mask-image:linear-gradient(to right,#000,#000 40%,transparent 65%)}
  .index{grid-column:1;grid-row:2;align-self:start;margin-left:20px;margin-top:-.46em;gap:6px}
  .face.ink{clip-path:inset(calc(50% - var(--lift)) 0 0)}
  .face.light{clip-path:inset(0 0 calc(50% + var(--lift)))}
  .of{align-self:flex-end;margin:0 0 .09em}
  .of span{font-size:11px}
  .rail{grid-column:2;grid-row:2;min-width:0;width:calc(100% - 28px);margin:9px 15px 0 13px;justify-self:stretch;
    align-self:start;padding:5px;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x mandatory;overscroll-behavior-x:contain}
  .rail::-webkit-scrollbar{display:none}
  .track{flex-direction:row;gap:8px}
  .thumb{width:44px;height:58px}
  .tick{display:none}
  .ring{width:52px;height:66px}
  .head,.caption{width:auto;max-width:none;margin-inline:20px;grid-column:1/-1}
  .head{grid-row:3;margin-block:8px 0}
  .head h2{font-size:clamp(24px,7cqw,32px)}
  .caption{grid-row:4;margin-block:18px 0}
  .copy .name{font-size:22px}
  .copy .note{font-size:15px}
}
@media(max-height:559px){
  .viewer{min-height:max(560px,100svh);--numeral:min(32svh,19cqw)}
  .head{margin-block-start:28px}.caption{margin-block-end:28px}
}
@media print{
  .viewer{min-height:0;break-inside:avoid;--height:180mm;print-color-adjust:exact}
  .stage{clip-path:none!important}.rail{visibility:hidden}
}
`;

  // components/big-number-thumb-rail-viewer/src/contrast.js
  var rgb = (hex2) => [1, 3, 5].map((i) => parseInt(hex2.slice(i, i + 2), 16));
  var hex = (values) => "#" + values.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  var mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  var linear = Array.from({ length: 256 }, (_, v) => {
    const n = v / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  var luminance = (c) => 0.2126 * linear[Math.round(c[0])] + 0.7152 * linear[Math.round(c[1])] + 0.0722 * linear[Math.round(c[2])];
  var ratio = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  function readable(fg, bg, min) {
    const ink = rgb(fg), ground = luminance(rgb(bg));
    if (ratio(luminance(ink), ground) >= min) return fg;
    const end = ratio(0, ground) > ratio(1, ground) ? [0, 0, 0] : [255, 255, 255];
    for (let i = 1; i <= 32; i++) {
      const candidate = mix(ink, end, i / 32);
      if (ratio(luminance(candidate), ground) >= min) return hex(candidate);
    }
    return hex(end);
  }
  function colours(style, theme) {
    const ground = theme ? style.base : style.paper;
    const veil = theme ? hex(mix(rgb(style.text), [0, 0, 0], 0.88)) : style.shade;
    const inverse = readable(style.paper, veil, 7);
    return {
      ground,
      type: readable(theme ? style.text : style.ink, ground, 7),
      sub: readable(theme ? style.subtle : style.muted, ground, 4.5),
      veil,
      inverse
    };
  }
  function densityFor(img, area, box, bleed, narrow, palette, strength) {
    if (!img.hasAttribute("src") || !strength) return 0;
    const cap = Math.min(0.85, 1.4 * strength / 100);
    if (!img.complete || !img.naturalWidth) return cap;
    const { width: w, height: h } = area;
    const left = Math.max(0, box.left - area.left), top = Math.max(0, box.top - area.top);
    const width = Math.min(w, box.right - area.left) - left, height = Math.min(h, box.bottom - area.top) - top;
    if (width <= 0 || height <= 0) return 0;
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 36;
      canvas.height = 32;
      const g = canvas.getContext("2d", { willReadFrequently: true });
      g.fillStyle = "#c9c1b4";
      g.fillRect(0, 0, 36, 32);
      const fit = img.style.objectFit === "contain" ? Math.min : Math.max;
      const scale = fit(w / img.naturalWidth, (h + 2 * bleed) / img.naturalHeight);
      const iw = img.naturalWidth * scale, ih = img.naturalHeight * scale;
      const [fx, fy] = img.style.objectPosition.split(/\s+/).map((n) => parseFloat(n) / 100);
      g.setTransform(36 / width, 0, 0, 32 / height, 0, 0);
      g.drawImage(img, (w - iw) * fx - left, (h + 2 * bleed - ih) * fy - bleed - top, iw, ih);
      const pixels = g.getImageData(0, 0, 36, 32).data, points = [];
      for (let y = 0; y < 32; y++) for (let x = 0; x < 36; x++) {
        const i = (y * 36 + x) * 4;
        const u = (left + (x + 0.5) * width / 36) / w, v = (top + (y + 0.5) * height / 32) / h;
        const edge = narrow ? v : u;
        const fade = narrow ? (0.65 - u) / 0.25 : Math.min((v - 0.25) / 0.12, (0.75 - v) / 0.12);
        const profile = Math.max(0, Math.min(1, (edge - 0.78) / (0.22 * 0.78))) * Math.max(0, Math.min(1, fade));
        points.push([pixels.subarray(i, i + 3), profile]);
      }
      const text = luminance(rgb(palette.inverse)), shade = rgb(palette.veil);
      const passes = (alpha) => {
        let missed = 0;
        for (const [p, profile] of points) {
          const a = alpha * profile;
          const l = 0.2126 * linear[Math.round(p[0] + (shade[0] - p[0]) * a)] + 0.7152 * linear[Math.round(p[1] + (shade[1] - p[1]) * a)] + 0.0722 * linear[Math.round(p[2] + (shade[2] - p[2]) * a)];
          if (ratio(text, l) < 3.1 && ++missed > points.length * 0.35) return false;
        }
        return true;
      };
      let low = 0, high = 0.85;
      for (let i = 0; i < 8; i++) {
        const middle = (low + high) / 2;
        if (passes(middle)) high = middle;
        else low = middle;
      }
      const gain = 0.55 + 0.5 * strength / 100;
      return Math.min(cap, Math.max(0.42 * strength / 80, high * gain / 0.95));
    } catch {
      return cap;
    }
  }

  // components/big-number-thumb-rail-viewer/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease2) {
    if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
    let t = clamp((value - inLow) / (inHigh - inLow));
    if (ease2) t = ease2(t);
    return lerp(outLow, outHigh, t);
  }
  var segment = (progress, start, end, ease2) => remap(progress, start, end, 0, 1, ease2);

  // components/big-number-thumb-rail-viewer/src/scroll.js
  var cubic = (t, a, b) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  var curve = Array.from({ length: 101 }, (_, i) => {
    let lo = 0, hi = 1;
    for (let n = 0; n < 14; n++) {
      const m = (lo + hi) / 2;
      if (cubic(m, 0.2, 0.1) < i / 100) lo = m;
      else hi = m;
    }
    return i === 0 ? 0 : i === 100 ? 1 : cubic((lo + hi) / 2, 0.7, 1);
  });
  var ease = (value) => {
    const t = value * 100, i = Math.floor(t);
    return curve[i] + (curve[Math.min(100, i + 1)] - curve[i]) * (t - i);
  };
  function scrollMotion(ctx, ui, staticMode, simplified) {
    const { scope, motion, editing } = ctx;
    const { viewer, stage, head, caption, of, index, buttons, ring } = ui;
    let height = 1, vh = 1, maxY = 0, current = 1, target = 1, previous = 0, raf = 0;
    let lastY = window.scrollY, stopListening, heldY = null;
    function draw(value) {
      const p = clamp(value), q = clamp(value - 1), open = segment(p, 0.1, 0.55, ease);
      stage.style.clipPath = "inset(" + (1 - open) * 100 + "% 0 0)";
      viewer.style.setProperty("--drift", (simplified() ? 0 : motion.parallax * (1 - p - q)) + "px");
      viewer.style.setProperty("--reveal-scale", String(simplified() ? 1 : 1 + 0.08 * (1 - open)));
      index.style.setProperty("--rise", 0.9 * (1 - segment(p, 0.35, 0.65, ease)) + "em");
      index.style.setProperty("--lift", -20 * q + "px");
      of.style.opacity = segment(p, 0.6, 0.72);
      for (const [el, start, end] of [[head, 0.45, 0.7], [caption, 0.55, 0.8]]) {
        const amount = segment(p, start, end);
        el.style.opacity = amount;
        el.style.transform = "translateY(" + 12 * (1 - amount) + "px)";
      }
      buttons.forEach((button, i) => {
        const start = 0.4 + 0.04 * i, amount = segment(p, start, start + 0.14);
        button.style.opacity = amount;
        button.style.transform = "translateX(" + 24 * (1 - amount) + "px)";
      });
      ring.style.opacity = segment(p, 0.4, 0.54);
    }
    function paintNow(value) {
      cancelAnimationFrame(raf);
      raf = 0;
      current = target = value;
      draw(value);
    }
    function tick(time) {
      raf = 0;
      const dt = Math.max(0, time - previous);
      previous = time;
      current = target + (current - target) * Math.exp(-dt / Math.max(1, motion.glideMs / 3));
      if (Math.abs(current - target) < 5e-4) current = target;
      draw(current);
      if (current !== target) raf = requestAnimationFrame(tick);
    }
    function read(snap = false) {
      lastY = window.scrollY;
      if (staticMode() || editing || lastY === heldY) {
        paintNow(1);
        return;
      }
      heldY = null;
      const top = viewer.getBoundingClientRect().top;
      const remaining = Math.max(0, top + lastY - maxY);
      const next = top >= 0 ? clamp((vh - top) / Math.max(1, vh - Math.min(remaining, vh - 1))) : 1 + clamp(-top / height);
      if (snap || !motion.glideMs || Math.abs(next - current) > 0.3) {
        paintNow(next);
        return;
      }
      target = next;
      if (!raf && current !== target) {
        previous = performance.now();
        raf = requestAnimationFrame(tick);
      }
    }
    function refresh() {
      height = viewer.offsetHeight || 1;
      vh = window.innerHeight || 1;
      maxY = Math.max(0, document.documentElement.scrollHeight - vh);
      read(true);
    }
    function finish() {
      heldY = window.scrollY;
      paintNow(1);
    }
    function watch(on) {
      stopListening?.();
      stopListening = null;
      if (!on || editing || staticMode()) return;
      const scroll = () => read();
      window.addEventListener("scroll", scroll, { passive: true });
      const fallback = setInterval(() => {
        if (window.scrollY !== lastY || raf && performance.now() - previous > 120) read(true);
      }, 150);
      stopListening = () => {
        window.removeEventListener("scroll", scroll);
        clearInterval(fallback);
      };
    }
    const io = new IntersectionObserver((entries) => {
      const on = entries.at(-1).isIntersecting;
      watch(on);
      refresh();
    });
    io.observe(viewer);
    scope.observe(io);
    scope.add(() => {
      stopListening?.();
      cancelAnimationFrame(raf);
    });
    refresh();
    if (viewer.getBoundingClientRect().top < vh && viewer.getBoundingClientRect().bottom > 0) finish();
    return { refresh, finish, modeChanged() {
      const rect = viewer.getBoundingClientRect();
      watch(rect.top < vh && rect.bottom > 0);
      refresh();
    } };
  }

  // components/big-number-thumb-rail-viewer/src/effect.js
  var wipeEase = "cubic-bezier(.65,0,.15,1)";
  var rollEase = "cubic-bezier(.2,.7,.1,1)";
  var emptyClip = "inset(0% 0% 0% 0%)";
  var qualityState = /* @__PURE__ */ new WeakMap();
  var format = () => {
    try {
      return new Intl.NumberFormat(document.documentElement.lang || void 0, { minimumIntegerDigits: 2, useGrouping: false });
    } catch {
      return new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2, useGrouping: false });
    }
  };
  function setup(ctx) {
    const { root, config, scope, make, text, motion, host } = ctx, owner = host.parentElement;
    let quality = qualityState.get(owner) || "full", printing = false, short = innerHeight < 560;
    const instant = () => ctx.reduced || short || printing || quality === "static";
    const simple = () => quality === "simplified";
    const number = format(), palette = colours(config.style, motion.palette === "theme");
    const viewer = make("section", "viewer"), stage = make("div", "stage"), pictures = make("div", "pictures");
    viewer.dir = "ltr";
    root.append(viewer);
    viewer.append(stage);
    stage.append(pictures);
    for (const [key, value] of Object.entries(palette)) viewer.style.setProperty("--" + key, value);
    for (const role of ["serif", "body"]) if (config.font[role]) viewer.style.setProperty("--" + role, JSON.stringify(config.font[role]) + "," + (role === "body" ? "sans-serif" : "serif"));
    viewer.style.setProperty("--half", motion.swapMs * 0.5 + "ms");
    const head = make("header", "head"), caption = make("div", "caption"), index = make("div", "index");
    const dial = make("div", "dial"), of = make("div", "of");
    index.dataset.actBlock = "enter";
    dial.dataset.actBlock = "view";
    caption.dataset.actBlock = "leave";
    for (const [key, tag] of [["kicker", "p"], ["heading", "h2"]]) if (config[key].trim()) {
      const line = text(tag, key, key);
      line.dir = "auto";
      head.append(line);
    }
    if (head.lastElementChild?.tagName === "H2") {
      head.lastElementChild.id = "heading";
      viewer.setAttribute("aria-labelledby", "heading");
    }
    const faces = ["ink", "light"].map((tone) => {
      const face = make("div", "face " + tone), roll = make("div", "roll");
      face.setAttribute("aria-hidden", "true");
      face.append(roll);
      dial.append(face);
      return roll;
    });
    of.setAttribute("aria-hidden", "true");
    of.hidden = !motion.showTotal;
    index.append(dial, of);
    const rail = make("div", "rail"), track = make("div", "track"), ring = make("div", "ring");
    rail.setAttribute("role", "group");
    rail.setAttribute("aria-label", config.a11y.rail);
    const reference = (parent, key, id, value) => {
      const node = ctx.mark(make("span", "", value), key);
      node.id = id;
      node.hidden = true;
      node.setAttribute("aria-hidden", "true");
      parent.append(node);
      return id;
    };
    rail.setAttribute("aria-labelledby", reference(rail, "a11y.rail", "rail-label", config.a11y.rail));
    const previousHint = reference(rail, "a11y.prev", "previous-hint", "← " + config.a11y.prev);
    const nextHint = reference(rail, "a11y.next", "next-hint", "→ " + config.a11y.next);
    rail.setAttribute("aria-describedby", previousHint + " " + nextHint);
    ring.setAttribute("aria-hidden", "true");
    rail.append(track);
    const live = make("div", "sr-only");
    live.setAttribute("aria-live", "polite");
    live.setAttribute("aria-atomic", "true");
    viewer.append(head, index, rail, caption, live);
    let measurePending = false;
    function scheduleMeasure() {
      if (!scope.alive || measurePending) return;
      measurePending = true;
      scope.frame(() => {
        measurePending = false;
        measure();
      });
    }
    const items = [];
    config.looks.slice(0, 6).forEach((look, k) => {
      if (!look.title.trim()) return;
      const path = "looks." + k + ".", n = number.format(items.length + 1);
      const frame = make("div", "frame"), zoom = make("div", "image-zoom");
      const photo = ctx.slot(path + "media", { className: "photo" }), img = photo.firstElementChild;
      const wash = make("div", "wash"), shade = make("div", "shade");
      zoom.append(photo);
      frame.append(zoom, wash, shade);
      pictures.append(frame);
      const button = make("button", "thumb"), thumb = photo.cloneNode(true), tick = make("span", "tick", n);
      thumb.className = "slot";
      thumb.removeAttribute("data-slot");
      thumb.removeAttribute("data-media-path");
      thumb.firstElementChild.alt = "";
      thumb.setAttribute("aria-hidden", "true");
      tick.setAttribute("aria-hidden", "true");
      button.type = "button";
      button.append(thumb, tick);
      track.append(button);
      const name = config.a11y.show.replaceAll("{title}", () => look.title || n) || look.title;
      button.setAttribute("aria-label", name);
      if (!items.length) button.setAttribute("aria-labelledby", reference(button, "a11y.show", "thumb-label", name));
      const copy2 = make("div", "copy");
      copy2.append(text("p", "name", path + "title"));
      if (look.note.trim()) copy2.append(text("p", "note", path + "note"));
      if (look.linkLabel.trim()) {
        const url = ctx.href(path + "href"), link = text(url ? "a" : "span", "link", path + "linkLabel");
        if (url) link.href = url;
        copy2.append(link);
      }
      for (const line of copy2.children) line.dir = "auto";
      caption.append(copy2);
      const i = items.length;
      items.push({ k, path, n, look, frame, photo, img, zoom, shade, wash, button, copy: copy2, density: null });
      frame.hidden = copy2.hidden = true;
      scope.listen(img, "load", () => {
        items[i].density = null;
        scheduleMeasure();
      });
      for (const image of [img, thumb.firstElementChild]) scope.listen(image, "error", () => {
        image.classList.add("broken");
      });
      scope.listen(button, "click", () => select(i));
    });
    if (!items.length) {
      viewer.hidden = true;
      return {};
    }
    track.append(ring);
    of.append(make("span", "", "/ " + number.format(items.length)));
    let active = -1, serial = 0, swapTimer, scroll, geometry = "", narrow = false, bleed = 0;
    let photoArea, numberArea;
    const running = /* @__PURE__ */ new Map(), snapshots = /* @__PURE__ */ new Set();
    function animate(node, frames, duration, easing, options = {}) {
      const a = node.animate(frames, { duration, easing, ...options });
      running.set(a, node);
      a.onfinish = () => {
        running.delete(a);
        a.cancel();
      };
      return a;
    }
    function stopAnimations(freeze) {
      for (const [a, node] of running) {
        if (freeze && node.isConnected) {
          const props = Object.keys(a.effect.getKeyframes()[0]).filter((p) => !["offset", "computedOffset", "easing", "composite"].includes(p));
          const computed = getComputedStyle(node);
          for (const p of props) node.style[p] = computed[p];
        }
        a.cancel();
      }
      running.clear();
      swapTimer?.();
      swapTimer = null;
    }
    scope.add(() => stopAnimations(false));
    function resetFrame(item) {
      item.frame.style.clipPath = emptyClip;
      item.zoom.style.transform = "none";
      item.wash.style.opacity = "0";
    }
    function discardOld() {
      for (const clone of snapshots) clone.remove();
      snapshots.clear();
      items.forEach((item, i) => {
        item.frame.hidden = item.copy.hidden = i !== active;
        item.copy.inert = i !== active;
        item.copy.style.cssText = "";
        resetFrame(item);
      });
    }
    function settle() {
      stopAnimations(false);
      discardOld();
      const item = items[active];
      for (const roll of faces) for (const cell of roll.children) {
        const glyph = cell.lastElementChild;
        glyph.style.transform = "none";
        cell.replaceChildren(glyph);
      }
      live.textContent = item.n + " " + item.look.title;
    }
    function digits(value, dir, ms) {
      const sequence = Array.from(value);
      for (const face of faces) {
        while (face.children.length < sequence.length) face.append(make("span", "cell"));
        sequence.forEach((digit, i) => {
          const cell = face.children[i], previous = cell.lastElementChild;
          if (ms && previous?.textContent === digit && cell.childElementCount === 1) return;
          const glyph = make("span", "", digit);
          if (!ms || !previous) {
            cell.replaceChildren(glyph);
            return;
          }
          const delay = (sequence.length - 1 - i) * 0.08 * ms;
          const out = "translateY(" + -100 * dir + "%)";
          for (const old of cell.children) {
            const from = old.style.transform || "none";
            old.style.transform = out;
            animate(old, [{ transform: from }, { transform: out }], ms * 0.6, rollEase, { delay, fill: "backwards" });
          }
          cell.append(glyph);
          animate(glyph, [{ transform: "translateY(" + 100 * dir + "%)" }, { transform: "none" }], ms * 0.6, rollEase, { delay, fill: "backwards" });
        });
      }
    }
    function shadeOf(item) {
      if (item.density === null && photoArea && numberArea) {
        item.density = densityFor(item.img, photoArea, numberArea, bleed, narrow, palette, motion.imageShade);
      }
      return item.density ?? 0;
    }
    function placeRing(allowMotion) {
      const button = items[active].button;
      ring.style.transitionDuration = allowMotion ? "" : "0ms";
      ring.style.transform = "translate(" + button.offsetLeft + "px," + button.offsetTop + "px)";
      if (narrow) {
        const left = button.offsetLeft - rail.scrollLeft, right = left + button.offsetWidth + 10;
        if (left < 0 || right > rail.clientWidth) rail.scrollTo({ left: button.offsetLeft - (rail.clientWidth - button.offsetWidth) / 2, behavior: allowMotion ? "smooth" : "instant" });
      }
    }
    function measure() {
      const wasStatic = instant();
      short = innerHeight < 560;
      narrow = host.clientWidth < 720;
      bleed = simple() || instant() ? 0 : motion.parallax;
      viewer.style.setProperty("--bleed", bleed + "px");
      viewer.classList.toggle("instant", instant());
      const area = stage.getBoundingClientRect(), box = dial.getBoundingClientRect();
      const lift = parseFloat(index.style.getPropertyValue("--lift")) || 0;
      const key = [area.width, area.height, box.left - area.left, box.top - area.top - lift, box.width, box.height, bleed, narrow].map((v) => typeof v === "number" ? Math.round(v) : v).join("/");
      photoArea = area;
      numberArea = { left: box.left, right: box.right, top: box.top - lift, bottom: box.bottom - lift };
      const resized = key !== geometry;
      if (resized) {
        geometry = key;
        for (const item of items) item.density = null;
      }
      if (active >= 0) {
        const item = items[active], density = shadeOf(item);
        item.shade.style.opacity = density;
        viewer.style.setProperty("--shadow", density >= 0.65 ? "35%" : "0%");
        if (resized) placeRing(false);
      }
      if (scroll && wasStatic !== instant()) {
        if (instant() && active >= 0) settle();
        scroll.modeChanged();
      } else scroll?.refresh();
    }
    function select(next, immediate = false) {
      if (next < 0 || next >= items.length) return;
      if (next === active) {
        if (immediate) {
          viewer.classList.add("jump");
          settle();
          placeRing(false);
        }
        return;
      }
      const old = items[active], item = items[next], dir = next < active ? -1 : 1;
      const ms = old && !immediate && !instant() ? motion.swapMs : 0;
      viewer.classList.toggle("jump", !ms);
      stopAnimations(Boolean(ms));
      const returningCopy = ms && !item.copy.hidden;
      const incomingOpacity = returningCopy ? Number(item.copy.style.opacity || 1) : 0;
      const incomingTransform = returningCopy ? item.copy.style.transform || "none" : "translateY(8px)";
      const outgoingCopies = ms ? items.filter((row) => row !== item && !row.copy.hidden) : [];
      if (ms && !item.frame.hidden) {
        const frozen = item.frame.cloneNode(true);
        frozen.setAttribute("aria-hidden", "true");
        frozen.inert = true;
        const slot = frozen.querySelector(".photo");
        slot.removeAttribute("data-slot");
        slot.removeAttribute("data-media-path");
        item.frame.before(frozen);
        snapshots.add(frozen);
      }
      serial++;
      active = next;
      const token = serial;
      items.forEach((row, i) => {
        row.button.setAttribute("aria-pressed", String(i === next));
        row.button.tabIndex = i === next ? 0 : -1;
        row.frame.setAttribute("aria-hidden", String(i !== next));
        row.copy.inert = i !== next;
        row.copy.setAttribute("aria-hidden", String(i !== next));
      });
      item.frame.hidden = false;
      resetFrame(item);
      pictures.append(item.frame);
      const density = shadeOf(item);
      item.shade.style.opacity = density;
      viewer.style.setProperty("--shadow", density >= 0.65 ? "35%" : "0%");
      item.copy.hidden = false;
      item.copy.style.cssText = "";
      digits(item.n, dir, ms);
      placeRing(Boolean(ms));
      const neighbors = [items[(next + 1) % items.length], items[(next + items.length - 1) % items.length]];
      neighbors.forEach(({ img }) => {
        if (img.hasAttribute("src")) img.decode?.().catch(() => {
        });
      });
      if (!ms) {
        settle();
        return;
      }
      animate(item.frame, [{ clipPath: dir > 0 ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" }, { clipPath: emptyClip }], ms, wipeEase);
      animate(item.shade, [{ opacity: shadeOf(old) }, { opacity: density }], ms, wipeEase);
      if (!simple()) {
        animate(item.zoom, [{ transform: "scale(1.06)" }, { transform: "none" }], ms, wipeEase);
        const from = old.zoom.style.transform || "none";
        old.zoom.style.transform = "scale(.97)";
        animate(old.zoom, [{ transform: from }, { transform: "scale(.97)" }], ms, wipeEase);
      }
      const dark = old.wash.style.opacity;
      old.wash.style.opacity = ".25";
      animate(old.wash, [{ opacity: dark || 0 }, { opacity: 0.25 }], ms, wipeEase);
      for (const { copy: copy2 } of outgoingCopies) {
        const opacity = Number(copy2.style.opacity || 1), transform = copy2.style.transform || "none";
        if (!opacity) {
          copy2.hidden = true;
          continue;
        }
        copy2.style.position = "absolute";
        copy2.style.inset = "0";
        copy2.style.opacity = "0";
        animate(copy2, [{ opacity, transform }, { opacity: 0, transform: "translateY(-8px)" }], ms * 0.25, "ease-out");
      }
      animate(
        item.copy,
        [{ opacity: incomingOpacity, transform: incomingTransform }, { opacity: 1, transform: "none" }],
        ms * 0.45,
        "ease-out",
        { delay: incomingOpacity > 0 ? 0 : ms * 0.3, fill: "backwards" }
      );
      swapTimer = scope.later(() => {
        if (token === serial) settle();
      }, ms + 1);
    }
    function step(delta) {
      return (active + delta + items.length) % items.length;
    }
    scope.listen(rail, "keydown", (e) => {
      const target = { ArrowLeft: step(-1), ArrowUp: step(-1), ArrowRight: step(1), ArrowDown: step(1), Home: 0, End: items.length - 1 }[e.key];
      if (!Number.isInteger(target)) return;
      e.preventDefault();
      select(target);
      items[target].button.focus({ preventScroll: true });
    });
    let swipe = null;
    scope.listen(stage, "pointerdown", (e) => {
      if (!narrow || !e.isPrimary || e.button !== 0) return;
      swipe = { id: e.pointerId, x: e.clientX, y: e.clientY };
      stage.setPointerCapture(e.pointerId);
    });
    scope.listen(stage, "pointercancel", () => {
      swipe = null;
    });
    scope.listen(stage, "pointerup", (e) => {
      if (swipe?.id !== e.pointerId) return;
      const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
      swipe = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) select(step(dx < 0 ? 1 : -1));
    });
    measure();
    select(0, true);
    scroll = scrollMotion(ctx, { viewer, stage, index, head, caption, of, ring, buttons: items.map((i) => i.button) }, instant, simple);
    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(viewer);
    ro.observe(dial);
    scope.observe(ro);
    scope.listen(window, "resize", scheduleMeasure);
    document.fonts?.ready.then(scheduleMeasure);
    let beforePrint = 0;
    scope.listen(window, "beforeprint", () => {
      beforePrint = active;
      printing = true;
      select(0, true);
      measure();
      scroll.finish();
    });
    scope.listen(window, "afterprint", () => {
      printing = false;
      select(beforePrint, true);
      measure();
      scroll.modeChanged();
    });
    const topOf = () => viewer.getBoundingClientRect().top + scrollY;
    const destination = (y) => Math.min(Math.max(0, document.documentElement.scrollHeight - innerHeight), Math.max(0, y));
    function reveal(path) {
      const match = /^looks\.(\d+)\.(media|title|note|linkLabel|href)$/.exec(path);
      let node;
      if (match) {
        const i = items.findIndex((item) => item.k === Number(match[1]));
        if (i < 0) return;
        select(i, true);
        node = match[2] === "media" ? stage : caption;
      } else if (path === "heading" || path === "kicker") node = head;
      if (node) {
        node.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
        scroll.finish();
      }
    }
    return {
      refresh: measure,
      reveal,
      locate(id) {
        if (/^looks\.|^(heading|kicker)$/.test(id)) {
          reveal(id);
          return window.scrollY;
        }
        if (!["enter", "view", "third", "leave"].includes(id)) return null;
        select(id === "third" ? Math.min(2, items.length - 1) : 0, true);
        scroll.finish();
        const start = topOf();
        if (id === "enter") return destination(start - 0.05 * innerHeight);
        if (id === "leave") return destination(Math.max(start + 0.05 * innerHeight, caption.getBoundingClientRect().bottom + scrollY - 0.92 * innerHeight));
        return destination(start);
      },
      setQuality(mode) {
        quality = mode;
        qualityState.set(owner, mode);
        settle();
        measure();
        scroll.modeChanged();
      }
    };
  }

  // components/big-number-thumb-rail-viewer/src/index.js
  var defaults = {
    "kicker": "A sample set",
    "heading": "A closer look",
    "looks": [
      {
        "title": "The reading corner",
        "note": "Sample text. A chair by the window and the light that comes in after lunch.",
        "linkLabel": "",
        "href": "",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2032%202000%20C%2064%201400%2C%20384%201200%2C%20736%201200%20C%201088%201200%2C%201408%201400%2C%201440%202000%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20x%3D%22628.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%23111317%22%2F%3E%3Ccircle%20cx%3D%22736%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "title": "Morning kitchen",
        "note": "Sample text. A long table, open shelves, the first coffee of the day.",
        "linkLabel": "",
        "href": "",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20160%202000%20C%20192%201400%2C%20512%201200%2C%20864%201200%20C%201216%201200%2C%201536%201400%2C%201568%202000%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20x%3D%22756.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%232b1c17%22%2F%3E%3Ccircle%20cx%3D%22864%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%232b1c17%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "title": "Garden room",
        "note": "Sample text. Doors that fold back so the room and the garden become one.",
        "linkLabel": "",
        "href": "",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20288%202000%20C%20320%201400%2C%20640%201200%2C%20992%201200%20C%201344%201200%2C%201664%201400%2C%201696%202000%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20x%3D%22884.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%231c2312%22%2F%3E%3Ccircle%20cx%3D%22992%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "title": "Upper landing",
        "note": "Sample text. A quiet stop between floors, with a view down the stairwell.",
        "linkLabel": "",
        "href": "",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2032%202000%20C%2064%201400%2C%20384%201200%2C%20736%201200%20C%201088%201200%2C%201408%201400%2C%201440%202000%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20x%3D%22628.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%232a2e36%22%2F%3E%3Ccircle%20cx%3D%22736%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      },
      {
        "title": "Bath with a view",
        "note": "Sample text. Stone, warm water and a window at eye level.",
        "linkLabel": "",
        "href": "",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%222000%22%20viewBox%3D%220%200%201600%202000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221312%22%20cy%3D%22320%22%20r%3D%22192%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20160%202000%20C%20192%201400%2C%20512%201200%2C%20864%201200%20C%201216%201200%2C%201536%201400%2C%201568%202000%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22756.48%22%20y%3D%221000%22%20width%3D%22215.04%22%20height%3D%22240%22%20rx%3D%2276.8%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22864%22%20cy%3D%22840%22%20r%3D%22256%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%222000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "alt": ""
        }
      }
    ],
    "a11y": {
      "rail": "Choose an image",
      "show": "Show {title}",
      "prev": "Previous image",
      "next": "Next image"
    },
    "style": {
      "paper": "#efe8dc",
      "ink": "#1d1a16",
      "muted": "#6f675c",
      "shade": "#14110d",
      "base": "#efe8dc",
      "text": "#1d1a16",
      "subtle": "#6f675c"
    },
    "motion": {
      "swapMs": 760,
      "parallax": 32,
      "showTotal": true,
      "imageShade": 80,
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
    tag: "vt-big-number-thumb-rail-viewer",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 32 }, { "path": "heading", "maxLength": 60 }, { "path": "looks.0.title", "maxLength": 40, "required": true }, { "path": "looks.0.note", "maxLength": 180 }, { "path": "looks.0.linkLabel", "maxLength": 28 }, { "path": "looks.1.title", "maxLength": 40, "required": true }, { "path": "looks.1.note", "maxLength": 180 }, { "path": "looks.1.linkLabel", "maxLength": 28 }, { "path": "looks.2.title", "maxLength": 40, "required": true }, { "path": "looks.2.note", "maxLength": 180 }, { "path": "looks.2.linkLabel", "maxLength": 28 }, { "path": "looks.3.title", "maxLength": 40, "required": true }, { "path": "looks.3.note", "maxLength": 180 }, { "path": "looks.3.linkLabel", "maxLength": 28 }, { "path": "looks.4.title", "maxLength": 40, "required": true }, { "path": "looks.4.note", "maxLength": 180 }, { "path": "looks.4.linkLabel", "maxLength": 28 }, { "path": "a11y.rail", "maxLength": 40, "required": true }, { "path": "a11y.show", "maxLength": 40, "required": true }, { "path": "a11y.prev", "maxLength": 32, "required": true }, { "path": "a11y.next", "maxLength": 32, "required": true }],
    links: [{ "path": "looks.0.href" }, { "path": "looks.1.href" }, { "path": "looks.2.href" }, { "path": "looks.3.href" }, { "path": "looks.4.href" }],
    slots: [{ "path": "looks.0.media", "width": 1600, "height": 2e3, "fit": "cover" }, { "path": "looks.1.media", "width": 1600, "height": 2e3, "fit": "cover" }, { "path": "looks.2.media", "width": 1600, "height": 2e3, "fit": "cover" }, { "path": "looks.3.media", "width": 1600, "height": 2e3, "fit": "cover" }, { "path": "looks.4.media", "width": 1600, "height": 2e3, "fit": "cover" }],
    motions: [{ "path": "motion.swapMs", "type": "range", "min": 400, "max": 1200 }, { "path": "motion.parallax", "type": "range", "min": 0, "max": 48 }, { "path": "motion.imageShade", "type": "range", "min": 0, "max": 100 }, { "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
