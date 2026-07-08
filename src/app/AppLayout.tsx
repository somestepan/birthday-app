import { useEffect } from 'react';
import { MobileShell, PreferencesToggles, ProgressBar } from '@/shared/ui';
import { TOTAL_STEPS } from '@/shared/config/routes';
import { useJourney } from '@/shared/hooks/useJourney';
import { useBirthdayStore } from '@/store/birthdayStore';
import { BackgroundMusic } from '@/features/background-music';
import { AccessGate } from '@/features/access-gate';
import { AppRouter } from './router';

/**
 * Top-level chrome shared by every screen: the phone-width shell, a header with
 * the journey progress bar + accessibility toggles, and the routed content.
 */
export function AppLayout() {
  const { index } = useJourney();
  const reduceMotion = useBirthdayStore((s) => s.reduceMotion);

  // Mirror the in-app "reduce animations" preference onto <html> so the global
  // CSS escape hatch can neutralize any stray transitions/animations.
  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
  }, [reduceMotion]);

  // Progress is meaningful only after the intro (welcome = step 0).
  const showProgress = index >= 1;

  return (
    <MobileShell>
      <AccessGate>
        <BackgroundMusic />

        <header className="safe-pt safe-px flex items-center gap-3 pb-2">
          <div className="flex-1">
            {showProgress && (
              <ProgressBar value={index} total={TOTAL_STEPS - 1} />
            )}
          </div>
          <PreferencesToggles />
        </header>

        <AppRouter />
      </AccessGate>
    </MobileShell>
  );
}
