/*! pouring-strata-share-fill · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var PouringStrataShareFill = (() => {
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

  // components/pouring-strata-share-fill/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/pouring-strata-share-fill/src/runtime/scope.js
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

  // components/pouring-strata-share-fill/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/pouring-strata-share-fill/src/runtime/media.js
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

  // components/pouring-strata-share-fill/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/pouring-strata-share-fill/src/runtime/form.js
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

  // components/pouring-strata-share-fill/src/runtime/element.js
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

  // components/pouring-strata-share-fill/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var lerp = (from, to, t) => from + (to - from) * t;
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/pouring-strata-share-fill/src/effect.js
  var COUNT = 5;
  var MAX_ITEMS = 6;
  var LEAD = 0.15;
  var LENGTHS = { pace: 0.8, top: 0.8 };
  var lengthOf = (motion, key) => {
    const v = Number(motion?.[key]);
    return clamp(Number.isFinite(v) ? v : LENGTHS[key], 0.5, 1.4);
  };
  var HEAD = [0.02, 0.08];
  var POUR = [0.08, 0.76];
  var TAIL = [0.76, 0.82];
  var TOP_HEAD = [0.01, 0.06];
  var TOP_POUR = [0.06, 0.6];
  var TOP_TAIL = [0.6, 0.66];
  var CALM = [0.6, 0.9];
  var pourFrac = (k, u) => +((LEAD + (k + u) * LENGTHS.pace) / (LEAD + COUNT * LENGTHS.pace)).toFixed(4);
  var ACT_FOCUS = { enter: 0.9, pour: pourFrac(0, 0.92), top: 0.97, leave: 0.05 };
  var PREVIEW_POINTS = { first: ["pour", pourFrac(0, 0.92)], pouring: ["pour", pourFrac(2, 0.42)], full: ["pour", pourFrac(COUNT - 1, 0.95)], topped: ["top", 0.97] };
  var DEF = {
    paper: "#f7f0e1",
    tone1: "#e4572e",
    tone2: "#f2c14e",
    tone3: "#17807e",
    tone4: "#f39ab4",
    tone5: "#2d4fd1",
    tone6: "#7a4fd6",
    base: "#f7f0e1",
    ink: "#221a14",
    accent: "#f2c14e"
  };
  var TONES = 6;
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
  var rgba = (rgb, alpha) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha.toFixed(3)})`;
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
    const st = theme ? get("base") : get("paper");
    const tx = lift(theme ? get("ink") : best(st, [get("ink"), get("base")]), st, 7);
    const accent = get("accent");
    const tones = theme ? [accent, mixRgb(accent, st, 0.62), mixRgb(tx, st, 0.86), mixRgb(accent, tx, 0.6), mixRgb(accent, st, 0.34), mixRgb(tx, st, 0.62)] : Array.from({ length: TONES }, (_, i) => get(`tone${i + 1}`));
    const cap = tx, capOn = lift(best(cap, [st, get("base"), get("paper")]), cap, 7);
    const btn = contrast(accent, cap) >= 3 ? accent : capOn;
    return {
      st,
      tx,
      cap,
      capOn,
      btn,
      mu: lift(mixRgb(tx, st, 0.7), st, 4.5),
      btnOn: lift(best(btn, [cap, capOn, tx, st]), btn, 4.5),
      tones,
      on: tones.map((tone) => lift(best(tone, [tx, st]), tone, 4.5)),
      hi: tones.map((tone) => mixRgb(st, tone, 0.42)),
      deep: tones.map((tone) => mixRgb(tone, BLACK, 0.87)),
      capDeep: mixRgb(cap, BLACK, 0.8),
      capHi: mixRgb(st, cap, 0.3)
    };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Helvetica Neue", "Segoe UI", Arial, "PingFang SC", "Microsoft YaHei", sans-serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var css = `
.chapter{position:relative;inline-size:100%;background:var(--st);color:var(--tx);
  --px:7%;--py:64px;--gap:2.4%;--hf:52px;--of:42px;--mf:26px;--tf:17px;--nw:17%;
  border:0 solid var(--paper);border-bottom-color:var(--base);border-left-color:var(--ink);outline:0 solid var(--tone1);caret-color:var(--accent)}
.track{position:relative}
.stage{position:sticky;top:0;inline-size:100%;overflow:clip;background:var(--st)}
.liquid{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;display:block;pointer-events:none}
.air{position:absolute;left:0;top:0;inline-size:100%;block-size:var(--ah);padding:var(--py) var(--px) 0;
  border:0 solid var(--tone2);border-bottom-color:var(--tone3);border-left-color:var(--tone4);outline:0 solid var(--tone5);caret-color:var(--tone6)}
.air .in{max-inline-size:56%}
.kicker{margin:0 0 1em;font:600 13px/1.2 ${BODY};letter-spacing:.16em;text-transform:uppercase;color:var(--mu)}
.heading{margin:0;font:700 var(--hf)/1.05 ${DISPLAY};letter-spacing:-.02em;text-wrap:balance}
.band{position:absolute;left:0;inline-size:100%;display:flex;align-items:center;gap:var(--gap);padding-inline:var(--px);color:var(--on)}
.num{position:relative;flex:none;inline-size:auto;min-inline-size:var(--nw);max-inline-size:var(--nmax,34%);font:700 var(--nf,72px)/1 ${DISPLAY};letter-spacing:-.03em;text-align:right;white-space:normal;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.amt{display:block}
.cnt{position:absolute;inset:0;display:none}
.num.counting .amt{visibility:hidden}
.num.counting .cnt{display:block}
.noamt .num{display:none}
.txt{min-inline-size:0;max-inline-size:46em;overflow-wrap:anywhere}
.name{margin:0;font:700 var(--mf)/1.15 ${DISPLAY};letter-spacing:-.01em}
.text{margin:.35em 0 0;font:400 var(--tf)/1.42 ${BODY};display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--lc,3);overflow:hidden}
.outro{position:absolute;left:0;top:0;inline-size:100%;block-size:var(--ah);display:flex;flex-direction:column;justify-content:center;padding-inline:var(--px);color:var(--co)}
.outro .in{display:flex;flex-direction:column;align-items:flex-start;max-inline-size:62%}
.oh{margin:0;font:700 var(--of)/1.08 ${DISPLAY};letter-spacing:-.02em;text-wrap:balance}
.ot{margin:.6em 0 0;font:400 var(--tf)/1.45 ${BODY};max-inline-size:34em}
.btn{display:inline-flex;align-items:center;gap:.55em;margin-block-start:1.15em;padding:.85em 1.5em;border-radius:999px;background:var(--bt);color:var(--bo);
  font:600 16px/1.1 ${BODY};text-decoration:none;transition:transform .18s ease-out}
a.btn:hover{transform:translateY(-2px)}
a.btn:focus-visible{outline:2px solid var(--co);outline-offset:3px}
.btn svg{flex:none;inline-size:1em;block-size:1em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.rail{position:absolute;left:26px;top:var(--rt,60%);display:flex;flex-direction:column-reverse;gap:12px;transform:translateY(-50%)}
.dot{display:block;inline-size:12px;block-size:12px;padding:0;border-radius:50%;border:2px solid var(--tx);background:var(--st);cursor:pointer;
  transition:transform .2s ease-out}
.dot.on{transform:scale(1.5)}
.dot:focus-visible{outline:2px solid var(--tx);outline-offset:3px;box-shadow:0 0 0 2px var(--st)}
.mirror .band{flex-direction:row-reverse}
.mirror .num{text-align:left}
.mirror .txt,.mirror .air .in{text-align:right}
.mirror .air .in{margin-inline-start:auto}
.mirror .outro{align-items:flex-end}
.mirror .outro .in{align-items:flex-end;text-align:right}
.mirror .rail{left:auto;right:26px}
.narrow{--px:16px;--gap:12px;--hf:30px;--of:26px;--mf:17px;--tf:14px;--nw:92px}
.narrow .band{--nf:40px;--nmax:50%;padding-inline-end:28px}
.narrow.mirror .band{padding-inline:28px 16px}
.narrow.still .band{padding-inline:16px}
.narrow .air .in{max-inline-size:76%}
.narrow .outro .in{max-inline-size:100%}
.narrow .num{text-align:left}
.narrow.mirror .num{text-align:right}
.narrow .rail{left:auto;right:7px;gap:10px}
.narrow.mirror .rail{right:auto;left:7px}
.narrow .dot{inline-size:10px;block-size:10px}
.narrow .btn{font-size:15px}
.still .air{position:relative;block-size:auto;padding-block-end:calc(var(--py) * .9)}
.still .band{position:relative;min-block-size:var(--sh,120px);padding-block:26px;background:var(--bg)}
.still .outro{position:relative;block-size:auto;padding-block:56px 64px;background:var(--cap)}
.still .text{display:block;overflow:visible}
.chapter:not(.still) .band,.chapter:not(.still) .outro{overflow:clip;pointer-events:none}
.chapter:not(.still) .outro .btn{pointer-events:auto}
.wave{position:absolute;left:0;bottom:calc(100% - 1px);inline-size:100%;block-size:14px;display:block;fill:var(--bg)}
.outro .wave{fill:var(--cap)}
`;
  var ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';
  var WAVE = '<svg class="wave" viewBox="0 0 1200 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14V7C100 0 200 0 300 6s200 8 300 1 200-7 300 0 200 7 300 0v7Z"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var frac = (v) => v - Math.floor(v);
  var seg = (v, a, b) => clamp((v - a) / (b - a));
  var smooth = (v) => v * v * (3 - 2 * v);
  function parseAmount(value) {
    const m = /^(\D*?)(\d+(?:([.,])(\d+))?)(.*)$/.exec(String(value ?? "").trim());
    if (!m) return null;
    const number = parseFloat(m[2].replace(",", "."));
    if (!Number.isFinite(number)) return null;
    return { pre: m[1], number, sep: m[3] || "", decimals: m[4] ? m[4].length : 0, post: m[5] };
  }
  var countTo = (a, p) => a.pre + (a.number * p).toFixed(a.decimals).replace(".", a.sep || ".") + a.post;
  var inkWidth = (el) => {
    const r = document.createRange();
    r.selectNodeContents(el);
    return r.getBoundingClientRect().width;
  };
  function fitNumber(band, budget, start, floor) {
    let nf = start, set = false;
    for (let i = 0; i < 12 && inkWidth(band.amt) > budget + 1 && nf > floor; i++) {
      nf = Math.max(floor, nf * 0.9);
      band.el.style.setProperty("--nf", `${Math.round(nf * 100) / 100}px`);
      set = true;
    }
    return set ? nf : start;
  }
  function setup(ctx) {
    const { host, root, config, scope, make, text, href } = ctx;
    const motion = config.motion || {};
    const quality = ctx.quality || null;
    const short = () => window.innerHeight < 520;
    const still = Boolean(ctx.reduced) || quality === "static" || short();
    const lite = quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const mirror = Boolean(motion.mirror);
    const pace = lengthOf(motion, "pace"), topLen = lengthOf(motion, "top");
    const wavesAmt = clamp(Number(motion.waves ?? 0.6), 0, 1) * (lite ? 0.5 : 1);
    const streamOn = motion.stream !== false && !lite;
    const bubblesOn = motion.bubbles !== false && !lite;
    const ticksOn = motion.ticks !== false && !narrow;
    const iceOn = motion.ice !== false && !lite;
    const items = (Array.isArray(config.steps) ? config.steps : []).slice(0, MAX_ITEMS);
    const n = items.length;
    const P = LEAD + n * pace + topLen;
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", `chapter${narrow ? " narrow" : ""}${still ? " still" : ""}${mirror ? " mirror" : ""}`);
    const setVar = (el, name, value) => el.style.setProperty(name, value);
    setVar(chapter, "--st", hexOf(plan.st));
    setVar(chapter, "--tx", hexOf(plan.tx));
    setVar(chapter, "--mu", hexOf(plan.mu));
    setVar(chapter, "--cap", hexOf(plan.cap));
    setVar(chapter, "--co", hexOf(plan.capOn));
    setVar(chapter, "--bt", hexOf(plan.btn));
    setVar(chapter, "--bo", hexOf(plan.btnOn));
    chapter.dataset.palette = palette;
    root.append(chapter);
    const air = make("div", "air"), airIn = make("div", "in");
    air.dataset.actBlock = "enter";
    if (filled(config.kicker)) airIn.append(text("p", "kicker", "kicker"));
    airIn.append(text("h2", "heading", "heading"));
    air.append(airIn);
    const amounts = items.map((item) => filled(item?.amount) ? parseAmount(item.amount) : null);
    const anyAmount = items.some((item) => filled(item?.amount));
    const weighted = motion.proportional !== false && n > 0 && amounts.every((a) => a && a.number > 0);
    const weights = items.map((_, k) => weighted ? amounts[k].number : 1);
    const weightSum = weights.reduce((a, b) => a + b, 0) || 1;
    const bands = items.map((item, k) => {
      const el = make("div", `band${anyAmount ? "" : " noamt"}`);
      setVar(el, "--bg", hexOf(plan.tones[k % TONES]));
      setVar(el, "--on", hexOf(plan.on[k % TONES]));
      if (k === 0) el.dataset.actBlock = "pour";
      const num = make("span", "num"), amt = text("span", "amt", `steps.${k}.amount`), cnt = make("span", "cnt"), txt = make("div", "txt");
      cnt.dataset.fieldCopy = `steps.${k}.amount`;
      cnt.setAttribute("aria-hidden", "true");
      num.append(amt, cnt);
      const name = text("h3", "name", `steps.${k}.name`);
      txt.append(name);
      let body = null;
      if (filled(item?.text)) {
        body = text("p", "text", `steps.${k}.text`);
        txt.append(body);
      }
      el.append(num, txt);
      if (still) {
        el.insertAdjacentHTML("afterbegin", WAVE);
        setVar(el, "--sh", `${Math.round(104 + 260 * weights[k] / weightSum)}px`);
      }
      return { el, num, amt, cnt, txt, name, body, parsed: amounts[k], shown: null, counting: false, clip: null, shift: -1 };
    });
    const outro = make("div", "outro"), outroIn = make("div", "in");
    if (filled(config.outro?.heading)) outroIn.append(text("h3", "oh", "outro.heading"));
    if (filled(config.outro?.text)) outroIn.append(text("p", "ot", "outro.text"));
    if (filled(config.cta?.label)) {
      const to = href("cta.link"), btn = make(to ? "a" : "span", "btn");
      if (to) btn.href = to;
      btn.append(text("span", "bl", "cta.label"));
      btn.insertAdjacentHTML("beforeend", ARROW);
      outroIn.append(btn);
    }
    outro.append(outroIn);
    const hasOutro = outroIn.childElementCount > 0;
    if (hasOutro) outro.dataset.actBlock = "top";
    else if (n > 1) bands[n - 1].el.dataset.actBlock = "top";
    if (still) {
      chapter.dataset.actBlock = "leave";
      chapter.append(air, ...bands.map((band) => band.el));
      if (hasOutro) {
        outro.insertAdjacentHTML("afterbegin", WAVE);
        chapter.append(outro);
      }
      const fitStill = () => bands.forEach((band) => {
        if (!band.amt.textContent.trim()) return;
        band.el.style.removeProperty("--nf");
        const cs = getComputedStyle(band.el), inner = band.el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        fitNumber(band, narrow ? 92 : 0.17 * inner, parseFloat(getComputedStyle(band.num).fontSize) || 72, 22);
      });
      fitStill();
      if (document.fonts?.ready) document.fonts.ready.then(() => {
        if (scope.alive) fitStill();
      });
      const pageTop = (el) => el.getBoundingClientRect().top + window.scrollY;
      const maxY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const topOf = (el) => Math.round(clamp(pageTop(el) - 0.12 * window.innerHeight, 0, maxY()));
      const blockFor = (id) => {
        if (id === "enter") return air;
        if (id === "pour" || id === "first") return bands[0]?.el || air;
        if (id === "pouring") return bands[Math.min(2, n - 1)]?.el || air;
        if (id === "full") return bands[n - 1]?.el || air;
        if (id === "top" || id === "topped" || id === "leave") return hasOutro ? outro : bands[n - 1]?.el || air;
        return null;
      };
      const locate2 = (id) => {
        const el = blockFor(String(id));
        return el ? topOf(el) : null;
      };
      return {
        locate: locate2,
        refresh() {
        },
        reveal(path) {
          const hit = /^steps\.(\d+)\./.exec(String(path || ""));
          const el = hit ? bands[Number(hit[1])]?.el : /^(outro|cta)/.test(String(path || "")) ? outro : air;
          if (el) window.scrollTo({ top: topOf(el), behavior: "instant" });
        }
      };
    }
    const track = make("div", "track"), stage = make("div", "stage"), canvas = make("canvas", "liquid");
    canvas.setAttribute("aria-hidden", "true");
    stage.dataset.actBlock = "leave";
    const rail = make("div", "rail");
    const dots = [];
    const railLabel = (k) => k < n ? String(items[k]?.name ?? "").trim() : String(config.outro?.heading || config.cta?.label || "").trim();
    for (let k = 0; k <= n; k++) {
      if (k === n && !hasOutro) continue;
      const dot = make("button", "dot");
      dot.type = "button";
      dot.setAttribute("aria-label", railLabel(k) || String(k + 1));
      rail.append(dot);
      dots.push(dot);
    }
    stage.append(canvas, air, ...bands.map((band) => band.el), rail, outro);
    track.append(stage);
    chapter.append(track);
    const pen = canvas.getContext("2d");
    let W = 0, H = 0, airH = 0, dpr = 1, x0 = 0;
    let airParts = [], outroParts = [];
    const partsOf = (box, list) => {
      const b = box.getBoundingClientRect();
      return list.filter(Boolean).map((el) => {
        el.style.visibility = "";
        const r = el.getBoundingClientRect();
        return { el, top: r.top - b.top, bottom: r.bottom - b.top, off: false };
      });
    };
    const outroSlide = { shift: -1 };
    const slide = (state, box, inner, shift) => {
      const v = Math.max(0, Math.round(shift * 10) / 10);
      if (v === state.shift) return;
      state.shift = v;
      box.style.transform = v ? `translateY(${v}px)` : "";
      for (const el of inner) el.style.transform = v ? `translateY(${-v}px)` : "";
    };
    const hideParts = (parts, gone) => {
      for (const part of parts) {
        const off = gone(part);
        if (off !== part.off) {
          part.off = off;
          part.el.style.visibility = off ? "hidden" : "";
        }
      }
    };
    const tops = [], thick = [];
    const px = (v) => `${Math.round(v * 100) / 100}px`;
    function layout() {
      outro.style.display = "";
      W = chapter.clientWidth || window.innerWidth;
      H = window.innerHeight;
      stage.style.blockSize = px(H);
      track.style.blockSize = px((1 + P) * H);
      const padY = clamp((narrow ? 0.06 : 0.075) * H, 36, 84);
      setVar(chapter, "--py", px(padY));
      if (!narrow) {
        setVar(chapter, "--px", px(0.07 * W));
        setVar(chapter, "--gap", px(0.024 * W));
        setVar(chapter, "--nw", px(0.17 * W));
        setVar(chapter, "--mf", px(clamp(0.019 * W, 20, 30)));
        setVar(chapter, "--tf", W >= 1100 ? "17px" : "16px");
      }
      setVar(chapter, "--of", px(narrow ? clamp(0.064 * W, 22, 30) : clamp(0.03 * W, 30, 48)));
      let hf = narrow ? clamp(0.074 * W, 24, 34) : clamp(0.036 * W, 34, 58);
      for (let i = 0; i < 10; i++) {
        setVar(chapter, "--hf", px(hf));
        if (airIn.offsetHeight + padY <= 0.4 * H || hf <= 20) break;
        hf *= 0.93;
      }
      airH = clamp(Math.max(airIn.offsetHeight + padY + 0.035 * H, hasOutro ? outroIn.offsetHeight + 0.09 * H : 0), 0.24 * H, 0.42 * H);
      setVar(chapter, "--ah", px(airH));
      const room = H - airH, minT = Math.min(narrow ? 92 : 104, room / Math.max(1, n));
      let bottom = H;
      bands.forEach((band, k) => {
        thick[k] = minT + (room - n * minT) * weights[k] / weightSum;
        tops[k] = bottom - thick[k];
        bottom = tops[k];
        const el = band.el;
        el.style.top = px(tops[k]);
        el.style.blockSize = px(thick[k]);
        let nf = narrow ? clamp(0.4 * thick[k], 30, 48) : clamp(0.5 * thick[k], 34, 100);
        for (let i = 0; i < 10; i++) {
          setVar(el, "--nf", px(nf));
          if (inkWidth(band.amt) <= (narrow ? 92 : 0.17 * W) + 1 || nf <= 22) break;
          nf *= 0.9;
        }
        if (band.body) {
          const line = parseFloat(getComputedStyle(band.body).lineHeight) || 24;
          setVar(el, "--lc", String(Math.max(1, Math.floor((thick[k] - 18 - band.name.offsetHeight - 6) / line))));
        }
      });
      setVar(chapter, "--rt", px(airH + room / 2));
      slide(outroSlide, outro, [outroIn], 0);
      bands.forEach((band) => slide(band, band.el, [band.num, band.txt], 0));
      airParts = partsOf(air, [...airIn.children]);
      outroParts = partsOf(outro, [...outroIn.children]);
      bands.forEach((band) => {
        band.parts = partsOf(band.el, [band.num, band.name, band.body]);
      });
      x0 = (narrow ? 0.86 : 0.74) * W;
      if (mirror) x0 = W - x0;
      dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : narrow ? 2 : 1.5);
      const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
    }
    let cur = 0, lastTarget = 0, agit = 0, stopLoop = null;
    const t0 = performance.now();
    const sPin = () => clamp(-track.getBoundingClientRect().top / Math.max(1, H), 0, P);
    const toneOf = (i) => i < n ? plan.tones[i % TONES] : plan.cap;
    const deepOf = (i) => i < n ? plan.deep[i % TONES] : plan.capDeep;
    const hiOf = (i) => i < n ? plan.hi[i % TONES] : plan.capHi;
    const onOf = (i) => i < n ? plan.on[i % TONES] : plan.capOn;
    let lastActive = -2, drawn = -1, lastTickAt = 0;
    function render(now) {
      drawn = cur;
      const t = (now - t0) / 1e3;
      const scale = clamp(W / 1440, 0.6, 1.2);
      const f = [], u = [];
      for (let k = 0; k < n; k++) {
        u[k] = clamp((cur - LEAD - k * pace) / pace);
        f[k] = seg(u[k], POUR[0], POUR[1]);
      }
      u[n] = clamp((cur - LEAD - n * pace) / topLen);
      f[n] = hasOutro || n === 0 ? seg(u[n], TOP_POUR[0], TOP_POUR[1]) : 0;
      const live = 1 - smooth(seg(u[n], CALM[0], CALM[1]));
      const ampTop = (4 + 13 * wavesAmt) * scale, ampIn = (1.2 + 2.6 * wavesAmt) * scale;
      let pour = -1, headAt = 0, tailAt = 0, hit = 0;
      for (let i = 0; i <= n; i++) {
        const [h0, h1, p0, q0, q1] = i < n ? [HEAD[0], HEAD[1], POUR[0], TAIL[0], TAIL[1]] : [TOP_HEAD[0], TOP_HEAD[1], TOP_POUR[0], TOP_TAIL[0], TOP_TAIL[1]];
        if (u[i] > h0 && u[i] < q1) {
          pour = i;
          headAt = seg(u[i], h0, h1);
          tailAt = seg(u[i], q0, q1);
          hit = smooth(seg(u[i], p0, p0 + 0.03)) * (1 - smooth(tailAt));
          break;
        }
      }
      if (!streamOn || pour === n && !hasOutro) {
        pour = -1;
        hit = 0;
      }
      const step = Math.max(8, W / 96), cols = Math.ceil(W / step) + 1;
      const flat = [], amp = [], ys = [];
      const k1 = Math.PI * 2 / (W / 2.2), k2 = Math.PI * 2 / (W / 5.3);
      for (let i = 0; i <= n; i++) {
        const bottom = i === 0 ? H : tops[i - 1];
        const height = i < n ? thick[i] : airH + 2 * ampTop + 8;
        flat[i] = bottom - height * f[i];
        const next = i < n ? f[i + 1] : 0, topness = 1 - smooth(clamp(next * 5));
        const busy = smooth(seg(u[i], 0, 0.1)) * (1 - smooth(seg(u[i], i < n ? TAIL[0] : TOP_TAIL[0], i < n ? 0.97 : 0.8)));
        let a = lerp(ampIn, ampTop * lerp(0.42, 1, busy), topness) * (1 + agit * lerp(0.6, 1.7, topness)) * live;
        a = Math.min(a, height * f[i] * 0.45 + 0.5);
        amp[i] = a;
        if (f[i] <= 0) {
          ys[i] = null;
          continue;
        }
        const row = ys[i] = new Float32Array(cols);
        for (let j = 0; j < cols; j++) {
          const x = j * step;
          let y = flat[i] + a * (0.6 * Math.sin(x * k1 + t * 1.7 + i * 1.3) + 0.4 * Math.sin(x * k2 - t * 2.3 + i * 2.1));
          if (i === pour && hit > 0) {
            const d = Math.abs(x - x0);
            y += hit * live * scale * (9 * Math.exp(-((d / (0.035 * W)) ** 2)) + 5 * Math.sin(d * 0.05 - t * 9) * Math.exp(-d / (0.16 * W)));
          }
          row[j] = y;
        }
      }
      const surfaceAt = (i, x) => {
        const row = ys[i];
        if (!row) return flat[i];
        return row[Math.min(cols - 1, Math.max(0, Math.round(x / step)))];
      };
      pen.setTransform(dpr, 0, 0, dpr, 0, 0);
      pen.clearRect(0, 0, W, H);
      if (pour >= 0) {
        const land = surfaceAt(pour, x0) + 6, from = lerp(-24, land, tailAt * tailAt), to = lerp(-24, land, headAt * headAt);
        if (to > from + 1) {
          const wTop = clamp(0.027 * W, 14, 40), wBot = wTop * 0.6;
          const xAt = (y) => x0 + 3 * scale * Math.sin(y * 0.012 + t * 3.1);
          const wAt = (y) => lerp(wTop, wBot, clamp(y / Math.max(1, land))) * (1 + 0.06 * Math.sin(y * 0.03 - t * 7));
          pen.beginPath();
          for (let y = from; y <= to; y += 12) pen.lineTo(xAt(y) - wAt(y) / 2, y);
          pen.lineTo(xAt(to) - wAt(to) / 2, to);
          for (let y = to; y >= from; y -= 12) pen.lineTo(xAt(y) + wAt(y) / 2, y);
          pen.closePath();
          pen.fillStyle = hexOf(toneOf(pour));
          pen.fill();
          pen.beginPath();
          for (let y = from; y <= to; y += 12) pen.lineTo(xAt(y) - wAt(y) * 0.22, y);
          pen.strokeStyle = rgba(hiOf(pour), 0.55);
          pen.lineWidth = Math.max(1.5, wTop * 0.12);
          pen.stroke();
        }
        if (hit > 0.3) {
          pen.fillStyle = hexOf(toneOf(pour));
          for (let j = 0; j < 9; j++) {
            const ph = frac(t * 1.5 + j / 9), vx = (j - 4) / 4 * 86 * scale, vy = -(120 + 44 * (j % 3)) * scale;
            const x = x0 + vx * ph, y = land - 6 + vy * ph + 380 * scale * ph * ph, r = (1 + 2.6 * (1 - ph)) * scale * hit;
            if (y < surfaceAt(pour, x)) {
              pen.beginPath();
              pen.arc(x, y, r, 0, 6.2832);
              pen.fill();
            }
          }
        }
      }
      for (let i = n; i >= 0; i--) {
        const row = ys[i];
        if (!row) continue;
        const bottom = i === 0 ? H : tops[i - 1];
        const fill = pen.createLinearGradient(0, flat[i] - amp[i], 0, Math.max(bottom, flat[i] + 1));
        fill.addColorStop(0, hexOf(toneOf(i)));
        fill.addColorStop(1, hexOf(deepOf(i)));
        pen.beginPath();
        pen.moveTo(0, H);
        pen.lineTo(0, row[0]);
        for (let j = 1; j < cols; j++) pen.lineTo(j * step, row[j]);
        pen.lineTo(W, H);
        pen.closePath();
        pen.fillStyle = fill;
        pen.fill();
      }
      let topMost = -1;
      for (let i = 0; i <= n; i++) {
        const row = ys[i];
        if (!row) continue;
        topMost = i;
        const next = i < n ? f[i + 1] : 0, isTop = next <= 0;
        pen.beginPath();
        pen.moveTo(0, row[0]);
        for (let j = 1; j < cols; j++) pen.lineTo(j * step, row[j]);
        pen.strokeStyle = rgba(hiOf(i), isTop ? 0.85 : 0.4);
        pen.lineWidth = (isTop ? 3 : 1.5) * Math.max(0.8, scale);
        pen.stroke();
      }
      if (iceOn && topMost >= 0 && live > 0.02 && flat[topMost] < H - 14) {
        const spots = narrow ? [[0.1, 20], [0.58, 16]] : [[0.83, 34], [0.905, 24], [0.955, 30]];
        spots.forEach(([fx, size], j) => {
          const x = (mirror ? 1 - fx : fx) * W + 9 * scale * Math.sin(t * 0.6 + j * 2.1), s = size * Math.max(0.8, scale);
          const y = surfaceAt(topMost, x), slope = (surfaceAt(topMost, x + 14) - surfaceAt(topMost, x - 14)) / 28;
          pen.save();
          pen.translate(x, y + s * 0.14 + 2 * scale * Math.sin(t * 1.9 + j));
          pen.rotate(Math.atan(slope) + 0.14 * Math.sin(t * 0.8 + j * 1.7));
          pen.beginPath();
          if (pen.roundRect) pen.roundRect(-s / 2, -s / 2, s, s, s * 0.22);
          else pen.rect(-s / 2, -s / 2, s, s);
          pen.fillStyle = rgba(plan.st, 0.9 * live);
          pen.fill();
          pen.strokeStyle = rgba(plan.tx, 0.5 * live);
          pen.lineWidth = 2;
          pen.stroke();
          pen.beginPath();
          pen.moveTo(-s * 0.26, -s * 0.2);
          pen.lineTo(-s * 0.26, s * 0.08);
          pen.strokeStyle = rgba(plan.tx, 0.22 * live);
          pen.stroke();
          pen.restore();
        });
      }
      if (bubblesOn && topMost >= 0 && live > 0.02) {
        const count = narrow ? 14 : 30;
        for (let j = 0; j < count; j++) {
          const x = frac(j * 0.61803 + 0.11) * W + 6 * Math.sin(t * 1.3 + j), top = surfaceAt(topMost, x) + 6;
          const ph = frac(t * (0.05 + 0.07 * frac(j * 0.37)) + frac(j * 0.71)), y = H - ph * (H - top);
          if (y - top < 10) continue;
          pen.beginPath();
          pen.arc(x, y, (1.5 + 3 * frac(j * 0.23)) * scale, 0, 6.2832);
          pen.fillStyle = rgba(plan.st, 0.26 * live * Math.min(1, (y - top) / 50));
          pen.fill();
        }
        if (pour >= 0 && hit > 0.2) {
          const top = surfaceAt(pour, x0), depth = Math.min(96 * scale, (pour < n ? thick[pour] : airH) * f[pour]);
          for (let j = 0; j < 8; j++) {
            const ph = frac(t * 0.9 + j / 8), x = x0 + (frac(j * 0.618) - 0.5) * 64 * scale, y = top + 8 + (1 - ph) * depth;
            pen.beginPath();
            pen.arc(x, y, (2 + 3 * frac(j * 0.41)) * scale * hit, 0, 6.2832);
            pen.fillStyle = rgba(hiOf(pour), 0.5 * hit * ph);
            pen.fill();
          }
        }
      }
      if (ticksOn) {
        pen.lineWidth = 2;
        for (let m = 1; m < 20; m++) {
          const y = H * (1 - m / 20), len = m % 5 === 0 ? 30 : 14;
          let colour = plan.tx, alpha = 0.34;
          for (let i = n; i >= 0; i--) if (ys[i] && y > flat[i] + amp[i]) {
            colour = onOf(i);
            alpha = 0.5;
          }
          pen.strokeStyle = rgba(colour, alpha);
          pen.beginPath();
          if (mirror) {
            pen.moveTo(0, y);
            pen.lineTo(len, y);
          } else {
            pen.moveTo(W - len, y);
            pen.lineTo(W, y);
          }
          pen.stroke();
        }
      }
      bands.forEach((band, k) => {
        const clip = f[k] <= 0 ? "inset(100% 0 0 0)" : f[k] >= 1 && amp[k] < 6 ? "" : `inset(${Math.max(0, flat[k] + amp[k] + 2 - tops[k]).toFixed(1)}px 0 0 0)`;
        if (clip !== band.clip) {
          band.clip = clip;
          band.el.style.clipPath = clip;
        }
        const cut = f[k] <= 0 ? Infinity : clip === "" ? 0 : flat[k] + amp[k] + 2 - tops[k];
        if (band.parts) hideParts(band.parts, (part) => part.bottom <= cut);
        slide(band, band.el, [band.num, band.txt], Math.min(cut, thick[k]));
        const counting = Boolean(band.parsed) && f[k] > 0 && f[k] < 1;
        if (counting) {
          const shown = countTo(band.parsed, f[k]);
          if (shown !== band.shown) {
            band.shown = shown;
            band.cnt.textContent = shown;
          }
        }
        if (counting !== band.counting) {
          band.counting = counting;
          band.num.classList.toggle("counting", counting);
        }
      });
      const edge = flat[n] ?? 0, drowned = f[n] > 0;
      air.style.clipPath = drowned ? `inset(0 0 ${Math.max(0, airH - Math.max(0, edge - amp[n] - 2)).toFixed(1)}px 0)` : "";
      outro.style.clipPath = drowned ? `inset(${Math.max(0, edge + amp[n] + 2).toFixed(1)}px 0 0 0)` : "inset(100% 0 0 0)";
      outro.style.display = drowned ? "" : "none";
      const airCut = drowned ? Math.max(0, edge - amp[n] - 2) : Infinity, outroCut = drowned ? Math.max(0, edge + amp[n] + 2) : Infinity;
      hideParts(airParts, (part) => part.top >= airCut);
      hideParts(outroParts, (part) => part.bottom <= outroCut);
      if (drowned) slide(outroSlide, outro, [outroIn], Math.min(outroCut, airH));
      const active = cur < LEAD ? -1 : Math.min(n, Math.floor((cur - LEAD) / pace));
      if (active !== lastActive) {
        lastActive = active;
        dots.forEach((dot, k) => dot.classList.toggle("on", k === active));
      }
    }
    function tick(now, delta) {
      lastTickAt = performance.now();
      const target = sPin();
      const moved = Math.abs(target - lastTarget);
      agit = Math.min(1, approach(agit, 0, delta, 450) + (moved < 0.5 ? moved * 0.6 : 0));
      lastTarget = target;
      cur = Math.abs(target - cur) > 0.3 ? target : approach(cur, target, delta, 55);
      if (Math.abs(target - cur) < 4e-4) cur = target;
      render(now);
    }
    const wake = () => {
      if (!stopLoop) stopLoop = scope.loop(tick);
    };
    const sleep = () => {
      if (stopLoop) {
        stopLoop();
        stopLoop = null;
      }
    };
    const watch = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) wake();
        else sleep();
      }
    }, { rootMargin: "10% 0px" });
    watch.observe(track);
    scope.observe(watch);
    const backstop = setInterval(() => {
      if (!scope.alive || performance.now() - lastTickAt < 100) return;
      const target = sPin();
      if (Math.abs(target - drawn) < 4e-4) return;
      cur = lastTarget = target;
      render(performance.now());
    }, 150);
    scope.add(() => clearInterval(backstop));
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const trackTop = () => track.getBoundingClientRect().top + window.scrollY;
    const at = (screens) => Math.round(clamp(trackTop() + screens * H, 0, maxScroll()));
    const layerAt = (k, part) => at(LEAD + (clamp(k, 0, Math.max(0, n - 1)) + part) * pace);
    const topAt = () => at(LEAD + n * pace + 0.97 * topLen);
    function locate(id) {
      switch (String(id)) {
        case "enter":
          return at(-0.1);
        case "pour":
        case "first":
          return layerAt(0, 0.92);
        case "pouring":
          return layerAt(2, 0.42);
        case "full":
          return layerAt(n - 1, 0.95);
        case "top":
        case "topped":
          return topAt();
        case "leave":
          return at(P + 0.05);
        default:
          return null;
      }
    }
    dots.forEach((dot, k) => scope.listen(dot, "click", () => window.scrollTo({ top: k < n ? layerAt(k, 0.92) : topAt(), behavior: "smooth" })));
    const reveal = (path) => {
      const key = String(path || ""), hit = /^steps\.(\d+)\./.exec(key);
      const y = hit ? layerAt(Number(hit[1]), 0.92) : /^(outro|cta)/.test(key) ? topAt() : locate("enter");
      window.scrollTo({ top: y, behavior: "instant" });
    };
    let lastW = -1, lastH = -1;
    const relayout = () => {
      layout();
      lastW = W;
      lastH = H;
      cur = lastTarget = sPin();
      render(performance.now());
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
    relayout();
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/pouring-strata-share-fill/src/index.js
  var defaults = {
    "kicker": "The honest cup",
    "heading": "Where your five-dollar flat white goes",
    "steps": [
      {
        "amount": "22%",
        "name": "Beans",
        "text": "Bought from two small farms we visit every spring, and roasted eight streets away on Tuesdays."
      },
      {
        "amount": "14%",
        "name": "Milk",
        "text": "From one family dairy up the valley, delivered in steel churns that go back empty."
      },
      {
        "amount": "34%",
        "name": "People",
        "text": "Three baristas on a proper wage, with paid breaks and a fair share of the tip jar."
      },
      {
        "amount": "18%",
        "name": "Rent and power",
        "text": "The lights, the lease and a twenty-year-old espresso machine that eats electricity."
      },
      {
        "amount": "12%",
        "name": "What is left",
        "text": "A new grinder next year, a wobbly table fixed, and a little put by for a slow January."
      }
    ],
    "outro": {
      "heading": "So thank you for every cup.",
      "text": "Small shops run on small margins. Yours keeps this one open."
    },
    "cta": {
      "label": "See the menu",
      "link": "#menu"
    },
    "style": {
      "paper": "#f7f0e1",
      "tone1": "#e4572e",
      "tone2": "#f2c14e",
      "tone3": "#17807e",
      "tone4": "#f39ab4",
      "tone5": "#2d4fd1",
      "tone6": "#7a4fd6",
      "base": "#f7f0e1",
      "ink": "#221a14",
      "accent": "#f2c14e"
    },
    "motion": {
      "pace": 0.8,
      "top": 0.8,
      "waves": 0.6,
      "proportional": true,
      "stream": true,
      "bubbles": true,
      "ice": true,
      "ticks": true,
      "mirror": false,
      "palette": "brand"
    },
    "font": {
      "display": "",
      "body": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-pouring-strata-share-fill",
    defaults,
    fields: [{ "path": "kicker", "maxLength": 32 }, { "path": "heading", "maxLength": 60, "required": true }, { "path": "steps.0.amount", "maxLength": 8 }, { "path": "steps.0.name", "maxLength": 28, "required": true }, { "path": "steps.0.text", "maxLength": 110 }, { "path": "steps.1.amount", "maxLength": 8 }, { "path": "steps.1.name", "maxLength": 28, "required": true }, { "path": "steps.1.text", "maxLength": 110 }, { "path": "steps.2.amount", "maxLength": 8 }, { "path": "steps.2.name", "maxLength": 28, "required": true }, { "path": "steps.2.text", "maxLength": 110 }, { "path": "steps.3.amount", "maxLength": 8 }, { "path": "steps.3.name", "maxLength": 28, "required": true }, { "path": "steps.3.text", "maxLength": 110 }, { "path": "steps.4.amount", "maxLength": 8 }, { "path": "steps.4.name", "maxLength": 28, "required": true }, { "path": "steps.4.text", "maxLength": 110 }, { "path": "outro.heading", "maxLength": 48 }, { "path": "outro.text", "maxLength": 120 }, { "path": "cta.label", "maxLength": 24 }],
    links: [{ "path": "cta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.pace", "type": "range", "min": 0.5, "max": 1.4 }, { "path": "motion.top", "type": "range", "min": 0.5, "max": 1.4 }, { "path": "motion.waves", "type": "range", "min": 0, "max": 1 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
