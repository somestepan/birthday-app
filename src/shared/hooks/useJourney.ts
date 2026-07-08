import { useCallback, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { JOURNEY_STEPS, type RoutePath } from '@/shared/config/routes';
import { useBirthdayStore } from '@/store/birthdayStore';

type Journey = {
  /** Zero-based index of the current route within JOURNEY_STEPS, or -1. */
  index: number;
  nextPath: RoutePath | null;
  prevPath: RoutePath | null;
  isLast: boolean;
  /** Navigate to the next step and persist progress. */
  goNext: () => void;
  goBack: () => void;
};

/**
 * Centralizes journey navigation so every page advances the same way and the
 * persisted `currentStep` stays in sync. Keeps pages free of routing details.
 */
export function useJourney(): Journey {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const reachStep = useBirthdayStore((s) => s.reachStep);

  const index = useMemo(
    () => JOURNEY_STEPS.indexOf(pathname as RoutePath),
    [pathname],
  );

  const nextPath = index >= 0 ? (JOURNEY_STEPS[index + 1] ?? null) : null;
  const prevPath = index > 0 ? (JOURNEY_STEPS[index - 1] ?? null) : null;

  const goNext = useCallback(() => {
    if (!nextPath) return;
    reachStep(index + 1);
    navigate(nextPath);
  }, [index, nextPath, navigate, reachStep]);

  const goBack = useCallback(() => {
    if (!prevPath) return;
    navigate(prevPath);
  }, [prevPath, navigate]);

  return {
    index,
    nextPath,
    prevPath,
    isLast: nextPath === null && index >= 0,
    goNext,
    goBack,
  };
}
