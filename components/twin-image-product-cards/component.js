/*! twin-image-product-cards · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TwinImageProductCards = (() => {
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

  // components/twin-image-product-cards/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/twin-image-product-cards/src/runtime/scope.js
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

  // components/twin-image-product-cards/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/twin-image-product-cards/src/runtime/media.js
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
    box.dataset.slot = path;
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
      if (typeof entry?.alt === "string" && entry.alt) node.setAttribute("aria-label", entry.alt);
      if (address) node.src = address;
      if (!still && address) node.play()?.catch(() => {
      });
      scope.add(() => {
        node.pause();
        node.removeAttribute("src");
        node.load();
      });
    } else {
      node.alt = typeof entry?.alt === "string" ? entry.alt : "";
      node.decoding = "async";
      node.draggable = false;
      if (address) node.src = address;
      scope.add(() => node.removeAttribute("src"));
    }
    box.append(node);
    return box;
  }

  // components/twin-image-product-cards/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/twin-image-product-cards/src/runtime/form.js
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

  // components/twin-image-product-cards/src/runtime/element.js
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

  // components/twin-image-product-cards/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  function remap(value, inLow, inHigh, outLow = 0, outHigh = 1, ease) {
    if (inHigh === inLow) return value >= inHigh ? outHigh : outLow;
    let t = clamp((value - inLow) / (inHigh - inLow));
    if (ease) t = ease(t);
    return lerp(outLow, outHigh, t);
  }
  var segment = (progress, start, end, ease) => remap(progress, start, end, 0, 1, ease);
  var outQuad = (t) => 1 - (1 - t) * (1 - t);
  var outCubic = (t) => 1 - (1 - t) ** 3;

  // components/twin-image-product-cards/src/effect.js
  var COUNT = 8;
  var HOVER_CARD = 1;
  var NARROW = 720;
  var SHORT = 520;
  var BAND = [0.95, 0.75];
  var STAGGER = 0.025;
  var TAG = 64;
  var OFFSET = 18;
  var CORNER = 14;
  var EASE = "cubic-bezier(.3,.75,.2,1)";
  var BACK = "cubic-bezier(.55,0,.35,1)";
  var num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  var viewH = () => document.documentElement.clientHeight || window.innerHeight;
  var px = (n) => `${n.toFixed(1)}px`;
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var wipeOf = (motion) => clamp(num(motion?.wipeMs, 450), 200, 800);
  var lagOf = (motion) => clamp(num(motion?.lag, 0.18), 0.06, 0.4);
  var PLACE = [
    [1, 1, 1, "4 / 5"],
    [2, 1, 1, "4 / 5"],
    [3, 1, 1, "4 / 5"],
    [4, 1, 1, "4 / 5"],
    [1, 1, 2, "3 / 4"],
    [2, 1, 2, "15 / 16"],
    [3, 2, 2, "16 / 10"],
    [2, 2, 3, "16 / 10"]
  ];
  var H_REF = 1.7767;
  var REF = [["enter", 0, 1], ["browse", 1, H_REF], ["leave", H_REF, 1 + H_REF]];
  var ACT_FOCUS = { enter: 0.95, browse: 0.3, leave: 0.05 };
  var PREVIEWS = [
    { id: "cards", act: "browse", at: 0.3, label: "" },
    { id: "hover", act: "browse", at: 0.04, label: "" }
  ];
  var SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
  var css = `
:host{--fb:${SANS}}
.sec{position:relative;overflow:clip;background:var(--ground,#efe7df);color:var(--ink,#1b1b1b);font-family:var(--fb);padding:var(--py,45px) var(--px,12px)}
.wrap{position:relative}
.wall{position:relative;display:flex;flex-direction:column;gap:var(--g,12px)}
.band{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));column-gap:var(--g,12px);align-items:start}
.card{position:relative;display:block;min-inline-size:0;color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
a.card{cursor:pointer}
.root .card:focus-visible{outline:2px solid var(--ink,#1b1b1b);outline-offset:4px}
.pic{position:relative;overflow:hidden;aspect-ratio:var(--ar,4 / 5)}
.zoom{position:absolute;inset:0;transform-origin:50% 100%}
.zoom>.slot{position:absolute;inset:0}
.slot.main{transition:visibility 0s}
.slot.alt{clip-path:inset(100% 0 0 0);transition:clip-path var(--out,350ms) ${BACK}}
.slot.alt>img,.slot.alt>video{transform:scale(1.06);transform-origin:50% 100%;transition:transform var(--out,350ms) ${BACK}}
.is-on .slot.alt{clip-path:inset(0 0 0 0);transition:clip-path var(--wipe,450ms) ${EASE}}
.is-on .slot.alt>img,.is-on .slot.alt>video{transform:none;transition:transform var(--wipe,450ms) ${EASE}}
.is-on .slot.main{visibility:hidden;transition:visibility 0s linear var(--wipe,450ms)}
.meta{padding:8px 0 12px;font-size:12px;line-height:1.3}
.line1{display:flex;align-items:baseline;justify-content:space-between;gap:12px}
.name{min-inline-size:0;font-weight:500;color:var(--accent,#c8141c);overflow-wrap:anywhere}
.price{flex:none;max-inline-size:50%;font-weight:500;color:var(--accent,#c8141c);font-variant-numeric:tabular-nums;text-align:end;overflow-wrap:anywhere}
.line2{display:flex;align-items:center;gap:6px;margin-block-start:4px;font-size:9px;line-height:1.3;letter-spacing:.1em;text-transform:uppercase}
.dot{flex:none;inline-size:5px;block-size:5px;border-radius:50%;background:var(--accent,#c8141c)}
.type{min-inline-size:0;color:var(--ink,#1b1b1b);overflow-wrap:anywhere}
.tag{position:absolute;left:0;top:0;z-index:3;inline-size:${TAG}px;block-size:${TAG}px;pointer-events:none;will-change:transform}
.tag-in{display:grid;place-items:center;inline-size:100%;block-size:100%;border-radius:50%;background:var(--accent,#c8141c);color:var(--ground,#efe7df);
  transform:scale(0);transition:transform 200ms cubic-bezier(.3,.7,.2,1)}
.tag.is-shown .tag-in{transform:scale(1)}
.tag-tx{max-inline-size:${TAG - 12}px;font-size:9px;font-weight:500;line-height:1.15;letter-spacing:.12em;text-transform:uppercase;text-align:center;overflow-wrap:anywhere}

.is-narrow .wall{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--g,8px)}
.is-narrow .band{display:contents}
.is-narrow .band.b1{display:grid;grid-column:1 / -1;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--g,8px)}
.is-narrow .card{grid-column:auto!important}
.is-narrow .pic{aspect-ratio:4 / 5}

.is-still *,.is-still *::before,.is-still *::after,.no-tr *,.no-tr *::before,.no-tr *::after{transition:none!important}
`;
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, href, slot } = context;
    const str = (path) => String(readAt(config, path) ?? "");
    const has = (path) => Boolean(str(path).trim());
    const still = reduced || viewH() < SHORT;
    const WIPE = wipeOf(motion), LAG = lagOf(motion);
    const fontName = String(config.font?.body ?? "").trim().replace(/["\\;{}<>]/g, "");
    host.style.setProperty("--fb", fontName ? `"${fontName}", var(--site-font-body, ${SANS})` : `var(--site-font-body, ${SANS})`);
    scope.add(() => {
      host.style.removeProperty("--fb");
      for (const key of ["mode", "act", "active", "pinned", "quality", "forced", "tag"]) delete host.dataset[key];
    });
    root.classList.toggle("is-still", still);
    root.style.setProperty("--wipe", `${WIPE}ms`);
    root.style.setProperty("--out", `${Math.round(WIPE * 0.78)}ms`);
    const hidden = (node) => {
      node.setAttribute("aria-hidden", "true");
      return node;
    };
    const sec = make("section", "sec");
    const wrap = make("div", "wrap");
    wrap.dataset.actBlock = "leave";
    const wall = make("div", "wall");
    wall.dataset.actBlock = "browse";
    const bands = [1, 2, 3].map((n) => make("div", `band b${n}`));
    bands[0].dataset.actBlock = "enter";
    const given = Array.isArray(config.cards) ? config.cards.slice(0, COUNT) : [];
    const cards = given.map((_, k) => {
      const base = `cards.${k}`;
      const [col, span, row, ratio] = PLACE[k];
      const link = href(`${base}.link`);
      const el = make(link ? "a" : "div", "card");
      if (link) el.setAttribute("href", link);
      else el.tabIndex = 0;
      el.dataset.k = String(k);
      el.style.gridColumn = `${col} / span ${span}`;
      const pic = make("div", "pic");
      pic.style.setProperty("--ar", ratio);
      const zoom = make("div", "zoom");
      const main = slot(`${base}.media`, { className: "main" });
      const alt = slot(`${base}.alt`, { className: "alt" });
      zoom.append(main, alt);
      pic.append(zoom);
      const meta = make("div", "meta");
      const line1 = make("div", "line1");
      line1.append(text("span", "name", `${base}.name`));
      if (has(`${base}.price`)) line1.append(text("span", "price", `${base}.price`));
      meta.append(line1);
      if (has(`${base}.type`)) {
        const line2 = make("div", "line2");
        line2.append(hidden(make("span", "dot")), text("span", "type", `${base}.type`));
        meta.append(line2);
      }
      el.append(pic, meta);
      bands[row - 1].append(el);
      return { k, el, pic, zoom, main, alt, meta, top: 0, h: 0, col: col - 1, corner: { x: 0, y: 0 } };
    });
    wall.append(...bands.filter((band) => band.childElementCount));
    wrap.append(wall);
    sec.append(wrap);
    let tag = null, tagIn = null;
    if (has("labels.view")) {
      tag = hidden(make("div", "tag"));
      tagIn = make("div", "tag-in");
      tagIn.append(text("span", "tag-tx", "labels.view"));
      tag.append(tagIn);
      sec.append(tag);
    }
    root.append(sec);
    const written = /* @__PURE__ */ new Map();
    const write = (node, prop, value) => {
      if (!node) return;
      let store = written.get(node);
      if (!store) {
        store = {};
        written.set(node, store);
      }
      if (store[prop] === value) return;
      store[prop] = value;
      node.style[prop] = value;
    };
    const set = (name, value) => root.style.setProperty(name, typeof value === "number" ? px(value) : value);
    let quiet = 0;
    const instantly = (fn) => {
      quiet++;
      root.classList.add("no-tr");
      try {
        fn();
      } finally {
        if (--quiet === 0) {
          void root.offsetHeight;
          root.classList.remove("no-tr");
        }
      }
    };
    let active = -1, hoverK = -1, focusK = -1, touchK = -1, lastBy = "", soft = -1, pinned = null, lite = false;
    let W = 0, V = viewH(), narrow = false;
    const setActive = (k, how = "animate") => {
      const next = cards[k] ? k : -1;
      if (next === active) return;
      const run = () => {
        if (active >= 0) cards[active].el.classList.remove("is-on");
        active = next;
        if (next >= 0) cards[next].el.classList.add("is-on");
      };
      if (how === "animate") run();
      else instantly(run);
      host.dataset.active = String(next);
    };
    const pick = () => {
      if (pinned) return pinned.which === "alt" ? pinned.k : -1;
      if (lastBy === "hover" && hoverK >= 0) return hoverK;
      if (lastBy === "focus" && focusK >= 0) return focusK;
      if (lastBy === "touch" && touchK >= 0) return touchK;
      if (hoverK >= 0) return hoverK;
      if (focusK >= 0) return focusK;
      if (touchK >= 0) return touchK;
      return soft;
    };
    let tagMode = "off", tx = 0, ty = 0, gx = 0, gy = 0, ptrX = 0, ptrY = 0, hiddenAt = -1e9, stopTag = null, holdOff = null;
    const writeTag = () => write(tag, "transform", `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0)`);
    const pointerTarget = () => {
      const box = sec.getBoundingClientRect();
      gx = ptrX - box.left + OFFSET;
      gy = ptrY - box.top + OFFSET;
    };
    const modeNow = () => {
      if (!tag || narrow || pinned) return "off";
      if (active < 0) return holdOff ? "pointer" : "off";
      if (active === hoverK && (lastBy === "hover" || focusK < 0 && touchK < 0)) return still ? "corner" : "pointer";
      if (active === touchK) return "off";
      return "corner";
    };
    const tagTick = (_, delta) => {
      if (tagMode === "pointer") pointerTarget();
      if (still || lite && tagMode === "pointer") {
        tx = gx;
        ty = gy;
      } else {
        const share = 1 - (1 - LAG) ** (Math.min(delta, 64) / 16.667);
        tx += (gx - tx) * share;
        ty += (gy - ty) * share;
        if (Math.abs(gx - tx) < 0.1 && Math.abs(gy - ty) < 0.1) {
          tx = gx;
          ty = gy;
        }
      }
      writeTag();
      if (tx === gx && ty === gy) {
        stopTag?.();
        stopTag = null;
      }
    };
    const wakeTag = () => {
      if (tag && !stopTag) stopTag = scope.loop(tagTick);
    };
    const placeTag = (snap = false) => {
      if (!tag) return;
      const mode = modeNow();
      const was = tagMode;
      tagMode = mode;
      if (host.dataset.tag !== mode) host.dataset.tag = mode;
      if (mode === "off") {
        if (was !== "off") {
          tag.classList.remove("is-shown");
          hiddenAt = performance.now();
        }
        return;
      }
      if (mode === "pointer") pointerTarget();
      else {
        const c = cards[active];
        gx = c.corner.x;
        gy = c.corner.y;
      }
      const fresh = was === "off" && performance.now() - hiddenAt > 220;
      if (snap || fresh || still) {
        tx = gx;
        ty = gy;
        writeTag();
      }
      if (was === "off") tag.classList.add("is-shown");
      wakeTag();
    };
    const sync = (how) => {
      setActive(pick(), how || (still ? "instant" : "animate"));
      placeTag();
    };
    host.dataset.active = "-1";
    host.dataset.pinned = "";
    host.dataset.tag = "off";
    cards.forEach((c, k) => {
      scope.listen(c.el, "pointerenter", (event) => {
        if (event.pointerType === "touch") return;
        ptrX = event.clientX;
        ptrY = event.clientY;
        holdOff?.();
        holdOff = null;
        hoverK = k;
        lastBy = "hover";
        soft = -1;
        sync();
      });
      scope.listen(c.el, "pointerleave", (event) => {
        if (event.pointerType === "touch" || hoverK !== k) return;
        hoverK = -1;
        if (tagMode === "pointer" && !holdOff) holdOff = scope.later(() => {
          holdOff = null;
          placeTag();
        }, 90);
        sync();
      });
    });
    scope.listen(wall, "pointermove", (event) => {
      if (event.pointerType === "touch") return;
      ptrX = event.clientX;
      ptrY = event.clientY;
      if (tagMode === "pointer") wakeTag();
    }, { passive: true });
    let touchAt = -1e9;
    scope.listen(wall, "pointerdown", (event) => {
      if (event.pointerType === "touch") touchAt = performance.now();
    }, { passive: true });
    scope.listen(root, "click", (event) => {
      const card = event.target.closest?.(".card");
      if (card && performance.now() - touchAt < 900) {
        const k = Number(card.dataset.k);
        if (active !== k) {
          event.preventDefault();
          touchK = k;
          lastBy = "touch";
          soft = -1;
          sync();
          return;
        }
      }
      const a = event.target.closest?.("a");
      if (a && a.getAttribute("href") === "#") event.preventDefault();
    });
    scope.listen(document, "pointerdown", (event) => {
      if (event.pointerType !== "touch" || touchK < 0 || event.composedPath().includes(wall)) return;
      touchK = -1;
      sync();
    }, { passive: true });
    scope.listen(wall, "focusin", (event) => {
      const card = event.target.closest?.(".card");
      if (!card) return;
      let keyboard = true;
      try {
        keyboard = card.matches(":focus-visible");
      } catch {
      }
      if (!keyboard) return;
      focusK = Number(card.dataset.k);
      lastBy = "focus";
      soft = -1;
      sync();
    });
    scope.listen(wall, "focusout", (event) => {
      const card = event.target.closest?.(".card");
      if (card && focusK === Number(card.dataset.k)) {
        focusK = -1;
        sync();
      }
    });
    const pickWatch = new MutationObserver(() => {
      if (!pinned) return;
      const box = cards[pinned.k]?.[pinned.which === "alt" ? "alt" : "main"];
      if (box && !box.classList.contains("is-picked")) {
        pinned = null;
        host.dataset.pinned = "";
        sync();
      }
    });
    for (const c of cards) for (const box of [c.main, c.alt]) pickWatch.observe(box, { attributes: true, attributeFilter: ["class"] });
    scope.observe(pickWatch);
    const pickNone = () => {
      pinned = null;
      host.dataset.pinned = "";
      for (const node of root.querySelectorAll(".is-picked")) node.classList.remove("is-picked");
    };
    const setLite = (on) => {
      lite = on;
      root.classList.toggle("is-lite", on);
      host.dataset.quality = still ? "static" : on ? "simplified" : "full";
    };
    host.dataset.quality = still ? "static" : "full";
    let A = { enter: [0, 1], browse: [1, H_REF], leave: [H_REF, 1 + H_REF] };
    const computeActs = () => {
      const h = sec.offsetHeight / V;
      const B = Math.max(h, 1.05);
      A = { enter: [0, 1], browse: [1, B], leave: [B, Math.max(1 + h, B + 0.1)] };
    };
    let forced = null;
    const force = (y) => {
      if (still) return;
      forced = { y, until: performance.now() + 1500, seen: false };
    };
    const paint = (c, p, screenTop = 0) => {
      const e = outQuad(segment(p, 0, 0.9));
      const seen = Math.max(0, Math.min(V, screenTop + c.h) - screenTop);
      write(c.pic, "clipPath", p >= 1 ? "" : p <= 0 || !(seen > 0) ? "inset(100% 0 0 0)" : `inset(${((1 - e) * seen).toFixed(1)}px 0 0 0)`);
      write(c.zoom, "transform", p >= 1 ? "" : `scale(${(1 + 0.08 * (1 - outCubic(p))).toFixed(4)})`);
      const m = segment(p, 0.4, 1);
      write(c.meta, "opacity", p >= 1 ? "" : m.toFixed(3));
      write(c.meta, "transform", p >= 1 ? "" : `translate3d(0,${((1 - outCubic(m)) * 8).toFixed(1)}px,0)`);
    };
    const sAt = (top) => (V - top) / V;
    const actAt = (s) => s <= A.enter[1] + 1e-3 ? "enter" : s <= A.browse[1] + 1e-3 ? "browse" : "leave";
    const update = () => {
      V = viewH();
      const box = sec.getBoundingClientRect();
      if (forced) {
        if (!forced.seen) {
          if (Math.abs(window.scrollY - forced.y) <= 2) forced.seen = true;
          else if (performance.now() > forced.until) forced = null;
        } else if (box.bottom <= 0 || box.top >= V) forced = null;
      }
      const full = still || lite || Boolean(forced);
      const span = (BAND[0] - BAND[1]) * V;
      for (const c of cards) {
        const top = box.top + c.top;
        paint(c, full ? 1 : clamp((BAND[0] * V - top - c.col * STAGGER * V) / span), top);
      }
      const value = forced ? forced.seen ? "held" : "pending" : "scroll";
      if (host.dataset.forced !== value) host.dataset.forced = value;
      const name = actAt(sAt(box.top));
      if (host.dataset.act !== name) host.dataset.act = name;
    };
    const measure = () => {
      W = root.clientWidth || 1;
      V = viewH();
      narrow = W < NARROW;
      root.classList.toggle("is-narrow", narrow);
      host.dataset.mode = still ? "still" : narrow ? "narrow" : "wide";
      set("--px", narrow ? Math.max(12, 0.03 * W) : Math.max(8, 8e-3 * W));
      set("--g", narrow ? Math.max(8, 0.02 * W) : Math.max(8, 8e-3 * W));
      set("--py", Math.max(40, 0.05 * V));
      written.clear();
      for (const c of cards) for (const node of [c.pic, c.zoom, c.meta]) {
        node.style.clipPath = "";
        node.style.transform = "";
        node.style.opacity = "";
      }
      const box = sec.getBoundingClientRect();
      for (const c of cards) {
        const r = c.pic.getBoundingClientRect();
        c.top = r.top - box.top;
        c.h = r.height;
        c.col = narrow ? c.k % 2 : PLACE[c.k][0] - 1;
        c.corner = { x: r.right - box.left - TAG - CORNER, y: r.bottom - box.top - TAG - CORNER };
      }
      computeActs();
      update();
      if (tagMode === "corner") {
        const c = cards[active];
        if (c) {
          tx = gx = c.corner.x;
          ty = gy = c.corner.y;
        }
      }
      if (tag) writeTag();
      placeTag();
    };
    const gaps = [];
    let stopLoop = null, lastScroll = 0;
    const tick = (_, delta) => {
      update();
      if (!still && !lite && delta < 120) {
        gaps.push(delta);
        if (gaps.length > 20) gaps.shift();
        if (gaps.length === 20 && gaps.reduce((a, b) => a + b, 0) / 20 > 34) {
          gaps.length = 0;
          setLite(true);
          update();
        }
      }
      if (performance.now() - lastScroll > 200) {
        stopLoop?.();
        stopLoop = null;
        gaps.length = 0;
      }
    };
    scope.listen(window, "scroll", () => {
      lastScroll = performance.now();
      if (!stopLoop) stopLoop = scope.loop(tick);
      if (tagMode === "pointer") wakeTag();
    }, { passive: true });
    measure();
    const relayout = () => {
      const y = window.scrollY;
      measure();
      if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
      update();
    };
    let known = `${root.clientWidth}x${viewH()}`;
    const check = () => {
      const now = `${root.clientWidth}x${viewH()}`;
      if (now === known) return;
      known = now;
      if (!reduced && viewH() < SHORT !== still) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    };
    const sizes = new ResizeObserver(check);
    sizes.observe(root);
    scope.observe(sizes);
    scope.listen(window, "resize", check);
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    const absTop = (node) => node.getBoundingClientRect().top + window.scrollY;
    const reach = (y) => Math.max(0, Math.min(y, document.documentElement.scrollHeight - viewH()));
    const scrollFor = (s) => absTop(sec) - V + s * V;
    const PREVIEW = Object.fromEntries(PREVIEWS.map((p) => [p.id, [p.act, p.at]]));
    const clearInput = () => {
      hoverK = -1;
      focusK = -1;
      touchK = -1;
      lastBy = "";
      holdOff?.();
      holdOff = null;
    };
    const locate = (id) => {
      check();
      const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
      const span = A[name];
      if (!Array.isArray(span) || at === void 0) return null;
      pickNone();
      clearInput();
      soft = id === "hover" && cards[HOVER_CARD] ? HOVER_CARD : -1;
      instantly(() => {
        setActive(soft, "instant");
        placeTag(true);
      });
      computeActs();
      const y = reach(scrollFor(span[0] + at * (span[1] - span[0])));
      force(y);
      update();
      return y;
    };
    return {
      refresh() {
        known = `${root.clientWidth}x${viewH()}`;
        relayout();
      },
      reveal(path) {
        const m = /^cards\.(\d+)\.(\w+)$/.exec(String(path));
        if (!m || !cards.length) {
          const y2 = reach(scrollFor(A.enter[0] + ACT_FOCUS.enter * (A.enter[1] - A.enter[0])));
          force(y2);
          window.scrollTo({ top: y2, behavior: "instant" });
          update();
          return;
        }
        const k = clamp(Number(m[1]), 0, cards.length - 1), c = cards[k];
        if (m[2] === "media" || m[2] === "alt") {
          pinned = { k, which: m[2] };
          host.dataset.pinned = `${k}.${m[2]}`;
          soft = -1;
          instantly(() => {
            setActive(pick(), "instant");
            placeTag(true);
          });
        }
        const box = c.el.getBoundingClientRect();
        const y = reach(box.height <= viewH() ? absTop(c.el) + box.height / 2 - viewH() / 2 : absTop(c.el) - 16);
        force(y);
        window.scrollTo({ top: y, behavior: "instant" });
        update();
      },
      locate,
      setQuality(quality) {
        if (quality === "static") {
          host.reduced = true;
          return;
        }
        if (host.reduced === true) {
          host.reduced = null;
          return;
        }
        setLite(quality === "simplified");
        update();
      }
    };
  }

  // components/twin-image-product-cards/src/index.js
  var defaults = {
    "labels": {
      "view": "View"
    },
    "cards": [
      {
        "name": "Off-hours Tee",
        "price": "$36",
        "type": "Apparel",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        },
        "alt": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Field Cap",
        "price": "$25",
        "type": "Accessories",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        },
        "alt": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Heavy Crew",
        "price": "$58",
        "type": "Apparel",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        },
        "alt": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Roll-top Pack",
        "price": "$84",
        "type": "Bags",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        },
        "alt": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Market Tote",
        "price": "$22",
        "type": "Bags",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        },
        "alt": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Knit Beanie",
        "price": "$20",
        "type": "Accessories",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        },
        "alt": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Silver Weekender",
        "price": "$96",
        "type": "Bags",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        },
        "alt": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Work Jacket",
        "price": "$120",
        "type": "Apparel",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        },
        "alt": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%221500%22%20viewBox%3D%220%200%201200%201500%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%221050%22%20width%3D%221200%22%20height%3D%22450%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%20408%20450%20L%20600%20450%20C%20624%20600%2C%20768%20690%2C%20744%20900%20C%20720%201050%2C%20624%201110%2C%20504%201110%20C%20384%201110%2C%20288%201050%2C%20264%20900%20C%20240%20690%2C%20384%20600%2C%20408%20450%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20720%20960%20L%201008%20960%20C%20996%201080%2C%20936%201125%2C%20864%201125%20C%20792%201125%2C%20732%201080%2C%20720%20960%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%2212%22%2F%3E%3Ccircle%20cx%3D%22936%22%20cy%3D%22360%22%20r%3D%22120%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%221500%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      }
    ],
    "style": {
      "ground": "#efe7df",
      "ink": "#1b1b1b",
      "accent": "#c8141c"
    },
    "motion": {
      "lag": 0.18,
      "wipeMs": 450
    },
    "font": {
      "body": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-twin-image-product-cards",
    defaults,
    fields: [{ "path": "labels.view", "maxLength": 10 }, { "path": "cards.0.name", "maxLength": 28 }, { "path": "cards.0.price", "maxLength": 12 }, { "path": "cards.0.type", "maxLength": 16 }, { "path": "cards.1.name", "maxLength": 28 }, { "path": "cards.1.price", "maxLength": 12 }, { "path": "cards.1.type", "maxLength": 16 }, { "path": "cards.2.name", "maxLength": 28 }, { "path": "cards.2.price", "maxLength": 12 }, { "path": "cards.2.type", "maxLength": 16 }, { "path": "cards.3.name", "maxLength": 28 }, { "path": "cards.3.price", "maxLength": 12 }, { "path": "cards.3.type", "maxLength": 16 }, { "path": "cards.4.name", "maxLength": 28 }, { "path": "cards.4.price", "maxLength": 12 }, { "path": "cards.4.type", "maxLength": 16 }, { "path": "cards.5.name", "maxLength": 28 }, { "path": "cards.5.price", "maxLength": 12 }, { "path": "cards.5.type", "maxLength": 16 }, { "path": "cards.6.name", "maxLength": 28 }, { "path": "cards.6.price", "maxLength": 12 }, { "path": "cards.6.type", "maxLength": 16 }, { "path": "cards.7.name", "maxLength": 28 }, { "path": "cards.7.price", "maxLength": 12 }, { "path": "cards.7.type", "maxLength": 16 }],
    links: [{ "path": "cards.0.link", "maxLength": 300 }, { "path": "cards.1.link", "maxLength": 300 }, { "path": "cards.2.link", "maxLength": 300 }, { "path": "cards.3.link", "maxLength": 300 }, { "path": "cards.4.link", "maxLength": 300 }, { "path": "cards.5.link", "maxLength": 300 }, { "path": "cards.6.link", "maxLength": 300 }, { "path": "cards.7.link", "maxLength": 300 }],
    slots: [{ "path": "cards.0.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.0.alt", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.1.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.1.alt", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.2.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.2.alt", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.3.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.3.alt", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.4.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.4.alt", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.5.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.5.alt", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.6.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.6.alt", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.7.media", "width": 1200, "height": 1500, "fit": "cover", "resize": false }, { "path": "cards.7.alt", "width": 1200, "height": 1500, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.lag", "type": "range", "min": 0.06, "max": 0.4 }, { "path": "motion.wipeMs", "type": "range", "min": 200, "max": 800 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
