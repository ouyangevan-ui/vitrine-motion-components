/*! rule-lift-fullwidth-title-page-header · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var RuleLiftFullwidthTitlePageHeader = (() => {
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

  // components/rule-lift-fullwidth-title-page-header/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/rule-lift-fullwidth-title-page-header/src/runtime/scope.js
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

  // components/rule-lift-fullwidth-title-page-header/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/rule-lift-fullwidth-title-page-header/src/runtime/media.js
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

  // components/rule-lift-fullwidth-title-page-header/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/rule-lift-fullwidth-title-page-header/src/runtime/form.js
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

  // components/rule-lift-fullwidth-title-page-header/src/runtime/element.js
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

  // components/rule-lift-fullwidth-title-page-header/src/effect.js
  var PREVIEW_POINTS = { settled: ["enter", 0.6] };
  var SPANS = [["enter", 0, 1.5]];
  var CRUMBS = 2;
  var CRUMB_AT = 50;
  var CRUMB_MS = 380;
  var CRUMB_STEP = 60;
  var BAR_MS = 500;
  var LIFT_AT = 280;
  var LIFT_MS = 700;
  var LIFT_LAG = 100;
  var THIN_AT = 950;
  var THIN_MS = 450;
  var LEDE_AT = 1e3;
  var LEDE_MS = 450;
  var CTA_AT = 1100;
  var CTA_MS = 360;
  var REPLAY_MS = 1460;
  var TEXT_SPAN = 0.25;
  var STAGE_SPAN = 0.35;
  var REST = 0.25;
  var LEAVE = 0.12;
  var PAD = 0.06;
  var SWAP_END = 0.21;
  var SWAP_K = 0.055;
  var SINK_FROM = 0;
  var SINK_TO = 0.4;
  var BAND_FROM = 0.4;
  var BAND_TO = 1;
  var WIDE_TO = 0.85;
  var DRIFT_K = 0.06;
  var DRIFT_MIN = 16;
  var DRIFT_MAX = 90;
  var POLL = 150;
  var FONT_WAIT = 400;
  var NEAR = 4e-3;
  var ONE_LINE_MIN = 0.075;
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var CJK = /[⺀-鿿぀-ヿ가-힯豈-﫿＀-￯]/;
  var clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  var filled = (value) => String(value ?? "").trim().length > 0;
  var seg = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
  var outCubic = (t) => 1 - (1 - t) ** 3;
  var outQuad = (t) => 1 - (1 - t) ** 2;
  var inOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  var px = (v) => `${Math.round(v * 100) / 100}px`;
  var DEF = { paper: "#fbfaf7", ink: "#121212", muted: "#56534d", accent: "#2747c9", bar: "#121212", base: "#fbfaf7" };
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
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const ink = get("ink"), accent = get("accent");
    let pg, tx, br;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(ink, pg, 7);
      br = contrast(accent, pg) >= 3 ? accent : tx;
    } else {
      pg = get("paper");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("base")]), pg, 7);
      br = lift(get("bar"), pg, 3);
    }
    const muted = get("muted");
    let mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
    mu = lift(mu, pg, 4.5);
    const ac = lift(accent, pg, 3);
    const af = lift(best(ac, [pg, tx]), ac, 4.5);
    const bf = lift(best(br, [pg, tx]), br, 4.5);
    return { pg: hexOf(pg), tx: hexOf(tx), mu: hexOf(mu), ac: hexOf(ac), br: hexOf(br), af: hexOf(af), bf: hexOf(bf) };
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Segoe UI", "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Microsoft YaHei", sans-serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;box-sizing:border-box;inline-size:100%;display:flex;flex-direction:column;overflow-x:clip;
  min-block-size:var(--k-H,450px);padding:88px var(--k-m,64px) 48px;
  background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--accent)}
.top{display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 32px;font:500 11px/1.5 ${MONO};letter-spacing:.12em;text-transform:uppercase}
.crumbs{min-inline-size:0;max-inline-size:100%}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;row-gap:2px;color:var(--k-mu)}
.cr{display:inline-flex;align-items:center;min-inline-size:0}
.cr+.cr::before{content:"/";margin-inline:.8em;color:var(--k-mu)}
.cr a,.cr>span{display:inline-flex;align-items:center;color:var(--k-mu);text-decoration:none;border-radius:2px;overflow-wrap:anywhere}

.cr a{padding-block:4px;margin-block:-4px}
.cr a:hover{text-decoration:underline;text-underline-offset:3px}
.cr .cur{color:var(--k-tx)}
.cr .cur::before{content:"";flex:none;inline-size:5px;block-size:5px;border-radius:50%;background:var(--k-ac);margin-right:8px}
.label{margin:0 0 0 auto;max-inline-size:100%;color:var(--k-tx);text-align:right;overflow-wrap:anywhere}
.gap{flex:1 1 auto;min-block-size:40px}
.stage{position:relative;border:0 solid var(--bar);border-left-color:var(--base)}
.head{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-block-size:var(--k-fh,0px);padding-right:var(--k-pr,0px)}
.title{position:relative;margin:0;font-family:${DISPLAY};font-weight:800;font-size:var(--k-fs,120px);line-height:.88;letter-spacing:-.025em;color:var(--k-tx);font-kerning:normal}
.caps .title{text-transform:uppercase}
.tv{display:block}
.ln{display:block;box-sizing:content-box;block-size:var(--k-wb,.79em);overflow-x:visible;overflow-y:clip;padding-top:var(--k-wt,.16em);margin-top:calc(-1 * var(--k-wt,.16em))}
.ln+.ln{margin-top:calc(.88em - var(--k-wb,.79em) - var(--k-wt,.16em))}
.li{display:block;inline-size:max-content;max-inline-size:none;white-space:nowrap}
.meas{position:absolute;left:0;top:0;display:block;inline-size:max-content;white-space:nowrap;font-size:100px;line-height:.88;letter-spacing:-.025em;visibility:hidden;pointer-events:none}
.bl{display:inline-block;inline-size:0;block-size:0;vertical-align:baseline}
.sr{position:absolute;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.fig{position:absolute;z-index:3;right:0;bottom:0;margin:0;inline-size:var(--k-fw,0px);overflow:clip}
.pic{inline-size:100%;aspect-ratio:var(--k-ar,4 / 3)}
.pic img,.pic video{display:block;inline-size:100%;block-size:100%}
.pic.empty img{object-fit:fill}
.drop .pic{box-shadow:inset 0 0 0 1px var(--k-mu)}
.bar{position:relative;block-size:var(--k-bt,10px);margin-bottom:calc(2px - var(--k-bt,10px));transform-origin:0 0}
.bar i{display:block;block-size:100%;background:var(--k-br);transform-origin:0 0;transform:scaleY(var(--k-bs,.2))}

.band{position:absolute;z-index:1;left:calc(-1 * var(--k-m,64px));right:calc(-1 * var(--k-m,64px));top:calc(-1 * var(--k-bp,16px));bottom:0;
  background:var(--k-br);transform-origin:50% 100%;visibility:hidden;pointer-events:none;will-change:transform}
.inv{position:absolute;z-index:2;left:0;top:0;display:block;inline-size:100%;color:var(--k-bf);visibility:hidden;pointer-events:none}
.info{display:flex;justify-content:space-between;align-items:flex-start;gap:16px 48px;margin-top:24px}
.lede{margin:0;max-inline-size:min(58ch,100%);font:400 17px/1.5 ${BODY};color:var(--k-tx);overflow-wrap:break-word}
.ctaw{flex:none;display:flex;margin-left:auto}
.cta{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:44px;padding:0 22px;border-radius:999px;
  background:var(--k-tx);color:var(--k-pg);font:500 14px/1.2 ${BODY};text-decoration:none;text-align:center;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.cta svg{flex:none;inline-size:14px;block-size:14px}
a.cta:hover{background:var(--k-ac);color:var(--k-af)}
a:focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.narrow.chapter{padding:80px 20px 32px}
.narrow .top{flex-direction:column;align-items:flex-start;gap:6px}
.narrow .label{margin-left:0;text-align:left}
.narrow .gap{min-block-size:32px}
.narrow .info{flex-direction:column;align-items:stretch;gap:16px}
.narrow .lede{font-size:16px}
.narrow .ctaw{margin-left:0}
.narrow .cta{inline-size:100%;min-block-size:48px}
.short.chapter{min-block-size:0}

.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;font-size:0;line-height:0}
@media print{.cr,.label,.li,.pic,.bar,.lede,.ctaw{transform:none!important;opacity:1!important}.bar i{transform:scaleY(var(--k-bs,.2))!important}.band,.inv{display:none!important}}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var segmenter = typeof Intl === "object" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
  var graphemes = (s) => segmenter ? [...segmenter.segment(s)].map((x) => x.segment) : Array.from(s);
  function tokensOf(text) {
    const out = [];
    const re = /\S+/g;
    let m;
    while (m = re.exec(text)) {
      const word = m[0];
      if (!CJK.test(word)) {
        out.push({ s: word, at: m.index, sp: out.length > 0 });
        continue;
      }
      let off = m.index, first = true;
      for (const g of graphemes(word)) {
        const prev = out[out.length - 1];
        if (!first && prev && /^[\p{P}\p{S}]$/u.test(g) && !/^[（《“「(]$/.test(g)) prev.s += g;
        else out.push({ s: g, at: off, sp: first && out.length > 0 });
        off += g.length;
        first = false;
      }
    }
    return out;
  }
  var replays = /* @__PURE__ */ new WeakSet();
  var keyOf = (host) => host.parentNode || host;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const short = window.innerHeight < 520;
    const still = Boolean(ctx.reduced) || quality === "static" || short;
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const speed = clamp(Number(motion.speed) || 1, 0.6, 1.6);
    const heightK = clamp(Number(motion.height) || 0.5, 0.45, 0.6);
    const caps = motion.caps !== false;
    const media = config.image;
    const hasImg = Boolean(media && (typeof media.src === "string" && media.src.trim() || typeof Blob === "function" && media.file instanceof Blob));
    const titleText = String(config.title ?? "");
    const ledeText = String(config.lede ?? "");
    const cjk = CJK.test(titleText);
    const wantReplay = replays.has(keyOf(host));
    replays.delete(keyOf(host));
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const vars = { "--k-pg": plan.pg, "--k-tx": plan.tx, "--k-mu": plan.mu, "--k-ac": plan.ac, "--k-br": plan.br, "--k-af": plan.af, "--k-bf": plan.bf };
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    chapter.classList.toggle("caps", caps);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("short", short);
    const widthNow = () => chapter.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
    root.append(chapter);
    chapter.classList.toggle("narrow", widthNow() < 720);
    const crumbEls = [];
    const crumbs = (Array.isArray(config.crumbs) ? config.crumbs : []).slice(0, CRUMBS).map((c, k) => ({ c, k })).filter(({ c }) => c && typeof c === "object" && filled(c.text));
    let label = null;
    if (crumbs.length || filled(config.label)) {
      const top = make("div", "top");
      if (crumbs.length) {
        const nav = make("nav", "crumbs");
        if (filled(config.a11y?.breadcrumb)) {
          nav.setAttribute("aria-label", String(config.a11y.breadcrumb).trim());
          const keep = ctx.text("span", "stash", "a11y.breadcrumb");
          keep.setAttribute("aria-hidden", "true");
          nav.append(keep);
        }
        const ol = make("ol", "");
        nav.append(ol);
        crumbs.forEach(({ k }, i) => {
          const last = i === crumbs.length - 1;
          const href = ctx.href(`crumbs.${k}.link`);
          const li = make("li", "cr");
          const el = make(href ? "a" : "span", last ? "cur" : "lk");
          if (href) el.setAttribute("href", href);
          if (last) el.setAttribute("aria-current", "page");
          el.append(ctx.text("span", "", `crumbs.${k}.text`));
          li.append(el);
          ol.append(li);
          crumbEls.push(li);
        });
        top.append(nav);
      }
      if (filled(config.label)) {
        label = ctx.text("p", "label", "label");
        top.append(label);
      }
      chapter.append(top);
    }
    chapter.append(make("div", "gap"));
    const stage = make("div", "stage");
    stage.dataset.actBlock = "enter";
    const band = make("div", "band");
    band.setAttribute("aria-hidden", "true");
    const head = make("div", "head");
    const h1 = make(motion.headingLevel === "h2" ? "h2" : "h1", "title");
    const sr = make("span", "sr", titleText);
    const tv = ctx.mark(make("span", "tv"), "title");
    tv.setAttribute("aria-hidden", "true");
    const inv = make("span", "inv");
    inv.setAttribute("aria-hidden", "true");
    h1.append(sr, tv, inv);
    head.append(h1);
    const fig = make("figure", hasImg ? "fig" : "fig empty");
    const pic = ctx.slot("image", { className: "pic" });
    const img = pic.querySelector("img,video");
    let ratio = typeof ctx.ratio === "function" ? ctx.ratio("image") : null;
    if (ratio) {
      ratio = clamp(ratio, 1, 3);
      pic.style.aspectRatio = String(ratio);
    }
    if (!hasImg) {
      pic.classList.add("empty");
      fig.setAttribute("aria-hidden", "true");
      if (img && img.localName === "img") {
        img.src = BLANK;
        img.alt = "";
      }
    }
    fig.append(pic);
    head.append(fig);
    const bar = make("div", "bar");
    bar.setAttribute("aria-hidden", "true");
    const barIn = make("i", "");
    bar.append(barIn);
    stage.append(band, head, bar);
    chapter.append(stage);
    let lede = null, ctaw = null;
    if (filled(ledeText) || filled(config.cta?.text)) {
      const info = make("div", "info");
      if (filled(ledeText)) {
        lede = ctx.text("p", "lede", "lede");
        info.append(lede);
      }
      if (filled(config.cta?.text)) {
        const href = ctx.href("cta.link");
        ctaw = make("div", "ctaw");
        const a = make(href ? "a" : "span", "cta");
        if (href) a.setAttribute("href", href);
        a.append(ctx.text("span", "", "cta.text"));
        a.insertAdjacentHTML("beforeend", ARROW);
        ctaw.append(a);
        info.append(ctaw);
      }
      chapter.append(info);
    }
    const tokens = tokensOf(titleText);
    let dropOpen = false;
    const figOn = () => hasImg || dropOpen;
    const ratioNow = () => ratio || 4 / 3;
    function measure() {
      const meas = make("span", "meas");
      const bl = make("i", "bl");
      const node = document.createTextNode("");
      meas.append(node, bl);
      h1.append(meas);
      const widthOf = (s) => {
        node.data = s;
        return meas.getBoundingClientRect().width;
      };
      const tw = tokens.map((t) => widthOf(t.s));
      const space = Math.max(0, widthOf("H H") - widthOf("HH"));
      node.data = tokens.length ? tokens[0].s : "H";
      const base = bl.getBoundingClientRect().bottom - meas.getBoundingClientRect().top;
      meas.remove();
      return { tw, space, base: base > 10 ? base : 79 };
    }
    function split(m, n) {
      const T = tokens.length;
      const width = (a, b) => {
        let w = 0;
        for (let i = a; i < b; i++) w += m.tw[i] + (i > a && tokens[i].sp ? m.space : 0);
        return w;
      };
      if (n <= 1 || T <= 1) return { lines: [[0, T]], max: width(0, T) };
      n = Math.min(n, T);
      let bestRes = null;
      const walk = (start, left, acc, max) => {
        if (left === 1) {
          const w = Math.max(max, width(start, T));
          if (!bestRes || w < bestRes.max - 0.01) bestRes = { lines: [...acc, [start, T]], max: w };
          return;
        }
        for (let cut = start + 1; cut <= T - left + 1; cut++) {
          const w = width(start, cut);
          if (bestRes && w >= bestRes.max) break;
          walk(cut, left - 1, [...acc, [start, cut]], Math.max(max, w));
        }
      };
      walk(0, n, [], 0);
      return bestRes;
    }
    let titleLines = [], fs = 0, lastLineW = 0, layoutInfo = null, figShown = false, liftOff = 0, barScale = 0.2, basePx = 0, ascPx = 0;
    let gctx = null;
    function ascentOf() {
      const cs = getComputedStyle(h1);
      const text = (cs.textTransform === "uppercase" ? titleText.toUpperCase() : titleText).replace(/\s+/g, "");
      const guess = cjk ? 1 : 0.8;
      if (!text) return guess;
      try {
        if (!gctx) gctx = document.createElement("canvas").getContext("2d");
        if (!gctx) return guess;
        gctx.font = `${cs.fontStyle} ${cs.fontWeight} 100px ${cs.fontFamily}`;
        const a = gctx.measureText(text).actualBoundingBoxAscent;
        return Number.isFinite(a) && a > 10 ? a / 100 : guess;
      } catch {
        return guess;
      }
    }
    function buildTitle(lines) {
      tv.replaceChildren();
      inv.replaceChildren();
      titleLines = lines.map(([a, b], i) => {
        const from = i === 0 ? 0 : tokens[a].at;
        const to = i === lines.length - 1 ? titleText.length : tokens[b].at;
        const text = titleText.slice(from, to);
        const win = make("span", "ln"), inner = make("span", "li", text);
        win.append(inner);
        tv.append(win);
        const win2 = make("span", "ln"), inner2 = make("span", "li", text);
        win2.append(inner2);
        inv.append(win2);
        return { win, inner, inner2 };
      });
      if (!lines.length) tv.textContent = titleText;
    }
    function fitTitle() {
      const W = widthNow(), vh = window.innerHeight, narrow = W < 720;
      const m = narrow ? 20 : clamp(0.045 * W, 20, 64);
      const cw = Math.max(40, W - 2 * m);
      const H = short ? 0 : narrow ? 0.45 * vh : clamp(heightK * vh, 360, 600);
      chapter.style.setProperty("--k-m", `${Math.round(m * 10) / 10}px`);
      chapter.style.setProperty("--k-H", `${Math.round(H)}px`);
      const figW = narrow ? 96 : Math.round(Math.min(0.16 * W, 220));
      const avail = Math.max(40, cw - (!narrow && figOn() ? figW + 24 : 0));
      const meas = measure();
      let pick;
      if (!tokens.length) pick = { lines: [], size: narrow ? 0.2 * W : Math.min(0.15 * W, 0.34 * H) };
      else if (!narrow) {
        const one = split(meas, 1);
        const size1 = Math.min(100 * avail / one.max, 0.15 * W, 0.34 * H);
        if (size1 >= ONE_LINE_MIN * W || tokens.length < 2) pick = { lines: one.lines, size: size1 };
        else {
          const two = split(meas, 2);
          pick = { lines: two.lines, size: Math.min(100 * avail / two.max, 0.1 * W) };
        }
      } else {
        const one = split(meas, 1);
        const size1 = Math.min(100 * avail / one.max, 0.2 * W);
        if (size1 >= 0.1 * W || tokens.length < 2) pick = { lines: one.lines, size: size1 };
        else {
          const two = split(meas, 2);
          const size2 = Math.min(100 * avail / two.max, 0.16 * W);
          if (size2 >= 0.1 * W || tokens.length < 3) pick = { lines: two.lines, size: size2 };
          else {
            let n = 3, res = split(meas, n);
            while (100 * avail / res.max < 0.09 * W && n < Math.min(6, tokens.length)) {
              n++;
              res = split(meas, n);
            }
            pick = { lines: res.lines, size: Math.min(100 * avail / res.max, 0.16 * W) };
          }
        }
      }
      fs = Math.max(12, pick.size * 0.995);
      buildTitle(pick.lines);
      const asc0 = ascentOf();
      const apply = () => {
        const b = meas.base * fs / 100;
        const wb2 = caps && !cjk ? b : b + 0.24 * fs;
        basePx = b;
        ascPx = asc0 * fs;
        const wt = Math.max(0.16 * fs, ascPx - b + 0.04 * fs);
        chapter.style.setProperty("--k-wt", `${Math.round(wt * 100) / 100}px`);
        chapter.style.setProperty("--k-fs", `${Math.round(fs * 100) / 100}px`);
        chapter.style.setProperty("--k-wb", `${Math.round(wb2 * 100) / 100}px`);
        liftOff = Math.round((wb2 + 0.2 * fs) * 100) / 100;
        chapter.style.setProperty("--k-off", `${liftOff}px`);
        const thick = Math.max(narrow ? 4 : 6, 0.085 * fs);
        chapter.style.setProperty("--k-bt", `${Math.round(thick * 100) / 100}px`);
        barScale = Math.round(2 / thick * 1e4) / 1e4;
        chapter.style.setProperty("--k-bs", String(barScale));
        return wb2;
      };
      let wb = apply();
      for (let k = 0; k < 4; k++) {
        const widest = Math.max(0, ...titleLines.map((l) => l.inner.getBoundingClientRect().width));
        if (!widest || widest <= avail + 0.5) break;
        fs *= Math.max(0.85, avail / widest * 0.996);
        wb = apply();
      }
      lastLineW = titleLines.length ? titleLines[titleLines.length - 1].inner.getBoundingClientRect().width : 0;
      let showFig = figOn();
      const figH = figW / ratioNow();
      if (showFig && narrow) {
        const lh = 0.88 * fs, reach = Math.max(1, Math.ceil((figH - wb) / lh) + 1);
        const near = titleLines.slice(-reach).map((l) => l.inner.getBoundingClientRect().width);
        showFig = cw - Math.max(0, ...near) - 16 >= 96;
      }
      figShown = showFig;
      fig.classList.toggle("off", !showFig);
      chapter.style.setProperty("--k-fw", showFig ? `${figW}px` : "0px");
      chapter.style.setProperty("--k-fh", showFig ? `${Math.round(figH * 10) / 10}px` : "0px");
      chapter.style.setProperty("--k-pr", showFig && !narrow ? `${figW + 24}px` : "0px");
      chapter.style.setProperty("--k-ar", String(ratioNow()));
      layoutInfo = { W, fs: Math.round(fs * 10) / 10, lines: titleLines.length, avail: Math.round(avail), lastLineW: Math.round(lastLineW), fig: showFig };
    }
    const geo = { H: 0, W: 0, m: 64, cw: 1, narrow: false, parts: [], stageOff: 0, stageH: 0, barOff: 0, bandH: 0, invTop: 0, D: 0, glyphTops: [] };
    const offIn = (el) => {
      let y = 0;
      for (let at = el; at && at !== chapter; at = at.offsetParent) y += at.offsetTop;
      return y;
    };
    function measureGeo() {
      const W = chapter.clientWidth || widthNow(), narrow = chapter.classList.contains("narrow");
      const m = parseFloat(chapter.style.getPropertyValue("--k-m")) || (narrow ? 20 : 64);
      geo.W = W;
      geo.m = m;
      geo.cw = Math.max(1, W - 2 * m);
      geo.narrow = narrow;
      geo.H = chapter.offsetHeight;
      const parts = [];
      crumbEls.forEach((el, i) => parts.push({ el, rise: narrow ? 8 : 10, at: CRUMB_AT + i * CRUMB_STEP, ms: CRUMB_MS }));
      if (label) parts.push({ el: label, rise: narrow ? 8 : 10, at: CRUMB_AT, ms: CRUMB_MS });
      if (lede) parts.push({ el: lede, rise: 16, at: LEDE_AT, ms: LEDE_MS });
      if (ctaw) parts.push({ el: ctaw, rise: 12, at: CTA_AT, ms: CTA_MS });
      for (const part of parts) part.off = offIn(part.el);
      geo.parts = parts;
      geo.stageOff = offIn(stage);
      geo.stageH = stage.offsetHeight;
      geo.barOff = geo.stageOff + geo.stageH - 2;
      geo.glyphTops = titleLines.map((line) => offIn(line.inner) - geo.stageOff + basePx - ascPx);
      const topMost = geo.glyphTops.length ? Math.min(...geo.glyphTops) : 0;
      const pad = Math.ceil(Math.max(clamp(0.14 * fs, 8, 28), -topMost + clamp(0.1 * fs, 8, 24)));
      chapter.style.setProperty("--k-bp", `${pad}px`);
      geo.bandH = geo.stageH + pad;
      geo.gap = Math.max(0, pad + topMost);
      geo.invTop = head.offsetTop + h1.offsetTop;
      geo.D = clamp(DRIFT_K * W, DRIFT_MIN, DRIFT_MAX);
      written.clear();
      update();
    }
    const written = /* @__PURE__ */ new Map();
    const put = (el, prop, value) => {
      if (!el) return;
      let mine = written.get(el);
      if (!mine) {
        mine = {};
        written.set(el, mine);
      }
      if (mine[prop] === value) return;
      mine[prop] = value;
      el.style[prop] = value;
    };
    function paint(p, x, sw = 0) {
      geo.parts.forEach((part, i) => {
        const v = p ? p.parts[i] ?? 1 : 1;
        const u = outCubic(v);
        put(part.el, "transform", u >= 1 ? "" : `translateY(${px(part.rise * (1 - u))})`);
        put(part.el, "opacity", v >= 1 ? "" : seg(v, 0, 0.7).toFixed(3));
      });
      const draw = p ? outCubic(p.bar) : 1;
      put(bar, "transform", draw >= 1 ? "" : `scaleX(${draw.toFixed(4)})`);
      const thin = p ? inOutCubic(p.thin) : 1;
      let k = barScale + (1 - barScale) * (1 - thin);
      if (lite) k = Math.max(k, barScale + (1 - barScale) * inOutCubic(seg(x, 0.02, 0.6)));
      put(barIn, "transform", Math.abs(k - barScale) < 1e-4 ? "" : `scaleY(${k.toFixed(4)})`);
      const n = titleLines.length, drift = geo.D * x;
      const bk = lite ? 0 : outQuad(seg(sw, BAND_FROM, BAND_TO));
      const vis = 2 + bk * (geo.bandH - 2);
      const sink = lite ? 0 : inOutCubic(seg(sw, SINK_FROM, SINK_TO));
      titleLines.forEach((line, i) => {
        const v = p ? p.lines[i] ?? 1 : 1;
        const dy = Math.max(liftOff * (1 - outCubic(v)), liftOff * sink);
        const dx = -drift * (n <= 1 ? 1 : 0.55 + 0.45 * (i / (n - 1)));
        const tr = Math.abs(dx) < 0.05 && dy < 0.05 ? "" : `translate(${px(dx)},${px(dy)})`;
        put(line.inner, "transform", tr);
        if (lite || bk <= 0) {
          put(line.inner2, "transform", tr);
          return;
        }
        const floor = geo.stageH - vis + geo.gap - (geo.glyphTops[i] ?? 0);
        const dy2 = clamp(Math.max(liftOff * (1 - bk), floor), 0, liftOff);
        put(line.inner2, "transform", `translate(${px(dx)},${px(dy2)})`);
      });
      if (hasImg && figShown) {
        const v = p ? outCubic(p.fig) : 1;
        put(pic, "transform", v >= 1 ? "" : `translateY(${(101 * (1 - v)).toFixed(2)}%)`);
      }
      if (bk <= 0) {
        put(band, "visibility", "");
        put(band, "transform", "");
        put(inv, "visibility", "");
        put(inv, "clipPath", "");
      } else {
        const w = outCubic(seg(sw, BAND_FROM, WIDE_TO));
        const sy = vis / Math.max(1, geo.bandH), sx = (geo.cw + (geo.W - geo.cw) * w) / Math.max(1, geo.W);
        put(band, "visibility", "visible");
        put(band, "transform", `scale(${sx.toFixed(4)},${sy.toFixed(4)})`);
        const T = geo.stageH - vis - geo.invTop, B = geo.stageH - geo.invTop, L = -geo.m * w, R = geo.cw + geo.m * w;
        put(inv, "visibility", "visible");
        put(inv, "clipPath", `polygon(${px(L)} ${px(T)},${px(R)} ${px(T)},${px(R)} ${px(B)},${px(L)} ${px(B)})`);
      }
    }
    let decided = false, entryOn = false, replayT0 = 0, replayY = 0;
    const startY = window.scrollY;
    const stageParts = (q) => {
      const n = titleLines.length, step = n > 1 ? Math.min(0.1, 0.3 / (n - 1)) : 0;
      return {
        bar: seg(q, 0, 0.42),
        lines: titleLines.map((_, i) => seg(q, 0.14 + (n - 1 - i) * step, 0.62 + (n - 1 - i) * step)),
        fig: seg(q, 0.14, 0.62),
        thin: seg(q, 0.66, 0.98)
      };
    };
    function progress() {
      const vh = window.innerHeight, top = chapter.getBoundingClientRect().top, y = window.scrollY;
      const maxY = Math.max(0, document.documentElement.scrollHeight - vh);
      const topAtMax = top - (maxY - y);
      const H = geo.H || chapter.offsetHeight;
      const doneTop = Math.max(0, Math.min(vh - H - PAD * vh, REST * vh));
      const restTop = clamp(top + y, 0, doneTop);
      const span = Math.max(1, restTop + H - LEAVE * vh);
      let x = clamp((restTop - top - 1) / span, 0, 1);
      if (x < NEAR) x = 0;
      const moved = restTop - top, L = clamp(SWAP_K * vh, 36, 56);
      const end = Math.min(SWAP_END * vh, restTop - topAtMax), start = Math.max(1, end - L);
      const w = end - start < 1 ? moved >= end && end > 1 ? 1 : 0 : seg(moved, start, end);
      let p = null;
      if (replayT0) {
        const t = (performance.now() - replayT0) / speed;
        if (t >= REPLAY_MS) replayT0 = 0;
        else {
          const n = titleLines.length;
          p = {
            parts: geo.parts.map((part) => seg(t, part.at, part.at + part.ms)),
            bar: seg(t, 0, BAR_MS),
            lines: titleLines.map((_, i) => seg(t, LIFT_AT + (n - 1 - i) * LIFT_LAG, LIFT_AT + (n - 1 - i) * LIFT_LAG + LIFT_MS)),
            fig: seg(t, LIFT_AT, LIFT_AT + LIFT_MS),
            thin: lite ? 1 : seg(t, THIN_AT, THIN_AT + THIN_MS)
          };
        }
      } else if (entryOn) {
        const part = (off, sp) => {
          const start2 = vh - off, end2 = Math.max(vh - off - sp, restTop, topAtMax);
          if (start2 - end2 < 1) return 1;
          const v = clamp((start2 - top) / (start2 - end2), 0, 1);
          return v > 1 - NEAR ? 1 : v;
        };
        const q = part(geo.stageOff + 0.5 * geo.stageH, STAGE_SPAN * vh);
        const parts = geo.parts.map((pt) => part(pt.off, TEXT_SPAN * vh));
        if (q < 1 || parts.some((v) => v < 1)) p = { parts, ...stageParts(q) };
        if (p && lite) p.thin = 1;
      }
      return { p, x, w };
    }
    let queued = false;
    function update() {
      if (still || !scope.alive) return;
      const { p, x, w } = progress();
      paint(p, x, w);
      if (replayT0) queue();
    }
    function queue() {
      if (queued || still) return;
      queued = true;
      scope.frame(() => {
        queued = false;
        update();
      });
    }
    function decide() {
      if (decided) return;
      decided = true;
      entryOn = true;
    }
    let lastW = -1, lastVh = -1;
    function relayout(force = false) {
      const y = window.scrollY, w = widthNow(), vh = window.innerHeight;
      if (!force && w === lastW && vh === lastVh) return;
      lastW = w;
      lastVh = vh;
      chapter.classList.toggle("narrow", w < 720);
      fitTitle();
      measureGeo();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    }
    relayout(true);
    if (!still) {
      if (chapter.getBoundingClientRect().top < window.innerHeight - 1) decided = true;
      if (wantReplay) {
        const r = chapter.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) {
          replayT0 = performance.now();
          replayY = window.scrollY;
          decided = true;
          entryOn = false;
        }
      }
      update();
      let seenY = window.scrollY;
      const moved = () => {
        const y = window.scrollY;
        if (Math.abs(y - seenY) <= 0.5) return;
        seenY = y;
        if (!decided && Math.abs(y - startY) > 0.5) decide();
        if (replayT0 && Math.abs(y - replayY) > 2) replayT0 = 0;
        queue();
      };
      scope.listen(window, "scroll", moved, { passive: true });
      const poll = () => {
        moved();
        scope.later(poll, POLL);
      };
      scope.later(poll, POLL);
    }
    scope.listen(window, "resize", () => {
      if (window.innerHeight < 520 !== short) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
      queue();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (widthNow() !== lastW) relayout();
        else measureGeo();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    const fontsReady = document.fonts?.ready || Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, FONT_WAIT))]).then(() => {
      if (scope.alive) relayout(true);
    });
    fontsReady.then(() => {
      if (scope.alive) relayout(true);
    });
    let picked = false;
    const openDrop = () => {
      if (!hasImg && !dropOpen) {
        fig.classList.add("drop");
        dropOpen = true;
        relayout(true);
      }
    };
    const closeDrop = () => {
      if (dropOpen) {
        fig.classList.remove("drop");
        dropOpen = false;
        relayout(true);
      }
    };
    if (!hasImg && typeof MutationObserver === "function") {
      const mo = new MutationObserver(() => {
        const now = pic.classList.contains("is-picked");
        if (picked && !now) closeDrop();
        picked = now;
      });
      mo.observe(pic, { attributes: true, attributeFilter: ["class"] });
      scope.add(() => mo.disconnect());
    }
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function posFor() {
      const vh = window.innerHeight, docTop = chapter.getBoundingClientRect().top + window.scrollY;
      const H = geo.H || chapter.offsetHeight;
      const doneTop = Math.max(0, Math.min(vh - H - PAD * vh, REST * vh));
      return clamp(docTop - clamp(docTop, 0, doneTop), 0, maxScroll());
    }
    function locate(idv) {
      const key = String(idv);
      const act = PREVIEW_POINTS[key] ? PREVIEW_POINTS[key][0] : key;
      if (!SPANS.some((s) => s[0] === act)) return null;
      replayT0 = 0;
      closeDrop();
      return posFor();
    }
    function reveal(path) {
      replayT0 = 0;
      if (/^image/.test(String(path || ""))) openDrop();
      window.scrollTo({ top: posFor(), behavior: "instant" });
      update();
    }
    return { reveal, refresh() {
      relayout(true);
      queue();
    }, locate, layout: () => layoutInfo };
  }

  // components/rule-lift-fullwidth-title-page-header/src/index.js
  var defaults = {
    "crumbs": [
      {
        "text": "Home",
        "link": "/"
      },
      {
        "text": "Classes",
        "link": ""
      }
    ],
    "label": "Timetable & prices",
    "title": "Classes & prices",
    "lede": "Drop in, buy a pack of ten, or join monthly. Every class runs sixty minutes and mats are free.",
    "cta": {
      "text": "See this week",
      "link": "#"
    },
    "image": {
      "type": "image",
      "src": "",
      "alt": "",
      "fitMode": "source",
      "focalX": 50,
      "focalY": 50
    },
    "style": {
      "paper": "#fbfaf7",
      "ink": "#121212",
      "muted": "#56534d",
      "accent": "#2747c9",
      "bar": "#121212",
      "base": "#fbfaf7"
    },
    "motion": {
      "palette": "brand",
      "speed": 1,
      "height": 0.5,
      "caps": true,
      "headingLevel": "h1"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    },
    "a11y": {
      "breadcrumb": "Breadcrumb"
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-rule-lift-fullwidth-title-page-header",
    defaults,
    fields: [{ "path": "crumbs.0.text", "maxLength": 24 }, { "path": "crumbs.1.text", "maxLength": 24 }, { "path": "label", "maxLength": 24 }, { "path": "title", "maxLength": 40, "required": true }, { "path": "lede", "maxLength": 160 }, { "path": "cta.text", "maxLength": 22 }, { "path": "a11y.breadcrumb", "maxLength": 32 }],
    links: [{ "path": "crumbs.0.link", "maxLength": 600 }, { "path": "crumbs.1.link", "maxLength": 600 }, { "path": "cta.link", "maxLength": 600 }],
    slots: [{ "path": "image", "width": 880, "height": 660, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.speed", "type": "range", "min": 0.6, "max": 1.6 }, { "path": "motion.height", "type": "range", "min": 0.45, "max": 0.6 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
