THE VELORA — IMAGES FOLDER GUIDE
=================================

Drop your own photos into these folders. Every image slot uses <picture> with
WebP preferred and JPG/PNG fallback, plus a soft peach gradient placeholder
automatically whenever an image file is missing.

1. BRAND LOGO (/images/)
   - logo.png              512x512 PNG (transparent or white background)
                           Used in header badge, footer badge, About intro, and favicon.

2. HERO COLLAGE (/images/hero/)  [3 overlapping rounded cards on Home]
   - hero-1.webp or .jpg   Recommended 4:5 portrait (e.g. 800x1000) — Pipe cleaner bouquet
   - hero-2.webp or .jpg   Recommended 1:1 square   (e.g. 800x800)  — Flowers / gift details
   - hero-3.webp or .jpg   Recommended 4:5 portrait (e.g. 800x1000) — Hampers / accessories

3. ABOUT & FOUNDER (/images/about/)
   - panel-1.webp or .jpg  4:3 landscape (e.g. 1200x900) — Panel 1: Where it began
   - panel-2.webp or .jpg  4:3 landscape (e.g. 1200x900) — Panel 2: The inspiration
   - panel-3.webp or .jpg  4:3 landscape (e.g. 1200x900) — Panel 3: A small beginning
   - panel-4.webp or .jpg  4:3 landscape (e.g. 1200x900) — Panel 4: What we do today
   - panel-5.webp or .jpg  4:3 landscape (e.g. 1200x900) — Panel 5: Our belief
   - founder.jpg           Portrait, 4:5 ratio, at least 800x1000 — Pooja C (Founder section)
                           (Shows a soft peach arch with "P" in Allura script if missing.)

4. WORKSHOPS, DIY KITS & RAW MATERIALS (/images/workshop/)
   - workshops.webp or .jpg      Recommended 4:3 (e.g. 900x675) — Workshops section
   - diy-kits.webp or .jpg       Recommended 4:3 (e.g. 900x675) — DIY Kits section
   - raw-materials.webp or .jpg  Recommended 4:3 (e.g. 900x675) — Raw Materials section

5. GALLERY (/images/gallery/<category>/)  [Managed by tools/build-gallery.mjs]
   Folders:
     - bouquets/                  chocolate-bouquet-01.jpg, customized-bouquet-01.jpg,
                                  mini-bouquet-01.jpg, photo-bouquet-01.jpg
     - bag-charms/                bag-charms-01.jpg, bag-charms-02.jpg, ...
     - keychains/                 keychains-01.jpg, keychains-02.jpg, ...
     - fridge-magnets/            fridge-magnets-01.jpg, ...
     - charger-cable-protectors/  charger-cable-protectors-01.jpg, ...
     - curtain-ties/              curtain-ties-01.jpg, ...
     - frames/                    frames-01.jpg, ...
     - pots/                      pots-01.jpg, ...
     - gift-hampers/              gift-hampers-01.jpg, ...

   HOW TO UPDATE THE GALLERY:
   Drop photos into the category folder, run `node tools/build-gallery.mjs`, refresh.
   (Optional overrides for custom titles, descriptions, status, or featured sorting live
   in tools/gallery-overrides.json so re-running never overwrites your edits.)

6. REVIEWS (/images/reviews/)  [Optional customer avatars or review screenshots]
   - reviewer-01.webp or .jpg    Recommended 1:1 (e.g. 240x240)
   - reviewer-02.webp or .jpg    Recommended 1:1 (e.g. 240x240)
   (Reviews without a photo automatically fall back to the customer's initial letter.)
