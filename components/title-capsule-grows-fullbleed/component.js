/*! title-capsule-grows-fullbleed · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TitleCapsuleGrowsFullbleed = (() => {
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

  // components/title-capsule-grows-fullbleed/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/title-capsule-grows-fullbleed/src/runtime/scope.js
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

  // components/title-capsule-grows-fullbleed/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/title-capsule-grows-fullbleed/src/runtime/media.js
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

  // components/title-capsule-grows-fullbleed/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/title-capsule-grows-fullbleed/src/runtime/form.js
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

  // components/title-capsule-grows-fullbleed/src/runtime/element.js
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
      const build2 = () => {
        const element = document.createElement(tag);
        element.formApi = demoForm(onSubmit);
        element.reduced = forced;
        element.config = content;
        return element;
      };
      let current = build2();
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
          const element = build2();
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

  // components/title-capsule-grows-fullbleed/src/runtime/ease.js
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
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/title-capsule-grows-fullbleed/src/runtime/scroll-progress.js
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
  function pinProgress(scope, track, apply, { smooth = 0, stage = null } = {}) {
    const read = () => {
      const box = track.getBoundingClientRect();
      const travel = box.height - (stage ? stage.offsetHeight : window.innerHeight);
      if (travel <= 0) return box.top <= 0 ? 1 : 0;
      return clamp(-box.top / travel);
    };
    return follow(scope, track, read, apply, smooth);
  }
  function passProgress(scope, element, apply, { smooth = 0 } = {}) {
    const read = () => {
      const box = element.getBoundingClientRect();
      return clamp((window.innerHeight - box.top) / (window.innerHeight + box.height));
    };
    return follow(scope, element, read, apply, smooth);
  }

  // components/title-capsule-grows-fullbleed/src/runtime/words.js
  var OPENERS = new Set(Array.from("([{<«‹“‘「『《〈（［｛【〔〖"));
  var SPACE = /^\s+$/u;
  var HAN_KANA_HANGUL = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af\uf900-\ufaff]/u;
  var LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;
  function roughPieces(sentence) {
    const pieces = [];
    let run = "";
    const flush = () => {
      if (run) {
        pieces.push({ segment: run, isWordLike: true });
        run = "";
      }
    };
    for (const sign of Array.from(sentence)) {
      if (SPACE.test(sign)) {
        flush();
        pieces.push({ segment: sign, isWordLike: false });
      } else if (HAN_KANA_HANGUL.test(sign)) {
        flush();
        pieces.push({ segment: sign, isWordLike: true });
      } else if (LETTER_OR_DIGIT.test(sign)) run += sign;
      else {
        flush();
        pieces.push({ segment: sign, isWordLike: false });
      }
    }
    flush();
    return pieces;
  }
  function toWords(sentence, locale) {
    const text = String(sentence ?? "");
    const pieces = typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(locale, { granularity: "word" }).segment(text)) : roughPieces(text);
    const words = [];
    let lead = "";
    for (const piece of pieces) {
      const last = words[words.length - 1];
      if (SPACE.test(piece.segment)) {
        if (last && !lead) last.gap = true;
      } else if (piece.isWordLike) {
        words.push({ text: lead + piece.segment, gap: false });
        lead = "";
      } else if (OPENERS.has(piece.segment) || !last || last.gap || lead) {
        lead += piece.segment;
      } else {
        last.text += piece.segment;
      }
    }
    if (lead) {
      const last = words[words.length - 1];
      if (last && !last.gap) last.text += lead;
      else words.push({ text: lead, gap: false });
    }
    return words;
  }
  var joinWords = (words) => words.map((word) => word.text + (word.gap ? " " : "")).join("").trim();

  // components/title-capsule-grows-fullbleed/src/effect.js
  var PATH = "media.0";
  var LOW = 480;
  var GROW = [0.08, 0.62];
  var TITLE = [0.08, 0.4];
  var VEIL = [0.55, 0.72];
  var COPY = [0.62, 0.9];
  var LINE = 0.14;
  var STEP = 0.05;
  var SHOWN = 0.63;
  var ROOM = 1.02;
  var LIFT = 0.06;
  var SWELL = 1.06;
  var css = `
.root{container-type:inline-size}
.track{position:relative;block-size:calc((1 + var(--length,2.4))*100vh);block-size:calc((1 + var(--length,2.4))*100svh)}
.stage{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),58px);--air:clamp(20px,5vh,48px);--round:clamp(12px,calc(1.4*var(--u)),22px);
  position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;overflow:clip;background:var(--ground,#efeee9);color:var(--ink,#141414)}
@supports (width:1cqw){.stage{--u:1cqw}}
.lead{position:absolute;inset:var(--air) var(--gutter) auto;z-index:0;margin:0;text-align:center;font-size:clamp(16px,calc(2.2*var(--u)),34px);font-weight:700;line-height:1.15;letter-spacing:.01em;overflow-wrap:anywhere}
.title{position:absolute;inset:0;z-index:1;display:grid;place-items:center;padding:0 var(--gutter);pointer-events:none}
.heading{margin:0;max-inline-size:100%;text-align:center;font-size:calc(clamp(40px,calc(8.4*var(--u)),132px)*var(--shrink,1));font-weight:800;line-height:.95;letter-spacing:-.015em;overflow-wrap:anywhere;pointer-events:auto}
.row{display:block}
.seat{display:inline-block;inline-size:calc(.74em*2.2);block-size:.74em;margin-inline:.18em;vertical-align:baseline;border-radius:999px}
.pill{position:absolute;left:var(--pl,0px);top:var(--pt,0px);z-index:2;inline-size:var(--pw,100%);block-size:var(--ph,100%);border-radius:9999px;overflow:hidden;overflow:clip;
  transform-origin:50% 50%;will-change:transform}
.pill>.slot.pic{position:absolute;left:var(--sl,0px);top:var(--st,0px);inline-size:var(--sw,100%);block-size:var(--sh,100%);transform-origin:var(--so,50% 50%);will-change:transform}
.pill .slot.is-picked{outline:none}
.veil{position:absolute;inset:0;background:var(--veil,#000);opacity:0;pointer-events:none}
.copy{position:absolute;inset:0;z-index:3;display:grid;place-items:center;padding:var(--air) var(--gutter);pointer-events:none}
.say{margin:0;max-inline-size:30em;text-align:center;font-size:clamp(17px,calc(1.7*var(--u)),26px);font-weight:600;line-height:1.35;color:var(--copy-ink,#fff);overflow-wrap:anywhere}
.flow{display:block}
.cl{display:block;overflow:hidden;overflow:clip;padding-block-end:.16em;margin-block-end:-.16em;opacity:0}
.cl>span{display:block;transform:translateY(110%)}
.cl.is-long{white-space:normal}
.w{display:inline-block;max-inline-size:100%}
.stage:has(.slot.is-picked)::after{content:"";position:absolute;inset:0;z-index:5;box-shadow:inset 0 0 0 3px #1f6feb;pointer-events:none}

.track.is-plain{block-size:auto}
.is-plain .stage{position:relative;block-size:auto;display:flex;flex-direction:column;align-items:center;gap:clamp(20px,4vh,40px);padding:clamp(56px,11vh,112px) var(--gutter);overflow:visible}
.is-plain :is(.lead,.title,.copy){position:relative;inset:auto;padding:0}
.is-plain .title{display:block;inline-size:100%}
.is-plain .heading{font-size:clamp(36px,calc(7*var(--u)),104px)}
.is-plain .seat{display:none}
.is-plain .pill{position:relative;left:auto;top:auto;inline-size:min(100%,1120px);block-size:auto;aspect-ratio:16/9;border-radius:var(--round);transform:none;will-change:auto}
.is-plain .pill>.slot.pic{left:0;top:0;inline-size:100%;block-size:100%;transform-origin:50% 50%;will-change:auto}
.is-plain .veil{display:none}
.is-plain .copy{display:block;inline-size:100%}
.is-plain .say{margin-inline:auto;color:var(--ink,#141414);pointer-events:auto}
.is-plain .cl{opacity:1}
.is-plain .cl>span{transform:none}
.is-still .pill>.slot.pic{transform:none}
`;
  function build({ config, motion, make, text, mark, slot }) {
    const stage = make("div", "stage");
    const lead = config.lead ? text("p", "lead", "lead") : null;
    const title = make("div", "title"), heading = make("h2", "heading"), seat = make("i", "seat");
    seat.setAttribute("aria-hidden", "true");
    const rows = [];
    if (config.title1) rows.push(make("span", "row"));
    if (config.title2) rows.push(make("span", "row"));
    if (!rows.length) rows.push(make("span", "row"));
    let at = 0;
    if (config.title1) rows[at++].append(text("span", "t1", "title1"));
    if (config.title2) rows[at].append(text("span", "t2", "title2"));
    if (motion.spot === "start2" && config.title2) rows[rows.length - 1].prepend(seat);
    else rows[0].append(seat);
    heading.append(...rows);
    title.append(heading);
    const pill = make("div", "pill"), picture = slot(PATH, { className: "pic" }), veil = make("i", "veil");
    veil.setAttribute("aria-hidden", "true");
    pill.append(picture, veil);
    let copy2 = null, say = null, flow = null;
    const words = [];
    if (config.copy) {
      copy2 = make("div", "copy");
      say = make("p", "say");
      const pieces = toWords(config.copy);
      flow = mark(make("span", "flow"), "copy");
      flow.setAttribute("aria-hidden", "true");
      for (const piece of pieces) words.push({ node: make("span", "w", piece.text), gap: piece.gap });
      say.append(make("span", "sr-only", joinWords(pieces)), flow);
      copy2.append(say);
    }
    stage.append(...[lead, title].filter(Boolean), pill, ...copy2 ? [copy2] : []);
    return { stage, lead, title, heading, seat, pill, picture, veil, copy: copy2, say, flow, words };
  }
  function arrange(parts, make) {
    const { flow, words } = parts;
    if (!flow) return [];
    flow.replaceChildren();
    for (const word of words) {
      flow.append(word.node);
      if (word.gap) flow.append(" ");
    }
    const groups = [];
    let top = null;
    for (const word of words) {
      const here = word.node.offsetTop;
      if (top === null || Math.abs(here - top) > word.node.offsetHeight / 2) {
        groups.push([]);
        top = here;
      }
      groups[groups.length - 1].push(word);
    }
    const span = flow.clientWidth || 1;
    flow.replaceChildren();
    return groups.map((group) => {
      const box = make("span", "cl"), inner = make("span");
      group.forEach((word, index) => {
        inner.append(word.node);
        if (word.gap && index < group.length - 1) inner.append(" ");
      });
      box.append(inner);
      flow.append(box);
      box.classList.toggle("is-long", inner.scrollWidth > span + 1);
      return { box, inner, shown: "" };
    });
  }
  function setup(context) {
    const { host, root, scope, reduced, motion, make } = context;
    const track = make("section", "track");
    const parts = build(context);
    const { stage, title, heading, seat, pill, picture, veil } = parts;
    track.append(stage);
    track.style.setProperty("--length", String(motion.length));
    root.append(track);
    scope.add(() => {
      delete host.dataset.mode;
    });
    if (reduced) {
      track.classList.add("is-plain", "is-still");
      host.dataset.mode = "still";
      const lay = () => arrange(parts, make);
      lay();
      const sizes2 = new ResizeObserver(() => scope.frame(lay));
      sizes2.observe(root);
      scope.observe(sizes2);
      return { refresh: lay };
    }
    let plain = false, pinned = 0, lines = [];
    const size = { w: 1, h: 1, S: 1, pw: 1, ph: 1, dx: 0, dy: 0, iw: 1, ih: 1, f: 1, fx: 0, fy: 0 };
    const media = picture.querySelector("img,video"), entry = context.config.media?.[0], whole = entry?.fitMode === "contain";
    const focus = (axis) => {
      const point = entry?.focalPoint, raw = entry?.[axis === "x" ? "focalX" : "focalY"];
      if (point && Number.isFinite(point[axis])) return clamp(point[axis]);
      return Number.isFinite(raw) ? clamp(raw / 100) : 0.5;
    };
    const shown = { pill: "", pic: "", title: "", titleAlpha: "", veil: "" };
    const write = (node, key, prop, value) => {
      if (shown[key] !== value) {
        node.style[prop] = value;
        shown[key] = value;
      }
    };
    const measure = () => {
      for (const key of Object.keys(shown)) shown[key] = "";
      for (const node of [pill, picture, title, veil]) {
        node.style.transform = "";
        node.style.opacity = "";
      }
      track.classList.remove("is-plain");
      stage.style.removeProperty("--shrink");
      size.w = stage.clientWidth;
      size.h = stage.clientHeight;
      let shrink = 1;
      for (let round = 0; round < 10 && heading.offsetHeight > size.h * 0.55 && shrink > 0.5; round++) {
        shrink = Math.max(0.5, shrink * Math.min(0.94, Math.sqrt(size.h * 0.55 / heading.offsetHeight)));
        stage.style.setProperty("--shrink", shrink.toFixed(3));
      }
      lines = arrange(parts, make);
      const copyTall = parts.say ? parts.say.offsetHeight : 0;
      plain = window.innerHeight < LOW || heading.offsetHeight > size.h * 0.6 || copyTall > size.h * 0.82;
      track.classList.toggle("is-plain", plain);
      host.dataset.mode = plain ? "plain" : "pinned";
      if (plain) {
        lines = arrange(parts, make);
        return;
      }
      const box = stage.getBoundingClientRect(), spot = seat.getBoundingClientRect();
      const w0 = Math.max(4, spot.width), h0 = Math.max(2, spot.height);
      size.S = Math.max(size.h / h0, size.w / Math.max(1, w0 - h0)) * ROOM;
      const pw = size.pw = w0 * size.S, ph = size.ph = h0 * size.S;
      const set = (name, value) => pill.style.setProperty(name, `${value.toFixed(2)}px`);
      set("--pw", pw);
      set("--ph", ph);
      set("--pl", (size.w - pw) / 2);
      set("--pt", (size.h - ph) / 2);
      size.dx = spot.left - box.left + w0 / 2 - size.w / 2;
      size.dy = spot.top - box.top + h0 / 2 - size.h / 2;
      const known2 = media?.naturalWidth && media.naturalHeight ? media.naturalWidth / media.naturalHeight : media?.videoWidth && media.videoHeight ? media.videoWidth / media.videoHeight : 16 / 9;
      const fit = whole ? Math.min(pw / known2, ph) : Math.max(pw / known2, ph);
      size.iw = fit * known2;
      size.ih = fit;
      size.f = whole ? Math.min(size.w / size.iw, size.h / size.ih) : Math.max(size.w / size.iw, size.h / size.ih);
      size.fx = whole ? 0 : (0.5 - focus("x")) * (size.f * size.iw - size.w) / size.f;
      size.fy = whole ? 0 : (0.5 - focus("y")) * (size.f * size.ih - size.h) / size.f;
      const left = (pw - size.iw) / 2 + size.fx, top = (ph - size.ih) / 2 + size.fy;
      const put = (name, value) => picture.style.setProperty(name, `${value.toFixed(2)}px`);
      put("--sw", size.iw);
      put("--sh", size.ih);
      put("--sl", left);
      put("--st", top);
      picture.style.setProperty("--so", `${(pw / 2 - left).toFixed(2)}px ${(ph / 2 - top).toFixed(2)}px`);
    };
    const render = () => {
      if (plain) {
        const view = window.innerHeight, frame = pill.getBoundingClientRect(), passed = clamp((view - frame.top) / ((view + frame.height) / 2));
        write(picture, "pic", "transform", `scale(${(SWELL - (SWELL - 1) * passed).toFixed(4)})`);
        return;
      }
      const p = pinned, S = size.S;
      const grow = inOutCubic(segment(p, GROW[0], GROW[1]));
      const s = Math.pow(S, grow - 1), weight = S > 1 ? (s - 1 / S) / (1 - 1 / S) : 1;
      const ox = size.dx * (1 - weight), oy = size.dy * (1 - weight);
      write(pill, "pill", "transform", `translate(${ox.toFixed(2)}px,${oy.toFixed(2)}px) scale(${s.toFixed(5)})`);
      const need = Math.max(
        Math.min(s * size.pw * 1.02, size.w + 2 * Math.abs(ox)) / Math.max(1, size.iw - 2 * Math.abs(size.fx)),
        Math.min(s * size.ph * 1.02, size.h + 2 * Math.abs(oy)) / Math.max(1, size.ih - 2 * Math.abs(size.fy))
      );
      const m = whole ? size.f * Math.sqrt(s) : Math.max(need, size.f * Math.sqrt(s));
      write(picture, "pic", "transform", `scale(${(m / s).toFixed(5)})`);
      const away = outCubic(segment(p, TITLE[0], TITLE[1]));
      write(title, "title", "transform", `translate(0,${(-LIFT * size.h * away).toFixed(2)}px)`);
      write(title, "titleAlpha", "opacity", (1 - away).toFixed(3));
      write(veil, "veil", "opacity", (motion.veil * segment(p, VEIL[0], VEIL[1])).toFixed(3));
      const step = lines.length > 1 ? Math.min(STEP, (COPY[1] - COPY[0] - LINE) / (lines.length - 1)) : 0;
      lines.forEach((line, index) => {
        const begin = COPY[0] + index * step, q = outCubic(segment(p, begin, begin + LINE));
        const value = q.toFixed(3);
        if (line.shown === value) return;
        line.shown = value;
        line.box.style.opacity = value;
        line.inner.style.transform = `translateY(${((1 - q) * 110).toFixed(1)}%)`;
      });
    };
    measure();
    const pin = pinProgress(scope, track, (value) => {
      pinned = value;
      if (!plain) render();
    }, { stage });
    const pass = passProgress(scope, track, () => {
      if (plain) render();
    });
    const relayout = () => {
      measure();
      pin.refresh();
      pass.refresh();
      render();
    };
    render();
    const sizeOf = () => `${root.clientWidth}x${window.innerHeight}`;
    let known = sizeOf();
    const check = () => {
      if (sizeOf() === known) return;
      known = sizeOf();
      relayout();
    };
    const sizes = new ResizeObserver(() => scope.frame(check));
    sizes.observe(root);
    scope.observe(sizes);
    scope.listen(window, "resize", check);
    const sized = () => {
      if (scope.alive) relayout();
    };
    if (media?.localName === "video") scope.listen(media, "loadedmetadata", sized);
    else if (media && (!media.complete || !media.naturalWidth)) scope.listen(media, "load", sized);
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    return {
      refresh() {
        known = sizeOf();
        relayout();
      },
      reveal() {
        if (plain) {
          pill.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
          pass.refresh();
          render();
          return;
        }
        window.scrollTo({ top: track.getBoundingClientRect().top + window.scrollY + (track.offsetHeight - stage.offsetHeight) * SHOWN, behavior: "instant" });
        pin.refresh();
      }
    };
  }

  // components/title-capsule-grows-fullbleed/src/index.js
  var defaults = {
    "lead": "The Hill House",
    "title1": "A house",
    "title2": "for slow weekends",
    "copy": "Four bedrooms, a wood stove and a long table under the oak. Book the whole house for two nights or more and bring the people you like most.",
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221080%22%20viewBox%3D%220%200%201920%201080%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22768%22%20cy%3D%22388.8%22%20r%3D%22172.8%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20712.8000000000001%20C%20422.4%20561.6%2C%20806.4%20626.4%2C%201152%20691.2%20S%201689.6%20583.2%2C%201920%20648%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20864%20C%20576%20756%2C%201152%20972%2C%201920%20820.8%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20960%201080%20C%20998.4000000000001%20993.6%2C%201113.6%20928.8%2C%201190.4%20885.5999999999999%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2227%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#efeee9",
      "ink": "#141414",
      "copyInk": "#ffffff",
      "veil": "#000000"
    },
    "motion": {
      "length": 2.4,
      "veil": 0.35,
      "spot": "end1"
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-title-capsule-grows-fullbleed",
    defaults,
    fields: [{ "path": "lead", "maxLength": 60 }, { "path": "title1", "maxLength": 40 }, { "path": "title2", "maxLength": 40 }, { "path": "copy", "maxLength": 320 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1920, "height": 1080, "fit": "cover" }],
    motions: [{ "path": "motion.length", "type": "range", "min": 1.2, "max": 4 }, { "path": "motion.veil", "type": "range", "min": 0, "max": 0.8 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
