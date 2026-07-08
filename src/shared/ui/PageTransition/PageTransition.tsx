import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion';

export type PageTransitionProps = {
  children: ReactNode;
};

/**
 * Consistent enter/exit animation for every routed page. When the user opts
 * out of motion we render statically (no transform/opacity tween).
 */
export function PageTransition({ children }: Readonly<PageTransitionProps>) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className="flex min-h-dvh flex-col"
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
      transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}
