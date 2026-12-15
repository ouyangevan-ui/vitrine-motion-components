/*! outline-fill-stamp-statement · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var OutlineFillStampStatement = (() => {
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

  // components/outline-fill-stamp-statement/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/outline-fill-stamp-statement/src/runtime/scope.js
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

  // components/outline-fill-stamp-statement/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/outline-fill-stamp-statement/src/runtime/media.js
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
  function buildSlot(scope, entry, path, { className = "", label = "", still: still2 = false, slot = null } = {}) {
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
      if (!still2 && address) node.play()?.catch(() => {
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

  // components/outline-fill-stamp-statement/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/outline-fill-stamp-statement/src/runtime/form.js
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

  // components/outline-fill-stamp-statement/src/runtime/element.js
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

  // components/outline-fill-stamp-statement/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease) {
    if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
    let t = clamp((value - inLow) / (inHigh - inLow));
    if (ease) t = ease(t);
    return lerp(outLow, outHigh, t);
  }
  var segment = (progress, start, end, ease) => remap(progress, start, end, 0, 1, ease);
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
  var outBack = (amount = 1.4) => (t) => {
    const u = t - 1;
    return 1 + u * u * ((amount + 1) * u + amount);
  };
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/outline-fill-stamp-statement/src/runtime/scroll-progress.js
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

  // components/outline-fill-stamp-statement/src/runtime/words.js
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

  // components/outline-fill-stamp-statement/src/effect.js
  var PATHS = ["media.0", "media.1"];
  var FILL = [0.03, 0.54];
  var POP = 0.07;
  var WASH = [0.58, 0.72];
  var STAMP = [0.72, 0.92];
  var NOTE = [0.92, 0.97];
  var SHOWN = 0.56;
  var FOLLOW = 80;
  var pop = outBack(1.9);
  var css = `
.track{position:relative;block-size:calc(var(--screens,3.6)*100vh);block-size:calc(var(--screens,3.6)*100svh)}
.root{container-type:inline-size}
.stage,.plain{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);background:var(--paper,#f3f2ee);color:var(--ink,#16181c)}
@supports (width:1cqw){.stage,.plain{--u:1cqw}}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden}
.label,.note{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;overflow-wrap:anywhere}
.stage .label{position:absolute;inset-block-start:clamp(18px,calc(3*var(--u)),40px);inset-inline:var(--gutter)}
.hold{position:absolute;inset:0;display:grid;place-items:center;padding:clamp(64px,11vh,120px) var(--gutter)}
.hold-say{padding-block-start:max(clamp(64px,11vh,120px),var(--clear-top,0px))}
.hold-punch{padding-block-end:max(clamp(64px,11vh,120px),var(--clear-bottom,0px))}
.say{margin:0;inline-size:100%;font-size:calc(var(--shrink,1)*clamp(28px,calc(5.6*var(--u)),104px));font-weight:800;line-height:1.12;letter-spacing:-.01em;text-align:center}
.w{position:relative;display:inline-block;max-inline-size:100%;overflow-wrap:anywhere;color:transparent;-webkit-text-stroke:1px var(--ink,#16181c);-webkit-text-stroke-width:max(1px,.014em)}
.ink{position:absolute;inset:0;color:var(--ink,#16181c);opacity:0;will-change:opacity}
.slot.pill{display:inline-block;inline-size:1.7em;block-size:.74em;margin-inline:.12em;border-radius:999px;vertical-align:-.04em;background:var(--ink,#16181c);will-change:transform}
.wash{position:absolute;inset:-14% 0;background:var(--accent,#f2b84b);transform:translateY(100%);will-change:transform}
.punch{margin:0;inline-size:100%;font-size:calc(var(--shrink,1)*clamp(44px,calc(12*var(--u)),220px));font-weight:800;line-height:1.02;letter-spacing:-.02em;text-align:center}
.pw{display:inline-block;max-inline-size:100%;overflow-wrap:anywhere;opacity:0;will-change:transform,opacity}
.stage .note{position:absolute;inset-inline:var(--gutter);inset-block-end:clamp(18px,calc(3*var(--u)),36px);text-align:center;opacity:0}
.plain{padding:clamp(18px,calc(3*var(--u)),40px) var(--gutter) 0}
.plain .say{margin-block:clamp(40px,calc(9*var(--u)),120px);color:var(--ink,#16181c)}
.band{margin-inline:calc(var(--gutter)*-1);padding:clamp(40px,calc(9*var(--u)),120px) var(--gutter) clamp(22px,calc(4*var(--u)),48px);background:var(--accent,#f2b84b)}
.band .note{margin-block-start:clamp(24px,calc(5*var(--u)),60px);text-align:center}
`;
  function spell(make, holder, sentence, className, onWord) {
    const words = toWords(sentence);
    const group = make("span");
    group.setAttribute("aria-hidden", "true");
    for (const word of words) {
      const node = make("span", className, word.text);
      onWord(node, word);
      group.append(node);
      if (word.gap) group.append(" ");
    }
    holder.append(make("span", "sr-only", joinWords(words)), group);
    return group;
  }
  function still({ root, config, make, text, slot }) {
    const block = make("section", "plain"), say = make("p", "say"), band = make("div", "band");
    say.append(text("span", "", "phraseA"), slot(PATHS[0], { className: "pill" }), text("span", "", "phraseB"), slot(PATHS[1], { className: "pill" }), text("span", "", "phraseC"));
    if (config.label) block.append(text("p", "label", "label"));
    band.append(text("p", "punch", "punch"));
    if (config.note) band.append(text("p", "note", "note"));
    block.append(say, band);
    root.append(block);
    return {};
  }
  function moving({ root, config, scope, motion, make, text, mark, slot }) {
    const track = make("section", "track"), stage = make("div", "stage");
    const sayHold = make("div", "hold hold-say"), say = make("div", "say"), wash = make("div", "wash");
    const punchHold = make("div", "hold hold-punch"), punch = make("p", "punch");
    const note = config.note ? text("p", "note", "note") : null;
    track.style.setProperty("--screens", String(1 + motion.length));
    const fills = [], pills = [];
    ["phraseA", "phraseB", "phraseC"].forEach((path, index) => {
      const group = mark(spell(make, say, config[path], "w", (node, word) => {
        const ink = make("span", "ink", word.text);
        node.append(ink);
        fills.push(ink);
      }), path);
      if (index < PATHS.length) {
        const pill = slot(PATHS[index], { className: "pill" });
        group.append(pill);
        pills.push({ node: pill, after: fills.length });
      }
    });
    const stamps = [];
    mark(spell(make, punch, config.punch, "pw", (node) => stamps.push(node)), "punch");
    sayHold.append(say);
    punchHold.append(punch);
    const label = config.label ? text("p", "label", "label") : null;
    if (label) stage.append(label);
    stage.append(sayHold, wash, punchHold);
    if (note) stage.append(note);
    track.append(stage);
    root.append(track);
    const squeeze = (node, hold) => {
      const style = getComputedStyle(hold), room = hold.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      let shrink = 1;
      node.style.setProperty("--shrink", "1");
      for (let round = 0; round < 16 && shrink > 0.3 && node.offsetHeight > room; round++) {
        shrink *= 0.92;
        node.style.setProperty("--shrink", shrink.toFixed(3));
      }
    };
    const refit = () => {
      stage.style.setProperty("--clear-top", label ? `${Math.ceil(label.offsetTop + label.offsetHeight + 16)}px` : "0px");
      stage.style.setProperty("--clear-bottom", note ? `${Math.ceil(stage.clientHeight - note.offsetTop + 16)}px` : "0px");
      squeeze(say, sayHold);
      squeeze(punch, punchHold);
    };
    const slice = (FILL[1] - FILL[0]) / (fills.length + 1);
    const beat = (STAMP[1] - STAMP[0]) / Math.max(1, stamps.length);
    const fall = Math.min(0.04, beat * 0.7);
    function render(progress) {
      fills.forEach((ink, index) => {
        const start = FILL[0] + index * slice;
        ink.style.opacity = segment(progress, start, start + slice * 2).toFixed(3);
      });
      for (const { node, after } of pills) {
        const out = segment(progress, FILL[0] + after * slice, FILL[0] + after * slice + POP);
        node.style.transform = `scale(${Math.max(0, pop(out)).toFixed(4)}) rotate(${(-18 * (1 - out)).toFixed(2)}deg)`;
      }
      const risen = segment(progress, WASH[0], WASH[1], inOutCubic);
      wash.style.transform = `translateY(${(100 * (1 - risen)).toFixed(3)}%) skewY(${(-5 * (1 - risen)).toFixed(3)}deg)`;
      stamps.forEach((node, index) => {
        const start = STAMP[0] + index * beat;
        const drop = segment(progress, start, start + fall), hit = drop ** 3;
        const recoil = Math.sin(Math.PI * segment(progress, start + fall, start + fall + beat * 0.5));
        const scale = (motion.zoom + (1 - motion.zoom) * hit) * (1 - 0.06 * recoil);
        const lean = (index % 2 ? 1 : -1) * motion.tilt * (1 - hit);
        node.style.opacity = clamp(drop * 2.5).toFixed(3);
        node.style.transform = `scale(${scale.toFixed(4)}) rotate(${lean.toFixed(2)}deg)`;
      });
      if (note) note.style.opacity = segment(progress, NOTE[0], NOTE[1]).toFixed(3);
    }
    refit();
    const pin = pinProgress(scope, track, render, { smooth: FOLLOW, stage });
    let known = `${stage.clientWidth}x${stage.clientHeight}`;
    const sizeWatch = new ResizeObserver(() => {
      const now = `${stage.clientWidth}x${stage.clientHeight}`;
      if (now === known) return;
      known = now;
      refit();
    });
    sizeWatch.observe(stage);
    scope.observe(sizeWatch);
    return {
      refresh() {
        refit();
        render(pin.value);
      },
      reveal() {
        const box = track.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + box.top + SHOWN * (box.height - stage.offsetHeight), behavior: "instant" });
        pin.refresh();
      }
    };
  }
  var setup = (context) => context.reduced ? still(context) : moving(context);

  // components/outline-fill-stamp-statement/src/index.js
  var defaults = {
    "label": "Our approach",
    "phraseA": "We make fewer things,",
    "phraseB": "take longer over each one,",
    "phraseC": "and keep them simple.",
    "punch": "Made to last",
    "note": "Small studio, est. 2014.",
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22920%22%20height%3D%22400%22%20viewBox%3D%220%200%20920%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22920%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22368%22%20cy%3D%22144%22%20r%3D%2264%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20264%20C%20202.4%20208%2C%20386.4%20231.99999999999997%2C%20552%20256%20S%20809.6%20216%2C%20920%20240%20L%20920%20400%20L%200%20400%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20320%20C%20276%20280%2C%20552%20360%2C%20920%20304%20L%20920%20400%20L%200%20400%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20460%20400%20C%20478.40000000000003%20368%2C%20533.5999999999999%20344%2C%20570.4%20328%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2210%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22920%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22920%22%20height%3D%22400%22%20viewBox%3D%220%200%20920%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22920%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22506.00000000000006%22%20cy%3D%22144%22%20r%3D%2264%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20264%20C%20202.4%20208%2C%20386.4%20231.99999999999997%2C%20552%20256%20S%20809.6%20216%2C%20920%20240%20L%20920%20400%20L%200%20400%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20320%20C%20276%20280%2C%20552%20360%2C%20920%20304%20L%20920%20400%20L%200%20400%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20460%20400%20C%20478.40000000000003%20368%2C%20533.5999999999999%20344%2C%20570.4%20328%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2210%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%22920%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "paper": "#f3f2ee",
      "ink": "#16181c",
      "accent": "#f2b84b"
    },
    "motion": {
      "length": 2.6,
      "zoom": 2.6,
      "tilt": 6
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-outline-fill-stamp-statement",
    defaults,
    fields: [{ "path": "label", "maxLength": 60 }, { "path": "phraseA", "maxLength": 80, "required": true }, { "path": "phraseB", "maxLength": 80 }, { "path": "phraseC", "maxLength": 80 }, { "path": "punch", "maxLength": 48, "required": true }, { "path": "note", "maxLength": 120 }],
    links: [],
    slots: [{ "path": "media.0", "width": 920, "height": 400, "fit": "cover" }, { "path": "media.1", "width": 920, "height": 400, "fit": "cover" }],
    motions: [{ "path": "motion.length", "type": "range", "min": 1.2, "max": 5 }, { "path": "motion.zoom", "type": "range", "min": 1.2, "max": 5 }, { "path": "motion.tilt", "type": "range", "min": 0, "max": 20 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
