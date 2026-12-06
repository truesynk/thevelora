// Single source of truth for The Velora contact & social details.
// Update these values once to apply them across every page.
const VELORA = {
  whatsapp: '919941555151',
  instagram: 'thevelora11.11',
  instagramHandle: '@thevelora',
  email: 'theveloragirl@gmail.com',
  phone: '+91 9941555151'
};
window.VELORA = VELORA;

// Hydrate all contact, WhatsApp, and Instagram links across pages from VELORA config
function hydrateVeloraLinks() {
  const telDigits = VELORA.phone.replace(/[^\d+]/g, '');
  const igUrl = `https://www.instagram.com/${VELORA.instagram}/`;

  document.querySelectorAll('[data-velora-email]').forEach((el) => {
    el.setAttribute('href', `mailto:${VELORA.email}`);
    if (el.dataset.veloraText !== 'keep') el.textContent = VELORA.email;
  });

  document.querySelectorAll('[data-velora-phone]').forEach((el) => {
    el.setAttribute('href', `tel:${telDigits}`);
    if (el.dataset.veloraText !== 'keep') el.textContent = VELORA.phone;
  });

  document.querySelectorAll('[data-velora-ig]').forEach((el) => {
    el.setAttribute('href', igUrl);
    if (el.dataset.veloraText === 'handle') el.textContent = VELORA.instagramHandle;
  });

  document.querySelectorAll('[data-velora-wa]').forEach((el) => {
    const msg = el.dataset.veloraWa || "Hi Velora! I'd love to know more about getting a custom piece made.";
    el.setAttribute('href', `https://wa.me/${VELORA.whatsapp}?text=${encodeURIComponent(msg)}`);
  });
}

// Mobile navigation toggle
document.getElementById('menuToggle')?.addEventListener('click', () => {
  const nav = document.getElementById('mainNav');
  const btn = document.getElementById('menuToggle');
  if (!nav) return;
  const isOpen = nav.classList.toggle('open');
  if (btn) btn.setAttribute('aria-expanded', String(isOpen));
});

// Helper to build a <picture> element with WebP preferred + JPG/PNG fallback
window.veloraPictureHTML = function (src, alt, {
  width = 800,
  height = 800,
  lazy = true,
  className = '',
  fallbackInitial = ''
} = {}) {
  const safeAlt = String(alt || '').replace(/"/g, '&quot;');
  const webp = src.replace(/\.(jpe?g|png)$/i, '.webp');
  const hasWebpSource = webp !== src;
  const webpSrcset = webp.replace(/ /g, '%20');
  const loadingAttr = lazy ? ' loading="lazy"' : ' fetchpriority="high"';
  const clsAttr = className ? ` class="${className}"` : '';
  const initAttr = fallbackInitial ? ` data-fallback-initial="${String(fallbackInitial).replace(/"/g, '&quot;')}"` : '';

  return `<picture>
    ${hasWebpSource ? `<source srcset="${webpSrcset}" type="image/webp">` : ''}
    <img src="${src}" alt="${safeAlt}" width="${width}" height="${height}"${loadingAttr} decoding="async"${clsAttr}${initAttr}>
  </picture>`;
};

function applyImageFallback(img) {
  if (!img || img.tagName !== 'IMG' || img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';

  const avatar = img.closest('.avatar');
  if (avatar) {
    const initial = img.dataset.fallbackInitial || avatar.dataset.initial || 'V';
    avatar.textContent = initial;
    return;
  }

  const founderArch = img.closest('.founder-arch');
  if (founderArch) {
    founderArch.classList.add('is-fallback');
    const pic = img.closest('picture');
    if (pic) pic.remove();
    else img.remove();
    if (!founderArch.querySelector('.founder-initial')) {
      const mark = document.createElement('span');
      mark.className = 'founder-initial';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = founderArch.dataset.initial || 'P';
      founderArch.appendChild(mark);
    }
    return;
  }

  const picture = img.closest('picture');
  const frame = img.closest('.img-frame, .gallery-media, .kit-media, .hero-collage-card, .stall-media, .lightbox-media, .ws-media') || img.parentElement;
  if (frame) {
    frame.classList.add('is-fallback');
  }
  if (picture) {
    picture.querySelectorAll('source').forEach((s) => s.remove());
  }
  img.style.display = 'none';
  img.setAttribute('aria-hidden', 'true');
}

// Catch future image load errors (e.g. lazy-loaded or dynamically injected images).
// Browsers do not fall back from a 404 <source type="image/webp"> to <img src>;
// strip <source> elements on the first failure so the browser tries the JPG/PNG fallback before showing the peach placeholder.
function handleFailedImage(img) {
  if (!img || img.tagName !== 'IMG' || img.dataset.fallbackApplied) return;
  const picture = img.closest('picture');
  const sources = picture ? picture.querySelectorAll('source') : [];
  if (sources.length && img.currentSrc && img.currentSrc !== img.src) {
    sources.forEach((s) => s.remove());
    return;
  }
  applyImageFallback(img);
}

window.addEventListener('error', (event) => {
  if (event.target && event.target.tagName === 'IMG') {
    handleFailedImage(event.target);
  }
}, true);

// Catch images that already settled and failed before this script executed (e.g. eager hero images).
// Skip unsettled/deferred lazy images (empty currentSrc) so they aren't hidden before Chrome fetches them.
function sweepBrokenImages() {
  document.querySelectorAll('img').forEach((img) => {
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) {
      handleFailedImage(img);
    }
  });
}
window.veloraSweepImages = sweepBrokenImages;

hydrateVeloraLinks();
sweepBrokenImages();
document.addEventListener('DOMContentLoaded', () => {
  hydrateVeloraLinks();
  sweepBrokenImages();
});
window.addEventListener('load', sweepBrokenImages);
