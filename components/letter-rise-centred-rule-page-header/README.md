# Letter rise centred rule page header

Centred inner-page header with breadcrumbs. Letters rise from the middle outwards and a rule draws from a small diamond.

![Letter rise centred rule page header](../../screenshots/letter-rise-centred-rule-page-header.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/jeweller.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  LetterRiseCentredRulePageHeader.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

Pictures are drawn in code (SVG). No photos, no AI-generated images. MIT License.

---

居中的内页页头带面包屑。字母从中间往两边升起，细线从小菱形画开。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
