# Vitrine motion components

27 scroll-and-interaction web sections, free to use under the MIT License.
Plain HTML, CSS and JavaScript: no framework, no animation library, no network requests.
Open any `components/<name>/index.html` straight from your disk to see it working.

> Want whole websites with this kind of motion, made for you? Try **[Vitrine](https://buildvitrine.com)**.

## What's inside

- Every component is a custom element with its own Shadow DOM, so its styles don't leak into your page and yours don't leak in.
- Respects `prefers-reduced-motion`: everything is shown in place, without movement.
- Works from 390 px phones to wide desktops.
- Pictures are drawn in code (inline SVG shapes and gradients). There are **no photos and no AI-generated images** in this repo.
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

## License

Code: [MIT](LICENSE). Fonts: SIL Open Font License 1.1, see [THIRD-PARTY.md](THIRD-PARTY.md).
All names, addresses, emails and prices in the demos are made up.

中文说明见 [README.zh-CN.md](README.zh-CN.md)。
