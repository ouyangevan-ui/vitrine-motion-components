/*! sliced-band-heading-assembly · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SlicedBandHeadingAssembly = (() => {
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

  // components/sliced-band-heading-assembly/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/sliced-band-heading-assembly/src/runtime/scope.js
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

  // components/sliced-band-heading-assembly/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/sliced-band-heading-assembly/src/runtime/media.js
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

  // components/sliced-band-heading-assembly/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/sliced-band-heading-assembly/src/runtime/form.js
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

  // components/sliced-band-heading-assembly/src/runtime/element.js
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

  // components/sliced-band-heading-assembly/src/runtime/in-view.js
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

  // components/sliced-band-heading-assembly/src/runtime/words.js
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

  // components/sliced-band-heading-assembly/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/sliced-band-heading-assembly/src/effect.js
  var RISE = "cubic-bezier(.2,.7,.2,1)";
  var RULE = 0.9;
  var PICTURE = 0.9;
  var ALIGNS = ["end", "start", "center", "split"];
  var css = `
.block{--u:1vw;--lh:.95;container-type:inline-size;background:var(--ground,#efece6);color:var(--ink,#151515)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(48px,calc(7*var(--u)),120px) clamp(18px,calc(4*var(--u)),64px)}
.top{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:clamp(20px,calc(4*var(--u)),64px);align-items:start}
.intro{min-inline-size:0}
.label{margin:0 0 clamp(10px,calc(1.2*var(--u)),18px);color:var(--accent,#b5452f);font-size:clamp(12px,calc(1*var(--u)),15px);font-weight:600;letter-spacing:.12em;overflow-wrap:anywhere}
.text{margin:0;max-inline-size:34em;font-size:clamp(14px,calc(1.15*var(--u)),18px);line-height:1.55;overflow-wrap:anywhere}
.slot.pic{inline-size:clamp(160px,calc(22*var(--u)),340px)}
.slot.pic:not(.follows-asset){aspect-ratio:4/5}
.rule{display:block;block-size:1px;margin:clamp(28px,calc(4*var(--u)),64px) 0 clamp(18px,calc(2.4*var(--u)),36px);background:var(--accent,#b5452f);transform-origin:0 50%}
.heading{margin:0;font-size:clamp(36px,calc(7.2*var(--u)),140px);font-weight:800;line-height:var(--lh);letter-spacing:-.01em;text-align:end;overflow-wrap:anywhere}
.heading.start{text-align:start}
.heading.center{text-align:center}
.heading.split{text-align:justify;text-align-last:justify}
.line{display:block}
.w{display:inline-block;max-inline-size:100%;vertical-align:top;text-wrap:wrap}
.ch{position:relative;display:inline-block;vertical-align:top}
.ghost{visibility:hidden}
.cut{position:absolute;inset-inline:0;top:calc(var(--lh)*1em*var(--k)/var(--n));block-size:calc(var(--lh)*1em/var(--n));overflow:hidden;user-select:none;pointer-events:none}
.cut.first{top:-.18em;block-size:calc(var(--lh)*1em/var(--n) + .18em)}
.cut.last{block-size:calc(var(--lh)*1em/var(--n) + .22em)}
.cut>i{position:absolute;inset-inline:0;top:calc(var(--lh)*-1em*var(--k)/var(--n));font-style:normal}
.cut.first>i{top:.18em}
.whole .ghost{visibility:visible}
.whole .cut{visibility:hidden}
.wait .cut>i{transform:translateY(130%)}
.wait.above .cut>i{transform:translateY(-130%)}
.wait .rule{transform:scaleX(0)}
.wait .label,.wait .text{opacity:0}
.wait .slot.pic>img,.wait .slot.pic>video{transform:translateY(101%) scale(1.15)}
@container (max-width:640px){.top{grid-template-columns:minmax(0,1fr)}.slot.pic{inline-size:min(50%,280px)}}
`;
  var noise = (a, b) => {
    const value = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
    return value - Math.floor(value);
  };
  var ranks = (scores) => {
    const order = scores.map((score, index) => [score, index]).sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    const out = new Array(scores.length), last = Math.max(1, scores.length - 1);
    order.forEach(([, index], k) => {
      out[index] = k / last;
    });
    return out;
  };
  function setup({ host, root, config, scope, reduced, motion, make, text, mark, slot }) {
    const bands = clamp(Math.round(Number(motion.bands) || 3), 2, 4);
    const spread = clamp(Number(motion.spread ?? 0.7), 0.2, 1.5), piece = clamp(Number(motion.piece) || 0.5, 0.25, 1.2), stagger = clamp(Number(motion.stagger ?? 0.16), 0, 0.5);
    const above = motion.from === "above", align = ALIGNS.includes(motion.align) ? motion.align : "end";
    const lines = Array.isArray(config.lines) ? config.lines.slice(0, 4) : [];
    const block = make("section", reduced ? "block" : `block wait${above ? " above" : ""}`), inner = make("div", "inner");
    const top = make("div", "top"), intro = make("div", "intro");
    const label = config.label ? text("p", "label", "label") : null, desc = config.text ? text("p", "text", "text") : null;
    if (label) intro.append(label);
    if (desc) intro.append(desc);
    const picture = slot("media.0", { className: "pic" });
    top.append(intro, picture);
    const rule = make("i", "rule");
    rule.setAttribute("aria-hidden", "true");
    const heading = make("h2", `heading ${align}`), rows = [], shown = [];
    heading.style.setProperty("--n", String(bands));
    lines.forEach((value, index) => {
      if (!value) return;
      shown.push(value);
      const line = mark(make("span", "line"), `lines.${index}`), pieces = [];
      line.setAttribute("aria-hidden", "true");
      let letters = 0;
      for (const part of toWords(value)) {
        const word = make("span", "w");
        if (reduced) word.textContent = part.text;
        else for (const sign of Array.from(part.text)) {
          const letter = make("span", "ch");
          letter.append(make("span", "ghost", sign));
          for (let k = 0; k < bands; k++) {
            const cut = make("span", `cut${k === 0 ? " first" : ""}${k === bands - 1 ? " last" : ""}`), copy2 = make("i", "", sign);
            cut.style.setProperty("--k", String(k));
            cut.append(copy2);
            letter.append(cut);
            pieces.push({ node: copy2, letter: letters, band: k });
          }
          letters++;
          word.append(letter);
        }
        line.append(word);
        if (part.gap) line.append(" ");
      }
      heading.append(line);
      rows.push({ pieces, letters, index: rows.length });
    });
    heading.prepend(make("span", "sr-only", shown.join(" ")));
    inner.append(top, rule, heading);
    block.append(inner);
    root.append(block);
    if (reduced) return { refresh() {
    } };
    let total = Math.max(RULE, 0.1 + PICTURE, 0.85);
    for (const row of rows) {
      const scores = row.pieces.map((item) => 0.75 * noise(item.letter + 1, item.band + 1 + row.index * 7) + 0.25 * (item.letter / Math.max(1, row.letters - 1)));
      ranks(scores).forEach((rank, n) => {
        row.pieces[n].delay = row.index * stagger + rank * spread;
      });
      for (const item of row.pieces) total = Math.max(total, item.delay + piece);
    }
    let phase = "waiting";
    const state = (value) => {
      host.dataset.state = value;
    };
    scope.add(() => {
      delete host.dataset.state;
    });
    const anims = [], timers = [];
    const run = (node, keyframes, { delay, duration, easing = RISE }) => {
      const anim = node.animate(keyframes, { delay: delay * 1e3, duration: duration * 1e3, easing, fill: "backwards" });
      anims.push(anim);
      scope.animation(anim);
    };
    const settle = () => {
      block.classList.remove("wait");
      block.classList.add("whole");
      phase = "done";
      state("done");
    };
    const finish = () => {
      if (phase === "done") return;
      timers.forEach((off) => off());
      anims.forEach((anim) => anim.cancel());
      settle();
    };
    const play = () => {
      if (phase !== "waiting") return;
      phase = "running";
      state("running");
      block.classList.remove("wait");
      const lift = [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }];
      run(rule, [{ transform: "scaleX(0)" }, { transform: "none" }], { delay: 0, duration: RULE });
      const media = picture.querySelector("img,video");
      if (media) run(media, [{ transform: "translateY(101%) scale(1.15)" }, { transform: "none" }], { delay: 0.1, duration: PICTURE });
      if (label) run(label, lift, { delay: 0.15, duration: 0.6 });
      if (desc) run(desc, lift, { delay: 0.25, duration: 0.6 });
      const from = above ? "translateY(-130%)" : "translateY(130%)";
      for (const row of rows) for (const item of row.pieces) run(item.node, [{ transform: from }, { transform: "none" }], { delay: item.delay, duration: piece });
      timers.push(scope.later(settle, total * 1e3));
    };
    state("waiting");
    const target = rows.length ? heading : block;
    whenInView(scope, target, { amount: 0.4, enter: play });
    whenInView(scope, target, { amount: 0.01, margin: "0px 0px -15% 0px", enter: play });
    return {
      refresh() {
      },
      reveal() {
        finish();
        picture.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      }
    };
  }

  // components/sliced-band-heading-assembly/src/index.js
  var defaults = {
    "label": "About the studio",
    "text": "We are a team of six in a converted print works, making brands and websites for independent shops, makers and small hotels.",
    "lines": [
      "Made by",
      "a small team,",
      "on purpose",
      ""
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2016%201000%20C%2032%20700%2C%20192%20600%2C%20368%20600%20C%20544%20600%2C%20704%20700%2C%20720%201000%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20x%3D%22314.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%23111317%22%2F%3E%3Ccircle%20cx%3D%22368%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%23111317%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#efece6",
      "ink": "#151515",
      "accent": "#b5452f"
    },
    "motion": {
      "bands": 3,
      "spread": 0.7,
      "piece": 0.5,
      "stagger": 0.16,
      "from": "below",
      "align": "end"
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-sliced-band-heading-assembly",
    defaults,
    fields: [{ "path": "label", "maxLength": 40 }, { "path": "text", "maxLength": 200 }, { "path": "lines.0", "maxLength": 40, "required": true }, { "path": "lines.1", "maxLength": 40 }, { "path": "lines.2", "maxLength": 40 }, { "path": "lines.3", "maxLength": 40 }],
    links: [],
    slots: [{ "path": "media.0", "width": 800, "height": 1e3, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.bands", "type": "range", "min": 2, "max": 4 }, { "path": "motion.spread", "type": "range", "min": 0.2, "max": 1.5 }, { "path": "motion.piece", "type": "range", "min": 0.25, "max": 1.2 }, { "path": "motion.stagger", "type": "range", "min": 0, "max": 0.5 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
