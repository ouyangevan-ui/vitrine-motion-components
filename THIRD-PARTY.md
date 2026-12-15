# Third-party notices

## Runtime code

None. Every component runs on its own code (MIT, see [LICENSE](LICENSE)). No frameworks, animation libraries or CDNs are loaded, and no network requests are made.

## Fonts (demos only)

The demo pages load font pairings from `fonts/*.css`. The font files are unmodified Latin WOFF2 files, embedded in those CSS files as data URIs so the demos work offline from `file://`; the same files are in `fonts/files/`.
All of them are under the **SIL Open Font License 1.1**. Copyright lines and the full license text are in [fonts/LICENSES.md](fonts/LICENSES.md).

| Family | License | Source |
|---|---|---|
| Big Shoulders Display | SIL Open Font License 1.1 | `@fontsource/big-shoulders-display` (unmodified Latin WOFF2) |
| Bodoni Moda | SIL Open Font License 1.1 | `@fontsource/bodoni-moda` (unmodified Latin WOFF2) |
| Bricolage Grotesque | SIL Open Font License 1.1 | `@fontsource/bricolage-grotesque` (unmodified Latin WOFF2) |
| Cormorant Garamond | SIL Open Font License 1.1 | `@fontsource/cormorant-garamond` (unmodified Latin WOFF2) |
| Dela Gothic One | SIL Open Font License 1.1 | `@fontsource/dela-gothic-one` (unmodified Latin WOFF2) |
| DM Mono | SIL Open Font License 1.1 | `@fontsource/dm-mono` (unmodified Latin WOFF2) |
| DM Sans | SIL Open Font License 1.1 | `@fontsource/dm-sans` (unmodified Latin WOFF2) |
| Familjen Grotesk | SIL Open Font License 1.1 | `@fontsource/familjen-grotesk` (unmodified Latin WOFF2) |
| Figtree | SIL Open Font License 1.1 | `@fontsource/figtree` (unmodified Latin WOFF2) |
| Fragment Mono | SIL Open Font License 1.1 | `@fontsource/fragment-mono` (unmodified Latin WOFF2) |
| Geist | SIL Open Font License 1.1 | `@fontsource/geist` (unmodified Latin WOFF2) |
| Geist Mono | SIL Open Font License 1.1 | `@fontsource/geist-mono` (unmodified Latin WOFF2) |
| Hanken Grotesk | SIL Open Font License 1.1 | `@fontsource/hanken-grotesk` (unmodified Latin WOFF2) |
| Instrument Sans | SIL Open Font License 1.1 | `@fontsource/instrument-sans` (unmodified Latin WOFF2) |
| Instrument Serif | SIL Open Font License 1.1 | `@fontsource/instrument-serif` (unmodified Latin WOFF2) |
| Jost | SIL Open Font License 1.1 | `@fontsource/jost` (unmodified Latin WOFF2) |
| Libre Caslon Text | SIL Open Font License 1.1 | `@fontsource/libre-caslon-text` (unmodified Latin WOFF2) |
| Manrope | SIL Open Font License 1.1 | `@fontsource/manrope` (unmodified Latin WOFF2) |
| Martian Mono | SIL Open Font License 1.1 | `@fontsource/martian-mono` (unmodified Latin WOFF2) |
| Newsreader | SIL Open Font License 1.1 | `@fontsource/newsreader` (unmodified Latin WOFF2) |
| Onest | SIL Open Font License 1.1 | `@fontsource/onest` (unmodified Latin WOFF2) |
| Schibsted Grotesk | SIL Open Font License 1.1 | `@fontsource/schibsted-grotesk` (unmodified Latin WOFF2) |
| Syne | SIL Open Font License 1.1 | `@fontsource/syne` (unmodified Latin WOFF2) |
| Young Serif | SIL Open Font License 1.1 | `@fontsource/young-serif` (unmodified Latin WOFF2) |

Components don't need these fonts: without them they use system fonts.

## Images

All pictures are drawn in code (inline SVG shapes and gradients written for these components). There are no photos, no stock images and no AI-generated images.

## Build tool (development only)

[esbuild](https://github.com/evanw/esbuild) (MIT) is used by `npm run build` to rebuild `component.js` from `src/`. It is not shipped in any component.
