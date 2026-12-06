import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const GALLERY_DIR = path.join(ROOT, 'images', 'gallery');
const OVERRIDES_PATH = path.join(ROOT, 'tools', 'gallery-overrides.json');
const OUT_PATH = path.join(ROOT, 'js', 'gallery-data.js');

const CATEGORIES = [
  {
    slug: 'bouquets',
    label: 'Bouquets',
    defaultDesc: 'Handcrafted pipe cleaner flower bouquet custom-wrapped in your chosen palette.',
    subtypes: [
      { prefix: 'chocolate-bouquet', label: 'Chocolate bouquet' },
      { prefix: 'customized-bouquet', label: 'Customized bouquet' },
      { prefix: 'mini-bouquet', label: 'Mini bouquet' },
      { prefix: 'photo-bouquet', label: 'Photo bouquet' }
    ]
  },
  {
    slug: 'bag-charms',
    label: 'Bag Charms',
    defaultDesc: 'Handmade pipe cleaner bag charm designed to clip onto totes, backpacks, and pouches.'
  },
  {
    slug: 'keychains',
    label: 'Keychains',
    defaultDesc: 'Everlasting handmade pipe cleaner keychain crafted in your preferred colours.'
  },
  {
    slug: 'fridge-magnets',
    label: 'Fridge Magnets',
    defaultDesc: 'Handmade floral fridge magnet that brings soft everlasting blooms to daily spaces.'
  },
  {
    slug: 'charger-cable-protectors',
    label: 'Charger Cable Protectors',
    defaultDesc: 'Handmade pipe cleaner flower wrap to protect and personalise your charger cables.'
  },
  {
    slug: 'curtain-ties',
    label: 'Curtain Ties',
    defaultDesc: 'Custom floral curtain tie-back handcrafted with soft pipe cleaner blooms.'
  },
  {
    slug: 'frames',
    label: 'Frames',
    defaultDesc: 'Personalised decorative frame adorned with handmade everlasting pipe cleaner flowers.'
  },
  {
    slug: 'pots',
    label: 'Pots',
    defaultDesc: 'Miniature everlasting pipe cleaner flower pot made for desks, dorm rooms, and gifting.'
  },
  {
    slug: 'gift-hampers',
    label: 'Gift Hampers',
    defaultDesc: 'Curated handmade gift hamper combining pipe cleaner flowers and custom keepsakes.'
  }
];

const VALID_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const EXT_PRIORITY = { '.jpg': 1, '.jpeg': 2, '.png': 3, '.webp': 4 };

function loadOverrides() {
  try {
    if (fs.existsSync(OVERRIDES_PATH)) {
      return JSON.parse(fs.readFileSync(OVERRIDES_PATH, 'utf8'));
    }
  } catch (err) {
    console.warn('Warning: could not parse gallery-overrides.json:', err.message);
  }
  return {};
}

function titleFromBase(baseName) {
  const cleaned = baseName.replace(/[-_]\d+$/, '');
  return cleaned
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function detectSubtype(cat, baseName) {
  if (!cat.subtypes) return undefined;
  const lower = baseName.toLowerCase();
  const match = cat.subtypes.find((s) => lower.startsWith(s.prefix));
  return match ? match.label : 'Customized bouquet';
}

function buildEntry(cat, filename, overrides) {
  const ext = path.extname(filename);
  const baseName = path.basename(filename, ext);
  const id = baseName.toLowerCase();
  const relImage = `images/gallery/${cat.slug}/${filename}`;
  const ov = overrides[id] || overrides[relImage] || {};

  const entry = {
    id,
    title: ov.title || titleFromBase(baseName),
    category: cat.label
  };

  if (cat.slug === 'bouquets') {
    entry.subtype = ov.subtype || detectSubtype(cat, baseName);
  }

  entry.image = relImage;
  entry.description = ov.description || cat.defaultDesc;
  entry.status = ov.status === 'previous' ? 'previous' : 'current';
  if (ov.featured) entry.featured = true;

  return entry;
}

function scanRealImages(overrides) {
  const found = [];

  for (const cat of CATEGORIES) {
    const folder = path.join(GALLERY_DIR, cat.slug);
    if (!fs.existsSync(folder)) continue;

    const files = fs.readdirSync(folder)
      .filter((f) => VALID_EXT.has(path.extname(f).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    // Deduplicate same basename (.webp + .jpg -> keep canonical .jpg so <picture> serves both)
    const byBase = new Map();
    for (const f of files) {
      const ext = path.extname(f).toLowerCase();
      const base = path.basename(f, path.extname(f)).toLowerCase();
      const existing = byBase.get(base);
      if (!existing || (EXT_PRIORITY[ext] || 99) < (EXT_PRIORITY[path.extname(existing).toLowerCase()] || 99)) {
        byBase.set(base, f);
      }
    }

    for (const filename of byBase.values()) {
      found.push(buildEntry(cat, filename, overrides));
    }
  }

  return found;
}

function seedPlaceholders(overrides) {
  const seeded = [];
  for (const cat of CATEGORIES) {
    if (cat.subtypes) {
      for (const sub of cat.subtypes) {
        seeded.push(buildEntry(cat, `${sub.prefix}-01.jpg`, overrides));
      }
    } else {
      seeded.push(buildEntry(cat, `${cat.slug}-01.jpg`, overrides));
    }
  }
  return seeded;
}

function main() {
  const overrides = loadOverrides();
  let items = scanRealImages(overrides);
  const usingSeed = items.length === 0;

  if (usingSeed) {
    items = seedPlaceholders(overrides);
  }

  // Sort featured items first while keeping relative order stable
  items.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

  const categoryLabels = CATEGORIES.map((c) => c.label);
  const bouquetSubtypes = CATEGORIES[0].subtypes.map((s) => s.label);

  const headerComment = usingSeed
    ? '// Auto-generated by tools/build-gallery.mjs (seeded placeholders until photos are added).'
    : `// Auto-generated by tools/build-gallery.mjs from ${items.length} image(s) in images/gallery/.`;

  const output = `${headerComment}
// To add or update items: drop photos into images/gallery/<category>/ and run \`node tools/build-gallery.mjs\`.
// Manual overrides live in tools/gallery-overrides.json. All orders happen over DM.

const galleryCategories = ${JSON.stringify(categoryLabels, null, 2)};

const bouquetSubtypes = ${JSON.stringify(bouquetSubtypes, null, 2)};

const galleryItems = ${JSON.stringify(items, null, 2)};

window.VELORA_GALLERY_CATEGORIES = galleryCategories;
window.VELORA_BOUQUET_SUBTYPES = bouquetSubtypes;
window.VELORA_GALLERY = galleryItems;
`;

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, output, 'utf8');
  console.log(
    usingSeed
      ? `No photos found in images/gallery/* — seeded ${items.length} placeholder entries into js/gallery-data.js.`
      : `Scanned ${items.length} photo(s) into js/gallery-data.js.`
  );
}

main();
