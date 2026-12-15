/*! roving-word-cursor-roster · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var RovingWordCursorRoster = (() => {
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

  // components/roving-word-cursor-roster/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/roving-word-cursor-roster/src/runtime/scope.js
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

  // components/roving-word-cursor-roster/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/roving-word-cursor-roster/src/runtime/media.js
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

  // components/roving-word-cursor-roster/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/roving-word-cursor-roster/src/runtime/form.js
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

  // components/roving-word-cursor-roster/src/runtime/element.js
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

  // components/roving-word-cursor-roster/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease) {
    if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
    let t = clamp((value - inLow) / (inHigh - inLow));
    if (ease) t = ease(t);
    return lerp(outLow, outHigh, t);
  }
  var segment = (progress, start, end, ease) => remap(progress, start, end, 0, 1, ease);
  var inOutQuad = (t) => t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/roving-word-cursor-roster/src/runtime/scroll-progress.js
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
  function passProgress(scope, element, apply, { smooth = 0 } = {}) {
    const read = () => {
      const box = element.getBoundingClientRect();
      return clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
    };
    return follow(scope, element, read, apply, smooth);
  }

  // components/roving-word-cursor-roster/src/effect.js
  var NARROW = 720;
  var SHORT = 520;
  var MAX_NAMES = 60;
  var DEFAULT_NAMES = 30;
  var REST = 0.3;
  var TEXT_FLIP = [0.42, 0.58];
  var LITE_MS = 28;
  var num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  var viewH = () => document.documentElement.clientHeight || window.innerHeight;
  var px = (n) => `${n.toFixed(2)}px`;
  var pad = (n) => String(n).padStart(2, "0");
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var SEP = "[,，、]";
  var PIECE = new RegExp(`[^,，、]+${SEP}*|${SEP}+`, "gu");
  var TAIL = new RegExp(`(?:${SEP}|\\s)+$`, "u");
  function namesOf(value) {
    const text = String(value ?? "").replace(/\s+/g, " ").trim();
    const out = [];
    let pre = "";
    for (const match of text.matchAll(PIECE)) {
      const raw = match[0], shown = raw.trim();
      if (!shown.replace(TAIL, "")) {
        if (out.length) out[out.length - 1].text += shown;
        else pre += shown;
        continue;
      }
      out.push({ text: pre + shown, lead: /^\s/.test(raw) });
      pre = "";
    }
    return out.slice(0, MAX_NAMES);
  }
  function timeline(motion = {}, count = DEFAULT_NAMES) {
    const names = clamp(Math.round(num(count, DEFAULT_NAMES)), 1, MAX_NAMES);
    const lengths = [
      ["enter", 1],
      ["dusk", clamp(num(motion.dusk, 0.4), 0.2, 1.5)],
      ["roll", clamp(num(motion.perName, 0.11), 0.04, 0.3) * names],
      ["dawn", clamp(num(motion.dawn, 0.4), 0.2, 1.5)],
      ["leave", 1]
    ];
    let at = 0;
    return lengths.map(([id, length]) => {
      const act = { id, start: at, end: at + length };
      at += length;
      return act;
    });
  }
  var ACT_FOCUS = { enter: 0.95, dusk: 0.95, roll: 0.5, dawn: 0.95, leave: 0.05 };
  var PREVIEWS = [
    { id: "first-lit", act: "enter", at: 0.95, label: "" },
    { id: "dark", act: "dusk", at: 0.95, label: "" },
    { id: "mid-roll", act: "roll", at: 0.5, label: "" },
    { id: "last-lit", act: "dawn", at: 0.95, label: "" }
  ];
  var SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Microsoft YaHei",sans-serif';
  var MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,"Liberation Mono",monospace';
  var css = `
:host{--fb:${SANS};--fm:${MONO}}

.track{position:relative;block-size:calc(var(--span,5.1)*100vh);block-size:calc(var(--span,5.1)*100svh);
  background:var(--paper,#f3f2ee);color:var(--ink,#111214)}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;isolation:isolate;
  background:var(--paper,#f3f2ee);color:var(--ink,#111214)}
.sky{position:absolute;inset:0;background:var(--night,#0c0d0f);color:var(--light,#f5f4f0);opacity:0;pointer-events:none}
.is-moving .sky{will-change:opacity}
.kicker-box{position:absolute;z-index:2;inset-inline-start:var(--g,43px);inset-block-start:var(--g,43px);max-inline-size:calc(100% - 2 * var(--g,43px))}
.kicker{margin:0;font-family:var(--fm);font-weight:500;font-size:10px;line-height:1.3;letter-spacing:.16em;text-transform:uppercase;overflow-wrap:anywhere}
.roster-outer{position:absolute;z-index:1;inset-inline-start:var(--rx,43px);inset-block-start:var(--ry,126px);inline-size:var(--rw,1354px)}
.roster{margin:0;min-block-size:1.12em;font-family:var(--fb);font-weight:300;font-size:var(--fs,48px);line-height:1.12;letter-spacing:-.012em;
  text-align:start;overflow-wrap:anywhere;font-kerning:normal;font-synthesis:none}
.nm{opacity:${REST}}
.nm.keep{white-space:nowrap}
.is-moving .roster.is-sliding{will-change:transform}
.corner-set{position:absolute;z-index:2;inset-inline-end:var(--g,43px);inset-block-end:var(--g,43px);display:flex;align-items:flex-end;gap:var(--cg,18px)}
.meta{display:flex;flex-direction:column;align-items:flex-end;gap:6px;text-align:end;max-inline-size:var(--mw,280px);min-inline-size:0}
.count{margin:0;font-family:var(--fm);font-weight:500;font-size:11px;line-height:1.3;letter-spacing:.08em;font-variant-numeric:tabular-nums;white-space:nowrap}
.caption{margin:0;font-family:var(--fb);font-weight:400;font-size:10px;line-height:1.4;letter-spacing:.02em;overflow-wrap:anywhere}
.corner{position:relative;flex:none;inline-size:var(--iw,173px);aspect-ratio:3/4}
.rim{position:absolute;inset:0;border:1px solid currentColor;opacity:.28;pointer-events:none}
.pic{position:absolute;inset:0}
.is-moving .pic>img,.is-moving .pic>video{clip-path:inset(100% 0 0 0)}

.is-still .track{block-size:auto}
.is-still .stage{position:relative;block-size:auto;overflow:visible;isolation:auto;
  padding:clamp(56px,8vw,120px) var(--rx,43px) clamp(56px,8vw,120px)}
.is-still .kicker-box{position:relative;inset:auto;max-inline-size:none;margin-block-end:clamp(24px,3.5vw,52px)}
.is-still .roster-outer{position:relative;inset:auto;inline-size:auto}
.is-still .nm{opacity:1}
.is-still .corner-set{position:relative;inset:auto;justify-content:flex-end;margin-block-start:clamp(40px,6vw,96px)}
`;
  var rgbOf = (value) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join("") : m[1];
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  };
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, mark, slot } = context;
    const pic = slot("corner.media", { className: "pic" });
    const glide = clamp(num(motion.glideMs, 80), 0, 200);
    const reach = clamp(num(motion.span, 1.4), 0.6, 4);
    const dim = clamp(num(motion.dim, 0.16), 0.06, 0.4);
    const str = (path) => String(readAt(config, path) ?? "").trim();
    const list = namesOf(config.roster), n = list.length;
    const acts = timeline(motion, n), act = Object.fromEntries(acts.map((a) => [a.id, a]));
    const still = reduced || viewH() < SHORT;
    const inAct = (id, at) => act[id].start + at * (act[id].end - act[id].start);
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
      delete host.dataset.names;
    });
    host.dataset.names = String(n);
    const joined = list.map((item, i) => (i && item.lead ? " " : "") + item.text).join("");
    const sr = make("p", "sr-only", joined);
    const frame = mark(make("p", "roster"), "roster");
    frame.setAttribute("aria-hidden", "true");
    frame.dataset.actBlock = "enter";
    const names = list.map((item, i) => {
      if (i && item.lead) frame.append(" ");
      const el = make("span", "nm", item.text);
      frame.append(el);
      return { el, top: 0 };
    });
    const wrap = make("div", "roster-wrap");
    wrap.dataset.actBlock = "dusk";
    wrap.append(frame);
    const outer = make("div", "roster-outer");
    outer.append(wrap);
    let kickerBox = null;
    if (str("kicker")) {
      kickerBox = make("div", "kicker-box");
      kickerBox.dataset.actBlock = "dawn";
      kickerBox.append(text("p", "kicker", "kicker"));
    } else outer.dataset.actBlock = "dawn";
    const media = pic.querySelector("img,video");
    const corner = make("div", "corner");
    corner.dataset.actBlock = "leave";
    corner.append(make("span", "rim"), pic);
    const count = make("p", "count");
    count.dataset.actBlock = "roll";
    count.setAttribute("aria-hidden", "true");
    const caption = str("cornerCaption") ? text("p", "caption", "cornerCaption") : null;
    const meta = make("div", "meta");
    meta.append(count);
    if (caption) meta.append(caption);
    const cornerSet = make("div", "corner-set");
    cornerSet.append(meta, corner);
    const track = make("section", "track"), stage = make("div", "stage"), sky = make("div", "sky");
    stage.append(sky);
    if (kickerBox) stage.append(kickerBox);
    stage.append(outer, cornerSet);
    track.append(sr, stage);
    root.append(track);
    let W = 0, H = 0, V = 0, narrow = false, fs = 48, lineH = 54, g = 43, ry = 126, iw = 173;
    const sizeUp = () => {
      W = stage.clientWidth || root.clientWidth || 1;
      narrow = root.clientWidth < NARROW;
      root.classList.toggle("is-narrow", narrow);
      g = Math.max(16, 0.03 * W);
      fs = narrow ? Math.max(20, 0.062 * W) : Math.min(0.034 * W, 52);
      lineH = fs * 1.12;
      const rw = (narrow ? 0.9 : 0.94) * W;
      iw = (narrow ? 0.26 : 0.12) * W;
      const cg = Math.max(12, 0.012 * W);
      stage.style.setProperty("--g", px(g));
      stage.style.setProperty("--fs", px(fs));
      stage.style.setProperty("--rw", px(rw));
      stage.style.setProperty("--rx", px((W - rw) / 2));
      stage.style.setProperty("--iw", px(iw));
      stage.style.setProperty("--cg", px(cg));
      stage.style.setProperty("--mw", px(Math.max(80, narrow ? W - 2 * g - iw - cg : 0.24 * W)));
      for (const name of names) name.el.classList.add("keep");
      for (const name of names) if (name.el.getBoundingClientRect().width > rw + 0.5) name.el.classList.remove("keep");
    };
    if (still) {
      root.classList.add("is-still");
      host.dataset.mode = "still";
      count.textContent = pad(n);
      const place = () => sizeUp();
      place();
      const sizes2 = new ResizeObserver(() => place());
      sizes2.observe(root);
      scope.observe(sizes2);
      if (!reduced) scope.listen(window, "resize", () => {
        if (viewH() >= SHORT) scope.later(() => host.restart?.(), 0);
      });
      if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
        if (scope.alive) place();
      });
      const blockOf = (id) => root.querySelector(`[data-act-block="${id}"]`);
      const actOf = Object.fromEntries(PREVIEWS.map((p) => [p.id, p.act]));
      const blockTop = (node) => Math.max(0, node.getBoundingClientRect().top + window.scrollY - viewH() * 0.1);
      return {
        refresh: place,
        reveal(path) {
          const node = path === "corner.media" ? corner : path === "cornerCaption" ? caption || corner : path === "kicker" ? kickerBox || frame : frame;
          window.scrollTo({ top: Math.max(0, node.getBoundingClientRect().top + window.scrollY - Math.max(0, (viewH() - node.offsetHeight) / 2)), behavior: "instant" });
        },
        locate(id) {
          const node = blockOf(actOf[id] || id);
          return node ? blockTop(node) : null;
        },
        setQuality(quality) {
          if (quality !== "static" && host.reduced === true) host.reduced = null;
        }
      };
    }
    root.classList.add("is-moving");
    track.style.setProperty("--span", String(act.leave.start));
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
    const alpha = (v) => v >= 0.999 ? "1" : v <= 1e-3 ? "0" : v.toFixed(3);
    const inkRgb = rgbOf(config.style?.ink), lightRgb = rgbOf(config.style?.light);
    const textColor = (t) => {
      if (t <= 1e-3) return "";
      if (t >= 0.999) return "var(--light,#f5f4f0)";
      if (!inkRgb || !lightRgb) return t < 0.5 ? "" : "var(--light,#f5f4f0)";
      return `rgb(${inkRgb.map((v, i) => Math.round(lerp(v, lightRgb[i], t))).join(",")})`;
    };
    let lite = false, overflow = false, winTop = 0, winBottom = 0, anchor = 0, maxShift = 0, shift = 0;
    const measure = () => {
      H = stage.clientHeight || viewH();
      V = viewH();
      sizeUp();
      host.dataset.mode = narrow ? "narrow" : "pinned";
      ry = 0.14 * H;
      stage.style.setProperty("--ry", px(ry));
      write(frame, "transform", "none");
      const base = frame.getBoundingClientRect().top;
      for (const name of names) name.top = (name.el.getClientRects()[0]?.top ?? base) - base;
      const cornerTop = H - g - iw * 4 / 3;
      winTop = ry;
      winBottom = cornerTop - 1.25 * lineH;
      overflow = n > 0 && ry + frame.offsetHeight > winBottom + 1;
      anchor = (winTop + winBottom) / 2 - lineH / 2;
      maxShift = overflow ? Math.max(0, ry + names[n - 1].top - anchor) : 0;
      frame.classList.toggle("is-sliding", overflow);
      written.clear();
    };
    const actAt = (x) => (acts.find((a) => x < a.end - 4e-3) || acts[acts.length - 1]).id;
    let shownAct = "", shownIndex = -1;
    const render = (s2) => {
      const id = actAt(s2);
      if (id !== shownAct) {
        shownAct = id;
        host.dataset.act = id;
      }
      const eD = inOutQuad(segment(s2, act.dusk.start, act.dusk.end));
      const eW = inOutQuad(segment(s2, act.dawn.start, act.dawn.end));
      const k = eD * (1 - eW);
      write(sky, "opacity", alpha(k));
      write(stage, "color", textColor(inOutQuad(segment(k, TEXT_FLIP[0], TEXT_FLIP[1]))));
      const floor = lerp(lerp(REST, dim, eD), REST, eW);
      const pr = segment(s2, act.roll.start, act.roll.end);
      const p = Math.max(0, n - 1) * pr, at = lite ? Math.round(p) : p;
      if (overflow) {
        const i0 = Math.floor(p), i1 = Math.min(n - 1, i0 + 1);
        const top = lerp(names[i0].top, names[i1].top, p - i0);
        shift = clamp(ry + top - anchor, 0, maxShift);
        write(frame, "transform", shift > 0.01 ? `translate3d(0,${px(-shift)},0)` : "none");
      } else shift = 0;
      for (let i = 0; i < n; i++) {
        const d = Math.abs(i - at);
        let o = lite ? d < 0.5 ? 1 : floor : Math.max(floor, 1 - d / reach);
        if (overflow) {
          const y = ry + names[i].top - shift;
          o *= Math.min(clamp(1 - (winTop - y) / lineH), clamp(1 - (y + lineH - winBottom) / lineH));
        }
        write(names[i].el, "opacity", alpha(o));
      }
      const index = n ? Math.min(n, Math.round(p) + 1) : 0;
      if (index !== shownIndex) {
        shownIndex = index;
        count.textContent = `${pad(index)} / ${pad(n)}`;
      }
      if (media) {
        if (lite) {
          write(media, "clipPath", "none");
          write(media, "opacity", alpha(pr));
        } else {
          write(media, "clipPath", pr >= 1 ? "none" : `inset(${(100 * (1 - pr)).toFixed(2)}% 0 0 0)`);
          write(media, "opacity", "1");
        }
      }
    };
    const read = () => clamp((V - track.getBoundingClientRect().top) / Math.max(1, H), 0, act.leave.end + 0.1);
    let s = 0, target = 0, chasing = null, primed = false, visible = true;
    const snap = () => {
      chasing?.();
      chasing = null;
      target = read();
      s = target;
      primed = true;
      render(s);
    };
    const onScroll = () => {
      target = read();
      if (!visible) {
        chasing?.();
        chasing = null;
        s = target;
        return;
      }
      if (!primed || glide <= 0 || Math.abs(target - s) > 1.2) {
        chasing?.();
        chasing = null;
        primed = true;
        s = target;
        render(s);
        sample();
        return;
      }
      if (chasing) return;
      chasing = scope.loop((_, delta) => {
        s = approach(s, target, delta, glide);
        if (Math.abs(s - target) < 5e-4) {
          s = target;
          chasing?.();
          chasing = null;
        }
        render(s);
      });
      sample();
    };
    let sampled = false;
    const setLite = (on) => {
      lite = on;
      root.classList.toggle("is-lite", on);
      written.clear();
      if (primed) render(s);
    };
    const sample = () => {
      if (sampled || s < act.dusk.start || s > act.leave.start) return;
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
          if (frames && sum / frames > LITE_MS) setLite(true);
        }
      });
    };
    measure();
    passProgress(scope, track, onScroll, { smooth: 0 });
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const was = visible;
        visible = entry.isIntersecting;
        if (visible && !was) snap();
      }
    }, { rootMargin: "25% 0px" });
    seen.observe(track);
    scope.observe(seen);
    const relayout = () => {
      measure();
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
    snap();
    const scrollFor = (at) => track.getBoundingClientRect().top + window.scrollY - V + at * H;
    const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
    const locate = (id) => {
      const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
      if (!act[name] || at === void 0) return null;
      return Math.max(0, scrollFor(inAct(name, at)));
    };
    const goTo = (at) => {
      window.scrollTo({ top: Math.max(0, scrollFor(at)), behavior: "instant" });
      snap();
    };
    return {
      refresh() {
        known = `${root.clientWidth}x${viewH()}`;
        relayout();
      },
      reveal(path) {
        if (path === "corner.media" || path === "cornerCaption") goTo(inAct("roll", 0.95));
        else if (path === "kicker") goTo(inAct("enter", ACT_FOCUS.enter));
        else goTo(inAct("roll", 0.5));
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

  // components/roving-word-cursor-roster/src/index.js
  var defaults = {
    "kicker": "Where our work lives",
    "roster": "Lisbon, Oslo, Kyoto, Melbourne, Toronto, Nairobi, Bogotá, Reykjavík, Seoul, Marrakesh, Vancouver, Edinburgh, Hanoi, Cape Town, Montréal, Helsinki, Lima, Tbilisi, Auckland, Valparaíso, Ljubljana, Accra, Busan, Galway, Hobart, Tallinn, Oaxaca, Bergen, Kraków, Zanzibar",
    "cornerCaption": "Studio visit, Oslo",
    "corner": {
      "media": {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22900%22%20height%3D%221200%22%20viewBox%3D%220%200%20900%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22738%22%20cy%3D%22192%22%20r%3D%22108%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20162%201200%20C%20180%20840%2C%20360%20720%2C%20558%20720%20C%20756%20720%2C%20936%20840%2C%20954%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22497.52%22%20y%3D%22600%22%20width%3D%22120.96%22%20height%3D%22144%22%20rx%3D%2243.199999999999996%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22558%22%20cy%3D%22504%22%20r%3D%22144%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%22900%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    },
    "style": {
      "paper": "#f3f2ee",
      "ink": "#111214",
      "night": "#0c0d0f",
      "light": "#f5f4f0"
    },
    "motion": {
      "dusk": 0.4,
      "perName": 0.11,
      "dawn": 0.4,
      "span": 1.4,
      "dim": 0.16,
      "glideMs": 80
    },
    "font": {
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-roving-word-cursor-roster",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 24 }, { "path": "roster", "maxLength": 600, "required": true }, { "path": "cornerCaption", "maxLength": 40 }],
    links: [],
    slots: [{ "path": "corner.media", "width": 900, "height": 1200, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.dusk", "type": "range", "min": 0.2, "max": 1.5 }, { "path": "motion.perName", "type": "range", "min": 0.04, "max": 0.3 }, { "path": "motion.dawn", "type": "range", "min": 0.2, "max": 1.5 }, { "path": "motion.span", "type": "range", "min": 0.6, "max": 4 }, { "path": "motion.dim", "type": "range", "min": 0.06, "max": 0.4 }, { "path": "motion.glideMs", "type": "range", "min": 0, "max": 200 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
