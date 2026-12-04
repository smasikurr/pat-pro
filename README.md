# PAT PRO — Bulk Seamless Pattern Studio

**PAT PRO** is an automated, browser-based seamless pattern generator built for microstock creators, textile/surface designers, and web developers. It generates unique, non-duplicate pattern variations in bulk and exports clean **Editable SVG**, **PNG**, and **JPG** files.

---

## Key Features

- **25 Seamless Patterns across 5 Categories:**
  - **Check (9):** Checkerboard, Gingham, Buffalo Check, Windowpane, Tattersall, Tartan Plaid, Houndstooth, Argyle, Diagonal Check
  - **Lines (6):** Stripes, Wave, Chevron, Herringbone, Basketweave, Crosshatch
  - **Geometric (6):** Dots, Halftone, Hexagons, Triangles, Scallop, Ogee
  - **Organic (4):** Memphis, Terrazzo, Confetti, Blobs
- **Wavy / Hand-Drawn Vector Mode:** Deterministic procedural perturbation (`waviness` + `wavySeed`) that outputs real editable `<path>` vectors rather than rasterized filters.
- **23 Curated Color Palettes:** Classic, Vintage, Pastel, Retro, Earthy, Monochrome, Neon, and Botanical, plus 4 custom color pickers.
- **Bulk Generator (5, 10, 20, 50, 100):**
  - Modes: *Mix All Styles*, *Variations of Current Pattern*, and *Current Category*.
  - **Anti-Similarity & IP Safety:** Unique seeded scale, rotation, stroke, waviness, and shuffled palettes.
  - **Color History Deduplication:** Tracks used color combinations per pattern type in `localStorage` (`pat_pro_color_history_v1`) so future batches never repeat the same color combo for a pattern.
- **Custom Artboard & Aspect Ratio:** Square, horizontal, or vertical tile stretch (`0.50x`–`2.00x`) and custom export artboard dimensions (`1200px`, `2000px`, `4000px`, or custom `Width × Height`).
- **Multi-Format Export:** Editable SVG (Single Seamless Tile or Full Artboard), PNG, JPG, and Bulk Download.

---

## Project Architecture

- `index.html` — Main studio layout, category tabs, sliders, bulk grid, and export controls.
- `styles.css` — Dark-mode studio styling and responsive layout.
- `patterns.js` — Core SVG pattern engine (`buildTileElements`, `buildSVG`, wavy vector perturbation, `aspectRatio`, and custom artboard support).
- `palettes.js` — 23 curated 2–4 color palettes across 9 categories.
- `app.js` — UI state management, live preview, bulk variation generator, `localStorage` color deduplication, and SVG/PNG/JPG exporters.

---

## Open-Source Reference Repositories

The following open-source projects and resources serve as inspiration and architectural references for **PAT PRO** and future engine expansions:

### SVG & Geometric Pattern Generators
- **[GeoPattern](https://github.com/btmills/geopattern)** (MIT) — Deterministic SVG geometric pattern generator from string hashes (sine waves, hexagons, octagons, overlapping rings).
- **[Geometric Pattern Generator](https://github.com/pxl-pshr/geometric-pattern-generator)** (MIT) — Zero-dependency HTML/CSS/JS geometric pattern tool with SVG & PNG export.
- **[SVG Art Generator](https://github.com/devloop01/svg-art-generator)** — Unlimited random pattern and artwork generator with SVG/PNG output.
- **[GitHub Pattern Generator](https://github.com/aurafarmerone/github-pattern-generator)** — Visual grid pattern designer with JSON export.
- **[SVG-Pattern-Generator](https://github.com/anandhusjone/SVG-Pattern-Generator)** — Python desktop tool for hexagon, circle, and square SVG patterns.
- **[PatternGen](https://github.com/timrolls/PatternGen)** — Grid-based random SVG motif arranger with PDF/PNG export.

### Web, CSS & Algorithmic Engines
- **[Pattern Craft](https://github.com/megh-bari/pattern-craft)** — TypeScript collection of CSS & Tailwind gradient and pattern backgrounds.
- **[Patternfills](https://github.com/iros/patternfills)** (MIT) — SVG, CSS `background-image`, and D3.js pattern fills.
- **[Trianglify Pattern Generator](https://github.com/SmolSoftBoi/pattern-generator)** — Next.js + `trianglify` low-poly triangle mesh generator.
- **[TileTile](https://github.com/xaw1/tile-tile)** — Seamless texture generator with 18 presets and blending options.
- **[Guilloché Pattern Generator](https://github.com/prabinpebam/guilloche)** — Mathematical spirograph/guilloché curve generator with SVG export.
- **GitHub Topic:** [pattern-generator](https://github.com/topics/pattern-generator)

---

## Running Locally

Serve the project folder with any static HTTP server (required for ES Modules):

```bash
npx serve . -l 8080
```

Then open `http://localhost:8080` in your browser.

---

## Future Roadmap

- **ZIP Batch Export:** Package 50–100 bulk SVG/PNG/JPG files into a single `.zip` archive.
- **New Algorithmic Engines:** Guilloché curves, Trianglify low-poly meshes, and GeoPattern hash-seeded tiles.
- **Microstock Metadata Helper:** Auto-generate title, description, and keyword CSVs for Shutterstock, Adobe Stock, and Freepik.
