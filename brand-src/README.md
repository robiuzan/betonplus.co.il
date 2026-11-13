# Brand source files — the owner's logo and favicon

The owner supplied these two files on 2026-10-29. **They are the only source of the site's logo
and favicon.** Every shipped variant below is derived from them with sharp (Lanczos3 resizes);
nothing is redrawn by hand, approximated as SVG or generated. This folder is not in `public/`, so
none of it ships — the 2.2 MB original must never be served
([docs/performance-guidelines.md](../docs/performance-guidelines.md) §4).

| File                              | What it is                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `betonplus-logo-original.png`     | The lockup as delivered: 2204×1029, transparent (hard-edged alpha). Content box x 59–2161, y 22–998 (2103×977).                                                                                                                                                                                                                                                                                       |
| `betonplus-favicon-original.webp` | The disc as delivered: 60×61 — too small for anything above 48 px, so the shipped mark is cut from the lockup instead.                                                                                                                                                                                                                                                                                |
| `betonplus-mark-984.png`          | The disc cut out of the lockup at full resolution (984², transparent). Crop box left 1181 / top 18 / 984² around the disc centre (1673, 510), outer radius 488. The plate showed through the five rim notches on the plate side (image angles 132.4°, 156.7°, 179.6°, 204.7°, 229.0°, clockwise from +x); it was removed with the alpha stencil of the plate-free notch at 271.0° rotated into place. |

## Shipped variants (regenerate from the files above)

| Shipped file                              | Size            | From                            | Notes                                                                                                                                                                            |
| ----------------------------------------- | --------------- | ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `public/brand/betonplus-logo-header.webp` | 362×168         | lockup content box              | `Logo` in `components/ui.tsx`, rendered at h-14 (121×56) — three device px per CSS px. WebP q85, alpha q90.                                                                      |
| `public/brand/betonplus-logo.png`         | 1200×557        | lockup content box              | JSON-LD `image` (`lib/seo.ts`) and the build-time share card (`app/opengraph-image.tsx`). Palette PNG with dithering — visually identical to truecolour at a third of the bytes. |
| `public/brand/betonplus-mark.png`         | 512×512         | mark-984                        | JSON-LD `logo`. Palette PNG.                                                                                                                                                     |
| `app/icon.png`                            | 96×96           | mark-984                        | `<link rel="icon">` — a multiple of 48, Google's favicon rule.                                                                                                                   |
| `app/apple-icon.png`                      | 180×180, opaque | mark-984 at 150 px on `#423F46` | iOS paints transparency black, so the disc sits on the plate's own mean tone.                                                                                                    |
| `app/favicon.ico`                         | 16 + 32 + 48    | mark-984                        | Classic 32-bit BMP entries (not PNG-in-ICO) for the widest compatibility.                                                                                                        |

The sizes are measured, not chosen: if the header's rendered height changes, regenerate the WebP
at three times the new box and update the `width`/`height` attributes in `Logo`.
