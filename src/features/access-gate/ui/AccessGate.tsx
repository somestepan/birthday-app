import { useState, type FormEvent, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Button, Screen } from '@/shared/ui';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion';
import { ACCESS_STORAGE_KEY, isCorrectPassword } from '../config';

export type AccessGateProps = {
  children: ReactNode;
};

function readUnlocked(): boolean {
  try {
    return sessionStorage.getItem(ACCESS_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Simple password wall shown before the journey. Once the correct password is
 * entered it unlocks for the rest of the browser session (per tab). See
 * `../config.ts` for the caveat: this is a friendly lock, not real security.
 */
export function AccessGate({ children }: Readonly<AccessGateProps>) {
  const reduceMotion = usePrefersReducedMotion();
  const [unlocked, setUnlocked] = useState(readUnlocked);
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);

  if (unlocked) return <>{children}</>;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (await isCorrectPassword(value)) {
      try {
        sessionStorage.setItem(ACCESS_STORAGE_KEY, '1');
      } catch {
        // Storage may be unavailable (private mode) — unlock for this view anyway.
      }
      setError(false);
      setUnlocked(true);
    } else {
      setError(true);
    }
  };

  return (
    <Screen center className="items-center text-center">
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduceMotion ? 0 : 0.5, ease: 'easeOut' }}
        className="text-6xl"
        aria-hidden="true"
      >
        🔒
      </motion.div>

      <h1 className="mt-6 font-display text-3xl text-white">A little secret</h1>
      <p className="mt-3 max-w-xs text-balance text-white/70">
        This journey is just for you. Enter the password to come in.
      </p>

      <form onSubmit={submit} className="mt-8 w-full max-w-xs">
        <label htmlFor="access-password" className="sr-only">
          Password
        </label>
        <input
          id="access-password"
          type="password"
          autoFocus
          autoComplete="off"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) setError(false);
          }}
          placeholder="Password"
          aria-invalid={error}
          aria-describedby={error ? 'access-error' : undefined}
          className="min-h-12 w-full rounded-2xl bg-night-800 px-4 text-center text-white ring-1 ring-white/10 placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
        />

        {error && (
          <p id="access-error" role="alert" className="mt-3 text-sm text-blush-300">
            That’s not quite it — try again 💭
          </p>
        )}

        <Button type="submit" fullWidth className="mt-6">
          Unlock ✨
        </Button>
      </form>
    </Screen>
  );
}
