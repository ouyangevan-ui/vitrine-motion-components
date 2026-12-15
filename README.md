# Vitrine motion components

100 scroll-and-interaction web sections, free to use under the MIT License.
Plain HTML, CSS and JavaScript: no framework, no animation library, no network requests.
Open any `components/<name>/index.html` straight from your disk to see it working.

> Want whole websites with this kind of motion, made for you? Try **[Vitrine](https://buildvitrine.com)**.

## What's inside

- Every component is a custom element with its own Shadow DOM, so its styles don't leak into your page and yours don't leak in.
- Respects `prefers-reduced-motion`: everything is shown in place, without movement.
- Works from 390 px phones to wide desktops.
- No stock photos. Demo pictures are either drawn in code (inline SVG) or 3D renders we made ourselves in Blender and three.js (products, booths, a watch, coffee bags). **One demo picture is AI-generated** and is marked: the landscape in `title-capsule-grows-fullbleed`. Pass your own images in `config` (`{ type: 'image', src, alt }`).
- Fonts in the demos are open-source (SIL Open Font License 1.1). See [THIRD-PARTY.md](THIRD-PARTY.md).

## Use one

Copy a component folder, then:

```html
<link rel="stylesheet" href="fonts/guesthouse.css"> <!-- optional: the demo font pairing -->
<div id="faq"></div>
<script src="components/sliding-thread-faq-accordion/component.js"></script>
<script>
  SlidingThreadFaqAccordion.mount(document.getElementById('faq'), {
    config: { heading: 'Before you visit', style: { accent: '#2f6b4f' } }
  });
</script>
```

- `config` is merged over the defaults. The full default config is at the top of each `src/index.js`: text, links, `style` (colours) and `motion` (timings and switches).
- `reducedMotion: true | false` forces the reduced-motion version on or off (default: follow the system).
- Forms: pass `onSubmit: async (formData) => { ... }` to send the data where you want. Throw to show the error state. Without it, forms only play their "sent" animation and send nothing.
- `mount()` returns `{ element, update(config), setReducedMotion(value), destroy() }`.
- Fonts: components read `--site-font-display`, `--site-font-body`, `--site-font-serif` and `--site-font-mono` from the page and fall back to system fonts.

ES modules are in `src/` if you use a bundler (`import { mount } from './components/<name>/src/index.js'`). To rebuild every `component.js` after editing `src/`: `npm install` then `npm run build`.

## Components

### Lists & menus

**[Sliding thread FAQ accordion](components/sliding-thread-faq-accordion/)** · `sliding-thread-faq-accordion`  
A quiet FAQ. A thread head slides down a rail to the open question, a coloured line draws in, and the answer rises line by line.

<img src="screenshots/sliding-thread-faq-accordion.jpg" alt="Sliding thread FAQ accordion" width="720">

**[Ruled leader price list](components/ruled-leader-price-list/)** · `ruled-leader-price-list`  
Grouped price list with dotted leaders. Rules and the side line draw in first, then rows appear; hover tints one row.

<img src="screenshots/ruled-leader-price-list.jpg" alt="Ruled leader price list" width="720">

**[Title wipe course menu](components/title-wipe-course-menu/)** · `title-wipe-course-menu`  
A type-led restaurant menu. Section titles and dish names wipe in with a pen line, a sticky section index follows your reading.

<img src="screenshots/title-wipe-course-menu.jpg" alt="Title wipe course menu" width="720">

**[Flood rows with follow image](components/flood-rows-follow-image/)** · `flood-rows-follow-image`  
Big-type service rows. Colour floods in from the side your pointer enters, and a picture follows the pointer.

<img src="screenshots/flood-rows-follow-image.jpg" alt="Flood rows with follow image" width="720">

**[Tear leaf event schedule](components/tear-leaf-event-schedule/)** · `tear-leaf-event-schedule`  
Classes and events grouped by month, with a wall calendar whose pages tear away as you scroll and ticket stubs on hover.

<img src="screenshots/tear-leaf-event-schedule.jpg" alt="Tear leaf event schedule" width="720">

**[Flap turn week timetable](components/flap-turn-week-timetable/)** · `flap-turn-week-timetable`  
A weekly class timetable styled like a station departures board; day labels flip in letter by letter as you scroll.

<img src="screenshots/flap-turn-week-timetable.jpg" alt="Flap turn week timetable" width="720">

**[Span bar term course list](components/span-bar-term-course-list/)** · `span-bar-term-course-list`  
Courses from half a day to twelve weeks on one list, with a month ruler and a time pointer that follows your reading.

<img src="screenshots/span-bar-term-course-list.jpg" alt="Span bar term course list" width="720">

**[Steam and stamp café menu](components/steam-stamp-cafe-menu/)** · `steam-stamp-cafe-menu`  
A café menu where each section sets its own table as you scroll: placemat, cutlery, steam and a stamped price.

<img src="screenshots/steam-stamp-cafe-menu.jpg" alt="Steam and stamp café menu" width="720">

**[Sun track day agenda](components/sun-track-day-agenda/)** · `sun-track-day-agenda`  
An event agenda by day and hour; a sun travels along a sky track as you read and turns into a moon after dark.

<img src="screenshots/sun-track-day-agenda.jpg" alt="Sun track day agenda" width="720">

**[Mark sweep grouped FAQ](components/mark-sweep-grouped-faq/)** · `mark-sweep-grouped-faq`  
A grouped FAQ with live search: non-matching questions fold away and a marker sweeps across the matches.

<img src="screenshots/mark-sweep-grouped-faq.jpg" alt="Mark sweep grouped FAQ" width="720">

**[Cell unfold topic FAQ](components/cell-unfold-topic-faq/)** · `cell-unfold-topic-faq`  
FAQ topics as a grid of cells; open one and it unfolds like folded paper to reveal that topic's answers.

<img src="screenshots/cell-unfold-topic-faq.jpg" alt="Cell unfold topic FAQ" width="720">

**[Pop-up scene topic FAQ](components/popup-scene-topic-faq/)** · `popup-scene-topic-faq`  
A friendly FAQ with a pop-up paper scene per topic and a jump bar between topics.

<img src="screenshots/popup-scene-topic-faq.jpg" alt="Pop-up scene topic FAQ" width="720">

**[Arrow push service rows](components/arrow-push-service-rows/)** · `arrow-push-service-rows`  
Service rows with drawn icons; a line traces each row in as you scroll and the arrow pushes on hover.

<img src="screenshots/arrow-push-service-rows.jpg" alt="Arrow push service rows" width="720">

**[Inverted row peek list](components/inverted-row-peek-list/)** · `inverted-row-peek-list`  
A project list where the hovered row inverts and a small picture opens inside the row.

<img src="screenshots/inverted-row-peek-list.jpg" alt="Inverted row peek list" width="720">

**[Roving word cursor roster](components/roving-word-cursor-roster/)** · `roving-word-cursor-roster`  
A dense roster of names where a highlight moves through in reading order as you scroll.

<img src="screenshots/roving-word-cursor-roster.jpg" alt="Roving word cursor roster" width="720">

**[Stamped ledger history rows](components/stamped-ledger-history-rows/)** · `stamped-ledger-history-rows`  
A shop's history as an old ledger: rubber-stamped years, ruled lines and photo corners, written in as you scroll.

<img src="screenshots/stamped-ledger-history-rows.jpg" alt="Stamped ledger history rows" width="720">

**[Decode label typed rows](components/decode-label-typed-rows/)** · `decode-label-typed-rows`  
Three feature rows whose labels decode and whose text types in when they come into view.

<img src="screenshots/decode-label-typed-rows.jpg" alt="Decode label typed rows" width="720">

### Galleries

**[Mat zoom lightbox gallery](components/mat-zoom-lightbox-gallery/)** · `mat-zoom-lightbox-gallery`  
Photo grid on mats with category filters and a lightbox that zooms from the thumbnail; swipe down to close on phones.

<img src="screenshots/mat-zoom-lightbox-gallery.jpg" alt="Mat zoom lightbox gallery" width="720">

**[Iris stage contact sheet gallery](components/iris-stage-contact-sheet-gallery/)** · `iris-stage-contact-sheet-gallery`  
A large stage plus a film contact sheet. Switching pictures closes and reopens a six-blade iris; a marker circles the current frame.

<img src="screenshots/iris-stage-contact-sheet-gallery.jpg" alt="Iris stage contact sheet gallery" width="720">

**[Labelled works turnover viewer](components/labelled-works-turnover-viewer/)** · `labelled-works-turnover-viewer`  
A dark gallery wall with museum-style labels. Pick a piece and it lifts off the wall and turns over into a detail view.

<img src="screenshots/labelled-works-turnover-viewer.jpg" alt="Labelled works turnover viewer" width="720">

**[Big number thumb rail viewer](components/big-number-thumb-rail-viewer/)** · `big-number-thumb-rail-viewer`  
A large picture with a giant index number and a rail of thumbnails; pictures change with scroll or click.

<img src="screenshots/big-number-thumb-rail-viewer.jpg" alt="Big number thumb rail viewer" width="720">

**[Project index filter views](components/project-index-filter-views/)** · `project-index-filter-views`  
An all-projects index with grid and list views, category filters, and rows that fill with colour on hover.

<img src="screenshots/project-index-filter-views.jpg" alt="Project index filter views" width="720">

**[Spotlight frames scatter index](components/spotlight-frames-scatter-index/)** · `spotlight-frames-scatter-index`  
Dark project frames scattered on the page, lit by a soft spotlight that follows the pointer.

<img src="screenshots/spotlight-frames-scatter-index.jpg" alt="Spotlight frames scatter index" width="720">

**[Tilted photo wall corner title](components/tilted-photo-wall-corner-title/)** · `tilted-photo-wall-corner-title`  
A tilted wall of pictures drifting slowly behind a big title set in one corner.

<img src="screenshots/tilted-photo-wall-corner-title.jpg" alt="Tilted photo wall corner title" width="720">

**[Offset photo pair spread](components/offset-photo-pair-spread/)** · `offset-photo-pair-spread`  
A magazine-style spread: one bleeding landscape picture, one framed portrait, and a short headline.

<img src="screenshots/offset-photo-pair-spread.jpg" alt="Offset photo pair spread" width="720">

**[Negative develop hover cards](components/negative-develop-hover-cards/)** · `negative-develop-hover-cards`  
Project cards shown as negatives that develop into colour under the pointer.

<img src="screenshots/negative-develop-hover-cards.jpg" alt="Negative develop hover cards" width="720">

**[Hotspot pins typed labels](components/hotspot-pins-typed-labels/)** · `hotspot-pins-typed-labels`  
A picture with hotspots that pop in one by one, each opening a typed label.

<img src="screenshots/hotspot-pins-typed-labels.jpg" alt="Hotspot pins typed labels" width="720">

**[Dark plate crosses photo corner](components/dark-plate-crosses-photo-corner/)** · `dark-plate-crosses-photo-corner`  
A large picture with a dark text plate crossing its corner, for introducing a room, a dish or a project.

<img src="screenshots/dark-plate-crosses-photo-corner.jpg" alt="Dark plate crosses photo corner" width="720">

### Cards

**[Divider tab category cards](components/divider-tab-category-cards/)** · `divider-tab-category-cards`  
"Shop by category" cards shaped like file dividers. Tabs pop up and cards slide out with the scroll; neighbours lean away on hover.

<img src="screenshots/divider-tab-category-cards.jpg" alt="Divider tab category cards" width="720">

**[Pill sift service cards](components/pill-sift-service-cards/)** · `pill-sift-service-cards`  
Service cards with category pills and a length switch. Cards shrink into dots and grow back when you filter; prices roll.

<img src="screenshots/pill-sift-service-cards.jpg" alt="Pill sift service cards" width="720">

**[Lift tier cards with rolling price](components/lift-tier-cards-rolling-price/)** · `lift-tier-cards-rolling-price`  
Two to four pricing tiers with a monthly / yearly switch. Prices roll digit by digit like an odometer.

<img src="screenshots/lift-tier-cards-rolling-price.jpg" alt="Lift tier cards with rolling price" width="720">

**[Swatch tile tilt team](components/swatch-tile-tilt-team/)** · `swatch-tile-tilt-team`  
Team cards on colour swatches with initials when there is no photo. Cards tilt and the mark turns on hover.

<img src="screenshots/swatch-tile-tilt-team.jpg" alt="Swatch tile tilt team" width="720">

**[Punch sleeve class passes](components/punch-sleeve-class-passes/)** · `punch-sleeve-class-passes`  
Class passes drawn as real cards in sleeves. Punch holes get punched on entry, and the card slides out of its sleeve on hover.

<img src="screenshots/punch-sleeve-class-passes.jpg" alt="Punch sleeve class passes" width="720">

**[Ajar door room rates](components/ajar-door-room-rates/)** · `ajar-door-room-rates`  
Rooms and rates for small hotels: each room's door swings open as it scrolls in.

<img src="screenshots/ajar-door-room-rates.jpg" alt="Ajar door room rates" width="720">

**[Arch mirror booking team](components/arch-mirror-booking-team/)** · `arch-mirror-booking-team`  
Team cards in arched mirror frames, with per-person booking and role tabs.

<img src="screenshots/arch-mirror-booking-team.jpg" alt="Arch mirror booking team" width="720">

**[Dossier fold credential profiles](components/dossier-fold-credential-profiles/)** · `dossier-fold-credential-profiles`  
Profiles for lawyers, clinicians or teachers as file folders that open to show credentials.

<img src="screenshots/dossier-fold-credential-profiles.jpg" alt="Dossier fold credential profiles" width="720">

**[Lanyard badge speaker lineup](components/lanyard-badge-speaker-lineup/)** · `lanyard-badge-speaker-lineup`  
Event speakers as name badges that drop onto a lanyard bar and swing.

<img src="screenshots/lanyard-badge-speaker-lineup.jpg" alt="Lanyard badge speaker lineup" width="720">

**[Hang tag package inclusions](components/hang-tag-package-inclusions/)** · `hang-tag-package-inclusions`  
Service packages printed as receipts; pricier packages print longer receipts.

<img src="screenshots/hang-tag-package-inclusions.jpg" alt="Hang tag package inclusions" width="720">

**[Seedling tiers ways to help](components/seedling-tiers-ways-to-help/)** · `seedling-tiers-ways-to-help`  
Ways to help a charity, shown as seedlings that grow taller with each giving tier.

<img src="screenshots/seedling-tiers-ways-to-help.jpg" alt="Seedling tiers ways to help" width="720">

**[Shelf rise shop grid](components/shelf-rise-shop-grid/)** · `shelf-rise-shop-grid`  
A shop grid standing on wooden shelves that slide in row by row; hover shows a second picture.

<img src="screenshots/shelf-rise-shop-grid.jpg" alt="Shelf rise shop grid" width="720">

**[Twin image product cards](components/twin-image-product-cards/)** · `twin-image-product-cards`  
Product cards that wipe to a second picture on hover, with a round label following the pointer.

<img src="screenshots/twin-image-product-cards.jpg" alt="Twin image product cards" width="720">

**[Quote cards step slider](components/quote-cards-step-slider/)** · `quote-cards-step-slider`  
A row of testimonial cards that steps sideways with arrows or drag.

<img src="screenshots/quote-cards-step-slider.jpg" alt="Quote cards step slider" width="720">

**[Taped slips review wall](components/taped-slips-review-wall/)** · `taped-slips-review-wall`  
Customer reviews as paper slips taped to a wall, with star ratings that light up one by one.

<img src="screenshots/taped-slips-review-wall.jpg" alt="Taped slips review wall" width="720">

**[Developing print client quote](components/developing-print-client-quote/)** · `developing-print-client-quote`  
One weighty client quote at a time, with an instant photo that prints out and develops as you scroll.

<img src="screenshots/developing-print-client-quote.jpg" alt="Developing print client quote" width="720">

**[Count up stat cards](components/count-up-stat-cards/)** · `count-up-stat-cards`  
A row of figure cards that count up to their values when they come into view.

<img src="screenshots/count-up-stat-cards.jpg" alt="Count up stat cards" width="720">

### Forms

**[Filling rule inquiry form](components/filling-rule-inquiry-form/)** · `filling-rule-inquiry-form`  
Contact page with an inquiry form. A progress line fills as required fields are done; the button shrinks to a tick when sent.

<img src="screenshots/filling-rule-inquiry-form.jpg" alt="Filling rule inquiry form" width="720">

**[Blank sentence note form](components/blank-sentence-note-form/)** · `blank-sentence-note-form`  
The form is one big sentence with blanks to fill in. Sending folds it into a paper plane and stamps it.

<img src="screenshots/blank-sentence-note-form.jpg" alt="Blank sentence note form" width="720">

**[Signed line waitlist signup](components/signed-line-waitlist-signup/)** · `signed-line-waitlist-signup`  
A waitlist signup on a tilted sheet of paper. On success your name is written onto the signature line.

<img src="screenshots/signed-line-waitlist-signup.jpg" alt="Signed line waitlist signup" width="720">

**[Folding stub booking request](components/folding-stub-booking-request/)** · `folding-stub-booking-request`  
A booking request laid out like a ticket; the stub fills in as you type.

<img src="screenshots/folding-stub-booking-request.jpg" alt="Folding stub booking request" width="720">

**[Pencilled hour slot request](components/pencilled-hour-slot-request/)** · `pencilled-hour-slot-request`  
Table or appointment booking on a day sheet; your time slot is pencilled in as you choose.

<img src="screenshots/pencilled-hour-slot-request.jpg" alt="Pencilled hour slot request" width="720">

**[Lit nights stay request](components/lit-nights-stay-request/)** · `lit-nights-stay-request`  
A guesthouse stay request where one window lights up for every night you book.

<img src="screenshots/lit-nights-stay-request.jpg" alt="Lit nights stay request" width="720">

**[Van route area quote](components/van-route-area-quote/)** · `van-route-area-quote`  
A quote form for home services, with service areas grouped by district.

<img src="screenshots/van-route-area-quote.jpg" alt="Van route area quote" width="720">

### Navigation & page headers

**[Line wipe band page header](components/line-wipe-band-page-header/)** · `line-wipe-band-page-header`  
Inner-page header band. The title wipes in line by line, a small square lands after it, and a progress rule runs along the bottom as you scroll.

<img src="screenshots/line-wipe-band-page-header.jpg" alt="Line wipe band page header" width="720">

**[Letter rise centred rule page header](components/letter-rise-centred-rule-page-header/)** · `letter-rise-centred-rule-page-header`  
Centred inner-page header with breadcrumbs. Letters rise from the middle outwards and a rule draws from a small diamond.

<img src="screenshots/letter-rise-centred-rule-page-header.jpg" alt="Letter rise centred rule page header" width="720">

**[Rail index legal text](components/rail-index-legal-text/)** · `rail-index-legal-text`  
Long-form legal page with a sticky table of contents. A rail fills as you read, the dot slides to the current section, and links jump to it.

<img src="screenshots/rail-index-legal-text.jpg" alt="Rail index legal text" width="720">

**[Corner unfold picture page header](components/corner-unfold-picture-page-header/)** · `corner-unfold-picture-page-header`  
Inner-page header with breadcrumbs and a picture whose corner unfolds.

<img src="screenshots/corner-unfold-picture-page-header.jpg" alt="Corner unfold picture page header" width="720">

**[Rule lift fullwidth title page header](components/rule-lift-fullwidth-title-page-header/)** · `rule-lift-fullwidth-title-page-header`  
A bold full-width page title with a rule that lifts and practical info right under it.

<img src="screenshots/rule-lift-fullwidth-title-page-header.jpg" alt="Rule lift fullwidth title page header" width="720">

**[Tracking-in photo strip page header](components/tracking-in-photo-strip-page-header/)** · `tracking-in-photo-strip-page-header`  
A shop's page header with address details and an uneven strip of small pictures.

<img src="screenshots/tracking-in-photo-strip-page-header.jpg" alt="Tracking-in photo strip page header" width="720">

**[Chapter folio panorama band](components/chapter-folio-panorama-band/)** · `chapter-folio-panorama-band`  
A magazine-style chapter opener with a horizontal table of contents that marks the current chapter.

<img src="screenshots/chapter-folio-panorama-band.jpg" alt="Chapter folio panorama band" width="720">

**[Fold glance legal text](components/fold-glance-legal-text/)** · `fold-glance-legal-text`  
A legal page with a plain-language summary, tables for what and how long, and foldable full clauses.

<img src="screenshots/fold-glance-legal-text.jpg" alt="Fold glance legal text" width="720">

**[Marker margin legal text](components/marker-margin-legal-text/)** · `marker-margin-legal-text`  
A legal page with a section index; a highlighter fills each section number as you read it.

<img src="screenshots/marker-margin-legal-text.jpg" alt="Marker margin legal text" width="720">

### Stories & case studies

**[Drawn thread year story](components/drawn-thread-year-story/)** · `drawn-thread-year-story`  
A brand story by year, with a thread that draws down the page and dots that fill as you pass them.

<img src="screenshots/drawn-thread-year-story.jpg" alt="Drawn thread year story" width="720">

**[Open booklet story spreads](components/open-booklet-story-spreads/)** · `open-booklet-story-spreads`  
A long "our story" told as a booklet that opens and turns its pages as you scroll.

<img src="screenshots/open-booklet-story-spreads.jpg" alt="Open booklet story spreads" width="720">

**[Running head story column](components/running-head-story-column/)** · `running-head-story-column`  
A long-form story with a running head in the margin that turns over as you reach each section.

<img src="screenshots/running-head-story-column.jpg" alt="Running head story column" width="720">

**[Phase meter case story](components/phase-meter-case-story/)** · `phase-meter-case-story`  
A project case study told in phases, with a step meter that fills as you read each phase.

<img src="screenshots/phase-meter-case-story.jpg" alt="Phase meter case story" width="720">

**[Tape divider renovation case](components/tape-divider-renovation-case/)** · `tape-divider-renovation-case`  
A renovation case study where a tape measure pulls out the "after" picture over the "before".

<img src="screenshots/tape-divider-renovation-case.jpg" alt="Tape divider renovation case" width="720">

**[Unveil ledger case study](components/unveil-ledger-case-study/)** · `unveil-ledger-case-study`  
A project detail page with a ledger of facts, a lead paragraph and pictures that unveil from below.

<img src="screenshots/unveil-ledger-case-study.jpg" alt="Unveil ledger case study" width="720">

**[Sleeve pull product detail](components/sleeve-pull-product-detail/)** · `sleeve-pull-product-detail`  
A single product's detail page with options that change the price and a picture that slides out of a sleeve.

<img src="screenshots/sleeve-pull-product-detail.jpg" alt="Sleeve pull product detail" width="720">

**[Turning seal credential ledger](components/turning-seal-credential-ledger/)** · `turning-seal-credential-ledger`  
A "why trust us" section: a large seal turns while credential cards scroll past it.

<img src="screenshots/turning-seal-credential-ledger.jpg" alt="Turning seal credential ledger" width="720">

### Footers, contact & closings

**[Gumball crank hello close](components/gumball-crank-hello-close/)** · `gumball-crank-hello-close`  
A playful closing section. Turn the crank and a gumball pops out, bounces and opens into a note.

<img src="screenshots/gumball-crank-hello-close.jpg" alt="Gumball crank hello close" width="720">

**[Seal ring week strip close](components/seal-ring-week-strip-close/)** · `seal-ring-week-strip-close`  
A calm "come visit" closing with its own footer: a seal ring drawn in one stroke and a seven-day opening hours strip.

<img src="screenshots/seal-ring-week-strip-close.jpg" alt="Seal ring week strip close" width="720">

**[Today lit hours contact](components/today-lit-hours-contact/)** · `today-lit-hours-contact`  
Contact and opening hours with today highlighted, a live open / closed state, and a small drawn map.

<img src="screenshots/today-lit-hours-contact.jpg" alt="Today lit hours contact" width="720">

**[Thrown profile take-home close](components/thrown-profile-take-home-close/)** · `thrown-profile-take-home-close`  
A pottery studio closing. A vessel profile is drawn on a wheel and bulges where your pointer is, like throwing clay.

<img src="screenshots/thrown-profile-take-home-close.jpg" alt="Thrown profile take-home close" width="720">

**[Falling heading magnet](components/falling-heading-magnet/)** · `falling-heading-magnet`  
"Let's talk" closing. Heading letters drop in and bounce, then a round button magnetically follows the pointer.

<img src="screenshots/falling-heading-magnet.jpg" alt="Falling heading magnet" width="720">

**[Neon sign switch-on close](components/neon-sign-switch-on-close/)** · `neon-sign-switch-on-close`  
A closing section with an unlit neon sign that flickers on when it comes into view.

<img src="screenshots/neon-sign-switch-on-close.jpg" alt="Neon sign switch-on close" width="720">

**[Unfolding week visit rows](components/unfolding-week-visit-rows/)** · `unfolding-week-visit-rows`  
Visit details as ruled rows drawn in by a pen; opening hours fold open into a full week.

<img src="screenshots/unfolding-week-visit-rows.jpg" alt="Unfolding week visit rows" width="720">

### Scroll effects

**[Crossing speed marquee](components/crossing-speed-marquee/)** · `crossing-speed-marquee`  
Two crossing bands of words that run in opposite directions, speed up with scroll speed and reverse when you scroll back.

<img src="screenshots/crossing-speed-marquee.jpg" alt="Crossing speed marquee" width="720">

**[Stacking step cards](components/stacking-step-cards/)** · `stacking-step-cards`  
Step cards that pin one after another; each new card covers the last, which shrinks and dims.

<img src="screenshots/stacking-step-cards.jpg" alt="Stacking step cards" width="720">

**[Outline fill stamp statement](components/outline-fill-stamp-statement/)** · `outline-fill-stamp-statement`  
A pinned statement whose outlined words fill in one by one as you scroll, with small picture capsules popping in.

<img src="screenshots/outline-fill-stamp-statement.jpg" alt="Outline fill stamp statement" width="720">

**[Counter shutter opening](components/counter-shutter-opening/)** · `counter-shutter-opening`  
An opening where a big counter runs to 100, then the shutter rolls up to reveal the page.

<img src="screenshots/counter-shutter-opening.jpg" alt="Counter shutter opening" width="720">

**[Fullscreen rolling numbers](components/fullscreen-rolling-numbers/)** · `fullscreen-rolling-numbers`  
Pinned figures, one full screen each, sliding in sideways while their digits roll into place.

<img src="screenshots/fullscreen-rolling-numbers.jpg" alt="Fullscreen rolling numbers" width="720">

**[Wordmark window zoom](components/wordmark-window-zoom/)** · `wordmark-window-zoom`  
A picture seen only through a giant wordmark; scrolling zooms into one letter until the picture fills the screen.

<img src="screenshots/wordmark-window-zoom.jpg" alt="Wordmark window zoom" width="720">

**[Pouring strata share fill](components/pouring-strata-share-fill/)** · `pouring-strata-share-fill`  
"What it's made of" as coloured layers that pour into the screen like a glass filling up.

<img src="screenshots/pouring-strata-share-fill.jpg" alt="Pouring strata share fill" width="720">

**[Sweep seam then-now pairs](components/sweep-seam-then-now-pairs/)** · `sweep-seam-then-now-pairs`  
Before and after pairs split by a seam that sweeps across as you scroll.

<img src="screenshots/sweep-seam-then-now-pairs.jpg" alt="Sweep seam then-now pairs" width="720">

**[Capsule columns figure report](components/capsule-columns-figure-report/)** · `capsule-columns-figure-report`  
Figures shown as capsule columns that rise and settle as you scroll through a short report.

<img src="screenshots/capsule-columns-figure-report.jpg" alt="Capsule columns figure report" width="720">

**[Framed steps accordion pin](components/framed-steps-accordion-pin/)** · `framed-steps-accordion-pin`  
A pinned frame beside a three-step accordion; the frame changes as each step opens.

<img src="screenshots/framed-steps-accordion-pin.jpg" alt="Framed steps accordion pin" width="720">

**[Stat bubbles settle ring](components/stat-bubbles-settle-ring/)** · `stat-bubbles-settle-ring`  
Two arcs join into a ring, then figure bubbles drop in and settle with simple physics.

<img src="screenshots/stat-bubbles-settle-ring.jpg" alt="Stat bubbles settle ring" width="720">

**[Paired frames swap chapters](components/paired-frames-swap-chapters/)** · `paired-frames-swap-chapters`  
A sticky pair of pictures that swap places as you read through three chapters.

<img src="screenshots/paired-frames-swap-chapters.jpg" alt="Paired frames swap chapters" width="720">

**[Typed lines tall photo pan](components/typed-lines-tall-photo-pan/)** · `typed-lines-tall-photo-pan`  
A tall picture pans slowly while a few lines type in and out with the scroll.

<img src="screenshots/typed-lines-tall-photo-pan.jpg" alt="Typed lines tall photo pan" width="720">

**[Numbered divisions stack index](components/numbered-divisions-stack-index/)** · `numbered-divisions-stack-index`  
Numbered divisions that stack into an index while a colour band shifts with the scroll.

<img src="screenshots/numbered-divisions-stack-index.jpg" alt="Numbered divisions stack index" width="720">

**[Hairline crossing words heading](components/hairline-crossing-words-heading/)** · `hairline-crossing-words-heading`  
A two-part heading split by a hairline; the words slide in from opposite sides as the line grows.

<img src="screenshots/hairline-crossing-words-heading.jpg" alt="Hairline crossing words heading" width="720">

**[Marker annotated lit statement](components/marker-annotated-lit-statement/)** · `marker-annotated-lit-statement`  
A statement that lights up word by word, with hand-drawn underlines and circles on the key phrases.

<img src="screenshots/marker-annotated-lit-statement.jpg" alt="Marker annotated lit statement" width="720">

**[Segment bars giant line chapters](components/segment-bars-giant-line-chapters/)** · `segment-bars-giant-line-chapters`  
Pinned chapters with one giant line each that slides across, plus a segmented progress bar.

<img src="screenshots/segment-bars-giant-line-chapters.jpg" alt="Segment bars giant line chapters" width="720">

**[Sliced band heading assembly](components/sliced-band-heading-assembly/)** · `sliced-band-heading-assembly`  
A heading cut into horizontal slices that shuffle back into place.

<img src="screenshots/sliced-band-heading-assembly.jpg" alt="Sliced band heading assembly" width="720">

**[Spread letters wordmark opening](components/spread-letters-wordmark-opening/)** · `spread-letters-wordmark-opening`  
An opening where the letters of a wordmark start stacked and spread out to fill the width.

<img src="screenshots/spread-letters-wordmark-opening.jpg" alt="Spread letters wordmark opening" width="720">

**[Squash slant heading entrance](components/squash-slant-heading-entrance/)** · `squash-slant-heading-entrance`  
A heavy heading whose letters spring back from squashed and slanted, one after another, with the scroll.

<img src="screenshots/squash-slant-heading-entrance.jpg" alt="Squash slant heading entrance" width="720">

**[Stacked notes ticker](components/stacked-notes-ticker/)** · `stacked-notes-ticker`  
A stack of small notes in the corner of a picture; new ones slide in and older ones fade out.

<img src="screenshots/stacked-notes-ticker.jpg" alt="Stacked notes ticker" width="720">

**[Title capsule grows fullbleed](components/title-capsule-grows-fullbleed/)** · `title-capsule-grows-fullbleed` · *demo picture: AI-generated*  
A small picture capsule inside a heading that grows until it fills the screen.

<img src="screenshots/title-capsule-grows-fullbleed.jpg" alt="Title capsule grows fullbleed" width="720">

**[Heading ink flips under rising panel](components/heading-ink-flips-under-rising-panel/)** · `heading-ink-flips-under-rising-panel`  
A heading over a picture that changes colour where the next panel slides up over it.

<img src="screenshots/heading-ink-flips-under-rising-panel.jpg" alt="Heading ink flips under rising panel" width="720">

**[Bleed photo giant word index](components/bleed-photo-giant-word-index/)** · `bleed-photo-giant-word-index`  
A full-bleed picture with one giant word, a tiny index and a short note set around it.

<img src="screenshots/bleed-photo-giant-word-index.jpg" alt="Bleed photo giant word index" width="720">

## License

Code: [MIT](LICENSE). Fonts: SIL Open Font License 1.1, see [THIRD-PARTY.md](THIRD-PARTY.md).
All names, addresses, emails and prices in the demos are made up.

中文说明见 [README.zh-CN.md](README.zh-CN.md)。
