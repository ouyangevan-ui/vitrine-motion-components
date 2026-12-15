# Squash slant heading entrance

A heavy heading whose letters spring back from squashed and slanted, one after another, with the scroll.

![Squash slant heading entrance](../../screenshots/squash-slant-heading-entrance.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/jeweller.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  SquashSlantHeadingEntrance.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

Demo pictures are 3D renders made by the Vitrine team (Blender / three.js), in `media/`; other pictures are drawn in code. No stock photos, no AI-generated images. MIT License.

---

粗大标题的字母随滚动一个接一个从压扁倾斜回到原位。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
