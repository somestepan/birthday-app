import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion';

export type CandleProps = {
  lit: boolean;
  index: number;
  onExtinguish: (index: number) => void;
};

export function Candle({ lit, index, onExtinguish }: Readonly<CandleProps>) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <button
      type="button"
      onClick={() => onExtinguish(index)}
      disabled={!lit}
      aria-label={lit ? `Blow out candle ${index + 1}` : `Candle ${index + 1} is out`}
      className="flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded-md"
    >
      <span className="relative flex h-6 w-4 items-end justify-center">
        <AnimatePresence>
          {lit && (
            <motion.span
              key="flame"
              className="absolute -top-1 h-3 w-2 rounded-full bg-gradient-to-t from-gold-400 to-blush-300"
              style={{ filter: 'drop-shadow(0 0 6px var(--color-gold-400))' }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={
                reduceMotion
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 1, scale: [1, 1.15, 1], y: [0, -1, 0] }
              }
              exit={{ opacity: 0, scale: 0, y: -6 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.8, repeat: Infinity, ease: 'easeInOut' }
              }
            />
          )}
        </AnimatePresence>
      </span>
      <span className="h-8 w-2 rounded-sm bg-gradient-to-b from-blush-300 to-blush-500" />
    </button>
  );
}
