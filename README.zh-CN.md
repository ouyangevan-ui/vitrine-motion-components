# Vitrine 动效组件

100 个带滚动和交互动效的网页段落，MIT 许可证，可免费商用。
纯 HTML / CSS / JavaScript：不用框架、不用动画库、不发网络请求。
直接双击 `components/<名字>/index.html` 就能离线看到效果。

> 想要整站都是这种动效、而且帮你做好？试试 **[Vitrine](https://buildvitrine.com)**。

## 特点

- 每个组件是一个自带 Shadow DOM 的自定义元素，样式不会和你的页面互相影响。
- 遵守系统的“减少动态”设置：所有内容直接摆在最终位置，不动。
- 从 390 像素宽的手机到宽屏都能用。
- 不用图库照片。演示图要么是代码画的（内联 SVG），要么是我们自己用 Blender 和 three.js 做的三维渲染（商品、隔音舱、手表、咖啡袋）。**有一张演示图是 AI 生成的**，已标注：`title-capsule-grows-fullbleed` 里的风景插画。换成你自己的图，在 `config` 里传 `{ type: 'image', src, alt }`。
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

**[翻牌周课表](components/flap-turn-week-timetable/)** · `flap-turn-week-timetable`  
车站出发牌样式的一周课表，滚动时星期名一格格翻出来。

<img src="screenshots/flap-turn-week-timetable.jpg" alt="翻牌周课表" width="720">

**[时间条课程目录](components/span-bar-term-course-list/)** · `span-bar-term-course-list`  
从半天到 12 周的课放在一张目录里，配月份尺和跟着阅读走的时间指针。

<img src="screenshots/span-bar-term-course-list.jpg" alt="时间条课程目录" width="720">

**[热气印章咖啡菜单](components/steam-stamp-cafe-menu/)** · `steam-stamp-cafe-menu`  
咖啡店菜单，每一类随滚动“摆桌”：餐垫、刀叉、热气和盖章的价格。

<img src="screenshots/steam-stamp-cafe-menu.jpg" alt="热气印章咖啡菜单" width="720">

**[太阳轨迹日程](components/sun-track-day-agenda/)** · `sun-track-day-agenda`  
按天按钟点的活动议程，太阳随阅读沿天色轨走，天黑后变成月牙。

<img src="screenshots/sun-track-day-agenda.jpg" alt="太阳轨迹日程" width="720">

**[分组搜索问答](components/mark-sweep-grouped-faq/)** · `mark-sweep-grouped-faq`  
带搜索的分组问答，不匹配的条目收起，命中的词被荧光笔扫过。

<img src="screenshots/mark-sweep-grouped-faq.jpg" alt="分组搜索问答" width="720">

**[展格话题问答](components/cell-unfold-topic-faq/)** · `cell-unfold-topic-faq`  
话题做成一块格板，点一格像折纸一样展开，露出这个话题的问答。

<img src="screenshots/cell-unfold-topic-faq.jpg" alt="展格话题问答" width="720">

**[立体场景问答](components/popup-scene-topic-faq/)** · `popup-scene-topic-faq`  
轻松口吻的问答，每个话题一张立体纸艺小场景，可在话题间跳转。

<img src="screenshots/popup-scene-topic-faq.jpg" alt="立体场景问答" width="720">

**[箭头推行服务列表](components/arrow-push-service-rows/)** · `arrow-push-service-rows`  
带自画图标的服务列表，行线随滚动描出，悬停时箭头往前推。

<img src="screenshots/arrow-push-service-rows.jpg" alt="箭头推行服务列表" width="720">

**[反色行小图列表](components/inverted-row-peek-list/)** · `inverted-row-peek-list`  
作品列表，悬停那一行整行反色，行内撑开一张小图。

<img src="screenshots/inverted-row-peek-list.jpg" alt="反色行小图列表" width="720">

**[名单光标](components/roving-word-cursor-roster/)** · `roving-word-cursor-roster`  
一大段名单，滚动时一个亮点按阅读顺序逐个点名。

<img src="screenshots/roving-word-cursor-roster.jpg" alt="名单光标" width="720">

**[印章账本年表](components/stamped-ledger-history-rows/)** · `stamped-ledger-history-rows`  
把老店的历史做成账本：年份橡皮章、横格线、相角，随滚动一行行写上。

<img src="screenshots/stamped-ledger-history-rows.jpg" alt="印章账本年表" width="720">

**[解码标签行](components/decode-label-typed-rows/)** · `decode-label-typed-rows`  
三行特点介绍，进入视口时标签解码出现、正文逐字打出。

<img src="screenshots/decode-label-typed-rows.jpg" alt="解码标签行" width="720">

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

**[大编号缩略图集](components/big-number-thumb-rail-viewer/)** · `big-number-thumb-rail-viewer`  
一张大图配巨大编号和一列缩略图，滚动或点击换图。

<img src="screenshots/big-number-thumb-rail-viewer.jpg" alt="大编号缩略图集" width="720">

**[作品总目录](components/project-index-filter-views/)** · `project-index-filter-views`  
作品总目录，可切网格 / 列表两种看法、按类筛选，列表行悬停填色出图。

<img src="screenshots/project-index-filter-views.jpg" alt="作品总目录" width="720">

**[聚光作品索引](components/spotlight-frames-scatter-index/)** · `spotlight-frames-scatter-index`  
深色底上散落的作品画框，被跟着指针的柔光照亮。

<img src="screenshots/spotlight-frames-scatter-index.jpg" alt="聚光作品索引" width="720">

**[斜照片墙](components/tilted-photo-wall-corner-title/)** · `tilted-photo-wall-corner-title`  
整屏斜放的图片墙慢慢漂动，大标题压在一角。

<img src="screenshots/tilted-photo-wall-corner-title.jpg" alt="斜照片墙" width="720">

**[错位双图跨页](components/offset-photo-pair-spread/)** · `offset-photo-pair-spread`  
杂志跨页：一张出血横图、一张带白边的竖图，配一句大字。

<img src="screenshots/offset-photo-pair-spread.jpg" alt="错位双图跨页" width="720">

**[负片显影卡](components/negative-develop-hover-cards/)** · `negative-develop-hover-cards`  
作品卡平时是负片，指针移上去显影成彩色。

<img src="screenshots/negative-develop-hover-cards.jpg" alt="负片显影卡" width="720">

**[图上标注点](components/hotspot-pins-typed-labels/)** · `hotspot-pins-typed-labels`  
大图上的标注点一个个冒出，旁边的小标签逐字打出。

<img src="screenshots/hotspot-pins-typed-labels.jpg" alt="图上标注点" width="720">

**[深色文字板压图](components/dark-plate-crosses-photo-corner/)** · `dark-plate-crosses-photo-corner`  
一张大图，深色文字板跨过图角，用来介绍空间、菜品或作品。

<img src="screenshots/dark-plate-crosses-photo-corner.jpg" alt="深色文字板压图" width="720">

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

**[推门客房价目](components/ajar-door-room-rates/)** · `ajar-door-room-rates`  
小酒店的客房价目，每间房的门随滚动被推开。

<img src="screenshots/ajar-door-room-rates.jpg" alt="推门客房价目" width="720">

**[拱镜预约团队](components/arch-mirror-booking-team/)** · `arch-mirror-booking-team`  
拱形镜框里的团队卡，按工种分页签，每人都能直接预约。

<img src="screenshots/arch-mirror-booking-team.jpg" alt="拱镜预约团队" width="720">

**[档案袋资历卡](components/dossier-fold-credential-profiles/)** · `dossier-fold-credential-profiles`  
律师、医师、老师的资历卡做成档案袋，打开看资历和专长。

<img src="screenshots/dossier-fold-credential-profiles.jpg" alt="档案袋资历卡" width="720">

**[胸牌讲者阵容](components/lanyard-badge-speaker-lineup/)** · `lanyard-badge-speaker-lineup`  
活动讲者做成胸牌，掉下来挂在横杆上晃两下。

<img src="screenshots/lanyard-badge-speaker-lineup.jpg" alt="胸牌讲者阵容" width="720">

**[吊牌套餐清单](components/hang-tag-package-inclusions/)** · `hang-tag-package-inclusions`  
套餐做成打出来的收据，越贵的套餐收据越长。

<img src="screenshots/hang-tag-package-inclusions.jpg" alt="吊牌套餐清单" width="720">

**[苗圃捐助档位](components/seedling-tiers-ways-to-help/)** · `seedling-tiers-ways-to-help`  
公益站“我能怎么帮”，每个捐助档位是一株越长越高的幼苗。

<img src="screenshots/seedling-tiers-ways-to-help.jpg" alt="苗圃捐助档位" width="720">

**[木架商品格](components/shelf-rise-shop-grid/)** · `shelf-rise-shop-grid`  
站在木货架上的商品格，木板一排排滑进来，悬停换第二张图。

<img src="screenshots/shelf-rise-shop-grid.jpg" alt="木架商品格" width="720">

**[双图商品卡](components/twin-image-product-cards/)** · `twin-image-product-cards`  
商品卡悬停时擦换成第二张图，圆标签跟着指针。

<img src="screenshots/twin-image-product-cards.jpg" alt="双图商品卡" width="720">

**[评语卡滑带](components/quote-cards-step-slider/)** · `quote-cards-step-slider`  
一排客户评语卡，用箭头或拖动一张张横移。

<img src="screenshots/quote-cards-step-slider.jpg" alt="评语卡滑带" width="720">

**[胶带纸条评价墙](components/taped-slips-review-wall/)** · `taped-slips-review-wall`  
顾客评价做成贴在墙上的纸条，星星一颗颗点亮。

<img src="screenshots/taped-slips-review-wall.jpg" alt="胶带纸条评价墙" width="720">

**[显影相纸评价](components/developing-print-client-quote/)** · `developing-print-client-quote`  
一次一条分量重的客户评价，拍立得相纸随滚动吐出并显影。

<img src="screenshots/developing-print-client-quote.jpg" alt="显影相纸评价" width="720">

**[数字卡](components/count-up-stat-cards/)** · `count-up-stat-cards`  
一排数字卡，进入视口时数到目标值。

<img src="screenshots/count-up-stat-cards.jpg" alt="数字卡" width="720">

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

**[票根预约单](components/folding-stub-booking-request/)** · `folding-stub-booking-request`  
像票据一样的预约申请单，边填边写到存根上。

<img src="screenshots/folding-stub-booking-request.jpg" alt="票根预约单" width="720">

**[铅笔时段预约](components/pencilled-hour-slot-request/)** · `pencilled-hour-slot-request`  
在当天日程纸上订位，选好的时段被铅笔斜线涂上。

<img src="screenshots/pencilled-hour-slot-request.jpg" alt="铅笔时段预约" width="720">

**[亮窗入住申请](components/lit-nights-stay-request/)** · `lit-nights-stay-request`  
民宿入住申请，住几晚就亮几扇窗。

<img src="screenshots/lit-nights-stay-request.jpg" alt="亮窗入住申请" width="720">

**[上门区域报价](components/van-route-area-quote/)** · `van-route-area-quote`  
上门服务的报价表单，服务区域按大区分组。

<img src="screenshots/van-route-area-quote.jpg" alt="上门区域报价" width="720">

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

**[折角图页头](components/corner-unfold-picture-page-header/)** · `corner-unfold-picture-page-header`  
带面包屑的内页页头，配图从一角展开。

<img src="screenshots/corner-unfold-picture-page-header.jpg" alt="折角图页头" width="720">

**[通栏大标题页头](components/rule-lift-fullwidth-title-page-header/)** · `rule-lift-fullwidth-title-page-header`  
通栏粗体大页名，细线抬起，下面紧接实用信息。

<img src="screenshots/rule-lift-fullwidth-title-page-header.jpg" alt="通栏大标题页头" width="720">

**[照片条页头](components/tracking-in-photo-strip-page-header/)** · `tracking-in-photo-strip-page-header`  
门店页头，页名下接地址信息和一排高低错落的小图。

<img src="screenshots/tracking-in-photo-strip-page-header.jpg" alt="照片条页头" width="720">

**[章首目录页](components/chapter-folio-panorama-band/)** · `chapter-folio-panorama-band`  
杂志式章首页，横排目录标出当前章。

<img src="screenshots/chapter-folio-panorama-band.jpg" alt="章首目录页" width="720">

**[一眼看懂法律页](components/fold-glance-legal-text/)** · `fold-glance-legal-text`  
法律页先给“说人话”的总结和表格，完整条款可折叠展开。

<img src="screenshots/fold-glance-legal-text.jpg" alt="一眼看懂法律页" width="720">

**[荧光笔法律页](components/marker-margin-legal-text/)** · `marker-margin-legal-text`  
带节名目录的法律页，读到哪一节，荧光笔就把节号涂满。

<img src="screenshots/marker-margin-legal-text.jpg" alt="荧光笔法律页" width="720">

### 故事与案例

**[细线年表故事](components/drawn-thread-year-story/)** · `drawn-thread-year-story`  
按年份讲品牌故事，一根细线随阅读往下画，经过的圆点填色。

<img src="screenshots/drawn-thread-year-story.jpg" alt="细线年表故事" width="720">

**[翻页小册故事](components/open-booklet-story-spreads/)** · `open-booklet-story-spreads`  
长篇“我们的故事”做成小册子，随滚动掀开封面、一页页翻。

<img src="screenshots/open-booklet-story-spreads.jpg" alt="翻页小册故事" width="720">

**[书眉长文](components/running-head-story-column/)** · `running-head-story-column`  
长文页，页边书眉随阅读到的小节翻动换字。

<img src="screenshots/running-head-story-column.jpg" alt="书眉长文" width="720">

**[阶段计步案例](components/phase-meter-case-story/)** · `phase-meter-case-story`  
按阶段讲的项目案例，读到哪一段，计步条就填到哪。

<img src="screenshots/phase-meter-case-story.jpg" alt="阶段计步案例" width="720">

**[卷尺翻新案例](components/tape-divider-renovation-case/)** · `tape-divider-renovation-case`  
装修案例，卷尺从盒里拉出“改造后”，盖过“改造前”。

<img src="screenshots/tape-divider-renovation-case.jpg" alt="卷尺翻新案例" width="720">

**[揭开项目信息页](components/unveil-ledger-case-study/)** · `unveil-ledger-case-study`  
项目详情页：一条条项目信息、导语大字，图片从下往上揭开。

<img src="screenshots/unveil-ledger-case-study.jpg" alt="揭开项目信息页" width="720">

**[抽套商品详情](components/sleeve-pull-product-detail/)** · `sleeve-pull-product-detail`  
单件商品详情页，可选规格换价格，图片像从封套里抽出来。

<img src="screenshots/sleeve-pull-product-detail.jpg" alt="抽套商品详情" width="720">

**[转章资质清单](components/turning-seal-credential-ledger/)** · `turning-seal-credential-ledger`  
“为什么信得过我们”一段，大圆章转动，资质卡从旁边滚过。

<img src="screenshots/turning-seal-credential-ledger.jpg" alt="转章资质清单" width="720">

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

**[霓虹招牌收尾](components/neon-sign-switch-on-close/)** · `neon-sign-switch-on-close`  
页面收尾挂一块没亮的霓虹招牌，进入视口时闪几下通电亮起。

<img src="screenshots/neon-sign-switch-on-close.jpg" alt="霓虹招牌收尾" width="720">

**[展开周时间到店信息](components/unfolding-week-visit-rows/)** · `unfolding-week-visit-rows`  
到店信息做成细线行，笔尖画出；营业时间可展开成一整周。

<img src="screenshots/unfolding-week-visit-rows.jpg" alt="展开周时间到店信息" width="720">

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

**[计数卷帘开场](components/counter-shutter-opening/)** · `counter-shutter-opening`  
开场时巨大计数器冲到 100，随后帘子卷起露出页面。

<img src="screenshots/counter-shutter-opening.jpg" alt="计数卷帘开场" width="720">

**[整屏滚动数字](components/fullscreen-rolling-numbers/)** · `fullscreen-rolling-numbers`  
固定住的数字展示，每个数字占一整屏，横着换屏，数字逐位滚到位。

<img src="screenshots/fullscreen-rolling-numbers.jpg" alt="整屏滚动数字" width="720">

**[字标透图放大](components/wordmark-window-zoom/)** · `wordmark-window-zoom`  
图片只从巨大字标里透出来，滚动时镜头冲进一个笔画，直到图片铺满全屏。

<img src="screenshots/wordmark-window-zoom.jpg" alt="字标透图放大" width="720">

**[倒灌分层占比](components/pouring-strata-share-fill/)** · `pouring-strata-share-fill`  
讲“由什么组成、各占多少”，彩色层随滚动像倒进杯子一样灌满屏幕。

<img src="screenshots/pouring-strata-share-fill.jpg" alt="倒灌分层占比" width="720">

**[扫线前后对比](components/sweep-seam-then-now-pairs/)** · `sweep-seam-then-now-pairs`  
“做之前 / 做之后”对比，一道分界线随滚动扫过画面。

<img src="screenshots/sweep-seam-then-now-pairs.jpg" alt="扫线前后对比" width="720">

**[胶囊柱数字报告](components/capsule-columns-figure-report/)** · `capsule-columns-figure-report`  
用几组数字说话，胶囊形柱子随滚动升起落定。

<img src="screenshots/capsule-columns-figure-report.jpg" alt="胶囊柱数字报告" width="720">

**[画框三步手风琴](components/framed-steps-accordion-pin/)** · `framed-steps-accordion-pin`  
粘住的画框配三步手风琴，步骤展开时画框画面跟着换。

<img src="screenshots/framed-steps-accordion-pin.jpg" alt="画框三步手风琴" width="720">

**[数字泡落环](components/stat-bubbles-settle-ring/)** · `stat-bubbles-settle-ring`  
两段弧合成圆环，写着数字的圆按物理掉进来堆好。

<img src="screenshots/stat-bubbles-settle-ring.jpg" alt="数字泡落环" width="720">

**[双画框换章](components/paired-frames-swap-chapters/)** · `paired-frames-swap-chapters`  
左栏粘住的一大一小两张图，随右栏章节互换位置。

<img src="screenshots/paired-frames-swap-chapters.jpg" alt="双画框换章" width="720">

**[逐字打出长图平移](components/typed-lines-tall-photo-pan/)** · `typed-lines-tall-photo-pan`  
竖长图片慢慢平移，正中几行字随滚动逐字打出又退掉。

<img src="screenshots/typed-lines-tall-photo-pan.jpg" alt="逐字打出长图平移" width="720">

**[编号分部叠目录](components/numbered-divisions-stack-index/)** · `numbered-divisions-stack-index`  
编号分部随滚动逐条叠成目录，顶上色带跟着换色。

<img src="screenshots/numbered-divisions-stack-index.jpg" alt="编号分部叠目录" width="720">

**[穿线标题](components/hairline-crossing-words-heading/)** · `hairline-crossing-words-heading`  
两段式标题以细线为界，两个词从相反方向走到线两边。

<img src="screenshots/hairline-crossing-words-heading.jpg" alt="穿线标题" width="720">

**[圈注点亮陈述](components/marker-annotated-lit-statement/)** · `marker-annotated-lit-statement`  
大字陈述随滚动逐词点亮，重点处有手画的下划线和圈。

<img src="screenshots/marker-annotated-lit-statement.jpg" alt="圈注点亮陈述" width="720">

**[巨字分段章节](components/segment-bars-giant-line-chapters/)** · `segment-bars-giant-line-chapters`  
固定的几章，每章一行超宽巨字横着走，配分段进度条。

<img src="screenshots/segment-bars-giant-line-chapters.jpg" alt="巨字分段章节" width="720">

**[切片标题](components/sliced-band-heading-assembly/)** · `sliced-band-heading-assembly`  
标题被横切成几条，打乱后各自归位拼好。

<img src="screenshots/sliced-band-heading-assembly.jpg" alt="切片标题" width="720">

**[散字开场](components/spread-letters-wordmark-opening/)** · `spread-letters-wordmark-opening`  
开场字标的字母先叠在一起，再散开铺满整个宽度。

<img src="screenshots/spread-letters-wordmark-opening.jpg" alt="散字开场" width="720">

**[压扁斜字标题](components/squash-slant-heading-entrance/)** · `squash-slant-heading-entrance`  
粗大标题的字母随滚动一个接一个从压扁倾斜回到原位。

<img src="screenshots/squash-slant-heading-entrance.jpg" alt="压扁斜字标题" width="720">

**[角落消息流](components/stacked-notes-ticker/)** · `stacked-notes-ticker`  
大图角上一叠小消息，新的从底下进来、旧的往上淡出。

<img src="screenshots/stacked-notes-ticker.jpg" alt="角落消息流" width="720">

**[胶囊长成大图](components/title-capsule-grows-fullbleed/)** · `title-capsule-grows-fullbleed` · *演示图为 AI 生成*  
标题里夹着的胶囊小图随滚动长大，铺满整屏。

<img src="screenshots/title-capsule-grows-fullbleed.jpg" alt="胶囊长成大图" width="720">

**[换色接力标题](components/heading-ink-flips-under-rising-panel/)** · `heading-ink-flips-under-rising-panel`  
大图上的标题被滚上来的下一块版面分成两种颜色。

<img src="screenshots/heading-ink-flips-under-rising-panel.jpg" alt="换色接力标题" width="720">

**[满版巨字目录](components/bleed-photo-giant-word-index/)** · `bleed-photo-giant-word-index`  
满版大图上一个巨大的词、一列极小的目录和一句说明。

<img src="screenshots/bleed-photo-giant-word-index.jpg" alt="满版巨字目录" width="720">

## 许可

代码：[MIT](LICENSE)。字体：SIL Open Font License 1.1，见 [THIRD-PARTY.md](THIRD-PARTY.md)。
演示里的店名、地址、邮箱和价格都是虚构的。

English: [README.md](README.md)
