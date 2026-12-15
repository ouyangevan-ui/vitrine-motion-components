/*! marker-annotated-lit-statement · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var MarkerAnnotatedLitStatement = (() => {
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

  // components/marker-annotated-lit-statement/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/marker-annotated-lit-statement/src/runtime/scope.js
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

  // components/marker-annotated-lit-statement/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/marker-annotated-lit-statement/src/runtime/media.js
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

  // components/marker-annotated-lit-statement/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/marker-annotated-lit-statement/src/runtime/form.js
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

  // components/marker-annotated-lit-statement/src/runtime/element.js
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

  // components/marker-annotated-lit-statement/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/marker-annotated-lit-statement/src/runtime/scroll-progress.js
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

  // components/marker-annotated-lit-statement/src/runtime/words.js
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

  // components/marker-annotated-lit-statement/src/effect.js
  var SVG = "http://www.w3.org/2000/svg";
  var PARTS = ["before", "mark1", "between", "mark2", "after"];
  var START = 0.88;
  var UNDER = 6;
  var SWOOSH = { view: "0 0 100 12", paths: ["M1 6.5C18 3.5 36 8 55 5.5S86 3.8 99 6.8", "M5 9.6C28 7.6 58 10.6 95 8.6"] };
  var LOOP = { view: "0 0 100 60", paths: ["M14 36C6 18 30 5 56 6S97 18 94 36 64 59 40 56 3 47 10 30 26 12 44 9"] };
  var css = `
.block{--u:1vw;container-type:inline-size;overflow:hidden;overflow:clip;background:var(--ground,#0e0e0e);color:var(--ink,#f3f1ec)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(56px,calc(9*var(--u)),140px) clamp(20px,calc(4*var(--u)),64px)}
.para{position:relative;max-inline-size:20em;margin:0 auto;font-size:clamp(22px,calc(2.6*var(--u)),44px);font-weight:700;line-height:1.25;letter-spacing:-.01em;text-align:center;overflow-wrap:anywhere}
.marks{position:absolute;inset:0;pointer-events:none}
.mk{position:absolute;display:block;overflow:hidden;overflow:clip}
.mk[hidden]{display:none}
.mk>i{display:block;inline-size:100%;block-size:100%;overflow:hidden;overflow:clip;transform:translateX(-100%)}
.mk svg{display:block;inline-size:100%;block-size:100%;overflow:visible;transform:translateX(100%)}
.drawn .mk>i,.drawn .mk svg{transform:none}
.mk path{fill:none;stroke:var(--mark,#d23a2c);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.mk path+path{stroke-width:1.5}
.slot.pic{inline-size:min(100%,880px);margin:clamp(40px,calc(6*var(--u)),96px) auto 0}
.slot.pic:not(.follows-asset){aspect-ratio:16/9}
.slot.pic.follows-asset{inline-size:min(100%,880px,calc(var(--asset-ratio) * 70vh))}
.slot.pic>img,.slot.pic>video{
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);
  -webkit-mask-composite:source-in;
  mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(180deg,transparent,#000 16%,#000 84%,transparent);
  mask-composite:intersect}
`;
  function setup({ root, config, scope, reduced, motion, make, mark, slot }) {
    const block = make("section", "block"), inner = make("div", "inner");
    const para = make("p", "para"), words = [], groups = [], spoken = [];
    for (const path of PARTS) {
      const value = String(config[path] ?? "").trim();
      if (!value) continue;
      const key = path.startsWith("mark");
      const seg = mark(make("span", key ? "seg key" : "seg"), path);
      seg.setAttribute("aria-hidden", "true");
      const first = words.length;
      for (const word of toWords(value)) {
        const node = make("span", "w", word.text);
        seg.append(node);
        if (word.gap) seg.append(" ");
        words.push({ node, key, shown: "" });
      }
      if (words.length === first) continue;
      if (para.childNodes.length) para.append(" ");
      para.append(seg);
      spoken.push(value);
      if (key) groups.push({ path, seg, first, last: words.length - 1, parts: [], total: 0 });
    }
    para.prepend(make("span", "sr-only", spoken.join(" ")));
    const marks = make("span", "marks");
    marks.setAttribute("aria-hidden", "true");
    const stroke = (shape, className) => {
      const box = make("span", `mk ${className}`), slide = make("i");
      const svg = document.createElementNS(SVG, "svg");
      svg.setAttribute("viewBox", shape.view);
      svg.setAttribute("preserveAspectRatio", "none");
      svg.setAttribute("focusable", "false");
      for (const d of shape.paths) {
        const path = document.createElementNS(SVG, "path");
        path.setAttribute("d", d);
        svg.append(path);
      }
      slide.append(svg);
      box.append(slide);
      marks.append(box);
      return { box, slide, svg, len: 0, t: -1 };
    };
    for (const group of groups) group.pool = group.path === "mark1" ? Array.from({ length: UNDER }, (_, index) => stroke(SWOOSH, `under u${index + 1}`)) : [stroke(LOOP, "ring")];
    para.append(marks);
    const picture = slot("media.0", { className: "pic" }), media = picture.querySelector("img,video");
    inner.append(para, picture);
    block.append(inner);
    root.append(block);
    let height = 0;
    const lay = () => {
      const box = para.getBoundingClientRect();
      if (!box.width) return;
      const scale = box.width / para.offsetWidth || 1, size = parseFloat(getComputedStyle(para).fontSize);
      height = box.height;
      for (const group of groups) {
        const range = document.createRange();
        range.selectNodeContents(group.seg);
        const lines = [];
        for (const rect of range.getClientRects()) {
          if (rect.width < 1 || rect.height < 1) continue;
          const line = lines.find((item) => Math.abs(item.top - rect.top) < size * 0.3 * scale);
          if (line) {
            line.left = Math.min(line.left, rect.left);
            line.right = Math.max(line.right, rect.right);
            line.bottom = Math.max(line.bottom, rect.bottom);
          } else lines.push({ top: rect.top, bottom: rect.bottom, left: rect.left, right: rect.right });
        }
        const at = (value, origin) => (value - origin) / scale;
        const place = (part, left, top, width, tall) => {
          Object.assign(part.box.style, { left: `${left.toFixed(1)}px`, top: `${top.toFixed(1)}px`, width: `${width.toFixed(1)}px`, height: `${tall.toFixed(1)}px` });
          part.box.hidden = false;
        };
        if (group.path === "mark1") {
          group.parts = [];
          group.pool.forEach((part, index) => {
            const line = lines[index];
            if (!line) {
              part.box.hidden = true;
              return;
            }
            const pad = size * 0.08, width = at(line.right, line.left) + 2 * pad;
            place(part, at(line.left, box.left) - pad, at(line.bottom, box.top) - size * 0.12, width, size * 0.34);
            part.len = width;
            group.parts.push(part);
          });
        } else {
          const [part] = group.pool;
          if (!lines.length) {
            part.box.hidden = true;
            group.parts = [];
            continue;
          }
          const left = Math.min(...lines.map((line) => line.left)), right = Math.max(...lines.map((line) => line.right));
          const top = Math.min(...lines.map((line) => line.top)), bottom = Math.max(...lines.map((line) => line.bottom));
          const wide = at(right, left), tall = at(bottom, top), padX = wide * 0.22 + size * 0.15, padY = tall * 0.3 + size * 0.06;
          const outer = block.getBoundingClientRect(), floor = at(outer.left, box.left) + 4, ceiling = at(outer.right, box.left) - 4;
          const from = Math.max(floor, at(left, box.left) - padX), to = Math.min(ceiling, at(right, box.left) + padX);
          place(part, from, at(top, box.top) - padY, to - from, tall + 2 * padY);
          part.len = 1;
          group.parts = [part];
        }
        group.total = group.parts.reduce((sum, part) => sum + part.len, 0);
      }
    };
    let paint = () => {
    };
    const sizes = new ResizeObserver(() => scope.frame(() => {
      lay();
      paint();
    }));
    sizes.observe(para);
    scope.observe(sizes);
    lay();
    if (reduced) {
      block.classList.add("drawn");
      return { refresh: lay };
    }
    const dim = clamp(motion.dim, 0.08, 0.6), fade = Math.max(1, Math.round(motion.fade)), span = Math.max(0.25, motion.span);
    const count = words.length, total = count + fade;
    let q = 0, shownPic = "";
    const wipe = (part, t) => {
      if (part.t === t) return;
      part.t = t;
      part.slide.style.transform = `translateX(${((t - 1) * 100).toFixed(2)}%)`;
      part.svg.style.transform = `translateX(${((1 - t) * 100).toFixed(2)}%)`;
    };
    const render = () => {
      const front = q * total;
      for (let index = 0; index < count; index++) {
        const word = words[index];
        if (word.key) continue;
        const value = (dim + (1 - dim) * clamp((front - index) / fade)).toFixed(3);
        if (word.shown !== value) {
          word.shown = value;
          word.node.style.opacity = value;
        }
      }
      for (const group of groups) {
        let reach = clamp((front - group.first) / (group.last - group.first + fade)) * group.total;
        for (const part of group.parts) {
          wipe(part, Math.round(clamp(reach / part.len) * 1e3) / 1e3);
          reach -= part.len;
        }
      }
      const light = clamp((q - 0.5) / 0.5), picValue = (0.3 + 0.7 * light).toFixed(3);
      if (picValue !== shownPic) {
        shownPic = picValue;
        picture.style.opacity = picValue;
        if (media) media.style.transform = `scale(${(1.06 - 0.06 * light).toFixed(4)})`;
      }
    };
    paint = render;
    const tracker = passProgress(scope, para, (value) => {
      const view = window.innerHeight, top = view - value * (view + height);
      const room = Math.max(0, document.documentElement.scrollHeight - view - window.scrollY);
      const lowest = para.getBoundingClientRect().top - room;
      const begin = START * view, end = Math.min(begin - 40, Math.max(begin - span * view, lowest + 1));
      q = clamp((begin - top) / (begin - end));
      render();
    }, { smooth: Math.max(0, motion.smooth) });
    return {
      refresh() {
        lay();
        tracker.refresh();
      },
      reveal() {
        picture.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
        tracker.refresh();
      }
    };
  }

  // components/marker-annotated-lit-statement/src/index.js
  var defaults = {
    "before": "We don't do big launches or loud campaigns. We spend our time on",
    "mark1": "the small details",
    "between": "that make a place feel looked after, and we keep doing them long after",
    "mark2": "opening day",
    "after": "because that is when people decide whether to come back.",
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20352%20468%2C%20672%20522%2C%20960%20576%20S%201408%20486.00000000000006%2C%201600%20540%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20480%20630%2C%20960%20810%2C%201600%20684%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20800%20900%20C%20832%20828%2C%20927.9999999999999%20774%2C%20992%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#0e0e0e",
      "ink": "#f3f1ec",
      "mark": "#d23a2c"
    },
    "motion": {
      "span": 0.6,
      "fade": 6,
      "dim": 0.22,
      "smooth": 90
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-marker-annotated-lit-statement",
    defaults,
    fields: [{ "path": "before", "maxLength": 200, "required": true }, { "path": "mark1", "maxLength": 60 }, { "path": "between", "maxLength": 200 }, { "path": "mark2", "maxLength": 40 }, { "path": "after", "maxLength": 200 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1600, "height": 900, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.span", "type": "range", "min": 0.25, "max": 1.5 }, { "path": "motion.fade", "type": "range", "min": 1, "max": 14 }, { "path": "motion.dim", "type": "range", "min": 0.08, "max": 0.6 }, { "path": "motion.smooth", "type": "range", "min": 0, "max": 400 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
