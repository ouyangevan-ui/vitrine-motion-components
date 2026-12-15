/*! heading-ink-flips-under-rising-panel · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var HeadingInkFlipsUnderRisingPanel = (() => {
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

  // components/heading-ink-flips-under-rising-panel/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/heading-ink-flips-under-rising-panel/src/runtime/scope.js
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

  // components/heading-ink-flips-under-rising-panel/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/heading-ink-flips-under-rising-panel/src/runtime/media.js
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

  // components/heading-ink-flips-under-rising-panel/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/heading-ink-flips-under-rising-panel/src/runtime/form.js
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

  // components/heading-ink-flips-under-rising-panel/src/runtime/element.js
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

  // components/heading-ink-flips-under-rising-panel/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/heading-ink-flips-under-rising-panel/src/runtime/scroll-progress.js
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

  // components/heading-ink-flips-under-rising-panel/src/effect.js
  var NARROW = 760;
  var css = `
.root{container-type:inline-size}
.track{--u:1vw;position:relative}
@supports (width:1cqw){.track{--u:1cqw}}
.track{--gutter:clamp(18px,calc(4*var(--u)),60px);--pad:max(40px,calc(var(--hold,.12)*100vh))}
.hero{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;min-block-size:420px;overflow:hidden;overflow:clip;background:#222}
.hero>.slot.pic{position:absolute;inset:0;transform-origin:50% 60%}
.fade{position:absolute;inset:auto 0 0;block-size:55%;background:linear-gradient(to top,rgb(0 0 0/.45),rgb(0 0 0/0));pointer-events:none}
.shade{position:absolute;inset:0;background:var(--shade,#000);opacity:0;pointer-events:none}
.title{margin:0;max-inline-size:min(12em,100%);font-size:clamp(40px,calc(6.2*var(--u)),100px);font-weight:300;line-height:1.02;letter-spacing:-.015em;overflow-wrap:anywhere}
.hero>.light{position:absolute;left:var(--gutter);bottom:clamp(48px,12vh,140px);z-index:1;max-inline-size:min(12em,calc(100% - 2*var(--gutter)));color:var(--light,#fff)}
.panel{position:relative;z-index:1;min-block-size:100vh;min-block-size:100svh;padding:var(--pad) var(--gutter) clamp(56px,10vh,120px);background:var(--panel,#f3f1ec);color:var(--ink,#161616);overflow:hidden;overflow:clip}
.line{position:absolute;inset:0 0 auto;block-size:2px;background:var(--line,#b8915a);pointer-events:none}
.ink{color:var(--ink,#161616)}
.grid{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(28px,calc(5*var(--u)),96px);align-items:start;margin-block-start:clamp(24px,4vh,44px)}
.is-narrow .grid{grid-template-columns:minmax(0,1fr)}
.col{min-inline-size:0}
.sub{margin:0;font-size:clamp(20px,calc(2*var(--u)),30px);font-weight:400;line-height:1.25;overflow-wrap:anywhere}
.text{margin:clamp(14px,2vh,22px) 0 0;max-inline-size:34em;font-size:clamp(15px,calc(1.15*var(--u)),18px);line-height:1.65;overflow-wrap:anywhere}
.side{margin:0;min-inline-size:0}
.side>.slot{inline-size:100%;border-radius:2px}
.side>.slot:not(.follows-asset){aspect-ratio:4/5}
.side.follows>.slot{inline-size:min(100%,calc(100% * 1.25 * var(--r)));margin-inline:auto}
.note{margin:10px 0 0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.04em;overflow-wrap:anywhere}

.is-still .hero{position:relative}
.is-still .grid{margin-block-start:0}
`;
  function setup({ root, config, scope, reduced, motion, make, text, mark, slot, ratio }) {
    const track = make("section", "track"), hero = make("div", "hero"), panel = make("div", "panel");
    track.style.setProperty("--hold", String(motion.hold ?? 0.12));
    const picture = slot("media.0", { className: "pic" }), fade = make("i", "fade"), shade = make("i", "shade");
    fade.setAttribute("aria-hidden", "true");
    shade.setAttribute("aria-hidden", "true");
    hero.append(picture, fade, shade);
    const light = config.heading ? text("h2", "title light", "heading") : null;
    if (light) hero.append(light);
    let ink = null;
    if (light && !reduced) {
      ink = mark(make("p", "title ink", String(config.heading)), "heading");
      ink.setAttribute("aria-hidden", "true");
      panel.append(ink);
    }
    if (motion.line !== false) {
      const line = make("i", "line");
      line.setAttribute("aria-hidden", "true");
      panel.append(line);
    }
    const grid = make("div", "grid"), col = make("div", "col"), side = make("figure", "side");
    if (config.sub) col.append(text("p", "sub", "sub"));
    if (config.text) col.append(text("p", "text", "text"));
    const shape = ratio("media.1");
    if (shape) {
      side.classList.add("follows");
      side.style.setProperty("--r", shape.toFixed(4));
    }
    side.append(slot("media.1"));
    if (config.note) side.append(text("figcaption", "note", "note"));
    grid.append(col, side);
    panel.append(grid);
    track.append(hero, panel);
    root.append(track);
    const layout = () => track.classList.toggle("is-narrow", root.clientWidth < NARROW);
    layout();
    if (reduced) {
      track.classList.add("is-still");
      const sizes2 = new ResizeObserver(() => scope.frame(layout));
      sizes2.observe(root);
      scope.observe(sizes2);
      return { refresh: layout };
    }
    const shown = { ink: "", shade: "", pic: "" };
    const write = (node, key, prop, value) => {
      if (node && shown[key] !== value) {
        node.style[prop] = value;
        shown[key] = value;
      }
    };
    const render = () => {
      const view = window.innerHeight, top = panel.getBoundingClientRect().top;
      if (ink && light) {
        const lift = Math.min(0, light.getBoundingClientRect().top - (top + ink.offsetTop));
        write(ink, "ink", "transform", lift < -0.05 ? `translate(0,${lift.toFixed(2)}px)` : "none");
      }
      const covered = clamp((view - top) / view);
      write(shade, "shade", "opacity", (covered * motion.shade).toFixed(3));
      write(picture, "pic", "transform", covered > 0 ? `scale(${(1 + covered * (motion.zoom - 1)).toFixed(4)})` : "none");
    };
    const pass = passProgress(scope, track, render);
    render();
    const refresh = () => {
      layout();
      pass.refresh();
      for (const key of Object.keys(shown)) shown[key] = "";
      render();
    };
    const sizes = new ResizeObserver(() => scope.frame(refresh));
    sizes.observe(root);
    scope.observe(sizes);
    scope.listen(window, "resize", () => scope.frame(refresh));
    return {
      refresh,
      reveal(path) {
        if (path === "media.0") window.scrollTo({ top: track.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
        else side.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
        pass.refresh();
        render();
      }
    };
  }

  // components/heading-ink-flips-under-rising-panel/src/index.js
  var defaults = {
    "heading": "Built to be repaired",
    "sub": "Every part can be replaced",
    "text": "Our bikes are made from standard parts, so any local shop can fix them. We publish every drawing and sell every spare, because a bike you can repair is a bike you keep.",
    "note": "Workshop notes",
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221080%22%20viewBox%3D%220%200%201920%201080%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22842.4%22%20width%3D%221920%22%20height%3D%22237.6%22%20fill%3D%22%238fb0c9%22%20%2F%3E%3Ccircle%20cx%3D%22614.4%22%20cy%3D%22669.6%22%20r%3D%22172.8%22%20fill%3D%22none%22%20stroke%3D%22%23223142%22%20stroke-width%3D%2219.4%22%2F%3E%3Ccircle%20cx%3D%221305.6%22%20cy%3D%22669.6%22%20r%3D%22172.8%22%20fill%3D%22none%22%20stroke%3D%22%23223142%22%20stroke-width%3D%2219.4%22%2F%3E%3Cpath%20d%3D%22M%20614.4%20669.6%20L%20883.2%20453.6%20L%201190.4%20453.6%20L%201305.6%20669.6%20M%20883.2%20453.6%20L%20960%20669.6%20L%20614.4%20669.6%20M%20960%20669.6%20L%201190.4%20453.6%20M%20844.8%20388.8%20h%2086.4%20M%201190.4%20453.6%20L%201152%20367.2%20h%2064.8%22%20stroke%3D%22%23e2703a%22%20stroke-width%3D%2223.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Ccircle%20cx%3D%22984%22%20cy%3D%22600%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22951.8460969082653%22%20cy%3D%22720%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22864%22%20cy%3D%22807.8460969082653%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22840%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22624%22%20cy%3D%22807.8460969082653%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22536.1539030917347%22%20cy%3D%22720%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22504%22%20cy%3D%22600%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22536.1539030917347%22%20cy%3D%22480%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22623.9999999999999%22%20cy%3D%22392.1539030917348%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22360%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22864%22%20cy%3D%22392.1539030917347%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22951.8460969082653%22%20cy%3D%22479.9999999999999%22%20r%3D%2242%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22600%22%20r%3D%22240%22%20fill%3D%22%23e2703a%22%20%2F%3E%3Ccircle%20cx%3D%22744%22%20cy%3D%22600%22%20r%3D%2284%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3Crect%20x%3D%22180%22%20y%3D%22930%22%20width%3D%22720%22%20height%3D%2272%22%20rx%3D%2236%22%20fill%3D%22%23223142%22%20transform%3D%22rotate(-25%20540%20975)%22%2F%3E%3Ccircle%20cx%3D%22264%22%20cy%3D%221110%22%20r%3D%2284%22%20fill%3D%22%23223142%22%20%2F%3E%3Ccircle%20cx%3D%22264%22%20cy%3D%221110%22%20r%3D%2236%22%20fill%3D%22%23dbe7f0%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "light": "#ffffff",
      "ink": "#161616",
      "panel": "#f3f1ec",
      "line": "#b8915a",
      "shade": "#000000"
    },
    "motion": {
      "hold": 0.12,
      "shade": 0.45,
      "zoom": 1.06,
      "line": true
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-heading-ink-flips-under-rising-panel",
    defaults,
    fields: [{ "path": "heading", "maxLength": 60 }, { "path": "sub", "maxLength": 80 }, { "path": "text", "maxLength": 400 }, { "path": "note", "maxLength": 60 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1920, "height": 1080, "fit": "cover" }, { "path": "media.1", "width": 1200, "height": 1500, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.hold", "type": "range", "min": 0.04, "max": 0.3 }, { "path": "motion.shade", "type": "range", "min": 0, "max": 0.8 }, { "path": "motion.zoom", "type": "range", "min": 1, "max": 1.15 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
