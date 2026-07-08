import type { Memory } from './types';
import justUs from '@/shared/assets/memories/just-us.jpg';

/**
 * Private gallery content. To add more photos:
 *   1. Drop WebP/AVIF/JPEG files into `src/shared/assets/memories/`.
 *   2. `import photo from '@/shared/assets/memories/your-photo.jpg'`.
 *   3. Set `image: photo` and a descriptive `alt` on the matching entry.
 *
 * Entries without an `image` render a themed gradient + emoji placeholder.
 */
export const MEMORIES: readonly Memory[] = [
  {
    id: 'just-us',
    title: 'Just us',
    caption: 'No occasion needed — just you, me, and a very ordinary perfect day.',
    date: 'Anytime',
    image: justUs,
    alt: 'A quiet, happy moment together with flowers',
    emoji: '💛',
  },
];
