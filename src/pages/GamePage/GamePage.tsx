import { useCallback } from 'react';
import { BlowCandles } from '@/features/blow-candles';
import { Button, Screen } from '@/shared/ui';
import { useJourney } from '@/shared/hooks/useJourney';
import { useBirthdayStore } from '@/store/birthdayStore';

export function GamePage() {
  const { goNext } = useJourney();
  const gameCompleted = useBirthdayStore((s) => s.gameCompleted);
  const completeGame = useBirthdayStore((s) => s.completeGame);

  const handleAllOut = useCallback(() => completeGame(), [completeGame]);

  return (
    <Screen>
      <header className="pb-4">
        <h1 className="font-display text-3xl text-gold-300">Make a wish</h1>
        <p className="text-sm text-white/70">Blow out every candle.</p>
      </header>

      <div className="flex flex-1 items-center justify-center">
        <BlowCandles onAllOut={handleAllOut} />
      </div>

      <Button
        className="mt-6"
        fullWidth
        onClick={goNext}
        disabled={!gameCompleted}
      >
        {gameCompleted ? 'Continue' : 'Blow out the candles first'}
      </Button>
    </Screen>
  );
}
