import { type ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

export type ScreenProps = {
  children: ReactNode;
  /** Center content vertically (used by hero-like screens). */
  center?: boolean;
  className?: string;
};

/**
 * Consistent padded, safe-area-aware content region for every step. Keeps
 * important content away from screen edges and lets pages grow to fill height.
 */
export function Screen({ children, center = false, className }: Readonly<ScreenProps>) {
  return (
    <div
      className={cn(
        'safe-px flex flex-1 flex-col pb-6',
        center && 'justify-center',
        className,
      )}
    >
      {children}
    </div>
  );
}
