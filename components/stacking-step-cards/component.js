/*! stacking-step-cards · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var StackingStepCards = (() => {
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

  // components/stacking-step-cards/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/stacking-step-cards/src/runtime/scope.js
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

  // components/stacking-step-cards/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/stacking-step-cards/src/runtime/media.js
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

  // components/stacking-step-cards/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/stacking-step-cards/src/runtime/form.js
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

  // components/stacking-step-cards/src/runtime/element.js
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

  // components/stacking-step-cards/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/stacking-step-cards/src/runtime/scroll-progress.js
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

  // components/stacking-step-cards/src/effect.js
  var COUNT = 4;
  var PATHS = Array.from({ length: COUNT }, (_, index) => `media.${index}`);
  var DEEPER = 0.3;
  var two = (number) => String(number).padStart(2, "0");
  var stepAt = (config, index) => config.steps?.[index] || { title: "", text: "" };
  var css = `
.root{container-type:inline-size}
.deck{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);--tab:52px;--tall:680px;--edge:clamp(14px,calc(2*var(--u)),28px);position:relative;padding:clamp(48px,calc(9*var(--u)),130px) var(--gutter) clamp(40px,calc(7*var(--u)),100px);background:var(--ground,#111317);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.deck{--u:1cqw}}
.head{padding-block-end:clamp(28px,calc(5*var(--u)),72px)}
.kicker{margin:0 0 .8em;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;color:var(--accent,#f2b84b);overflow-wrap:anywhere}
.heading{margin:0;max-inline-size:16em;font-size:clamp(34px,calc(6*var(--u)),104px);font-weight:800;line-height:1.06;letter-spacing:-.02em;overflow-wrap:anywhere}
.pile{position:relative;margin:0;padding:0;list-style:none}
.card{position:relative;display:flex;flex-direction:column;border-radius:clamp(12px,calc(1.6*var(--u)),22px);overflow:hidden}
.deck:not(.is-still) .card{position:sticky;inset-block-start:calc(var(--top,20px) + var(--i,0)*var(--tab));
  block-size:max(320px,min(var(--tall),calc(100vh - var(--top,20px) - (var(--n,4) - 1)*var(--tab) - 28px)));
  block-size:max(320px,min(var(--tall),calc(100svh - var(--top,20px) - (var(--n,4) - 1)*var(--tab) - 28px)));
  margin-block-end:calc(var(--gap,10)*1vh + (var(--n,4) - 1 - var(--i,0))*var(--tab));
  margin-block-end:calc(var(--gap,10)*1svh + (var(--n,4) - 1 - var(--i,0))*var(--tab));
  transform-origin:50% 0;will-change:transform}
.deck:not(.is-still) .pile::after{content:"";display:block;block-size:18vh;block-size:18svh}
.tone-0{background:var(--paper,#ece9e1);color:var(--ink,#14161a)}
.tone-1{background:var(--accent,#f2b84b);color:var(--ink,#14161a)}
.tone-2{background:var(--slate,#2a2e36);color:var(--text,#f5f4f0)}
.tone-3{background:var(--tint,#c5d3cc);color:var(--ink,#14161a)}
.tab{flex:none;display:flex;align-items:center;gap:.9em;block-size:var(--tab);padding-inline:var(--edge);font-size:clamp(17px,calc(1.9*var(--u)),26px);font-weight:700;line-height:1.3}
.no{flex:none}
.name{flex:1 1 auto;min-inline-size:0;margin:0;font:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.words{display:flex;flex-direction:column;justify-content:space-between;gap:16px;min-inline-size:0;min-block-size:0;padding-block-start:clamp(4px,calc(1*var(--u)),16px)}
.of{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em}
.body{flex:1 1 auto;min-block-size:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);grid-template-rows:minmax(0,1fr);gap:clamp(16px,calc(2.4*var(--u)),40px);padding:10px var(--edge) var(--edge)}
.text{margin:0;max-inline-size:22em;font-size:clamp(18px,calc(2.1*var(--u)),34px);font-weight:600;line-height:1.3;overflow-wrap:anywhere}
.slot.pic{min-block-size:0;border-radius:clamp(8px,calc(1*var(--u)),14px)}
.shade{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}
.is-still .card{margin-block-end:clamp(14px,calc(2*var(--u)),24px)}
.is-still .body{grid-template-rows:auto}
.is-still .slot.pic{aspect-ratio:6/5}
@media (max-width:760px){
.deck{--tab:44px;--tall:600px}
.body{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
.is-still .body{grid-template-rows:auto auto}
}
@container (max-width:760px){
.deck{--tab:44px;--tall:600px}
.body{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
.is-still .body{grid-template-rows:auto auto}
}
`;
  function setup({ root, config, scope, reduced, motion, make, text, slot }) {
    const deck = make("section", reduced ? "deck is-still" : "deck"), pile = make("ol", "pile");
    if (config.label || config.heading) {
      const head = make("div", "head");
      if (config.label) head.append(text("p", "kicker", "label"));
      if (config.heading) head.append(text("h2", "heading", "heading"));
      deck.append(head);
    }
    const steps = PATHS.map((path, index) => ({ path, index, title: stepAt(config, index).title, text: stepAt(config, index).text })).filter((step) => step.title || step.text);
    const cards = steps.map((step, order) => {
      const box = make("li", `card tone-${order % 4}`), tab = make("div", "tab"), body = make("div", "body"), words = make("div", "words");
      box.style.setProperty("--i", String(order));
      tab.append(make("span", "no", two(order + 1)), text("h3", "name", `steps.${step.index}.title`));
      words.append(text("p", "text", `steps.${step.index}.text`), make("p", "of", `${two(order + 1)} / ${two(steps.length)}`));
      body.append(words, slot(step.path, { className: "pic" }));
      box.append(tab, body);
      pile.append(box);
      return { path: step.path, box, shade: null, rest: 0, scale: 1, dark: 0 };
    });
    deck.style.setProperty("--n", String(Math.max(1, cards.length)));
    deck.style.setProperty("--top", `${motion.offset}px`);
    deck.style.setProperty("--gap", String(motion.gap * 100));
    deck.append(pile);
    root.append(deck);
    if (reduced || !cards.length) return {};
    for (const card of cards) {
      card.shade = make("i", "shade");
      card.box.append(card.shade);
    }
    const measure = () => {
      for (const card of cards) card.rest = parseFloat(getComputedStyle(card.box).top) || 0;
    };
    const update = () => {
      const tall = window.innerHeight;
      const arrived = cards.map((card, order) => order ? clamp((tall - card.box.getBoundingClientRect().top) / Math.max(1, tall - card.rest)) : 0);
      let above = 0;
      for (let order = cards.length - 1; order >= 0; order--) {
        const card = cards[order];
        const scale = 1 - motion.shrink * above, dark = motion.dim * (Math.min(above, 1) + DEEPER * Math.max(0, above - 1));
        if (scale !== card.scale) {
          card.scale = scale;
          card.box.style.transform = scale === 1 ? "" : `scale(${scale.toFixed(4)})`;
        }
        if (dark !== card.dark) {
          card.dark = dark;
          card.shade.style.opacity = dark.toFixed(3);
        }
        above += arrived[order];
      }
    };
    measure();
    passProgress(scope, deck, update);
    const sizes = new ResizeObserver(() => {
      measure();
      update();
    });
    sizes.observe(deck);
    scope.observe(sizes);
    return {
      refresh() {
        measure();
        update();
      },
      reveal(path) {
        const order = cards.findIndex((card) => card.path === path);
        if (order < 0) return;
        let natural = pile.getBoundingClientRect().top + window.scrollY;
        for (const card of cards.slice(0, order)) natural += card.box.offsetHeight + parseFloat(getComputedStyle(card.box).marginBottom);
        window.scrollTo({ top: natural - cards[order].rest, behavior: "instant" });
        update();
      }
    };
  }

  // components/stacking-step-cards/src/index.js
  var defaults = {
    "label": "How it works",
    "heading": "Four steps, no surprises",
    "steps": [
      {
        "title": "Listen",
        "text": "A first call to understand what you sell, who buys it and what has to be true when we're done."
      },
      {
        "title": "Sketch",
        "text": "Rough directions on paper and in the browser, so you can react to something real early."
      },
      {
        "title": "Build",
        "text": "We make the chosen direction properly: copy, pictures, motion and the small details."
      },
      {
        "title": "Launch",
        "text": "We ship it, check it on real phones and stay around for the first few weeks."
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22700%22%20width%3D%221200%22%20height%3D%22300%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20424%20300%20L%20584%20300%20C%20604%20400%2C%20724%20460%2C%20704%20600%20C%20684%20700%2C%20604%20740%2C%20504%20740%20C%20404%20740%2C%20324%20700%2C%20304%20600%20C%20284%20460%2C%20404%20400%2C%20424%20300%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20640%20L%201008%20640%20C%20996%20720%2C%20936%20750%2C%20864%20750%20C%20792%20750%2C%20732%20720%2C%20720%20640%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22240%22%20r%3D%22100%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22700%22%20width%3D%221200%22%20height%3D%22300%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20424%20300%20L%20584%20300%20C%20604%20400%2C%20724%20460%2C%20704%20600%20C%20684%20700%2C%20604%20740%2C%20504%20740%20C%20404%20740%2C%20324%20700%2C%20304%20600%20C%20284%20460%2C%20404%20400%2C%20424%20300%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20640%20L%201008%20640%20C%20996%20720%2C%20936%20750%2C%20864%20750%20C%20792%20750%2C%20732%20720%2C%20720%20640%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22240%22%20r%3D%22100%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22700%22%20width%3D%221200%22%20height%3D%22300%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20424%20300%20L%20584%20300%20C%20604%20400%2C%20724%20460%2C%20704%20600%20C%20684%20700%2C%20604%20740%2C%20504%20740%20C%20404%20740%2C%20324%20700%2C%20304%20600%20C%20284%20460%2C%20404%20400%2C%20424%20300%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20720%20640%20L%201008%20640%20C%20996%20720%2C%20936%20750%2C%20864%20750%20C%20792%20750%2C%20732%20720%2C%20720%20640%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22240%22%20r%3D%22100%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221000%22%20viewBox%3D%220%200%201200%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22700%22%20width%3D%221200%22%20height%3D%22300%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20424%20300%20L%20584%20300%20C%20604%20400%2C%20724%20460%2C%20704%20600%20C%20684%20700%2C%20604%20740%2C%20504%20740%20C%20404%20740%2C%20324%20700%2C%20304%20600%20C%20284%20460%2C%20404%20400%2C%20424%20300%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20720%20640%20L%201008%20640%20C%20996%20720%2C%20936%20750%2C%20864%20750%20C%20792%20750%2C%20732%20720%2C%20720%20640%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%2210%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22240%22%20r%3D%22100%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#111317",
      "text": "#f5f4f0",
      "accent": "#f2b84b",
      "ink": "#14161a",
      "paper": "#ece9e1",
      "slate": "#2a2e36",
      "tint": "#c5d3cc"
    },
    "motion": {
      "gap": 0.2,
      "shrink": 0.04,
      "dim": 0.28,
      "offset": 20
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-stacking-step-cards",
    defaults,
    fields: [{ "path": "label", "maxLength": 60 }, { "path": "heading", "maxLength": 48 }, { "path": "steps.0.title", "maxLength": 28 }, { "path": "steps.0.text", "maxLength": 240 }, { "path": "steps.1.title", "maxLength": 28 }, { "path": "steps.1.text", "maxLength": 240 }, { "path": "steps.2.title", "maxLength": 28 }, { "path": "steps.2.text", "maxLength": 240 }, { "path": "steps.3.title", "maxLength": 28 }, { "path": "steps.3.text", "maxLength": 240 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1200, "height": 1e3, "fit": "cover" }, { "path": "media.1", "width": 1200, "height": 1e3, "fit": "cover" }, { "path": "media.2", "width": 1200, "height": 1e3, "fit": "cover" }, { "path": "media.3", "width": 1200, "height": 1e3, "fit": "cover" }],
    motions: [{ "path": "motion.gap", "type": "range", "min": 0, "max": 0.6 }, { "path": "motion.shrink", "type": "range", "min": 0, "max": 0.1 }, { "path": "motion.dim", "type": "range", "min": 0, "max": 0.6 }, { "path": "motion.offset", "type": "range", "min": 0, "max": 200 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
