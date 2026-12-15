/*! tracking-in-photo-strip-page-header · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var TrackingInPhotoStripPageHeader = (() => {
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

  // components/tracking-in-photo-strip-page-header/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/tracking-in-photo-strip-page-header/src/runtime/scope.js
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

  // components/tracking-in-photo-strip-page-header/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/tracking-in-photo-strip-page-header/src/runtime/media.js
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
    const box2 = document.createElement("div");
    box2.className = className ? `slot ${className}` : "slot";
    box2.dataset.mediaPath = path;
    box2.dataset.slot = path;
    const ratio = assetRatioOf(entry, slot);
    if (ratio) {
      box2.classList.add("follows-asset");
      box2.style.setProperty("--asset-ratio", `${ratio[0]} / ${ratio[1]}`);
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
    box2.append(node);
    return box2;
  }

  // components/tracking-in-photo-strip-page-header/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/tracking-in-photo-strip-page-header/src/runtime/form.js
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

  // components/tracking-in-photo-strip-page-header/src/runtime/element.js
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

  // components/tracking-in-photo-strip-page-header/src/scenes.js
  var n = (v) => Math.round(v * 10) / 10;
  var r = (x, y, w, h, cl, rx = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${rx}"` : ""} class="${cl}"/>`;
  var c = (cx, cy, rr, cl) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(rr)}" class="${cl}"/>`;
  var e = (cx, cy, rx, ry, cl) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" class="${cl}"/>`;
  var p = (d, cl) => `<path d="${d}" class="${cl}"/>`;
  var ln = (d, cl = "s-o") => `<path d="${d}" class="sl ${cl}"/>`;
  var th = (d, cl, w) => `<path d="${d}" class="sx ${cl}" stroke-width="${w}"/>`;
  var fine = (s) => `<g class="fine">${s}</g>`;
  var life = (kind, s, origin = "50% 0%", i = 0) => `<g class="life" data-life="${kind}"${i ? ` data-i="${i}"` : ""} style="transform-origin:${origin}">${s}</g>`;
  var steam = (x, y, h = 24) => `<path class="steam" data-life="steam" pathLength="1" d="M${n(x)} ${n(y)}c-5 ${n(-h / 4)} 5 ${n(-h / 4)} 0 ${n(-h / 2)}s5 ${n(-h / 4)} 0 ${n(-h / 2)}"/>`;
  var grow = (k, cx, cy, s) => `<g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${s}</g>`;
  var sym = (S, x, y, s, cl = "mkf") => `<svg x="${n(x)}" y="${n(y)}" width="${s}" height="${s}" viewBox="${S[0]}" class="${cl}">${S[1]}</svg>`;
  var SPRIG = ["0 0 24 24", '<path d="M11.2 3h1.6v18h-1.6z"/><ellipse cx="8.4" cy="8" rx="2.4" ry="3.6" transform="rotate(-35 8.4 8)"/><ellipse cx="15.6" cy="8" rx="2.4" ry="3.6" transform="rotate(35 15.6 8)"/><ellipse cx="8.4" cy="13.4" rx="2.4" ry="3.6" transform="rotate(-35 8.4 13.4)"/><ellipse cx="15.6" cy="13.4" rx="2.4" ry="3.6" transform="rotate(35 15.6 13.4)"/><ellipse cx="12" cy="3.8" rx="1.9" ry="3"/>'];
  var SYMBOLS = {
    shop: ["0 0 24 24", '<path d="M3.2 4h17.6l1.8 6.4H1.4z"/><path d="M1.4 10.4a2.65 2.65 0 0 0 5.3 0a2.65 2.65 0 0 0 5.3 0a2.65 2.65 0 0 0 5.3 0a2.65 2.65 0 0 0 5.3 0z"/><path fill-rule="evenodd" d="M4 14.6h16V21H4zM10.2 16.4V21h3.6v-4.6z"/>'],
    studio: ["0 0 24 24", '<path d="M12 1.5c.9 6.4 3.7 9.6 10.5 10.5-6.8.9-9.6 4.1-10.5 10.5-.9-6.4-3.7-9.6-10.5-10.5C8.3 11.1 11.1 7.9 12 1.5z"/>'],
    bakery: SPRIG,
    cafe: ["0 0 24 24", '<path d="M4 11h13v3.5a5.5 5.5 0 0 1-5.5 5.5h-2A5.5 5.5 0 0 1 4 14.5z"/><path d="M17 12.2h1.3a2.9 2.9 0 0 1 0 5.8H16.6v-1.7h1.7a1.2 1.2 0 0 0 0-2.4H17z"/><rect x="2.5" y="20.6" width="17" height="1.7" rx=".85"/><path d="M8.2 2.4c-1.5 1.6 1.3 2.7-.1 4.6l1.2.7c1.9-2.6-.9-3.6.1-4.5z"/><path d="M12.4 2.4c-1.5 1.6 1.3 2.7-.1 4.6l1.2.7c1.9-2.6-.9-3.6.1-4.5z"/>'],
    flowers: ["0 0 24 24", '<rect x="11.2" y="11" width="1.6" height="11.5" rx=".8"/><path d="M6.5 3.2l2.8 2.6L12 2.2l2.7 3.6 2.8-2.6V9a5.5 5.5 0 0 1-11 0z"/><path d="M11.6 20c-3.4-.2-5.8-2.4-6.6-5.6 3.3.1 5.8 2 6.6 5.6z"/><path d="M12.4 18c3.4-.2 5.8-2.4 6.6-5.6-3.3.1-5.8 2-6.6 5.6z"/>'],
    rooms: ["0 0 24 24", '<path fill-rule="evenodd" d="M7.5 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 3.3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z"/><path d="M11.6 10.3l10 10-1.7 1.7-1.6-1.6-1.6 1.6-1.4-1.4 1.6-1.6-1.2-1.2-1.6 1.6-1.4-1.4 1.6-1.6-4.4-4.4z"/>'],
    spa: ["0 0 24 24", '<path d="M2.5 21.5C2.5 12 7.6 4.9 17.2 4c-.3 9.6-5.7 16.6-14.7 17.5z"/><path d="M19.6 12.6c1.7 2.3 2.6 3.9 2.6 5.2a2.6 2.6 0 0 1-5.2 0c0-1.3.9-2.9 2.6-5.2z"/>']
  };
  var SCENES = ["shop", "studio", "bakery", "cafe", "flowers", "rooms", "spa"];
  var room = (wains = 0) => r(0, 0, 480, 200, "w") + (wains ? r(0, wains, 480, 186 - wains, "d") + r(0, wains - 2, 480, 3, "h") : "") + r(0, 186, 480, 14, "f") + r(0, 184.5, 480, 1.5, "d");
  var bricks = (xs) => {
    let d = "";
    for (const [x0, x1] of xs) for (let y = 52, row = 0; y < 176; y += 13, row++) for (let x = x0 + (row % 2 ? 10 : 0); x + 14 < x1; x += 30) d += `M${x} ${y}h14`;
    return fine(ln(d, "s-d"));
  };
  var win = (x, y, w, h, frame = "b", glass = "wm", bars = "cross") => r(x - 4, y - 4, w + 8, h + 8, `${frame} o`, 2) + r(x, y, w, h, glass) + (bars === "cross" || bars === "v" ? r(x + w / 2 - 1.5, y, 3, h, frame) : "") + (bars === "cross" || bars === "h" ? r(x, y + h / 2 - 1.5, w, 3, frame) : "");
  var sill = (x, y, w) => r(x, y, w, 5, "d o", 1);
  var awning = (x1, x2, y, h, cA, cB, edge = "wave") => {
    const count = Math.max(2, Math.round((x2 - x1) / 20)), sw = (x2 - x1) / count, dip = edge === "scallop" ? sw / 2 : sw / 3;
    let s = r(x1 - 4, y - 5, x2 - x1 + 8, 6, "k", 2) + r(x1, y, x2 - x1, h, cA);
    for (let i = 1; i < count; i += 2) s += r(x1 + i * sw, y, sw, h, cB);
    let outline = `M${n(x1)} ${n(y + h)}V${n(y)}H${n(x2)}V${n(y + h)}`;
    for (let i = 0; i < count; i++) {
      if (edge === "flat") {
        outline += `h${n(-sw)}`;
        continue;
      }
      s += p(`M${n(x1 + i * sw)} ${n(y + h)}a${n(sw / 2)} ${n(dip)} 0 0 0 ${n(sw)} 0z`, i % 2 ? cB : cA);
      outline += `a${n(sw / 2)} ${n(dip)} 0 0 1 ${n(-sw)} 0`;
    }
    return s + p(outline + "Z", "sl s-o") + fine(ln(`M${n(x1)} ${n(y + 5)}H${n(x2)}`, "s-d"));
  };
  var door = (x, y, w, h, cl = "b", round = true) => r(x - 6, y - 6, w + 12, h + 6, "d o", 2) + r(x, y, w, h, `${cl} o`, 1) + fine(r(x + 7, y + h * 0.54, w - 14, h * 0.36, "sl s-o", 1)) + (round ? c(x + w / 2, y + 24, 9, "wm o") + fine(ln(`M${x + w / 2 - 9} ${y + 24}h18M${x + w / 2} ${y + 15}v18`)) : "") + c(x + w - 9, y + h * 0.5, 2.8, "a o");
  var sign = (cx, y, S, dir = 1) => {
    const wx = cx - 30 * dir;
    return r(wx - 2, y - 8, 4, 16, "k", 1) + r(Math.min(wx, cx + 6 * dir), y - 1.5, 36, 3, "k", 1) + life("swing", ln(`M${cx} ${y}v9`) + c(cx, y + 22, 13, "a o") + sym(S, cx - 8, y + 14, 16));
  };
  var lamp = (cx, len, to, spread = 54) => life(
    "lamp",
    p(`M${cx - 7} ${len + 10}L${cx - spread} ${to}H${cx + spread}L${cx + 7} ${len + 10}Z`, "glow") + ln(`M${cx} -6V${len}`) + p(`M${cx - 15} ${len + 11}C${cx - 15} ${len - 2} ${cx + 15} ${len - 2} ${cx + 15} ${len + 11}Z`, "a o") + c(cx, len + 12, 3, "wm")
  );
  var pot = (cx, base, w, h, cl) => p(`M${n(cx - w / 2)} ${n(base - h)}h${n(w)}l${n(-w * 0.12)} ${n(h)}h${n(-w * 0.76)}z`, `${cl} o`) + r(cx - w / 2 - w * 0.06, base - h - 4, w * 1.12, 5, `${cl} o`, 1);
  var shrub = (cx, base, s = 1, potC = "t3", lc = "t1", dc = "d1") => {
    const top = base - 20 * s;
    return c(cx - 9 * s, top - 11 * s, 12 * s, `${dc} o`) + c(cx + 10 * s, top - 10 * s, 11 * s, `${dc} o`) + c(cx, top - 21 * s, 14 * s, `${lc} o`) + fine(c(cx - 4 * s, top - 27 * s, 4 * s, "h1") + c(cx + 6 * s, top - 18 * s, 3 * s, "h1")) + pot(cx, base, 24 * s, 20 * s, potC);
  };
  var leaf = (x, y, len, ang, cl, wid = 0.2) => `<ellipse cx="0" cy="${n(-len / 2)}" rx="${n(len * wid)}" ry="${n(len / 2)}" transform="translate(${n(x)} ${n(y)}) rotate(${ang})" class="${cl} o"/>`;
  var fan = (x, y, lens, angs, cls, wid) => angs.map((a, i) => leaf(x, y, lens[i % lens.length], a, cls[i % cls.length], wid)).join("");
  var vines = (cx, y, list, lc = "t1", sc = "d1") => list.map(([dx, len]) => {
    let s = th(`M${cx + dx} ${y}c${n(dx * 0.4)} ${n(len * 0.3)} ${n(-dx * 0.3)} ${n(len * 0.6)} ${n(dx * 0.2)} ${len}`, `s-${sc}`, 1.6);
    for (let t = 8, i = 0; t <= len; t += 9, i++) s += e(cx + dx + dx * 0.15 * (t / len) + (i % 2 ? 3 : -3), y + t, 3.4, 2.2, `${i % 2 ? lc : sc} o`);
    return s;
  }).join("");
  var hangPot = (cx, y, potC, list, from = -6) => ln(`M${cx - 8} ${y - 10}L${cx} ${from}L${cx + 8} ${y - 10}`, "s-k") + vines(cx, y + 2, list) + pot(cx, y + 12, 22, 12, potC);
  var jar = (x, base, w, h, cl, lid = "p") => r(x, base - h, w, h, `${cl} o`, 3) + r(x - 1, base - h - 4, w + 2, 4, `${lid} o`, 1);
  var tin = (x, base, w, h, cl) => r(x, base - h, w, h, `${cl} o`, 1) + fine(r(x, base - h + 4, w, 2.2, "p"));
  var bottle = (x, base, w, h, cl) => p(`M${n(x)} ${n(base)}V${n(base - h * 0.56)}q0 ${n(-h * 0.14)} ${n(w * 0.32)} ${n(-h * 0.18)}V${n(base - h)}h${n(w * 0.36)}v${n(h * 0.26)}q${n(w * 0.32)} ${n(h * 0.04)} ${n(w * 0.32)} ${n(h * 0.18)}V${n(base)}z`, `${cl} o`);
  var box = (x, base, w, h, cl, tie = "a") => r(x, base - h, w, h, `${cl} o`, 1) + r(x + w / 2 - 1.5, base - h, 3, h, tie);
  var goods = (x, base, w, cl, seed = 0) => {
    const kinds = [[8, 12, "jar"], [11, 8, "box"], [5, 15, "bot"], [9, 10, "jar"], [13, 9, "box"], [7, 12, "tin"]];
    let s = "", at = x + 4;
    for (let i = seed; ; i++) {
      const [kw, kh, kind] = kinds[i % kinds.length];
      if (at + kw > x + w - 4) break;
      s += kind === "bot" ? bottle(at, base, kw, kh, cl).replace(' o"', '"') : kind === "jar" ? r(at, base - kh, kw, kh, cl, 2) + r(at - 0.8, base - kh - 2.4, kw + 1.6, 2.4, cl) : r(at, base - kh, kw, kh, cl);
      at += kw + 3.5;
    }
    return s;
  };
  var chair = (cx, base, dir = 1, cl = "s-b") => th(`M${cx - 13} ${base}L${cx - 10} ${base - 30}M${cx + 13} ${base}L${cx + 10} ${base - 30}M${cx - 16} ${base - 31}H${cx + 16}M${cx + 12 * dir} ${base - 31}C${cx + 15 * dir} ${base - 50} ${cx + 20 * dir} ${base - 66} ${cx + 8 * dir} ${base - 70}C${cx - 4 * dir} ${base - 73} ${cx - 2 * dir} ${base - 52} ${cx + 6 * dir} ${base - 31}`, cl, 3.4);
  var table = (cx, base, w, cl = "b", top = 48) => r(cx - w / 2, base - top, w, 5, `${cl} o`, 2) + th(`M${cx} ${base - top + 5}V${base - 2}M${cx - 14} ${base - 1}H${cx + 14}`, `s-${cl}`, 3.4);
  var bun = (cx, base, w, cl = "t0") => p(`M${n(cx - w / 2)} ${base}a${n(w / 2)} ${n(w * 0.42)} 0 0 1 ${w} 0z`, `${cl} o`) + fine(ln(`M${n(cx - w * 0.22)} ${n(base - w * 0.2)}l${n(w * 0.12)} ${n(-w * 0.1)}M${n(cx + 0.02 * w)} ${n(base - w * 0.27)}l${n(w * 0.12)} ${n(-w * 0.08)}`, "s-o"));
  var croissant = (cx, base, w, cl) => p(`M${n(cx - w / 2)} ${base}q${n(w / 2)} ${n(-w * 0.95)} ${w} 0q${n(-w / 2)} ${n(-w * 0.35)} ${-w} 0z`, `${cl} o`) + fine(ln(`M${n(cx - w * 0.18)} ${n(base - w * 0.12)}l${n(-w * 0.05)} ${n(-w * 0.22)}M${n(cx + w * 0.18)} ${n(base - w * 0.12)}l${n(w * 0.05)} ${n(-w * 0.22)}`));
  var flower = (cx, cy, rr, petal, mid = "wm") => {
    let s = "";
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      s += c(cx + Math.cos(a) * rr * 0.55, cy + Math.sin(a) * rr * 0.55, rr * 0.5, `${petal} o`);
    }
    return s + c(cx, cy, rr * 0.36, `${mid} o`);
  };
  var tulip = (cx, cy, s, cl) => p(`M${n(cx - 6 * s)} ${n(cy - 10 * s)}l${n(3 * s)} ${n(3 * s)} ${n(3 * s)} ${n(-4 * s)} ${n(3 * s)} ${n(4 * s)} ${n(3 * s)} ${n(-3 * s)}v${n(6 * s)}a${n(6 * s)} ${n(6 * s)} 0 0 1 ${n(-12 * s)} 0z`, `${cl} o`);
  var stem = (x0, y0, x1, y1, bend = 0) => th(`M${x0} ${y0}Q${n((x0 + x1) / 2 + bend)} ${n((y0 + y1) / 2)} ${x1} ${y1}`, "s-d1", 2.4);
  var towel = (x, y, w, cl) => r(x, y, w, 9, `${cl} o`, 4) + fine(ln(`M${x + 4} ${y + 4.5}h${w - 8}`, "s-o"));
  var rolled = (cx, cy, rr, cl) => c(cx, cy, rr, `${cl} o`) + fine(ln(`M${cx} ${cy}m-${n(rr * 0.25)} 0a${n(rr * 0.25)} ${n(rr * 0.25)} 0 1 1 ${n(rr * 0.5)} 0a${n(rr * 0.55)} ${n(rr * 0.55)} 0 1 1 ${n(-rr * 1.05)} 0`));
  var candle = (cx, base, w, h) => r(cx - w / 2, base - h, w, h, "p o", 2) + life("flame", p(`M${cx} ${base - h - 15}c4 5 5 9 0 12c-5 -3 -4 -7 0 -12z`, "wm o"), "50% 100%") + c(cx, base - h - 8, 16, "glow");
  var store = (S, fill, extra = {}) => ({
    back: room() + bricks([[0, 96], [384, 480]]) + r(92, 18, 296, 16, "b o", 2) + fine(r(100, 22, 280, 8, "sl s-o", 1)) + (extra.back ?? win(112, 100, 84, 70, "b", "wm", "none") + win(284, 100, 84, 70, "b", "wm", "none") + fill + sill(106, 172, 96) + sill(278, 172, 96)),
    mid: (extra.edge === "none" ? "" : awning(100, 380, 40, 24, "t2", "h", extra.edge || "wave")) + (extra.door ?? door(214, 92, 52, 94, "b") + r(202, 182, 76, 4, "d o", 1)) + sign(extra.signX ?? 304, 86, S, extra.signDir ?? 1),
    front: extra.front || ""
  });
  var SCENE = {
    shop: [
      () => store(
        SYMBOLS.shop,
        r(112, 122, 84, 2.5, "b") + r(112, 146, 84, 2.5, "b") + goods(112, 122, 84, "d", 0) + goods(112, 146, 84, "d", 2) + goods(112, 170, 84, "d", 4) + r(284, 122, 84, 2.5, "b") + r(284, 146, 84, 2.5, "b") + goods(284, 122, 84, "d", 3) + goods(284, 146, 84, "d", 1) + goods(284, 170, 84, "d", 5),
        { front: shrub(186, 186, 0.92) }
      ),
      () => ({
        back: room(130) + r(70, 56, 340, 4, "d o", 1) + fine(jar(84, 56, 14, 16, "t0") + jar(104, 56, 12, 12, "t3") + tin(368, 56, 14, 18, "t2") + jar(388, 56, 12, 14, "p")),
        mid: r(146, 110, 188, 8, "d0 o", 2) + r(152, 118, 176, 68, "t0 o") + r(162, 128, 46, 50, "h0 o", 1) + r(217, 128, 46, 50, "h0 o", 1) + r(272, 128, 46, 50, "h0 o", 1) + r(165, 107, 26, 3, "k", 1) + p("M168 107a10 10 0 0 1 20 0z", "a o") + c(178, 95.5, 2.2, "a o") + r(220, 78, 32, 32, "p o") + ln("M220 78l5.3 -5 5.3 5 5.3 -5 5.4 5 5.3 -5 5.4 5", "s-o") + fine(ln("M226 92h20", "s-d")) + r(276, 102, 32, 8, "t3 o", 2) + r(290, 88, 4, 14, "k") + p("M272 88h40l-5 6h-30z", "h o") + c(286, 83, 5.5, "t2 o") + c(298, 84, 4.5, "t1 o") + lamp(240, 36, 110, 50),
        front: r(380, 154, 64, 32, "d0 o", 1) + fine(ln("M380 164h64M380 175h64", "s-o")) + c(392, 150, 7, "t2 o") + c(408, 151, 6, "t3 o") + c(423, 150, 7, "t2 o")
      }),
      () => ({
        back: room() + r(118, 22, 244, 6, "d3 o", 1) + r(118, 28, 8, 158, "d3 o") + r(354, 28, 8, 158, "d3 o") + r(126, 68, 228, 5, "d3 o") + r(126, 110, 228, 5, "d3 o") + r(126, 152, 228, 5, "d3 o") + fine(r(126, 28, 228, 2, "d")),
        mid: jar(134, 68, 22, 26, "t1") + tin(162, 68, 18, 22, "t0") + bottle(186, 68, 12, 34, "b") + bottle(201, 68, 12, 30, "t1") + life("rock", jar(220, 68, 24, 30, "t3"), "50% 100%") + r(252, 61, 38, 7, "p o", 2) + r(254, 54, 34, 7, "t1 o", 2) + r(253, 47, 36, 7, "h3 o", 2) + tin(298, 68, 20, 26, "h0") + jar(324, 68, 22, 20, "t0") + box(134, 110, 30, 22, "p", "t3") + tin(170, 110, 16, 28, "t3") + jar(192, 110, 20, 24, "h1") + bottle(218, 110, 12, 36, "t0") + bottle(233, 110, 12, 32, "b") + tin(252, 110, 22, 18, "t1") + box(280, 110, 30, 26, "t0", "p") + jar(316, 110, 26, 22, "p", "t3") + jar(136, 152, 30, 30, "h0", "b") + r(174, 128, 44, 24, "d0 o", 2) + fine(ln("M174 136h44M174 144h44", "s-o")) + bottle(226, 152, 13, 32, "t3") + tin(246, 152, 20, 22, "h1") + r(272, 145, 44, 7, "t1 o", 2) + r(274, 138, 40, 7, "p o", 2) + r(272, 131, 44, 7, "t0 o", 2) + jar(322, 152, 24, 26, "t1", "a"),
        front: th("M384 188L356 18M410 188L382 18", "s-d0", 5) + th("M379 158H405M374 126H400M369 94H395M364 62H390M359 32H385", "s-d0", 4)
      }),
      () => ({
        back: room() + win(184, 40, 112, 80, "b", "wm", "cross") + c(214, 86, 14, "h") + c(232, 90, 10, "h") + r(186, 96, 108, 24, "h") + fine(r(196, 80, 4, 16, "d")) + sill(176, 120, 128) + fine(r(0, 186, 480, 14, "f") + ln("M0 193h480M40 186v14M120 186v14M200 186v14M280 186v14M360 186v14M440 186v14", "s-d")),
        mid: ln("M176 78H304", "s-k") + life("sway", r(186, 78, 108, 40, "p o") + fine(ln("M204 82v34M222 82v34M240 82v34M258 82v34M276 82v34", "s-d")) + r(186, 78, 108, 5, "t2 o")) + pot(276, 120, 20, 15, "t0") + fan(276, 103, [22, 18, 20], [-38, -10, 16, 40], ["t1", "d1"], 0.24),
        front: table(240, 186, 70, "b", 50) + c(240, 130, 5, "p o") + chair(192, 186, -1) + chair(288, 186, 1)
      })
    ],
    studio: [
      () => ({
        back: room() + r(282, 26, 98, 160, "k o", 1) + r(286, 30, 90, 156, "h") + r(329, 30, 4, 156, "k") + r(298, 70, 26, 34, "t2 o", 1) + c(311, 87, 7, "t3") + th("M364 184V64Q364 46 348 48", "s-k", 2.4) + p("M338 46q10 -10 20 0z", "a o") + c(348, 50, 8, "glow") + fine(ln("M290 40l20 -10M290 60l40 -20M342 40l30 -15", "s-p")),
        mid: r(212, 24, 56, 162, "k o", 1) + r(216, 28, 48, 158, "h") + fine(ln("M222 60l30 -24M222 90l40 -34M226 150l34 -28", "s-p")) + r(220, 108, 40, 5, "a o", 2.5) + sign(184, 56, SYMBOLS.studio, 1),
        front: r(118, 156, 82, 6, "d0 o", 2) + r(124, 162, 5, 24, "d0") + r(189, 162, 5, 24, "d0") + fan(298, 160, [70, 60, 64, 54], [-26, -8, 8, 24, -16, 16], ["t1", "d1"], 0.12) + pot(298, 186, 26, 26, "t3")
      }),
      () => ({
        back: room() + r(150, 38, 74, 52, "h o", 2) + fine(r(158, 46, 22, 16, "p") + r(186, 48, 28, 12, "t2") + r(162, 68, 30, 14, "t3")) + r(296, 36, 60, 46, "p o", 1) + r(304, 44, 44, 30, "t2") + c(326, 58, 8, "a") + fine(r(304, 66, 44, 8, "t3")),
        mid: r(108, 128, 264, 6, "h0 o", 2) + r(120, 134, 5, 52, "d0") + r(355, 134, 5, 52, "d0") + p("M198 126L226 128L226 94L201 91Z", "p o") + p("M226 128L254 126L251 91L226 94Z", "p o") + fine(ln("M204 100l18 2M204 108l18 2M204 116l18 2M231 102l17 -2M231 110l17 -2M231 118l17 -2", "s-d")) + r(258, 123, 30, 3, "a o", 1.5) + bottle(295, 128, 12, 30, "t3") + stem(301, 98, 312, 62, -6) + c(313, 59, 5, "a o") + leaf(306, 84, 14, 50, "t1") + lamp(240, 36, 128, 52),
        front: th("M64 186L70 120M98 186L92 120M60 122Q81 98 102 122", "s-b", 4) + r(58, 140, 46, 5, "b o", 2)
      }),
      () => {
        const frame = (x, y, w, h, art) => ln(`M${x + w / 2} 20L${x + 8} ${y}M${x + w / 2} 20L${x + w - 8} ${y}`, "s-k") + r(x, y, w, h, "d0 o", 1) + r(x + 5, y + 5, w - 10, h - 10, "p") + art;
        return {
          back: room() + r(0, 18, 480, 3, "d"),
          mid: frame(126, 40, 56, 68, p("M141 96V72a13 13 0 0 1 26 0v24z", "t0 o")) + life("tilt", frame(194, 30, 72, 90, c(230, 75, 22, "t3 o")), "50% 0%") + frame(278, 52, 52, 52, r(288, 64, 32, 9, "t1 o", 2) + r(288, 82, 32, 9, "t1 o", 2)) + frame(342, 36, 50, 62, [56, 67, 78].flatMap((y) => [355, 367, 379].map((x) => c(x, y, 3.6, "b"))).join("")),
          front: r(282, 148, 26, 4, "d0 o", 1) + th("M287 152V186M303 152V186", "s-d0", 3) + r(289, 138, 10, 10, "p o", 2) + p("M330 186V150q0 -34 36 -34q36 0 36 34V186z", "t1 o") + r(326, 150, 80, 20, "h1 o", 6) + r(330, 170, 6, 16, "d1") + r(396, 170, 6, 16, "d1")
        };
      },
      () => ({
        back: room() + r(150, 44, 180, 142, "p o", 2) + [0, 1, 2].flatMap((j) => [0, 1, 2].map((i) => r(156 + i * 58, 50 + j * 45, 52, 39, "d"))).join(""),
        mid: r(162, 59, 9, 30, "t0 o", 1) + r(173, 61, 9, 28, "t1 o", 1) + r(184, 57, 9, 32, "t2 o", 1) + fine(r(162, 66, 9, 4, "p") + r(173, 68, 9, 4, "p") + r(184, 64, 9, 4, "p")) + r(220, 81, 40, 8, "t3 o", 1) + r(223, 73, 34, 8, "t1 o", 1) + c(286, 81, 8, "t3 o") + r(298, 75, 14, 14, "t0 o", 1) + pot(182, 134, 20, 16, "t2") + fan(182, 118, [16, 14], [-30, 0, 30], ["t1", "d1"], 0.26) + r(220, 108, 8, 26, "t2 o", 1) + r(229, 104, 8, 30, "p o", 1) + r(238, 110, 8, 24, "t0 o", 1) + bottle(290, 134, 16, 28, "t1") + r(162, 160, 40, 19, "t0 o", 3) + fine(ln("M162 167h40M162 173h40", "s-o")) + r(220, 160, 40, 19, "t2 o", 3) + r(278, 160, 40, 19, "t0 o", 3),
        front: life("sway", vines(300, 38, [[-10, 46], [0, 64], [12, 38]]), "50% 0%") + pot(300, 44, 26, 16, "t2"),
        zoom: 1.08
      })
    ],
    bakery: [
      () => store(
        SYMBOLS.bakery,
        r(112, 128, 84, 2.5, "b") + bun(128, 128, 18) + bun(150, 128, 20) + bun(172, 128, 18) + bun(190, 128, 12) + r(122, 156, 36, 14, "d0 o", 2) + th("M128 156l8 -26M137 156l4 -28M146 156l-2 -27", "s-h0", 4) + bun(174, 170, 22, "h0") + r(296, 156, 60, 14, "p o", 2) + r(306, 136, 40, 20, "t3 o", 3) + r(306, 136, 40, 5, "p") + c(326, 132, 2.6, "a") + p("M300 156v-26a26 26 0 0 1 52 0v26", "sl s-o") + c(326, 103, 3, "p o") + bun(300, 128, 14) + bun(318, 128, 16) + bun(352, 128, 14),
        { edge: "scallop", front: r(272, 136, 30, 36, "k o", 2) + th("M276 172l-6 14M298 172l6 14", "s-d0", 3) + fine(r(276, 140, 22, 28, "sl s-p", 1)) }
      ),
      () => ({
        back: room(130) + r(60, 54, 360, 4, "d o", 1) + fine(bun(86, 54, 22) + bun(112, 54, 18) + bun(380, 54, 22) + bun(404, 54, 16)),
        mid: r(146, 140, 188, 46, "t0 o") + fine(r(156, 150, 168, 26, "sl s-o", 2)) + r(150, 96, 180, 44, "h o") + r(146, 92, 188, 5, "b o", 2) + r(150, 118, 180, 2.5, "b") + croissant(170, 117, 24, "t2") + croissant(198, 117, 24, "d2") + croissant(226, 117, 24, "t2") + bun(256, 117, 20) + bun(282, 117, 20) + bun(306, 117, 20) + [172, 198, 224, 250].map((x) => c(x, 130, 9, "t0 o") + fine(ln(`M${x} 130m-2.5 0a2.5 2.5 0 1 1 5 0a5 5 0 1 1 -10 0`))).join("") + croissant(286, 139, 26, "d2") + croissant(312, 139, 24, "t2") + r(236, 76, 8, 16, "p o") + r(208, 72, 64, 5, "p o", 2) + r(214, 46, 52, 26, "t3 o", 3) + p("M214 50h52v4c-4 4 -8 -2 -12 2s-8 -2 -12 2s-8 -2 -14 2s-8 -2 -14 0z", "p") + c(240, 42, 3.4, "a o") + lamp(340, 36, 92, 34),
        front: ""
      }),
      () => ({
        back: room() + p("M138 186V100a102 84 0 0 1 204 0V186z", "t3 o") + fine(ln("M150 120h20M182 120h20M278 120h20M310 120h20M162 134h20M296 134h20M150 148h20M310 148h20M162 162h20M298 162h20M176 90h20M284 90h20M200 70h20M260 70h20M230 60h20", "s-d3")) + p("M196 172V132a44 40 0 0 1 88 0V172z", "b o") + th("M206 170V134a34 30 0 0 1 68 0V170", "s-a", 4) + fine(c(220, 166, 3, "wm") + c(232, 168, 2.4, "wm") + c(262, 167, 3, "wm")) + r(182, 172, 116, 8, "d3 o", 1) + r(178, 180, 124, 6, "d3 o", 1),
        mid: life("peel", r(258, 160, 168, 4, "d0 o", 2) + p("M206 164h56l-6 -6h-44z", "d0 o") + bun(220, 158, 18) + bun(238, 158, 18) + bun(255, 158, 15), "50% 50%") + steam(226, 146, 26) + steam(246, 144, 30),
        front: [[110, 178], [126, 178], [142, 178], [158, 178], [118, 164], [134, 164], [150, 164], [126, 150], [142, 150]].map(([x, y]) => c(x, y, 7.5, "t0 o") + fine(c(x, y, 3, "d0"))).join("")
      }),
      () => ({
        back: room() + r(140, 38, 200, 6, "b o", 2) + fine(ln("M178 44v6M224 44v6M266 44v6", "s-k")) + r(152, 124, 176, 5, "d o", 1),
        mid: life("hook", th("M178 44v10", "s-k", 1.6) + r(175, 54, 6, 22, "d0 o", 2) + p("M178 74c-14 8 -16 34 0 40c16 -6 14 -32 0 -40z", "sl s-p") + p("M178 74c-6 10 -6 30 0 40M178 74c6 10 6 30 0 40", "sl s-p"), "50% 0%") + ln("M224 44v8", "s-k") + r(219, 52, 10, 6, "d0 o", 2) + r(220, 58, 8, 50, "t0 o", 3) + r(219, 108, 10, 6, "d0 o", 2) + ln("M266 44v8", "s-k") + r(261, 52, 10, 22, "b o", 2) + p("M262 74h8v40c-2 4 -6 4 -8 0z", "p o") + fine(ln("M270 80l2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2", "s-d")) + [178, 222, 268].map((x) => p(`M${x - 20} 124h40l-4 -12h-32z`, "t0 o") + fine(ln(`M${x - 17} 120h34M${x - 15} 116h30`, "s-d0"))).join(""),
        front: p("M282 186c-6 -18 -4 -38 4 -46l6 -6h20l6 6c8 8 10 28 4 46z", "p o") + ln("M290 140c6 4 18 4 24 0", "s-o") + sym(SPRIG, 288, 150, 28, "d0")
      })
    ],
    cafe: [
      () => store(SYMBOLS.cafe, "", {
        back: win(166, 86, 148, 54, "b", "wm", "none") + r(200, 102, 60, 32, "d") + r(210, 128, 12, 6, "d") + r(238, 128, 12, 6, "d") + r(264, 112, 14, 22, "d", 2) + r(286, 120, 10, 14, "d", 1) + r(184, 116, 10, 18, "d", 1) + r(158, 140, 164, 6, "d o", 1) + r(94, 92, 46, 94, "b o", 1) + c(130, 140, 2.6, "a"),
        door: "",
        signX: 340,
        signDir: -1,
        front: [196, 284].map((x) => r(x - 12, 146, 24, 5, "b o", 2) + th(`M${x - 9} 151L${x - 13} 186M${x + 9} 151L${x + 13} 186M${x - 11} 170H${x + 11}`, "s-b", 3)).join("") + th("M372 186L382 132M408 186L398 132", "s-d0", 3.4) + r(374, 136, 32, 36, "k o", 2) + fine(r(378, 140, 24, 28, "sl s-p", 1))
      }),
      () => ({
        back: room(146) + r(60, 52, 360, 4, "d o", 1) + fine([84, 102, 120, 360, 378, 396].map((x, i) => r(x, 40, 14, 12, i % 2 ? "p o" : "t3 o", 2)).join("")),
        mid: r(116, 146, 248, 6, "d0 o", 2) + r(120, 152, 240, 34, "t0 o") + r(174, 92, 116, 54, "p o", 4) + r(170, 87, 124, 5, "k o", 2) + r(186, 74, 14, 13, "t3 o", 2) + r(204, 76, 14, 11, "t2 o", 2) + r(222, 74, 14, 13, "a o", 2) + r(184, 98, 96, 18, "h o", 3) + c(206, 107, 6, "p o") + c(258, 107, 6, "p o") + fine(ln("M206 107l3 -3M258 107l-3 -3")) + r(196, 122, 18, 8, "a o", 2) + r(250, 122, 18, 8, "a o", 2) + th("M214 126h14M268 126h14", "s-k", 3) + r(199, 136, 12, 10, "p o", 2) + r(253, 136, 12, 10, "p o", 2) + th("M292 110c8 4 8 20 4 30", "s-a", 3) + r(318, 112, 26, 34, "b o", 3) + p("M314 112l4 -26h18l4 26z", "h o") + fine(e(322, 104, 2, 1.4, "d0") + e(330, 100, 2, 1.4, "d0") + e(327, 96, 2, 1.4, "d0")) + lamp(232, 36, 87, 46),
        front: ""
      }),
      () => ({
        back: room() + r(0, 168, 480, 18, "t0 o") + fine(ln("M0 174h480", "s-d0")),
        mid: grow(1.15, 240, 168, e(250, 167, 48, 6, "p o") + p("M214 126h72v14a36 28 0 0 1 -72 0z", "p o") + th("M286 133c15 -1 16 20 -1 21", "s-p", 5) + ln("M286 130c19 -2 21 26 -2 28M286 136c11 0 12 14 -1 15") + e(250, 126, 36, 5.5, "d0 o") + p("M238 126c6 -4 18 -4 24 0c-6 3 -18 3 -24 0z", "h0") + fine(ln("M240 126h20", "s-d0")) + r(298, 162, 26, 3, "k", 1.5) + e(325, 163.5, 5, 2.6, "k") + `<g transform="rotate(-34 184 66)">` + p("M164 40h40v42a8 8 0 0 1 -8 8h-24a8 8 0 0 1 -8 -8z", "h o") + p("M204 46l12 -4v6l-12 4z", "h o") + th("M164 52c-12 0 -12 22 0 22", "s-a", 4) + `</g>` + th("M219 74C234 80 246 98 248 124", "s-o", 6) + th("M219 74C234 80 246 98 248 124", "s-p", 3.6) + `<path class="sx s-wm" stroke-width="1.4" stroke-dasharray="5 7" data-life="pour" d="M219 74C234 80 246 98 248 124"/>` + steam(236, 118, 26) + steam(264, 118, 30)),
        front: e(392, 170, 34, 5, "p o") + croissant(392, 168, 40, "t2")
      }),
      () => ({
        back: room() + r(128, 40, 224, 5, "b o", 2) + fine(ln("M160 45v6M200 45v6M280 45v6M320 45v6", "s-k")) + r(146, 120, 188, 5, "d o", 1),
        mid: [[160, "t0"], [200, "p"], [280, "h2"], [320, "t1"]].map(([x, cl]) => ln(`M${x} 45v8`, "s-k") + r(x - 10, 53, 20, 22, `${cl} o`, 3) + p(`M${x + 10} 57c8 0 8 12 0 12`, "sl s-o")).join("") + life("hook", ln("M240 45v8", "s-k") + r(230, 53, 20, 22, "a o", 3) + p("M250 57c8 0 8 12 0 12", "sl s-o"), "50% 0%") + [[156, "p"], [186, "t2"], [216, "t0"]].map(([x, cl]) => p(`M${x} 120v-30l4 -4h18l4 4v30z`, `${cl} o`) + e(x + 13, 104, 3.6, 5.4, "d0") + fine(ln(`M${x + 13} 100v8`, "s-p"))).join("") + p("M262 120a17 15 0 0 1 34 0z", "k o") + r(276, 98, 6, 8, "k", 2) + th("M294 112c8 -2 10 -10 18 -14", "s-k", 2.4) + th("M262 112c-8 -6 -4 -16 4 -12", "s-k", 2.4),
        front: pot(390, 186, 30, 26, "t2") + fan(390, 160, [40, 32, 36], [-30, -6, 14, 34], ["t1", "d1"], 0.2)
      })
    ],
    flowers: [
      () => store(SYMBOLS.flowers, "", {
        back: win(104, 96, 80, 74, "b", "wm", "none") + hangPot(144, 116, "t3", [[-8, 30], [0, 40], [8, 26]], 96) + sill(98, 172, 92) + door(318, 92, 50, 94, "b") + r(306, 182, 74, 4, "d o", 1),
        door: "",
        signX: 296,
        signDir: -1,
        front: r(186, 168, 108, 18, "d0 o", 1) + r(196, 152, 88, 16, "d0 o", 1) + r(208, 136, 64, 16, "d0 o", 1) + [[204, 168, "a"], [240, 168, "p"], [276, 168, "t3"], [222, 152, "t3"], [258, 152, "a"], [240, 136, "p"]].map(([x, base, fl], i) => (i % 2 ? fan(x, base - 14, [26, 22], [-24, 0, 22], ["t1", "d1"], 0.14) : "") + (fl === "p" ? flower(x - 5, base - 26, 8, "p") + flower(x + 6, base - 30, 7, "h3") : fl === "a" ? tulip(x - 6, base - 24, 0.8, "a") + tulip(x + 6, base - 28, 0.8, "t3") + stem(x - 6, base - 14, x - 6, base - 24) + stem(x + 6, base - 14, x + 6, base - 28) : flower(x, base - 28, 9, "t3", "wm") + leaf(x - 10, base - 14, 16, -40, "t1")) + p(`M${x - 10} ${base}l-2 -16h24l-2 16z`, "h o") + fine(ln(`M${x - 11} ${base - 11}h22`, "s-d"))).join("")
      }),
      () => ({
        back: room() + r(96, 30, 6, 24, "k") + r(196, 30, 6, 24, "k") + r(100, 32, 98, 14, "t2 o", 7) + p("M108 46h82v40c-14 6 -28 -6 -41 0s-28 6 -41 0z", "t2 o") + fine(ln("M120 60h58M120 70h58", "s-d2")),
        mid: r(104, 132, 272, 6, "d0 o", 2) + r(116, 138, 5, 48, "d0") + r(359, 138, 5, 48, "d0") + p("M196 130L262 104L262 130Z", "p o") + fan(262, 118, [30, 26, 24], [40, 66, 90, 112], ["t1", "d1"], 0.14) + flower(276, 104, 10, "a") + flower(292, 114, 9, "p") + tulip(272, 122, 0.9, "t3") + fine(ln("M210 124l46 -18", "s-d")) + r(306, 112, 18, 20, "t3 o", 3) + r(303, 110, 24, 4, "d0 o", 1) + r(303, 128, 24, 4, "d0 o", 1) + th("M324 122c10 2 14 8 22 8", "s-t3", 1.6) + c(168, 127, 4, "sl s-a") + c(178, 127, 4, "sl s-a") + th("M171 124l18 -8M175 124l18 -4", "s-k", 2) + lamp(250, 36, 130, 48),
        front: ""
      }),
      () => ({
        back: room() + r(126, 160, 228, 5, "d3 o", 2) + r(132, 165, 216, 21, "t3 o") + fine(ln("M180 165v21M240 165v21M300 165v21", "s-d3")),
        mid: grow(1.12, 240, 160, [
          [228, 96, 182, 50, -10, (x, y) => flower(x, y, 11, "a")],
          [234, 96, 214, 36, -6, (x, y) => tulip(x, y + 8, 1.1, "t3")],
          [240, 96, 244, 24, 4, (x, y) => flower(x, y, 13, "p", "a")],
          [246, 96, 272, 36, 8, (x, y) => tulip(x, y + 8, 1.1, "a")],
          [252, 96, 302, 54, 10, (x, y) => flower(x, y, 10, "t0")],
          [236, 96, 196, 70, -14, (x, y) => c(x, y, 4, "p o") + c(x - 8, y + 6, 3.4, "h3 o") + c(x + 6, y + 8, 3, "p o")],
          [246, 96, 290, 72, 12, (x, y) => c(x, y, 4, "h3 o") + c(x + 7, y + 5, 3.4, "p o") + c(x - 5, y + 9, 3, "a o")]
        ].map(([x0, y0, x1, y1, bend, head], i) => life("stem", stem(x0, y0, x1, y1, bend) + head(x1, y1), "50% 100%", i + 1)).join("") + fan(240, 100, [46, 40], [-52, -30, 30, 54], ["t1", "d1"], 0.12) + p("M214 160c-16 -10 -18 -40 -6 -52l6 -6h52l6 6c12 12 10 42 -6 52z", "b o") + r(208, 96, 64, 8, "b o", 3) + fine(ln("M210 126h60M212 132h56", "s-bh")) + e(306, 158, 4.5, 2.2, "a") + e(320, 159, 3.6, 1.8, "p o")),
        front: ""
      }),
      () => ({
        back: room() + r(140, 76, 200, 5, "d o", 1) + r(140, 132, 200, 5, "d o", 1),
        mid: pot(162, 76, 20, 16, "p") + c(156, 54, 7, "t1 o") + c(168, 52, 7, "d1 o") + c(162, 46, 7, "t1 o") + pot(198, 76, 16, 14, "t0") + fan(198, 62, [18, 14], [-20, 0, 20], ["t1", "d1"], 0.12) + pot(232, 76, 22, 20, "t2") + r(226, 36, 12, 22, "t1 o", 6) + r(219, 44, 7, 12, "t1 o", 3.5) + fine(ln("M232 40v14", "s-d1")) + pot(270, 76, 18, 14, "p") + fan(270, 62, [16, 20, 16], [-34, 0, 34], ["d1", "t1"], 0.3) + pot(176, 132, 26, 20, "t3") + fan(176, 112, [26, 22], [-40, -14, 14, 40], ["t1", "d1"], 0.22) + pot(222, 132, 18, 16, "p") + flower(222, 104, 8, "a") + stem(222, 116, 222, 108) + pot(262, 132, 22, 18, "t0") + c(256, 104, 8, "d1 o") + c(268, 104, 8, "t1 o") + c(262, 96, 8, "d1 o") + ln("M310 76v8", "s-k") + life("hook", ln("M310 84v4", "s-k") + r(298, 96, 26, 22, "b o", 4) + th("M300 98c0 -12 22 -12 22 0", "s-b", 3) + p("M298 112l-16 -10l2 -3l14 6z", "b o"), "50% 0%") + life("sway", vines(160, 140, [[-6, 30], [4, 42]]), "50% 0%"),
        front: pot(330, 186, 34, 28, "t3") + fan(330, 158, [48, 40, 44], [-40, -18, 0, 18, 40], ["t1", "d1"], 0.24)
      })
    ],
    rooms: [
      () => store(SYMBOLS.rooms, "", {
        back: [[82, 92], [348, 92]].map(([x, y]) => win(x + 12, y, 44, 64, "b", "wm", "cross") + r(x, y - 4, 10, 72, "t1 o", 1) + r(x + 58, y - 4, 10, 72, "t1 o", 1) + fine(ln(`M${x + 2} ${y + 6}h6M${x + 2} ${y + 14}h6M${x + 2} ${y + 22}h6M${x + 2} ${y + 30}h6M${x + 2} ${y + 38}h6M${x + 2} ${y + 46}h6M${x + 2} ${y + 54}h6M${x + 60} ${y + 6}h6M${x + 60} ${y + 14}h6M${x + 60} ${y + 22}h6M${x + 60} ${y + 30}h6M${x + 60} ${y + 38}h6M${x + 60} ${y + 46}h6M${x + 60} ${y + 54}h6`, "s-d1"))).join("") + r(178, 104, 6, 10, "k") + r(172, 112, 16, 20, "k o", 2) + r(175, 115, 10, 14, "wm") + c(180, 122, 16, "glow"),
        door: p("M206 86a34 30 0 0 1 68 0z", "wm o") + fine(ln("M240 86v-28M240 86l-22 -20M240 86l22 -20", "s-o")) + r(204, 86, 72, 4, "d o", 1) + r(208, 90, 64, 96, "b o", 1) + fine(r(214, 96, 24, 40, "sl s-bh", 1) + r(242, 96, 24, 40, "sl s-bh", 1) + r(214, 142, 24, 38, "sl s-bh", 1) + r(242, 142, 24, 38, "sl s-bh", 1)) + e(240, 108, 9, 6, "p o") + c(264, 140, 3, "a o") + r(198, 180, 84, 6, "d o", 1) + r(204, 174, 72, 6, "d o", 1),
        signX: 304,
        signDir: -1,
        edge: "none",
        front: [[184, "t3"], [296, "t3"]].map(([x, cl]) => pot(x, 186, 22, 18, cl) + th(`M${x} 168V140`, "s-d0", 2.4) + c(x, 132, 13, "t1 o") + fine(c(x - 4, 127, 4, "h1"))).join("")
      }),
      () => ({
        back: room() + r(266, 38, 76, 50, "d0 o", 2) + [282, 300, 318].map((x, i) => c(x, 46, 1.6, "k") + ln(`M${x} 46v6`, "s-k") + c(x, 56, 4, "sl s-p") + r(x - 1.2, 60, 2.4, 10, "p") + r(x - 4, 72, 8, 10, i === 1 ? "a o" : "p o", 1)).join(""),
        mid: r(146, 114, 188, 7, "d0 o", 2) + r(152, 121, 176, 65, "t0 o") + fine(r(162, 132, 156, 44, "sl s-o", 2)) + r(166, 111, 28, 3, "k", 1) + p("M169 111a11 11 0 0 1 22 0z", "a o") + c(180, 98.5, 2.4, "a o") + r(282, 108, 22, 6, "k o", 2) + th("M293 108L302 80L290 66", "s-k", 2.4) + p("M276 70l12 -12l12 12z", "b o") + p("M282 72l-26 42h62l-26 -42z", "glow") + r(232, 106, 30, 5, "p o", 1) + fine(r(236, 103, 22, 3, "h0")) + lamp(212, 36, 114, 46),
        front: r(360, 140, 46, 46, "a o", 5) + th("M372 140v-10h22v10", "s-k", 3) + fine(ln("M360 160h46", "s-o")) + c(368, 186, 3, "k") + c(398, 186, 3, "k")
      }),
      () => ({
        back: room() + win(336, 34, 70, 70, "b", "wm", "cross") + ln("M326 30H418", "s-k"),
        mid: r(168, 66, 144, 92, "d3 o", 12) + fine(r(180, 78, 120, 60, "sl s-o", 8)) + r(146, 132, 188, 30, "p o", 5) + r(146, 162, 188, 12, "d0 o", 2) + r(150, 174, 6, 12, "d0") + r(324, 174, 6, 12, "d0") + r(146, 142, 188, 12, "t1") + r(176, 114, 52, 20, "p o", 9) + r(234, 118, 40, 18, "h1 o", 8) + towel(282, 123, 40, "t1") + towel(285, 114, 34, "p") + r(104, 140, 36, 46, "t0 o", 2) + fine(ln("M104 160h36", "s-o")) + r(118, 120, 4, 20, "k") + p("M108 120l4 -16h16l4 16z", "a o") + p("M112 122l-20 18h56l-20 -18z", "glow") + life("sway", r(328, 30, 18, 86, "p o", 2) + fine(ln("M333 34v78M339 34v78", "s-d")), "50% 0%"),
        front: ""
      }),
      () => ({
        back: room() + r(146, 46, 104, 6, "d0 o", 2) + fine(ln("M168 52v6M226 52v6", "s-k")),
        mid: c(306, 86, 32, "d0 o") + c(306, 86, 25, "h") + fine(ln("M290 74l14 -10M294 92l22 -18", "s-p")) + life("hook", ln("M168 52v6", "s-k") + p("M150 78c0 -28 36 -28 36 0z", "t2 o") + e(168, 80, 26, 6, "t2 o") + r(152, 70, 32, 5, "a"), "50% 0%") + ln("M226 52v6", "s-k") + th("M216 76c0 -20 20 -20 20 0", "s-p", 3) + p("M208 76h36l4 44h-44z", "p o") + fine(r(214, 92, 24, 14, "sl s-o", 1)) + p("M206 186c0 -8 8 -10 14 -10h10c4 0 4 10 0 10z", "p o") + r(214, 176, 12, 5, "a", 2) + p("M240 186c0 -8 8 -10 14 -10h10c4 0 4 10 0 10z", "p o") + r(248, 176, 12, 5, "a", 2),
        front: r(330, 136, 70, 6, "d0 o", 2) + r(336, 142, 5, 44, "d0") + r(389, 142, 5, 44, "d0") + bottle(346, 136, 12, 26, "b") + c(374, 128, 8, "t1 o")
      })
    ],
    spa: [
      () => store(SYMBOLS.spa, "", {
        back: r(156, 52, 4, 10, "k") + c(158, 76, 26, "glow") + c(158, 76, 16, "p o") + fine(ln("M146 70h24M144 76h28M146 82h24", "s-d")) + r(152, 58, 12, 4, "k", 1) + r(152, 90, 12, 4, "k", 1),
        door: r(204, 74, 72, 112, "d o", 2) + r(210, 80, 60, 106, "d0 o", 1) + fine(ln("M225 80v106M240 80v106M255 80v106", "s-o")) + c(240, 114, 14, "k o") + c(240, 114, 10, "wm") + r(262, 134, 4, 18, "a o", 2) + r(196, 176, 88, 5, "h o", 2) + r(188, 181, 104, 5, "h o", 2),
        signX: 304,
        signDir: -1,
        edge: "none",
        front: [178, 302].map((x) => pot(x, 186, 22, 22, "p") + [-16, -8, -2, 4, 10, 18].map((a, i) => th(`M${x} 164Q${x + a * 0.6} ${120 - i % 2 * 10} ${x + a * 1.4} ${96 + i % 3 * 8}`, i % 2 ? "s-t1" : "s-d1", 2.6)).join("")).join("")
      }),
      () => ({
        back: room() + r(72, 56, 90, 4, "d o", 1) + r(318, 56, 90, 4, "d o", 1) + fine(pot(96, 56, 16, 12, "p") + c(96, 38, 7, "t0 o") + pot(380, 56, 16, 12, "p") + c(380, 38, 7, "t0 o")),
        mid: r(146, 128, 188, 58, "t0 o") + fine(ln("M162 128v58M178 128v58M194 128v58M210 128v58M226 128v58M242 128v58M258 128v58M274 128v58M290 128v58M306 128v58M322 128v58", "s-d0")) + r(140, 118, 200, 10, "h o", 3) + towel(170, 109, 46, "p") + towel(172, 100, 42, "t3") + towel(174, 91, 38, "p") + p("M228 106a22 12 0 0 0 44 0z", "b o") + e(242, 103, 7, 4, "d0 o") + e(256, 102, 6.5, 3.6, "p o") + e(249, 98, 5.5, 3, "t1 o") + candle(300, 118, 12, 22) + lamp(250, 36, 118, 46),
        front: ""
      }),
      () => ({
        back: room() + r(0, 170, 480, 16, "d2 o"),
        mid: grow(1.5, 240, 170, r(150, 160, 186, 10, "t0 o", 3) + fine(r(156, 163, 14, 4, "d0", 2) + r(316, 163, 14, 4, "d0", 2)) + e(190, 151, 22, 9, "b o") + e(190, 136, 16, 7, "h1 o") + e(190, 124, 11, 5.5, "p o") + rolled(226, 150, 10, "p") + rolled(250, 150, 10, "t1") + candle(280, 160, 16, 32) + steam(280, 112, 34) + bottle(302, 160, 14, 28, "t3") + r(306, 126, 6, 6, "k", 1) + th("M206 160q20 -10 50 -6", "s-d1", 2) + fine(leaf(222, 156, 12, 60, "t1") + leaf(236, 154, 12, 70, "t1") + leaf(248, 154, 10, 80, "t1"))),
        front: ""
      }),
      () => ({
        back: room() + r(170, 38, 8, 8, "k o", 2) + r(262, 92, 108, 5, "d o", 1),
        mid: life("sway", p("M174 46l-24 18l-8 96h64l-8 -96z", "p o") + ln("M174 46l-10 40M174 46l10 40", "s-o") + r(146, 100, 56, 6, "t1 o", 2) + th("M164 106l-6 22M184 106l6 22", "s-t1", 3), "50% 0%") + bottle(272, 92, 14, 30, "t0") + bottle(292, 92, 14, 26, "a") + bottle(312, 92, 14, 32, "t1") + pot(348, 92, 22, 14, "p") + vines(348, 96, [[-8, 34], [2, 48], [10, 28]]),
        front: r(270, 156, 60, 30, "d0 o", 4) + fine(ln("M270 166h60M270 176h60", "s-o")) + rolled(286, 152, 9, "p") + rolled(306, 152, 9, "t1")
      })
    ]
  };
  var ZOOM = [1, 1.18, 1, 1.18];
  function sceneTile(scene, k) {
    const set = SCENE[scene] || SCENE.shop;
    const out = (set[k] || set[0])();
    const z = out.zoom || ZOOM[k] || 1, w = 480 / z, h = 200 / z;
    out.viewBox = `${n(240 - w / 2)} ${n(200 - h)} ${n(w)} ${n(h)}`;
    return out;
  }
  var PROPS = [
    [84, 64, r(2, 2, 80, 60, "cr o", 2) + ln("M2 22h80M2 42h80M8 58L76 6", "s-o") + r(36, 26, 12, 12, "sl s-o", 1)],
    [64, 92, c(18, 44, 16, "d1 o") + c(46, 46, 15, "d1 o") + c(32, 28, 19, "t1 o") + c(26, 22, 5, "h1") + p("M16 60h32l-4 30h-24z", "t3 o") + r(13, 56, 38, 6, "t3 o", 1)],
    [52, 80, th("M10 78L22 6M42 78L30 6", "s-k", 3) + r(12, 8, 28, 50, "p ok", 2) + r(14, 60, 24, 3, "k", 1)]
  ];

  // components/tracking-in-photo-strip-page-header/src/effect.js
  var PREVIEW_POINTS = { settled: ["enter", 0.6] };
  var SPANS = [["enter", 0, 1.55]];
  var CRUMBS = 2;
  var STAMP_MS = 360;
  var WEL_MS = 420;
  var WEL_PX = 10;
  var LITE_ROW_AT = 100;
  var LITE_ROW_MS = 350;
  var LITE_TILE_AT = 400;
  var LITE_TILE_MS = 400;
  var NUDGE_AT = 100;
  var NUDGE_MS = 100;
  var DOOR_AT = 200;
  var DOOR_MS = 580;
  var ROLL_AT = 780;
  var ROLL_MS = 160;
  var DOT_AT = [620, 700];
  var DOT_MS = 160;
  var BAND_AT = 300;
  var BAND_MS = 600;
  var RAIL_AT = 300;
  var RAIL_MS = 400;
  var ARRIVE0 = 800;
  var ARRIVE_STEP = 140;
  var DECEL_MS = 200;
  var DECEL_PX = 36;
  var BOUNCE_MS = 300;
  var BELT = 1.6;
  var LIFT_PX = 10;
  var TILT = 1.5;
  var TICKS_AT = 20;
  var TICK_SPEED = 300;
  var TICK_STOP = 300;
  var TICK_SPAN = 448;
  var LIFE_AFTER = 60;
  var TAB_AT = 1300;
  var TAB_MS = 320;
  var BRIEF = { arrive0: 300, step: 50, decel: 120, bounce: 150, belt: 4, tabAt: 430, tabMs: 170 };
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var VISIBLE = 0.3;
  var FONT_WAIT = 400;
  var STAMP_EASE = "cubic-bezier(.3,1.4,.5,1)";
  var WIPE_EASE = "cubic-bezier(.16,1,.3,1)";
  var DOOR_EASE = "cubic-bezier(.65,0,.3,1)";
  var SLIDE_EASE = "cubic-bezier(.2,.7,.2,1)";
  var DROP_EASE = "cubic-bezier(.3,1.25,.5,1)";
  var DECEL_EASE = "cubic-bezier(.2,.7,.3,1)";
  var TRACK_K = 0.14;
  var MID_K = 0.05;
  var FRONT_K = 0.11;
  var PHOTO_K = 0.04;
  var TOP_K = 0.12;
  var NARROW_K = 0.7;
  var WIDTHS = { 4: [1.25, 1, 1.55, 0.9], 3: [1.2, 1, 1.4] };
  var HEIGHTS = [1, 0.82, 0.94, 0.74];
  var NARROW_STRIP = 0.8;
  var PROP_H = 0.42;
  var FINE_MIN = 120;
  var BAND_AT_FRACTION = 0.55;
  var BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  var SVGNS = "http://www.w3.org/2000/svg";
  var clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  var filled = (value) => String(value ?? "").trim().length > 0;
  var isSpace = (g) => /^\s+$/.test(g);
  var hasMedia = (m) => Boolean(m && (typeof m.src === "string" && m.src.trim() || typeof Blob === "function" && m.file instanceof Blob));
  var DEF = {
    paper: "#faf5ec",
    ink: "#1c1813",
    muted: "#645b50",
    line: "#ddd2c2",
    line2: "#b9a993",
    accent: "#b8612e",
    band: "#2d463c",
    bandLine: "#1e3029",
    tab: "#f3e6cf",
    tile1: "#dca46a",
    tile2: "#9db396",
    tile3: "#e3c27a",
    tile4: "#c97b62",
    base: "#faf5ec",
    highlight: "#b8612e",
    surface: "#fffaf1"
  };
  var rgbOf = (value) => {
    const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(value ?? "").trim());
    if (!m) return null;
    const hex = m[1].length === 3 ? m[1].replace(/./g, (c2) => c2 + c2) : m[1];
    return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  };
  var luminance = (rgb) => {
    const [r2, g, b] = rgb.map((v) => {
      const c2 = v / 255;
      return c2 <= 0.03928 ? c2 / 12.92 : ((c2 + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r2 + 0.7152 * g + 0.0722 * b;
  };
  var contrast = (a, b) => {
    const x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  var mixRgb = (a, b, p2) => a.map((v, i) => Math.round(v * p2 + b[i] * (1 - p2)));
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
  var pushUntil = (colour, target, test) => {
    if (test(colour)) return colour;
    if (!test(target)) return null;
    let lo = 0, hi = 1;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) / 2;
      if (test(mixRgb(target, colour, mid))) hi = mid;
      else lo = mid;
    }
    return mixRgb(target, colour, hi);
  };
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var hueTurn = (rgb, deg) => {
    const [r2, g, b] = rgb.map((v) => v / 255), max = Math.max(r2, g, b), min = Math.min(r2, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r2 ? (g - b) / d % 6 : max === g ? (b - r2) / d + 2 : (r2 - g) / d + 4;
      h *= 60;
    }
    h = ((h + deg) % 360 + 360) % 360;
    const c2 = (1 - Math.abs(2 * l - 1)) * s, x = c2 * (1 - Math.abs(h / 60 % 2 - 1)), m = l - c2 / 2;
    const [a, bb, cc] = h < 60 ? [c2, x, 0] : h < 120 ? [x, c2, 0] : h < 180 ? [0, c2, x] : h < 240 ? [0, x, c2] : h < 300 ? [x, 0, c2] : [c2, 0, x];
    return [a, bb, cc].map((v) => Math.round((v + m) * 255));
  };
  var themeTiles = (seed, pp, tx) => [mixRgb(seed, pp, 0.55), mixRgb(hueTurn(seed, 110), pp, 0.55), mixRgb(hueTurn(seed, 40), pp, 0.5), mixRgb(tx, seed, 0.15)];
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    const theme = palette === "theme";
    const ink = get("ink"), base = get("base");
    const pp = theme ? base : get("paper");
    const tx = contrast(ink, pp) >= 7 ? ink : lift(best(pp, [ink, base]), pp, 7);
    const muted = get("muted");
    let mu = !theme && contrast(muted, pp) >= 4.5 && sameSide(muted, pp, tx) && contrast(muted, pp) < contrast(tx, pp) ? muted : mixRgb(tx, pp, 0.62);
    mu = lift(mu, pp, 4.5);
    const lineOk = (c2, lo, hi) => contrast(c2, pp) >= lo && contrast(c2, pp) <= hi && sameSide(c2, pp, tx);
    const ln2 = !theme && lineOk(get("line"), 1.1, 3) ? get("line") : mixRgb(tx, pp, 0.14);
    const l2 = !theme && lineOk(get("line2"), 1.5, 4.5) ? get("line2") : mixRgb(tx, pp, 0.34);
    let ac = theme ? get("highlight") : get("accent");
    if (contrast(ac, pp) < 3) ac = pushUntil(ac, tx, (c2) => contrast(c2, pp) >= 3) || tx;
    const mk = contrast(pp, ac) >= 3 ? pp : lift(best(ac, [pp, tx]), ac, 3);
    let bd = theme ? mixRgb(tx, ac, 0.45) : get("band");
    const bandOk = (c2) => contrast(c2, pp) >= 3;
    if (!bandOk(bd)) bd = pushUntil(bd, BLACK, bandOk) || pushUntil(bd, tx, bandOk) || tx;
    let bl = theme ? mixRgb(tx, bd, 0.3) : get("bandLine");
    if (!theme && !(contrast(bl, bd) >= 1.15 && contrast(bl, bd) <= 3)) bl = luminance(bd) > 0.03 ? mixRgb(BLACK, bd, 0.35) : mixRgb(WHITE, bd, 0.2);
    let tb = theme ? mixRgb(ac, get("surface"), 0.1) : get("tab");
    if (!theme && contrast(tb, pp) > 1.6) tb = pushUntil(tb, pp, (c2) => contrast(c2, pp) <= 1.6) || pp;
    if (contrast(tb, bd) < 1.5) tb = pushUntil(tb, away(bd), (c2) => contrast(c2, bd) >= 1.5) || tb;
    const tt = contrast(tx, tb) >= 7 ? tx : lift(best(tb, [tx, ink, base, pp]), tb, 7);
    let tiles = ["tile1", "tile2", "tile3", "tile4"].map(get);
    if (theme) tiles = themeTiles(ac, pp, tx);
    else {
      const groups = [];
      for (const t of tiles) if (!groups.some((g) => distance(g, t) < 22)) groups.push(t);
      if (groups.length <= 2) tiles = themeTiles(tiles[0], pp, tx);
    }
    tiles = tiles.map((t) => contrast(t, pp) >= 1.35 ? t : pushUntil(t, tx, (c2) => contrast(c2, pp) >= 1.35) || t);
    const lighter = luminance(pp) >= luminance(tx) ? pp : tx, darker = lighter === pp ? tx : pp;
    const out = { pp, tx, mu, ln: ln2, l2, ac, mk, bd, bl, tb, tt };
    tiles.forEach((t, k) => {
      out[`t${k}`] = t;
      out[`f${k}`] = mixRgb(darker, t, 0.18);
      out[`h${k}`] = mixRgb(lighter, t, 0.4);
      out[`d${k}`] = mixRgb(darker, t, 0.28);
      out[`sk${k}`] = lift(best(t, [pp, tx]), t, 3);
    });
    out.wm = mixRgb(lighter, tiles[2], 0.55);
    out.bh = mixRgb(lighter, bd, 0.14);
    out.rd = mixRgb(darker, bd, 0.2);
    out.tk = mixRgb(lighter, bd, 0.25);
    out.cr = mixRgb(darker, tiles[0], 0.25);
    out.pk = best(bd, [pp, tx]);
    return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, Georgia, "Times New Roman", "Songti SC", "SimSun", serif))';
  var SERIF = 'var(--chapter-font-serif, var(--site-font-serif, Georgia, "Times New Roman", "Songti SC", "SimSun", serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace))';
  var K = [0, 1, 2, 3];
  var FILLS = ["a:ac", "b:bd", "bh:bh", "p:pp", "k:tx", "wm:wm", "cr:cr", ...K.flatMap((k) => [`t${k}:t${k}`, `h${k}:h${k}`, `d${k}:d${k}`])];
  var sceneCss = [
    ".sc .w{fill:var(--w)}.sc .f{fill:var(--f)}.sc .h{fill:var(--hi)}.sc .d{fill:var(--lo)}.sc .s-o{stroke:var(--sk)}.sc .s-h{stroke:var(--hi)}.sc .s-d{stroke:var(--lo)}",
    FILLS.map((x) => {
      const [cl, v] = x.split(":");
      return `.sc .${cl}{fill:var(--k-${v})}.sc .s-${cl}{stroke:var(--k-${v})}`;
    }).join(""),
    ".sc .glow{fill:var(--k-wm);opacity:.35}.sc .mkf{fill:var(--k-mk)}",
    ".sc .o{stroke:var(--sk);stroke-width:1.5px;vector-effect:non-scaling-stroke;stroke-linejoin:round}",
    ".sc .ok{stroke:var(--k-tx);stroke-width:1.5px;vector-effect:non-scaling-stroke}",
    ".sc .sl{fill:none;stroke-width:1.5px;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round}",
    ".sc .sx{fill:none;stroke-linecap:round;stroke-linejoin:round}",
    ".sc .life{transform-box:fill-box}",
    ".sc .steam{fill:none;stroke:var(--sk);stroke-width:1.6px;vector-effect:non-scaling-stroke;stroke-linecap:round;opacity:0;stroke-dasharray:1 1;stroke-dashoffset:1;transform-box:fill-box}",
    K.map((k) => `.s${k}{--w:var(--k-t${k});--f:var(--k-f${k});--hi:var(--k-h${k});--lo:var(--k-d${k});--sk:var(--k-sk${k})}.s${k} .tin{background:var(--k-t${k})}`).join("")
  ].join("\n");
  var css = `
.stash{position:absolute;inline-size:0;block-size:0;overflow:hidden;white-space:nowrap;font-size:0;line-height:0}
.chapter{position:relative;box-sizing:border-box;inline-size:100%;padding-top:76px;overflow-x:clip;isolation:isolate;--h:0;
  background:var(--k-pp);color:var(--k-tx);font-family:${SERIF};
  border:0 solid var(--paper);border-top-color:var(--ink);border-right-color:var(--muted);border-bottom-color:var(--line)}
.chapter *{box-sizing:border-box}
.band{position:absolute;left:0;right:0;bottom:0;top:var(--k-bt,300px);z-index:0;background:var(--k-bd)}
.body{position:relative;z-index:1;padding:28px var(--k-m,96px) 0;
  border:0 solid var(--line2);border-top-color:var(--accent);border-right-color:var(--band);border-bottom-color:var(--band-line)}
.wrap{max-inline-size:1240px;margin-inline:auto;border:0 solid var(--tab);border-top-color:var(--tile1);border-right-color:var(--tile2);border-bottom-color:var(--tile3)}
.top{position:relative}
.b3 .top{transform:translateY(calc(var(--h) * var(--k-ch,500) * -${TOP_K}px));will-change:transform}
.row1{display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;min-block-size:32px;
  border:0 solid var(--tile4);border-top-color:var(--base);border-right-color:var(--highlight);border-bottom-color:var(--surface)}
.mirror .row1{flex-direction:row-reverse}
.hello{display:flex;align-items:center;gap:10px;min-inline-size:0}
.mirror .hello{flex-direction:row-reverse}
.mk{position:relative;flex:none;inline-size:32px;block-size:32px;border-radius:50%;overflow:hidden;background:var(--k-ac)}
.sym{position:absolute;left:50%;top:50%;inline-size:62%;block-size:62%;transform:translate(-50%,-50%);fill:var(--k-mk)}
.mk .pic{position:absolute;inset:0}
.pic img,.pic video{display:block;inline-size:100%;block-size:100%}
.pic.empty img{object-fit:fill}
.welcome{margin:0;font:italic 400 18px/1.3 ${SERIF};color:var(--k-tx);overflow-wrap:anywhere;min-inline-size:0}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;row-gap:4px;
  font:500 11px/1.5 ${MONO};letter-spacing:.1em;text-transform:uppercase;color:var(--k-mu)}
.cr{display:inline-flex;align-items:center;min-inline-size:0}
.sep{margin-inline:10px;color:var(--k-ln);letter-spacing:0}
.cr a,.cr>span{color:var(--k-mu);text-decoration:none;overflow-wrap:anywhere;border-radius:2px}
.cr a{padding-block:4px;margin-block:-4px}
.cr a:hover{color:var(--k-tx);text-decoration:underline;text-underline-offset:3px}
.cr .cur{color:var(--k-tx)}
.row2{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:end;margin-top:16px}
.title{grid-column:1 / span 8;margin:0;min-inline-size:0;font-family:${DISPLAY};font-weight:400;font-size:78px;line-height:1;letter-spacing:-.01em;color:var(--k-tx)}
.solo .title{grid-column:1 / span 10}
.mirror .title{grid-column:5 / span 8;text-align:right}
.mirror.solo .title{grid-column:3 / span 10}
.tv{display:block;text-wrap:balance;overflow-wrap:anywhere}
.li{display:block;white-space:nowrap}
.bl{display:inline-block;inline-size:0;block-size:0;vertical-align:baseline}
.side{grid-column:9 / span 4;grid-row:1;justify-self:end;display:flex;flex-direction:column;align-items:flex-end;text-align:right;min-inline-size:0;max-inline-size:100%}
.mirror .side{grid-column:1 / span 4;justify-self:start;align-items:flex-start;text-align:left}
.info{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;align-items:inherit;font:400 15px/1.45 ${SERIF};color:var(--k-tx)}
.inf{display:flex;align-items:baseline;gap:8px;max-inline-size:100%}
.dot{flex:none;align-self:center;inline-size:6px;block-size:6px;border-radius:50%;background:var(--k-ac)}
.iw{display:block;min-inline-size:0;overflow-wrap:anywhere}
.iw a{padding-block:4px;color:var(--k-tx);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;text-decoration-color:var(--k-l2)}
.iw a:hover{text-decoration-color:var(--k-tx)}
.ctaw{margin-top:12px;max-inline-size:100%}
.info:empty+.ctaw,.side>.ctaw:first-child{margin-top:0}
.cta{display:inline-flex;align-items:center;justify-content:center;min-block-size:36px;padding:4px 16px;border-radius:999px;border:1.5px solid var(--k-tx);
  background:var(--k-pp);color:var(--k-tx);font:500 11.5px/1.2 ${MONO};letter-spacing:.08em;text-transform:uppercase;text-decoration:none;text-align:center;
  overflow-wrap:anywhere;transition:background-color .2s,color .2s}
a.cta:hover{background:var(--k-tx);color:var(--k-pp)}
a:focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.stripw{position:relative;margin-top:28px;padding-bottom:36px}
.scrolly .stripw{transform:translateX(calc(var(--h) * var(--k-S,200) * var(--k-dir,1) * -1px));will-change:transform}
.strip{position:relative;z-index:1;list-style:none;margin:0;padding:0;display:flex;align-items:flex-end;gap:12px;block-size:var(--k-sh,172px)}
.mirror .strip{flex-direction:row-reverse}
.tile{position:relative;flex:1 1 0;min-inline-size:0;block-size:var(--k-h,172px);transform-origin:50% 100%;transition:transform .3s cubic-bezier(.2,.7,.2,1)}
.tin{position:absolute;inset:0;z-index:1;overflow:hidden;border-radius:var(--k-r,3px);background:var(--k-t0)}
.lay{position:absolute;left:0;top:0;inline-size:100%;block-size:100%;display:block;overflow:visible;pointer-events:none}
.follow .lay.mid{transform:translateX(calc(var(--h) * var(--k-tw,300) * var(--k-dir,1) * var(--k-pf,1) * -${MID_K}px));will-change:transform}
.follow .lay.front{transform:translateX(calc(var(--h) * var(--k-tw,300) * var(--k-dir,1) * var(--k-pf,1) * -${FRONT_K}px));will-change:transform}
.pan,.zoom{position:absolute;inset:0}
.follow .tile.has:not(.fit) .pan{transform:translateX(calc(var(--h) * var(--k-tw,300) * var(--k-dir,1) * var(--k-pf,1) * -${PHOTO_K}px)) scale(1.1);will-change:transform}
.zoom{transition:transform .3s cubic-bezier(.2,.7,.2,1)}
.tile .pic{position:absolute;inset:0;z-index:2}
.tile .pic.fitbox{inset:auto}
.tiny .fine{display:none}
.shade{position:absolute;z-index:0;left:5%;right:5%;bottom:-7px;block-size:14px;border-radius:50%;background:radial-gradient(closest-side,rgb(0 0 0 / .22),rgb(0 0 0 / 0));pointer-events:none}
.tile.flash{outline:2px solid var(--k-tx);outline-offset:2px}
.rail,.ticks{position:absolute;left:calc(var(--k-ox,0) * -1px);inline-size:calc((var(--k-cw,1440) + var(--k-S,200)) * 1px)}
.mirror .rail,.mirror .ticks{left:calc((var(--k-ox,0) + var(--k-S,200)) * -1px)}
.rail{bottom:33px;block-size:3px;background:var(--k-ln);transform-origin:calc(var(--k-cw,1440) * 1px) 50%}
.mirror .rail{transform-origin:calc(var(--k-S,200) * 1px) 50%}
.inband .rail{background:var(--k-bl);box-shadow:inset 0 1px 0 var(--k-tk)}
.ticks{bottom:24px;block-size:6px;overflow:hidden;pointer-events:none}
.tk{position:absolute;top:0;bottom:0;left:0;right:-${TICK_SPAN}px;background:repeating-linear-gradient(90deg,var(--k-ln) 0 2px,transparent 2px 14px)}
.mirror .tk{left:-${TICK_SPAN}px;right:0}
.inband .tk{background:repeating-linear-gradient(90deg,var(--k-tk) 0 2px,transparent 2px 14px)}
.props{position:absolute;bottom:36px;left:0;display:flex;align-items:flex-end;gap:28px;pointer-events:none}
.mirror .props{flex-direction:row-reverse}
.props svg{display:block;block-size:var(--k-ph,72px);inline-size:auto;overflow:visible}
.pr{--sk:var(--k-tx)}
.inband .pr{--sk:var(--k-pk)}
.tab{position:absolute;z-index:3;left:0;top:0;margin:0;max-inline-size:min(420px,100%);padding:10px 16px;border-radius:2px;background:var(--k-tb);color:var(--k-tt);
  font:italic 400 16px/1.35 ${SERIF};overflow-wrap:break-word;transform:rotate(-1.5deg);transform-origin:50% 100%;box-shadow:0 4px 0 var(--k-bl)}
.sill{position:relative;margin-top:36px;block-size:40px}
.shutter{position:absolute;z-index:4;left:0;right:0;top:var(--k-st,200px);block-size:var(--k-sz,120px);pointer-events:none}
.shutter .box{position:absolute;left:0;right:0;top:14px;bottom:0;overflow:hidden}
.door{position:absolute;inset:0;background:repeating-linear-gradient(180deg,var(--k-bd) 0 9px,var(--k-bl) 9px 10px,var(--k-bh) 10px 12px)}
.narrow .door{background:repeating-linear-gradient(180deg,var(--k-bd) 0 6.5px,var(--k-bl) 6.5px 7.5px,var(--k-bh) 7.5px 9px)}
.bar{position:absolute;left:0;right:0;bottom:0;block-size:10px;background:var(--k-bl)}
.grip{position:absolute;left:50%;top:2px;inline-size:26px;block-size:6px;margin-left:-13px;border-radius:3px;background:var(--k-ac)}
.roll{position:absolute;left:0;right:0;top:0;block-size:14px;background:var(--k-rd);box-shadow:inset 0 -1px 0 var(--k-bh);transform-origin:50% 0}
@media (hover:hover){
  .chapter:not(.pre):not(.running):not(.still) .tile:hover{transform:translateY(-4px)}
  .chapter:not(.pre):not(.running):not(.still) .tile.has:hover .zoom{transform:scale(1.036)}
}
.pre .mk{opacity:0;transform:scale(1.25) rotate(-14deg)}
.pre .welcome{opacity:0;transform:translateX(-${WEL_PX}px)}
.mirror.pre .welcome{transform:translateX(${WEL_PX}px)}
.pre .dot{transform:scale(0)}
.pre .band{clip-path:inset(0 0 0 100%)}
.mirror.pre .band{clip-path:inset(0 100% 0 0)}
.pre .rail{transform:scaleX(0)}
.pre .tile{transform:translate(calc(var(--k-dx,1600) * 1px),-${LIFT_PX}px) rotate(calc(var(--k-dir,1) * ${TILT}deg))}
.pre .shade{opacity:0;transform:scaleX(.6)}
.pre .tab{opacity:0;transform:translateY(-12px) rotate(-5deg);box-shadow:0 0 0 var(--k-bl)}
.brief.pre .mk,.brief.pre .welcome,.brief.pre .dot,.brief.pre .rail{opacity:1;transform:none}
.brief.pre .band{clip-path:none}
.brief.pre .tab{transform:translateY(-8px) rotate(-4deg)}
.lite.pre .row2{opacity:0}
.lite.pre .tile{transform:none;opacity:0}
.lite.pre .shade{opacity:1;transform:none}
.lite.pre .tab{opacity:1;transform:rotate(-1.5deg);box-shadow:0 4px 0 var(--k-bl)}
@media print{
  .shutter{display:none!important}
  .mk,.welcome,.dot,.band,.rail,.tile,.shade,.tk,.row2,.stripw,.top,.lay{transform:none!important;opacity:1!important;clip-path:none!important}
  .tab{opacity:1!important;transform:rotate(-1.5deg)!important}
}
.narrow.chapter{padding-top:68px}
.narrow .body{padding:18px 16px 0}
.narrow .row1{flex-direction:column-reverse;align-items:flex-start;justify-content:flex-start;gap:12px}
.narrow .crumbs ol{justify-content:flex-start}
.narrow .mk{inline-size:28px;block-size:28px}
.narrow .welcome{font-size:16px}
.narrow .row2{display:block;margin-top:10px}
.narrow .side{justify-self:start;align-items:flex-start;text-align:left;margin-top:14px}
.narrow .info{font-size:14px}
.narrow .cta{min-block-size:40px}
.narrow .stripw{margin-top:22px;padding-bottom:28px}
.narrow .strip{gap:8px}
.narrow .rail{bottom:25px}
.narrow .ticks{bottom:16px}
.narrow .props{bottom:28px;gap:20px}
.narrow .tab{font-size:15px;max-inline-size:100%}
.narrow .sill{margin-top:28px}
${sceneCss}
`;
  var segmenter = typeof Intl === "object" && typeof Intl.Segmenter === "function" ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
  var graphemes = (s) => segmenter ? [...segmenter.segment(s)].map((x) => x.segment) : Array.from(s);
  var svgOf = (className, [box2, inner], extra = {}) => {
    const svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", box2);
    svg.setAttribute("class", className);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    for (const [k, v] of Object.entries(extra)) svg.setAttribute(k, v);
    svg.innerHTML = inner;
    return svg;
  };
  function paintTile(tin2, scene, k) {
    const parts = sceneTile(scene, k);
    for (const layer of ["back", "mid", "front"]) {
      tin2.append(svgOf(`sc lay ${layer}`, [parts.viewBox || "0 0 480 200", `<g class="${layer}">${parts[layer] || ""}</g>`], { preserveAspectRatio: "xMidYMax slice" }));
    }
  }
  var LIFE = {
    swing: [1100, [0, -8, 6, -3, 1, 0], "rotate", "deg"],
    lamp: [1e3, [0, -6, 5, -2, 0], "rotate", "deg"],
    hook: [900, [0, -7, 5, -2, 0], "rotate", "deg"],
    sway: [1e3, [0, 3, -2, 0], "skewX", "deg"],
    rock: [800, [0, 4, -4, 2, 0], "rotate", "deg"],
    tilt: [900, [0, -5, 2, 0], "rotate", "deg"],
    stem: [1100, [0, 3, -3, 1.5, 0], "skewX", "deg"],
    flame: [600, [1, 1.18, 0.94, 1], "scaleY", ""],
    peel: [1e3, [0, 6, 6, 0], "translateX", "px"]
  };
  function lifeOf(root, at, speed, animate) {
    for (const el of root.querySelectorAll("[data-life]")) {
      const kind = el.dataset.life, i = Number(el.dataset.i || 0);
      if (kind === "steam") {
        animate(el, [
          { opacity: 0, strokeDashoffset: 1, transform: "translateY(0px)" },
          { opacity: 0.6, strokeDashoffset: 0.55, offset: 0.25 },
          { opacity: 0.6, strokeDashoffset: 0, transform: "translateY(-5px)", offset: 0.6 },
          { opacity: 0, strokeDashoffset: 0, transform: "translateY(-10px)" }
        ], 1e3 * speed, at * speed, "ease-out");
        continue;
      }
      if (kind === "pour") {
        animate(el, [{ strokeDashoffset: 0 }, { strokeDashoffset: -48 }], 800 * speed, at * speed, "linear");
        continue;
      }
      const spec = LIFE[kind];
      if (!spec) continue;
      const [ms, values, fn, unit] = spec, sign2 = kind === "stem" && i % 2 === 0 ? -1 : 1;
      const delay = kind === "stem" ? Math.max(0, i - 1) * 100 : 0;
      animate(el, values.map((v) => ({ transform: `${fn}(${fn === "scaleY" ? v : v * sign2}${unit})` })), ms * speed, (at + delay) * speed, "ease-in-out");
    }
  }
  var played = /* @__PURE__ */ new WeakSet();
  var keyOf = (host) => host.parentNode || host;
  var SESSION_KEY = "own-tracking-in-photo-strip-page-header:opened";
  var openedHere = false;
  var opened = () => {
    if (openedHere) return true;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      return false;
    }
  };
  function markOpened(on = true) {
    openedHere = on;
    try {
      if (on) window.sessionStorage.setItem(SESSION_KEY, "1");
      else window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
    }
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const short = window.innerHeight < 520;
    const still = Boolean(ctx.reduced) || quality === "static" || short;
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const scene = SCENES.includes(motion.scene) ? motion.scene : "shop";
    const speed = clamp(Number(motion.speed) || 1, 0.6, 1.6);
    const stripOn = motion.strip !== false;
    const bandOn = motion.band !== false;
    const frames = String(motion.frames) === "3" ? 3 : 4;
    const stripH = clamp(Number(motion.stripHeight) || 172, 100, 220);
    const mirrorWanted = motion.mirror === true;
    const radiusRaw = Number(motion.radius);
    const radius = clamp(Number.isFinite(radiusRaw) && motion.radius !== "" && motion.radius !== null && motion.radius !== void 0 ? radiusRaw : 3, 0, 16);
    const titleText = String(config.title ?? "");
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    chapter.dataset.scene = scene;
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.classList.toggle("lite", lite);
    chapter.classList.toggle("still", still);
    chapter.classList.toggle("scrolly", !still);
    chapter.classList.toggle("follow", !still && !lite);
    const widthNow = () => chapter.clientWidth || host.getBoundingClientRect().width || window.innerWidth;
    root.append(chapter);
    chapter.classList.toggle("narrow", widthNow() < 720);
    let band = null;
    if (bandOn) {
      band = make("div", "band");
      band.setAttribute("aria-hidden", "true");
      chapter.append(band);
    }
    const body = make("div", "body");
    body.dataset.actBlock = "enter";
    const wrap = make("div", "wrap");
    body.append(wrap);
    chapter.append(body);
    const top = make("div", "top");
    wrap.append(top);
    const row1 = make("div", "row1");
    const hello = make("div", "hello");
    const mk = make("div", "mk");
    const markMedia = hasMedia(config.mark);
    if (!markMedia) mk.append(svgOf("sym", SYMBOLS[scene]));
    const markPic = ctx.slot("mark", { className: "pic" });
    if (!markMedia) {
      markPic.classList.add("empty");
      const im = markPic.querySelector("img");
      if (im) {
        im.src = BLANK;
        im.alt = "";
      }
    }
    mk.append(markPic);
    hello.append(mk);
    let welcome = null;
    if (filled(config.welcome)) {
      welcome = ctx.text("p", "welcome", "welcome");
      hello.append(welcome);
    }
    row1.append(hello);
    const crumbs = (Array.isArray(config.crumbs) ? config.crumbs : []).slice(0, CRUMBS).map((c2, k) => ({ c: c2, k })).filter(({ c: c2 }) => c2 && typeof c2 === "object" && filled(c2.text));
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
        if (i > 0) {
          const sep = make("span", "sep", "/");
          sep.setAttribute("aria-hidden", "true");
          li.append(sep);
        }
        const el = make(href ? "a" : "span", last ? "cur" : "lk");
        if (href) el.setAttribute("href", href);
        if (last) el.setAttribute("aria-current", "page");
        el.append(ctx.text("span", "", `crumbs.${k}.text`));
        li.append(el);
        ol.append(li);
      });
      row1.append(nav);
    }
    top.append(row1);
    const row2 = make("div", "row2");
    const h1 = make(motion.headingLevel === "h2" ? "h2" : "h1", "title");
    const tv = ctx.mark(make("span", "tv"), "title");
    h1.append(tv);
    row2.append(h1);
    const side = make("div", "side");
    const info = make("ul", "info");
    const rows = [];
    for (let k = 0; k < 2; k++) {
      if (!filled(config.info?.[k]?.text)) continue;
      const li = make("li", "inf"), dot = make("span", "dot"), iw = make("span", "iw");
      dot.setAttribute("aria-hidden", "true");
      const href = ctx.href(`info.${k}.link`);
      const t = ctx.text("span", "", `info.${k}.text`);
      if (href) {
        const a = make("a", "");
        a.setAttribute("href", href);
        a.append(t);
        iw.append(a);
      } else iw.append(t);
      li.append(dot, iw);
      info.append(li);
      rows.push({ dot, iw });
    }
    if (rows.length) side.append(info);
    let ctaw = null;
    if (filled(config.cta?.text)) {
      const href = ctx.href("cta.link");
      ctaw = make("div", "ctaw");
      const a = make(href ? "a" : "span", "cta");
      if (href) a.setAttribute("href", href);
      a.append(ctx.text("span", "", "cta.text"));
      ctaw.append(a);
      side.append(ctaw);
    }
    if (rows.length || ctaw) row2.append(side);
    else chapter.classList.add("solo");
    top.append(row2);
    const tiles = [];
    let stripw = null, strip = null, rail = null, ticks = null, tk = null, props = null, sill2 = null, tab = null;
    if (stripOn) {
      stripw = make("div", "stripw");
      strip = make("ul", "strip");
      for (let k = 0; k < frames; k++) {
        const path = `strip.${k}.media`;
        const li = make("li", `tile s${k}`), tin2 = make("div", "tin"), shade = make("i", "shade");
        shade.setAttribute("aria-hidden", "true");
        const has = hasMedia(config.strip?.[k]?.media);
        const pic = ctx.slot(path, { className: "pic" });
        if (has) {
          const pan = make("div", "pan"), zoom = make("div", "zoom");
          zoom.append(pic);
          pan.append(zoom);
          tin2.append(pan);
          li.classList.add("has");
        } else {
          paintTile(tin2, scene, k);
          pic.classList.add("empty");
          const im = pic.querySelector("img");
          if (im) {
            im.src = BLANK;
            im.alt = "";
          }
          tin2.append(pic);
        }
        li.append(shade, tin2);
        strip.append(li);
        const ratio = has && typeof ctx.ratio === "function" ? ctx.ratio(path) : null;
        if (ratio) li.classList.add("fit");
        tiles.push({ li, tin: tin2, pic, shade, has, ratio, k, dx: 0, life: [] });
      }
      rail = make("i", "rail");
      rail.setAttribute("aria-hidden", "true");
      ticks = make("i", "ticks");
      ticks.setAttribute("aria-hidden", "true");
      tk = make("i", "tk");
      ticks.append(tk);
      props = make("div", "props");
      props.setAttribute("aria-hidden", "true");
      for (const [w, h, inner] of PROPS) props.append(svgOf("sc pr", [`0 0 ${w} ${h}`, inner]));
      stripw.append(rail, ticks, props, strip);
      if (bandOn) stripw.classList.add("inband");
      wrap.append(stripw);
    } else {
      sill2 = make("div", "sill");
      wrap.append(sill2);
    }
    if (filled(config.tagline)) {
      tab = ctx.text("p", "tab", "tagline");
      (stripw || sill2).append(tab);
    }
    let state = still || played.has(keyOf(host)) ? "done" : "wait";
    const editing = ctx.editing === true;
    const brief = state === "wait" && !lite && !editing && opened();
    chapter.classList.toggle("brief", brief);
    let shutter = null, door2 = null, roll = null;
    if (state === "wait") {
      chapter.classList.add("pre");
      if (!lite && !brief) {
        shutter = make("div", "shutter");
        shutter.setAttribute("aria-hidden", "true");
        const boxEl = make("div", "box");
        door2 = make("div", "door");
        roll = make("div", "roll");
        const bar = make("div", "bar");
        bar.append(make("i", "grip"));
        door2.append(bar);
        boxEl.append(door2);
        shutter.append(boxEl, roll);
        chapter.append(shutter);
      }
    }
    const dropShutter = () => {
      if (shutter) {
        shutter.remove();
        shutter = null;
      }
    };
    const range = document.createRange();
    let titleLines = [], baseProbe = null;
    function measureTitle(fs) {
      tv.replaceChildren(document.createTextNode(titleText));
      const node = tv.firstChild, lines = [];
      let cur = null, topAt = null, off = 0;
      for (const g of graphemes(titleText)) {
        const start = off;
        off += g.length;
        if (isSpace(g)) {
          if (cur) cur.end = off;
          continue;
        }
        range.setStart(node, start);
        range.setEnd(node, off);
        const rect = range.getClientRects()[0];
        if (rect && (topAt === null || rect.top > topAt + fs * 0.5)) {
          cur = { start, end: off };
          lines.push(cur);
          topAt = rect.top;
        } else if (cur) cur.end = off;
      }
      if (lines.length) {
        lines[0].start = 0;
        lines[lines.length - 1].end = titleText.length;
      }
      return lines;
    }
    function buildTitle(lines) {
      tv.replaceChildren();
      titleLines = lines.map(({ start, end }) => {
        const el = make("span", "li", titleText.slice(start, end));
        tv.append(el);
        return el;
      });
      baseProbe = make("span", "bl");
      baseProbe.setAttribute("aria-hidden", "true");
      (titleLines[titleLines.length - 1] || tv).append(baseProbe);
    }
    function fitTitle(W, narrow) {
      let fs = narrow ? Math.min(0.1 * W, 42) : clamp(0.054 * W, 44, 84);
      const minFs = narrow ? 26 : Math.max(26, 0.034 * W);
      const maxLines = narrow ? 3 : 2;
      h1.style.fontSize = `${fs}px`;
      if (!titleText.trim()) {
        buildTitle([]);
        return;
      }
      let lines = [];
      for (let k = 0; k < 16; k++) {
        h1.style.fontSize = `${fs}px`;
        lines = measureTitle(fs);
        if (lines.length <= maxLines || fs <= minFs + 0.1) break;
        fs = Math.max(minFs, fs * 0.94);
      }
      buildTitle(lines);
      for (let k = 0; k < 6; k++) {
        const avail = tv.clientWidth;
        const widest = Math.max(0, ...titleLines.map((l) => l.scrollWidth));
        if (!avail || widest <= avail + 0.5) break;
        fs = fs * Math.max(0.88, avail / widest * 0.995);
        h1.style.fontSize = `${fs}px`;
        buildTitle(measureTitle(fs));
      }
    }
    const offIn = (el) => {
      let x = 0, y = 0;
      for (let at = el; at && at !== chapter; at = at.offsetParent) {
        x += at.offsetLeft;
        y += at.offsetTop;
      }
      return { x, y };
    };
    let tallest = 0;
    function placeStrip(narrow, W) {
      if (!stripw) return;
      const k0 = narrow ? NARROW_STRIP : 1;
      const heights = tiles.map((t) => Math.round(stripH * k0 * HEIGHTS[t.k] * 10) / 10);
      tallest = Math.max(...heights);
      strip.style.setProperty("--k-sh", `${tallest}px`);
      const weights = WIDTHS[frames];
      const gap = narrow ? 8 : 12;
      const cw = Math.max(1, strip.clientWidth || W - 32);
      const unit = (cw - gap * (frames - 1)) / weights.reduce((a, b) => a + b, 0);
      tiles.forEach((t, i) => {
        t.li.style.setProperty("--k-h", `${heights[i]}px`);
        const want = t.ratio ? heights[i] * clamp(t.ratio, 0.6, 2.2) : weights[t.k] * unit;
        t.li.style.flexGrow = String(Math.round(want * 100) / 100);
      });
      const ox = offIn(stripw).x;
      for (const t of tiles) {
        const tw = t.li.clientWidth, th2 = t.li.clientHeight;
        t.li.style.setProperty("--k-tw", String(Math.round(tw * 10) / 10));
        t.li.classList.toggle("tiny", tw < FINE_MIN);
        const left = ox + t.li.offsetLeft;
        t.dx = mirror ? -(left + tw + 24) : W - left + 24;
        t.li.style.setProperty("--k-dx", String(Math.round(t.dx)));
        if (!t.ratio) {
          t.pic.classList.remove("fitbox");
          for (const key of ["left", "top", "width", "height"]) t.pic.style[key] = "";
          continue;
        }
        if (!tw || !th2) continue;
        let w, h;
        if (tw / th2 > t.ratio) {
          h = th2;
          w = th2 * t.ratio;
        } else {
          w = tw;
          h = tw / t.ratio;
        }
        t.pic.classList.add("fitbox");
        Object.assign(t.pic.style, { left: `${(tw - w) / 2}px`, top: `${th2 - h}px`, width: `${w}px`, height: `${h}px` });
      }
      chapter.style.setProperty("--k-ox", String(Math.round(ox * 10) / 10));
      chapter.style.setProperty("--k-ph", `${Math.round(tallest * PROP_H * 10) / 10}px`);
      const pw = props.offsetWidth;
      props.style.left = `${mirror ? -ox - 16 - pw : W - ox + 16}px`;
    }
    function placeTab(narrow) {
      if (!tab) return;
      const th2 = tab.offsetHeight;
      if (stripw) {
        const bottom = strip.offsetTop + strip.offsetHeight;
        let left = 0;
        const second = tiles[1];
        const sw = stripw.clientWidth, tw = Math.min(tab.offsetWidth, sw);
        if (!narrow && second) {
          left = mirror ? second.li.offsetLeft + second.li.offsetWidth - tw : second.li.offsetLeft;
          left = clamp(left, 0, Math.max(0, sw - tw));
        } else if (mirror && !narrow) left = Math.max(0, sw - tw);
        tab.style.left = `${left}px`;
        tab.style.top = `${bottom - th2 / 2}px`;
      } else {
        tab.style.left = mirror && !narrow ? `${Math.max(0, sill2.clientWidth - tab.offsetWidth)}px` : "0px";
        tab.style.top = `${-th2 / 2}px`;
      }
    }
    function placeBand() {
      if (!band) return;
      const y = stripw ? offIn(strip).y + tallest * BAND_AT_FRACTION : offIn(sill2).y;
      chapter.style.setProperty("--k-bt", `${Math.round(y * 10) / 10}px`);
    }
    function placeShutter(narrow) {
      if (!shutter) return;
      const tTop = offIn(h1).y;
      let a = narrow ? tTop : offIn(row2).y, b = tTop + h1.offsetHeight;
      if (side.isConnected) b = Math.max(b, offIn(side).y + side.offsetHeight);
      const pad = narrow ? 12 : 16;
      chapter.style.setProperty("--k-st", `${Math.round((a - pad) * 10) / 10}px`);
      chapter.style.setProperty("--k-sz", `${Math.round((b - a + 2 * pad) * 10) / 10}px`);
    }
    function alignSide() {
      if (!side.isConnected || chapter.classList.contains("narrow")) {
        side.style.paddingBottom = "";
        return;
      }
      side.style.paddingBottom = "0px";
      if (!baseProbe) return;
      const drop = h1.getBoundingClientRect().bottom - baseProbe.getBoundingClientRect().bottom;
      side.style.paddingBottom = `${Math.max(0, Math.round(drop * 10) / 10)}px`;
    }
    let mirror = false;
    function layout() {
      const W = widthNow(), narrow = W < 720;
      chapter.classList.toggle("narrow", narrow);
      mirror = mirrorWanted && !narrow;
      chapter.classList.toggle("mirror", mirror);
      chapter.classList.toggle("b3", !still && !lite && !narrow);
      chapter.style.setProperty("--k-m", `${Math.round(clamp(0.06 * W, 16, 96) * 10) / 10}px`);
      chapter.style.setProperty("--k-r", `${Math.round(radius * clamp(W / 1440, 0.5, 1) * 10) / 10}px`);
      chapter.style.setProperty("--k-cw", String(W));
      chapter.style.setProperty("--k-S", String(Math.round(TRACK_K * W * 10) / 10));
      chapter.style.setProperty("--k-dir", mirror ? "-1" : "1");
      chapter.style.setProperty("--k-pf", narrow ? String(NARROW_K) : "1");
      fitTitle(W, narrow);
      alignSide();
      placeStrip(narrow, W);
      placeTab(narrow);
      placeBand();
      placeShutter(narrow);
      chapter.style.setProperty("--k-ch", String(chapter.offsetHeight));
    }
    const geo = { top: 0, height: 1 };
    let lastH = -1, seenY = window.scrollY, rafPending = false;
    function measure() {
      geo.top = chapter.getBoundingClientRect().top + window.scrollY;
      geo.height = Math.max(1, chapter.offsetHeight);
    }
    function applyH(force = false) {
      seenY = window.scrollY;
      if (still) return;
      const h = clamp((seenY - geo.top) / geo.height, 0, 1);
      if (!force && (h === lastH || Math.abs(h - lastH) < 1e-3 && h > 0 && h < 1)) return;
      lastH = h;
      chapter.style.setProperty("--h", String(Math.round(h * 1e4) / 1e4));
    }
    const frameH = () => {
      rafPending = false;
      applyH();
    };
    const anims = /* @__PURE__ */ new Set(), extras2 = /* @__PURE__ */ new Set();
    let raf = 0, lastFrame = 0;
    const tick = () => {
      lastFrame = performance.now();
      raf = state === "run" ? requestAnimationFrame(tick) : 0;
    };
    scope.add(() => {
      if (raf) cancelAnimationFrame(raf);
      for (const a of anims) a.cancel();
      anims.clear();
      for (const a of extras2) a.cancel();
      extras2.clear();
    });
    const run = (el, kf, ms, at, easing, fill = "backwards", after = null) => {
      if (!el) return null;
      const a = el.animate(kf, { duration: ms * speed, delay: at * speed, easing, fill });
      anims.add(a);
      a.onfinish = () => {
        anims.delete(a);
        after?.();
        if (!anims.size && state === "run") done();
      };
      return a;
    };
    const lifeIn = (t, at, entrance) => {
      for (const a of t.life) a.cancel();
      t.life = [];
      lifeOf(t.tin, at, entrance ? speed : 1, (el, kf, ms, delay, easing) => {
        const a = el.animate(kf, { duration: ms, delay, easing });
        t.life.push(a);
        (entrance ? anims : extras2).add(a);
        a.onfinish = () => {
          anims.delete(a);
          extras2.delete(a);
          if (entrance && !anims.size && state === "run") done();
        };
      });
    };
    const T = (x, y, r2, a = 1, b = 1) => `translate(${Math.round(x * 10) / 10}px, ${y}px) rotate(${Math.round(r2 * 100) / 100}deg) scale(${a}, ${b})`;
    function play() {
      if (state !== "wait") return;
      state = "run";
      chapter.classList.add("running");
      chapter.classList.remove("pre");
      if (!editing) markOpened(true);
      if (brief) {
        playBrief();
        return;
      }
      const sx = mirror ? -1 : 1;
      run(mk, [{ opacity: 0, transform: "scale(1.25) rotate(-14deg)" }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: "none" }], STAMP_MS, 0, STAMP_EASE);
      run(welcome, [{ opacity: 0, transform: `translateX(${-sx * WEL_PX}px)` }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: "none" }], WEL_MS, 0, SLIDE_EASE);
      if (shutter) {
        run(shutter, [{ transform: "none" }, { transform: "translateY(3px)", offset: 0.5 }, { transform: "none" }], NUDGE_MS, NUDGE_AT, "ease-in-out");
        run(door2, [{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], DOOR_MS, DOOR_AT, DOOR_EASE, "both");
        run(roll, [{ transform: "scaleY(1)", opacity: 1 }, { transform: "scaleY(0)", opacity: 0 }], ROLL_MS, ROLL_AT, "ease-in", "both", dropShutter);
      }
      if (lite) run(row2, [{ opacity: 0 }, { opacity: 1 }], LITE_ROW_MS, LITE_ROW_AT, "ease-out");
      rows.forEach(({ dot }, i) => run(dot, [{ transform: "scale(0)" }, { transform: "none" }], DOT_MS, DOT_AT[i], STAMP_EASE));
      if (band) run(band, [{ clipPath: mirror ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0)" }], BAND_MS, BAND_AT, WIPE_EASE);
      if (rail) run(rail, [{ transform: "scaleX(0)" }, { transform: "none" }], RAIL_MS, RAIL_AT, WIPE_EASE);
      const v = BELT * lastW / 1e3;
      tiles.forEach((t, i) => {
        if (lite) {
          run(t.li, [{ opacity: 0 }, { opacity: 1 }], LITE_TILE_MS, LITE_TILE_AT, "ease-out");
          return;
        }
        const arrive = ARRIVE0 + i * ARRIVE_STEP, dist = Math.abs(t.dx);
        const depart = Math.max(0, arrive - DECEL_MS - Math.max(0, dist - DECEL_PX) / v);
        const travel = arrive - DECEL_MS - depart, total = travel + DECEL_MS + BOUNCE_MS;
        run(t.li, [
          { offset: 0, transform: T(t.dx, -LIFT_PX, TILT * sx), easing: "linear" },
          { offset: travel / total, transform: T(sx * Math.min(DECEL_PX, dist), -LIFT_PX, TILT * sx), easing: DECEL_EASE },
          { offset: (travel + DECEL_MS) / total, transform: T(0, -LIFT_PX, TILT * sx), easing: "cubic-bezier(.5,0,.9,.5)" },
          { offset: (travel + DECEL_MS + 0.55 * BOUNCE_MS) / total, transform: T(0, 0, -0.8 * sx, 1.015, 0.965), easing: "ease-out" },
          { offset: (travel + DECEL_MS + 0.78 * BOUNCE_MS) / total, transform: T(0, -2, 0), easing: "ease-in-out" },
          { offset: 1, transform: T(0, 0, 0) }
        ], total, depart, "linear");
        run(t.shade, [{ opacity: 0, transform: "scaleX(.6)" }, { opacity: 1, transform: "none" }], BOUNCE_MS, arrive, "ease-out");
        if (!t.has) lifeIn(t, arrive + LIFE_AFTER, true);
      });
      if (tk && tiles.length && !lite) {
        const lin = ARRIVE0 + (tiles.length - 1) * ARRIVE_STEP - TICKS_AT, x1 = TICK_SPEED * lin / 1e3;
        const x2 = Math.min(TICK_SPAN, Math.ceil((x1 + TICK_SPEED * TICK_STOP / 2e3) / 14) * 14), dir = mirror ? 1 : -1;
        run(tk, [
          { transform: "translateX(0px)", easing: "linear" },
          { offset: lin / (lin + TICK_STOP), transform: `translateX(${dir * x1}px)`, easing: DECEL_EASE },
          { transform: `translateX(${dir * x2}px)` }
        ], lin + TICK_STOP, TICKS_AT, "linear");
      }
      if (tab && !lite) {
        run(tab, [
          { opacity: 0, transform: "translateY(-12px) rotate(-5deg)", boxShadow: "0 0 0 var(--k-bl)" },
          { opacity: 1, offset: 0.4 },
          { opacity: 1, transform: "rotate(-1.5deg)", boxShadow: "0 4px 0 var(--k-bl)" }
        ], TAB_MS, TAB_AT, DROP_EASE);
      }
      if (!anims.size) {
        done();
        return;
      }
      tick();
    }
    function playBrief() {
      const sx = mirror ? -1 : 1, k = Math.min(speed, 1), v = BRIEF.belt * lastW / 1e3;
      const go = (el, kf, ms, at, easing) => run(el, kf, ms / speed * k, at / speed * k, easing);
      tiles.forEach((t, i) => {
        const arrive = BRIEF.arrive0 + i * BRIEF.step, dist = Math.abs(t.dx);
        const depart = Math.max(0, arrive - BRIEF.decel - Math.max(0, dist - DECEL_PX) / v);
        const travel = arrive - BRIEF.decel - depart, total = travel + BRIEF.decel + BRIEF.bounce;
        go(t.li, [
          { offset: 0, transform: T(t.dx, -LIFT_PX, TILT * sx), easing: "linear" },
          { offset: travel / total, transform: T(sx * Math.min(DECEL_PX, dist), -LIFT_PX, TILT * sx), easing: DECEL_EASE },
          { offset: (travel + BRIEF.decel) / total, transform: T(0, -LIFT_PX, TILT * sx), easing: "cubic-bezier(.5,0,.9,.5)" },
          { offset: (travel + BRIEF.decel + 0.6 * BRIEF.bounce) / total, transform: T(0, 0, -0.6 * sx, 1.01, 0.975), easing: "ease-out" },
          { offset: 1, transform: T(0, 0, 0) }
        ], total, depart, "linear");
        go(t.shade, [{ opacity: 0, transform: "scaleX(.6)" }, { opacity: 1, transform: "none" }], BRIEF.bounce, arrive, "ease-out");
      });
      if (tk && tiles.length) {
        const lin = BRIEF.arrive0 + (tiles.length - 1) * BRIEF.step, x = Math.round(TICK_SPEED * lin / 1e3 / 14) * 14;
        go(tk, [{ transform: "translateX(0px)" }, { transform: `translateX(${(mirror ? 1 : -1) * x}px)` }], lin, 0, DECEL_EASE);
      }
      if (tab) go(tab, [
        { opacity: 0, transform: "translateY(-8px) rotate(-4deg)", boxShadow: "0 0 0 var(--k-bl)" },
        { opacity: 1, offset: 0.4 },
        { opacity: 1, transform: "rotate(-1.5deg)", boxShadow: "0 4px 0 var(--k-bl)" }
      ], BRIEF.tabMs, BRIEF.tabAt, DROP_EASE);
      if (!anims.size) {
        done();
        return;
      }
      tick();
    }
    function done() {
      state = "done";
      played.add(keyOf(host));
      chapter.classList.remove("running", "pre");
      dropShutter();
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (deferred) relayout(true);
    }
    function finishAll() {
      for (const a of [...anims]) {
        try {
          a.finish();
        } catch {
          a.cancel();
        }
      }
      anims.clear();
      done();
    }
    function settle() {
      if (state === "run") finishAll();
      else if (state === "wait") done();
    }
    const visibleEnough = () => {
      const t = geo.top - window.scrollY, b = t + geo.height, vh = window.innerHeight;
      const seen = Math.min(b, vh) - Math.max(t, 0);
      return geo.height > 1 && seen >= VISIBLE * Math.min(geo.height, vh);
    };
    let ready = false;
    function check(jump) {
      if (state === "done") return;
      if (jump) {
        settle();
        return;
      }
      if (state === "wait" && ready && visibleEnough()) {
        try {
          play();
        } catch {
          finishAll();
        }
      }
    }
    let lastW = -1, lastVh = -1, deferred = false;
    function relayout(force = false) {
      const y = window.scrollY, w = widthNow(), vh = window.innerHeight;
      if (!force && w === lastW && vh === lastVh) {
        measure();
        applyH(true);
        return;
      }
      if (state === "run" && w === lastW && vh === lastVh) {
        deferred = true;
        return;
      }
      lastW = w;
      lastVh = vh;
      deferred = false;
      if (state === "run") finishAll();
      layout();
      if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: "instant" });
      measure();
      applyH(true);
    }
    relayout(true);
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), driftAt = 0;
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (!rafPending && !still) {
        rafPending = true;
        requestAnimationFrame(frameH);
      }
      check(jump);
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (y !== seenY && !rafPending) applyH();
      if (state !== "done") {
        const off = Math.abs(y - eventY) > 0.5;
        if (!off) driftAt = 0;
        else if (!driftAt) driftAt = now;
        if (off && now - driftAt >= 200 && now - lastEventAt > 200) {
          prevY = eventY = y;
          lastEventAt = now;
          driftAt = 0;
          settle();
        } else if (state === "run" && now - lastFrame > STALL) finishAll();
        else check(false);
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    scope.listen(window, "beforeprint", () => settle());
    scope.listen(window, "resize", () => {
      if (window.innerHeight < 520 !== short) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        if (widthNow() !== lastW) relayout();
        else if (state !== "run") {
          const narrow = chapter.classList.contains("narrow");
          alignSide();
          placeStrip(narrow, widthNow());
          placeTab(narrow);
          placeBand();
          placeShutter(narrow);
          chapter.style.setProperty("--k-ch", String(chapter.offsetHeight));
          measure();
          applyH(true);
        } else {
          measure();
          applyH(true);
        }
      });
      watch.observe(chapter);
      const page = new ResizeObserver(() => {
        measure();
        applyH(true);
      });
      page.observe(document.documentElement);
      scope.observe(watch);
      scope.observe(page);
    }
    for (const t of tiles) {
      const im = t.has ? t.pic.querySelector("img") : null;
      if (im) scope.listen(im, "load", () => {
        measure();
        applyH(true);
      });
      if (!t.has && !still && !lite) scope.listen(t.li, "pointerenter", (event) => {
        if (event.pointerType !== "mouse" || state !== "done" || !window.matchMedia?.("(hover:hover)").matches) return;
        lifeIn(t, 0, false);
      });
    }
    const fontsReady = document.fonts?.ready || Promise.resolve();
    Promise.race([fontsReady, new Promise((r2) => setTimeout(r2, FONT_WAIT))]).then(() => {
      if (!scope.alive) return;
      relayout(true);
      ready = true;
      check(false);
    });
    fontsReady.then(() => {
      if (scope.alive && ready) relayout(true);
    });
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function posFor(key) {
      const topY = docTop(chapter), bottom = topY + chapter.offsetHeight, vh = window.innerHeight;
      let y = Math.max(0, topY);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, bottom - vh));
      return Math.min(maxScroll(), y);
    }
    function locate(idv) {
      const key = String(idv);
      const act = PREVIEW_POINTS[key] ? PREVIEW_POINTS[key][0] : key;
      if (!SPANS.some((s) => s[0] === act)) return null;
      settle();
      measure();
      const y = posFor(key);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    function reveal(path) {
      settle();
      const y = posFor("enter");
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      measure();
      applyH(true);
      const m = /^strip\.(\d+)\.media$/.exec(String(path ?? ""));
      const t = m ? tiles[Number(m[1])] : null;
      if (t) {
        t.li.classList.add("flash");
        scope.later(() => t.li.classList.remove("flash"), 400);
      }
    }
    return { reveal, refresh() {
      relayout(true);
    }, locate };
  }

  // components/tracking-in-photo-strip-page-header/src/index.js
  var defaults = {
    "crumbs": [
      {
        "text": "Home",
        "link": "/"
      },
      {
        "text": "The Bakery",
        "link": ""
      }
    ],
    "welcome": "Welcome to Copperwell",
    "mark": {
      "type": "image",
      "src": "",
      "alt": "",
      "fitMode": "source",
      "focalX": 50,
      "focalY": 50
    },
    "title": "The Bakery",
    "info": [
      {
        "text": "9 Furnace Yard, Bristol",
        "link": "#"
      },
      {
        "text": "Tue–Sat 7.30am–3pm · Sun 8am–1pm",
        "link": ""
      }
    ],
    "cta": {
      "text": "Order a celebration cake",
      "link": "#"
    },
    "a11y": {
      "breadcrumb": "Breadcrumb"
    },
    "strip": [
      {
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        }
      },
      {
        "media": {
          "type": "image",
          "src": "",
          "alt": "",
          "fitMode": "source",
          "focalX": 50,
          "focalY": 50
        }
      }
    ],
    "tagline": "Baked through the night, sold until it’s gone.",
    "style": {
      "paper": "#faf5ec",
      "ink": "#1c1813",
      "muted": "#645b50",
      "line": "#ddd2c2",
      "line2": "#b9a993",
      "accent": "#b8612e",
      "band": "#2d463c",
      "bandLine": "#1e3029",
      "tab": "#f3e6cf",
      "tile1": "#dca46a",
      "tile2": "#9db396",
      "tile3": "#e3c27a",
      "tile4": "#c97b62",
      "base": "#faf5ec",
      "highlight": "#b8612e",
      "surface": "#fffaf1"
    },
    "motion": {
      "palette": "brand",
      "scene": "shop",
      "speed": 1,
      "strip": true,
      "frames": "4",
      "stripHeight": 172,
      "band": true,
      "radius": 3,
      "mirror": false,
      "headingLevel": "h1"
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = { "editing": false };
  var { tagName, mount } = defineElement({
    tag: "vt-tracking-in-photo-strip-page-header",
    defaults,
    fields: [{ "path": "crumbs.0.text", "maxLength": 24 }, { "path": "crumbs.1.text", "maxLength": 24 }, { "path": "welcome", "maxLength": 40 }, { "path": "title", "maxLength": 48, "required": true }, { "path": "info.0.text", "maxLength": 48 }, { "path": "info.1.text", "maxLength": 48 }, { "path": "cta.text", "maxLength": 24 }, { "path": "tagline", "maxLength": 90 }, { "path": "a11y.breadcrumb", "maxLength": 32 }],
    links: [{ "path": "crumbs.0.link", "maxLength": 600 }, { "path": "crumbs.1.link", "maxLength": 600 }, { "path": "info.0.link", "maxLength": 600 }, { "path": "info.1.link", "maxLength": 600 }, { "path": "cta.link", "maxLength": 600 }],
    slots: [{ "path": "mark", "width": 200, "height": 200, "fit": "cover" }, { "path": "strip.0.media", "width": 700, "height": 560, "fit": "cover", "resize": true }, { "path": "strip.1.media", "width": 560, "height": 460, "fit": "cover", "resize": true }, { "path": "strip.2.media", "width": 860, "height": 530, "fit": "cover", "resize": true }, { "path": "strip.3.media", "width": 500, "height": 415, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.speed", "type": "range", "min": 0.6, "max": 1.6 }, { "path": "motion.stripHeight", "type": "range", "min": 100, "max": 220 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 16 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
