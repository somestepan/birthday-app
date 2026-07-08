import { motion } from 'framer-motion';
import { Button, Screen } from '@/shared/ui';
import { useJourney } from '@/shared/hooks/useJourney';
import { useRecipientName } from '@/shared/hooks/useRecipientName';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion';

export function WelcomePage() {
  const name = useRecipientName();
  const { goNext } = useJourney();
  const reduceMotion = usePrefersReducedMotion();

  return (
    <Screen center className="items-center text-center">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.6, ease: 'easeOut' }}
        className="text-6xl"
        aria-hidden="true"
      >
        🎂
      </motion.div>

      <motion.h1
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduceMotion ? 0 : 0.2, duration: 0.5 }}
        className="mt-6 font-display text-4xl leading-tight text-white"
      >
        Happy Birthday,
        <span className="mt-1 block text-blush-400">{name}!</span>
      </motion.h1>

      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduceMotion ? 0 : 0.35, duration: 0.5 }}
        className="mt-4 max-w-xs text-balance text-white/75"
      >
        I made you a little journey — a few memories, a game, and a surprise at
        the end. Ready?
      </motion.p>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: reduceMotion ? 0 : 0.5, duration: 0.5 }}
        className="mt-10 w-full max-w-xs"
      >
        <Button fullWidth onClick={goNext}>
          Let’s begin ✨
        </Button>
      </motion.div>
    </Screen>
  );
}
