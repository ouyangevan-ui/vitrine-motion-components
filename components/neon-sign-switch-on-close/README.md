# Neon sign switch-on close

A closing section with an unlit neon sign that flickers on when it comes into view.

![Neon sign switch-on close](../../screenshots/neon-sign-switch-on-close.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/bakehouse.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  NeonSignSwitchOnClose.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

Pictures are drawn in code (SVG). No photos, no AI-generated images. MIT License.

---

页面收尾挂一块没亮的霓虹招牌，进入视口时闪几下通电亮起。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
