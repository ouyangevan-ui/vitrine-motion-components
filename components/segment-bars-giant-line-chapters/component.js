/*! segment-bars-giant-line-chapters · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var SegmentBarsGiantLineChapters = (() => {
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

  // components/segment-bars-giant-line-chapters/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/segment-bars-giant-line-chapters/src/runtime/scope.js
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

  // components/segment-bars-giant-line-chapters/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/segment-bars-giant-line-chapters/src/runtime/media.js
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

  // components/segment-bars-giant-line-chapters/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/segment-bars-giant-line-chapters/src/runtime/form.js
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

  // components/segment-bars-giant-line-chapters/src/runtime/element.js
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

  // components/segment-bars-giant-line-chapters/src/runtime/ease.js
  var clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  var approach = (current, target, deltaMs, halfLife) => halfLife <= 0 ? target : target + (current - target) * 0.5 ** (deltaMs / halfLife);

  // components/segment-bars-giant-line-chapters/src/runtime/scroll-progress.js
  function follow(scope, element, read, apply, smooth) {
    let target = 0, shown = -1, queued = false, stopLoop = null, stopped = false;
    const emit = (value) => {
      if (value === shown) return;
      shown = value;
      apply(value);
    };
    const chase = () => {
      if (stopLoop) return;
      stopLoop = scope.loop((_, delta) => {
        const next = approach(shown < 0 ? target : shown, target, delta, smooth);
        if (Math.abs(next - target) < 5e-4) {
          emit(target);
          stopLoop?.();
          stopLoop = null;
        } else emit(next);
      });
    };
    const measure = () => {
      queued = false;
      if (stopped) return;
      target = read();
      if (smooth > 0 && shown >= 0) chase();
      else emit(target);
    };
    const request = () => {
      if (queued || stopped) return;
      queued = true;
      scope.frame(measure);
    };
    const offScroll = scope.listen(window, "scroll", request, { passive: true });
    const offResize = scope.listen(window, "resize", request);
    const sizeWatch = new ResizeObserver(request);
    sizeWatch.observe(element);
    const offSize = scope.observe(sizeWatch);
    measure();
    return {
      get value() {
        return shown < 0 ? target : shown;
      },
      refresh() {
        target = read();
        shown = -1;
        emit(target);
      },
      stop() {
        stopped = true;
        offScroll();
        offResize();
        offSize();
        stopLoop?.();
        stopLoop = null;
      }
    };
  }
  function pinProgress(scope, track, apply, { smooth = 0, stage = null } = {}) {
    const read = () => {
      const box = track.getBoundingClientRect();
      const travel = box.height - (stage ? stage.offsetHeight : window.innerHeight);
      if (travel <= 0) return box.top <= 0 ? 1 : 0;
      return clamp(-box.top / travel);
    };
    return follow(scope, track, read, apply, smooth);
  }

  // components/segment-bars-giant-line-chapters/src/effect.js
  var PATHS = ["media.0", "media.1", "media.2", "media.3"];
  var NARROW = 700;
  var LEAD = 0.05;
  var css = `
.track,.flat{--pad:clamp(16px,4vw,56px);--u:1vw;color:var(--text,#f3f1ea)}
.track{position:relative;block-size:calc((1 + var(--len,5.2))*100vh)}
.track.is-short{block-size:100vh}
.stage{position:sticky;inset-block-start:0;block-size:100vh;overflow:hidden;overflow:clip;background:var(--ground,#121417);container-type:inline-size}
@supports (height:100svh){
.track{block-size:calc((1 + var(--len,5.2))*100svh)}
.track.is-short,.stage{block-size:100svh}
}
@supports (width:1cqw){.stage{--u:1cqw}}
.pane{position:absolute;inset:0;overflow:hidden;overflow:clip}
.pane.is-off{visibility:hidden}
.pane::after{content:"";position:absolute;inset:0;background:var(--ground,#121417);opacity:.55;pointer-events:none}
.pane::before{content:"";position:absolute;inset-block:0;inset-inline-start:0;z-index:1;inline-size:2px;background:var(--accent,#f0a95b);pointer-events:none}
.pane.is-in::before{opacity:0}
.pane .slot{position:absolute;inset:0}
.pane .slot.is-picked{z-index:1}
.top{position:absolute;inset:0 0 auto;display:grid;gap:clamp(10px,1.8vh,18px);padding:clamp(16px,3.4vh,34px) var(--pad) 0;pointer-events:none}
.label{margin:0;font-size:clamp(12px,calc(.95*var(--u)),14px);letter-spacing:.1em;overflow-wrap:anywhere}
.bars{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:clamp(6px,calc(.8*var(--u)),12px);margin:0;padding:0;list-style:none}
.seg{display:grid;gap:.7em;min-inline-size:0;font-size:clamp(11px,calc(.9*var(--u)),13px)}
.rail{display:block;block-size:2px;background:var(--line,#4a4f58)}
.rail i{display:block;block-size:100%;background:var(--accent,#f0a95b);transform:scaleX(0);transform-origin:0 50%}
.who{display:flex;gap:.7em;min-inline-size:0;margin:0;opacity:.5;transition:opacity .3s}
.seg.is-on .who{opacity:1}
.seg.is-on .no{color:var(--accent,#f0a95b)}
.no{font-variant-numeric:tabular-nums}
.name{min-inline-size:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tape{position:absolute;inset-inline-start:0;inset-block-start:calc(52% - .5em);display:flex;gap:calc(46*var(--u));font-size:min(calc(11*var(--u)),30vh);font-weight:800;line-height:1;letter-spacing:-.03em;white-space:nowrap;pointer-events:none}
.is-slim .tape{font-size:min(calc(19*var(--u)),22vh)}
.run{position:relative;flex:none;margin:0}
.tag{position:absolute;inset-block-end:calc(100% + 14px);inset-inline-start:.04em;padding:.4em .9em;border:1px solid currentColor;border-radius:99em;font-size:clamp(12px,calc(1*var(--u)),15px);font-weight:500;line-height:1.2;letter-spacing:.04em}
.big{display:block}
.notes{position:absolute;inset:auto auto clamp(18px,4.5vh,48px) var(--pad);display:grid;inline-size:min(30em,calc(100% - 2*var(--pad)));pointer-events:none}
.note{grid-area:1/1;align-self:end;margin:0;font-size:clamp(14px,calc(1.15*var(--u)),17px);line-height:1.6;overflow-wrap:anywhere;opacity:0;transition:opacity .3s}
.note.is-on{opacity:1}
.flat{display:grid;gap:clamp(28px,5vw,64px);padding:clamp(40px,7vw,96px) var(--pad);background:var(--ground,#121417)}
.part{display:grid;gap:12px}
.flat .slot{aspect-ratio:16/9;border-radius:6px}
.flat .who,.flat .note{opacity:1}
.flat .who{font-size:13px}
.flat .no{color:var(--accent,#f0a95b)}
.flat .big{margin:0;font-size:clamp(28px,6vw,72px);font-weight:800;line-height:1.12;letter-spacing:-.02em;overflow-wrap:anywhere}
.flat .note{grid-area:auto;align-self:auto;max-inline-size:40em}
`;
  var two = (number) => String(number).padStart(2, "0");
  function setup({ root, config, scope, reduced, motion, make, text, slot }) {
    const given = (Array.isArray(config.chapters) ? config.chapters : []).slice(0, PATHS.length).map((entry, index) => ({ name: entry?.name || "", line: entry?.line || "", text: entry?.text || "", path: PATHS[index], key: `chapters.${index}`, lineKey: `chapters.${index}.line` }));
    const chapters = given.filter((entry) => entry.line.trim());
    if (!chapters.length) chapters.push({ ...given[0], path: PATHS[0], key: "chapters.0", line: given[0]?.name || "…", lineKey: given[0]?.name ? "chapters.0.name" : "" });
    const label = config.label ? text("p", "label", "label") : null;
    const named = (className, entry) => text("span", className, `${entry.key}.name`);
    const lineOf = (entry, name = "span") => entry.lineKey ? text(name, "big", entry.lineKey) : make(name, "big", entry.line);
    const whoOf = (entry, index) => {
      const who = make("p", "who");
      who.append(make("span", "no", two(index + 1)));
      if (entry.name) who.append(named("name", entry));
      return who;
    };
    if (reduced) {
      const flat = make("section", "flat");
      if (label) flat.append(label);
      chapters.forEach((entry, index) => {
        const part = make("article", "part");
        part.append(slot(entry.path), whoOf(entry, index), lineOf(entry, "p"));
        if (entry.text) part.append(text("p", "note", `${entry.key}.text`));
        flat.append(part);
      });
      root.append(flat);
      return {};
    }
    const track = make("section", "track"), stage = make("div", "stage"), top = make("div", "top"), bars = make("ol", "bars"), tape = make("div", "tape"), notes = make("div", "notes");
    const parts = chapters.map((entry, index) => {
      const pane = make("div", "pane"), picture = slot(entry.path), run = make("p", "run"), seg = make("li", "seg"), rail = make("span", "rail"), fill = make("i");
      pane.append(picture);
      if (entry.name) run.append(named("tag", entry));
      run.append(lineOf(entry));
      rail.append(fill);
      seg.append(rail, whoOf(entry, index));
      const note = entry.text ? text("p", "note", `${entry.key}.text`) : null;
      stage.append(pane);
      tape.append(run);
      bars.append(seg);
      if (note) notes.append(note);
      return { pane, picture, run, seg, fill, note, path: entry.path, edge: -1 };
    });
    if (label) top.append(label);
    top.append(bars);
    stage.append(top, tape, notes);
    track.append(stage);
    track.style.setProperty("--len", String(motion.length * parts.length));
    root.append(track);
    let geo = null, progress = 0, current = -1;
    const lay = () => {
      const wide = stage.clientWidth;
      if (!wide) return;
      track.classList.toggle("is-slim", wide < NARROW);
      tape.style.transform = "none";
      const origin = tape.getBoundingClientRect().left, pad = parseFloat(getComputedStyle(top).paddingLeft) || 0;
      const starts = parts.map((part) => part.run.getBoundingClientRect().left - origin), last = parts[parts.length - 1].run.getBoundingClientRect().width;
      const travel = starts[starts.length - 1] + Math.max(0, last - (wide - 2 * pad));
      const bounds = starts.map((start, index) => index ? Math.max(0, start - (wide / 2 - pad)) : 0);
      bounds.push(travel);
      geo = { wide, pad, starts, travel, bounds };
      for (const part of parts) part.edge = -1;
      track.classList.toggle("is-short", travel < 1);
    };
    const render = () => {
      if (!geo) return;
      const offset = geo.travel * progress, lead = geo.wide * LEAD;
      tape.style.transform = `translateX(${(geo.pad - offset).toFixed(2)}px)`;
      let now = 0;
      parts.forEach((part, index) => {
        const edge = index ? clamp(geo.pad + geo.starts[index] - offset - lead, 0, geo.wide) : 0;
        if (edge !== part.edge) {
          part.edge = edge;
          part.pane.style.transform = `translateX(${edge.toFixed(2)}px)`;
          part.picture.style.transform = `translateX(${(-edge * motion.shift).toFixed(2)}px)`;
          part.pane.classList.toggle("is-off", edge >= geo.wide);
          part.pane.classList.toggle("is-in", edge <= 0);
        }
        const from = geo.bounds[index], span = geo.bounds[index + 1] - from;
        if (offset >= from) now = index;
        part.fill.style.transform = `scaleX(${(span > 0 ? clamp((offset - from) / span) : offset >= from ? 1 : 0).toFixed(4)})`;
      });
      if (now === current) return;
      current = now;
      parts.forEach((part, index) => {
        part.seg.classList.toggle("is-on", index === now);
        part.note?.classList.toggle("is-on", index === now);
      });
    };
    lay();
    const pin = pinProgress(scope, track, (value) => {
      progress = value;
      render();
    }, { stage });
    let known = `${stage.clientWidth}×${stage.clientHeight}`, queued = false;
    const sizes = new ResizeObserver(() => {
      if (queued) return;
      queued = true;
      scope.frame(() => {
        queued = false;
        const now = `${stage.clientWidth}×${stage.clientHeight}`;
        if (now === known) return;
        known = now;
        lay();
        pin.refresh();
        render();
      });
    });
    sizes.observe(stage);
    scope.observe(sizes);
    return {
      refresh() {
        known = `${stage.clientWidth}×${stage.clientHeight}`;
        lay();
        pin.refresh();
        render();
      },
      reveal(path) {
        const index = parts.findIndex((part) => part.path === path);
        if (index < 0 || !geo) return;
        const want = index ? geo.starts[index] + Math.max(0, geo.pad - geo.wide * LEAD) + 1 : 0, share = geo.travel > 0 ? clamp(want / geo.travel) : 0;
        window.scrollTo({ top: Math.ceil(track.getBoundingClientRect().top + window.scrollY + (track.offsetHeight - stage.offsetHeight) * share), behavior: "instant" });
        pin.refresh();
      }
    };
  }

  // components/segment-bars-giant-line-chapters/src/index.js
  var defaults = {
    "label": "How we work",
    "chapters": [
      {
        "name": "Listen",
        "line": "We start by listening",
        "text": "A long first conversation about what you sell, who buys it and what has to change."
      },
      {
        "name": "Sketch",
        "line": "Then we sketch, fast",
        "text": "Rough directions you can react to in the first week, not the fifth."
      },
      {
        "name": "Build",
        "line": "We build it properly",
        "text": "Copy, pictures, motion and the small details, all made to last."
      },
      {
        "name": "Launch",
        "line": "And we stay for launch",
        "text": "We ship, test on real phones and stay around for the first few weeks."
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221200%22%20viewBox%3D%220%200%201920%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23ece9e1%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23b9a37a%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221056%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23ece9e1%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20422.4%20624%2C%20806.4%20696%2C%201152%20768%20S%201689.6%20648%2C%201920%20720%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%233b3a36%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20576%20840%2C%201152%201080%2C%201920%20912%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%233b3a36%22%2F%3E%3Cpath%20d%3D%22M%20960%201200%20C%20998.4000000000001%201104%2C%201113.6%201032%2C%201190.4%20983.9999999999999%22%20stroke%3D%22%23ece9e1%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221200%22%20viewBox%3D%220%200%201920%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%239fb7e8%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%233d4f9e%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22480%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%239fb7e8%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20422.4%20624%2C%20806.4%20696%2C%201152%20768%20S%201689.6%20648%2C%201920%20720%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20576%20840%2C%201152%201080%2C%201920%20912%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%23111317%22%2F%3E%3Cpath%20d%3D%22M%20960%201200%20C%20998.4000000000001%201104%2C%201113.6%201032%2C%201190.4%20983.9999999999999%22%20stroke%3D%22%239fb7e8%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221200%22%20viewBox%3D%220%200%201920%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23f0c3b0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23c4573f%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%22768%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23f0c3b0%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20422.4%20624%2C%20806.4%20696%2C%201152%20768%20S%201689.6%20648%2C%201920%20720%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20576%20840%2C%201152%201080%2C%201920%20912%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%232b1c17%22%2F%3E%3Cpath%20d%3D%22M%20960%201200%20C%20998.4000000000001%201104%2C%201113.6%201032%2C%201190.4%20983.9999999999999%22%20stroke%3D%22%23f0c3b0%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221920%22%20height%3D%221200%22%20viewBox%3D%220%200%201920%201200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23d9d27a%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%235f7a2b%22%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%22s%22%20cx%3D%22.3%22%20cy%3D%22.25%22%20r%3D%22.9%22%3E%3Cstop%20offset%3D%220%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%22.35%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23fff%22%20stop-opacity%3D%220%22%2F%3E%3C%2FradialGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23g)%22%2F%3E%3Ccircle%20cx%3D%221056%22%20cy%3D%22432%22%20r%3D%22192%22%20fill%3D%22%23d9d27a%22%20opacity%3D%22.9%22%2F%3E%3Cpath%20d%3D%22M0%20792%20C%20422.4%20624%2C%20806.4%20696%2C%201152%20768%20S%201689.6%20648%2C%201920%20720%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%20opacity%3D%22.55%22%2F%3E%3Cpath%20d%3D%22M0%20960%20C%20576%20840%2C%201152%201080%2C%201920%20912%20L%201920%201200%20L%200%201200%20Z%22%20fill%3D%22%231c2312%22%2F%3E%3Cpath%20d%3D%22M%20960%201200%20C%20998.4000000000001%201104%2C%201113.6%201032%2C%201190.4%20983.9999999999999%22%20stroke%3D%22%23d9d27a%22%20stroke-width%3D%2230%22%20fill%3D%22none%22%20stroke-linecap%3D%22round%22%20opacity%3D%22.8%22%2F%3E%3Crect%20width%3D%221920%22%20height%3D%221200%22%20fill%3D%22url(%23s)%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#121417",
      "text": "#f3f1ea",
      "accent": "#f0a95b",
      "line": "#4a4f58"
    },
    "motion": {
      "length": 1.3,
      "shift": 0.6
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-segment-bars-giant-line-chapters",
    defaults,
    fields: [{ "path": "label", "maxLength": 40 }, { "path": "chapters.0.name", "maxLength": 20 }, { "path": "chapters.0.line", "maxLength": 60 }, { "path": "chapters.0.text", "maxLength": 100 }, { "path": "chapters.1.name", "maxLength": 20 }, { "path": "chapters.1.line", "maxLength": 60 }, { "path": "chapters.1.text", "maxLength": 100 }, { "path": "chapters.2.name", "maxLength": 20 }, { "path": "chapters.2.line", "maxLength": 60 }, { "path": "chapters.2.text", "maxLength": 100 }, { "path": "chapters.3.name", "maxLength": 20 }, { "path": "chapters.3.line", "maxLength": 60 }, { "path": "chapters.3.text", "maxLength": 100 }],
    links: [],
    slots: [{ "path": "media.0", "width": 1920, "height": 1200, "fit": "cover" }, { "path": "media.1", "width": 1920, "height": 1200, "fit": "cover" }, { "path": "media.2", "width": 1920, "height": 1200, "fit": "cover" }, { "path": "media.3", "width": 1920, "height": 1200, "fit": "cover" }],
    motions: [{ "path": "motion.length", "type": "range", "min": 0.7, "max": 3 }, { "path": "motion.shift", "type": "range", "min": 0, "max": 0.9 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
