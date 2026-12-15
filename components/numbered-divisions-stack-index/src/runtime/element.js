// Small custom-element shell shared by every component in this repo.
// A component gives: default config, a CSS string and a setup(ctx) function.
// The shell gives: a custom element with Shadow DOM, config merging, style.* colours as CSS
// variables, reduced-motion handling, image slots, and clean-up of listeners / timers / frames.
import { createScope } from './scope.js';
import { isReduced, watchReduced } from './reduced-motion.js';
import { buildSlot, assetRatioOf } from './media.js';
import { safeHref } from './links.js';
import { demoForm } from './form.js';

const copy = (value) => structuredClone(value);
const isPlain = (value) => value !== null && typeof value === 'object' && !Array.isArray(value) && !(typeof Blob === 'function' && value instanceof Blob);
export const readPath = (object, path) => path.split('.').reduce((value, key) => value?.[key], object);

// Lay `given` over `base`: missing keys take the default, wrong types fall back to the default,
// extra keys are kept. Arrays follow the given length; each item uses the default item at the same
// index (or the last one) as its template.
function fillFrom(base, given) {
  if (given === undefined || given === null) return copy(base);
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
  if (typeof base === 'string') return typeof given === 'string' ? given : String(given);
  if (typeof base === 'number') { const number = Number(given); return Number.isFinite(number) ? number : base; }
  if (typeof base === 'boolean') return Boolean(given);
  return copy(given);
}

const kebab = (name) => name.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase());

const SHELL_CSS = `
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

/**
 * spec: { tag, defaults, css, setup, fields?, slots?, links?, motions?, ranges? }
 *   fields  [{ path, maxLength }]       text is cut to maxLength characters
 *   slots   [{ path, width, height, fit }] image / video slots ({ type:'image'|'video', src, alt })
 *   links   [{ path, maxLength }]       only #anchors, /paths, ./relative, http(s), mailto: and tel: are kept
 *   motions [{ path, type, min, max }]  numeric motion.* values are clamped to min..max
 */
export function defineElement(spec) {
  const { tag, defaults, fields = [], slots = [], links = [], motions = [], css = '', setup } = spec;
  const ranges = { ...(spec.ranges || {}) };
  for (const item of motions) if (item.type === 'range' && item.path?.startsWith('motion.')) ranges[item.path.slice(7)] = [item.min, item.max];

  function normalise(given) {
    const config = fillFrom(defaults, given);
    for (const field of fields) {
      const holderPath = field.path.split('.');
      const last = holderPath.pop();
      const holder = holderPath.length ? readPath(config, holderPath.join('.')) : config;
      if (!holder || typeof holder[last] !== 'string') continue;
      const letters = Array.from(holder[last]);
      if (letters.length > field.maxLength) holder[last] = letters.slice(0, field.maxLength).join('');
    }
    if (isPlain(config.motion)) {
      for (const [name, [low, high]] of Object.entries(ranges)) {
        if (typeof config.motion[name] === 'number') config.motion[name] = Math.min(high, Math.max(low, config.motion[name]));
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
      this.attachShadow({ mode: 'open' });
    }

    set config(value) { this.#config = normalise(value); if (this.isConnected) this.restart(); }
    get config() { return copy(this.#config); }

    set reduced(value) {
      const next = value === null || value === undefined ? null : Boolean(value);
      if (next === this.#forced) return;
      this.#forced = next;
      if (this.#scope) this.restart();
    }
    get reduced() { return this.#forced; }

    connectedCallback() { if (!this.#config) this.#config = normalise(undefined); this.start(); }
    disconnectedCallback() { this.stop(); }

    start() {
      if (this.#scope || !this.#config) return;
      const scope = this.#scope = createScope();
      const config = this.#config;
      const reduced = isReduced(this.#forced);

      const sheet = document.createElement('style');
      sheet.textContent = SHELL_CSS + css;
      const root = document.createElement('div');
      root.className = 'root';
      this.shadowRoot.replaceChildren(sheet, root);
      this.toggleAttribute('data-reduced', reduced);

      // style.* colours become CSS variables on the element itself.
      const painted = [];
      if (isPlain(config.style)) {
        for (const [name, value] of Object.entries(config.style)) {
          if (typeof value !== 'string' && typeof value !== 'number') continue;
          const variable = '--' + kebab(name);
          this.style.setProperty(variable, String(value));
          painted.push(variable);
        }
      }
      scope.add(() => { for (const variable of painted) this.style.removeProperty(variable); });

      const make = (name, className, text) => {
        const node = document.createElement(name);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
      };
      const mark = (node, path) => { node.dataset.field = path; return node; };
      const text = (name, className, path) => mark(make(name, className, String(readPath(config, path) ?? '')), path);
      const href = (path) => {
        const field = links.find((item) => item.path === path);
        return safeHref(readPath(config, path), field?.maxLength ?? 2048);
      };

      this.#api = setup({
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
        replayOnReturn: () => () => {},
        ratio: (path) => { const pair = assetRatioOf(readPath(config, path), slots.find((item) => item.path === path)); return pair ? pair[0] / pair[1] : null; },
        slot: (path, options = {}) => {
          const declared = slots.find((item) => item.path === path) || null;
          return buildSlot(scope, readPath(config, path), path, { still: reduced, slot: declared, ...options });
        }
      }) || {};

      // Follow the system setting unless reduced motion was forced on or off.
      if (this.#forced === null) watchReduced(scope, () => this.restart());
    }

    stop() {
      if (!this.#scope) return;
      this.#scope.dispose();
      this.#scope = null;
      this.#api = null;
      this.shadowRoot.replaceChildren();
    }

    restart() { this.stop(); if (this.isConnected) this.start(); }

    refresh() { this.#api?.refresh?.(); }
  }

  if (!customElements.get(tag)) customElements.define(tag, Part);

  /**
   * mount(container, { config, reducedMotion, onSubmit }) → handle
   *   config         partial config, merged over the defaults
   *   reducedMotion  true / false to force, null (default) to follow the system setting
   *   onSubmit       for components with a form: async (formData) => {}; throw to show the error state.
   *                  Without it the form only plays its "sent" animation and sends nothing.
   */
  function mount(container, { config, reducedMotion = null, onSubmit = null } = {}) {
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
      get element() { return current; },
      getConfig() { return copy(content); },
      update(next) { content = normalise(next); const element = build(); current.replaceWith(element); current = element; return this; },
      refresh() { current?.refresh(); },
      setReducedMotion(value) { forced = value ?? null; current.reduced = forced; },
      destroy() { current?.remove(); current = null; }
    };
  }

  return { tagName: tag, defaults: copy(defaults), mount };
}
