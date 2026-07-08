export type Gift = {
  id: string;
  /** Short coupon-style label. */
  label: string;
  /** One-line description of what it unlocks. */
  detail: string;
  emoji: string;
  /** Optional illustration URL. Falls back to `emoji` if it fails to load. */
  image?: string;
  /** Accessible description of the image. */
  alt?: string;
};

export type GiftReveal = {
  headline: string;
  message: string;
};
