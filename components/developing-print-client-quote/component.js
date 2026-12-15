/*! developing-print-client-quote · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var DevelopingPrintClientQuote = (() => {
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

  // components/developing-print-client-quote/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/developing-print-client-quote/src/runtime/scope.js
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

  // components/developing-print-client-quote/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/developing-print-client-quote/src/runtime/media.js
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

  // components/developing-print-client-quote/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/developing-print-client-quote/src/runtime/form.js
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

  // components/developing-print-client-quote/src/runtime/element.js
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

  // components/developing-print-client-quote/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/developing-print-client-quote/src/art.js
  var firstGlyph = (word) => {
    try {
      if (typeof Intl.Segmenter === "function") return [...new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(word)][0]?.segment || "";
    } catch {
    }
    return [...word][0] || "";
  };
  var CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
  var initialsOf = (name) => {
    const words = String(name ?? "").trim().split(/\s+/).filter((w) => /^[\p{L}\p{N}]/u.test(w));
    if (!words.length) return "";
    if (new RegExp("^" + CJK.source, "u").test(words[0])) return firstGlyph(words[0]);
    return words.slice(0, 2).map(firstGlyph).join("").toLocaleUpperCase();
  };
  var esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  var n1 = (v) => Math.round(v * 10) / 10;
  var glyphEm = (ch) => CJK.test(ch) ? 1 : /[MWÆŒ]/.test(ch) ? 0.92 : /[IJ1]/.test(ch) ? 0.42 : /[&@]/.test(ch) ? 0.82 : 0.72;
  function iniSize(ini, two, one, maxW) {
    const chars = [...ini];
    if (!chars.length) return 0;
    const base = chars.length < 2 ? one : two;
    const em = chars.reduce((sum, ch) => sum + glyphEm(ch), 0) + 0.04 * (chars.length - 1);
    return Math.min(base, Math.floor(maxW / em));
  }
  var iniText = (ini, x, y, size, cls, extra = "") => ini ? `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${size}"${extra}>${esc(ini)}</text>` : "";
  var STAR = (x, y, s) => `<path d="M${n1(x)} ${n1(y - s)}L${n1(x + s * 0.27)} ${n1(y - s * 0.27)}L${n1(x + s)} ${n1(y)}L${n1(x + s * 0.27)} ${n1(y + s * 0.27)}L${n1(x)} ${n1(y + s)}L${n1(x - s * 0.27)} ${n1(y + s * 0.27)}L${n1(x - s)} ${n1(y)}L${n1(x - s * 0.27)} ${n1(y - s * 0.27)}Z"`;
  function fitLine(text, size, room) {
    const cjk = CJK.test(text);
    const per = size * (cjk ? 1.3 : 0.78);
    let chars = [...cjk ? text : text.toUpperCase()];
    let need = chars.length * per;
    if (need > room / 0.7) {
      const keep = Math.max(1, Math.floor(room / 0.7 / per) - 1);
      chars = chars.slice(0, keep);
      while (chars.length > 1 && /[\s·,.;:\-–—&]/.test(chars[chars.length - 1])) chars.pop();
      chars.push("…");
      need = chars.length * per;
    }
    return { text: chars.join(""), cjk, squeeze: need > room ? room : 0 };
  }
  function ring(cx, cy, r, text, size, cls, pathId) {
    const gap = size * 2.6;
    const room = 2 * Math.PI * r - gap;
    const { text: t, cjk, squeeze } = fitLine(text, size, room);
    const fit = squeeze ? ` textLength="${n1(squeeze)}" lengthAdjust="spacingAndGlyphs"` : "";
    return `<path id="${pathId}" d="M${cx} ${cy + r}a${r} ${r} 0 1 1 0 ${-2 * r}a${r} ${r} 0 1 1 0 ${2 * r}" fill="none"/><text class="${cls} rt" font-size="${size}" letter-spacing="${cjk ? ".3em" : ".18em"}" text-anchor="middle"><textPath href="#${pathId}" startOffset="50%"${fit}>${esc(t)}</textPath></text>${STAR(cx, cy + r + size * 0.36, size * 0.42)} class="${cls}"/>`;
  }
  var dots = (cx, cy, r, count, size, cls, from = 0) => Array.from({ length: count }, (_, i) => {
    const a = (from + i * 360 / count) * (Math.PI / 180);
    return `<circle class="${cls}" cx="${n1(cx + r * Math.cos(a))}" cy="${n1(cy + r * Math.sin(a))}" r="${size}"/>`;
  }).join("");
  var WAX = (() => {
    const pts = [];
    for (let i = 0; i < 144; i++) {
      const a = i / 144 * Math.PI * 2, r = 112 + 5 * Math.cos(18 * a);
      pts.push(`${n1(200 + r * Math.cos(a))} ${n1(318 + r * Math.sin(a))}`);
    }
    return `M${pts.join("L")}Z`;
  })();
  var DRIP = "M104.6 372.9C95 393 84 417 92 431C101 445 127 436 145 413.3Z";
  function speckles(seed, count) {
    let s = (seed * 9301 + 49297) % 233280 || 7;
    const rnd = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    let out = "";
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2, r = 50 + rnd() * 54;
      out += `<circle cx="${n1(200 + r * Math.cos(a))}" cy="${n1(300 + r * Math.sin(a))}" r="${n1(0.8 + rnd() * 2.6)}" fill="#000"/>`;
    }
    return out;
  }
  var SOFT = [[15, 0.032], [12, 0.032], [9, 0.032], [6, 0.032], [3, 0.032], [0, 0.032]];
  var softEllipse = (cx, cy, rx, ry) => SOFT.map(([d, o]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx + d}" ry="${ry + d}" fill="rgb(0 0 0 / ${o})"/>`).join("");
  var softRect = (x, y, w, h, rx, rot, cx, cy) => `<g transform="rotate(${rot} ${cx} ${cy})">${SOFT.map(([d, o]) => `<rect x="${x - d}" y="${y - d}" width="${w + 2 * d}" height="${h + 2 * d}" rx="${rx + d}" fill="rgb(0 0 0 / ${o})"/>`).join("")}</g>`;
  var BACK = [
    '<rect class="a1" width="400" height="500"/><path class="a2" d="M80 500V230a120 120 0 0 1 240 0v270z"/>',
    '<rect class="a2" width="400" height="500"/><circle class="a3" cx="270" cy="160" r="115"/>',
    '<rect class="a3" width="400" height="500"/><rect class="a4" x="50" y="60" width="210" height="250" rx="7"/><rect class="a1" x="67.5" y="77.5" width="80" height="97.5"/><rect class="a1" x="162.5" y="77.5" width="80" height="97.5"/><rect class="a1" x="67.5" y="195" width="80" height="97.5"/><rect class="a1" x="162.5" y="195" width="80" height="97.5"/>',
    '<rect class="a4" width="400" height="500"/><path class="a2" d="M-30 200 150-30h45L-30 255z"/><path class="a2" d="M-30 330 255-30h45L-30 385z"/><path class="a2" d="M40 530 440 30v55L95 530z"/>'
  ];
  var DESK = (i) => `<rect class="t${i + 1}" y="330" width="400" height="170"/><rect class="ap" y="330" width="400" height="2" fill-opacity=".3"/>` + (i === 2 ? '<path class="a1" d="M58 332H262L338 476H96Z" fill-opacity=".32"/>' : "");
  var svg = (cls, body) => `<svg class="${cls}" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
  function artLayers(k, name = "", ringText = "", uid2 = "dp") {
    const i = (k % 4 + 4) % 4;
    const ini = initialsOf(name);
    const words = String(ringText ?? "").trim();
    const pid = `${uid2}-r${k}`;
    let l2 = "", l3 = "";
    if (i === 0) {
      l2 = softEllipse(214, 336, 114, 108) + `<path class="af" d="${WAX}"/><path class="af" d="${DRIP}"/>`;
      const size = iniSize(ini, 104, 128, 132);
      l3 = '<circle class="ar rs" cx="200" cy="318" r="92" stroke-width="6"/>' + iniText(ini, 200, 318, size, "ai") + dots(200, 318, 83, 12, 2.5, "ai", 15) + '<path class="ah rs" d="M118.2 266.6A98 98 0 0 1 168.7 225.1" stroke-width="5" stroke-linecap="round"/><circle class="ah" cx="112" cy="282" r="2.6" stroke="none"/>';
    } else if (i === 1) {
      l2 = softRect(89, 168, 250, 300, 4, -5, 214, 318) + '<rect class="ap" x="75" y="150" width="250" height="300" rx="3" transform="rotate(-5 200 300)"/>';
      const size = iniSize(ini, 84, 100, 104);
      const ringPart = words ? ring(200, 300, 69, words, 15, "as", pid) : dots(200, 300, 74, 12, 2.6, "as");
      l3 = `<mask id="${pid}m" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="500"><rect width="400" height="500" fill="#fff"/>${speckles(k + 3, 46)}</mask><g transform="rotate(4 200 300)"><g mask="url(#${pid}m)"><circle class="as rs" cx="200" cy="300" r="96" stroke-width="4"/><circle class="as rs" cx="200" cy="300" r="86" stroke-width="1.5"/>${ringPart}</g>${iniText(ini, 200, 300, size, "as")}</g>`;
    } else if (i === 2) {
      l2 = softRect(116, 230, 196, 196, 14, 4, 214, 328) + '<g transform="rotate(4 200 310)"><rect class="ad" x="102" y="212" width="196" height="196" rx="14"/><rect class="al" x="102" y="212" width="188" height="188" rx="12"/><rect class="af" x="110" y="220" width="180" height="180" rx="9"/></g>';
      const size = iniSize(ini, 96, 112, 140);
      const line = words ? fitLine(words, 11, 160) : null;
      l3 = '<g transform="rotate(4 200 310)">' + iniText(ini, 200, 294, size, "ai") + (line ? `<text class="ai rt" x="200" y="364" font-size="11" letter-spacing="${line.cjk ? ".3em" : ".12em"}" text-anchor="middle"${line.squeeze ? ` textLength="${n1(line.squeeze)}" lengthAdjust="spacingAndGlyphs"` : ""}>${esc(line.text)}</text>` : "") + [[-76, -76], [76, -76], [76, 76], [-76, 76]].map(([dx, dy]) => `<circle class="al" cx="${200 + dx}" cy="${310 + dy}" r="3"/>`).join("") + "</g>";
    } else {
      l2 = softRect(74, 208, 280, 220, 5, 3, 214, 318) + '<rect class="ae" x="60" y="190" width="280" height="220" rx="4" transform="rotate(3 200 300)"/>';
      const size = iniSize(ini, 72, 88, 104);
      const emboss = (dx, dy, cls) => `<g transform="translate(${dx} ${dy})"><circle class="${cls} rs" cx="200" cy="300" r="80" stroke-width="3"/>${iniText(ini, 200, 300, size, cls)}</g>`;
      const ringPart = words ? ring(200, 300, 95, words, 14, "ax", pid) : dots(200, 300, 98, 12, 2.2, "ax");
      l3 = `<g transform="rotate(3 200 300)">${emboss(1.5, 1.5, "ax")}${emboss(-1, -1, "aw")}${emboss(0, 0, "ae")}${ringPart}</g>`;
    }
    return { l1: svg("art l1s", BACK[i] + DESK(i)), l2: svg("art l2s", l2), l3: svg("art l3s", l3) };
  }
  function artMini(k, name = "") {
    const i = (k % 4 + 4) % 4;
    const ini = initialsOf(name);
    const { l2 } = artLayers(k, "", "", "mini");
    const at = [[200, 318, iniSize(ini, 104, 128, 132), "ai"], [200, 300, iniSize(ini, 96, 112, 120), "as"], [200, 300, iniSize(ini, 112, 128, 150), "ai"], [200, 300, iniSize(ini, 96, 110, 130), "ax"]][i];
    const inner = l2.replace(/^<svg[^>]*>|<\/svg>$/g, "");
    const rot = i === 1 ? ' transform="rotate(4 200 300)"' : i === 2 ? ' transform="rotate(4 200 310)"' : i === 3 ? ' transform="rotate(3 200 300)"' : "";
    return svg("art", BACK[i] + DESK(i) + inner + `<g${rot}>${iniText(ini, at[0], at[1], at[2], at[3])}</g>`);
  }

  // components/developing-print-client-quote/src/effect.js
  var SLOTS = 4;
  var A11Y_KEYS = ["carousel", "region", "slide", "slideOf", "prev", "next", "choose", "show", "pause", "play", "status"];
  var GROUP = [1, 8, 4];
  var SPANS = [["head", 0.14, 0.28], ["quote", 0.28, 1.16], ["foot", 1.16, 1.42]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { quote: ["quote", 0.1], ejecting: ["quote", 0.1], switching: ["quote", 0.1], second: ["quote", 0.1] };
  var CLICK_MS = 120;
  var EJECT_MS = 780;
  var DEV_MS = 1200;
  var RETRACT_MS = 420;
  var INTRO_MS = 1700;
  var OUT_MS = 380;
  var OUT_STEP = 45;
  var IN_MS = 620;
  var IN_STEP = 70;
  var OVERLAP = 120;
  var MARK_MS = 420;
  var SIG_OUT = 260;
  var SIG_IN = 420;
  var RULE_MS = 200;
  var ROLL_MS = 320;
  var ULINE_IN = 360;
  var ULINE_OUT = 240;
  var FADE_MS = 240;
  var RISE_MS = 520;
  var RISE_STEP = 80;
  var LINE_MS = 600;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var SHOW_AT = 0.3;
  var u = (x, a, b) => clamp((x - a) / (b - a), 0, 1);
  var easeOut = (x) => 1 - (1 - x) ** 3;
  var easeInOut = (x) => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
  var STACK = [-6, 4, -2, 6, -4, 3, -1, 5];
  var EJECT_EASE = "cubic-bezier(.3,0,.2,1)";
  var OUT_EASE = "cubic-bezier(.6,0,.8,.4)";
  var IN_EASE = "cubic-bezier(.2,.8,.2,1)";
  var SPRING = "cubic-bezier(.3,1.5,.5,1)";
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var DEF = {
    paper: "#f3eee5",
    ink: "#24211d",
    muted: "#625b52",
    line: "#d6cdbf",
    accent: "#8c3f2a",
    onAccent: "#fbf7f0",
    print: "#fdfbf6",
    slot: "#2f2c29",
    draw1: "#b9c6cf",
    draw2: "#e2cfae",
    draw3: "#c98a6a",
    draw4: "#5d7a64",
    figure: "#3b3631",
    base: "#f6f3ee",
    text: "#1f1d1a",
    subtle: "#5f5a53",
    rule: "#d9d3c9",
    highlight: "#8c3f2a",
    surface: "#fffdf9"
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
  var toHsl = (rgb) => {
    const [r, g, b] = rgb.map((v) => v / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? (g - b) / d % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return [(h + 360) % 360, s, l];
  };
  var fromHsl = ([h, s, l]) => {
    const cc = (1 - Math.abs(2 * l - 1)) * s, x = cc * (1 - Math.abs(h / 60 % 2 - 1)), m = l - cc / 2;
    const [a, b, c] = h < 60 ? [cc, x, 0] : h < 120 ? [x, cc, 0] : h < 180 ? [0, cc, x] : h < 240 ? [0, x, cc] : h < 300 ? [x, 0, cc] : [cc, 0, x];
    return [a, b, c].map((v) => (v + m) * 255);
  };
  var turn = (rgb, deg, satScale = 1) => {
    const [h, s, l] = toHsl(rgb);
    return fromHsl([(h + deg + 360) % 360, clamp(s * satScale, 0, 1), l]);
  };
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var apart = (list, min) => list.filter((c, i) => list.some((o, j) => j !== i && dist(c, o) < min)).length;
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, ac, oa0, pr, sl, dr, fg;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const dark = luminance(pg) < 0.18;
      mu = mixRgb(tx, pg, 0.4);
      ln = mixRgb(tx, pg, 0.18);
      ac = get("highlight");
      pr = dark ? mixRgb(WHITE, pg, 0.1) : mixRgb(WHITE, pg, 0.7);
      sl = dark ? luminance(pg) > 0.02 ? mixRgb(BLACK, pg, 0.55) : mixRgb(WHITE, pg, 0.16) : mixRgb(tx, pg, 0.88);
      dr = [mixRgb(turn(ac, 180, 0.5), pg, 0.5), mixRgb(turn(ac, 40), pg, 0.35), mixRgb(ac, pg, 0.65), mixRgb(turn(ac, 130, 0.7), tx, 0.7)];
      fg = luminance(pg) < 0.25 ? mixRgb(ac, pg, 0.75) : mixRgb(tx, pg, 0.9);
      oa0 = best(ac, [pg, tx]);
    } else {
      pg = get("paper");
      const ink = get("ink");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, get("text")]), pg, 7);
      mu = get("muted");
      ln = get("line");
      if (contrast(ln, pg) < 1.08) ln = mixRgb(tx, pg, 0.18);
      ac = get("accent");
      pr = get("print");
      sl = get("slot");
      oa0 = get("onAccent");
      fg = get("figure");
      dr = [1, 2, 3, 4].map((i) => get(`draw${i}`));
      if (apart(dr, 28) >= 3) {
        const c = dr[0];
        dr = [mixRgb(WHITE, c, 0.45), c, mixRgb(BLACK, c, 0.35), mixRgb(c, pg, 0.5)];
      }
    }
    mu = lift(mu, pg, 4.5);
    ac = lift(ac, pg, 4.5);
    if (dist(sl, pg) < 28) sl = mixRgb(tx, pg, 0.8);
    if (dist(pr, pg) < 6) pr = luminance(pg) > 0.18 ? mixRgb(WHITE, pg, 0.6) : mixRgb(WHITE, pg, 0.12);
    const oa = best(ac, [oa0, tx, pg]);
    const ab = contrast(oa, ac) >= 4.5 ? ac : lift(ac, oa, 4.5);
    const out = {
      pg,
      tx,
      mu,
      ln,
      ac,
      ab,
      oa,
      pr,
      sl,
      fg,
      pt: lift(best(pr, [tx, pg]), pr, 7),
      pa: best(tx, [pg, pr]),
      sc: mixRgb(BLACK, sl, 0.2),
      sh: mixRgb(tx, pg, 0.3),
      fi: lift(best(fg, [pr, pg, tx]), fg, 4.5),
      fog: mixRgb(dr[0], pr, 0.12)
    };
    dr.forEach((d, i) => {
      out[`d${i + 1}`] = d;
    });
    const toward = (a, b, p) => mixRgb(b, a, p);
    const lighter = luminance(pr) >= luminance(fg) ? pr : WHITE, darker = luminance(tx) <= luminance(fg) ? tx : BLACK;
    const lightPrint = luminance(pr) > 0.18;
    Object.assign(out, {
      fr: toward(fg, lighter, 0.18),
      fh: toward(fg, lighter, 0.35),
      fl: toward(fg, lighter, 0.22),
      fd: toward(fg, darker, 0.3),
      fs: lift(fg, pr, 4.5),
      ec: toward(pr, dr[3], 0.06),
      ed: lightPrint ? toward(pr, tx, 0.28) : toward(pr, BLACK, 0.5),
      el: lightPrint ? pr : toward(pr, WHITE, 0.22),
      sw: toward(sl, pr, 0.3),
      sg: toward(sl, pr, 0.18)
    });
    dr.forEach((d, i) => {
      out[`t${i + 1}`] = toward(d, tx, 0.14);
    });
    return Object.fromEntries(Object.entries(out).map(([key, v]) => [key, hexOf(v)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var MONO = 'var(--chapter-font-mono, var(--site-font-mono, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace))';
  var RAW = ["paper", "ink", "muted", "line", "accent", "on-accent", "print", "slot", "draw1", "draw2", "draw3", "draw4", "figure", "base", "text", "subtle", "rule", "highlight", "surface"];
  var rawUse = (sel, list) => `${sel}{border:0 solid var(--${list[0]});border-left-color:var(--${list[1]});border-right-color:var(--${list[2]});border-bottom-color:var(--${list[3]});outline-color:var(--${list[4]});caret-color:var(--${list[5]});${list[6] ? `text-decoration-color:var(--${list[6]})` : ""}}`;
  var RAW_CSS = [[".chapter", 0], [".wrap", 7], [".qb", 14]].map(([sel, at]) => rawUse(sel, RAW.slice(at, at + 7))).join("\n");
  var css = `
.root{container-type:inline-size}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background-color:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px);overflow-x:clip}
${RAW_CSS}
.chapter *{box-sizing:border-box}
.chapter.narrow{padding-inline:16px}
.chapter :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.now,.now *{transition:none!important}
.wrap{max-inline-size:1240px;margin-inline:auto}
.sr{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}


.head{max-inline-size:760px;margin-block-end:calc(56px * var(--k-d))}
.head.none{margin:0}
.eb{display:flex;align-items:center;gap:12px;margin:0 0 14px;font:500 12px/1.4 ${MONO};letter-spacing:.16em;text-transform:uppercase;color:var(--k-mu)}
.eb::before{content:'';flex:none;inline-size:28px;block-size:1px;background-color:var(--k-ln)}
.hd{margin:0;font:400 clamp(28px,2.6cqi,40px)/1.1 ${DISPLAY};color:var(--k-tx);text-wrap:balance}
.narrow .hd{font-size:24px;line-height:1.15}


.qb{position:relative;outline-offset:8px}
.stage{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;grid-template-rows:auto 1fr}
.slide{grid-column:1/-1;grid-row:1/3;display:grid;grid-template-columns:subgrid;grid-template-rows:subgrid;position:relative;margin:0}
.slide:not(.cur):not(.live){clip-path:inset(50%);overflow:hidden}
.slide.live{z-index:0}.slide.cur{z-index:1}
.pcol{grid-column:1/6;grid-row:1/3;position:relative;align-self:start}
.tcol{grid-column:7/13;grid-row:1;position:relative;padding-top:130px;min-inline-size:0}
.stage>.mkw{grid-column:7/13;grid-row:1;align-self:start;justify-self:start;margin:30px 0 0 -8px;z-index:2;pointer-events:none;display:block;
  transform-origin:20% 80%;transform:translateY(var(--mk-y,0px)) rotate(var(--mk-r,0deg))}
.ctrl{grid-column:7/13;grid-row:2;align-self:start;margin-top:48px;display:flex;align-items:center;flex-wrap:wrap;row-gap:12px;position:relative;z-index:2}
.flip .pcol{grid-column:8/13}
.flip .tcol,.flip .stage>.mkw,.flip .ctrl{grid-column:1/7}
.mark{display:block;inline-size:96px;block-size:76px;transform-origin:20% 80%}
.mark path{fill:var(--k-ac)}
.tcol>.mark{position:absolute;top:30px;left:-8px}


.slotbar{position:relative;z-index:3;display:block;block-size:16px;margin-inline:-18px;border-radius:8px;background-color:var(--k-sl);
  background-image:radial-gradient(circle at 11px 50%,var(--k-sw) 0 2.5px,transparent 3px),radial-gradient(circle at calc(100% - 11px) 50%,var(--k-sw) 0 2.5px,transparent 3px)}
.slotbar::before{content:'';position:absolute;left:8px;right:8px;top:0;block-size:1px;border-radius:1px;background-color:var(--k-sg)}
.slotbar::after{content:'';position:absolute;left:18px;right:18px;bottom:0;block-size:2px;border-radius:1px;background-color:var(--k-sc)}
.feed{position:relative;z-index:1}
.feed.clip,.qb.ej .feed{clip-path:inset(0 -80px -280px -80px)}
.eject{position:relative;transform-origin:50% 0;transform:translateY(var(--ej-y,0px)) rotate(var(--ej-r,0deg))}
.qb.ej .slide.cur .eject{will-change:transform}
.print{position:relative;margin:0;padding:16px 16px 72px;background-color:var(--k-pr);transform-origin:50% 0;transform:rotate(var(--rot,0deg));
  box-shadow:var(--sx,0px) 18px 30px -18px var(--k-sh),0 1px 2px var(--k-sh)}
.pic{position:relative;aspect-ratio:4/5;overflow:hidden;background-color:var(--k-pr)}
.film{position:absolute;inset:0;transform-origin:50% 40%}
.isphoto .film{transform:scale(var(--fsc,1))}
.film>.ph,.film>.lay,.ph>.lay{position:absolute;inset:0;inline-size:100%;block-size:100%}
.ph{transform-origin:50% 40%}
.lay{pointer-events:none}
.lay>svg{position:absolute;inset:0;inline-size:100%;block-size:100%;display:block}
.l1{opacity:var(--a1,1)}.l2{opacity:var(--a2,1)}.l3{opacity:var(--a3,1)}
.ph img,.ph video{position:absolute;inset:0;inline-size:100%;block-size:100%;object-fit:cover;display:block}
.art{display:block}
.art .a1{fill:var(--k-d1)}.art .a2{fill:var(--k-d2)}.art .a3{fill:var(--k-d3)}.art .a4{fill:var(--k-d4)}
.art .t1{fill:var(--k-t1)}.art .t2{fill:var(--k-t2)}.art .t3{fill:var(--k-t3)}.art .t4{fill:var(--k-t4)}
.art .af{fill:var(--k-fg)}.art .ai{fill:var(--k-fi)}.art .ap{fill:var(--k-pr)}.art .as{fill:var(--k-fs)}.art .al{fill:var(--k-fl)}.art .ad{fill:var(--k-fd)}
.art .ae{fill:var(--k-ec)}.art .ax{fill:var(--k-ed)}.art .aw{fill:var(--k-el)}.art .ah{fill:var(--k-fh)}
.art .rs{fill:none}.art .ar.rs{stroke:var(--k-fr)}.art .ah.rs{stroke:var(--k-fh)}.art .as.rs{stroke:var(--k-fs)}
.art .ax.rs{stroke:var(--k-ed)}.art .aw.rs{stroke:var(--k-el)}.art .ae.rs{stroke:var(--k-ec)}
.art text{font-family:${DISPLAY};font-weight:400}
.art .rt{font-family:${MONO};font-weight:500}
.tint,.tint2{position:absolute;inset:0;background-color:var(--k-d1);opacity:0;pointer-events:none}
.isphoto .tint{opacity:var(--tn,0)}
.fog,.fog2{position:absolute;inset:0;background-color:var(--k-fog);opacity:0;pointer-events:none}
.isphoto .fog{opacity:var(--fgp,0)}.isart .fog{opacity:var(--fga,0)}
.qb.dev .slide.cur .lay,.qb.dev .slide.cur .fog,.qb.dev .slide.cur .tint{will-change:opacity}
.tagbox{position:absolute;left:0;right:0;bottom:0;block-size:72px;display:flex;align-items:center;padding:0 18px}
.tag{margin:0;font:italic 400 19px/1.2 ${DISPLAY};color:var(--k-pt);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}


.qwrap{position:relative;max-inline-size:640px;font:400 clamp(28px,2.9cqi,44px)/1.24 ${DISPLAY};color:var(--k-tx);text-wrap:pretty;overflow-wrap:break-word}
.qt{margin:0}
.qt.ghost{opacity:0}
.qwrap em{font-style:italic;color:var(--k-ac);background-image:linear-gradient(var(--k-ac),var(--k-ac));background-repeat:no-repeat;background-size:0% 1.5px;background-position:0 94%;-webkit-box-decoration-break:slice;box-decoration-break:slice}
.qcopy{position:absolute;left:0;top:0;inline-size:100%;pointer-events:none}
.qcopy .ln{display:block;overflow:hidden;white-space:nowrap;padding-inline:.14em;margin-inline:-.14em}
.qcopy .li{display:block}
.sig{display:flex;align-items:flex-start;gap:14px;margin-top:32px}
.rule{flex:none;inline-size:32px;block-size:1.5px;margin-top:.72em;background-color:var(--k-tx);transform-origin:0 50%;font-size:17px}
.who{min-inline-size:0}
.nmw,.rlw{display:block;overflow:hidden}
.nm{display:block;font:600 17px/1.4 ${BODY};color:var(--k-tx)}
.rl{display:block;font:400 15px/1.45 ${BODY};color:var(--k-mu)}


.nav{position:relative;flex:none;inline-size:48px;block-size:48px;margin:0 10px 0 0;padding:0;border:1.5px solid var(--k-tx);border-radius:50%;background:transparent;
  color:var(--k-tx);cursor:pointer;overflow:hidden;display:grid;place-items:center;transition:transform 60ms}
.nav::before{content:'';position:absolute;inset:0;background-color:var(--k-tx);clip-path:inset(0 0 0 100%);transition:clip-path .2s ease}
.nav.prev::before{clip-path:inset(0 100% 0 0)}
.nav svg{position:relative;inline-size:14px;block-size:14px;transition:transform .2s ease}
.nav svg path{fill:none;stroke:var(--k-tx);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.hv .nav:hover::before{clip-path:inset(0)}
.hv .nav:hover svg path{stroke:var(--k-pa)}
.hv .nav.next:hover svg{transform:translateX(3px)}
.hv .nav.prev:hover svg{transform:translateX(-3px)}
.nav:active{transform:scale(.94)}
.cnt{display:inline-flex;align-items:baseline;margin-left:6px;font:500 14px/1.2 ${MONO};font-variant-numeric:tabular-nums;color:var(--k-tx);white-space:nowrap}
.cw{display:inline-grid;overflow:hidden;block-size:1.2em}
.cd{grid-area:1/1;display:block}
.ct{white-space:pre}
.thumbs{position:relative;display:flex;flex-wrap:wrap;gap:8px;margin-left:32px;max-inline-size:220px;padding-top:6px}
.cnt+.thumbs{margin-left:32px}
.thumbs:first-child{margin-left:0}
.thw{position:relative;flex:none;display:block;transform:translate(var(--sx,0px),var(--sy,0px)) rotate(var(--sr,0deg))}
.nav.ring{outline:2px solid var(--k-tx);outline-offset:3px}
.th{position:relative;display:block;flex:none;inline-size:30px;block-size:38px;margin:0;padding:2px 2px 7px;border:0;border-radius:1px;background-color:var(--k-pr);cursor:pointer;
  transform:translateY(var(--ty,0px)) rotate(var(--tr,var(--t0,0deg)));box-shadow:0 0 0 0 var(--k-ac),0 4px 8px -5px var(--k-sh);transition:transform .32s cubic-bezier(.3,1.4,.5,1),box-shadow .32s ease}
.th.on{--ty:-6px;box-shadow:0 0 0 2px var(--k-ac),0 6px 10px -6px var(--k-sh)}
.hv .th:hover{--tr:0deg}
.hv .th:not(.on):hover{--ty:-3px}
.th:active{transform:translateY(var(--ty,0px)) scale(.94)}
.mini{position:relative;display:block;inline-size:100%;block-size:100%;overflow:hidden;background-color:var(--k-d1)}
.mini>svg,.mini>img{position:absolute;inset:0;inline-size:100%;block-size:100%;object-fit:cover;display:block}
.bar{position:absolute;left:0;right:0;bottom:-9px;block-size:2px;background-color:var(--k-ac);transform:scaleX(0);transform-origin:0 50%}
.cnt .bar{bottom:-6px}
.cnt{position:relative}
.pp{flex:none;inline-size:36px;block-size:36px;margin-left:auto;padding:0;border:1.5px solid var(--k-tx);border-radius:50%;background:transparent;cursor:pointer;display:grid;place-items:center}
.pp svg{inline-size:12px;block-size:12px}.pp svg *{fill:var(--k-tx)}
.pp .play{display:none}.pp[aria-pressed="true"] .play{display:block}.pp[aria-pressed="true"] .pause{display:none}
.pp:active{transform:scale(.94)}


.foot{margin-top:calc(96px * var(--k-d))}
.fl{display:block;block-size:1px;background-color:var(--k-ln);transform-origin:0 50%}
.frow{display:flex;align-items:center;justify-content:space-between;gap:24px 40px;flex-wrap:wrap;margin-top:36px}
.frow:empty{display:none}
.fn{margin:0;max-inline-size:620px;font:400 clamp(20px,1.8cqi,26px)/1.3 ${DISPLAY};color:var(--k-tx)}
.cta{display:inline-flex;align-items:center;gap:10px;block-size:50px;padding:0 26px;border-radius:999px;background-color:var(--k-ab);color:var(--k-oa);
  font:600 15px/1 ${BODY};text-decoration:none;white-space:nowrap;transition:transform 60ms}
.cta svg{inline-size:14px;block-size:14px;transition:transform .2s ease}
.cta svg path{fill:none;stroke:var(--k-oa);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.hv .cta:hover svg{transform:translateX(3px)}
.cta:active{transform:scale(.94)}


.head.pend .eb,.head.pend .hd{clip-path:inset(0 0 100% 0)}
.qb.pend .cur .qt{opacity:0}
.qb.pend .cur .nm,.qb.pend .cur .rl{transform:translateY(-100%)}
.qb.pend .cur .rule{transform:scaleX(0)}
.qb.pend.soft .cur .tcol{opacity:0}
.qb.pend.soft .cur .nm,.qb.pend.soft .cur .rl,.qb.pend.soft .cur .rule{transform:none}
.qb.pend.soft .cur .qt{opacity:1}
.foot.pend .fl{transform:scaleX(0)}
.foot.pend .fn,.foot.pend .cta{clip-path:inset(0 0 100% 0)}


@media print{
  .qb{--ej-y:0px!important;--ej-r:0deg!important;--a1:1!important;--a2:1!important;--a3:1!important;--fga:0!important;--fgp:0!important;--tn:0!important;--fsc:1!important;--mk-y:0px!important;--mk-r:0deg!important}
  .thw{--sx:0px!important;--sy:0px!important;--sr:0deg!important}
  .qb.ej .feed{clip-path:none!important}
  .pend .eb,.pend .hd,.pend .fn,.pend .cta{clip-path:none!important}
  .pend .qt,.pend .tcol{opacity:1!important}
  .pend .nm,.pend .rl,.pend .rule,.pend .fl{transform:none!important}
}


.narrow .stage{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto}
.narrow .slide{grid-column:1;grid-row:1/3}
.narrow .pcol{grid-column:1;grid-row:1;justify-self:center;inline-size:72%;max-inline-size:300px}
.narrow .slotbar{margin-inline:-12px}
.narrow .print{padding:12px 12px 54px}
.narrow .tagbox{block-size:54px;padding:0 14px}
.narrow .tag{font-size:16px}
.narrow .tcol{grid-column:1;grid-row:2;padding-top:102px}
.narrow .stage>.mkw{grid-column:1;grid-row:2;margin:28px 0 0 -6px}
.narrow .mark{inline-size:64px;block-size:50px}
.narrow .tcol>.mark{top:28px;left:-6px}
.narrow .qwrap{font-size:26px;line-height:1.26}
.narrow .nm{font-size:16px}.narrow .rl{font-size:14px}
.narrow .ctrl{grid-column:1;grid-row:3;margin-top:32px}
.narrow .nav{inline-size:44px;block-size:44px}
.narrow .thumbs{flex-basis:100%;margin-left:0;max-inline-size:none;padding-top:10px}
.narrow .th{inline-size:28px;block-size:36px}
.narrow .frow{display:block}
.narrow .fn{font-size:20px}
.narrow .cta{display:flex;justify-content:center;margin-top:24px;inline-size:100%}
.narrow .fn:only-child{margin:0}


.still .stage{display:block}
.still .slide{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;grid-template-rows:auto;clip-path:none;overflow:visible}
.still .slide+.slide{margin-top:calc(72px * var(--k-d));padding-top:calc(72px * var(--k-d));border-top:1px solid var(--k-ln)}
.still .pcol{grid-row:1}.still .tcol{grid-row:1}
.still.narrow .slide{grid-template-columns:minmax(0,1fr)}
.still.narrow .pcol{grid-row:1}.still.narrow .tcol{grid-row:2}
.still *,.still *::before,.still *::after{transition:none!important}
`;
  var ARROW_R = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M2 7h9.4M7.6 3.2 11.4 7l-3.8 3.8"/></svg>';
  var ARROW_L = '<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false"><path d="M12 7H2.6M6.4 3.2 2.6 7l3.8 3.8"/></svg>';
  var MARK = '<svg class="mark" viewBox="0 0 96 76" aria-hidden="true" focusable="false"><path d="M6 74V48C6 24 16 9 38 2l4 8C30 15 24 24 23 38h17v36zm50 0V48C56 24 66 9 88 2l4 8C80 15 74 24 73 38h17v36z"/></svg>';
  var PP = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><g class="pause"><rect x="2" y="1.5" width="2.6" height="9" rx=".6"/><rect x="7.4" y="1.5" width="2.6" height="9" rx=".6"/></g><path class="play" d="M3 1.4v9.2L10.4 6z"/></svg>';
  var filled = (value) => String(value ?? "").trim().length > 0;
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var hasImg = (entry) => Boolean(entry && (filled(entry.src) || typeof Blob === "function" && entry.file instanceof Blob));
  var pad = (n) => String(n).padStart(2, "0");
  var TILTS = [-3, 2, -1, 3];
  function fillQuote(el, value) {
    const s = String(value ?? "");
    const re = /\*([^*\n]+?)\*/g;
    let at = 0, m;
    while (m = re.exec(s)) {
      if (m.index > at) el.append(document.createTextNode(s.slice(at, m.index)));
      const em = document.createElement("em");
      em.textContent = m[1];
      el.append(em);
      at = m.index + m[0].length;
    }
    if (at < s.length) el.append(document.createTextNode(s.slice(at)));
    return el;
  }
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const develop = motion.develop !== false;
    const simple = lite || !develop;
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const tiltRaw = Number(motion.tilt);
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const tilt = clamp(Number.isFinite(tiltRaw) ? tiltRaw : -1.5, -4, 4) * (narrow ? 0.5 : 1);
    const flip = motion.side === "right" && !narrow;
    const controlsOn = motion.controls !== false, thumbsOn = motion.thumbs !== false;
    const every = clamp(Number(motion.every) || 9, 6, 16);
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = { keys: /* @__PURE__ */ new Set(), armed: false, mode: null, lockY: 0, replay: false };
      if (holder) played.set(holder, memo);
    }
    const replaying = memo.replay === true;
    memo.replay = false;
    const id = `dp${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const pageLang = (() => {
      try {
        return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
      } catch {
        return "en";
      }
    })();
    const numFmt = new Intl.NumberFormat(pageLang);
    const T = (key) => String(config.a11y?.[key] ?? "").trim();
    const fillT = (key, vals = {}) => {
      let t = T(key);
      if (!t) return "";
      if ("name" in vals && !vals.name) t = t.replace(/[\s,:;，：、]*\{name\}/g, "");
      return t.replace(/{(n|total|name)}/g, (m, k) => k in vals ? typeof vals[k] === "number" ? numFmt.format(vals[k]) : String(vals[k]) : m).trim();
    };
    const setLabel = (el, attr, value) => {
      if (value) el.setAttribute(attr, value);
      else el.removeAttribute(attr);
    };
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    const hoverable = !narrow && !still && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["flip", flip]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const quotes = (Array.isArray(config.quotes) ? config.quotes : []).slice(0, GROUP[1]).filter((q) => q && typeof q === "object");
    const N = quotes.length;
    const switchable = !still && N > 1 && (controlsOn || thumbsOn);
    const autoOn = switchable && motion.autoplay === true;
    const headingText = String(config.heading ?? "").trim();
    const head = make("div", "head");
    head.dataset.actBlock = "head";
    if (filled(config.eyebrow)) head.append(ctx.text("p", "eb", "eyebrow"));
    if (headingText) {
      const hd = ctx.text("h2", "hd", "heading");
      hd.id = `${id}-h`;
      head.append(hd);
    }
    if (!head.childElementCount) head.classList.add("none");
    wrap.append(head);
    const qb = make("div", "qb");
    qb.dataset.actBlock = "quote";
    qb.setAttribute("role", "region");
    setLabel(qb, "aria-roledescription", T("carousel"));
    if (headingText) qb.setAttribute("aria-labelledby", `${id}-h`);
    else setLabel(qb, "aria-label", T("region"));
    qb.tabIndex = 0;
    const stage = make("div", "stage");
    qb.append(stage);
    let mark = null, mkw = null;
    if (!still) {
      mkw = hidden(make("span", "mkw"));
      mkw.innerHTML = MARK;
      mark = mkw.firstElementChild;
      stage.prepend(mkw);
    }
    const slides = [];
    quotes.forEach((q, k) => {
      const el = make("div", "slide");
      el.setAttribute("role", "group");
      setLabel(el, "aria-roledescription", T("slide"));
      setLabel(el, "aria-label", fillT("slideOf", { n: k + 1, total: N }));
      const pcol = make("div", "pcol");
      const slotbar = hidden(make("i", "slotbar"));
      const feed = make("div", "feed");
      const eject = make("div", "eject");
      const print = make("figure", "print");
      const pic = make("div", "pic");
      const film = make("div", "film");
      let photo = null, ph = null;
      const ring2 = filled(q.tag) ? String(q.tag).trim() : filled(q.role) ? String(q.role).trim() : "";
      const layers = () => {
        const L = artLayers(k, q.name, ring2, id);
        return ["l1", "l2", "l3"].map((c) => `<div class="lay ${c}" aria-hidden="true">${L[c]}</div>`).join("");
      };
      if (k < SLOTS) {
        ph = ctx.slot(`quotes.${k}.media`, { className: "ph" });
        const img = ph.querySelector("img");
        if (hasImg(q.media)) {
          photo = img;
          if (img && !filled(q.media?.alt)) img.alt = String(q.name ?? "").trim();
        } else {
          ph.insertAdjacentHTML("afterbegin", layers());
          if (img) img.alt = "";
        }
        film.append(ph);
      } else film.innerHTML = layers();
      pic.classList.add(photo ? "isphoto" : "isart");
      const lays = [...film.querySelectorAll(".lay>svg")];
      const tint = photo ? hidden(make("i", "tint")) : null, tint2 = photo ? hidden(make("i", "tint2")) : null;
      const fog = hidden(make("i", "fog")), fog2 = hidden(make("i", "fog2"));
      pic.append(film, ...[tint, tint2].filter(Boolean), fog, fog2);
      print.append(pic);
      const tagbox = make("div", "tagbox");
      if (filled(q.tag)) tagbox.append(ctx.text("p", "tag", `quotes.${k}.tag`));
      print.append(tagbox);
      eject.append(print);
      feed.append(eject);
      pcol.append(slotbar, feed);
      const tcol = make("div", "tcol");
      if (still) tcol.insertAdjacentHTML("afterbegin", MARK);
      const qwrap = make("blockquote", "qwrap");
      qwrap.style.margin = "0";
      const qt = fillQuote(ctx.mark(make("p", "qt"), `quotes.${k}.quote`), q.quote);
      qwrap.append(qt);
      tcol.append(qwrap);
      const sig = make("div", "sig");
      const rule = hidden(make("i", "rule"));
      const who = make("div", "who");
      const nmw = make("span", "nmw"), nm = ctx.text("span", "nm", `quotes.${k}.name`);
      nmw.append(nm);
      who.append(nmw);
      let rl = null;
      if (filled(q.role)) {
        const rlw = make("span", "rlw");
        rl = ctx.text("span", "rl", `quotes.${k}.role`);
        rlw.append(rl);
        who.append(rlw);
      }
      sig.append(rule, who);
      tcol.append(sig);
      el.append(pcol, tcol);
      stage.append(el);
      slides.push({ k, el, slotbar, feed, eject, print, film, ph, lays, fog2, tint2, tcol, qwrap, qt, nm, rl, rule, photo, name: String(q.name ?? "").trim() });
    });
    const thumbs = [], thumbW = [];
    let ctrl = null, prevBtn = null, nextBtn = null, cw = null, ppBtn = null, cntBar = null;
    if (switchable) {
      ctrl = make("div", "ctrl");
      if (controlsOn) {
        prevBtn = make("button", "nav prev");
        prevBtn.type = "button";
        setLabel(prevBtn, "aria-label", T("prev"));
        prevBtn.innerHTML = ARROW_L;
        nextBtn = make("button", "nav next");
        nextBtn.type = "button";
        setLabel(nextBtn, "aria-label", T("next"));
        nextBtn.innerHTML = ARROW_R;
        const cnt = hidden(make("span", "cnt"));
        cw = make("span", "cw");
        cw.append(make("span", "cd", "01"));
        cnt.append(cw, make("span", "ct", ` / ${pad(N)}`));
        if (autoOn && !thumbsOn) {
          cntBar = make("i", "bar");
          cnt.append(cntBar);
        }
        ctrl.append(prevBtn, nextBtn, cnt);
      }
      if (thumbsOn) {
        const row = make("div", "thumbs");
        row.setAttribute("role", "group");
        setLabel(row, "aria-label", T("choose"));
        slides.forEach((s, k) => {
          const btn = make("button", "th");
          btn.type = "button";
          btn.setAttribute("aria-pressed", "false");
          setLabel(btn, "aria-label", fillT("show", { n: k + 1, name: s.name }) || s.name || numFmt.format(k + 1));
          btn.style.setProperty("--t0", `${TILTS[k % 4]}deg`);
          const mini = hidden(make("span", "mini"));
          if (s.photo) {
            const img = make("img");
            img.alt = "";
            img.decoding = "async";
            img.draggable = false;
            img.src = s.photo.currentSrc || s.photo.src;
            img.style.objectPosition = s.photo.style.objectPosition;
            mini.append(img);
          } else mini.innerHTML = artMini(k, s.name);
          btn.append(mini);
          if (autoOn) btn.append(hidden(make("i", "bar")));
          const w = make("span", "thw");
          w.style.zIndex = String(slides.length - k);
          w.append(btn);
          row.append(w);
          thumbs.push(btn);
          thumbW.push(w);
        });
        ctrl.append(row);
      }
      if (autoOn) {
        ppBtn = make("button", "pp");
        ppBtn.type = "button";
        ppBtn.setAttribute("aria-pressed", "false");
        setLabel(ppBtn, "aria-label", T("pause"));
        ppBtn.innerHTML = PP;
        ctrl.append(ppBtn);
      }
      stage.append(ctrl);
    }
    const live = make("span", "sr");
    live.setAttribute("aria-live", "polite");
    qb.append(live);
    for (const key of A11Y_KEYS) if (T(key)) {
      const box = hidden(make("span", "stash"));
      box.append(ctx.text("span", "", `a11y.${key}`));
      chapter.append(box);
    }
    wrap.append(qb);
    const foot = make("div", "foot");
    foot.dataset.actBlock = "foot";
    const fl = hidden(make("i", "fl"));
    const frow = make("div", "frow");
    let fn = null, cta = null;
    if (filled(config.footnote)) {
      fn = ctx.text("p", "fn", "footnote");
      frow.append(fn);
    }
    if (filled(config.cta?.text)) {
      const href = ctx.href("cta.link");
      cta = make(href ? "a" : "span", "cta");
      if (href) cta.href = href;
      cta.append(ctx.text("span", "bt", "cta.text"));
      cta.insertAdjacentHTML("beforeend", ARROW_R);
      frow.append(cta);
    }
    foot.append(fl, frow);
    wrap.append(foot);
    const running = /* @__PURE__ */ new Map();
    let lastFrame = performance.now(), stopLoop = null, grace = false;
    const busy = () => running.size > 0;
    function startLoop() {
      lastFrame = performance.now();
      grace = true;
      if (stopLoop) return;
      stopLoop = scope.loop(() => {
        lastFrame = performance.now();
        if (!busy()) {
          stopLoop?.();
          stopLoop = null;
        }
      });
    }
    function animate(el, frames, duration, delay = 0, easing = EASE, done = null, fill = "backwards") {
      if (!el || typeof el.animate !== "function") {
        done?.();
        return null;
      }
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill });
      let over = false;
      const end = () => {
        if (over) return;
        over = true;
        running.delete(anim);
        done?.();
      };
      running.set(anim, end);
      scope.animation(anim);
      anim.addEventListener("finish", end);
      anim.addEventListener("cancel", end);
      startLoop();
      return anim;
    }
    function finishAll() {
      for (let pass = 0; pass < 4 && running.size; pass++) for (const [anim, end] of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
        end();
      }
      running.clear();
    }
    function group(done) {
      const g = { n: 1, anims: [], add(el, frames, dur, delay, easing, fill = "backwards", after = null) {
        g.n++;
        const anim = animate(el, frames, dur, delay, easing, () => {
          after?.();
          if (--g.n === 0) done();
        }, fill);
        if (anim) g.anims.push(anim);
        return anim;
      }, seal() {
        if (--g.n === 0) done();
      } };
      return g;
    }
    function lineCopy(s) {
      const copy2 = hidden(make("div", "qcopy"));
      const probe = make("p", "qt");
      probe.innerHTML = s.qt.innerHTML;
      copy2.append(probe);
      s.qwrap.append(copy2);
      const words = [];
      let spaced = false;
      const walk = (node, em) => {
        for (const child of [...node.childNodes]) {
          if (child.nodeType === 3) {
            const frag = document.createDocumentFragment();
            for (const part of child.nodeValue.split(/(\s+)/)) {
              if (!part) continue;
              if (/^\s+$/.test(part)) {
                frag.append(document.createTextNode(part));
                spaced = true;
                continue;
              }
              const w = make("span", "", part);
              words.push({ w, em, text: part, space: spaced });
              spaced = false;
              frag.append(w);
            }
            child.replaceWith(frag);
          } else if (child.nodeType === 1) walk(child, child.localName === "em" ? child : em);
        }
      };
      walk(probe, null);
      const lh = parseFloat(getComputedStyle(probe).lineHeight) || 40;
      const rows = [];
      let lastTop = -1e9;
      for (const item of words) {
        const top = item.w.offsetTop;
        if (top > lastTop + lh / 2) {
          rows.push([]);
          lastTop = top;
        }
        rows[rows.length - 1].push(item);
      }
      probe.remove();
      const inner = [];
      for (const row of rows) {
        const ln = make("span", "ln"), li = make("span", "li");
        let run = null, runEm = null;
        row.forEach((item, i) => {
          const gap = i > 0 && item.space ? " " : "";
          if (item.em) {
            if (runEm !== item.em) {
              if (gap) li.append(document.createTextNode(gap));
              run = make("em");
              li.append(run);
              runEm = item.em;
              run.append(document.createTextNode(item.text));
            } else run.append(document.createTextNode(gap + item.text));
          } else {
            runEm = null;
            run = null;
            li.append(document.createTextNode(gap + item.text));
          }
        });
        ln.append(li);
        copy2.append(ln);
        inner.push(li);
      }
      return { copy: copy2, lines: inner };
    }
    let cur = 0, sw = null;
    function markControls(k) {
      thumbs.forEach((b, i) => {
        const on = i === k;
        b.setAttribute("aria-pressed", String(on));
        b.classList.toggle("on", on);
      });
    }
    function setCount(k) {
      if (!cw) return;
      cw.replaceChildren(make("span", "cd", pad(k + 1)));
    }
    function setCurrent(k) {
      cur = k;
      if (still) {
        for (const s of slides) s.el.classList.add("cur");
        return;
      }
      slides.forEach((s, i) => {
        const on = i === k;
        s.el.classList.toggle("cur", on);
        s.el.classList.remove("live");
        s.el.inert = !on;
        if (on) s.el.removeAttribute("aria-hidden");
        else s.el.setAttribute("aria-hidden", "true");
      });
      markControls(k);
    }
    function rollCount(to, dir) {
      if (!cw) return;
      const old = cw.lastElementChild;
      const nu = make("span", "cd", pad(to + 1));
      cw.append(nu);
      for (const extra of [...cw.children]) if (extra !== old && extra !== nu) extra.remove();
      if (!old || lite) {
        old?.remove();
        return;
      }
      const up = dir > 0 ? "-100%" : "100%", down = dir > 0 ? "100%" : "-100%";
      animate(old, [{ transform: "none" }, { transform: `translateY(${up})` }], ROLL_MS, 0, "cubic-bezier(.4,0,.2,1)", () => old.remove(), "forwards");
      animate(nu, [{ transform: `translateY(${down})` }, { transform: "none" }], ROLL_MS, 0, "cubic-bezier(.4,0,.2,1)");
    }
    const announce = (k) => {
      live.textContent = fillT("status", { n: k + 1, total: N, name: slides[k]?.name || "" }) || slides[k]?.name || "";
    };
    const ejectFrames = () => {
      const over = tilt - (tilt < 0 ? 0.6 : tilt > 0 ? -0.6 : 0.6);
      return [
        { transform: "translateY(-101%) rotate(0deg)", easing: EJECT_EASE },
        { transform: `translateY(0.8%) rotate(${over}deg)`, offset: 0.86, easing: "ease-in-out" },
        { transform: `translateY(-0.35%) rotate(${tilt + (tilt - over) * 0.35}deg)`, offset: 0.94, easing: "ease-in-out" },
        { transform: `rotate(${tilt}deg)` }
      ];
    };
    function developIn(s, g, at) {
      if (s.photo) {
        g.add(s.fog2, [{ opacity: 0.95 }, { opacity: 0 }], DEV_MS * 0.75, at, "cubic-bezier(.33,1,.68,1)");
        if (s.tint2) g.add(s.tint2, [{ opacity: 0.45 }, { opacity: 0.45, offset: 0.2 }, { opacity: 0, offset: 0.8 }, { opacity: 0 }], DEV_MS, at, "linear");
        if (s.ph) g.add(s.ph, [{ transform: "scale(1.04)" }, { transform: "none" }], DEV_MS, at, "cubic-bezier(.3,0,.2,1)");
        return;
      }
      g.add(s.fog2, [{ opacity: 0.6 }, { opacity: 0 }], 600, at, "ease-out");
      s.lays.forEach((el, i) => g.add(el, [{ opacity: 0 }, { opacity: 1 }], [500, 550, 550][i], at + [0, 300, 650][i], "ease-in-out"));
    }
    const clickFrames = [{ transform: "none" }, { transform: "translateY(2px)", offset: 0.5 }, { transform: "none" }];
    function bringIn(s, g, t0, { print = true, lines = true, sigAt = t0 + 80, ruleAt = t0 } = {}) {
      if (print) {
        s.feed.classList.add("clip");
        g.add(s.slotbar, clickFrames, CLICK_MS, t0, "ease-in-out");
        g.add(s.print, ejectFrames(), EJECT_MS, t0 + 60, "linear", "backwards", () => s.feed.classList.remove("clip"));
        developIn(s, g, t0 + 60 + EJECT_MS / 2);
        if (mark) g.add(mark, [{ transform: "translate(-4px,4px) rotate(-8deg)" }, { transform: "none" }], MARK_MS, t0, SPRING, t0 > 0 ? "none" : "backwards");
      }
      if (lines) {
        const { copy: copy2, lines: rows } = lineCopy(s);
        s.qt.classList.add("ghost");
        const last = rows.length - 1;
        rows.forEach((li, i) => g.add(li, [{ transform: "translateY(105%)" }, { transform: "none" }], IN_MS, t0 + i * IN_STEP, IN_EASE, "backwards", i === last ? () => {
          copy2.remove();
          s.qt.classList.remove("ghost");
          if (!still && !lite) for (const em of s.qt.querySelectorAll("em")) {
            g.add(em, [
              { backgroundSize: "0% 1.5px", backgroundPosition: "0% 94%" },
              { backgroundSize: "100% 1.5px", backgroundPosition: "0% 94%", offset: ULINE_IN / (ULINE_IN + ULINE_OUT) },
              { backgroundSize: "100% 1.5px", backgroundPosition: "100% 94%", offset: ULINE_IN / (ULINE_IN + ULINE_OUT) + 1e-3 },
              { backgroundSize: "0% 1.5px", backgroundPosition: "100% 94%" }
            ], ULINE_IN + ULINE_OUT, 60, "ease-in-out");
          }
        } : null));
        if (!rows.length) {
          copy2.remove();
          s.qt.classList.remove("ghost");
        }
      }
      for (const el of [s.nm, s.rl]) if (el) g.add(el, [{ transform: "translateY(-100%)" }, { transform: "none" }], SIG_IN, sigAt, IN_EASE);
      g.add(s.rule, [{ transform: "scaleX(0)" }, { transform: "none" }], RULE_MS, ruleAt, "ease-out");
    }
    function go(to, dir) {
      if (!switchable) return;
      to = (to % N + N) % N;
      if (sw) finishSwitch();
      unfreeze();
      if (to === cur) return;
      const from = cur, A = slides[from], B = slides[to];
      rollCount(to, dir);
      setCurrent(to);
      A.el.classList.add("live");
      announce(to);
      resetSway(A);
      const state = { a: true, b: true, groups: [] };
      const finish = () => {
        if (!state.a && !state.b && sw === state) sw = null;
      };
      const ga = group(() => {
        state.a = false;
        for (const anim of ga.anims) {
          try {
            anim.cancel();
          } catch {
          }
        }
        A.el.classList.remove("live");
        A.qwrap.querySelector(".qcopy")?.remove();
        A.qt.classList.remove("ghost");
        A.feed.classList.remove("clip");
        finish();
      });
      const gb = group(() => {
        state.b = false;
        finish();
      });
      state.groups = [ga, gb];
      sw = state;
      if (simple) {
        ga.add(A.el, [{ opacity: 1 }, { opacity: 0 }], FADE_MS, 0, "ease-in", "forwards");
        gb.add(B.el, [{ opacity: 0 }, { opacity: 1 }], FADE_MS, FADE_MS * 0.6, "ease-out");
        if (lite) gb.add(B.qwrap, [{ transform: "translateY(10px)" }, { transform: "none" }], FADE_MS + 120, FADE_MS * 0.6, EASE);
        ga.seal();
        gb.seal();
        return;
      }
      const { lines: outRows } = lineCopy(A);
      A.qt.classList.add("ghost");
      outRows.forEach((li, i) => ga.add(li, [{ transform: "none" }, { transform: "translateY(-105%)" }], OUT_MS, i * OUT_STEP, OUT_EASE, "forwards"));
      A.feed.classList.add("clip");
      ga.add(A.print, [{ transform: `rotate(${tilt}deg)` }, { transform: "translateY(-101%) rotate(0deg)" }], RETRACT_MS, 0, "ease-in", "forwards");
      for (const el of [A.nm, A.rl]) if (el) ga.add(el, [{ transform: "none" }, { transform: "translateY(100%)" }], SIG_OUT, 0, OUT_EASE, "forwards");
      ga.add(A.rule, [{ transform: "none" }, { transform: "scaleX(0)" }], RULE_MS, 0, "ease-in", "forwards");
      const oldEnd = OUT_MS + Math.max(0, outRows.length - 1) * OUT_STEP;
      const t0 = Math.max(RETRACT_MS, oldEnd - OVERLAP);
      if (mark) ga.add(mark, [{ transform: "none" }, { transform: "translate(-4px,4px) rotate(-8deg)" }], t0, 0, "ease-out", "forwards");
      bringIn(B, gb, t0, { sigAt: SIG_OUT + 80, ruleAt: RULE_MS });
      ga.seal();
      gb.seal();
    }
    function finishSwitch() {
      if (!sw) return;
      const state = sw;
      for (const g of state.groups) for (const anim of [...g.anims]) {
        if (running.has(anim)) {
          try {
            anim.finish();
          } catch {
            anim.cancel();
          }
          running.get(anim)?.();
        }
      }
      if (sw === state) sw = null;
    }
    function jumpTo(k) {
      if (sw) finishSwitch();
      unfreeze();
      k = clamp(k, 0, Math.max(0, N - 1));
      if (k !== cur && slides[cur]) resetSway(slides[cur]);
      setCurrent(k);
      setCount(k);
    }
    function unfreeze() {
      if (nextBtn) nextBtn.classList.remove("ring");
    }
    let sway = null;
    function resetSway(s) {
      if (!s) return;
      s.print.style.removeProperty("--sx");
      s.print.style.setProperty("--rot", `${tilt}deg`);
      if (sway && sway.s === s) {
        sway.stop?.();
        sway = null;
      }
    }
    function swayTo(s, target) {
      if (!sway || sway.s !== s) {
        if (sway) resetSway(sway.s);
        sway = { s, val: tilt, target, last: performance.now(), stop: null };
      }
      sway.target = target;
      if (sway.stop) return;
      sway.last = performance.now();
      sway.stop = scope.loop(() => {
        const now = performance.now(), dt = Math.min(64, now - sway.last);
        sway.last = now;
        sway.val += (sway.target - sway.val) * (1 - Math.pow(0.88, dt / 16.67));
        const settled = Math.abs(sway.target - sway.val) < 0.01;
        if (settled) sway.val = sway.target;
        s.print.style.setProperty("--rot", `${sway.val.toFixed(3)}deg`);
        s.print.style.setProperty("--sx", `${(-(sway.val - tilt) / 1.5 * 4).toFixed(2)}px`);
        if (settled) {
          sway.stop?.();
          sway.stop = null;
        }
      });
    }
    slides.forEach((s) => s.print.style.setProperty("--rot", `${tilt}deg`));
    if (hoverable && !lite) {
      slides.forEach((s) => {
        scope.listen(s.print, "pointermove", (event) => {
          if (event.pointerType !== "mouse" || sw || slides[cur] !== s) return;
          const r = s.print.getBoundingClientRect();
          const x = clamp((event.clientX - r.left) / (r.width || 1), 0, 1);
          swayTo(s, tilt + (x - 0.5) * 2 * 1.5);
        }, { passive: true });
        scope.listen(s.print, "pointerleave", () => {
          if (sway && sway.s === s) swayTo(s, tilt);
        }, { passive: true });
      });
    }
    let autoStopped = false, paused = false, hovering = false, focusIn = false, autoAnim = null;
    const barOf = (k) => thumbs[k] ? thumbs[k].querySelector(".bar") : cntBar;
    const inView = () => {
      const r = qb.getBoundingClientRect();
      return r.bottom > 0 && r.top < window.innerHeight;
    };
    function armAuto() {
      if (!autoOn) return;
      if (autoAnim) {
        autoAnim.cancel();
        autoAnim = null;
      }
      if (autoStopped || paused) return;
      const bar = barOf(cur);
      if (!bar) return;
      autoAnim = bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: every * 1e3, easing: "linear" });
      scope.animation(autoAnim);
      autoAnim.addEventListener("finish", () => {
        autoAnim = null;
        if (!autoStopped && !paused && scope.alive) {
          go(cur + 1, 1);
          armAuto();
        }
      });
      syncAuto();
    }
    function syncAuto() {
      if (!autoAnim) return;
      const hold = hovering || focusIn || document.hidden || !inView();
      if (hold && autoAnim.playState === "running") autoAnim.pause();
      else if (!hold && autoAnim.playState === "paused") autoAnim.play();
    }
    function stopAuto() {
      if (!autoOn) return;
      autoStopped = true;
      if (autoAnim) {
        autoAnim.cancel();
        autoAnim = null;
      }
      if (ppBtn) {
        ppBtn.setAttribute("aria-pressed", "true");
        setLabel(ppBtn, "aria-label", T("play"));
      }
    }
    if (autoOn) {
      scope.listen(qb, "pointerenter", () => {
        hovering = true;
        syncAuto();
      });
      scope.listen(qb, "pointerleave", () => {
        hovering = false;
        syncAuto();
      });
      scope.listen(qb, "focusin", () => {
        focusIn = true;
        syncAuto();
      });
      scope.listen(qb, "focusout", (event) => {
        if (!qb.contains(event.relatedTarget)) {
          focusIn = false;
          syncAuto();
        }
      });
      scope.listen(document, "visibilitychange", () => syncAuto());
      scope.listen(ppBtn, "click", () => {
        const nowPaused = !(autoStopped || paused);
        paused = nowPaused;
        if (!nowPaused) autoStopped = false;
        ppBtn.setAttribute("aria-pressed", String(nowPaused));
        setLabel(ppBtn, "aria-label", T(nowPaused ? "play" : "pause"));
        if (nowPaused) {
          if (autoAnim) {
            autoAnim.cancel();
            autoAnim = null;
          }
        } else armAuto();
      });
    }
    const user = (to, dir) => {
      stopAuto();
      go(to, dir);
    };
    if (prevBtn) scope.listen(prevBtn, "click", () => user(cur - 1, -1));
    if (nextBtn) scope.listen(nextBtn, "click", () => user(cur + 1, 1));
    thumbs.forEach((btn, k) => scope.listen(btn, "click", () => {
      if (k !== cur) user(k, k > cur ? 1 : -1);
    }));
    if (switchable) {
      scope.listen(qb, "keydown", (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const map = { ArrowRight: [cur + 1, 1], ArrowLeft: [cur - 1, -1], Home: [0, -1], End: [N - 1, 1] };
        const hit = map[event.key];
        if (!hit) return;
        event.preventDefault();
        if (hit[0] !== cur || event.key === "ArrowRight" || event.key === "ArrowLeft") user(hit[0], hit[1]);
      });
    }
    function playHead(instant) {
      if (instant || still) return;
      [...head.children].forEach((el, i) => animate(el, [
        { transform: "translateY(14px)", clipPath: "inset(0 0 100% 0)" },
        { transform: "none", clipPath: "inset(0 0 -20% 0)" }
      ], RISE_MS, i * RISE_STEP, EASE));
    }
    function playQuote(instant) {
      if (instant || still || !slides[cur]) return;
      const s = slides[cur];
      const g = group(() => {
      });
      if (simple) {
        g.add(s.tcol, [{ opacity: 0 }, { opacity: 1 }], FADE_MS * 2, 0, "ease-out");
        if (lite) g.add(s.qwrap, [{ transform: "translateY(10px)" }, { transform: "none" }], FADE_MS * 2, 0, EASE);
      } else bringIn(s, g, 0, { print: false, sigAt: 260, ruleAt: 200 });
      g.seal();
    }
    function playFoot(instant) {
      if (instant || still) return;
      animate(fl, [{ transform: "scaleX(0)" }, { transform: "none" }], LINE_MS, 0, "cubic-bezier(.45,0,.2,1)");
      [fn, cta].filter(Boolean).forEach((el, i) => animate(el, [
        { transform: "translateY(14px)", clipPath: "inset(0 0 100% 0)" },
        { transform: "none", clipPath: "inset(0 0 -20% 0)" }
      ], RISE_MS, 200 + i * 100, EASE));
    }
    if (simple) qb.classList.add("soft");
    const blocks = [{ key: "head", el: head, play: playHead }, { key: "quote", el: qb, play: playQuote }, { key: "foot", el: foot, play: playFoot }];
    for (const b of blocks) b.state = memo.keys.has(b.key) ? "done" : "idle";
    function begin(b, instant) {
      b.state = "done";
      memo.keys.add(b.key);
      if (!instant && b.key === "quote" && !simple && slides[cur]) slides[cur].qt.classList.add("ghost");
      b.el.classList.remove("pend");
      b.play(instant);
    }
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const SPAN = narrow ? 0.6 : 0.7;
    const ejectOn = !still && !lite && develop;
    const fogOnly = !still && lite && develop;
    const fanOn = !still && !lite && thumbW.length > 1;
    const markOn = !still && !lite && Boolean(mkw);
    const anyFollow = ejectOn || fogOnly || fanOn || markOn;
    let geo = null;
    function measure() {
      const y = window.scrollY, vh = window.innerHeight || 1;
      const top = (el) => el.getBoundingClientRect().top + y;
      const g = { vh, maxY: maxScroll(), qbTop: top(qb), qbH: qb.offsetHeight, ph: (slides[cur] || slides[0])?.print.offsetHeight || 0, th: [] };
      g.blocks = blocks.map((b) => ({ top: top(b.el), h: b.el.offsetHeight }));
      if (thumbW.length) {
        const x0 = thumbW[0].offsetLeft, y0 = thumbW[0].offsetTop;
        g.th = thumbW.map((w, i) => ({ dx: x0 - w.offsetLeft + 2 * i, dy: y0 - w.offsetTop - i }));
      }
      g.s0 = g.qbTop - vh;
      g.len = Math.min(g.s0 + SPAN * vh, g.maxY) - g.s0;
      const row = thumbW.length ? thumbW[0].parentNode : null;
      if (row) {
        const f0 = top(row) - vh, s1 = g.s0 + g.len;
        g.f0 = f0;
        g.flen = Math.min(Math.max(f0 + 0.12 * vh, Math.min(s1, f0 + 0.3 * vh)), g.maxY) - f0;
      } else {
        g.f0 = 0;
        g.flen = 0;
      }
      geo = g;
    }
    const qAt = (y) => !geo || geo.len <= 0.5 ? 1 : clamp((y - geo.s0) / geo.len, 0, 1);
    const fAt = (y) => !geo || geo.flen <= 0.5 ? 1 : clamp((y - geo.f0) / geo.flen, 0, 1);
    const inViewAt = (y) => Boolean(geo) && geo.qbTop < y + geo.vh && geo.qbTop + geo.qbH > y;
    const QB_VARS = ["--ej-y", "--ej-r", "--a1", "--a2", "--a3", "--fga", "--fgp", "--tn", "--fsc", "--mk-y", "--mk-r"];
    const f4 = (v) => String(Math.round(v * 1e4) / 1e4);
    let appliedQ = -1, appliedF = -1;
    function clearVars() {
      for (const name of QB_VARS) qb.style.removeProperty(name);
      qb.classList.remove("ej", "dev");
      for (const w of thumbW) for (const name of ["--sx", "--sy", "--sr"]) w.style.removeProperty(name);
    }
    function clickSlot() {
      const s = slides[cur];
      if (s && !sw) animate(s.slotbar, clickFrames, CLICK_MS, 0, "ease-in-out");
    }
    const near = (a, b) => a === b || b >= 0 && a > 0 && a < 1 && Math.abs(a - b) < 1e-3;
    function apply(q, F = 1, live2 = true) {
      if (!fanOn) F = 1;
      if (near(q, appliedQ) && near(F, appliedF)) return;
      const before = appliedQ;
      appliedQ = q;
      appliedF = F;
      if (q >= 1 && F >= 1 || !geo) {
        clearVars();
        return;
      }
      const st = qb.style;
      if (ejectOn) {
        const E = easeInOut(u(q, 0.05, 0.6));
        const swing = 0.8 * Math.sin(Math.PI * E) * (tilt <= 0 ? -1 : 1);
        st.setProperty("--ej-y", `${(-(1 - E) * (geo.ph + 8)).toFixed(2)}px`);
        st.setProperty("--ej-r", `${((E - 1) * tilt + swing).toFixed(3)}deg`);
        qb.classList.toggle("ej", E < 1);
        const D = u(q, 0.3, 0.95);
        st.setProperty("--a1", f4(u(D, 0, 0.4)));
        st.setProperty("--a2", f4(u(D, 0.25, 0.7)));
        st.setProperty("--a3", f4(u(D, 0.55, 1)));
        st.setProperty("--fga", f4(0.6 * (1 - u(D, 0, 0.5))));
        st.setProperty("--fgp", f4(0.95 * (1 - easeOut(Math.min(1, D / 0.75)))));
        st.setProperty("--tn", f4(0.45 * (1 - u(D, 0.2, 0.8))));
        st.setProperty("--fsc", f4(1.04 - 0.04 * easeOut(D)));
        qb.classList.toggle("dev", D > 0 && D < 1);
        if (live2 && before >= 0 && before < 0.05 && q >= 0.05) clickSlot();
      } else if (fogOnly) {
        const f = f4(0.9 * (1 - u(q, 0.3, 0.95)));
        st.setProperty("--fga", f);
        st.setProperty("--fgp", f);
      }
      if (markOn) {
        const M = 1 - easeOut(u(q, 0, 0.8));
        st.setProperty("--mk-y", `${((narrow ? 24 : 36) * M).toFixed(2)}px`);
        st.setProperty("--mk-r", `${(-6 * M).toFixed(3)}deg`);
      }
      if (fanOn) {
        const n = thumbW.length, den = Math.max(0.35, 1 - 0.07 * (n - 1));
        thumbW.forEach((w, i) => {
          const r = 1 - easeOut(clamp((F - 0.07 * i) / den, 0, 1));
          if (narrow) {
            w.style.setProperty("--sy", `${(14 * r).toFixed(2)}px`);
            return;
          }
          const t = geo.th[i] || { dx: 0, dy: 0 };
          w.style.setProperty("--sx", `${(r * t.dx).toFixed(2)}px`);
          w.style.setProperty("--sy", `${(r * t.dy).toFixed(2)}px`);
          w.style.setProperty("--sr", `${(r * (STACK[i % STACK.length] - TILTS[i % 4])).toFixed(3)}deg`);
        });
      }
    }
    let mode = still ? "still" : memo.mode || null, lockY = memo.lockY || 0, intro = null, framePending = false, loopOff = null;
    let lastPaintY = window.scrollY, lastPaintAt = performance.now(), fShown = -1, smoothing = false;
    function setMode(next, y = window.scrollY) {
      if (still) return;
      mode = next;
      memo.mode = next === "idle" ? null : next;
      if (next === "locked") {
        lockY = y;
        memo.lockY = y;
        intro = null;
        for (const b of blocks) if (b.state === "pending") begin(b, true);
      }
    }
    function paint(now = performance.now(), snap = false) {
      framePending = false;
      if (!anyFollow || !geo) return;
      const y = window.scrollY, dt = Math.min(64, Math.max(0, now - lastPaintAt));
      lastPaintY = y;
      lastPaintAt = now;
      if (mode === "locked" && !inViewAt(y) && Math.abs(y - lockY) > 0.25 * geo.vh) {
        setMode("follow", y);
        snap = true;
      }
      if (mode !== "follow") {
        intro = null;
        smoothing = false;
        fShown = 1;
        apply(1, 1, false);
        return;
      }
      let q = qAt(y), F = fAt(y);
      if (intro) {
        const t = (now - intro.t0) / INTRO_MS;
        if (t >= 1) intro = null;
        else {
          const k = easeInOut(clamp(t, 0, 1));
          q *= k;
          F *= k;
        }
        fShown = F;
        smoothing = false;
      } else if (snap || fShown < 0) {
        fShown = F;
        smoothing = false;
      } else {
        fShown += (F - fShown) * (1 - 0.5 ** (dt / 70));
        smoothing = Math.abs(F - fShown) >= 4e-3;
        if (!smoothing) fShown = F;
      }
      apply(q, fShown, !intro);
      if (smoothing) ensureLoop();
    }
    function ensureLoop() {
      if (loopOff || !anyFollow) return;
      loopOff = scope.loop(() => {
        paint();
        if (!intro && !smoothing) {
          loopOff?.();
          loopOff = null;
        }
      });
    }
    function request() {
      if (!anyFollow || framePending || loopOff) return;
      framePending = true;
      scope.frame(() => paint());
    }
    function arm(y) {
      memo.armed = true;
      blocks.forEach((b, i) => {
        if (b.state !== "idle") return;
        const g = geo.blocks[i];
        if (g.top >= y + geo.vh) {
          b.state = "pending";
          b.el.classList.add("pend");
        } else {
          b.state = "done";
          memo.keys.add(b.key);
        }
      });
    }
    function triggers(y, instant) {
      blocks.forEach((b, i) => {
        if (b.state !== "pending") return;
        const g = geo.blocks[i], top = g.top - y;
        if (top + g.h <= 0) begin(b, true);
        else if (geo.vh - top >= (b.key === "quote" ? SHOW_AT : 0.2) * Math.min(g.h || 1, geo.vh)) begin(b, instant);
      });
    }
    function onMove(y, jump) {
      if (still || !geo) return;
      if (intro) intro = null;
      if (!memo.armed) arm(y);
      const inV = inViewAt(y);
      if (mode === "idle") setMode(inV ? "locked" : "follow", y);
      else if (jump && inV) setMode("locked", y);
      triggers(y, jump);
    }
    function settleAll() {
      for (const b of blocks) if (b.state === "pending") begin(b, true);
      finishAll();
    }
    setCurrent(0);
    setCount(0);
    measure();
    if (!still) {
      const y0 = window.scrollY;
      if (!mode) mode = geo.qbTop >= y0 + geo.vh ? "idle" : "follow";
      if (memo.armed) arm(y0);
      if (replaying) {
        blocks.forEach((b, i) => {
          const g = geo.blocks[i];
          if (b.state === "idle" && g.top < y0 + geo.vh && g.top + g.h > y0) begin(b, false);
        });
        if (mode === "follow" && inViewAt(y0) && anyFollow) {
          intro = { t0: performance.now() };
          ensureLoop();
        }
      }
    } else for (const b of blocks) {
      b.state = "done";
      memo.keys.add(b.key);
    }
    paint(performance.now(), true);
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now();
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, vh = geo ? geo.vh : window.innerHeight || 1;
      const moved = Math.abs(y - prevY), jump = moved > JUMP * vh;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (still) return;
      if (moved > 0.5) {
        onMove(y, jump);
        if (jump) finishAll();
      }
      request();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      if (!still && Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
        const jump = Math.abs(y - eventY) > JUMP * (geo ? geo.vh : window.innerHeight || 1);
        prevY = eventY = y;
        lastEventAt = now;
        onMove(y, jump);
        if (jump) finishAll();
        request();
      } else if (anyFollow && Math.abs(y - lastPaintY) > 0.5 && now - lastPaintAt > POLL) request();
      if (busy() && now - lastFrame > STALL) {
        if (grace) {
          grace = false;
          lastFrame = now;
        } else finishAll();
      }
      if ((intro || smoothing) && now - lastPaintAt > STALL * 2) {
        intro = null;
        paint(now, true);
      }
      syncAuto();
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const relayout = () => {
      if (still) return;
      measure();
      appliedQ = appliedF = -1;
      triggers(window.scrollY, false);
      paint(performance.now(), true);
    };
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
    let lastW = -1, lastH = -1, lastDoc = -1;
    scope.listen(window, "resize", () => {
      if (narrowNow() !== narrow) {
        scope.later(() => host.restart?.(), 0);
        return;
      }
      relayout();
    });
    if (typeof ResizeObserver === "function") {
      const watch = new ResizeObserver(() => {
        const w = chapter.clientWidth, h = chapter.offsetHeight, d = document.documentElement.scrollHeight;
        if (w === lastW && h === lastH && d === lastDoc) return;
        const widthChanged = w !== lastW;
        lastW = w;
        lastH = h;
        lastDoc = d;
        if (widthChanged && narrowNow() !== narrow) {
          scope.later(() => host.restart?.(), 0);
          return;
        }
        relayout();
      });
      watch.observe(chapter);
      if (document.body) watch.observe(document.body);
      scope.observe(watch);
    }
    lastW = chapter.clientWidth;
    lastH = chapter.offsetHeight;
    lastDoc = document.documentElement.scrollHeight;
    if (document.fonts) {
      scope.listen(document.fonts, "loadingdone", () => relayout());
      document.fonts.ready?.then(() => {
        if (scope.alive) relayout();
      });
    }
    for (const s of slides) if (s.photo && !s.photo.complete) scope.listen(s.photo, "load", () => relayout(), { once: true });
    scope.listen(window, "beforeprint", () => {
      settleAll();
      apply(1, 1, false);
    });
    scope.listen(window, "afterprint", () => {
      appliedQ = appliedF = -1;
      paint(performance.now(), true);
    });
    scope.listen(window, "dragenter", () => {
      if (!still && geo && inViewAt(window.scrollY) && mode !== "locked") {
        setMode("locked");
        paint();
      }
    }, { capture: true, passive: true });
    if (nextBtn) for (const type of ["pointerdown", "keydown"]) scope.listen(qb, type, () => unfreeze(), { passive: true });
    if (autoOn) armAuto();
    const chapterEnd = () => Math.max(0, docTop(chapter) + chapter.offsetHeight - window.innerHeight);
    const centre = (el) => docTop(el) + Math.min(el.offsetHeight, window.innerHeight * 0.9) / 2 - window.innerHeight / 2;
    function resetState() {
      settleAll();
      unfreeze();
      chapter.classList.add("now");
      jumpTo(0);
      void chapter.offsetWidth;
      scope.later(() => chapter.classList.remove("now"), 60);
    }
    function posFor(act) {
      const vh = window.innerHeight;
      let y;
      if (act === "head") y = docTop(head) - 0.25 * vh;
      else if (act === "foot") y = docTop(foot) - 0.5 * vh;
      else y = docTop(qb) - 0.08 * vh;
      y = Math.min(Math.max(0, y), chapterEnd());
      return Math.min(maxScroll(), y);
    }
    function printPos() {
      const s = slides[cur] || slides[0];
      if (!s) return posFor("quote");
      const y = docTop(s.print) + s.print.offsetHeight / 2 - window.innerHeight / 2;
      return Math.min(maxScroll(), Math.min(Math.max(0, y), chapterEnd()));
    }
    function lockAt(y) {
      if (still) return;
      measure();
      setMode("locked", y);
      appliedQ = appliedF = -1;
      fShown = 1;
      smoothing = false;
      apply(1, 1, false);
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      resetState();
      if ((key === "switching" || key === "second") && switchable) {
        jumpTo(1);
        if (key === "switching") nextBtn?.classList.add("ring");
      }
      const y = key === "ejecting" ? printPos() : posFor(act);
      lockAt(y);
      prevY = eventY = y;
      lastEventAt = performance.now();
      return y;
    }
    const scrollToY = (y) => {
      if (y === null) return;
      window.scrollTo({ top: y, behavior: "instant" });
      prevY = eventY = window.scrollY;
      lastEventAt = performance.now();
      lockAt(window.scrollY);
    };
    const into = (el) => scrollToY(Math.min(maxScroll(), Math.max(0, centre(el))));
    const reveal = (path) => {
      const key = String(path || "");
      settleAll();
      unfreeze();
      let m;
      if ((m = /^quotes\.(\d+)(?:\.(.+))?$/.exec(key)) && slides[Number(m[1])]) {
        const k = Number(m[1]), s = slides[k];
        if (!still) jumpTo(k);
        into(still ? s.el : qb);
      } else if (/^(eyebrow|heading)$/.test(key)) into(head);
      else if (/^(footnote|cta\.)/.test(key)) into(foot);
      else scrollToY(locate("quote"));
      return true;
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/developing-print-client-quote/src/index.js
  var defaults = {
    "eyebrow": "Kind words",
    "heading": "Families we've sat across the table from",
    "quotes": [
      {
        "quote": "We came in expecting forms and left with a plan we actually understood. *Ruth explained every option twice*, and never once made us feel slow for asking.",
        "name": "Anna & David Okafor",
        "role": "Clients",
        "tag": "Wills & estate plan · 2025",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "quote": "Separating could have been the worst year of my life. Instead it was a hard few months, handled *with more kindness than I knew a law office had*.",
        "name": "Sam Ridley",
        "role": "Client",
        "tag": "Separation & mediation · 2024",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "quote": "When a family needs someone steady, I send them here. *They return calls the same day*, they explain the cost up front, and they never oversell.",
        "name": "Dr. Leah Brandt",
        "role": "Family therapist, referring partner",
        "tag": "Referral partner since 2019",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      },
      {
        "quote": "My father's estate had three countries and one very old house in it. Jonah untangled it in eight months and *kept the four of us talking to each other*.",
        "name": "Marguerite Lowe",
        "role": "Client",
        "tag": "Probate · 2023",
        "media": {
          "type": "image",
          "src": "",
          "alt": ""
        }
      }
    ],
    "footnote": "Every family's situation is different. The first conversation is free and stays between us.",
    "cta": {
      "text": "Book a first conversation",
      "link": "#"
    },
    "a11y": {
      "carousel": "carousel",
      "region": "Client quotes",
      "slide": "slide",
      "slideOf": "{n} of {total}",
      "prev": "Previous quote",
      "next": "Next quote",
      "choose": "Choose a quote",
      "show": "Show quote {n}: {name}",
      "pause": "Pause automatic rotation",
      "play": "Start automatic rotation",
      "status": "Quote {n} of {total}, {name}"
    },
    "style": {
      "paper": "#f3eee5",
      "ink": "#24211d",
      "muted": "#625b52",
      "line": "#d6cdbf",
      "accent": "#8c3f2a",
      "onAccent": "#fbf7f0",
      "print": "#fdfbf6",
      "slot": "#2f2c29",
      "draw1": "#b9c6cf",
      "draw2": "#e2cfae",
      "draw3": "#c98a6a",
      "draw4": "#5d7a64",
      "figure": "#3b3631",
      "base": "#f6f3ee",
      "text": "#1f1d1a",
      "subtle": "#5f5a53",
      "rule": "#d9d3c9",
      "highlight": "#8c3f2a",
      "surface": "#fffdf9"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "side": "left",
      "tilt": -1.5,
      "controls": true,
      "thumbs": true,
      "autoplay": false,
      "every": 9,
      "develop": true
    },
    "font": {
      "display": "",
      "body": "",
      "mono": ""
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-developing-print-client-quote",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 32 }, { "path": "heading", "maxLength": 72 }, { "path": "quotes.0.quote", "maxLength": 320, "required": true }, { "path": "quotes.0.name", "maxLength": 40, "required": true }, { "path": "quotes.0.role", "maxLength": 60 }, { "path": "quotes.0.tag", "maxLength": 40 }, { "path": "quotes.1.quote", "maxLength": 320, "required": true }, { "path": "quotes.1.name", "maxLength": 40, "required": true }, { "path": "quotes.1.role", "maxLength": 60 }, { "path": "quotes.1.tag", "maxLength": 40 }, { "path": "quotes.2.quote", "maxLength": 320, "required": true }, { "path": "quotes.2.name", "maxLength": 40, "required": true }, { "path": "quotes.2.role", "maxLength": 60 }, { "path": "quotes.2.tag", "maxLength": 40 }, { "path": "quotes.3.quote", "maxLength": 320, "required": true }, { "path": "quotes.3.name", "maxLength": 40, "required": true }, { "path": "quotes.3.role", "maxLength": 60 }, { "path": "quotes.3.tag", "maxLength": 40 }, { "path": "footnote", "maxLength": 120 }, { "path": "cta.text", "maxLength": 26 }, { "path": "a11y.carousel", "maxLength": 24 }, { "path": "a11y.region", "maxLength": 40 }, { "path": "a11y.slide", "maxLength": 24 }, { "path": "a11y.slideOf", "maxLength": 32 }, { "path": "a11y.prev", "maxLength": 32 }, { "path": "a11y.next", "maxLength": 32 }, { "path": "a11y.choose", "maxLength": 32 }, { "path": "a11y.show", "maxLength": 40 }, { "path": "a11y.pause", "maxLength": 40 }, { "path": "a11y.play", "maxLength": 40 }, { "path": "a11y.status", "maxLength": 48 }],
    links: [{ "path": "cta.link", "maxLength": 300 }],
    slots: [{ "path": "quotes.0.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "quotes.1.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "quotes.2.media", "width": 800, "height": 1e3, "fit": "cover" }, { "path": "quotes.3.media", "width": 800, "height": 1e3, "fit": "cover" }],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.tilt", "type": "range", "min": -4, "max": 4 }, { "path": "motion.every", "type": "range", "min": 6, "max": 16 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
