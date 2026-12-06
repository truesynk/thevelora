// SAMPLE - replace with real reviews before launch
// Each entry supports an optional `photo` (customer avatar) or `screenshot` (chat/DM review image).
const reviewsData = [
  {
    name: 'Priya',
    role: 'Custom Bouquet Buyer',
    photo: 'images/reviews/reviewer-01.jpg',
    screenshot: null,
    text: "The customised bouquet turned out even sweeter than I pictured — and it's still bright on my desk.",
    stars: 5
  },
  {
    name: 'Sanjana',
    role: 'College Student',
    photo: 'images/reviews/reviewer-02.jpg',
    screenshot: null,
    text: 'Loved how easy it was to message on DM and pick the exact flower colours and wrapping I wanted.',
    stars: 5
  },
  {
    name: 'Ritika',
    role: 'Gift Buyer',
    photo: null,
    screenshot: null,
    text: "Ordered a chocolate bouquet and matching keychain for my sister's birthday. So neatly packed and arrived on time.",
    stars: 4
  },
  {
    name: 'Meera',
    role: 'DIY Kit Buyer',
    photo: null,
    screenshot: null,
    text: 'The DIY flower kit had everything neatly organised and made for such a relaxing weekend craft.',
    stars: 5
  },
  {
    name: 'Divya',
    role: 'Gift Hamper Buyer',
    photo: null,
    screenshot: null,
    text: 'Ordered a custom hamper with a mini pot and bag charm. Every detail felt thoughtful and personal.',
    stars: 5
  },
  {
    name: 'Anu',
    role: 'Workshop Attendee',
    photo: null,
    screenshot: null,
    text: 'The pipe cleaner flower workshop was so much fun and beginner-friendly. Left with blooms I made myself!',
    stars: 4
  }
];

window.VELORA_REVIEWS = reviewsData;
