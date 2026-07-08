/**
 * Background music source.
 *
 * Music never autoplays — it only starts after the user enables sound via the
 * speaker toggle (an explicit gesture), satisfying browser autoplay policies
 * and being respectful by default.
 *
 * To add a track:
 *   1. Put an audio file in `public/audio/` (e.g. `public/audio/theme.mp3`).
 *   2. Set `MUSIC_SRC = '/audio/theme.mp3'`.
 * While this is `null`, the sound toggle is still functional for SFX but no
 * background track plays.
 */
export const MUSIC_SRC: string | null = null;

export const MUSIC_VOLUME = 0.4;
