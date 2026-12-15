/*! stacked-notes-ticker · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var StackedNotesTicker = (() => {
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

  // components/stacked-notes-ticker/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/stacked-notes-ticker/src/runtime/scope.js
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

  // components/stacked-notes-ticker/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/stacked-notes-ticker/src/runtime/media.js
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

  // components/stacked-notes-ticker/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/stacked-notes-ticker/src/runtime/form.js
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

  // components/stacked-notes-ticker/src/runtime/element.js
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

  // components/stacked-notes-ticker/src/runtime/in-view.js
  function whenInView(scope, element, { amount = 0.2, once = true, margin = "0px", enter, leave } = {}) {
    let inside = false;
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const now = entry.isIntersecting && entry.intersectionRatio >= Math.min(amount, 0.999);
        if (now === inside) continue;
        inside = now;
        if (now) {
          enter?.(entry);
          if (once) stop();
        } else leave?.(entry);
      }
    }, { threshold: [0, amount], rootMargin: margin });
    watcher.observe(element);
    const stop = scope.observe(watcher);
    return { get inside() {
      return inside;
    }, stop };
  }

  // components/stacked-notes-ticker/src/effect.js
  var NOTES = 6;
  var PATHS = ["media.0", ...Array.from({ length: NOTES }, (_, index) => `media.${index + 1}`)];
  var SLIM = 720;
  var GAP = 8;
  var ENTER = 24;
  var SHRINK = 0.96;
  var FIRST = 600;
  var clamp = (value, low, high, fallback) => Number.isFinite(value) ? Math.min(high, Math.max(low, value)) : fallback;
  var css = `
.board{container-type:inline-size;background:var(--shade,#101114);color:var(--text,#17181b)}

.stage{--u:1vw;--edge:clamp(18px,calc(4*var(--u)),56px);position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;column-gap:clamp(24px,calc(4*var(--u)),64px);
  padding:var(--edge);overflow:hidden;overflow:clip;min-block-size:clamp(420px,calc(56.25*var(--u)),100vh);min-block-size:clamp(420px,calc(56.25*var(--u)),100svh)}
@supports (width:1cqw){.stage{--u:1cqw}}
.is-slim .stage{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;align-items:start;row-gap:24px;min-block-size:clamp(480px,calc(130*var(--u)),100vh);min-block-size:clamp(480px,calc(130*var(--u)),100svh)}
.back{position:absolute;inset:0}
.back>.slot.pic{position:absolute;inset:0;inline-size:100%;block-size:100%}
.shade{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(0,0,0,0) 40%,var(--shade,#101114));opacity:.78;pointer-events:none}
.is-slim .shade{background:linear-gradient(to bottom,var(--shade,#101114),rgba(0,0,0,0) 34%,rgba(0,0,0,0) 56%,var(--shade,#101114))}
.copy{position:relative;grid-column:1;display:grid;gap:clamp(8px,calc(1*var(--u)),14px);max-inline-size:min(100%,36em);color:var(--light,#f7f6f2)}
.is-slim .copy{grid-row:1}
.label{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);font-weight:600;letter-spacing:.1em;color:var(--accent,#e0573b);overflow-wrap:anywhere}
.heading{margin:0;font-size:clamp(28px,calc(4.4*var(--u)),64px);font-weight:700;line-height:1.06;letter-spacing:-.02em;overflow-wrap:anywhere;text-wrap:balance}
.is-slim .heading{font-size:clamp(26px,calc(8*var(--u)),40px)}

.feed{position:relative;grid-column:2;display:grid;justify-items:end;gap:10px;inline-size:clamp(240px,calc(22*var(--u)),320px)}
.is-slim .feed{grid-row:3;grid-column:1;inline-size:auto;justify-items:stretch}
.is-slim .toggle{justify-self:end}
.toggle{display:inline-flex;align-items:center;gap:6px;margin:0;padding:5px 11px;border:1px solid var(--line,#d9d6cf);border-radius:99em;background:var(--card,#f7f6f2);color:var(--text,#17181b);font:inherit;font-size:11px;font-weight:600;letter-spacing:.08em;line-height:1.2;cursor:pointer}
.toggle>[aria-hidden="true"]{display:none}
.toggle::before{content:"";inline-size:6px;block-size:6px;border-radius:50%;background:var(--accent,#e0573b)}
.toggle[data-state="paused"]::before{border-radius:1px;background:currentColor}
.list{position:relative;inline-size:100%;block-size:calc(var(--rows,3)*var(--pitch,72px) - ${GAP}px);margin:0;padding:0;list-style:none}
.note{position:absolute;inset:auto 0 0 0;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;column-gap:12px;min-block-size:var(--card,auto);padding:10px 14px 10px 16px;
  border:1px solid var(--line,#d9d6cf);border-radius:10px;background:var(--card,#f7f6f2);transform-origin:50% 100%;
  transform:translate(var(--x,0px),calc(var(--k,0)*-1*var(--pitch,72px))) scale(var(--s,1));opacity:var(--o,1);
  transition:transform var(--shift,.5s) cubic-bezier(.22,.8,.25,1),opacity var(--shift,.5s) linear}
.note::before{content:"";position:absolute;inset:12px auto 12px -1px;inline-size:3px;border-radius:0 2px 2px 0;background:var(--accent,#e0573b)}
.note.is-snap{transition:none}
.note.is-off,.note.is-off *{pointer-events:none}
.face{position:relative;inline-size:40px;block-size:40px;border-radius:50%;overflow:hidden;overflow:clip}
.face>.slot.avatar{position:absolute;inset:0;inline-size:100%;block-size:100%;border-radius:50%}
.who{display:grid;gap:3px;min-inline-size:0}
.name{margin:0;font-size:13px;font-weight:650;line-height:1.25;overflow-wrap:anywhere}
.line{margin:0;font-size:12px;line-height:1.35;overflow-wrap:anywhere}

.is-still .feed{position:static;inline-size:auto;padding:clamp(18px,4vw,40px) clamp(18px,4vw,56px)}
.is-still .list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:12px;block-size:auto}
.is-still .note{position:relative;inset:auto;transform:none;opacity:1;transition:none}
`;
  function setup({ root, config, scope, reduced, motion, make, text, slot }) {
    const every = clamp(Number(motion.every), 1, 6, 2.4), shift = clamp(Number(motion.shift), 0.2, 1.2, 0.5);
    const show = Math.round(clamp(Number(motion.show), 2, 4, 3)), trail = clamp(Number(motion.trail), 0.3, 0.9, 0.7);
    const board = make("section", "board"), stage = make("div", "stage"), back = make("div", "back"), shade = make("i", "shade");
    shade.setAttribute("aria-hidden", "true");
    back.append(slot("media.0", { className: "pic" }));
    stage.append(back, shade);
    if (config.label || config.heading) {
      const copy2 = make("div", "copy");
      if (config.label) copy2.append(text("p", "label", "label"));
      if (config.heading) copy2.append(text("h2", "heading", "heading"));
      stage.append(copy2);
    }
    const feed = make("div", "feed"), list = make("ul", "list"), notes = [];
    for (let index = 0; index < NOTES; index++) {
      const entry = config.notes?.[index];
      if (!entry?.name) continue;
      const order = notes.length, box = make("li", `note n${order + 1}`), face = make("span", "face"), who = make("div", "who");
      const pic = slot(`media.${index + 1}`, { className: "avatar" });
      face.append(pic);
      who.append(text("p", "name", `notes.${index}.name`));
      if (entry.line) who.append(text("p", "line", `notes.${index}.line`));
      box.append(face, who);
      list.append(box);
      notes.push({ order, box, pic, path: `media.${index + 1}` });
    }
    feed.append(list);
    board.append(stage);
    root.append(board);
    const count = notes.length;
    if (reduced || !count) {
      board.classList.add("is-still");
      if (count) board.append(feed);
      return {};
    }
    const toggle = make("button", "toggle");
    toggle.type = "button";
    const saying = { running: make("span", "", "Pause"), paused: make("span", "", "Play") };
    toggle.append(saying.running, saying.paused);
    feed.append(toggle);
    stage.append(feed);
    board.style.setProperty("--shift", shift + "s");
    let slim = false, rows = Math.min(show, count), head = -1, paused = false, hovering = false, focused = false, visible = false, timer = null;
    const slotOf = (order) => (head - order + count) % count;
    const put = (note, k) => {
      const shown = k < rows, leaving = k === rows && count > rows;
      const level = shown ? rows > 1 ? 1 - trail * k / (rows - 1) : 1 : 0;
      note.box.style.setProperty("--k", String(shown || leaving ? k : 0));
      note.box.style.setProperty("--x", shown || leaving ? "0px" : ENTER + "px");
      note.box.style.setProperty("--o", level.toFixed(3));
      note.box.style.setProperty("--s", leaving ? String(SHRINK) : "1");
      note.box.classList.toggle("is-off", !shown);
    };
    const settle = () => {
      for (const note of notes) {
        note.box.classList.add("is-snap");
        put(note, slotOf(note.order));
      }
      void list.offsetHeight;
      for (const note of notes) if (slotOf(note.order) <= rows) note.box.classList.remove("is-snap");
    };
    const advance = () => {
      head = (head + 1) % count;
      for (const note of notes) {
        const k = slotOf(note.order);
        if (k === 0) {
          note.box.classList.add("is-snap");
          put(note, rows + 1);
          void note.box.offsetHeight;
          note.box.classList.remove("is-snap");
          put(note, 0);
        } else {
          if (k > rows) note.box.classList.add("is-snap");
          put(note, k);
        }
      }
    };
    const measure = () => {
      slim = root.clientWidth < SLIM;
      board.classList.toggle("is-slim", slim);
      rows = Math.min(show, slim ? 2 : 4, count);
      if (head < 0) head = rows - 1;
      list.style.removeProperty("--card");
      let tall = 0;
      for (const note of notes) tall = Math.max(tall, note.box.offsetHeight);
      list.style.setProperty("--card", tall + "px");
      list.style.setProperty("--pitch", tall + GAP + "px");
      list.style.setProperty("--rows", String(rows));
      settle();
    };
    const picked = () => notes.some((note) => note.pic.classList.contains("is-picked"));
    const tick = () => {
      timer = null;
      if (!visible || count <= rows) return;
      if (!paused && !hovering && !focused && !picked()) advance();
      timer = scope.later(tick, every * 1e3);
    };
    whenInView(scope, stage, {
      amount: 0.25,
      once: false,
      enter() {
        visible = true;
        if (!timer) timer = scope.later(tick, FIRST);
      },
      leave() {
        visible = false;
        timer?.();
        timer = null;
      }
    });
    const showState = () => {
      toggle.dataset.state = paused ? "paused" : "running";
      toggle.setAttribute("aria-pressed", String(paused));
      saying.running.setAttribute("aria-hidden", String(paused));
      saying.paused.setAttribute("aria-hidden", String(!paused));
    };
    scope.listen(toggle, "click", () => {
      paused = !paused;
      showState();
    });
    scope.listen(feed, "pointerenter", (event) => {
      if (event.pointerType === "mouse") hovering = true;
    });
    scope.listen(feed, "pointerleave", () => {
      hovering = false;
    });
    scope.listen(feed, "focusin", () => {
      focused = true;
    });
    scope.listen(feed, "focusout", () => {
      focused = false;
    });
    showState();
    measure();
    let width = root.clientWidth;
    const sizes = new ResizeObserver(() => scope.frame(() => {
      if (root.clientWidth === width) return;
      width = root.clientWidth;
      measure();
    }));
    sizes.observe(root);
    scope.observe(sizes);
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
      if (scope.alive) measure();
    });
    return {
      refresh() {
        width = root.clientWidth;
        measure();
      },
      reveal(path) {
        const note = notes.find((item) => item.path === path);
        if (note) {
          head = note.order;
          settle();
        }
        stage.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      }
    };
  }

  // components/stacked-notes-ticker/src/index.js
  var defaults = {
    "label": "Live from the bakery",
    "heading": "Fresh out of the oven",
    "notes": [
      {
        "name": "Sourdough",
        "line": "Twelve loaves just came out. Still warm."
      },
      {
        "name": "Cardamom buns",
        "line": "Second tray of the morning is ready."
      },
      {
        "name": "Baguettes",
        "line": "Last batch before lunch."
      },
      {
        "name": "Rye",
        "line": "Dark rye is back on the shelf."
      },
      {
        "name": "Croissants",
        "line": "Almond ones are going fast."
      },
      {
        "name": "Focaccia",
        "line": "Rosemary and sea salt, cut to order."
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221600%22%20height%3D%22900%22%20viewBox%3D%220%200%201600%20900%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22400%22%20cy%3D%22324%22%20r%3D%22144%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20594%20C%20352%20468%2C%20672%20522%2C%20960%20576%20S%201408%20486.00000000000006%2C%201600%20540%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20720%20C%20480%20630%2C%20960%20810%2C%201600%20684%20L%201600%20900%20L%200%20900%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%20800%20900%20C%20832%20828%2C%20927.9999999999999%20774%2C%20992%20738%22%20stroke%3D%22%23f2b84b%22%20stroke-width%3D%2222.5%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221600%22%20height%3D%22900%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23c5d3cc%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%234f7d6b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%2314161a%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%2314161a%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23c5d3cc%22%20stroke%3D%22%2314161a%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23c5d3cc%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23ece9e1%22%20stroke%3D%22%233b3a36%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%23111317%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%239fb7e8%22%20stroke%3D%22%23111317%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23f0c3b0%22%20stroke%3D%22%232b1c17%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%231c2312%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23d9d27a%22%20stroke%3D%22%231c2312%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22160%22%20height%3D%22160%22%20viewBox%3D%220%200%20160%20160%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f2b84b%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23e0603a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23g)%22%2F%3E%3Crect%20y%3D%22112%22%20width%3D%22160%22%20height%3D%2248%22%20fill%3D%22%232a2e36%22%20opacity%3D%22.35%22%2F%3E%3Cpath%20d%3D%22M%2054.400000000000006%2048%20L%2080%2048%20C%2083.2%2064%2C%20102.4%2073.60000000000001%2C%2099.2%2096%20C%2096%20112%2C%2083.2%20118.4%2C%2067.2%20118.4%20C%2051.2%20118.4%2C%2038.400000000000006%20112%2C%2035.2%2096%20C%2032%2073.60000000000001%2C%2051.2%2064%2C%2054.400000000000006%2048%20Z%22%20fill%3D%22%232a2e36%22%2F%3E%3Cpath%20d%3D%22M%2096%20102.4%20L%20134.4%20102.4%20C%20132.79999999999998%20115.19999999999999%2C%20124.80000000000001%20120%2C%20115.19999999999999%20120%20C%20105.60000000000001%20120%2C%2097.6%20115.19999999999999%2C%2096%20102.4%20Z%22%20fill%3D%22%23f2b84b%22%20stroke%3D%22%232a2e36%22%20stroke-width%3D%221.6%22%2F%3E%3Ccircle%20cx%3D%22124.80000000000001%22%20cy%3D%2238.4%22%20r%3D%2216%22%20fill%3D%22%23f2b84b%22%20opacity%3D%22.7%22%2F%3E%3Crect%20width%3D%22160%22%20height%3D%22160%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "shade": "#101114",
      "card": "#f7f6f2",
      "text": "#17181b",
      "light": "#f7f6f2",
      "accent": "#e0573b",
      "line": "#d9d6cf"
    },
    "motion": {
      "every": 2.4,
      "shift": 0.5,
      "show": 3,
      "trail": 0.7
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-stacked-notes-ticker",
    defaults,
    fields: [{ "path": "label", "maxLength": 40 }, { "path": "heading", "maxLength": 60 }, { "path": "notes.0.name", "maxLength": 32 }, { "path": "notes.0.line", "maxLength": 64 }, { "path": "notes.1.name", "maxLength": 32 }, { "path": "notes.1.line", "maxLength": 64 }, { "path": "notes.2.name", "maxLength": 32 }, { "path": "notes.2.line", "maxLength": 64 }, { "path": "notes.3.name", "maxLength": 32 }, { "path": "notes.3.line", "maxLength": 64 }, { "path": "notes.4.name", "maxLength": 32 }, { "path": "notes.4.line", "maxLength": 64 }, { "path": "notes.5.name", "maxLength": 32 }, { "path": "notes.5.line", "maxLength": 64 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1600, "height": 900, "fit": "cover" }, { "path": "media.1", "width": 160, "height": 160, "fit": "cover" }, { "path": "media.2", "width": 160, "height": 160, "fit": "cover" }, { "path": "media.3", "width": 160, "height": 160, "fit": "cover" }, { "path": "media.4", "width": 160, "height": 160, "fit": "cover" }, { "path": "media.5", "width": 160, "height": 160, "fit": "cover" }, { "path": "media.6", "width": 160, "height": 160, "fit": "cover" }],
    motions: [{ "path": "motion.every", "type": "range", "min": 1, "max": 6 }, { "path": "motion.shift", "type": "range", "min": 0.2, "max": 1.2 }, { "path": "motion.show", "type": "range", "min": 2, "max": 4 }, { "path": "motion.trail", "type": "range", "min": 0.3, "max": 0.9 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
