/**
 * Entry lock for the site.
 *
 * NOTE: This is a lightweight, front-end-only lock for a private, personal
 * gift — it keeps casual visitors out, not a determined one. The check runs in
 * the browser, so the lock can be bypassed by someone who tries hard enough.
 *
 * To avoid shipping the password itself, we store only its SHA-256 hash. The
 * plaintext never reaches the deployed bundle or the git history, and the hash
 * cannot be read back into the password. Don't reuse this password as a real
 * credential anywhere.
 *
 * To change the password, regenerate the hash and paste it below:
 *   printf '%s' 'yourNewPassword' | shasum -a 256
 */
export const ACCESS_PASSWORD_SHA256 =
  // NOSONAR — this is a SHA-256 hash, not the password itself.
  'eacf1a163091cbd3797414c0e76d462288aad19b896b5e1e5fd6c0f59284aa9a';

/** sessionStorage key remembering that this tab already unlocked. */
export const ACCESS_STORAGE_KEY = 'birthday-journey:unlocked';

/** Hex-encoded SHA-256 of `input`, using the Web Crypto API. */
export async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

/** Whether `candidate` matches the configured access password. */
export async function isCorrectPassword(candidate: string): Promise<boolean> {
  return (await sha256Hex(candidate.trim())) === ACCESS_PASSWORD_SHA256;
}
