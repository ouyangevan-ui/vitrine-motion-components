/*! count-up-stat-cards · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var CountUpStatCards = (() => {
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

  // components/count-up-stat-cards/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/count-up-stat-cards/src/runtime/scope.js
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

  // components/count-up-stat-cards/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/count-up-stat-cards/src/runtime/media.js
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

  // components/count-up-stat-cards/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/count-up-stat-cards/src/runtime/form.js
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

  // components/count-up-stat-cards/src/runtime/element.js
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

  // components/count-up-stat-cards/src/runtime/in-view.js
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

  // components/count-up-stat-cards/src/runtime/words.js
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

  // components/count-up-stat-cards/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/count-up-stat-cards/src/effect.js
  var RISE = "cubic-bezier(.2,.7,.2,1)";
  var CARD_MS = 800;
  var WORD_MS = 700;
  var WORD_STEP = 60;
  var ease = (p) => 1 - (1 - p) ** 4;
  var css = `
.block{--u:1vw;container-type:inline-size;background:var(--ground,#f6f4f0);color:var(--ink,#17171a)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(48px,calc(7*var(--u)),112px) clamp(18px,calc(4*var(--u)),64px)}
.label{margin:0 0 clamp(8px,calc(1*var(--u)),14px);font-size:clamp(12px,calc(1*var(--u)),15px);letter-spacing:.06em;color:var(--muted,#6b6b70);overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:22em;font-size:clamp(28px,calc(3.4*var(--u)),56px);font-weight:500;line-height:1.12;letter-spacing:-.02em;text-wrap:balance;overflow-wrap:anywhere}
.heading .w{display:inline-block;max-inline-size:100%}
.heading.wait .w{opacity:0}
.cards{--lanes:4;display:grid;grid-template-columns:repeat(var(--lanes),minmax(0,1fr));gap:clamp(12px,calc(1.4*var(--u)),22px);
  margin:clamp(28px,calc(3.4*var(--u)),52px) 0 0;padding:0;list-style:none}
.card{position:relative;isolation:isolate;display:flex;flex-direction:column;min-inline-size:0;min-block-size:clamp(220px,calc(21*var(--u)),320px);
  padding:clamp(20px,calc(2.2*var(--u)),34px);border-radius:22px;background:var(--card,#fff);box-shadow:0 1px 2px rgb(0 0 0/.04),0 12px 32px -18px rgb(0 0 0/.18);overflow:hidden;overflow:clip}
.card.wait{opacity:0;transform:translateY(28px)}
.card>.slot.pic{position:absolute;inset:0;z-index:-2}
.veil{position:absolute;inset:0;z-index:-1;background:var(--veil,#fbe3d1);opacity:var(--veil-a,.6);pointer-events:none}
.figure{display:flex;align-items:flex-start;margin:0;font-size:calc(clamp(40px,calc(4.6*var(--u)),76px)*var(--fit,1));font-weight:400;line-height:1.1;
  letter-spacing:-.02em;font-variant-numeric:tabular-nums lining-nums;white-space:nowrap}
.figure>span{display:inline-block;block-size:1.1em}
.figure.wrap{flex-wrap:wrap;white-space:normal}
.figure.wrap>span{block-size:auto;max-inline-size:100%;overflow-wrap:anywhere}
.cols{display:inline-flex;align-items:flex-start}
.dg{display:inline-block;block-size:1.1em;overflow:hidden}
.reel{display:flex;flex-direction:column}
.reel>i{display:block;block-size:1.1em;font-style:normal;text-align:center}
.foot{margin-block-start:auto;padding-block-start:clamp(20px,calc(2.4*var(--u)),40px)}
.rule{display:block;block-size:1px;margin-block-end:clamp(12px,calc(1.2*var(--u)),18px);background:var(--line,#e4e1db)}
.title{margin:0;font-size:clamp(14px,calc(1.05*var(--u)),16px);font-weight:600;line-height:1.35;overflow-wrap:anywhere}
.text{margin:6px 0 0;font-size:clamp(13px,calc(.95*var(--u)),15px);line-height:1.5;color:var(--muted,#6b6b70);overflow-wrap:anywhere}
`;
  function parse(raw) {
    const text = String(raw ?? "").trim();
    if (!/^(\d{1,3}(,\d{3})+|\d+)(\.\d+)?$/.test(text)) return null;
    return { text, target: Number(text.replace(/,/g, "")), grouped: text.includes(","), decimals: text.includes(".") ? text.split(".")[1].length : 0 };
  }
  var format = (value, { grouped, decimals }) => {
    const [whole, part] = value.toFixed(decimals).split(".");
    const int = grouped ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") : whole;
    return part ? `${int}.${part}` : int;
  };
  function setup({ root, config, scope, reduced, motion, make, text, mark, slot }) {
    const count = clamp(Math.round(Number(motion.count) || 4), 1, 4);
    const feature = Math.min(count, clamp(Math.round(Number(motion.feature) || 4), 1, 4)) - 1;
    const duration = clamp(Number(motion.duration) || 1.6, 0.6, 3) * 1e3, from = clamp(Number(motion.from) || 0, 0, 0.9);
    const stagger = clamp(Number(motion.stagger ?? 0.12), 0, 0.4) * 1e3;
    const items = Array.isArray(config.items) ? config.items : [];
    const block = make("section", "block"), inner = make("div", "inner");
    if (config.label) inner.append(text("p", "label", "label"));
    let heading = null, words = [];
    if (config.heading) {
      if (reduced) heading = text("h2", "heading", "heading");
      else {
        heading = make("h2", "heading wait");
        const parts = toWords(config.heading), group = make("span");
        group.setAttribute("aria-hidden", "true");
        for (const part of parts) {
          const word = make("span", "w", part.text);
          words.push(word);
          group.append(word);
          if (part.gap) group.append(" ");
        }
        heading.append(make("span", "sr-only", joinWords(parts)), mark(group, "heading"));
      }
      inner.append(heading);
    }
    const list = make("ul", "cards"), cards = [];
    for (let k = 0; k < count; k++) {
      const item = items[k] || {}, base = `items.${k}`;
      const card = make("li", `card c${k + 1}${reduced ? "" : " wait"}`);
      if (k === feature) {
        card.classList.add("feature");
        const veil = make("i", "veil");
        veil.setAttribute("aria-hidden", "true");
        card.append(slot("media.0", { className: "pic" }), veil);
      }
      const figure = make("p", "figure"), entry = { card, figure, index: k };
      if (item.prefix) figure.append(text("span", "pre", `${base}.prefix`));
      const number = reduced ? null : parse(item.value);
      if (number) {
        const holder = mark(make("span", "num"), `${base}.value`), cols = make("span", "cols");
        cols.setAttribute("aria-hidden", "true");
        const parts = [...number.text].map((sign) => {
          if (!/\d/.test(sign)) {
            const node2 = make("span", "sep", sign);
            cols.append(node2);
            return { node: node2, digit: false };
          }
          const node = make("span", "dg"), reel = make("span", "reel");
          for (let d = 0; d <= 9; d++) reel.append(make("i", "", String(d)));
          node.append(reel);
          cols.append(node);
          return { node, reel, digit: true };
        });
        holder.append(make("span", "sr-only", number.text), cols);
        figure.append(holder);
        entry.number = number;
        entry.parts = parts;
      } else if (item.value) figure.append(text("span", "num", `${base}.value`));
      if (item.suffix) {
        entry.suffix = text("span", "suf", `${base}.suffix`);
        figure.append(entry.suffix);
      }
      card.append(figure);
      const foot = make("div", "foot"), rule = make("i", "rule");
      rule.setAttribute("aria-hidden", "true");
      foot.append(rule);
      if (item.title) foot.append(text("h3", "title", `${base}.title`));
      if (item.text) foot.append(text("p", "text", `${base}.text`));
      card.append(foot);
      list.append(card);
      cards.push(entry);
    }
    inner.append(list);
    block.append(inner);
    root.append(block);
    block.style.setProperty("--veil-a", String(clamp(Number(motion.veil ?? 0.6), 0, 0.9)));
    let width = -1;
    const arrange = () => {
      const W = inner.getBoundingClientRect().width;
      if (Math.abs(W - width) < 0.5) return;
      width = W;
      list.style.setProperty("--lanes", String(Math.min(count, W >= 900 ? 4 : W >= 560 ? 2 : 1)));
      for (const entry of cards) {
        entry.figure.style.removeProperty("--fit");
        entry.figure.classList.remove("wrap");
        const room = entry.figure.clientWidth, need = entry.figure.scrollWidth;
        if (need > room + 0.5) entry.figure.style.setProperty("--fit", Math.max(0.15, Math.floor(room / need * 1e3) / 1e3).toFixed(3));
        if (entry.figure.scrollWidth > entry.figure.clientWidth + 0.5) entry.figure.classList.add("wrap");
        if (entry.parts) entry.parts.forEach((part) => {
          part.width = part.node.getBoundingClientRect().width;
        });
      }
    };
    arrange();
    const drawn = /* @__PURE__ */ new Map();
    const put = (node, prop, value) => {
      const key = `${prop}`;
      if (!drawn.has(node)) drawn.set(node, {});
      const seen = drawn.get(node);
      if (seen[key] !== value) {
        seen[key] = value;
        node.style[prop] = value;
      }
    };
    const show = (entry, value) => {
      if (!entry.parts) return;
      const now = format(value, entry.number), final = entry.number.text, empty = final.length - now.length;
      let shift = 0;
      entry.parts.forEach((part, i) => {
        if (i < empty) {
          shift += part.width || 0;
          put(part.node, "opacity", "0");
          return;
        }
        put(part.node, "opacity", "1");
        if (part.digit) put(part.reel, "transform", `translateY(${-Number(now[i - empty]) * 10}%)`);
      });
      const move = shift > 0.01 ? `translateX(${(-shift).toFixed(2)}px)` : "none";
      entry.parts.forEach((part, i) => {
        if (i >= empty) put(part.node, "transform", move);
      });
      if (entry.suffix) put(entry.suffix, "transform", move);
    };
    if (reduced) {
      const sizes2 = new ResizeObserver(() => scope.frame(arrange));
      sizes2.observe(inner);
      scope.observe(sizes2);
      return { refresh: () => {
        width = -1;
        arrange();
      } };
    }
    for (const entry of cards) show(entry, entry.number ? entry.number.target * from : 0);
    const running = /* @__PURE__ */ new Set();
    let stopLoop = null, lastStart = -Infinity;
    const tick = () => {
      const now = performance.now();
      for (const entry of running) {
        const p = clamp((now - entry.began) / duration);
        show(entry, entry.number.target * (from + (1 - from) * ease(p)));
        if (p >= 1) running.delete(entry);
      }
      if (!running.size) {
        stopLoop?.();
        stopLoop = null;
      }
    };
    const begin = (entry) => {
      if (entry.done) return;
      entry.done = true;
      entry.card.classList.remove("wait");
      scope.animation(entry.card.animate([{ opacity: 0, transform: "translateY(28px)" }, { opacity: 1, transform: "none" }], { duration: CARD_MS, easing: RISE, fill: "backwards" }));
      if (!entry.number) return;
      entry.began = performance.now();
      running.add(entry);
      if (!stopLoop) stopLoop = scope.loop(tick);
    };
    const pending = /* @__PURE__ */ new Set();
    let flushing = false;
    const flush = () => {
      flushing = false;
      const now = performance.now();
      for (const entry of [...pending].sort((a, b) => a.index - b.index)) {
        const at = Math.max(now, lastStart + stagger);
        lastStart = at;
        if (at - now < 1) begin(entry);
        else entry.timer = scope.later(() => begin(entry), at - now);
      }
      pending.clear();
    };
    const queue = (entry) => {
      if (entry.queued) return;
      entry.queued = true;
      pending.add(entry);
      if (!flushing) {
        flushing = true;
        scope.frame(flush);
      }
    };
    for (const entry of cards) {
      whenInView(scope, entry.card, { amount: 0.45, enter: () => queue(entry) });
      whenInView(scope, entry.card, { amount: 0.01, margin: "0px 0px -20% 0px", enter: () => queue(entry) });
    }
    let said = false;
    const say = (instant = false) => {
      if (said || !heading) return;
      said = true;
      heading.classList.remove("wait");
      if (instant) return;
      words.forEach((word, k) => scope.animation(word.animate([{ opacity: 0, transform: "translateY(.45em)" }, { opacity: 1, transform: "none" }], { duration: WORD_MS, delay: k * WORD_STEP, easing: RISE, fill: "backwards" })));
    };
    if (heading) {
      whenInView(scope, heading, { amount: 0.5, enter: () => say() });
      whenInView(scope, heading, { amount: 0.01, margin: "0px 0px -25% 0px", enter: () => say() });
    }
    const finish = () => {
      say(true);
      pending.clear();
      for (const entry of cards) {
        entry.timer?.();
        entry.done = entry.queued = true;
        entry.card.classList.remove("wait");
        if (entry.number) show(entry, entry.number.target);
      }
      for (const anim of root.getRootNode().getAnimations?.() || []) anim.finish();
      running.clear();
      stopLoop?.();
      stopLoop = null;
    };
    const sizes = new ResizeObserver(() => scope.frame(() => {
      const before = width;
      arrange();
      if (before !== width) {
        for (const entry of cards) if (entry.number) show(entry, entry.done && !running.has(entry) ? entry.number.target : entry.number.target * from);
      }
    }));
    sizes.observe(inner);
    scope.observe(sizes);
    return {
      refresh: () => {
        width = -1;
        arrange();
      },
      reveal() {
        finish();
        const target = cards[feature]?.card;
        target?.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      }
    };
  }

  // components/count-up-stat-cards/src/index.js
  var defaults = {
    "label": "Impact",
    "heading": "What the last five years added up to",
    "items": [
      {
        "prefix": "",
        "value": "120",
        "suffix": "M+",
        "title": "Meals served",
        "text": "From the community kitchen, mostly on weeknights."
      },
      {
        "prefix": "",
        "value": "1,450",
        "suffix": "+",
        "title": "Volunteers",
        "text": "People who gave at least one evening a month."
      },
      {
        "prefix": "$",
        "value": "38",
        "suffix": "M",
        "title": "Raised",
        "text": "From neighbours, local shops and two small grants."
      },
      {
        "prefix": "",
        "value": "4.9",
        "suffix": "/5",
        "title": "Average rating",
        "text": "From guests who filled in the feedback card."
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22700%22%20width%3D%221200%22%20height%3D%22300%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20424%20300%20L%20584%20300%20C%20604%20400%2C%20724%20460%2C%20704%20600%20C%20684%20700%2C%20604%20740%2C%20504%20740%20C%20404%20740%2C%20324%20700%2C%20304%20600%20C%20284%20460%2C%20404%20400%2C%20424%20300%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20640%20L%201008%20640%20C%20996%20720%2C%20936%20750%2C%20864%20750%20C%20792%20750%2C%20732%20720%2C%20720%20640%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22240%22%20r%3D%22100%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#f6f4f0",
      "card": "#ffffff",
      "ink": "#17171a",
      "muted": "#6b6b70",
      "line": "#e4e1db",
      "veil": "#fbe3d1"
    },
    "motion": {
      "count": 4,
      "feature": 4,
      "duration": 1.6,
      "from": 0,
      "stagger": 0.12,
      "veil": 0.6
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-count-up-stat-cards",
    defaults,
    fields: [{ "path": "label", "maxLength": 40 }, { "path": "heading", "maxLength": 80 }, { "path": "items.0.prefix", "maxLength": 4 }, { "path": "items.0.value", "maxLength": 12 }, { "path": "items.0.suffix", "maxLength": 6 }, { "path": "items.0.title", "maxLength": 40 }, { "path": "items.0.text", "maxLength": 120 }, { "path": "items.1.prefix", "maxLength": 4 }, { "path": "items.1.value", "maxLength": 12 }, { "path": "items.1.suffix", "maxLength": 6 }, { "path": "items.1.title", "maxLength": 40 }, { "path": "items.1.text", "maxLength": 120 }, { "path": "items.2.prefix", "maxLength": 4 }, { "path": "items.2.value", "maxLength": 12 }, { "path": "items.2.suffix", "maxLength": 6 }, { "path": "items.2.title", "maxLength": 40 }, { "path": "items.2.text", "maxLength": 120 }, { "path": "items.3.prefix", "maxLength": 4 }, { "path": "items.3.value", "maxLength": 12 }, { "path": "items.3.suffix", "maxLength": 6 }, { "path": "items.3.title", "maxLength": 40 }, { "path": "items.3.text", "maxLength": 120 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1200, "height": 1e3, "fit": "cover" }],
    motions: [{ "path": "motion.count", "type": "range", "min": 1, "max": 4 }, { "path": "motion.feature", "type": "range", "min": 1, "max": 4 }, { "path": "motion.duration", "type": "range", "min": 0.6, "max": 3 }, { "path": "motion.from", "type": "range", "min": 0, "max": 0.9 }, { "path": "motion.stagger", "type": "range", "min": 0, "max": 0.4 }, { "path": "motion.veil", "type": "range", "min": 0, "max": 0.9 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
