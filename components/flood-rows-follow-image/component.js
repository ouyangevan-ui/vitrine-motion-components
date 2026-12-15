/*! flood-rows-follow-image · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var FloodRowsFollowImage = (() => {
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

  // components/flood-rows-follow-image/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/flood-rows-follow-image/src/runtime/scope.js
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

  // components/flood-rows-follow-image/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/flood-rows-follow-image/src/runtime/media.js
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

  // components/flood-rows-follow-image/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/flood-rows-follow-image/src/runtime/form.js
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

  // components/flood-rows-follow-image/src/runtime/element.js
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

  // components/flood-rows-follow-image/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/flood-rows-follow-image/src/effect.js
  var COUNT = 5;
  var PATHS = Array.from({ length: COUNT }, (_, index) => `media.${index}`);
  var FLOATING = "(hover:hover) and (pointer:fine) and (min-width:761px)";
  var BESIDE = 28;
  var FADE = 250;
  var LEAN = 0.018;
  var STRAIGHTEN = 90;
  var SETTLE = 7;
  var two = (number) => String(number).padStart(2, "0");
  var rowAt = (config, index) => config.rows?.[index] || { title: "", text: "" };
  var css = `
.root{container-type:inline-size}
.board{--u:1vw;--gutter:clamp(18px,calc(4*var(--u)),56px);--thumb:clamp(56px,calc(9*var(--u)),96px);position:relative;isolation:isolate;padding-block:clamp(40px,calc(7*var(--u)),110px);overflow:hidden;background:var(--ground,#111317);color:var(--text,#f5f4f0)}
@supports (width:1cqw){.board{--u:1cqw}}
.head{padding:0 var(--gutter) clamp(20px,calc(3*var(--u)),44px)}
.kicker{margin:0 0 .8em;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em;color:var(--accent,#f2b84b);overflow-wrap:anywhere}
.heading{margin:0;font-size:clamp(34px,calc(6*var(--u)),104px);font-weight:800;line-height:1.04;letter-spacing:-.02em;overflow-wrap:anywhere}
.list{position:relative;margin:0;padding:0;list-style:none;border-block-end:1px solid var(--line,#3a3d44)}
.item{position:relative;border-block-start:1px solid var(--line,#3a3d44)}
.row{position:relative;isolation:isolate;overflow:hidden}
.row:focus-visible{outline:2px solid var(--ink,#14161a);outline-offset:-6px}
.sheet{display:grid;grid-template-columns:4ch minmax(0,1fr) minmax(0,30ch);align-items:center;gap:clamp(12px,calc(2*var(--u)),36px);min-block-size:calc(var(--thumb) * 1.25 + 24px);padding:clamp(10px,calc(1.1*var(--u)),20px) calc(var(--gutter) + var(--thumb) + 14px) clamp(10px,calc(1.1*var(--u)),20px) var(--gutter)}
.plain{position:relative;z-index:-2}
.no{font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.06em}
.name{margin:0;font-size:clamp(30px,calc(6.2*var(--u)),112px);font-weight:800;line-height:1.08;letter-spacing:-.02em;overflow-wrap:anywhere;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.note{margin:0;font-size:clamp(13px,calc(1*var(--u)),15px);line-height:1.5;overflow-wrap:anywhere}
.row.is-on .name{transform:translateX(clamp(8px,calc(2*var(--u)),34px))}
.flood,.flood-clip,.lit{position:absolute;inset:0}
.flood,.flood-clip{overflow:hidden;will-change:transform}
.flood{z-index:-1}
.flood-clip{transform:translateY(-100%)}
.lit{background:var(--accent,#f2b84b);color:var(--ink,#14161a);transform:translateY(100%);will-change:transform}
.slot.pic{--wide:var(--thumb);position:absolute;z-index:1;inset-inline-end:var(--gutter);inset-block-start:50%;inline-size:var(--wide);aspect-ratio:4/5;border-radius:6px;transform:translateY(-50%)}
.slot.pic.follows-asset{aspect-ratio:var(--asset-ratio);inline-size:min(var(--wide),calc(var(--wide) * 1.25 * var(--asset-ratio)))}
@media ${FLOATING}{
:host(:not([data-reduced])) .item{position:static}
:host(:not([data-reduced])) .sheet{min-block-size:0;padding-inline-end:var(--gutter)}
:host(:not([data-reduced])) .slot.pic{--wide:clamp(190px,calc(20*var(--u)),330px);inset:0 auto auto 0;z-index:2;opacity:0;transform:none;pointer-events:none;transition:opacity ${FADE}ms linear;will-change:transform,opacity}
:host(:not([data-reduced])) .slot.pic.is-on{z-index:3;opacity:1}
:host(:not([data-reduced])) .slot.pic>*{transform:scale(1.25);transition:transform .6s cubic-bezier(.2,.8,.2,1)}
:host(:not([data-reduced])) .slot.pic.is-on>*{transform:scale(1)}
}
@media (max-width:760px){
.sheet{grid-template-columns:3ch minmax(0,1fr);align-items:baseline}
.note{grid-column:2}
}
@container (max-width:760px){
.sheet{grid-template-columns:3ch minmax(0,1fr);align-items:baseline}
.note{grid-column:2}
}
`;
  function setup({ root, config, scope, reduced, motion, make, text, slot }) {
    const board = make("section", "board"), list = make("ul", "list");
    if (config.label || config.heading) {
      const head = make("div", "head");
      if (config.label) head.append(text("p", "kicker", "label"));
      if (config.heading) head.append(text("h2", "heading", "heading"));
      board.append(head);
    }
    const sheet = (index, number, extraClass) => {
      const box = make("div", `sheet ${extraClass}`), note = text("p", "note", `rows.${index}.text`);
      box.append(make("span", "no", two(number)), text("h3", "name", `rows.${index}.title`), note);
      return { box, note };
    };
    const rows = [];
    PATHS.forEach((path, index) => {
      const entry = rowAt(config, index);
      if (!entry.title && !entry.text) return;
      const line = make("li", "item"), row = make("div", `row row-${index + 1}`), pic = slot(path, { className: "pic" });
      const plain = sheet(index, rows.length + 1, "plain");
      row.append(plain.box);
      line.append(row, pic);
      list.append(line);
      rows.push({ path, index, entry, order: rows.length, line, row, pic, note: plain.note, from: 0, to: 0, wantFrom: 0, wantTo: 0, hover: false, focus: false, shown: false, on: false });
    });
    board.append(list);
    root.append(board);
    if (reduced || !rows.length) return {};
    for (const item of rows) {
      const flood = make("div", "flood"), clip = make("div", "flood-clip"), lit = sheet(item.index, item.order + 1, "lit").box;
      flood.setAttribute("aria-hidden", "true");
      clip.append(lit);
      flood.append(clip);
      item.row.append(flood);
      item.row.tabIndex = 0;
      Object.assign(item, { flood, clip, lit });
    }
    const drawFlood = (item) => {
      item.flood.style.transform = `translateY(${(item.from * 100).toFixed(3)}%)`;
      item.clip.style.transform = `translateY(${((item.to - 1 - item.from) * 100).toFixed(3)}%)`;
      item.lit.style.transform = `translateY(${((1 - item.to) * 100).toFixed(3)}%)`;
    };
    const floating = window.matchMedia(FLOATING);
    const spot = { x: 0, y: 0, lean: 0, wantX: 0, wantY: 0, clientX: 0, clientY: 0, anchored: -1, goneAt: -Infinity };
    let active = -1, stopLoop = null;
    const aim = () => {
      const pic = rows[Math.max(0, active)].pic, wide = pic.offsetWidth, tall = pic.offsetHeight;
      const roomX = Math.max(0, list.clientWidth - wide), roomY = Math.max(0, list.clientHeight - tall);
      if (spot.anchored > -1) {
        const held = rows[spot.anchored];
        spot.wantX = held.note.offsetLeft - BESIDE - wide;
        spot.wantY = held.row.offsetTop + held.row.offsetHeight / 2 - tall / 2;
      } else {
        const box = list.getBoundingClientRect(), x = spot.clientX - box.left, right = x + BESIDE;
        spot.wantX = right + wide <= list.clientWidth ? right : x - BESIDE - wide;
        spot.wantY = spot.clientY - box.top - tall / 2;
      }
      spot.wantX = clamp(spot.wantX, 0, roomX);
      spot.wantY = clamp(spot.wantY, 0, roomY);
    };
    const put = () => {
      const place = `translate3d(${spot.x.toFixed(1)}px,${spot.y.toFixed(1)}px,0) rotate(${spot.lean.toFixed(2)}deg)`;
      for (const item of rows) item.pic.style.transform = place;
    };
    const jump = () => {
      aim();
      spot.x = spot.wantX;
      spot.y = spot.wantY;
      spot.lean = 0;
      put();
    };
    const floodHalf = motion.flood * 1e3 / SETTLE, followHalf = motion.follow * 1e3 / SETTLE;
    const tick = (_, delta) => {
      let busy = false;
      for (const item of rows) {
        if (item.from === item.wantFrom && item.to === item.wantTo) continue;
        item.from = approach(item.from, item.wantFrom, delta, floodHalf);
        item.to = approach(item.to, item.wantTo, delta, floodHalf);
        if (Math.abs(item.from - item.wantFrom) < 1e-3) item.from = item.wantFrom;
        if (Math.abs(item.to - item.wantTo) < 1e-3) item.to = item.wantTo;
        drawFlood(item);
        busy = true;
      }
      if (active > -1 && floating.matches) {
        aim();
        const before = spot.x;
        spot.x = approach(spot.x, spot.wantX, delta, followHalf);
        spot.y = approach(spot.y, spot.wantY, delta, followHalf);
        const sideways = (spot.x - before) / Math.max(delta, 1) * 1e3;
        spot.lean = approach(spot.lean, clamp(sideways * LEAN, -motion.tilt, motion.tilt), delta, STRAIGHTEN);
        const settled = Math.abs(spot.x - spot.wantX) < 0.3 && Math.abs(spot.y - spot.wantY) < 0.3 && Math.abs(spot.lean) < 0.05;
        if (settled) {
          spot.x = spot.wantX;
          spot.y = spot.wantY;
          spot.lean = 0;
        } else busy = true;
        put();
      }
      if (!busy) {
        stopLoop?.();
        stopLoop = null;
      }
    };
    const wake = () => {
      stopLoop ??= scope.loop(tick);
    };
    const light = (order) => {
      if (order === active) return;
      if (active > -1) rows[active].pic.classList.remove("is-on");
      active = order;
      if (order < 0) {
        spot.goneAt = performance.now();
        return;
      }
      rows[order].pic.classList.add("is-on");
      if (floating.matches && performance.now() - spot.goneAt > FADE) jump();
      spot.goneAt = Infinity;
      wake();
    };
    const choose = () => {
      const named = rows.find((item) => item.shown), pointed = rows.find((item) => item.hover);
      const held = named || pointed || rows.find((item) => item.focus);
      spot.anchored = held && (named || !pointed) ? held.order : -1;
      light(held ? held.order : -1);
      if (held) wake();
    };
    const sync = (item, side) => {
      const want = item.hover || item.focus || item.shown;
      if (want === item.on) return;
      item.on = want;
      if (want) {
        if (item.to - item.from < 2e-3) item.from = item.to = side;
        item.wantFrom = 0;
        item.wantTo = 1;
      } else item.wantFrom = item.wantTo = side;
      item.row.classList.toggle("is-on", want);
      wake();
    };
    const dismiss = (keep) => {
      for (const item of rows) if (item.shown && item !== keep) {
        item.shown = false;
        sync(item, 1);
      }
    };
    const point = (event) => {
      spot.clientX = event.clientX;
      spot.clientY = event.clientY;
    };
    const halfOf = (item, event) => {
      const box = item.row.getBoundingClientRect();
      return event.clientY < box.top + box.height / 2 ? 0 : 1;
    };
    const orderOf = (node) => rows.findIndex((item) => item.row === node);
    let tapped = false;
    for (const item of rows) {
      scope.listen(item.line, "pointerenter", (event) => {
        if (event.pointerType === "touch") return;
        point(event);
        item.hover = true;
        sync(item, halfOf(item, event));
        choose();
      });
      scope.listen(item.line, "pointerleave", (event) => {
        if (!item.hover) return;
        item.hover = false;
        sync(item, halfOf(item, event));
        choose();
      });
      scope.listen(item.row, "pointerdown", (event) => {
        tapped = event.pointerType === "touch";
      });
      scope.listen(item.row, "focus", (event) => {
        if (!tapped && !item.row.matches(":focus-visible")) return;
        item.focus = true;
        dismiss();
        sync(item, orderOf(event.relatedTarget) > item.order ? 1 : 0);
        choose();
      });
      scope.listen(item.row, "blur", (event) => {
        if (!item.focus) return;
        const next = orderOf(event.relatedTarget);
        item.focus = false;
        sync(item, next > -1 && next < item.order ? 0 : 1);
        choose();
      });
    }
    scope.listen(list, "pointermove", (event) => {
      if (event.pointerType === "touch") return;
      point(event);
      if (rows.some((item) => item.shown)) {
        dismiss();
        choose();
      }
      if (active > -1) wake();
    });
    scope.listen(window, "scroll", () => {
      if (active > -1 && spot.anchored < 0) wake();
    }, { passive: true });
    const sizes = new ResizeObserver(() => {
      if (active > -1) wake();
    });
    sizes.observe(list);
    scope.observe(sizes);
    scope.listen(floating, "change", () => {
      if (!floating.matches) {
        for (const item of rows) item.pic.style.transform = "";
        return;
      }
      if (active > -1) {
        jump();
        wake();
      }
    });
    return {
      refresh() {
        if (active > -1) wake();
      },
      reveal(path) {
        const item = rows.find((entry) => entry.path === path);
        if (!item) return;
        item.row.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
        dismiss(item);
        item.shown = true;
        sync(item, 0);
        choose();
        if (floating.matches) jump();
      }
    };
  }

  // components/flood-rows-follow-image/src/index.js
  var defaults = {
    "label": "What we do",
    "heading": "Services",
    "rows": [
      {
        "title": "Brand identity",
        "text": "Names, marks and the small rules that keep them consistent everywhere they show up."
      },
      {
        "title": "Websites",
        "text": "Fast, careful sites with motion that earns its place."
      },
      {
        "title": "Packaging",
        "text": "Boxes, labels and sleeves that look as good on a shelf as in a photo."
      },
      {
        "title": "Campaigns",
        "text": "Launch pages, posters and short films built around one clear idea."
      },
      {
        "title": "Art direction",
        "text": "Shoots, sets and picture choices for teams who want a steady look."
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22496%22%20cy%3D%22580%22%20r%3D%22272%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.88%22%2F%3E%3Crect%20x%3D%2296%22%20y%3D%22200%22%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2232%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%229.6%22%20transform%3D%22rotate(-8%20160%20350)%22%2F%3E%3Cpath%20d%3D%22M0%20860%20C%20240%20740%2C%20480%20980%2C%20800%20820%20L%20800%201000%20L%200%201000%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22544%22%20cy%3D%22580%22%20r%3D%22272%22%20fill%3D%22%2314161a%22%20opacity%3D%22.88%22%2F%3E%3Crect%20x%3D%2296%22%20y%3D%22250%22%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2232%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%229.6%22%20transform%3D%22rotate(-3%20160%20350)%22%2F%3E%3Cpath%20d%3D%22M0%20860%20C%20240%20740%2C%20480%20980%2C%20800%20820%20L%20800%201000%20L%200%201000%20Z%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22592%22%20cy%3D%22580%22%20r%3D%22272%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.88%22%2F%3E%3Crect%20x%3D%2296%22%20y%3D%22200%22%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2232%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%229.6%22%20transform%3D%22rotate(2%20160%20350)%22%2F%3E%3Cpath%20d%3D%22M0%20860%20C%20240%20740%2C%20480%20980%2C%20800%20820%20L%20800%201000%20L%200%201000%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22496%22%20cy%3D%22580%22%20r%3D%22272%22%20fill%3D%22%23111317%22%20opacity%3D%22.88%22%2F%3E%3Crect%20x%3D%2296%22%20y%3D%22250%22%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2232%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%229.6%22%20transform%3D%22rotate(7%20160%20350)%22%2F%3E%3Cpath%20d%3D%22M0%20860%20C%20240%20740%2C%20480%20980%2C%20800%20820%20L%20800%201000%20L%200%201000%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22800%22%20height%3D%221000%22%20viewBox%3D%220%200%20800%201000%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22544%22%20cy%3D%22580%22%20r%3D%22272%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.88%22%2F%3E%3Crect%20x%3D%2296%22%20y%3D%22200%22%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2232%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%229.6%22%20transform%3D%22rotate(12%20160%20350)%22%2F%3E%3Cpath%20d%3D%22M0%20860%20C%20240%20740%2C%20480%20980%2C%20800%20820%20L%20800%201000%20L%200%201000%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Crect%20width%3D%22800%22%20height%3D%221000%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#111317",
      "text": "#f5f4f0",
      "accent": "#f2b84b",
      "ink": "#14161a",
      "line": "#3a3d44"
    },
    "motion": {
      "flood": 0.45,
      "follow": 0.5,
      "tilt": 10
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-flood-rows-follow-image",
    defaults,
    fields: [{ "path": "label", "maxLength": 60 }, { "path": "heading", "maxLength": 40 }, { "path": "rows.0.title", "maxLength": 48 }, { "path": "rows.0.text", "maxLength": 160 }, { "path": "rows.1.title", "maxLength": 48 }, { "path": "rows.1.text", "maxLength": 160 }, { "path": "rows.2.title", "maxLength": 48 }, { "path": "rows.2.text", "maxLength": 160 }, { "path": "rows.3.title", "maxLength": 48 }, { "path": "rows.3.text", "maxLength": 160 }, { "path": "rows.4.title", "maxLength": 48 }, { "path": "rows.4.text", "maxLength": 160 }],
    links: [],
    slots: [{ "path": "media.0", "width": 800, "height": 1e3, "fit": "cover", "resize": true }, { "path": "media.1", "width": 800, "height": 1e3, "fit": "cover", "resize": true }, { "path": "media.2", "width": 800, "height": 1e3, "fit": "cover", "resize": true }, { "path": "media.3", "width": 800, "height": 1e3, "fit": "cover", "resize": true }, { "path": "media.4", "width": 800, "height": 1e3, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.flood", "type": "range", "min": 0.15, "max": 1.5 }, { "path": "motion.follow", "type": "range", "min": 0.1, "max": 2 }, { "path": "motion.tilt", "type": "range", "min": 0, "max": 20 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
