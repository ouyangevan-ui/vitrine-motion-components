# Vitrine 动效组件

27 个带滚动和交互动效的网页段落，MIT 许可证，可免费商用。
纯 HTML / CSS / JavaScript：不用框架、不用动画库、不发网络请求。
直接双击 `components/<名字>/index.html` 就能离线看到效果。

> 想要整站都是这种动效、而且帮你做好？试试 **[Vitrine](https://buildvitrine.com)**。

## 特点

- 每个组件是一个自带 Shadow DOM 的自定义元素，样式不会和你的页面互相影响。
- 遵守系统的“减少动态”设置：所有内容直接摆在最终位置，不动。
- 从 390 像素宽的手机到宽屏都能用。
- 图都是代码画的（内联 SVG 图形和渐变）。仓库里**没有照片，也没有 AI 生成的图片**。
- 演示用的字体都是开源字体（SIL Open Font License 1.1），见 [THIRD-PARTY.md](THIRD-PARTY.md)。

## 怎么用

把组件文件夹复制过去，然后：

```html
<link rel="stylesheet" href="fonts/guesthouse.css"> <!-- 可选：演示用的字体搭配 -->
<div id="faq"></div>
<script src="components/sliding-thread-faq-accordion/component.js"></script>
<script>
  SlidingThreadFaqAccordion.mount(document.getElementById('faq'), {
    config: { heading: 'Before you visit', style: { accent: '#2f6b4f' } }
  });
</script>
```

- `config` 会盖在默认配置上。完整的默认配置在每个组件 `src/index.js` 的开头：文字、链接、`style`（颜色）、`motion`（时长和开关）。
- `reducedMotion: true | false` 强制开 / 关减少动态（默认跟随系统）。
- 表单：传 `onSubmit: async (formData) => { ... }`，自己决定数据发到哪里；抛出错误就显示失败状态。不传时只播放“已发送”动画，什么都不发。
- `mount()` 返回 `{ element, update(config), setReducedMotion(value), destroy() }`。
- 字体：组件读取页面上的 `--site-font-display`、`--site-font-body`、`--site-font-serif`、`--site-font-mono`，没有就用系统字体。

用打包工具的话，`src/` 里是 ES 模块（`import { mount } from './components/<名字>/src/index.js'`）。改了 `src/` 想重新生成 `component.js`：`npm install`，再 `npm run build`。

## 组件一览

### 列表与菜单

**[滑线问答](components/sliding-thread-faq-accordion/)** · `sliding-thread-faq-accordion`  
安静的常见问题。竖轨上的线头滑到打开的那一条，强调色细线画过，答案逐行升起。

<img src="screenshots/sliding-thread-faq-accordion.jpg" alt="滑线问答" width="720">

**[引线价目单](components/ruled-leader-price-list/)** · `ruled-leader-price-list`  
分组价目单，名字和价格之间是引线。先画线再逐行出现，悬停只染这一行。

<img src="screenshots/ruled-leader-price-list.jpg" alt="引线价目单" width="720">

**[擦字菜单](components/title-wipe-course-menu/)** · `title-wipe-course-menu`  
靠字体撑场的菜单。段名和菜名一笔擦出，分段目录粘住并跟着阅读位置亮起。

<img src="screenshots/title-wipe-course-menu.jpg" alt="擦字菜单" width="720">

**[泛色列表](components/flood-rows-follow-image/)** · `flood-rows-follow-image`  
大字服务列表。指针从哪边进，强调色就从哪边铺满这一行，配图跟着指针走。

<img src="screenshots/flood-rows-follow-image.jpg" alt="泛色列表" width="720">

**[撕页活动日程](components/tear-leaf-event-schedule/)** · `tear-leaf-event-schedule`  
按月分组的课程和活动。墙历随滚动一页页撕走，悬停时票根拉开。

<img src="screenshots/tear-leaf-event-schedule.jpg" alt="撕页活动日程" width="720">

### 画廊

**[卡纸灯箱图集](components/mat-zoom-lightbox-gallery/)** · `mat-zoom-lightbox-gallery`  
卡纸上的照片格，可按类别筛选；灯箱从缩略图原位放大，手机上往下划关闭。

<img src="screenshots/mat-zoom-lightbox-gallery.jpg" alt="卡纸灯箱图集" width="720">

**[光圈看片台](components/iris-stage-contact-sheet-gallery/)** · `iris-stage-contact-sheet-gallery`  
左边大图、右边胶片小样。换片时六叶光圈拧合再张开，红笔圈出当前那张。

<img src="screenshots/iris-stage-contact-sheet-gallery.jpg" alt="光圈看片台" width="720">

**[墙签作品翻看](components/labelled-works-turnover-viewer/)** · `labelled-works-turnover-viewer`  
深色作品墙，每件带墙签。点一件，它从墙上取下、翻身放大看细节。

<img src="screenshots/labelled-works-turnover-viewer.jpg" alt="墙签作品翻看" width="720">

### 卡片

**[分隔页签分类卡](components/divider-tab-category-cards/)** · `divider-tab-category-cards`  
像文件分隔卡的“按类别逛”入口。页签冒出、卡身随滚动抽出，悬停时邻卡歪开。

<img src="screenshots/divider-tab-category-cards.jpg" alt="分隔页签分类卡" width="720">

**[胶囊筛选服务卡](components/pill-sift-service-cards/)** · `pill-sift-service-cards`  
带分类胶囊和时长切换的服务卡。筛选时卡片缩成小点再长开，价格滚动换数。

<img src="screenshots/pill-sift-service-cards.jpg" alt="胶囊筛选服务卡" width="720">

**[滚动价格套餐卡](components/lift-tier-cards-rolling-price/)** · `lift-tier-cards-rolling-price`  
2–4 档套餐卡和月付 / 年付开关，价格像里程表一样逐位滚动。

<img src="screenshots/lift-tier-cards-rolling-price.jpg" alt="滚动价格套餐卡" width="720">

**[色板人员卡](components/swatch-tile-tilt-team/)** · `swatch-tile-tilt-team`  
色板上的团队卡，没照片时显示首字母和几何记号。悬停卡片微歪、记号转一格。

<img src="screenshots/swatch-tile-tilt-team.jpg" alt="色板人员卡" width="720">

**[打孔课卡](components/punch-sleeve-class-passes/)** · `punch-sleeve-class-passes`  
画成实体卡和卡套的课程次卡。进场时一格格打孔，悬停时卡面从卡套里抽出半截。

<img src="screenshots/punch-sleeve-class-passes.jpg" alt="打孔课卡" width="720">

### 表单

**[进度线咨询表单](components/filling-rule-inquiry-form/)** · `filling-rule-inquiry-form`  
联系页加咨询表单。必填项填好进度线随之走满，发送成功时按钮缩成圆并画勾。

<img src="screenshots/filling-rule-inquiry-form.jpg" alt="进度线咨询表单" width="720">

**[填空句表单](components/blank-sentence-note-form/)** · `blank-sentence-note-form`  
整个表单是一句带空格的大字话。发送时折成纸飞机飞走、盖上邮戳。

<img src="screenshots/blank-sentence-note-form.jpg" alt="填空句表单" width="720">

**[签名线候补登记](components/signed-line-waitlist-signup/)** · `signed-line-waitlist-signup`  
歪放纸张上的候补登记。成功时名字一笔写上签名线。

<img src="screenshots/signed-line-waitlist-signup.jpg" alt="签名线候补登记" width="720">

### 导航与页头

**[擦线色带页头](components/line-wipe-band-page-header/)** · `line-wipe-band-page-header`  
内页顶部的深色页头。页名逐行擦开、方块落地，滚动时底线上的进度线跟着走。

<img src="screenshots/line-wipe-band-page-header.jpg" alt="擦线色带页头" width="720">

**[居中升字页头](components/letter-rise-centred-rule-page-header/)** · `letter-rise-centred-rule-page-header`  
居中的内页页头带面包屑。字母从中间往两边升起，细线从小菱形画开。

<img src="screenshots/letter-rise-centred-rule-page-header.jpg" alt="居中升字页头" width="720">

**[竖轨目录法律页](components/rail-index-legal-text/)** · `rail-index-legal-text`  
带粘性目录的法律长文页。竖轨随阅读填满，圆点滑到当前节，点目录直接跳过去。

<img src="screenshots/rail-index-legal-text.jpg" alt="竖轨目录法律页" width="720">

### 页脚、联系与收尾

**[扭蛋机收尾](components/gumball-crank-hello-close/)** · `gumball-crank-hello-close`  
俏皮的页面收尾。摇一下把手，糖球掉出来、弹两下、展开成一张纸条。

<img src="screenshots/gumball-crank-hello-close.jpg" alt="扭蛋机收尾" width="720">

**[圆章营业周条页脚](components/seal-ring-week-strip-close/)** · `seal-ring-week-strip-close`  
安静的“请来店”收尾，自带页脚：一笔画出的双圈圆章和一周 7 格营业时间。

<img src="screenshots/seal-ring-week-strip-close.jpg" alt="圆章营业周条页脚" width="720">

**[今日高亮营业联系](components/today-lit-hours-contact/)** · `today-lit-hours-contact`  
联系方式和营业时间，“今天”那一行亮起，按时区显示营业中 / 已打烊，配自画小地图。

<img src="screenshots/today-lit-hours-contact.jpg" alt="今日高亮营业联系" width="720">

**[拉坯收尾](components/thrown-profile-take-home-close/)** · `thrown-profile-take-home-close`  
陶艺工作室的收尾。转盘上画出器形轮廓，指针在哪个高度，轮廓就在那里鼓出，像拉坯。

<img src="screenshots/thrown-profile-take-home-close.jpg" alt="拉坯收尾" width="720">

**[落字磁吸收尾](components/falling-heading-magnet/)** · `falling-heading-magnet`  
“来聊聊”收尾。标题字母掉下来弹几下，圆形按钮像磁铁一样跟着指针。

<img src="screenshots/falling-heading-magnet.jpg" alt="落字磁吸收尾" width="720">

### 滚动效果

**[交叉跑马灯](components/crossing-speed-marquee/)** · `crossing-speed-marquee`  
两条交叉的文字带反向流动，滚得越快流得越快，往回滚就反向。

<img src="screenshots/crossing-speed-marquee.jpg" alt="交叉跑马灯" width="720">

**[叠放步骤卡](components/stacking-step-cards/)** · `stacking-step-cards`  
步骤卡一张张停住，后一张盖住前一张，被盖住的缩小变暗。

<img src="screenshots/stacking-step-cards.jpg" alt="叠放步骤卡" width="720">

**[描边填字陈述](components/outline-fill-stamp-statement/)** · `outline-fill-stamp-statement`  
固定住的一段陈述，描边字随滚动一个词一个词填实，夹在句子里的小图胶囊弹出。

<img src="screenshots/outline-fill-stamp-statement.jpg" alt="描边填字陈述" width="720">

## 许可

代码：[MIT](LICENSE)。字体：SIL Open Font License 1.1，见 [THIRD-PARTY.md](THIRD-PARTY.md)。
演示里的店名、地址、邮箱和价格都是虚构的。

English: [README.md](README.md)
