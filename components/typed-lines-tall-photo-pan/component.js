/*! typed-lines-tall-photo-pan · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TypedLinesTallPhotoPan = (() => {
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

  // components/typed-lines-tall-photo-pan/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/typed-lines-tall-photo-pan/src/runtime/scope.js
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

  // components/typed-lines-tall-photo-pan/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/typed-lines-tall-photo-pan/src/runtime/media.js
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

  // components/typed-lines-tall-photo-pan/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/typed-lines-tall-photo-pan/src/runtime/form.js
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

  // components/typed-lines-tall-photo-pan/src/runtime/element.js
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

  // components/typed-lines-tall-photo-pan/src/runtime/ease.js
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

  // components/typed-lines-tall-photo-pan/src/effect.js
  var LINES = 3;
  var NARROW = 720;
  var SHORT = 520;
  var INTRO_AT = 0.5;
  var INTRO_END = 1300;
  var ZOOM = 0.06;
  var ROWS_AT = 100;
  var ROW_GAP = 110;
  var ROW_SPREAD = 360;
  var ROW_RISE = 760;
  var CAPTION_IN = [520, 1150];
  var IMAGE_WAIT = 1200;
  var RISE_RUN = 0.85;
  var LIFT = 0.12;
  var SEQ = 0;
  var DIM = 0.25;
  var DIM_CAP = 0.8;
  var TYPE_AT = [[0.05, 0.35], [0.38, 0.66], [0.69, 0.95]];
  var ERASE_AT = [[0, 0.33], [0.33, 0.66], [0.66, 1]];
  var PAN_TYPE = 0.7;
  var num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  var viewH = () => document.documentElement.clientHeight || window.innerHeight;
  var px = (n) => `${n.toFixed(1)}px`;
  var fix = (n) => n >= 0.999 ? "1" : n <= 1e-3 ? "0" : n.toFixed(3);
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  function timeline(motion = {}) {
    const type = clamp(num(motion.type, 2.6), 1.6, 4);
    const erase = clamp(num(motion.erase, 1.2), 0, 2);
    const lengths = [["enter", 1], ["rise", 0.9], ["type", type], ["erase", erase], ["leave", 1]];
    let at = 0;
    return lengths.map(([id, length]) => {
      const act = { id, start: at, end: at + length };
      at += length;
      return act;
    });
  }
  var ACT_FOCUS = { enter: 0.95, rise: 0.9, type: 0.97, erase: 0.2, leave: 0.05 };
  var PREVIEWS = [
    { id: "hero", act: "enter", at: 0.95, label: "" },
    { id: "typed", act: "type", at: 0.97, label: "" },
    { id: "erasing", act: "erase", at: 0.2, label: "" }
  ];
  var SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
  var GROUND = "var(--ground,#0f0f0e)";
  var INK = "var(--ink,#f1f0ec)";
  var VEIL = "var(--veil,#000000)";
  var fade = (pct) => `color-mix(in srgb,${GROUND} ${pct}%,transparent)`;
  var css = `
:host{--fd:${SANS};--fb:${SANS}}
.track{position:relative;block-size:calc(var(--span,5.7)*100vh);block-size:calc(var(--span,5.7)*100svh);background:${GROUND}}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;isolation:isolate;background:${GROUND};color:${INK}}
.layer{position:absolute;inset:0}

.hero{will-change:transform}
.hero>.slot{position:absolute;inset:0;inline-size:100%;block-size:100%;transform-origin:50% 55%;will-change:transform}
.veil{position:absolute;inset:0;background:${VEIL};pointer-events:none}
.scrim{position:absolute;inset-inline:0;inset-block-start:0;block-size:58%;pointer-events:none;background:linear-gradient(to bottom,${fade(90)},${fade(52)} 30%,${fade(0)})}
.claim{position:absolute;inset-inline-start:var(--cx,58px);inset-block-start:var(--ct,90px);inline-size:var(--cw,605px);min-block-size:1em;font-size:var(--tfs,49px);pointer-events:none}
.title{margin:0;font-family:var(--fd);font-weight:500;font-size:inherit;line-height:1.12;letter-spacing:-.02em;color:${INK};overflow-wrap:anywhere}
.tprobe{display:block}
.ln{display:block;white-space:nowrap;overflow:hidden;overflow:clip;padding-block:.06em .18em;margin-block:-.06em -.18em}
.lt{display:block}
.caption{position:absolute;inset-inline-start:var(--cx,58px);inset-block-end:var(--cb,72px);margin:0;max-inline-size:var(--cw,605px);font:400 12px/1.4 var(--fb);letter-spacing:.12em;text-transform:uppercase;color:color-mix(in srgb,${INK} 70%,transparent);pointer-events:none}

.tall{overflow:hidden;overflow:clip;background:${GROUND};will-change:transform}
.tall>.slot{position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:100%;block-size:var(--th,2160px);will-change:transform}
.fade{position:absolute;inset-inline:0;inset-block-end:0;block-size:24%;pointer-events:none;background:linear-gradient(to top,${fade(92)},${fade(40)} 45%,${fade(0)})}

.hush{position:absolute;inset-inline:-10%;inset-block:-1.6em;pointer-events:none;background:radial-gradient(closest-side,${fade(60)},${fade(30)} 52%,${fade(0)})}
.lines{position:relative}
.say{display:grid;place-items:center;pointer-events:none}
.say-a,.say-b{display:block}
.typebox{position:relative;inline-size:var(--tw,720px);max-inline-size:100%;min-block-size:1em;font-size:var(--lfs,17px)}
.line{margin:0;font-family:var(--fb);font-weight:400;font-size:inherit;line-height:1.7;text-align:center;color:${INK};overflow-wrap:anywhere}
.c.off{visibility:hidden}
.caret{position:absolute;inset-inline-start:0;inset-block-start:0;inline-size:.55em;block-size:1em;background:${INK};pointer-events:none;will-change:transform;animation:tl-blink-a 900ms step-end infinite}
.caret.alt{animation-name:tl-blink-b}
.caret.is-off{visibility:hidden;animation-play-state:paused}
.is-lite .caret,.is-away .caret{animation:none}
@keyframes tl-blink-a{0%{opacity:1}50%{opacity:0}100%{opacity:0}}
@keyframes tl-blink-b{0%{opacity:1}50%{opacity:0}100%{opacity:0}}

.is-mono .slot>img,.is-mono .slot>video{filter:grayscale(1) contrast(1.05)}

.layer:has(>.slot.is-picked)>:is(.veil,.scrim,.fade),.s-block:has(>.slot.is-picked) :is(.veil,.scrim,.hush,.fade),.stage:has(.tall>.slot.is-picked) .hush{visibility:hidden!important}
.is-narrow .caption{font-size:11px}

.is-still .track{block-size:auto}
.is-still .stage{position:relative;block-size:auto;overflow:visible;isolation:auto}
.s-block{position:relative;overflow:hidden;overflow:clip;isolation:isolate;min-block-size:100vh;min-block-size:100svh}
.s-block>.slot{position:absolute;inset:0;inline-size:100%;block-size:100%}
.s-hero{display:flex;flex-direction:column;justify-content:space-between;gap:48px;padding:var(--ct,90px) var(--cx,58px) var(--cb,72px)}
.is-still .claim{position:relative;inset:auto;inline-size:auto;max-inline-size:var(--cw,605px);min-block-size:0}
.is-still .caption{position:relative;inset:auto}
.s-tall{display:grid;place-items:center;padding:48px var(--cx,24px)}
.is-still .say-a{position:relative;inline-size:100%;display:grid;justify-items:center}
`;
  var graphemes = (text) => typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(text), (part) => part.segment) : Array.from(text);
  var OPENER = /[([{<«‹“‘「『《〈（［｛【〔〖]$/u;
  function piecesOf(text) {
    const parts = typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(void 0, { granularity: "word" }).segment(text), (part) => ({ t: part.segment, word: Boolean(part.isWordLike) })) : text.split(/(\s+)/).filter(Boolean).map((t) => ({ t, word: !/^\s+$/.test(t) }));
    const out = [];
    let cur = null, closed = true;
    for (const { t, word } of parts) {
      if (/^\s+$/u.test(t)) {
        if (cur) cur.t += t;
        else {
          cur = { t };
          out.push(cur);
        }
        closed = true;
      } else if (word) {
        if (cur && !closed && OPENER.test(cur.t)) cur.t += t;
        else {
          cur = { t };
          out.push(cur);
        }
        closed = false;
      } else if (cur && !closed) cur.t += t;
      else {
        cur = { t };
        out.push(cur);
        closed = false;
      }
    }
    return out.map((piece) => piece.t);
  }
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, slot } = context;
    const glide = clamp(num(motion.glideMs, 80), 0, 200);
    const veil = clamp(num(motion.veil, 0.3), 0, 0.6);
    const mono = motion.mono !== false;
    const withCaret = motion.caret !== false;
    const acts = timeline(motion), act = Object.fromEntries(acts.map((a) => [a.id, a]));
    const str = (path) => String(readAt(config, path) ?? "");
    const has = (path) => Boolean(str(path).trim());
    const still = reduced || viewH() < SHORT;
    const fontOf = (value, role) => {
      const name = String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
      return name ? `"${name}", var(--site-font-${role}, ${SANS})` : `var(--site-font-${role}, ${SANS})`;
    };
    host.style.setProperty("--fd", fontOf(config.font?.display, "display"));
    host.style.setProperty("--fb", fontOf(config.font?.body, "body"));
    scope.add(() => {
      host.style.removeProperty("--fd");
      host.style.removeProperty("--fb");
      for (const key of ["mode", "act", "intro", "quality", "typed", "caret"]) delete host.dataset[key];
    });
    root.classList.toggle("is-mono", mono);
    const track = make("section", "track"), stage = make("div", "stage");
    const deco = (className) => {
      const el = make("div", className);
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const heroSlot = slot("hero.media"), tallSlot = slot("tall.media");
    const heroVeil = deco("veil"), tallVeil = deco("veil");
    heroVeil.style.opacity = String(veil);
    tallVeil.style.opacity = String(veil);
    const claim = make("div", "claim");
    claim.dataset.actBlock = "enter";
    const titleEl = has("title") ? text(motion.headingLevel === "h2" ? "h2" : "h1", "title", "title") : null;
    if (titleEl) claim.append(titleEl);
    const caption = has("caption") ? text("p", "caption", "caption") : null;
    const named = titleEl || caption;
    if (named) {
      named.id = `tltp-${++SEQ}`;
      track.setAttribute("aria-labelledby", named.id);
    }
    const sayA = make("div", "say-a"), sayB = make("div", "say-b"), typebox = make("div", "typebox");
    sayA.dataset.actBlock = "leave";
    sayB.dataset.actBlock = "erase";
    typebox.dataset.actBlock = "type";
    sayB.append(typebox);
    sayA.append(sayB);
    const lineCount = Math.min(LINES, Array.isArray(config.lines) ? config.lines.length : 0);
    const shownLines = Array.from({ length: lineCount }, (_, k) => k).filter((k) => has(`lines.${k}`));
    if (still) {
      root.classList.add("is-still");
      host.dataset.mode = "still";
      const heroBlock = make("div", "s-block s-hero"), tallBlock = make("div", "s-block s-tall");
      tallBlock.dataset.actBlock = "rise";
      heroBlock.append(heroSlot, heroVeil, deco("scrim"), claim);
      if (caption) heroBlock.append(caption);
      const lines = make("div", "lines");
      for (const k of shownLines) lines.append(text("p", "line", `lines.${k}`));
      typebox.append(lines);
      typebox.prepend(deco("hush"));
      tallBlock.append(tallSlot, tallVeil, deco("fade"), sayA);
      stage.append(heroBlock, tallBlock);
      track.append(stage);
      root.append(track);
      const place = () => {
        const W = root.clientWidth || 1, narrow2 = W < NARROW;
        root.classList.toggle("is-narrow", narrow2);
        const set = (name, value) => root.style.setProperty(name, px(value));
        set("--cx", Math.max(16, (narrow2 ? 0.06 : 0.04) * W));
        set("--ct", clamp(0.1 * viewH(), 48, 110));
        set("--cb", clamp(0.08 * viewH(), 36, 80));
        set("--cw", (narrow2 ? 0.9 : 0.42) * W);
        set("--tfs", narrow2 ? Math.min(0.07 * W, 30) : Math.min(0.034 * W, 50));
        set("--lfs", narrow2 ? 15 : Math.min(0.013 * W, 17));
        set("--tw", narrow2 ? W - 2 * Math.max(16, 0.06 * W) : Math.min(0.8 * W, 760));
      };
      place();
      let known2 = root.clientWidth;
      const sizes2 = new ResizeObserver(() => {
        if (root.clientWidth !== known2) {
          known2 = root.clientWidth;
          place();
        }
      });
      sizes2.observe(root);
      scope.observe(sizes2);
      if (!reduced) scope.listen(window, "resize", () => {
        if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
      });
      const absTop = (node) => node.getBoundingClientRect().top + window.scrollY;
      const floor = () => absTop(track) + track.offsetHeight - viewH();
      const topOf = (node) => Math.max(0, Math.min(absTop(node), floor()));
      const spots = { enter: heroBlock, hero: heroBlock, rise: tallBlock, type: tallBlock, typed: tallBlock, erase: tallBlock, erasing: tallBlock, leave: tallBlock };
      const blockFor = (path) => /^(?:lines\.\d+|tall\.media)$/.test(path) ? tallBlock : heroBlock;
      return {
        refresh() {
          known2 = root.clientWidth;
          place();
        },
        reveal(path) {
          window.scrollTo({ top: topOf(blockFor(String(path))), behavior: "instant" });
        },
        locate(id) {
          return spots[id] ? topOf(spots[id]) : null;
        },
        setQuality(quality) {
          if (quality !== "static" && host.reduced === true) host.reduced = null;
        }
      };
    }
    const hero = make("div", "layer hero"), tall = make("div", "layer tall"), say = make("div", "layer say");
    hero.append(heroSlot, heroVeil, deco("scrim"), claim);
    if (caption) hero.append(caption);
    tall.dataset.actBlock = "rise";
    tall.append(tallSlot, tallVeil, deco("fade"));
    if (shownLines.length) typebox.append(make("p", "sr-only", shownLines.map((k) => str(`lines.${k}`)).join(" ")));
    const hush = deco("hush");
    typebox.append(hush);
    const linesBox = make("div", "lines");
    linesBox.setAttribute("aria-hidden", "true");
    const rows = shownLines.map((k) => {
      const p = make("p", "line");
      p.dataset.field = `lines.${k}`;
      const chars = graphemes(str(`lines.${k}`)).map((glyph) => {
        const c = make("span", "c off", glyph);
        p.append(c);
        return c;
      });
      linesBox.append(p);
      return { k, p, chars, on: chars.map(() => false), from: 0, to: 0, boxes: [] };
    });
    typebox.append(linesBox);
    const caret = withCaret && rows.length ? make("i", "caret is-off") : null;
    if (caret) {
      caret.setAttribute("aria-hidden", "true");
      typebox.append(caret);
    }
    say.append(sayA);
    stage.append(hero, tall, say);
    track.append(stage);
    root.append(track);
    track.style.setProperty("--span", String(act.leave.start));
    host.dataset.quality = "full";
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
    let G = null, V = viewH(), narrow = false;
    let s = 0, target = 0, primed = false, visible = false, lite = false;
    let introState = "idle", introMs = 0, heroReady = false;
    let titleRows = [], caretKey = "", caretFlip = false;
    const pieces = titleEl ? piecesOf(str("title")) : [];
    const layoutTitle = () => {
      if (!titleEl) {
        titleRows = [];
        return;
      }
      const probe = make("span", "tprobe"), spans = pieces.map((piece) => make("span", "", piece));
      probe.append(...spans);
      titleEl.replaceChildren(probe);
      const groups = [];
      let top = null;
      const fs = parseFloat(getComputedStyle(claim).fontSize) || 40;
      spans.forEach((span, i) => {
        const box = span.getClientRects()[0];
        const y = box ? box.top : top ?? 0;
        if (top === null || y - top > fs * 0.5) {
          groups.push([]);
          top = y;
        }
        groups.at(-1).push(pieces[i]);
      });
      titleRows = groups.map((group) => {
        const ln = make("span", "ln"), lt = make("span", "lt", group.join(""));
        ln.append(lt);
        return { ln, lt };
      });
      titleEl.replaceChildren(...titleRows.map((row) => row.ln));
    };
    const measure = () => {
      const W = stage.clientWidth || root.clientWidth || 1, H = stage.clientHeight || viewH();
      V = viewH();
      narrow = root.clientWidth < NARROW;
      root.classList.toggle("is-narrow", narrow);
      host.dataset.mode = narrow ? "narrow" : "pinned";
      written.clear();
      const set = (name, value) => root.style.setProperty(name, px(value));
      const cx = Math.max(16, (narrow ? 0.06 : 0.04) * W);
      set("--cx", cx);
      set("--ct", 0.1 * H);
      set("--cb", Math.max(0.08 * H, 40));
      set("--cw", (narrow ? 0.9 : 0.42) * W);
      set("--tfs", narrow ? Math.min(0.07 * W, 30) : Math.min(0.034 * W, 50));
      const lfs = narrow ? 15 : Math.min(0.013 * W, 17);
      set("--lfs", lfs);
      set("--tw", narrow ? W - 2 * cx : Math.min(0.8 * W, 760));
      const TH = Math.max(1.5 * W, 1.6 * H);
      set("--th", TH);
      layoutTitle();
      const base = typebox.getBoundingClientRect();
      for (const row of rows) row.boxes = row.chars.map((c) => {
        const r = c.getBoundingClientRect();
        return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
      });
      G = { W, H, TH, lfs };
      lastT = null;
    };
    let lastT = null;
    const clock = () => introState === "idle" ? -1 : introState === "done" ? INTRO_END : introMs;
    const paintIntro = (t) => {
      if (t === lastT) return;
      lastT = t;
      const done = t >= INTRO_END;
      const z = t < 0 ? 1 : lite || done ? 0 : 1 - outCubic(segment(t, 0, INTRO_END));
      write(heroSlot, "transform", z <= 5e-4 || lite ? "none" : `scale(${(1 + ZOOM * z).toFixed(4)})`);
      const gap = titleRows.length > 1 ? Math.min(ROW_GAP, ROW_SPREAD / (titleRows.length - 1)) : 0;
      titleRows.forEach((row, i) => {
        const from = ROWS_AT + i * gap, e = t < 0 ? 0 : done ? 1 : outCubic(segment(t, from, from + ROW_RISE));
        write(row.lt, "transform", e >= 1 ? "none" : `translate3d(0,${(118 * (1 - e)).toFixed(2)}%,0)`);
      });
      if (caption) write(caption, "opacity", fix(t < 0 ? 0 : done ? 1 : outCubic(segment(t, ...CAPTION_IN))));
    };
    const T = act.type, E = act.erase, tLen = T.end - T.start, eLen = E.end - E.start;
    const panAt = (x) => eLen <= 0 ? segment(x, T.start, T.end) : x < E.start ? PAN_TYPE * segment(x, T.start, T.end) : PAN_TYPE + (1 - PAN_TYPE) * segment(x, E.start, E.end);
    const paintType = (x) => {
      const tp = tLen > 0 ? (x - T.start) / tLen : 0, ep = eLen > 0 ? (x - E.start) / eLen : 0;
      let typedTotal = 0;
      for (const row2 of rows) {
        const n = row2.chars.length;
        const typed = Math.floor(n * segment(tp, ...TYPE_AT[row2.k]));
        const erased = eLen > 0 ? Math.min(typed, Math.floor(n * segment(ep, ...ERASE_AT[row2.k]))) : 0;
        typedTotal += typed - erased;
        if (row2.from === erased && row2.to === typed) continue;
        row2.chars.forEach((c, i2) => {
          const on = i2 >= erased && i2 < typed;
          if (row2.on[i2] !== on) {
            row2.on[i2] = on;
            c.classList.toggle("off", !on);
          }
        });
        row2.from = erased;
        row2.to = typed;
      }
      host.dataset.typed = String(typedTotal);
      if (!caret) return;
      const erasing = eLen > 0 && x >= E.start;
      let row = null, i = 0, before = false;
      if (x < T.start) row = null;
      else if (!erasing) {
        row = rows.find((r) => r.to < r.chars.length) || null;
        if (row) i = row.to;
        else {
          row = rows.at(-1);
          i = row.chars.length;
        }
      } else {
        row = rows.find((r) => r.from < r.chars.length) || null;
        if (row) {
          i = row.from;
          before = true;
        } else {
          row = rows.at(-1);
          i = row.chars.length;
        }
      }
      if (!row || !row.boxes.length) {
        caret.classList.add("is-off");
        caretKey = "";
        host.dataset.caret = "";
        return;
      }
      caret.classList.remove("is-off");
      const fs = G.lfs, cw = 0.55 * fs, b = row.boxes;
      const ref = i < b.length ? b[i] : b[b.length - 1];
      const cx = i < b.length ? before ? ref.x - cw - 0.08 * fs : ref.x : ref.x + ref.w + 0.06 * fs;
      const cy = ref.y + (ref.h - fs) / 2;
      write(caret, "transform", `translate3d(${px(cx)},${px(cy)},0)`);
      const key = `${row.k}:${i}:${before ? "e" : "t"}`;
      if (key !== caretKey) {
        caretKey = key;
        caretFlip = !caretFlip;
        caret.classList.toggle("alt", caretFlip);
        host.dataset.caret = key;
      }
    };
    const actAt = (x) => (acts.find((a) => x <= a.end + 1e-3) || acts.at(-1)).id;
    const render = () => {
      if (!G) return;
      const named2 = actAt(s);
      if (host.dataset.act !== named2) host.dataset.act = named2;
      if (host.dataset.intro !== introState) host.dataset.intro = introState;
      const R = act.rise, r = inOutSine(segment(s, R.start, R.start + RISE_RUN * (R.end - R.start)));
      write(tall, "transform", r >= 1 ? "none" : `translate3d(0,${px((1 - r) * G.H)},0)`);
      write(tall, "visibility", r > 0 ? "" : "hidden");
      write(hero, "transform", r <= 0 ? "none" : `translate3d(0,${px(-LIFT * G.H * r)},0)`);
      write(hero, "visibility", r >= 1 ? "hidden" : "");
      write(heroVeil, "opacity", fix(lerp(veil, Math.min(veil + DIM, DIM_CAP), r)));
      write(hush, "opacity", fix(Math.min(segment(s, T.start, T.start + 0.06 * tLen), eLen > 0 ? 1 - segment(s, E.end - 0.08 * eLen, E.end) : 1)));
      write(tallSlot, "transform", `translate3d(0,${px(-panAt(s) * (G.TH - G.H))},0)`);
      paintType(s);
      paintIntro(clock());
    };
    const read = () => (V - track.getBoundingClientRect().top) / Math.max(1, G?.H || V);
    let stopLoop = null;
    const gapsMs = [];
    const watch = (delta) => {
      if (lite || delta > 120) return;
      gapsMs.push(delta);
      if (gapsMs.length > 45) gapsMs.shift();
      if (gapsMs.length === 45 && gapsMs.reduce((a, b) => a + b, 0) / 45 > 30) {
        gapsMs.length = 0;
        setLite(true);
      }
    };
    const needLoop = () => visible && G && (introState === "running" || Math.abs(target - s) > 4e-4);
    const tick = (_, delta) => {
      if (Math.abs(target - s) > 4e-4) {
        s = glide > 0 ? approach(s, target, delta, glide) : target;
        if (Math.abs(target - s) <= 4e-4) s = target;
        watch(delta);
      } else if (introState === "running") watch(delta);
      if (introState === "running") {
        introMs += delta * (s > act.rise.start + 0.15 ? 2.5 : 1);
        if (introMs >= INTRO_END) {
          introMs = INTRO_END;
          introState = "done";
        }
      }
      render();
      if (!needLoop()) {
        stopLoop?.();
        stopLoop = null;
      }
    };
    const ensureLoop = () => {
      if (!stopLoop && needLoop()) stopLoop = scope.loop(tick);
    };
    const finishIntro = () => {
      introState = "done";
      introMs = INTRO_END;
    };
    const maybeIntro = () => {
      if (introState === "idle" && visible && heroReady && target >= INTRO_AT) {
        if (target > act.rise.end) finishIntro();
        else {
          introState = "running";
          introMs = 0;
        }
      } else if (introState === "running" && (target < 0.02 || target > act.leave.start + 0.5)) finishIntro();
    };
    const snap = () => {
      target = read();
      s = target;
      primed = true;
      maybeIntro();
      render();
      ensureLoop();
    };
    const onScroll = () => {
      if (!G) return;
      target = read();
      if (!visible) {
        if (target > -0.05 && target < act.leave.end + 0.05) {
          visible = true;
          root.classList.remove("is-away");
        } else {
          s = target;
          return;
        }
      }
      maybeIntro();
      if (!primed || glide <= 0 || Math.abs(target - s) > 1.2) {
        s = target;
        primed = true;
        render();
      }
      ensureLoop();
    };
    const setLite = (on) => {
      lite = on;
      root.classList.toggle("is-lite", on);
      host.dataset.quality = on ? "simplified" : "full";
      lastT = null;
      render();
    };
    const heroImg = heroSlot.querySelector("img");
    const ready = () => {
      if (heroReady) return;
      heroReady = true;
      if (scope.alive && G) onScroll();
    };
    if (!heroImg || heroImg.complete || !heroImg.getAttribute("src")) heroReady = true;
    else {
      scope.listen(heroImg, "load", ready);
      scope.listen(heroImg, "error", ready);
      scope.later(ready, IMAGE_WAIT);
    }
    measure();
    render();
    scope.listen(window, "scroll", onScroll, { passive: true });
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting === visible) continue;
        visible = entry.isIntersecting;
        root.classList.toggle("is-away", !visible);
        if (visible) snap();
        else {
          stopLoop?.();
          stopLoop = null;
          if (introState === "running") {
            finishIntro();
            render();
          }
        }
      }
    });
    seen.observe(track);
    scope.observe(seen);
    const relayout = () => {
      const y = window.scrollY;
      measure();
      if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
      for (const row of rows) {
        row.from = -1;
        row.to = -1;
      }
      caretKey = "";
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
    const scrollFor = (at) => track.getBoundingClientRect().top + window.scrollY - V + at * (G?.H || V);
    const within = (name, at) => act[name].start + at * (act[name].end - act[name].start);
    const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
    if (eLen <= 0) PREVIEW.erasing = ["type", ACT_FOCUS.type];
    const goTo = (at) => {
      window.scrollTo({ top: Math.max(0, scrollFor(at)), behavior: "instant" });
      visible = true;
      root.classList.remove("is-away");
      snap();
    };
    const locate = (id) => {
      const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
      if (!act[name] || at === void 0) return null;
      finishIntro();
      render();
      return Math.max(0, scrollFor(within(name, at)));
    };
    const momentFor = (path) => /^(?:lines\.\d+|tall\.media)$/.test(path) ? within(...PREVIEW.typed) : within(...PREVIEW.hero);
    return {
      refresh() {
        known = `${root.clientWidth}x${viewH()}`;
        relayout();
      },
      reveal(path) {
        finishIntro();
        goTo(momentFor(String(path)));
      },
      locate,
      setQuality(quality) {
        if (quality === "static") {
          host.reduced = true;
          return;
        }
        if (host.reduced === true) {
          host.reduced = null;
          return;
        }
        setLite(quality === "simplified");
      }
    };
  }

  // components/typed-lines-tall-photo-pan/src/index.js
  var defaults = {
    "title": "Every room keeps a slower clock — we photograph what it remembers.",
    "caption": "Photography studio, Porto",
    "hero": {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221080%22%20viewBox%3D%220%200%201920%201080%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22768%22%20cy%3D%22388.8%22%20r%3D%22172.8%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20712.8000000000001%20C%20422.4%20561.6%2C%20806.4%20626.4%2C%201152%20691.2%20S%201689.6%20583.2%2C%201920%20648%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20864%20C%20576%20756%2C%201152%20972%2C%201920%20820.8%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20960%201080%20C%20998.4000000000001%20993.6%2C%201113.6%20928.8%2C%201190.4%20885.5999999999999%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2227%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "Image"
      }
    },
    "tall": {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221800%22%20viewBox%3D%220%200%201200%201800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221800%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22983.9999999999999%22%20cy%3D%22288%22%20r%3D%22144%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20216%201800%20C%20240%201260%2C%20480%201080%2C%20744%201080%20C%201008%201080%2C%201248%201260%2C%201272%201800%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22663.36%22%20y%3D%22900%22%20width%3D%22161.28%22%20height%3D%22216%22%20rx%3D%2257.599999999999994%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22756%22%20r%3D%22192%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221800%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50,
        "alt": "Image"
      }
    },
    "lines": [
      "Most days move at one steady tempo.",
      "Then a single moment slips out of step.",
      "We are there to hold it still for you."
    ],
    "style": {
      "ground": "#0f0f0e",
      "ink": "#f1f0ec",
      "veil": "#000000"
    },
    "motion": {
      "type": 2.6,
      "erase": 1.2,
      "veil": 0.3,
      "mono": true,
      "caret": true,
      "glideMs": 80,
      "headingLevel": "h1"
    },
    "font": {
      "display": "",
      "body": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-typed-lines-tall-photo-pan",
    defaults,
    fields: [{ "path": "title", "maxLength": 90 }, { "path": "caption", "maxLength": 40 }, { "path": "lines.0", "maxLength": 70 }, { "path": "lines.1", "maxLength": 70 }, { "path": "lines.2", "maxLength": 70 }],
    links: [],
    slots: [{ "path": "hero.media", "width": 1920, "height": 1080, "fit": "cover", "resize": false }, { "path": "tall.media", "width": 1200, "height": 1800, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.type", "type": "range", "min": 1.6, "max": 4 }, { "path": "motion.erase", "type": "range", "min": 0, "max": 2 }, { "path": "motion.veil", "type": "range", "min": 0, "max": 0.6 }, { "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
