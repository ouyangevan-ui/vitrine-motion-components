/*! fullscreen-rolling-numbers · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var FullscreenRollingNumbers = (() => {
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

  // components/fullscreen-rolling-numbers/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/fullscreen-rolling-numbers/src/runtime/scope.js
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

  // components/fullscreen-rolling-numbers/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/fullscreen-rolling-numbers/src/runtime/media.js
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

  // components/fullscreen-rolling-numbers/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/fullscreen-rolling-numbers/src/runtime/form.js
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

  // components/fullscreen-rolling-numbers/src/runtime/element.js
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

  // components/fullscreen-rolling-numbers/src/runtime/ease.js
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
  var outExpo = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t);
  var inOutSine = (t) => 0.5 - Math.cos(Math.PI * t) / 2;
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/fullscreen-rolling-numbers/src/runtime/scroll-progress.js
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

  // components/fullscreen-rolling-numbers/src/runtime/in-view.js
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

  // components/fullscreen-rolling-numbers/src/runtime/tween.js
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

  // components/fullscreen-rolling-numbers/src/effect.js
  var COUNT = 4;
  var PATHS = Array.from({ length: COUNT }, (_, index) => `media.${index}`);
  var HOLD = 0.2;
  var TAIL = 0.3;
  var SHOW = 0.55;
  var NEAR = 0.4;
  var LAG = 14;
  var DRIFT = 26;
  var STAGGER = 0.09;
  var CELLS = 11;
  var FOLLOW = 80;
  var NARROW = 760;
  var ASIDE = [8, 24, 12, 28];
  var DROP = [15, 11, 19, 13];
  var two = (number) => String(number).padStart(2, "0");
  var itemAt = (config, index) => config.items?.[index] || { value: "", label: "" };
  var shownItems = (config) => PATHS.map((path, index) => ({ path, index, value: itemAt(config, index).value, label: itemAt(config, index).label })).filter((item) => item.value || item.label);
  var css = `
.track{position:relative;block-size:calc(var(--screens,1)*100vh);block-size:calc(var(--screens,1)*100svh)}
.stage{position:sticky;inset-block-start:0;block-size:100vh;block-size:100svh;overflow:hidden;background:var(--ground,#111317)}
.root{container-type:inline-size}
.panel,.tile{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px)}
@supports (width:1cqw){.panel,.tile{--u:1cqw}}
.panel{position:absolute;inset:0;overflow:hidden}
.panel:not(.is-off){will-change:transform}
.panel.is-off{visibility:hidden}
.tone-0{background:var(--ground,#111317);color:var(--text,#f5f4f0)}
.tone-1{background:var(--accent,#f2b84b);color:var(--ink,#14161a)}
.tone-2{background:var(--paper,#ece9e1);color:var(--ink,#14161a)}
.tone-3{background:var(--ground,#111317);color:var(--accent,#f2b84b)}
.bar{display:flex;justify-content:space-between;gap:20px;margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em}
.panel .bar{position:absolute;z-index:2;inset-inline:var(--gutter);inset-block-start:clamp(18px,calc(3*var(--u)),40px)}
.kicker{min-inline-size:0;overflow-wrap:anywhere}
.page{margin-inline-start:auto;white-space:nowrap}
.slot.shot{inline-size:var(--wide);aspect-ratio:4/5;border-radius:clamp(4px,calc(.6*var(--u)),10px)}
.slot.shot.follows-asset{aspect-ratio:var(--asset-ratio);inline-size:min(var(--wide),calc(var(--wide) * 1.25 * var(--asset-ratio)))}
.panel .shot{position:absolute;inset-inline-end:calc(var(--aside,8)*1%);inset-block-start:calc(var(--drop,14)*1%);--wide:clamp(150px,calc(22*var(--u)),380px);will-change:transform}
.panel .sum{position:absolute;z-index:1;inset-inline:var(--gutter);inset-block-end:clamp(18px,4.5vh,52px);will-change:transform}
.what{margin:0 0 .5em;max-inline-size:26em;font-size:clamp(16px,calc(1.9*var(--u)),30px);font-weight:600;line-height:1.25;overflow-wrap:anywhere}
.figure{margin:0;font-weight:800;line-height:1}
.panel .figure{display:inline-flex;align-items:flex-end;font-size:clamp(96px,30vw,480px);white-space:nowrap}
.reel{display:block;block-size:1em;inline-size:var(--digit,.62em);overflow:hidden}
.strip,.strip b,.mark{display:block}
.strip b,.mark{block-size:1em;font-weight:inherit}
.strip b{text-align:center}
.mark{white-space:pre}
.gauge{position:absolute;visibility:hidden;font-size:100px;font-weight:800;line-height:1;white-space:nowrap}
.plain{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
.tile{display:flex;flex-direction:column;gap:clamp(14px,calc(2*var(--u)),28px);min-inline-size:0;padding:clamp(18px,calc(3*var(--u)),40px) var(--gutter) clamp(22px,calc(3.4*var(--u)),48px)}
.tile .shot{align-self:flex-end;--wide:clamp(110px,calc(14*var(--u)),220px)}
.tile .sum{margin-block-start:auto}
.tile .figure{font-size:clamp(56px,calc(11*var(--u)),190px);overflow-wrap:anywhere}
@media (max-width:760px){.panel .shot{inset-inline-end:6%;inset-block-start:10%;--wide:50%}}
@media (max-width:640px){.plain{grid-template-columns:minmax(0,1fr)}.tile .figure{font-size:clamp(56px,calc(24*var(--u)),190px)}}
@container (max-width:760px){.panel .shot{inset-inline-end:6%;inset-block-start:10%;--wide:50%}}
@container (max-width:640px){.plain{grid-template-columns:minmax(0,1fr)}.tile .figure{font-size:clamp(56px,calc(24*var(--u)),190px)}}
`;
  function buildPanel({ make, text, mark, slot, config }, item, order, total, rolling) {
    const box = make("article", `${rolling ? "panel" : "tile"} tone-${order % 4}`);
    const bar = make("p", "bar"), sum = make("div", "sum"), what = make("p", "what"), figure = make("p", "figure");
    const shot = slot(item.path, { className: "shot" }), reels = [];
    if (config.label) bar.append(text("span", "kicker", "label"));
    bar.append(make("span", "page", `${two(order + 1)} / ${two(total)}`));
    shot.style.setProperty("--aside", String(ASIDE[order % ASIDE.length]));
    shot.style.setProperty("--drop", String(DROP[order % DROP.length]));
    if (rolling) {
      figure.setAttribute("aria-hidden", "true");
      for (const sign of Array.from(item.value)) {
        if (!/[0-9]/.test(sign)) {
          figure.append(make("span", "mark", sign));
          continue;
        }
        const reel = make("span", "reel"), strip = make("span", "strip");
        for (let cell = 0; cell < CELLS; cell++) strip.append(make("b", "", String(cell % 10)));
        reel.append(strip);
        figure.append(reel);
        reels.push({ strip, digit: Number(sign), laps: reels.length + 1 });
      }
      what.append(make("span", "sr-only", `${item.value} `));
    } else figure.textContent = item.value;
    mark(figure, `items.${item.index}.value`);
    if (item.label) what.append(text("span", "", `items.${item.index}.label`));
    sum.append(what, figure);
    box.append(bar, shot, sum);
    return { path: item.path, box, sum, shot, figure, reels, off: null, run: null, rolled: false };
  }
  function still(context) {
    const { root, config, make } = context, items = shownItems(config), grid = make("section", "plain");
    items.forEach((item, order) => grid.append(buildPanel(context, item, order, items.length, false).box));
    root.append(grid);
    return {};
  }
  function moving(context) {
    const { root, config, scope, motion, make } = context, items = shownItems(config);
    const track = make("section", "track"), stage = make("div", "stage");
    const panels = items.map((item, order) => buildPanel(context, item, order, items.length, true));
    const steps = panels.length > 1 ? panels.length - 1 + TAIL : 0;
    track.style.setProperty("--screens", String(1 + steps * motion.length));
    const gauge = make("span", "gauge", "0");
    gauge.setAttribute("aria-hidden", "true");
    stage.append(...panels.map((panel) => panel.box), gauge);
    track.append(stage);
    root.append(track);
    function arrange() {
      const wide = stage.clientWidth, tall = stage.clientHeight;
      const cap = Math.min(wide * (wide < NARROW ? 0.5 : 0.36), tall * 0.56, 680);
      const digit = gauge.getBoundingClientRect().width / 100;
      if (digit > 0.3) stage.style.setProperty("--digit", `${(digit * 1.04).toFixed(4)}em`);
      for (const panel of panels) {
        panel.figure.style.fontSize = "100px";
        const natural = panel.figure.getBoundingClientRect().width;
        const fitted = natural > 0 ? panel.sum.clientWidth * 100 / natural : cap;
        panel.figure.style.fontSize = `${(Math.floor(Math.max(32, Math.min(cap, fitted)) * 10) / 10).toFixed(1)}px`;
      }
    }
    const place = (panel, time) => {
      panel.reels.forEach((reel, nth) => {
        const turned = (reel.laps * 10 + reel.digit) * segment(time, nth * STAGGER, nth * STAGGER + 1, outExpo);
        reel.strip.style.transform = `translateY(${(-(turned % 10) * 100 / CELLS).toFixed(3)}%)`;
      });
    };
    const state = (panel, value) => {
      panel.box.dataset.roll = value;
    };
    const play = (panel) => {
      if (panel.run || panel.rolled) return;
      const span = 1 + STAGGER * Math.max(0, panel.reels.length - 1);
      state(panel, "run");
      panel.run = tween(scope, {
        from: 0,
        to: span,
        duration: span * motion.roll * 1e3,
        ease: linear,
        update: (time) => place(panel, time),
        done: () => {
          panel.run = null;
          panel.rolled = true;
          state(panel, "done");
        }
      });
    };
    const rewind = (panel) => {
      if (!panel.run && !panel.rolled) return;
      panel.run?.cancel();
      panel.run = null;
      panel.rolled = false;
      place(panel, 0);
      state(panel, "wait");
    };
    const slide = new Array(panels.length + 1).fill(0);
    let present = false, close = false;
    const judge = () => {
      panels.forEach((panel, index) => {
        const entered = slide[index], covered = slide[index + 1];
        if (!present || entered <= 0 || covered >= 1) rewind(panel);
        else if (close && entered >= SHOW && covered <= 1 - SHOW) play(panel);
      });
    };
    function render(progress) {
      const at = progress * steps;
      panels.forEach((_, index) => {
        slide[index] = index ? segment(at - (index - 1), HOLD, 1, inOutSine) : 1;
      });
      panels.forEach((panel, index) => {
        const entered = slide[index], covered = slide[index + 1], off = entered <= 0 || covered >= 1;
        if (off !== panel.off) {
          panel.off = off;
          panel.box.classList.toggle("is-off", off);
        }
        if (off) return;
        panel.box.style.transform = `translate3d(${((1 - entered - motion.recede * covered) * 100).toFixed(3)}%,0,0)`;
        panel.sum.style.transform = `translate3d(${((1 - entered) * LAG).toFixed(3)}%,0,0)`;
        panel.shot.style.transform = `translate3d(0,${((1 - entered - covered) * DRIFT).toFixed(3)}%,0)`;
      });
      judge();
    }
    for (const panel of panels) {
      place(panel, 0);
      state(panel, "wait");
    }
    arrange();
    const pin = pinProgress(scope, track, render, { smooth: FOLLOW, stage });
    whenInView(scope, stage, { amount: 0.01, once: false, enter: () => {
      present = true;
      judge();
    }, leave: () => {
      present = false;
      close = false;
      judge();
    } });
    whenInView(scope, stage, { amount: NEAR, once: false, enter: () => {
      present = true;
      close = true;
      judge();
    }, leave: () => {
      close = false;
    } });
    let known = `${stage.clientWidth}x${stage.clientHeight}`;
    const sizeWatch = new ResizeObserver(() => {
      const now = `${stage.clientWidth}x${stage.clientHeight}`;
      if (now === known) return;
      known = now;
      arrange();
    });
    sizeWatch.observe(stage);
    scope.observe(sizeWatch);
    return {
      refresh: arrange,
      reveal(path) {
        const order = panels.findIndex((panel) => panel.path === path);
        if (order < 0) return;
        const box = track.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + box.top + (steps ? order / steps : 0) * (box.height - stage.offsetHeight), behavior: "instant" });
        pin.refresh();
      }
    };
  }
  var setup = (context) => context.reduced ? still(context) : moving(context);

  // components/fullscreen-rolling-numbers/src/index.js
  var defaults = {
    "label": "A year in numbers",
    "items": [
      {
        "value": "128",
        "label": "Projects shipped for small teams and founders."
      },
      {
        "value": "36",
        "label": "Cities our clients work from."
      },
      {
        "value": "4.8",
        "label": "Average rating from clients after launch."
      },
      {
        "value": "97%",
        "label": "Clients who came back for a second project."
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20144%201000%20C%20160%20700%2C%20320%20600%2C%20496%20600%20C%20672%20600%2C%20832%20700%2C%20848%201000%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20x%3D%22442.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%231c2312%22%2F%3E%3Ccircle%20cx%3D%22496%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%231c2312%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2016%201000%20C%2032%20700%2C%20192%20600%2C%20368%20600%20C%20544%20600%2C%20704%20700%2C%20720%201000%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20x%3D%22314.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%232a2e36%22%2F%3E%3Ccircle%20cx%3D%22368%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%232a2e36%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%2080%201000%20C%2096%20700%2C%20256%20600%2C%20432%20600%20C%20608%20600%2C%20768%20700%2C%20784%201000%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20x%3D%22378.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%2314161a%22%2F%3E%3Ccircle%20cx%3D%22432%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%2314161a%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22656%22%20cy%3D%22160%22%20r%3D%2296%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M%20144%201000%20C%20160%20700%2C%20320%20600%2C%20496%20600%20C%20672%20600%2C%20832%20700%2C%20848%201000%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20x%3D%22442.24%22%20y%3D%22500%22%20width%3D%22107.52%22%20height%3D%22120%22%20rx%3D%2238.4%22%20fill%3D%22%233b3a36%22%2F%3E%3Ccircle%20cx%3D%22496%22%20cy%3D%22420%22%20r%3D%22128%22%20fill%3D%22%233b3a36%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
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
      "paper": "#ece9e1"
    },
    "motion": {
      "length": 1,
      "roll": 1.8,
      "recede": 0.3
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-fullscreen-rolling-numbers",
    defaults,
    fields: [{ "path": "label", "maxLength": 60 }, { "path": "items.0.value", "maxLength": 12 }, { "path": "items.0.label", "maxLength": 80 }, { "path": "items.1.value", "maxLength": 12 }, { "path": "items.1.label", "maxLength": 80 }, { "path": "items.2.value", "maxLength": 12 }, { "path": "items.2.label", "maxLength": 80 }, { "path": "items.3.value", "maxLength": 12 }, { "path": "items.3.label", "maxLength": 80 }],
    links: [],
    slots: [{ "path": "media.0", "width": 800, "height": 1e3, "fit": "cover", "resize": true }, { "path": "media.1", "width": 800, "height": 1e3, "fit": "cover", "resize": true }, { "path": "media.2", "width": 800, "height": 1e3, "fit": "cover", "resize": true }, { "path": "media.3", "width": 800, "height": 1e3, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.length", "type": "range", "min": 0.5, "max": 2.5 }, { "path": "motion.roll", "type": "range", "min": 0.6, "max": 4 }, { "path": "motion.recede", "type": "range", "min": 0, "max": 1 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
