import { useCallback, useMemo, useState } from 'react';

export type UseCandles = {
  /** Lit state per candle. */
  candles: boolean[];
  litCount: number;
  allOut: boolean;
  extinguish: (index: number) => void;
  extinguishAll: () => void;
};

/** Manages the lit/unlit state of `count` candles. */
export function useCandles(count: number): UseCandles {
  const [candles, setCandles] = useState<boolean[]>(() =>
    Array.from({ length: count }, () => true),
  );

  const extinguish = useCallback((index: number) => {
    setCandles((prev) => {
      if (!prev[index]) return prev;
      const next = [...prev];
      next[index] = false;
      return next;
    });
  }, []);

  const extinguishAll = useCallback(() => {
    setCandles((prev) => (prev.some(Boolean) ? prev.map(() => false) : prev));
  }, []);

  const litCount = candles.filter(Boolean).length;

  return useMemo(
    () => ({
      candles,
      litCount,
      allOut: litCount === 0,
      extinguish,
      extinguishAll,
    }),
    [candles, litCount, extinguish, extinguishAll],
  );
}
