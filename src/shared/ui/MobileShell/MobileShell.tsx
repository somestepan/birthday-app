import { type ReactNode } from 'react';
import { cn } from '@/shared/lib/cn';

export type MobileShellProps = {
  children: ReactNode;
  className?: string;
};

/**
 * The app is designed mobile-first: a centered, phone-width column that fills
 * the dynamic viewport height (min-h-dvh handles mobile browser chrome) and
 * carries the shared night-sky background.
 */
export function MobileShell({ children, className }: Readonly<MobileShellProps>) {
  return (
    <main
      className={cn(
        'relative mx-auto flex min-h-dvh w-full max-w-md flex-col overflow-hidden',
        'bg-gradient-to-b from-night-900 via-night-800 to-night-900',
        className,
      )}
    >
      {children}
    </main>
  );
}
