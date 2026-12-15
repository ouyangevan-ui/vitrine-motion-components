/*! steam-stamp-cafe-menu · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SteamStampCafeMenu = (() => {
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

  // components/steam-stamp-cafe-menu/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/steam-stamp-cafe-menu/src/runtime/scope.js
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

  // components/steam-stamp-cafe-menu/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/steam-stamp-cafe-menu/src/runtime/media.js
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

  // components/steam-stamp-cafe-menu/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/steam-stamp-cafe-menu/src/runtime/form.js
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

  // components/steam-stamp-cafe-menu/src/runtime/element.js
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

  // components/steam-stamp-cafe-menu/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var outQuad = (t) => 1 - (1 - t) * (1 - t);
  var inOutQuad = (t) => t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
  var outCubic = (t) => 1 - (1 - t) ** 3;

  // components/steam-stamp-cafe-menu/src/art.js
  var hex = (v) => [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16));
  var mix = (a, b, p) => "#" + hex(a).map((v, i) => Math.round(v * p + hex(b)[i] * (1 - p)).toString(16).padStart(2, "0")).join("");
  var SH = 'fill="#000" fill-opacity=".12"';
  function plate(c, cx, cy, r, well = 28) {
    const rim = mix(c.card, c.tx, 0.92), lip = mix(c.card, c.tx, 0.84);
    return `<circle cx="${cx + 3}" cy="${cy + 7}" r="${r + 1}" ${SH}/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${rim}" stroke="${c.tx}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r - well}" fill="${c.card}" stroke="${lip}" stroke-width="1.5"/>`;
  }
  var berry = (c, x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c.tx}" stroke-width="1.5"/><circle cx="${(x - r * 0.32).toFixed(1)}" cy="${(y - r * 0.34).toFixed(1)}" r="${(r * 0.24).toFixed(1)}" fill="${c.pg}"/><circle cx="${(x + r * 0.22).toFixed(1)}" cy="${(y + r * 0.2).toFixed(1)}" r="${(r * 0.17).toFixed(1)}" fill="${mix(fill, c.tx, 0.45)}"/>`;
  var leaf = (x, y, rx, ry, rot, fill, vein) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="${rx}" ry="${ry}" fill="${fill}"/><path d="M${-rx + 3} 0 H${rx - 3}" stroke="${vein}" stroke-width="1.5" stroke-linecap="round"/></g>`;
  var dots = (list, fill, r) => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("");
  var cubes = (list, fill, s) => list.map(([x, y, a = 0]) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="1.5" fill="${fill}" transform="rotate(${a} ${x} ${y})"/>`).join("");
  function body(k, c) {
    const ink = c.tx;
    if (k === 0) {
      const golden = mix(c.sun, c.d3, 0.7), edge = mix(c.sun, c.d3, 0.42), syrup = mix(c.d3, c.sun, 0.8), butter = mix(c.sun, c.pg, 0.5);
      return plate(c, 200, 200, 172) + `<circle cx="196" cy="218" r="112" ${SH}/><circle cx="190" cy="212" r="110" fill="${edge}" stroke="${ink}" stroke-width="2"/><circle cx="207" cy="203" r="107" fill="${edge}" stroke="${ink}" stroke-width="2"/><circle cx="198" cy="194" r="104" fill="${edge}" stroke="${ink}" stroke-width="2"/><circle cx="198" cy="194" r="94" fill="${golden}"/>` + dots([[150, 160], [236, 236], [168, 248], [250, 170], [214, 140], [140, 214], [262, 214]], mix(golden, c.d3, 0.78), 3.2) + `<path d="M150 178 C 158 146, 210 132, 240 152 C 266 168, 262 208, 238 222 C 230 240, 246 262, 236 270 C 226 276, 218 254, 214 238 C 196 246, 168 244, 158 230 C 146 236, 132 248, 126 240 C 120 230, 144 214, 146 200 C 144 190, 146 184, 150 178 Z" fill="${syrup}" stroke="${mix(syrup, ink, 0.7)}" stroke-width="1.5"/><path d="M166 168 C 184 152, 216 150, 232 164" fill="none" stroke="${mix(syrup, c.pg, 0.45)}" stroke-width="4" stroke-linecap="round"/><g transform="rotate(-12 200 186)"><rect x="176" y="168" width="50" height="40" rx="7" ${SH} transform="translate(3 5)"/><rect x="176" y="166" width="50" height="40" rx="7" fill="${butter}" stroke="${ink}" stroke-width="2"/><path d="M184 174 h22" stroke="${mix(butter, c.pg, 0.35)}" stroke-width="4" stroke-linecap="round"/></g>` + dots([[178, 218], [190, 226], [222, 214], [206, 228], [244, 196], [158, 202], [212, 178], [232, 238], [186, 150], [170, 236]], c.pg, 1.9) + berry(c, 106, 280, 12, c.d4) + berry(c, 128, 298, 11, c.ac) + berry(c, 100, 306, 11, c.d4) + berry(c, 122, 270, 10, c.d4) + berry(c, 146, 316, 10, c.ac) + berry(c, 250, 248, 10, c.d4) + berry(c, 168, 132, 9, c.ac) + leaf(274, 132, 17, 8, -38, c.d1, c.d2) + leaf(290, 146, 15, 7, 24, c.d2, c.d1) + leaf(268, 152, 11, 6, 70, c.d1, c.d2) + `<path d="M282 140 l-18 6" stroke="${c.d2}" stroke-width="2" stroke-linecap="round"/>`;
    }
    if (k === 1) {
      const board = mix(c.d3, c.pg, 0.6), grain = mix(board, ink, 0.8), deep = mix(c.sun, c.d3, 0.35), gold = mix(c.sun, c.d3, 0.6), shine = mix(c.sun, c.pg, 0.5);
      const knotA = mix(c.sun, c.d3, 0.5), crumb = mix(c.sun, c.pg, 0.42);
      return `<g transform="translate(196 206) rotate(45)"><rect x="-19" y="-212" width="38" height="66" rx="14" fill="${board}" stroke="${ink}" stroke-width="2"/><circle cx="0" cy="-194" r="6" fill="${grain}"/></g><circle cx="199" cy="213" r="161" ${SH}/><circle cx="196" cy="206" r="160" fill="${board}" stroke="${ink}" stroke-width="2"/><g fill="none" stroke="${grain}" stroke-width="2" stroke-linecap="round"><path d="M70 160 C 120 140, 180 150, 230 132"/><path d="M58 214 C 120 196, 200 210, 300 186"/><path d="M78 280 C 150 262, 230 276, 326 250"/><path d="M120 330 C 180 318, 240 326, 290 312"/><path d="M128 96 C 170 88, 220 92, 262 84"/></g><g transform="translate(160 172) rotate(-16)"><path d="M-118 34 C -108 -8, -64 -52, 0 -54 C 64 -52, 108 -8, 118 34 C 104 44, 86 30, 74 20 C 52 40, 24 48, 0 48 C -24 48, -52 40, -74 20 C -86 30, -104 44, -118 34 Z" ${SH} transform="translate(4 8)"/><path d="M-118 34 C -108 -8, -64 -52, 0 -54 C 64 -52, 108 -8, 118 34 C 104 44, 86 30, 74 20 C 52 40, 24 48, 0 48 C -24 48, -52 40, -74 20 C -86 30, -104 44, -118 34 Z" fill="${gold}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/><path d="M-36 -46 C -24 -10, -24 20, -30 44 C -10 48, 10 48, 30 44 C 24 20, 24 -10, 36 -46 C 12 -56, -12 -56, -36 -46 Z" fill="${deep}"/><path d="M-96 -2 C -84 4, -80 16, -84 28 M-66 -32 C -50 -12, -50 12, -62 30 M-36 -46 C -24 -10, -24 20, -30 44 M36 -46 C 24 -10, 24 20, 30 44 M66 -32 C 50 -12, 50 12, 62 30 M96 -2 C 84 4, 80 16, 84 28" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round"/><path d="M-14 -42 C -4 -46, 6 -46, 14 -42 M-58 -26 C -54 -30, -48 -32, -44 -32 M44 -32 C 48 -32, 54 -30, 58 -26 M-90 -2 L-82 -8 M82 -8 L90 -2" fill="none" stroke="${shine}" stroke-width="4" stroke-linecap="round"/></g><circle cx="288" cy="262" r="48" ${SH}/><circle cx="284" cy="256" r="46" fill="${mix(knotA, c.d3, 0.75)}" stroke="${ink}" stroke-width="2"/><path d="M284 256 c 10 -10 26 -2 22 12 c -6 18 -34 18 -40 -2 c -8 -24 18 -42 40 -32 c 16 8 24 26 18 42" fill="none" stroke="${ink}" stroke-width="18" stroke-linecap="round"/><path d="M284 256 c 10 -10 26 -2 22 12 c -6 18 -34 18 -40 -2 c -8 -24 18 -42 40 -32 c 16 8 24 26 18 42" fill="none" stroke="${knotA}" stroke-width="13" stroke-linecap="round"/>` + cubes([[268, 232, 12], [298, 238, -8], [312, 266, 20], [276, 282, -14], [256, 258, 6], [292, 292, 30], [318, 244, 0]], c.card, 6) + `<g transform="translate(134 300) rotate(-12)"><path d="M-48 2 A 48 48 0 0 1 48 2 Z" ${SH} transform="translate(2 6)"/><path d="M-48 0 A 48 48 0 0 1 48 0 Z" fill="${crumb}" stroke="${ink}" stroke-width="2"/><path d="M-48 0 H48" stroke="${ink}" stroke-width="2"/><path d="M-4 -4 c 0 -8 12 -8 12 0 c 0 14 -24 14 -24 0 c 0 -22 36 -22 36 0 c 0 26 -48 22 -48 0" fill="none" stroke="${c.d3}" stroke-width="4" stroke-linecap="round" transform="translate(0 -6)"/></g><circle cx="300" cy="150" r="31" ${SH}/><circle cx="296" cy="144" r="30" fill="${c.card}" stroke="${ink}" stroke-width="2"/><circle cx="296" cy="144" r="21" fill="${c.ac}"/><path d="M282 136 a 16 16 0 0 1 14 -10" fill="none" stroke="${c.tint}" stroke-width="4" stroke-linecap="round"/>`;
    }
    if (k === 2) {
      const soup = mix(c.sun, c.tint, 0.55), wall = mix(c.card, ink, 0.9), crouton = mix(c.sun, c.d3, 0.6), bread = mix(c.sun, c.pg, 0.45), crust = mix(c.sun, c.d3, 0.5), steel2 = mix(c.card, ink, 0.8);
      return plate(c, 200, 200, 172) + `<g transform="translate(286 300) rotate(-8)"><path d="M-62 46 L62 46 L62 -66 Z" ${SH} transform="translate(4 6)"/><path d="M-62 46 L62 46 L62 -66 Z" fill="${crust}" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/><path d="M-44 38 L54 38 L54 -48 Z" fill="${bread}"/><path d="M-64 48 q 6 -14 16 -10 q 4 -14 16 -12 q 4 -14 16 -12 q 4 -14 16 -12 q 4 -14 16 -12 q 4 -14 16 -12 q 4 -14 16 -12 q 2 -12 12 -14 q -2 -12 4 -18" fill="none" stroke="${c.d1}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M-60 44 L62 -64" stroke="${c.tint}" stroke-width="6" stroke-linecap="round"/><path d="M-60 44 L62 -64" stroke="${ink}" stroke-width="1.5"/></g><circle cx="186" cy="198" r="120" ${SH}/><circle cx="180" cy="190" r="118" fill="${c.card}" stroke="${ink}" stroke-width="2"/><circle cx="180" cy="190" r="102" fill="${wall}"/><circle cx="180" cy="192" r="96" fill="${soup}"/><path d="M180 190 c 8 -6 18 2 14 12 c -6 14 -30 12 -34 -4 c -6 -22 22 -36 40 -26 c 22 12 22 44 2 58 c -22 16 -62 6 -70 -22" fill="none" stroke="${c.pg}" stroke-width="7" stroke-linecap="round"/>` + leaf(130, 156, 6, 3, 30, c.d1, c.d2) + leaf(222, 146, 6, 3, -40, c.d2, c.d1) + leaf(236, 224, 5, 3, 70, c.d1, c.d2) + leaf(140, 236, 6, 3, -20, c.d2, c.d1) + leaf(196, 126, 5, 2.5, 10, c.d1, c.d2) + leaf(118, 196, 5, 2.5, 80, c.d2, c.d1) + leaf(214, 252, 5, 2.5, -60, c.d1, c.d2) + `<g stroke="${ink}" stroke-width="1.5">` + cubes([[150, 128, 14], [244, 184, -10], [118, 214, 20], [204, 266, 6]], crouton, 15) + `</g><g transform="rotate(-28 230 160)"><rect x="236" y="154" width="112" height="12" rx="6" fill="${steel2}" stroke="${ink}" stroke-width="1.5"/><ellipse cx="226" cy="160" rx="28" ry="19" fill="${steel2}" stroke="${ink}" stroke-width="1.5"/><ellipse cx="222" cy="156" rx="14" ry="7" fill="${mix(steel2, c.pg, 0.4)}"/></g>`;
    }
    const coffee = mix(c.d3, c.pg, 0.65), crema = mix(coffee, c.sun, 0.7), rim = mix(c.card, ink, 0.92), steel = mix(c.card, ink, 0.8);
    const juice = c.sun, peel = mix(c.sun, c.d3, 0.6), glass = mix(c.sun, c.pg, 0.32);
    return `<circle cx="172" cy="232" r="147" ${SH}/><circle cx="168" cy="224" r="146" fill="${rim}" stroke="${ink}" stroke-width="2"/><circle cx="168" cy="224" r="104" fill="${c.card}" stroke="${mix(c.card, ink, 0.84)}" stroke-width="1.5"/><g transform="rotate(62 70 300)"><rect x="70" y="295" width="74" height="10" rx="5" fill="${steel}" stroke="${ink}" stroke-width="1.5"/><ellipse cx="62" cy="300" rx="16" ry="11" fill="${steel}" stroke="${ink}" stroke-width="1.5"/></g><g transform="rotate(14 250 318)"><rect x="234" y="306" width="26" height="26" rx="4" ${SH} transform="translate(2 4)"/><rect x="234" y="302" width="26" height="26" rx="4" fill="${c.card}" stroke="${ink}" stroke-width="1.5"/><path d="M240 308 h10" stroke="${c.pg}" stroke-width="3" stroke-linecap="round"/></g><rect x="236" y="208" width="54" height="30" rx="15" fill="${c.card}" stroke="${ink}" stroke-width="2"/><circle cx="172" cy="230" r="90" ${SH}/><circle cx="168" cy="224" r="88" fill="${c.card}" stroke="${ink}" stroke-width="2.5"/><circle cx="168" cy="224" r="73" fill="${coffee}"/><circle cx="168" cy="224" r="73" fill="none" stroke="${crema}" stroke-width="5"/><path d="M168 168 C 120 190, 122 252, 168 282 C 214 252, 216 190, 168 168 Z" fill="${c.pg}"/><path d="M168 176 V 290 M168 196 q -18 -2 -26 -12 M168 196 q 18 -2 26 -12 M168 218 q -26 -2 -36 -14 M168 218 q 26 -2 36 -14 M168 242 q -24 0 -34 -12 M168 242 q 24 0 34 -12 M168 264 q -16 0 -22 -8 M168 264 q 16 0 22 -8" fill="none" stroke="${coffee}" stroke-width="3" stroke-linecap="round"/><circle cx="334" cy="108" r="52" ${SH}/><circle cx="330" cy="100" r="50" fill="${glass}" stroke="${ink}" stroke-width="2.5"/><circle cx="330" cy="100" r="40" fill="${juice}"/>` + dots([[314, 92], [338, 118], [344, 86], [320, 116], [306, 108], [350, 104]], peel, 2.4) + `<path d="M300 132 L 286 24" stroke="${ink}" stroke-width="12" stroke-linecap="round"/><path d="M300 132 L 286 24" stroke="${c.d4}" stroke-width="8" stroke-linecap="round"/><g transform="translate(360 70)"><circle r="24" fill="${peel}" stroke="${ink}" stroke-width="2"/><circle r="18" fill="${mix(c.sun, c.pg, 0.8)}"/><path d="M0 -18 V18 M-18 0 H18 M-12.7 -12.7 L12.7 12.7 M12.7 -12.7 L-12.7 12.7" stroke="${peel}" stroke-width="2"/></g>`;
  }
  var ART_W = 400;
  var ART_H = 400;
  function art(k, c, className = "") {
    return `<svg${className ? ` class="${className}"` : ""} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ART_W} ${ART_H}" width="${ART_W}" height="${ART_H}" aria-hidden="true" focusable="false">${body(k, c)}</svg>`;
  }
  var PIECES = {
    fork: '<path d="M6 0 V36 M12 0 V36 M18 0 V36 M2 0 V40 Q2 54 9 58 V150 Q9 158 12 158 Q15 158 15 150 V58 Q22 54 22 40 V0"/>',
    knife: '<path d="M8 0 Q20 10 20 40 V84 H8 Z M7 84 H17 V150 Q17 158 12 158 Q7 158 7 150 Z"/>',
    butter: '<path d="M6 0 Q20 0 20 22 V70 H6 Z M7 70 H17 V136 Q17 144 12 144 Q7 144 7 136 Z"/>',
    spoon: '<path d="M12 0 C 22 0 24 14 24 24 C 24 38 16 46 14 50 V150 Q14 158 12 158 Q10 158 10 150 V50 C 8 46 0 38 0 24 C 0 14 2 0 12 0 Z"/>',
    tea: '<path d="M12 22 C 19 22 21 32 21 38 C 21 47 15 52 14 55 V130 Q14 136 12 136 Q10 136 10 130 V55 C 9 52 3 47 3 38 C 3 32 5 22 12 22 Z"/>'
  };
  var TABLE_SET = [["fork", "knife"], [null, "butter"], ["fork", "spoon"], [null, "tea"]];
  function cutlery(kind, c) {
    if (!kind) return "";
    const fill = mix(c.card, c.tx, 0.82);
    return `<svg viewBox="0 0 24 160" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><g fill="${fill}" stroke="${c.tx}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round">${PIECES[kind]}</g></svg>`;
  }
  function napkin(c) {
    return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="M4 8 L96 4 L8 96 Z" fill="${c.sun}" stroke="${c.tx}" stroke-width="1.5" stroke-linejoin="round"/><path d="M22 12 L14 78" stroke="${c.tint}" stroke-width="7"/><path d="M4 8 L60 40" stroke="${mix(c.sun, c.tx, 0.7)}" stroke-width="1.2" fill="none"/></svg>`;
  }

  // components/steam-stamp-cafe-menu/src/effect.js
  var SECTIONS = 4;
  var DIETS = 4;
  var MAX_ITEMS = 12;
  var SPANS = [["head", 0, 0.53], ["menu", 0.53, 3.59], ["leave", 3.59, 3.82]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { menu: ["menu", 0.02], filtered: ["menu", 0.02], "filter-none": ["menu", 0.48], "dish-hover": ["menu", 0.05] };
  var STAMP_MS = 260;
  var RING_MS = 320;
  var HEAD_STAMP_AT = 200;
  var HEAD_STAMP_STEP = 80;
  var MATCH_MS = 380;
  var MATCH_STEP = 30;
  var UNMATCH_MS = 260;
  var PRESS_MS = 180;
  var CHIP_PRESS_MS = 200;
  var FLASH_MS = 120;
  var NOMATCH_MS = 240;
  var POLL = 150;
  var STALL = 100;
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var STAMP_EASE = "cubic-bezier(.3,1.4,.5,1)";
  var ANGLES = [-6, 4, -3, 5];
  var MAX_CHIPS = 4;
  var seg = (v, a, b) => clamp((v - a) / (b - a));
  var q3 = (v) => Math.round(v * 1e3) / 1e3;
  var q1 = (v) => Math.round(v * 10) / 10;
  var P_FULL = 0.85;
  var DEF = {
    paper: "#fbf7ef",
    ink: "#1d2742",
    muted: "#4f5a73",
    faded: "#686e82",
    accent: "#2c5aa0",
    card: "#ffffff",
    table: "#2b4f8e",
    line: "#e4ddcd",
    line2: "#b9c3d6",
    tint: "#fde3e6",
    sun: "#f6d35b",
    diet1: "#4d7a28",
    diet2: "#276650",
    diet3: "#9a5716",
    diet4: "#2b689a",
    onDiet: "#ffffff",
    base: "#f6f3ee",
    text: "#1d1f24",
    subtle: "#5b5f69",
    rule: "#dedad2",
    highlight: "#b04a2f",
    surface: "#ffffff"
  };
  var rgbOf = (value) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const hex2 = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
    return [0, 2, 4].map((i) => parseInt(hex2.slice(i, i + 2), 16));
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
  var pushTo = (colour, end, ok) => {
    if (ok(colour)) return colour;
    if (!ok(end)) return end;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (ok(mixRgb(end, colour, mid))) hi = mid;
      else lo = mid;
    }
    return mixRgb(end, colour, hi);
  };
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  var fitGround = (bg, toward, pairs) => {
    const ok = (c) => pairs.every(([fg, min]) => contrast(fg, c) >= min);
    if (ok(bg)) return bg;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (ok(mixRgb(toward, bg, mid))) hi = mid;
      else lo = mid;
    }
    return mixRgb(toward, bg, hi);
  };
  var justAbove = (tx, pg, min) => {
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (contrast(mixRgb(tx, pg, mid), pg) >= min) hi = mid;
      else lo = mid;
    }
    return mixRgb(tx, pg, hi);
  };
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const theme = palette === "theme";
    let pg, tx, mu, fd, acc, cd, ln, l2, tn, sn, tb;
    if (theme) {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      fd = justAbove(tx, pg, 4.5);
      if (contrast(mu, fd) < 1.18) mu = mixRgb(tx, fd, 0.45);
      acc = get("highlight");
      const surface = get("surface");
      cd = contrast(surface, pg) >= 1.04 ? surface : mixRgb(away(pg), pg, 0.06);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
      l2 = mixRgb(tx, pg, 0.32);
      tn = mixRgb(acc, pg, 0.14);
      sn = mixRgb(acc, pg, 0.35);
      const user = rgbOf(style.table);
      const darker = luminance(pg) <= luminance(tx) ? pg : tx, lighter = darker === pg ? tx : pg;
      if (user && hexOf(user) !== DEF.table && contrast(user, pg) >= 1.25 && contrast(user, rgbOf(style.paper) || pg) >= 1.1) tb = user;
      else {
        tb = pushTo(mixRgb(acc, darker, 0.65), mixRgb(darker, BLACK, 0.6), (c) => contrast(lighter, c) >= 3.2);
        if (contrast(tb, pg) < 1.25) {
          const back = pushTo(tb, acc, (c) => contrast(c, pg) >= 1.25);
          if (contrast(lighter, back) >= 3) tb = back;
        }
      }
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("base"), get("text")]), pg, 7);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const faded = get("faded");
      fd = contrast(faded, pg) >= 4.5 && sameSide(faded, pg, tx) && contrast(faded, pg) < contrast(tx, pg) ? faded : justAbove(tx, pg, 4.5);
      acc = get("accent");
      cd = get("card");
      const line = get("line"), line2 = get("line2");
      ln = within(line, pg, 1.05, 2.6) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
      l2 = within(line2, pg, 1.3, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.32);
      const tint = get("tint"), sun = get("sun");
      tn = sameSide(tint, tx, pg) ? tint : mixRgb(acc, pg, 0.14);
      sn = sameSide(sun, tx, pg) ? sun : mixRgb(acc, pg, 0.35);
      tb = get("table");
      if (contrast(tb, pg) < 1.25) tb = pushTo(tb, tx, (c) => contrast(pg, c) >= 3.2);
    }
    mu = lift(mu, pg, 4.5);
    fd = lift(fd, pg, 4.5);
    const ag = lift(acc, pg, 3);
    let ac = lift(acc, pg, 4.5);
    if (theme && contrast(ac, pg) < 4.5) ac = tx;
    if (contrast(tn, pg) < 1.08) tn = mixRgb(ag, pg, 0.18);
    if (contrast(sn, pg) < 1.25) sn = mixRgb(ag, pg, 0.4);
    tn = fitGround(tn, pg, [[tx, 7], [mu, 4.5], [ac, 4.5]]);
    sn = fitGround(sn, pg, [[tx, 4.5]]);
    const raw = [1, 2, 3, 4].map((n) => get(`diet${n}`));
    const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const distinct = raw.every((d, i) => raw.every((e, j) => i === j || gap(d, e) >= 28));
    const diets = distinct ? raw.map((d) => lift(d, pg, 3)) : [3, 4.5, 6.5, 9].map((min) => lift(raw[0], pg, Math.min(min, contrast(away(pg), pg) - 0.2)));
    const pool = [theme ? WHITE : get("onDiet"), WHITE, tx, pg];
    const shared = pool.find((c) => diets.every((d) => contrast(c, d) >= 4.5));
    const onDiets = diets.map((d) => shared || lift(best(d, pool), d, 4.5));
    const bf = lift(best(tx, [pg, theme ? get("base") : get("paper")]), tx, 4.5);
    const hb = lift(best(ag, [pg, tx]), ag, 4.5);
    const lighterOf = luminance(pg) >= luminance(tx) ? pg : tx;
    const st = lift(theme ? lighterOf : contrast(pg, tb) >= contrast(tx, tb) ? pg : tx, tb, 3);
    const mt = mixRgb(st, tb, 0.12), nm = mixRgb(st, tb, 0.3);
    const out = { pg, tx, mu, fd, ac, ag, cd, ln, l2, tn, sn, bf, hb, tb, st, mt, nm };
    diets.forEach((d, i) => {
      out[`d${i + 1}`] = d;
      out[`o${i + 1}`] = onDiets[i];
    });
    for (const key of Object.keys(out)) out[key] = hexOf(out[key]);
    return out;
  }
  var artColours = (plan) => ({ pg: plan.pg, tx: plan.tx, ac: plan.ag, sun: plan.sn, tint: plan.tn, d1: plan.d1, d2: plan.d2, d3: plan.d3, d4: plan.d4, card: plan.cd, l2: plan.l2, ln: plan.ln });
  var BRAND_ART = JSON.stringify(artColours(colourPlan(DEF, "brand")));
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var HAND = 'var(--chapter-font-hand, "Ink Free", "Segoe Print", "Bradley Hand", "Noteworthy", "Chalkboard SE", cursive)';
  var LAND = "var(--land,1)";
  var SET = "var(--set,1)";
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};text-align:left;
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(20px,6cqi,96px);
  border:0 solid var(--paper);border-left-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--faded);
  outline:0 solid var(--accent);text-decoration-color:var(--card);caret-color:var(--line)}
.chapter.narrow{padding-inline:16px}
.chapter.narrow.n360{padding-inline:20px}
.wrap{max-inline-size:1280px;margin:0 auto;border:0 solid var(--line2);border-left-color:var(--tint);border-right-color:var(--sun);border-bottom-color:var(--diet1);
  outline:0 solid var(--diet2);text-decoration-color:var(--diet3);caret-color:var(--diet4)}
.head{border:0 solid var(--onDiet);border-left-color:var(--base);border-right-color:var(--text);border-bottom-color:var(--subtle);
  outline:0 solid var(--rule);text-decoration-color:var(--highlight);caret-color:var(--surface)}
.menu{border:0 solid var(--table)}
.htop{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px;align-items:end}
.hl{grid-column:1 / span 7;min-inline-size:0}
.hr{grid-column:8 / span 5;min-inline-size:0;padding-bottom:10px}
.narrow .htop{display:block}
.narrow .hr{margin-top:18px;padding:0}
.eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 16px;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-ac);overflow-wrap:anywhere}
.edot{flex:none;inline-size:10px;block-size:10px;border-radius:50%;background:var(--k-d1)}
.heading{margin:0;font:400 clamp(44px,5.4cqi,80px)/1.02 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.narrow .heading{font-size:40px;line-height:1.05}
.intro{margin:0;max-inline-size:560px;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .intro{font-size:16px}
.hours{display:flex;align-items:baseline;gap:9px;margin:14px 0 0;font:500 13px/1.45 ${MONO};color:var(--k-tx);overflow-wrap:anywhere}
.hours:first-child{margin-top:0}
.narrow .hours{font-size:12px}
.hdot{flex:none;inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-ag);transform:translateY(-1px)}
.fbar{display:flex;flex-wrap:wrap;align-items:center;gap:12px 10px;margin-top:calc(40px * var(--k-d));padding-top:18px;border-top:1px solid var(--k-ln)}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.flabel{margin-right:4px;font:500 11px/1.3 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:var(--k-mu)}
.fgroup{display:flex;flex-wrap:wrap;gap:10px}
.fb{display:inline-flex;align-items:center;gap:8px;block-size:40px;margin:0;padding:0 14px 0 6px;box-sizing:border-box;border:1.5px solid var(--k-l2);border-radius:999px;
  background:var(--k-pg);color:var(--k-tx);font:500 14px/1 ${BODY};cursor:pointer;-webkit-tap-highlight-color:transparent;
  transition:background-color .16s,color .16s,border-color .16s}
.narrow .fb{block-size:44px}
.fb:focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.fb[aria-checked="true"]{background:var(--k-tx);border-color:var(--k-tx);color:var(--k-bf)}
.fb[aria-checked="true"] .fchip{box-shadow:0 0 0 2px var(--k-pg)}
.fchip{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;inline-size:28px;block-size:28px;border-radius:50%;
  font:600 11px/1 ${MONO};text-transform:uppercase;letter-spacing:.02em}
.fchip::after{content:"";position:absolute;inset:-1.5px;border-radius:50%;border:1.5px solid var(--cr,currentColor);opacity:0;pointer-events:none}
.fchip.all{box-sizing:border-box;border:1.5px solid currentColor;font-size:12px}
.fl{white-space:nowrap}
.fcount{flex:1 0 auto;text-align:right;font:500 13px/1.3 ${MONO};white-space:nowrap}
.fcount.wrapped{text-align:left}
.fnum{font-variant-numeric:tabular-nums;color:var(--k-tx)}
.fnoun{color:var(--k-fd)}
.sr{position:absolute;left:-9999px;top:auto;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.menu{margin-top:calc(56px * var(--k-d))}
.cdiv{position:relative;block-size:1px;margin:calc(56px * var(--k-d)) 0;background:var(--k-ln)}
.cdiv::before{content:"";position:absolute;left:0;top:-2.5px;inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-l2)}
.cgrid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:40px}
.cright{grid-column:6 / span 7;grid-row:1;min-inline-size:0}
.track{grid-column:1 / span 5;grid-row:1;align-self:stretch;min-inline-size:0;max-block-size:var(--k-tmax,none)}
.mirror .cright{grid-column:1 / span 7}
.mirror .track{grid-column:8 / span 5}
.narrow .cgrid{display:flex;flex-direction:column}
.narrow .cright{display:contents}
.narrow .ctop{order:1}
.narrow .track{order:2;margin-top:16px;max-block-size:none}
.narrow .list{order:3}
.ctitle{margin:0;font:400 clamp(32px,3.2cqi,48px)/1.05 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.narrow .ctitle{font-size:32px}
.cnote{margin:10px 0 0;max-inline-size:52ch;font:400 15px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.nox{display:grid;grid-template-rows:0fr;overflow:hidden;clip-path:inset(0 0 100% 0);transition:grid-template-rows .24s ${EASE},clip-path .24s ${EASE}}
.empty .nox{grid-template-rows:1fr;clip-path:inset(0)}
.noi{min-block-size:0;overflow:hidden}
.nop{display:flex;align-items:flex-start;gap:10px;margin:0;padding-top:10px;font:italic 400 0px/0 ${BODY};color:var(--k-tx)}
.empty .nop{font-size:14px;line-height:1.45}
.noc{display:inline-flex;align-items:center;justify-content:center;flex:none;inline-size:22px;block-size:22px;box-sizing:border-box;border-radius:50%;
  border:1.5px solid var(--k-fd);color:var(--k-fd);font:600 12px/1 ${MONO};font-style:normal}
.list{margin-top:calc(22px * var(--k-d))}
.narrow .list{margin-top:20px}
.list.one{max-inline-size:640px}
.sizes{display:flex;justify-content:flex-end;margin:0 0 4px;padding:0 14px;font:500 11px/1.3 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:var(--k-fd)}
.dishes{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:minmax(0,1fr);gap:calc(10px * var(--k-d)) 40px}
.dishes.two{grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:28px}
.dishes.two .dish{padding-inline:12px}
.dishes.two.tight{column-gap:24px}
.dishes.two.tight .dish{padding-inline:10px}
.dishes.two.tight .price{font-size:26px}
.dish{position:relative;isolation:isolate;margin:0;padding:calc(12px * var(--k-d)) 14px;border-radius:var(--k-rm);min-inline-size:0}
.mbg{position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--k-tn);clip-path:circle(0px at 0 0);pointer-events:none}
.l1{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:16px;align-items:baseline}
.l1.np{grid-template-columns:minmax(0,1fr)}
.nw{min-inline-size:0;font:600 17px/1.3 ${BODY}}
.dname{color:var(--k-tx);overflow-wrap:anywhere;transition:color .22s}
.tags{display:inline-block;max-inline-size:100%;margin-left:4px;font:600 9.5px/22px ${MONO};text-transform:uppercase;white-space:normal;vertical-align:2px}
.chip{position:relative;display:inline-flex;align-items:center;justify-content:center;min-inline-size:22px;block-size:22px;padding:0 4px;box-sizing:border-box;border-radius:11px;white-space:nowrap;
  vertical-align:middle;letter-spacing:0;background:var(--cb);color:var(--ct);transform:rotate(var(--ca,var(--r))) scale(var(--cs,1));
  transition:background-color .22s,color .22s,box-shadow .22s}
.chip.other{background:transparent;color:var(--k-tx);box-shadow:inset 0 0 0 1.5px var(--k-tx)}
.chip::after{content:"";position:absolute;inset:-1.5px;border-radius:12.5px;border:1.5px solid var(--cr);opacity:var(--ro,0);transform:scale(var(--rs,1));pointer-events:none}
.chip.over{min-inline-size:0;inline-size:0;block-size:0;padding:0;overflow:hidden;clip-path:inset(50%);border:0;box-shadow:none}
.hv .dish:hover .chip,.dish.hov .chip{transform:translateY(-1px) rotate(0deg);transition:transform .18s ${EASE},background-color .22s,color .22s,box-shadow .22s}
.pw{position:relative;display:inline-block;justify-self:end}
.price{display:block;font:400 30px/1 ${HAND};font-variant-numeric:tabular-nums;color:var(--k-ac);white-space:nowrap;text-align:right;padding:0 .06em;transition:color .22s}
.narrow .price{font-size:26px}
.go .price{clip-path:polygon(-30% 0,calc(var(--wx,114) * 1%) 0,calc((var(--wx,114) - 14) * 1%) 100%,-30% 100%)}
.go .w1 .price{clip-path:none}
.nib{position:absolute;left:calc((var(--wx,114) - 9.8) * 1%);top:70%;inline-size:7px;block-size:7px;border-radius:50%;background:var(--k-ac);
  transform:translate(-50%,-50%) scale(var(--ns,1));opacity:var(--no,0);pointer-events:none}
.ul{position:absolute;left:-5px;bottom:-11px;inline-size:calc(100% + 10px);block-size:10px;overflow:visible;pointer-events:none;
  clip-path:inset(0 calc((1 - var(--uv,1)) * 100%) 0 0)}
.ul path{fill:none;stroke:var(--k-ac);stroke-width:2px;stroke-linecap:round;vector-effect:non-scaling-stroke;transition:stroke-width .16s,stroke .22s}
.hv .dish:hover .ul path,.dish.hov .ul path{stroke-width:3px}
.desc{margin:6px 0 0;font:400 15px/1.45 ${BODY};color:var(--k-mu);overflow-wrap:anywhere;transition:color .22s}
.narrow .desc{font-size:14px}
.badge{position:relative;isolation:isolate;display:inline-flex;align-items:center;block-size:22px;margin-top:8px;padding:0 8px 0 13px;
  font:400 15px/1 ${HAND};color:var(--k-tx);white-space:nowrap;transform-origin:right center;
  transform:translateY(calc(-3px * (1 - var(--bt,1)))) rotate(calc(-8deg + 6deg * var(--bt,1)))}
.badge::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--k-sn);clip-path:polygon(0 0,100% 0,100% 100%,0 100%,6px 50%)}
.dim .dname,.dim .desc,.dim .price{color:var(--k-fd)}
.dim .ul path{stroke:var(--k-fd)}
.dim .chip,.dim .chip.other{background:var(--k-pg);color:var(--k-fd);box-shadow:inset 0 0 0 1.5px var(--k-fd)}
.table{position:relative;inline-size:100%;block-size:var(--k-th,560px);box-sizing:border-box;border-radius:var(--k-r);overflow:hidden;isolation:isolate;background:var(--k-tb)}
.chapter:not(.narrow):not(.still) .table{position:sticky;top:var(--k-stk,48px)}
.tnum{position:absolute;left:22px;top:14px;overflow:hidden;font:400 72px/1 ${DISPLAY};color:var(--k-nm);font-variant-numeric:tabular-nums;pointer-events:none}
.narrow .tnum{left:16px;top:10px;font-size:52px}
.tnum>span{display:block;transform:translateY(calc(24px * (1 - ${SET})))}
.mat{position:absolute;left:50%;top:var(--k-pcy);inline-size:calc(var(--k-u) * .76);aspect-ratio:1;border-radius:50%;background:var(--k-mt);
  transform:translate(-50%,-50%) scale(calc(.86 + .14 * ${SET}))}
.cut{position:absolute;top:var(--k-pcy);inline-size:calc(var(--k-u) * .09);block-size:calc(var(--k-u) * .6);pointer-events:none}
.cut>svg,.nap>svg{display:block;inline-size:100%;block-size:100%}
.cut.l{left:calc(50% - var(--k-u) * .435);transform:translate(-50%,-50%) translateX(calc(-48px * (1 - ${SET}))) rotate(calc(-6deg * (1 - ${SET})))}
.cut.r{left:calc(50% + var(--k-u) * .435);transform:translate(-50%,-50%) translateX(calc(48px * (1 - ${SET}))) rotate(calc(6deg * (1 - ${SET})))}
.nap{position:absolute;left:calc(50% - var(--k-u) * .52);top:calc(var(--k-pcy) + var(--k-u) * .1);inline-size:calc(var(--k-u) * .28);aspect-ratio:1;
  transform-origin:30% 30%;transform:rotate(calc(-10deg + 7deg * ${SET}));pointer-events:none}
.shade{position:absolute;left:50%;top:var(--k-pcy);inline-size:calc(var(--k-u) * .6);aspect-ratio:1;border-radius:50%;background:rgb(0 0 0 / .3);filter:blur(18px);
  transform:translate(-50%,-50%) translateY(calc(46px - 36px * ${LAND})) scale(calc(1.25 - .25 * ${LAND}));opacity:calc(.25 + .3 * ${LAND});pointer-events:none}
.dishon{position:absolute;left:50%;top:var(--k-pcy);inline-size:calc(var(--k-u) * .7);aspect-ratio:1;
  transform:translate(-50%,-50%) translateY(calc(var(--k-th) * -.62 * (1 - ${LAND}))) rotate(calc(var(--k-tilt,-12deg) * (1 - ${LAND}))) scale(calc((1.14 - .14 * ${LAND}) * var(--sq,1)));
  transition:filter .24s}
.photo .shade,.photo .dishon{top:var(--k-ccy);inline-size:var(--k-cw);aspect-ratio:4 / 5;border-radius:var(--k-rc)}
.photo .dishon{--k-tilt:-4deg;box-sizing:border-box;padding:8px;background:var(--k-cd)}
.dishon>.ph{position:absolute;inset:0;inline-size:100%;block-size:100%}
.photo .dishon>.ph{inset:8px;inline-size:auto;block-size:auto;border-radius:var(--k-ri);overflow:hidden}
.ph>img,.ph>video,.ph>.art{display:block;inline-size:100%;block-size:100%}
.ph>.art{position:absolute;inset:0;pointer-events:none}
.empty .dishon{filter:grayscale(.6)}
.steam{position:absolute;left:50%;top:0;overflow:visible;pointer-events:none;z-index:2;
  transform:translate(-50%,0) translateY(calc(var(--k-th) * var(--sy,-.12)));opacity:var(--so,1)}
.steam path{fill:none;stroke:var(--k-st);stroke-width:var(--sw,6px);stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0}
.steam path:nth-child(1){stroke-dashoffset:var(--d0,0);transform:translateX(var(--x0,0px))}
.steam path:nth-child(2){stroke-dashoffset:var(--d1,0);transform:translateX(var(--x1,0px))}
.steam path:nth-child(3){stroke-dashoffset:var(--d2,0);transform:translateX(var(--x2,0px))}
.foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px;margin-top:calc(72px * var(--k-d));padding-top:28px;border-top:1px solid var(--k-ln)}
.fnote{flex:1 1 360px;margin:0;max-inline-size:620px;font:400 15px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.btns{display:flex;flex-wrap:wrap;align-items:center;gap:16px 24px}
.cta{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-block-size:48px;padding:12px 24px;box-sizing:border-box;border-radius:var(--k-rb);
  background:var(--k-tx);color:var(--k-bf);font:600 15px/1.2 ${BODY};text-decoration:none;transition:background-color .2s,color .2s,transform .12s}
.cta svg{flex:none;inline-size:14px;block-size:14px;transition:transform .2s ${EASE}}
a.cta:hover,a.cta:focus-visible{background:var(--k-ag);color:var(--k-hb)}
a.cta:hover svg,a.cta:focus-visible svg{transform:translateX(3px)}
a.cta:active{transform:scale(.98)}
.cta2{display:inline-block;padding:4px 0;font:600 15px/1.2 ${BODY};color:var(--k-tx);text-decoration:underline;text-decoration-color:var(--k-ag);
  text-decoration-thickness:1.5px;text-underline-offset:5px;transition:text-decoration-thickness .16s}
a.cta2:hover,a.cta2:focus-visible{text-decoration-thickness:3px}
.root :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.narrow .foot{flex-direction:column;align-items:stretch}
.narrow .fnote{flex:none}
.narrow .btns{flex-direction:column;align-items:stretch}
.narrow .cta{inline-size:100%}
.narrow .cta2{align-self:flex-start}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
@media print{.table{position:static!important}
  .table,.pw,.chip,.badge{--land:1!important;--set:1!important;--sq:1!important;--sy:-.12!important;--so:1!important;--sw:6px!important;--d0:0!important;--d1:0!important;--d2:0!important;
    --x0:0px!important;--x1:0px!important;--x2:0px!important;--wx:114!important;--uv:1!important;--no:0!important;--cs:1!important;--ca:var(--r)!important;--rs:1!important;--ro:0!important;--bt:1!important}
  .go .price{clip-path:none!important}}
`;
  var ARROW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h9M7.5 3.2 11.3 7l-3.8 3.8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var UNDERLINE = '<svg class="ul" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M1 7.6 C 30 8.6, 64 5.8, 99 2.4"/></svg>';
  function wisps(W, H) {
    const out = [];
    [[0.27, 0.16, 1], [0.5, 0.03, -1], [0.73, 0.12, 1]].forEach(([fx, ft, dir]) => {
      const x = fx * W, a = W * 0.085 * dir, y0 = H - 4, y3 = ft * H + 4, span = y0 - y3;
      out.push(`M${q1(x)} ${q1(y0)} C ${q1(x - a)} ${q1(y0 - span * 0.24)}, ${q1(x + a)} ${q1(y0 - span * 0.42)}, ${q1(x)} ${q1(y0 - span * 0.56)} S ${q1(x - a * 0.9)} ${q1(y0 - span * 0.86)}, ${q1(x + a * 0.25)} ${q1(y3)}`);
    });
    return out;
  }
  var filled = (value) => String(value ?? "").trim().length > 0;
  var played = /* @__PURE__ */ new WeakMap();
  var defaultMediaSrc = (k) => new URL(`./media/section-${k + 1}.svg`, __vtScriptUrl).href;
  var uid = 0;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const go = !still && !lite;
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 20, 0, 28);
    const filterOn = motion.filter !== false;
    const steamOn = motion.steam !== false;
    const mirror = motion.mirror === true;
    const hostW = () => host.getBoundingClientRect().width || window.innerWidth;
    const narrow = hostW() < 760;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `ss${++uid}`;
    const plan = colourPlan(config.style, palette);
    const artC = artColours(plan);
    const artDiffers = JSON.stringify(artC) !== BRAND_ART;
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    for (const [cls, on] of [["narrow", narrow], ["n360", narrow && hostW() >= 360], ["still", still], ["lite", lite], ["go", go], ["mirror", mirror], ["hv", hoverable]]) chapter.classList.toggle(cls, on);
    const vars = { "--k-d": String(density), "--k-r": `${radius}px`, "--k-ri": `${Math.max(0, radius - 14)}px`, "--k-rc": `${Math.max(0, radius - 6)}px`, "--k-rm": `${Math.round(radius * 0.6)}px`, "--k-rb": radius >= 20 ? "999px" : `${radius}px` };
    for (const [key, value] of Object.entries(plan)) vars[`--k-${key}`] = value;
    for (const [key, value] of Object.entries(vars)) chapter.style.setProperty(key, value);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const stash = (path) => {
      const box = hidden(make("span", "stash"));
      box.append(ctx.text("span", "", path));
      return box;
    };
    if (filled(config.a11y?.filter)) chapter.append(stash("a11y.filter"));
    const diets = [];
    for (let i = 0; i < DIETS; i++) {
      const d = config.diets?.[i] || {};
      if (filled(d.code) && filled(d.label)) diets.push({ i, code: String(d.code).trim().toLowerCase(), label: String(d.label).trim() });
    }
    const dietOf = (token) => diets.find((d) => d.code === token.toLowerCase()) || null;
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const htop = make("div", "htop"), hl = make("div", "hl");
    if (filled(config.eyebrow)) {
      const p = make("p", "eyebrow");
      p.append(hidden(make("span", "edot")), ctx.text("span", "", "eyebrow"));
      hl.append(p);
    }
    const heading = ctx.text("h2", "heading", "heading");
    heading.id = `${id}-h`;
    hl.append(heading);
    htop.append(hl);
    if (filled(config.intro) || filled(config.hours)) {
      const hr = make("div", "hr");
      if (filled(config.intro)) hr.append(ctx.text("p", "intro", "intro"));
      if (filled(config.hours)) {
        const p = make("p", "hours");
        p.append(hidden(make("span", "hdot")), ctx.text("span", "", "hours"));
        hr.append(p);
      }
      htop.append(hr);
    }
    head.append(htop);
    const opts = [];
    let fbar = null, fnum = null, fcount = null, live = null;
    const hasAll = filled(config.allLabel);
    const noun = String(config.countNoun ?? "").trim();
    if (filterOn && diets.length) {
      fbar = make("div", "fbar");
      const group = make("div", "fgroup");
      group.setAttribute("role", "radiogroup");
      if (filled(config.filterLabel)) {
        const fl = ctx.text("span", "flabel", "filterLabel");
        fl.id = `${id}-fl`;
        fbar.append(fl);
        group.setAttribute("aria-labelledby", fl.id);
      } else if (filled(config.a11y?.filter)) group.setAttribute("aria-label", String(config.a11y.filter).trim());
      const addOpt = (diet) => {
        const btn = make("button", "fb");
        btn.type = "button";
        btn.setAttribute("role", "radio");
        const chip = make("span", diet ? "fchip" : "fchip all");
        let fl;
        if (diet) {
          chip.style.background = `var(--k-d${diet.i + 1})`;
          chip.style.color = `var(--k-o${diet.i + 1})`;
          chip.style.setProperty("--cr", `var(--k-d${diet.i + 1})`);
          chip.append(ctx.text("span", "", `diets.${diet.i}.code`));
          fl = ctx.text("span", "fl", `diets.${diet.i}.label`);
        } else {
          hidden(chip).textContent = "★";
          fl = ctx.text("span", "fl", "allLabel");
        }
        btn.append(chip, fl);
        group.append(btn);
        const opt = { diet, btn, chip, fl };
        opts.push(opt);
        scope.listen(btn, "click", () => choose(opt, true));
      };
      if (hasAll) addOpt(null);
      for (const diet of diets) addOpt(diet);
      scope.listen(group, "keydown", onKey);
      fbar.append(group);
      fcount = make("span", "fcount");
      fnum = make("span", "fnum");
      fcount.append(fnum, document.createTextNode(" "));
      fcount.append(ctx.text("span", "fnoun", "countNoun"));
      fbar.append(fcount);
      live = make("div", "sr");
      live.setAttribute("aria-live", "polite");
      fbar.append(live);
      head.append(fbar);
    }
    const menu = make("div", "menu");
    menu.dataset.actBlock = "menu";
    const cats = [];
    const noneDiet = diets[2] || diets[diets.length - 1] || null;
    const tokensOf = (item) => String(item?.tags ?? "").trim().split(/\s+/).filter(Boolean);
    const rendered = [];
    const secOk = (k) => {
      const s = config.sections?.[k] || {};
      return filled(s.title) && (Array.isArray(s.items) ? s.items : []).some((d) => filled(d?.name));
    };
    const anySec = Array.from({ length: SECTIONS }, (_, k) => secOk(k)).some(Boolean);
    for (let k = 0; k < SECTIONS; k++) if (secOk(k) || !anySec && k === 0) rendered.push(k);
    const emptyUnder = (k, diet) => diet && !(config.sections?.[k]?.items || []).slice(0, MAX_ITEMS).some((it) => tokensOf(it).some((t) => t.toLowerCase() === diet.code));
    const demoK = rendered.find((k) => emptyUnder(k, noneDiet)) ?? (rendered.includes(2) ? 2 : rendered[rendered.length - 1]);
    let numFmt;
    try {
      numFmt = new Intl.NumberFormat(document.documentElement.lang || void 0, { minimumIntegerDigits: 2, useGrouping: false });
    } catch {
      numFmt = new Intl.NumberFormat(void 0, { minimumIntegerDigits: 2 });
    }
    for (const k of rendered) {
      const s = config.sections?.[k] || {};
      const el = make("section", "cat");
      el.setAttribute("aria-labelledby", `${id}-c${k}`);
      const cat = { k, el, dishes: [], vars: {}, top: 0, lastP: NaN };
      if (cats.length) el.append(hidden(make("div", "cdiv")));
      const grid = make("div", "cgrid");
      const right = make("div", "cright");
      const top = make("div", "ctop");
      const title = ctx.text("h3", "ctitle", `sections.${k}.title`);
      title.id = `${id}-c${k}`;
      top.append(title);
      if (filled(s.note)) top.append(ctx.text("p", "cnote", `sections.${k}.note`));
      const nox = make("div", "nox"), noi = make("div", "noi"), nop = make("p", "nop");
      cat.noc = hidden(make("span", "noc", "–"));
      const nt = make("span", "not", String(config.noMatchText ?? ""));
      if (k === demoK) ctx.mark(nt, "noMatchText");
      else {
        nt.dataset.fieldCopy = "noMatchText";
        hidden(nop);
      }
      nop.append(cat.noc, nt);
      noi.append(nop);
      nox.append(noi);
      top.append(nox);
      cat.nox = hidden(nox);
      right.append(top);
      const list = make("div", "list");
      if (filled(s.sizes)) list.append(ctx.text("div", "sizes", `sections.${k}.sizes`));
      const ul = make("ul", "dishes");
      const items = Array.isArray(s.items) ? s.items.slice(0, MAX_ITEMS) : [];
      items.forEach((item, n) => {
        const base = `sections.${k}.items.${n}`;
        const li = make("li", "dish");
        const d = { n, li, chips: [], tokens: tokensOf(item), price: null, pw: null, desc: null, badge: null, hit: false, centre: null, top: 0, lastR: NaN, vars: {}, w1: null };
        d.mbg = hidden(make("span", "mbg"));
        li.append(d.mbg);
        const l1 = make("div", "l1");
        const nw = make("div", "nw");
        d.name = ctx.text("span", "dname", `${base}.name`);
        nw.append(d.name);
        if (filled(item?.tags)) {
          nw.append(document.createTextNode(" "));
          const tags = ctx.mark(make("span", "tags"), `${base}.tags`);
          let shown = 0;
          for (const part of String(item.tags).split(/(\s+)/)) {
            if (!part) continue;
            if (/^\s+$/.test(part)) {
              tags.append(document.createTextNode(part));
              continue;
            }
            const diet = dietOf(part);
            const chip = make("span", diet ? "chip" : "chip other", part);
            const angle = ANGLES[shown % ANGLES.length];
            chip.style.setProperty("--r", `${angle}deg`);
            if (diet) {
              chip.style.setProperty("--cb", `var(--k-d${diet.i + 1})`);
              chip.style.setProperty("--ct", `var(--k-o${diet.i + 1})`);
              chip.style.setProperty("--cr", `var(--k-d${diet.i + 1})`);
            } else chip.style.setProperty("--cr", "var(--k-tx)");
            if (shown >= MAX_CHIPS) chip.classList.add("over");
            else d.chips.push({ el: chip, angle, token: part.toLowerCase(), vars: {} });
            shown++;
            tags.append(chip);
          }
          nw.append(tags);
          const names = d.tokens.map((t) => dietOf(t)?.label || t).join(", ");
          nw.append(make("span", "sr", ` (${names})`));
        }
        l1.append(nw);
        if (filled(item?.price)) {
          d.pw = make("span", "pw");
          d.price = ctx.text("span", "price", `${base}.price`);
          d.pw.append(d.price);
          d.pw.insertAdjacentHTML("beforeend", UNDERLINE);
          d.pw.append(hidden(make("span", "nib")));
          l1.append(d.pw);
        } else l1.classList.add("np");
        li.append(l1);
        if (filled(item?.desc)) {
          d.desc = ctx.text("p", "desc", `${base}.desc`);
          li.append(d.desc);
        }
        if (filled(item?.badge)) {
          d.badge = ctx.text("span", "badge", `${base}.badge`);
          li.append(d.badge);
        }
        d.matchNote = make("span", "sr");
        li.append(d.matchNote);
        ul.append(li);
        cat.dishes.push(d);
      });
      list.append(ul);
      right.append(list);
      cat.list = list;
      cat.ul = ul;
      cat.top0 = top;
      cat.right = right;
      if (items.length <= 5) list.classList.add("one");
      const track = make("div", "track");
      const table = make("div", "table");
      const entry = s.media || {};
      const src = typeof entry.src === "string" ? entry.src : "";
      const isDefault = /\/media\/section-\d\.svg(?:[?#].*)?$/.test(src);
      const hasFile = typeof Blob === "function" && entry.file instanceof Blob;
      const plateMode = !src && !hasFile || isDefault;
      table.classList.add(plateMode ? "plate" : "photo");
      const num = hidden(make("div", "tnum"));
      num.append(make("span", "", numFmt.format(cats.length + 1)));
      table.append(num);
      if (plateMode) {
        table.append(hidden(make("div", "mat")));
        const nap = hidden(make("div", "nap"));
        nap.innerHTML = napkin(artC);
        table.append(nap);
        const [lk, rk] = TABLE_SET[k] || [null, null];
        if (lk) {
          const c = hidden(make("div", "cut l"));
          c.innerHTML = cutlery(lk, artC);
          table.append(c);
        }
        if (rk) {
          const c = hidden(make("div", "cut r"));
          c.innerHTML = cutlery(rk, artC);
          table.append(c);
        }
      }
      table.append(hidden(make("div", "shade")));
      const dishon = make("div", "dishon");
      const slot = ctx.slot(`sections.${k}.media`, { className: "ph" });
      const img = slot.querySelector("img, video");
      const ownDefault = src === defaultMediaSrc(k);
      if (plateMode && (!ownDefault || artDiffers || !img)) {
        slot.insertAdjacentHTML("beforeend", art(k, artC, "art"));
        if (img) img.style.opacity = "0";
      }
      if (img && plateMode) {
        img.alt = "";
        img.setAttribute("aria-hidden", "true");
      }
      dishon.append(slot);
      table.append(dishon);
      cat.steam = null;
      if (steamOn) {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("class", "steam");
        svg.setAttribute("aria-hidden", "true");
        svg.setAttribute("focusable", "false");
        for (let i = 0; i < 3; i++) {
          const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
          p.setAttribute("pathLength", "1");
          svg.append(p);
        }
        table.append(svg);
        cat.steam = svg;
      }
      track.append(table);
      grid.append(right, track);
      el.append(grid);
      menu.append(el);
      Object.assign(cat, { grid, track, table, plateMode, dishon });
      cats.push(cat);
    }
    const foot = make("footer", "foot");
    foot.dataset.actBlock = "leave";
    if (filled(config.footnote)) foot.append(ctx.text("p", "fnote", "footnote"));
    const btns = make("div", "btns");
    for (const [key, cls] of [["cta", "cta"], ["cta2", "cta2"]]) {
      const href = ctx.href(`${key}.link`);
      if (!filled(config[key]?.text) || !href) continue;
      const el = make("a", cls);
      el.href = href;
      el.append(ctx.text("span", "bt", `${key}.text`));
      if (cls === "cta") el.insertAdjacentHTML("beforeend", ARROW);
      btns.append(el);
    }
    if (btns.childElementCount) foot.append(btns);
    wrap.append(head, menu);
    if (!foot.childElementCount) foot.classList.add("bare");
    wrap.append(foot);
    const running = /* @__PURE__ */ new Set();
    let lastFrame = performance.now(), stopLoop = null;
    const busy = () => running.size > 0;
    function startLoop() {
      lastFrame = performance.now();
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        lastFrame = performance.now();
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    }
    function animate(el, frames, duration, delay = 0, easing = EASE, extra = {}) {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill: "backwards", ...extra });
      running.add(anim);
      scope.animation(anim);
      const end = () => running.delete(anim);
      anim.finished.then(end, end);
      startLoop();
      return anim;
    }
    function finishAll() {
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
    }
    function stamp(el, angle, at, ring = true) {
      animate(el, [
        { transform: `scale(1.45) rotate(-16deg)` },
        { transform: `scale(.92) rotate(${angle}deg)`, offset: 0.6 },
        { transform: `rotate(${angle}deg)` }
      ], STAMP_MS, at, STAMP_EASE);
      if (ring) animate(el, [{ transform: "scale(1)", opacity: 0.9 }, { transform: "scale(1.7)", opacity: 0 }], RING_MS, at + STAMP_MS * 0.6, "ease-out", { pseudoElement: "::after" });
    }
    let vh = window.innerHeight, maxS = 0, docTop0 = 0, headTop = 0, headBottom = 0, chapterBottom = 0, size = "";
    function measure() {
      vh = window.innerHeight || 900;
      const y = window.scrollY;
      const first = cats[0];
      if (first) {
        for (const cat of cats) {
          const rw = cat.top0.clientWidth;
          const two = !narrow && cat.dishes.length > 6 && rw >= 560;
          const tight = two && (rw - 28) / 2 - 24 < 300;
          cat.ul.classList.toggle("two", two);
          cat.ul.classList.toggle("tight", tight);
          cat.list.classList.toggle("one", !two);
        }
        const tw = first.track.clientWidth || 300;
        const th = Math.max(240, narrow ? Math.min(440, 1.05 * tw) : Math.min(0.74 * vh, 1.15 * tw));
        const u = Math.min(tw, th / 1.1);
        const pcy = 0.58 * th;
        const cw = Math.min(0.78 * tw, 0.64 * th), ccy = 0.56 * th, chh = cw * 1.25;
        const geo = { "--k-tw": tw, "--k-th": th, "--k-u": u, "--k-pcy": pcy, "--k-cw": cw, "--k-ccy": ccy, "--k-stk": Math.max(24, 0.07 * vh), "--k-tmax": th + 0.6 * vh };
        for (const [key2, value] of Object.entries(geo)) chapter.style.setProperty(key2, `${q1(value)}px`);
        const key = [tw, th].map(q1).join("x");
        if (key !== size) {
          size = key;
          const sbP = pcy + 0.02 * u, sbC = ccy - chh / 2 + chh / 3;
          for (const cat of cats) {
            if (!cat.steam) continue;
            const sb = cat.plateMode ? sbP : sbC;
            const W = Math.round(tw * 0.5), H = Math.round(Math.max(60, Math.min(0.46 * th, sb - 0.06 * th)));
            cat.steam.setAttribute("viewBox", `0 0 ${W} ${H}`);
            cat.steam.setAttribute("width", String(W));
            cat.steam.setAttribute("height", String(H));
            cat.steam.style.top = `${q1(sb - H)}px`;
            wisps(W, H).forEach((d, i) => cat.steam.children[i].setAttribute("d", d));
          }
        }
      }
      for (const cat of cats) {
        const br = (narrow ? cat.table : cat.grid).getBoundingClientRect();
        cat.top = br.top + y;
        cat.bottom = br.bottom + y;
        for (const d of cat.dishes) {
          const lr = d.li.getBoundingClientRect();
          d.top = lr.top + y;
          d.bottom = lr.bottom + y;
        }
      }
      const hr = head.getBoundingClientRect(), cr = chapter.getBoundingClientRect();
      headTop = hr.top + y;
      headBottom = hr.bottom + y;
      docTop0 = cr.top + y;
      chapterBottom = cr.bottom + y;
      maxS = Math.max(0, document.documentElement.scrollHeight - vh);
      if (fcount && opts[0]) fcount.classList.toggle("wrapped", fcount.getBoundingClientRect().top > opts[0].btn.getBoundingClientRect().bottom - 2);
    }
    const put = (el, cache, name, value) => {
      if (cache[name] !== value) {
        cache[name] = value;
        el.style.setProperty(name, String(value));
      }
    };
    const px = (v) => `${q1(v)}px`;
    const steamK = narrow ? 0.7 : 1, steamW = narrow ? 5 : 7;
    function paintTable(cat, P) {
      const el = cat.table, c = cat.vars;
      const land = outCubic(seg(P, 0.15, 0.62));
      const sq = P < 0.58 || P > 0.62 ? 1 : P <= 0.6 ? 1 - 0.015 * seg(P, 0.58, 0.6) : 0.985 + 0.015 * seg(P, 0.6, 0.62);
      put(el, c, "--land", q3(land));
      put(el, c, "--sq", q3(sq));
      if (!go) return;
      put(el, c, "--set", q3(outCubic(seg(P, 0.08, 0.4))));
      if (!cat.steam) return;
      const fade = seg(P, 1.1, 1.45), drift = inOutQuad(seg(P, 0.85, 1.1));
      for (let i = 0; i < 3; i++) {
        const grow = outQuad(seg(P, 0.5 + 0.05 * i, 0.75 + 0.05 * i));
        put(el, c, `--d${i}`, q3(1 - grow - fade));
      }
      const sy = P < 0.85 ? -0.08 * outQuad(seg(P, 0.5, 0.85)) : -0.08 - 0.12 * drift;
      put(el, c, "--sy", q3(sy));
      put(el, c, "--x0", px((-6 * drift - 18 * fade) * steamK));
      put(el, c, "--x1", px(4 * drift * steamK));
      put(el, c, "--x2", px((8 * drift + 18 * fade) * steamK));
      put(el, c, "--sw", px(steamW - (steamW - 2) * fade));
      put(el, c, "--so", q3(1 - fade));
    }
    function paintDish(d, R) {
      if (d.pw) {
        const w = inOutQuad(seg(R, 0, 0.55)), wx = -30 + 144 * w, nx = wx - 9.8;
        const on = R > 0.02 && R < 0.53 && nx > 1 && nx < 104;
        put(d.pw, d.vars, "--wx", q1(wx));
        put(d.pw, d.vars, "--no", on ? 1 : 0);
        put(d.pw, d.vars, "--ns", q3(0.6 + 0.4 * seg(R, 0.02, 0.1)));
        put(d.pw, d.vars, "--uv", q3(outQuad(seg(R, 0.5, 0.72))));
        const done = w >= 1;
        if (d.w1 !== done) {
          d.w1 = done;
          d.li.classList.toggle("w1", done);
        }
      }
      const base = d.pw ? 0.6 : 0.1;
      d.chips.forEach((chip, j) => {
        const t = (R - (base + 0.07 * j)) / 0.14;
        const k = outQuad(clamp(t / 0.7));
        const cs = t < 0.7 ? 1.45 - 0.53 * k : 0.92 + 0.08 * seg(t, 0.7, 1);
        const ca = t < 0.7 ? -16 + (chip.angle + 16) * k : chip.angle;
        const rt = seg(t, 0.7, 1.35);
        put(chip.el, chip.vars, "--cs", q3(cs));
        put(chip.el, chip.vars, "--ca", `${q1(ca)}deg`);
        put(chip.el, chip.vars, "--rs", q3(1 + 0.7 * rt));
        put(chip.el, chip.vars, "--ro", rt > 0 && rt < 1 ? q3(0.9 * (1 - rt)) : 0);
      });
      if (d.badge) put(d.badge, d.vars, "--bt", q3(outQuad(seg(R, 0.8, 1))));
    }
    let raf = 0, paintedY = NaN, headDone = memo.has("head") || !go || !fbar;
    const outOf = (item, y) => item.top >= y + vh || item.bottom <= y;
    function lockView(y) {
      for (const cat of cats) {
        if (!outOf(cat, y)) cat.lock = true;
        for (const d of cat.dishes) if (!outOf(d, y)) d.lock = true;
      }
    }
    function progressOf(cat, y) {
      let P = (vh - (cat.top - y)) / vh;
      const top = (vh - (cat.top - maxS)) / vh;
      if (top < P_FULL && top > 0 && P > 0) P = Math.min(P_FULL, P * P_FULL / top);
      if (cat.lock) {
        if (outOf(cat, y)) cat.lock = false;
        else P = Math.max(P, P_FULL);
      }
      return clamp(P, -0.1, 1.6);
    }
    function rowOf(d, y) {
      if (d.lock) {
        if (outOf(d, y)) d.lock = false;
        else return 1;
      }
      const end = Math.min(d.top - 0.62 * vh, maxS), begin = Math.min(d.top - 0.92 * vh, end - 0.12 * vh);
      return end <= begin ? 1 : clamp((y - begin) / (end - begin));
    }
    function paint() {
      raf = 0;
      if (still) return;
      const y = window.scrollY;
      paintedY = y;
      for (const cat of cats) {
        const P = progressOf(cat, y);
        if (P === cat.lastP) continue;
        cat.lastP = P;
        paintTable(cat, P);
      }
      if (go) {
        for (const cat of cats) for (const d of cat.dishes) {
          const R = rowOf(d, y);
          if (R === d.lastR) continue;
          d.lastR = R;
          paintDish(d, R);
        }
      }
      if (!headDone && y + vh > headTop && y < headBottom) {
        headDone = true;
        memo.add("head");
        opts.forEach((opt, i) => stamp(opt.chip, 0, HEAD_STAMP_AT + i * HEAD_STAMP_STEP));
      }
    }
    const schedule = () => {
      if (!raf && !still) raf = requestAnimationFrame(paint);
    };
    scope.add(() => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    });
    function reflow() {
      measure();
      for (const cat of cats) {
        cat.lastP = NaN;
        for (const d of cat.dishes) d.lastR = NaN;
      }
      paint();
    }
    let selected = null;
    const allDishes = () => cats.flatMap((cat) => cat.dishes);
    function setEmpty(cat, on) {
      cat.el.classList.toggle("empty", on);
      if (on) cat.nox.removeAttribute("aria-hidden");
      else cat.nox.setAttribute("aria-hidden", "true");
    }
    const matches = (d, diet) => Boolean(diet) && d.tokens.some((t) => t.toLowerCase() === diet.code);
    const countFor = (diet) => diet ? allDishes().filter((d) => matches(d, diet)).length : allDishes().length;
    const words = (n) => `${n}${noun ? " " + noun : ""}`;
    function centreOf(d, diet) {
      const lr = d.li.getBoundingClientRect();
      const chip = d.chips.find((c) => c.token === diet.code)?.el || d.name;
      const r = chip.getBoundingClientRect();
      return [Math.round(r.left + r.width / 2 - lr.left), Math.round(r.top + r.height / 2 - lr.top)];
    }
    function syncButtons() {
      const checkedIdx = opts.findIndex((opt) => opt.diet === selected);
      opts.forEach((opt, i) => {
        const on = i === checkedIdx;
        opt.btn.setAttribute("aria-checked", on ? "true" : "false");
        opt.btn.tabIndex = on || checkedIdx < 0 && i === 0 ? 0 : -1;
        const label = opt.diet ? opt.diet.label : String(config.allLabel ?? "").trim();
        opt.btn.setAttribute("aria-label", `${label}, ${words(countFor(opt.diet))}`);
      });
      if (fnum) fnum.textContent = String(countFor(selected));
    }
    let remeasure = null;
    function applyFilter(diet, animated) {
      const prev = selected;
      selected = diet;
      const moving = animated && !still;
      let toggled = false;
      for (const cat of cats) {
        let hits = 0;
        cat.dishes.forEach((d) => {
          const hit = matches(d, diet);
          if (hit) {
            const [x, y] = centreOf(d, diet);
            const to = `circle(150% at ${x}px ${y}px)`;
            d.mbg.style.clipPath = to;
            if (moving && !lite) {
              const from = d.hit && d.centre ? `circle(0px at ${d.centre[0]}px ${d.centre[1]}px)` : `circle(0px at ${x}px ${y}px)`;
              animate(d.mbg, [{ clipPath: d.hit ? from.replace("circle(0px", "circle(150%") : from }, { clipPath: to }], MATCH_MS, hits * MATCH_STEP, EASE);
              const chip = d.chips.find((c) => c.token === diet.code);
              if (chip) animate(chip.el, [{ transform: `rotate(${chip.angle}deg) scale(.9)` }, { transform: `rotate(${chip.angle}deg)` }], CHIP_PRESS_MS, hits * MATCH_STEP, EASE);
            }
            d.centre = [x, y];
            hits++;
          } else if (d.hit) {
            const [x, y] = d.centre || [0, 0];
            const to = `circle(0px at ${x}px ${y}px)`;
            d.mbg.style.clipPath = to;
            if (moving && !lite) animate(d.mbg, [{ clipPath: `circle(150% at ${x}px ${y}px)` }, { clipPath: to }], UNMATCH_MS, 0, EASE);
          }
          d.hit = hit;
          d.li.classList.toggle("dim", Boolean(diet) && !hit);
          d.matchNote.textContent = hit ? ` matches ${diet.label}` : "";
        });
        const empty = Boolean(diet) && hits === 0;
        const was = cat.el.classList.contains("empty");
        cat.el.classList.remove("forced");
        setEmpty(cat, empty);
        if (empty !== was) toggled = true;
        if (empty && !was && moving && !lite) stamp(cat.noc, 0, 60, false);
      }
      syncButtons();
      if (moving && fnum && prev !== diet) animate(fnum, [{ opacity: 0.4 }, { opacity: 1 }], FLASH_MS, 0, "linear");
      if (toggled) {
        remeasure?.();
        remeasure = scope.later(() => {
          remeasure = null;
          reflow();
        }, still ? 0 : NOMATCH_MS + 60);
      }
    }
    function choose(opt, animated, focus = false) {
      const next = !opt.diet ? null : opt.diet === selected && !hasAll ? null : opt.diet;
      if (next !== selected) {
        if (animated && !still) {
          animate(opt.btn, [{ transform: "scale(.95)" }, { transform: "none" }], PRESS_MS, 0, EASE);
          if (!lite) stamp(opt.chip, 0, 0, false);
        }
        applyFilter(next, animated);
        if (live) {
          const label = next ? next.label : String(config.allLabel ?? "").trim();
          live.textContent = label ? `${label}: ${words(countFor(next))}` : words(countFor(next));
        }
      }
      if (focus) opt.btn.focus();
    }
    function onKey(event) {
      const at = opts.findIndex((opt2) => opt2.btn === event.target.closest?.(".fb"));
      if (at < 0) return;
      let to = -1;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") to = Math.min(opts.length - 1, at + 1);
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") to = Math.max(0, at - 1);
      else if (event.key === "Home") to = 0;
      else if (event.key === "End") to = opts.length - 1;
      else return;
      event.preventDefault();
      if (to === at) return;
      const opt = opts[to];
      if (opt.diet !== selected) choose(opt, true);
      opts.forEach((o) => {
        o.btn.tabIndex = o === opt ? 0 : -1;
      });
      opt.btn.focus();
    }
    let lastEventAt = performance.now(), ticks = 0;
    scope.listen(window, "scroll", () => {
      lastEventAt = performance.now();
      schedule();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (y !== paintedY && now - lastEventAt > 120 && y + vh > docTop0 - vh && y < chapterBottom + vh) schedule();
      else if (busy() && now - lastFrame > STALL) finishAll();
      if (++ticks % 4 === 0 && !still) {
        const top = chapter.getBoundingClientRect().top + window.scrollY;
        if (Math.abs(top - docTop0) > 1 || Math.abs(document.documentElement.scrollHeight - vh - maxS) > 1) reflow();
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      const y = window.scrollY;
      reflow();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
    };
    const narrowNow = () => hostW() < 760;
    let lastW = -1;
    scope.listen(window, "resize", () => {
      if (narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (chapter.clientWidth !== lastW) {
          lastW = chapter.clientWidth;
          if (narrowNow() !== narrow) {
            scope.later(() => host.restart?.(), 0);
            return;
          }
        }
        relayout();
      });
      watch.observe(chapter);
      for (const cat of cats) watch.observe(cat.top0);
      scope.observe(watch);
    }
    if (document.fonts?.ready) document.fonts.ready.then(() => {
      if (scope.alive) relayout();
    });
    lastW = chapter.clientWidth;
    syncButtons();
    measure();
    {
      const y0 = window.scrollY;
      lockView(y0);
      if (y0 + vh > headTop && y0 < headBottom) {
        headDone = true;
        memo.add("head");
      }
    }
    reflow();
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const catOf = (k) => cats.find((cat) => cat.k === k) || null;
    const clearHover = () => {
      for (const d of allDishes()) d.li.classList.remove("hov");
    };
    const resetFilter = () => {
      for (const cat of cats) cat.el.classList.remove("forced");
      if (selected !== null) applyFilter(null, false);
      else for (const cat of cats) setEmpty(cat, false);
    };
    const pick = (n) => diets[n] || diets[diets.length - 1] || null;
    function posFor(key) {
      const h = window.innerHeight;
      const first = cats[0];
      let y;
      if (key === "head") y = docTop(chapter);
      else if (key === "leave") y = docTop(foot) - 0.3 * h;
      else if (key === "dish-hover") y = first ? docTop(first.el) - 0.08 * h : docTop(menu);
      else if (key === "filter-none") {
        const cat = cats.find((c) => c.el.classList.contains("empty")) || catOf(demoK) || first;
        y = cat ? docTop(cat.el) - 0.25 * h : docTop(menu);
      } else y = first ? docTop(first.el) - 0.3 * h : docTop(menu);
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - h));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      finishAll();
      clearHover();
      if (key === "filtered" && fbar) {
        if (selected !== pick(1)) applyFilter(pick(1), false);
      } else if (key === "filter-none" || key === "noMatchText") {
        if (fbar && selected !== pick(2)) applyFilter(pick(2), false);
        const c = catOf(demoK);
        if (c && !cats.some((x) => x.el.classList.contains("empty"))) {
          setEmpty(c, true);
          c.el.classList.add("forced");
        }
      } else resetFilter();
      remeasure?.();
      remeasure = null;
      reflow();
      if (key === "dish-hover") cats[0]?.dishes[0]?.li.classList.add("hov");
      const y = posFor(key === "noMatchText" ? "filter-none" : key);
      lockView(y);
      if (y + vh > headTop && y < headBottom) headDone = true;
      for (const cat of cats) {
        cat.lastP = NaN;
        for (const d of cat.dishes) d.lastR = NaN;
      }
      schedule();
      lastEventAt = performance.now();
      return y;
    }
    const reveal = (path) => {
      const key = String(path || "");
      let y = null;
      const im = /^sections\.(\d+)\.items\.(\d+)/.exec(key);
      const sm = /^sections\.(\d+)\./.exec(key);
      if (im && catOf(Number(im[1]))) {
        const cat = catOf(Number(im[1])), d = cat.dishes[Number(im[2])];
        y = locate("menu");
        if (d) {
          d.li.classList.add("hov");
          y = Math.min(maxScroll(), Math.max(0, docTop(d.li) + d.li.offsetHeight / 2 - window.innerHeight * 0.45));
        }
      } else if (sm && catOf(Number(sm[1]))) {
        locate("menu");
        y = Math.min(maxScroll(), Math.max(0, docTop(catOf(Number(sm[1])).el) - 0.12 * window.innerHeight));
      } else if (/^noMatchText$/.test(key)) y = locate("filter-none");
      else if (/^(diets|filterLabel|allLabel|countNoun)(\.|$)/.test(key)) {
        locate("head");
        y = Math.max(0, (fbar ? docTop(fbar) : docTop(head)) - 0.4 * window.innerHeight);
      } else if (/^(footnote|cta|cta2)(\.|$)/.test(key)) y = locate("leave");
      else y = locate("head");
      if (y !== null) {
        lockView(y);
        window.scrollTo({ top: y, behavior: "instant" });
        for (const cat of cats) {
          cat.lastP = NaN;
          for (const d of cat.dishes) d.lastR = NaN;
        }
        paint();
      }
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/steam-stamp-cafe-menu/src/index.js
  var defaults = {
    "eyebrow": "Saltbrook Kettle · Menu",
    "heading": "Fresh from the kettle and the oven",
    "intro": "Baked here every morning, with plenty for plant-based and gluten-free eaters.",
    "hours": "Kitchen 8–3 daily · Coffee from 7",
    "filterLabel": "Show",
    "allLabel": "All",
    "countNoun": "items",
    "noMatchText": "Nothing here fits this filter — the rest of the menu is below.",
    "diets": [
      {
        "code": "V",
        "label": "Vegetarian"
      },
      {
        "code": "VG",
        "label": "Vegan"
      },
      {
        "code": "GF",
        "label": "Gluten-free"
      },
      {
        "code": "DF",
        "label": "Dairy-free"
      }
    ],
    "sections": [
      {
        "title": "Breakfast",
        "note": "Until 11:30, or until the hotcake batter runs out.",
        "sizes": "",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22500%22%20viewBox%3D%220%200%20400%20500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22275%22%20rx%3D%22168%22%20ry%3D%22136%22%20fill%3D%22%23fff8ee%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22275%22%20rx%3D%22136%22%20ry%3D%22104%22%20fill%3D%22%23fff%22%20%2F%3E%3Cellipse%20cx%3D%22168%22%20cy%3D%22250%22%20rx%3D%2248%22%20ry%3D%2240%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0b98a%22%20stroke-width%3D%222.4%22%2F%3E%3Ccircle%20cx%3D%22168%22%20cy%3D%22250%22%20r%3D%2218%22%20fill%3D%22%23f2b234%22%20%2F%3E%3Cellipse%20cx%3D%22240%22%20cy%3D%22300%22%20rx%3D%2240%22%20ry%3D%2234%22%20fill%3D%22%23fff%22%20stroke%3D%22%23e0b98a%22%20stroke-width%3D%222.4%22%2F%3E%3Ccircle%20cx%3D%22240%22%20cy%3D%22300%22%20r%3D%2216%22%20fill%3D%22%23f2b234%22%20%2F%3E%3Crect%20x%3D%22144%22%20y%3D%22320%22%20width%3D%2264%22%20height%3D%2244%22%20rx%3D%2210%22%20fill%3D%22%23e0b98a%22%20transform%3D%22rotate(-12%20176%20350)%22%2F%3E%3Cline%20x1%3D%22328%22%20y1%3D%22150%22%20x2%3D%22344%22%20y2%3D%22400%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%227.2%22%20stroke-linecap%3D%22round%22%20%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 60,
          "alt": ""
        },
        "items": [
          {
            "name": "Ricotta hotcakes",
            "desc": "Blueberry compote, lemon butter, maple",
            "price": "14",
            "tags": "V",
            "badge": "House favourite"
          },
          {
            "name": "Kettle eggs",
            "desc": "Two poached eggs, garlicky greens, seeded toast",
            "price": "13",
            "tags": "V",
            "badge": ""
          },
          {
            "name": "Smoked salmon bagel",
            "desc": "Cream cheese, capers, red onion, dill",
            "price": "15",
            "tags": "",
            "badge": ""
          },
          {
            "name": "Coconut chia pot",
            "desc": "Mango, lime, toasted coconut, oat milk",
            "price": "9",
            "tags": "VG GF DF",
            "badge": ""
          },
          {
            "name": "Brekkie roll",
            "desc": "Fried egg, bacon, hash brown, smoky ketchup",
            "price": "12",
            "tags": "",
            "badge": ""
          }
        ]
      },
      {
        "title": "Pastries",
        "note": "Out of the oven at 7. Small batches, so favourites go fast.",
        "sizes": "",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22500%22%20viewBox%3D%220%200%20400%20500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Crect%20x%3D%2240%22%20y%3D%22330%22%20width%3D%22320%22%20height%3D%2240%22%20fill%3D%22%23e0b98a%22%20rx%3D%228%22%2F%3E%3Cellipse%20cx%3D%22113.6%22%20cy%3D%22302%22%20rx%3D%2228.5%22%20ry%3D%2237.6%22%20fill%3D%22%23e8a752%22%20transform%3D%22rotate(-28.799999999999997%20113.6%20260)%22%2F%3E%3Cellipse%20cx%3D%22156.8%22%20cy%3D%22281%22%20rx%3D%2234.2%22%20ry%3D%2244.8%22%20fill%3D%22%23d58a3c%22%20transform%3D%22rotate(-14.399999999999999%20156.8%20260)%22%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22260%22%20rx%3D%2240%22%20ry%3D%2252%22%20fill%3D%22%23e8a752%22%20transform%3D%22rotate(0%20200%20260)%22%2F%3E%3Cellipse%20cx%3D%22243.2%22%20cy%3D%22281%22%20rx%3D%2234.2%22%20ry%3D%2244.8%22%20fill%3D%22%23d58a3c%22%20transform%3D%22rotate(14.399999999999999%20243.2%20260)%22%2F%3E%3Cellipse%20cx%3D%22286.4%22%20cy%3D%22302%22%20rx%3D%2228.5%22%20ry%3D%2237.6%22%20fill%3D%22%23e8a752%22%20transform%3D%22rotate(28.799999999999997%20286.4%20260)%22%2F%3E%3Ccircle%20cx%3D%22312%22%20cy%3D%22110%22%20r%3D%2228%22%20fill%3D%22%23c8553d%22%20opacity%3D%22.5%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 60,
          "alt": ""
        },
        "items": [
          {
            "name": "Butter croissant",
            "desc": "Laminated over three days",
            "price": "4.50",
            "tags": "V",
            "badge": ""
          },
          {
            "name": "Pistachio morning bun",
            "desc": "Pistachio cream, orange sugar",
            "price": "5.75",
            "tags": "V N",
            "badge": "New"
          },
          {
            "name": "Cardamom knot",
            "desc": "Brown butter, cardamom, pearl sugar",
            "price": "5.25",
            "tags": "V",
            "badge": ""
          },
          {
            "name": "Banana walnut loaf",
            "desc": "Made without eggs or dairy, demerara crust",
            "price": "4.75",
            "tags": "VG DF N",
            "badge": ""
          },
          {
            "name": "Flourless chocolate cake",
            "desc": "Dark chocolate, sea salt, a spoon of cream",
            "price": "6.50",
            "tags": "V GF",
            "badge": ""
          }
        ]
      },
      {
        "title": "Lunch",
        "note": "From 11:30. Sandwiches on bread baked this morning.",
        "sizes": "",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22500%22%20viewBox%3D%220%200%20400%20500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Cpath%20d%3D%22M%2080%20250%20L%20320%20250%20Q%20312%20400%20200%20400%20Q%2088%20400%2080%20250%20Z%22%20fill%3D%22%233a2a20%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22250%22%20rx%3D%22120%22%20ry%3D%2224%22%20fill%3D%22%23c8553d%22%20%2F%3E%3Ccircle%20cx%3D%22168%22%20cy%3D%22245%22%20r%3D%228%22%20fill%3D%22%23fff8ee%22%20%2F%3E%3Ccircle%20cx%3D%22224%22%20cy%3D%22255%22%20r%3D%2210%22%20fill%3D%22%237a9a6b%22%20%2F%3E%3Cpath%20d%3D%22M%20180%20200%20q%2012%20-20%200%20-40%20q%20-12%20-20%200%20-40%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%224.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M%20200%20200%20q%2012%20-20%200%20-40%20q%20-12%20-20%200%20-40%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%224.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M%20220%20200%20q%2012%20-20%200%20-40%20q%20-12%20-20%200%20-40%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%224.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cellipse%20cx%3D%22328%22%20cy%3D%22410%22%20rx%3D%2248%22%20ry%3D%2224%22%20fill%3D%22%23e0b98a%22%20%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 60,
          "alt": ""
        },
        "items": [
          {
            "name": "Roast squash salad",
            "desc": "Farro, labneh, dukkah, soft herbs",
            "price": "15",
            "tags": "V N",
            "badge": ""
          },
          {
            "name": "Chicken & tarragon sandwich",
            "desc": "Celery, lemon mayo, soft white loaf",
            "price": "14",
            "tags": "",
            "badge": ""
          },
          {
            "name": "Miso grain bowl",
            "desc": "Brown rice, roast carrots, greens, sesame",
            "price": "15",
            "tags": "VG DF",
            "badge": "New"
          },
          {
            "name": "Soup of the day",
            "desc": "With buttered sourdough",
            "price": "10",
            "tags": "V",
            "badge": ""
          }
        ]
      },
      {
        "title": "Drinks",
        "note": "Oat and almond milk at no extra cost.",
        "sizes": "Reg · Lg",
        "media": {
          "type": "image",
          "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22500%22%20viewBox%3D%220%200%20400%20500%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22400%22%20height%3D%22500%22%20fill%3D%22%23f3e6d3%22%20%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22370%22%20rx%3D%22136%22%20ry%3D%2232%22%20fill%3D%22%23fff8ee%22%20%2F%3E%3Cpath%20d%3D%22M%20120%20210%20L%20280%20210%20L%20264%20360%20L%20136%20360%20Z%22%20fill%3D%22%23fff%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%224.8%22%2F%3E%3Cpath%20d%3D%22M%20276%20240%20q%2048%208%2012%2056%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%228%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22200%22%20cy%3D%22215%22%20rx%3D%2276%22%20ry%3D%2212%22%20fill%3D%22%236b3e22%22%20%2F%3E%3Cpath%20d%3D%22M%20180%20180%20q%2012%20-20%200%20-40%20q%20-12%20-20%200%20-40%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%224.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M%20200%20180%20q%2012%20-20%200%20-40%20q%20-12%20-20%200%20-40%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%224.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3Cpath%20d%3D%22M%20220%20180%20q%2012%20-20%200%20-40%20q%20-12%20-20%200%20-40%22%20stroke%3D%22%233a2a20%22%20stroke-width%3D%224.8%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.7%22%2F%3E%3C%2Fsvg%3E",
          "fitMode": "cover",
          "focalX": 50,
          "focalY": 60,
          "alt": ""
        },
        "items": [
          {
            "name": "Espresso",
            "desc": "Single origin, changes every month",
            "price": "3.50",
            "tags": "VG GF DF",
            "badge": ""
          },
          {
            "name": "Flat white",
            "desc": "Whole, oat or almond milk",
            "price": "4.75 / 5.50",
            "tags": "V GF",
            "badge": ""
          },
          {
            "name": "House chai",
            "desc": "Spiced in the kitchen, steamed milk",
            "price": "5 / 6",
            "tags": "V GF",
            "badge": ""
          },
          {
            "name": "Iced matcha",
            "desc": "Ceremonial grade, oat milk, a little honey",
            "price": "6",
            "tags": "V GF",
            "badge": "House favourite"
          },
          {
            "name": "Fresh orange juice",
            "desc": "Squeezed to order",
            "price": "6",
            "tags": "VG GF DF",
            "badge": ""
          }
        ]
      }
    ],
    "footnote": "N means it contains nuts. Our kitchen handles nuts, gluten and dairy, so we can’t promise anything is allergen-free — please tell us about allergies when you order.",
    "cta": {
      "text": "Order for pickup",
      "link": "#"
    },
    "cta2": {
      "text": "Find us",
      "link": "#"
    },
    "a11y": {
      "filter": "Filter by diet"
    },
    "style": {
      "paper": "#fbf7ef",
      "ink": "#1d2742",
      "muted": "#4f5a73",
      "faded": "#686e82",
      "accent": "#2c5aa0",
      "card": "#ffffff",
      "table": "#2b4f8e",
      "line": "#e4ddcd",
      "line2": "#b9c3d6",
      "tint": "#fde3e6",
      "sun": "#f6d35b",
      "diet1": "#4d7a28",
      "diet2": "#276650",
      "diet3": "#9a5716",
      "diet4": "#2b689a",
      "onDiet": "#ffffff",
      "base": "#f6f3ee",
      "text": "#1d1f24",
      "subtle": "#5b5f69",
      "rule": "#dedad2",
      "highlight": "#b04a2f",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 20,
      "filter": true,
      "steam": true,
      "mirror": false
    },
    "font": {
      "display": "",
      "body": "",
      "mono": "",
      "hand": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-steam-stamp-cafe-menu",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 48, "required": true }, { "path": "intro", "maxLength": 160 }, { "path": "hours", "maxLength": 48 }, { "path": "filterLabel", "maxLength": 16 }, { "path": "allLabel", "maxLength": 14 }, { "path": "countNoun", "maxLength": 16 }, { "path": "noMatchText", "maxLength": 90 }, { "path": "diets.0.code", "maxLength": 3 }, { "path": "diets.0.label", "maxLength": 18 }, { "path": "diets.1.code", "maxLength": 3 }, { "path": "diets.1.label", "maxLength": 18 }, { "path": "diets.2.code", "maxLength": 3 }, { "path": "diets.2.label", "maxLength": 18 }, { "path": "diets.3.code", "maxLength": 3 }, { "path": "diets.3.label", "maxLength": 18 }, { "path": "sections.0.title", "maxLength": 28 }, { "path": "sections.0.note", "maxLength": 110 }, { "path": "sections.0.sizes", "maxLength": 20 }, { "path": "sections.0.items.0.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.0.desc", "maxLength": 110 }, { "path": "sections.0.items.0.price", "maxLength": 14 }, { "path": "sections.0.items.0.tags", "maxLength": 14 }, { "path": "sections.0.items.0.badge", "maxLength": 18 }, { "path": "sections.0.items.1.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.1.desc", "maxLength": 110 }, { "path": "sections.0.items.1.price", "maxLength": 14 }, { "path": "sections.0.items.1.tags", "maxLength": 14 }, { "path": "sections.0.items.1.badge", "maxLength": 18 }, { "path": "sections.0.items.2.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.2.desc", "maxLength": 110 }, { "path": "sections.0.items.2.price", "maxLength": 14 }, { "path": "sections.0.items.2.tags", "maxLength": 14 }, { "path": "sections.0.items.2.badge", "maxLength": 18 }, { "path": "sections.0.items.3.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.3.desc", "maxLength": 110 }, { "path": "sections.0.items.3.price", "maxLength": 14 }, { "path": "sections.0.items.3.tags", "maxLength": 14 }, { "path": "sections.0.items.3.badge", "maxLength": 18 }, { "path": "sections.0.items.4.name", "maxLength": 40, "required": true }, { "path": "sections.0.items.4.desc", "maxLength": 110 }, { "path": "sections.0.items.4.price", "maxLength": 14 }, { "path": "sections.0.items.4.tags", "maxLength": 14 }, { "path": "sections.0.items.4.badge", "maxLength": 18 }, { "path": "sections.1.title", "maxLength": 28 }, { "path": "sections.1.note", "maxLength": 110 }, { "path": "sections.1.sizes", "maxLength": 20 }, { "path": "sections.1.items.0.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.0.desc", "maxLength": 110 }, { "path": "sections.1.items.0.price", "maxLength": 14 }, { "path": "sections.1.items.0.tags", "maxLength": 14 }, { "path": "sections.1.items.0.badge", "maxLength": 18 }, { "path": "sections.1.items.1.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.1.desc", "maxLength": 110 }, { "path": "sections.1.items.1.price", "maxLength": 14 }, { "path": "sections.1.items.1.tags", "maxLength": 14 }, { "path": "sections.1.items.1.badge", "maxLength": 18 }, { "path": "sections.1.items.2.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.2.desc", "maxLength": 110 }, { "path": "sections.1.items.2.price", "maxLength": 14 }, { "path": "sections.1.items.2.tags", "maxLength": 14 }, { "path": "sections.1.items.2.badge", "maxLength": 18 }, { "path": "sections.1.items.3.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.3.desc", "maxLength": 110 }, { "path": "sections.1.items.3.price", "maxLength": 14 }, { "path": "sections.1.items.3.tags", "maxLength": 14 }, { "path": "sections.1.items.3.badge", "maxLength": 18 }, { "path": "sections.1.items.4.name", "maxLength": 40, "required": true }, { "path": "sections.1.items.4.desc", "maxLength": 110 }, { "path": "sections.1.items.4.price", "maxLength": 14 }, { "path": "sections.1.items.4.tags", "maxLength": 14 }, { "path": "sections.1.items.4.badge", "maxLength": 18 }, { "path": "sections.2.title", "maxLength": 28 }, { "path": "sections.2.note", "maxLength": 110 }, { "path": "sections.2.sizes", "maxLength": 20 }, { "path": "sections.2.items.0.name", "maxLength": 40, "required": true }, { "path": "sections.2.items.0.desc", "maxLength": 110 }, { "path": "sections.2.items.0.price", "maxLength": 14 }, { "path": "sections.2.items.0.tags", "maxLength": 14 }, { "path": "sections.2.items.0.badge", "maxLength": 18 }, { "path": "sections.2.items.1.name", "maxLength": 40, "required": true }, { "path": "sections.2.items.1.desc", "maxLength": 110 }, { "path": "sections.2.items.1.price", "maxLength": 14 }, { "path": "sections.2.items.1.tags", "maxLength": 14 }, { "path": "sections.2.items.1.badge", "maxLength": 18 }, { "path": "sections.2.items.2.name", "maxLength": 40, "required": true }, { "path": "sections.2.items.2.desc", "maxLength": 110 }, { "path": "sections.2.items.2.price", "maxLength": 14 }, { "path": "sections.2.items.2.tags", "maxLength": 14 }, { "path": "sections.2.items.2.badge", "maxLength": 18 }, { "path": "sections.2.items.3.name", "maxLength": 40, "required": true }, { "path": "sections.2.items.3.desc", "maxLength": 110 }, { "path": "sections.2.items.3.price", "maxLength": 14 }, { "path": "sections.2.items.3.tags", "maxLength": 14 }, { "path": "sections.2.items.3.badge", "maxLength": 18 }, { "path": "sections.3.title", "maxLength": 28 }, { "path": "sections.3.note", "maxLength": 110 }, { "path": "sections.3.sizes", "maxLength": 20 }, { "path": "sections.3.items.0.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.0.desc", "maxLength": 110 }, { "path": "sections.3.items.0.price", "maxLength": 14 }, { "path": "sections.3.items.0.tags", "maxLength": 14 }, { "path": "sections.3.items.0.badge", "maxLength": 18 }, { "path": "sections.3.items.1.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.1.desc", "maxLength": 110 }, { "path": "sections.3.items.1.price", "maxLength": 14 }, { "path": "sections.3.items.1.tags", "maxLength": 14 }, { "path": "sections.3.items.1.badge", "maxLength": 18 }, { "path": "sections.3.items.2.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.2.desc", "maxLength": 110 }, { "path": "sections.3.items.2.price", "maxLength": 14 }, { "path": "sections.3.items.2.tags", "maxLength": 14 }, { "path": "sections.3.items.2.badge", "maxLength": 18 }, { "path": "sections.3.items.3.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.3.desc", "maxLength": 110 }, { "path": "sections.3.items.3.price", "maxLength": 14 }, { "path": "sections.3.items.3.tags", "maxLength": 14 }, { "path": "sections.3.items.3.badge", "maxLength": 18 }, { "path": "sections.3.items.4.name", "maxLength": 40, "required": true }, { "path": "sections.3.items.4.desc", "maxLength": 110 }, { "path": "sections.3.items.4.price", "maxLength": 14 }, { "path": "sections.3.items.4.tags", "maxLength": 14 }, { "path": "sections.3.items.4.badge", "maxLength": 18 }, { "path": "footnote", "maxLength": 220 }, { "path": "cta.text", "maxLength": 24 }, { "path": "cta2.text", "maxLength": 24 }, { "path": "a11y.filter", "maxLength": 32 }],
    links: [{ "path": "cta.link", "maxLength": 300 }, { "path": "cta2.link", "maxLength": 300 }],
    slots: [{ "path": "sections.0.media", "width": 400, "height": 500, "fit": "cover", "resize": false }, { "path": "sections.1.media", "width": 400, "height": 500, "fit": "cover", "resize": false }, { "path": "sections.2.media", "width": 400, "height": 500, "fit": "cover", "resize": false }, { "path": "sections.3.media", "width": 400, "height": 500, "fit": "cover", "resize": false }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 28 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
