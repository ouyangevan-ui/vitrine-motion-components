/*! open-booklet-story-spreads · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var OpenBookletStorySpreads = (() => {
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

  // components/open-booklet-story-spreads/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/open-booklet-story-spreads/src/runtime/scope.js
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

  // components/open-booklet-story-spreads/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/open-booklet-story-spreads/src/runtime/media.js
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

  // components/open-booklet-story-spreads/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/open-booklet-story-spreads/src/runtime/form.js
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

  // components/open-booklet-story-spreads/src/runtime/element.js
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

  // components/open-booklet-story-spreads/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/open-booklet-story-spreads/src/art.js
  var esc = (s) => String(s ?? "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]);
  var SHAPES = [
    '<circle cx="268" cy="112" r="120"/>',
    '<path d="M90 300V180a110 110 0 0 1 220 0V300Z"/>',
    '<path d="M0 300L400 300L400 6Z"/>',
    '<rect x="0" y="66" width="400" height="40"/><rect x="0" y="130" width="400" height="40"/><rect x="0" y="194" width="400" height="40"/>'
  ];
  var DOTS = [290, 22, 63, 42];
  var PANEL = [30, 74, 340, 172];
  var reg = (x, y) => `<circle cx="${x}" cy="${y}" r="6"/><path d="M${x - 11} ${y}h22M${x} ${y - 11}v22"/>`;
  var diamonds = () => Array.from({ length: 5 }, (_, i) => {
    const x = 200 + (i - 2) * 14, y = 34;
    return `<path d="M${x} ${y - 3.5}L${x + 3.5} ${y}L${x} ${y + 3.5}L${x - 3.5} ${y}Z"/>`;
  }).join("");
  function plateHtml(k, { big = "", small = "", uid: uid2 = "p" } = {}) {
    const shape = SHAPES[(k % 4 + 4) % 4];
    const dots = `${uid2}-d`, [dx, dy, dw, dh] = DOTS, [px, py, pw, ph] = PANEL;
    return `<svg class="art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs><pattern id="${dots}" width="7" height="7" patternUnits="userSpaceOnUse"><circle class="a3" cx="3.5" cy="3.5" r="1.5"/></pattern></defs><rect class="ab" width="400" height="300"/><g class="la"><g class="a1">${shape}</g></g>` + (big ? `<g class="lb"><rect class="yp" x="${px}" y="${py}" width="${pw}" height="${ph}"/><text class="yt" x="200" y="200" text-anchor="middle">${esc(big)}</text></g>` : "") + `<g class="lc"><rect class="fr3" x="10" y="10" width="380" height="280"/><rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="url(#${dots})"/><g class="a3">${diamonds()}</g></g><g class="lk"><g class="kk">${reg(28, 28)}${reg(372, 28)}${reg(28, 272)}${reg(372, 272)}</g>` + (small ? `<text class="st" x="200" y="277" text-anchor="middle">${esc(small)}</text>` : "") + "</g></svg>";
  }

  // components/open-booklet-story-spreads/src/effect.js
  var SLOTS = 4;
  var GROUPS = { chapters: [2, 8, 4] };
  var SPANS = [["cover", 0.13, 0.81], ["chapters", 0.81, 4.35], ["close", 4.35, 5]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { cover: ["cover", 0.4], reading: ["chapters", 0.25], quote: ["chapters", 0.55], end: ["close", 0.6] };
  var HOP_MS = 320;
  var BUMP_MS = 140;
  var JUMP = 0.3;
  var POLL = 150;
  var READ = 0.42;
  var TOP_GAP = 88;
  var JUMP_MAX = 1600;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var u = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
  var easeOut = (x) => 1 - (1 - x) ** 3;
  var easeIn = (x) => x ** 3;
  var easeInOut = (x) => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
  var toward = (colour, target, bg, min) => {
    if (contrast(colour, bg) >= min) return colour;
    if (contrast(target, bg) < min) return target;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (contrast(mixRgb(target, colour, mid), bg) >= min) hi = mid;
      else lo = mid;
    }
    return mixRgb(target, colour, hi);
  };
  var DEF = {
    desk: "#d6dccd",
    page: "#fbf7ee",
    ink: "#27231d",
    muted: "#625b4f",
    line: "#ddd4c1",
    fold: "#ece4d1",
    spine: "#b9ae97",
    accent: "#9e4227",
    accentInk: "#fffaf0",
    ribbon: "#86303c",
    plate: "#27433c",
    plateInk: "#f3ead4",
    draw1: "#dda157",
    draw2: "#6f8e78",
    draw3: "#c76c4a",
    base: "#f8f5ef",
    text: "#1f1d1a",
    subtle: "#5e5951",
    rule: "#ddd6ca",
    highlight: "#9e4227"
  };
  var rgbOf = (value) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const hex = m[1].length === 3 ? m[1].replace(/./g, (ch) => ch + ch) : m[1];
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  var luminance = (rgb) => {
    const [r, g, b] = rgb.map((v) => {
      const x = v / 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  var contrast = (a, b) => {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  var mixRgb = (a, b, p) => a.map((v, i) => Math.round(v * p + b[i] * (1 - p)));
  var hexOf = (rgb) => "#" + rgb.map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("");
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
  var hueTurn = (rgb, deg) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    h = (h + deg + 360) % 360;
    const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
    const [a, bb, c3] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
    return [a, bb, c3].map((v) => (v + m) * 255);
  };
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let dk, pg, tx, mu, ln, fd, sp, ac, ai0, rb, pl, pi0, dr;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const dark = luminance(pg) < 0.18;
      dk = dark ? mixRgb(BLACK, pg, 0.32) : mixRgb(tx, pg, 0.08);
      mu = mixRgb(tx, pg, 0.6);
      ln = mixRgb(tx, pg, 0.16);
      fd = mixRgb(tx, pg, 0.07);
      sp = mixRgb(tx, pg, 0.3);
      ac = get("highlight");
      ai0 = away(ac);
      rb = mixRgb(tx, ac, 0.2);
      pl = ac;
      pi0 = away(ac);
      dr = [ac, hueTurn(ac, 40), hueTurn(ac, -40)].map((c) => mixRgb(c, pg, 0.75));
    } else {
      dk = get("desk");
      pg = get("page");
      tx = get("ink");
      mu = get("muted");
      ln = get("line");
      fd = get("fold");
      sp = get("spine");
      ac = get("accent");
      ai0 = get("accentInk");
      rb = get("ribbon");
      pl = get("plate");
      pi0 = get("plateInk");
      dr = [1, 2, 3].map((i) => get(`draw${i}`));
    }
    if (contrast(tx, pg) < 7) tx = lift(best(pg, [tx, get("text"), away(pg)]), pg, 7);
    mu = lift(mu, pg, 4.5);
    if (contrast(ln, pg) < 1.1) ln = mixRgb(tx, pg, 0.16);
    if (dist(fd, pg) < 8) fd = mixRgb(tx, pg, 0.07);
    if (contrast(sp, pg) < 1.4) sp = mixRgb(tx, pg, 0.3);
    if (dist(dk, pg) < 16) dk = luminance(pg) < 0.18 ? mixRgb(BLACK, pg, 0.32) : mixRgb(tx, pg, 0.1);
    ac = lift(ac, pg, 4.5);
    const ai = lift(best(ac, [ai0, pg, tx]), ac, 4.5);
    if (dist(rb, pg) < 40 || dist(rb, dk) < 24) rb = mixRgb(ac, tx, 0.6);
    if (dist(pl, pg) < 40) pl = mixRgb(tx, ac, 0.8);
    let pi = lift(best(pl, [pi0, pg, tx]), pl, 7);
    if (contrast(pi, pl) < 7) {
      pl = lift(pl, pi, 7);
      if (contrast(pi, pl) < 7) {
        pl = tx;
        pi = lift(pg, tx, 7);
      }
    }
    const out = { dk, pg, tx, mu, ln, fd, sp, ac, ai, rb, pl, pi, bo: lift(tx, fd, 7) };
    dr[1] = toward(dr[1], tx, fd, 3);
    if (contrast(dr[1], dr[0]) < 1.6) dr[1] = toward(dr[1], tx, dr[0], 1.6);
    dr.forEach((d, i) => {
      out[`d${i + 1}`] = d;
    });
    out.yk = lift(toward(dr[1], pl, pg, 7), pg, 7);
    out.rc = mixRgb(tx, rb, 0.3);
    out.gb = mixRgb(tx, pg, 0.06);
    out.gm = mixRgb(mu, pg, 0.4);
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var SERIF = 'var(--chapter-font-serif, var(--site-font-serif, Georgia, "Iowan Old Style", "Times New Roman", serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var HAND = 'var(--chapter-font-hand, "Ink Free", "Segoe Print", "Bradley Hand", Noteworthy, "Chalkboard SE", cursive)';
  var RAW = [
    "desk",
    "page",
    "ink",
    "muted",
    "line",
    "fold",
    "spine",
    "accent",
    "accent-ink",
    "ribbon",
    "plate",
    "plate-ink",
    "draw1",
    "draw2",
    "draw3",
    "base",
    "text",
    "subtle",
    "rule",
    "highlight"
  ];
  var rawUse = (sel, list) => `${sel}{border:0 solid var(--${list[0]});border-left-color:var(--${list[1]});border-right-color:var(--${list[2]});border-bottom-color:var(--${list[3]});outline-color:var(--${list[4]});caret-color:var(--${list[5]});${list[6] ? `text-decoration-color:var(--${list[6]})` : ""}}`;
  var RAW_CSS = [[".chapter", 0], [".book", 7], [".chs", 14]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
  var SHADOW = "0 3px 0 var(--k-ln),0 6px 0 var(--k-fd)";
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-dk);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,8cqi,120px) * var(--k-d)) clamp(20px,6cqi,96px);overflow-x:clip}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-ac);outline-offset:3px}
.chapter .tpl{position:absolute;left:3px;top:3px;inline-size:1px;block-size:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.book{max-inline-size:1180px;margin:0 auto;display:flex;flex-direction:column;gap:calc(56px * var(--k-d))}
.chs{display:flex;flex-direction:column;gap:calc(56px * var(--k-d))}

.spread{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 28px minmax(0,1fr);align-items:stretch}
.gl{grid-column:1;grid-row:1}.gr{grid-column:3;grid-row:1}
.pg{position:relative;min-inline-size:0;background-color:var(--k-pg);border:1px solid var(--k-ln);box-shadow:${SHADOW};padding:52px 56px}
.pg.l{border-right:0;border-radius:var(--k-r) 0 0 var(--k-r)}
.pg.r{border-left:0;border-radius:0 var(--k-r) var(--k-r) 0}
.leaf{position:relative;z-index:2;display:flex;flex-direction:column;min-inline-size:0}
.leaf>.face{flex:1 1 auto}
.sp{position:relative;grid-column:2;grid-row:1;background-color:var(--k-pg);border-block:1px solid var(--k-ln);box-shadow:${SHADOW};
  background-image:linear-gradient(90deg,var(--k-pg) 0 3.5px,var(--k-fd) 3.5px 13.5px,var(--k-sp) 13.5px 14.5px,var(--k-fd) 14.5px 24.5px,var(--k-pg) 24.5px)}
.pn{position:absolute;bottom:20px;font:500 11px/1 ${MONO};letter-spacing:.1em;color:var(--k-mu)}
.l>.pn{left:24px}.r>.pn{right:24px}
.mid .pg{padding:40px 36px}
.stack .spread{grid-template-columns:minmax(0,1fr)}
.stack .gl{grid-column:1;grid-row:1}.stack .gr{grid-column:1;grid-row:3}
.stack .pg{padding:24px 22px 44px}
.stack .pg.l{border:1px solid var(--k-ln);border-bottom:0;border-radius:var(--k-r) var(--k-r) 0 0}
.stack .sp{grid-column:1;grid-row:2;block-size:13px;border-block:0;border-inline:1px solid var(--k-ln);
  background-image:linear-gradient(180deg,var(--k-fd) 0 6px,var(--k-sp) 6px 7px,var(--k-fd) 7px 13px)}
.stack .pg.r{border:1px solid var(--k-ln);border-top:0;border-radius:0 0 var(--k-r) var(--k-r)}
.stack .pn{bottom:16px}.stack .l>.pn{left:18px}.stack .r>.pn{right:18px}

.np,.back,.cast,.shade,.swr{display:none;pointer-events:none}
.np{position:relative;z-index:1}
.back{position:absolute;inset:0;overflow:hidden}
.shade{position:absolute;inset:0;border-radius:inherit;background-color:rgb(0 0 0);opacity:0}
.cast{position:absolute;z-index:1;top:0;bottom:0;inline-size:calc((100% - 28px) * .2)}
.cast.onL{right:calc(50% + 14px);background-image:linear-gradient(270deg,rgb(0 0 0 / .18),rgb(0 0 0 / 0))}
.cast.onR{left:calc(50% + 14px);background-image:linear-gradient(90deg,rgb(0 0 0 / .18),rgb(0 0 0 / 0))}

.gh{display:flex;flex-direction:column;align-items:flex-end;margin-left:auto;inline-size:min(100%,50ch);font-size:18px;padding-top:44px}
.mid .gh{font-size:17px}
.gh>i{display:block;block-size:6px;border-radius:3px;background-color:var(--k-gb);margin-top:25px}
.gh>i:first-child{margin-top:0}.gh>i.pb{margin-top:41px}
.bpn{position:absolute;bottom:20px;font:500 11px/1 ${MONO};letter-spacing:.1em;color:var(--k-gm);transform:scaleX(-1)}
.back.l>.bpn{left:24px}.back.r>.bpn{right:24px}

.cvk{flex-direction:column;align-items:center;text-align:center;padding:60px 52px 56px;background-color:var(--k-pl);border-color:var(--k-pl);color:var(--k-pi);cursor:pointer}
.cvk .kf{position:absolute;inset:14px;border:1px solid var(--k-pi);border-radius:max(calc(var(--k-r) - 6px),0px)}
.cvk .ke{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-pi);overflow-wrap:anywhere}
.cvk .kh{margin:auto 0;max-inline-size:16ch;font:400 clamp(34px,3.2cqi,52px)/1.06 ${DISPLAY};color:var(--k-pi);overflow-wrap:anywhere;
  display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden;padding-block:.06em}
.cvk .ko{display:flex;align-items:center;gap:8px}
.cvk .ko i{inline-size:6px;block-size:6px;background-color:var(--k-pi);transform:rotate(45deg)}
.cvk .ko b{display:block;inline-size:48px;block-size:2px;margin-left:6px;background-color:var(--k-pi)}

.swr{position:absolute;inset:0;z-index:2}
.sw{position:absolute;background-color:var(--k-fd)}
.leaf.gr>.swr{transform:translateX(calc((var(--e,1) - 1) * 100%))}
.leaf.gr>.swr>.sw{top:0;bottom:0;right:0;inline-size:17px;border-right:3px solid var(--k-sp)}
.leaf.gl>.swr{transform:translateX(calc((1 - var(--e,1)) * 100%))}
.leaf.gl>.swr>.sw{top:0;bottom:0;left:0;inline-size:17px;border-left:3px solid var(--k-sp)}
.stack .leaf.gr>.swr{transform:translateY(calc((var(--e,1) - 1) * 100%))}
.stack .leaf.gr>.swr>.sw{inset:auto 0 0 0;inline-size:auto;block-size:17px;border:0;border-bottom:3px solid var(--k-sp)}
.stack .leaf.gl>.swr{transform:translateY(calc((1 - var(--e,1)) * 100%))}
.stack .leaf.gl>.swr>.sw{inset:0 0 auto 0;inline-size:auto;block-size:17px;border:0;border-top:3px solid var(--k-sp)}

.cvl{display:flex;flex-direction:column;min-block-size:560px}
.eb{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-ac);overflow-wrap:anywhere}
.cvb{margin-top:auto;padding-top:56px}
.hd{margin:0;font:400 clamp(44px,4.6cqi,72px)/1.04 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.dash{display:block;inline-size:48px;block-size:2px;margin-top:20px;background-color:var(--k-ac)}
.intro{margin:20px 0 0;max-inline-size:34ch;font:italic 400 20px/1.55 ${SERIF};color:var(--k-tx)}
.ct{margin:0;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.toc{margin:24px 0 0;padding:0;list-style:none}
.ct+.toc{margin-top:24px}.toc:first-child{margin-top:0}
.toc li{position:relative}
.rhead{position:absolute;left:-34px;top:-1px;inline-size:12px;block-size:30px;background-color:var(--k-rb);clip-path:polygon(0 0,100% 0,100% 100%,50% 76%,0 100%)}
.stack .rhead{left:-17px;inline-size:9px;block-size:24px}
.row{display:flex;align-items:baseline;gap:0 14px;min-block-size:52px;padding:15px 0 13px;border-bottom:1px solid var(--k-ln);color:var(--k-tx);text-decoration:none;border-radius:1px}
.row .no{flex:none;min-inline-size:30px;font:500 12px/1 ${MONO};letter-spacing:.08em;color:var(--k-ac)}
.row .nm{position:relative;flex:0 1 auto;min-inline-size:0;font:400 22px/1.2 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.row .nm::after{content:"";position:absolute;left:0;right:0;bottom:-3px;block-size:1px;background-color:var(--k-ac);transform:scaleX(0);transform-origin:0 50%;transition:transform .32s ${EASE}}
.row .yy{flex:none;font:500 12px/1 ${MONO};letter-spacing:.06em;color:var(--k-mu)}
.row .ld{flex:1 1 24px;min-inline-size:24px;align-self:flex-end;margin-bottom:7px;border-bottom:1.5px dotted var(--k-sp);transform-origin:0 50%}
.row .pp2{flex:none;font:500 13px/1 ${MONO};color:var(--k-tx);transition:transform .3s ${EASE}}
.hv .row:hover .nm::after{transform:none}
.hv .row:hover .pp2{transform:translateX(-4px)}
.narrow .cvl{min-block-size:0}
.narrow .cvb{padding-top:40px}
.narrow .hd{font-size:clamp(34px,9.4cqi,42px)}
.narrow .intro{font-size:17px}
.narrow .row{min-block-size:44px;padding:12px 0 10px}
.narrow .row .nm{font-size:19px}

.pp{display:flex;flex-direction:column;align-items:flex-start}
.pp.bare{justify-content:center}
.tag{display:inline-flex;align-items:center;gap:.6em;block-size:24px;padding:0 10px;border-radius:2px;background-color:var(--k-ac);color:var(--k-ai);
  font:500 12px/1 ${MONO};letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;max-inline-size:100%;overflow:hidden}
.ht{margin:12px 0 0;display:flex;flex-direction:column;align-items:flex-start;font-weight:400;min-inline-size:0;max-inline-size:100%}
.tag:first-child+.ht,.ht:first-child{margin-top:0}.tag+.ht{margin-top:12px}
.yw{display:block;overflow:hidden;padding:.04em .02em .1em 0;max-inline-size:100%}
.yr{display:block;font:400 clamp(64px,6.4cqi,104px)/.9 ${DISPLAY};font-variant-numeric:oldstyle-nums;color:var(--k-ac);overflow-wrap:anywhere}
.tt{display:block;margin-top:16px;font:400 clamp(26px,2.3cqi,34px)/1.15 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.yw+.tt{margin-top:12px}.ht>.tt:first-child{margin-top:0}
.fig{margin:28px 0 0;inline-size:min(100%,420px)}
.frame{position:relative;aspect-ratio:4/3;overflow:hidden;border-radius:calc(var(--k-r) * .5);border:1px solid var(--k-ln);background-color:var(--k-fd)}
.frame .slot{position:absolute;inset:0;margin:0}
.frame img,.frame video{position:absolute;inset:0;display:block;inline-size:100%;block-size:100%}
.frame .wash{display:none;position:absolute;inset:0;background-color:var(--k-fd);pointer-events:none}
.frame .art{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block}
.fig.none{margin:0;inline-size:0;block-size:0;overflow:hidden}
.cap{margin:10px 0 0;font:italic 400 14px/1.45 ${SERIF};color:var(--k-mu);overflow-wrap:anywhere}

.art .ab{fill:var(--k-fd)}.art .a1{fill:var(--k-d1)}.art .a3{fill:var(--k-d3)}
.art .fr3{fill:none;stroke:var(--k-d3);stroke-width:1.5}
.art .yt{font:400 140px/1 ${DISPLAY};font-variant-numeric:oldstyle-nums;fill:var(--k-yk)}
.art .yp{fill:var(--k-pg);stroke:var(--k-d3);stroke-width:1}
.art .kk{fill:none;stroke:var(--k-tx);stroke-width:1}
.art .st{font:500 11px/1 ${MONO};letter-spacing:.14em;fill:var(--k-tx)}
.art .lb{transform-box:fill-box;transform-origin:50% 50%}
.orn{display:flex;gap:8px;margin:4px 0 22px}
.orn i{inline-size:6px;block-size:6px;background-color:var(--k-ac);transform:rotate(45deg)}
.body{max-inline-size:50ch;font:400 18px/1.72 ${SERIF};color:var(--k-tx);overflow-wrap:break-word}
.body>p{margin:0}.body>p+p{margin-top:.9em}
.mid .body{font-size:17px}
.narrow .yr{font-size:56px}
.narrow .tt{font-size:24px}
.narrow .fig{inline-size:100%}
.narrow .body{font-size:17px;line-height:1.7}

.rtrack{position:absolute;z-index:3;top:0;bottom:0;left:calc(50% + 28px);inline-size:30px;overflow:hidden;pointer-events:none}
.rev>.rtrack{left:calc(50% - 58px)}
.rbody{position:absolute;left:6px;top:0;inline-size:18px;block-size:100%;transform:translateY(calc(var(--L,0px) - 100%))}
.rbody>.rcl{position:absolute;left:0;right:0;top:0;bottom:22px;background-color:var(--k-rb)}
.rbody>.rtl{position:absolute;left:0;right:0;bottom:0;block-size:23px;background-color:var(--k-rb);clip-path:polygon(0 0,100% 0,100% 100%,50% 56%,0 100%);
  transform-origin:50% 0}
.wob .rtl{transform:rotate(var(--tl,0deg))}
.rcap{position:absolute;z-index:4;top:-3px;left:calc(50% + 34px);inline-size:18px;block-size:6px;border-radius:1px;background-color:var(--k-rc);pointer-events:none}
.rev>.rcap{left:calc(50% - 52px)}
.stack .rtrack{left:auto;right:-2px;inline-size:24px}
.stack .rbody{inline-size:12px}
.stack .rcap{left:auto;right:4px;inline-size:12px}

.plate{position:relative;margin:0}
.plate .pink{position:absolute;inset:0;border-radius:var(--k-r);background-color:var(--k-tx);transform:translateY(2px)}
.pface{position:relative;padding:72px 96px;border-radius:var(--k-r);background-color:var(--k-pl);color:var(--k-pi);text-align:center;transform:translateY(-1px)}
.plate .pf{position:absolute;inset:12px;border:1px solid var(--k-pi);border-radius:max(calc(var(--k-r) - 6px),0px);pointer-events:none}
.plate .qm{display:block;block-size:.46em;font:400 96px/1 ${DISPLAY};color:var(--k-pi)}
.plate .qt{margin:12px auto 0;max-inline-size:26ch;font:italic 400 clamp(30px,3.2cqi,48px)/1.24 ${DISPLAY};color:var(--k-pi);overflow-wrap:anywhere}
.plate .qb{display:block;margin-top:20px;font:500 12px/1.4 ${MONO};font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:var(--k-pi);overflow-wrap:anywhere}
.stack .pface{padding:40px 24px}
.narrow .plate .qt{font-size:26px}
.narrow .plate .qm{font-size:64px}

.close{align-self:center;inline-size:calc((100% - 28px) / 2);min-inline-size:min(100%,440px)}
.stack .close{inline-size:100%;min-inline-size:0}
.cp{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;background-color:var(--k-pg);border:1px solid var(--k-ln);
  border-radius:var(--k-r);box-shadow:${SHADOW};padding:64px 56px 72px}
.stack .cp{padding:40px 22px 52px}
.cl{margin:0;max-inline-size:100%;font:400 clamp(30px,3cqi,42px)/1.25 ${HAND};color:var(--k-tx);overflow-wrap:anywhere}
.sn{margin:28px 0 0;max-inline-size:100%;font:400 clamp(36px,3.4cqi,52px)/1.15 ${HAND};color:var(--k-ac);overflow-wrap:anywhere}
.sn:first-child{margin-top:0}
.fl{display:block;inline-size:200px;max-inline-size:100%;block-size:22px;margin-top:6px}
.fl path{fill:none;stroke:var(--k-ac);stroke-width:1.6;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0}
.sr{margin:10px 0 0;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:36px}
.btns:first-child{margin-top:0}
.bw{display:block;overflow:hidden;padding:6px;margin:-6px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-block-size:48px;padding:0 26px;border-radius:999px;font:600 15px/1.2 ${BODY};
  text-decoration:none;text-align:center;overflow-wrap:anywhere;transition:background-color .2s,color .2s}
.b1{background-color:var(--k-tx);color:var(--k-pg)}
.b2{border:1.5px solid var(--k-tx);color:var(--k-tx)}
.hv a.b1:hover{background-color:var(--k-ac);color:var(--k-ai)}
.hv a.b2:hover{background-color:var(--k-fd);color:var(--k-bo)}
.narrow .cl{font-size:28px}
.narrow .sn{font-size:38px}
.stack .btns{flex-direction:column;align-self:stretch}
.stack .btn{display:flex;inline-size:100%}
.ht:focus{outline:none}

@media not print{
.d3 .live{perspective:2400px;perspective-origin:50% var(--po,450px)}
.d3 .live .leaf{transform-style:preserve-3d;pointer-events:none}
.d3 .live .leaf>.face{pointer-events:auto;backface-visibility:hidden}
.d3 .live .leaf.gr{transform-origin:-14px 50%;transform:rotateY(calc(-180deg * (1 - var(--e,1))))}
.d3 .live .leaf.gl{transform-origin:calc(100% + 14px) 50%;transform:rotateY(calc(180deg * (1 - var(--e,1))))}
.d3 .live .back{display:block;transform:rotateY(180deg);backface-visibility:hidden}
.d3 .live .back.cvk{display:flex;pointer-events:auto}
.d3 .live.bk .leaf>.face{clip-path:inset(50%)}
.d3 .live .np,.door .live .np{display:block}
.d3 .live.mv .leaf,.door .live.mv .leaf{will-change:transform}
.d3 .live.mv .shade{display:block;opacity:calc(var(--sh,0) * .22)}
.d3 .live.mv .cast{display:block;opacity:var(--sh,0)}
.door .live{perspective:1400px;perspective-origin:0 var(--po,200px)}
.door .live .leaf{transform-origin:0 50%;transform:rotateY(calc(-60deg * (1 - var(--e,1))))}
.door .live.mv .shade{display:block;opacity:calc(var(--sh,0) * .18)}
.lite .live .leaf.gr>.face{clip-path:inset(0 calc((1 - var(--e,1)) * 100%) 0 0)}
.lite .live .leaf.gl>.face{clip-path:inset(0 0 0 calc((1 - var(--e,1)) * 100%))}
.lite.stack .live .leaf.gr>.face{clip-path:inset(0 0 calc((1 - var(--e,1)) * 100%) 0)}
.lite.stack .live .leaf.gl>.face{clip-path:inset(calc((1 - var(--e,1)) * 100%) 0 0 0)}
.lite .live.mv .swr{display:block}
.cover.live .ld{transform:scaleX(var(--x,1))}
.chapter:not(.lite) .live .art .la{transform:translate(calc(-14px * (1 - var(--r,1))),calc(8px * (1 - var(--r,1))))}
.chapter:not(.lite) .live .art .lb{transform:translate(calc(12px * (1 - var(--r,1))),calc(-10px * (1 - var(--r,1)))) rotate(calc(-1.2deg * (1 - var(--r,1))))}
.chapter:not(.lite) .live .art .lc{transform:translate(calc(6px * (1 - var(--r,1))),calc(12px * (1 - var(--r,1))))}
.chapter:not(.lite) .live .frame.photo img{transform:scale(calc(1.06 - .06 * var(--r,1)))}
.chapter:not(.lite) .live .frame.photo .wash{display:block;opacity:calc(.35 * (1 - var(--r,1)))}
.plate.live .pface{transform:translateY(calc(-1px - 13px * (1 - var(--gi,1))))}
.close.live .cl{clip-path:inset(-.3em calc((1 - var(--a1,1)) * 100%) -.3em 0)}
.close.live .sn{clip-path:inset(-.3em calc((1 - var(--a2,1)) * 100%) -.3em 0)}
.close.live .fl path{stroke-dashoffset:var(--fo,0)}
.close.live .btn{transform:translateY(calc((1 - var(--b,1)) * (100% + 8px)))}
}
`;
  var filled = (value) => String(value ?? "").trim().length > 0;
  var uid = 0;
  var hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
  var ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  var numeral = (k, mode) => mode === "none" ? "" : mode === "01" ? String(k + 1).padStart(2, "0") : ROMAN[k] || String(k + 1);
  var FLOURISH_D = "M4 14c14-10 26-10 34-2s18 8 28-2 22-10 30 0 18 10 30 2 20-12 32-4 14 8 22 6 12-4 16-6";
  var layoutOf = (width) => {
    const narrow = width < 720;
    const m = clamp(width * 0.06, 20, 96), bw = Math.min(1180, width - 2 * m);
    const stack = narrow || bw < 860;
    return { narrow, stack, mid: !stack && width < 1100 };
  };
  var ghostBars = (k) => {
    let s = (k + 1) * 9301 + 49297;
    const rnd = () => {
      s = (s * 233280 + 49297) % 233280;
      return s / 233280;
    };
    const n = 10 + Math.floor(rnd() * 5), split = Math.ceil(n / 2) + (rnd() < 0.5 ? -1 : 0);
    return Array.from({ length: n }, (_, i) => ({ w: i === split - 1 || i === n - 1 ? 40 + rnd() * 18 : 60 + rnd() * 35, pb: i === split }));
  };
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 6, 0, 16);
    const numbering = ["roman", "01", "none"].includes(motion.numbering) ? motion.numbering : "roman";
    const drawings = motion.drawings !== false, ribbonOn = motion.ribbon !== false;
    const width = host.getBoundingClientRect().width || window.innerWidth;
    const { narrow, stack, mid } = layoutOf(width);
    const d3 = !still && !lite && !stack, door = !still && !lite && stack;
    const id = `ob${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const copyOf = (tag, cls, path, value) => {
      const el = hidden(make(tag, cls, value));
      el.dataset.fieldCopy = path;
      return el;
    };
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["stack", stack], ["mid", mid], ["still", still], ["lite", lite], ["hv", hoverable], ["d3", d3], ["door", door]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    if (filled(config.a11y?.page)) {
      const tpl = make("div", "tpl");
      tpl.setAttribute("aria-hidden", "true");
      tpl.append(ctx.text("span", "", "a11y.page"));
      chapter.append(tpl);
    }
    const book = make("div", "book");
    chapter.append(book);
    const list = (Array.isArray(config.chapters) ? config.chapters : []).slice(0, GROUPS.chapters[1]);
    const items = list.map((c, k) => ({ c: c && typeof c === "object" ? c : {}, k }));
    const n = items.length;
    const label = String(config.chapterLabel ?? "").trim();
    const quoteAt = Math.ceil(n / 2);
    const pageOf = (k) => 2 + 2 * k;
    const pageNo = (num) => hidden(make("span", "pn", String(num)));
    const shade = () => hidden(make("span", "shade"));
    const strip = () => {
      const w = hidden(make("span", "swr"));
      w.append(make("i", "sw"));
      return w;
    };
    const cover = make("div", "spread cover");
    cover.dataset.actBlock = "cover";
    const cvLeaf = make("div", "leaf gl");
    const cvl = make("div", "pg l face cvl");
    if (filled(config.eyebrow)) cvl.append(ctx.text("p", "eb", "eyebrow"));
    const cvb = make("div", "cvb");
    const hd = ctx.text("h2", "hd", "heading");
    hd.id = `${id}-h`;
    cvb.append(hd);
    cvb.append(hidden(make("i", "dash")));
    if (filled(config.intro)) cvb.append(ctx.text("p", "intro", "intro"));
    cvl.append(cvb, shade());
    cvLeaf.append(cvl);
    let cvBack = null;
    if (d3) {
      cvBack = hidden(make("div", "pg r back cvk"));
      cvBack.append(make("span", "kf"));
      if (filled(config.eyebrow)) cvBack.append(make("p", "ke", String(config.eyebrow).trim()));
      cvBack.append(make("p", "kh", String(config.heading ?? "").trim()));
      const ko = make("span", "ko");
      ko.append(make("i"), make("i"), make("i"), make("b"));
      cvBack.append(ko, shade());
      cvLeaf.append(cvBack);
    }
    if (lite) cvLeaf.append(strip());
    const cvr = make("div", "pg r gr cvr");
    const nav = make("nav", "tocnav");
    if (filled(config.contentsTitle)) {
      const ct = ctx.text("p", "ct", "contentsTitle");
      ct.id = `${id}-ct`;
      nav.setAttribute("aria-labelledby", ct.id);
      cvr.append(ct);
    }
    const pageSaid = (num) => filled(config.a11y?.page) ? String(config.a11y.page).trim().replace(/{n}/g, String(num)) : String(num);
    const ol = make("ol", "toc");
    const tocRows = [];
    items.forEach(({ c, k }) => {
      const li = make("li");
      if (k === 0 && ribbonOn) li.append(hidden(make("i", "rhead")));
      const a = make("a", "row");
      a.href = `#story-chapter-${k + 1}`;
      const no = numeral(k, numbering);
      a.append(hidden(make("span", "no", no)));
      a.append(copyOf("span", "nm", `chapters.${k}.title`, String(c.title ?? "")));
      if (filled(c.year)) a.append(copyOf("span", "yy", `chapters.${k}.year`, String(c.year)));
      const ld = hidden(make("span", "ld"));
      a.append(ld);
      a.append(hidden(make("span", "pp2", String(pageOf(k)))));
      const sr = [label && no ? `${label} ${no}:` : no ? `${no}.` : "", String(c.title ?? "").trim(), filled(c.year) ? `(${String(c.year).trim()})` : "", pageSaid(pageOf(k))].filter(Boolean).join(" ");
      a.append(make("span", "sr-only", sr));
      li.append(a);
      ol.append(li);
      tocRows.push({ a, ld, k });
    });
    nav.append(ol);
    cvr.append(nav);
    cvr.append(pageNo(1));
    if (door) cover.append(hidden(make("div", "pg l gl np")));
    cover.append(cvLeaf, hidden(make("div", "sp")), cvr);
    if (d3) cover.append(hidden(make("span", "cast onR")));
    book.append(cover);
    const chs = make("div", "chs");
    chs.dataset.actBlock = "chapters";
    const arts = [];
    let plate = null, pface = null, plateFrame = null;
    const buildBody = (body, raw) => {
      raw.split(/(\n[ \t]*\n\s*)/).forEach((chunk, i) => {
        if (!chunk) return;
        if (i % 2 || !chunk.trim()) {
          body.append(document.createTextNode(chunk));
          return;
        }
        body.append(make("p", "", chunk));
      });
    };
    const plateWords = (c, k) => {
      const no = numeral(k, numbering);
      const big = filled(c.year) ? String(c.year).trim() : no || Array.from(String(c.title ?? "").trim())[0] || "";
      const small = [label, no].filter(Boolean).join(" ").toUpperCase();
      return { big, small, uid: `${id}-a${k}` };
    };
    items.forEach(({ c, k }, i) => {
      const rev = false;
      const art = make("article", `spread ch${rev ? " rev" : ""}`);
      art.id = `story-chapter-${k + 1}`;
      const pp = make("div", `pg pp ${rev ? "r gr" : "l gl"}`);
      const no = numeral(k, numbering);
      if (label || no) {
        const tag = hidden(make("span", "tag"));
        if (label) {
          const lb = make("span", "lb", label);
          if (i === 0) ctx.mark(lb, "chapterLabel");
          else lb.dataset.fieldCopy = "chapterLabel";
          tag.append(lb);
        }
        if (no) tag.append(make("span", "nu", no));
        pp.append(tag);
      }
      const h3 = make("h3", "ht");
      h3.tabIndex = -1;
      if (filled(c.year)) {
        const yw = make("span", "yw");
        yw.append(ctx.text("span", "yr", `chapters.${k}.year`));
        h3.append(yw, document.createTextNode(" "));
      } else h3.classList.add("noyr");
      h3.append(ctx.text("span", "tt", `chapters.${k}.title`));
      pp.append(h3);
      const media = c.media;
      const real = k < SLOTS && hasImg(media);
      if (k < SLOTS || drawings) {
        const fig = make("figure", "fig");
        const frame = make("div", "frame");
        if (k < SLOTS) {
          const box = ctx.slot(`chapters.${k}.media`, { className: "ph" });
          const img = box.querySelector("img");
          if (real) {
            if (img && !filled(media?.alt)) img.alt = String(c.title ?? "").trim();
            frame.classList.add("photo");
          } else {
            if (drawings) box.insertAdjacentHTML("afterbegin", plateHtml(k, plateWords(c, k)));
            if (img) img.alt = "";
          }
          frame.append(box);
          if (real) frame.append(hidden(make("i", "wash")));
        } else frame.innerHTML = plateHtml(k, plateWords(c, k));
        fig.append(frame);
        if (!real && !drawings) fig.classList.add("none");
        const bareSlot = !real && !drawings;
        if (filled(c.caption) && !bareSlot) fig.append(ctx.text("figcaption", "cap", `chapters.${k}.caption`));
        pp.append(fig);
        if (filled(c.caption) && bareSlot) pp.append(ctx.text("p", "cap", `chapters.${k}.caption`));
        if (!real && !drawings) pp.classList.add("bare");
      } else {
        pp.classList.add("bare");
        if (filled(c.caption)) pp.append(ctx.text("p", "cap", `chapters.${k}.caption`));
      }
      const pnA = pageNo(pageOf(k));
      pp.append(pnA);
      const side = rev ? "l" : "r", place = rev ? "gl" : "gr";
      const leaf = make("div", `leaf ${place}`);
      const tp = make("div", `pg tp face ${side}`);
      tp.append(hidden(make("div", "orn")));
      tp.lastChild.append(make("i"), make("i"), make("i"));
      const body = ctx.mark(make("div", "body"), `chapters.${k}.body`);
      buildBody(body, String(c.body ?? ""));
      tp.append(body);
      const pnB = pageNo(pageOf(k) + 1);
      tp.append(pnB, shade());
      leaf.append(tp);
      if (d3) {
        const back = hidden(make("div", `pg back ${rev ? "r" : "l"}`));
        const gh = make("div", "gh");
        for (const bar of ghostBars(k)) {
          const b = make("i", bar.pb ? "pb" : "");
          b.style.inlineSize = `${bar.w.toFixed(1)}%`;
          gh.append(b);
        }
        back.append(gh, make("span", "bpn", String(pageOf(k) + 1)), shade());
        leaf.append(back);
      }
      if (lite) leaf.append(strip());
      art.append(pp, hidden(make("div", "sp")));
      if (d3 || door) art.append(hidden(make("div", `pg np ${side} ${place}`)));
      art.append(leaf);
      if (d3) art.append(hidden(make("span", `cast ${rev ? "onR" : "onL"}`)));
      let track = null;
      if (ribbonOn) {
        track = hidden(make("span", "rtrack"));
        const rb = make("span", "rbody");
        rb.append(make("i", "rcl"), make("i", "rtl"));
        track.append(rb);
        art.append(track, hidden(make("span", "rcap")));
      }
      chs.append(art);
      arts.push({ k, el: art, pp, leaf, tp, track, h3, pns: [pnA, pnB], rev });
      if (i + 1 === quoteAt && filled(config.quote)) {
        plate = make("blockquote", "plate");
        pface = make("div", "pface");
        plateFrame = hidden(make("span", "pf"));
        pface.append(plateFrame, hidden(make("span", "qm", "“")));
        pface.append(ctx.text("p", "qt", "quote"));
        if (filled(config.quoteBy)) {
          const cite = make("cite", "qb");
          cite.append(hidden(make("span", "", "— ")), ctx.text("span", "", "quoteBy"));
          pface.append(cite);
        }
        plate.append(hidden(make("span", "pink")), pface);
        chs.append(plate);
      }
    });
    book.append(chs);
    let closeEl = null, closeParts = null;
    const btnDefs = [["cta", "b1"], ["cta2", "b2"]].filter(([key]) => filled(config[key]?.text));
    if (filled(config.closing) || filled(config.sign?.name) || filled(config.sign?.role) || btnDefs.length) {
      closeEl = make("div", "close");
      closeEl.dataset.actBlock = "close";
      const cp = make("div", "cp");
      const cl = filled(config.closing) ? ctx.text("p", "cl", "closing") : null;
      const sn = filled(config.sign?.name) ? ctx.text("p", "sn", "sign.name") : null;
      if (cl) cp.append(cl);
      if (sn) cp.append(sn);
      if (sn) cp.insertAdjacentHTML("beforeend", `<svg class="fl" viewBox="0 0 200 22" aria-hidden="true" focusable="false"><path pathLength="1" d="${FLOURISH_D}"/></svg>`);
      if (filled(config.sign?.role)) cp.append(ctx.text("p", "sr", "sign.role"));
      const btns = [];
      if (btnDefs.length) {
        const row = make("div", "btns");
        for (const [key, cls] of btnDefs) {
          const href = ctx.href(`${key}.link`);
          const el = make(href ? "a" : "span", `btn ${cls}`);
          if (href) el.href = href;
          el.append(ctx.text("span", "", `${key}.text`));
          const bw = make("span", "bw");
          bw.append(el);
          row.append(bw);
          btns.push(el);
        }
        cp.append(row);
      }
      closeEl.append(cp);
      book.append(closeEl);
      closeParts = { cl, sn, btns };
    } else if (arts.length) {
      arts[arts.length - 1].pns[1].dataset.actBlock = "close";
    }
    function animate(el, frames, duration, delay = 0, easing = EASE) {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing });
      scope.animation(anim);
      return anim;
    }
    const memo = /* @__PURE__ */ new WeakMap();
    let exact = false;
    const setVar = (el, name, value, unit = "", eps = 1e-3) => {
      let m = memo.get(el);
      if (!m) {
        m = {};
        memo.set(el, m);
      }
      if (m[name] !== void 0 && (exact ? m[name] === value : Math.abs(m[name] - value) < eps)) return;
      m[name] = value;
      el.style.setProperty(name, unit ? `${value.toFixed(2)}${unit}` : value.toFixed(4));
    };
    const setClass = (el, cls, on) => {
      if (el.classList.contains(cls) !== on) el.classList.toggle(cls, on);
    };
    let vh = window.innerHeight || 1, maxY = 0, chapTop = 0, docH = 0, armed = false;
    let fontsOk = !document.fonts || document.fonts.status === "loaded";
    const blocks = [];
    const along = (top, A, R, y) => {
      const y0 = top - A * vh;
      if (y0 >= maxY - 0.5) return 1;
      const y1 = Math.min(y0 + R * vh, maxY);
      return clamp((y - y0) / Math.max(1, y1 - y0), 0, 1);
    };
    const flip = (b, e) => {
      setVar(b.el, "--e", e);
      setVar(b.el, "--sh", Math.sin(Math.PI * e));
      setClass(b.el, "bk", d3 && e < 0.5);
      setClass(b.el, "mv", e > 0 && e < 1);
    };
    const coverBlock = {
      el: cover,
      kind: "cover",
      apply(y) {
        const c = y === null ? 1 : along(this.top, 1, 0.5, y);
        setClass(cover, "live", c < 1);
        if (c >= 1) return;
        flip(this, easeInOut(c));
        tocRows.forEach((row, i) => setVar(row.ld, "--x", easeOut(u(c, 0.6 + 0.05 * i, Math.min(1, 0.85 + 0.05 * i)))));
      }
    };
    blocks.push(coverBlock);
    for (const a of arts) {
      const b = {
        el: a.el,
        kind: "ch",
        a,
        apply(y) {
          let p = 1, pa = 1;
          if (y !== null) {
            p = along(this.leafTop, 1, stack ? 0.5 : 0.55, y);
            pa = stack ? along(this.artTop, 1, 0.55, y) : p;
          }
          setClass(a.el, "live", p < 1 || pa < 1);
          if (p >= 1 && pa >= 1) return;
          flip(this, easeInOut(p));
          setVar(a.el, "--r", easeOut(u(pa, 0.3, 1)));
        }
      };
      a.block = b;
      blocks.push(b);
    }
    if (plate) {
      let lastG = 1;
      blocks.push({
        el: plate,
        kind: "plate",
        apply(y) {
          const g = y === null ? 1 : along(this.top, 0.92, 0.35, y);
          if (y !== null && lastG < 1 && g >= 1 && y > lastY) bump();
          lastG = g;
          setClass(plate, "live", g < 1);
          if (g < 1) setVar(plate, "--gi", easeIn(g));
        }
      });
    }
    if (closeEl) {
      blocks.push({
        el: closeEl,
        kind: "close",
        apply(y) {
          const w = y === null || !fontsOk ? 1 : along(this.top, 0.9, 0.45, y);
          setClass(closeEl, "live", w < 1);
          if (w >= 1) return;
          setVar(closeEl, "--a1", easeInOut(u(w, 0, 0.45)));
          setVar(closeEl, "--a2", easeInOut(u(w, 0.4, 0.8)));
          setVar(closeEl, "--fo", 1 - u(w, 0.75, 1));
          closeParts.btns.forEach((btn, i) => setVar(btn, "--b", easeOut(u(w, 0.8 + 0.05 * i, 1))));
        }
      });
    }
    function bump() {
      if (!pface) return;
      const w = pface.offsetWidth || 1, h = pface.offsetHeight || 1;
      const sx = (w - 20) / Math.max(1, w - 24), sy = (h - 20) / Math.max(1, h - 24);
      animate(plateFrame, [{ scale: "1 1" }, { scale: `${sx.toFixed(4)} ${sy.toFixed(4)}`, offset: 0.45 }, { scale: "1 1" }], BUMP_MS, 0, "ease-out");
      animate(pface, [{ scale: "1" }, { scale: "0.996", offset: 0.45 }, { scale: "1" }], BUMP_MS, 0, "ease-out");
    }
    const inView = (b, y) => b.top - y < vh && b.top + b.h - y > 0;
    function arm(before) {
      if (armed || still) return;
      armed = true;
      for (const b of blocks) b.mode = inView(b, before) ? "lock" : "live";
    }
    function lockAt(y) {
      if (still) return;
      for (const b of blocks) {
        if (inView(b, y)) b.mode = "lock";
        else if (armed) b.mode = "live";
      }
    }
    let tilt = 0, lastY = window.scrollY, lastT = 0, stillMark = -1;
    function ribbons(y, time) {
      if (!ribbonOn) return false;
      if (still) return false;
      const R = y + READ * vh;
      const dt = lastT ? Math.max(1, Math.min(100, time - lastT)) : 16;
      const v = (y - lastY) / dt;
      if (!lite) {
        const target = clamp(-v * 2.2, -3, 3);
        tilt += (target - tilt) * Math.min(1, dt / 70);
        if (Math.abs(tilt) < 0.02) tilt = 0;
      }
      for (const a of arts) {
        const b = a.block, T = b.top, B = b.top + b.h;
        let L = 0;
        if (R >= T && R <= B) L = clamp(R - T, 0, b.h - 24);
        else if (R > B) L = Math.max(0, b.h - 24 - 4 * (R - B));
        L = Math.round(L);
        setVar(a.track, "--L", L, "px", 0.25);
        setClass(a.el, "mk", L > 0.5);
        const wob = L > 0.5 && tilt !== 0;
        setClass(a.track, "wob", wob);
        if (wob) setVar(a.track, "--tl", tilt, "deg", 0.02);
      }
      return Math.abs(tilt) > 0;
    }
    function markStill(i) {
      if (!ribbonOn) return;
      stillMark = i;
      arts.forEach((a, j) => {
        a.track.style.setProperty("--L", j === i ? "120px" : "0px");
        a.el.classList.toggle("mk", j === i);
      });
    }
    let raf = null;
    function tick(time = performance.now()) {
      raf = null;
      const y = window.scrollY;
      if (!still) {
        for (const b of blocks) {
          if (b.mode === "lock" && !inView(b, y)) b.mode = "live";
          const far = b.top - y > 2 * vh || b.top + b.h - y < -vh;
          b.apply(b.mode === "live" && !far ? y : null);
        }
      }
      const moving = ribbons(y, time);
      lastY = y;
      lastT = time;
      if (moving) schedule();
    }
    function schedule() {
      if (!raf && scope.alive) raf = scope.frame(tick);
    }
    function measure() {
      vh = window.innerHeight || 1;
      const y = window.scrollY;
      chapTop = chapter.getBoundingClientRect().top + y;
      docH = document.documentElement.scrollHeight;
      maxY = Math.max(0, docH - vh);
      for (const b of blocks) {
        const r = b.el.getBoundingClientRect();
        b.top = r.top + y;
        b.h = r.height;
        if (b.kind === "ch") {
          b.leafTop = stack ? b.top + b.a.leaf.offsetTop : b.top;
          b.artTop = stack ? b.top + b.a.pp.offsetTop : b.top;
          b.leafH = b.a.leaf.offsetTop;
        } else if (b.kind === "cover") b.leafTop = b.top;
      }
      for (const b of blocks) {
        if (b.kind === "ch") setVar(b.el, "--po", stack ? b.leafH + 200 : Math.min(b.h / 2, 450), "px", 0.5);
        else if (b.kind === "cover") setVar(b.el, "--po", stack ? 200 : Math.min(b.h / 2, 450), "px", 0.5);
      }
      fitYears();
      schedule();
    }
    const BASE_FS = 140, MAX_W = 300;
    function fitYears() {
      const texts = [...book.querySelectorAll(".art .yt")];
      if (!texts.length || typeof texts[0].getComputedTextLength !== "function") return;
      for (const t of texts) {
        t.removeAttribute("textLength");
        t.removeAttribute("lengthAdjust");
        t.style.fontSize = "";
      }
      const lens = texts.map((t) => t.getComputedTextLength());
      texts.forEach((t, i) => {
        const len = lens[i];
        if (!(len > MAX_W)) return;
        if (len * 0.6 > MAX_W) t.style.fontSize = `${(BASE_FS * MAX_W / (len * 0.6)).toFixed(1)}px`;
        t.setAttribute("textLength", String(MAX_W));
        t.setAttribute("lengthAdjust", "spacingAndGlyphs");
      });
    }
    let jumping = false, jumpToken = 0;
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
    const clampY = (y) => Math.min(maxScroll(), Math.max(0, y));
    const hop = (a) => {
      if (!still && !lite) for (const p of a.pns) animate(p, [{ transform: "none" }, { transform: "translateY(-4px)" }, { transform: "none" }, { transform: "translateY(-4px)" }, { transform: "none" }], HOP_MS, 0, "ease-out");
    };
    function goTo(i) {
      const a = arts[i];
      if (!a) return;
      const y = clampY(docTop(a.el) - TOP_GAP);
      if (still) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        markStill(i);
        a.h3.focus({ preventScroll: true });
        return;
      }
      arm(window.scrollY);
      const token = ++jumpToken;
      jumping = true;
      const t0 = performance.now();
      let last = NaN, calm = 0;
      const done = () => {
        if (token !== jumpToken || !jumping) return;
        jumping = false;
        prevY = eventY = window.scrollY;
        lastEventAt = performance.now();
        lockAt(window.scrollY);
        schedule();
        hop(a);
        a.h3.focus({ preventScroll: true });
      };
      const offEnd = scope.listen(window, "scrollend", () => {
        offEnd();
        done();
      });
      const check = () => {
        if (token !== jumpToken || !jumping) {
          offEnd();
          return;
        }
        const now = window.scrollY;
        calm = Math.abs(now - last) < 0.5 ? calm + 1 : 0;
        last = now;
        if (calm >= 2 || performance.now() - t0 > JUMP_MAX) {
          offEnd();
          done();
          return;
        }
        scope.later(check, 100);
      };
      window.scrollTo({ top: y, behavior: "smooth" });
      scope.later(check, 100);
    }
    for (const row of tocRows) {
      scope.listen(row.a, "click", (event) => {
        if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        goTo(row.k);
      });
    }
    if (cvBack) scope.listen(cvBack, "click", () => {
      window.scrollTo({ top: clampY(coverBlock.top - 0.45 * vh), behavior: "smooth" });
    });
    const lockOnFocus = (el, b) => {
      if (el && b) scope.listen(el, "focusin", () => {
        if (!still) {
          b.mode = "lock";
          schedule();
        }
      });
    };
    lockOnFocus(cvr, coverBlock);
    lockOnFocus(closeEl, blocks.find((b) => b.kind === "close"));
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), settled = true;
    const onScroll = (y) => {
      const d = y - prevY, before = prevY;
      prevY = eventY = y;
      lastEventAt = performance.now();
      settled = false;
      if (!still) {
        if (jumping) arm(before);
        else if (Math.abs(d) > JUMP * vh) lockAt(y);
        else if (d !== 0) arm(before);
      }
      schedule();
    };
    scope.listen(window, "scroll", () => onScroll(window.scrollY), { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) onScroll(y);
      else if (!settled && now - lastEventAt > 120 && !raf) {
        settled = true;
        exact = true;
        tick();
        exact = false;
      }
      const top = chapter.getBoundingClientRect().top + y;
      if (Math.abs(top - chapTop) > 0.5 || document.documentElement.scrollHeight !== docH || window.innerHeight !== vh) measure();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    scope.listen(window, "beforeprint", () => {
      for (const b of blocks) b.mode = "lock";
      tick();
    });
    const modeNow = () => {
      const w = host.getBoundingClientRect().width || window.innerWidth;
      const m = layoutOf(w);
      return `${m.narrow}|${m.stack}|${m.mid}`;
    };
    const mode0 = `${narrow}|${stack}|${mid}`;
    let lastW = -1;
    scope.listen(window, "resize", () => {
      if (modeNow() !== mode0) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      measure();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          if (modeNow() !== mode0) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
        }
        measure();
      });
      watch.observe(chapter);
      scope.observe(watch);
    }
    scope.listen(chapter, "load", () => measure(), true);
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (!scope.alive) return;
      fontsOk = true;
      measure();
    });
    for (const b of blocks) b.mode = "idle";
    lastW = chapter.clientWidth;
    measure();
    tick();
    const centre = (el) => docTop(el) + el.offsetHeight / 2 - window.innerHeight / 2;
    function resetState() {
      jumping = false;
      jumpToken += 1;
    }
    function posFor(key) {
      const h = window.innerHeight;
      let y;
      if (key === "cover") y = docTop(cover) - 0.06 * h;
      else if (key === "chapters") y = arts[0] ? docTop(arts[0].el) - TOP_GAP : docTop(chs) - TOP_GAP;
      else if (key === "reading") y = arts.length ? docTop((arts[1] || arts[0]).el) - 0.2 * h : docTop(chs) - TOP_GAP;
      else if (key === "quote") y = plate ? centre(plate) : arts[0] ? docTop(arts[0].el) - TOP_GAP : docTop(chs);
      else if (closeEl) y = docTop(closeEl) - Math.max(0.1 * h, (h - closeEl.offsetHeight) / 2);
      else {
        const last = arts[arts.length - 1]?.el || chs;
        y = docTop(last) + last.offsetHeight - 0.75 * h;
      }
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key] || key === "close") y = Math.min(y, chapterEnd());
      return clampY(y);
    }
    const landAt = (y) => {
      measure();
      lockAt(y);
      prevY = eventY = y;
      lastEventAt = performance.now();
      schedule();
    };
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      resetState();
      const y = posFor(key);
      landAt(y);
      return y;
    }
    const scrollToY = (y) => {
      if (y !== null) {
        landAt(y);
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        lastEventAt = performance.now();
      }
    };
    const into = (el) => scrollToY(clampY(centre(el)));
    const reveal = (path) => {
      const key = String(path || "");
      resetState();
      let m;
      if (m = /^chapters\.(\d+)/.exec(key)) {
        const i = arts.findIndex((a) => a.k === Number(m[1]));
        if (i >= 0) {
          scrollToY(clampY(docTop(arts[i].el) - TOP_GAP));
          if (still) markStill(i);
          return;
        }
      }
      if (key === "chapterLabel" && arts[0]) {
        scrollToY(clampY(docTop(arts[0].el) - TOP_GAP));
        if (still) markStill(0);
        return;
      }
      if (/^quote/.test(key) && plate) {
        into(plate);
        return;
      }
      if (/^(closing|sign\.|cta)/.test(key) && closeEl) {
        scrollToY(posFor("close"));
        return;
      }
      scrollToY(posFor("cover"));
    };
    return { reveal, refresh() {
      measure();
    }, locate };
  }

  // components/open-booklet-story-spreads/src/index.js
  var defaults = {
    "eyebrow": "Our story",
    "heading": "Printed slowly, by hand, since 2009",
    "intro": "How a second-hand press in a garden shed became a small shop, a print room and a Saturday class.",
    "contentsTitle": "Contents",
    "chapterLabel": "Chapter",
    "a11y": {
      "page": "page {n}"
    },
    "chapters": [
      {
        "year": "2009",
        "title": "A press in a garden shed",
        "body": "I bought my first press from a retired printer who wanted it to go somewhere it would be used. It weighed more than my car and took four friends and a borrowed van to move.\n\nFor two years it lived in the shed at the end of my garden. I printed birthday cards for friends, then for friends of friends, and learned most things by getting them wrong first.",
        "caption": "Where it began: 2009, set in three colours.",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "year": "2013",
        "title": "The shop on Wick Row",
        "body": "When the bakery next to my favourite café closed, I rented the front room and moved the press in behind the counter. People came in for a loaf out of habit and stayed to watch the handle go round.\n\nWe sold cards and notebooks at the front and took orders for invitations at the back. The bell above the door is still the bakery's.",
        "caption": "",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "year": "2017",
        "title": "Learning to say no",
        "body": "For a while we said yes to everything: rush jobs, foil, plastic sleeves. We were tired, and the work didn't feel like ours.\n\nSo we stopped. We print on cotton and recycled card, with inks we can wash off our hands, and we tell people when a job will take three weeks rather than three days. Most of them wait.",
        "caption": "The year we slowed down, set in three colours.",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "year": "Today",
        "title": "What we make now",
        "body": "Today Tansywell is four of us, two presses and a long table. We print wedding stationery, shop cards and small runs for local makers, and on Saturday mornings we open the print room to anyone who wants to try.\n\nEverything still goes through the press one sheet at a time. You can feel it with your thumb.",
        "caption": "",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      }
    ],
    "quote": "A card you can feel with your thumb gets kept. We wanted to make things people keep.",
    "quoteBy": "Ines Varga, founder",
    "closing": "Come in and turn the handle yourself.",
    "sign": {
      "name": "Ines Varga",
      "role": "Founder, Tansywell Press"
    },
    "cta": {
      "text": "Book a print morning",
      "link": "/classes"
    },
    "cta2": {
      "text": "Visit the shop",
      "link": "/visit"
    },
    "style": {
      "desk": "#d6dccd",
      "page": "#fbf7ee",
      "ink": "#27231d",
      "muted": "#625b4f",
      "line": "#ddd4c1",
      "fold": "#ece4d1",
      "spine": "#b9ae97",
      "accent": "#9e4227",
      "accentInk": "#fffaf0",
      "ribbon": "#86303c",
      "plate": "#27433c",
      "plateInk": "#f3ead4",
      "draw1": "#dda157",
      "draw2": "#6f8e78",
      "draw3": "#c76c4a",
      "base": "#f8f5ef",
      "text": "#1f1d1a",
      "subtle": "#5e5951",
      "rule": "#ddd6ca",
      "highlight": "#9e4227"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 6,
      "numbering": "roman",
      "drawings": true,
      "ribbon": true
    },
    "font": {
      "display": "",
      "serif": "",
      "body": "",
      "mono": "",
      "hand": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-open-booklet-story-spreads",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 24 }, { "path": "heading", "maxLength": 80, "required": true }, { "path": "intro", "maxLength": 280 }, { "path": "contentsTitle", "maxLength": 24 }, { "path": "chapterLabel", "maxLength": 16 }, { "path": "chapters.0.title", "maxLength": 60, "required": true }, { "path": "chapters.0.year", "maxLength": 12 }, { "path": "chapters.0.body", "maxLength": 1400, "required": true }, { "path": "chapters.0.caption", "maxLength": 90 }, { "path": "chapters.1.title", "maxLength": 60, "required": true }, { "path": "chapters.1.year", "maxLength": 12 }, { "path": "chapters.1.body", "maxLength": 1400, "required": true }, { "path": "chapters.1.caption", "maxLength": 90 }, { "path": "chapters.2.title", "maxLength": 60, "required": true }, { "path": "chapters.2.year", "maxLength": 12 }, { "path": "chapters.2.body", "maxLength": 1400, "required": true }, { "path": "chapters.2.caption", "maxLength": 90 }, { "path": "chapters.3.title", "maxLength": 60, "required": true }, { "path": "chapters.3.year", "maxLength": 12 }, { "path": "chapters.3.body", "maxLength": 1400, "required": true }, { "path": "chapters.3.caption", "maxLength": 90 }, { "path": "quote", "maxLength": 220 }, { "path": "quoteBy", "maxLength": 48 }, { "path": "closing", "maxLength": 90 }, { "path": "sign.name", "maxLength": 40 }, { "path": "sign.role", "maxLength": 60 }, { "path": "cta.text", "maxLength": 28 }, { "path": "cta2.text", "maxLength": 28 }, { "path": "a11y.page", "maxLength": 24 }],
    links: [{ "path": "cta.link", "maxLength": 300 }, { "path": "cta2.link", "maxLength": 300 }],
    slots: [{ "path": "chapters.0.media", "width": 1200, "height": 900, "fit": "cover" }, { "path": "chapters.1.media", "width": 1200, "height": 900, "fit": "cover" }, { "path": "chapters.2.media", "width": 1200, "height": 900, "fit": "cover" }, { "path": "chapters.3.media", "width": 1200, "height": 900, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 16 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
