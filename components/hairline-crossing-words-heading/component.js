/*! hairline-crossing-words-heading · MIT License · part of Vitrine open components · https://buildvitrine.com */
var __vtScriptUrl = (document.currentScript && document.currentScript.src) || location.href;
var HairlineCrossingWordsHeading = (() => {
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

  // components/hairline-crossing-words-heading/src/index.js
  var index_exports = {};
  __export(index_exports, {
    defaults: () => defaults,
    mount: () => mount,
    tagName: () => tagName
  });

  // components/hairline-crossing-words-heading/src/runtime/scope.js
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

  // components/hairline-crossing-words-heading/src/runtime/reduced-motion.js
  var QUERY = "(prefers-reduced-motion: reduce)";
  var systemReduced = () => typeof matchMedia === "function" && matchMedia(QUERY).matches;
  var isReduced = (override = null) => override === null || override === void 0 ? systemReduced() : Boolean(override);
  function watchReduced(scope, onChange) {
    if (typeof matchMedia !== "function") return () => {
    };
    const list = matchMedia(QUERY);
    return scope.listen(list, "change", () => onChange(list.matches));
  }

  // components/hairline-crossing-words-heading/src/runtime/media.js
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

  // components/hairline-crossing-words-heading/src/runtime/links.js
  var SAFE_START = /^(?:#|\/(?!\/)|\.\.?\/|https?:\/\/|mailto:|tel:)/i;
  var CONTROL = /[\u0000-\u001f\u007f]/;
  function safeHref(value, maxLength = 2048) {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > maxLength || CONTROL.test(text)) return "";
    return SAFE_START.test(text) ? text : "";
  }

  // components/hairline-crossing-words-heading/src/runtime/form.js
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

  // components/hairline-crossing-words-heading/src/runtime/element.js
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

  // components/hairline-crossing-words-heading/src/runtime/in-view.js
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

  // components/hairline-crossing-words-heading/src/runtime/tween.js
  function animate(scope, element, keyframes, options) {
    const anim = element.animate(keyframes, { fill: "both", ...options });
    scope.animation(anim);
    return anim;
  }

  // components/hairline-crossing-words-heading/src/effect.js
  var PATHS = ["media.0", "media.1", "media.2"];
  var LEAD = 0.1;
  var STEP = 0.12;
  var CARD = 0.9;
  var ZOOM = 1.3;
  var NOTE = 0.6;
  var SHRINK = 0.5;
  var GLIDE = "cubic-bezier(.22,1,.36,1)";
  var DRAW = "cubic-bezier(.65,0,.35,1)";
  var CJK = /[⺀-鿿가-힯豈-﫿＀-￯]/;
  var css = `
.block{--u:1vw;container-type:inline-size;background:var(--ground,#f4f3ef);color:var(--ink,#141414)}
@supports (width:1cqw){.block{--u:1cqw}}
.inner{padding:clamp(56px,calc(8*var(--u)),128px) clamp(20px,calc(4*var(--u)),64px)}
.title{margin:0;font-weight:inherit;text-align:center}
.win{display:block;overflow:hidden;overflow:clip}
.win.open{overflow:visible}
.word{display:block;text-wrap:balance;overflow-wrap:anywhere}
.win.up{font-family:Georgia,"Iowan Old Style","Palatino Linotype",Palatino,"Times New Roman","Songti SC",SimSun,serif;font-style:italic;font-weight:400;
  font-size:calc(clamp(36px,calc(10.5*var(--u)),150px)*var(--fit,1));line-height:1.2;letter-spacing:-.01em;color:var(--upper,#3a3833)}
.win.up.plain{font-style:normal}
.win.down{font-size:calc(clamp(28px,calc(7.4*var(--u)),108px)*var(--fit,1));font-weight:800;line-height:1.02;letter-spacing:-.02em;
  padding-block-end:.2em;margin-block-end:-.2em}
.rule{display:block;block-size:1px;background:var(--line,#9c9a92)}
.text{max-inline-size:36em;margin:clamp(18px,calc(2.2*var(--u)),32px) auto 0;font-size:clamp(14px,calc(1.2*var(--u)),17px);line-height:1.6;text-align:center;overflow-wrap:anywhere}
.cards{--lanes:3;display:grid;grid-template-columns:repeat(var(--lanes),minmax(0,440px));justify-content:center;align-items:start;
  gap:clamp(16px,calc(2.4*var(--u)),36px);margin-block-start:clamp(40px,calc(6*var(--u)),96px)}
.card{margin:0;min-inline-size:0}
.card .slot.pic{inline-size:100%}
.card .slot.pic:not(.follows-asset){aspect-ratio:4/5}
.card .slot.pic.follows-asset{inline-size:min(100%,calc(var(--asset-ratio) * 70vh));margin-inline:auto}
.name{margin:clamp(10px,calc(1.2*var(--u)),16px) 0 0;font-size:clamp(14px,calc(1.1*var(--u)),17px);font-weight:700;letter-spacing:.02em;line-height:1.3;overflow-wrap:anywhere}
.note{margin:4px 0 0;font-size:clamp(13px,calc(.95*var(--u)),15px);line-height:1.5;overflow-wrap:anywhere}
`;
  function setup({ host, root, config, scope, reduced, motion, make, text, slot }) {
    const block = make("section", "block"), inner = make("div", "inner");
    const title = make("h2", "title"), rule = make("span", "rule");
    const upWin = config.upper ? make("span", "win up") : null, downWin = config.lower ? make("span", "win down") : null;
    const up = upWin ? text("span", "word", "upper") : null, down = downWin ? text("span", "word", "lower") : null;
    if (up) {
      if (CJK.test(config.upper)) upWin.classList.add("plain");
      upWin.append(up);
      title.append(upWin);
    }
    title.append(rule);
    if (down) {
      downWin.append(down);
      title.append(downWin);
    }
    const note = config.text ? text("p", "text", "text") : null;
    inner.append(title);
    if (note) inner.append(note);
    const count = Math.round(Math.min(PATHS.length, Math.max(1, motion.count)));
    const cards = make("div", "cards");
    const deck = PATHS.slice(0, count).map((path, index) => {
      const card = make("figure", `card c${index + 1}`), picture = slot(path, { className: "pic" });
      card.append(picture);
      const item = config.items?.[index] || {};
      if (item.title || item.text) {
        const caption = make("figcaption", "caption");
        if (item.title) caption.append(text("h3", "name", `items.${index}.title`));
        if (item.text) caption.append(text("p", "note", `items.${index}.text`));
        card.append(caption);
      }
      cards.append(card);
      return { card, media: picture.querySelector("img,video"), index, anims: [], launched: false };
    });
    inner.append(cards);
    block.append(inner);
    root.append(block);
    const pen = document.createElement("canvas").getContext("2d");
    const widest = (node) => {
      const style = getComputedStyle(node), spacing = parseFloat(style.letterSpacing) || 0;
      pen.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      let most = 0;
      for (const token of node.textContent.split(/\s+/)) {
        if (!token) continue;
        for (const part of CJK.test(token) ? Array.from(token) : [token]) most = Math.max(most, pen.measureText(part).width + spacing * Array.from(part).length);
      }
      return most;
    };
    let lanes = 1;
    const lay = () => {
      const W = block.clientWidth;
      if (!W) return;
      lanes = W < 720 ? 1 : count;
      cards.style.setProperty("--lanes", String(lanes));
      const room = title.clientWidth * 0.98;
      for (const [win, word] of [[upWin, up], [downWin, down]]) {
        if (!word) continue;
        win.style.setProperty("--fit", "1");
        const most = widest(word);
        if (most > room) win.style.setProperty("--fit", Math.max(SHRINK, Math.floor(room / most * 1e3) / 1e3).toFixed(3));
      }
    };
    lay();
    let known = block.clientWidth, queued = false;
    const sizes = new ResizeObserver(() => {
      if (queued) return;
      queued = true;
      scope.frame(() => {
        queued = false;
        if (block.clientWidth === known) return;
        known = block.clientWidth;
        lay();
      });
    });
    sizes.observe(block);
    scope.observe(sizes);
    const refresh = () => {
      known = block.clientWidth;
      lay();
    };
    const open = () => upWin?.classList.add("open");
    if (reduced) {
      open();
      return { refresh };
    }
    const rise = motion.rise * 1e3, lag = motion.lag * 1e3, line = motion.line * 1e3;
    const hold = (node, frames, duration, easing) => {
      const anim = animate(scope, node, frames, { duration, easing });
      anim.pause();
      return anim;
    };
    const head = [[hold(rule, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], line, DRAW), 0]];
    if (up) head.push([hold(up, [{ transform: "translateY(calc(100% + .25em))" }, { transform: "translateY(0)" }], rise, GLIDE), LEAD * 1e3, open]);
    if (down) head.push([hold(down, [{ transform: "translateY(calc(-100% - .25em))" }, { transform: "translateY(0)" }], rise, GLIDE), LEAD * 1e3 + lag]);
    if (note) head.push([hold(note, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], NOTE * 1e3, GLIDE), LEAD * 1e3 + lag + rise * 0.5]);
    for (const entry of deck) {
      entry.anims.push(hold(entry.card, [{ opacity: 0, transform: "translateY(40px)" }, { opacity: 1, transform: "translateY(0)" }], CARD * 1e3, GLIDE));
      if (entry.media) entry.anims.push(hold(entry.media, [{ transform: "scale(1.08)" }, { transform: "scale(1)" }], ZOOM * 1e3, GLIDE));
    }
    let live = head.length + deck.reduce((sum, entry) => sum + entry.anims.length, 0);
    const state = (value) => {
      host.dataset.state = value;
    };
    scope.add(() => {
      delete host.dataset.state;
    });
    const run = (anim, delay, after) => {
      if (anim.playState === "idle") return;
      anim.effect.updateTiming({ delay: Math.max(0, delay) });
      anim.play();
      anim.finished.then(() => {
        anim.cancel();
        after?.();
        if (--live === 0) state("done");
      }, () => {
      });
    };
    let readyAt = null;
    const launch = (entry) => {
      if (entry.launched || readyAt === null) return;
      entry.launched = true;
      const wait = Math.max(0, readyAt - performance.now()) + entry.index % lanes * STEP * 1e3;
      for (const anim of entry.anims) run(anim, wait);
    };
    const start = () => {
      if (readyAt !== null) return;
      state("running");
      readyAt = performance.now() + LEAD * 1e3 + lag + rise * 0.6;
      for (const [anim, delay, after] of head) run(anim, delay, after);
      for (const entry of deck) if (entry.seen) launch(entry);
    };
    for (const entry of deck) whenInView(scope, entry.card, { amount: 0.15, enter: () => {
      entry.seen = true;
      launch(entry);
    } });
    whenInView(scope, title, { amount: 0.01, margin: "0px 0px -15% 0px", enter: start });
    state("waiting");
    return {
      refresh,
      reveal(path) {
        for (const [anim] of head) anim.cancel();
        for (const entry of deck) {
          entry.launched = true;
          for (const anim of entry.anims) anim.cancel();
        }
        readyAt ??= performance.now();
        open();
        state("done");
        const box = root.querySelector(`[data-media-path="${path}"]`);
        (box?.closest(".card") || box)?.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      }
    };
  }

  // components/hairline-crossing-words-heading/src/index.js
  var defaults = {
    "upper": "Slow",
    "lower": "MADE",
    "text": "Furniture built one piece at a time, from timber we can trace back to the forest.",
    "items": [
      {
        "title": "Oak",
        "text": "Dense, honest and darker with age."
      },
      {
        "title": "Ash",
        "text": "Pale, springy and light on its feet."
      },
      {
        "title": "Walnut",
        "text": "Rich grain for the pieces you keep longest."
      }
    ],
    "media": [
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%221200%22%20viewBox%3D%220%200%20960%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22%23c79a62%22%20%2F%3E%3Cpath%20d%3D%22M%200%200%20C%2048%20360%2C%20-38.4%20720%2C%2019.2%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%2073.8%200%20C%20121.8%20360%2C%2035.4%20720%2C%2093%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20147.7%200%20C%20195.7%20360%2C%20109.3%20720%2C%20166.9%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20221.5%200%20C%20269.5%20360%2C%20183.1%20720%2C%20240.7%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20295.4%200%20C%20343.4%20360%2C%20257%20720%2C%20314.6%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20369.2%200%20C%20417.2%20360%2C%20330.8%20720%2C%20388.4%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20443.1%200%20C%20491.1%20360%2C%20404.7%20720%2C%20462.3%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20516.9%200%20C%20564.9%20360%2C%20478.5%20720%2C%20536.1%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20590.8%200%20C%20638.8%20360%2C%20552.4%20720%2C%20610%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20664.6%200%20C%20712.6%20360%2C%20626.2%20720%2C%20683.8%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20738.5%200%20C%20786.5%20360%2C%20700.1%20720%2C%20757.7%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20812.3%200%20C%20860.3%20360%2C%20773.9%20720%2C%20831.5%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20886.2%200%20C%20934.2%20360%2C%20847.8%20720%2C%20905.4%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20960%200%20C%201008%20360%2C%20921.6%20720%2C%20979.2%201200%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22576%22%20cy%3D%22540%22%20rx%3D%2248%22%20ry%3D%2296%22%20fill%3D%22none%22%20stroke%3D%22%23a97c45%22%20stroke-width%3D%229.6%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%221200%22%20viewBox%3D%220%200%20960%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22%23e6d3b0%22%20%2F%3E%3Cpath%20d%3D%22M%200%200%20C%2048%20360%2C%20-38.4%20720%2C%2019.2%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%2073.8%200%20C%20121.8%20360%2C%2035.4%20720%2C%2093%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20147.7%200%20C%20195.7%20360%2C%20109.3%20720%2C%20166.9%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20221.5%200%20C%20269.5%20360%2C%20183.1%20720%2C%20240.7%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20295.4%200%20C%20343.4%20360%2C%20257%20720%2C%20314.6%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20369.2%200%20C%20417.2%20360%2C%20330.8%20720%2C%20388.4%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20443.1%200%20C%20491.1%20360%2C%20404.7%20720%2C%20462.3%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20516.9%200%20C%20564.9%20360%2C%20478.5%20720%2C%20536.1%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20590.8%200%20C%20638.8%20360%2C%20552.4%20720%2C%20610%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20664.6%200%20C%20712.6%20360%2C%20626.2%20720%2C%20683.8%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20738.5%200%20C%20786.5%20360%2C%20700.1%20720%2C%20757.7%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20812.3%200%20C%20860.3%20360%2C%20773.9%20720%2C%20831.5%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20886.2%200%20C%20934.2%20360%2C%20847.8%20720%2C%20905.4%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20960%200%20C%201008%20360%2C%20921.6%20720%2C%20979.2%201200%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22576%22%20cy%3D%22540%22%20rx%3D%2248%22%20ry%3D%2296%22%20fill%3D%22none%22%20stroke%3D%22%23cdb68d%22%20stroke-width%3D%229.6%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      },
      {
        "type": "image",
        "src": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%221200%22%20viewBox%3D%220%200%20960%201200%22%3E%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22960%22%20height%3D%221200%22%20fill%3D%22%236b4430%22%20%2F%3E%3Cpath%20d%3D%22M%200%200%20C%2048%20360%2C%20-38.4%20720%2C%2019.2%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%2073.8%200%20C%20121.8%20360%2C%2035.4%20720%2C%2093%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20147.7%200%20C%20195.7%20360%2C%20109.3%20720%2C%20166.9%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20221.5%200%20C%20269.5%20360%2C%20183.1%20720%2C%20240.7%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20295.4%200%20C%20343.4%20360%2C%20257%20720%2C%20314.6%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20369.2%200%20C%20417.2%20360%2C%20330.8%20720%2C%20388.4%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20443.1%200%20C%20491.1%20360%2C%20404.7%20720%2C%20462.3%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20516.9%200%20C%20564.9%20360%2C%20478.5%20720%2C%20536.1%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20590.8%200%20C%20638.8%20360%2C%20552.4%20720%2C%20610%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20664.6%200%20C%20712.6%20360%2C%20626.2%20720%2C%20683.8%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20738.5%200%20C%20786.5%20360%2C%20700.1%20720%2C%20757.7%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20812.3%200%20C%20860.3%20360%2C%20773.9%20720%2C%20831.5%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2215.4%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20886.2%200%20C%20934.2%20360%2C%20847.8%20720%2C%20905.4%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%227.7%22%20fill%3D%22none%22%2F%3E%3Cpath%20d%3D%22M%20960%200%20C%201008%20360%2C%20921.6%20720%2C%20979.2%201200%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%2211.5%22%20fill%3D%22none%22%2F%3E%3Cellipse%20cx%3D%22576%22%20cy%3D%22540%22%20rx%3D%2248%22%20ry%3D%2296%22%20fill%3D%22none%22%20stroke%3D%22%234f3020%22%20stroke-width%3D%229.6%22%2F%3E%3C%2Fsvg%3E",
        "fitMode": "cover",
        "focalX": 50,
        "focalY": 50
      }
    ],
    "style": {
      "ground": "#f4f3ef",
      "ink": "#141414",
      "upper": "#3a3833",
      "line": "#9c9a92"
    },
    "motion": {
      "rise": 0.75,
      "lag": 0.15,
      "line": 0.9,
      "count": 3
    }
  };
  var extras = {};
  var { tagName, mount } = defineElement({
    tag: "vt-hairline-crossing-words-heading",
    defaults,
    fields: [{ "path": "upper", "maxLength": 40 }, { "path": "lower", "maxLength": 40, "required": true }, { "path": "text", "maxLength": 160 }, { "path": "items.0.title", "maxLength": 40 }, { "path": "items.0.text", "maxLength": 100 }, { "path": "items.1.title", "maxLength": 40 }, { "path": "items.1.text", "maxLength": 100 }, { "path": "items.2.title", "maxLength": 40 }, { "path": "items.2.text", "maxLength": 100 }],
    links: [],
    slots: [{ "path": "media.0", "width": 960, "height": 1200, "fit": "cover", "resize": true }, { "path": "media.1", "width": 960, "height": 1200, "fit": "cover", "resize": true }, { "path": "media.2", "width": 960, "height": 1200, "fit": "cover", "resize": true }],
    motions: [{ "path": "motion.rise", "type": "range", "min": 0.3, "max": 2.5 }, { "path": "motion.lag", "type": "range", "min": 0, "max": 0.8 }, { "path": "motion.line", "type": "range", "min": 0.2, "max": 3 }, { "path": "motion.count", "type": "range", "min": 1, "max": 3 }],
    ranges: {},
    css,
    setup: (ctx) => setup({ ...ctx, ...extras })
  });
  return __toCommonJS(index_exports);
})();
