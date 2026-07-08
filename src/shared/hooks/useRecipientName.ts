import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RECIPIENT } from '@/shared/config/celebration';

const MAX_NAME_LENGTH = 24;

/**
 * Allows a light personalization via `?to=Name` while keeping a safe default.
 * Only the display name is taken from the URL — never private text or photos.
 * The value is trimmed and length-capped to avoid layout/abuse issues.
 */
export function useRecipientName(): string {
  const [params] = useSearchParams();
  return useMemo(() => {
    const raw = params.get('to')?.trim();
    if (!raw) return RECIPIENT.name;
    return raw.slice(0, MAX_NAME_LENGTH);
  }, [params]);
}
