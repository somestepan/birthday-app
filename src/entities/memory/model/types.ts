export type Memory = {
  id: string;
  title: string;
  /** Short story shown under the photo. */
  caption: string;
  /** Optional human-readable date label, e.g. "Summer 2023". */
  date?: string;
  /**
   * Imported image URL (WebP/AVIF preferred). Optional so the gallery works
   * before real photos are added — a themed placeholder is shown instead.
   */
  image?: string;
  /** Accessible description of the photo. */
  alt?: string;
  /** Emoji used for the placeholder when no image is provided. */
  emoji?: string;
};
