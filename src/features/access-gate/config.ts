/**
 * Shared password for entering the site.
 *
 * NOTE: This is a lightweight, front-end-only lock for a private, personal
 * gift — it keeps casual visitors out, not a determined one (the value ships
 * in the client bundle). Don't reuse it as a real credential anywhere.
 */
export const ACCESS_PASSWORD = 'sixSevenMarinaBird';

/** sessionStorage key remembering that this tab already unlocked. */
export const ACCESS_STORAGE_KEY = 'birthday-journey:unlocked';
