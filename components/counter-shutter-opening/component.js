/*! counter-shutter-opening · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var CounterShutterOpening = (() => {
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

  // components/counter-shutter-opening/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/counter-shutter-opening/src/runtime/scope.js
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

  // components/counter-shutter-opening/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/counter-shutter-opening/src/runtime/media.js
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

  // components/counter-shutter-opening/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/counter-shutter-opening/src/runtime/form.js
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

  // components/counter-shutter-opening/src/runtime/element.js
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

  // components/counter-shutter-opening/src/runtime/in-view.js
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

  // components/counter-shutter-opening/src/runtime/ease.js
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
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
  var outExpo = (t) => t >= 1 ? 1 : 1 - 2 ** (-10 * t);

  // components/counter-shutter-opening/src/runtime/tween.js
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

  // components/counter-shutter-opening/src/effect.js
  var PATH = "media.0";
  var BURSTS = [[0, 0.3, 0, 38], [0.36, 0.66, 38, 79], [0.72, 1, 79, 100]];
  var BEAT = 0.12;
  var SLAT_WAIT = 0.14;
  var SLAT_GAP = 0.06;
  var PICTURE_SPAN = 1.6;
  var LINE_AT = 0.45;
  var LINE_GAP = 0.1;
  var LINE_SPAN = 0.9;
  var CAPTION_AT = 0.75;
  var CAPTION_SPAN = 0.7;
  var CELLS = 11;
  var css = `
.root{container-type:inline-size}
.scene{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);position:relative;display:flex;flex-direction:column;gap:clamp(40px,calc(10*var(--u)),160px);
  min-block-size:100vh;min-block-size:100svh;padding:clamp(18px,calc(3*var(--u)),40px) var(--gutter) clamp(24px,5vh,60px);overflow:hidden;
  background:var(--shutter,#14161a);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.scene{--u:1cqw}}
.backdrop,.backdrop .slot,.shade,.blind,.front,.front-face{position:absolute;inset:0}
.backdrop{will-change:transform}
.shade{background:linear-gradient(0deg,rgb(0 0 0/.74),rgb(0 0 0/.1) 56%,rgb(0 0 0/.3))}
.kicker{position:relative;z-index:4;margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;overflow-wrap:anywhere}
.words{position:relative;z-index:1;margin-block-start:auto}
.title{margin:0;font-size:clamp(34px,calc(7.6*var(--u)),132px);font-weight:800;line-height:1.04;letter-spacing:-.02em}
.line{display:block;overflow:hidden;padding-block:.08em .22em;margin-block:-.08em -.22em}
.line-b{color:var(--accent,#f2b84b)}
.rise{display:block;overflow-wrap:anywhere;will-change:transform}
.caption{margin:clamp(14px,calc(2*var(--u)),26px) 0 0;max-inline-size:44ch;font-size:clamp(15px,calc(1.2*var(--u)),19px);line-height:1.5;overflow-wrap:anywhere}
.blind{z-index:2;display:flex;padding-inline-end:1px}
.slat{flex:1 1 0;margin-inline-end:-1px;background:var(--accent,#f2b84b);will-change:transform}
.front{z-index:3;overflow:hidden;will-change:transform}
.front-face{background:var(--shutter,#14161a);will-change:transform}
.counter{position:absolute;inset-inline-start:var(--gutter);display:flex;
  inset-block-start:calc(min(100%,100vh) - 1em - clamp(22px,5vh,64px));inset-block-start:calc(min(100%,100svh) - 1em - clamp(22px,5vh,64px));
  font-size:clamp(88px,calc(27*var(--u)),400px);font-weight:800;line-height:1;letter-spacing:-.03em}
.reel{display:block;block-size:1em;inline-size:.62em;overflow:hidden}
.strip{display:block;will-change:transform}
.strip b{display:block;block-size:1em;font-weight:inherit;text-align:center}
.meter{position:absolute;inset-inline:0;inset-block-start:calc(min(100%,100vh) - 4px);inset-block-start:calc(min(100%,100svh) - 4px);block-size:4px;background:var(--accent,#f2b84b);transform-origin:0 50%}
.scene.is-open .blind,.scene.is-open .front{visibility:hidden}
`;
  function buildWords({ make, text, config }) {
    const words = make("div", "words"), title = make("h2", "title"), lines = [];
    ["titleA", "titleB"].forEach((path, index) => {
      if (!config[path]) return;
      const line = make("span", index ? "line line-b" : "line"), rise = text("span", "rise", path);
      line.append(rise);
      title.append(line);
      lines.push(rise);
    });
    const caption = config.caption ? text("p", "caption", "caption") : null;
    if (lines.length) words.append(title);
    if (caption) words.append(caption);
    return { words, lines, caption };
  }
  function countAt(u) {
    let value = 0;
    for (const [start, end, from, to] of BURSTS) {
      if (u < start) break;
      value = from + (to - from) * outCubic(Math.min(1, (u - start) / (end - start)));
    }
    return value;
  }
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, slot } = context;
    const scene = make("section", "scene"), backdrop = make("div", "backdrop");
    const { words, lines, caption } = buildWords(context);
    backdrop.append(slot(PATH));
    scene.append(backdrop, make("div", "shade"));
    if (config.kicker) scene.append(text("p", "kicker", "kicker"));
    scene.append(words);
    root.append(scene);
    if (reduced) return {};
    const blind = make("div", "blind"), front = make("div", "front"), face = make("div", "front-face");
    const slats = Array.from({ length: Math.round(motion.slats) }, () => make("span", "slat"));
    const counter = make("div", "counter"), meter = make("i", "meter");
    const strips = [0, 1, 2].map(() => {
      const reel = make("span", "reel"), strip = make("span", "strip");
      for (let cell = 0; cell < CELLS; cell++) strip.append(make("b", "", String(cell % 10)));
      reel.append(strip);
      counter.append(reel);
      return strip;
    });
    blind.setAttribute("aria-hidden", "true");
    front.setAttribute("aria-hidden", "true");
    blind.append(...slats);
    face.append(counter, meter);
    front.append(face);
    scene.append(blind, front);
    const count = motion.count, lift = motion.lift, liftAt = count + BEAT;
    const total = liftAt + lift * Math.max(1 + SLAT_WAIT + SLAT_GAP * (slats.length - 1), PICTURE_SPAN, LINE_AT + LINE_GAP * Math.max(0, lines.length - 1) + LINE_SPAN, CAPTION_AT + CAPTION_SPAN);
    const roll = (strip, position) => {
      strip.style.transform = `translateY(${(-position * 100 / CELLS).toFixed(3)}%)`;
    };
    function render(seconds) {
      const value = countAt(Math.min(1, seconds / count));
      const ones = value % 10, tens = Math.floor(value / 10) % 10, hundreds = Math.floor(value / 100);
      roll(strips[2], ones);
      roll(strips[1], tens + Math.max(0, ones - 9));
      roll(strips[0], hundreds + Math.max(0, value % 100 - 99));
      meter.style.transform = `scaleX(${(value / 100).toFixed(4)})`;
      const since = (seconds - liftAt) / lift;
      const up = segment(since, 0, 1, inOutCubic) * 100;
      front.style.transform = `translateY(${(-up).toFixed(3)}%)`;
      face.style.transform = `translateY(${up.toFixed(3)}%)`;
      slats.forEach((slat, index) => {
        const start2 = SLAT_WAIT + SLAT_GAP * index;
        slat.style.transform = `translateY(${(-101 * segment(since, start2, start2 + 1, inOutCubic)).toFixed(3)}%)`;
      });
      backdrop.style.transform = `scale(${(1.12 - 0.12 * segment(since, 0, PICTURE_SPAN, outCubic)).toFixed(4)})`;
      lines.forEach((line, index) => {
        const start2 = LINE_AT + LINE_GAP * index;
        line.style.transform = `translateY(${(112 * (1 - segment(since, start2, start2 + LINE_SPAN, outExpo))).toFixed(2)}%)`;
      });
      if (caption) {
        const shown = segment(since, CAPTION_AT, CAPTION_AT + CAPTION_SPAN, outCubic);
        caption.style.opacity = shown.toFixed(3);
        caption.style.transform = `translateY(${(20 * (1 - shown)).toFixed(1)}px)`;
      }
    }
    const mark = (state) => {
      host.dataset.state = state;
      scene.classList.toggle("is-open", state === "open");
    };
    scope.add(() => {
      delete host.dataset.state;
    });
    let run = null;
    const finish = () => {
      render(total);
      mark("open");
    };
    const start = () => {
      if (run) return;
      mark("running");
      run = tween(scope, { from: 0, to: total, duration: total * 1e3, ease: linear, update: render, done: () => mark("open") });
    };
    render(0);
    mark("waiting");
    whenInView(scope, scene, { amount: 0.34, enter: start });
    whenInView(scope, scene, { amount: 0.01, margin: "0px 0px -50% 0px", enter: start });
    return {
      reveal() {
        if (run) run.finish();
        else {
          run = { finish() {
          } };
          finish();
        }
        scene.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      }
    };
  }

  // components/counter-shutter-opening/src/index.js
  var defaults = {
    "kicker": "Harbour Lane Studio · Since 2014",
    "titleA": "Quiet work,",
    "titleB": "made well",
    "caption": "A small design studio making identities, websites and printed things for people who care about the details.",
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221080%22%20viewBox%3D%220%200%201920%201080%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22768%22%20cy%3D%22388.8%22%20r%3D%22172.8%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20712.8000000000001%20C%20422.4%20561.6%2C%20806.4%20626.4%2C%201152%20691.2%20S%201689.6%20583.2%2C%201920%20648%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20864%20C%20576%20756%2C%201152%20972%2C%201920%20820.8%20L%201920%201080%20L%200%201080%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20960%201080%20C%20998.4000000000001%20993.6%2C%201113.6%20928.8%2C%201190.4%20885.5999999999999%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2227%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221080%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "shutter": "#14161a",
      "accent": "#f2b84b",
      "text": "#f5f4f0"
    },
    "motion": {
      "count": 1.9,
      "lift": 0.9,
      "slats": 5
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-counter-shutter-opening",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 80 }, { "path": "titleA", "maxLength": 48 }, { "path": "titleB", "maxLength": 48 }, { "path": "caption", "maxLength": 240 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1920, "height": 1080, "fit": "cover" }],
    motions: [{ "path": "motion.count", "type": "range", "min": 0.4, "max": 8 }, { "path": "motion.lift", "type": "range", "min": 0.3, "max": 4 }, { "path": "motion.slats", "type": "range", "min": 1, "max": 12 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
