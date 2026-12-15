# Fold glance legal text

A legal page with a plain-language summary, tables for what and how long, and foldable full clauses.

![Fold glance legal text](../../screenshots/fold-glance-legal-text.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/streetprint.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  FoldGlanceLegalText.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

Pictures are drawn in code (SVG). No photos, no AI-generated images. MIT License.

---

法律页先给“说人话”的总结和表格，完整条款可折叠展开。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
