/*! inverted-row-peek-list · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var InvertedRowPeekList = (() => {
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

  // components/inverted-row-peek-list/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/inverted-row-peek-list/src/runtime/scope.js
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

  // components/inverted-row-peek-list/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/inverted-row-peek-list/src/runtime/media.js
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

  // components/inverted-row-peek-list/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/inverted-row-peek-list/src/runtime/form.js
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

  // components/inverted-row-peek-list/src/runtime/element.js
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

  // components/inverted-row-peek-list/src/runtime/ease.js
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

  // components/inverted-row-peek-list/src/effect.js
  var COUNT = 8;
  var PEEK_ROW = 2;
  var NARROW = 720;
  var SHORT = 520;
  var BAND = [0.92, 0.72];
  var EASE = "cubic-bezier(.16,1,.3,1)";
  var BACK = "cubic-bezier(.4,0,.2,1)";
  var num = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  var viewH = () => document.documentElement.clientHeight || window.innerHeight;
  var px = (n) => `${n.toFixed(1)}px`;
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var peekOf = (motion) => clamp(num(motion?.peekMs, 400), 200, 800);
  var H_REF = 1.2473;
  var REF = [["enter", 0, 1], ["browse", 1, H_REF], ["leave", H_REF, 1 + H_REF]];
  var ACT_FOCUS = { enter: 0.95, browse: 0.3, leave: 0.05 };
  var PREVIEWS = [
    { id: "list", act: "browse", at: 0.3, label: "" },
    { id: "peek", act: "browse", at: 0.3, label: "" }
  ];
  var SERIF = '"Iowan Old Style","Palatino Linotype",Palatino,"Book Antiqua",Georgia,"Times New Roman","Songti SC","STSong","SimSun",serif';
  var SANS = 'system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
  var css = `
:host{--fs:${SERIF};--fb:${SANS}}
.sec{position:relative;overflow-x:clip;background:var(--ground,#1236c4);color:var(--light,#f7f7f2);font-family:var(--fb);padding:var(--py,72px) var(--mx,22px)}
.wrap{position:relative}
.head{display:flex;align-items:baseline;justify-content:space-between;gap:24px;margin:0 0 var(--hg,27px);font-family:var(--fb);font-weight:500;
  font-size:12px;line-height:1.3;letter-spacing:.12em;text-transform:uppercase;color:var(--light,#f7f7f2)}
.heading{margin:0;min-inline-size:0;font:inherit;letter-spacing:inherit;text-transform:inherit;overflow-wrap:anywhere}
.count{flex:none;font-variant-numeric:tabular-nums;letter-spacing:.06em}
.list{position:relative;list-style:none;margin:0;padding:0}
.item{position:relative;margin:0;padding:0}
.row{position:relative;display:block;block-size:var(--rh,117px);color:var(--light,#f7f7f2);text-decoration:none;overflow:clip;-webkit-tap-highlight-color:transparent}
a.row{cursor:pointer}
.root .row:focus-visible{outline:2px solid var(--ground,#1236c4);outline-offset:-7px}
.fill{position:absolute;inset:0 calc(var(--mx,22px) * -1);background:var(--light,#f7f7f2);transform:scaleY(0);transform-origin:50% 100%;pointer-events:none;transition:transform 250ms ${BACK}}
.line{position:absolute;inset-inline:0;top:0;block-size:1px;background:var(--light,#f7f7f2);opacity:.3;transform-origin:50% 50%;pointer-events:none}
.line.bot{top:auto;bottom:0}
.meta{display:contents}
.type,.year{position:absolute;bottom:var(--sb,21px);margin:0;font-family:var(--fb);font-weight:400;font-size:12px;line-height:1.3;letter-spacing:.08em;
  text-transform:uppercase;white-space:nowrap;color:var(--light,#f7f7f2);transition:color 250ms ease}
.type{left:0}
.year{right:0;font-variant-numeric:tabular-nums}
.mid{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.nm{position:relative;flex:none;transition:transform 250ms ${BACK}}
.name{display:block;font-family:var(--fs);font-weight:400;font-size:var(--ns,86px);line-height:1;letter-spacing:-.015em;white-space:nowrap;
  color:var(--light,#f7f7f2);transition:color 250ms ease}
.peek{position:absolute;left:calc(100% + var(--gap,17px));top:50%;inline-size:var(--pw,125px);block-size:var(--ph,94px);margin-block-start:calc(var(--ph,94px) / -2);
  border-radius:2px;clip-path:inset(0 50% 0 50%);transition:clip-path 250ms ${BACK}}
.is-on .fill{transform:none;transition:transform 300ms ${EASE}}
.is-on .name,.is-on .type,.is-on .year{color:var(--ground,#1236c4);transition:color 200ms ease}
.is-on .nm{transform:translateX(calc(var(--shift,71px) * -1));transition:transform var(--pk,400ms) ${EASE}}
.is-on .peek{clip-path:inset(0 0% 0 0%);transition:clip-path var(--pk,400ms) ${EASE}}

.is-narrow .row{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto;align-content:center;column-gap:16px;row-gap:8px;
  block-size:auto;min-block-size:var(--rh,110px);padding-block:14px}
.is-narrow .mid,.is-narrow .nm{display:contents}
.is-narrow .name{grid-column:1;grid-row:1;align-self:end;white-space:normal;overflow-wrap:anywhere;line-height:1.04;text-wrap:balance}
.is-narrow .meta{display:flex;grid-column:1;grid-row:2;flex-wrap:wrap;align-items:baseline;column-gap:14px;row-gap:2px;min-inline-size:0}
.is-narrow .type,.is-narrow .year{position:static;white-space:normal;overflow-wrap:anywhere}
.is-narrow .peek,.is-narrow .is-on .peek{position:relative;left:auto;top:auto;margin:0;grid-column:2;grid-row:1 / span 2;align-self:center;
  inline-size:var(--tw,86px);block-size:var(--th,64px);clip-path:none;transition:none}

.is-still *,.is-still *::before,.is-still *::after,.no-tr *,.no-tr *::before,.no-tr *::after{transition:none!important}

.is-lite .fill{transform:none;opacity:0;transition:none}
.is-lite .is-on .fill{opacity:1}
.is-lite .peek,.is-lite .nm,.is-lite .name,.is-lite .type,.is-lite .year,.is-lite .is-on .peek,.is-lite .is-on .nm,
.is-lite .is-on .name,.is-lite .is-on .type,.is-lite .is-on .year{transition:none}
`;
  function setup(context) {
    const { host, root, config, scope, reduced, motion, make, text, href, slot } = context;
    const str = (path) => String(readAt(config, path) ?? "");
    const has = (path) => Boolean(str(path).trim());
    const still = reduced || viewH() < SHORT;
    const PEEK = peekOf(motion), RISE = motion.rise !== false;
    const fontName = (value) => String(value ?? "").trim().replace(/["\\;{}<>]/g, "");
    const roles = [["--fs", config.font?.serif, "serif", SERIF], ["--fb", config.font?.body, "body", SANS]];
    for (const [prop, value, role, stack] of roles) {
      const name = fontName(value);
      host.style.setProperty(prop, name ? `"${name}", var(--site-font-${role}, ${stack})` : `var(--site-font-${role}, ${stack})`);
    }
    scope.add(() => {
      for (const [prop] of roles) host.style.removeProperty(prop);
      for (const key of ["mode", "act", "active", "pinned", "quality", "forced"]) delete host.dataset[key];
    });
    root.classList.toggle("is-still", still);
    root.style.setProperty("--pk", `${PEEK}ms`);
    const sec = make("section", "sec");
    const secName = str("heading").trim();
    if (secName) sec.setAttribute("aria-label", secName);
    const wrap = make("div", "wrap");
    wrap.dataset.actBlock = "leave";
    const given = Array.isArray(config.items) ? config.items.slice(0, COUNT) : [];
    if (has("heading")) {
      const head = make("div", "head");
      head.append(text("h2", "heading", "heading"));
      const named = given.filter((it) => String(it?.name ?? "").trim()).length;
      if (motion.count === true && named > 0) head.append(make("span", "count", `(${String(named).padStart(2, "0")})`));
      wrap.append(head);
    }
    const list = make("ul", "list");
    list.setAttribute("role", "list");
    list.dataset.actBlock = "browse";
    const hidden = (node) => {
      node.setAttribute("aria-hidden", "true");
      return node;
    };
    const rows = given.map((_, k) => {
      const base = `items.${k}`;
      const li = make("li", "item");
      if (k === 0) li.dataset.actBlock = "enter";
      const link = href(`${base}.link`);
      const row = make(link ? "a" : "div", "row");
      if (link) row.setAttribute("href", link);
      else row.tabIndex = 0;
      row.dataset.k = String(k);
      const fill = hidden(make("span", "fill"));
      const line = hidden(make("span", "line"));
      row.append(line);
      const bot = k === given.length - 1 ? hidden(make("span", "line bot")) : null;
      if (bot) row.append(bot);
      const meta = make("div", "meta");
      const type = has(`${base}.type`) ? text("span", "type", `${base}.type`) : null;
      const year = has(`${base}.year`) ? text("span", "year", `${base}.year`) : null;
      if (type) meta.append(type);
      if (year) meta.append(year);
      const mid = make("div", "mid");
      const nm = make("div", "nm");
      const name = text("span", "name", `${base}.name`);
      const peek = slot(`${base}.media`, { className: "peek" });
      nm.append(name, peek);
      mid.append(nm);
      row.append(meta, mid);
      li.append(fill, row);
      list.append(li);
      return { k, li, row, fill, line, bot, type, year, name, nm, peek, y: 0, h: 0 };
    });
    wrap.append(list);
    sec.append(wrap);
    root.append(sec);
    scope.listen(root, "click", (event) => {
      const a = event.target.closest?.("a");
      if (a && a.getAttribute("href") === "#") event.preventDefault();
    });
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
    let active = -1, hoverK = -1, focusK = -1, lastBy = "", soft = -1, pinned = -1, lite = false;
    const setActive = (k, how = "animate") => {
      const next = rows[k] ? k : -1;
      if (next === active) return;
      if (how !== "animate") root.classList.add("no-tr");
      if (active >= 0) rows[active].li.classList.remove("is-on");
      active = next;
      if (next >= 0) rows[next].li.classList.add("is-on");
      if (how !== "animate") {
        void root.offsetHeight;
        root.classList.remove("no-tr");
      }
      host.dataset.active = String(next);
    };
    const pick = () => {
      if (pinned >= 0) return pinned;
      if (lastBy === "hover" && hoverK >= 0) return hoverK;
      if (lastBy === "focus" && focusK >= 0) return focusK;
      if (hoverK >= 0) return hoverK;
      if (focusK >= 0) return focusK;
      return soft;
    };
    const sync = () => setActive(pick(), still || lite ? "instant" : "animate");
    host.dataset.active = "-1";
    host.dataset.pinned = "-1";
    rows.forEach((it, k) => {
      scope.listen(it.row, "pointerenter", (event) => {
        if (event.pointerType === "touch") return;
        hoverK = k;
        lastBy = "hover";
        soft = -1;
        sync();
      });
      scope.listen(it.row, "pointerleave", () => {
        if (hoverK === k) {
          hoverK = -1;
          sync();
        }
      });
    });
    scope.listen(list, "focusin", (event) => {
      const row = event.target.closest?.(".row");
      if (!row) return;
      let keyboard = true;
      try {
        keyboard = row.matches(":focus-visible");
      } catch {
      }
      if (!keyboard) return;
      focusK = Number(row.dataset.k);
      lastBy = "focus";
      soft = -1;
      sync();
    });
    scope.listen(list, "focusout", (event) => {
      const row = event.target.closest?.(".row");
      if (row && focusK === Number(row.dataset.k)) {
        focusK = -1;
        sync();
      }
    });
    const pickWatch = new MutationObserver(() => {
      if (pinned >= 0 && !rows[pinned]?.peek.classList.contains("is-picked")) {
        pinned = -1;
        host.dataset.pinned = "-1";
        sync();
      }
    });
    for (const it of rows) pickWatch.observe(it.peek, { attributes: true, attributeFilter: ["class"] });
    scope.observe(pickWatch);
    const pickNone = () => {
      pinned = -1;
      host.dataset.pinned = "-1";
      for (const node of root.querySelectorAll(".is-picked")) node.classList.remove("is-picked");
    };
    const setLite = (on) => {
      lite = on;
      root.classList.toggle("is-lite", on);
      host.dataset.quality = still ? "static" : on ? "simplified" : "full";
    };
    host.dataset.quality = still ? "static" : "full";
    let V = viewH(), W = 0, narrow = false, rh = 117, listH = 0;
    let A = { enter: [0, 1], browse: [1, 1.25], leave: [1.25, 2.25] };
    const computeActs = () => {
      const h = sec.offsetHeight / V;
      const B = Math.max(h, 1.05);
      A = { enter: [0, 1], browse: [1, B], leave: [B, Math.max(1 + h, B + 0.1)] };
    };
    let forced = null;
    const force = (y) => {
      if (still || !RISE) return;
      forced = { y, until: performance.now() + 1500, seen: false };
    };
    const paintRow = (it, p, lineNode = it.line) => {
      write(lineNode, "transform", p >= 1 ? "" : `scaleX(${outQuad(segment(p, 0, 0.85)).toFixed(4)})`);
      if (lineNode !== it.line) return;
      const e = outCubic(segment(p, 0.1, 1));
      write(it.name, "transform", p >= 1 ? "" : `translate3d(0,${((1 - e) * 0.4 * (it.h || rh)).toFixed(1)}px,0)`);
      const o = p >= 1 ? "" : segment(p, 0.4, 1).toFixed(3);
      write(it.type, "opacity", o);
      write(it.year, "opacity", o);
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
      const full = still || !RISE || Boolean(forced);
      const top = list.getBoundingClientRect().top, band = (BAND[0] - BAND[1]) * V;
      for (const it of rows) paintRow(it, full ? 1 : clamp((BAND[0] * V - (top + it.y)) / band));
      const last = rows.at(-1);
      if (last?.bot) paintRow(last, full ? 1 : clamp((BAND[0] * V - (top + listH)) / band), last.bot);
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
      const mx = narrow ? Math.max(16, 0.04 * W) : Math.max(12, 0.015 * W);
      rh = Math.max(0.13 * V, 96);
      const gap = 0.012 * W, ph = 0.8 * rh, pw = ph * 4 / 3;
      set("--mx", mx);
      set("--py", Math.max(40, 0.08 * V));
      set("--hg", narrow ? 20 : Math.max(20, 0.03 * V));
      set("--rh", rh);
      set("--sb", 0.18 * rh);
      set("--gap", gap);
      set("--ph", ph);
      set("--pw", pw);
      set("--shift", (gap + pw) / 2);
      set("--tw", 0.22 * W);
      set("--th", 0.22 * W * 0.75);
      const baseSize = narrow ? 0.1 * W : Math.min(0.06 * W, 96, 0.78 * rh);
      set("--ns", baseSize);
      for (const it of rows) it.name.style.fontSize = "";
      if (!narrow) {
        const inner = W - 2 * mx, pad = Math.max(16, 0.02 * W);
        const sizes2 = rows.map((it) => [it.name.offsetWidth, it.type?.offsetWidth || 0, it.year?.offsetWidth || 0]);
        rows.forEach((it, k) => {
          const [nameW, typeW, yearW] = sizes2[k];
          const room = inner - 2 * (Math.max(typeW, yearW) + pad) - (gap + pw);
          if (nameW > room && nameW > 0) it.name.style.fontSize = px(Math.max(baseSize * 0.3, baseSize * Math.max(room, 0) / nameW));
        });
      }
      for (const it of rows) {
        it.y = it.li.offsetTop;
        it.h = it.row.offsetHeight;
      }
      listH = list.offsetHeight;
      written.clear();
      for (const it of rows) for (const node of [it.line, it.bot, it.name, it.type, it.year]) if (node) {
        node.style.transform = "";
        node.style.opacity = "";
      }
      computeActs();
      update();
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
    const locate = (id) => {
      check();
      const [name, at] = PREVIEW[id] || [id, ACT_FOCUS[id]];
      const span = A[name];
      if (!Array.isArray(span) || at === void 0) return null;
      pickNone();
      hoverK = -1;
      focusK = -1;
      lastBy = "";
      soft = id === "peek" && rows[PEEK_ROW] ? PEEK_ROW : -1;
      setActive(soft, "instant");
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
        const m = /^items\.(\d+)\.(\w+)$/.exec(String(path));
        if (!m || !rows.length) {
          const y2 = reach(scrollFor(A.enter[0] + ACT_FOCUS.enter * (A.enter[1] - A.enter[0])));
          force(y2);
          window.scrollTo({ top: y2, behavior: "instant" });
          update();
          return;
        }
        const k = clamp(Number(m[1]), 0, rows.length - 1), it = rows[k];
        if (m[2] === "media") {
          pinned = k;
          host.dataset.pinned = String(k);
          soft = -1;
          setActive(k, "instant");
        }
        const y = reach(absTop(it.li) + it.h / 2 - viewH() / 2);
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
      }
    };
  }

  // components/inverted-row-peek-list/src/index.js
  var defaults = {
    "heading": "Selected clients",
    "items": [
      {
        "name": "Larkspur",
        "type": "Start-up",
        "year": "2026",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Hollow Pine",
        "type": "Product",
        "year": "2026",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Northwind",
        "type": "Start-up",
        "year": "2026",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Pebble & Co",
        "type": "Brand",
        "year": "2025",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Arcadia Run",
        "type": "Product",
        "year": "2025",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Fernway",
        "type": "Start-up",
        "year": "2025",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22660%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Quietmark",
        "type": "Brand",
        "year": "2024",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22300%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      },
      {
        "name": "Saltbox",
        "type": "Product",
        "year": "2024",
        "link": "#",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22900%22%20viewBox%3D%220%200%201200%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20264%20468%2C%20504%20522%2C%20720%20576%20S%201056%20486.00000000000006%2C%201200%20540%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20360%20630%2C%20720%20810%2C%201200%20684%20L%201200%20900%20L%200%20900%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%20600%20900%20C%20624%20828%2C%20696%20774%2C%20744%20738%22%20stroke%3D%22%23c5d3cc%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221200%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 50,
          "alt": ""
        }
      }
    ],
    "style": {
      "ground": "#1236c4",
      "light": "#f7f7f2"
    },
    "motion": {
      "peekMs": 400,
      "rise": true,
      "count": false
    },
    "font": {
      "serif": "",
      "body": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-inverted-row-peek-list",
    defaults,
    fields: [{ "path": "heading", "maxLength": 32 }, { "path": "items.0.name", "maxLength": 20 }, { "path": "items.0.type", "maxLength": 16 }, { "path": "items.0.year", "maxLength": 8 }, { "path": "items.1.name", "maxLength": 20 }, { "path": "items.1.type", "maxLength": 16 }, { "path": "items.1.year", "maxLength": 8 }, { "path": "items.2.name", "maxLength": 20 }, { "path": "items.2.type", "maxLength": 16 }, { "path": "items.2.year", "maxLength": 8 }, { "path": "items.3.name", "maxLength": 20 }, { "path": "items.3.type", "maxLength": 16 }, { "path": "items.3.year", "maxLength": 8 }, { "path": "items.4.name", "maxLength": 20 }, { "path": "items.4.type", "maxLength": 16 }, { "path": "items.4.year", "maxLength": 8 }, { "path": "items.5.name", "maxLength": 20 }, { "path": "items.5.type", "maxLength": 16 }, { "path": "items.5.year", "maxLength": 8 }, { "path": "items.6.name", "maxLength": 20 }, { "path": "items.6.type", "maxLength": 16 }, { "path": "items.6.year", "maxLength": 8 }, { "path": "items.7.name", "maxLength": 20 }, { "path": "items.7.type", "maxLength": 16 }, { "path": "items.7.year", "maxLength": 8 }],
    links: [{ "path": "items.0.link", "maxLength": 300 }, { "path": "items.1.link", "maxLength": 300 }, { "path": "items.2.link", "maxLength": 300 }, { "path": "items.3.link", "maxLength": 300 }, { "path": "items.4.link", "maxLength": 300 }, { "path": "items.5.link", "maxLength": 300 }, { "path": "items.6.link", "maxLength": 300 }, { "path": "items.7.link", "maxLength": 300 }],
    slots: [{ "path": "items.0.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "items.1.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "items.2.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "items.3.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "items.4.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "items.5.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "items.6.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }, { "path": "items.7.media", "width": 1200, "height": 900, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.peekMs", "type": "range", "min": 200, "max": 800 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
