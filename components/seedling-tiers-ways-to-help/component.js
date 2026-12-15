/*! seedling-tiers-ways-to-help · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SeedlingTiersWaysToHelp = (() => {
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

  // components/seedling-tiers-ways-to-help/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/seedling-tiers-ways-to-help/src/runtime/scope.js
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

  // components/seedling-tiers-ways-to-help/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/seedling-tiers-ways-to-help/src/runtime/media.js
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

  // components/seedling-tiers-ways-to-help/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/seedling-tiers-ways-to-help/src/runtime/form.js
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

  // components/seedling-tiers-ways-to-help/src/runtime/element.js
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

  // components/seedling-tiers-ways-to-help/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/seedling-tiers-ways-to-help/src/art.js
  var ICONS = ["seed", "hands", "link", "basket", "megaphone", "home"];
  var st = (d, extra = "") => `<path class="st${extra}" pathLength="1" d="${d}"/>`;
  var HAND = "M14 58L13 38C13 34 12 30 10 26C9 24 11 22 13 24L16 29L15 14C15 11 19 11 19 14L20 26L21 11C21 8 25 8 25 11L25 26L27 14C27 11 31 11 31 14L29 38L28 58";
  var ICON_SVG = {
    seed: st("M8 34C9 47 19 54 32 54C42 54 50 50 54 44L60 36C61 34 59 32 57 33L50 39") + st("M8 34L6 26") + '<ellipse class="st lfi" pathLength="1" cx="31" cy="44" rx="7" ry="5"/>' + st("M31 39V27") + st("M31 31C25 31 21 27 21 22C26 22 31 25 31 31Z", " lfi") + st("M31 28C31 22 35 18 41 18C41 24 37 28 31 28Z", " lfi") + '<g transform="translate(31 27)"><path class="hx-leaf lfi" d="M0 0C-2 -5 -1 -10 2 -13C4 -9 3 -4 0 0Z"/></g>',
    hands: `<g class="hx-up">${st(HAND)}<g transform="translate(64 0) scale(-1 1)">${st(HAND)}</g></g>`,
    link: `<g class="hx-turn"><circle class="st" pathLength="1" cx="24" cy="32" r="13"/><circle class="st" pathLength="1" cx="40" cy="32" r="13"/></g>`,
    basket: `<g class="hx-wob">${st("M18 30C20 14 44 14 46 30")}<circle class="st lfi" pathLength="1" cx="25" cy="27" r="5"/><circle class="st lfi" pathLength="1" cx="37" cy="26" r="5"/>${st("M10 30H54L49 54H15Z")}${st("M23 37V48M32 37V48M41 37V48")}</g>`,
    megaphone: st("M10 27V39H20L40 50V16L20 27Z") + st("M20 39L24 52H30L27 42") + ["M46 26C48 30 48 36 46 40", "M51 21C55 28 55 38 51 45", "M56 16C62 26 62 40 56 50"].map((d, i) => `<path class="hx-wave" pathLength="1" style="--w:${i}" d="${d}"/>`).join(""),
    home: st("M12 54V31L32 13L52 31V54Z") + st("M27 54V41H37V54") + st("M43 24V12H49V29") + '<path class="hx-smoke" pathLength="1" d="M46 9C42 7 47 4 44 0C42 -3 45 -6 43 -8"/>'
  };
  var iconSvg = (name) => `<svg class="icon ic-${name}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ICON_SVG[name] || ICON_SVG.seed}</svg>`;
  var LEAF_DOT = '<svg viewBox="0 0 8 8" aria-hidden="true" focusable="false"><path d="M1 7C1 3 3 1 7 1C7 5 5 7 1 7Z"/></svg>';
  var ARROW = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function rand(seed) {
    let a = seed * 2654435761 >>> 0 || 1;
    return () => {
      a ^= a << 13;
      a >>>= 0;
      a ^= a >> 17;
      a ^= a << 5;
      a >>>= 0;
      return a % 1e5 / 1e5;
    };
  }
  var f1 = (n) => (Math.round(n * 10) / 10).toString();
  var stageOf = (i, n) => n <= 1 ? 6 : 1 + Math.round(i * 5 / (n - 1));
  var RATIO = [0, 0.12, 0.26, 0.4, 0.58, 0.8, 1];
  var G_KEYS = [0, 0.06, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1];
  var H_KEYS = [0, 0, 0.12, 0.26, 0.4, 0.58, 0.8, 1];
  var W_KEYS = [2, 2, 2, 2.5, 3.5, 6, 10, 15];
  var lerpKeys = (keys, vals, g) => {
    if (g <= keys[0]) return vals[0];
    for (let i = 1; i < keys.length; i++) if (g <= keys[i]) return vals[i - 1] + (vals[i] - vals[i - 1]) * (g - keys[i - 1]) / (keys[i] - keys[i - 1]);
    return vals[vals.length - 1];
  };
  var heightAt = (g) => lerpKeys(G_KEYS, H_KEYS, g);
  var widthAt = (g) => lerpKeys(G_KEYS, W_KEYS, g);
  var leafD = (l, w = 0.32) => `M0 0C${f1(l * 0.28)} ${f1(-l * w)} ${f1(l * 0.72)} ${f1(-l * w)} ${f1(l)} 0C${f1(l * 0.72)} ${f1(l * w)} ${f1(l * 0.28)} ${f1(l * w)} 0 0Z`;
  var roundD = (l) => `M0 0C${f1(l * 0.05)} ${f1(-l * 0.55)} ${f1(l * 0.95)} ${f1(-l * 0.6)} ${f1(l)} 0C${f1(l * 0.95)} ${f1(l * 0.6)} ${f1(l * 0.05)} ${f1(l * 0.55)} 0 0Z`;
  function plantParts({ U, CW, colW, rz, s, seed = 1, seedDepth = 22 }) {
    const R = rand(seed + 7), jit = () => R() - 0.5;
    const parts = [], A = [], B = [];
    const add = (part) => {
      parts.push(part);
      return parts.length - 1;
    };
    const top = RATIO[s] * U, last = s / 6;
    const sway = jit() * 0.04 * U;
    const xAt = (yf) => 3 * yf * (1 - yf) * sway * (1 - 2 * yf);
    const P = (yf) => [xAt(yf), -yf * U];
    const ang = (deg) => deg + jit() * 12;
    const leaf = (x, y, a, l, w, win, back = null, round = false) => {
      const i = add({ k: "scale", a: win[0], b: win[1], ...back ? { r0: back[0], r1: back[1] } : {} });
      A.push(`<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><path class="lf" data-i="${i}" transform="scale(0)" d="${round ? roundD(l) : leafD(l, w)}"/></g>`);
    };
    const ell = (ox, oy, cx, cy, rx, ry, win, back = null) => {
      const t = add({ k: "twin" });
      const i = add({ k: "scale", a: win[0], b: win[1], twin: t, ...back ? { r0: back[0], r1: back[1] } : {} });
      const at = `transform="translate(${f1(ox)} ${f1(oy)})"`, e = `cx="${f1(cx - ox)}" cy="${f1(cy - oy)}" rx="${f1(rx)}" ry="${f1(ry)}"`;
      return { line: `<g ${at}><ellipse class="cro" data-i="${t}" transform="scale(0)" ${e}/></g>`, fill: `<g ${at}><ellipse class="cr" data-i="${i}" transform="scale(0)" ${e}/></g>` };
    };
    const sheen = (ox, oy, cx, cy, rx, ry, win) => {
      const i = add({ k: "scale", a: win[0] + 0.01, b: win[1] });
      return `<g transform="translate(${f1(ox)} ${f1(oy)})"><ellipse class="crh" data-i="${i}" transform="scale(0)" cx="${f1(cx - ox)}" cy="${f1(cy - oy)}" rx="${f1(rx)}" ry="${f1(ry)}"/></g>`;
    };
    const crowns = [];
    const kr = () => 1 + jit() * 0.16;
    const wood = [];
    const stemI = add({ k: "stem", crown: s >= 5 });
    wood.push(`<path class="stem" data-i="${stemI}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" d="M0 0C${f1(sway)} ${f1(-U / 3)} ${f1(-sway)} ${f1(-2 * U / 3)} 0 ${f1(-U)}"/>`);
    const branches = [];
    if (s >= 4) {
      [[0.22, -1, 0.2, [0.52, 0.58]], [0.3, 1, 0.18, [0.54, 0.6]], [0.38, -1, 0.16, [0.56, 0.62]]].forEach(([yf, side, len, win]) => {
        const [x0, y0] = P(yf), th = (50 + jit() * 10) * (Math.PI / 180), L = len * U;
        const tx = x0 + side * L * Math.sin(th), ty = y0 - L * Math.cos(th);
        const mx = x0 + side * L * 0.35 * Math.sin(th), my = y0 - L * 0.6 * Math.cos(th);
        const i = add({ k: "draw", a: win[0], b: win[1] });
        wood.push(`<path class="br" data-i="${i}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" d="M${f1(x0)} ${f1(y0)}Q${f1(mx)} ${f1(my)} ${f1(tx)} ${f1(ty)}"/>`);
        branches.push({ x: tx, y: ty, dir: side < 0 ? -90 - th * 180 / Math.PI : -90 + th * 180 / Math.PI });
      });
    }
    const lowB = 0.44 * U, Hc = 0.36 * U, Wc = 0.8 * CW;
    const upB = 0.7 * U, Hu = 0.3 * U, Wu = 0.6 * CW;
    const [stx, sty] = P(0.8);
    if (s >= 6) {
      const kE = kr(), kF = kr(), kG = kr();
      const up = [
        ell(stx, sty, -0.24 * Wu, -(upB + 0.42 * Hu), 0.28 * Wu * kE, 0.42 * Hu * kE, [0.88, 0.93]),
        ell(stx, sty, 0.24 * Wu, -(upB + 0.4 * Hu), 0.28 * Wu * kF, 0.4 * Hu * kF, [0.9, 0.95]),
        ell(stx, sty, 0, -(upB + 0.64 * Hu), 0.36 * Wu * kG, Math.min(0.36 * Hu * kG, 0.36 * Hu), [0.91, 0.96])
      ];
      crowns.push(up.map((x) => x.line).join("") + up.map((x) => x.fill).join("") + sheen(stx, sty, -0.1 * Wu, -(upB + 0.74 * Hu), 0.16 * Wu, 0.14 * Hu, [0.91, 0.96]));
    }
    A.unshift(`<g class="wood">${wood.join("")}</g>`);
    const [cx0, cy0] = P(0.115);
    const cotL = Math.max(10, 0.065 * U);
    for (const side of [-1, 1]) {
      const i = add({ k: "cot", a: 0.1, b: 0.16, r0: 0.5, r1: 0.56, side, base: -90 + side * 50 });
      A.push(`<g transform="translate(${f1(cx0)} ${f1(cy0)})"><path class="lf" data-i="${i}" transform="scale(0)" d="${roundD(cotL)}"/></g>`);
    }
    if (s >= 2) {
      const [x, y] = P(0.235);
      leaf(x, y, ang(-150), 0.1 * U, 0.3, [0.28, 1 / 3], s >= 5 ? [0.7, 0.76] : null);
      leaf(x, y, ang(-30), 0.1 * U, 0.3, [0.29, 1 / 3], s >= 5 ? [0.7, 0.76] : null);
    }
    if (s >= 3) {
      const [x, y] = P(0.33);
      leaf(x, y, ang(-155), 0.095 * U, 0.3, [0.43, 0.48], s >= 5 ? [0.71, 0.77] : null);
      leaf(x, y, ang(-25), 0.095 * U, 0.3, [0.44, 0.49], s >= 5 ? [0.71, 0.77] : null);
    }
    let budI = -1;
    if (s >= 3) {
      const [x, y] = P(0.39), bl = Math.max(9, 0.045 * U);
      budI = add({ k: "scale", a: 0.47, b: 0.5, ...s >= 4 ? { r0: 0.54, r1: 0.6 } : {} });
      A.push(`<g transform="translate(${f1(x)} ${f1(y)})"><path class="bud" data-i="${budI}" transform="scale(0)" d="M0 0C${f1(-bl * 0.42)} ${f1(-bl * 0.3)} ${f1(-bl * 0.4)} ${f1(-bl * 0.8)} 0 ${f1(-bl)}C${f1(bl * 0.4)} ${f1(-bl * 0.8)} ${f1(bl * 0.42)} ${f1(-bl * 0.3)} 0 0Z"/></g>`);
    }
    if (s >= 4) {
      branches.forEach((br, j) => [-36, 0, 36].forEach((d, m) => leaf(br.x, br.y, ang(br.dir + d), 0.078 * U, 0.34, [0.58 + j * 0.02 + m * 0.01, 0.63 + j * 0.02 + m * 0.01], s >= 5 ? [0.78, 0.82] : null)));
      const [x, y] = P(0.575);
      leaf(x, y, ang(-125), 0.07 * U, 0.34, [0.62, 2 / 3 - 4e-3], s >= 5 ? [0.78, 0.82] : null);
      leaf(x, y, ang(-55), 0.07 * U, 0.34, [0.625, 2 / 3 - 2e-3], s >= 5 ? [0.78, 0.82] : null);
    }
    let wideI = -1, crownB = null;
    if (s >= 5) {
      const origin = [branches[0], branches[1], branches[2], { x: P(0.58)[0], y: P(0.58)[1] }];
      const spec = [[-0.24, 0.4, 0.26, 0.4], [0.24, 0.36, 0.27, 0.38], [-0.04, 0.62, 0.31, 0.38], [0.14, 0.6, 0.24, 0.34]];
      const wins = [[0.7, 0.76], [0.715, 0.775], [0.73, 0.79], [0.74, 0.8]];
      const list = spec.map(([nx, ny, kx, ky], j) => {
        const k = j === 2 ? Math.min(1, kr()) : kr();
        const cx = nx * Wc, cy = -(lowB + ny * Hc), rx = kx * Wc * k, ry = ky * Hc * k;
        if (j === 1) crownB = { cx, cy, rx, ry };
        return ell(origin[j].x, origin[j].y, cx, cy, rx, ry, wins[j]);
      });
      const sh = sheen(origin[2].x, origin[2].y, -0.16 * Wc, -(lowB + 0.78 * Hc), 0.14 * Wc, 0.1 * Hc, wins[2]);
      wideI = add({ k: "wide", a: 0.84, b: 0.94, to: s >= 6 ? 1.25 : 1 });
      crowns.push(`<g data-i="${wideI}">${list.map((x) => x.line).join("")}${list.map((x) => x.fill).join("")}${sh}</g>`);
    }
    const blooms = [];
    const flower = (x, y, size) => {
      const k = size / 20, petals = [];
      for (let m = 0; m < 5; m++) {
        const i = add({ k: "petal" });
        petals.push(i);
      }
      const c = add({ k: "petal" });
      blooms.push([...petals, c]);
      return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(3)})">${petals.map((i, m) => `<g transform="rotate(${m * 72})"><ellipse class="pt" data-i="${i}" transform="scale(0)" cx="0" cy="-5.6" rx="3.7" ry="5.4"/></g>`).join("")}<circle class="fc" data-i="${c}" transform="scale(0)" r="2.7"/></g>`;
    };
    const F = [];
    if (s === 1) {
      const [x, y] = P(0.12);
      F.push(flower(x, y - 3, 16));
    }
    if (s === 2) {
      const [x, y] = P(0.26);
      F.push(flower(x, y - 4, 20));
    }
    if (s === 3) {
      const [x, y] = P(0.39);
      F.push(flower(x, y - Math.max(9, 0.045 * U) * 0.6, 26));
    }
    if (s === 4) branches.forEach((br) => F.push(flower(br.x + (br.x < 0 ? -4 : 4), br.y - 4, 20)));
    if (s >= 5) {
      const pts = [[-0.3, 0.55], [0.3, 0.5], [-0.1, 0.85], [0.18, 0.78], [0.02, 0.3]];
      const w = s >= 6 ? 1.25 : 1;
      pts.slice(0, s >= 6 ? 4 : 5).forEach(([nx, ny]) => F.push(flower(nx * Wc * w, -(lowB + ny * Hc), 16)));
      if (s >= 6) [[-0.22, 0.5], [0.22, 0.45], [0, 0.82]].forEach(([nx, ny]) => F.push(flower(stx + nx * Wu, -(upB + ny * Hu), 16)));
    }
    A.push(crowns.join(""), F.join(""));
    let hang;
    if (s === 4) hang = { x: branches[1].x, y: branches[1].y, kind: "branch" };
    else if (s >= 5 && crownB) {
      const w = s >= 6 ? 1.25 : 1, dx = 0.35 * crownB.rx;
      hang = { x: (crownB.cx + dx) * w, y: crownB.cy + crownB.ry * Math.sqrt(1 - 0.35 * 0.35) - 12, kind: "crown" };
    } else hang = { x: 18, y: -(top + 0), kind: "stake" };
    const sd = seedDepth;
    const reach = Math.max(sd + 8, rz - 6);
    const root = (d, win, w = 1.5) => {
      const i = add({ k: "draw", a: win[0], b: win[1] });
      B.push(`<path class="rt" data-i="${i}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" style="stroke-width:${w}px" d="${d}"/>`);
    };
    const hypo = add({ k: "draw", a: 0.03, b: 0.07 });
    B.push(`<path class="rt" data-i="${hypo}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" style="stroke-width:2px" d="M0 ${f1(sd - 2)}V0"/>`);
    const j0 = jit() * 6;
    root(`M0 ${f1(sd + 4)}C${f1(j0)} ${f1(sd + (reach - sd) * 0.4)} ${f1(-j0)} ${f1(sd + (reach - sd) * 0.7)} ${f1(j0 * 0.5)} ${f1(reach)}`, [0, 0.07], 2.5);
    const lat = (depthF, spread, endD, win) => {
      const y0 = sd + 4 + (reach - sd - 4) * depthF;
      for (const side of [-1, 1]) {
        const x1 = side * spread, y1 = Math.min(reach, endD);
        root(`M0 ${f1(y0)}Q${f1(x1 * 0.5)} ${f1(y0 + 2)} ${f1(x1)} ${f1(y1)}`, win);
      }
    };
    lat(0.25, Math.min(0.2 * colW, 46), sd + (reach - sd) * 0.8, [0.06, 0.16]);
    if (s >= 3) lat(0.55, Math.min(0.3 * colW, 80), reach - 2, [0.4, 0.55]);
    if (s >= 6) lat(0.1, 0.4 * colW, sd + (reach - sd) * 0.6, [0.86, 1]);
    const seedI = add({ k: "seed" });
    const halfL = add({ k: "half", side: -1 }), halfR = add({ k: "half", side: 1 });
    B.push(`<g transform="translate(0 ${f1(sd)})"><g data-i="${seedI}"><path class="sd" data-i="${halfL}" d="M0 -4.5A7 4.5 0 0 0 0 4.5Z"/><path class="sd" data-i="${halfR}" d="M0 -4.5A7 4.5 0 0 1 0 4.5Z"/></g></g>`);
    return { above: A.join(""), below: B.join(""), parts, hang, blooms, stemI, budI, wideI, top };
  }
  function hedgePath(w, h = 64, seed = 3) {
    const R = rand(seed), segs = [];
    let x = -20;
    while (x < w + 20) {
      const span = 260 + R() * 280, rise = h * (0.55 + R() * 0.45);
      segs.push(`Q${f1(x + span / 2)} ${f1(h - rise * 2 + h * 0.15)} ${f1(x + span)} ${f1(h - R() * h * 0.25)}`);
      x += span;
    }
    return `M-20 ${h}L-20 ${f1(h * 0.7)}${segs.join("")}L${f1(x)} ${h}Z`;
  }
  function grassPath(w, y, seed = 5) {
    const R = rand(seed), out = [];
    for (let x = 10 + R() * 40; x < w; x += 70 + R() * 40) {
      const n = 3 + (R() > 0.5 ? 1 : 0);
      for (let m = 0; m < n; m++) {
        const bx = x + (m - n / 2) * 4, h = 10 + R() * 8, lean = (m - (n - 1) / 2) * 3 + (R() - 0.5) * 3;
        out.push(`M${f1(bx - 1.6)} ${f1(y + 1)}Q${f1(bx + lean * 0.4)} ${f1(y - h * 0.6)} ${f1(bx + lean)} ${f1(y - h)}Q${f1(bx + lean * 0.3 + 0.6)} ${f1(y - h * 0.5)} ${f1(bx + 1.6)} ${f1(y + 1)}Z`);
      }
    }
    return out.join("");
  }
  function crumbPath(w, y, seed = 9) {
    const R = rand(seed), out = [];
    for (let x = 20 + R() * 60; x < w; x += 46 + R() * 90) {
      const r = 3 + R() * 5;
      out.push(`M${f1(x - r)} ${f1(y + 1)}Q${f1(x)} ${f1(y - r * 1.1)} ${f1(x + r)} ${f1(y + 1)}Z`);
    }
    return out.join("");
  }
  function strataPath(w, y0, depth, bottom, seed = 11) {
    const R = rand(seed), pts = [];
    let x = -40;
    pts.push(`M${x} ${f1(y0 + depth)}`);
    while (x < w + 40) {
      const span = 120 + R() * 140;
      pts.push(`Q${f1(x + span / 2)} ${f1(y0 + depth + (R() - 0.5) * 16)} ${f1(x + span)} ${f1(y0 + depth + (R() - 0.5) * 6)}`);
      x += span;
    }
    return `${pts.join("")}L${f1(x)} ${f1(bottom)}L-40 ${f1(bottom)}Z`;
  }
  function pebbles(w, y0, rzH, soilH, seed = 13) {
    const R = rand(seed), out = [], count = Math.max(8, Math.round(w / 90));
    for (let m = 0; m < count; m++) {
      const x = R() * w, low = R() > 0.55;
      const y = low ? y0 + soilH - 6 - R() * Math.min(10, soilH * 0.06) : y0 + rzH * (0.35 + R() * 0.55);
      out.push(`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(2.5 + R() * 3)}" ry="${f1(1.6 + R() * 1.6)}"/>`);
    }
    return out.join("");
  }
  function roundedPoly(points, r) {
    const n = points.length, out = [];
    for (let i = 0; i < n; i++) {
      const [px, py] = points[(i - 1 + n) % n], [x, y] = points[i], [nx, ny] = points[(i + 1) % n];
      const d1 = Math.hypot(x - px, y - py), d2 = Math.hypot(nx - x, ny - y), k = Math.min(r, d1 / 2, d2 / 2);
      const ax = x + (px - x) * k / d1, ay = y + (py - y) * k / d1, bx = x + (nx - x) * k / d2, by = y + (ny - y) * k / d2;
      out.push(`${i ? "L" : "M"}${f1(ax)} ${f1(ay)}Q${f1(x)} ${f1(y)} ${f1(bx)} ${f1(by)}`);
    }
    return out.join("") + "Z";
  }
  function wavy(x0, y0, x1, y1, amp = 2, seed = 17) {
    const R = rand(seed), steps = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 60)), out = [`M${f1(x0)} ${f1(y0)}`];
    for (let m = 1; m <= steps; m++) {
      const t = m / steps, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, tp = (m - 0.5) / steps;
      out.push(`Q${f1(x0 + (x1 - x0) * tp)} ${f1(y0 + (y1 - y0) * tp + (R() - 0.5) * amp * 2)} ${f1(x)} ${f1(y)}`);
    }
    return out.join("");
  }

  // components/seedling-tiers-ways-to-help/src/effect.js
  var MAX_WAYS = 4;
  var MAX_TIERS = 6;
  var DEFAULT_ICONS = ["seed", "hands", "link", "basket"];
  var pinLength = (n, narrow) => narrow ? 1.5 + 0.2 * Math.max(n, 2) : 1.4 + 0.1 * n;
  var ACT_FOCUS = { head: 0.79, tiers: 0.97, ways: 0.65 };
  var PREVIEW_P = { sprout: 0.1, growing: 0.55, lit: 1, "tier-3": 1 };
  var TILTS = [-1.2, 0.8, -0.6, 1];
  var SHORT = 520;
  var NARROW = 720;
  var FLOOR = 0.22;
  var DEF = {
    paper: "#fcf4e6",
    card: "#f1d9b0",
    ink: "#1c1f2a",
    muted: "#585c68",
    line: "#d6b98c",
    glow1: "#ffd25a",
    glow2: "#ff9f8a",
    glow3: "#9fe0d2",
    glow4: "#ffa65c",
    leaf: "#2f8f57",
    stem: "#7b5536",
    bloom: "#ff5a7a",
    soil: "#4b3221",
    selected: "#ffb3c1",
    callout: "#ffeeb0",
    accent: "#c63a26",
    onAccent: "#ffffff",
    base: "#fbf7f0",
    text: "#1f2230",
    subtle: "#5c606b",
    rule: "#e3dccd",
    highlight: "#c63a26",
    surface: "#ffffff"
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
  var hsl = (rgb) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return [(h + 360) % 360, clamp(s, 0, 1), l];
  };
  var fromHsl = ([h, s, l]) => {
    const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
    const [a, bb, c3] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
    return [a, bb, c3].map((v) => (v + m) * 255);
  };
  var turn = (rgb, deg, sat = null) => {
    const [h, s, l] = hsl(rgb);
    return fromHsl([(h + deg + 360) % 360, sat === null ? s : sat, l]);
  };
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var apart = (list, min) => list.filter((c, i) => list.some((o, j) => j !== i && dist(c, o) < min)).length;
  var GLOW_TURNS = [[0, 0.35], [40, 0.35], [150, 0.35], [-70, 0.4]];
  var LEAF0 = [47, 143, 87];
  var STEM0 = [123, 85, 54];
  var SOIL0 = [75, 50, 33];
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, cd, glows, lf, sm, bl, so, se, co, acc, oa0, edge = null;
    if (palette === "theme") {
      pg = get("base");
      const dark = luminance(pg) < 0.18;
      tx = lift(get("text"), pg, 7);
      mu = mixRgb(tx, pg, 0.58);
      ln = mixRgb(tx, pg, 0.12);
      cd = dark ? mixRgb(SOIL0, mixRgb(WHITE, pg, 0.08), 0.12) : mixRgb(SOIL0, mixRgb(WHITE, pg, 0.7), 0.1);
      acc = get("highlight");
      if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
      glows = GLOW_TURNS.map(([deg, p]) => mixRgb(turn(acc, deg), pg, p));
      if (dark) glows[3] = mixRgb(turn(acc, -70), mixRgb(WHITE, pg, 0.85), 0.3);
      lf = dark ? mixRgb(WHITE, LEAF0, 0.15) : LEAF0;
      sm = dark ? mixRgb(WHITE, STEM0, 0.25) : STEM0;
      so = dark ? mixRgb(WHITE, SOIL0, 0.1) : mixRgb(pg, SOIL0, 0.12);
      if (dark) edge = mixRgb(lf, pg, 0.5);
      bl = turn(acc, 330, 0.75);
      se = mixRgb(acc, pg, 0.18);
      co = mixRgb(turn(acc, -70), pg, 0.14);
      oa0 = best(acc, [tx, pg]);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      mu = get("muted");
      ln = get("line");
      cd = get("card");
      glows = ["glow1", "glow2", "glow3", "glow4"].map(get);
      lf = get("leaf");
      sm = get("stem");
      bl = get("bloom");
      so = get("soil");
      se = get("selected");
      co = get("callout");
      acc = get("accent");
      if (contrast(acc, pg) < 1.3) acc = lift(acc, pg, 1.8);
      oa0 = get("onAccent");
    }
    if (dist(cd, pg) < 14) cd = mixRgb(sm, cd, 0.18);
    if (dist(cd, pg) < 14) cd = mixRgb(away(pg), cd, 0.12);
    if (dist(so, pg) < 28) so = mixRgb(tx, so, 0.45);
    if (apart(glows, 28) >= 2) glows = GLOW_TURNS.map(([deg], i) => mixRgb(turn(glows[0], deg), cd, i === 3 ? 0.4 : 0.45));
    if (dist(lf, bl) < 28) bl = turn(bl, 150);
    if (contrast(lf, pg) < 1.25) lf = mixRgb(away(pg), lf, 0.35);
    if (contrast(sm, pg) < 1.5) sm = lift(sm, pg, 1.6);
    if (dist(se, co) < 10) se = mixRgb(acc, co, 0.3);
    if (dist(co, cd) < 10) co = mixRgb(turn(acc, -70), cd, 0.22);
    if (contrast(ln, cd) < 1.15) ln = mixRgb(tx, cd, 0.22);
    mu = lift(mu, pg, 4.5);
    const oa = best(acc, [oa0, tx, pg, WHITE]);
    const ac = contrast(oa, acc) >= 4.5 ? acc : lift(acc, oa, 4.5);
    const ct = lift(best(cd, [tx, pg]), cd, 7);
    const cx = lift(best(co, [tx, pg]), co, 7);
    const night = luminance(pg) < 0.18, darkest = luminance(tx) < luminance(pg) ? tx : pg;
    const deep = mixRgb(darkest, so, 0.18);
    const out = {
      pg,
      tx,
      mu,
      ln,
      cd,
      ct,
      cm: lift(contrast(mu, cd) >= 4.5 ? mu : mixRgb(ct, cd, 0.62), cd, 4.5),
      lf,
      sm,
      bl,
      so,
      se,
      co,
      cx,
      ac,
      oa,
      sx: contrast(cx, se) >= 7 ? cx : lift(cx, se, 7),
      cxm: lift(contrast(mu, co) >= 4.5 ? mu : mixRgb(cx, co, 0.62), co, 4.5),
      st: (() => {
        const a = lift(best(so, [pg, tx]), so, 7);
        return contrast(a, deep) >= 7 ? a : lift(a, deep, 7);
      })(),
      sd2: deep,
      pb: mixRgb(pg, so, 0.22),
      rt: mixRgb(pg, so, 0.42),
      sdc: mixRgb(pg, so, 0.65),
      cr: night ? mixRgb(WHITE, lf, 0.5) : mixRgb(pg, lf, 0.55),
      lh: mixRgb(WHITE, lf, 0.16),
      hg: mixRgb(pg, lf, 0.82),
      sk: night ? mixRgb(WHITE, sm, 0.3) : mixRgb(pg, sm, 0.3),
      po: mixRgb(sm, cd, 0.3),
      eg: edge || so,
      hv: lift(best(ct, [cd, pg, WHITE]), ct, 4.5),
      hp: lift(best(tx, [pg, cd, WHITE]), tx, 4.5)
    };
    glows.forEach((g, i) => {
      out[`g${i + 1}`] = g;
      out[`i${i + 1}`] = lift(best(g, [ct, cd]), g, 3);
    });
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var mixHex = (a, b, p) => hexOf(mixRgb(rgbOf(a), rgbOf(b), p));
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var RAW = [
    "paper",
    "card",
    "ink",
    "muted",
    "line",
    "glow1",
    "glow2",
    "glow3",
    "glow4",
    "leaf",
    "stem",
    "bloom",
    "soil",
    "selected",
    "callout",
    "accent",
    "on-accent",
    "base",
    "text",
    "subtle",
    "rule",
    "highlight",
    "surface"
  ];
  var rawUse = (sel, list) => `${sel}{border:0 solid var(--${list[0]});border-left-color:var(--${list[1] || list[0]});border-right-color:var(--${list[2] || list[0]});border-bottom-color:var(--${list[3] || list[0]});outline-color:var(--${list[4] || list[0]});caret-color:var(--${list[5] || list[0]});${list[6] ? `text-decoration-color:var(--${list[6]})` : ""}}`;
  var RAW_CSS = [[".chapter", 0], [".track", 7], [".copy", 14], [".ways", 21]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
  var DISC_CSS = [1, 2, 3, 4].map((i) => `.w${i}{--g:var(--k-g${i});--ic:var(--k-i${i})}`).join("");
  var EASE = "cubic-bezier(.2,.8,.2,1)";
  var HOVER = (inner) => `.hv .sign:hover ${inner},.act .sign:focus-within ${inner},.act .sign.hov ${inner}`;
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pg);color:var(--k-tx);font-family:${BODY};overflow-x:clip}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter .sr-only{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
.wrap{max-inline-size:calc(1200px + 2 * max(32px,5cqi));margin:0 auto;padding-inline:max(32px,5cqi)}
.narrow .wrap{padding-inline:16px;max-inline-size:none}

.track{position:relative;block-size:var(--k-track,auto)}
.stage{position:sticky;top:0;block-size:100vh;block-size:100svh;overflow:clip;background-color:var(--k-pg)}
.flow .track,.still .track{block-size:auto}
.flow .stage,.still .stage{position:relative;top:auto;block-size:auto;overflow:visible;padding-top:calc(96px * var(--k-d))}
.narrow.flow .stage,.narrow.still .stage{padding-top:calc(64px * var(--k-d))}
.beds{position:absolute;inset:0}
.flow .beds,.still .beds{position:relative;inset:auto;margin-top:calc(40px * var(--k-d))}
.garden{position:absolute;inset:0;overflow:clip}
.flow .garden,.still .garden{position:relative;inset:auto;block-size:var(--gh)}
.terrace+.terrace{margin-top:0}
.lay{position:absolute;left:0;top:0;pointer-events:none}
.lay svg{display:block;overflow:visible}
.sun{position:absolute;left:0;top:0;border-radius:50%;pointer-events:none;will-change:transform;
  background-image:radial-gradient(circle,var(--k-g4) 0 52%,color-mix(in srgb,var(--k-g4) 45%,transparent) 64%,transparent 72%)}
.nolamp .sun{display:none}
.hedge{will-change:transform}
.hedge path{fill:var(--k-hg)}
.grass path{fill:var(--k-lf)}
.soil{position:absolute;left:0;right:0;bottom:0;background-color:var(--k-so);border-top:1.5px solid var(--k-eg);pointer-events:none}
.rail{position:absolute;left:0;top:0;bottom:0;inline-size:var(--rw,100%)}
.plants .wood path{fill:none;stroke-linecap:round}
.plants .stem{stroke-width:2px}
.plants .br{stroke-width:3px}
.plants .lf{fill:var(--k-lf)}
.plants .cr{fill:var(--k-lf)}
.plants .cro{fill:var(--k-sm);stroke:var(--k-sm);stroke-width:3px}
.plants .crh{fill:var(--k-lh)}
.plants .bud,.plants .pt{fill:var(--k-bl)}
.plants .fc{fill:var(--k-g1);stroke:var(--k-sm);stroke-width:.6px}
.plants .stake{stroke:var(--k-sk);stroke-width:2.5px;stroke-linecap:round}
.plants .shovel .hd{fill:var(--k-cd);stroke:var(--k-ln);stroke-width:1.5px}
.plants .shovel .hl{stroke:var(--k-sm);stroke-width:5px;stroke-linecap:round}
.dirt .sd2{fill:var(--k-sd2)}
.dirt .pb{fill:var(--k-pb)}
.dirt .crumb{fill:var(--k-so)}
.dirt .rt{fill:none;stroke:var(--k-rt);stroke-linecap:round}
.dirt .sd{fill:var(--k-sdc);stroke:var(--k-sm);stroke-width:1px}
.dirt .mound{fill:none;stroke:var(--k-sm);stroke-width:1.5px;stroke-linecap:round}
.dirt .dt{fill:var(--k-so)}
.creep{fill:none;stroke:var(--k-cr);stroke-width:1.5px;stroke-linecap:round}
.tip{fill:var(--k-cr)}

.tags{position:absolute;inset:0;pointer-events:none}
.hang{position:absolute;inline-size:0;block-size:0;transform-origin:0 0}
.cord{position:absolute;left:-.6px;top:0;inline-size:1.2px;block-size:22px;background-color:var(--k-sm);transform-origin:50% 0}
.tag{position:absolute;left:0;top:13px;translate:-50% 0;display:block;inline-size:max-content;min-inline-size:56px;max-inline-size:var(--tw,240px);padding:16px 16px 10px;
  border:1px solid var(--k-ln);border-radius:calc(var(--k-r) * .4);background-color:var(--k-cd);color:var(--k-ct);text-align:center;
  cursor:pointer;pointer-events:auto;transform-origin:50% 9px;isolation:isolate;outline-offset:4px}
.tag .hole{position:absolute;left:50%;top:6px;inline-size:6px;block-size:6px;margin-left:-3px;border-radius:50%;background-color:var(--k-pg);box-shadow:0 0 0 1px var(--k-ln)}
.tag .tbg{position:absolute;inset:0;z-index:-1;border-radius:inherit;background-color:var(--k-co);clip-path:inset(0 0 100% 0);transition:clip-path 240ms ${EASE}}
.tag.on .tbg{clip-path:inset(0 0 0 0)}
.tag .cl{display:block;margin:0 0 2px;font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-cxm);overflow-wrap:anywhere;
  animation:clIn 260ms ${EASE} both}
@keyframes clIn{from{clip-path:inset(0 0 100% 0);transform:translateY(8px)}to{clip-path:inset(0 0 -20% 0);transform:none}}
.tag .aw{position:relative;display:inline-block}
.tag .mk{position:absolute;left:-4px;right:-4px;bottom:.06em;block-size:.5em;border-radius:.25em;background-color:var(--k-se);transform:skewX(-8deg) scaleX(0);transform-origin:0 50%;transition:transform 220ms ${EASE}}
.tag.on .mk{transform:skewX(-8deg) scaleX(1)}
.tag .amt{position:relative;display:block;font:500 var(--af,30px)/1.1 ${DISPLAY};font-variant-numeric:tabular-nums;color:var(--k-ct);overflow-wrap:anywhere}
.tag.on .amt{color:var(--k-sx)}
.tag.on .cl{color:var(--k-cxm)}
.hv .tag:hover{animation:tagSwing 700ms ease-out}
@keyframes tagSwing{0%{transform:none}25%{transform:rotate(6deg)}55%{transform:rotate(-4deg)}80%{transform:rotate(2deg)}100%{transform:none}}
.narrow .tag{--af:26px;padding:15px 14px 9px}

.imps{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;pointer-events:none}
.imp{position:absolute;margin:0;text-align:center;color:var(--k-st);font:500 15.5px/1.45 ${BODY};overflow-wrap:anywhere}
.imp .ir{display:block;inline-size:24px;block-size:1.5px;margin:0 auto 10px;background-color:var(--k-st);transform-origin:50% 50%}
.imp .it{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.imp.on{font-weight:600}
.narrow .imp{font-size:14.5px;line-height:1.4}
.terrace .imp .it{display:block;-webkit-line-clamp:unset;overflow:visible}

.copy{position:absolute;left:0;right:0;top:calc(96px * var(--k-d));z-index:6;pointer-events:none}
.narrow .copy{top:calc(56px * var(--k-d))}
.flow .copy,.still .copy{position:relative;top:auto}
.chs{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.ch{grid-column:1/9;grid-row:1;align-self:start;min-inline-size:0;pointer-events:auto}
.narrow .ch{grid-column:1/-1}
.opening.copy{position:relative;top:auto;padding-top:calc(96px * var(--k-d))}
.narrow .opening.copy{padding-top:calc(56px * var(--k-d))}
.ending{padding-bottom:calc(96px * var(--k-d))}
.narrow .ending{padding-bottom:calc(64px * var(--k-d))}
.travelling .imp .it{display:block;-webkit-line-clamp:unset;overflow:visible}
.win{display:block}
.rise{display:block}
.eb{margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu);overflow-wrap:anywhere}
.hd{margin:0;font:500 clamp(40px,4.6cqi,68px)/1.04 ${DISPLAY};letter-spacing:-.012em;color:var(--k-tx);overflow-wrap:anywhere}
.in{margin:20px 0 0;max-inline-size:600px;font:400 19px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.tl{margin:0;font:500 44px/1.08 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.ti{margin:14px 0 0;max-inline-size:560px;font:400 18px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.tx2>.ti:first-child{margin-top:0}
.gw{grid-row:2;grid-column:1/9;justify-self:start;display:block;margin-top:28px;pointer-events:auto}
.narrow .gw{grid-column:1/-1;margin-top:24px}
.narrow .hd{font-size:36px;line-height:1.06}
.narrow .in{font-size:16px}
.narrow .tl{font-size:28px}
.narrow .ti{font-size:15px}
.btn{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;inline-size:100%;min-block-size:50px;padding:10px 20px;
  border-radius:calc(var(--k-r) * .8);font:600 16px/1.25 ${BODY};text-decoration:none;overflow:hidden;isolation:isolate;transition:color 220ms ease;
  --hb:var(--k-ct);--ht:var(--k-hv)}
.btn.solid{background-color:var(--k-ac);color:var(--k-oa)}
.btn.line{background-color:transparent;color:var(--k-ct);box-shadow:inset 0 0 0 1.5px var(--k-ct)}
.btn::before{content:'';position:absolute;inset:0;z-index:-1;background-color:var(--hb);clip-path:inset(0 100% 0 0);transition:clip-path 220ms ${EASE}}
a.btn:hover::before,a.btn:focus-visible::before{clip-path:inset(0 0 0 0)}
a.btn:hover,a.btn:focus-visible{color:var(--ht)}
.bt{min-inline-size:0;overflow-wrap:anywhere;text-align:center}
.ar{display:block;flex:none;inline-size:16px;block-size:16px;transition:transform 220ms ${EASE}}
.ar svg{display:block;inline-size:16px;block-size:16px}
a.btn:hover .ar,a.btn:focus-visible .ar{transform:translateX(4px)}
.give{display:inline-flex;inline-size:auto;min-block-size:52px;padding-inline:26px;--hb:var(--k-tx);--ht:var(--k-hp)}
.narrow .give{min-block-size:48px;min-inline-size:160px}

.ways{position:relative;padding-top:calc(112px * var(--k-d));padding-bottom:calc(96px * var(--k-d))}
.signs{position:relative;z-index:1;list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:32px;align-items:end}
.sign{position:relative;min-inline-size:0}
.push{position:relative;transform-origin:50% 100%;will-change:transform}
.still .sun,.still .hedge,.still .push{will-change:auto}
.n2 .sign:first-child{grid-column:1/6}.n2 .sign:nth-child(2){grid-column:8/13}
.n3 .sign{grid-column:span 4}
.n4 .sign{grid-column:span 3}
.lean{position:relative;transform:rotate(var(--tilt));transform-origin:50% 100%;transition:transform 260ms ${EASE}}
.board{position:relative;display:flex;flex-direction:column;padding:38px calc(32px * var(--k-d)) calc(32px * var(--k-d));color:var(--k-ct)}
.n4 .board{padding-inline:calc(24px * var(--k-d));padding-bottom:calc(24px * var(--k-d))}
.plank{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;overflow:visible;z-index:0}
.plank .pf{fill:var(--k-cd);stroke:var(--k-ln);stroke-width:1.5px;transition:stroke 200ms ease}
.plank .gr{fill:none;stroke:var(--k-ln);stroke-width:1.2px;stroke-linecap:round}
.plank .nail{fill:var(--k-sm)}
.board>*:not(.plank){position:relative;z-index:1}
.disc{position:relative;align-self:center;inline-size:96px;block-size:96px;flex:none;display:grid;place-items:center;margin-bottom:20px}
.disc .glow{position:absolute;inset:0;border-radius:50%;transition:transform 260ms ${EASE};
  background-image:radial-gradient(circle,var(--g) 0 58%,color-mix(in srgb,var(--g) 55%,transparent) 66%,transparent 71%)}
.nolamp .disc .glow{display:none}
.nolamp .disc{block-size:72px}
.icon{position:relative;inline-size:56px;block-size:56px;overflow:visible}
.icon .st,.icon .hx-wave,.icon .hx-smoke{fill:none;stroke:var(--ic);stroke-width:2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 1;stroke-dashoffset:0}
.nolamp .icon .st,.nolamp .icon .hx-wave,.nolamp .icon .hx-smoke{stroke:var(--k-ct)}
.icon .lfi{fill:var(--k-lf)}
.icon .hx-leaf{transform:scale(0);transition:transform 300ms ${EASE};stroke:var(--ic);stroke-width:1.5}
.icon .hx-wave,.icon .hx-smoke{stroke-dashoffset:1;transition:stroke-dashoffset 260ms ease calc(var(--w,0) * 90ms)}
.icon .hx-up,.icon .hx-turn,.icon .hx-wob{transition:transform 300ms ${EASE};transform-box:view-box}
.icon .hx-turn{transform-origin:32px 32px}
.icon .hx-wob{transform-origin:32px 54px}
.nm{margin:0;text-align:center;font:500 30px/1.12 ${DISPLAY};color:var(--k-ct);overflow-wrap:anywhere}
.ln{margin:8px 0 0;text-align:center;font:500 17px/1.45 ${BODY};color:var(--k-ct);overflow-wrap:anywhere}
.rule{display:block;flex:none;inline-size:40px;block-size:1.5px;margin:18px auto;background-color:var(--k-ln)}
.bd{font:400 16px/1.6 ${BODY};color:var(--k-cm);overflow-wrap:anywhere}
.bd p,.bd ul{margin:0}
.bd>*+*{margin-top:8px}
.bd ul{list-style:none;padding:0}
.bd li{position:relative;padding-left:18px}
.bd li+li{margin-top:2px}
.lb{position:absolute;left:0;top:.6em;inline-size:8px;block-size:8px}
.lb svg{display:block;inline-size:8px;block-size:8px;fill:var(--k-lf)}
.pre{position:absolute;left:0;top:0;color:transparent;white-space:pre;pointer-events:none}
.bw{margin-top:auto;padding-top:24px}
.posts{position:relative;block-size:72px}
.post{position:absolute;top:0;inline-size:16px;block-size:120px;margin-left:-8px;background-color:var(--k-po);border-radius:2px 2px 0 0}
.post.l{left:22%}.post.r{left:78%}
.splash{position:absolute;left:0;bottom:0;inline-size:100%;block-size:1px;overflow:visible}
.splash .dt{fill:var(--k-so)}
.band{position:relative;z-index:2;block-size:64px;background-color:var(--k-so);border-top:1.5px solid var(--k-eg)}
.band svg{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;overflow:visible}
.band .low,.strip .low{fill:var(--k-sd2)}
.fn{margin:32px 0 0;max-inline-size:720px;font:400 14px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
${DISC_CSS}
.hv .sign:hover .lean,.act .sign:focus-within .lean,.act .sign.hov .lean{transform:translateY(-4px) rotate(0deg)}
${HOVER(".disc .glow")}{transform:scale(1.06)}
${HOVER(".hx-leaf")}{transform:scale(1)}
${HOVER(".hx-up")}{transform:translateY(-4px)}
${HOVER(".hx-turn")}{transform:rotate(12deg)}
${HOVER(".hx-wob")}{animation:wob 420ms ease-in-out}
${HOVER(".hx-wave")},${HOVER(".hx-smoke")}{stroke-dashoffset:0}
@keyframes wob{0%{transform:none}35%{transform:rotate(-4deg)}70%{transform:rotate(3deg)}100%{transform:none}}
.still .sign:hover .plank .pf,.still .sign:focus-within .plank .pf,.still .sign.hov .plank .pf{stroke:var(--k-ct)}
.narrow .ways{padding-top:calc(72px * var(--k-d));padding-bottom:calc(64px * var(--k-d))}
.narrow .signs{display:block}
.narrow .sign+.sign{margin-top:40px}
.narrow .board{padding:26px 24px 24px}
.narrow .disc{inline-size:72px;block-size:72px;margin-bottom:16px}
.narrow .icon{inline-size:44px;block-size:44px}
.narrow .nm{font-size:26px}
.narrow .btn{min-block-size:48px}
.narrow .posts{block-size:48px}
.narrow .post{block-size:80px}
.strip{position:relative;z-index:2;block-size:56px;margin-inline:-16px;background-color:var(--k-so);border-top:1.5px solid var(--k-eg)}
.strip svg{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;overflow:visible}
`;
  var filled = (value) => String(value ?? "").trim().length > 0;
  var trim = (value) => String(value ?? "").trim();
  var LIST = /^\s*(- |• )/;
  var out3 = (x) => 1 - (1 - x) ** 3;
  var in2 = (x) => x * x;
  var seg = (v, a, b) => clamp((v - a) / (b - a));
  var n2 = (v) => (Math.round(v * 100) / 100).toString();
  var uid = 0;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 16, 0, 28);
    const lamps = motion.lamps !== false;
    const width0 = host.getBoundingClientRect().width || window.innerWidth;
    const narrow = width0 < NARROW;
    const id = `st${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const html = (el, markup) => {
      el.innerHTML = markup;
      return el;
    };
    const NS = "http://www.w3.org/2000/svg";
    const svgEl = (cls, extra = "") => {
      const s = document.createElementNS(NS, "svg");
      s.setAttribute("class", cls);
      s.setAttribute("aria-hidden", "true");
      s.setAttribute("focusable", "false");
      if (extra) s.setAttribute("style", extra);
      return s;
    };
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover) and (pointer: fine)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["act", !still], ["hv", hoverable], ["nolamp", !lamps]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const tiers = (Array.isArray(config.tiers) ? config.tiers : []).slice(0, MAX_TIERS).map((t, k) => ({ t: t && typeof t === "object" ? t : {}, k })).filter((x) => filled(x.t.amount));
    const n = tiers.length;
    const ways = (Array.isArray(config.ways) ? config.ways : []).slice(0, MAX_WAYS).map((w, k) => ({ w: w && typeof w === "object" ? w : {}, k })).filter((x) => filled(x.w.name));
    const primary = Math.min(clamp(Number(motion.primary) || 1, 1, 4), Math.max(ways.length, 1)) - 1;
    const defaultSel = n ? Math.min(clamp(Number(motion.featured) || 2, 1, 6), n) - 1 : -1;
    let sel = defaultSel;
    const track = make("div", "track");
    const stage = make("div", "stage");
    track.append(stage);
    const beds = make("div", "beds");
    beds.dataset.actBlock = "tiers";
    const lineWin = (tag, cls, path) => {
      const el = ctx.text(tag, `${cls} win`, path);
      const inner = make("span", "rise");
      inner.append(...el.childNodes);
      el.append(inner);
      return el;
    };
    const opening = make("div", "opening copy wrap");
    const chs = make("div", "chs");
    opening.append(chs);
    chapter.append(opening);
    const ch1 = make("header", "ch ch1");
    opening.dataset.actBlock = "head";
    const lines1 = [];
    if (filled(config.eyebrow)) lines1.push([lineWin("p", "eb", "eyebrow"), 0.12, 0.32]);
    const hd = lineWin("h2", "hd", "heading");
    hd.id = `${id}-h`;
    lines1.push([hd, 0.18, 0.38]);
    if (filled(config.intro)) lines1.push([lineWin("p", "in", "intro"), 0.24, 0.44]);
    ch1.append(...lines1.map((x) => x[0]));
    chs.append(ch1);
    const buttonOf = (textPath, linkPath, solid, extra = "") => {
      const href = ctx.href(linkPath);
      const btn = make(href ? "a" : "span", `btn ${solid ? "solid" : "line"}${extra}`);
      if (href) btn.href = href;
      btn.append(ctx.text("span", "bt", textPath));
      if (solid) btn.append(hidden(html(make("span", "ar"), ARROW)));
      return btn;
    };
    let labelId = "", giveBtn = null, ch2 = null, gw = null;
    if (filled(config.giveCta?.text)) {
      gw = make("div", "gw win");
      giveBtn = buttonOf("giveCta.text", "giveCta.link", true, " give");
      const rise = make("span", "rise");
      rise.append(giveBtn);
      gw.append(rise);
      chs.append(gw);
    }
    if (n && (filled(config.tiersLabel) || filled(config.tiersIntro))) {
      ch2 = make("div", "ch ch2");
      const tx2 = make("div", "tx2");
      if (filled(config.tiersLabel)) {
        const tl = lineWin("h3", "tl", "tiersLabel");
        tl.id = labelId = `${id}-t`;
        tx2.append(tl);
      }
      if (filled(config.tiersIntro)) {
        const ti = lineWin("p", "ti", "tiersIntro");
        tx2.append(ti);
      }
      ch2.append(tx2);
      const gardenCopy = make("div", "copy wrap");
      const grid = make("div", "chs");
      grid.append(ch2);
      gardenCopy.append(grid);
      stage.append(gardenCopy);
    }
    stage.append(beds);
    const cols = tiers.map(({ t, k }, i) => {
      const hang = make("div", "hang");
      const cord = hidden(make("i", "cord"));
      const tag = make("div", "tag");
      tag.setAttribute("role", "radio");
      tag.dataset.k = String(k);
      tag.append(hidden(make("span", "hole")), hidden(make("span", "tbg")));
      const aw = make("span", "aw");
      const mk = hidden(make("i", "mk"));
      const amt = ctx.text("span", "amt", `tiers.${k}.amount`);
      amt.id = `${id}-a${k}`;
      aw.append(mk, amt);
      tag.append(aw);
      hang.append(cord, tag);
      let imp = null, impText = null, impRule = null;
      if (filled(t.impact)) {
        imp = make("div", "imp");
        impRule = hidden(make("i", "ir"));
        impText = ctx.text("span", "it", `tiers.${k}.impact`);
        impText.id = `${id}-i${k}`;
        imp.append(impRule, impText);
      }
      tag.setAttribute("aria-labelledby", impText ? `${amt.id} ${impText.id}` : amt.id);
      return { i, k, t, s: stageOf(i, n), hang, cord, tag, amt, imp, impText, impRule, w: i === sel ? 1 : 0 };
    });
    let calloutEl = null;
    if (n && filled(config.calloutLabel)) calloutEl = ctx.text("span", "cl", "calloutLabel");
    beds.setAttribute("role", n ? "radiogroup" : "presentation");
    if (n) {
      if (labelId) beds.setAttribute("aria-labelledby", labelId);
      else beds.setAttribute("aria-labelledby", `${id}-h`);
    }
    const waysBox = make("div", "ways");
    waysBox.dataset.actBlock = "ways";
    const waysWrap = make("div", "wrap");
    const signsUl = make("ul", `signs n${Math.max(2, Math.min(4, ways.length))}`);
    signsUl.setAttribute("aria-label", trim(config.heading) || "Ways to help");
    waysWrap.append(signsUl);
    waysBox.append(waysWrap);
    const bodyBlock = (path, value) => {
      const box = ctx.mark(make("div", "bd"), path);
      const lines = String(value ?? "").split("\n");
      let list = null, prevList = false;
      lines.forEach((line, i) => {
        const m = LIST.exec(line);
        if (m && prevList) list.append(document.createTextNode("\n"));
        else if (i > 0) box.append(document.createTextNode("\n"));
        if (m) {
          if (!prevList) {
            list = make("ul");
            box.append(list);
          }
          const li = make("li");
          li.append(hidden(html(make("span", "lb"), LEAF_DOT)), make("span", "pre", line.slice(0, m[0].length)), document.createTextNode(line.slice(m[0].length)));
          list.append(li);
        } else box.append(make("p", "", line));
        prevList = Boolean(m);
      });
      return box;
    };
    const signs = ways.map(({ w, k }, i) => {
      const li = make("li", `sign w${i + 1}`);
      li.dataset.k = String(k);
      li.style.setProperty("--tilt", `${TILTS[i] * (narrow ? 0.6 : 1)}deg`);
      const lean = make("div", "lean");
      const board = make("div", "board");
      const plank = svgEl("plank");
      const icon = ICONS.includes(motion[`icon${k}`]) ? motion[`icon${k}`] : DEFAULT_ICONS[k];
      const disc = hidden(make("div", "disc"));
      const glow = make("span", "glow");
      disc.append(glow, html(make("span"), iconSvg(icon)).firstChild);
      const nm = ctx.text("h3", "nm", `ways.${k}.name`);
      nm.id = `${id}-w${k}`;
      board.append(plank, disc, nm);
      if (filled(w.line)) board.append(ctx.text("p", "ln", `ways.${k}.line`));
      if (filled(w.body)) {
        board.append(hidden(make("i", "rule")));
        board.append(bodyBlock(`ways.${k}.body`, w.body));
      }
      if (filled(w.cta?.text)) {
        const bw = make("div", "bw");
        const btn = buttonOf(`ways.${k}.cta.text`, `ways.${k}.cta.link`, i === primary);
        if (btn.localName === "a") {
          btn.querySelector(".bt").id = `${id}-b${k}`;
          btn.setAttribute("aria-labelledby", `${id}-b${k} ${nm.id}`);
        }
        bw.append(btn);
        board.append(bw);
      }
      const posts = hidden(make("div", "posts"));
      const splash = svgEl("splash");
      posts.append(make("i", "post l"), make("i", "post r"), splash);
      lean.append(board, posts);
      const push = make("div", "push");
      push.append(lean);
      li.append(push);
      let strip = null, stripSvg = null;
      if (narrow) {
        strip = hidden(make("div", "strip"));
        stripSvg = svgEl("ss");
        strip.append(stripSvg);
        li.append(strip);
      }
      signsUl.append(li);
      return { i, k, li, push, lean, board, plank, disc, glow, strokes: [...disc.querySelectorAll(".icon .st")], fills: [...disc.querySelectorAll(".icon .lfi:not(.hx-leaf)")], splash, strip, stripSvg };
    });
    let band = null, bandSvg = null;
    if (!narrow) {
      band = hidden(make("div", "band"));
      bandSvg = svgEl("bs");
      band.append(bandSvg);
      waysBox.append(band);
    }
    chapter.append(waysBox, track);
    const ending = make("div", "ending wrap");
    let fnEl = null;
    if (filled(config.footnote)) {
      fnEl = ctx.text("p", "fn", "footnote");
      ending.append(fnEl);
    }
    chapter.append(ending);
    const S = (el, prop, v) => {
      if (!el) return;
      const c = el.__c || (el.__c = {});
      if (c[prop] !== v) {
        c[prop] = v;
        el.style.setProperty(prop, v);
      }
    };
    const At = (el, name, v) => {
      if (!el) return;
      const c = el.__c || (el.__c = {});
      const key = "@" + name;
      if (c[key] !== v) {
        c[key] = v;
        el.setAttribute(name, v);
      }
    };
    const clipOf = (hide) => hide <= 5e-4 ? "none" : hide >= 0.9995 ? "inset(0 0 100% 0)" : `inset(-12px -12px ${(hide * 100).toFixed(2)}% -12px)`;
    let mode = "stage";
    let V = window.innerHeight, H = V, L = pinLength(n, narrow), W = 0;
    let gardens = [];
    let geo = { trackOff: 0, waysOff: 0, rowOff: 0, signOffs: [], gardenOffs: [], footOff: 0 };
    let waysRoot = null;
    const viewH = () => document.documentElement.clientHeight || window.innerHeight;
    const decor = !n;
    const plantsList = decor ? [1, 4, 6].map((s, i) => ({ i, k: -1, s, decor: true, w: 0 })) : cols;
    function buildGarden({ el, Wg, Hg, soilTop, soilH, rzF, list, Hm, CWmax, textBottom = -Infinity, textRight = -Infinity, textLeft = Infinity, railMax = 0, sunD, terrace = false, impTop }) {
      el.replaceChildren();
      el.style.setProperty("--gh", `${Hg}px`);
      const rz = soilH * rzF;
      const seedDepth = Math.min(22, rz * 0.36);
      const railW = Wg + railMax;
      const g = { el, Wg, Hg, soilTop, soilH, rz, seedDepth, list, railMax, sunD, cols: [] };
      const sun = make("div", "sun");
      sun.style.cssText = `left:${(0.78 * Wg - sunD / 2).toFixed(1)}px;inline-size:${sunD.toFixed(1)}px;block-size:${sunD.toFixed(1)}px`;
      hidden(sun);
      const hedgeW = Wg + railMax * 0.5 + 40;
      const hedge = svgEl("lay hedge", `top:${(soilTop - 62).toFixed(1)}px;inline-size:${hedgeW}px;block-size:66px`);
      hedge.setAttribute("viewBox", `0 0 ${hedgeW} 66`);
      hedge.innerHTML = `<path d="${hedgePath(hedgeW, 64, 3 + list.length)}"/>`;
      const rail = make("div", "rail");
      rail.style.setProperty("--rw", `${railW}px`);
      const plantsSvg = svgEl("lay plants", `inline-size:${railW}px;block-size:${Hg}px`);
      plantsSvg.setAttribute("viewBox", `0 0 ${railW} ${Hg}`);
      const tagsBox = make("div", "tags");
      rail.append(plantsSvg, tagsBox);
      const soil = hidden(make("div", "soil"));
      soil.style.top = `${soilTop}px`;
      const rail2 = make("div", "rail");
      rail2.style.setProperty("--rw", `${railW}px`);
      const dirtW = railW + 40;
      const dirt = svgEl("lay dirt", `inline-size:${dirtW}px;block-size:${Hg}px`);
      dirt.setAttribute("viewBox", `0 0 ${dirtW} ${Hg}`);
      const imps = make("div", "imps");
      rail2.append(dirt, imps);
      const grassW = Wg + railMax * 1.15 + 40;
      const grass = svgEl("lay grass", `inline-size:${grassW}px;block-size:${Hg}px`);
      grass.setAttribute("viewBox", `0 0 ${grassW} ${Hg}`);
      grass.innerHTML = `<path d="${grassPath(grassW, soilTop, 5 + list.length)}"/>`;
      el.append(sun, hedge, rail, soil, rail2, grass);
      Object.assign(g, { sun, hedge, rail, plantsSvg, tagsBox, soil, rail2, dirt, imps, grass });
      const P = [], D = [
        `<path class="sd2" d="${strataPath(dirtW, soilTop, soilH * 0.38, Hg + 2, 11 + list.length)}"/>`,
        `<g class="pb">${pebbles(dirtW, soilTop, rz, soilH, 13 + list.length).replace(/<ellipse /g, '<ellipse class="pb" ')}</g>`,
        `<path class="crumb" d="${crumbPath(dirtW, soilTop, 9 + list.length)}"/>`
      ];
      list.forEach((c, j) => {
        const col = g.cols[j] = { c, cx: c.cx, colW: c.colW, s: c.s, f: 1 };
        const U = Hm, CW = Math.min(CWmax, 1.1 * c.colW);
        const natural = RATIO[c.s] * U;
        let maxH = natural;
        const left = c.cx - c.colW / 2, right = c.cx + c.colW / 2;
        const underText = right > textLeft && left < textRight;
        const tagH = c.tagH || 0;
        if (underText) maxH = Math.min(maxH, soilTop - textBottom - 24);
        if (c.s <= 3 && !c.decor) {
          const room = underText ? soilTop - textBottom - 12 : soilTop - 8;
          maxH = Math.min(maxH, room - 10 - 13 - tagH);
        }
        col.f = clamp(maxH / natural, 0.2, 1);
        const pp = plantParts({ U, CW, colW: c.colW, rz, s: c.s, seed: c.i * 7 + 3, seedDepth });
        col.pp = pp;
        col.finalH = natural * col.f;
        P.push(`<g transform="translate(${n2(c.cx)} ${n2(soilTop)}) scale(${col.f.toFixed(4)})" data-c="${j}">${pp.above}</g>`);
        D.push(`<g transform="translate(${n2(c.cx)} ${n2(soilTop)})" data-d="${j}">${pp.below}<path class="mound" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" d="M-11 0Q0 -8 11 0"/>` + [-1, 0, 1].map((side) => `<circle class="dt" data-side="${side}" r="2.2" transform="scale(0)"/>`).join("") + "</g>");
        let hx, hy, kind = pp.hang.kind;
        if (!c.decor) {
          hx = c.cx + col.f * pp.hang.x;
          hy = soilTop + col.f * pp.hang.y;
          if (kind !== "stake" && soilTop - hy - 13 - tagH < 12) kind = "side";
          const tw = c.tagW || 80, lo = left + 8 + tw / 2, hi = right - 8 - tw / 2;
          if (kind === "stake") {
            hx = c.cx + 18;
            hy = soilTop - col.finalH - 10 - 13 - tagH;
          }
          if (kind === "side") {
            hx = c.cx + Math.max(CW * 0.5 * col.f, 24) + 14 + tw / 2;
            hy = soilTop - 40 - 13 - tagH;
          }
          if (lo <= hi) hx = clamp(hx, lo, hi);
          else hx = c.cx;
          col.hx = hx;
          col.hy = hy;
          col.kind = kind;
          if (kind === "stake" || kind === "side") P.push(`<g data-k="${j}"><line class="stake" x1="${n2(hx)}" y1="${n2(soilTop + 72)}" x2="${n2(hx)}" y2="${n2(hy)}"/></g>`);
        }
      });
      if (!terrace && list.length <= 2 && list.length && !list[0].decor && list[0].cx - list[0].colW / 2 > 160) {
        const x = Math.max(60, (list[0].cx - list[0].colW / 2) * 0.55), y = soilTop;
        P.push(`<g class="shovel" transform="translate(${n2(x)} ${n2(y + 18)}) rotate(-18)"><line class="hl" x1="0" y1="-26" x2="0" y2="-120"/><path class="hd" d="M-15 -26Q-16 6 0 18Q16 6 15 -26Z"/></g>`);
      }
      plantsSvg.innerHTML = P.join("");
      const yU = soilTop + seedDepth + 9, dip = soilTop + 0.8 * rz, mid = soilTop + 0.55 * rz;
      const pts = g.cols.map((col) => col.cx);
      const segs = [`M-24 ${n2(mid)}`];
      let px = -24, py = mid;
      const marks = [];
      for (const x of pts) {
        const ax = x - 13, d = Math.max(20, ax - px);
        segs.push(`C${n2(px + 0.42 * d)} ${n2(dip)} ${n2(ax - 0.42 * d)} ${n2(dip)} ${n2(ax)} ${n2(yU - 3)}`);
        segs.push(`Q${n2(x - 6.5)} ${n2(yU + 3)} ${n2(x)} ${n2(yU + 3)}`);
        marks.push(segs.length);
        segs.push(`Q${n2(x + 6.5)} ${n2(yU + 3)} ${n2(x + 13)} ${n2(yU - 3)}`);
        px = x + 13;
        py = yU - 3;
      }
      const endX = railW + 24, dd = Math.max(20, endX - px);
      segs.push(`C${n2(px + 0.42 * dd)} ${n2(dip)} ${n2(endX - 0.42 * dd)} ${n2(dip)} ${n2(endX)} ${n2(mid)}`);
      const creepD = segs.join("");
      D.push(`<path class="creep" d="${creepD}"/><circle class="tip" r="2.5" cx="-24" cy="${n2(mid)}"/>`);
      dirt.innerHTML = D.join("");
      const creep = dirt.querySelector(".creep"), tip = dirt.querySelector(".tip");
      const total = creep.getTotalLength();
      const probe = document.createElementNS(NS, "path");
      dirt.append(probe);
      const at = marks.map((m) => {
        probe.setAttribute("d", segs.slice(0, m).join(""));
        return probe.getTotalLength();
      });
      probe.remove();
      const N = 240, lut = [];
      for (let m = 0; m <= N; m++) {
        const pt = creep.getPointAtLength(total * m / N);
        lut.push([pt.x, pt.y]);
      }
      At(creep, "stroke-dasharray", `${total.toFixed(1)} ${total.toFixed(1)}`);
      g.creep = { el: creep, tip, total, at, lut };
      g.cols.forEach((col, j) => {
        const above = plantsSvg.querySelector(`[data-c="${j}"]`), below = dirt.querySelector(`[data-d="${j}"]`);
        const els = [];
        for (const node of [...above.querySelectorAll("[data-i]"), ...below.querySelectorAll("[data-i]")]) els[Number(node.dataset.i)] = node;
        col.els = els;
        col.wood = above.querySelector(".wood");
        col.seed = els[col.pp.parts.findIndex((p) => p.k === "seed")];
        col.mound = below.querySelector(".mound");
        col.dts = [...below.querySelectorAll(".dt")];
        col.stake = plantsSvg.querySelector(`[data-k="${j}"]`);
        col.lastG = -1;
        col.lastB = -1;
        const c = col.c;
        if (!c.decor) {
          c.hang.style.left = `${col.hx.toFixed(1)}px`;
          c.hang.style.top = `${col.hy.toFixed(1)}px`;
          tagsBox.append(c.hang);
          if (c.imp) {
            const iw = railMax ? Wg - 32 : Math.max(80, col.colW - 24);
            c.imp.style.cssText = `left:${(col.cx - iw / 2).toFixed(1)}px;top:${impTop(rz).toFixed(1)}px;inline-size:${iw.toFixed(1)}px`;
            imps.append(c.imp);
          }
        }
      });
      return g;
    }
    function measure() {
      V = viewH();
      W = chapter.clientWidth || width0;
      placeCallout();
      chapter.classList.toggle("flow", false);
      mode = still ? "still" : "stage";
      let textBottom = 0, textLeft = 0, textRight = 0;
      let soilTop = (narrow ? 0.8 : 0.74) * V;
      if (mode === "stage") {
        H = stage.clientHeight || V;
        chapter.style.setProperty("--k-track", `${Math.round(H * (1 + L))}px`);
        const sr = stage.getBoundingClientRect();
        if (ch2) {
          const box = ch2.getBoundingClientRect();
          textBottom = (narrow ? 56 : 96) * density + ch2.offsetHeight;
          textLeft = box.left - sr.left;
          textRight = box.right - sr.left;
        }
        soilTop = (narrow ? 0.8 : 0.74) * H;
        if (narrow && n >= 3) {
          beds.classList.add("travelling");
          for (const c of cols) {
            if (!c.imp) continue;
            beds.append(c.imp);
            c.imp.style.inlineSize = `${W - 32}px`;
            c.imp.style.fontWeight = "600";
            const soilNeeded = (c.imp.offsetHeight + 20) / 0.64;
            soilTop = Math.min(soilTop, H - Math.ceil(soilNeeded));
            c.imp.style.removeProperty("font-weight");
          }
          beds.classList.remove("travelling");
        }
        const topPad = (narrow ? 56 : 96) * density;
        const tooTall = narrow ? soilTop - textBottom - 16 < 0.22 * H : textBottom - topPad > soilTop - 0.22 * H - topPad;
        if (V < SHORT || !n || tooTall || forceFlow) mode = "flow";
      }
      chapter.classList.toggle("flow", mode === "flow");
      if (mode !== "stage") {
        chapter.style.removeProperty("--k-track");
        H = V;
      }
      const padX = narrow ? 16 : Math.max(32, 0.05 * W);
      const cw = Math.min(1200, W - 2 * padX), x0 = (W - cw) / 2;
      const colsFor = (count, area) => {
        if (narrow && area === "stage") {
          if (count >= 3) {
            const colW2 = 0.64 * W;
            return { list: Array.from({ length: count }, (_, i) => ({ cx: W / 2 + i * colW2, colW: colW2 })), railMax: (count - 1) * colW2 };
          }
          if (count === 2) return { list: [{ cx: W / 4, colW: W / 2 }, { cx: 3 * W / 4, colW: W / 2 }], railMax: 0 };
          return { list: [{ cx: W / 2, colW: W - 32 }], railMax: 0 };
        }
        if (narrow) {
          const colW2 = (W - 32) / count;
          return { list: Array.from({ length: count }, (_, i) => ({ cx: 16 + (i + 0.5) * colW2, colW: colW2 })), railMax: 0 };
        }
        if (count >= 3) {
          const colW2 = cw / count;
          return { list: Array.from({ length: count }, (_, i) => ({ cx: x0 + (i + 0.5) * colW2, colW: colW2 })), railMax: 0 };
        }
        if (count === 2) {
          const colW2 = cw / 3;
          return { list: [{ cx: x0 + cw / 3 + colW2 / 2, colW: colW2 }, { cx: x0 + 2 * cw / 3 + colW2 / 2, colW: colW2 }], railMax: 0 };
        }
        const colW = 0.55 * cw;
        return { list: [{ cx: x0 + 0.45 * cw + colW / 2, colW }], railMax: 0 };
      };
      beds.replaceChildren();
      gardens = [];
      const fitTags = (list) => {
        list.forEach((slot, j) => {
          const c = plantsList[j];
          c.cx = slot.cx;
          c.colW = slot.colW;
          if (c.decor) return;
          const maxW = Math.max(64, slot.colW - 16);
          c.tag.style.setProperty("--tw", `${maxW.toFixed(0)}px`);
          c.tag.style.setProperty("--af", narrow ? "26px" : "30px");
          beds.append(c.hang);
        });
        list.forEach((slot, j) => {
          const c = plantsList[j];
          if (c.decor) return;
          c.amt.style.whiteSpace = "nowrap";
          const wide = c.amt.offsetWidth > Math.max(64, slot.colW - 16) - 34;
          c.amt.style.whiteSpace = "";
          if (wide) c.tag.style.setProperty("--af", "20px");
        });
        list.forEach((slot, j) => {
          const c = plantsList[j];
          if (c.decor) return;
          c.tagW = c.tag.offsetWidth;
          c.tagH = c.tag.offsetHeight;
        });
      };
      if (mode === "stage") {
        const soilH = H - soilTop;
        const Hm = narrow ? Math.max(0.22 * H, soilTop - textBottom - 16) : Math.min(0.5 * H, soilTop - 72);
        const { list, railMax } = colsFor(n, "stage");
        fitTags(list);
        const el = make("div", "garden");
        beds.append(el);
        el.classList.toggle("travelling", railMax > 0);
        gardens.push(buildGarden({
          el,
          Wg: W,
          Hg: H,
          soilTop,
          soilH,
          rzF: narrow ? 0.36 : 0.38,
          list: plantsList,
          Hm,
          CWmax: 0.62 * Hm,
          textBottom,
          textLeft: narrow ? -Infinity : textLeft,
          textRight: narrow ? Infinity : textRight,
          railMax,
          sunD: (narrow ? 0.26 : 0.34) * H,
          impTop: (rz) => soilTop + rz + 12
        }));
      } else if (narrow && n) {
        const colW = W - 32, cx = Math.round(W * 0.38);
        fitTags(plantsList.map(() => ({ cx, colW })));
        const impH = plantsList.map((c) => {
          if (!c.imp) return 0;
          c.imp.style.cssText = `position:absolute;left:0;top:0;inline-size:${(colW - 24).toFixed(0)}px`;
          beds.append(c.imp);
          return c.imp.offsetHeight;
        });
        beds.replaceChildren();
        plantsList.forEach((c, j) => {
          const Hm = 150, natural = RATIO[c.s] * Hm;
          const above = Math.round(Math.max(natural + 30, c.s <= 3 ? natural + c.tagH + 23 + 16 : c.tagH + 13 + 40 + 24, 132));
          const rz = 36, soilH = Math.round(Math.max(96, rz + 12 + impH[j] + 18));
          const el = make("div", "garden terrace");
          beds.append(el);
          const g = buildGarden({
            el,
            Wg: W,
            Hg: above + soilH,
            soilTop: above,
            soilH,
            rzF: rz / soilH,
            list: [c],
            Hm,
            CWmax: 0.62 * Hm,
            sunD: 0,
            terrace: true,
            impTop: (rzv) => above + rzv + 12
          });
          g.sun.style.display = "none";
          gardens.push(g);
        });
      } else {
        const Hg = clamp(Math.round(0.62 * V), 380, 640);
        const soilH = clamp(Math.round(0.27 * Hg), 150, 220), soilTop2 = Hg - soilH;
        const { list } = colsFor(decor ? 3 : n, "block");
        fitTags(list);
        const el = make("div", "garden");
        beds.append(el);
        const Hm = soilTop2 - 56;
        gardens.push(buildGarden({
          el,
          Wg: W,
          Hg,
          soilTop: soilTop2,
          soilH,
          rzF: 0.38,
          list: plantsList,
          Hm,
          CWmax: 0.62 * Hm,
          sunD: (narrow ? 0.26 : 0.34) * Hg,
          impTop: (rz) => soilTop2 + rz + 12
        }));
      }
      drawSigns();
      const cTop = chapter.getBoundingClientRect().top;
      geo.trackOff = track.getBoundingClientRect().top - cTop;
      geo.waysOff = waysBox.getBoundingClientRect().top - cTop;
      geo.rowOff = signsUl.getBoundingClientRect().top - cTop;
      geo.signOffs = signs.map((sg) => sg.li.getBoundingClientRect().top - cTop);
      geo.gardenOffs = gardens.map((g) => g.el.getBoundingClientRect().top - cTop);
      geo.footOff = fnEl ? fnEl.getBoundingClientRect().top - cTop : 0;
      for (const g of gardens) for (const col of g.cols) col.lastG = -1;
      clearCaches();
      renderFinal();
    }
    const clearCaches = () => {
      for (const node of chapter.querySelectorAll("*")) if (node.__c) node.__c = null;
    };
    function placeCallout() {
      if (!calloutEl) return;
      const c = cols[sel];
      if (!c) return;
      const aw = c.tag.querySelector(".aw");
      if (calloutEl.parentNode !== c.tag) c.tag.insertBefore(calloutEl, aw);
    }
    function drawSigns() {
      const G = narrow ? 36 : 48;
      signs.forEach((sg, i) => {
        const w = sg.board.offsetWidth, h = sg.board.offsetHeight;
        if (!w || !h) return;
        const r = Math.max(2, radius * 0.5);
        const pts = [[0, G], [w / 2, 0], [w, G], [w, h], [0, h]];
        const R = rand(31 + i);
        const slope = (x) => G - Math.min(x, w - x) * G / (w / 2) + 11;
        const xe = w / 2 - (narrow ? 50 : 64);
        const grain = [
          wavy(16, slope(16), xe, slope(xe), 1.2, 40 + i),
          wavy(w - 16, slope(w - 16), w - xe, slope(w - xe), 1.2, 41 + i),
          wavy(16, h - 9, w - 16, h - 11, 2, 42 + i),
          wavy(28, h - 18, w - 40, h - 19, 1.6, 43 + i)
        ];
        void R;
        sg.plank.setAttribute("viewBox", `0 0 ${w} ${h}`);
        sg.plank.innerHTML = `<path class="pf" d="${roundedPoly(pts, r)}"/>${grain.map((d) => `<path class="gr" d="${d}"/>`).join("")}<circle class="nail" cx="${(w * 0.25).toFixed(1)}" cy="${(G * 0.5 + 9).toFixed(1)}" r="3.5"/><circle class="nail" cx="${(w * 0.75).toFixed(1)}" cy="${(G * 0.5 + 9).toFixed(1)}" r="3.5"/>`;
        sg.splash.innerHTML = [0.22, 0.78].map((fx) => [-1, -0.4, 0.4, 1].map((side) => `<circle class="dt" data-side="${side}" cx="${(fx * w).toFixed(1)}" cy="0" r="2" transform="scale(0)"/>`).join("")).join("");
        sg.dts = [...sg.splash.querySelectorAll(".dt")];
        sg.w = w;
      });
      const rootPath = (svg, x0w, posts, depth, h) => {
        const segs = [`M-20 ${depth}`];
        let px = -20;
        const marks = [];
        posts.forEach((x, m) => {
          const ax = x - 12, d = Math.max(16, ax - px);
          segs.push(`C${n2(px + 0.4 * d)} ${n2(depth + 8)} ${n2(ax - 0.4 * d)} ${n2(depth - 6)} ${n2(ax)} ${n2(depth)}`);
          segs.push(`A12 12 0 0 0 ${n2(x + 12)} ${n2(depth)}`);
          if (m % 2 === 0) marks.push(segs.length);
          px = x + 12;
        });
        const ex = x0w + 20;
        segs.push(`C${n2(px + 0.4 * (ex - px))} ${n2(depth + 6)} ${n2(ex - 0.3 * (ex - px))} ${n2(depth - 4)} ${n2(ex)} ${n2(depth)}`);
        svg.setAttribute("viewBox", `0 0 ${x0w} ${h}`);
        svg.innerHTML = `<path class="low" d="${strataPath(x0w, 0, h * 0.5, h + 2, 71)}"/><path class="crumb" d="${crumbPath(x0w, 0, 73)}"/><path class="creep" d="${segs.join("")}"/><circle class="tip" r="2.5" cx="-20" cy="${depth}"/>`;
        svg.querySelector(".crumb").style.fill = "var(--k-so)";
        const el = svg.querySelector(".creep"), total = el.getTotalLength();
        const probe = document.createElementNS(NS, "path");
        svg.append(probe);
        const at = marks.map((m) => {
          probe.setAttribute("d", segs.slice(0, m).join(""));
          return probe.getTotalLength();
        });
        probe.remove();
        const lut = [];
        for (let m = 0; m <= 160; m++) {
          const pt = el.getPointAtLength(total * m / 160);
          lut.push([pt.x, pt.y]);
        }
        el.setAttribute("stroke-dasharray", `${total.toFixed(1)} ${total.toFixed(1)}`);
        return { el, tip: svg.querySelector(".tip"), total, at, lut };
      };
      if (band) {
        const bw = band.clientWidth, br = band.getBoundingClientRect();
        const posts = signs.flatMap((sg) => [...sg.li.querySelectorAll(".post")].map((p) => {
          const r = p.getBoundingClientRect();
          return r.left + r.width / 2 - br.left;
        }));
        waysRoot = rootPath(bandSvg, bw, posts, 30, 64);
      } else {
        signs.forEach((sg) => {
          if (!sg.strip) return;
          const bw = sg.strip.clientWidth, br = sg.strip.getBoundingClientRect();
          const posts = [...sg.li.querySelectorAll(".post")].map((p) => {
            const r = p.getBoundingClientRect();
            return r.left + r.width / 2 - br.left;
          });
          sg.root = rootPath(sg.stripSvg, bw, posts, 26, 56);
        });
      }
    }
    function drawPlant(col, g, bloom) {
      const { pp, els } = col;
      if (col.lastG === g && col.lastB === bloom) return;
      const parts = pp.parts;
      if (col.lastG !== g) {
        const wood = clamp((g - 0.4) / 0.4);
        S(col.wood, "stroke", wood <= 0 ? plan.lf : wood >= 1 ? plan.sm : mixHex(plan.sm, plan.lf, wood));
        parts.forEach((part, i) => {
          const el = els[i];
          if (!el) return;
          switch (part.k) {
            case "stem":
              At(el, "stroke-dashoffset", (1 - (part.crown ? Math.min(heightAt(g), 0.75 + 0.13 * seg(g, 5 / 6, 1)) : heightAt(g))).toFixed(4));
              S(el, "stroke-width", `${widthAt(g).toFixed(2)}px`);
              break;
            case "draw":
              At(el, "stroke-dashoffset", (1 - seg(g, part.a, part.b)).toFixed(4));
              break;
            case "scale": {
              let v = out3(seg(g, part.a, part.b));
              if (part.r1) v *= 1 - seg(g, part.r0, part.r1);
              if (i === pp.budI) v *= 1 - bloom;
              At(el, "transform", `scale(${v.toFixed(3)})`);
              if (part.twin !== void 0 && els[part.twin]) At(els[part.twin], "transform", `scale(${v.toFixed(3)})`);
              break;
            }
            case "cot": {
              const open = out3(seg(g, part.a, part.b)), fall = seg(g, part.r0, part.r1);
              const a = -90 + part.side * (10 + 40 * open + 30 * fall);
              At(el, "transform", `rotate(${a.toFixed(1)}) scale(${(open * (1 - fall)).toFixed(3)})`);
              break;
            }
            case "wide":
              At(el, "transform", `scale(${(1 + (part.to - 1) * seg(g, part.a, part.b)).toFixed(4)} 1)`);
              break;
            case "half":
              At(el, "transform", `rotate(${(part.side * 14 * seg(g, 0, 0.06)).toFixed(2)} 0 4.5)`);
              break;
            default:
              break;
          }
        });
      }
      if (col.lastB !== bloom || col.lastG !== g) {
        const total = pp.blooms.length;
        pp.blooms.forEach((ids, fi) => ids.forEach((pid, m) => {
          const el = els[pid];
          if (!el) return;
          const order = (fi * 6 + m) / Math.max(1, total * 6 - 1);
          const v = clamp(bloom * (1 + 0.5) - order * 0.5);
          At(el, "transform", `scale(${out3(v).toFixed(3)})`);
        }));
        if (pp.budI >= 0 && els[pp.budI] && col.lastG === g) {
          const part = parts[pp.budI];
          let v = out3(seg(g, part.a, part.b));
          if (part.r1) v *= 1 - seg(g, part.r0, part.r1);
          At(els[pp.budI], "transform", `scale(${(v * (1 - bloom)).toFixed(3)})`);
        }
      }
      col.lastG = g;
      col.lastB = bloom;
    }
    function renderGarden(g, pv, ev, railK = null) {
      if (g.sunD) {
        const yc = lite || still ? 0.3 * g.Hg : g.soilTop + 0.08 * g.Hg + (0.3 * g.Hg - (g.soilTop + 0.08 * g.Hg)) * pv;
        S(g.sun, "transform", `translateY(${(yc - g.sunD / 2).toFixed(1)}px)`);
      }
      const hedgeY = 24 * (1 - out3(seg(ev, 0.6, 1)));
      let railX = 0, readableTier = -1;
      if (g.railMax > 0) {
        const caps = g.cols.map((col) => 0.04 + 0.8 * col.s / 6);
        let k;
        if (railK !== null) k = railK;
        else if (pv <= caps[0]) k = 0;
        else if (pv >= caps[caps.length - 1]) k = caps.length - 1;
        else {
          let m = 0;
          while (pv > caps[m + 1]) m++;
          const leave = caps[m] + Math.max(0.07, (caps[m + 1] - caps[m]) * 0.6);
          k = m + seg(pv, leave, caps[m + 1]);
        }
        if (Number.isInteger(k)) readableTier = k;
        railX = -k * g.cols[0].colW;
        railX = clamp(railX, -g.railMax, 0);
      }
      S(g.hedge, "transform", `translate(${(railX * 0.5).toFixed(1)}px,${hedgeY.toFixed(1)}px)`);
      S(g.grass, "transform", railX ? `translateX(${(railX * 1.15).toFixed(1)}px)` : "none");
      S(g.rail, "transform", railX ? `translateX(${railX.toFixed(1)}px)` : "none");
      S(g.rail2, "transform", railX ? `translateX(${railX.toFixed(1)}px)` : "none");
      const cr = g.creep;
      let len;
      const keysP = g.cols.map((col) => clamp(0.04 + 0.8 * col.s / 6 - 0.016, 0.02, 0.84));
      if (pv >= 0.84) len = cr.at[cr.at.length - 1] + (cr.total - cr.at[cr.at.length - 1]) * seg(pv, 0.84, 0.92);
      else {
        let t0 = 0, l0 = 0;
        len = cr.at[cr.at.length - 1];
        for (let m = 0; m < keysP.length; m++) {
          const t1 = Math.max(keysP[m], t0 + 1e-3), l1 = cr.at[m];
          if (pv <= t1) {
            len = l0 + (l1 - l0) * seg(pv, t0, t1);
            break;
          }
          t0 = t1;
          l0 = l1;
        }
      }
      At(cr.el, "stroke-dashoffset", (cr.total - len).toFixed(1));
      const idx = clamp(len / cr.total * (cr.lut.length - 1), 0, cr.lut.length - 1), i0 = Math.floor(idx), fr = idx - i0;
      const pa = cr.lut[i0], pb = cr.lut[Math.min(i0 + 1, cr.lut.length - 1)];
      At(cr.tip, "transform", `translate(${(pa[0] + (pb[0] - pa[0]) * fr + 24).toFixed(1)} ${(pa[1] + (pb[1] - pa[1]) * fr - g.soilTop - 0.55 * g.rz).toFixed(1)})`);
      S(cr.tip, "visibility", len > 1 && len < cr.total - 1 ? "visible" : "hidden");
      g.cols.forEach((col, j) => {
        const c = col.c;
        const gEnd = col.s / 6, g0 = Math.min(FLOOR, gEnd * 0.78), pcap0 = 0.04 + 0.8 * gEnd;
        const landE = 0.82 + 0.015 * j;
        const gg = pv > 0 ? g0 + (gEnd - g0) * seg(pv, 0.04, pcap0) : g0 * out3(seg(ev, landE, landE + 0.08));
        const bloom = c.decor ? 0 : seg(pv, 0.86, 0.96) * c.w;
        drawPlant(col, gg, bloom);
        const d = seg(ev, 0.74 + 0.015 * j, landE);
        const pk = keysP[j] + 0.016;
        const pulse = 1 + 0.067 * Math.sin(Math.PI * seg(pv, pk - 0.01, pk + 0.01));
        const swell = (1 + 0.2 * seg(gg, 0, 0.06)) * pulse;
        const drop = -(140 + g.seedDepth) * (1 - in2(d));
        if (col.seed) At(col.seed, "transform", `translate(0 ${drop.toFixed(1)}) scale(${swell.toFixed(3)})`);
        const land = seg(d, 0.85, 1);
        At(col.mound, "stroke-dashoffset", (1 - land).toFixed(3));
        col.dts.forEach((dt) => {
          const side = Number(dt.dataset.side);
          const on = !lite && land > 0 && land < 1;
          At(dt, "transform", on ? `translate(${(side * 10 * land + side * 2).toFixed(1)} ${(-(8 + Math.abs(side) * 6) * Math.sin(Math.PI * land)).toFixed(1)}) scale(${(1 - land).toFixed(2)})` : "scale(0)");
        });
        if (col.stake) At(col.stake, "transform", `translate(0 ${(-60 * (1 - out3(d))).toFixed(1)})`);
        if (c.decor) return;
        const pcap = 0.04 + 0.8 * col.s / 6;
        const x = seg(pv, pcap, pcap + 0.07);
        let ty = 0, rot = 0;
        if (x < 0.4) {
          const a = x / 0.4;
          ty = -40 * (1 - in2(a));
          rot = lite ? 0 : -70;
        } else if (!lite) {
          const xb = (x - 0.4) / 0.6;
          rot = -70 * Math.exp(-4 * xb) * Math.cos(11 * xb);
        }
        if (x >= 1) {
          ty = 0;
          rot = 0;
        }
        let dx = 0;
        if (g.railMax && rot && readableTier === j) {
          const a = rot * Math.PI / 180, sin = Math.sin(a), cos = Math.cos(a);
          const half = c.tagW / 2, bottom = 13 + c.tagH;
          const cx = col.hx + railX;
          const left = cx - half * cos + Math.min(-13 * sin, -bottom * sin);
          const right = cx + half * cos + Math.max(-13 * sin, -bottom * sin);
          dx = Math.max(0, 2 - left) - Math.max(0, right - g.Wg + 2);
          ty = Math.min(ty, g.soilTop - col.hy - bottom * cos - half * Math.abs(sin) - 1);
        }
        S(c.hang, "transform", ty || rot || dx ? `translate(${dx.toFixed(1)}px,${ty.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)` : "none");
        S(c.cord, "transform", `scaleY(${clamp(x / 0.4).toFixed(3)})`);
        const show = x > 0 && (!g.railMax || readableTier === j);
        S(c.tag, "clip-path", show ? "none" : "inset(0 0 100% 0)");
        if (g.railMax) S(c.cord, "visibility", show ? "visible" : "hidden");
        if (c.imp) {
          const y = g.railMax ? Number(show) : out3(seg(pv, pcap + 0.01, pcap + 0.07));
          S(c.impText, "clip-path", clipOf(1 - y));
          S(c.impText, "transform", y >= 1 ? "none" : `translateY(${(20 * (1 - y)).toFixed(1)}px)`);
          S(c.impRule, "transform", `scaleX(${y.toFixed(3)})`);
        }
      });
    }
    function renderCopy(top, gardenEntry, final = false) {
      const open = final || mode !== "stage" ? 1 : clamp((V - top) / V);
      for (const [el, start, end] of lines1) {
        const a = narrow ? Number(open >= 0.18) : out3(seg(open, start, end));
        S(el, "clip-path", clipOf(1 - a));
        S(el.firstChild, "transform", a === 1 ? "none" : `translateY(${n2(28 * (1 - a))}px)`);
      }
      if (gw) {
        const a = narrow ? Number(open >= 0.18) : out3(seg(open, 0.3, 0.5));
        S(gw, "clip-path", clipOf(1 - a));
        S(gw.firstChild, "transform", a === 1 ? "none" : `translateY(${n2(28 * (1 - a))}px)`);
      }
      if (ch2) {
        const a = final || mode !== "stage" ? 1 : out3(seg(gardenEntry, 0.16, 0.36));
        S(ch2, "clip-path", a > 0 ? "none" : "inset(0 0 100% 0)");
        S(ch2, "transform", a === 1 ? "none" : `translateY(${n2(16 * (1 - a))}px)`);
      }
    }
    function renderSigns(waysTop, waysTopMax = waysTop, final = false) {
      const done = still || final;
      const rowOf = (top) => (V - (top + geo.rowOff - geo.waysOff)) / (0.6 * V);
      let r = done ? 2 : rowOf(waysTop);
      const need = 0.12 * Math.max(0, signs.length - 1) + 0.72, rMax = rowOf(waysTopMax);
      if (!done && rMax > 0 && rMax < need) r = r * need / rMax;
      signs.forEach((sg, k) => {
        let q;
        if (done) q = 1;
        else if (narrow) {
          const qOf = (top) => (V - (top + geo.signOffs[k] - geo.waysOff)) / (0.45 * V);
          const qm = qOf(waysTopMax);
          q = qm > 0 && qm < 1 ? clamp(qOf(waysTop) / qm) : clamp(qOf(waysTop));
        } else q = clamp((r - 0.12 * k) / 0.64);
        const e = out3(q), lift2 = narrow ? 20 : 40, tilt = narrow ? 3 : 5;
        const sink = q > 0.82 && !lite ? 4 * Math.sin(Math.PI * (q - 0.82) / 0.18) : 0;
        const ty = -lift2 * (1 - e) + sink, rot = -tilt * (1 - e);
        S(sg.push, "transform", Math.abs(ty) < 0.05 && Math.abs(rot) < 0.01 ? "none" : `translateY(${ty.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`);
        const draw = seg(q, 0.3, 0.85);
        for (const s of sg.strokes) S(s, "stroke-dashoffset", (1 - draw).toFixed(3));
        for (const f of sg.fills) S(f, "fill-opacity", seg(draw, 0.6, 1).toFixed(2));
        S(sg.disc, "transform", `scale(${(0.7 + 0.3 * out3(seg(q, 0.55, 1))).toFixed(3)})`);
        const land = seg(q, 0.8, 1);
        (sg.dts || []).forEach((dt) => {
          const side = Number(dt.dataset.side), on = !lite && land > 0 && land < 1;
          At(dt, "transform", on ? `translate(${(side * 10 * land).toFixed(1)} ${(-(8 + Math.abs(side) * 5) * Math.sin(Math.PI * land)).toFixed(1)}) scale(${(1 - land).toFixed(2)})` : "scale(0)");
        });
        if (narrow && sg.root) drawRoot(sg.root, sg.root.total * q);
      });
      if (waysRoot) {
        const keys = signs.map((_, k) => 0.12 * k + 0.64);
        const end = keys[keys.length - 1] + 0.08;
        let len;
        if (done) len = waysRoot.total;
        else if (r <= 0.1) len = 0;
        else {
          const ks = [0.1, ...keys, end], ls = [0, ...waysRoot.at, waysRoot.total];
          len = waysRoot.total;
          for (let m = 1; m < ks.length; m++) if (r <= ks[m]) {
            len = ls[m - 1] + (ls[m] - ls[m - 1]) * seg(r, ks[m - 1], ks[m]);
            break;
          }
        }
        drawRoot(waysRoot, len);
      }
    }
    function drawRoot(rt, len) {
      At(rt.el, "stroke-dashoffset", (rt.total - len).toFixed(1));
      const idx = clamp(len / rt.total * (rt.lut.length - 1), 0, rt.lut.length - 1), i0 = Math.floor(idx), fr = idx - i0;
      const pa = rt.lut[i0], pb = rt.lut[Math.min(i0 + 1, rt.lut.length - 1)];
      At(rt.tip, "transform", `translate(${(pa[0] + (pb[0] - pa[0]) * fr + 20).toFixed(1)} ${(pa[1] + (pb[1] - pa[1]) * fr - Number(rt.tip.getAttribute("cy"))).toFixed(1)})`);
      S(rt.tip, "visibility", len > 1 && len < rt.total - 1 ? "visible" : "hidden");
    }
    let target = 0, sm = 0, primed = false, rafOn = false, visible = true, lastT = 0, railHold = null, holdAt = 0, printing = false, forceFlow = false;
    const readTop = () => chapter.getBoundingClientRect().top;
    function progress(top) {
      const trackTop = top + geo.trackOff;
      return { e: clamp((V - trackTop) / V), p: clamp(-trackTop / (L * H)) };
    }
    const reach = (v, vm) => vm > 0 && vm < 1 ? clamp(v / vm) : v;
    function render(top, topMax = top) {
      if (still) {
        renderFinal();
        return;
      }
      if (mode === "stage") {
        const a = progress(top), m = progress(topMax);
        const e = reach(a.e, m.e), p = reach(a.p, m.p);
        renderCopy(top, e);
        gardens.forEach((g) => renderGarden(g, p, e, railHold));
      } else {
        renderCopy(top, 1);
        gardens.forEach((g, i) => {
          const uOf = (t) => (V - (t + geo.gardenOffs[i])) / (0.7 * V);
          const u = reach(clamp(uOf(top)), clamp(uOf(topMax)));
          renderGarden(g, clamp((u - 0.2) / 0.8), u > 0 ? 0.72 + 0.28 * clamp(u / 0.2) : -1);
        });
      }
      renderSigns(top + geo.waysOff, topMax + geo.waysOff);
    }
    function renderFinal() {
      renderCopy(0, 1, true);
      gardens.forEach((g) => renderGarden(g, 1, 1));
      renderSigns(0, 0, true);
    }
    let selAnim = 0;
    function tick(now) {
      rafOn = false;
      if (!scope.alive) return;
      const dt = lastT ? Math.min(64, now - lastT) : 16;
      lastT = now;
      if (printing) return;
      const top = readTop();
      const slack = Math.max(0, document.documentElement.scrollHeight - viewH() - window.scrollY);
      target = top;
      if (!primed || lite || Math.abs(target - sm) > 0.25 * V) {
        sm = target;
        primed = true;
      } else sm += (target - sm) * (1 - (1 - 0.18) ** (dt / 16.67));
      if (Math.abs(target - sm) < 0.3) sm = target;
      let moving = false;
      for (const c of cols) {
        const want = c.i === sel ? 1 : 0;
        if (c.w !== want) {
          c.w = want > c.w ? Math.min(1, c.w + dt / 300) : Math.max(0, c.w - dt / 200);
          moving = true;
        }
      }
      render(sm, target - slack);
      if (moving || sm !== target || now < selAnim) kick();
      else lastT = 0;
    }
    function kick() {
      if (rafOn || !scope.alive) return;
      rafOn = true;
      scope.frame(tick);
    }
    const onScroll = () => {
      if (railHold !== null && Math.abs(window.scrollY - holdAt) > 2) railHold = null;
      if (visible || still) kick();
    };
    function markSel() {
      cols.forEach((c, j) => {
        const on = j === sel;
        c.tag.classList.toggle("on", on);
        c.tag.setAttribute("aria-checked", String(on));
        c.tag.tabIndex = on ? 0 : -1;
        if (c.imp) c.imp.classList.toggle("on", on);
      });
    }
    function select(i, { focus = false } = {}) {
      if (!cols.length) return;
      i = clamp(i, 0, cols.length - 1);
      if (focus) cols[i].tag.focus({ preventScroll: true });
      if (i === sel) return;
      sel = i;
      markSel();
      placeCallout();
      if (still || lite) for (const c of cols) c.w = c.i === sel ? 1 : 0;
      relayoutTags();
      kick();
    }
    function relayoutTags() {
      let changed = false;
      for (const g of gardens) for (const col of g.cols) {
        const c = col.c;
        if (c.decor) continue;
        const tw = c.tag.offsetWidth, th = c.tag.offsetHeight;
        if (Math.abs(tw - (c.tagW || 0)) > 0.5 || Math.abs(th - (c.tagH || 0)) > 0.5) changed = true;
      }
      if (!changed) return;
      const focused = host.shadowRoot?.activeElement, y = window.scrollY;
      measure();
      if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
      if (focused && focused.isConnected && host.shadowRoot.activeElement !== focused) focused.focus({ preventScroll: true });
      kick();
    }
    cols.forEach((c, i) => {
      scope.listen(c.tag, "click", () => select(i, { focus: true }));
      scope.listen(c.tag, "keydown", (event) => {
        const keys = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: cols.length - 1 };
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          select(i);
          return;
        }
        if (!(event.key in keys)) return;
        event.preventDefault();
        select(keys[event.key], { focus: true });
      });
      scope.listen(c.tag, "focus", () => {
        if (mode !== "stage") return;
        const { p } = progress(readTop());
        if (gardens[0]?.railMax) {
          railHold = i;
          holdAt = window.scrollY;
        }
        if (p < 0.04 + 0.8 * c.s / 6 + 0.07) {
          if (railHold !== null) holdAt = clampY(yForP(0.95));
          goP(0.95);
        } else kick();
      });
    });
    markSel();
    const docTopOf = () => readTop() + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - viewH());
    const yForP = (p) => {
      if (mode === "stage") return docTopOf() + geo.trackOff + p * L * H;
      const g = gardens[0];
      if (!g) return docTopOf();
      const u = 0.2 + 0.8 * p;
      return docTopOf() + geo.gardenOffs[0] - (V - 0.7 * V * u);
    };
    const yForTier = (i, p) => {
      if (mode === "stage" || !narrow) return yForP(p);
      const m = clamp(i, 0, gardens.length - 1);
      const u = 0.2 + 0.8 * p;
      return docTopOf() + geo.gardenOffs[m] - (V - 0.7 * V * u);
    };
    const yForSign = (k, q = 1) => {
      if (narrow) return docTopOf() + geo.signOffs[k] - V + q * 0.45 * V;
      const r = 0.12 * k + 0.64 * q;
      return docTopOf() + geo.rowOff - V + r * 0.6 * V;
    };
    const clampY = (y) => Math.min(maxScroll(), Math.max(0, Math.round(y)));
    const scrollToY = (y) => {
      window.scrollTo({ top: clampY(y), behavior: "instant" });
      sm = target = readTop();
      primed = true;
      kick();
    };
    const goP = (p) => scrollToY(yForP(p));
    let frozen = [];
    function unfreeze() {
      for (const el of frozen) el.classList.remove("hov");
      frozen = [];
    }
    function freezeHover(k) {
      const sg = signs[k];
      if (sg) {
        sg.li.classList.add("hov");
        frozen.push(sg.li);
      }
    }
    function resetSel(i) {
      if (!cols.length) return;
      const was = sel;
      sel = clamp(i, 0, cols.length - 1);
      for (const c of cols) c.w = c.i === sel ? 1 : 0;
      if (was !== sel) {
        markSel();
        placeCallout();
        relayoutTags();
      }
    }
    function locate(idv) {
      const key = String(idv);
      unfreeze();
      if (key === "tier-3") resetSel(Math.min(2, Math.max(cols.length - 1, 0)));
      else if (PREVIEW_P[key] !== void 0 || key in ACT_FOCUS || key === "lamp" || key === "card-hover") resetSel(defaultSel);
      railHold = null;
      let y = null;
      if (key === "head") y = docTopOf();
      else if (still || mode === "flow") {
        if (key === "sprout") y = docTopOf() + geo.gardenOffs[0] - 0.2 * V;
        else if (key === "tiers" || key === "growing" || key === "lit" || key === "tier-3") {
          if (!n) y = docTopOf() + geo.trackOff;
          else {
            const i = key === "tier-3" ? sel : 0;
            y = still ? docTopOf() + geo.gardenOffs[narrow ? i : 0] - 0.12 * V : yForTier(i, key === "growing" ? 0.55 : 0.98);
          }
        }
      } else {
        if (PREVIEW_P[key] !== void 0) y = yForP(PREVIEW_P[key]);
        else if (key === "tiers") y = yForP(0.98);
      }
      if (key === "tier-3" && gardens[0]?.railMax) {
        railHold = sel;
        holdAt = clampY(y);
      }
      if (key === "ways" || key === "card-hover") {
        y = docTopOf() + geo.waysOff + 0.04 * V;
        if (!still && signs.length) y = Math.max(y, yForSign(narrow ? 0 : signs.length - 1, 1));
        if (key === "card-hover") freezeHover(0);
      }
      if (key === "lamp") y = still ? docTopOf() + geo.waysOff : yForSign(Math.min(1, signs.length - 1), 0.6);
      if (y === null) return null;
      return clampY(y);
    }
    function reveal(path) {
      const key = String(path || "");
      unfreeze();
      railHold = null;
      let m;
      if (/^(eyebrow|heading|intro)$/.test(key) || /^giveCta\./.test(key)) scrollToY(docTopOf());
      else if (/^(tiersLabel|tiersIntro)/.test(key)) scrollToY(mode === "stage" ? yForP(0.4) : docTopOf() + geo.trackOff + 0.1 * V);
      else if ((m = /^tiers\.(\d+)/.exec(key)) && cols.length) {
        const i = cols.findIndex((c) => c.k === Number(m[1]));
        if (i >= 0) {
          resetSel(i);
          select(i);
        }
        const y = still ? narrow ? docTopOf() + geo.gardenOffs[Math.max(0, i)] - 0.2 * V : docTopOf() + geo.gardenOffs[0] - 0.12 * V : yForTier(Math.max(0, i), 0.98);
        if (mode === "stage" && narrow && i >= 0 && gardens[0]?.railMax) {
          railHold = i;
          holdAt = clampY(y);
        }
        scrollToY(y);
      } else if (key === "calloutLabel" && sel >= 0) {
        const y = still && narrow ? docTopOf() + geo.gardenOffs[sel] - 0.12 * V : yForTier(sel, 0.98);
        if (gardens[0]?.railMax) {
          railHold = sel;
          holdAt = clampY(y);
        }
        scrollToY(y);
      } else if (m = /^ways\.(\d+)/.exec(key)) {
        const k = signs.findIndex((sg) => sg.k === Number(m[1]));
        if (k >= 0) {
          const y = narrow ? docTopOf() + geo.signOffs[k] - 0.1 * V : Math.max(docTopOf() + geo.rowOff - 0.1 * V, still ? 0 : yForSign(k, 1));
          scrollToY(y);
          freezeHover(k);
        } else scrollToY(docTopOf() + geo.waysOff);
      } else if (key === "footnote" && fnEl) scrollToY(docTopOf() + geo.footOff - 0.5 * V);
      else scrollToY(docTopOf() + geo.waysOff);
    }
    const renderNow = () => {
      const slack = Math.max(0, document.documentElement.scrollHeight - viewH() - window.scrollY);
      sm = target = readTop();
      primed = true;
      render(sm, target - slack);
    };
    measure();
    renderNow();
    scope.listen(window, "scroll", onScroll, { passive: true });
    if (typeof IntersectionObserver === "function") {
      const io = new IntersectionObserver((entries) => {
        for (const en of entries) {
          visible = en.isIntersecting;
          if (visible) kick();
        }
      }, { rootMargin: "50% 0px 50% 0px" });
      io.observe(chapter);
      scope.observe(io);
    }
    const relayout = () => {
      const y = window.scrollY;
      measure();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      renderNow();
    };
    let known = `${Math.round(chapter.clientWidth)}x${viewH()}`;
    const onResize = () => {
      const w = host.getBoundingClientRect().width || window.innerWidth;
      if (w < NARROW !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      const now = `${Math.round(chapter.clientWidth)}x${viewH()}`;
      if (now === known) return;
      known = now;
      relayout();
    };
    scope.listen(window, "resize", onResize);
    if (typeof ResizeObserver === "function") {
      const ro = new ResizeObserver(() => scope.frame(onResize));
      ro.observe(chapter);
      scope.observe(ro);
    }
    scope.listen(window, "beforeprint", () => {
      printing = true;
      forceFlow = true;
      measure();
      renderFinal();
    });
    scope.listen(window, "afterprint", () => {
      printing = false;
      forceFlow = false;
      relayout();
    });
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    return {
      reveal,
      locate,
      refresh() {
        known = `${Math.round(chapter.clientWidth)}x${viewH()}`;
        relayout();
      }
    };
  }

  // components/seedling-tiers-ways-to-help/src/index.js
  var defaults = {
    "eyebrow": "Get involved",
    "heading": "Every gift grows a reader",
    "intro": "Fernhollow is a free reading room for children after school. It runs on small gifts, a few spare hours and neighbours who spread the word.",
    "ways": [
      {
        "name": "Give",
        "line": "Fund books, snacks and story time.",
        "body": "Give once or every month through our donation page.\nEvery gift goes to the reading room — books, snacks, heating and Saturday story time.",
        "cta": {
          "text": "Donate",
          "link": "#"
        }
      },
      {
        "name": "Volunteer",
        "line": "Read with a child for an hour a week.",
        "body": "- Listen to young readers after school\n- Help with homework on Tuesdays\n- Run a Saturday story session\nNo teaching experience needed. We’ll show you the ropes.",
        "cta": {
          "text": "Volunteer with us",
          "link": "#"
        }
      },
      {
        "name": "Fundraise or partner",
        "line": "Bring your class, team or company along.",
        "body": "Host a book swap, a bake sale or a sponsored read. Local businesses can sponsor a term of after-school sessions.",
        "cta": {
          "text": "Start something",
          "link": "#"
        }
      }
    ],
    "tiersLabel": "What a gift can do",
    "tiersIntro": "A few examples of where your gift goes. Every amount helps, and you choose once or monthly on the next page.",
    "calloutLabel": "Your gift",
    "giveCta": {
      "text": "Go to donation page",
      "link": "#"
    },
    "tiers": [
      {
        "amount": "$15",
        "impact": "two new picture books for the lending shelf"
      },
      {
        "amount": "$40",
        "impact": "a month of after-school snacks for the homework club"
      },
      {
        "amount": "$120",
        "impact": "a term of weekly reading sessions for one child"
      }
    ],
    "footnote": "",
    "style": {
      "paper": "#fcf4e6",
      "card": "#f1d9b0",
      "ink": "#1c1f2a",
      "muted": "#585c68",
      "line": "#d6b98c",
      "glow1": "#ffd25a",
      "glow2": "#ff9f8a",
      "glow3": "#9fe0d2",
      "glow4": "#ffa65c",
      "leaf": "#2f8f57",
      "stem": "#7b5536",
      "bloom": "#ff5a7a",
      "soil": "#4b3221",
      "selected": "#ffb3c1",
      "callout": "#ffeeb0",
      "accent": "#c63a26",
      "onAccent": "#ffffff",
      "base": "#fbf7f0",
      "text": "#1f2230",
      "subtle": "#5c606b",
      "rule": "#e3dccd",
      "highlight": "#c63a26",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "primary": "1",
      "featured": "2",
      "lamps": true,
      "density": 1,
      "radius": 16,
      "icon0": "seed",
      "icon1": "hands",
      "icon2": "link",
      "icon3": "basket"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-seedling-tiers-ways-to-help",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 64, "required": true }, { "path": "intro", "maxLength": 220 }, { "path": "ways.0.name", "maxLength": 32, "required": true }, { "path": "ways.0.line", "maxLength": 100 }, { "path": "ways.0.body", "maxLength": 360 }, { "path": "ways.0.cta.text", "maxLength": 24 }, { "path": "ways.1.name", "maxLength": 32, "required": true }, { "path": "ways.1.line", "maxLength": 100 }, { "path": "ways.1.body", "maxLength": 360 }, { "path": "ways.1.cta.text", "maxLength": 24 }, { "path": "ways.2.name", "maxLength": 32, "required": true }, { "path": "ways.2.line", "maxLength": 100 }, { "path": "ways.2.body", "maxLength": 360 }, { "path": "ways.2.cta.text", "maxLength": 24 }, { "path": "tiersLabel", "maxLength": 48 }, { "path": "tiersIntro", "maxLength": 160 }, { "path": "giveCta.text", "maxLength": 24 }, { "path": "calloutLabel", "maxLength": 20 }, { "path": "tiers.0.amount", "maxLength": 16 }, { "path": "tiers.0.impact", "maxLength": 70 }, { "path": "tiers.1.amount", "maxLength": 16 }, { "path": "tiers.1.impact", "maxLength": 70 }, { "path": "tiers.2.amount", "maxLength": 16 }, { "path": "tiers.2.impact", "maxLength": 70 }, { "path": "footnote", "maxLength": 200 }],
    links: [{ "path": "ways.0.cta.link", "maxLength": 300 }, { "path": "ways.1.cta.link", "maxLength": 300 }, { "path": "ways.2.cta.link", "maxLength": 300 }, { "path": "giveCta.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 28 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
