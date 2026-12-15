/*! falling-heading-magnet · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var FallingHeadingMagnet = (() => {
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

  // components/falling-heading-magnet/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/falling-heading-magnet/src/runtime/scope.js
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

  // components/falling-heading-magnet/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/falling-heading-magnet/src/runtime/media.js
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

  // components/falling-heading-magnet/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/falling-heading-magnet/src/runtime/form.js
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

  // components/falling-heading-magnet/src/runtime/element.js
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

  // components/falling-heading-magnet/src/runtime/in-view.js
  function whenInView(scope, element, { amount = 0.2, once = true, margin = "0px", enter, leave } = {}) {
    let inside = false;
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const now = entry.isIntersecting && entry.intersectionRatio >= Math.min(amount, 0.999);
        if (now === inside) continue;
        inside = now;
        if (now) {
          enter?.(entry);
          if (once) stop();
        } else leave?.(entry);
      }
    }, { threshold: [0, amount], rootMargin: margin });
    watcher.observe(element);
    const stop = scope.observe(watcher);
    return { get inside() {
      return inside;
    }, stop };
  }

  // components/falling-heading-magnet/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease) {
    if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
    let t = clamp((value - inLow) / (inHigh - inLow));
    if (ease) t = ease(t);
    return lerp(outLow, outHigh, t);
  }
  var segment = (progress, start, end, ease) => remap(progress, start, end, 0, 1, ease);
  var linear = (t) => t;
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var outBack = (amount = 1.4) => (t) => {
    const u = t - 1;
    return 1 + u * u * ((amount + 1) * u + amount);
  };
  var outBounce = (bounces = 3, decay = 0.35) => {
    const ratio = Math.sqrt(decay);
    let total = 1;
    for (let i = 1, span = 2 * ratio; i <= bounces; i++, span *= ratio) total += span;
    return (t) => {
      if (t >= 1) return 1;
      let time = t * total;
      if (time < 1) return time * time;
      time -= 1;
      let span = 2 * ratio, height = decay;
      for (let i = 0; i < bounces; i++) {
        if (time < span) {
          const half = span / 2, x = (time - half) / half;
          return 1 - height * (1 - x * x);
        }
        time -= span;
        span *= ratio;
        height *= decay;
      }
      return 1;
    };
  };
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/falling-heading-magnet/src/runtime/scroll-progress.js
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

  // components/falling-heading-magnet/src/runtime/tween.js
  function tween(scope, { from = 0, to = 1, duration = 600, delay = 0, ease = outCubic, update, done }) {
    let stop = () => {
    }, settled = false, resolve;
    const finished = new Promise((r) => {
      resolve = r;
    });
    const settle = (completed) => {
      if (settled) return;
      settled = true;
      stop();
      resolve(completed);
    };
    if (duration <= 0 && delay <= 0) {
      update?.(to, 1);
      done?.();
      settle(true);
      return { cancel() {
      }, finish() {
      }, finished };
    }
    let startTime = 0;
    stop = scope.loop((time) => {
      if (!startTime) startTime = time + delay;
      if (time < startTime) return;
      const t = duration > 0 ? Math.min(1, (time - startTime) / duration) : 1;
      update?.(from + (to - from) * ease(t), t);
      if (t >= 1) {
        done?.();
        settle(true);
      }
    });
    scope.add(() => settle(false));
    return {
      cancel() {
        settle(false);
      },
      finish() {
        if (!settled) {
          update?.(to, 1);
          done?.();
          settle(true);
        }
      },
      finished
    };
  }

  // components/falling-heading-magnet/src/runtime/words.js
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

  // components/falling-heading-magnet/src/effect.js
  var PATH = "media.0";
  var WEIGHT = 800;
  var LAND = outBounce(3, 0.32);
  var STRAIGHT = 0.7;
  var HEADROOM = 30;
  var POP = outBack(1.8);
  var POP_SPAN = 0.5;
  var POP_EARLY = 0.45;
  var REACH = 1.7;
  var INNER = 0.3;
  var STIFF = 180;
  var DAMP = 12;
  var STEP = 1 / 120;
  var SLACK = 12;
  var MARGIN = 2;
  var safeLink = (value) => /^(#|\/(?!\/)|https?:\/\/|mailto:|tel:)/i.test(value.trim()) ? value.trim() : "#";
  var glyphs = (text) => typeof Intl === "object" && Intl.Segmenter ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(text), (part) => part.segment) : Array.from(text);
  var scatter = (index, salt) => {
    let mixed = Math.imul(index + 1, 374761393) + Math.imul(salt, 668265263);
    mixed = Math.imul(mixed ^ mixed >>> 13, 1274126177);
    return ((mixed ^ mixed >>> 16) >>> 0) / 4294967296;
  };
  var css = `
.root{container-type:inline-size}
.outro{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);position:relative;padding:clamp(48px,calc(9*var(--u)),130px) var(--gutter) 0;overflow:hidden;background:var(--ground,#111317);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.outro{--u:1cqw}}
.kicker{margin:0 0 clamp(14px,calc(2*var(--u)),28px);font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;overflow-wrap:anywhere}
.heading{margin:0;font-size:clamp(48px,calc(13*var(--u)),240px);font-weight:800;line-height:1;letter-spacing:-.02em;overflow-wrap:anywhere}
.line{display:block}
.line-b{color:var(--accent,#f2b84b)}
.word,.ch{display:inline-block}
.word{max-inline-size:100%}
.heading.is-live .ch{will-change:transform}
.row{display:flex;align-items:center;justify-content:space-between;gap:clamp(20px,calc(4*var(--u)),60px);padding-block:clamp(24px,calc(4*var(--u)),56px) clamp(28px,calc(5*var(--u)),72px)}
.note{margin:0;max-inline-size:30em;font-size:clamp(15px,calc(1.25*var(--u)),20px);line-height:1.5;overflow-wrap:anywhere}
.orb{flex:none;display:block;margin-inline-start:auto;inline-size:clamp(112px,calc(12*var(--u)),190px);aspect-ratio:1;border-radius:50%;color:var(--ink,#14161a);text-decoration:none}
.orb:focus-visible{outline-color:var(--text,#f5f4f0)}
.face{display:grid;place-items:center;inline-size:100%;block-size:100%;padding:12%;border-radius:50%;background:var(--accent,#f2b84b);text-align:center}
.label{display:block;font-size:clamp(13px,calc(1.05*var(--u)),16px);font-weight:600;line-height:1.25;overflow-wrap:anywhere}
.band{position:relative;margin-inline:calc(var(--gutter)*-1);block-size:clamp(90px,calc(22*var(--u)),340px);overflow:hidden}
.slot.mark-pic{position:absolute;inset:0}
.slot.mark-pic>*{position:relative;inset-block-start:-${SLACK}%;block-size:${100 + 2 * SLACK}%}
.slot.mark-pic.is-picked{z-index:1}
.cover{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%}
@media (max-width:760px){.row{flex-direction:column;align-items:flex-start}.orb{margin-inline-start:0}}
@container (max-width:760px){.row{flex-direction:column;align-items:flex-start}.orb{margin-inline-start:0}}
`;
  function buildLine({ make, mark }, sentence, className, pieces, path) {
    const words = toWords(sentence), line = make("span", className), group = make("span");
    group.setAttribute("aria-hidden", "true");
    for (const word of words) {
      const unit = make("span", "word");
      for (const sign of glyphs(word.text)) {
        const node = make("span", "ch", sign);
        unit.append(node);
        pieces.push({ node });
      }
      group.append(unit);
      if (word.gap) group.append(" ");
    }
    line.append(make("span", "sr-only", joinWords(words)), mark(group, path));
    return line;
  }
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, mark, slot } = context;
    const outro = make("section", "outro"), heading = make("h2", "heading"), row = make("div", "row"), band = make("div", "band");
    const pieces = [];
    if (config.kicker) outro.append(text("p", "kicker", "kicker"));
    ["headingA", "headingB"].forEach((path, index) => {
      if (!config[path]) return;
      const className = index ? "line line-b" : "line";
      heading.append(reduced ? text("span", className, path) : buildLine(context, config[path], className, pieces, path));
    });
    if (heading.childElementCount) outro.append(heading);
    const note = config.note ? text("p", "note", "note") : null;
    let orb = null, face = null, label = null;
    if (config.button) {
      orb = make("a", "orb");
      face = make("span", "face");
      label = text("span", "label", "button");
      orb.href = safeLink(config.buttonLink);
      face.append(label);
      orb.append(face);
    }
    if (note) row.append(note);
    if (orb) row.append(orb);
    if (row.childElementCount) outro.append(row);
    const picture = slot(PATH, { className: "mark-pic" }), cover = make("canvas", "cover");
    cover.setAttribute("aria-hidden", "true");
    mark(cover, "wordmark");
    band.append(picture, cover);
    if (config.wordmark) band.append(make("p", "sr-only", config.wordmark));
    outro.append(band);
    root.append(outro);
    const pen = cover.getContext?.("2d") || null, word = config.wordmark.trim();
    let drawnWide = 0;
    function drawMark() {
      const width = band.clientWidth;
      if (!pen || !width) return;
      drawnWide = width;
      const family = getComputedStyle(host).fontFamily || "sans-serif", trial = 200;
      pen.font = `${WEIGHT} ${trial}px ${family}`;
      const ink = pen.measureText(word);
      const wide = ink.actualBoundingBoxLeft + ink.actualBoundingBoxRight, tall = ink.actualBoundingBoxAscent + ink.actualBoundingBoxDescent;
      if (!(word && wide > 0 && tall > 0)) {
        band.style.removeProperty("block-size");
        cover.style.display = "none";
        return;
      }
      const fit = Math.min(width * 0.97 / wide, clamp(width * 0.34, 110, 460) / tall);
      const height = Math.ceil(tall * fit) + 2 * MARGIN, ratio = Math.min(window.devicePixelRatio || 1, 2);
      band.style.blockSize = `${height}px`;
      cover.style.display = "";
      cover.width = Math.round(width * ratio);
      cover.height = Math.round(height * ratio);
      pen.setTransform(ratio, 0, 0, ratio, 0, 0);
      pen.fillStyle = getComputedStyle(outro).backgroundColor;
      pen.fillRect(0, 0, width, height);
      pen.globalCompositeOperation = "destination-out";
      pen.font = `${WEIGHT} ${trial * fit}px ${family}`;
      pen.textAlign = "left";
      pen.textBaseline = "alphabetic";
      pen.fillStyle = "#000";
      pen.fillText(word, (width - wide * fit) / 2 + ink.actualBoundingBoxLeft * fit, MARGIN + ink.actualBoundingBoxAscent * fit);
      pen.globalCompositeOperation = "source-over";
    }
    drawMark();
    const bandWatch = new ResizeObserver(() => {
      if (band.clientWidth !== drawnWide) drawMark();
    });
    bandWatch.observe(band);
    scope.observe(bandWatch);
    if (document.fonts) scope.listen(document.fonts, "loadingdone", drawMark);
    if (reduced) return { refresh: drawMark };
    const media = picture.firstElementChild, shift = SLACK * 100 / (100 + 2 * SLACK);
    passProgress(scope, band, (progress) => {
      media.style.transform = `translate3d(0,${((progress - 0.5) * 2 * shift).toFixed(3)}%,0)`;
    });
    pieces.forEach((piece, index) => {
      piece.wait = Math.max(0, (index + (scatter(index, 1) - 0.5) * 0.8) * motion.stagger);
      piece.span = motion.fall * (0.85 + 0.3 * scatter(index, 2));
      piece.tilt = (index % 2 ? 1 : -1) * (18 + 28 * scatter(index, 3));
      piece.drop = 0;
      piece.landed = false;
    });
    const landing = pieces.reduce((latest, piece) => Math.max(latest, piece.wait + piece.span), 0);
    const popAt = Math.max(0, landing - POP_EARLY), total = Math.max(landing, popAt + POP_SPAN);
    const measure = () => {
      for (const piece of pieces) piece.drop = piece.node.offsetTop + piece.node.offsetHeight * 1.3 + HEADROOM;
    };
    function render(seconds) {
      for (const piece of pieces) {
        const gone = clamp((seconds - piece.wait) / piece.span);
        if (gone >= 1) {
          if (!piece.landed) {
            piece.landed = true;
            piece.node.style.transform = "";
          }
          continue;
        }
        piece.landed = false;
        const lift = piece.drop * (1 - LAND(gone)), turn = piece.tilt * (1 - outCubic(clamp(gone / STRAIGHT)));
        piece.node.style.transform = `translate3d(0,${(-lift).toFixed(1)}px,0) rotate(${turn.toFixed(2)}deg)`;
      }
      const grown = segment(seconds, popAt, popAt + POP_SPAN);
      if (face) face.style.transform = grown >= 1 ? "" : `scale(${Math.max(0, POP(grown)).toFixed(4)})`;
      if (note) note.style.opacity = grown >= 1 ? "" : outCubic(grown).toFixed(3);
    }
    const state = (value) => {
      host.dataset.state = value;
      heading.classList.toggle("is-live", value !== "done");
    };
    scope.add(() => {
      delete host.dataset.state;
      delete host.dataset.length;
    });
    host.dataset.length = total.toFixed(2);
    let run = null;
    const finish = () => {
      if (run) run.finish();
      else {
        run = { finish() {
        } };
        render(total);
        state("done");
      }
    };
    const start = () => {
      if (run) return;
      state("running");
      run = tween(scope, { from: 0, to: total, duration: total * 1e3, ease: linear, update: render, done: () => state("done") });
    };
    measure();
    render(0);
    state("waiting");
    whenInView(scope, heading.childElementCount ? heading : outro, { amount: 0.3, enter: start });
    const sizeWatch = new ResizeObserver(() => {
      measure();
      if (host.dataset.state === "waiting") render(0);
    });
    sizeWatch.observe(outro);
    scope.observe(sizeWatch);
    if (orb) scope.listen(orb, "focus", finish);
    if (orb && motion.pull > 0) {
      const fine = window.matchMedia("(hover:hover) and (pointer:fine)");
      const spring = { x: 0, y: 0, vx: 0, vy: 0, wantX: 0, wantY: 0 };
      let stopLoop = null;
      const tick = (_, delta) => {
        for (let left = delta / 1e3; left > 0; left -= STEP) {
          const dt = Math.min(left, STEP);
          spring.vx += (STIFF * (spring.wantX - spring.x) - DAMP * spring.vx) * dt;
          spring.vy += (STIFF * (spring.wantY - spring.y) - DAMP * spring.vy) * dt;
          spring.x += spring.vx * dt;
          spring.y += spring.vy * dt;
        }
        const settled = Math.abs(spring.wantX - spring.x) < 0.05 && Math.abs(spring.wantY - spring.y) < 0.05 && Math.abs(spring.vx) < 1 && Math.abs(spring.vy) < 1;
        if (settled) {
          Object.assign(spring, { x: spring.wantX, y: spring.wantY, vx: 0, vy: 0 });
          stopLoop?.();
          stopLoop = null;
        }
        const home = settled && spring.x === 0 && spring.y === 0;
        orb.style.transform = home ? "" : `translate3d(${spring.x.toFixed(2)}px,${spring.y.toFixed(2)}px,0)`;
        label.style.transform = home ? "" : `translate3d(${(spring.x * INNER).toFixed(2)}px,${(spring.y * INNER).toFixed(2)}px,0)`;
      };
      const aim = (x, y) => {
        if (x === spring.wantX && y === spring.wantY) return;
        spring.wantX = x;
        spring.wantY = y;
        stopLoop ??= scope.loop(tick);
      };
      scope.listen(outro, "pointermove", (event) => {
        if (event.pointerType === "touch" || !fine.matches) return;
        const box = orb.getBoundingClientRect(), radius = box.width / 2;
        const dx = event.clientX - (box.left + radius - spring.x), dy = event.clientY - (box.top + radius - spring.y);
        if (Math.hypot(dx, dy) < radius * REACH) aim(dx * motion.pull, dy * motion.pull);
        else aim(0, 0);
      });
      scope.listen(outro, "pointerleave", () => aim(0, 0));
    }
    return {
      refresh() {
        measure();
        drawMark();
      },
      reveal() {
        finish();
        band.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      }
    };
  }

  // components/falling-heading-magnet/src/index.js
  var defaults = {
    "kicker": "Got a project?",
    "headingA": "Let's",
    "headingB": "talk",
    "note": "Tell us what you're making and when it needs to be ready. We reply within two working days.",
    "button": "Say hello",
    "buttonLink": "#",
    "wordmark": "NORTHWIND",
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22700%22%20viewBox%3D%220%200%201600%20700%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22700%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22252%22%20r%3D%22112%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20462%20C%20352%20364%2C%20672%20406%2C%20960%20448%20S%201408%20378%2C%201600%20420%20L%201600%20700%20L%200%20700%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20560%20C%20480%20489.99999999999994%2C%20960%20630%2C%201600%20532%20L%201600%20700%20L%200%20700%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20800%20700%20C%20832%20644%2C%20927.9999999999999%20602%2C%20992%20574%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2217.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22700%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#111317",
      "text": "#f5f4f0",
      "accent": "#f2b84b",
      "ink": "#14161a"
    },
    "motion": {
      "fall": 1.4,
      "stagger": 0.05,
      "pull": 0.35
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-falling-heading-magnet",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 60 }, { "path": "headingA", "maxLength": 24 }, { "path": "headingB", "maxLength": 24 }, { "path": "note", "maxLength": 120 }, { "path": "button", "maxLength": 16 }, { "path": "wordmark", "maxLength": 24 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1600, "height": 700, "fit": "cover" }],
    motions: [{ "path": "motion.fall", "type": "range", "min": 0.6, "max": 3 }, { "path": "motion.stagger", "type": "range", "min": 0, "max": 0.2 }, { "path": "motion.pull", "type": "range", "min": 0, "max": 0.6 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
