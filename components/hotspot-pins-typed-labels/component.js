/*! hotspot-pins-typed-labels · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var HotspotPinsTypedLabels = (() => {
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

  // components/hotspot-pins-typed-labels/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/hotspot-pins-typed-labels/src/runtime/scope.js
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

  // components/hotspot-pins-typed-labels/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/hotspot-pins-typed-labels/src/runtime/media.js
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

  // components/hotspot-pins-typed-labels/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/hotspot-pins-typed-labels/src/runtime/form.js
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

  // components/hotspot-pins-typed-labels/src/runtime/element.js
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

  // components/hotspot-pins-typed-labels/src/runtime/in-view.js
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

  // components/hotspot-pins-typed-labels/src/runtime/tween.js
  function animate(scope, element, keyframes, options) {
    const anim = element.animate(keyframes, { fill: "both", ...options });
    scope.animation(anim);
    return anim;
  }

  // components/hotspot-pins-typed-labels/src/effect.js
  var PINS = 4;
  var WIDE = 820;
  var GAP = 18;
  var POP = 0.45;
  var RING = 0.9;
  var LEAD = 0.25;
  var LEAD_T = 0.2;
  var OPEN = 0.4;
  var OPEN_T = 0.3;
  var TYPE = 0.7;
  var BOUNCE = "cubic-bezier(.34,1.56,.64,1)";
  var GLIDE = "cubic-bezier(.22,1,.36,1)";
  var MONO = 'ui-monospace,"SF Mono",Menlo,Consolas,"Liberation Mono","Courier New",monospace';
  var css = `
.block{--u:1vw;container-type:inline-size;background:var(--ground,#f2f1ed);color:var(--ink,#151515)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(48px,calc(7*var(--u)),112px) clamp(20px,calc(4*var(--u)),64px)}
.head{margin-block-end:clamp(20px,calc(3*var(--u)),44px)}
.heading{margin:0;font-size:clamp(26px,calc(3.4*var(--u)),52px);font-weight:650;line-height:1.1;letter-spacing:-.015em;overflow-wrap:anywhere;text-wrap:balance}
.text{margin:12px 0 0;max-inline-size:34em;font-size:clamp(15px,calc(1.25*var(--u)),18px);line-height:1.6;overflow-wrap:anywhere}
.frame{position:relative;margin-inline:auto}
.frame.follows{inline-size:min(100%,calc(var(--ratio) * 80vh))}
.frame>.slot{inline-size:100%;border-radius:clamp(8px,calc(1*var(--u)),16px)}
.frame>.slot:not(.follows-asset){aspect-ratio:16/9}
.spot{--d:clamp(26px,calc(2.4*var(--u)),38px);position:absolute;inline-size:0;block-size:0;z-index:2}
.pin{position:absolute;left:calc(var(--d) / -2);top:calc(var(--d) / -2);inline-size:var(--d);block-size:var(--d);padding:0;border:0;border-radius:50%;
  background:var(--pin,#fff);color:var(--accent,#ff6b3d);box-shadow:0 2px 10px rgba(0,0,0,.28);cursor:pointer;transition:scale .2s ease}
.pin:focus-visible{outline:2px solid var(--accent,#ff6b3d);outline-offset:3px}
.pin::before,.pin::after{content:"";position:absolute;left:50%;top:50%;background:currentColor;border-radius:1px;transform:translate(-50%,-50%)}
.pin::before{inline-size:46%;block-size:2px}
.pin::after{inline-size:2px;block-size:46%}

.spot.active .pin{scale:1.15}
.ring{position:absolute;inset:0;border:2px solid var(--accent,#ff6b3d);border-radius:50%;opacity:0;pointer-events:none}
.lead{position:absolute;top:-1px;left:calc(var(--d) / 2);inline-size:${GAP}px;block-size:2px;background:var(--accent,#ff6b3d);transform-origin:0 50%}
.spot.left .lead{left:auto;right:calc(var(--d) / 2);transform-origin:100% 50%}
.tag{position:absolute;z-index:1;inline-size:max-content;max-inline-size:16em;border-radius:6px;overflow:hidden;overflow:clip;pointer-events:none;
  font-family:${MONO};font-size:clamp(11px,calc(.9*var(--u)),13px);line-height:1.45;color:var(--chip-ink,#fff);transition:opacity .25s ease}
.paper{display:block;background:var(--chip,#141414)}
.words{display:block;padding:.6em .8em}
.tag::after{content:"";position:absolute;inset:0;border:2px solid var(--accent,#ff6b3d);border-radius:inherit;opacity:0;transition:opacity .25s ease}
.tag.active::after{opacity:1}
.has-active .tag:not(.active){opacity:.4}
.tt{display:block;font-weight:700;letter-spacing:.04em;overflow-wrap:anywhere}
.tx{display:block;margin-block-start:.15em;overflow-wrap:anywhere}
.ch{opacity:0}
.ch.on,.done .ch{opacity:1}
.wait .pin{transform:scale(0)}
.wait .lead{transform:scaleX(0)}
.wait .paper{transform:translateX(-100%)}
.wait .words{transform:translateX(100%)}
.wait .tag.left .paper{transform:translateX(100%)}
.wait .tag.left .words{transform:translateX(-100%)}
.legend{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}
.legend[hidden]{display:none}
.legend li{display:flex;gap:12px;align-items:flex-start}
.legend li::before{content:attr(data-no);flex:0 0 auto;inline-size:30px;block-size:30px;border-radius:50%;display:grid;place-items:center;
  background:var(--pin,#fff);color:var(--accent,#ff6b3d);font:700 12px/1 ${MONO};box-shadow:0 1px 6px rgba(0,0,0,.2)}
.compact .tag{position:relative;flex:1 1 auto;max-inline-size:none;inline-size:auto}
.compact .lead{display:none}
.compact .pin::before{display:none}
.compact .pin::after{content:attr(data-no);inline-size:auto;block-size:auto;background:none;font:700 11px/1 ${MONO}}
`;
  var two = (value) => String(value).padStart(2, "0");
  function setup({ host, root, config, scope, reduced, motion, make, text, mark, slot, ratio }) {
    const block = make("section", "block"), inner = make("div", "inner");
    if (config.heading || config.text) {
      const head = make("div", "head");
      if (config.heading) head.append(text("h2", "heading", "heading"));
      if (config.text) head.append(text("p", "text", "text"));
      inner.append(head);
    }
    const frame = make("div", "frame"), picture = slot("media.0");
    const follow = ratio("media.0");
    if (follow) {
      frame.classList.add("follows");
      frame.style.setProperty("--ratio", String(follow));
    }
    frame.append(picture);
    const legend = make("ol", "legend");
    legend.hidden = true;
    const count = Math.round(Math.min(PINS, Math.max(2, Number(motion.count) || PINS)));
    const stagger = Math.min(1, Math.max(0.1, Number(motion.stagger) || 0.35));
    const entries = [];
    for (let index = 0; index < count; index++) {
      const item = config.pins?.[index] || {};
      const x = Math.min(96, Math.max(4, Number(motion[`p${index + 1}x`]) || 50)), y = Math.min(96, Math.max(4, Number(motion[`p${index + 1}y`]) || 50));
      const no = two(index + 1);
      const spot = make("div", `spot s${index + 1}`), pin = make("button", `pin p${index + 1}`), ring = make("i", "ring"), lead = make("i", "lead");
      pin.type = "button";
      pin.dataset.no = no;
      pin.setAttribute("aria-label", String(item.title || no));
      pin.append(ring);
      spot.append(pin, lead);
      Object.assign(spot.style, { left: `${x}%`, top: `${y}%` });
      const tag = make("div", `tag t${index + 1}`), paper = make("span", "paper"), words = make("span", "words"), chars = [];
      const spell = (name, className, path, value) => {
        const box = mark(make(name, className), path);
        box.setAttribute("aria-hidden", "true");
        for (const sign of Array.from(value)) {
          if (/\s/.test(sign)) {
            box.append(sign);
            continue;
          }
          const node = make("span", "ch", sign);
          box.append(node);
          chars.push(node);
        }
        words.append(box);
      };
      if (item.title) spell("b", "tt", `pins.${index}.title`, String(item.title));
      if (item.text) spell("span", "tx", `pins.${index}.text`, String(item.text));
      words.prepend(make("span", "sr-only", [item.title, item.text].filter(Boolean).join(". ")));
      paper.append(words);
      tag.append(paper);
      const li = make("li");
      li.dataset.no = no;
      legend.append(li);
      frame.append(spot, tag);
      entries.push({ index, x, y, spot, pin, ring, lead, tag, paper, words, chars, li, shown: 0, anims: [], start: 0.15 + index * stagger });
    }
    inner.append(frame, legend);
    block.append(inner);
    root.append(block);
    let compact = null;
    const lay = () => {
      const W = frame.clientWidth, H = picture.clientHeight;
      if (!W || !H) return;
      const narrow = W < WIDE;
      if (narrow !== compact) {
        compact = narrow;
        block.classList.toggle("compact", narrow);
        legend.hidden = !narrow;
        for (const entry of entries) (narrow ? entry.li : frame).append(entry.tag);
      }
      for (const entry of entries) {
        const left = !narrow && entry.x > 60;
        entry.spot.classList.toggle("left", left);
        entry.tag.classList.toggle("left", left);
        if (narrow) {
          entry.tag.style.left = "";
          entry.tag.style.top = "";
          continue;
        }
        const d = entry.pin.offsetWidth, w = entry.tag.offsetWidth, h = entry.tag.offsetHeight;
        const px = entry.x / 100 * W, py = entry.y / 100 * H;
        const x = left ? px - d / 2 - GAP - w : px + d / 2 + GAP;
        const y = Math.min(Math.max(6, py - h / 2), Math.max(6, H - h - 6));
        entry.tag.style.left = `${x.toFixed(1)}px`;
        entry.tag.style.top = `${y.toFixed(1)}px`;
      }
    };
    lay();
    let known = "", queued = false;
    const sizes = new ResizeObserver(() => {
      if (queued) return;
      queued = true;
      scope.frame(() => {
        queued = false;
        const now = `${frame.clientWidth}×${picture.clientHeight}`;
        if (now === known) return;
        known = now;
        lay();
      });
    });
    sizes.observe(frame);
    scope.observe(sizes);
    const refresh = () => {
      known = `${frame.clientWidth}×${picture.clientHeight}`;
      lay();
    };
    let pinned = null, hovered = null, started = false, finished = false;
    const state = (value) => {
      host.dataset.state = value;
    };
    scope.add(() => {
      delete host.dataset.state;
    });
    const show = () => {
      const active = hovered ?? pinned;
      block.classList.toggle("has-active", active !== null);
      for (const entry of entries) {
        const on = entry.index === active;
        entry.tag.classList.toggle("active", on);
        entry.spot.classList.toggle("active", on);
        entry.pin.setAttribute("aria-pressed", String(entry.index === pinned));
        if (on) complete(entry);
      }
    };
    for (const entry of entries) {
      const enter = () => {
        hovered = entry.index;
        show();
      };
      const leave = () => {
        if (hovered === entry.index) {
          hovered = null;
          show();
        }
      };
      scope.listen(entry.pin, "pointerenter", enter);
      scope.listen(entry.pin, "pointerleave", leave);
      scope.listen(entry.pin, "focus", enter);
      scope.listen(entry.pin, "blur", leave);
      scope.listen(entry.li, "pointerenter", enter);
      scope.listen(entry.li, "pointerleave", leave);
      scope.listen(entry.pin, "click", () => {
        pinned = pinned === entry.index ? null : entry.index;
        show();
      });
    }
    scope.listen(block, "keydown", (event) => {
      if (event.key === "Escape" && pinned !== null) {
        pinned = null;
        show();
      }
    });
    function complete(entry) {
      if (!started && !reduced) begin();
      for (const anim of entry.anims) anim.cancel();
      entry.anims = [];
      for (let k = entry.shown; k < entry.chars.length; k++) entry.chars[k].classList.add("on");
      entry.shown = entry.chars.length;
    }
    if (reduced) {
      block.classList.add("done");
      return { refresh };
    }
    block.classList.add("wait");
    state("waiting");
    const type = Math.min(80, Math.max(8, Number(motion.type) || 24));
    let clock = 0, stopLoop = null;
    function begin() {
      if (started) return;
      started = true;
      state("running");
      const play = (node, frames, at, length, easing) => {
        const anim = animate(scope, node, frames, { duration: length * 1e3, delay: at * 1e3, easing });
        anim.finished.then(() => anim.cancel(), () => {
        });
        return anim;
      };
      for (const entry of entries) {
        const s = entry.start, left = entry.tag.classList.contains("left"), out = left ? "100%" : "-100%", back = left ? "-100%" : "100%";
        entry.anims = [
          play(entry.pin, [{ transform: "scale(0)" }, { transform: "scale(1)" }], s, POP, BOUNCE),
          play(entry.ring, [{ opacity: 0.75, transform: "scale(1)" }, { opacity: 0, transform: "scale(2.4)" }], s, RING, GLIDE),
          play(entry.lead, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], s + LEAD, LEAD_T, GLIDE),
          play(entry.paper, [{ transform: `translateX(${out})` }, { transform: "translateX(0)" }], s + OPEN, OPEN_T, GLIDE),
          play(entry.words, [{ transform: `translateX(${back})` }, { transform: "translateX(0)" }], s + OPEN, OPEN_T, GLIDE)
        ];
      }
      block.classList.remove("wait");
      clock = performance.now();
      stopLoop = scope.loop((now) => {
        let left = 0;
        for (const entry of entries) {
          const due = Math.min(entry.chars.length, Math.max(0, Math.floor((now - clock - (entry.start + TYPE) * 1e3) / type) + 1));
          for (; entry.shown < due; entry.shown++) entry.chars[entry.shown].classList.add("on");
          left += entry.chars.length - entry.shown;
        }
        if (left === 0) {
          stopLoop?.();
          stopLoop = null;
          finished = true;
          state("done");
        }
      });
    }
    whenInView(scope, frame, { amount: 0.35, enter: begin });
    whenInView(scope, frame, { amount: 0.01, margin: "0px 0px -50% 0px", enter: begin });
    return {
      refresh,
      reveal() {
        for (const entry of entries) complete(entry);
        stopLoop?.();
        stopLoop = null;
        if (!finished) {
          finished = true;
          state("done");
        }
        frame.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      }
    };
  }

  // components/hotspot-pins-typed-labels/src/index.js
  var defaults = {
    "heading": "Inside the reading room",
    "text": "Everything in this corner was chosen so you can stay for an afternoon.",
    "pins": [
      {
        "title": "Lamp",
        "text": "Warm light that won't glare on the page."
      },
      {
        "title": "Window",
        "text": "The best light in the house after lunch."
      },
      {
        "title": "Armchair",
        "text": "Wool upholstery, deep seat, high back."
      },
      {
        "title": "Shelf",
        "text": "Two hundred second-hand novels to borrow."
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22%23efe4d2%22%20%2F%3E%3Crect%20x%3D%220%22%20y%3D%22774%22%20width%3D%221600%22%20height%3D%22126%22%20fill%3D%22%23b98654%22%20%2F%3E%3Crect%20x%3D%22928%22%20y%3D%2236%22%20width%3D%22320%22%20height%3D%22306%22%20fill%3D%22%23bfdbe6%22%20stroke%3D%22%23fffdf6%22%20stroke-width%3D%2218%22%2F%3E%3Cline%20x1%3D%221088%22%20y1%3D%2236%22%20x2%3D%221088%22%20y2%3D%22342%22%20stroke%3D%22%23fffdf6%22%20stroke-width%3D%2210.8%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cline%20x1%3D%22224%22%20y1%3D%22360%22%20x2%3D%22224%22%20y2%3D%22774%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%2210.8%22%20stroke-linecap%3D%22round%22%20%2F%3E%3Cpath%20d%3D%22M%20128%20378%20L%20176%20270%20H%20272%20L%20320%20378%20Z%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Cpath%20d%3D%22M%20384%20774%20V%20504%20q%200%20-90%2096%20-90%20h%20192%20q%2096%200%2096%2090%20V%20774%20Z%22%20fill%3D%22%233f6b5a%22%20%2F%3E%3Crect%20x%3D%22432%22%20y%3D%22594%22%20width%3D%22288%22%20height%3D%2272%22%20fill%3D%22%235a8a76%22%20%2F%3E%3Crect%20x%3D%221088%22%20y%3D%22630%22%20width%3D%22416%22%20height%3D%2218%22%20fill%3D%22%236b4a32%22%20%2F%3E%3Crect%20x%3D%221088%22%20y%3D%22756%22%20width%3D%22416%22%20height%3D%2218%22%20fill%3D%22%236b4a32%22%20%2F%3E%3Crect%20x%3D%221120%22%20y%3D%22648%22%20width%3D%2228.8%22%20height%3D%22108%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Crect%20x%3D%221160%22%20y%3D%22657%22%20width%3D%2228.8%22%20height%3D%2299%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Crect%20x%3D%221200%22%20y%3D%22666%22%20width%3D%2228.8%22%20height%3D%2290%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Crect%20x%3D%221240%22%20y%3D%22648%22%20width%3D%2228.8%22%20height%3D%22108%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%221280%22%20y%3D%22657%22%20width%3D%2228.8%22%20height%3D%2299%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Crect%20x%3D%221320%22%20y%3D%22666%22%20width%3D%2228.8%22%20height%3D%2290%22%20fill%3D%22%233b6ea5%22%20%2F%3E%3Crect%20x%3D%221360%22%20y%3D%22648%22%20width%3D%2228.8%22%20height%3D%22108%22%20fill%3D%22%23e0b13a%22%20%2F%3E%3Crect%20x%3D%221400%22%20y%3D%22657%22%20width%3D%2228.8%22%20height%3D%2299%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Crect%20x%3D%221440%22%20y%3D%22666%22%20width%3D%2228.8%22%20height%3D%2290%22%20fill%3D%22%23c8553d%22%20%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#f2f1ed",
      "ink": "#151515",
      "pin": "#ffffff",
      "accent": "#ff6b3d",
      "chip": "#141414",
      "chipInk": "#ffffff"
    },
    "motion": {
      "stagger": 0.35,
      "type": 24,
      "count": 4,
      "p1x": 14,
      "p1y": 36,
      "p2x": 68,
      "p2y": 14,
      "p3x": 36,
      "p3y": 62,
      "p4x": 80,
      "p4y": 80
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-hotspot-pins-typed-labels",
    defaults,
    fields: [{ "path": "heading", "maxLength": 80 }, { "path": "text", "maxLength": 200 }, { "path": "pins.0.title", "maxLength": 24 }, { "path": "pins.0.text", "maxLength": 80 }, { "path": "pins.1.title", "maxLength": 24 }, { "path": "pins.1.text", "maxLength": 80 }, { "path": "pins.2.title", "maxLength": 24 }, { "path": "pins.2.text", "maxLength": 80 }, { "path": "pins.3.title", "maxLength": 24 }, { "path": "pins.3.text", "maxLength": 80 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1600, "height": 900, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.stagger", "type": "range", "min": 0.1, "max": 1 }, { "path": "motion.type", "type": "range", "min": 8, "max": 80 }, { "path": "motion.count", "type": "range", "min": 2, "max": 4 }, { "path": "motion.p1x", "type": "range", "min": 4, "max": 96 }, { "path": "motion.p1y", "type": "range", "min": 4, "max": 96 }, { "path": "motion.p2x", "type": "range", "min": 4, "max": 96 }, { "path": "motion.p2y", "type": "range", "min": 4, "max": 96 }, { "path": "motion.p3x", "type": "range", "min": 4, "max": 96 }, { "path": "motion.p3y", "type": "range", "min": 4, "max": 96 }, { "path": "motion.p4x", "type": "range", "min": 4, "max": 96 }, { "path": "motion.p4y", "type": "range", "min": 4, "max": 96 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
