/*! neon-sign-switch-on-close · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var NeonSignSwitchOnClose = (() => {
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

  // components/neon-sign-switch-on-close/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/neon-sign-switch-on-close/src/runtime/scope.js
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

  // components/neon-sign-switch-on-close/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/neon-sign-switch-on-close/src/runtime/media.js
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

  // components/neon-sign-switch-on-close/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/neon-sign-switch-on-close/src/runtime/form.js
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

  // components/neon-sign-switch-on-close/src/runtime/element.js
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

  // components/neon-sign-switch-on-close/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/neon-sign-switch-on-close/src/effect.js
  var INFO = 3;
  var SPANS = [["enter", 0, 0.45], ["light", 0.45, 1], ["leave", 1, 2]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { unlit: ["light", 1], half: ["light", 1], lit: ["light", 1], info: ["light", 1] };
  var DEF = { wall: "#150a26", neon1: "#ff3f95", neon2: "#2fe6ff", neon3: "#ffd84a", base: "#150a26", ink: "#f7f1ff", accent: "#ff3f95" };
  var rgbOf = (value) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const hex = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  var luminance = (rgb) => {
    const [r, g, b] = rgb.map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  var contrast = (a, b) => {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  var mixRgb = (a, b, p) => a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
  var hexOf = (rgb) => "#" + rgb.map((v) => clamp(v, 0, 255).toString(16).padStart(2, "0")).join("");
  var WHITE = [255, 255, 255];
  var BLACK = [0, 0, 0];
  var away = (bg) => contrast(WHITE, bg) >= contrast(BLACK, bg) ? WHITE : BLACK;
  var best = (bg, list) => list.reduce((a, b) => contrast(b, bg) > contrast(a, bg) ? b : a);
  var lift = (colour, bg, min) => {
    if (contrast(colour, bg) >= min) return colour;
    const end = away(bg);
    if (contrast(end, bg) < min) return end;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (contrast(mixRgb(end, colour, mid), bg) >= min) hi = mid;
      else lo = mid;
    }
    return mixRgb(end, colour, hi);
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const theme = palette === "theme";
    const st = theme ? get("base") : get("wall");
    const dark = luminance(st) < 0.2;
    const tx = lift(theme ? get("ink") : best(st, [get("ink"), get("base")]), st, 7);
    const raw = theme ? [get("accent"), tx, get("accent")] : [get("neon1"), get("neon2"), get("neon3")];
    const n = raw.map((c2) => lift(c2, st, 3));
    const c = raw.map((x) => lift(x, st, 4.5));
    const h = dark ? n.map((x) => lift(mixRgb(tx, x, 0.8), st, 7)) : c;
    const out = {
      st,
      tx,
      n1: n[0],
      n2: n[1],
      n3: n[2],
      c1: c[0],
      c2: c[1],
      c3: c[2],
      h1: h[0],
      h2: h[1],
      h3: h[2],
      o1: lift(mixRgb(tx, st, 0.3), st, 3.2),
      oS: lift(mixRgb(tx, st, 0.45), st, 4.5),
      o2: mixRgb(tx, st, 0.24),
      k3: lift(best(c[2], [st, tx, get("ink"), get("base")]), c[2], 4.5),
      sh: dark ? mixRgb(st, BLACK, 0.5) : mixRgb(st, tx, 0.94),
      ln: mixRgb(tx, st, 0.2)
    };
    const plan = { dark };
    for (const [key, value] of Object.entries(out)) plan[key] = hexOf(value);
    return plan;
  }
  var PLAN_KEYS = ["st", "tx", "n1", "n2", "n3", "c1", "c2", "c3", "h1", "h2", "h3", "o1", "oS", "o2", "k3", "sh", "ln"];
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Helvetica Neue", "Segoe UI", Arial, "PingFang SC", "Microsoft YaHei", sans-serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var css = `
.chapter{position:relative;display:flex;flex-direction:column;align-items:center;inline-size:100%;isolation:isolate;overflow:clip;
  padding:var(--pt,110px) var(--gx) 0;background:var(--st);color:var(--tx);
  --gx:48px;--sf:19px;--bf:17px;--af:15px;--itf:12px;--ixf:16px;--tf:13px;--cw:13px;--g1:30px;--g2:30px;--g3:18px;--gb:44px;--iy:30px;
  border:0 solid var(--wall);border-bottom-color:var(--base);border-left-color:var(--ink)}
.chapter.narrow{--gx:16px;--sf:16px;--bf:16px;--af:14px;--ixf:15px;--tf:11.5px;--cw:9px;--g1:24px;--g2:26px;--gb:36px;--iy:26px}
.bloom,.floor,.hang{position:absolute;pointer-events:none}
.bloom{inset:0;z-index:0;opacity:0;transition:opacity .22s linear;
  border:0 solid var(--neon1);border-bottom-color:var(--neon2);border-left-color:var(--neon3);caret-color:var(--accent);
  background:radial-gradient(58% 44% at 50% var(--by,36%),color-mix(in srgb,var(--n1) var(--b1),transparent),transparent 72%),
    radial-gradient(40% 58% at 9% 44%,color-mix(in srgb,var(--n2) var(--b2),transparent),transparent 72%),
    radial-gradient(40% 58% at 91% 44%,color-mix(in srgb,var(--n2) var(--b2),transparent),transparent 72%)}
.floor{left:0;right:0;bottom:0;z-index:0;block-size:var(--fh,18%);background:linear-gradient(to bottom,var(--sh),color-mix(in srgb,var(--sh) 35%,transparent))}
.floor::before{content:"";position:absolute;left:0;right:0;top:0;block-size:1px;background:linear-gradient(90deg,transparent,var(--ln) 16%,var(--ln) 84%,transparent)}
.pool{position:absolute;inset:0;opacity:0;transition:opacity .22s linear;
  background:radial-gradient(36% 130% at 50% 0,color-mix(in srgb,var(--n1) var(--b1),transparent),transparent 72%),
    radial-gradient(22% 100% at 13% 0,color-mix(in srgb,var(--n2) var(--b2),transparent),transparent 72%),
    radial-gradient(22% 100% at 87% 0,color-mix(in srgb,var(--n2) var(--b2),transparent),transparent 72%);
  -webkit-mask-image:repeating-linear-gradient(to bottom,rgb(0 0 0) 0 3px,rgb(0 0 0 / .42) 3px 7px);
  mask-image:repeating-linear-gradient(to bottom,rgb(0 0 0) 0 3px,rgb(0 0 0 / .42) 3px 7px)}
.hang{left:50%;top:0;z-index:1;inline-size:0;block-size:var(--ch,0px);transform-origin:50% 0}
.cable{position:absolute;left:-1px;top:0;inline-size:2px;block-size:100%;background:var(--o2)}
.pulse{position:absolute;left:-3px;top:-36px;inline-size:6px;block-size:36px;border-radius:3px;background:var(--h3);opacity:0;
  box-shadow:0 0 8px var(--n3),0 0 20px var(--n3)}
.col{position:relative;z-index:2;flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;
  inline-size:100%;padding-block-end:var(--gb)}
.sign{position:relative;max-inline-size:100%;transform-origin:50% calc(-1 * var(--so,200px))}
.frame{position:relative;inline-size:fit-content;min-inline-size:min(100%,280px);max-inline-size:100%;margin-inline:auto;
  font-size:var(--fs,120px);padding:max(.44em,34px) .62em max(.4em,28px);border-radius:var(--r)}
.narrow .frame{padding-inline:max(.36em,18px)}
.frame::before,.fg{content:"";position:absolute;inset:0;border-radius:inherit;border:clamp(3px,.026em,5px) solid var(--o2);pointer-events:none}
.fg{border-color:var(--h2);opacity:0;
  box-shadow:0 0 8px var(--n2),0 0 26px color-mix(in srgb,var(--n2) var(--hl),transparent),inset 0 0 8px var(--n2),inset 0 0 26px color-mix(in srgb,var(--n2) var(--hl),transparent)}
.sway .sign,.sway .hang{will-change:transform}
.fg.lit,.tb.lit{opacity:1}
.tag{position:absolute;left:50%;top:0;z-index:1;transform:translate(-50%,-50%);padding:.64em 1.15em .58em 1.35em;background:var(--st);
  border-radius:calc(var(--r) * .45);font:700 var(--tf)/1 ${BODY};letter-spacing:.2em;text-transform:uppercase;white-space:nowrap;
  --off:var(--oS);--on:var(--c3);--hot:var(--h3);--glw:0 0 4px var(--n3),0 0 12px var(--n3)}
.tag::before,.tb{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid var(--o2);pointer-events:none}
.tb{border-color:var(--h3);opacity:0;
  box-shadow:0 0 6px var(--n3),0 0 18px color-mix(in srgb,var(--n3) var(--hl),transparent),inset 0 0 6px color-mix(in srgb,var(--n3) var(--hl),transparent)}
.head{margin:0;font:700 1em/1.06 ${DISPLAY};letter-spacing:-.012em;text-align:center;text-wrap:balance;overflow-wrap:break-word;
  --off:var(--o1);--on:var(--c1);--hot:var(--h1);
  --glw:0 0 .03em var(--n1),0 0 .1em var(--n1),0 0 .24em var(--n1),0 0 .5em color-mix(in srgb,var(--n1) var(--hl),transparent)}
.head .glow .w{-webkit-text-stroke:.028em var(--n1);paint-order:stroke fill}
.lite .head{--glw:0 0 .03em var(--n1),0 0 .12em var(--n1)}
.day .head{--glw:0 0 .14em color-mix(in srgb,var(--n1) 40%,transparent),0 0 .42em color-mix(in srgb,var(--n1) var(--hl),transparent)}
.day .head .glow .w{-webkit-text-stroke:0}
.tube{position:relative;display:block}
.core{display:block}
.glow{position:absolute;inset:0;display:block;pointer-events:none;user-select:none;-webkit-user-select:none}
.core .w{color:var(--off)}
.core .w.lit{color:var(--on)}
.glow .w{opacity:0;color:var(--hot);text-shadow:var(--glw)}
.glow .w.lit{opacity:1}
.below{display:flex;flex-direction:column;align-items:center;inline-size:100%;margin-block-start:var(--g1)}
.dim{transition:opacity .7s cubic-bezier(.2,.7,.2,1)}
.chapter:not(.lit) .dim{opacity:.5}
.still .dim,.still .bloom,.still .pool{transition:none}
.sub{margin:0;max-inline-size:34em;font:400 var(--sf)/1.5 ${BODY};text-align:center;color:var(--tx);text-wrap:pretty}
.cta{display:flex;align-items:center;justify-content:center;gap:calc(var(--cw) * 1.6);max-inline-size:100%}
.sub + .cta{margin-block-start:var(--g2)}
.chevs{display:flex;flex:none;gap:calc(var(--cw) * .45)}
.chevs.r{transform:scaleX(-1)}
.nochev .chevs{display:none}
.chev{position:relative;display:block;inline-size:var(--cw);block-size:calc(var(--cw) * 1.7)}
.chev svg{position:absolute;inset:0;inline-size:100%;block-size:100%;overflow:visible;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.chev .d{stroke:var(--o2)}
.chev .l{stroke:var(--h3);opacity:0;filter:drop-shadow(0 0 3px var(--n3)) drop-shadow(0 0 8px var(--n3))}
.chapter.lit .chev .l{opacity:1}
.chapter.lit.chase .chev .l{animation:nsso-chase 1.08s steps(1,end) infinite;animation-delay:calc(var(--i) * .16s - 1.08s)}
.chapter.away .chev .l{animation-play-state:paused}
@keyframes nsso-chase{0%{opacity:1}42%{opacity:.14}100%{opacity:.14}}
.btn{position:relative;display:inline-flex;align-items:center;gap:.6em;min-inline-size:0;padding:.92em 1.6em;border-radius:var(--r);
  border:2px solid var(--c3);color:var(--c3);font:600 var(--bf)/1.15 ${BODY};text-decoration:none;text-align:center;
  box-shadow:0 0 8px color-mix(in srgb,var(--n3) var(--hl),transparent),inset 0 0 8px color-mix(in srgb,var(--n3) 30%,transparent);
  transition:background-color .18s linear,color .18s linear,box-shadow .18s linear}
a.btn:hover,a.btn:focus-visible{background:var(--c3);color:var(--k3);box-shadow:0 0 14px var(--n3),0 0 34px color-mix(in srgb,var(--n3) var(--hl),transparent)}
a.btn:focus-visible{outline:2px solid var(--tx);outline-offset:4px}
.btn svg{flex:none;inline-size:1em;block-size:1em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.alt{margin-block-start:var(--g3);font:500 var(--af)/1.3 ${BODY};color:var(--tx);text-align:center;text-decoration:none}
a.alt{text-decoration:underline;text-decoration-color:var(--ln);text-underline-offset:.3em}
a.alt:hover{text-decoration-color:var(--c3)}
.info{position:relative;z-index:2;flex:none;display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));
  inline-size:min(100%,1120px);padding-block:var(--iy) calc(var(--iy) * 1.2)}
.cell{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.55em;min-inline-size:0;padding-inline:20px;text-align:center}
.cell + .cell{border-inline-start:1px solid var(--ln)}
.it{font:600 var(--itf)/1.2 ${BODY};letter-spacing:.18em;text-transform:uppercase;color:var(--c2)}
.ix{font:400 var(--ixf)/1.45 ${BODY};color:var(--tx);text-decoration:none;overflow-wrap:anywhere}
a.ix:hover{text-decoration:underline;text-underline-offset:.25em}
.narrow .info{grid-template-columns:minmax(0,1fr);gap:22px}
.narrow .cell + .cell{border:0}
`;
  var CHEVRON = '<path d="M2 2l6 6.5L2 15"/>';
  var ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';
  var readAt = (object, path) => path.split(".").reduce((value, key) => value?.[key], object);
  var filled = (value) => String(value ?? "").trim().length > 0;
  function flickFrames(amount) {
    if (amount < 0.05) return { frames: [{ opacity: 0 }, { opacity: 1 }], ms: 160 };
    const blips = 1 + Math.round(amount * 4), parts = [];
    let t = 0;
    for (let i = 0; i < blips; i++) {
      parts.push([t, 0.55 + Math.random() * 0.45]);
      t += 20 + Math.random() * 50;
      parts.push([t, Math.random() * 0.15]);
      t += 30 + Math.random() * (60 + 70 * amount);
    }
    parts.push([t, 1]);
    const total = t + 80, frames = [{ opacity: 0, offset: 0 }];
    let prev = 0;
    for (const [at, value] of parts) {
      const offset = +(at / total).toFixed(4);
      frames.push({ opacity: prev, offset }, { opacity: value, offset });
      prev = value;
    }
    frames.push({ opacity: 1, offset: 1 });
    return { frames, ms: total };
  }
  var BUZZ = [[0, 1], [0.12, 0.2], [0.3, 1], [0.44, 0.45], [0.6, 1]];
  function setup(ctx) {
    const { host, root, config, scope, make, text, href } = ctx;
    const motion = config.motion || {};
    const quality = ctx.quality || null;
    const short = () => window.innerHeight < 520;
    const still = Boolean(ctx.reduced) || quality === "static" || short();
    const lite = quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const D = lite ? 700 : clamp(Number(motion.switchMs ?? 1800), 600, 4e3);
    const F = lite ? 0 : clamp(Number(motion.flicker ?? 0.6), 0, 1);
    const chaseOn = motion.chase !== false && !lite && !still;
    const buzzOn = motion.buzz !== false && !lite && !still;
    const replay = Boolean(motion.replay);
    const swayOn = motion.sway !== false && !lite && !still;
    const radius = clamp(Number(motion.radius ?? 26), 0, 40) * (narrow ? 0.7 : 1);
    const chapter = make("section", `chapter${narrow ? " narrow" : ""}${still ? " still lit" : ""}${lite ? " lite" : ""}${chaseOn ? " chase" : ""}${swayOn ? " sway" : ""}`);
    const plan = colourPlan(config.style, palette);
    if (!plan.dark) chapter.classList.add("day");
    for (const key of PLAN_KEYS) chapter.style.setProperty(`--${key}`, plan[key]);
    chapter.style.setProperty("--hl", plan.dark ? "72%" : "36%");
    chapter.style.setProperty("--b1", plan.dark ? "40%" : "16%");
    chapter.style.setProperty("--b2", plan.dark ? "22%" : "10%");
    chapter.style.setProperty("--r", `${radius}px`);
    chapter.dataset.palette = palette;
    root.append(chapter);
    const bloom = make("div", "bloom"), floor = make("div", "floor"), pool = make("div", "pool");
    const hang = make("div", "hang"), pulse = make("span", "pulse");
    for (const node of [bloom, floor, hang]) node.setAttribute("aria-hidden", "true");
    floor.append(pool);
    hang.append(make("span", "cable"), pulse);
    chapter.append(bloom, floor, hang);
    const fillWords = (el, value) => {
      const out = [];
      el.textContent = "";
      for (const piece of value.split(/(\s+)/)) {
        if (!piece) continue;
        if (/^\s+$/.test(piece)) {
          el.append(" ");
          continue;
        }
        const word = make("span", "w", piece);
        el.append(word);
        out.push(word);
      }
      return out;
    };
    const tube = (path) => {
      const value = String(readAt(config, path) ?? "").trim();
      const box = make("span", "tube"), core = text("span", "core", path), glow = make("span", "glow");
      glow.dataset.fieldCopy = path;
      glow.setAttribute("aria-hidden", "true");
      const cw = fillWords(core, value), gw = fillWords(glow, value);
      box.append(core, glow);
      return { box, cw, gw };
    };
    const col = make("div", "col"), sign = make("div", "sign"), frame = make("div", "frame"), fg = make("span", "fg");
    sign.dataset.actBlock = "light";
    chapter.dataset.actBlock = "enter";
    col.dataset.actBlock = "leave";
    const units = [];
    let tagEl = null;
    if (filled(config.tag)) {
      tagEl = make("div", "tag");
      const t = tube("tag"), tb = make("span", "tb");
      tagEl.append(t.box, tb);
      units.push({ anim: [...t.gw, tb], mark: [...t.cw, ...t.gw, tb], at: 0.16, level: 0.14 });
    }
    units.push({ anim: [fg], mark: [fg], at: tagEl ? 0.3 : 0.18, level: 0.38 });
    const head = make("h2", "head"), ht = tube("heading");
    head.append(ht.box);
    const nWords = ht.cw.length, step = nWords > 1 ? Math.min(0.14, 0.34 / (nWords - 1)) : 0;
    ht.cw.forEach((word, i) => units.push({ anim: [ht.gw[i]], mark: [word, ht.gw[i]], at: 0.44 + i * step, level: 0.38 + 0.62 * (i + 1) / nWords, word: true }));
    const lastAt = 0.44 + Math.max(0, nWords - 1) * step;
    frame.append(fg, head);
    if (tagEl) frame.append(tagEl);
    sign.append(frame);
    col.append(sign);
    const below = make("div", "below dim");
    if (filled(config.subline)) below.append(text("p", "sub", "subline"));
    let cta = null;
    if (filled(config.cta?.label)) {
      cta = make("div", "cta");
      const chevs = (side) => {
        const group = make("span", `chevs ${side}`);
        group.setAttribute("aria-hidden", "true");
        for (let i = 0; i < 3; i++) {
          const chev = make("span", "chev");
          chev.style.setProperty("--i", String(i));
          chev.innerHTML = `<svg class="d" viewBox="0 0 10 17">${CHEVRON}</svg><svg class="l" viewBox="0 0 10 17">${CHEVRON}</svg>`;
          group.append(chev);
        }
        return group;
      };
      const to = href("cta.link"), btn = make(to ? "a" : "span", "btn");
      if (to) btn.href = to;
      btn.append(text("span", "bl", "cta.label"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      cta.append(chevs("l"), btn, chevs("r"));
      below.append(cta);
    }
    if (filled(config.alt?.label)) {
      const to = href("alt.link"), alt = text(to ? "a" : "span", "alt", "alt.label");
      if (to) alt.href = to;
      below.append(alt);
    }
    if (below.childElementCount) col.append(below);
    chapter.append(col);
    let info = null;
    const cells = (Array.isArray(config.info) ? config.info : []).slice(0, INFO).map((item, k) => ({ k, title: filled(item?.title), body: filled(item?.text) })).filter((item) => item.title || item.body);
    if (cells.length) {
      info = make("div", "info dim");
      info.style.setProperty("--n", String(cells.length));
      for (const { k, title, body } of cells) {
        const cell = make("div", "cell");
        if (title) cell.append(text("span", "it", `info.${k}.title`));
        if (body) {
          const to = href(`info.${k}.link`), line = text(to ? "a" : "span", "ix", `info.${k}.text`);
          if (to) line.href = to;
          cell.append(line);
        }
        info.append(cell);
      }
      chapter.append(info);
    }
    let W = 0, H = 0, cableLen = 0;
    const px = (n) => `${Math.round(n * 100) / 100}px`;
    function layout() {
      sign.style.transform = "";
      hang.style.transform = "";
      W = chapter.clientWidth || window.innerWidth;
      H = window.innerHeight;
      const minH = clamp(H, 560, 1200);
      chapter.style.minBlockSize = px(minH);
      chapter.style.setProperty("--pt", px(narrow ? clamp(0.11 * H, 64, 110) : clamp(0.13 * H, 84, 150)));
      const base = Math.max(34, narrow ? 0.17 * W : Math.min(0.125 * W, 0.21 * H));
      const pad = narrow ? 0.36 : 0.62, room = col.clientWidth;
      frame.style.setProperty("--fs", px(base));
      head.style.whiteSpace = "nowrap";
      head.style.inlineSize = "max-content";
      const perEm = head.offsetWidth / base;
      head.style.whiteSpace = "";
      head.style.inlineSize = "";
      const oneLine = room / (perEm + 2 * pad + 0.02);
      let f = base;
      if (oneLine >= (narrow ? 0.9 : 0.7) * base) {
        f = Math.min(base, oneLine);
        for (let i = 0; i < 5; i++) {
          frame.style.setProperty("--fs", px(f));
          if (head.offsetHeight < f * 1.06 * 1.5) break;
          f *= 0.97;
        }
      } else {
        const maxLines = narrow ? 4 : 3, cap = (narrow ? 0.62 : 0.5) * minH;
        for (let i = 0; i < 18; i++) {
          frame.style.setProperty("--fs", px(f));
          const lines = Math.round(head.offsetHeight / (f * 1.06));
          const wide = ht.cw.some((word) => word.offsetWidth > head.clientWidth + 1);
          if (lines <= maxLines && !wide && frame.offsetHeight <= cap || f <= 28) break;
          f *= 0.93;
        }
      }
      frame.style.setProperty("--fs", px(f));
      if (cta) {
        chapter.classList.remove("nochev");
        if (cta.scrollWidth > cta.clientWidth + 1) chapter.classList.add("nochev");
      }
      const top = chapter.getBoundingClientRect().top, fr = frame.getBoundingClientRect();
      cableLen = Math.max(0, (tagEl || frame).getBoundingClientRect().top - top);
      chapter.style.setProperty("--ch", px(cableLen));
      chapter.style.setProperty("--so", px(Math.max(0, sign.getBoundingClientRect().top - top)));
      applySwing();
      chapter.style.setProperty("--by", `${((fr.top + fr.height / 2 - top) / Math.max(1, chapter.offsetHeight) * 100).toFixed(2)}%`);
      chapter.style.setProperty("--fh", px(info ? info.offsetHeight + 0.045 * minH : 0.15 * minH));
    }
    let ang = 0, vel = 0, swingOff = null, lastY = window.scrollY;
    function applySwing() {
      const turn = Math.abs(ang) < 2e-3 ? "" : `rotate(${ang.toFixed(3)}deg)`;
      sign.style.transform = turn;
      hang.style.transform = turn;
    }
    const stopSwing = () => {
      ang = 0;
      vel = 0;
      if (swingOff) {
        swingOff();
        swingOff = null;
      }
      applySwing();
    };
    const swingTick = (time, delta) => {
      for (let rem = Math.min(delta, 64); rem > 0; rem -= 8) {
        const h = Math.min(rem, 8) / 1e3;
        vel += (-38 * ang - 2.6 * vel) * h;
        ang += vel * h;
      }
      if (Math.abs(ang) < 4e-3 && Math.abs(vel) < 0.02) stopSwing();
      else applySwing();
    };
    const kick = (push) => {
      if (!swayOn) return;
      vel = clamp(vel + push, -9, 9);
      if (!swingOff) swingOff = scope.loop(swingTick);
    };
    let phase = still ? "on" : "off";
    let frozen = null, frozenY = 0;
    let level = still ? 1 : 0, buzzOff = null;
    const pending = /* @__PURE__ */ new Set(), anims = /* @__PURE__ */ new Set();
    const later = (fn, ms) => {
      let off = null;
      off = scope.later(() => {
        pending.delete(off);
        fn();
      }, ms);
      pending.add(off);
    };
    const play = (node, frames, ms, done) => {
      const anim = node.animate(frames, { duration: ms, fill: "forwards" });
      anims.add(anim);
      anim.onfinish = () => {
        anims.delete(anim);
        if (done) done();
        anim.cancel();
      };
    };
    scope.add(() => {
      for (const anim of anims) anim.cancel();
      anims.clear();
    });
    const setLevel = (value) => {
      level = value;
      const shown = value >= 1 ? "1" : value.toFixed(3);
      bloom.style.opacity = shown;
      pool.style.opacity = shown;
    };
    const clearRun = () => {
      for (const off of [...pending]) off();
      pending.clear();
      for (const anim of [...anims]) anim.cancel();
      anims.clear();
    };
    const markUnit = (unit, on) => {
      for (const node of unit.mark) node.classList.toggle("lit", on);
    };
    function lightUnit(unit) {
      const { frames, ms } = flickFrames(F), from = level, to = unit.level;
      unit.anim.forEach((node, i) => play(node, frames, ms, i ? null : () => markUnit(unit, true)));
      const glowFrames = frames.map((frame2) => ({ ...frame2, opacity: +(from + (to - from) * frame2.opacity).toFixed(3) }));
      level = to;
      play(bloom, glowFrames, ms, () => {
        bloom.style.opacity = to >= 1 ? "1" : to.toFixed(3);
      });
      play(pool, glowFrames, ms, () => {
        pool.style.opacity = to >= 1 ? "1" : to.toFixed(3);
      });
    }
    function finish() {
      clearRun();
      for (const unit of units) markUnit(unit, true);
      chapter.classList.add("lit");
      setLevel(1);
      phase = "on";
      armBuzz();
    }
    function reset() {
      clearRun();
      for (const unit of units) markUnit(unit, false);
      chapter.classList.remove("lit");
      setLevel(0);
      phase = "off";
    }
    function start() {
      if (phase !== "off") return;
      phase = "run";
      kick(5);
      if (!lite) play(pulse, [
        { transform: "translateY(0)", opacity: 0 },
        { opacity: 1, offset: 0.15 },
        { opacity: 1, offset: 0.8 },
        { transform: `translateY(${Math.round(cableLen + 36)}px)`, opacity: 0 }
      ], Math.max(160, 0.18 * D));
      for (const unit of units) later(() => lightUnit(unit), unit.at * D);
      later(() => chapter.classList.add("lit"), (lastAt + 0.1) * D);
      later(finish, D + 700);
    }
    function half() {
      reset();
      const words = units.filter((unit) => unit.word), lit = Math.ceil(words.length / 2);
      let reached = 0;
      for (const unit of units) {
        if (unit.word && words.indexOf(unit) >= lit) continue;
        markUnit(unit, true);
        reached = Math.max(reached, unit.level);
      }
      setLevel(Math.min(reached, 0.8));
    }
    function armBuzz() {
      if (!buzzOn || buzzOff) return;
      buzzOff = scope.later(() => {
        buzzOff = null;
        if (phase === "on" && frozen === null && inView() && ht.gw.length) {
          const node = ht.gw[Math.floor(Math.random() * ht.gw.length)], frames = [];
          let prev = 1;
          for (const [offset, value] of BUZZ) {
            frames.push({ opacity: prev, offset }, { opacity: value, offset });
            prev = value;
          }
          frames.push({ opacity: 1, offset: 1 });
          play(node, frames, 300, null);
        }
        armBuzz();
      }, 3800 + Math.random() * 5200);
    }
    const inView = () => {
      const b = chapter.getBoundingClientRect();
      return b.bottom > 0 && b.top < window.innerHeight;
    };
    function check() {
      if (still) return;
      const vh = window.innerHeight, cb = chapter.getBoundingClientRect();
      chapter.classList.toggle("away", cb.bottom <= 0 || cb.top >= vh);
      if (frozen !== null) {
        if (Math.abs(window.scrollY - frozenY) <= 40) return;
        frozen = null;
        reset();
      }
      if (phase === "off") {
        const b = sign.getBoundingClientRect();
        if (cb.bottom < 0) {
          if (!replay) finish();
        } else if (cb.top < vh && b.top + b.height / 2 < 0.8 * vh) start();
      } else if (phase === "on" && replay && (cb.bottom <= 0 || cb.top >= vh)) reset();
    }
    if (!still) {
      scope.listen(window, "scroll", () => {
        const y = window.scrollY, dy = y - lastY;
        lastY = y;
        check();
        if (Math.abs(dy) < 0.3 * window.innerHeight && inView()) kick(clamp(dy * 0.012, -1.5, 1.5));
      }, { passive: true });
      const poll = () => {
        check();
        scope.later(poll, 150);
      };
      scope.later(poll, 150);
    }
    let lastW = -1, lastH = -1;
    const relayout = () => {
      layout();
      lastW = W;
      lastH = H;
      check();
    };
    const wasShort = short();
    scope.listen(window, "resize", () => {
      const nowNarrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
      if (nowNarrow !== narrow || !ctx.reduced && quality !== "static" && short() !== wasShort) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      if (chapter.clientWidth !== lastW || window.innerHeight !== lastH) relayout();
    });
    const sizeWatch = new ResizeObserver(() => {
      if (chapter.clientWidth === lastW) return;
      if ((host.getBoundingClientRect().width || window.innerWidth) < 720 !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    sizeWatch.observe(chapter);
    scope.observe(sizeWatch);
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    if (still) {
      for (const unit of units) markUnit(unit, true);
      setLevel(1);
    }
    layout();
    lastW = W;
    lastH = H;
    check();
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const posFor = (act) => {
      const vh = window.innerHeight, cb = chapter.getBoundingClientRect(), top = cb.top + window.scrollY, h = cb.height;
      const end = top + (h >= vh ? h - vh : (h - vh) / 2);
      let y = end;
      if (act === "enter") y = top - 0.7 * vh;
      else if (act === "light" && h > 1.02 * vh) {
        const b = sign.getBoundingClientRect();
        y = clamp(b.top + window.scrollY + b.height / 2 - 0.5 * vh, top - 0.3 * vh, end);
      }
      return Math.round(Math.min(maxScroll(), Math.max(0, y)));
    };
    function locate(id) {
      const key = String(id), preview = PREVIEW_POINTS[key], act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      const y = posFor(key === "info" ? "leave" : act);
      stopSwing();
      lastY = y;
      if (!still) {
        if (key === "enter" || key === "unlit") {
          reset();
          frozen = "off";
          frozenY = y;
        } else if (key === "half") {
          half();
          frozen = "half";
          frozenY = y;
        } else {
          frozen = null;
          finish();
        }
      }
      return y;
    }
    const reveal = (path) => {
      const y = locate(/^(tag|heading)/.test(String(path || "")) ? "lit" : "info");
      if (y !== null) window.scrollTo({ top: y, behavior: "instant" });
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/neon-sign-switch-on-close/src/index.js
  var defaults = {
    "tag": "Open late",
    "heading": "Come on in.",
    "subline": "Hand-pulled noodles, cold beer and a long counter that stays lit until the last bowl. Walk-ins are always welcome.",
    "cta": {
      "label": "Book a table",
      "link": "#book"
    },
    "alt": {
      "label": "or call 555 0142",
      "link": "tel:5550142"
    },
    "info": [
      {
        "title": "Hours",
        "text": "Tue – Sun · 5 pm to 1 am",
        "link": ""
      },
      {
        "title": "Find us",
        "text": "27 Lampwick Lane, Old Quarter",
        "link": "#map"
      },
      {
        "title": "Say hello",
        "text": "hello@lampwick.example",
        "link": "mailto:hello@lampwick.example"
      }
    ],
    "style": {
      "wall": "#150a26",
      "neon1": "#ff3f95",
      "neon2": "#2fe6ff",
      "neon3": "#ffd84a",
      "base": "#150a26",
      "ink": "#f7f1ff",
      "accent": "#ff3f95"
    },
    "motion": {
      "switchMs": 1800,
      "flicker": 0.6,
      "chase": true,
      "buzz": true,
      "sway": true,
      "replay": false,
      "radius": 26,
      "palette": "brand"
    },
    "font": {
      "display": "",
      "body": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-neon-sign-switch-on-close",
    defaults,
    fields: [{ "path": "tag", "maxLength": 16 }, { "path": "heading", "maxLength": 40, "required": true }, { "path": "subline", "maxLength": 160 }, { "path": "cta.label", "maxLength": 24 }, { "path": "alt.label", "maxLength": 36 }, { "path": "info.0.title", "maxLength": 18 }, { "path": "info.0.text", "maxLength": 64 }, { "path": "info.1.title", "maxLength": 18 }, { "path": "info.1.text", "maxLength": 64 }, { "path": "info.2.title", "maxLength": 18 }, { "path": "info.2.text", "maxLength": 64 }],
    links: [{ "path": "cta.link", "maxLength": 300 }, { "path": "alt.link", "maxLength": 300 }, { "path": "info.0.link", "maxLength": 300 }, { "path": "info.1.link", "maxLength": 300 }, { "path": "info.2.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.switchMs", "type": "range", "min": 600, "max": 4e3 }, { "path": "motion.flicker", "type": "range", "min": 0, "max": 1 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 40 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
