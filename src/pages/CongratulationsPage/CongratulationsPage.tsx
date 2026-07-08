import { motion } from 'framer-motion';
import { Button, Screen } from '@/shared/ui';
import { WISH_PARAGRAPHS } from '@/shared/config/celebration';
import { useJourney } from '@/shared/hooks/useJourney';
import { useRecipientName } from '@/shared/hooks/useRecipientName';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion';

export function CongratulationsPage() {
  const { goNext } = useJourney();
  const name = useRecipientName();
  const reduceMotion = usePrefersReducedMotion();

  return (
    <Screen center>
      <div className="flex flex-1 flex-col justify-center gap-4">
        {WISH_PARAGRAPHS.map((paragraph, i) => {
          const text = paragraph.replace('{name}', name);
          const isFirst = i === 0;
          return (
            <motion.p
              key={i}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduceMotion ? 0 : 0.3 + i * 0.6,
                duration: reduceMotion ? 0 : 0.6,
              }}
              className={
                isFirst
                  ? 'font-display text-3xl text-blush-400'
                  : 'leading-relaxed text-white/85'
              }
            >
              {text}
            </motion.p>
          );
        })}
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: reduceMotion ? 0 : 0.3 + WISH_PARAGRAPHS.length * 0.6,
          duration: 0.5,
        }}
      >
        <Button fullWidth onClick={goNext}>
          One more thing…
        </Button>
      </motion.div>
    </Screen>
  );
}
