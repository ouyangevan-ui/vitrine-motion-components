/*! spread-letters-wordmark-opening · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SpreadLettersWordmarkOpening = (() => {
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

  // components/spread-letters-wordmark-opening/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/spread-letters-wordmark-opening/src/runtime/scope.js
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

  // components/spread-letters-wordmark-opening/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/spread-letters-wordmark-opening/src/runtime/media.js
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

  // components/spread-letters-wordmark-opening/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/spread-letters-wordmark-opening/src/runtime/form.js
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

  // components/spread-letters-wordmark-opening/src/runtime/element.js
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

  // components/spread-letters-wordmark-opening/src/runtime/in-view.js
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

  // components/spread-letters-wordmark-opening/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  var outQuad = (t) => 1 - (1 - t) * (1 - t);
  var outCubic = (t) => 1 - (1 - t) ** 3;

  // components/spread-letters-wordmark-opening/src/effect.js
  var NARROW = 760;
  var START = 0.1;
  var FADE = 0.3;
  var HOLD = 0.4;
  var WAIT = 1.5;
  var SHOW = 1.2;
  var ZOOM = 1.6;
  var css = `
.stage{position:relative;overflow:hidden;overflow:clip;block-size:100vh;min-block-size:480px;background:var(--ground,#f2f1ee);color:var(--text,#141414);container-type:inline-size}
@supports (height:100svh){.stage{block-size:100svh}}
.slot.pic{position:absolute;inset:0;opacity:0}
.veil{position:absolute;inset:0;background:var(--ground,#f2f1ee);pointer-events:none}
.mark{position:absolute;inset:0 auto auto 0;margin:0;font-size:var(--size,200px);font-weight:500;line-height:1;letter-spacing:0;white-space:nowrap}
.glyph{position:absolute;inset:0 auto auto 0;display:inline-block}
.label,.text{position:absolute;margin:0;overflow-wrap:anywhere}
.label{color:var(--accent,#5a6b7d);font-size:clamp(12px,1vw,15px);font-weight:600;letter-spacing:.12em;line-height:1.5}
.text{font-size:clamp(14px,1.2vw,18px);line-height:1.6}
@supports (width:1cqw){.label{font-size:clamp(12px,1cqw,15px)}.text{font-size:clamp(14px,1.2cqw,18px)}}
`;
  var px = (value) => `${value.toFixed(1)}px`;
  function setup({ host, root, config, scope, reduced, motion, make, text, mark, slot }) {
    const stage = make("section", "stage"), picture = slot("media.0", { className: "pic" }), veil = make("div", "veil");
    const title = make("h2", "mark"), row = make("span", "glyphs"), letters = Array.from(config.mark || "").filter((letter) => letter.trim());
    const glyphs = letters.map((letter) => make("span", "glyph", letter));
    row.setAttribute("aria-hidden", "true");
    row.append(...glyphs);
    mark(row, "mark");
    title.append(make("span", "sr-only", config.mark || ""), row);
    const label = config.label ? text("p", "label", "label") : null, note = config.text ? text("p", "text", "text") : null;
    const lines = [label, note].filter(Boolean);
    stage.append(picture, veil, title, ...lines);
    root.append(stage);
    veil.style.opacity = String(clamp(motion.veil, 0, 0.8));
    let geo = null;
    const spread = motion.spread, origin = clamp(motion.origin, 0, 1);
    const lay = () => {
      const W = stage.clientWidth, H = stage.clientHeight;
      if (!W || !H) return;
      const slim = W < NARROW, edge = Math.max(16, 0.015 * W), room = W - 2 * edge, count = glyphs.length;
      const base = slim ? 0.24 * W : Math.min(0.15 * W, 0.26 * H);
      const measure = (size2) => {
        title.style.setProperty("--size", px(size2));
        return glyphs.map((node) => node.getBoundingClientRect().width || node.offsetWidth);
      };
      let size = base, widths = measure(size);
      const need = widths.reduce((sum, width) => sum + width, 0) + Math.max(0, count - 1) * 0.15 * size;
      if (need > room) {
        size = Math.floor(base * room / need);
        widths = measure(size);
      }
      const total2 = widths.reduce((sum, width) => sum + width, 0), gap = count > 1 ? (room - total2) / (count - 1) : 0;
      let x = count > 1 ? edge : (W - total2) / 2;
      const ends = widths.map((width) => {
        const at = x;
        x += width + gap;
        return at;
      });
      const widest = Math.max(1, ...widths), centre = lerp(-0.6 * widest, W + 0.6 * widest, origin);
      const starts = widths.map((width) => centre - width / 2);
      const far = Math.max(1, ...ends.map((end, index) => Math.abs(end - starts[index])));
      const times = ends.map((end, index) => spread * (0.55 + 0.45 * Math.sqrt(Math.abs(end - starts[index]) / far)));
      title.style.top = px(H / 2 - size / 2);
      if (label) Object.assign(label.style, { left: px(edge), top: px(Math.max(edge, 0.05 * H)), maxWidth: px(slim ? room : Math.min(0.4 * W, 420)) });
      if (note) Object.assign(note.style, { left: px(slim ? edge : 0.56 * W), bottom: px(Math.max(edge, 0.06 * H)), maxWidth: px(slim ? room : Math.min(W - 0.56 * W - edge, 460)) });
      geo = { starts, ends, times };
      was.clear();
    };
    const settleAt = START + spread, revealAt = settleAt + HOLD, total = revealAt + ZOOM;
    const was = /* @__PURE__ */ new Map();
    const put = (node, name, value) => {
      const old = was.get(node) || {};
      if (old[name] === value) return;
      old[name] = value;
      was.set(node, old);
      node.style[name] = value;
    };
    function render(t) {
      if (!geo) return;
      glyphs.forEach((node, index) => {
        const u = outCubic(clamp((t - START) / geo.times[index]));
        put(node, "transform", `translateX(${px(lerp(geo.starts[index], geo.ends[index], u))})`);
        put(node, "opacity", clamp((t - START) / FADE).toFixed(3));
      });
      const since = t - revealAt;
      put(picture, "opacity", outQuad(clamp(since / SHOW)).toFixed(3));
      put(picture, "transform", `scale(${(1.05 - 0.05 * outCubic(clamp(since / ZOOM))).toFixed(4)})`);
      lines.forEach((line, index) => {
        const rise = outCubic(clamp((since - 0.3 - 0.12 * index) / 0.6));
        put(line, "opacity", rise.toFixed(3));
        put(line, "transform", `translateY(${(14 * (1 - rise)).toFixed(1)}px)`);
      });
    }
    const watchSize = (after) => {
      let known = "", queued = false;
      const sizes = new ResizeObserver(() => {
        if (queued) return;
        queued = true;
        scope.frame(() => {
          queued = false;
          const now = `${stage.clientWidth}×${stage.clientHeight}`;
          if (now === known) return;
          known = now;
          lay();
          after();
        });
      });
      sizes.observe(stage);
      scope.observe(sizes);
      return () => {
        known = `${stage.clientWidth}×${stage.clientHeight}`;
      };
    };
    if (reduced) {
      lay();
      render(total);
      const remember2 = watchSize(() => render(total));
      remember2();
      return { refresh() {
        lay();
        render(total);
        remember2();
      } };
    }
    const media = picture.querySelector("img,video");
    const ready = () => !media || (media.localName === "img" ? media.complete && media.naturalWidth > 0 : media.readyState >= 2);
    let clock = 0, waited = 0, stop = null;
    const state = (value) => {
      host.dataset.state = value;
    };
    scope.add(() => {
      delete host.dataset.state;
    });
    const finish = () => {
      stop?.();
      stop = null;
      clock = total;
      render(total);
      state("done");
    };
    const start = () => {
      if (stop || clock >= total) return;
      state("running");
      stop = scope.loop((_, delta) => {
        const step = delta / 1e3;
        if (clock < revealAt && clock + step >= revealAt && !ready() && waited < WAIT) {
          waited += step;
          clock = revealAt - 1e-4;
        } else clock = Math.min(total, clock + step);
        render(clock);
        if (clock >= total) finish();
      });
    };
    lay();
    render(0);
    state("waiting");
    const remember = watchSize(() => render(clock));
    remember();
    whenInView(scope, stage, { amount: 0.34, enter: start });
    return {
      refresh() {
        lay();
        render(clock);
        remember();
      },
      reveal() {
        finish();
        stage.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      }
    };
  }

  // components/spread-letters-wordmark-opening/src/index.js
  var defaults = {
    "mark": "ORBIT",
    "label": "Orbit Coffee Roasters",
    "text": "Small-batch coffee roasted every Tuesday and delivered by Friday.",
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221800%22%20height%3D%221100%22%20viewBox%3D%220%200%201800%201100%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221800%22%20height%3D%221100%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22720%22%20cy%3D%22396%22%20r%3D%22176%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20726%20C%20396%20572%2C%20756%20638%2C%201080%20704%20S%201584%20594%2C%201800%20660%20L%201800%201100%20L%200%201100%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20880%20C%20540%20770%2C%201080%20990%2C%201800%20836%20L%201800%201100%20L%200%201100%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20900%201100%20C%20936%201012%2C%201044%20946%2C%201116%20902%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2227.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221800%22%20height%3D%221100%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#f2f1ee",
      "text": "#141414",
      "accent": "#5a6b7d"
    },
    "motion": {
      "spread": 1.9,
      "origin": 0.5,
      "veil": 0.35
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-spread-letters-wordmark-opening",
    defaults,
    fields: [{ "path": "mark", "maxLength": 16, "required": true }, { "path": "label", "maxLength": 60 }, { "path": "text", "maxLength": 140 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1800, "height": 1100, "fit": "cover" }],
    motions: [{ "path": "motion.spread", "type": "range", "min": 0.8, "max": 4 }, { "path": "motion.origin", "type": "range", "min": 0, "max": 1 }, { "path": "motion.veil", "type": "range", "min": 0, "max": 0.8 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
