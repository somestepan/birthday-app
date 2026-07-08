import type { Gift, GiftReveal } from './types';

/** The headline + note revealed when the gift box is opened. */
export const GIFT_REVEAL: GiftReveal = {
  headline: 'Your secret gift 🎁',
  message:
    'A little bundle of promises — redeem any of them, any time. No expiry date, no fine print. Just me, cheering for you, today and all the way to Germany.',
};

/**
 * "Love coupons" shown after the box opens. Swap these for your real gift
 * (a code, a link, a reservation) — the structure stays the same.
 */
export const GIFTS: readonly Gift[] = [
  {
    id: 'trip',
    label: 'One spontaneous trip',
    detail: 'Pick a city, pick a weekend — I’ll handle the rest.',
    emoji: '✈️',
  },
  {
    id: 'study-support',
    label: 'Master’s application co-pilot',
    detail: 'Proofreading, motivation, and snacks for every deadline.',
    emoji: '🎓',
  },
  {
    id: 'date',
    label: 'A perfect date night',
    detail: 'Your choice entirely. I just get to come along.',
    emoji: '🌙',
  },
  {
    id: 'book',
    label: 'A book you’ve been wanting',
    detail: 'Point at the one on your list — it’s yours to get lost in.',
    emoji: '📚',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=160&q=70',
    alt: 'A neat stack of books',
  },
  {
    id: 'snoopy',
    label: 'Something Snoopy',
    detail: 'A little bit of your favourite beagle, just because you love him.',
    emoji: '🐶',
    image:
      'https://images.unsplash.com/photo-1764432550495-a0666f5e8c81?auto=format&fit=crop&w=160&q=70',
    alt: 'A Snoopy plush toy in a pilot hat and red scarf',
  },
  {
    id: 'strawberry-cake',
    label: 'A cake buried in strawberries',
    detail: 'Sponge, cream, and as many strawberries as it can possibly hold.',
    emoji: '🍓',
    image:
      'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=160&q=70',
    alt: 'A slice of berry cream cake topped with strawberries',
  },
  {
    id: 'future',
    label: 'A happy future, together',
    detail: 'The biggest one: every next chapter, side by side. Always.',
    emoji: '🌅',
    image:
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=160&q=70',
    alt: 'Sunrise over green hills with a winding road ahead',
  },
];
