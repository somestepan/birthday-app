import { useBirthdayStore } from '@/store/birthdayStore';

/**
 * The user's in-app "reduce animations" toggle takes precedence; we expose it
 * as a single boolean so components can short-circuit heavy motion easily.
 *
 * The OS-level `prefers-reduced-motion` is honored globally via CSS (see
 * shared/styles), so this hook focuses on the explicit in-app preference that
 * also gates JS-driven effects like confetti.
 */
export function usePrefersReducedMotion(): boolean {
  return useBirthdayStore((s) => s.reduceMotion);
}
