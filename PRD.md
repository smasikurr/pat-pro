# Product Requirements Document (PRD) — PAT PRO

## 1. Product Vision
**PAT PRO** is an automated, browser-based seamless pattern studio designed for **microstock contributors** (Shutterstock, Adobe Stock, Freepik, Creative Market) and **surface/web designers**. Its primary goal is to generate high-volume, unique, non-duplicate, **editable vector (SVG)** and **high-resolution raster (PNG/JPG)** patterns without triggering microstock "similar content" or IP/copyright flags.

---

## 2. Target Users & Use Cases
- **Microstock Contributors:** Generate 50–100 unique pattern variations in one click, export as Editable SVG + 4000px PNG/JPG, and avoid color/design duplication across batches.
- **Textile & Surface Designers:** Create seamless Check, Plaid, Tartan, Gingham, Houndstooth, Argyle, and Organic patterns with customizable aspect ratios (square, horizontal, vertical).
- **Web/UI Developers:** Export lightweight `<pattern>` SVGs or single seamless tiles.

---

## 3. Core Functional Requirements
1. **Pattern Engine (`patterns.js`):**
   - 25+ seamless patterns across 5 categories (*Check, Lines, Geometric, Organic*).
   - **Wavy / Hand-Drawn Vector Mode:** Deterministic procedural perturbation (`waviness` + `wavySeed`) producing real editable `<path>` elements.
   - **Tile Aspect Ratio:** Adjustable `0.50x`–`2.00x` width-to-height ratio.
2. **Color & Palette System (`palettes.js`):**
   - 23 curated 2–4 color palettes (*Vintage, Pastel, Retro, Earthy, Monochrome, Neon, Botanical, Classic*).
   - 4 custom color pickers + palette shuffle.
   - **Color History Deduplication:** Per-pattern color combination tracking in `localStorage` (`pat_pro_color_history_v1`) so used color combos are never repeated for the same pattern type.
3. **Bulk Automation (`app.js`):**
   - Generate **5, 10, 20, 50, or 100** unique variations at once.
   - Modes: *Mix All Styles*, *Variations of Current Pattern*, *Current Category*.
   - Anti-similarity randomization: unique seed, scale, rotation, stroke weight, waviness, and shuffled palette per item.
4. **Multi-Format Export:**
   - **Editable SVG:** Single Seamless Tile or Full Artboard (`1200px`, `2000px`, `4000px`, or Custom `Width × Height`).
   - **PNG & JPG:** High-resolution canvas rasterization at the selected artboard size.
   - **Bulk Download:** Batch export of generated variations.

---

## 4. Technical Architecture & Resources
- **Stack:** Zero-dependency Vanilla HTML5, CSS3, ES6+ Modules (`index.html`, `styles.css`, `patterns.js`, `palettes.js`, `app.js`).
- **Storage:** Browser `localStorage` for color deduplication history.
- **Open-Source References:** See [README.md](README.md) for the full list of 11+ GitHub reference repositories (`GeoPattern`, `Geometric Pattern Generator`, `Patternfills`, `Trianglify`, `Guilloché`, `PatternGen`, etc.).

---

## 5. Phased Roadmap (Future Plan)
- **Phase 1 (Completed):** 25 patterns, Wavy vector mode, 23 palettes, Bulk Generator (5–100), Color Deduplication, Custom Artboard, Editable SVG/PNG/JPG export.
- **Phase 2 (Next):** ZIP batch packaging (`JSZip`), Guilloché & Trianglify algorithmic engines, Microstock CSV metadata generator (titles + keywords).
- **Phase 3 (Future):** Custom SVG motif upload (like `PatternGen`), EPS/PDF vector export, and AI-assisted trend palette suggestions.
