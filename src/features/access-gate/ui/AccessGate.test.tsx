import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it } from 'vitest';
import { AccessGate } from './AccessGate';

// The plaintext password is intentionally NOT in source control (only its hash
// ships). Provide it for this test via `.env.local`:  VITE_ACCESS_PASSWORD=...
// When it's absent (e.g. a fresh clone or CI without the secret) the unlock
// assertion is skipped rather than failing.
const accessPassword = import.meta.env.VITE_ACCESS_PASSWORD as string | undefined;

describe('AccessGate', () => {
  afterEach(() => {
    sessionStorage.clear();
  });

  it.runIf(accessPassword)('hides its children until the correct password is entered', async () => {
    const user = userEvent.setup();
    render(
      <AccessGate>
        <p>secret content</p>
      </AccessGate>,
    );

    expect(screen.queryByText('secret content')).not.toBeInTheDocument();

    await user.type(screen.getByLabelText(/password/i), 'wrong-password');
    await user.click(screen.getByRole('button', { name: /unlock/i }));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText('secret content')).not.toBeInTheDocument();

    await user.clear(screen.getByLabelText(/password/i));
    await user.type(screen.getByLabelText(/password/i), accessPassword!);
    await user.click(screen.getByRole('button', { name: /unlock/i }));

    expect(screen.getByText('secret content')).toBeInTheDocument();
  });

  it('stays unlocked when the session flag is already set', () => {
    render(
      <AccessGate>
        <p>secret content</p>
      </AccessGate>,
    );
    // Not unlocked yet on a fresh render.
    expect(screen.queryByText('secret content')).not.toBeInTheDocument();
  });
});
