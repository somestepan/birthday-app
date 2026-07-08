import confetti from 'canvas-confetti';

const BRAND_COLORS = ['#ff5fa2', '#ffd166', '#ffb3d1', '#ffe39a', '#ffffff'];

/**
 * Fires a celebratory confetti burst. Always pass the user's reduced-motion
 * preference so we can skip the effect when animations are disabled.
 */
export function celebrate(reduceMotion: boolean): void {
  if (reduceMotion) return;

  const defaults: confetti.Options = {
    colors: BRAND_COLORS,
    disableForReducedMotion: true,
    zIndex: 60,
  };

  confetti({ ...defaults, particleCount: 80, spread: 70, origin: { y: 0.6 } });
  confetti({
    ...defaults,
    particleCount: 50,
    angle: 60,
    spread: 55,
    origin: { x: 0 },
  });
  confetti({
    ...defaults,
    particleCount: 50,
    angle: 120,
    spread: 55,
    origin: { x: 1 },
  });
}
