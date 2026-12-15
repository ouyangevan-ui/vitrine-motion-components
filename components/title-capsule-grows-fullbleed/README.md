# Title capsule grows fullbleed

A small picture capsule inside a heading that grows until it fills the screen.

![Title capsule grows fullbleed](../../screenshots/title-capsule-grows-fullbleed.jpg)

Open `index.html` in a browser to see it. It works offline, straight from disk.

## Use

```html
<link rel="stylesheet" href="../../fonts/journal.css"> <!-- optional demo fonts -->
<div id="section"></div>
<script src="component.js"></script>
<script>
  TitleCapsuleGrowsFullbleed.mount(document.getElementById('section'), { config: { /* your text, links, style.* colours, motion.* settings */ } });
</script>
```

Or as an ES module: `import { mount, defaults } from './src/index.js'`.

- Default content and every setting: top of [`src/index.js`](src/index.js).
- Layout and motion: [`src/effect.js`](src/effect.js).
- Shared shell (custom element, reduced motion, clean-up): [`src/runtime/`](src/runtime/).

**The demo picture is AI-generated** (an illustration we made with an image model; no real place). Replace it with your own. MIT License.

---

标题里夹着的胶囊小图随滚动长大，铺满整屏。 双击 `index.html` 即可离线查看。用法同上，默认内容和全部设置在 `src/index.js` 开头。

Want whole websites with this kind of motion? Try [Vitrine](https://buildvitrine.com).
