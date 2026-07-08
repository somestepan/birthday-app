type ClassValue = string | number | null | false | undefined;

/**
 * Tiny class-name joiner. Keeps JSX readable without pulling an extra dep.
 * Falsy values are skipped so conditional classes stay clean.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ');
}
