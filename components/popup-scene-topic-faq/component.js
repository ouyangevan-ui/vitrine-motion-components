/*! popup-scene-topic-faq · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var PopupSceneTopicFaq = (() => {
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

  // components/popup-scene-topic-faq/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/popup-scene-topic-faq/src/runtime/scope.js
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

  // components/popup-scene-topic-faq/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/popup-scene-topic-faq/src/runtime/media.js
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

  // components/popup-scene-topic-faq/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/popup-scene-topic-faq/src/runtime/form.js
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

  // components/popup-scene-topic-faq/src/runtime/element.js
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

  // components/popup-scene-topic-faq/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

  // components/popup-scene-topic-faq/src/art.js
  var cell = (x, y) => `<rect class="f6" opacity=".22" x="${x}" y="${y}" width="24" height="22" rx="3"/>`;
  var cells = () => {
    let out = "";
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) if (!(r === 1 && c === 2)) out += cell(136 + c * 34, 92 + r * 34);
    return out;
  };
  var PICTURES = {
    plant: [
      '<path class="f3" d="M128 210V96a72 72 0 0 1 144 0v114z"/><rect class="fp" x="197" y="24" width="6" height="186"/><rect class="fp" x="128" y="118" width="144" height="6"/>',
      '<path class="f2" d="M196 152C150 152 100 122 90 70c52 0 94 30 106 82z"/><path class="f2" d="M204 152c46 0 96-30 106-82-52 0-94 30-106 82z"/><path class="f2" d="M200 150C148 118 140 58 200 24c60 34 52 94 0 126z"/><path class="fb" d="M200 70l-30-10 0 8zM200 104l34-12-1 9zM132 92l26 6-3 7zM268 92l-26 6 3 7z"/><path class="f4" d="M154 160h92l-10 50h-72z"/><rect class="f4" x="144" y="148" width="112" height="18" rx="4"/>',
      '<rect class="f5" x="276" y="166" width="54" height="44" rx="8"/><path class="f5" d="M328 182l34-24 6 8-36 28z"/><path class="f5" d="M286 166a17 17 0 0 1 34 0h-8a9 9 0 0 0-18 0z"/>',
      '<circle class="f1" cx="200" cy="20" r="9"/>'
    ],
    parcel: [
      '<ellipse class="f3" cx="150" cy="96" rx="60" ry="40"/><ellipse class="f3" cx="225" cy="80" rx="62" ry="50"/><ellipse class="f3" cx="290" cy="104" rx="46" ry="32"/><rect class="f3" x="100" y="100" width="220" height="36" rx="18"/>',
      '<path class="f4" opacity=".8" d="M112 84l-16-24h74l16 24zM288 84l16-24h-74l-16 24z"/><path class="f4" d="M112 84h176v126H112z"/><rect class="f6" x="190" y="84" width="20" height="126"/><rect class="f3" x="130" y="118" width="48" height="32" rx="3"/>',
      '<rect class="f1" x="300" y="170" width="6" height="40"/><rect class="f1" x="276" y="126" width="54" height="52" rx="6"/><path class="f3" d="M303 134l17 19h-10v16h-14v-16h-10z"/>',
      '<rect class="f6" x="40" y="120" width="52" height="7" rx="3.5"/><rect class="f6" x="56" y="142" width="40" height="7" rx="3.5"/><rect class="f6" x="34" y="164" width="58" height="7" rx="3.5"/>'
    ],
    calendar: [
      '<rect class="f6" x="66" y="26" width="268" height="168" rx="16"/>',
      '<rect class="f3" x="118" y="56" width="164" height="154" rx="8"/>' + cells() + '<path class="f1" fill-rule="evenodd" d="M196 137a20 20 0 1 0 40 0a20 20 0 1 0-40 0zM201 137a15 15 0 1 0 30 0a15 15 0 1 0-30 0z"/><circle class="f1" cx="150" cy="56" r="8"/><circle class="f1" cx="200" cy="56" r="8"/><circle class="f1" cx="250" cy="56" r="8"/>',
      '<path class="f2" d="M92 176c-4-18 6-30 14-34 2 14-4 26-14 34z"/><path class="f4" d="M70 176h46l-6 34H76z"/><path class="f2" d="M318 148c14 10 18 32 8 46h-16c-10-14-6-36 8-46z"/><rect class="f4" x="313" y="192" width="10" height="18" rx="3"/>'
    ],
    tag: [
      '<circle class="f5" cx="200" cy="110" r="92"/>',
      '<g transform="rotate(-12 200 40)"><rect class="f4" x="198" y="0" width="4" height="46"/><path class="f3" fill-rule="evenodd" d="M158 72l42-30 42 30v122h-84zM200 58a8 8 0 1 0 0 16a8 8 0 1 0 0-16z"/><path class="f1" d="M200 100a28 28 0 1 1-26 18l11 4a16 16 0 1 0 15-10z"/><path class="f1" d="M196 88l20 12-20 12z"/></g>',
      '<path class="f2" d="M262 150h70l6 60h-82z"/><path class="f2" d="M280 150a17 17 0 0 1 34 0h-7a10 10 0 0 0-20 0z"/>'
    ],
    cup: [
      '<rect class="f3" x="84" y="30" width="232" height="150" rx="75"/>',
      '<path class="f1" fill-rule="evenodd" d="M258 88h14a30 30 0 0 1 0 60h-16v-14h16a16 16 0 0 0 0-32h-14z"/><path class="f1" d="M136 70h128v80a56 56 0 0 1-56 56h-16a56 56 0 0 1-56-56z"/><rect class="f4" x="110" y="198" width="180" height="12" rx="6"/>',
      '<path class="f3" d="M170 60c-12-14 8-24-4-40l8-4c14 18-6 28 4 40z"/><path class="f3" d="M200 56c-12-14 8-24-4-40l8-4c14 18-6 28 4 40z"/><path class="f3" d="M230 60c-12-14 8-24-4-40l8-4c14 18-6 28 4 40z"/>',
      '<ellipse class="f4" cx="322" cy="198" rx="13" ry="8"/>'
    ],
    chat: [
      '<circle class="f5" cx="120" cy="80" r="58"/>',
      '<path class="f6" d="M90 40h200a24 24 0 0 1 24 24v84a24 24 0 0 1-24 24H170l-36 34v-34H90a24 24 0 0 1-24-24V64a24 24 0 0 1 24-24z"/><circle class="f3" cx="150" cy="106" r="10"/><circle class="f3" cx="190" cy="106" r="10"/><circle class="f3" cx="230" cy="106" r="10"/>',
      '<path class="f1" d="M250 132h90a18 18 0 0 1 18 18v30a18 18 0 0 1-18 18h-14v12l-18-12h-58a18 18 0 0 1-18-18v-30a18 18 0 0 1 18-18z"/>',
      '<path class="f2" d="M295 158c-6-8-18-2-12 8l12 12 12-12c6-10-6-16-12-8z"/>'
    ],
    house: [
      '<ellipse class="f3" cx="200" cy="214" rx="196" ry="72"/><circle class="f5" cx="318" cy="56" r="30"/>',
      '<rect class="f4" x="120" y="92" width="160" height="118"/><path class="f1" d="M102 98l98-64 98 64z"/><rect class="f6" x="180" y="140" width="40" height="70" rx="4"/><rect class="f3" x="134" y="120" width="34" height="34" rx="3"/><rect class="f3" x="232" y="120" width="34" height="34" rx="3"/>',
      '<ellipse class="f2" cx="96" cy="198" rx="36" ry="24"/><ellipse class="f2" cx="306" cy="200" rx="28" ry="20"/>',
      '<rect class="f5" x="186" y="110" width="28" height="12" rx="3"/>'
    ],
    leaf: [
      '<circle class="f3" cx="200" cy="104" r="92"/>',
      '<rect class="f2" x="197" y="36" width="6" height="174"/><ellipse class="f2" cx="200" cy="40" rx="14" ry="30"/><ellipse class="f2" cx="168" cy="82" rx="34" ry="14" transform="rotate(-30 168 82)"/><ellipse class="f2" cx="232" cy="106" rx="32" ry="13" transform="rotate(30 232 106)"/><ellipse class="f2" cx="166" cy="140" rx="32" ry="13" transform="rotate(-28 166 140)"/><ellipse class="f2" cx="234" cy="170" rx="30" ry="12" transform="rotate(28 234 170)"/>',
      '<path class="f4" d="M296 118c18 12 22 40 10 60h-20c-12-20-8-48 10-60z"/><rect class="f6" x="290" y="176" width="12" height="34" rx="4"/>',
      '<circle class="f1" cx="118" cy="192" r="10"/>'
    ]
  };
  var PICTURE_KEYS = Object.keys(PICTURES);
  var svgLayer = (inner, cls = "ly") => `<svg class="${cls}" viewBox="0 0 400 210" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${inner}</svg>`;
  var miniLayers = (key) => {
    const p = PICTURES[key] || PICTURES.plant;
    return [p[0], p[1]];
  };

  // components/popup-scene-topic-faq/src/effect.js
  var TOPICS = 4;
  var MAX_ITEMS = 10;
  var DEFAULT_PICS = ["plant", "parcel", "calendar", "tag"];
  var SPANS = [["head", 0.14, 0.658], ["topic-0", 0.658, 1.341], ["topic-1", 1.341, 2.024], ["topic-2", 2.024, 2.707], ["topic-3", 2.707, 3.39], ["contact", 3.39, 3.866]];
  var spanOf = (id) => SPANS.find((item) => item[0] === id);
  var PREVIEW_POINTS = { list: ["topic-0", 0.5], popping: ["topic-0", 0.3], "open-third": ["topic-0", 0.6], "all-open": ["topic-0", 0.5] };
  var TEXT_MS = 420;
  var TEXT_STEP = 60;
  var OPEN_AFTER = 120;
  var SLIP_MS = 440;
  var CLOSE_MS = 240;
  var BOUNCE_MS = 360;
  var ORDER_STEP = 160;
  var CHIP_AT = 220;
  var CHIP_STEP = 60;
  var CHIP_MS = 300;
  var JUMP = 0.3;
  var POLL = 150;
  var STALL = 100;
  var HEADER_GAP = 96;
  var MIN_SPAN = 0.25;
  var BLEND_MS = 300;
  var INTRO_MS = 600;
  var RISE_AT = 0.35;
  var easeOut2 = (x) => 1 - (1 - x) * (1 - x);
  var easeOut3 = (x) => 1 - (1 - x) ** 3;
  var easeIO = (x) => x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
  var seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
  var backAt = (p) => 78 * (1 - easeOut3(seg(p, 0, 0.5)));
  var layerAt = (p, i) => {
    const s = seg(p, 0.3 + 0.12 * i, 0.62 + 0.12 * i);
    return s < 0.8 ? -86 + 94 * easeOut2(s / 0.8) : 8 * (1 - easeIO((s - 0.8) / 0.2));
  };
  var bump = (x) => x <= 0 || x >= 1 ? 0 : x < 0.4 ? easeOut2(x / 0.4) : 1 - easeIO((x - 0.4) / 0.6);
  var EASE = "cubic-bezier(.2,.7,.2,1)";
  var SPRING = "cubic-bezier(.25,1.35,.45,1)";
  var SLIP_EASE = "cubic-bezier(.2,.85,.25,1)";
  var DEF = {
    paper: "#fbf5e6",
    ink: "#1d1a17",
    muted: "#5e574e",
    line: "#e4d9c4",
    line2: "#c9b99c",
    accent: "#f2b431",
    onAccent: "#1d1a17",
    tile1: "#a9d3ef",
    tile2: "#f3a489",
    tile3: "#bdd49c",
    tile4: "#cdb9e6",
    slip: "#fffdf6",
    panel: "#2c63ad",
    onPanel: "#fffaf0",
    draw1: "#e1533a",
    draw2: "#2e6a4f",
    draw3: "#f8e8c6",
    draw4: "#b9774a",
    draw5: "#ffd45a",
    draw6: "#213f7a",
    base: "#f7f4ee",
    text: "#1d1b17",
    subtle: "#6b665c",
    rule: "#d9d3c7",
    highlight: "#c2410c",
    surface: "#ffffff"
  };
  var COLOUR_KEYS = Object.keys(DEF);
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
  var sameSide = (colour, against, ref) => (luminance(colour) - luminance(against)) * (luminance(ref) - luminance(against)) > 0;
  var within = (a, b, lo, hi) => {
    const c = contrast(a, b);
    return c >= lo && c <= hi;
  };
  var dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  var crowd = (list) => Math.max(...list.map((a) => list.filter((b) => dist(a, b) < 28).length));
  var toHsl = ([r, g, b]) => {
    r /= 255;
    g /= 255;
    b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  };
  var fromHsl = ([h, s, l]) => {
    h = (h % 360 + 360) % 360 / 360;
    if (!s) return [l, l, l].map((v) => v * 255);
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    const f = (t) => {
      t = (t + 1) % 1;
      return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
    };
    return [f(h + 1 / 3), f(h), f(h - 1 / 3)].map((v) => v * 255);
  };
  var rot = (rgb, deg, sat = 1) => {
    const [h, s, l] = toHsl(rgb);
    return fromHsl([h + deg, clamp(s * sat, 0, 1), l]);
  };
  function deriveTiles(seed, pg) {
    const seedHsl = toHsl(seed);
    const source = seedHsl[1] < 0.12 ? fromHsl([seedHsl[0] || 205, 0.55, 0.55]) : seed;
    return [[0, 1], [60, 1], [140, 0.7], [-70, 1]].map(([deg, sat]) => mixRgb(rot(source, deg, sat), pg, 0.55));
  }
  function deriveDraws(ac, pg, tx) {
    return [ac, mixRgb(tx, ac, 0.7), mixRgb(WHITE, pg, 0.5), mixRgb(rot(ac, 25), tx, 0.75), mixRgb(rot(ac, 45), pg, 0.7), mixRgb(tx, ac, 0.85)];
  }
  function colourPlan(style = {}, palette = "brand") {
    const get = (key) => rgbOf(style[key]) || rgbOf(DEF[key]);
    let pg, tx, mu, ln, l2, ac, tiles, sl, pn, opList, oaList, draws;
    if (palette === "theme") {
      pg = get("base");
      tx = lift(get("text"), pg, 7);
      const subtle = get("subtle");
      mu = contrast(subtle, pg) >= 4.5 && sameSide(subtle, pg, tx) && contrast(subtle, pg) < contrast(tx, pg) ? subtle : mixRgb(tx, pg, 0.62);
      const rule = get("rule");
      ln = within(rule, pg, 1.08, 2.6) && sameSide(rule, pg, tx) ? rule : mixRgb(tx, pg, 0.14);
      l2 = mixRgb(tx, pg, 0.3);
      ac = get("highlight");
      tiles = deriveTiles(ac, pg);
      const surface = get("surface");
      const light = luminance(pg) > luminance(tx);
      sl = !sameSide(surface, tx, pg) || contrast(surface, pg) > 1.6 ? mixRgb(WHITE, pg, light ? 0.6 : 0.1) : surface;
      pn = light ? mixRgb(tx, ac, 0.8) : mixRgb(ac, pg, 0.7);
      opList = [pg, tx];
      oaList = [tx, pg];
      draws = deriveDraws(ac, pg, tx);
    } else {
      pg = get("paper");
      const ink = get("ink"), base = get("base"), text = get("text");
      tx = contrast(ink, pg) >= 7 ? ink : lift(best(pg, [ink, base, text]), pg, 7);
      const muted = get("muted");
      mu = contrast(muted, pg) >= 4.5 && sameSide(muted, pg, tx) && contrast(muted, pg) < contrast(tx, pg) ? muted : mixRgb(tx, pg, 0.62);
      const line = get("line"), line2 = get("line2");
      ln = within(line, pg, 1.08, 2.4) && sameSide(line, pg, tx) ? line : mixRgb(tx, pg, 0.14);
      l2 = within(line2, pg, 1.3, 4.5) && sameSide(line2, pg, tx) ? line2 : mixRgb(tx, pg, 0.3);
      ac = get("accent");
      tiles = ["tile1", "tile2", "tile3", "tile4"].map(get);
      if (crowd(tiles) >= 3) tiles = deriveTiles(tiles[0], pg);
      const slip = get("slip");
      sl = !sameSide(slip, tx, pg) || contrast(slip, pg) > 1.6 ? mixRgb(away(tx), pg, luminance(pg) > luminance(tx) ? 0.6 : 0.1) : slip;
      pn = get("panel");
      opList = [get("onPanel"), pg, tx, base, text];
      oaList = [get("onAccent"), tx, pg, base, text];
      draws = ["draw1", "draw2", "draw3", "draw4", "draw5", "draw6"].map(get);
      if (crowd(draws) >= 4) draws = deriveDraws(lift(ac, pg, 1.6), pg, tx);
    }
    mu = lift(mu, pg, 4.5);
    tiles = tiles.map((t) => {
      let out2 = lift(t, tx, 4.5);
      if (contrast(out2, pg) < 1.12) out2 = mixRgb(tx, out2, 0.1);
      return out2;
    });
    if (contrast(pn, pg) < 1.4) pn = mixRgb(tx, pn, 0.6);
    const op = lift(best(pn, opList), pn, 4.5);
    const oa = lift(best(ac, oaList), ac, 4.5);
    const ts = lift(tx, sl, 7);
    const acd = lift(ac, pg, 3);
    const out = { pg, tx, mu, ln, l2, ac, acd, oa, sl, ts, pn, op };
    tiles.forEach((t, i) => {
      out[`t${i + 1}`] = t;
    });
    draws.forEach((d, i) => {
      out[`d${i + 1}`] = d;
    });
    return Object.fromEntries(Object.entries(out).map(([key, value]) => [key, hexOf(value)]));
  }
  var DISPLAY = 'var(--chapter-font-display, var(--site-font-display, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif))';
  var BODY = 'var(--chapter-font-body, var(--site-font-body, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif))';
  var RAW = COLOUR_KEYS.map((key) => "--" + key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase()));
  var rawCss = () => {
    let out = "", i = 0;
    for (let n = 0; n < RAW.length; n += 4, i++) {
      const [a, b, c, d] = RAW.slice(n, n + 4);
      out += `.raw i:nth-child(${i + 1}){border-top-color:var(${a})${b ? `;border-right-color:var(${b})` : ""}${c ? `;border-bottom-color:var(${c})` : ""}${d ? `;border-left-color:var(${d})` : ""}}
`;
    }
    return out;
  };
  var RAW_COUNT = Math.ceil(RAW.length / 4);
  var css = `
.root{container-type:inline-size}
.root :focus-visible{outline:2px solid var(--k-tx);outline-offset:3px}
.chapter{position:relative;inline-size:100%;box-sizing:border-box;background:var(--k-pg);color:var(--k-tx);font-family:${BODY};
  padding:calc(clamp(72px,9cqi,128px) * var(--k-d)) clamp(16px,6cqi,96px)}
.chapter.narrow{padding-inline:16px}
.raw{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;pointer-events:none}
.raw i{display:block;inline-size:0;block-size:0;border:0 solid}
${rawCss()}
.sr{position:absolute;left:-9999px;top:0;inline-size:1px;block-size:1px;overflow:hidden;white-space:nowrap}
.stash{position:absolute;left:0;top:0;inline-size:0;block-size:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;pointer-events:none}
.stash>span{display:block;inline-size:0;block-size:0;overflow:hidden;font-size:0;line-height:0}
.wrap{max-inline-size:1200px;margin:0 auto}
.head{max-inline-size:860px}
.nw{overflow:hidden;padding:.12em 0 .16em;margin:-.12em 0 -.16em}
.eyebrow{display:flex;align-items:center;gap:10px;margin:0 0 14px;font:600 13px/1.4 ${BODY};letter-spacing:.14em;text-transform:uppercase;color:var(--k-tx);overflow-wrap:anywhere}
.eyebrow::before{content:"";flex:none;inline-size:8px;block-size:8px;border-radius:50%;background:var(--k-acd)}
.heading{margin:0;font:400 clamp(48px,6cqi,92px)/1 ${DISPLAY};letter-spacing:-.01em;color:var(--k-tx);overflow-wrap:anywhere;text-wrap:balance}
.narrow .heading{font-size:40px;line-height:1.04}
.intro{margin:18px 0 0;max-inline-size:560px;font:400 18px/1.55 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .intro{font-size:16px}
.chips{margin-top:36px}
.chips ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px}
.chips li{margin:0;padding:0;max-inline-size:100%;min-inline-size:0}
.chip{display:inline-flex;align-items:center;max-inline-size:100%;min-block-size:48px;box-sizing:border-box;margin:0;padding:6px 18px 6px 6px;
  border:1.5px solid var(--k-tx);border-radius:999px;background:var(--k-pg);color:var(--k-tx);font:600 15px/1.25 ${BODY};text-align:left;cursor:pointer;
  transition:background-color .2s;-webkit-tap-highlight-color:transparent}
.hv .chip:hover,.chip:focus-visible{background:color-mix(in srgb,var(--tile) 40%,var(--k-pg))}
.mini{position:relative;flex:none;inline-size:36px;block-size:36px;margin-right:10px;border-radius:50%;background:var(--tile);overflow:hidden;perspective:160px}
.mini svg{position:absolute;left:3px;bottom:5px;inline-size:30px;block-size:22px;transform-origin:50% 100%}
.hv .chip:hover .mm,.chip:focus-visible .mm{animation:psf-pop .3s ${SPRING}}
@keyframes psf-pop{from{transform:rotateX(-50deg)}to{transform:none}}
.chw{display:flex;flex-direction:column;min-inline-size:0}
.cn{min-inline-size:0;overflow-wrap:anywhere}
.cc{margin-top:2px;font:400 12.5px/1.2 ${BODY};letter-spacing:.01em;font-variant-numeric:tabular-nums;color:var(--k-mu);overflow-wrap:anywhere}
.nopics .chip{padding-left:18px}
.narrow .chip{min-block-size:44px}
.topics{margin-top:calc(96px * var(--k-d))}
.nochips .topics{margin-top:calc(64px * var(--k-d))}
.topic{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start;padding-top:40px;border-top:1px solid var(--k-ln)}
.topic+.topic{margin-top:calc(112px * var(--k-d))}
.left{grid-column:1 / span 4;min-inline-size:0}
.qa{grid-column:5 / span 8;min-inline-size:0}
@container (min-width:1100px){.left{grid-column:1 / span 5}.qa{grid-column:6 / span 7}}
.narrow .topic{display:block}
.narrow .topic+.topic{margin-top:calc(72px * var(--k-d))}
.narrow .qa{margin-top:24px}
.card{position:relative;aspect-ratio:4 / 3;border-radius:var(--k-r);background:var(--tile);overflow:hidden;isolation:isolate;margin-bottom:22px}
.narrow .card{margin-bottom:18px}
.stage{position:absolute;inset:0;perspective:1100px;perspective-origin:50% 40%}
.back{position:absolute;left:0;right:0;top:0;bottom:22%;background:color-mix(in srgb,var(--tile) 68%,var(--k-sl));transform-origin:50% 100%}
.ground{position:absolute;left:0;right:0;bottom:0;block-size:22%;background:color-mix(in srgb,var(--tile) 93%,var(--k-tx))}
.crease{position:absolute;left:0;right:0;top:78%;block-size:1px;margin-top:-1px;background:color-mix(in srgb,var(--k-tx) 30%,var(--tile))}
.shd{position:absolute;left:20%;top:calc(78% - 9px);inline-size:56%;block-size:20px;transform-origin:50% 40%;overflow:visible}
.shd ellipse{fill:var(--k-l2)}
.ly{position:absolute;left:-6.43%;top:-1%;inline-size:112.86%;block-size:79%;transform-origin:50% 100%;overflow:visible}
.f1{fill:var(--k-d1)}.f2{fill:var(--k-d2)}.f3{fill:var(--k-d3)}.f4{fill:var(--k-d4)}.f5{fill:var(--k-d5)}.f6{fill:var(--k-d6)}
.fb{fill:color-mix(in srgb,var(--tile) 68%,var(--k-sl))}
.fp{fill:color-mix(in srgb,var(--tile) 80%,var(--k-tx))}
.tname{margin:0;font:400 clamp(30px,2.6cqi,40px)/1.05 ${DISPLAY};color:var(--k-tx);overflow-wrap:anywhere}
.tname:focus{outline:none}
.tnote{margin:10px 0 0;font:400 16px/1.5 ${BODY};color:var(--k-mu);overflow-wrap:anywhere}
.narrow .tname{font-size:28px}
.narrow .tnote{font-size:15.5px}
.qs{list-style:none;margin:0;padding:0}
.qi{position:relative;margin:0;padding:0}
.ql{position:absolute;left:0;right:0;bottom:0;block-size:1px;background:var(--k-ln);transform-origin:left center}
.qh{margin:0;font:inherit}
.q{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;inline-size:100%;min-block-size:64px;box-sizing:border-box;margin:0;padding:18px 0;
  border:0;background:none;color:var(--k-tx);font:400 22px/1.3 ${DISPLAY};text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}
.narrow .q{font-size:19px;gap:14px}
.qt{min-inline-size:0;overflow-wrap:anywhere}
.fold{position:relative;flex:none;inline-size:20px;block-size:20px;margin-top:.22em}
.fsq{position:absolute;inset:0;box-sizing:border-box;border:1.5px solid var(--k-tx);background:var(--k-pg);
  clip-path:polygon(0 0,50% 0,100% 50%,100% 100%,0 100%);transition:background-color .26s,clip-path .26s ${EASE}}
.flap{position:absolute;right:0;top:0;inline-size:50%;block-size:50%;background:var(--tile);clip-path:polygon(0 0,100% 0,100% 100%);
  transform-origin:0 0;transform:rotate3d(1,1,0,180deg);transition:transform .26s ${EASE}}
.open .fsq{background:var(--tile);clip-path:polygon(0 0,100% 0,100% 0,100% 100%,0 100%)}
.open .flap{transform:none}
.ans{display:grid;grid-template-rows:0fr;overflow:hidden;transition:grid-template-rows .24s ${EASE}}
.open .ans{grid-template-rows:1fr;transition-duration:.36s}
.slip{min-block-size:0;transform-origin:50% 0}
.slipin{position:relative;margin:4px 0 18px;padding:18px 22px;border-radius:10px;border-left:4px solid var(--tile);background:var(--k-sl)}
.narrow .slipin{padding:14px 16px}
.shade{position:absolute;inset:0;border-radius:inherit;background-image:linear-gradient(var(--k-ln),transparent);background-repeat:no-repeat;background-size:100% 0%;pointer-events:none}
.at{position:relative;margin:0;max-inline-size:64ch;font:400 17px/1.6 ${BODY};color:var(--k-ts);white-space:pre-line;overflow-wrap:anywhere}
.narrow .at{font-size:16px}
.snap .ans,.snap .fsq,.snap .flap{transition:none!important}
.sepbar{margin:0;padding:22px 0 6px;list-style:none}
.sepbar i{display:block;inline-size:48px;block-size:4px;border-radius:2px;background:var(--tile)}
.contact{display:flex;align-items:center;gap:clamp(24px,4cqi,56px);margin-top:calc(112px * var(--k-d));padding:clamp(28px,4cqi,56px);
  border-radius:calc(var(--k-r) + 6px);background:var(--k-pn);color:var(--k-op)}
.narrow .contact{flex-direction:column;align-items:flex-start;gap:24px;margin-top:calc(72px * var(--k-d))}
.env{position:relative;flex:none;inline-size:120px;block-size:96px}
.envin{position:absolute;left:0;top:0;inline-size:120px;block-size:96px;perspective:420px;transform-origin:0 0}
.narrow .env{inline-size:96px;block-size:76px}
.narrow .envin{transform:scale(.8)}
.eback{position:absolute;left:0;right:0;top:30px;bottom:0;z-index:1;border-radius:4px;background:color-mix(in srgb,var(--k-d3) 80%,var(--k-tx))}
.eflap{position:absolute;left:0;right:0;top:30px;block-size:42px;z-index:2;background:var(--k-d4);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:50% 0;transform:rotateX(-180deg)}
.ecard{position:absolute;left:14px;right:14px;top:14px;block-size:62px;z-index:3;border-radius:4px;background:var(--k-sl)}
.eheart{position:absolute;left:50%;top:12px;inline-size:22px;block-size:20px;margin-left:-11px;overflow:visible}
.eheart path{fill:var(--k-ac)}
.efront{position:absolute;left:0;right:0;top:30px;bottom:0;z-index:4;border-radius:0 0 4px 4px;background:var(--k-d3);clip-path:polygon(0 0,50% 55%,100% 0,100% 100%,0 100%)}
.ct{min-inline-size:0;flex:1}
.ch{margin:0;font:400 clamp(30px,3cqi,44px)/1.1 ${DISPLAY};color:var(--k-op);overflow-wrap:anywhere}
.ctext{margin:10px 0 0;max-inline-size:520px;font:400 17px/1.55 ${BODY};color:var(--k-op);overflow-wrap:anywhere}
.btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.btns .nw{padding:4px 4px 8px;margin:-4px -4px -8px}
.cta,.cta2{display:inline-flex;align-items:center;justify-content:center;min-block-size:52px;max-inline-size:100%;box-sizing:border-box;padding:0 26px;border-radius:999px;
  font:600 15px/1.2 ${BODY};text-align:center;text-decoration:none;overflow-wrap:anywhere;transition:transform .16s,box-shadow .16s,background-color .16s}
.cta{background:var(--k-ac);color:var(--k-oa)}
.cta2{border:1.5px solid var(--k-op);background:transparent;color:var(--k-op)}
.hv a.cta:hover,a.cta:focus-visible{transform:translateY(-2px);box-shadow:0 3px 0 var(--k-tx)}
.hv a.cta2:hover,a.cta2:focus-visible{background:color-mix(in srgb,var(--k-op) 14%,var(--k-pn))}
a.cta:active,a.cta2:active{transform:none;box-shadow:none;transition-duration:.08s}
.narrow .btns{flex-direction:column;align-items:stretch;inline-size:100%}
.narrow .cta,.narrow .cta2{inline-size:100%}
.narrow .ct{inline-size:100%}
.pend .rz,.pendt .rz{transform:translateY(12px)}
.pend .mm{transform:rotateX(-50deg)}
.still *,.still *::before,.still *::after{transition:none!important;animation:none!important}
`;
  var filled = (value) => String(value ?? "").trim().length > 0;
  var played = /* @__PURE__ */ new WeakMap();
  var uid = 0;
  var HEART = '<svg class="eheart" viewBox="0 0 22 20" aria-hidden="true" focusable="false"><path d="M11 19 2.6 10.8A5.2 5.2 0 0 1 11 4.3a5.2 5.2 0 0 1 8.4 6.5z"/></svg>';
  var SHADOW = '<svg class="shd" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true" focusable="false"><ellipse cx="50" cy="8" rx="48" ry="6" opacity=".55"/></svg>';
  var MINI_VIEW = "70 0 260 210";
  var miniSvg = (inner, cls) => `<svg class="${cls}" viewBox="${MINI_VIEW}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${inner}</svg>`;
  function setup(ctx) {
    const { host, root, config, scope, make } = ctx;
    const motion = ctx.motion || {};
    const quality = ctx.quality || null;
    const still = Boolean(ctx.reduced) || quality === "static";
    const lite = !still && quality === "simplified";
    const palette = motion.palette === "theme" ? "theme" : "brand";
    const density = clamp(Number(motion.density) || 1, 0.6, 1.4);
    const radius = clamp(Number.isFinite(Number(motion.radius)) ? Number(motion.radius) : 18, 0, 28);
    const chipsOn = motion.chips !== false;
    const picsOn = motion.pictures !== false;
    const single = motion.single !== false;
    const openFirst = motion.openFirst !== false;
    const narrow = (host.getBoundingClientRect().width || window.innerWidth) < 720;
    const hoverable = !narrow && (typeof window.matchMedia !== "function" || window.matchMedia("(hover: hover)").matches);
    const holder = host.parentNode;
    let memo = holder ? played.get(holder) : null;
    if (!memo) {
      memo = /* @__PURE__ */ new Set();
      if (holder) played.set(holder, memo);
    }
    const id = `psf${++uid}`;
    const hidden = (el) => {
      el.setAttribute("aria-hidden", "true");
      return el;
    };
    const plan = colourPlan(config.style, palette);
    const chapter = make("section", "chapter");
    chapter.dataset.palette = palette;
    for (const [cls, on] of [["narrow", narrow], ["still", still], ["lite", lite], ["hv", hoverable], ["nochips", !chipsOn], ["nopics", !picsOn]]) chapter.classList.toggle(cls, on);
    for (const [key, value] of Object.entries(plan)) chapter.style.setProperty(`--k-${key}`, value);
    chapter.style.setProperty("--k-d", String(density));
    chapter.style.setProperty("--k-r", `${radius}px`);
    chapter.setAttribute("aria-labelledby", `${id}-h`);
    const raw = hidden(make("div", "raw"));
    for (let i = 0; i < RAW_COUNT; i++) raw.append(make("i"));
    chapter.append(raw);
    root.append(chapter);
    const wrap = make("div", "wrap");
    chapter.append(wrap);
    const stash = (path) => {
      const box = hidden(make("span", "stash"));
      box.append(ctx.text("span", "", path));
      return box;
    };
    for (const key of ["topics", "count", "countOne"]) if (filled(config.a11y?.[key])) chapter.append(stash(`a11y.${key}`));
    for (const key of ["other", "one"]) if (filled(config.counts?.[key])) chapter.append(stash(`counts.${key}`));
    const pageLang = (() => {
      try {
        return Intl.getCanonicalLocales(document.documentElement.lang || "en")[0] || "en";
      } catch {
        return "en";
      }
    })();
    const numFmt = new Intl.NumberFormat(pageLang), plural = new Intl.PluralRules(pageLang);
    const countLabel = (n) => {
      const other = String(config.counts?.other ?? "").trim(), one = String(config.counts?.one ?? "").trim();
      const t = plural.select(n) === "one" && one || other || one;
      return t ? t.replace(/{n}/g, numFmt.format(n)) : "";
    };
    const countText = (n) => {
      const other = String(config.a11y?.count ?? "").trim(), one = String(config.a11y?.countOne ?? "").trim();
      const t = plural.select(n) === "one" && one || other || one;
      return t ? t.replace(/{n}/g, numFmt.format(n)) : numFmt.format(n);
    };
    const windowed = (tag, cls, path) => {
      const w = make("div", "nw");
      const el = ctx.text(tag, `${cls} rz`, path);
      w.append(el);
      return { w, el };
    };
    const head = make("header", "head");
    head.dataset.actBlock = "head";
    const headRise = [];
    if (filled(config.eyebrow)) {
      const p = windowed("p", "eyebrow", "eyebrow");
      head.append(p.w);
      headRise.push(p.el);
    }
    const hd = windowed("h2", "heading", "heading");
    hd.el.id = `${id}-h`;
    head.append(hd.w);
    headRise.push(hd.el);
    if (filled(config.intro)) {
      const p = windowed("p", "intro", "intro");
      head.append(p.w);
      headRise.push(p.el);
    }
    const topicsEl = make("div", "topics");
    const topicOk = (k) => {
      const t = config.topics?.[k] || {};
      return filled(t.name) && (Array.isArray(t.items) ? t.items : []).some((it) => filled(it?.q));
    };
    const anyTopic = Array.from({ length: TOPICS }, (_, k) => topicOk(k)).some(Boolean);
    const topics = [];
    for (let k = 0; k < TOPICS; k++) {
      const t = config.topics?.[k] || {};
      const items = (Array.isArray(t.items) ? t.items : []).slice(0, MAX_ITEMS);
      if (!topicOk(k) && (anyTopic || k > 0)) continue;
      const pic = PICTURE_KEYS.includes(motion[`pic${k}`]) ? motion[`pic${k}`] : DEFAULT_PICS[k];
      const el = make("section", "topic");
      el.dataset.actBlock = `topic-${k}`;
      el.style.setProperty("--tile", `var(--k-t${k + 1})`);
      el.setAttribute("aria-labelledby", `${id}-t${k}`);
      el.setAttribute("aria-describedby", `${id}-c${k}`);
      const topic = { k, el, pic, items: [], layers: [], back: null, shd: null, rise: [], open: null };
      const left = make("div", "left");
      if (picsOn) {
        const card = hidden(make("div", "card"));
        const stage = make("div", "stage");
        topic.back = make("div", "back");
        stage.append(topic.back, make("div", "ground"), make("div", "crease"));
        stage.insertAdjacentHTML("beforeend", SHADOW);
        topic.shd = stage.lastElementChild;
        for (const layer of PICTURES[pic]) {
          stage.insertAdjacentHTML("beforeend", svgLayer(layer));
          topic.layers.push(stage.lastElementChild);
        }
        card.append(stage);
        left.append(card);
        topic.card = card;
      }
      const nm = windowed("h3", "tname", `topics.${k}.name`);
      nm.el.id = `${id}-t${k}`;
      nm.el.tabIndex = -1;
      nm.w.classList.add("tn-w");
      topic.name = nm.el;
      left.append(nm.w);
      topic.rise.push(nm.el);
      if (filled(t.note)) {
        const p = windowed("p", "tnote", `topics.${k}.note`);
        left.append(p.w);
        topic.rise.push(p.el);
      }
      const count = hidden(make("span", "sr"));
      count.removeAttribute("aria-hidden");
      count.id = `${id}-c${k}`;
      count.textContent = countText(items.length);
      left.append(count);
      const qa = make("div", "qa");
      const ul = make("ul", "qs");
      items.forEach((item, n) => {
        if (n && n % 6 === 0) {
          const bar = hidden(make("li", "sepbar"));
          bar.append(make("i"));
          ul.append(bar);
        }
        const base = `topics.${k}.items.${n}`;
        const li = make("li", "qi");
        const h4 = make("h4", "qh");
        const btn = make("button", "q");
        btn.type = "button";
        btn.id = `${id}-q${k}-${n}`;
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-controls", `${id}-a${k}-${n}`);
        const fold = hidden(make("span", "fold"));
        fold.append(make("span", "fsq"), make("span", "flap"));
        btn.append(ctx.text("span", "qt", `${base}.q`), fold);
        h4.append(btn);
        const ans = make("div", "ans");
        ans.id = `${id}-a${k}-${n}`;
        ans.setAttribute("role", "region");
        ans.setAttribute("aria-labelledby", btn.id);
        ans.inert = true;
        const slip = make("div", "slip");
        const slipin = make("div", "slipin");
        const shade = hidden(make("span", "shade"));
        slipin.append(shade, ctx.text("p", "at", `${base}.a`));
        slip.append(slipin);
        ans.append(slip);
        const ql = hidden(make("span", "ql"));
        li.append(h4, ans, ql);
        ul.append(li);
        const it = { k, n, li, btn, ans, slip, shade, ql, on: false, topic, closing: 0 };
        topic.items.push(it);
        scope.listen(btn, "click", () => toggle(it));
      });
      qa.append(ul);
      el.append(left, qa);
      topics.push(topic);
    }
    const normQ = (q) => String(q ?? "").normalize("NFKC").replace(/[‘’ʼ]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase();
    const sampleSet = new Set((Array.isArray(ctx.sampleQuestions) ? ctx.sampleQuestions : []).map(normQ));
    const isSample = (q) => /^\s*sample\b/i.test(String(q ?? "")) || sampleSet.has(normQ(q));
    const shownQs = topics.flatMap((topic) => (Array.isArray(config.topics?.[topic.k]?.items) ? config.topics[topic.k].items : []).slice(0, MAX_ITEMS).map((raw2) => raw2?.q).filter(filled));
    const countsOn = motion.showCounts !== false && shownQs.length > 0 && shownQs.every((q) => !isSample(q));
    let nav = null;
    const minis = [];
    if (topics.length < 2) chapter.classList.add("nochips");
    if (chipsOn && topics.length > 1) {
      nav = make("nav", "chips");
      if (filled(config.a11y?.topics)) nav.setAttribute("aria-label", String(config.a11y.topics).trim());
      const ul = make("ul");
      for (const topic of topics) {
        const li = make("li");
        const btn = make("button", "chip");
        btn.type = "button";
        btn.style.setProperty("--tile", `var(--k-t${topic.k + 1})`);
        if (picsOn) {
          const mini = hidden(make("span", "mini"));
          const [back, main] = miniLayers(topic.pic);
          mini.insertAdjacentHTML("beforeend", miniSvg(back, "mb") + miniSvg(main, "mm"));
          btn.append(mini);
          minis.push(mini.lastElementChild);
        }
        const cn = hidden(make("span", "cn", String(config.topics[topic.k].name ?? "")));
        cn.dataset.fieldCopy = `topics.${topic.k}.name`;
        const words = make("span", "chw");
        words.append(cn);
        const label = countsOn ? countLabel(topic.items.length) : "";
        if (label) words.append(hidden(make("span", "cc", label)));
        const sr = make("span", "sr", label ? `${String(config.topics[topic.k].name ?? "")}, ${label}` : String(config.topics[topic.k].name ?? ""));
        btn.append(words, sr);
        li.append(btn);
        ul.append(li);
        scope.listen(btn, "click", () => goTo(topic));
      }
      nav.append(ul);
      head.append(nav);
    }
    for (const topic of topics) topicsEl.append(topic.el);
    const C = config.contact || {};
    let board = null;
    const boardRise = [];
    const ctaKeys = ["cta", "cta2"].filter((key) => filled(C[key]?.text));
    if (filled(C.heading) || filled(C.text) || ctaKeys.length) {
      board = make("div", "contact");
      board.dataset.actBlock = "contact";
      const env = hidden(make("div", "env"));
      const envin = make("div", "envin");
      board.flap = make("div", "eflap");
      board.card = make("div", "ecard");
      board.card.insertAdjacentHTML("beforeend", HEART);
      board.heart = board.card.lastElementChild;
      envin.append(make("div", "eback"), board.flap, board.card, make("div", "efront"));
      env.append(envin);
      const ct = make("div", "ct");
      if (filled(C.heading)) {
        const h = windowed("h3", "ch", "contact.heading");
        ct.append(h.w);
        boardRise.push(h.el);
      }
      if (filled(C.text)) {
        const p = windowed("p", "ctext", "contact.text");
        ct.append(p.w);
        boardRise.push(p.el);
      }
      if (ctaKeys.length) {
        const btns = make("div", "btns");
        for (const key of ctaKeys) {
          const href = ctx.href(`contact.${key}.link`);
          const w = make("div", "nw");
          const a = make(href ? "a" : "span", `${key} rz`);
          if (href) a.href = href;
          a.append(ctx.text("span", "bt", `contact.${key}.text`));
          w.append(a);
          btns.append(w);
          boardRise.push(a);
        }
        ct.append(btns);
      }
      board.append(env, ct);
    }
    wrap.append(head, topicsEl);
    if (board) wrap.append(board);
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
    function animate(el, frames, duration, delay = 0, easing = EASE, fill = "backwards") {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(frames, { duration, delay: Math.max(0, delay), easing, fill });
      running.add(anim);
      scope.animation(anim);
      const end = () => running.delete(anim);
      anim.finished.then(end, end);
      startLoop();
      return anim;
    }
    const deferred = /* @__PURE__ */ new Set();
    function later(fn, ms) {
      const job = { fn };
      deferred.add(job);
      job.off = scope.later(() => {
        if (deferred.delete(job)) fn();
      }, ms);
      return job;
    }
    function finishAll() {
      for (const job of [...deferred]) {
        deferred.delete(job);
        job.off();
        job.fn(true);
      }
      for (const anim of [...running]) {
        try {
          anim.finish();
        } catch {
          anim.cancel();
        }
      }
      running.clear();
    }
    const rise = (el, at, px = 12) => animate(el, [{ transform: `translateY(${px}px)` }, { transform: "none" }], TEXT_MS, at, EASE);
    function snapClass(el, fn) {
      el.classList.add("snap");
      fn();
      void el.offsetHeight;
      el.classList.remove("snap");
    }
    function setOpen(it, on, instant = false) {
      if (it.on === on && !instant) return;
      it.on = on;
      for (const anim of it.slip.getAnimations()) anim.cancel();
      for (const anim of it.shade.getAnimations()) anim.cancel();
      const apply = () => {
        it.li.classList.toggle("open", on);
        it.btn.setAttribute("aria-expanded", String(on));
      };
      clearTimeout(it.closing);
      if (on) it.ans.inert = false;
      if (instant || still) {
        snapClass(it.li, apply);
        if (!on) it.ans.inert = true;
        return;
      }
      apply();
      if (on) {
        if (!lite) {
          animate(it.slip, [{ transform: "perspective(900px) rotateX(-72deg)" }, { transform: "none" }], SLIP_MS, 0, SLIP_EASE);
          animate(it.shade, [{ backgroundSize: "100% 100%", opacity: 1 }, { backgroundSize: "100% 0%", opacity: 1 }], SLIP_MS, 0, SLIP_EASE);
        }
      } else {
        if (!lite) animate(it.slip, [{ transform: "none" }, { transform: "perspective(900px) rotateX(-40deg)" }], CLOSE_MS, 0, "cubic-bezier(.4,0,.6,1)", "none");
        it.closing = setTimeout(() => {
          if (!it.on) it.ans.inert = true;
        }, CLOSE_MS + 20);
      }
    }
    scope.add(() => {
      for (const topic of topics) for (const it of topic.items) clearTimeout(it.closing);
    });
    function toggle(it) {
      clearFreeze();
      const on = !it.on;
      if (on && single && !still) {
        for (const other of it.topic.items) if (other !== it && other.on) setOpen(other, false);
      }
      setOpen(it, on);
    }
    function resetOpen() {
      for (const topic of topics) topic.items.forEach((it, n) => setOpen(it, still || openFirst && n === 0, true));
    }
    scope.listen(topicsEl, "keydown", (event) => {
      const btn = event.target.closest?.(".q");
      if (!btn) return;
      const topic = topics.find((tp) => tp.items.some((it) => it.btn === btn));
      if (!topic) return;
      const list = topic.items.map((it) => it.btn), i = list.indexOf(btn);
      let next = null;
      if (event.key === "ArrowDown") next = list[Math.min(list.length - 1, i + 1)];
      else if (event.key === "ArrowUp") next = list[Math.max(0, i - 1)];
      else if (event.key === "Home") next = list[0];
      else if (event.key === "End") next = list[list.length - 1];
      if (!next) return;
      event.preventDefault();
      next.focus();
    });
    function playHead(instant) {
      if (instant || still) return;
      headRise.forEach((el, i) => rise(el, i * TEXT_STEP));
      if (!lite) minis.forEach((mm, i) => animate(mm, [{ transform: "rotateX(-50deg)" }, { transform: "none" }], CHIP_MS, CHIP_AT + i * CHIP_STEP, SPRING));
    }
    let headState = memo.has("head") ? "done" : "idle";
    function headBegin(instant) {
      headState = "done";
      memo.add("head");
      head.classList.remove("pend");
      playHead(instant);
    }
    function headCheck() {
      if (headState !== "pending") return;
      const r = head.getBoundingClientRect();
      if (r.bottom <= 0) headBegin(true);
      else if (r.top < window.innerHeight) headBegin(false);
    }
    const END = narrow ? 0.6 : 0.58, BOARD_END = 0.6;
    const PAR = narrow ? [0, -3, -6, -8] : [0, -6, -12, -16];
    const CLOSE_BACK = narrow ? 16 : 24, CLOSE_LY = narrow ? -14 : -20;
    const tracks = topics.map((topic) => ({ kind: "topic", topic, key: `t${topic.k}`, el: topic.card || topic.el, box: topic.el, end: END, rise: topic.rise }));
    if (board) tracks.push({ kind: "board", key: "contact", el: board, box: board, end: BOARD_END, rise: boardRise });
    for (const tr of tracks) Object.assign(tr, { top: 0, h: 0, s0: 0, s1: 1, intro: 0, hold: null, blend: 0, bounce: 0, risen: true, reached: true, dirty: true });
    const trackOf = (topic) => tracks.find((tr) => tr.topic === topic) || null;
    let vh = window.innerHeight || 1;
    function measure() {
      vh = window.innerHeight || 1;
      const sy = window.scrollY;
      const maxS = Math.max(0, document.documentElement.scrollHeight - vh);
      for (const tr of tracks) {
        const r = tr.el.getBoundingClientRect();
        tr.top = r.top + sy;
        tr.h = r.height;
        let s1 = tr.top - tr.end * vh, s0 = tr.top - vh;
        if (s1 > maxS) {
          s1 = maxS;
          s0 = Math.min(s0, s1 - MIN_SPAN * vh);
        }
        tr.s0 = s0;
        tr.s1 = s1;
      }
    }
    const posOf = (tr, y) => clamp((y - tr.s0) / Math.max(1, tr.s1 - tr.s0), 0, 1);
    const setT = (el, value) => {
      if (el && el.__psfT !== value) {
        el.__psfT = value;
        el.style.transform = value;
      }
    };
    const deg = (v) => v.toFixed(2);
    function drawTopic(tr, p, y, now) {
      const topic = tr.topic, n = topic.layers.length;
      if (topic.back && lite) {
        const ty = 16 * (1 - easeOut2(seg(p, 0, 0.6)));
        for (const ly of topic.layers) setT(ly, ty > 0.01 ? `translateY(${deg(ty)}px)` : "");
      } else if (topic.back && frozen === topic) {
        setT(topic.back, "rotateX(30deg)");
        for (const ly of topic.layers) setT(ly, "rotateX(-86deg)");
        setT(topic.shd, "scaleX(.3)");
      } else if (topic.back) {
        const yt = (tr.top - y) / vh, yb = (tr.top + tr.h - y) / vh;
        const d = clamp((tr.end - yt) / tr.end, 0, 1);
        const c = easeIO(clamp((0.3 - yb) / 0.3, 0, 1));
        const bt = tr.bounce ? now - tr.bounce : -1;
        const back = backAt(p) + CLOSE_BACK * c + (bt >= 0 ? 10 * bump(bt / BOUNCE_MS) : 0);
        setT(topic.back, Math.abs(back) > 0.01 ? `rotateX(${deg(back)}deg)` : "");
        topic.layers.forEach((ly, i) => {
          const ci = n > 1 ? seg(c, 0.12 * (n - 1 - i), 1) : c;
          let a = layerAt(p, i) + CLOSE_LY * ci;
          if (bt >= 0) a -= 14 * bump((bt - 40 * (i + 1)) / BOUNCE_MS);
          const ty = (PAR[i] ?? PAR[PAR.length - 1]) * d;
          setT(ly, Math.abs(a) > 0.01 || Math.abs(ty) > 0.01 ? `translateY(${deg(ty)}px) rotateX(${deg(a)}deg)` : "");
        });
        const sc = 0.3 + 0.7 * easeOut2(seg(p, 0.42, 0.74));
        setT(topic.shd, sc < 0.999 ? `scaleX(${sc.toFixed(3)})` : "");
      }
      if (!lite) topic.items.forEach((it, i) => {
        const s = easeOut2(seg(p, Math.min(0.15 + 0.06 * i, 0.9), Math.min(1, 0.55 + 0.06 * i)));
        setT(it.ql, s < 0.999 ? `scaleX(${s.toFixed(3)})` : "");
      });
    }
    function drawBoard(q) {
      const cy = 18 * (1 - easeOut3(seg(q, 0.4, 0.9)));
      setT(board.card, cy > 0.01 ? `translateY(${deg(cy)}px)` : "");
      if (lite) return;
      const fa = -180 * easeIO(seg(q, 0, 0.5));
      setT(board.flap, fa > -179.99 ? `rotateX(${deg(fa)}deg)` : "");
      const z = fa > -90 ? "5" : "";
      if (board.flap.__psfZ !== z) {
        board.flap.__psfZ = z;
        board.flap.style.zIndex = z;
      }
      const s = seg(q, 0.8, 1);
      const sc = s < 0.55 ? 0.6 + 0.5 * easeOut2(s / 0.55) : 1.1 - 0.1 * easeIO((s - 0.55) / 0.45);
      setT(board.heart, s < 1 ? `scale(${sc.toFixed(3)})` : "");
    }
    const openFirstOf = (topic, fast) => {
      if (openFirst && topic.items[0] && !topic.items.some((it) => it.on)) setOpen(topic.items[0], true, Boolean(fast));
    };
    function riseNow(tr, instant) {
      tr.risen = true;
      tr.box.classList.remove("pendt");
      if (!instant) tr.rise.forEach((el, i) => rise(el, i * TEXT_STEP, tr.kind === "board" ? 10 : 12));
    }
    let rafOff = null, lastY = -1, lastRender = 0;
    function request() {
      if (!rafOff && scope.alive && !still) rafOff = scope.frame(() => {
        rafOff = null;
        render();
      });
    }
    function render() {
      if (still) return;
      const y = window.scrollY, now = performance.now();
      lastY = y;
      lastRender = now;
      let active = false;
      for (const tr of tracks) {
        const pos = posOf(tr, y);
        if (tr.hold !== null && Math.abs(y - tr.hold) > 0.25 * vh) {
          tr.hold = null;
          tr.blend = now;
        }
        let p = pos;
        if (tr.hold !== null) p = 1;
        else if (tr.blend) {
          const t = (now - tr.blend) / BLEND_MS;
          if (t >= 1) tr.blend = 0;
          else {
            p = 1 + (pos - 1) * easeOut2(t);
            active = true;
          }
        }
        if (tr.intro) {
          const t = (now - tr.intro) / INTRO_MS;
          if (t >= 1) tr.intro = 0;
          else {
            p *= easeOut2(clamp(t, 0, 1));
            active = true;
          }
        }
        if (tr.bounce) {
          if (now - tr.bounce > BOUNCE_MS + 200) tr.bounce = 0;
          else active = true;
        }
        if (!tr.risen && p >= RISE_AT) riseNow(tr, false);
        if (tr.kind === "topic" && !tr.reached && p >= 0.999) {
          tr.reached = true;
          memo.add(tr.key);
          const topic = tr.topic;
          later((fast) => openFirstOf(topic, fast), OPEN_AFTER);
        }
        const near = tr.top + tr.h > y - vh && tr.top < y + 2 * vh;
        if (near || active || tr.dirty) {
          tr.dirty = !near;
          if (tr.kind === "topic") drawTopic(tr, p, y, now);
          else drawBoard(p);
        }
      }
      if (active) request();
    }
    function bounce(topic) {
      const tr = trackOf(topic);
      if (still || lite || !topic.back || !tr) return;
      if (tr.hold === null && posOf(tr, window.scrollY) < 0.999) return;
      tr.bounce = performance.now();
      request();
    }
    function prime() {
      resetOpen();
      if (still) {
        headState = "done";
        memo.add("head");
        for (const tr of tracks) memo.add(tr.key);
        return;
      }
      for (const topic of topics) topic.items.forEach((it) => setOpen(it, false, true));
      const vhNow = window.innerHeight;
      if (headState !== "done") {
        const r = head.getBoundingClientRect();
        if (r.top >= vhNow) {
          headState = "pending";
          head.classList.add("pend");
        } else if (r.bottom > 0) headBegin(false);
        else headBegin(true);
      } else playHead(true);
      measure();
      const y = window.scrollY, now = performance.now();
      let order = 0;
      for (const tr of tracks) {
        const pos = posOf(tr, y);
        const cardIn = tr.top < y + vh && tr.top + tr.h > y;
        tr.risen = pos >= RISE_AT;
        tr.reached = pos >= 0.999;
        if (!memo.has(tr.key) && pos > 0 && cardIn) {
          memo.add(tr.key);
          tr.intro = now + order++ * ORDER_STEP;
          tr.risen = false;
          tr.reached = false;
        } else if (pos >= 0.999) memo.add(tr.key);
        if (!tr.risen) tr.box.classList.add("pendt");
        if (tr.kind === "topic" && tr.reached) openFirstOf(tr.topic, true);
      }
      render();
    }
    function settleAll() {
      if (headState === "pending") headBegin(true);
      for (const tr of tracks) {
        tr.intro = 0;
        if (!tr.risen) riseNow(tr, true);
        if (tr.kind === "topic" && !tr.reached) {
          tr.reached = true;
          memo.add(tr.key);
          openFirstOf(tr.topic, true);
        }
      }
      finishAll();
    }
    const docTop = (el) => el.getBoundingClientRect().top + window.scrollY;
    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    function goTo(topic) {
      clearFreeze();
      const y = Math.min(maxScroll(), Math.max(0, docTop(topic.el) - HEADER_GAP));
      window.scrollTo({ top: y, behavior: still ? "instant" : "smooth" });
      let done = false;
      const land = () => {
        if (done || !scope.alive) return;
        done = true;
        off();
        render();
        finishAll();
        topic.name.focus({ preventScroll: true });
        bounce(topic);
      };
      const off = scope.listen(window, "scrollend", land);
      scope.later(land, still || Math.abs(window.scrollY - y) < 2 ? 0 : 1e3);
    }
    let frozen = null, frozenY = 0;
    function clearFreeze() {
      if (frozen) {
        frozen = null;
        request();
      }
    }
    let prevY = window.scrollY, eventY = prevY, lastEventAt = performance.now(), polls = 0;
    scope.listen(window, "scroll", () => {
      const y = window.scrollY, jump = Math.abs(y - prevY) > JUMP * window.innerHeight;
      prevY = eventY = y;
      lastEventAt = performance.now();
      if (frozen && Math.abs(y - frozenY) > 0.25 * window.innerHeight) clearFreeze();
      if (still) return;
      headCheck();
      if (jump) {
        for (const tr of tracks) tr.intro = 0;
        render();
        finishAll();
      } else request();
    }, { passive: true });
    const poll = () => {
      const now = performance.now(), y = window.scrollY;
      polls++;
      if (!still) {
        if (Math.abs(y - eventY) > 0.5 && now - lastEventAt > 200) {
          prevY = eventY = y;
          if (frozen && Math.abs(y - frozenY) > 0.25 * window.innerHeight) clearFreeze();
          headCheck();
          measure();
          for (const tr of tracks) tr.intro = 0;
          render();
          finishAll();
        } else {
          if (busy() && now - lastFrame > STALL) finishAll();
          if (now - lastRender > STALL && (rafOff || Math.abs(y - lastY) > 0.5)) render();
          if (polls % 4 === 0 && now - lastEventAt > 300) {
            measure();
            render();
          }
        }
      }
      scope.later(poll, POLL);
    };
    scope.later(poll, POLL);
    const narrowNow = () => (host.getBoundingClientRect().width || window.innerWidth) < 720;
    let lastW = -1;
    const relayout = () => {
      if (still) return;
      headCheck();
      measure();
      request();
    };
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
      for (const topic of topics) watch.observe(topic.el);
      scope.observe(watch);
    }
    lastW = chapter.clientWidth;
    prime();
    const topicOf = (k) => topics.find((tp) => tp.k === k) || null;
    function posFor(key) {
      const vhNow = window.innerHeight;
      const tm = /^topic-(\d)$/.exec(key);
      const first = topics[0];
      let y;
      if (key === "head") y = docTop(chapter);
      else if (tm) y = docTop(topicOf(Number(tm[1])).el) - 0.1 * vhNow;
      else if (key === "contact") y = board ? docTop(board) - 0.3 * vhNow : docTop(topics[topics.length - 1].el) + topics[topics.length - 1].el.offsetHeight - 0.5 * vhNow;
      else if (key === "open-third") {
        const it = first.items[Math.min(2, first.items.length - 1)];
        y = docTop(it.li) - 0.3 * vhNow;
      } else y = docTop(first.el) - 0.1 * vhNow;
      y = Math.max(0, y);
      if (PREVIEW_POINTS[key]) y = Math.min(y, Math.max(0, docTop(chapter) + chapter.offsetHeight - vhNow));
      return Math.min(maxScroll(), y);
    }
    function holdUpTo(act, y) {
      const tm = /^topic-(\d)$/.exec(act);
      const upto = act === "contact" ? Infinity : tm ? Number(tm[1]) : -1;
      for (const tr of tracks) {
        tr.blend = 0;
        const k = tr.kind === "topic" ? tr.topic.k : act === "contact" ? -1 : Infinity;
        tr.hold = k <= upto ? y : null;
      }
    }
    function locate(idv) {
      const key = String(idv);
      const preview = PREVIEW_POINTS[key];
      const act = preview ? preview[0] : key;
      if (!spanOf(act)) return null;
      const tm = /^topic-(\d)$/.exec(act);
      if (tm && !topicOf(Number(tm[1]))) return null;
      settleAll();
      clearFreeze();
      resetOpen();
      const first = topics[0];
      if (key === "open-third" && first) {
        const target = first.items[Math.min(2, first.items.length - 1)];
        first.items.forEach((it) => setOpen(it, it === target || still || !single && it.on, true));
      } else if (key === "all-open") {
        for (const topic of topics) for (const it of topic.items) setOpen(it, true, true);
      } else if (key === "popping" && first?.back && !still) {
        frozen = first;
      }
      measure();
      const y = posFor(key);
      frozenY = y;
      holdUpTo(act, y);
      prevY = eventY = y;
      lastEventAt = performance.now();
      render();
      return y;
    }
    const reveal = (path) => {
      const p = String(path || "");
      let y = null;
      const im = /^topics\.(\d+)\.items\.(\d+)/.exec(p);
      const tm = /^topics\.(\d+)\./.exec(p);
      if (im && topicOf(Number(im[1]))) {
        const topic = topicOf(Number(im[1])), it = topic.items[Number(im[2])];
        y = locate(`topic-${topic.k}`);
        if (it) {
          if (single && !still) {
            for (const other of topic.items) if (other !== it) setOpen(other, false, true);
          }
          setOpen(it, true, true);
          measure();
          y = Math.min(maxScroll(), Math.max(0, docTop(it.li) - 0.3 * window.innerHeight));
          for (const tr of tracks) if (tr.hold !== null) tr.hold = y;
        }
      } else if (tm && topicOf(Number(tm[1]))) {
        const topic = topicOf(Number(tm[1]));
        y = locate(`topic-${topic.k}`);
        scope.later(() => bounce(topic), 60);
      } else if (/^contact\./.test(p)) y = locate("contact");
      else y = locate("head");
      if (y !== null) {
        window.scrollTo({ top: y, behavior: "instant" });
        prevY = eventY = window.scrollY;
        render();
      }
    };
    return { reveal, refresh() {
      relayout();
    }, locate };
  }

  // components/popup-scene-topic-faq/src/index.js
  var defaults = {
    "eyebrow": "Help & answers",
    "heading": "Questions we hear a lot",
    "intro": "Sorted by topic. Tap one to jump there, or just scroll. The answers are short, we promise.",
    "topics": [
      {
        "name": "Plants & care",
        "note": "Light, water and what those yellow leaves mean.",
        "items": [
          {
            "q": "How much light does my plant actually need?",
            "a": "Every plant ships with a little card that says bright, medium or low. Bright means within a metre of a window; low means somewhere you could still read without a lamp."
          },
          {
            "q": "How often should I water?",
            "a": "Less than you think. Push a finger into the soil, and if the top two centimetres are dry, water until it runs out of the bottom. Most of ours want that every 7 to 10 days."
          },
          {
            "q": "The leaves are turning yellow. Is it dying?",
            "a": "Probably not. One or two yellow lower leaves is normal after a move. Lots at once usually means too much water. Send us a photo and we'll take a look."
          },
          {
            "q": "Do you have pet-safe plants?",
            "a": "Yes. Look for the little paw on the product card, or ask in the studio and we'll point you to the whole shelf."
          }
        ]
      },
      {
        "name": "Orders & delivery",
        "note": "Where we deliver, how plants travel and when they arrive.",
        "items": [
          {
            "q": "Where do you deliver?",
            "a": "We drive local orders ourselves on Tuesdays and Fridays, and post smaller plants anywhere in the country."
          },
          {
            "q": "How are the plants packed?",
            "a": "Pot wrapped in paper, soil held in with a card collar, the whole thing standing upright in a box that says this way up on every side."
          },
          {
            "q": "When will my order arrive?",
            "a": "Local orders come on the next delivery day. Posted orders leave on Monday or Wednesday, so they never sit in a warehouse over a weekend."
          },
          {
            "q": "Can I send a plant as a gift?",
            "a": "Of course. Add a note at checkout and we'll handwrite it on a card. Prices never go in the box."
          }
        ]
      },
      {
        "name": "Workshops",
        "note": "What happens at the big table, and what to bring.",
        "items": [
          {
            "q": "What happens at a workshop?",
            "a": "Two hours at the big table: a short talk, then you pot up or build something to take home. Tea and biscuits are included."
          },
          {
            "q": "Do I need to bring anything?",
            "a": "Just yourself. We supply tools, aprons, pots and soil. Wear something you don't mind getting a bit muddy."
          },
          {
            "q": "Can I book a private session?",
            "a": "Yes, for groups of six to twelve. Write to us with a couple of dates and we'll send back a plan."
          }
        ]
      },
      {
        "name": "Returns & refunds",
        "note": "If something isn't right, here's how we fix it.",
        "items": [
          {
            "q": "What if my plant arrives damaged?",
            "a": "Send us a photo within three days and we'll replace it or refund you, whichever you prefer."
          },
          {
            "q": "Can I return something I've changed my mind about?",
            "a": "Pots and tools can come back unused within 30 days. Living plants can't, but we're always happy to help it find a better spot."
          },
          {
            "q": "How long do refunds take?",
            "a": "We refund the same day we hear from you. Your bank may take three to five working days to show it."
          }
        ]
      }
    ],
    "contact": {
      "heading": "Didn't find it here?",
      "text": "Write to us. Someone in the studio answers, usually the same day.",
      "cta": {
        "text": "Email the studio",
        "link": "#"
      },
      "cta2": {
        "text": "Visit us",
        "link": "#"
      }
    },
    "a11y": {
      "topics": "Topics",
      "count": "{n} questions",
      "countOne": "{n} question"
    },
    "counts": {
      "other": "{n} questions",
      "one": "{n} question"
    },
    "style": {
      "paper": "#fbf5e6",
      "ink": "#1d1a17",
      "muted": "#5e574e",
      "line": "#e4d9c4",
      "line2": "#c9b99c",
      "accent": "#f2b431",
      "onAccent": "#1d1a17",
      "tile1": "#a9d3ef",
      "tile2": "#f3a489",
      "tile3": "#bdd49c",
      "tile4": "#cdb9e6",
      "slip": "#fffdf6",
      "panel": "#2c63ad",
      "onPanel": "#fffaf0",
      "draw1": "#e1533a",
      "draw2": "#2e6a4f",
      "draw3": "#f8e8c6",
      "draw4": "#b9774a",
      "draw5": "#ffd45a",
      "draw6": "#213f7a",
      "base": "#f7f4ee",
      "text": "#1d1b17",
      "subtle": "#6b665c",
      "rule": "#d9d3c7",
      "highlight": "#c2410c",
      "surface": "#ffffff"
    },
    "motion": {
      "palette": "brand",
      "density": 1,
      "radius": 18,
      "chips": true,
      "pictures": true,
      "pic0": "plant",
      "pic1": "parcel",
      "pic2": "calendar",
      "pic3": "tag",
      "single": true,
      "openFirst": true,
      "showCounts": true
    },
    "font": {
      "display": "",
      "body": ""
    }
  };
  var extras = { "sampleQuestions": ["How much light does my plant actually need?", "How often should I water?", "The leaves are turning yellow. Is it dying?", "Do you have pet-safe plants?", "Where do you deliver?", "How are the plants packed?", "When will my order arrive?", "Can I send a plant as a gift?", "What happens at a workshop?", "Do I need to bring anything?", "Can I book a private session?", "What if my plant arrives damaged?", "Can I return something I've changed my mind about?", "How long do refunds take?", "Should I repot as soon as it arrives?", "What soil do you use?", "Do plants need feeding?", "Can you look after my plants while I'm away?", "Why are there tiny flies in the soil?", "Do you sell cut flowers?", "Can I change my delivery address?", "What if nobody is home?", "Do you ship abroad?", "Is there a minimum order?", "Can I collect from the studio?", "How much is delivery?", "Are workshops good for beginners?", "Can children come?", "What if I can't make it?", "How many people are in a class?", "Is the studio step-free?", "Do you sell gift vouchers for workshops?", "Can we bring our own pots?", "Do you cover return postage?", "Can I swap a pot for a different size?", "My plant died after a month. What now?", "Can I return a gift without the receipt?", "Are sale items returnable?", "Do gift cards expire?", "Who do I talk to about a problem?"] };
  var { tagName, mount } = defineElement({
    tag: "vt-popup-scene-topic-faq",
    defaults,
    fields: [{ "path": "eyebrow", "maxLength": 28 }, { "path": "heading", "maxLength": 56, "required": true }, { "path": "intro", "maxLength": 180 }, { "path": "topics.0.name", "maxLength": 28 }, { "path": "topics.0.note", "maxLength": 120 }, { "path": "topics.0.items.0.q", "maxLength": 120, "required": true }, { "path": "topics.0.items.0.a", "maxLength": 600, "required": true }, { "path": "topics.0.items.1.q", "maxLength": 120, "required": true }, { "path": "topics.0.items.1.a", "maxLength": 600, "required": true }, { "path": "topics.0.items.2.q", "maxLength": 120, "required": true }, { "path": "topics.0.items.2.a", "maxLength": 600, "required": true }, { "path": "topics.0.items.3.q", "maxLength": 120, "required": true }, { "path": "topics.0.items.3.a", "maxLength": 600, "required": true }, { "path": "topics.1.name", "maxLength": 28 }, { "path": "topics.1.note", "maxLength": 120 }, { "path": "topics.1.items.0.q", "maxLength": 120, "required": true }, { "path": "topics.1.items.0.a", "maxLength": 600, "required": true }, { "path": "topics.1.items.1.q", "maxLength": 120, "required": true }, { "path": "topics.1.items.1.a", "maxLength": 600, "required": true }, { "path": "topics.1.items.2.q", "maxLength": 120, "required": true }, { "path": "topics.1.items.2.a", "maxLength": 600, "required": true }, { "path": "topics.1.items.3.q", "maxLength": 120, "required": true }, { "path": "topics.1.items.3.a", "maxLength": 600, "required": true }, { "path": "topics.2.name", "maxLength": 28 }, { "path": "topics.2.note", "maxLength": 120 }, { "path": "topics.2.items.0.q", "maxLength": 120, "required": true }, { "path": "topics.2.items.0.a", "maxLength": 600, "required": true }, { "path": "topics.2.items.1.q", "maxLength": 120, "required": true }, { "path": "topics.2.items.1.a", "maxLength": 600, "required": true }, { "path": "topics.2.items.2.q", "maxLength": 120, "required": true }, { "path": "topics.2.items.2.a", "maxLength": 600, "required": true }, { "path": "topics.3.name", "maxLength": 28 }, { "path": "topics.3.note", "maxLength": 120 }, { "path": "topics.3.items.0.q", "maxLength": 120, "required": true }, { "path": "topics.3.items.0.a", "maxLength": 600, "required": true }, { "path": "topics.3.items.1.q", "maxLength": 120, "required": true }, { "path": "topics.3.items.1.a", "maxLength": 600, "required": true }, { "path": "topics.3.items.2.q", "maxLength": 120, "required": true }, { "path": "topics.3.items.2.a", "maxLength": 600, "required": true }, { "path": "contact.heading", "maxLength": 48 }, { "path": "contact.text", "maxLength": 160 }, { "path": "contact.cta.text", "maxLength": 24 }, { "path": "contact.cta2.text", "maxLength": 24 }, { "path": "a11y.topics", "maxLength": 32 }, { "path": "a11y.count", "maxLength": 32 }, { "path": "a11y.countOne", "maxLength": 32 }, { "path": "counts.other", "maxLength": 24 }, { "path": "counts.one", "maxLength": 24 }],
    links: [{ "path": "contact.cta.link", "maxLength": 300 }, { "path": "contact.cta2.link", "maxLength": 300 }],
    slots: [],
    motions: [{ "path": "motion.density", "type": "range", "min": 0.6, "max": 1.4 }, { "path": "motion.radius", "type": "range", "min": 0, "max": 28 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
