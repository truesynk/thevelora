# Changelog — The Velora Website Upgrade

## Catalog Update — Remove Hair Accessories
- Removed `Hair Accessories` / `Hair Accessory` from [gallery.html](file:///c:/thevelora-main/gallery.html) fallback categories, [custom.html](file:///c:/thevelora-main/custom.html) product-type chips, [tools/build-gallery.mjs](file:///c:/thevelora-main/tools/build-gallery.mjs), [tools/gallery-overrides.json](file:///c:/thevelora-main/tools/gallery-overrides.json), and [images/README.txt](file:///c:/thevelora-main/images/README.txt).
- Deleted the empty `images/gallery/hair-accessories/` category directory and regenerated [js/gallery-data.js](file:///c:/thevelora-main/js/gallery-data.js) across the `9` remaining categories.
- Fixed `<picture>` `.webp` 404 fallback handling in [script.js](file:///c:/thevelora-main/script.js) so intermediate `<source>` misses strip `<source>` and let valid `.jpg`/`.png` photos load cleanly instead of triggering the peach placeholder prematurely.

## Bug Fix — About Page Mobile Stall Containment (`about.html`, `styles.css`)
- **Viewport height & sticky alignment (`100svh`)**: Replaced fixed JS `100vh` height overrides with CSS `100svh` (with `100vh` fallback) driven by `--header-h` on `.stall-outer` and `.stall-sticky`, and set `padding: 0` on `.stall-outer` so global section padding cannot shift the sticky panel over the header or bottom HUD.
- **Sticky containment & bottom HUD separation**: Set `.stall-sticky` to `overflow: hidden; display: flex; flex-direction: column; justify-content: space-between`, `.stall-track` to `flex: 1; min-height: 0`, and `.stall-hud` to `z-index: 10; background: var(--ivory); flex-shrink: 0` (plus a top border on mobile) so progress dots and the `5 / 5` counter are never overlapped.
- **Mobile panel sizing & internal scroll (`<= 768px`)**: Locked `.stall-media` to explicit `aspect-ratio` (`16 / 10`, `max-height: 25svh` on mobile, and hidden on `data-panel="2"|"3"|"4"` at `max-height: 700px`) so tall photos never alter panel height; compacted padding (`16px`), typography, and wrapping CTA rows; added internal vertical scrolling (`overflow-y: auto; -webkit-overflow-scrolling: touch`) with a soft bottom mask (`.has-scroll-fade` / `.is-scrolled-end`) on `.stall-copy`.
- **Founder section isolation & Workshop 360px polish**: Isolated `.founder-section` (`position: relative; z-index: 1; background: var(--ivory); margin-top: 0; padding-top: 48px` on mobile) so it starts cleanly below the stall, and tuned `.ws-subnav-inner` / `.ws-pill` at `<= 420px` so all 3 Workshop sub-navigation pills fit on `360px` screens.

## Master Prompt 2 — Real Product Copy, Founder Bio, Workshops & Drop-In Gallery

### Content Correction (Site-Wide)
- Removed all invented placeholder references (resin, jewellery/jewelry, bracelets, necklaces, rings, coasters, bookmarks, and currency/price placeholders) across all 8 pages, `js/gallery-data.js`, `js/reviews-data.js`, and metadata.
- Aligned every page, meta description, Open Graph tag, FAQ, and form to The Velora's real catalog: **handmade pipe cleaner flowers, customised bouquets, creative gifts, hampers, handmade accessories, DIY kits, raw materials, and workshops**.

### Task 1 — About Page (`about.html`)
- Added the `images/logo.png` round badge intro block (`"About The Velora"`, `"Every beautiful journey begins with a little inspiration."`, established December 8, 2025).
- Updated the 5 pinned horizontal-scroll panels verbatim with The Velora's real story (`Where it began`, `The inspiration` with Dr. S. Narayanan, `A small beginning`, `What we do today` with links to `workshop.html#diy-kits`, `#workshops`, `#raw-materials`, and `Our belief` with italic Fraunces closing quote + CTAs).
- Removed the old `.value-list` block and added the two-column **About the Founder** section featuring Pooja C's bio, pull-quote card, and an arch-framed portrait (`images/about/founder.jpg`) with an Allura `"P"` script fallback when the photo is missing.

### Task 2 — Workshops, DIY Kits & Raw Materials (`workshop.html`)
- Renamed navigation item to **Workshops & DIY** across all 8 pages and linked relevant footer/home/about CTAs to `#workshops`, `#diy-kits`, and `#raw-materials`.
- Added sticky blush sub-navigation (`Workshops`, `DIY Kits`, `Raw Materials`) with smooth anchor scroll and `IntersectionObserver` active state tracking.
- Implemented all 3 alternating sections verbatim (`Workshops`, `DIY Kits`, `Raw Materials`) with section-specific prefilled WhatsApp enquiry buttons and Instagram DM buttons.

### Task 3 — Real Product Gallery & Build Script (`tools/build-gallery.mjs`, `gallery.html`)
- Created the 10 category subfolders under `images/gallery/` (`bouquets`, `bag-charms`, `keychains`, `fridge-magnets`, `charger-cable-protectors`, `curtain-ties`, `frames`, `pots`, `hair-accessories`, `gift-hampers`), each with `.gitkeep` and `README.txt`.
- Built zero-dependency `tools/build-gallery.mjs` (plus `tools/gallery-overrides.json`) to scan `images/gallery/*/` and regenerate `js/gallery-data.js` while preserving manual overrides and sorting `featured` items first; seeded 13 placeholder entries (4 bouquet sub-types + 9 other categories) until photos are dropped in.
- Updated `gallery.html` with a horizontally scrollable mobile category chip row, dynamic **Bouquets** sub-type filter row (`All bouquets`, `Chocolate`, `Customized`, `Mini`, `Photo`), live piece count, empty state with `Custom Order` CTA, masonry grid, and accessible lightbox.

### Task 4 — Home, Custom Order, FAQs & Reviews Alignment
- Updated Home (`index.html`) hero headline, 3 feature cards (`Everlasting flowers`, `Fully customisable`, `DM, don't checkout`), `"Recently handcrafted"` reading the top 3 featured items from `js/gallery-data.js`, and added the `"Learn to make it yourself"` teaser band linking to `workshop.html#workshops`, `#diy-kits`, and `#raw-materials`.
- Updated `custom.html` with all 11 real product type chips, conditional `Bouquet style` selector (`Chocolate`, `Customized`, `Mini`, `Photo`), `Flower colours / theme`, and `Occasion` fields (no prices).
- Rewrote `faq.html` answers for pipe cleaner flowers, bouquets, hampers, workshops, DIY kits, and raw materials, adding `"Do the flowers wilt?"` and `"Can I order raw materials in bulk?"`.
- Extracted customer reviews into `js/reviews-data.js` (clearly marked `SAMPLE - replace with real reviews before launch`) with optional photo/screenshot support.

---

## Initial Upgrade Summary (Tasks 1–5)
- Replaced legacy fonts with **Fraunces** (`SOFT=100`, `400..700`), **Allura**, and **Figtree** (`300..700`) via CSS variables in `styles.css`.
- Replaced dark surfaces (`footer`, `.dm-panel`) with soft blush/peach surfaces and accessible brown text (`>= 4.88:1`).
- Extracted circular `images/logo.png` from `assets/logo.jpg`, centralized `VELORA` config in `script.js`, and added per-page metadata, Open Graph tags, favicon, skip links, and `<h1>` landmarks.
