/*! quote-cards-step-slider · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var QuoteCardsStepSlider = (() => {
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

  // components/quote-cards-step-slider/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/quote-cards-step-slider/src/runtime/scope.js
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

  // components/quote-cards-step-slider/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/quote-cards-step-slider/src/runtime/media.js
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

  // components/quote-cards-step-slider/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/quote-cards-step-slider/src/runtime/form.js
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

  // components/quote-cards-step-slider/src/runtime/element.js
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

  // components/quote-cards-step-slider/src/runtime/in-view.js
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

  // components/quote-cards-step-slider/src/effect.js
  var COUNT = 6;
  var MIN_CARD = 260;
  var PEEK = 1.15;
  var DRAG_START = 6;
  var RUBBER = 0.35;
  var FLING = 0.18;
  var FLING_CAP = 3e3;
  var BUMP = 16;
  var BUMP_MS = 360;
  var OUT = "cubic-bezier(.16,1,.3,1)";
  var NS = "http://www.w3.org/2000/svg";
  var clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  var easeOut = (p) => 1 - Math.pow(1 - p, 4);
  var easeInOut = (p) => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  var pad2 = (n) => String(n).padStart(2, "0");
  var css = `
.wrap{--u:1vw;--pad:max(clamp(20px,calc(8*var(--u)),160px),calc(50*var(--u) - 680px));--gap:clamp(12px,calc(1.4*var(--u)),22px);
  container-type:inline-size;background:var(--ground,#f3f2ef);color:var(--ink,#1b1d21)}
@supports (width:1cqw){.wrap{--u:1cqw}}
.inner{padding-block:clamp(64px,calc(9*var(--u)),140px)}
.head{display:grid;justify-items:start;gap:clamp(10px,calc(1.2*var(--u)),18px);padding-inline:var(--pad);margin-block-end:clamp(32px,calc(4.2*var(--u)),64px)}
.label{margin:0;font-size:clamp(12px,calc(.9*var(--u)),14px);letter-spacing:.12em;text-transform:uppercase;line-height:1.4;overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:20ch;font-size:clamp(30px,calc(4.2*var(--u)),64px);font-weight:500;line-height:1.08;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.rail{position:relative;overflow:hidden;overflow:clip;touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none}
.rail.is-held{cursor:grabbing}
.rail:focus-visible{outline:2px solid var(--accent,#1b1d21);outline-offset:-2px}
.track{display:flex;align-items:stretch;gap:var(--gap);padding-inline-start:var(--pad);padding-block:3px}
.card{flex:none;display:flex;inline-size:var(--cw,320px);min-inline-size:0}
.sheet{flex:1 1 auto;display:flex;flex-direction:column;gap:clamp(20px,calc(2*var(--u)),32px);min-inline-size:0;margin:0;padding:clamp(20px,calc(2*var(--u)),32px);
  background:var(--paper,#fff);border:1px solid var(--line,#d6d4ce);border-radius:clamp(14px,calc(1.3*var(--u)),22px)}
.top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;min-inline-size:0}
.mark{flex:none;inline-size:clamp(28px,calc(2.4*var(--u)),38px);block-size:auto;fill:var(--accent,#1b1d21)}
.tag{min-inline-size:0;padding:.38em .9em;border:1px solid var(--line,#d6d4ce);border-radius:999px;font-size:clamp(11px,calc(.8*var(--u)),13px);letter-spacing:.04em;line-height:1.3;text-align:center;overflow-wrap:anywhere}
.quote{margin:0;font-size:clamp(16px,calc(1.2*var(--u)),20px);line-height:1.5;overflow-wrap:anywhere}
.who{display:flex;align-items:center;gap:14px;min-inline-size:0;margin-block-start:auto}
.slot.face{flex:none;inline-size:clamp(40px,calc(3.4*var(--u)),52px);aspect-ratio:1;border-radius:50%}
.names{display:grid;gap:2px;min-inline-size:0}
.name{margin:0;font-size:clamp(14px,calc(1*var(--u)),16px);font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.role{margin:0;font-size:clamp(13px,calc(.9*var(--u)),14px);line-height:1.35;color:color-mix(in srgb,var(--ink,#1b1d21) 62%,var(--paper,#fff));overflow-wrap:anywhere}
.bar{display:flex;align-items:center;gap:clamp(12px,calc(1.6*var(--u)),28px);padding-inline:var(--pad);margin-block-start:clamp(24px,calc(3*var(--u)),44px)}
.line{position:relative;flex:1 1 auto;min-inline-size:48px;block-size:3px;background:linear-gradient(var(--line,#d6d4ce),var(--line,#d6d4ce)) center/100% 1px no-repeat;transform-origin:0 50%}
.thumb{position:absolute;inset-block:0;inset-inline-start:0;inline-size:var(--tw,30%);border-radius:3px;background:var(--accent,#1b1d21)}
.count{flex:none;margin:0;font-size:clamp(13px,calc(.9*var(--u)),15px);font-variant-numeric:tabular-nums;letter-spacing:.06em;line-height:1.2;white-space:nowrap}
.nav{flex:none;display:flex;gap:10px}
.arrow{--b:clamp(48px,calc(3.6*var(--u)),56px);display:grid;place-items:center;inline-size:var(--b);block-size:var(--b);padding:0;
  border:1px solid var(--line,#d6d4ce);border-radius:50%;background:var(--paper,#fff);color:var(--ink,#1b1d21);cursor:pointer;transition:opacity .3s,border-color .2s}
.arrow:hover{border-color:var(--ink,#1b1d21)}
.arrow[aria-disabled="true"]{opacity:.38;cursor:default}
.arrow:focus-visible{outline:2px solid var(--accent,#1b1d21);outline-offset:3px}
.arrow>svg{inline-size:40%;block-size:40%;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.prev>svg{transform:scaleX(-1)}
.is-whole .bar{display:none}
.is-whole .rail{cursor:auto}

.head>*{opacity:0;transform:translateY(20px);transition:opacity .8s ${OUT},transform .8s ${OUT}}
.head>.heading{transition-delay:.08s}
.sheet{opacity:0;transform:translateY(36px);transition:opacity .7s ${OUT},transform .7s ${OUT};transition-delay:var(--wait,0s)}
.line{transform:scaleX(0);transition:transform .9s ${OUT} .25s}
.count,.nav{opacity:0;transition:opacity .5s ${OUT} .55s}
.is-in .head>*,.is-in .sheet{opacity:1;transform:none}
.is-in .line{transform:none}
.is-in .count,.is-in .nav{opacity:1}
.snap,.snap *{transition:none!important}

.is-still .head>*,.is-still .sheet{opacity:1;transform:none}
.is-still .rail{overflow:visible;cursor:auto;touch-action:auto;-webkit-user-select:auto;user-select:auto}
.is-still .track{display:grid;grid-template-columns:minmax(0,1fr);padding-inline:var(--pad)}
.is-still .card{inline-size:auto}
@container (min-width:640px){.is-still .track{grid-template-columns:repeat(2,minmax(0,1fr))}}
@container (min-width:1000px){.is-still .track{grid-template-columns:repeat(3,minmax(0,1fr))}}
`;
  var icon = (box, path, className) => {
    const svg = document.createElementNS(NS, "svg"), line = document.createElementNS(NS, "path");
    svg.setAttribute("viewBox", box);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    if (className) svg.setAttribute("class", className);
    line.setAttribute("d", path);
    svg.append(line);
    return svg;
  };
  var QUOTE = "M2 30V18C2 9.6 6.6 3.6 14.6 1.6l1.4 4C11.8 7 9.6 10 9.4 14H16v16H2Zm22 0V18c0-8.4 4.6-14.4 12.6-16.4l1.4 4C33.8 7 31.6 10 31.4 14H38v16H24Z";
  var ARROW = "M5 12h14M13 6l6 6-6 6";
  function setup({ root, scope, reduced, motion, config, make, text, slot }) {
    const count = Math.round(clamp(motion.count, 2, Math.min(COUNT, config.cards?.length || COUNT)));
    const wrap = make("div", "wrap" + (reduced ? " is-still" : "")), inner = make("div", "inner");
    if (config.label || config.heading) {
      const head = make("header", "head");
      if (config.label) head.append(text("p", "label", "label"));
      if (config.heading) head.append(text("h2", "heading", "heading"));
      inner.append(head);
    }
    const rail = make("div", "rail"), track = make("div", "track");
    rail.setAttribute("role", "region");
    rail.setAttribute("aria-roledescription", "carousel");
    rail.setAttribute("aria-label", "Quotes");
    const cards = Array.from({ length: count }, (_, k) => {
      const item = config.cards?.[k] || {};
      const card = make("article", `card c${k + 1}`), sheet = make("figure", "sheet");
      card.setAttribute("aria-label", `Quote ${k + 1} of ${count}`);
      sheet.style.setProperty("--wait", (0.12 + k * motion.stagger).toFixed(3) + "s");
      const top = make("div", "top");
      top.append(icon("0 0 40 32", QUOTE, "mark"));
      if (item.tag) top.append(text("span", "tag", `cards.${k}.tag`));
      sheet.append(top);
      if (item.quote) sheet.append(text("blockquote", "quote", `cards.${k}.quote`));
      const who = make("figcaption", "who");
      who.append(slot(`cards.${k}.avatar`, { className: "face" }));
      if (item.name || item.role) {
        const names = make("div", "names");
        if (item.name) names.append(text("p", "name", `cards.${k}.name`));
        if (item.role) names.append(text("p", "role", `cards.${k}.role`));
        who.append(names);
      }
      sheet.append(who);
      card.append(sheet);
      track.append(card);
      return { card, shown: 1 };
    });
    rail.append(track);
    inner.append(rail);
    wrap.append(inner);
    root.append(wrap);
    if (reduced) return {};
    const bar = make("div", "bar"), line = make("div", "line"), thumb = make("i", "thumb");
    line.setAttribute("aria-hidden", "true");
    line.append(thumb);
    const pager = make("p", "count"), now = document.createTextNode("01"), total = document.createTextNode("01");
    pager.setAttribute("aria-live", "polite");
    pager.append(now, document.createTextNode(" / "), total);
    const nav = make("div", "nav");
    const button = (name, words) => {
      const node = make("button", `arrow ${name}`);
      node.type = "button";
      node.setAttribute("aria-label", words);
      node.append(icon("0 0 24 24", ARROW));
      return node;
    };
    const prev = button("prev", "Previous"), next = button("next", "Next");
    nav.append(prev, next);
    bar.append(line, pager, nav);
    inner.append(bar);
    let view = 0, cardWidth = 0, step = 0, far = 0, stops = [0], whole = true, lineWidth = 0, thumbWidth = 0, measuredFor = "";
    let at = 0, offset = 0, shift = 0, tween = null, bump = null, grip = null, dragged = false, played = false, stopLoop = null;
    const draw = () => {
      const shown = offset + shift;
      track.style.transform = `translateX(${(-shown).toFixed(2)}px)`;
      const p = far > 0 ? clamp(shown / far, 0, 1) : 0;
      thumb.style.transform = `translateX(${((lineWidth - thumbWidth) * p).toFixed(2)}px)`;
      const dim = clamp(motion.dim, 0, 0.8);
      cards.forEach((entry, k) => {
        const left = k * step - shown, right = left + cardWidth;
        const inside = clamp((Math.min(right, view) - Math.max(left, 0)) / cardWidth, 0, 1);
        const value = 1 - dim * (1 - inside);
        if (Math.abs(value - entry.shown) > 1e-3) {
          entry.card.style.opacity = value.toFixed(3);
          entry.shown = value;
        }
      });
    };
    const label = () => {
      now.nodeValue = pad2(at + 1);
      prev.setAttribute("aria-disabled", String(at === 0));
      next.setAttribute("aria-disabled", String(at === stops.length - 1));
    };
    const measure = (force) => {
      const key = `${wrap.clientWidth}|${line.clientWidth}`;
      if (!force && key === measuredFor) return;
      const style = getComputedStyle(track);
      const pad = parseFloat(style.paddingInlineStart) || 0, gap = parseFloat(style.columnGap) || 0;
      view = Math.max(1, wrap.clientWidth - 2 * pad);
      const fit = Math.floor((view + gap) / (MIN_CARD + gap));
      const lanes = fit >= 2 ? Math.min(Math.round(motion.lanes), fit) : PEEK;
      track.style.setProperty("--cw", Math.max(1, (view + gap) / lanes - gap).toFixed(3) + "px");
      const first = cards[0].card.getBoundingClientRect(), second = cards[1].card.getBoundingClientRect(), last = cards[count - 1].card.getBoundingClientRect();
      cardWidth = Math.max(1, first.width);
      step = second.left - first.left;
      far = Math.max(0, last.right - first.left - view);
      const many = far > 0.5 ? Math.ceil(far / step - 0.01) + 1 : 1;
      stops = Array.from({ length: many }, (_, i) => i === many - 1 ? far : i * step);
      whole = many === 1;
      wrap.classList.toggle("is-whole", whole);
      if (whole) rail.removeAttribute("tabindex");
      else rail.tabIndex = 0;
      lineWidth = line.clientWidth;
      thumbWidth = whole ? lineWidth : lineWidth * view / (far + view);
      thumb.style.setProperty("--tw", thumbWidth.toFixed(2) + "px");
      total.nodeValue = pad2(many);
      at = Math.min(at, many - 1);
      tween = null;
      bump = null;
      shift = 0;
      if (!grip?.moving) offset = stops[at];
      label();
      draw();
      measuredFor = `${wrap.clientWidth}|${line.clientWidth}`;
    };
    const tick = () => {
      const time = performance.now();
      let busy = false;
      if (tween) {
        const p = Math.min(1, (time - tween.start) / tween.span);
        offset = tween.from + (tween.to - tween.from) * easeOut(p);
        if (p >= 1) tween = null;
        else busy = true;
      }
      shift = 0;
      if (bump) {
        const p = Math.min(1, (time - bump.start) / BUMP_MS);
        const reach = p < 0.3 ? 1 - Math.pow(1 - p / 0.3, 3) : 1 - easeInOut((p - 0.3) / 0.7);
        shift = bump.side * BUMP * reach;
        if (p >= 1) {
          bump = null;
          shift = 0;
        } else busy = true;
      }
      draw();
      if (!busy && stopLoop) {
        stopLoop();
        stopLoop = null;
      }
    };
    const run = () => {
      if (!stopLoop) stopLoop = scope.loop(tick);
    };
    const to = (index, { instant = false } = {}) => {
      at = clamp(index, 0, stops.length - 1);
      label();
      if (instant) {
        tween = null;
        bump = null;
        shift = 0;
        offset = stops[at];
        draw();
        return;
      }
      tween = { from: offset, to: stops[at], start: performance.now(), span: clamp(motion.duration, 0.25, 1.2) * 1e3 };
      run();
    };
    const kick = (side) => {
      bump = { side, start: performance.now() };
      run();
    };
    const go = (delta) => {
      if (whole) return;
      const want = at + delta;
      if (want < 0 || want > stops.length - 1) kick(delta > 0 ? 1 : -1);
      else to(want);
    };
    const play = () => {
      if (played) return;
      played = true;
      wrap.classList.add("is-in");
    };
    whenInView(scope, wrap, { amount: 0.2, enter: play });
    whenInView(scope, wrap, { amount: 0.01, margin: "0px 0px -50% 0px", enter: play });
    scope.listen(wrap, "focusin", play);
    scope.listen(prev, "click", () => go(-1));
    scope.listen(next, "click", () => go(1));
    scope.listen(rail, "keydown", (event) => {
      if (whole || event.altKey || event.ctrlKey || event.metaKey) return;
      const last = stops.length - 1;
      if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "Home") {
        if (at === 0) kick(-1);
        else to(0);
      } else if (event.key === "End") {
        if (at === last) kick(1);
        else to(last);
      } else return;
      event.preventDefault();
    });
    scope.listen(rail, "pointerdown", (event) => {
      if (whole || event.pointerType === "mouse" && event.button !== 0) return;
      grip = { id: event.pointerId, x: event.clientX, y: event.clientY, from: offset, moving: false, trail: [] };
    });
    scope.listen(rail, "pointermove", (event) => {
      if (!grip || event.pointerId !== grip.id) return;
      if (!grip.moving) {
        const dx = Math.abs(event.clientX - grip.x), dy = Math.abs(event.clientY - grip.y);
        if (dy > DRAG_START && dy >= dx) {
          grip = null;
          return;
        }
        if (dx < DRAG_START || dx <= dy) return;
        grip.moving = true;
        grip.x = event.clientX;
        tween = null;
        bump = null;
        shift = 0;
        grip.from = offset;
        rail.classList.add("is-held");
        try {
          rail.setPointerCapture(event.pointerId);
        } catch {
        }
      }
      const raw = grip.from - (event.clientX - grip.x);
      offset = raw < 0 ? raw * RUBBER : raw > far ? far + (raw - far) * RUBBER : raw;
      const time = performance.now();
      grip.trail.push([time, event.clientX]);
      while (grip.trail.length > 2 && time - grip.trail[0][0] > 100) grip.trail.shift();
      draw();
    });
    const release = (event) => {
      if (!grip || event.pointerId !== grip.id) return;
      const held = grip;
      grip = null;
      rail.classList.remove("is-held");
      if (!held.moving) return;
      dragged = true;
      scope.later(() => {
        dragged = false;
      }, 60);
      const time = performance.now(), first = held.trail[0], last = held.trail.at(-1);
      let speed = 0;
      if (first && last && last !== first && time - last[0] < 100) speed = clamp((last[1] - first[1]) / Math.max(1, last[0] - first[0]) * 1e3, -FLING_CAP, FLING_CAP);
      const aim = offset - speed * FLING;
      let best = 0;
      stops.forEach((value, i) => {
        if (Math.abs(value - aim) < Math.abs(stops[best] - aim)) best = i;
      });
      to(best);
    };
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) scope.listen(rail, type, release);
    scope.listen(rail, "click", (event) => {
      if (dragged) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);
    measure(true);
    const watch = new ResizeObserver(() => scope.frame(() => measure(false)));
    watch.observe(wrap);
    watch.observe(line);
    scope.observe(watch);
    return {
      refresh: () => measure(true),
      reveal(path) {
        const k = Number(String(path).split(".")[1]);
        if (!(k >= 0 && k < count)) return;
        wrap.classList.add("snap");
        play();
        void wrap.offsetWidth;
        wrap.classList.remove("snap");
        const left = k * step, fits = (value) => left >= value - 0.5 && left + cardWidth <= value + view + 0.5;
        let best = at;
        if (!fits(stops[at])) stops.forEach((value, i) => {
          if (fits(value) && (!fits(stops[best]) || Math.abs(i - at) < Math.abs(best - at))) best = i;
        });
        to(best, { instant: true });
        rail.scrollIntoView({ block: "center", behavior: "instant" });
      }
    };
  }

  // components/quote-cards-step-slider/src/index.js
  var defaults = {
    "label": "Kind words",
    "heading": "What clients say after launch",
    "cards": [
      {
        "quote": "They asked better questions in the first call than our last agency did in a year.",
        "name": "Maya R.",
        "role": "Founder, small bakery",
        "tag": "Identity",
        "avatar": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "quote": "The site loads fast, looks calm and our bookings went up the first month.",
        "name": "Tom L.",
        "role": "Owner, guesthouse",
        "tag": "Website",
        "avatar": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "quote": "Clear process, no surprises on the invoice, and they answered every email.",
        "name": "Priya S.",
        "role": "Director, physio clinic",
        "tag": "Website",
        "avatar": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "quote": "Our new labels finally look like the coffee tastes.",
        "name": "Jonas K.",
        "role": "Roaster",
        "tag": "Packaging",
        "avatar": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "quote": "They made a tiny budget feel like plenty.",
        "name": "Elena M.",
        "role": "Community kitchen",
        "tag": "Campaign",
        "avatar": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "quote": "We still use the brand guide every week, three years later.",
        "name": "Sam W.",
        "role": "Bike workshop",
        "tag": "Identity",
        "avatar": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22400%22%20viewBox%3D%220%200%20400%20400%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22280%22%20width%3D%22400%22%20height%3D%22120%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20136%20120%20L%20200%20120%20C%20208%20160%2C%20256%20184%2C%20248%20240%20C%20240%20280%2C%20208%20296%2C%20168%20296%20C%20128%20296%2C%2096%20280%2C%2088%20240%20C%2080%20184%2C%20128%20160%2C%20136%20120%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20240%20256%20L%20336%20256%20C%20332%20288%2C%20312%20300%2C%20288%20300%20C%20264%20300%2C%20244%20288%2C%20240%20256%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%224%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%2296%22%20r%3D%2240%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22400%22%20height%3D%22400%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50
        }
      }
    ],
    "style": {
      "ground": "#f3f2ef",
      "paper": "#ffffff",
      "ink": "#1b1d21",
      "line": "#d6d4ce",
      "accent": "#1b1d21"
    },
    "motion": {
      "duration": 0.6,
      "lanes": 3,
      "dim": 0.45,
      "count": 6,
      "stagger": 0.08
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-quote-cards-step-slider",
    defaults,
    fields: [{ "path": "label", "maxLength": 40 }, { "path": "heading", "maxLength": 80 }, { "path": "cards.0.quote", "maxLength": 360 }, { "path": "cards.0.name", "maxLength": 40 }, { "path": "cards.0.role", "maxLength": 60 }, { "path": "cards.0.tag", "maxLength": 24 }, { "path": "cards.1.quote", "maxLength": 360 }, { "path": "cards.1.name", "maxLength": 40 }, { "path": "cards.1.role", "maxLength": 60 }, { "path": "cards.1.tag", "maxLength": 24 }, { "path": "cards.2.quote", "maxLength": 360 }, { "path": "cards.2.name", "maxLength": 40 }, { "path": "cards.2.role", "maxLength": 60 }, { "path": "cards.2.tag", "maxLength": 24 }, { "path": "cards.3.quote", "maxLength": 360 }, { "path": "cards.3.name", "maxLength": 40 }, { "path": "cards.3.role", "maxLength": 60 }, { "path": "cards.3.tag", "maxLength": 24 }, { "path": "cards.4.quote", "maxLength": 360 }, { "path": "cards.4.name", "maxLength": 40 }, { "path": "cards.4.role", "maxLength": 60 }, { "path": "cards.4.tag", "maxLength": 24 }, { "path": "cards.5.quote", "maxLength": 360 }, { "path": "cards.5.name", "maxLength": 40 }, { "path": "cards.5.role", "maxLength": 60 }, { "path": "cards.5.tag", "maxLength": 24 }],
    links: [],
    slots: [{ "path": "cards.0.avatar", "width": 400, "height": 400, "fit": "cover" }, { "path": "cards.1.avatar", "width": 400, "height": 400, "fit": "cover" }, { "path": "cards.2.avatar", "width": 400, "height": 400, "fit": "cover" }, { "path": "cards.3.avatar", "width": 400, "height": 400, "fit": "cover" }, { "path": "cards.4.avatar", "width": 400, "height": 400, "fit": "cover" }, { "path": "cards.5.avatar", "width": 400, "height": 400, "fit": "cover" }],
    motions: [{ "path": "motion.duration", "type": "range", "min": 0.25, "max": 1.2 }, { "path": "motion.lanes", "type": "range", "min": 2, "max": 4 }, { "path": "motion.dim", "type": "range", "min": 0, "max": 0.8 }, { "path": "motion.count", "type": "range", "min": 2, "max": 6 }, { "path": "motion.stagger", "type": "range", "min": 0, "max": 0.2 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
