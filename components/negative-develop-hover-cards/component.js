/*! negative-develop-hover-cards · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var NegativeDevelopHoverCards = (() => {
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

  // components/negative-develop-hover-cards/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/negative-develop-hover-cards/src/runtime/scope.js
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

  // components/negative-develop-hover-cards/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/negative-develop-hover-cards/src/runtime/media.js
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

  // components/negative-develop-hover-cards/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/negative-develop-hover-cards/src/runtime/form.js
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

  // components/negative-develop-hover-cards/src/runtime/element.js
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

  // components/negative-develop-hover-cards/src/runtime/in-view.js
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

  // components/negative-develop-hover-cards/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/negative-develop-hover-cards/src/effect.js
  var COUNT = 6;
  var SLOTS = Array.from({ length: COUNT }, (_, index) => `media.${index}`);
  var THREE = 960;
  var TWO = 560;
  var DROP = 0.35;
  var NEAR = 14;
  var TUCK = 12;
  var POP = 250;
  var SETTLE = 7;
  var BAND = "-42% 0px -42% 0px";
  var css = `
.board{--u:1vw;--g:clamp(14px,calc(1.8*var(--u)),28px);container-type:inline-size;position:relative;overflow:hidden;overflow:clip;
  background:var(--ground,#e9e7e2);color:var(--text,#171717)}
@supports (width:1cqw){.board{--u:1cqw}}
.inner{padding:clamp(44px,calc(7*var(--u)),110px) clamp(18px,calc(4*var(--u)),56px) calc(clamp(44px,calc(7*var(--u)),110px) + var(--tail,0px))}
.head{display:flex;align-items:baseline;justify-content:space-between;gap:var(--g);margin-block-end:clamp(22px,calc(3.2*var(--u)),48px)}
.heading{flex:1 1 0;min-inline-size:0;margin:0;font-size:clamp(28px,calc(4*var(--u)),60px);font-weight:700;line-height:1.08;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.label{flex:0 0 auto;max-inline-size:min(32ch,38%);margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;text-align:end;overflow-wrap:anywhere}
.grid{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(30px,calc(4.4*var(--u)),72px) var(--g);align-items:start;margin:0;padding:0;list-style:none}
.lanes-2 .grid{grid-template-columns:repeat(2,minmax(0,1fr))}
.lanes-3 .grid{grid-template-columns:repeat(3,minmax(0,1fr))}
.lanes-2 .cell:nth-child(2n),.lanes-3 .cell:nth-child(3n+2){transform:translateY(var(--drop,0px))}
.cell{min-inline-size:0}
.card{position:relative;border-radius:4px}
.card:focus-visible{outline:2px solid var(--text,#171717);outline-offset:6px}
.frame{position:relative;isolation:isolate;aspect-ratio:5/4;overflow:hidden;overflow:clip;border-radius:4px;background:var(--frame,#cfccc4)}
.frame.follows{aspect-ratio:var(--r);inline-size:min(100%,calc(100% * 1.25 * var(--r)));margin-inline:auto}
.slot.pic{position:absolute;inset:0;transform:scale(1.05);transition:transform var(--rt,.5s) cubic-bezier(.45,0,.25,1)}
.tone,.flip{position:absolute;inset:0;pointer-events:none}
.tone{z-index:1;background:#808080;mix-blend-mode:saturation;transition:opacity calc(var(--rt,.5s)*.6) cubic-bezier(.45,0,.25,1)}
.flip{z-index:2;background:#fff;mix-blend-mode:difference;transition:opacity calc(var(--rt,.5s)*.65) cubic-bezier(.45,0,.25,1) calc(var(--rt,.5s)*.35)}
.card.is-lit .slot.pic{transform:none;transition:transform var(--dt,.8s) cubic-bezier(.16,1,.3,1)}
.card.is-lit .flip{opacity:0;transition:opacity calc(var(--dt,.8s)*.45) cubic-bezier(.16,1,.3,1)}
.card.is-lit .tone{opacity:0;transition:opacity calc(var(--dt,.8s)*.7) cubic-bezier(.16,1,.3,1) calc(var(--dt,.8s)*.3)}
.card.is-now :is(.slot.pic,.tone,.flip){transition:none}
.name{margin:12px 0 0;font-size:clamp(15px,calc(1.3*var(--u)),20px);font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.meta{margin:.3em 0 0;font-size:clamp(12px,calc(.95*var(--u)),14px);line-height:1.4;color:var(--muted,#6b6862);overflow-wrap:anywhere}
.badge{position:absolute;z-index:3;inset:0 auto auto 0;pointer-events:none}
.badge-face{display:inline-flex;align-items:center;gap:.5em;padding:.55em .95em;border-radius:999px;background:var(--badge,#171717);color:var(--badge-text,#e9e7e2);
  font-size:12px;font-weight:600;line-height:1.2;letter-spacing:.06em;white-space:nowrap;opacity:0;transform:scale(.6);transform-origin:0 100%;
  transition:transform ${POP}ms cubic-bezier(.3,.8,.3,1),opacity ${POP - 50}ms linear}
.badge-face::after{content:"\\2197";font-size:1.15em;line-height:1}
.to-left .badge-face{transform-origin:100% 100%}
.to-below .badge-face{transform-origin:0 0}
.to-left.to-below .badge-face{transform-origin:100% 0}
.badge.is-on .badge-face{opacity:1;transform:none}
.badge-text{opacity:0;transition:opacity .12s linear}
.badge.is-on .badge-text{opacity:1;transition-delay:.08s}

.is-still .slot.pic{transform:none;transition:none}
.is-still .cell:nth-child(n){transform:none}
.chip{position:absolute;z-index:1;inset:10px 10px auto auto;max-inline-size:calc(100% - 20px);padding:.35em .8em;border-radius:999px;background:var(--badge,#171717);color:var(--badge-text,#e9e7e2);
  font-size:12px;font-weight:600;letter-spacing:.06em;overflow-wrap:anywhere}
`;
  function setup({ root, config, scope, reduced, motion, make, text, slot, ratio }) {
    const board = make("section", "board"), inner = make("div", "inner"), grid = make("ul", "grid");
    const word = String(config.badge ?? "").trim();
    if (config.heading || config.label) {
      const head = make("div", "head");
      if (config.heading) head.append(text("h2", "heading", "heading"));
      if (config.label) head.append(text("p", "label", "label"));
      inner.append(head);
    }
    const cards = [];
    SLOTS.forEach((path, index) => {
      const entry = config.cards?.[index];
      if (!entry?.name) return;
      const cell = make("li", "cell"), card = make("div", `card card-${index + 1}`), frame = make("div", "frame");
      const shape = ratio(path);
      if (shape) {
        frame.classList.add("follows");
        frame.style.setProperty("--r", shape.toFixed(4));
      }
      frame.append(slot(path, { className: "pic" }));
      if (!reduced) {
        const tone = make("span", "tone");
        tone.setAttribute("aria-hidden", "true");
        frame.append(tone);
        if (motion.invert !== false) {
          const flip = make("span", "flip");
          flip.setAttribute("aria-hidden", "true");
          frame.append(flip);
        }
      }
      card.append(frame, text("h3", "name", `cards.${index}.name`));
      if (entry.meta) card.append(text("p", "meta", `cards.${index}.meta`));
      cell.append(card);
      grid.append(cell);
      cards.push({ path, cell, card, frame, hover: false, focus: false, band: false });
    });
    inner.append(grid);
    board.append(inner);
    root.append(board);
    const layout = () => {
      const width = root.clientWidth, lanes = width >= THREE ? 3 : width >= TWO ? 2 : 1;
      board.classList.toggle("lanes-2", lanes === 2);
      board.classList.toggle("lanes-3", lanes === 3);
      const tall = lanes > 1 && !reduced && cards.length ? Math.max(...cards.map((item) => item.cell.offsetHeight)) : 0;
      board.style.setProperty("--drop", `${Math.round(tall * DROP)}px`);
      const bottom = cards.reduce((most, item) => Math.max(most, item.cell.getBoundingClientRect().bottom), -Infinity);
      board.style.setProperty("--tail", `${cards.length ? Math.max(0, Math.ceil(bottom - grid.getBoundingClientRect().bottom)) : 0}px`);
    };
    let queued = false;
    const sizes = new ResizeObserver(() => {
      if (queued) return;
      queued = true;
      scope.frame(() => {
        queued = false;
        layout();
      });
    });
    sizes.observe(root);
    scope.observe(sizes);
    if (reduced || !cards.length) {
      board.classList.add("is-still");
      if (word) for (const item of cards) item.frame.append(text("span", "chip", "badge"));
      layout();
      return { refresh: layout };
    }
    board.style.setProperty("--dt", `${motion.develop}s`);
    board.style.setProperty("--rt", `${motion.restore}s`);
    for (const item of cards) item.card.tabIndex = 0;
    layout();
    const badge = word ? make("div", "badge") : null;
    if (badge) {
      const face = make("span", "badge-face");
      face.append(text("span", "badge-text", "badge"));
      badge.setAttribute("aria-hidden", "true");
      badge.append(face);
      board.append(badge);
    }
    const spot = { x: 0, y: 0, wantX: 0, wantY: 0, cx: 0, cy: 0, mode: null, host: null, goneAt: -Infinity };
    const half = motion.follow * 1e3 / SETTLE;
    let stopLoop = null;
    const aim = () => {
      const w = badge.offsetWidth, h = badge.offsetHeight, area = board.getBoundingClientRect(), zoom = area.width / board.offsetWidth || 1;
      if (spot.mode === "park") {
        const box = spot.host.frame.getBoundingClientRect();
        spot.wantX = (box.right - area.left) / zoom - w - TUCK;
        spot.wantY = (box.top - area.top) / zoom + TUCK;
      } else {
        const x = (spot.cx - area.left) / zoom, y = (spot.cy - area.top) / zoom;
        const right = x + NEAR + w <= board.clientWidth, up = y - NEAR - h >= 0;
        spot.wantX = right ? x + NEAR : x - NEAR - w;
        spot.wantY = up ? y - NEAR - h : y + NEAR;
        badge.classList.toggle("to-left", !right);
        badge.classList.toggle("to-below", !up);
      }
      spot.wantX = clamp(spot.wantX, 0, Math.max(0, board.clientWidth - w));
      spot.wantY = clamp(spot.wantY, 0, Math.max(0, board.clientHeight - h));
    };
    const put = () => {
      badge.style.transform = `translate(${spot.x.toFixed(1)}px,${spot.y.toFixed(1)}px)`;
    };
    const tick = (_, delta) => {
      aim();
      spot.x = approach(spot.x, spot.wantX, delta, half);
      spot.y = approach(spot.y, spot.wantY, delta, half);
      const settled = Math.abs(spot.x - spot.wantX) < 0.3 && Math.abs(spot.y - spot.wantY) < 0.3;
      if (settled) {
        spot.x = spot.wantX;
        spot.y = spot.wantY;
      }
      put();
      if (settled) {
        stopLoop?.();
        stopLoop = null;
      }
    };
    const wake = () => {
      if (badge && spot.mode) stopLoop ??= scope.loop(tick);
    };
    const label = (mode, item) => {
      if (!badge) return;
      const was = spot.mode;
      spot.mode = mode;
      spot.host = item;
      if (!mode) {
        if (was) {
          badge.classList.remove("is-on");
          spot.goneAt = performance.now();
        }
        return;
      }
      if (!was) {
        if (performance.now() - spot.goneAt > POP) {
          aim();
          spot.x = spot.wantX;
          spot.y = spot.wantY;
          put();
        }
        badge.classList.add("is-on");
      }
      wake();
    };
    let pin = null, tapped = false;
    const sync = () => {
      for (const item of cards) item.card.classList.toggle("is-lit", item === pin || item.hover || item.focus || item.band);
      const hovered = cards.find((item) => item.hover), focused = cards.find((item) => item.focus);
      label(hovered ? "follow" : focused ? "park" : null, hovered || focused || null);
    };
    const unpin = () => {
      if (!pin) return;
      pin.card.classList.remove("is-now");
      pin = null;
    };
    const point = (event) => {
      spot.cx = event.clientX;
      spot.cy = event.clientY;
    };
    for (const item of cards) {
      scope.listen(item.card, "pointerenter", (event) => {
        if (event.pointerType === "touch") return;
        item.hover = true;
        point(event);
        sync();
      });
      scope.listen(item.card, "pointerleave", () => {
        if (!item.hover) return;
        item.hover = false;
        sync();
      });
      scope.listen(item.card, "pointerdown", (event) => {
        tapped = event.pointerType === "touch";
      });
      scope.listen(item.card, "focus", () => {
        if (!tapped && !item.card.matches(":focus-visible")) return;
        item.focus = true;
        unpin();
        sync();
      });
      scope.listen(item.card, "blur", () => {
        if (!item.focus) return;
        item.focus = false;
        sync();
      });
    }
    scope.listen(grid, "pointermove", (event) => {
      if (event.pointerType === "touch") return;
      point(event);
      if (pin) {
        unpin();
        sync();
      }
      wake();
    });
    scope.listen(window, "scroll", () => {
      if (spot.mode) wake();
    }, { passive: true });
    const band = motion.band === "always" || motion.band === "touch" && matchMedia("(hover: none)").matches;
    if (band) {
      for (const item of cards) {
        whenInView(scope, item.frame, {
          amount: 0.01,
          once: false,
          margin: BAND,
          enter: () => {
            item.band = true;
            sync();
          },
          leave: () => {
            item.band = false;
            sync();
          }
        });
      }
    }
    return {
      refresh: layout,
      reveal(path) {
        const item = cards.find((entry) => entry.path === path);
        if (!item) return;
        unpin();
        pin = item;
        item.card.classList.add("is-now");
        sync();
        item.frame.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      }
    };
  }

  // components/negative-develop-hover-cards/src/index.js
  var defaults = {
    "heading": "Selected work",
    "label": "2019 – 2026",
    "badge": "View",
    "cards": [
      {
        "name": "Harbour Lane",
        "meta": "Identity · 2026"
      },
      {
        "name": "Field Notes",
        "meta": "Editorial · 2025"
      },
      {
        "name": "Common Ground",
        "meta": "Website · 2025"
      },
      {
        "name": "Low Tide",
        "meta": "Packaging · 2024"
      },
      {
        "name": "North Room",
        "meta": "Interiors · 2023"
      },
      {
        "name": "Small Hours",
        "meta": "Campaign · 2022"
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22960%22%20viewBox%3D%220%200%201200%20960%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22672%22%20width%3D%221200%22%20height%3D%22288%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20427.2%20288%20L%20580.8%20288%20C%20600%20384%2C%20715.2%20441.6%2C%20696%20576%20C%20676.8%20672%2C%20600%20710.4%2C%20504%20710.4%20C%20408%20710.4%2C%20331.20000000000005%20672%2C%20312%20576%20C%20292.8%20441.6%2C%20408%20384%2C%20427.2%20288%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20720%20614.4%20L%201008%20614.4%20C%20996%20691.1999999999999%2C%20936%20720%2C%20864%20720%20C%20792%20720%2C%20732%20691.1999999999999%2C%20720%20614.4%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%229.6%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22230.39999999999998%22%20r%3D%2296%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22960%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#e9e7e2",
      "text": "#171717",
      "muted": "#6b6862",
      "frame": "#cfccc4",
      "badge": "#171717",
      "badgeText": "#e9e7e2"
    },
    "motion": {
      "develop": 0.8,
      "restore": 0.5,
      "follow": 0.3,
      "invert": true,
      "band": "touch"
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-negative-develop-hover-cards",
    defaults,
    fields: [{ "path": "heading", "maxLength": 60 }, { "path": "label", "maxLength": 40 }, { "path": "badge", "maxLength": 16 }, { "path": "cards.0.name", "maxLength": 48 }, { "path": "cards.0.meta", "maxLength": 60 }, { "path": "cards.1.name", "maxLength": 48 }, { "path": "cards.1.meta", "maxLength": 60 }, { "path": "cards.2.name", "maxLength": 48 }, { "path": "cards.2.meta", "maxLength": 60 }, { "path": "cards.3.name", "maxLength": 48 }, { "path": "cards.3.meta", "maxLength": 60 }, { "path": "cards.4.name", "maxLength": 48 }, { "path": "cards.4.meta", "maxLength": 60 }, { "path": "cards.5.name", "maxLength": 48 }, { "path": "cards.5.meta", "maxLength": 60 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1200, "height": 960, "fit": "cover", "resize": true }, { "path": "media.1", "width": 1200, "height": 960, "fit": "cover", "resize": true }, { "path": "media.2", "width": 1200, "height": 960, "fit": "cover", "resize": true }, { "path": "media.3", "width": 1200, "height": 960, "fit": "cover", "resize": true }, { "path": "media.4", "width": 1200, "height": 960, "fit": "cover", "resize": true }, { "path": "media.5", "width": 1200, "height": 960, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.develop", "type": "range", "min": 0.3, "max": 2 }, { "path": "motion.restore", "type": "range", "min": 0.2, "max": 2 }, { "path": "motion.follow", "type": "range", "min": 0.05, "max": 1.2 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
