import { useEffect } from 'react';
import { getAge } from '@/shared/config/celebration';
import { Button } from '@/shared/ui';
import { useCandles } from '../model/useCandles';
import { Candle } from './Candle';

export type BlowCandlesProps = {
  onAllOut: () => void;
};

// Cap the rendered candles for a tidy cake on small screens; the real age is
// still shown as the cake topper number.
const MAX_VISIBLE_CANDLES = 12;

export function BlowCandles({ onAllOut }: Readonly<BlowCandlesProps>) {
  const age = getAge();
  const count = Math.min(Math.max(age, 1), MAX_VISIBLE_CANDLES);
  const { candles, litCount, allOut, extinguish, extinguishAll } =
    useCandles(count);

  useEffect(() => {
    if (allOut) onAllOut();
  }, [allOut, onAllOut]);

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-center text-white/80" aria-live="polite">
        {allOut
          ? 'You did it! Wish granted ✨'
          : `Tap each candle to blow it out — ${litCount} to go`}
      </p>

      <div className="relative w-full max-w-xs">
        {/* Candles */}
        <div className="flex flex-wrap items-end justify-center gap-2 pb-2">
          {candles.map((lit, i) => (
            <Candle key={i} lit={lit} index={i} onExtinguish={extinguish} />
          ))}
        </div>

        {/* Cake */}
        <div className="relative rounded-t-xl bg-gradient-to-b from-blush-400 to-blush-500 px-4 pb-6 pt-3 text-center">
          <span className="font-display text-3xl font-bold text-white drop-shadow">
            {age}
          </span>
          <div className="mt-3 h-8 rounded-md bg-gradient-to-b from-gold-300 to-gold-400" />
        </div>
        <div className="h-3 rounded-b-2xl bg-night-700" />
      </div>

      {!allOut && (
        <Button variant="secondary" onClick={extinguishAll}>
          Blow them all 🌬️
        </Button>
      )}
    </div>
  );
}
