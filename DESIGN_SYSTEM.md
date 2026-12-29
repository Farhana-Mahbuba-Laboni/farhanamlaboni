# Farhana Portfolio Design System (v1.0)

**Theme:** Modern Monopoly Board Perimeter & Title Deed Cards  
**Source of Truth:** `tokens.css` (design tokens) + `styles.css` (components & layout)

This document locks every visual rule so future case studies (`KothayApply`, `Serial Queue`, and beyond) drop in cleanly with zero style drift.

---

## 1. Color System & Semantic Assignments

Every color has one job. Never reuse brand Forest Green on Case Study headers.

| Role | Token | Hex | Paired Ink | WCAG Contrast | Where Used |
|---|---|---|---|---|---|
| Board Canvas | `--bg-board` | `#F5FAF7` | `#14221B` | 15.2:1 (AAA) | Page background |
| Card / Track Surface | `--surface-card` | `#FFFFFF` | `#14221B` | 16.1:1 (AAA) | Title Deed body, navbar, callout boxes |
| Primary Ink | `--ink-primary` | `#14221B` | `#FFFFFF` | 16.1:1 (AAA) | Headings, active labels, stats |
| Body Ink | `--ink-body` | `#31443A` | `#FFFFFF` | 10.3:1 (AAA) | Paragraphs, bullets |
| Muted Ink | `--ink-muted` | `#4A6055` | `#FFFFFF` / `#F5FAF7` | 6.5:1 / 6.2:1 (AA) | Metadata, captions, footer |
| Brand Forest Green | `--brand-forest` | `#1D6B45` | `#FFFFFF` | 6.48:1 (AA) | Status pill, hover/active buttons, active navbar underline, Resume arrow, unified 3-card `How I Work` headers |
| Monopoly Orange | `--prop-orange` | `#EF8C00` | `#14221B` | 8.3:1 (AAA) | **Case Study 01: Daraz** |
| Monopoly Yellow | `--prop-yellow` | `#F7D93C` | `#14221B` | 11.7:1 (AAA) | **Playground / Side Builds** |
| Monopoly Dark Blue | `--prop-darkblue` | `#0D5CA3` | `#FFFFFF` | 6.8:1 (AA) | **Reserved: KothayApply Case Study** |
| Monopoly Light Blue | `--prop-lightblue` | `#B9E3F7` | `#14221B` | 12.1:1 (AAA) | **Reserved: Serial Queue Case Study** |
| Graphic GO Red | `--mark-go-red` | `#C92A2A` | `#FFFFFF` | 5.6:1 (AA) | Homepage `GO ->` mark ONLY |
| Unified Chance Tag | `--tag-bg` / `--tag-ink` | `#FEF6D8` / `#704B00` | `#704B00` | 7.1:1 (AAA) | All category & skill tags everywhere |

### Hard Surface Rules
- **Title Deed Body Rule:** Only the top property header band is colored. Everything inside a Case Study body stays pure `#FFFFFF` with crisp monochrome `1.25px` hairlines (no tinted gray fill boxes).
- **Zero Slop:** No gradients, no `backdrop-filter` blur/glassmorphism, no decorative icons on cards or nav tabs, no transitions slower than `150ms`.

---

## 2. Typography

- **Display Font (`--font-display`):** `League Spartan` (`600`, `700`, `800`). Strictly reserved for page titles, hero H1, `GO`, section headers, property card titles, and stat numerals.
- **Body & UI Font (`--font-body`):** `DM Sans` (`400`, `500`, `600`, `700`). Used for navbar tabs, buttons, tags, body copy, callouts, and captions.
- **Minimum Size:** Never drop below `12px` for any caption or badge.

---

## 3. Core Components & Interaction Rules

1. **Board Perimeter Track (`.board-track-shell` > `.board-track-inner`):**
   - Double-framed container (`1.5px solid var(--border-board)` outer, `1.25px` inner hairline) on pure `#FFFFFF`.
2. **Navbar (`.board-top-track`):**
   - Full-width left brand corner (`.corner-brand`), right-side Monopoly space tabs (`.board-space-tab`) with zero bottom color bar at rest; `5px` Forest Green bar slides up on hover or `.is-active`.
   - Mobile (`<= 600px`): 3 equal tabs (`Case Studies`, `Playground`, `Resume ↗`).
3. **Inset-Frame Tile Buttons (`.tile-btn`, `.tile-btn-quiet`, `.tile-btn-sm`):**
   - At rest: pure white with Forest Green inset inner frame and border.
   - Hover/active (`140ms ease-out`): flips cleanly to solid Forest Green (`#1D6B45`) with crisp white inset inner frame and white text.
   - Minimum tap height: `40px` to `44px`.
4. **How I Work (3-Card Unified Property Set):**
   - All 3 cards share Forest Green headers (`.how-card-head`) with white titles, stacked left-aligned label + value rows separated by subtle horizontal hairlines.
5. **Case Study Elements (`.article-wrap`):**
   - `.callout-box` (pure white, `1.25px` hairline, equal-height `.article-2col` stretch grids).
   - `.notion-toggle` (`<details>` closed by default, bordered clickable summary row).
   - `.article-figure` (clickable `<button data-zoom-src="...">` opening the flat WCAG 2.2 Lightbox with focus trap, `Esc` close, and centered in-place `Zoom 2x` / `Reset` pan-zoom on mobile without leaving the page).

---

## 4. How to Add a New Case Study Later

1. Copy `daraz.html` to `<slug>.html` (for example `kothayapply.html` or `serial-queue.html`).
2. Swap the header color class on `.case-prop-band`:
   - KothayApply: `.case-prop-band-darkblue` (white text automatically applied)
   - Serial Queue: `.case-prop-band-lightblue` (dark ink automatically applied)
3. Keep all static visuals as `2048px` crisp WebPs with explicit `width` and `height`, `fetchpriority="high"` on the hero visual, and `loading="lazy" decoding="async"` on below-the-fold figures.
4. Add its card to `case-studies.html` (and `index.html` if featuring it on Home) using `.featured-case-card` and `.prop-tag` tags.
5. Add the new clean URL (`/kothayapply`) to `sitemap.xml`.
6. Never use inline `style="..."` attributes (strict CSP `style-src` blocks inline styles for security).
